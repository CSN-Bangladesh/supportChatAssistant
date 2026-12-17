# CSN Assistant — Standalone Embeddable Widget: Full Plan

**Date:** 2026-11-30
**Source:** `CSN-Bangladesh/csnItalia` (main, `dd86b37`)
**Goal:** csnItalia-r vitore thaka "CSN Assistant" chat ke alada ekta project banano, jeta ekta domain-e run korbe, ar onno jekono website sudhu ekta `<script>` link bosiye use korte parbe — jQuery / Intercom / Crisp / Tawk.to-r moto.

---

## 1. Ekhon ki ase (csnItalia-te)

### Frontend
| File | Kaj |
|---|---|
| `resources/js/components/ChatWidget.vue` (22.9 KB) | Main chat panel — CSN Assistant |
| `resources/js/components/HelpBubble.vue` | Niche dan dike "Do you need help?" floating button |
| `resources/js/layouts/default.vue` | Prottek page-e ChatWidget + HelpBubble mount kore |
| `resources/js/stores/UiStore.js` | `chatOpen` state — open/close/toggle |
| `resources/js/utils/api.js` | `siteApi` + `helpdeskApi` (axios), endpoints |
| `public/images/chatbot-icon.png` | Assistant avatar |

### Chat flow (ekhonkar)
```
greet → prothom message → phone (+39, 3 diye suru) → name (optional / skip)
→ Helpdesk signup → chat
```
- 3 ta suggestion: "What service do I need?", "What documents do I need to prepare?", "I want to speak to an operator"
- First message-er upor base kore bot alada greeting dey (service / documents / operator)
- Token: `localStorage` key `csn.chat.token`
- Expand/collapse (desktop, 480px → 880px), mobile-e full-screen
- Typing dots, file attachments, live reply

### Backend — 2 ta system ase, eta-i main confusion
1. **Local mock API (ei repo-te, kintu widget use kore na):**
   - `routes/api.php`: `GET /chat/quick-replies`, `POST /chat/message`
   - `app/Http/Controllers/Api/V1/ChatController.php`
   - Real AI na — sudhu keyword match (operator / document / service / default), en / bn / it reply.
2. **Real live chat — alada Helpdesk app (widget etai use kore):**
   - Base URL: `VITE_HELPDESK_API_BASE_URL` (default `https://helpdesk.test/api`)
   - `POST /v1/chat-app/affiliate/sign-up` — phone_number (+39...), first_name
   - `GET /v1/chat-app/messages?type=affiliate` — history
   - `POST /v1/chat-app/send-message` — `{ message, type }`
   - Socket: `VITE_HELPDESK_SOCKET_URL`, socket.io-client, `query: { user_id: socket_identifier }`
   - Events: `clientMessageReceived` — `kind: writing | stopped | message`, `from_client`, `branch_id`
   - `CHAT_TYPE = "affiliate"` — ChatWidget.vue-te hard-coded

**Siddhanto:** Notun widget Helpdesk API-kei backend hishebe rakhbe. Local mock sudhu fallback / demo hishebe thakte pare.

---

## 2. Target architecture

```
┌────────────────────────────┐
│  Host website (jekono)     │
│  - Laravel / Vue / React / │
│    plain HTML / WordPress  │
│                            │
│  <script src="https://     │
│   chat.csnitalia.com/      │
│   widget.js">              │
└────────────┬───────────────┘
             │ HTTPS + CORS + Socket.io
             ▼
┌────────────────────────────┐
│  Widget host (notun proj.) │
│  chat.csnitalia.com        │
│  - widget.js (IIFE bundle) │
│  - widget.css              │
│  - demo / docs page        │
└────────────┬───────────────┘
             │ REST + Socket.io
             ▼
┌────────────────────────────┐
│  Helpdesk API (ekhonkar)   │
│  - sign-up / messages /    │
│    send-message            │
│  - socket server           │
│  + siteKey / type check    │
└────────────────────────────┘
```

