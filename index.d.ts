// Type definitions for the `csn-assistant` package.
// The widget is plain JavaScript; these types are for host projects that
// use TypeScript.

export type ChatType = string;

export interface AssistantTheme {
  /** Header / bubble colour. Default: '#237697'. */
  color?: string;
  /** 'bottom-right' (default) or 'bottom-left'. */
  position?: 'bottom-right' | 'bottom-left';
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
  /** 'en' (default) | 'bn' | 'it'. */
  locale?: 'en' | 'bn' | 'it';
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
}

declare const CSNAssistant: CSNAssistantAPI;

declare global {
  interface Window {
    CSNAssistant: CSNAssistantAPI;
  }
}

export default CSNAssistant;
