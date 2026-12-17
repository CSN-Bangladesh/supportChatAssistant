import { Widget } from './ChatWidget.js';
import { mergeStrings } from './i18n.js';

// CSN Assistant — standalone embeddable chat widget.
//
// Host sites use it in one of two ways:
//
//   1. Script tag only (auto-init from data-* attributes):
//        <script src="https://chat.csnitalia.com/widget.js"
//                data-site-key="csn-italia" data-type="affiliate" defer></script>
//
//   2. JS init (needed for custom headers):
//        <script src="https://chat.csnitalia.com/widget.js"></script>
//        <script>
//          CSNAssistant.init({
//            siteKey: 'csn-italia',
//            type: 'affiliate',
//            apiUrl: 'https://helpdesk.example.com/api',
//            socketUrl: 'https://helpdesk.example.com',
//            headers: { 'X-Site-Key': 'csn-italia' },
//          });
//        </script>
//
// No Vue, no Laravel, no framework on the host. The widget renders in a
// Shadow DOM and talks to the Helpdesk API (REST + socket.io) directly.

const DEFAULT_API_URL = 'https://helpdesk.test/api';

function defaultSocketUrl(apiUrl) {
  try {
    return new URL(apiUrl).origin;
  } catch {
    return undefined;
  }
}

// A position offset: a number means pixels (80 -> '80px'), a string is a
// CSS length used as-is ('80px', '5rem'). Anything else is ignored and
// the caller falls back to the default.
function normaliseLength(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return `${value}px`;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(trimmed) || trimmed === 'auto') {
      return trimmed;
    }
  }
  return null;
}

function normaliseConfig(config = {}) {
  const apiUrl = (config.apiUrl || DEFAULT_API_URL).replace(/\/$/, '');
  // The socket URL is dynamic per host project. No trailing slash, and when
  // the host does not pass one, the origin of apiUrl is used.
  const socketUrl = (config.socketUrl || defaultSocketUrl(apiUrl) || '').replace(/\/$/, '');

  // Language strings are dynamic per host project: `config` is the primary
  // key, `locales` / `messages` / `i18n` are aliases. A locale's custom
  // strings are merged over that locale's built-in defaults (or English,
  // for a brand-new language) — anything not passed keeps the default.
  const customStrings = {
    ...(config.messages || {}),
    ...(config.i18n || {}),
    ...(config.locales || {}),
    ...(config.config || {}),
  };
  const strings = mergeStrings(customStrings);
  // Any locale string is accepted — 'en' / 'bn' / 'it' are just the
  // built-in ones. An unknown locale falls back to English at lookup time.
  const locale = typeof config.locale === 'string' && config.locale ? config.locale : 'en';
  // Show / hide the quick-reply chips — a top-level flag, not a language
  // string, so it lives here (default true). `showSuggestions` is an alias.
  const isSuggestionsShow = config.isSuggestionsShow ?? config.showSuggestions ?? true;
  // Visitor file attachments are opt-in: only an explicit `attachment:
  // true` shows the attach button — absent or false is exactly the
  // widget as it was. Live via setAttachment().
  const attachment = config.attachment === true;

  return {
    siteKey: config.siteKey || 'default',
    type: config.type || 'affiliate',
    apiUrl,
    socketUrl: socketUrl || undefined,
    locale,
    strings,
    customStrings,
    isSuggestionsShow,
    attachment,
    // Optional host endpoint for link preview cards: GET
    // `${linkPreviewUrl}?url=<encoded>` returning JSON
    // { title, description, image, siteName }. Without it the widget
    // tries to fetch the linked page itself, which most sites block
    // with CORS — the link stays clickable either way.
    linkPreviewUrl:
      typeof config.linkPreviewUrl === 'string' && config.linkPreviewUrl.trim()
        ? config.linkPreviewUrl.trim()
        : null,
    headers: { ...(config.headers || {}) },
    theme: {
      color: config.theme?.color || '#237697',
      position: ['bottom-right', 'bottom-left', 'top-right', 'top-left'].includes(config.theme?.position)
        ? config.theme.position
        : 'bottom-right',
      // Distance from the screen edge for the chosen position: top-*
      // positions use `top` (default 24px), bottom-* positions use
      // `bottom` (default 24px); `left` / `right` the same way (16px).
      // The offset for the other side is ignored for that position.
      // A number means pixels, a string is a CSS length ('80px', '5rem').
      top: normaliseLength(config.theme?.top),
      bottom: normaliseLength(config.theme?.bottom),
      left: normaliseLength(config.theme?.left),
      right: normaliseLength(config.theme?.right),
      // Logo is dynamic per host: `logo` and `avatarUrl` are aliases for
      // the same header image — pass either one, the other follows.
      logo: config.theme?.logo || config.theme?.avatarUrl || null,
      avatarUrl: config.theme?.avatarUrl || config.theme?.logo || null,
      // NOTE: title, subtitle, bubble text, welcome message and
      // suggestions are NOT theme fields. They are language strings and
      // come only from `config` (per locale) — see src/i18n.js. Theme is
      // visual only: colour, position, offsets, logo.
    },
    autoOpen: Boolean(config.autoOpen),
    onReady: config.onReady || null,
    onOpen: config.onOpen || null,
    onClose: config.onClose || null,
    onMessage: config.onMessage || null,
    onSignin: config.onSignin || null,
  };
}

