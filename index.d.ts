// Type definitions for the `csn-assistant` package.
// The widget is plain JavaScript; these types are for host projects that
// use TypeScript.

export type ChatType = string;

/** All user-facing strings for one language — same keys as the built-in en / bn / it. */
export interface AssistantLocaleStrings {
  title?: string;
  subtitle?: string;
  helpBubble?: string;
  greetingStrong?: string;
  greetingRest?: string;
  suggestions?: string[];
  askPhoneText?: string;
  askPhoneStrong?: string;
  askPhoneRest?: string;
  phonePlaceholder?: string;
  phoneAriaLabel?: string;
  phonePrivacy?: string;
  phoneLandlineError?: string;
  phoneInvalidError?: string;
  phoneContinue?: string;
  askNameText?: string;
  askNameNote?: string;
  namePlaceholder?: string;
  nameSkip?: string;
  composerPlaceholder?: string;
  composerLockedPlaceholder?: string;
  attachFile?: string;
  removeAttachment?: string;
  attachmentTooLarge?: string;
  attachmentTooMany?: string;
  attachmentTypeNotAllowed?: string;
  loadFailed?: string;
  genericError?: string;
  keepWritingNote?: string;
  /**
   * Words in the visitor's first message (anywhere in it, any case) that
   * pick the reply after sign-up: greetingService, greetingDocuments or
   * greetingOperator, in that order; with none of them, greetingDefault.
   */
  serviceWords?: string[];
  documentsWords?: string[];
  operatorWords?: string[];
  greetingService?: string;
  greetingDocuments?: string;
  greetingOperator?: string;
  greetingOperatorRest?: string;
  greetingDefault?: string;
  greetingDefaultRest?: string;
  perfectWithName?: (name: string) => string;
  perfectWithoutName?: string;
  skipForNow?: string;
  /** Course and session cards under a reply: their link's text. */
  viewCourse?: string;
  viewExam?: string;
  /** A session card's Register button, and what a tap sends as the visitor's message: the exam, then its city and date. */
  register?: string;
  registerFor?: (exam: string, where: string) => string;
  /** A course card's price when it costs nothing. */
  free?: string;
  /** A session card's lowest price of several levels, e.g. "from €300". */
  priceFrom?: (price: string) => string;
  /** What a course card's price is for, by its period (lifetime: none). */
  pricePeriods?: Partial<Record<'monthly' | 'quarterly' | 'yearly', string>>;
  /** The heading of the success card of a course enrolled in just now. */
  enrolled?: string;
}

/** Map of locale code -> that language's strings. */
export type AssistantLanguageConfig = Record<string, Partial<AssistantLocaleStrings>>;

export interface AssistantTheme {
  /** Header / bubble colour. Default: '#237697'. */
  color?: string;
  /**
   * Which corner the bubble and panel sit in. Default: 'bottom-right'.
   * 'top-right' / 'top-left' hang the widget from the top edge instead.
   */
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  /**
   * Distance from the top edge — only used with 'top-right' / 'top-left'.
   * A number means pixels (80 -> '80px'), a string is a CSS length
   * ('80px', '5rem'). Default: 24px. Ignored for bottom positions.
   */
  top?: number | string;
  /**
   * Distance from the bottom edge — only used with 'bottom-right' /
   * 'bottom-left'. A number means pixels, a string is a CSS length.
   * Default: 24px. Ignored for top positions.
   */
  bottom?: number | string;
  /**
   * Distance from the left edge — only used with 'bottom-left' /
   * 'top-left'. A number means pixels, a string is a CSS length.
   * Default: 16px. Ignored for right positions.
   */
  left?: number | string;
  /**
   * Distance from the right edge — only used with 'bottom-right' /
   * 'top-right'. A number means pixels, a string is a CSS length.
   * Default: 16px. Ignored for left positions.
   */
  right?: number | string;
  /** Header logo — custom avatar image URL. Default: inline bot SVG. */
  avatarUrl?: string | null;
  /** Alias for `avatarUrl` — header logo image URL. Pass either one. */
  logo?: string | null;
  // NOTE: title, subtitle, bubble text, welcome message and suggestions
  // are NOT theme fields. They are language strings, set per locale in
  // `config` (see AssistantLocaleStrings) and changed live with
  // `setConfig()` / `setLocale()`. Theme is visual only.
}

