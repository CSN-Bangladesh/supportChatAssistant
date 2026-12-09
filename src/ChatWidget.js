import { HelpdeskApi } from './api.js';
import { readToken, writeToken } from './auth.js';
import { stringsFor, mergeStrings } from './i18n.js';
import { ChatSocket } from './socket.js';
import cssText from './styles.css?inline';

// Bot reply delay, so the typing dots show before each scripted message.
const BOT_DELAY = 700;

// Longest the first message waits for the socket to connect, so a slow one
// never holds it up for good.
const SOCKET_WAIT = 5000;

const ICONS = {
  'message-circle':
    '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'maximize-2':
    '<path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />',
  'minimize-2':
    '<path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" />',
  'send-plane': '<path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />',
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

// Same rule as widget.js normaliseLength: a number means pixels, a
// string is a CSS length used as-is. Kept here so setTheme() (which
// merges raw values, bypassing normaliseConfig) still gets clean values.
function toLength(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return `${value}px`;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(trimmed) || trimmed === 'auto') {
      return trimmed;
    }
  }
  return null;
}

// The assistant avatar. The original csnItalia widget used
// /images/chatbot-icon.png; a standalone widget cannot rely on the host
// having that file, so the bot face is an inline SVG. A host can pass
// theme.avatarUrl to use its own image instead.
const BOT_AVATAR_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4" /><circle cx="12" cy="3" r="1" /><circle cx="9" cy="13" r="1" fill="currentColor" /><circle cx="15" cy="13" r="1" fill="currentColor" /><path d="M9 17h6" /></svg>`;

// The static shell. Only static markup lives here — every message, name and
// phone number is added later with textContent, never innerHTML.
const SHELL_HTML = `
  <button type="button" class="csn-bubble" part="bubble"></button>
  <section class="csn-panel" role="dialog" aria-label="CSN Assistant" hidden>
    <header class="csn-header">
      <span class="csn-avatar"></span>
      <div class="csn-header-text">
        <h2></h2>
        <p></p>
      </div>
      <div class="csn-header-actions">
        <button type="button" class="csn-icon-btn csn-expand-btn" aria-label="Expand chat" title="Expand"></button>
        <button type="button" class="csn-icon-btn csn-close-btn" aria-label="Close chat" title="Close">${icon('x', 20)}</button>
      </div>
    </header>
    <div class="csn-scroller">
      <div class="csn-messages"></div>
    </div>
    <div class="csn-suggestions" hidden></div>
    <form class="csn-composer">
      <textarea rows="1" aria-label="Message"></textarea>
      <button type="submit" class="csn-send" aria-label="Send message">${icon('send-plane', 18)}</button>
    </form>
  </section>
`;

// One live chat widget. Created by CSNAssistant.init(), lives in a Shadow
// DOM host so the host page's CSS and JS cannot break it.
export class Widget {
  constructor(config) {
    this.config = config;
    // Merged language strings: built-in defaults + the host's `config`
    // overrides (normaliseConfig builds this map). A locale the host
    // added (e.g. 'fr') is just another key in it.
    this.strings = config.strings || mergeStrings({});
    this.customStrings = { ...(config.customStrings || {}) };
    this.t = stringsFor(config.locale, this.strings);
    this.api = new HelpdeskApi(config);
    this.socket = new ChatSocket(config);
    this.token = readToken(config.siteKey, config.type);

    // greet → phone → name → chat
    this.step = 'greet';
    this.messages = [];
    // A host can pass its own quick replies in theme.suggestions; otherwise
    // the locale's defaults are used. An explicit empty array means none.
    // Remember whether the chips came from the host, so a live language
    // switch only refreshes them from the new locale when it did not.
    this.hasCustomSuggestions = Array.isArray(this.config.theme.suggestions);
    this.suggestions = this.hasCustomSuggestions
      ? [...this.config.theme.suggestions]
      : [...this.t.suggestions];
    // Whether the quick-reply chips show at all — dynamic per host via
    // theme.isSuggestionsShow (default true).
    this.showSuggestions = this.config.theme?.isSuggestionsShow !== false;
    this.typing = false;
    this.replying = false;
    this.expanded = false;
    this.open = false;
    this.phone = '';
    this.phoneError = '';
    this.name = '';
    this.firstMessage = '';
    this.messageId = 0;
    // Bumped on restart so replies still pending from the previous
    // conversation are dropped.
    this.run = 0;
    // The visitor's messages still on their way to Helpdesk: post() sends
    // each after the one before, so Helpdesk keeps them in order.
    this.sending = Promise.resolve();

    this.buildDom();
  }