let instance = null;

function createWidget(config) {
  const ready = () => {
    instance = new Widget(config);
    if (config.autoOpen) instance.openChat();
    config.onReady?.(instance);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ready, { once: true });
  } else {
    ready();
  }

  return instance;
}

const CSNAssistant = {
  init(config = {}) {
    if (!config.siteKey) {
      console.warn('[CSN Assistant] init() called without siteKey — using "default". Pass a siteKey so each site keeps its own chat.');
    }

    // Re-init replaces the widget: a new siteKey / type is a new chat.
    if (instance) instance.destroy();
    instance = null;

    return createWidget(normaliseConfig(config));
  },

  open() {
    instance?.openChat();
  },

  close() {
    instance?.closeChat();
  },

  toggle() {
    instance?.toggleChat();
  },

  destroy() {
    instance?.destroy();
    instance = null;
  },

  setType(type) {
    instance?.setType(type);
  },

  setHeaders(headers) {
    instance?.setHeaders(headers);
  },

  setSocketUrl(url) {
    instance?.setSocketUrl(url);
  },

  setTheme(theme) {
    instance?.setTheme(theme);
  },

  setShowSuggestions(value) {
    instance?.setShowSuggestions(value);
  },

  setAttachment(value) {
    instance?.setAttachment(value);
  },

  setLocale(locale) {
    instance?.setLocale(locale);
  },

  setConfig(config) {
    instance?.setConfig(config);
  },
};

// Auto-init: only when the <script> tag itself carries configuration. A
// bare <script src="widget.js"> means the host will call init() itself.
// Skipped entirely outside a browser (Node / SSR import).
function autoInitFromScriptTag() {
  if (typeof document === 'undefined') return;
  const script = document.currentScript;
  if (!script || !script.dataset) return;

  const data = script.dataset;
  const hasConfig = ['siteKey', 'type', 'apiUrl', 'socketUrl', 'locale', 'config', 'color', 'position', 'top', 'bottom', 'left', 'right', 'avatar', 'logo', 'isSuggestionsShow', 'showSuggestions', 'linkPreviewUrl', 'attachment', 'autoInit'].some(
    (key) => data[key] !== undefined,
  );
  if (!hasConfig) return;

  let headers = {};
  if (data.headers) {
    try {
      headers = JSON.parse(data.headers);
    } catch {
      console.warn('[CSN Assistant] data-headers is not valid JSON — ignoring it.');
    }
  }

  // data-config is a JSON map of locale -> strings, e.g.
  // data-config='{"it": {"helpBubble": "Hai bisogno di aiuto?"}}'
  let customConfig = {};
  if (data.config) {
    try {
      const parsed = JSON.parse(data.config);
      if (parsed && typeof parsed === 'object') customConfig = parsed;
    } catch {
      console.warn('[CSN Assistant] data-config is not valid JSON — ignoring it.');
    }
  }

  // data-is-suggestions-show="false" hides the chips; anything else (or
  // absent) leaves them on. `data-show-suggestions` is an alias.
  const isSuggestionsShowRaw = data.isSuggestionsShow ?? data.showSuggestions;
  const isSuggestionsShow = isSuggestionsShowRaw === undefined
    ? undefined
    : isSuggestionsShowRaw !== 'false';

  // data-attachment="true" turns the attach button on; anything else
  // (or absent) leaves attachments off, matching the init() default.
  const attachment = data.attachment === 'true';

  CSNAssistant.init({
    siteKey: data.siteKey,
    type: data.type,
    apiUrl: data.apiUrl,
    socketUrl: data.socketUrl,
    locale: data.locale,
    config: customConfig,
    isSuggestionsShow,
    attachment,
    linkPreviewUrl: data.linkPreviewUrl,
    headers,
    theme: {
      color: data.color,
      position: data.position,
      top: data.top,
      bottom: data.bottom,
      left: data.left,
      right: data.right,
      avatarUrl: data.avatar || data.logo,
      logo: data.logo || data.avatar,
    },
    autoOpen: data.autoOpen === 'true',
  });
}

autoInitFromScriptTag();

if (typeof window !== 'undefined') {
  window.CSNAssistant = CSNAssistant;
}

export default CSNAssistant;
