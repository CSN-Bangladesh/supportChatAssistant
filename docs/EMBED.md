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
| `theme` | No | teal `#237697`, logo, position, offsets |
| `isSuggestionsShow` | No | `true` — `false` hides the quick-reply chips |
| `linkPreviewUrl` | No | host endpoint for link preview cards (see below) |
| `attachment` | No | `false` — `true` shows the attach button so visitors can send files (see below) |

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
applies to top positions, `bottom` only to bottom ones),
`data-avatar` / `data-logo` (logo image URL — aliases),
`data-link-preview-url` (host endpoint for link preview cards — see
"Links and link previews" below),
`data-attachment="true"` (show the attach button so visitors can send
files — off by default, see "Attachments" below),
`data-is-suggestions-show="false"` (hide the quick-reply chips),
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
    isSuggestionsShow: true, // false hides the quick-reply chips (list is kept)
    linkPreviewUrl: 'https://helpdesk.example.com/api/link-preview', // optional: link preview cards
    attachment: false, // true shows the attach button so visitors can send files
    theme: { // visual only: colour, position, offsets, logo
      color: '#237697',
      position: 'bottom-right', // bottom-right / bottom-left / top-right / top-left
      top: 100, // distance from the top edge, only for top positions (number = pixels, '5rem' works too); default 24
      bottom: 24, // distance from the bottom edge, only for bottom positions; default 24
      logo: '/images/logo-csn-white.png', // optional, header logo (alias: avatarUrl)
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
CSNAssistant.setTheme({ color: '#2e7d32' }); // live, chat is kept
CSNAssistant.setShowSuggestions(false); // hide the quick-reply chips, live (list is kept)
CSNAssistant.setAttachment(true); // show the attach button, live (default false — no attach button)
CSNAssistant.setConfig({ en: { suggestions: ['Tax return?', 'ISEE?'] } }); // custom chips, live
CSNAssistant.setConfig({ en: { helpBubble: 'Chat with us' } }); // floating button text, live
CSNAssistant.setConfig({ en: { greetingStrong: 'Hello!' } }); // bold title of the greeting, live (swaps the greeting if still on it)
CSNAssistant.setConfig({ en: { greetingRest: 'How can I help you today?' } }); // normal text on the line below, live
CSNAssistant.setTheme({ position: 'top-right', top: 100 }); // move to the top-right corner, 100px down, live
CSNAssistant.setTheme({ position: 'bottom-left', bottom: '5rem', left: 40 }); // bottom-left with custom offsets, live
CSNAssistant.setConfig({ it: { helpBubble: 'Hai bisogno di aiuto?' } }); // merge new language strings live
CSNAssistant.setLocale('it'); // switch language live — greeting, suggestions and bubble text change, chat is kept
CSNAssistant.setLocale('en'); // back to English
```

## Links and link previews

A link in a message is clickable, like WhatsApp / Messenger —
`https://…`, `http://…` and `www.…` addresses open in a new tab, and
the first link in a message also gets a preview card under the text
(image, title, description and site/domain), when preview metadata can
be loaded.

For reliable previews, point `linkPreviewUrl` at a host (or Helpdesk)
endpoint that fetches the page's Open Graph tags server-side. The
widget calls it with the link as a query parameter:

```
GET https://helpdesk.example.com/api/link-preview?url=https%3A%2F%2Fexample.com%2Fpage
```

and expects JSON back — any field may be missing:

```json
{
  "title": "Example page",
  "description": "What the page is about.",
  "image": "https://example.com/cover.jpg",
  "siteName": "Example"
}
```

Without `linkPreviewUrl`, the widget tries to fetch the linked page
itself and read its Open Graph tags. Most sites block that with CORS,
so the card often will not appear — the link stays clickable either
way. A host endpoint is recommended for reliable previews. A script
tag can set it with `data-link-preview-url`.

## Images, videos and PDFs

Image, video and PDF attachments show inline in the message bubble,
like WhatsApp / Messenger — videos play inline with their controls,
and clicking an image opens a full preview (lightbox) that closes with
the × button, a backdrop click, or Escape. A PDF shows in a preview
box (first page, with its file name below); clicking the box opens the
full PDF in the lightbox so every page can be read, and the file-name
bar links to the PDF in a new tab. Other attachments keep the plain
"📎 name" file link. A direct image/video/PDF link in message text
(e.g. `https://example.com/photo.jpg` or
`https://example.com/form.pdf`) also shows inline instead of a link
preview card; the link in the text stays clickable.

## Attachments (file input)

Visitor file attachments are **opt-in and off by default**. Pass
`attachment: true` in `init()` (or `data-attachment="true"` on the
script tag) and a paperclip button appears in the composer; without it
the widget is exactly as before. Switch it live with
`CSNAssistant.setAttachment(true/false)` — turning it off drops any
picked-but-unsent files, the open chat is kept.

Visitors can attach images, videos, PDFs and common documents
(`.doc`, `.docx`, `.xls`, `.xlsx`, `.txt`, `.zip`) — up to **5 files**
per message, **10 MB** each. Picked files preview as chips above the
composer (image thumbnail, otherwise file name + size) and can be
removed before sending. A message can be files only, text only, or
both.

**Backend contract:** a message with files is posted as
`multipart/form-data` to the same `POST /v1/chat-app/send-message`
endpoint, with fields `message` (may be empty), `type`, `site_key` and
each file as `documents[]` — the field Helpdesk reads, as the client app
sends them (jpg, png, gif, webp, pdf, Office files and txt, 20 MB each).
Helpdesk returns the stored files in the message's `attachments`, so
they survive a reload. A file Helpdesk refuses (a video or a `.zip`)
fails the send with a visible error in the chat.

## Customising language strings (config)

All texts — title, greeting, suggestions, phone/name prompts, placeholders,
errors — are configurable per host project. Pass `config` in `init()` as a
map of locale code to strings; each locale's keys are merged over its
built-in defaults (or English, for a brand-new language), so anything you
do not pass keeps the default. `locales`, `messages` and `i18n` are
accepted as aliases. The built-in languages are `en`, `bn` and `it` — add
any other language the same way, by passing its strings and setting
`locale` to its code. A script tag can do the same with `data-locale` and
a JSON `data-config` attribute. Title, subtitle, bubble text, welcome
message and suggestions all come from these language strings — there is
no second copy in `theme`.

Calling `init()` again replaces the widget with the new config.

## How the chat works

1. The visitor writes a first message.
2. The widget asks for an Italian mobile number (`+39`, starts with `3`,
   9–10 digits; landlines starting with `0` are rejected).
3. It asks for a name (optional — "Skip for now" works).
4. It signs the visitor up with the Helpdesk API and the chat starts.
   Its first reply follows what the first message was about — a service,
   documents or an operator — from the locale's `serviceWords`,
   `documentsWords` and `operatorWords`.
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
`https://chat.csnitalia.com/widget-2.5.0.js`, so a new release never
changes your site without you deploying it.
