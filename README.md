# CSN Assistant — Standalone Embeddable Chat Widget

The "CSN Assistant" chat from `CSN-Bangladesh/csnItalia`, rebuilt as a
standalone widget any website can embed with one `<script>` tag — like
jQuery, Intercom or Crisp. No Vue, no Laravel, no framework needed on the
host site.

```html
<script src="https://chat.csnitalia.com/widget.js" data-site-key="your-site" defer></script>
```

Full embed guide: [`docs/EMBED.md`](docs/EMBED.md). Full project plan:
[`docs/PLAN.md`](docs/PLAN.md).

## Install — use it in any project


The widget is published as the npm package **`csn-assistant`**. Pick one:

```bash
# 1. From npm (after `npm publish`)
npm install csn-assistant
```

```bash
# 2. Straight from GitHub — works right now, no npm account needed
npm install github:CSN-Bangladesh/supportChatAssistant
```

Then, in any JS/TS project (React, Vue, Laravel + Vite, plain Node):

```js
import CSNAssistant from 'csn-assistant';

// That is the whole config — only siteKey + apiUrl are required,
// everything else (socketUrl, type, locale, theme) has a default.
CSNAssistant.init({
  siteKey: 'your-site',
  apiUrl: 'https://helpdesk.example.com/api',
});
```

No bundler? Use the script tag above, or a CDN once published:
`https://unpkg.com/csn-assistant/dist/widget.js` /
`https://cdn.jsdelivr.net/npm/csn-assistant/dist/widget.js`. To publish a
new version: `npm login` once, then `npm publish` (the `prepare` script
builds `dist/` for you).

## Use it

**At a glance — 3 steps, nothing else to do:**

1. **Install** — `npm install github:CSN-Bangladesh/supportChatAssistant` (or the one-line script tag below).
2. **Init** — call `CSNAssistant.init()` with your `siteKey` + `apiUrl` (the only two required values).
3. **Done** — the bubble appears bottom-right; everything else (language, theme, suggestions) already has a default, change only what you need.

Simplest embed — one line, no JavaScript at all:

```html
<script src="https://chat.csnitalia.com/widget.js" data-site-key="your-site" data-api-url="https://helpdesk.example.com/api" defer></script>
```

Full init — every option in one place (copy it, delete the lines you do not need):

```html
<script src="https://chat.csnitalia.com/widget.js"></script>
<script>
  CSNAssistant.init({
    siteKey: 'your-site',
    type: 'affiliate', // custom type per site: affiliate | customer | support | ...
    apiUrl: 'https://helpdesk.example.com/api',
    socketUrl: 'https://helpdesk.example.com',
    locale: 'en', // en | bn | it built in, or any language you add in config
    headers: { 'X-Site-Key': 'your-site' }, // custom headers, every call + socket auth
    config: { // language strings — override one, or add a whole new language; the rest stays default
      // Override one English string — the rest of `en` stays as it is.
      en: { greetingStrong: 'Hello, welcome! 👋' },
      // A whole new language: only the keys you pass are custom, the rest
      // fall back to the English defaults.
      // Italian strings — `it` is built in; pass only the keys you want to change,
      // anything you do not pass keeps the default.
      it: {
        title: 'CSN Assistant',
        subtitle: 'Here 24/7 for your services',
        helpBubble: 'Do you need help?',
        greetingStrong: 'Welcome to CSN Assistant 👋',
        greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
        suggestions: [
          'Di quale servizio ho bisogno?',
          'Quali documenti devo preparare?',
          'Voglio parlare con un operatore',
        ],
      },
    },
    theme: {
      logo: "/images/chat-avatar.png",
      color: "#237697",
      position: "bottom-left", // bottom-right / bottom-left / top-right / top-left
      bottom: 30, // distance from the bottom edge — only for bottom-right / bottom-left; default 24
      left: 20, // distance from the left edge — only for bottom-left / top-left; default 16
      title: "CSN Assistant",
      subtitle: "Here 24/7 for your services",
      bubbleText: "Do you need help?", // floating button text, configurable per site
      welcomeMessageTitle: "Welcome to CSN Assistant 👋", // bold title of the greeting
      welcomeMessage: "I can help you find a service, understand the requirements, or know what documents to prepare.", // normal text on the line below the bold title, no \n needed
      isSuggestionsShow: true, // set to false to hide the quick-reply chips
      suggestions: [
        "What service do I need?",
        "What documents do I need to prepare?",
        "I want to speak to an operator",
      ],
    },
  });
</script>
```

