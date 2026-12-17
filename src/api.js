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

  buildHeaders(extra = {}, { contentType = true } = {}) {
    const headers = {
      Accept: 'application/json',
      ...(contentType ? { 'Content-Type': 'application/json' } : {}),
      'X-Requested-With': 'XMLHttpRequest',
      'Accept-Language': this.locale,
      ...this.headers,
      ...extra,
    };

    // A multipart upload must not carry a manual Content-Type — the
    // browser sets it, with the form boundary. Drop one a host header
    // may have set, whatever case it used.
    if (!contentType) {
      for (const key of Object.keys(headers)) {
        if (key.toLowerCase() === 'content-type') delete headers[key];
      }
    }

    if (this.siteKey && !headers['X-Site-Key']) {
      headers['X-Site-Key'] = this.siteKey;
    }

    return headers;
  }

  async request(path, { method = 'GET', body, formData, token } = {}) {
    const headers = this.buildHeaders(
      token ? { Authorization: `Bearer ${token}` } : {},
      { contentType: !formData },
    );

    const response = await fetch(`${this.apiUrl}${path}`, {
      method,
      headers,
      body: formData ?? (body === undefined ? undefined : JSON.stringify(body)),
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

  // Same endpoint, multipart: the message (possibly empty) plus each
  // file as `documents[]` — the Laravel-style array Helpdesk reads
  // with $request->file('documents'), as the client app sends them. No manual Content-Type: the
  // browser sets the multipart boundary (see buildHeaders). `onProgress`
  // hears the share of it sent so far, 0 to 1.
  async sendMessageWithAttachments(token, message, files, onProgress = null) {
    const formData = new FormData();
    formData.append('message', message ?? '');
    formData.append('type', this.type);
    formData.append('site_key', this.siteKey);
    for (const file of files || []) {
      formData.append('documents[]', file, file.name);
    }

    if (onProgress) return this.upload('/v1/chat-app/send-message', { token, formData, onProgress });

    return this.request('/v1/chat-app/send-message', {
      method: 'POST',
      token,
      formData,
    });
  }

  // A multipart POST as request() sends it, by XMLHttpRequest: fetch can't
  // tell how much of an upload has gone. Fails as request() does.
  upload(path, { token, formData, onProgress }) {
    const headers = this.buildHeaders(token ? { Authorization: `Bearer ${token}` } : {}, { contentType: false });

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${this.apiUrl}${path}`);
      for (const [key, value] of Object.entries(headers)) xhr.setRequestHeader(key, value);
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) onProgress(event.loaded / event.total);
      });
      xhr.addEventListener('load', () => {
        let data = {};
        try {
          data = JSON.parse(xhr.responseText);
        } catch {
          data = {};
        }
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data);
          return;
        }
        const error = new Error(data.message || `Helpdesk request failed (${xhr.status})`);
        error.status = xhr.status;
        error.data = data;
        reject(error);
      });
      // As fetch fails on a network error.
      xhr.addEventListener('error', () => reject(new TypeError('Failed to fetch')));
      xhr.send(formData);
    });
  }
}