**Key principle:** Host site-er upor kono dependency thakbe na — na Vue, na Laravel, na Pinia, na Tailwind. Widget nijer JS + CSS niye asbe, nijer Shadow DOM-e render hobe, jate host site-er CSS/JS-er sathe conflict na hoy.

---

## 3. Notun project structure (proposed)

**Repo name (propose):** `CSN-Bangladesh/csn-assistant-widget`
**Stack:** Vite (library mode, IIFE) + Vanilla JS (framework-free) + socket.io-client + plain CSS (Tailwind na — bundle choto ar conflict-free rakhte)

```
csn-assistant-widget/
├── src/
│   ├── widget.js          # entry: init(), auto-init from <script> tag
│   ├── ChatWidget.js      # panel + bubble render, state machine
│   ├── api.js             # REST client (fetch/axios-lite), header merge
│   ├── socket.js          # socket.io connect/listen/reconnect
│   ├── auth.js            # phone signup, token store (per siteKey)
│   ├── i18n.js            # en / bn / it strings
│   ├── styles.css         # CSN brand: teal #237697, cream/blue bubbles
│   └── assets/
│       └── chatbot-icon.png
├── public/
│   ├── widget.js          # built bundle (deploy hoy)
│   ├── widget.css
│   └── demo.html          # test page: 2-3 ta alada config-e widget
├── docs/
│   └── EMBED.md           # embed guide for other devs
├── package.json
├── vite.config.js         # lib mode, IIFE, single file
└── README.md
```

**Keno Vanilla JS, Vue na?**
- Host site-e Vue 2 / Vue 3 / React / kichui na thakte pare — Vanilla sob jaygay cholbe.
- Bundle choto, load fast, version conflict nei.
- csnItalia-r ChatWidget.vue-r logic (state machine, phone validation, token, socket) Vanilla-te port kora jay, design same-to-same rekhe.

**Alternative (na korar karon soho):**
- iframe embed — sohoj, kintu mobile full-screen, expand, host-er sathe sizing kothin hoy. Tai reject.
- Vue diyei build kore UMD bundle — host-e Vue thakle duplicate Vue, na thakle boro bundle. Tai reject.

---

## 4. Embed API — host site ki korbe

### Option A: Sudhu script tag (sobscheye sohoj)
```html
<script
  src="https://chat.csnitalia.com/widget.js"
  data-site-key="csn-italia"
  data-type="affiliate"
  data-api-url="https://helpdesk.csnitalia.com/api"
  data-socket-url="https://helpdesk.csnitalia.com"
  data-locale="en"
  defer></script>
```

### Option B: JS init (custom type / header-er jonno — etai main)
```html
<script src="https://chat.csnitalia.com/widget.js"></script>
<script>
  CSNAssistant.init({
    siteKey: 'csn-italia',          // kon site — required
    type: 'affiliate',              // custom type: affiliate | customer | support | ...
    apiUrl: 'https://helpdesk.csnitalia.com/api',
    socketUrl: 'https://helpdesk.csnitalia.com',
    locale: 'en',                   // en | bn | it
    headers: {                      // custom headers — prottek request-e jabe
      'X-Site-Key': 'csn-italia',
      'Authorization': 'Bearer <token>',   // jodi host-er nijer token thake
      'X-Project-Id': '123'
    },
    theme: {
      color: '#237697',             // brand teal (default)
      position: 'bottom-right',     // bottom-right | bottom-left
      title: 'CSN Assistant',
      subtitle: 'Here 24/7 for your services'
    },
    // optional hooks
    onReady: () => {},
    onMessage: (msg) => {}
  });
</script>
```