  // ---------- DOM ----------

  buildDom() {
    this.host = document.createElement('div');
    this.host.setAttribute('data-csn-assistant', '');
    document.body.appendChild(this.host);

    this.shadow = this.host.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = cssText;
    this.shadow.appendChild(style);

    const shell = document.createElement('div');
    shell.innerHTML = SHELL_HTML;
    while (shell.firstChild) this.shadow.appendChild(shell.firstChild);

    this.bubble = this.shadow.querySelector('.csn-bubble');
    this.bubble.innerHTML = `${icon('message-circle', 18)}<span></span>`;

    this.panel = this.shadow.querySelector('.csn-panel');

    // Header title / subtitle / logo / colour / bubble text — everything the
    // host can customise through theme, applied in one place so setTheme()
    // can re-apply it live.
    this.applyTheme();

    this.expandBtn = this.shadow.querySelector('.csn-expand-btn');
    this.expandBtn.innerHTML = icon('maximize-2', 18);
    this.scroller = this.shadow.querySelector('.csn-scroller');
    this.messagesEl = this.shadow.querySelector('.csn-messages');
    this.suggestionsEl = this.shadow.querySelector('.csn-suggestions');
    this.composerForm = this.shadow.querySelector('.csn-composer');
    this.composer = this.shadow.querySelector('.csn-composer textarea');
    this.sendBtn = this.shadow.querySelector('.csn-send');

    this.bubble.addEventListener('click', () => this.openChat());
    this.shadow.querySelector('.csn-close-btn').addEventListener('click', () => this.closeChat());
    this.expandBtn.addEventListener('click', () => this.toggleExpanded());
    this.composerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      this.send();
    });
    this.composer.addEventListener('input', () => this.updateComposer());
    this.composer.addEventListener('keydown', (event) => this.onComposerKey(event));

    this.updateComposer();
  }

  // ---------- open / close ----------

  openChat() {
    if (this.open) return;
    this.open = true;
    this.panel.hidden = false;
    this.bubble.hidden = true;
    this.panel.classList.add('csn-entering');
    requestAnimationFrame(() => this.panel.classList.remove('csn-entering'));

    if (!this.messages.length) {
      if (this.token) this.resume();
      else this.start();
    }

    this.config.onOpen?.();
  }

  closeChat() {
    if (!this.open) return;
    this.open = false;
    this.panel.hidden = true;
    this.bubble.hidden = false;
    this.config.onClose?.();
  }

  toggleChat() {
    if (this.open) this.closeChat();
    else this.openChat();
  }

  toggleExpanded() {
    this.expanded = !this.expanded;
    this.panel.classList.toggle('csn-expanded', this.expanded);
    this.expandBtn.innerHTML = icon(this.expanded ? 'minimize-2' : 'maximize-2', 18);
    this.expandBtn.setAttribute('aria-label', this.expanded ? 'Collapse chat' : 'Expand chat');
    this.expandBtn.title = this.expanded ? 'Collapse' : 'Expand';
  }

  // ---------- rendering ----------

  get locked() {
    return this.step === 'phone' || this.step === 'name';
  }

  // A message is `text`, optionally followed by a bold `strong` part, a
  // plain `rest`, the `files` sent with it and a muted `note` line.
  pushMessage(message) {
    this.messages.push({ id: ++this.messageId, ...message });
    this.render();
    this.config.onMessage?.(message);
  }

  render() {
    // Message bubbles. Built with DOM APIs on purpose: a visitor's message
    // (or an operator's) is never parsed as HTML.
    this.messagesEl.replaceChildren();

    for (const message of this.messages) {
      const bubble = document.createElement('p');
      bubble.className = `csn-message csn-message-${message.from === 'user' ? 'user' : 'bot'}`;
      bubble.append(document.createTextNode(message.text || ''));
      if (message.strong) {
        const strong = document.createElement('strong');
        strong.textContent = message.strong;
        bubble.append(strong);
      }
      if (message.rest) bubble.append(document.createTextNode(message.rest));

      for (const file of message.files || []) {
        const link = document.createElement('a');
        link.href = file.src;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = `📎 ${file.name}`;
        bubble.append(link);
      }

      if (message.note) {
        const note = document.createElement('small');
        note.textContent = message.note;
        bubble.append(note);
      }

      this.messagesEl.append(bubble);
    }

    if (this.typing || this.replying) {
      const dots = document.createElement('div');
      dots.className = 'csn-typing';
      dots.append(document.createElement('span'), document.createElement('span'), document.createElement('span'));
      this.messagesEl.append(dots);
    }

    if (!this.typing) {
      if (this.step === 'phone') this.messagesEl.append(this.phoneForm());
      if (this.step === 'name') this.messagesEl.append(this.nameForm());
    }

    // Quick-reply chips, only on the greeting step — and only when the
    // host has not turned them off with theme.isSuggestionsShow: false.
    const showSuggestions = this.showSuggestions && this.step === 'greet' && !this.typing && this.suggestions.length > 0;
    this.suggestionsEl.hidden = !showSuggestions;
    if (showSuggestions) {
      this.suggestionsEl.replaceChildren();
      for (const suggestion of this.suggestions) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'csn-suggestion';
        chip.textContent = suggestion;
        chip.addEventListener('click', () => this.send(suggestion));
        this.suggestionsEl.append(chip);
      }
    }

    this.updateComposer();
    this.scrollToBottom();
  }

  phoneForm() {
    const form = document.createElement('form');
    form.className = 'csn-step-form';

    const row = document.createElement('div');
    row.className = 'csn-phone-row';
    const prefix = document.createElement('span');
    prefix.className = 'csn-phone-prefix';
    prefix.textContent = '🇮🇹 +39';
    const input = document.createElement('input');
    input.type = 'tel';
    input.inputMode = 'tel';
    input.autocomplete = 'tel-national';
    input.placeholder = this.t.phonePlaceholder;
    input.setAttribute('aria-label', this.t.phoneAriaLabel);
    input.value = this.phone;
    input.addEventListener('input', (event) => this.onPhoneInput(event));
    row.append(prefix, input);
    form.append(row);

    if (this.phoneError) {
      const error = document.createElement('p');
      error.className = 'csn-error';
      error.textContent = this.phoneError;
      form.append(error);
    }

    const privacy = document.createElement('p');
    privacy.className = 'csn-privacy';
    privacy.textContent = this.t.phonePrivacy;
    form.append(privacy);

    const actions = document.createElement('div');
    actions.className = 'csn-form-actions';
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'csn-btn csn-btn-teal';
    submit.textContent = this.t.phoneContinue;
    actions.append(submit);
    form.append(actions);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.submitPhone();
    });

    this.phoneField = input;
    return form;
  }

  nameForm() {
    const form = document.createElement('form');
    form.className = 'csn-step-form';

    const input = document.createElement('input');
    input.className = 'csn-name-input';
    input.autocomplete = 'given-name';
    input.placeholder = this.t.namePlaceholder;
    input.setAttribute('aria-label', this.t.namePlaceholder);
    input.value = this.name;
    input.addEventListener('input', (event) => {
      this.name = event.target.value;
    });
    form.append(input);

    const actions = document.createElement('div');
    actions.className = 'csn-form-actions';
    const skip = document.createElement('button');
    skip.type = 'button';
    skip.className = 'csn-btn csn-btn-outline-teal';
    skip.textContent = this.t.nameSkip;
    skip.addEventListener('click', () => this.submitName(''));
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'csn-btn csn-btn-teal';
    submit.textContent = this.t.phoneContinue;
    actions.append(skip, submit);
    form.append(actions);

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      this.submitName(this.name);
    });

    this.nameField = input;
    return form;
  }

  updateComposer() {
    this.composer.placeholder = this.locked ? this.t.composerLockedPlaceholder : this.t.composerPlaceholder;
    this.composer.disabled = this.locked;
    this.sendBtn.disabled = this.locked || this.typing || !this.composer.value.trim();
  }

  scrollToBottom() {
    if (this.scroller) this.scroller.scrollTop = this.scroller.scrollHeight;
  }

  focus(field) {
    requestAnimationFrame(() => field?.focus());
  }

  botSay(message) {
    const current = this.run;
    this.typing = true;
    this.render();

    return new Promise((resolve) => {
      setTimeout(() => {
        if (current !== this.run) return;
        this.typing = false;
        this.pushMessage({ from: 'bot', ...message });
        resolve();
      }, BOT_DELAY);
    });
  }

  // ---------- conversation flow ----------

  // Welcome message, in two parts: the title is shown bold, the message
  // as normal text after it — exactly like the original default
  // ("Welcome to CSN Assistant 👋" bold, then "I can help you…" below it).
  // Either part can be replaced per host; an unset part keeps its default.
  // The line break below the title is built in — a host never needs to
  // put `\n` in the title (or at the start of the message) to get it.
  greetingMessage() {
    const title = this.config.theme?.welcomeMessageTitle ?? this.t.greetingStrong;
    const body = (this.config.theme?.welcomeMessage ?? this.t.greetingRest).replace(/^\s+/, '');
    return {
      strong: title,
      rest: title && body ? `\n${body}` : body,
    };
  }

  start() {
    this.run++;
    this.messages = [];
    this.typing = false;
    this.replying = false;
    this.step = 'greet';
    this.phone = '';
    this.phoneError = '';
    this.name = '';
    this.firstMessage = '';

    this.botSay(this.greetingMessage());
  }

  // A returning visitor, still signed in to Helpdesk: their chat so far,
  // straight to the composer.
  async resume() {
    const current = ++this.run;
    this.messages = [];
    this.replying = false;
    this.step = 'chat';
    this.typing = true;
    this.render();

    try {
      const { messages } = await this.connect();

      if (current !== this.run) return;

      for (const message of messages) this.pushMessage(this.fromApi(message));
      if (!messages.length) this.pushMessage({ from: 'bot', ...this.greetingMessage() });
    } catch (error) {
      if (current !== this.run) return;

      // The token expired: they start over with their number.
      if (error.status === 401) {
        this.signOut();
        this.start();
        return;
      }

      this.pushMessage({ from: 'bot', text: this.t.loadFailed });
    } finally {
      if (current === this.run) {
        this.typing = false;
        this.render();
      }
    }
  }

  // Enter sends, Shift+Enter adds a new line. Skipped while an IME is
  // composing (Safari flags it as keyCode 229).
  onComposerKey(event) {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }

  send(text) {
    const body = (text ?? this.composer.value).trim();
    if (!body || this.locked || this.typing) return;

    this.composer.value = '';
    this.updateComposer();
    this.pushMessage({ from: 'user', text: body });

    if (this.step === 'greet') {
      this.firstMessage = body;
      this.askPhone();
    } else {
      this.post(body);
    }
  }

  async askPhone() {
    this.step = 'phone';
    await this.botSay({ text: this.t.askPhoneText, strong: this.t.askPhoneStrong, rest: this.t.askPhoneRest });
    this.focus(this.phoneField);
  }

  // Keeps digits only and groups them as "333 123 4567".
  onPhoneInput(event) {
    const digits = event.target.value.replace(/\D/g, '');
    this.phone = digits.replace(/^(\d{3})(\d{1,3})(\d{0,4}).*/, (_, a, b, c) => `${a} ${b}${c ? ` ${c}` : ''}`);
    event.target.value = this.phone;
  }

  async submitPhone() {
    const number = this.phone.replace(/\D/g, '');

    if (number.startsWith('0')) {
      this.phoneError = this.t.phoneLandlineError;
    } else if (!/^3\d{8,9}$/.test(number)) {
      this.phoneError = this.t.phoneInvalidError;
    } else {
      this.phoneError = '';
    }

    if (this.phoneError) {
      this.render();
      this.focus(this.phoneField);
      return;
    }

    this.step = 'name';
    this.pushMessage({ from: 'user', text: `+39 ${this.phone}` });

    await this.botSay({ text: this.t.askNameText, note: this.t.askNameNote });
    this.focus(this.nameField);
  }

  async submitName(value) {
    const given = value.trim();
    const current = this.run;

    this.name = given;
    this.pushMessage({ from: 'user', text: given || this.t.skipForNow });

    // Signs the visitor up with Helpdesk, or back in: their number is all
    // it asks for.
    this.typing = true;
    this.render();

    try {
      this.token = await this.api.signUp({
        phoneNumber: `+39${this.phone.replace(/\D/g, '')}`,
        firstName: given || null,
      });

      if (current !== this.run) return;

      writeToken(this.config.siteKey, this.config.type, this.token);
    } catch (error) {
      if (current !== this.run) return;

      // A CSN app account's number is refused, for one: another number is
      // asked for.
      this.typing = false;
      this.step = 'phone';
      this.phoneError = error.data?.message ?? error.message ?? this.t.genericError;
      this.render();
      this.focus(this.phoneField);
      return;
    }

    const greeting = given ? this.t.perfectWithName(given) : this.t.perfectWithoutName;
    const number = `+39 ${this.phone}`;
    const note = this.t.keepWritingNote;

    if (/service/i.test(this.firstMessage)) {
      await this.botSay({ text: `${greeting}${this.t.greetingService}`, note });
    } else if (/documents/i.test(this.firstMessage)) {
      await this.botSay({ text: `${greeting}${this.t.greetingDocuments}`, note });
    } else if (/operator/i.test(this.firstMessage)) {
      await this.botSay({ text: `${greeting}${this.t.greetingOperator}`, strong: number, rest: this.t.greetingOperatorRest, note });
    } else {
      await this.botSay({ text: `${greeting}${this.t.greetingDefault}`, strong: number, rest: this.t.greetingDefaultRest, note });
    }

    this.step = 'chat';
    this.render();
    this.focus(this.composer);

    // Listening first, so the reply to the question asked before the number
    // is heard: connected, not just connecting, as a greeting's reply comes
    // back within moments and one sent before then is lost.
    try {
      await this.connect();
      await this.socket.connected(SOCKET_WAIT);
    } catch {
      // The reply shows with the chat's history the next time it is opened.
    }

    if (current === this.run) this.post(this.firstMessage);
  }

  // Sends the visitor's message to the team, once the ones before it have
  // gone, so Helpdesk keeps them in the order written; the reply comes on
  // the socket (onChatEvent).
  post(body) {
    const current = this.run;

    // Helpdesk drops a reply being written when the visitor writes again:
    // the next one answers both.
    this.replying = false;
    this.render();

    this.sending = this.sending.then(async () => {
      try {
        await this.api.sendMessage(this.token, body);
      } catch (error) {
        if (current !== this.run) return;

        // The token expired: their number again, and this message goes out
        // after it. One sent meanwhile is refused too: it goes out along
        // with the first, and the number is asked once.
        if (error.status === 401) {
          this.signOut();

          if (this.locked) {
            this.firstMessage = `${this.firstMessage}\n\n${body}`;
          } else {
            this.firstMessage = body;
            this.askPhone();
          }

          return;
        }

        this.pushMessage({ from: 'bot', text: error.data?.message ?? error.message ?? this.t.genericError });
      }
    });
  }

  // Loads the visitor's chat so far, oldest first, and starts listening for
  // the team's replies.
  async connect() {
    const { messages, socketIdentifier } = await this.api.getMessages(this.token);
    this.socketIdentifier = socketIdentifier;
    this.listen(socketIdentifier);
    return { messages };
  }

  listen(identifier) {
    if (!identifier || !this.config.socketUrl) return;
    this.socket.connect({
      identifier,
      token: this.token,
      siteKey: this.config.siteKey,
      type: this.config.type,
    });
    this.socket.onChatEvent((event) => this.onChatEvent(event));
  }

  // Helpdesk's chat events: the team's replies, and the assistant's being
  // written.
  onChatEvent(event) {
    // This chat has no branch: an event with one is another chat's.
    if (event.branch_id) return;

    if (event.kind === 'writing') this.replying = true;
    if (event.kind === 'stopped') this.replying = false;

    // The visitor's own messages are on screen already.
    if (event.kind === 'message' && !event.from_client) {
      this.replying = false;
      this.pushMessage(this.fromApi(event));
      return;
    }

    this.render();
  }

  // A message as Helpdesk's chat API gives it, as this widget shows it.
  fromApi(message) {
    return {
      from: message.is_received ? 'bot' : 'user',
      text: message.message,
      files: message.attachments ?? [],
    };
  }

  // Forgets the expired token, and stops listening on its chat.
  signOut() {
    this.token = null;
    writeToken(this.config.siteKey, this.config.type, null);
    this.socket.disconnect();
  }

  // ---------- runtime config ----------

  setType(type) {
    if (!type || type === this.config.type) return;
    // A different chat type is a different conversation: forget the old
    // token and start over.
    this.signOut();
    this.config.type = type;
    this.api.setType(type);
    this.token = null;
    this.start();
  }

  setHeaders(headers) {
    this.config.headers = { ...this.config.headers, ...headers };
    this.api.setHeaders(headers);
    this.socket.setHeaders(headers);
  }

  // Switch the socket.io server live — the open chat is kept, the socket
  // just reconnects to the new server with the same chat. A no-op when the
  // socket has not connected yet: listen() will use the new URL then.
  setSocketUrl(url) {
    const next = (url || '').replace(/\/$/, '');
    if (!next || next === this.config.socketUrl) return;
    this.config.socketUrl = next;
    this.socket.setUrl(next);
    if (!this.socket.hasSocket()) return;
    this.socket.disconnect();
    if (this.socketIdentifier) this.listen(this.socketIdentifier);
  }

  // Live theme change — title / subtitle / logo / colour / bubble text /
  // quick replies / show-or-hide quick replies — without re-creating the
  // widget or losing the chat.
  setTheme(theme = {}) {
    // `logo` is an alias for `avatarUrl` — keep them in sync so a live
    // logo change works whichever key the host used.
    const next = { ...theme };
    if (next.logo && !next.avatarUrl) next.avatarUrl = next.logo;
    if (next.avatarUrl) next.logo = next.avatarUrl;
    // `showSuggestions` is an alias for `isSuggestionsShow`.
    if (next.isSuggestionsShow === undefined && next.showSuggestions !== undefined) {
      next.isSuggestionsShow = next.showSuggestions;
    }
    // `greeting` is an alias for `welcomeMessage` (the normal text).
    if (next.welcomeMessage === undefined && next.greeting !== undefined) {
      next.welcomeMessage = next.greeting;
    }
    // `welcomeTitle` / `greetingStrong` are aliases for
    // `welcomeMessageTitle` (the bold title).
    if (next.welcomeMessageTitle === undefined && next.welcomeTitle !== undefined) {
      next.welcomeMessageTitle = next.welcomeTitle;
    }
    if (next.welcomeMessageTitle === undefined && next.greetingStrong !== undefined) {
      next.welcomeMessageTitle = next.greetingStrong;
    }
    this.config.theme = { ...this.config.theme, ...next };
    if (Array.isArray(next.suggestions)) {
      this.suggestions = [...next.suggestions];
      this.hasCustomSuggestions = true;
    } else if (next.suggestions === null) {
      // Back to the locale's quick replies (e.g. after a live language
      // switch cleared the host's own list).
      this.hasCustomSuggestions = false;
      this.suggestions = [...this.t.suggestions];
    }
    if (next.isSuggestionsShow !== undefined) {
      this.showSuggestions = next.isSuggestionsShow !== false;
    }
    if ((next.welcomeMessage !== undefined || next.welcomeMessageTitle !== undefined) && this.step === 'greet' && this.messages.length === 1 && this.messages[0].from === 'bot') {
      // Still on the greeting: swap the shown welcome message live.
      this.messages[0] = { id: this.messages[0].id, from: 'bot', ...this.greetingMessage() };
    }
    this.applyTheme();
    this.render();
  }

  // Switch language live — the open chat is kept. Strings, bubble text,
  // quick replies (unless the host passed its own theme.suggestions) and
  // the greeting swap to the new locale, exactly like setTheme() swaps
  // the greeting when it is still the only message shown.
  setLocale(locale) {
    const next = locale && this.strings[locale] ? locale : 'en';
    if (next === this.config.locale) return;
    this.applyLocale(next);
  }

  applyLocale(locale) {
    this.config.locale = locale;
    this.t = stringsFor(locale, this.strings);
    if (!this.hasCustomSuggestions) {
      this.suggestions = [...this.t.suggestions];
    }
    if (this.step === 'greet' && this.messages.length === 1 && this.messages[0].from === 'bot') {
      // Still on the greeting: swap the shown welcome message live.
      this.messages[0] = { id: this.messages[0].id, from: 'bot', ...this.greetingMessage() };
    }
    this.applyTheme();
    this.render();
  }

  // Merge new language strings live — same merge as init: each locale's
  // new keys go over its current strings, anything not passed is kept.
  // If the current locale got new strings, it is re-applied right away.
  setConfig(custom) {
    if (!custom || typeof custom !== 'object') return;
    let touchedCurrent = false;
    for (const [locale, strings] of Object.entries(custom)) {
      if (!strings || typeof strings !== 'object') continue;
      this.customStrings[locale] = { ...(this.customStrings[locale] || {}), ...strings };
      if (locale === this.config.locale) touchedCurrent = true;
    }
    this.strings = mergeStrings(this.customStrings);
    if (touchedCurrent) this.applyLocale(this.config.locale);
  }

  applyTheme() {
    const theme = this.config.theme;
    const position = ['bottom-right', 'bottom-left', 'top-right', 'top-left'].includes(theme.position)
      ? theme.position
      : 'bottom-right';
    this.host.setAttribute('data-position', position);
    this.host.style.setProperty('--csn-brand', theme.color);
    // Position offsets — only the sides the host actually passed get a
    // CSS variable; the rest fall back to the CSS defaults (bubble 24px
    // from the top/bottom, 16px from the left/right; panel 20px). The
    // variables are re-set from scratch on every call, so switching
    // position (e.g. top-right -> bottom-right) never leaves a stale
    // offset behind.
    for (const side of ['top', 'bottom', 'left', 'right']) {
      const value = toLength(theme[side]);
      if (value) {
        this.host.style.setProperty(`--csn-offset-${side}`, value);
      } else {
        this.host.style.removeProperty(`--csn-offset-${side}`);
      }
    }
    this.bubble.querySelector('span').textContent = theme.bubbleText || this.t.helpBubble;
    this.panel.setAttribute('aria-label', theme.title);

    const avatar = this.shadow.querySelector('.csn-avatar');
    avatar.replaceChildren();
    if (theme.avatarUrl) {
      const img = document.createElement('img');
      img.src = theme.avatarUrl;
      img.alt = '';
      avatar.appendChild(img);
    } else {
      avatar.innerHTML = BOT_AVATAR_SVG;
    }

    this.shadow.querySelector('.csn-header-text h2').textContent = theme.title;
    this.shadow.querySelector('.csn-header-text p').textContent = theme.subtitle;
  }

  destroy() {
    this.socket.disconnect();
    this.host.remove();
  }
}
