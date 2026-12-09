# Embedding CSN Assistant

One script tag. No Vue, no Laravel, no framework needed on your site — the
widget brings its own code and styles, and renders inside a Shadow DOM so
your site's CSS and JS cannot break it.

## Quick start — 3 lines, nothing else to learn

```js
import CSNAssistant from 'csn-assistant';

CSNAssistant.init({ siteKey: 'your-site', apiUrl: 'https://helpdesk.example.com/api' });
```

That is the whole config. Everything else has a default:

| Option | Required? | Default |
|---|---|---|
| `siteKey` | Yes — your site's name | `'default'` |
| `apiUrl` | Yes — your Helpdesk URL | `https://helpdesk.test/api` (placeholder) |
| `socketUrl` | No | origin of `apiUrl` |
| `type` | No | `'affiliate'` |
| `locale` | No | `'en'` — `en` / `bn` / `it` built in, or any locale added via `config` |
| `config` | No | `{}` — language strings per locale, merged over the defaults |
| `headers` | No | `X-Site-Key` is added from `siteKey` automatically |
| `theme` | No | teal `#237697`, title `CSN Assistant` |
| `suggestions` | No | the locale's quick replies |
| `isSuggestionsShow` | No | `true` — `false` hides the quick-reply chips |
| `bubbleText` | No | the locale's "Do you need help?" — floating button text |
| `welcomeMessageTitle` | No | "Welcome to CSN Assistant 👋" — bold title of the greeting |
| `welcomeMessage` | No | the locale's "I can help you find a service…" — normal text on the line below the bold title |

No config file to edit, no build step on the host site. The big
`dist/widget.js` file is the **built bundle** (widget code + socket.io
library + CSS in one file) — nobody edits it; change `src/` and run
`npm run build` instead.

## Install — npm package

```bash
npm install csn-assistant            # from npm, after `npm publish`
npm install github:sabbirhossen44/chatAssistant   # straight from GitHub, works now
```

```js
import CSNAssistant from 'csn-assistant';

CSNAssistant.init({
  siteKey: 'your-site',
  type: 'affiliate',
  apiUrl: 'https://helpdesk.example.com/api',
  socketUrl: 'https://helpdesk.example.com',
  headers: { 'X-Site-Key': 'your-site' },
});
```

The package ships three builds: `dist/widget.js` (IIFE, `window.CSNAssistant`,
for a plain `<script>` tag), `dist/widget.esm.js` (ESM) and `dist/widget.cjs`
(CommonJS). TypeScript types are included (`index.d.ts`).

## Option A — script tag only

```html
<script
  src="https://chat.csnitalia.com/widget.js"
  data-site-key="your-site"
  data-type="affiliate"
  data-api-url="https://helpdesk.example.com/api"
  data-socket-url="https://helpdesk.example.com"
  data-locale="en"
  defer></script>
```

Supported `data-*` attributes: `data-site-key`, `data-type`, `data-api-url`,
`data-socket-url`, `data-locale` (any locale code — `en` / `bn` / `it` are
built in), `data-config` (a JSON map of locale -> strings, e.g.
`data-config='{"it": {"helpBubble": "Hai bisogno di aiuto?"}}'`; invalid JSON is
ignored with a warning), `data-color`,
`data-position` (`bottom-right` / `bottom-left` / `top-right` / `top-left`),
`data-top` / `data-bottom` / `data-left` / `data-right` (distance from that
edge, e.g. `data-top="100"` for pixels or `data-top="5rem"` — `top` only
applies to top positions, `bottom` only to bottom ones), `data-title`,
`data-subtitle`, `data-avatar` / `data-logo` (logo image URL — aliases), `data-bubble-text`
(floating button text), `data-suggestions` (a JSON array string),
`data-is-suggestions-show="false"` (hide the quick-reply chips),
`data-welcome-message-title` (bold title of the greeting),
`data-welcome-message` (normal text after the bold title),
`data-auto-open="true"`, `data-headers` (a JSON string).

## Option B — JS init (needed for custom headers)

```html
<script src="https://chat.csnitalia.com/widget.js"></script>
<script>
  CSNAssistant.init({
    siteKey: 'your-site',               // required — identifies your site
    type: 'affiliate',                  // chat type: affiliate | customer | support | ...
    apiUrl: 'https://helpdesk.example.com/api',
    socketUrl: 'https://helpdesk.example.com',
    locale: 'en',                       // en | bn | it built in, or any locale added via `config`
    config: {                            // language strings, merged over the defaults
      en: { greetingStrong: 'Hello, welcome! 👋' }, // override one string, the rest stays
      it: {                              // Italian strings — unpassed keys keep the built-in `it` defaults
        title: 'CSN Assistant',
        helpBubble: 'Do you need help?',
        greetingStrong: 'Welcome to CSN Assistant 👋',
        greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
        suggestions: ['Di quale servizio ho bisogno?', 'Quali documenti devo preparare?', 'Voglio parlare con un operatore'],
      },
    },
    headers: {                          // sent on every REST call + socket auth
      'X-Site-Key': 'your-site',
      'Authorization': 'Bearer <token>', // only if your site already has one
      'X-Project-Id': '123',
    },
    theme: {
      color: '#237697',
      position: 'bottom-right', // bottom-right / bottom-left / top-right / top-left
      top: 100, // distance from the top edge, only for top positions (number = pixels, '5rem' works too); default 24
      bottom: 24, // distance from the bottom edge, only for bottom positions; default 24
      title: 'CSN Assistant',
      subtitle: 'Here 24/7 for your services',
      logo: '/images/logo-csn-white.png', // optional, header logo (alias: avatarUrl)
      bubbleText: 'Chat with us', // floating button text (default: locale's "Do you need help?")
      welcomeMessageTitle: 'Welcome to CSN Assistant 👋', // bold title of the greeting
      welcomeMessage: 'I can help you find a service, understand the requirements, or know what documents to prepare.', // normal text on the line below, no \n needed
      isSuggestionsShow: true, // false hides the quick-reply chips (list is kept)
      suggestions: ['Tax return?', 'What documents do I need?'], // quick-reply chips (default: locale's; [] = none)
    },
    onReady: () => console.log('chat ready'),
    onMessage: (msg) => console.log('message', msg),
  });
</script>
```