### Config table
| Option | Type | Required | Default | Kaj |
|---|---|---|---|---|
| `siteKey` | string | yes | — | Kon site theke chat ashtese, token alada rakhte + Helpdesk-e identify korte |
| `type` | string | no | `affiliate` | Chat type — signup / messages / send-message-er `type` field-e jay. Ekhon hard-coded `affiliate`, ekhon configurable |
| `apiUrl` | string | no | Helpdesk prod URL | REST base |
| `socketUrl` | string | no | same as apiUrl | Socket.io server |
| `headers` | object | no | `{}` | Prottek REST call-e merge hobe + socket `auth` / `extraHeaders`-e jabe |
| `locale` | string | no | `en` | en / bn / it |
| `theme.color` | string | no | `#237697` | Header / button color |
| `theme.position` | string | no | `bottom-right` | Bubble position |
| `config.<locale>.title` / `subtitle` | string | no | CSN Assistant... | Per-site branding — language strings, not theme |
| `autoOpen` | boolean | no | `false` | Load hoei khulbe kina |

### API methods (host site-er jonno)
```js
CSNAssistant.init(config)
CSNAssistant.open()
CSNAssistant.close()
CSNAssistant.toggle()
CSNAssistant.destroy()
CSNAssistant.setType('customer')   // runtime-e type change
CSNAssistant.setHeaders({ ... })   // runtime-e header change
```

---

## 5. Backend contract (Helpdesk — ki change lagbe)

### Ekhonkar endpoints (same thakbe)
| Endpoint | Kaj |
|---|---|
| `POST /v1/chat-app/affiliate/sign-up` | `{ phone_number, first_name }` → `{ data: { access_token: { token } } }` |
| `GET /v1/chat-app/messages?type=<type>` | History, `socket_identifier` dey |
| `POST /v1/chat-app/send-message` | `{ message, type }` |

### Notun ja lagbe (Helpdesk-e choto change)
1. **`type` generic kora:** ekhon endpoint path-e `affiliate` ase. Hoy path generic korte hobe (`/v1/chat-app/sign-up`), na hoy `type` body/query theke nite hobe. Widget `type` path-e na, body-te pathabe.
2. **`siteKey` accept kora:** header `X-Site-Key` ba body `site_key` — kon site-er chat, kon branding / kon operator team pabe, eta diye decide hobe.
3. **Custom headers forward/validate:** `Authorization` thakle verify, na thakle phone-signup flow cholbe (ekhonkar moto).
4. **CORS allowlist:** `chat.csnitalia.com` theke na — **host domain gulo** theke request asbe (jekono site widget bosabe). Tai Helpdesk-e CORS-e `*` na diye allowlist / siteKey diye domain verify korte hobe. Socket.io-teo same CORS.
5. **Rate limit per siteKey + IP** — spam rodh korte.

### Socket contract (same thakbe, config hobe)
- Connect: `io(socketUrl, { query: { user_id: socket_identifier }, auth: { token, siteKey, type }, reconnection: true })`
- Listen: `clientMessageReceived`
- Event: `{ kind: 'writing' | 'stopped' | 'message', from_client, branch_id, message, attachments }`
- `branch_id` thakle ignore (onno chat-er event) — ekhonkar logic same.
- Reconnect + token expire (401) hole phone step-e fire jaoa — ekhonkar logic same.

### Token storage
- Ekhon: `localStorage['csn.chat.token']`
- Notun: `localStorage['csn.chat.token:<siteKey>:<type>']` — ek browser-e 2 ta site-er chat alada thakbe.

---

## 6. UI / UX — same-to-same

csnItalia-r design hubuhu rakha hobe, sudhu theme config diye color/title change kora jabe:
- Header: teal bg, avatar, "CSN Assistant" + "Here 24/7 for your services", expand + close button
- Bubble: user — cream (`#fbf1de`), bot — light blue (`#e5f7ff`)
- Typing dots (3 dot, 150ms delay), file attachment link, note line
- Phone form: 🇮🇹 +39 prefix, `333 123 4567` format, landline (0 diye suru) reject, `3xxxxxxxxx` validate
- Name form: optional, Skip button
- Composer: Enter = send, Shift+Enter = newline, IME composing handle (Safari keyCode 229)
- Desktop: 480px panel, expand-e 880px; Mobile: full-screen
- Language: en / bn / it suggestion + reply

