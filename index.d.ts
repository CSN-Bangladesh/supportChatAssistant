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
  loadFailed?: string;
  genericError?: string;
  keepWritingNote?: string;
  greetingService?: string;
  greetingDocuments?: string;
  greetingOperator?: string;
  greetingOperatorRest?: string;
  greetingDefault?: string;
  greetingDefaultRest?: string;
  perfectWithName?: (name: string) => string;
  perfectWithoutName?: string;
  skipForNow?: string;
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
  /** Header title. Default: 'CSN Assistant'. */
  title?: string;
  /** Header subtitle. Default: 'Here 24/7 for your services'. */
  subtitle?: string;
  /** Header logo — custom avatar image URL. Default: inline bot SVG. */
  avatarUrl?: string | null;
  /** Alias for `avatarUrl` — header logo image URL. Pass either one. */
  logo?: string | null;
  /** Floating chat button text. Default: the locale's "Do you need help?". */
  bubbleText?: string | null;
  /** Quick-reply chips under the greeting. Default: the locale's. An explicit empty array means no chips. */
  suggestions?: string[] | null;
  /**
   * Show the quick-reply chips. Default: true — set false to hide them
   * (the list in `suggestions` is kept, so turning it back on restores them).
   */
  isSuggestionsShow?: boolean;
  /** Alias for `isSuggestionsShow`. */
  showSuggestions?: boolean;
  /**
   * Welcome message title, shown in bold. Default: the locale's
   * "Welcome to CSN Assistant 👋". Set it to change only the bold title.
   * No `\n` needed — the message below it always starts on a new line.
   */
  welcomeMessageTitle?: string | null;
  /** Alias for `welcomeMessageTitle`. */
  welcomeTitle?: string | null;
  /** Alias for `welcomeMessageTitle`. */
  greetingStrong?: string | null;
  /**
   * Welcome message text, shown in normal text on the line below the
   * bold title. Default: the locale's "I can help you find a service,
   * understand the requirements, or know what documents to prepare."
   */
  welcomeMessage?: string | null;
  /** Alias for `welcomeMessage`. */
  greeting?: string | null;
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
  /** Change the theme live — title, subtitle, logo, colour, bubble text, welcome message, quick replies, show/hide quick replies. */
  setTheme(theme: AssistantTheme): void;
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
