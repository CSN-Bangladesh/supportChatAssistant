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
    isSuggestionsShow: true, // show the quick-reply chips (false hides them, list is kept)
    headers: { 'X-Site-Key': 'your-site' }, // custom headers, every call + socket auth
    theme: { // visual only: logo, colour, position, offsets
      logo: "",
      color: "#237697",
      position: "bottom-left", // bottom-right / bottom-left / top-right / top-left
      bottom: 30, // distance from the bottom edge — only for bottom-right / bottom-left; default 24
      left: 20, // distance from the left edge — only for bottom-left / top-left; default 16
    },
    config: { // language strings — title, subtitle, bubble text, welcome message, suggestions; the rest stays default
      // English strings — pass only the keys you want to change.
      en: {
        title: 'CSN Assistant',
        subtitle: 'Here 24/7 for your services',
        helpBubble: 'Do you need help?',
        greetingStrong: 'Hello, welcome! 👋',
        greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
        suggestions: [
          'What service do I need?',
          'What documents do I need to prepare?',
          'I want to speak to an operator',
        ],
      },
      // Italian strings — `it` is built in; pass only the keys you want to change,
      // anything you do not pass keeps the default. Any other language works
      // the same way: pass its strings and set `locale` to its code.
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
  });
</script>
```

### Suggestions, bubble text and the welcome message

These are language strings, not theme — they come only from `config`
(per locale), so the same text never lives in two places. Change them
in `init()` or live with `setConfig()` / `setLocale()` — the open chat
is kept.

- **Suggestions** — the locale's `suggestions` list, e.g.
  `config: { en: { suggestions: ['Tax return?', 'ISEE?'] } }`. An empty
  list (`suggestions: []`) means no chips.
- **Bubble text** — the locale's `helpBubble`, e.g.
  `config: { en: { helpBubble: 'Chat with us' } }`. The default is
  "Do you need help?".
- **Welcome message** — two parts from the locale: `greetingStrong` is
  the bold title ("Welcome to CSN Assistant 👋" by default) and
  `greetingRest` is the normal text on the line below it ("I can help you
  find a service, understand the requirements, or know what documents to
  prepare." by default). Change either part on its own; an unset part
  keeps its default. The line break below the title is built in — no
  `\n` is needed in either value.

Show / hide the chips is a separate top-level flag, not a string:
`isSuggestionsShow` in `init()` (default `true`), live with
`setShowSuggestions()`.

```js
CSNAssistant.setConfig({ en: { suggestions: ['Tax return?', 'ISEE?'] } });
CSNAssistant.setShowSuggestions(false); // hide the chips (list is kept)
CSNAssistant.setConfig({ en: { helpBubble: 'Chat with us' } });
CSNAssistant.setConfig({ en: { greetingStrong: 'Hello!' } }); // bold title only
CSNAssistant.setConfig({ en: { greetingRest: 'How can I help you today?' } }); // normal text only
```

### Formatted replies (markdown)

The team's replies (the AI assistant's among them) are read as
markdown: `**bold**`, `*italic*`, `- ` and `1. ` lists, `[text](url)`
links, `` `code` `` and line breaks show formatted, like ChatGPT /
Intercom. The visitor's own messages and the widget's built-in texts
stay plain. A reply is split with [marked](https://marked.js.org) and
built with DOM APIs, never `innerHTML`: HTML in a reply shows as text,
and only `http(s):`, `mailto:` and `tel:` links become links.

```
Here are some courses you may like:
- **Corso di Italiano** — €50 per month
- **Italian A1, live in Bengali** — free