### Customising suggestions, bubble text and the welcome message

All three are configurable per host project, in `init()` and live with
`setTheme()` — the open chat is kept.

- **Suggestions** — pass your own list in `theme.suggestions`. Hide the
  chips with `theme.isSuggestionsShow: false`; the list is kept, so
  setting it back to `true` restores them. An empty list
  (`suggestions: []`) also means no chips.
- **Bubble text** — `theme.bubbleText` sets the text on the floating
  button. The default is the locale's "Do you need help?".
- **Welcome message** — two parts: `theme.welcomeMessageTitle` is the
  bold title ("Welcome to CSN Assistant 👋" by default) and
  `theme.welcomeMessage` is the normal text on the line below it ("I can help you
  find a service, understand the requirements, or know what documents to
  prepare." by default). Change either part on its own; an unset part
  keeps its default. The line break below the title is built in — no
  `\n` is needed in either value.

```js
CSNAssistant.setTheme({ suggestions: ['Tax return?', 'ISEE?'] });
CSNAssistant.setTheme({ isSuggestionsShow: false }); // hide the chips
CSNAssistant.setTheme({ bubbleText: 'Chat with us' });
CSNAssistant.setTheme({ welcomeMessageTitle: 'Hello!' }); // bold title only
CSNAssistant.setTheme({ welcomeMessage: 'How can I help you today?' }); // normal text only
```

### Position and offsets

`theme.position` picks the corner: `bottom-right` (default), `bottom-left`,
`top-right` or `top-left`. For the chosen corner, set how far the bubble
and panel sit from the edge — `theme.top` for top corners, `theme.bottom`
for bottom corners, `theme.left` / `theme.right` for the side (defaults
24px from the top/bottom, 16px from the left/right; a number is pixels,
a string is a CSS length). The offset for the other side is ignored.

```js
CSNAssistant.setTheme({ position: 'top-right', top: 100 }); // top-right, 100px down — live, chat is kept
CSNAssistant.setTheme({ position: 'bottom-left', bottom: '5rem', left: 40 });
```

### Customising language strings (config)

The widget's texts — title, greeting, suggestions, phone/name prompts,
placeholders, errors — are configurable per host project, in `init()` and
live with `setConfig()` / `setLocale()`. Pass `config` as a map of locale
code to strings; each locale's keys are merged over its built-in defaults
(or English, for a brand-new language), so anything you do not pass keeps
the default. `locales`, `messages` and `i18n` are accepted as aliases for
`config`. The built-in languages are `en`, `bn` and `it` — add any other
language the same way, by passing its strings and setting `locale` to its
code.

```js
CSNAssistant.init({
  siteKey: 'your-site',
  apiUrl: 'https://helpdesk.example.com/api',
  locale: 'it',
  config: {
    // Override one English string — the rest of `en` stays as it is.
    en: { greetingStrong: 'Hello, welcome! 👋' },
    // Italian strings — only the keys you pass are custom, the rest
    // keep the built-in `it` defaults. Any other language works the same
    // way: pass its strings and set `locale` to its code.
    it: {
      title: 'CSN Assistant',
      subtitle: 'Here 24/7 for your services',
      helpBubble: 'Do you need help?',
      greetingStrong: 'Welcome to CSN Assistant 👋',
      greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
      suggestions: [
        'Di quale servizio ho bisogno?',
        'Quali documenti devo preparare?',
        'Voglio parlare con un operatore',
      ],
      composerPlaceholder: 'Start conversation…',
    },
  },
});
```

Live, without re-creating the widget or losing the chat:

```js
CSNAssistant.setConfig({ it: { helpBubble: 'Hai bisogno di aiuto?' } }); // merge new strings in
CSNAssistant.setLocale('it'); // switch language live — greeting, suggestions and bubble text change
CSNAssistant.setLocale('en'); // back to English
```

A script tag can do the same with `data-locale` and a JSON `data-config`
attribute: `data-config='{"it": {"helpBubble": "Hai bisogno di aiuto?"}}'` (invalid
JSON is ignored with a warning). Note the greeting and suggestions follow
the locale unless the host passed its own `theme.welcomeMessageTitle` /
`theme.welcomeMessage` / `theme.suggestions` — those always win.

```js
CSNAssistant.open();
CSNAssistant.close();
CSNAssistant.toggle();
CSNAssistant.destroy();
CSNAssistant.setType('customer');
CSNAssistant.setHeaders({ 'X-Site-Key': 'other-site' });
CSNAssistant.setSocketUrl('https://other-helpdesk.example.com'); // switch socket server live, chat is kept
CSNAssistant.setTheme({ title: 'CSN Support', color: '#2e7d32' }); // live, chat is kept
```

| Option | Default | Notes |
|---|---|---|
| `siteKey` | `'default'` | Required in practice. Token is stored per `siteKey:type` in localStorage (`csn.chat.token:<siteKey>:<type>`) |
| `type` | `'affiliate'` | Passed to sign-up / messages / send-message |
| `apiUrl` | `https://helpdesk.test/api` | Helpdesk REST base |
| `socketUrl` | origin of `apiUrl` | socket.io server — dynamic per host project: pass it in `init()`, as `data-socket-url`, or change it live with `CSNAssistant.setSocketUrl(url)` |
| `locale` | `'en'` | `en` / `bn` / `it` built in, or any locale added via `config` — suggestions and prompts |
| `config` / `locales` | `{}` | Language strings per locale, merged over the defaults — override one string, or add a whole new language; live via `setConfig()` / `setLocale()` |
| `headers` | `{}` | Merged into every REST call; sent as socket `auth` (browsers cannot set custom headers on websockets) |
| `theme.color` | `#237697` | Header / bubble colour |
| `theme.position` | `bottom-right` | `bottom-right` / `bottom-left` / `top-right` / `top-left` — which corner the bubble and panel sit in |
| `theme.top` | `24px` | Distance from the top edge, only for `top-right` / `top-left` — a number is pixels (`100`), a string is a CSS length (`'5rem'`); also live via `setTheme({ top })` |
| `theme.bottom` | `24px` | Distance from the bottom edge, only for `bottom-right` / `bottom-left` — a number is pixels, a string is a CSS length; also live via `setTheme({ bottom })` |
| `theme.left` | `16px` | Distance from the left edge, only for `bottom-left` / `top-left`; also live via `setTheme({ left })` |
| `theme.right` | `16px` | Distance from the right edge, only for `bottom-right` / `top-right`; also live via `setTheme({ right })` |
| `theme.title` / `subtitle` | `CSN Assistant` / `Here 24/7…` | Header title / subtitle, per site |
| `theme.logo` / `theme.avatarUrl` | inline SVG bot | Header logo — custom image URL, either key works |
| `theme.bubbleText` | locale's "Do you need help?" | Floating chat button text — configurable per site, also live via `setTheme({ bubbleText })` |
| `theme.suggestions` | locale's quick replies | Quick-reply chips, e.g. `['Tax return?', 'ISEE?']` — configurable per site; `[]` means none |
| `theme.isSuggestionsShow` | `true` | `false` hides the quick-reply chips (list is kept); also live via `setTheme({ isSuggestionsShow })` |
| `theme.welcomeMessageTitle` | "Welcome to CSN Assistant 👋" | Bold title of the greeting — configurable per site, also live via `setTheme({ welcomeMessageTitle })` |
| `theme.welcomeMessage` | locale's "I can help you find a service…" | Normal text on the line below the bold title — configurable per site, also live via `setTheme({ welcomeMessage })` |
| `autoOpen` | `false` | Open the panel on load |

## What it is


- **Vanilla JS + Vite (IIFE library build).** One self-contained
  `dist/widget.js` — the CSS is inlined, so a host loads a single file.
  `dist/widget.css` is also emitted for hosts that prefer a separate
  stylesheet.
- **Shadow DOM.** The panel and the floating bubble render inside a shadow
  root, so host CSS/JS can never break the widget and the widget's CSS can
  never leak out.
- **Same design as csnItalia, identical:** teal `#237697` header,
  "CSN Assistant" + "Here 24/7 for your services", cream user bubbles
  (`#fbf1de`), light-blue bot bubbles (`#e5f7ff`), typing dots, expand
  (480px → 880px on desktop), full-screen on mobile.
- **Same flow as the original:** greeting → first message → Italian
  mobile (`+39`, starts with `3`) → name (optional, skippable) → Helpdesk
  sign-up → chat, with live replies over socket.io.

## Backend — Helpdesk, not the mock


The widget talks to the **Helpdesk API** (REST + socket.io):

- `POST /v1/chat-app/<type>/sign-up` — phone sign-up, returns access token
- `GET /v1/chat-app/messages?type=<type>` — history + socket identifier
- `POST /v1/chat-app/send-message` — send a message
- socket.io `clientMessageReceived` — live replies, typing indicators

It does **not** use csnItalia's local mock `POST /chat/message`
(`ChatController.php`) — that endpoint only returns canned keyword replies
and was never wired to the live widget. See `docs/PLAN.md` §5 for the
small Helpdesk changes still needed (`type` generic, `siteKey` accepted,
CORS allowlist).

The default `apiUrl` is `https://helpdesk.test/api` — the original local
placeholder. Set the real Helpdesk URL before going live.

## Develop


```bash
npm install
npm run build    # → dist/widget.js (+ dist/widget.css, dist/demo.html)
npm run preview  # serves dist/ — open http://localhost:4173/demo.html
```

`npm run dev` serves the source through Vite for development.

## Project layout


```
src/
├── widget.js      # entry: CSNAssistant.init() + auto-init from data-* attrs
├── ChatWidget.js  # panel + bubble, state machine, phone/name flow, socket events
├── api.js         # Helpdesk REST client (fetch, header merge)
├── socket.js      # socket.io wrapper (connect, 5s connect wait, reconnect)
├── auth.js        # token store, per siteKey:type
├── i18n.js        # en / bn / it strings
├── styles.css     # all widget styles (Shadow DOM)
└── assets/chatbot-icon.svg
public/demo.html   # demo page — re-inits the widget with two configs
docs/EMBED.md      # embed guide for other developers
docs/PLAN.md       # the full project plan
```

## Deploy


Serve `dist/` from its own domain / CDN (e.g. `chat.csnitalia.com`),
with a versioned filename (`widget-1.5.0.js`) and long cache headers.
`dist/` is committed to the repository on purpose: the package is
installed from GitHub, and its build tool (Vite) is a devDependency, so a
consumer's `npm install` cannot build it.

## Security notes


- `siteKey` is a public identifier, not a secret — never put secrets in
  the embed code.
- Messages are rendered with `textContent`, never `innerHTML`.
- A 401 from Helpdesk clears the token and restarts the visitor at the
  phone step.
- Hosts with a `Content-Security-Policy` must allow the widget host in
  `script-src` and the Helpdesk origin in `connect-src`.