export interface AssistantConfig {
  /** Identifies the host site. Token is stored per siteKey:type. */
  siteKey?: string;
  /** Chat type, e.g. 'affiliate' (default) | 'customer' | 'support'. */
  type?: ChatType;
  /** Helpdesk REST base URL. Default: 'https://helpdesk.test/api'. */
  apiUrl?: string;
  /**
   * socket.io server URL — dynamic per host project. Default: the origin
   * of `apiUrl`. Can also be changed live with `setSocketUrl()`.
   */
  socketUrl?: string;
  /** Language code — 'en' (default) | 'bn' | 'it', or any locale added via `config`. */
  locale?: string;
  /**
   * Custom language strings, per locale. Each locale's keys are merged
   * over its built-in defaults (or English, for a brand-new language) —
   * anything not passed keeps the default. Add a whole new language by
   * passing its strings and setting `locale` to its code, e.g.
   * `config: { it: { helpBubble: 'Hai bisogno di aiuto?', … } }` + `locale: 'it'`.
   * `locales`, `messages` and `i18n` are aliases for this.
   */
  config?: AssistantLanguageConfig;
  /** Alias for `config`. */
  locales?: AssistantLanguageConfig;
  /** Alias for `config`. */
  messages?: AssistantLanguageConfig;
  /** Alias for `config`. */
  i18n?: AssistantLanguageConfig;
  /**
   * Show the quick-reply chips. Default: true — set false to hide them
   * (the list in the locale's `suggestions` is kept, so turning it back
   * on restores them). Live via `setShowSuggestions()`.
   */
  isSuggestionsShow?: boolean;
  /** Alias for `isSuggestionsShow`. */
  showSuggestions?: boolean;
  /**
   * Optional host endpoint for link preview cards. Links in messages are
   * always clickable; for the preview card (image, title, description,
   * site) the widget calls GET `${linkPreviewUrl}?url=<encoded URL>` and
   * expects JSON `{ title, description, image, siteName }` (any field
   * may be missing). Without it, the widget tries to fetch the linked
   * page itself and read its Open Graph tags — most sites block that
   * with CORS, so a host endpoint is recommended for reliable previews.
   * Script-tag embed: `data-link-preview-url`.
   */
  linkPreviewUrl?: string;
  /**
   * Let visitors attach files (images, videos, PDFs, documents) to a
   * message. Default: false — no attach button is shown. With true, a
   * paperclip button appears in the composer; picked files preview as
   * chips and are sent as multipart `documents[]` to the same
   * send-message endpoint (max 5 files, 10 MB each). Helpdesk must
   * accept that multipart field for the files to arrive. Live via
   * `setAttachment()`. Script-tag embed: `data-attachment="true"`.
   */
  attachment?: boolean;
  /** Custom headers — sent on every REST call and as socket `auth`. */
  headers?: Record<string, string>;
  theme?: AssistantTheme;
  /** Open the panel on load. Default: false. */
  autoOpen?: boolean;
  onReady?: (widget: unknown) => void;
  onOpen?: () => void;
  onClose?: () => void;
  onMessage?: (message: unknown) => void;
}

export interface CSNAssistantAPI {
  /** Initialise (or re-initialise) the widget. Re-init replaces it. */
  init(config?: AssistantConfig): unknown;
  /** Open the chat panel. */
  open(): void;
  /** Close the panel (the bubble comes back). */
  close(): void;
  /** Toggle the panel. */
  toggle(): void;
  /** Remove the widget from the page. */
  destroy(): void;
  /** Switch chat type (restarts the chat). */
  setType(type: ChatType): void;
  /** Merge custom headers (REST + socket auth). */
  setHeaders(headers: Record<string, string>): void;
  /** Switch the socket.io server live — the open chat is kept. */
  setSocketUrl(url: string): void;
  /** Change the theme live — logo, colour, position, offsets. The open chat is kept. */
  setTheme(theme: AssistantTheme): void;
  /** Show / hide the quick-reply chips live — the list is kept. */
  setShowSuggestions(value: boolean): void;
  /** Turn visitor file attachments on/off live — the open chat is kept; turning it off drops picked-but-unsent files. */
  setAttachment(value: boolean): void;
  /** Switch language live — strings, bubble text, quick replies and the greeting change; the open chat is kept. Falls back to 'en' for an unknown locale. */
  setLocale(locale: string): void;
  /** Merge new language strings live — same merge as `config` in init(); if the current locale is included, it is re-applied right away. */
  setConfig(config: AssistantLanguageConfig): void;
}

declare const CSNAssistant: CSNAssistantAPI;

declare global {
  interface Window {
    CSNAssistant: CSNAssistantAPI;
  }
}

export default CSNAssistant;