---

## 7. Security

- Widget script-e kono secret / API key hard-code kora jabe na — `siteKey` public identifier, secret na.
- `Authorization` header host site theke ashle seta host-er dayitto; widget seta store korbe na, sudhu request-e pathabe.
- XSS: message text `textContent` diye render, `innerHTML` na.
- Token: `localStorage`, per siteKey, 401 hole clear + re-signup.
- CORS: Helpdesk-e domain allowlist + siteKey check.
- Versioned bundle: `widget.js?v=1.2.0` / `widget-1.2.0.js` — host site cache problem hobe na, rollback sohoj.

---

## 8. Phases (kaj-er dharabahikota)

### Phase 1 — Extract + standalone build (core)
- [ ] Notun repo `csn-assistant-widget` toiri
- [ ] ChatWidget.vue → Vanilla JS port (state machine, phone/name flow, message render)
- [ ] HelpBubble + UiStore logic widget-er vitore ana
- [ ] Vite IIFE build: ekta `widget.js` + `widget.css`
- [ ] Design same-to-same check vs csnItalia (screenshot compare)

### Phase 2 — Config: type / header / socket
- [ ] `CSNAssistant.init(config)` + `data-*` auto-init
- [ ] `type` configurable (signup / messages / send-message-te pass)
- [ ] `headers` merge (REST + socket auth)
- [ ] `apiUrl` / `socketUrl` / `locale` / `theme` configurable
- [ ] Token per `siteKey:type`

### Phase 3 — Backend (Helpdesk) multi-tenant
- [ ] `type` generic kora, `siteKey` accept kora
- [ ] CORS allowlist + rate limit
- [ ] Per-site config (title, color, operator team) — pore admin panel-e jabe

### Phase 4 — Test
- [ ] Demo page: 2 ta alada siteKey + alada type/header-e widget
- [ ] csnItalia-te purono ChatWidget soriye notun `<script>` bosiye test
- [ ] Onno ekta plain HTML site-e test (Vue/Laravel chara)
- [ ] Mobile, token expire, socket disconnect/reconnect, 401 flow test

### Phase 5 — Deploy
- [ ] Domain: `chat.<domain>` (e.g. `chat.csnitalia.com`) — static hosting / CDN
- [ ] `widget.js` versioning + cache headers
- [ ] Docs: `EMBED.md` — onno dev-ra ki kore bosabe, example code
- [ ] csnItalia production-e switch (purono component remove na kore age parallel test)

---

## 9. Open decisions (Sabbir-er kach theke lagbe)

1. **Domain ki hobe?** — e.g. `chat.csnitalia.com` / `assistant.csnitalia.com` / onno kichu?
2. **Repo name ki hobe?** — `csn-assistant-widget` thik ase?
3. **Backend:** ekhonkar Helpdesk API-tai thakbe, naki notun API banabo?
4. **Per-site branding:** prottek site-er color/title alada hobe, naki sob CSN branding-e thakbe?
5. **csnItalia-te switch:** notun widget ready hole purono ChatWidget.vue soriye felbo, naki age parallel test korbo?
6. **Admin panel lagbe?** — Phase 1-e na, pore: siteKey banano, domain allowlist, chat history dekha.

---

## 10. Risk / kheyal rakhar jinish

- Helpdesk API change na korle `type` / `siteKey` kaj korbe na — Phase 3 Helpdesk team-er sathe coordinate korte hobe.
- Socket URL production-e ki — ekhon default `helpdesk.test` (local), prod URL config theke dite hobe.
- Host site-er CSP (Content-Security-Policy) script/socket block korte pare — embed doc-e CSP note dite hobe.
- 2 ta site ek browser-e khulle token mix na hoy — per-siteKey storage diye solve.
