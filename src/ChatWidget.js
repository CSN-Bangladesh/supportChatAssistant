import { lexer } from 'marked';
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

// Longest the typing dots show for a reply Helpdesk said it is writing:
// should the reply never come (the server went down meanwhile), they go.
const REPLYING_LIMIT = 60000;

// Lightbox fade/zoom duration — keep in step with the .csn-lightbox
// transition in styles.css. The close fallback timer waits a little
// longer, in case transitionend never fires.
const LIGHTBOX_MS = 220;

const ICONS = {
  'message-circle':
    '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  'maximize-2':
    '<path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />',
  'minimize-2':
    '<path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" />',
  'send-plane': '<path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />',
  paperclip:
    '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />',
  'chevron-left': '<path d="m15 18-6-6 6-6" />',
  'chevron-right': '<path d="m9 18 6-6-6-6" />',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  'arrow-right': '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  check: '<path d="M20 6 9 17l-5-5" />',
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

// URLs in message text: http(s):// and www. only — never javascript:,
// data: or any other scheme a message could try to smuggle in.
const URL_PATTERN = /\b(?:https?:\/\/|www\.)[^\s<>"'`]+/gi;

// Sentence punctuation after a link is not part of the link:
// "see https://example.com/page." links without the full stop, and
// "(https://example.com/page)" without the closing bracket — while a
// balanced bracket inside the URL itself is kept.
function trimUrlCandidate(candidate) {
  let url = candidate;
  while (url) {
    const last = url[url.length - 1];
    if ('.,!?;:'.includes(last)) {
      url = url.slice(0, -1);
      continue;
    }
    if (')]}'.includes(last)) {
      const opening = { ')': '(', ']': '[', '}': '{' }[last];
      const opens = url.split(opening).length - 1;
      const closes = url.split(last).length - 1;
      if (closes > opens) {
        url = url.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return url;
}

// A matched URL as a safe href, or null when it is not a real
// http(s) address. www. links get https:// in front.
function normaliseUrl(raw) {
  try {
    const url = new URL(/^www\./i.test(raw) ? `https://${raw}` : raw);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!url.hostname) return null;
    return url.href;
  } catch {
    return null;
  }
}

// Every link in a piece of message text: the text as written, its safe
// href, and where it sits in the string.
function findUrls(value) {
  if (!value) return [];
  const urls = [];
  for (const match of String(value).matchAll(URL_PATTERN)) {
    const raw = trimUrlCandidate(match[0]);
    const href = raw && normaliseUrl(raw);
    if (href) urls.push({ raw, href, index: match.index });
  }
  return urls;
}

// A phone photo, often 4000px and several MB, goes up as a JPEG whose
// longest side is PHOTO_MAX_SIDE, upright: the chat shows it just as well.
// Anything else (a PNG or GIF, a smaller picture, a browser without
// createImageBitmap, a photo that won't shrink) goes as it is.
async function shrinkPhoto(file) {
  if (!/^image\/(jpeg|webp)$/i.test(file.type) || typeof createImageBitmap !== 'function') return file;
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = PHOTO_MAX_SIDE / Math.max(bitmap.width, bitmap.height);
    if (scale >= 1) {
      bitmap.close?.();
      return file;
    }
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg', lastModified: file.lastModified });
  } catch {
    return file;
  }
}

function previewDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

const IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp', 'avif', 'svg']);
const VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'mov', 'ogv']);

// Visitor attachments (opt-in, `attachment: true`): at most 5 files per
// message, 10 MB each — images, videos, PDFs and common documents.
const MAX_ATTACHMENTS = 5;
const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
// A photo's longest side as it goes up (shrinkPhoto()).
const PHOTO_MAX_SIDE = 2000;
// The tallest a picture shows in a bubble (.csn-message-media's max-height).
const MEDIA_MAX_HEIGHT = 320;
const ATTACHMENT_ACCEPT =
  'image/*,video/*,application/pdf,.doc,.docx,.xls,.xlsx,.txt,.zip';
const ATTACHMENT_EXTENSIONS = new Set([
  ...IMAGE_EXTENSIONS,
  ...VIDEO_EXTENSIONS,
  'pdf', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'zip',
]);
const ATTACHMENT_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
  'application/zip',
  'application/x-zip-compressed',
]);

function isAllowedAttachment(file) {
  const mime = String(file?.type || '').toLowerCase();
  if (mime.startsWith('image/') || mime.startsWith('video/')) return true;
  if (ATTACHMENT_MIME_TYPES.has(mime)) return true;
  return ATTACHMENT_EXTENSIONS.has(fileExtension(file?.name || ''));
}

