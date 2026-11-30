// Helpdesk REST client. Plain fetch, no axios, so the bundle stays small.
//
// Every call merges the host's custom headers (from CSNAssistant.init) over
// the defaults, and always sends X-Site-Key + Accept-Language. The chat
// type travels in the URL for sign-up (like the original
// /v1/chat-app/affiliate/sign-up) and in the body / query everywhere else,
// so Helpdesk can tell one chat type from another.

export class HelpdeskApi {
  constructor({ apiUrl, siteKey, type, locale, headers = {} }) {
    this.apiUrl = apiUrl.replace(/\/$/, '');
    this.siteKey = siteKey;
    this.type = type;
    this.locale = locale;
    this.headers = { ...headers };
  }

  setType(type) {
    this.type = type;
  }

  setHeaders(headers) {
    this.headers = { ...this.headers, ...headers };
  }

  buildHeaders(extra = {}) {
    const headers = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      'Accept-Language': this.locale,
      ...this.headers,
      ...extra,
    };

    if (this.siteKey && !headers['X-Site-Key']) {
      headers['X-Site-Key'] = this.siteKey;
    }

    return headers;
  }

  async request(path, { method = 'GET', body, token } = {}) {
    const headers = this.buildHeaders(token ? { Authorization: `Bearer ${token}` } : {});

    const response = await fetch(`${this.apiUrl}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = new Error(data.message || `Helpdesk request failed (${response.status})`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  }

  // Signs the visitor up with Helpdesk, or back in: their number is all it
  // asks for. Returns the access token string.
  async signUp({ phoneNumber, firstName }) {
    const data = await this.request(`/v1/chat-app/${encodeURIComponent(this.type)}/sign-up`, {
      method: 'POST',
      body: {
        phone_number: phoneNumber,
        first_name: firstName || null,
        type: this.type,
        site_key: this.siteKey,
      },
    });

    return data.data.access_token.token;
  }

  // Loads the visitor's chat so far, oldest first. Also returns the socket
  // identifier the live socket listens with.
  async getMessages(token) {
    const query = new URLSearchParams({ type: this.type, site_key: this.siteKey });
    const data = await this.request(`/v1/chat-app/messages?${query}`, { token });

    return {
      messages: data.data.messages ?? [],
      socketIdentifier: data.data.socket_identifier,
    };
  }

  async sendMessage(token, message) {
    return this.request('/v1/chat-app/send-message', {
      method: 'POST',
      token,
      body: { message, type: this.type, site_key: this.siteKey },
    });
  }
}