## Socket URL — pass it dynamically per project

The socket.io server is **not** hard-coded. Each host project passes its
own URL, three ways:

```js
// 1. At init — the usual way
CSNAssistant.init({
  siteKey: 'your-site',
  apiUrl: 'https://helpdesk.example.com/api',
  socketUrl: 'https://helpdesk.example.com',
});
```

```html
<!-- 2. Script tag only -->
<script src="https://chat.csnitalia.com/widget.js"
        data-site-key="your-site"
        data-socket-url="https://helpdesk.example.com" defer></script>
```

```js
// 3. Live, after init — the open chat is kept, the socket just
// reconnects to the new server with the same chat
CSNAssistant.setSocketUrl('https://other-helpdesk.example.com');
```

Omit `socketUrl` and the widget uses the origin of `apiUrl`. The value is
used as-is (a trailing slash is trimmed), so it can also point at a
different host, port or path than the REST API.

## Runtime API

```js
CSNAssistant.open();              // open the panel
CSNAssistant.close();             // close it (the bubble comes back)
CSNAssistant.toggle();
CSNAssistant.destroy();           // remove the widget from the page
CSNAssistant.setType('customer'); // switch chat type (restarts the chat)
CSNAssistant.setHeaders({ 'X-Site-Key': 'other-site' });
CSNAssistant.setSocketUrl('https://other-helpdesk.example.com'); // switch socket server live, chat is kept
CSNAssistant.setTheme({ title: 'CSN Support', subtitle: 'We are here to help', color: '#2e7d32', bubbleText: 'Need help?' }); // live, chat is kept
CSNAssistant.setTheme({ isSuggestionsShow: false }); // hide the quick-reply chips, live (list is kept)
CSNAssistant.setTheme({ suggestions: ['Tax return?', 'ISEE?'] }); // custom chips, live
CSNAssistant.setTheme({ bubbleText: 'Chat with us' }); // floating button text, live
CSNAssistant.setTheme({ welcomeMessageTitle: 'Hello!' }); // bold title of the greeting, live (swaps the greeting if still on it)
CSNAssistant.setTheme({ welcomeMessage: 'How can I help you today?' }); // normal text on the line below, live
CSNAssistant.setTheme({ position: 'top-right', top: 100 }); // move to the top-right corner, 100px down, live
CSNAssistant.setTheme({ position: 'bottom-left', bottom: '5rem', left: 40 }); // bottom-left with custom offsets, live
CSNAssistant.setConfig({ it: { helpBubble: 'Hai bisogno di aiuto?' } }); // merge new language strings live
CSNAssistant.setLocale('it'); // switch language live — greeting, suggestions and bubble text change, chat is kept
CSNAssistant.setLocale('en'); // back to English
```

## Customising language strings (config)

All texts — title, greeting, suggestions, phone/name prompts, placeholders,
errors — are configurable per host project. Pass `config` in `init()` as a
map of locale code to strings; each locale's keys are merged over its
built-in defaults (or English, for a brand-new language), so anything you
do not pass keeps the default. `locales`, `messages` and `i18n` are
accepted as aliases. The built-in languages are `en`, `bn` and `it` — add
any other language the same way, by passing its strings and setting
`locale` to its code. A script tag can do the same with `data-locale` and
a JSON `data-config` attribute. The greeting and suggestions follow the
locale unless the host passed its own `theme.welcomeMessageTitle` /
`theme.welcomeMessage` / `theme.suggestions` — those always win.

Calling `init()` again replaces the widget with the new config.

## How the chat works

1. The visitor writes a first message.
2. The widget asks for an Italian mobile number (`+39`, starts with `3`,
   9–10 digits; landlines starting with `0` are rejected).
3. It asks for a name (optional — "Skip for now" works).
4. It signs the visitor up with the Helpdesk API and the chat starts.
   Live operator replies arrive over socket.io. Returning visitors resume
   their chat from the token stored in `localStorage`
   (`csn.chat.token:<siteKey>:<type>`).

## Backend

The widget talks to the Helpdesk API, **not** to the old csnItalia mock
chat (`POST /chat/message` keyword replies). It needs these Helpdesk
endpoints:

| Endpoint | Used for |
|---|---|
| `POST /v1/chat-app/<type>/sign-up` | Phone sign-up, returns the access token |
| `GET /v1/chat-app/messages?type=<type>` | Chat history + socket identifier |
| `POST /v1/chat-app/send-message` | Sending a message |
| socket.io at `socketUrl` | Live replies (`clientMessageReceived`) |

The default `apiUrl` is `https://helpdesk.test/api` — a local placeholder.
**Set your real Helpdesk URL in `apiUrl` / `socketUrl` before going live.**
Helpdesk must accept the `type` and `siteKey` (`X-Site-Key` header /
`site_key` field) and allow your site's origin in CORS, including for the
socket connection.

## Content-Security-Policy

If your site sends a `Content-Security-Policy` header, allow the widget
host in `script-src`, the Helpdesk origin in `connect-src` (REST +
websocket), and the avatar URL in `img-src` if you set `theme.avatarUrl`.

## Versioning

Pin a version when you embed in production, e.g.
`https://chat.csnitalia.com/widget-1.5.0.js`, so a new release never
changes your site without you deploying it.