function formatFileSize(bytes) {
  const size = Number(bytes) || 0;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${Math.round(size / 1024)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

// An attachment / media address as a safe http(s) URL, or null. Relative
// attachment paths are resolved against the page first; javascript:,
// data: and every other scheme are refused, so a message can never
// smuggle one into an <img>, <video> or file link.
function safeHttpUrl(value) {
  if (!value || typeof value !== 'string') return null;
  try {
    const url = new URL(value, document.baseURI);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url.href;
  } catch {
    return null;
  }
}

function fileExtension(value) {
  if (!value || typeof value !== 'string') return '';
  let path = value;
  try {
    path = new URL(value, document.baseURI).pathname;
  } catch {
    path = value.split(/[?#]/)[0];
  }
  const match = /\.([a-z0-9]+)$/i.exec(path.trim());
  return match ? match[1].toLowerCase() : '';
}

// Whether a file / URL is an image, video or PDF to show inline, from
// its mime type when the API sends one, otherwise from the extension of
// its name or address. Anything else stays a plain file link.
function mediaKind(fileOrUrl) {
  const file = typeof fileOrUrl === 'string' ? { src: fileOrUrl } : fileOrUrl || {};
  const mime = String(
    file.mime || file.mime_type || file.mimeType || file.content_type || file.contentType || file.type || '',
  ).toLowerCase();
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('video/')) return 'video';
  if (mime.startsWith('application/pdf')) return 'pdf';

  const extension = fileExtension(file.name) || fileExtension(file.src || file.url || '');
  if (IMAGE_EXTENSIONS.has(extension)) return 'image';
  if (VIDEO_EXTENSIONS.has(extension)) return 'video';
  if (extension === 'pdf') return 'pdf';
  return null;
}

function fileLabel(file, src) {
  const name = typeof file?.name === 'string' ? file.name.trim() : '';
  if (name) return name;
  try {
    return decodeURIComponent(new URL(src).pathname.split('/').filter(Boolean).pop() || 'Attachment');
  } catch {
    return 'Attachment';
  }
}

function cleanPreviewText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

// Link-preview metadata, whichever source it came from, cleaned up:
// strings only, an http(s) image only, and no card at all when there is
// neither a title nor an image to show.
function normalisePreview(data, url) {
  if (!data || typeof data !== 'object') return null;
  const title = cleanPreviewText(data.title);
  const description = cleanPreviewText(data.description);
  const siteName = cleanPreviewText(data.siteName) || previewDomain(url);
  let image = '';
  const rawImage = cleanPreviewText(data.image);
  if (rawImage) {
    try {
      const imageUrl = new URL(rawImage, url);
      if (imageUrl.protocol === 'http:' || imageUrl.protocol === 'https:') {
        image = imageUrl.href;
      }
    } catch {
      image = '';
    }
  }
  if (!title && !image) return null;
  return { title, description, image, siteName };
}

// Open Graph metadata from a fetched page — og:title / og:description /
// og:image / og:site_name, with the <title> and meta description as
// fallbacks. Parsed with DOMParser, never injected into the page.
function parseLinkPreview(html, url) {
  if (typeof DOMParser === 'undefined') return null;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const meta = (selector) => doc.querySelector(selector)?.getAttribute('content') || '';
  return normalisePreview(
    {
      title: meta('meta[property="og:title"]') || doc.title || '',
      description:
        meta('meta[property="og:description"]') || meta('meta[name="description"]'),
      image: meta('meta[property="og:image"]'),
      siteName: meta('meta[property="og:site_name"]'),
    },
    url,
  );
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
    <div class="csn-attachment-previews" hidden></div>
    <form class="csn-composer">
      <button type="button" class="csn-attach" hidden>${icon('paperclip', 20)}</button>
      <input type="file" class="csn-attachment-input" multiple hidden />
      <textarea rows="1" aria-label="Message"></textarea>
      <button type="submit" class="csn-send" aria-label="Send message">${icon('send-plane', 18)}</button>
    </form>
  </section>
  <div class="csn-lightbox" role="dialog" aria-modal="true" aria-label="Image preview" hidden>
    <button type="button" class="csn-lightbox-close" aria-label="Close image preview" title="Close">${icon('x', 24)}</button>
    <button type="button" class="csn-lightbox-nav csn-lightbox-prev" aria-label="Previous image" hidden>${icon('chevron-left', 28)}</button>
    <button type="button" class="csn-lightbox-nav csn-lightbox-next" aria-label="Next image" hidden>${icon('chevron-right', 28)}</button>
    <img class="csn-lightbox-image" alt="" />
    <iframe class="csn-lightbox-pdf" title="PDF preview" hidden></iframe>
  </div>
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
    // Quick replies always come from the locale's strings — there is no
    // second source. A language switch refreshes them from the new locale.
    this.suggestions = [...this.t.suggestions];
    // Whether the quick-reply chips show at all — a top-level flag
    // (config.isSuggestionsShow, default true), not a language string.
    this.showSuggestions = this.config.isSuggestionsShow !== false;
    // Visitor file attachments — opt-in (`attachment: true`, default
    // false): no attach button at all unless the host turned it on.
    // Live via setAttachment().
    this.attachmentEnabled = this.config.attachment === true;
    // Files picked but not sent yet: { id, file, url } — url is the
    // local object URL for the preview chip (and, once sent, for the
    // optimistic bubble, so it is not revoked on send).
    this.selectedFiles = [];
    this.selectedFileId = 0;
    // Files attached to the first message, carried through the
    // phone/name steps (and a 401 re-signup) until post() sends them.
    this.firstAttachments = [];
    this.typing = false;
    this.replying = false;
    this.replyingTimer = null;
    this.expanded = false;
    this.open = false;
    this.phone = '';
    this.phoneError = '';
    this.name = '';
    this.firstMessage = '';
    this.messageId = 0;
    // Keyed rendering: message id -> its bubble element (and the content
    // it was built from), so a new message or a socket typing event only
    // appends — existing bubbles are never destroyed and rebuilt. The
    // typing dots and the phone/name form are the dynamic elements after
    // the bubbles, tracked separately for the same reason.
    this.bubbleEls = new Map();
    this.bubbleSigs = new Map();
    // Message id -> the row of course / session cards under its bubble.
    this.cardEls = new Map();
    // Message id -> its buttons that open a page (renderLinks()).
    this.linkEls = new Map();
    // A card row's arrows follow its width: none until the panel opens,
    // new ones when it is enlarged.
    this.cardsObserver = typeof ResizeObserver === 'function'
      ? new ResizeObserver((entries) => {
        for (const entry of entries) this.updateCardArrows(entry.target.parentNode);
      })
      : null;
    this.typingEl = null;
    this.stepFormEl = null;
    this.stepFormStep = null;
    // Link previews, fetched at most once per URL for the whole session:
    // URL -> Promise of metadata (or null). Failures are cached too, so
    // a re-render or locale change never refetches.
    this.linkPreviewCache = new Map();
    // The lightbox's return-focus target, so closing the preview puts
    // the visitor back on the thumbnail / PDF box they opened it from.
    this.lightboxReturnFocus = null;
    // Lightbox fade state: closing waits for the fade-out before the
    // overlay is actually hidden, and a reopen during that wait cancels
    // the pending hide. The sequence number stops a stale animation
    // frame from re-adding the open class after a close.
    this.lightboxClosing = false;
    this.lightboxCloseTimer = null;
    this.lightboxFinishClose = null;
    this.lightboxSeq = 0;
    this.onDocumentKeydown = (event) => {
      if (event.key === 'Escape' && this.lightbox && !this.lightbox.hidden) {
        event.preventDefault();
        this.closeLightbox();
      }
      // ← → through a message's pictures in the lightbox.
      if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && this.lightbox && !this.lightbox.hidden && this.lightboxGallery.length) {
        event.preventDefault();
        this.stepLightbox(event.key === 'ArrowLeft' ? -1 : 1);
      }
    };
    // The pictures of the message the lightbox opened from ({ src, label }),
    // when it has more than one, and which one shows.
    this.lightboxGallery = [];
    this.lightboxIndex = 0;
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

    // Header (title / subtitle / bubble text come from the locale's
    // strings; logo / colour / position come from theme), applied in one
    // place so setTheme() / setLocale() can re-apply it live.
    this.applyTheme();

    this.expandBtn = this.shadow.querySelector('.csn-expand-btn');
    this.expandBtn.innerHTML = icon('maximize-2', 18);
    this.scroller = this.shadow.querySelector('.csn-scroller');
    this.messagesEl = this.shadow.querySelector('.csn-messages');
    this.suggestionsEl = this.shadow.querySelector('.csn-suggestions');
    this.composerForm = this.shadow.querySelector('.csn-composer');
    this.composer = this.shadow.querySelector('.csn-composer textarea');
    this.sendBtn = this.shadow.querySelector('.csn-send');
    this.attachBtn = this.shadow.querySelector('.csn-attach');
    this.attachmentInput = this.shadow.querySelector('.csn-attachment-input');
    this.attachmentInput.accept = ATTACHMENT_ACCEPT;
    this.attachmentPreviewsEl = this.shadow.querySelector('.csn-attachment-previews');
    this.lightbox = this.shadow.querySelector('.csn-lightbox');
    this.lightboxImage = this.shadow.querySelector('.csn-lightbox-image');
    this.lightboxPdf = this.shadow.querySelector('.csn-lightbox-pdf');
    this.lightboxCloseBtn = this.shadow.querySelector('.csn-lightbox-close');
    this.lightboxPrevBtn = this.shadow.querySelector('.csn-lightbox-prev');
    this.lightboxNextBtn = this.shadow.querySelector('.csn-lightbox-next');
    this.lightboxPrevBtn.addEventListener('click', () => this.stepLightbox(-1));
    this.lightboxNextBtn.addEventListener('click', () => this.stepLightbox(1));

    this.lightbox.addEventListener('click', (event) => {
      // Backdrop only — clicking the image/PDF itself keeps the preview open.
      if (event.target === this.lightbox) this.closeLightbox();
    });
    this.lightboxCloseBtn.addEventListener('click', () => this.closeLightbox());
    // The backdrop's own fade-out finishing ends the close; a timer in
    // closeLightbox() covers browsers where transitionend never fires.
    this.lightbox.addEventListener('transitionend', (event) => {
      if (event.target === this.lightbox && event.propertyName === 'opacity') {
        this.lightboxFinishClose?.();
      }
    });
    document.addEventListener('keydown', this.onDocumentKeydown);

    this.bubble.addEventListener('click', () => this.openChat());
    this.shadow.querySelector('.csn-close-btn').addEventListener('click', () => this.closeChat());
    this.expandBtn.addEventListener('click', () => this.toggleExpanded());
    this.composerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      this.send();
    });
    this.composer.addEventListener('input', () => this.updateComposer());
    this.composer.addEventListener('keydown', (event) => this.onComposerKey(event));
    this.attachBtn.addEventListener('click', () => this.attachmentInput.click());
    // A picture pasted into the composer, or files dropped on the panel,
    // join the picked files as the paperclip's do.
    this.composer.addEventListener('paste', (event) => {
      const files = [...(event.clipboardData?.files || [])];
      if (!files.length || !this.attachmentEnabled) return;
      event.preventDefault();
      this.addSelectedFiles(files);
    });
    this.panel.addEventListener('dragover', (event) => {
      if (!this.attachmentEnabled || this.locked || ![...(event.dataTransfer?.types || [])].includes('Files')) return;
      event.preventDefault();
      this.panel.classList.add('csn-dropping');
    });
    this.panel.addEventListener('dragleave', (event) => {
      if (!this.panel.contains(event.relatedTarget)) this.panel.classList.remove('csn-dropping');
    });
    this.panel.addEventListener('drop', (event) => {
      this.panel.classList.remove('csn-dropping');
      const files = [...(event.dataTransfer?.files || [])];
      if (!files.length || !this.attachmentEnabled) return;
      event.preventDefault();
      this.addSelectedFiles(files);
    });
    this.attachmentInput.addEventListener('change', (event) => {
      this.addSelectedFiles([...(event.target.files || [])]);
      // Reset, so picking the same file again still fires change.
      event.target.value = '';
    });

    this.renderAttachmentChips();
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
  // plain `rest`, the `files` sent with it and a muted `note` line. A
  // `markdown` message's text is markdown (appendMarkdown()).
  pushMessage(message) {
    this.messages.push({ id: ++this.messageId, ...message });
    this.render();
    this.config.onMessage?.(message);
  }

  // What a bubble shows, as a comparable string: if a message's content
  // changes under the same id (the greeting swapping on setLocale()), the
  // bubble's contents are updated in place instead of rebuilt.
  bubbleSig(message) {
    return JSON.stringify([
      message.from,
      message.text || '',
      message.strong || '',
      message.rest || '',
      message.files || [],
      message.note || '',
    ]);
  }

  // Append message text with its links clickable, like WhatsApp /
  // Messenger: text nodes and <a> elements only, never innerHTML.
  appendLinkified(parent, value) {
    const text = String(value || '');
    let cursor = 0;
    for (const { raw, href, index } of findUrls(text)) {
      if (index > cursor) parent.append(document.createTextNode(text.slice(cursor, index)));
      const link = this.messageLink(href);
      link.textContent = raw;
      parent.append(link);
      cursor = index + raw.length;
    }
    if (cursor < text.length) parent.append(document.createTextNode(text.slice(cursor)));
  }

  // A link in message text, opened in a new tab.
  messageLink(href) {
    const link = document.createElement('a');
    link.className = 'csn-message-link';
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  // Append a team reply's markdown (the assistant's bold names, lists):
  // marked only splits it into pieces, built here with DOM APIs like any
  // message, so nothing is parsed as HTML — a tag in a reply shows as
  // its text, and only web, mail and phone links become links.
  appendMarkdown(parent, value) {
    const box = document.createElement('div');
    box.className = 'csn-markdown';
    for (const token of lexer(String(value || ''), { gfm: true, breaks: true })) {
      this.appendMarkdownBlock(box, token);
    }
    parent.append(box);
  }

  appendMarkdownBlock(parent, token) {
    switch (token.type) {
      case 'space':
      case 'def':
        return;
      case 'paragraph':
        parent.append(this.markdownElement('p', token.tokens));
        return;
      case 'heading': {
        // A bold line: a chat bubble has no room for titles.
        const line = document.createElement('p');
        line.append(this.markdownElement('strong', token.tokens));
        parent.append(line);
        return;
      }
      case 'text':
        // A list item's text, when the list has no blank lines.
        this.appendMarkdownInline(parent, token.tokens ?? [token]);
        return;
      case 'list': {
        const list = document.createElement(token.ordered ? 'ol' : 'ul');
        if (token.ordered && token.start > 1) list.start = token.start;
        for (const item of token.items) {
          const entry = document.createElement('li');
          for (const child of item.tokens) this.appendMarkdownBlock(entry, child);
          list.append(entry);
        }
        parent.append(list);
        return;
      }
      case 'blockquote': {
        const quote = document.createElement('blockquote');
        for (const child of token.tokens) this.appendMarkdownBlock(quote, child);
        parent.append(quote);
        return;
      }
      case 'code': {
        const block = document.createElement('pre');
        block.append(document.createElement('code'));
        block.firstChild.textContent = token.text;
        parent.append(block);
        return;
      }
      case 'hr':
        parent.append(document.createElement('hr'));
        return;
      default: {
        // A table or raw HTML: as written.
        const raw = document.createElement('p');
        raw.textContent = token.raw;
        parent.append(raw);
      }
    }
  }

  appendMarkdownInline(parent, tokens = []) {
    for (const token of tokens) {
      switch (token.type) {
        case 'strong':
        case 'em':
          parent.append(this.markdownElement(token.type, token.tokens));
          break;
        case 'del':
          parent.append(this.markdownElement('s', token.tokens));
          break;
        case 'codespan': {
          const code = document.createElement('code');
          code.textContent = token.text;
          parent.append(code);
          break;
        }
        case 'br':
          parent.append(document.createElement('br'));
          break;
        case 'link':
        case 'image': {
          const target = /^(https?:|mailto:|tel:)/i.test(token.href) ? this.messageLink(token.href) : parent;
          if (token.tokens?.length) this.appendMarkdownInline(target, token.tokens);
          else target.append(document.createTextNode(token.text || token.href));
          if (target !== parent) parent.append(target);
          break;
        }
        default:
          // Text, an escaped character, or raw HTML: as text.
          if (token.tokens) this.appendMarkdownInline(parent, token.tokens);
          else parent.append(document.createTextNode(token.text ?? token.raw ?? ''));
      }
    }
  }

  markdownElement(tag, tokens) {
    const element = document.createElement(tag);
    this.appendMarkdownInline(element, tokens);
    return element;
  }

  // The preview metadata for a URL, from the cache when it was already
  // fetched (successfully or not) this session.
  linkPreview(url) {
    if (!this.linkPreviewCache.has(url)) {
      this.linkPreviewCache.set(url, this.fetchLinkPreview(url).catch(() => null));
    }
    return this.linkPreviewCache.get(url);
  }

  // Fetch a link's preview metadata. With a host `linkPreviewUrl`
  // endpoint, that endpoint returns the metadata as JSON — the reliable
  // path, since it can read Open Graph tags server-side. Without one,
  // the page itself is fetched and parsed; most sites block that with
  // CORS, which fails silently (no card, the link stays clickable).
  async fetchLinkPreview(url) {
    try {
      const endpoint = this.config.linkPreviewUrl;
      if (endpoint) {
        const separator = endpoint.includes('?') ? '&' : '?';
        const response = await fetch(`${endpoint}${separator}url=${encodeURIComponent(url)}`, {
          headers: { Accept: 'application/json' },
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
        });
        if (!response.ok) return null;
        return normalisePreview(await response.json(), url);
      }

      const response = await fetch(url, {
        headers: { Accept: 'text/html' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
      if (!response.ok) return null;
      return parseLinkPreview(await response.text(), url);
    } catch {
      return null;
    }
  }

  // The preview card for a link: image, site/domain, title and
  // description — the whole card opens the link in a new tab. Every
  // text goes in with textContent, never innerHTML.
  linkPreviewCard(url, preview) {
    const card = document.createElement('a');
    card.className = 'csn-link-preview';
    card.href = url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.dataset.url = url;

    if (preview.image) {
      const image = document.createElement('img');
      image.className = 'csn-link-preview-image';
      image.src = preview.image;
      image.alt = '';
      card.append(image);
    }

    const body = document.createElement('span');
    body.className = 'csn-link-preview-body';
    if (preview.siteName) {
      const site = document.createElement('span');
      site.className = 'csn-link-preview-site';
      site.textContent = preview.siteName;
      body.append(site);
    }
    if (preview.title) {
      const title = document.createElement('span');
      title.className = 'csn-link-preview-title';
      title.textContent = preview.title;
      body.append(title);
    }
    if (preview.description) {
      const description = document.createElement('span');
      description.className = 'csn-link-preview-description';
      description.textContent = preview.description;
      body.append(description);
    }
    card.append(body);
    return card;
  }

  // Show the preview card for a message's first link, once its metadata
  // arrives. Nothing shows while loading; the card is inserted into its
  // own bubble (before the anchor fillBubble left for it), so the rest
  // of the list is never rebuilt. A direct image/video/PDF link is shown
  // inline by fillBubble instead — never both.
  addLinkPreview(bubble, message, anchor, first) {
    if (!first || mediaKind(first.href)) return;
    this.linkPreview(first.href)
      .then((preview) => {
        if (!preview || anchor.parentNode !== bubble) return;
        if (bubble.querySelector('.csn-link-preview')) return;
        bubble.insertBefore(this.linkPreviewCard(first.href, preview), anchor);
        this.scrollToBottom();
      })
      .catch(() => {});
  }

  // A PDF shown as a preview box in a bubble: the browser's native
  // viewer (first page, toolbar/panes hidden where the fragment is
  // supported) over a file-name bar. The inline iframe takes no pointer
  // events, so it can never trap the chat's scroll or touch — the
  // transparent button over it opens the full PDF in the lightbox. The
  // name bar is a plain link to the PDF in a new tab, so it still works
  // as a fallback when the inline viewer cannot load.
  pdfPreviewElement(src, label, trusted = false) {
    const box = document.createElement('div');
    box.className = 'csn-pdf-preview';

    const frame = document.createElement('iframe');
    frame.className = 'csn-pdf-preview-frame';
    frame.src = `${src}${src.includes('#') ? '&' : '#'}toolbar=0&navpanes=0`;
    frame.title = label;
    frame.loading = 'lazy';
    frame.tabIndex = -1;
    frame.setAttribute('aria-hidden', 'true');
    box.append(frame);

    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'csn-pdf-preview-open';
    open.title = label;
    open.setAttribute('aria-label', `Open PDF preview: ${label}`);
    open.addEventListener('click', () => this.openLightbox(src, label, open, 'pdf', [], trusted));
    box.append(open);

    const name = document.createElement('a');
    name.className = 'csn-pdf-preview-name';
    name.href = src;
    name.target = '_blank';
    name.rel = 'noopener noreferrer';
    name.title = label;
    name.textContent = `📄 ${label}`;
    box.append(name);

    return box;
  }

  // An image, video or PDF shown inline in a bubble, like WhatsApp /
  // Messenger. An image is a thumbnail button — clicking it opens the
  // full preview (lightbox). A video plays inline with its controls. A
  // PDF shows in a preview box — clicking it opens the full viewer in
  // the lightbox. The src is set as a DOM property and only ever an
  // http(s) address (checked by the caller), never innerHTML.
  //
  // A picture Helpdesk sent with its `thumbnail` shows that small copy, the
  // full one opening in the lightbox; with its width and height, its place
  // is kept while it loads, so the chat doesn't jump. `gallery` is the
  // message's pictures, for the lightbox's arrows; in a grid the tile's
  // size is the grid's.
  mediaElement(src, kind, label, file = null, gallery = [], inGrid = false, trusted = false) {
    if (kind === 'pdf') return this.pdfPreviewElement(src, label, trusted);

    if (kind === 'video') {
      const video = document.createElement('video');
      video.className = 'csn-message-media csn-message-video';
      video.controls = true;
      video.preload = 'metadata';
      video.playsInline = true;
      video.src = src;
      video.title = label;
      video.setAttribute('aria-label', label);
      video.textContent = label;
      return video;
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'csn-message-media-button';
    button.title = label;
    button.setAttribute('aria-label', `Open image preview: ${label}`);

    const image = document.createElement('img');
    image.className = 'csn-message-media csn-message-image';
    image.src = safeHttpUrl(file?.thumbnail) || src;
    image.alt = label;
    image.title = label;
    image.loading = 'lazy';
    image.decoding = 'async';
    const width = Number(file?.width);
    const height = Number(file?.height);
    if (width > 0 && height > 0 && !inGrid) {
      image.style.aspectRatio = `${width} / ${height}`;
      image.style.width = `min(100%, ${Math.round((MEDIA_MAX_HEIGHT * width) / height)}px, ${width}px)`;
    }
    button.append(image);
    button.addEventListener('click', () => this.openLightbox(src, label, button, 'image', gallery, trusted));
    return button;
  }

  // The lightbox's next (+1) or previous (-1) picture of its message,
  // round from the last to the first.
  stepLightbox(step) {
    const count = this.lightboxGallery.length;
    if (!count) return;
    this.lightboxIndex = (this.lightboxIndex + step + count) % count;
    const { src, label, trusted } = this.lightboxGallery[this.lightboxIndex];
    // Gallery entries were validated when built; re-check anyway, with
    // the same rule: only a widget-created local file may be a blob:.
    const safeSrc = trusted && typeof src === 'string' && src.startsWith('blob:') ? src : safeHttpUrl(src);
    if (!safeSrc) return;
    this.lightboxImage.src = safeSrc;
    this.lightboxImage.alt = label || '';
    this.lightbox.setAttribute('aria-label', label ? `Image preview: ${label}` : 'Image preview');
  }

  // Full image/PDF preview over the chat, inside the Shadow DOM so the
  // host page's CSS cannot break it. A PDF gets the browser's full
  // viewer (no toolbar=0 fragment) so every page can be read and
  // scrolled. Opening/closing never touches the chat panel's state.
  // `trusted` is set only for a file this widget created locally (the
  // visitor's own just-sent attachment, shown from its blob: object
  // URL). Everything else must be http(s), so a remote message still
  // cannot smuggle a blob:/data: address into the lightbox.
  openLightbox(src, label, returnFocus, kind = 'image', gallery = [], trusted = false) {
    const safeSrc =
      trusted && typeof src === 'string' && src.startsWith('blob:') ? src : safeHttpUrl(src);
    if (!safeSrc || !this.lightbox) return;
    this.lightboxReturnFocus = returnFocus || this.shadow.activeElement || null;

    // Arrows only for a message's several pictures.
    this.lightboxGallery = kind === 'image' && gallery.length > 1 ? gallery : [];
    this.lightboxIndex = Math.max(0, this.lightboxGallery.findIndex((item) => item.src === safeSrc));
    this.lightboxPrevBtn.hidden = this.lightboxNextBtn.hidden = !this.lightboxGallery.length;

    if (kind === 'pdf') {
      this.lightboxImage.hidden = true;
      this.lightboxImage.removeAttribute('src');
      this.lightboxImage.alt = '';
      this.lightboxPdf.src = safeSrc;
      this.lightboxPdf.title = label || 'PDF preview';
      this.lightboxPdf.hidden = false;
      this.lightbox.setAttribute('aria-label', label ? `PDF preview: ${label}` : 'PDF preview');
      this.lightboxCloseBtn.setAttribute('aria-label', 'Close PDF preview');
    } else {
      this.lightboxPdf.hidden = true;
      this.lightboxPdf.removeAttribute('src');
      this.lightboxImage.src = safeSrc;
      this.lightboxImage.alt = label || '';
      this.lightboxImage.hidden = false;
      this.lightbox.setAttribute('aria-label', label ? `Image preview: ${label}` : 'Image preview');
      this.lightboxCloseBtn.setAttribute('aria-label', 'Close image preview');
    }

    // Reopening while a close fade is still running cancels the pending
    // hide, so the preview simply fades back in.
    this.cancelLightboxClose();
    const seq = ++this.lightboxSeq;
    this.lightbox.hidden = false;
    this.lightboxCloseBtn.focus();
    // Shown first without the open class (faded out, slightly scaled
    // down), then the class lands next frame so the transition runs —
    // the same pattern as the panel's csn-entering animation.
    requestAnimationFrame(() => {
      if (seq === this.lightboxSeq && !this.lightbox.hidden && !this.lightboxClosing) {
        this.lightbox.classList.add('csn-lightbox-open');
      }
    });
  }

  // Visitors who ask their system for reduced motion get the preview
  // instantly, with no fade or zoom.
  prefersReducedMotion() {
    try {
      return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }

  cancelLightboxClose() {
    if (this.lightboxCloseTimer) clearTimeout(this.lightboxCloseTimer);
    this.lightboxCloseTimer = null;
    this.lightboxFinishClose = null;
    this.lightboxClosing = false;
  }

  closeLightbox() {
    if (!this.lightbox || this.lightbox.hidden || this.lightboxClosing) return;
    this.lightboxSeq++;
    this.lightbox.classList.remove('csn-lightbox-open');

    const finish = () => {
      this.cancelLightboxClose();
      this.lightbox.hidden = true;
      // Cleared only once the fade is over, so the image/PDF does not
      // vanish from under the fading backdrop.
      this.lightboxImage.removeAttribute('src');
      this.lightboxImage.alt = '';
      this.lightboxPdf.hidden = true;
      this.lightboxPdf.removeAttribute('src');
      this.lightboxGallery = [];
      this.lightboxPrevBtn.hidden = this.lightboxNextBtn.hidden = true;
      const returnFocus = this.lightboxReturnFocus;
      this.lightboxReturnFocus = null;
      if (returnFocus?.isConnected) returnFocus.focus();
    };

    if (this.prefersReducedMotion()) {
      finish();
      return;
    }

    // Fade/zoom out first; transitionend (see buildDom) or this fallback
    // timer then hides the overlay for real.
    this.lightboxClosing = true;
    this.lightboxFinishClose = finish;
    this.lightboxCloseTimer = setTimeout(finish, LIGHTBOX_MS + 60);
  }

  // One attachment sent with a message: an image/video/PDF shows inline,
  // anything else keeps the plain "📎 name" file link. An attachment
  // whose address is not http(s) is skipped rather than rendered.
  attachmentElement(file, gallery = [], inGrid = false) {
    const rawSrc = file?.src || file?.url || '';
    // A file the visitor just picked shows from its local object URL.
    // Only descriptors this widget created carry `local`, so a remote
    // message still cannot smuggle a blob:/data: address in.
    const trusted = Boolean(file?.local && typeof rawSrc === 'string' && rawSrc.startsWith('blob:'));
    const src = trusted ? rawSrc : safeHttpUrl(rawSrc);
    if (!src) return null;
    const label = fileLabel(file, src);
    const kind = mediaKind(file);
    if (kind) return this.mediaElement(src, kind, label, file, gallery, inGrid, trusted);

    const link = document.createElement('a');
    link.className = 'csn-file-link';
    link.href = src;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = `📎 ${label}`;
    return link;
  }

  // Fill a bubble with a message's contents. Built with DOM APIs on
  // purpose: a visitor's message (or an operator's) is never parsed as
  // HTML.
  fillBubble(bubble, message) {
    bubble.className = `csn-message csn-message-${message.from === 'user' ? 'user' : 'bot'}`;
    bubble.replaceChildren();
    if (message.markdown) this.appendMarkdown(bubble, message.text);
    else this.appendLinkified(bubble, message.text || '');
    if (message.strong) {
      const strong = document.createElement('strong');
      strong.textContent = message.strong;
      bubble.append(strong);
    }
    if (message.rest) this.appendLinkified(bubble, message.rest);

    // Invisible anchor where the link preview card will land, below the
    // text and above any files / note, when its metadata arrives. When
    // the first link is a direct image/video/PDF file, the media itself
    // shows inline here instead of a preview card — no double preview;
    // the link in the text stays clickable either way.
    const previewAnchor = document.createComment('csn-link-preview');
    bubble.append(previewAnchor);
    const firstLink = findUrls(message.text)[0] || findUrls(message.rest)[0];
    const firstLinkKind = firstLink ? mediaKind(firstLink.href) : null;
    if (firstLink && firstLinkKind) {
      bubble.insertBefore(
        this.mediaElement(firstLink.href, firstLinkKind, fileLabel(null, firstLink.href)),
        previewAnchor,
      );
    } else {
      this.addLinkPreview(bubble, message, previewAnchor, firstLink);
    }

    // Several pictures sit in a grid, first, and the lightbox steps
    // through them; any other file follows on its own.
    const files = message.files || [];
    const pictures = files.filter((file) => mediaKind(file) === 'image');
    const grid = pictures.length > 1 ? document.createElement('div') : null;
    if (grid) {
      grid.className = 'csn-media-grid';
      bubble.append(grid);
    }
    const gallery = pictures
      .map((file) => {
        const rawSrc = file?.src || file?.url || '';
        // A just-sent local picture keeps its blob: address (and its
        // trust flag, so the lightbox arrows can step onto it); a
        // remote picture must be http(s) as always.
        const trusted = Boolean(file?.local && typeof rawSrc === 'string' && rawSrc.startsWith('blob:'));
        return {
          src: trusted ? rawSrc : safeHttpUrl(rawSrc),
          label: fileLabel(file, rawSrc),
          trusted,
        };
      })
      .filter((item) => item.src);
    for (const file of files) {
      const inGrid = Boolean(grid) && pictures.includes(file);
      const attachment = this.attachmentElement(file, gallery, inGrid);
      if (attachment) (inGrid ? grid : bubble).append(attachment);
    }

    if (message.note) {
      const note = document.createElement('small');
      note.textContent = message.note;
      bubble.append(note);
    }
  }

  // A reply's course and session cards (Helpdesk's blocks), in a row that
  // scrolls sideways under its bubble, with an arrow on each side while
  // there are more cards that way: built once, removed with it.
  renderCards(message, bubble) {
    if (this.cardEls.has(message.id)) return;

    const track = document.createElement('div');
    track.className = 'csn-cards-track';
    for (const block of message.blocks || []) {
      for (const item of block.items || []) {
        const card = block.type === 'course_cards' ? this.courseCard(item)
          : block.type === 'session_cards' ? this.sessionCard(item)
          : null;
        if (card) track.append(card);
      }
    }
    if (!track.childElementCount) return;

    const row = document.createElement('div');
    row.className = 'csn-cards';
    row.append(track, this.cardsArrow(track, -1), this.cardsArrow(track, 1));
    track.addEventListener('scroll', () => this.updateCardArrows(row), { passive: true });

    bubble.after(row);
    this.cardEls.set(message.id, row);
    this.updateCardArrows(row);
    this.cardsObserver?.observe(track);
  }

  // A reply's buttons that open a page (Helpdesk's "links" block): a
  // course enrollment's Pay button and the one that opens the course,
  // under its bubble and cards, in a new tab, http(s) only; the course
  // enrolled in just now (kind "enrolled") in a success card, above its
  // bubble: the news first, then what comes next. Built once, removed
  // with it.
  renderLinks(message, bubble) {
    if (this.linkEls.has(message.id)) return;

    const row = document.createElement('div');
    row.className = 'csn-links';
    for (const block of message.blocks || []) {
      if (block.type !== 'links') continue;
      for (const item of block.items || []) {
        const href = safeHttpUrl(item?.url);
        if (!href || typeof item.label !== 'string' || !item.label.trim()) continue;

        const link = document.createElement('a');
        link.className = 'csn-link-btn';
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.innerHTML = icon(item.kind === 'pay' ? 'lock' : 'arrow-right', 16);
        link.append(item.label.trim());
        const course = item.kind === 'enrolled' && typeof item.course === 'string' ? item.course.trim() : '';
        row.append(course ? this.enrolledCard(course, link) : link);
      }
    }
    if (!row.childElementCount) return;

    if (row.querySelector('.csn-enrolled')) {
      row.classList.add('csn-links-top');
      bubble.before(row);
    } else {
      (this.cardEls.get(message.id) || bubble).after(row);
    }
    this.linkEls.set(message.id, row);
  }

  // The success card of a course enrolled in just now: a green tick,
  // "You're enrolled", the course's title, and its button.
  enrolledCard(course, link) {
    const tick = document.createElement('span');
    tick.className = 'csn-enrolled-tick';
    tick.innerHTML = icon('check', 20);

    const title = document.createElement('strong');
    title.textContent = this.t.enrolled;
    const name = document.createElement('span');
    name.textContent = course;
    const text = document.createElement('div');
    text.className = 'csn-enrolled-text';
    text.append(title, name);

    const head = document.createElement('div');
    head.className = 'csn-enrolled-head';
    head.append(tick, text);

    const card = document.createElement('div');
    card.className = 'csn-enrolled';
    card.append(head, link);
    return card;
  }

  // The arrow that scrolls a card row one card back (-1) or on (1).
  cardsArrow(track, step) {
    const arrow = document.createElement('button');
    arrow.type = 'button';
    arrow.className = `csn-cards-arrow ${step < 0 ? 'csn-cards-prev' : 'csn-cards-next'}`;
    arrow.setAttribute('aria-label', step < 0 ? 'Previous' : 'Next');
    arrow.innerHTML = icon(step < 0 ? 'chevron-left' : 'chevron-right', 20);
    arrow.hidden = true;
    arrow.addEventListener('click', () => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({ left: step * (card.offsetWidth + gap), behavior: this.prefersReducedMotion() ? 'auto' : 'smooth' });
    });
    return arrow;
  }

  // Each arrow shows only while there is more of the row its way.
  updateCardArrows(row) {
    const track = row.querySelector('.csn-cards-track');
    const [prev, next] = row.querySelectorAll('.csn-cards-arrow');
    const end = track.scrollWidth - track.clientWidth;
    prev.hidden = track.scrollLeft <= 2;
    next.hidden = track.scrollLeft >= end - 2;
  }

  // The replies to tap of the team's last message, while it is the chat's last.
  lastButtons() {
    const last = this.messages[this.messages.length - 1];
    if (last?.from !== 'bot') return [];
    const block = (last.blocks || []).find((each) => each.type === 'buttons');
    return (block?.items || []).filter((item) => typeof item === 'string' && item.trim());
  }

  // A course: its picture, name, price and a link to its page, and an
  // Enroll button under them that asks to enroll in it, as the visitor's
  // message (as a reply to tap does). The card is no link itself: a
  // button can't sit in one.
  courseCard(course) {
    const open = this.cardLink(course.url);
    if (!open) return null;
    open.className = 'csn-card-open';

    const media = document.createElement('div');
    media.className = 'csn-card-media';
    if (course.image && normaliseUrl(course.image)) {
      const image = document.createElement('img');
      image.src = normaliseUrl(course.image);
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      media.append(image);
    }

    const price = document.createElement('span');
    price.className = 'csn-card-price';
    if (course.price === 0) {
      price.textContent = this.t.free;
    } else if (typeof course.price === 'number') {
      if (course.regular_price > course.price) {
        const was = document.createElement('s');
        was.textContent = this.formatPrice(course.regular_price);
        price.append(was);
      }
      const period = this.t.pricePeriods?.[course.period];
      price.append(`${this.formatPrice(course.price)}${period ? ` ${period}` : ''}`);
    }

    open.append(media, this.cardBody(course.title, null, price, this.t.viewCourse));

    const enroll = document.createElement('button');
    enroll.type = 'button';
    enroll.className = 'csn-card-enroll';
    enroll.textContent = this.t.enroll;
    enroll.addEventListener('click', () => this.send(
      typeof this.t.enrollIn === 'function' ? this.t.enrollIn(course.title) : `${this.t.enroll}: ${course.title}`,
    ));

    const card = document.createElement('div');
    card.className = 'csn-card';
    card.append(open, enroll);
    return card;
  }

  // An exam session: its date, exam and level, city, price and a link to
  // its page, and a Register button under them that asks to register for
  // it here, as the visitor's message (as a course card's Enroll button
  // does), with its level, city and date, which tell it from the others.
  sessionCard(session) {
    const open = this.cardLink(session.url);
    if (!open) return null;
    open.className = 'csn-card-open';

    const date = document.createElement('div');
    date.className = 'csn-card-date';
    date.textContent = this.formatDate(session.date);

    const price = document.createElement('span');
    price.className = 'csn-card-price';
    if (typeof session.price === 'number') {
      const amount = this.formatPrice(session.price);
      price.textContent = session.from && typeof this.t.priceFrom === 'function' ? this.t.priceFrom(amount) : amount;
    }

    const meta = [session.level, session.city].filter(Boolean).join(' · ');
    open.append(date, this.cardBody(session.title || session.level || '', meta, price, this.t.viewExam || this.t.viewCourse));

    const exam = session.level || session.title || '';
    const where = [session.city, this.formatDate(session.date)].filter(Boolean).join(', ');
    const register = document.createElement('button');
    register.type = 'button';
    register.className = 'csn-card-enroll';
    register.textContent = this.t.register;
    register.addEventListener('click', () => this.send(
      typeof this.t.registerFor === 'function' ? this.t.registerFor(exam, where) : `${this.t.register}: ${exam} (${where})`,
    ));

    const card = document.createElement('div');
    card.className = 'csn-card';
    card.append(open, register);
    return card;
  }

  // A card: a link to its page in a new tab, http(s) only.
  cardLink(url) {
    const href = typeof url === 'string' ? normaliseUrl(url) : null;
    if (!href) return null;

    const card = document.createElement('a');
    card.className = 'csn-card';
    card.href = href;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    return card;
  }

  cardBody(title, meta, price, action) {
    const body = document.createElement('span');
    body.className = 'csn-card-body';

    const name = document.createElement('span');
    name.className = 'csn-card-title';
    name.textContent = title;
    body.append(name);

    if (meta) {
      const line = document.createElement('span');
      line.className = 'csn-card-meta';
      line.textContent = meta;
      body.append(line);
    }
    if (price.childNodes.length) body.append(price);

    const link = document.createElement('span');
    link.className = 'csn-card-action';
    link.textContent = `${action} →`;
    body.append(link);
    return body;
  }

  // A price in euros, in the chat's language; whole euros without cents.
  formatPrice(value) {
    try {
      return new Intl.NumberFormat(this.config.locale || 'en', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: value % 1 ? 2 : 0,
      }).format(value);
    } catch {
      return `€${value}`;
    }
  }

  // A YYYY-MM-DD date as the day, short month and year, in the chat's language.
  formatDate(value) {
    const [year, month, day] = String(value || '').split('-').map(Number);
    if (!year || !month || !day) return String(value || '');
    try {
      return new Intl.DateTimeFormat(this.config.locale || 'en', { day: 'numeric', month: 'short', year: 'numeric' })
        .format(new Date(year, month - 1, day));
    } catch {
      return String(value);
    }
  }

  render() {
    // Append-only message bubbles, keyed by message id: a new message
    // appends one bubble, a socket typing event touches none — the list
    // is never torn down and rebuilt (that flashed like a reload and
    // dropped the phone/name form's focus). Bubbles whose message is gone
    // (start() / resume() reset this.messages) are removed.
    const liveIds = new Set();
    for (const message of this.messages) {
      if (message.id === undefined) message.id = ++this.messageId;
      liveIds.add(message.id);
    }
    for (const [id, bubble] of this.bubbleEls) {
      if (!liveIds.has(id)) {
        bubble.remove();
        const cards = this.cardEls.get(id);
        if (cards) this.cardsObserver?.unobserve(cards.firstElementChild);
        cards?.remove();
        this.linkEls.get(id)?.remove();
        this.bubbleEls.delete(id);
        this.bubbleSigs.delete(id);
        this.cardEls.delete(id);
        this.linkEls.delete(id);
      }
    }

    // New bubbles go in before the dynamic elements (typing dots, then
    // the step form), which always sit after the messages.
    const dynamicEl = () => {
      if (this.typingEl?.parentNode === this.messagesEl) return this.typingEl;
      if (this.stepFormEl?.parentNode === this.messagesEl) return this.stepFormEl;
      return null;
    };

    for (const message of this.messages) {
      let bubble = this.bubbleEls.get(message.id);
      if (!bubble) {
        // A div, not a p: a markdown reply holds paragraphs and lists.
        bubble = document.createElement('div');
        this.fillBubble(bubble, message);
        this.bubbleEls.set(message.id, bubble);
        this.bubbleSigs.set(message.id, this.bubbleSig(message));
        this.messagesEl.insertBefore(bubble, dynamicEl());
      } else if (this.bubbleSigs.get(message.id) !== this.bubbleSig(message)) {
        // Same message, new wording (setLocale() greeting swap): update
        // the contents, keep the element.
        this.fillBubble(bubble, message);
        this.bubbleSigs.set(message.id, this.bubbleSig(message));
      }
      this.renderCards(message, bubble);
      this.renderLinks(message, bubble);
    }

    // Typing dots: one element, shown/hidden — never rebuilt per event.
    if (this.typing || this.replying) {
      if (!this.typingEl) {
        this.typingEl = document.createElement('div');
        this.typingEl.className = 'csn-typing';
        this.typingEl.append(
          document.createElement('span'),
          document.createElement('span'),
          document.createElement('span'),
        );
        this.messagesEl.insertBefore(
          this.typingEl,
          this.stepFormEl?.parentNode === this.messagesEl ? this.stepFormEl : null,
        );
      }
    } else if (this.typingEl) {
      this.typingEl.remove();
      this.typingEl = null;
    }

    // Phone / name form: while the same step is showing, the existing
    // form stays — recreating it would drop the visitor's focus and
    // typed value on every socket event. Its texts (locale, phone error)
    // are updated in place instead.
    const formStep = !this.typing && (this.step === 'phone' || this.step === 'name') ? this.step : null;
    if (!formStep) {
      this.stepFormEl?.remove();
      this.stepFormEl = null;
      this.stepFormStep = null;
    } else if (this.stepFormEl && this.stepFormStep === formStep) {
      this.updateStepForm();
    } else {
      this.stepFormEl?.remove();
      this.stepFormEl = formStep === 'phone' ? this.phoneForm() : this.nameForm();
      this.stepFormStep = formStep;
      this.messagesEl.append(this.stepFormEl);
    }

    // Quick-reply chips: on the greeting step the host's suggestions
    // (unless turned off with isSuggestionsShow: false); in the chat the
    // replies to tap of the team's last message, until the visitor writes.
    let chips = [];
    if (this.step === 'greet' && this.showSuggestions) chips = this.suggestions;
    if (this.step === 'chat' && !this.replying) chips = this.lastButtons();
    const showSuggestions = !this.typing && chips.length > 0;
    this.suggestionsEl.hidden = !showSuggestions;
    if (showSuggestions) {
      this.suggestionsEl.replaceChildren();
      for (const suggestion of chips) {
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

  // Refresh the showing phone/name form's texts in place — locale strings
  // and the phone error — without recreating it, so the input keeps its
  // value and focus.
  updateStepForm() {
    const form = this.stepFormEl;
    if (!form) return;

    if (this.stepFormStep === 'phone') {
      const input = form.querySelector('input');
      input.placeholder = this.t.phonePlaceholder;
      input.setAttribute('aria-label', this.t.phoneAriaLabel);
      if (input.value !== this.phone) input.value = this.phone;
      this.phoneField = input;

      let error = form.querySelector('.csn-error');
      if (this.phoneError) {
        if (!error) {
          error = document.createElement('p');
          error.className = 'csn-error';
          form.insertBefore(error, form.querySelector('.csn-privacy'));
        }
        error.textContent = this.phoneError;
      } else {
        error?.remove();
      }

      form.querySelector('.csn-privacy').textContent = this.t.phonePrivacy;
      form.querySelector('.csn-form-actions button').textContent = this.t.phoneContinue;
    } else if (this.stepFormStep === 'name') {
      const input = form.querySelector('input');
      input.placeholder = this.t.namePlaceholder;
      input.setAttribute('aria-label', this.t.namePlaceholder);
      if (input.value !== this.name) input.value = this.name;
      this.nameField = input;

      const [skip, submit] = form.querySelectorAll('.csn-form-actions button');
      skip.textContent = this.t.nameSkip;
      submit.textContent = this.t.phoneContinue;
    }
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

  // ---------- attachments (opt-in) ----------

  // Turn the attach button on/off live. Turning it off drops any files
  // picked but not sent; the open chat is kept either way.
  setAttachment(value) {
    this.attachmentEnabled = value === true;
    this.config.attachment = this.attachmentEnabled;
    if (!this.attachmentEnabled) this.clearSelectedFiles();
    this.renderAttachmentChips();
    this.updateComposer();
  }

  clearSelectedFiles() {
    for (const selected of this.selectedFiles) {
      if (selected.url) {
        try { URL.revokeObjectURL(selected.url); } catch { /* already gone */ }
      }
    }
    this.selectedFiles = [];
  }

  // Files the visitor picked: phone photos shrunk first (shrinkPhoto(), so
  // a big one isn't refused for its size), validated (count, size, type),
  // previewed as chips above the composer, sent with the next message. A
  // rejected file gets one localized bot message per reason, and is not
  // queued.
  async addSelectedFiles(picked) {
    if (!this.attachmentEnabled || this.locked || this.typing) return;
    const files = await Promise.all(picked.map(shrinkPhoto));
    const errors = new Set();

    for (const file of files) {
      if (this.selectedFiles.length >= MAX_ATTACHMENTS) {
        errors.add(this.t.attachmentTooMany);
        continue;
      }
      if (!isAllowedAttachment(file)) {
        errors.add(this.t.attachmentTypeNotAllowed);
        continue;
      }
      if (file.size > MAX_ATTACHMENT_BYTES) {
        errors.add(this.t.attachmentTooLarge);
        continue;
      }
      let url = '';
      try {
        url = URL.createObjectURL(file);
      } catch {
        url = '';
      }
      this.selectedFiles.push({ id: ++this.selectedFileId, file, url });
    }

    this.renderAttachmentChips();
    this.updateComposer();
    for (const error of errors) this.pushMessage({ from: 'bot', text: error });
  }

  removeSelectedFile(id) {
    const index = this.selectedFiles.findIndex((selected) => selected.id === id);
    if (index === -1) return;
    const [removed] = this.selectedFiles.splice(index, 1);
    if (removed.url) {
      try { URL.revokeObjectURL(removed.url); } catch { /* already gone */ }
    }
    this.renderAttachmentChips();
    this.updateComposer();
  }

  // Preview chips for the picked files. Rebuilt only when the selection
  // (or locale) changes — never on a socket event, so a remove button
  // keeps focus while the team is typing.
  renderAttachmentChips() {
    if (!this.attachmentPreviewsEl) return;
    const show = this.attachmentEnabled && this.selectedFiles.length > 0;
    this.attachmentPreviewsEl.hidden = !show;
    this.attachmentPreviewsEl.replaceChildren();
    if (!show) return;

    for (const selected of this.selectedFiles) {
      const chip = document.createElement('div');
      chip.className = 'csn-attachment-chip';

      if (selected.url && mediaKind({ name: selected.file.name, type: selected.file.type }) === 'image') {
        const thumb = document.createElement('img');
        thumb.className = 'csn-attachment-thumb';
        thumb.src = selected.url;
        thumb.alt = '';
        chip.append(thumb);
      }

      const meta = document.createElement('span');
      meta.className = 'csn-attachment-meta';
      const name = document.createElement('span');
      name.className = 'csn-attachment-name';
      name.textContent = selected.file.name;
      name.title = selected.file.name;
      const size = document.createElement('span');
      size.className = 'csn-attachment-size';
      size.textContent = formatFileSize(selected.file.size);
      meta.append(name, size);
      chip.append(meta);

      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'csn-attachment-remove';
      remove.textContent = '×';
      remove.setAttribute('aria-label', `${this.t.removeAttachment}: ${selected.file.name}`);
      remove.title = this.t.removeAttachment;
      remove.addEventListener('click', () => this.removeSelectedFile(selected.id));
      chip.append(remove);

      this.attachmentPreviewsEl.append(chip);
    }
  }

  updateComposer() {
    this.composer.placeholder = this.locked ? this.t.composerLockedPlaceholder : this.t.composerPlaceholder;
    this.composer.disabled = this.locked;
    const hasText = !!this.composer.value.trim();
    const hasFiles = this.attachmentEnabled && this.selectedFiles.length > 0;
    this.sendBtn.disabled = this.locked || this.typing || (!hasText && !hasFiles);
    // The attach button exists only when the host opted in, and follows
    // the composer's locking (phone/name steps, bot typing).
    this.attachBtn.hidden = !this.attachmentEnabled;
    this.attachBtn.disabled = this.locked || this.typing;
    this.attachBtn.setAttribute('aria-label', this.t.attachFile);
    this.attachBtn.title = this.t.attachFile;
    if (this.attachmentPreviewsEl) {
      this.attachmentPreviewsEl.hidden = !(this.attachmentEnabled && this.selectedFiles.length > 0);
    }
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

  // Welcome message, in two parts from the locale's strings only: the
  // title (greetingStrong) is shown bold, the message (greetingRest) as
  // normal text after it — exactly like the original default
  // ("Welcome to CSN Assistant 👋" bold, then "I can help you…" below it).
  // A host changes either part through `config`, per locale.
  // The line break below the title is built in — a host never needs to
  // put `\n` in the title (or at the start of the message) to get it.
  greetingMessage() {
    const title = this.t.greetingStrong;
    const body = this.t.greetingRest.replace(/^\s+/, '');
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
    this.firstAttachments = [];
    this.clearSelectedFiles();
    this.renderAttachmentChips();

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
    // Picked files go with a composer send; a suggestion chip (explicit
    // text) sends only its text and leaves the picked files queued.
    const picked = text === undefined && this.attachmentEnabled ? this.selectedFiles : [];
    if ((!body && !picked.length) || this.locked || this.typing) return;

    const files = picked.map((selected) => selected.file);
    const descriptors = picked.map((selected) => ({
      src: selected.url,
      name: selected.file.name,
      type: selected.file.type,
      local: true,
    }));

    this.composer.value = '';
    if (picked.length) {
      // The object URLs now belong to the optimistic bubble below, so
      // they are kept, not revoked.
      this.selectedFiles = [];
      this.renderAttachmentChips();
    }
    this.updateComposer();
    this.pushMessage({
      from: 'user',
      text: body,
      ...(descriptors.length ? { files: descriptors } : {}),
    });

    if (this.step === 'greet') {
      this.firstMessage = body;
      this.firstAttachments = files;
      this.askPhone();
    } else {
      this.post(body, files, this.messages[this.messages.length - 1].id);
    }
  }

  // How much of a message's files has gone up: a thin bar along the
  // bottom of its bubble, gone once the upload is over (null).
  uploadProgress(messageId, share) {
    const bubble = this.bubbleEls.get(messageId);
    if (!bubble) return;
    let bar = bubble.querySelector('.csn-upload-progress');
    if (share === null) {
      bar?.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement('span');
      bar.className = 'csn-upload-progress';
      bar.append(document.createElement('span'));
      bubble.append(bar);
    }
    bar.firstChild.style.width = `${Math.round(share * 100)}%`;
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
    // What the first message was about, from the locale's words for it:
    // any one of them, anywhere in the message, in any case.
    const firstMessage = this.firstMessage.toLowerCase();
    const isAbout = (words) => words.some((word) => firstMessage.includes(word.toLowerCase()));

    if (isAbout(this.t.serviceWords)) {
      await this.botSay({ text: `${greeting}${this.t.greetingService}`, note });
    } else if (isAbout(this.t.documentsWords)) {
      await this.botSay({ text: `${greeting}${this.t.greetingDocuments}`, note });
    } else if (isAbout(this.t.operatorWords)) {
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

    if (current === this.run) {
      const firstFiles = this.firstAttachments;
      this.firstAttachments = [];
      this.post(this.firstMessage, firstFiles);
    }
  }

  // Sends the visitor's message to the team, once the ones before it have
  // gone, so Helpdesk keeps them in the order written; the reply comes on
  // the socket (onChatEvent).
  post(body, files = [], messageId = null) {
    const current = this.run;

    // Helpdesk drops a reply being written when the visitor writes again:
    // the next one answers both.
    this.replying = false;
    this.render();

    this.sending = this.sending.then(async () => {
      try {
        if (files.length) {
          // Its bubble shows the upload's progress (uploadProgress()).
          const onProgress = messageId === null ? null : (share) => this.uploadProgress(messageId, share);
          try {
            await this.api.sendMessageWithAttachments(this.token, body, files, onProgress);
          } finally {
            if (onProgress) this.uploadProgress(messageId, null);
          }
        } else {
          await this.api.sendMessage(this.token, body);
        }
      } catch (error) {
        if (current !== this.run) return;

        // The token expired: their number again, and this message goes out
        // after it. One sent meanwhile is refused too: it goes out along
        // with the first, and the number is asked once.
        if (error.status === 401) {
          this.signOut();

          // The File objects are kept in memory, so an attachment
          // message goes out again after re-signup, files included.
          if (this.locked) {
            this.firstMessage = this.firstMessage ? `${this.firstMessage}\n\n${body}` : body;
            this.firstAttachments = [...this.firstAttachments, ...files];
          } else {
            this.firstMessage = body;
            this.firstAttachments = files;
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

  // Helpdesk's chat events: the team's replies, and the assistant's
  // "typing...".
  onChatEvent(event) {
    // This chat has no branch: an event with one is another chat's.
    if (event.branch_id) return;

    // The assistant began a reply: typing dots, as for a colleague, until
    // it comes whole. Never its words as they are written.
    if (event.kind === 'writing') {
      this.replying = true;
      clearTimeout(this.replyingTimer);
      this.replyingTimer = setTimeout(() => {
        this.replying = false;
        this.render();
      }, REPLYING_LIMIT);
    }
    if (event.kind === 'stopped') this.replying = false;

    // The visitor's own messages are on screen already.
    if (event.kind === 'message' && !event.from_client) {
      this.replying = false;
      this.pushMessage(this.fromApi(event));
      this.signIn(event.blocks);
      return;
    }

    this.render();
  }

  // The assistant signed the visitor in to the host's own site (a Cepron
  // account, by a code in the chat): its one-time token goes to the host's
  // `onSignin`, which trades it for a sign-in there. Only a reply as it
  // comes: a past one's token is used or expired.
  signIn(blocks) {
    const block = (Array.isArray(blocks) ? blocks : []).find((each) => each?.type === 'signin');
    if (typeof block?.token === 'string' && block.token) this.config.onSignin?.(block.token);
  }

  // A message as Helpdesk's chat API gives it, as this widget shows it:
  // the team's replies (the assistant's among them) are markdown, the
  // visitor's own text stays as typed.
  fromApi(message) {
    return {
      from: message.is_received ? 'bot' : 'user',
      text: message.message,
      markdown: Boolean(message.is_received),
      files: message.attachments ?? [],
      // The assistant's cards, buttons and replies to tap (renderCards(), renderLinks(), lastButtons()).
      blocks: Array.isArray(message.blocks) ? message.blocks : [],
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

  // Live theme change — visual only: colour, position, offsets, logo —
  // without re-creating the widget or losing the chat. Title, subtitle,
  // bubble text, welcome message and suggestions are language strings,
  // not theme: change them with setConfig() / setLocale(). Any of those
  // fields passed here are ignored silently (no crash).
  setTheme(theme = {}) {
    const next = {};
    // Only visual keys are kept; everything else is dropped.
    for (const key of ['color', 'position', 'top', 'bottom', 'left', 'right', 'logo', 'avatarUrl']) {
      if (theme[key] !== undefined) next[key] = theme[key];
    }
    for (const side of ['top', 'bottom', 'left', 'right']) {
      if (next[side] !== undefined) next[side] = toLength(next[side]);
    }
    // `logo` is an alias for `avatarUrl` — keep them in sync so a live
    // logo change works whichever key the host used.
    if (next.logo && !next.avatarUrl) next.avatarUrl = next.logo;
    if (next.avatarUrl) next.logo = next.avatarUrl;
    this.config.theme = { ...this.config.theme, ...next };
    this.applyTheme();
    this.render();
  }

  // Show / hide the quick-reply chips live — the list is kept, so turning
  // them back on restores them. The open chat is kept.
  setShowSuggestions(value) {
    this.showSuggestions = value !== false;
    this.render();
  }

  // Switch language live — the open chat is kept. Strings, bubble text,
  // quick replies and the greeting swap to the new locale (the greeting
  // swaps when it is still the only message shown).
  setLocale(locale) {
    const next = locale && this.strings[locale] ? locale : 'en';
    if (next === this.config.locale) return;
    this.applyLocale(next);
  }

  applyLocale(locale) {
    this.config.locale = locale;
    this.t = stringsFor(locale, this.strings);
    this.suggestions = [...this.t.suggestions];
    if (this.step === 'greet' && this.messages.length === 1 && this.messages[0].from === 'bot') {
      // Still on the greeting: swap the shown welcome message live.
      this.messages[0] = { id: this.messages[0].id, from: 'bot', ...this.greetingMessage() };
    }
    this.applyTheme();
    this.renderAttachmentChips();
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
    this.bubble.querySelector('span').textContent = this.t.helpBubble;
    this.panel.setAttribute('aria-label', this.t.title);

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

    this.shadow.querySelector('.csn-header-text h2').textContent = this.t.title;
    this.shadow.querySelector('.csn-header-text p').textContent = this.t.subtitle;
  }

  destroy() {
    this.clearSelectedFiles();
    this.cancelLightboxClose();
    clearTimeout(this.replyingTimer);
    document.removeEventListener('keydown', this.onDocumentKeydown);
    this.cardsObserver?.disconnect();
    this.socket.disconnect();
    this.host.remove();
  }
}