Which one would you like to know more about?
```

### Typing dots

When the AI assistant begins a reply, Helpdesk says so on the socket
(`clientMessageReceived`, `kind: "writing"`), and the widget shows the
typing dots, as for a person typing. The reply comes whole
(`kind: "message"`), never word by word; `kind: "stopped"` (the
assistant gave up, or the visitor wrote again) removes the dots, and so
do 60 seconds without the reply.

### Cards and replies to tap

A reply from Helpdesk may carry `blocks`, shown under it (the Cepron
chat's AI sends them):

```json
"blocks": [
  { "type": "course_cards", "items": [{ "id": 12, "title": "Corso di Italiano", "image": "https://…/cover.jpg", "price": 50, "regular_price": null, "period": "monthly", "url": "https://cepron.org/details/12" }] },
  { "type": "session_cards", "items": [{ "id": 94, "title": "Esame Di Lingua Italiana", "level": "B1 - Cittadinanza", "price": 350, "from": false, "date": "2027-02-17", "city": "Roma", "url": "https://cepron.org/exam/details/94" }] },
  { "type": "links", "items": [{ "kind": "pay", "label": "Pay €49", "url": "https://helpdesk…/api/chat-app/cepron/enrollments/…/pay" }] },
  { "type": "buttons", "items": ["Italian A1", "Talk to the team"] }
]
```

- **Cards** sit in a row under the bubble that scrolls sideways, by
  swipe or by the round arrow on each side (an arrow shows only while
  there are more cards its way); each opens its page in a new tab. Prices and dates are written in the
  chat's language (`viewCourse`, `viewExam`, `free`, `priceFrom` and
  `pricePeriods` strings).
- A **course card** also has an **Enroll** button (`enroll` string) under
  its link: a tap sends `enrollIn(title)` as the visitor's message, like a
  reply to tap ("I’d like to enroll in “Corso di Italiano”"), and the
  Cepron AI starts the enrollment in the chat.
- A **session card** has a **Register** button (`register` string) the
  same way: a tap sends `registerFor(exam, where)`, the level (or the
  exam) and its city and date ("I’d like to register for “A2 - Permesso
  di Lungo Soggiorno” (Nola, Jan 16, 2027)"), and the Cepron AI starts
  the enrollment in that session. Change these texts together with
  Helpdesk's `CepronAgent::REGISTER_BUTTON`, which knows them.
- **Links** are big buttons under the bubble (and its cards) that open
  their page in a new tab: a course enrollment's Pay button (`kind`
  `pay`, with a lock) and the one that opens the course (`course`). The
  label is Helpdesk's, already in the visitor's language. A course they
  enrolled in just now (`enrolled`, with its title as `course`) shows as
  a green success card, above the bubble: a tick, "You’re enrolled"
  (`enrolled` string), the course's title, and its button; an older
  widget shows the plain button.
- **Buttons** show as quick-reply chips above the composer while that
  reply is the chat's last; a tap sends the button's text as the
  visitor's message.
- **Sign-in** (`{ "type": "signin", "token": "…" }`) shows nothing: the
  assistant signed the visitor in to the host's own site (a Cepron
  account, by a code in the chat). As the reply comes, its one-time token
  goes to the host's `onSignin(token)`, which trades it for a sign-in
  there; a past reply's is never passed on.
- A block type the widget doesn't know is skipped, and the reply's text
  still shows — so Helpdesk can add new kinds before every site updates.

### Links and link previews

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

### Images, videos and PDFs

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

Pictures load light and steady:

- An attachment with a `thumbnail` (Helpdesk makes a 640px copy of a
  wider chat picture) shows that copy in the bubble; the lightbox opens
  the full `src`.
- With its `width` and `height`, a picture's place is kept while it
  loads, so the chat doesn't jump.
- Several pictures in one message show as a grid of square tiles, and
  the lightbox steps through them with its ← → arrows or the arrow keys.

```json
"attachments": [{ "id": 7, "src": "https://…/photo.jpg", "name": "photo.jpg", "thumbnail": "https://…/thumbnails/photo.jpg", "width": 1600, "height": 1200 }]
```

### Attachments (file input)

Visitor file attachments are **opt-in and off by default**. Pass
`attachment: true` in `init()` and a paperclip button appears in the
composer; without it (or with `attachment: false`) the widget is
exactly as before — no attach button. A script tag can turn it on with
`data-attachment="true"`, and it can be switched live with
`CSNAssistant.setAttachment(true/false)` (turning it off drops any
picked-but-unsent files; the open chat is kept).

Visitors can attach photos (`.jpg`, `.jpeg`, `.png`) and PDFs — what
Helpdesk's assistant reads as an exam's documents — up to **10 files**
per message, **5 MB** each; any other file is refused when it is picked. Picked files preview as chips above the
composer (image thumbnail, otherwise file name + size) and can be
removed before sending. A message can be files only, text only, or
both; the sent files show in the visitor's bubble with the same inline
image/video/PDF preview as team attachments.

**Backend contract:** a message with files is posted as
`multipart/form-data` to the same `POST /v1/chat-app/send-message`
endpoint, with fields `message` (may be empty), `type`, `site_key` and
each file as `documents[]` — the field Helpdesk reads, as the client app
sends them (jpg, png, gif, webp, pdf, Office files and txt, 20 MB each).
Helpdesk returns the stored files in the message's `attachments`, so
they survive a reload. A file Helpdesk refuses (a video or a `.zip`)
fails the send with a visible error in the chat.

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

Defaults — every variable, in every built-in language (copy the block for the language you need, change only the values you want to change; anything you do not pass keeps the default):

```js
config: {
  en: {
    title: 'CSN Assistant',
    subtitle: 'Here 24/7 for your services',
    helpBubble: 'Do you need help?',
    greetingStrong: 'Welcome to CSN Assistant 👋',
    greetingRest: 'I can help you find a service, understand the requirements, or know what documents to prepare.',
    suggestions: [
      'What service do I need?',
      'What documents do I need to prepare?',
      'I want to speak to an operator',
    ],
    askPhoneText: 'Thanks for your message! 😊\n\nFirst, please share your ',
    askPhoneStrong: 'mobile number',
    askPhoneRest: ' so I can pass your request to our team and they can get in touch with you. 📱',
    phonePlaceholder: '333 123 4567',
    phoneAriaLabel: 'Italian mobile number',
    phonePrivacy: '🔒 Private & secure. We’ll only use it to reply to you, never to share or spam.',
    phoneLandlineError: 'That looks like a landline. Please enter an Italian mobile number starting with 3.',
    phoneInvalidError: 'Please enter a valid Italian mobile number, e.g. 333 123 4567',
    phoneContinue: 'Continue',
    askNameText: 'Thank you! And how should we call you?',
    askNameNote: 'Optional — you can skip this.',
    namePlaceholder: 'Your name',
    nameSkip: 'Skip for now',
    composerPlaceholder: 'Start conversation…',
    composerLockedPlaceholder: 'Enter your number above…',
    attachFile: 'Attach a file',
    removeAttachment: 'Remove attachment',
    attachmentTooLarge: 'That file is too large. Please choose a file up to 5 MB.',
    attachmentTooMany: 'You can attach up to 10 files at a time.',
    attachmentTypeNotAllowed: 'That file type is not supported. Please choose a photo (JPG or PNG) or a PDF.',
    loadFailed: 'Your chat couldn’t be loaded. Please try again later.',
    genericError: 'Something went wrong. Please try again.',
    keepWritingNote: 'You can keep writing here in the meantime.',
    // Words in the first message that pick the reply after sign-up (else greetingDefault):
    serviceWords: ['service'], // -> greetingService
    documentsWords: ['documents'], // -> greetingDocuments
    operatorWords: ['operator'], // -> greetingOperator
    greetingService: 'Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.',
    greetingDocuments: 'Which service are you interested in? I’ll list the documents to prepare.',
    greetingOperator: 'Your request is registered. An operator will message you on ',
    greetingOperatorRest: ' (Mon–Fri, 9:00–18:00).',
    greetingDefault: 'I’ve passed your message to our team. They’ll reply on ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfect, ${name}! ✅ `,
    perfectWithoutName: 'Perfect! ✅ ',
    skipForNow: 'Skip for now',
  },
  bn: {
    title: 'CSN Assistant',
    subtitle: 'আপনার সেবায় ২৪/৭',
    helpBubble: 'আপনার কি কোনো সাহায্য প্রয়োজন?',
    greetingStrong: 'হ্যালো, স্বাগতম! 👋',
    greetingRest: 'আমি আপনাকে প্রয়োজনীয় সেবা খুঁজে পেতে, সেবার শর্তাবলি বুঝতে এবং কী কী ডকুমেন্ট প্রস্তুত করতে হবে তা জানতে সাহায্য করতে পারি।',
    suggestions: [
      'আমার কোন সেবাটি প্রয়োজন?',
      'আমাকে কী কী ডকুমেন্ট প্রস্তুত করতে হবে?',
      'আমি একজন অপারেটরের সাথে কথা বলতে চাই',
    ],
    askPhoneText: 'আপনার মেসেজের জন্য ধন্যবাদ! 😊\n\nপ্রথমে, আপনার ',
    askPhoneStrong: 'মোবাইল নম্বর',
    askPhoneRest: ' টি দিন, যাতে আমি আপনার অনুরোধটি আমাদের টিমের কাছে পৌঁছে দিতে পারি এবং তারা আপনার সাথে যোগাযোগ করতে পারে। 📱',
    phonePlaceholder: '333 123 4567',
    phoneAriaLabel: 'Italian mobile number',
    phonePrivacy: '🔒 ব্যক্তিগত ও নিরাপদ। আমরা শুধু আপনাকে উত্তর দিতে এটি ব্যবহার করব, কখনো শেয়ার বা স্প্যাম করব না।',
    phoneLandlineError: 'এটি ল্যান্ডলাইন নম্বর বলে মনে হচ্ছে। 3 দিয়ে শুরু হওয়া একটি ইতালিয়ান মোবাইল নম্বর দিন।',
    phoneInvalidError: 'একটি সঠিক ইতালিয়ান মোবাইল নম্বর দিন, যেমন 333 123 4567',
    phoneContinue: 'চালিয়ে যান',
    askNameText: 'ধন্যবাদ! আপনাকে কী নামে ডাকব?',
    askNameNote: 'ঐচ্ছিক — আপনি এড়িয়ে যেতে পারেন।',
    namePlaceholder: 'আপনার নাম',
    nameSkip: 'এখন এড়িয়ে যান',
    composerPlaceholder: 'কথোপকথন শুরু করুন…',
    composerLockedPlaceholder: 'উপরে আপনার নম্বর দিন…',
    attachFile: 'ফাইল সংযুক্ত করুন',
    removeAttachment: 'সংযুক্তি সরান',
    attachmentTooLarge: 'ফাইলটি অনেক বড়। অনুগ্রহ করে সর্বোচ্চ ১০ MB-এর ফাইল বেছে নিন।',
    attachmentTooMany: 'একবারে সর্বোচ্চ ৫টি ফাইল সংযুক্ত করতে পারবেন।',
    attachmentTypeNotAllowed: 'এই ধরনের ফাইল সমর্থিত নয়। অনুগ্রহ করে ছবি, ভিডিও, PDF বা ডকুমেন্ট বেছে নিন।',
    loadFailed: 'আপনার চ্যাট লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
    genericError: 'কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
    keepWritingNote: 'এর মধ্যে আপনি এখানে লিখতে থাকতে পারেন।',
    serviceWords: ['সেবা', 'service'],
    documentsWords: ['ডকুমেন্ট', 'নথি', 'documents'],
    operatorWords: ['অপারেটর', 'operator'],
    greetingService: 'আপনার পরিস্থিতি সম্পর্কে একটু বলুন (যেমন ট্যাক্স রিটার্ন, ISEE, রেসিডেন্স পারমিট), আমি সঠিক সেবাটি সাজেস্ট করব।',
    greetingDocuments: 'আপনি কোন সেবায় আগ্রহী? আমি প্রস্তুত করার ডকুমেন্টগুলোর তালিকা দেব।',
    greetingOperator: 'আপনার অনুরোধটি নিবন্ধিত হয়েছে। একজন অপারেটর আপনাকে মেসেজ করবেন ',
    greetingOperatorRest: ' (সোম–শুক্র, ৯:০০–১৮:০০)।',
    greetingDefault: 'আমি আপনার মেসেজটি আমাদের টিমের কাছে পৌঁছে দিয়েছি। তারা উত্তর দেবে ',
    greetingDefaultRest: '।',
    perfectWithName: (name) => `দারুণ, ${name}! ✅ `,
    perfectWithoutName: 'দারুণ! ✅ ',
    skipForNow: 'এখন এড়িয়ে যান',
  },
  it: {
    title: 'CSN Assistant',
    subtitle: 'Qui per te 24/7',
    helpBubble: 'Hai bisogno di aiuto?',
    greetingStrong: 'Ciao, benvenuto! 👋',
    greetingRest: 'Posso aiutarti a trovare un servizio, capire i requisiti o sapere quali documenti preparare.',
    suggestions: [
      'Di quale servizio ho bisogno?',
      'Quali documenti devo preparare?',
      'Vorrei parlare con un operatore',
    ],
    askPhoneText: 'Grazie per il tuo messaggio! 😊\n\nPer prima cosa, condividi il tuo ',
    askPhoneStrong: 'numero di cellulare',
    askPhoneRest: ' così posso inoltrare la tua richiesta al nostro team e loro potranno contattarti. 📱',
    phonePlaceholder: '333 123 4567',
    phoneAriaLabel: 'Italian mobile number',
    phonePrivacy: '🔒 Privato e sicuro. Lo useremo solo per risponderti, mai per condividerlo o inviarti spam.',
    phoneLandlineError: 'Sembra un numero fisso. Inserisci un numero di cellulare italiano che inizia con 3.',
    phoneInvalidError: 'Inserisci un numero di cellulare italiano valido, ad es. 333 123 4567',
    phoneContinue: 'Continua',
    askNameText: 'Grazie! Come dobbiamo chiamarti?',
    askNameNote: 'Facoltativo — puoi saltare questo passaggio.',
    namePlaceholder: 'Il tuo nome',
    nameSkip: 'Salta per ora',
    composerPlaceholder: 'Inizia la conversazione…',
    composerLockedPlaceholder: 'Inserisci il tuo numero qui sopra…',
    attachFile: 'Allega un file',
    removeAttachment: 'Rimuovi allegato',
    attachmentTooLarge: 'Il file è troppo grande. Scegli un file fino a 5 MB.',
    attachmentTooMany: 'Puoi allegare fino a 10 file alla volta.',
    attachmentTypeNotAllowed: 'Questo tipo di file non è supportato. Scegli una foto (JPG o PNG) o un PDF.',
    loadFailed: 'Non è stato possibile caricare la chat. Riprova più tardi.',
    genericError: 'Qualcosa è andato storto. Riprova.',
    keepWritingNote: 'Nel frattempo puoi continuare a scrivere qui.',
    serviceWords: ['servizi', 'service'],
    documentsWords: ['document'],
    operatorWords: ['operator'],
    greetingService: 'Raccontami un po’ della tua situazione (ad es. dichiarazione dei redditi, ISEE, permesso di soggiorno) e ti suggerirò il servizio giusto.',
    greetingDocuments: 'A quale servizio sei interessato? Ti elencherò i documenti da preparare.',
    greetingOperator: 'La tua richiesta è stata registrata. Un operatore ti scriverà su ',
    greetingOperatorRest: ' (lun–ven, 9:00–18:00).',
    greetingDefault: 'Ho inoltrato il tuo messaggio al nostro team. Ti risponderanno su ',
    greetingDefaultRest: '.',
    perfectWithName: (name) => `Perfetto, ${name}! ✅ `,
    perfectWithoutName: 'Perfetto! ✅ ',
    skipForNow: 'Salta per ora',
  },
},
```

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
JSON is ignored with a warning).

```js
CSNAssistant.open();
CSNAssistant.close();
CSNAssistant.toggle();
CSNAssistant.destroy();
CSNAssistant.setType('customer');
CSNAssistant.setHeaders({ 'X-Site-Key': 'other-site' });
CSNAssistant.setSocketUrl('https://other-helpdesk.example.com'); // switch socket server live, chat is kept
CSNAssistant.setTheme({ color: '#2e7d32' }); // live, chat is kept
```

| Option | Default | Notes |
|---|---|---|
| `siteKey` | `'default'` | Required in practice. Token is stored per `siteKey:type` in localStorage (`csn.chat.token:<siteKey>:<type>`) |
| `type` | `'affiliate'` | Passed to sign-up / messages / send-message |
| `apiUrl` | `https://helpdesk.test/api` | Helpdesk REST base |
| `socketUrl` | origin of `apiUrl` | socket.io server — dynamic per host project: pass it in `init()`, as `data-socket-url`, or change it live with `CSNAssistant.setSocketUrl(url)` |
| `locale` | `'en'` | `en` / `bn` / `it` built in, or any locale added via `config` — suggestions and prompts |
| `config` / `locales` | `{}` | Language strings per locale — title, subtitle, bubble text (`helpBubble`), welcome message (`greetingStrong` / `greetingRest`), suggestions, prompts, errors — merged over the defaults; override one string, or add a whole new language; live via `setConfig()` / `setLocale()` |
| `isSuggestionsShow` | `true` | `false` hides the quick-reply chips (list is kept); live via `setShowSuggestions()` |
| `attachment` | `false` | `true` shows the attach button so visitors can send files (JPG, PNG, WEBP or PDF; max 10 files, 5 MB each) as multipart `documents[]` to send-message; live via `setAttachment()`; script tag: `data-attachment="true"` |
| `linkPreviewUrl` | — | Optional host endpoint for link preview cards: `GET ${linkPreviewUrl}?url=<encoded>` returning JSON `{ title, description, image, siteName }`; without it the widget tries a direct fetch of the linked page, which many sites block with CORS (links stay clickable either way); script tag: `data-link-preview-url` |
| `headers` | `{}` | Merged into every REST call; sent as socket `auth` (browsers cannot set custom headers on websockets) |
| `theme.color` | `#237697` | Header / bubble colour |
| `theme.position` | `bottom-right` | `bottom-right` / `bottom-left` / `top-right` / `top-left` — which corner the bubble and panel sit in |
| `theme.top` | `24px` | Distance from the top edge, only for `top-right` / `top-left` — a number is pixels (`100`), a string is a CSS length (`'5rem'`); also live via `setTheme({ top })` |
| `theme.bottom` | `24px` | Distance from the bottom edge, only for `bottom-right` / `bottom-left` — a number is pixels, a string is a CSS length; also live via `setTheme({ bottom })` |
| `theme.left` | `16px` | Distance from the left edge, only for `bottom-left` / `top-left`; also live via `setTheme({ left })` |
| `theme.right` | `16px` | Distance from the right edge, only for `bottom-right` / `top-right`; also live via `setTheme({ right })` |
| `theme.logo` / `theme.avatarUrl` | inline SVG bot | Header logo — custom image URL, either key works |
| `autoOpen` | `false` | Open the panel on load |
| `onSignin` | — | `(token) => …`: the assistant signed the visitor in to the host's site; trade the one-time token for a sign-in there (a `signin` block, under Cards and replies to tap) |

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
  (480px → 880px on desktop); on mobile a floating card over the
  site (12px margins, safe-area aware), expandable to near full-screen.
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
with a versioned filename (`widget-2.19.0.js`) and long cache headers.
`dist/` is committed to the repository on purpose: the package is
installed from GitHub, and its build tool (Vite) is a devDependency, so a
consumer's `npm install` cannot build it.

## Security notes


- `siteKey` is a public identifier, not a secret — never put secrets in
  the embed code.
- Messages are rendered with `textContent`, never `innerHTML` — the
  team's markdown replies too (built node by node from marked's tokens).
- A 401 from Helpdesk clears the token and restarts the visitor at the
  phone step.
- Hosts with a `Content-Security-Policy` must allow the widget host in
  `script-src` and the Helpdesk origin in `connect-src`.


