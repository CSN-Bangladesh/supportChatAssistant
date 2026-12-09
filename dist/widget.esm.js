class Le {
  constructor({ apiUrl: e, siteKey: t, type: n, locale: i, headers: r = {} }) {
    this.apiUrl = e.replace(/\/$/, ""), this.siteKey = t, this.type = n, this.locale = i, this.headers = { ...r };
  }
  setType(e) {
    this.type = e;
  }
  setHeaders(e) {
    this.headers = { ...this.headers, ...e };
  }
  buildHeaders(e = {}) {
    const t = {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-Requested-With": "XMLHttpRequest",
      "Accept-Language": this.locale,
      ...this.headers,
      ...e
    };
    return this.siteKey && !t["X-Site-Key"] && (t["X-Site-Key"] = this.siteKey), t;
  }
  async request(e, { method: t = "GET", body: n, token: i } = {}) {
    const r = this.buildHeaders(i ? { Authorization: `Bearer ${i}` } : {}), o = await fetch(`${this.apiUrl}${e}`, {
      method: t,
      headers: r,
      body: n === void 0 ? void 0 : JSON.stringify(n)
    }), h = await o.json().catch(() => ({}));
    if (!o.ok) {
      const a = new Error(h.message || `Helpdesk request failed (${o.status})`);
      throw a.status = o.status, a.data = h, a;
    }
    return h;
  }
  // Signs the visitor up with Helpdesk, or back in: their number is all it
  // asks for. Returns the access token string.
  async signUp({ phoneNumber: e, firstName: t }) {
    return (await this.request(`/v1/chat-app/${encodeURIComponent(this.type)}/sign-up`, {
      method: "POST",
      body: {
        phone_number: e,
        first_name: t || null,
        type: this.type,
        site_key: this.siteKey
      }
    })).data.access_token.token;
  }
  // Loads the visitor's chat so far, oldest first. Also returns the socket
  // identifier the live socket listens with.
  async getMessages(e) {
    const t = new URLSearchParams({ type: this.type, site_key: this.siteKey }), n = await this.request(`/v1/chat-app/messages?${t}`, { token: e });
    return {
      messages: n.data.messages ?? [],
      socketIdentifier: n.data.socket_identifier
    };
  }
  async sendMessage(e, t) {
    return this.request("/v1/chat-app/send-message", {
      method: "POST",
      token: e,
      body: { message: t, type: this.type, site_key: this.siteKey }
    });
  }
}
function D(s, e) {
  return `csn.chat.token:${s}:${e}`;
}
function Be(s, e) {
  try {
    return localStorage.getItem(D(s, e));
  } catch {
    return null;
  }
}
function ue(s, e, t) {
  try {
    t ? localStorage.setItem(D(s, e), t) : localStorage.removeItem(D(s, e));
  } catch {
  }
}
const E = {
  en: {
    title: "CSN Assistant",
    subtitle: "Here 24/7 for your services",
    helpBubble: "Do you need help?",
    greetingStrong: "Welcome to CSN Assistant 👋",
    greetingRest: "I can help you find a service, understand the requirements, or know what documents to prepare.",
    suggestions: [
      "What service do I need?",
      "What documents do I need to prepare?",
      "I want to speak to an operator"
    ],
    askPhoneText: `Thanks for your message! 😊

First, please share your `,
    askPhoneStrong: "mobile number",
    askPhoneRest: " so I can pass your request to our team and they can get in touch with you. 📱",
    phonePlaceholder: "333 123 4567",
    phoneAriaLabel: "Italian mobile number",
    phonePrivacy: "🔒 Private & secure. We’ll only use it to reply to you, never to share or spam.",
    phoneLandlineError: "That looks like a landline. Please enter an Italian mobile number starting with 3.",
    phoneInvalidError: "Please enter a valid Italian mobile number, e.g. 333 123 4567",
    phoneContinue: "Continue",
    askNameText: "Thank you! And how should we call you?",
    askNameNote: "Optional — you can skip this.",
    namePlaceholder: "Your name",
    nameSkip: "Skip for now",
    composerPlaceholder: "Start conversation…",
    composerLockedPlaceholder: "Enter your number above…",
    loadFailed: "Your chat couldn’t be loaded. Please try again later.",
    genericError: "Something went wrong. Please try again.",
    keepWritingNote: "You can keep writing here in the meantime.",
    greetingService: "Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.",
    greetingDocuments: "Which service are you interested in? I’ll list the documents to prepare.",
    greetingOperator: "Your request is registered. An operator will message you on ",
    greetingOperatorRest: " (Mon–Fri, 9:00–18:00).",
    greetingDefault: "I’ve passed your message to our team. They’ll reply on ",
    greetingDefaultRest: ".",
    perfectWithName: (s) => `Perfect, ${s}! ✅ `,
    perfectWithoutName: "Perfect! ✅ ",
    skipForNow: "Skip for now"
  },
  bn: {
    title: "CSN Assistant",
    subtitle: "Here 24/7 for your services",
    helpBubble: "Do you need help?",
    greetingStrong: "Welcome to CSN Assistant 👋",
    greetingRest: "I can help you find a service, understand the requirements, or know what documents to prepare.",
    suggestions: [
      "আমার কোন পরিষেবা দরকার?",
      "কোন নথি প্রস্তুত করতে হবে?",
      "আমি একজন অপারেটরের সাথে কথা বলতে চাই"
    ],
    askPhoneText: `Thanks for your message! 😊

First, please share your `,
    askPhoneStrong: "mobile number",
    askPhoneRest: " so I can pass your request to our team and they can get in touch with you. 📱",
    phonePlaceholder: "333 123 4567",
    phoneAriaLabel: "Italian mobile number",
    phonePrivacy: "🔒 Private & secure. We’ll only use it to reply to you, never to share or spam.",
    phoneLandlineError: "That looks like a landline. Please enter an Italian mobile number starting with 3.",
    phoneInvalidError: "Please enter a valid Italian mobile number, e.g. 333 123 4567",
    phoneContinue: "Continue",
    askNameText: "Thank you! And how should we call you?",
    askNameNote: "Optional — you can skip this.",
    namePlaceholder: "Your name",
    nameSkip: "Skip for now",
    composerPlaceholder: "Start conversation…",
    composerLockedPlaceholder: "Enter your number above…",
    loadFailed: "Your chat couldn’t be loaded. Please try again later.",
    genericError: "Something went wrong. Please try again.",
    keepWritingNote: "You can keep writing here in the meantime.",
    greetingService: "Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.",
    greetingDocuments: "Which service are you interested in? I’ll list the documents to prepare.",
    greetingOperator: "Your request is registered. An operator will message you on ",
    greetingOperatorRest: " (Mon–Fri, 9:00–18:00).",
    greetingDefault: "I’ve passed your message to our team. They’ll reply on ",
    greetingDefaultRest: ".",
    perfectWithName: (s) => `Perfect, ${s}! ✅ `,
    perfectWithoutName: "Perfect! ✅ ",
    skipForNow: "Skip for now"
  },
  it: {
    title: "CSN Assistant",
    subtitle: "Here 24/7 for your services",
    helpBubble: "Do you need help?",
    greetingStrong: "Welcome to CSN Assistant 👋",
    greetingRest: "I can help you find a service, understand the requirements, or know what documents to prepare.",
    suggestions: [
      "Di quale servizio ho bisogno?",
      "Quali documenti devo preparare?",
      "Voglio parlare con un operatore"
    ],
    askPhoneText: `Thanks for your message! 😊

First, please share your `,
    askPhoneStrong: "mobile number",
    askPhoneRest: " so I can pass your request to our team and they can get in touch with you. 📱",
    phonePlaceholder: "333 123 4567",
    phoneAriaLabel: "Italian mobile number",
    phonePrivacy: "🔒 Private & secure. We’ll only use it to reply to you, never to share or spam.",
    phoneLandlineError: "That looks like a landline. Please enter an Italian mobile number starting with 3.",
    phoneInvalidError: "Please enter a valid Italian mobile number, e.g. 333 123 4567",
    phoneContinue: "Continue",
    askNameText: "Thank you! And how should we call you?",
    askNameNote: "Optional — you can skip this.",
    namePlaceholder: "Your name",
    nameSkip: "Skip for now",
    composerPlaceholder: "Start conversation…",
    composerLockedPlaceholder: "Enter your number above…",
    loadFailed: "Your chat couldn’t be loaded. Please try again later.",
    genericError: "Something went wrong. Please try again.",
    keepWritingNote: "You can keep writing here in the meantime.",
    greetingService: "Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.",
    greetingDocuments: "Which service are you interested in? I’ll list the documents to prepare.",
    greetingOperator: "Your request is registered. An operator will message you on ",
    greetingOperatorRest: " (Mon–Fri, 9:00–18:00).",
    greetingDefault: "I’ve passed your message to our team. They’ll reply on ",
    greetingDefaultRest: ".",
    perfectWithName: (s) => `Perfect, ${s}! ✅ `,
    perfectWithoutName: "Perfect! ✅ ",
    skipForNow: "Skip for now"
  }
};
function pe(s, e) {
  const t = e || E;
  return t[s] || t.en || E.en;
}
function F(s) {
  const e = { ...E };
  if (!s || typeof s != "object") return e;
  for (const [t, n] of Object.entries(s))
    !n || typeof n != "object" || (e[t] = { ...E[t] || E.en, ...n });
  return e;
}
const b = /* @__PURE__ */ Object.create(null);
b.open = "0";
b.close = "1";
b.ping = "2";
b.pong = "3";
b.message = "4";
b.upgrade = "5";
b.noop = "6";
const N = /* @__PURE__ */ Object.create(null);
Object.keys(b).forEach((s) => {
  N[b[s]] = s;
});
const $ = { type: "error", data: "parser error" }, be = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", we = typeof ArrayBuffer == "function", ve = (s) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(s) : s && s.buffer instanceof ArrayBuffer, z = ({ type: s, data: e }, t, n) => be && e instanceof Blob ? t ? n(e) : de(e, n) : we && (e instanceof ArrayBuffer || ve(e)) ? t ? n(e) : de(new Blob([e]), n) : n(b[s] + (e || "")), de = (s, e) => {
  const t = new FileReader();
  return t.onload = function() {
    const n = t.result.split(",")[1];
    e("b" + (n || ""));
  }, t.readAsDataURL(s);
};
function fe(s) {
  return s instanceof Uint8Array ? s : s instanceof ArrayBuffer ? new Uint8Array(s) : new Uint8Array(s.buffer, s.byteOffset, s.byteLength);
}
let I;
function Me(s, e) {
  if (be && s.data instanceof Blob)
    return s.data.arrayBuffer().then(fe).then(e);
  if (we && (s.data instanceof ArrayBuffer || ve(s.data)))
    return e(fe(s.data));
  z(s, !1, (t) => {
    I || (I = new TextEncoder()), e(I.encode(t));
  });
}
const ge = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", _ = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let s = 0; s < ge.length; s++)
  _[ge.charCodeAt(s)] = s;
const Ie = (s) => {
  let e = s.length * 0.75, t = s.length, n, i = 0, r, o, h, a;
  s[s.length - 1] === "=" && (e--, s[s.length - 2] === "=" && e--);
  const d = new ArrayBuffer(e), p = new Uint8Array(d);
  for (n = 0; n < t; n += 4)
    r = _[s.charCodeAt(n)], o = _[s.charCodeAt(n + 1)], h = _[s.charCodeAt(n + 2)], a = _[s.charCodeAt(n + 3)], p[i++] = r << 2 | o >> 4, p[i++] = (o & 15) << 4 | h >> 2, p[i++] = (h & 3) << 6 | a & 63;
  return d;
}, qe = typeof ArrayBuffer == "function", Y = (s, e) => {
  if (typeof s != "string")
    return {
      type: "message",
      data: ke(s, e)
    };
  const t = s.charAt(0);
  return t === "b" ? {
    type: "message",
    data: Ue(s.substring(1), e)
  } : N[t] ? s.length > 1 ? {
    type: N[t],
    data: s.substring(1)
  } : {
    type: N[t]
  } : $;
}, Ue = (s, e) => {
  if (qe) {
    const t = Ie(s);
    return ke(t, e);
  } else
    return { base64: !0, data: s };
}, ke = (s, e) => {
  switch (e) {
    case "blob":
      return s instanceof Blob ? s : new Blob([s]);
    case "arraybuffer":
    default:
      return s instanceof ArrayBuffer ? s : s.buffer;
  }
}, xe = "", De = (s, e) => {
  const t = s.length, n = new Array(t);
  let i = 0;
  s.forEach((r, o) => {
    z(r, !1, (h) => {
      n[o] = h, ++i === t && e(n.join(xe));
    });
  });
}, Fe = (s, e) => {
  const t = s.split(xe), n = [];
  for (let i = 0; i < t.length; i++) {
    const r = Y(t[i], e);
    if (n.push(r), r.type === "error")
      break;
  }
  return n;
};
function $e() {
  return new TransformStream({
    transform(s, e) {
      Me(s, (t) => {
        const n = t.length;
        let i;
        if (n < 126)
          i = new Uint8Array(1), new DataView(i.buffer).setUint8(0, n);
        else if (n < 65536) {
          i = new Uint8Array(3);
          const r = new DataView(i.buffer);
          r.setUint8(0, 126), r.setUint16(1, n);
        } else {
          i = new Uint8Array(9);
          const r = new DataView(i.buffer);
          r.setUint8(0, 127), r.setBigUint64(1, BigInt(n));
        }
        s.data && typeof s.data != "string" && (i[0] |= 128), e.enqueue(i), e.enqueue(t);
      });
    }
  });
}
let q;
function T(s) {
  return s.reduce((e, t) => e + t.length, 0);
}
function C(s, e) {
  if (s[0].length === e)
    return s.shift();
  const t = new Uint8Array(e);
  let n = 0;
  for (let i = 0; i < e; i++)
    t[i] = s[0][n++], n === s[0].length && (s.shift(), n = 0);
  return s.length && n < s[0].length && (s[0] = s[0].slice(n)), t;
}
function He(s, e) {
  q || (q = new TextDecoder());
  const t = [];
  let n = 0, i = -1, r = !1;
  return new TransformStream({
    transform(o, h) {
      for (t.push(o); ; ) {
        if (n === 0) {
          if (T(t) < 1)
            break;
          const a = C(t, 1);
          r = (a[0] & 128) === 128, i = a[0] & 127, i < 126 ? n = 3 : i === 126 ? n = 1 : n = 2;
        } else if (n === 1) {
          if (T(t) < 2)
            break;
          const a = C(t, 2);
          i = new DataView(a.buffer, a.byteOffset, a.length).getUint16(0), n = 3;
        } else if (n === 2) {
          if (T(t) < 8)
            break;
          const a = C(t, 8), d = new DataView(a.buffer, a.byteOffset, a.length), p = d.getUint32(0);
          if (p > Math.pow(2, 21) - 1) {
            h.enqueue($);
            break;
          }
          i = p * Math.pow(2, 32) + d.getUint32(4), n = 3;
        } else {
          if (T(t) < i)
            break;
          const a = C(t, i);
          h.enqueue(Y(r ? a : q.decode(a), e)), n = 0;
        }
        if (i === 0 || i > s) {
          h.enqueue($);
          break;
        }
      }
    }
  });
}
const _e = 4;
function u(s) {
  if (s) return We(s);
}
function We(s) {
  for (var e in u.prototype)
    s[e] = u.prototype[e];
  return s;
}
u.prototype.on = u.prototype.addEventListener = function(s, e) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + s] = this._callbacks["$" + s] || []).push(e), this;
};
u.prototype.once = function(s, e) {
  function t() {
    this.off(s, t), e.apply(this, arguments);
  }
  return t.fn = e, this.on(s, t), this;
};
u.prototype.off = u.prototype.removeListener = u.prototype.removeAllListeners = u.prototype.removeEventListener = function(s, e) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var t = this._callbacks["$" + s];
  if (!t) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + s], this;
  for (var n, i = 0; i < t.length; i++)
    if (n = t[i], n === e || n.fn === e) {
      t.splice(i, 1);
      break;
    }
  return t.length === 0 && delete this._callbacks["$" + s], this;
};
u.prototype.emit = function(s) {
  this._callbacks = this._callbacks || {};
  for (var e = new Array(arguments.length - 1), t = this._callbacks["$" + s], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  if (t) {
    t = t.slice(0);
    for (var n = 0, i = t.length; n < i; ++n)
      t[n].apply(this, e);
  }
  return this;
};
u.prototype.emitReserved = u.prototype.emit;
u.prototype.listeners = function(s) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + s] || [];
};
u.prototype.hasListeners = function(s) {
  return !!this.listeners(s).length;
};
const B = typeof Promise == "function" && typeof Promise.resolve == "function" ? (e) => Promise.resolve().then(e) : (e, t) => t(e, 0), f = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), Ke = "arraybuffer";
function Ee(s, ...e) {
  return e.reduce((t, n) => (s.hasOwnProperty(n) && (t[n] = s[n]), t), {});
}
const Ve = f.setTimeout, ze = f.clearTimeout;
function M(s, e) {
  e.useNativeTimers ? (s.setTimeoutFn = Ve.bind(f), s.clearTimeoutFn = ze.bind(f)) : (s.setTimeoutFn = f.setTimeout.bind(f), s.clearTimeoutFn = f.clearTimeout.bind(f));
}
const Ye = 1.33;
function Je(s) {
  return typeof s == "string" ? je(s) : Math.ceil((s.byteLength || s.size) * Ye);
}
function je(s) {
  let e = 0, t = 0;
  for (let n = 0, i = s.length; n < i; n++)
    e = s.charCodeAt(n), e < 128 ? t += 1 : e < 2048 ? t += 2 : e < 55296 || e >= 57344 ? t += 3 : (n++, t += 4);
  return t;
}
function Se() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function Xe(s) {
  let e = "";
  for (let t in s)
    s.hasOwnProperty(t) && (e.length && (e += "&"), e += encodeURIComponent(t) + "=" + encodeURIComponent(s[t]));
  return e;
}
function Qe(s) {
  let e = {}, t = s.split("&");
  for (let n = 0, i = t.length; n < i; n++) {
    let r = t[n].split("=");
    e[decodeURIComponent(r[0])] = decodeURIComponent(r.slice(1).join("="));
  }
  return e;
}
class Ge extends Error {
  constructor(e, t, n) {
    super(e), this.description = t, this.context = n, this.type = "TransportError";
  }
}
class J extends u {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(e) {
    super(), this.writable = !1, M(this, e), this.opts = e, this.query = e.query, this.socket = e.socket, this.supportsBinary = !e.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(e, t, n) {
    return super.emitReserved("error", new Ge(e, t, n)), this;
  }
  /**
   * Opens the transport.
   */
  open() {
    return this.readyState = "opening", this.doOpen(), this;
  }
  /**
   * Closes the transport.
   */
  close() {
    return (this.readyState === "opening" || this.readyState === "open") && (this.doClose(), this.onClose()), this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(e) {
    this.readyState === "open" && this.write(e);
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open", this.writable = !0, super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(e) {
    const t = Y(e, this.socket.binaryType);
    this.onPacket(t);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(e) {
    super.emitReserved("packet", e);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(e) {
    this.readyState = "closed", super.emitReserved("close", e);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(e) {
  }
  createUri(e, t = {}) {
    return e + "://" + this._hostname() + this._port() + this.opts.path + this._query(t);
  }
  _hostname() {
    const e = this.opts.hostname;
    return e.indexOf(":") === -1 ? e : "[" + e + "]";
  }
  _port() {
    return this.opts.port && (this.opts.secure && Number(this.opts.port) !== 443 || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : "";
  }
  _query(e) {
    const t = Xe(e);
    return t.length ? "?" + t : "";
  }
}
class Ze extends J {
  constructor() {
    super(...arguments), this._polling = !1;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(e) {
    this.readyState = "pausing";
    const t = () => {
      this.readyState = "paused", e();
    };
    if (this._polling || !this.writable) {
      let n = 0;
      this._polling && (n++, this.once("pollComplete", function() {
        --n || t();
      })), this.writable || (n++, this.once("drain", function() {
        --n || t();
      }));
    } else
      t();
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = !0, this.doPoll(), this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(e) {
    const t = (n) => {
      if (this.readyState === "opening" && n.type === "open" && this.onOpen(), n.type === "close")
        return this.onClose({ description: "transport closed by the server" }), !1;
      this.onPacket(n);
    };
    Fe(e, this.socket.binaryType).forEach(t), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const e = () => {
      this.write([{ type: "close" }]);
    };
    this.readyState === "open" ? e() : this.once("open", e);
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(e) {
    this.writable = !1, De(e, (t) => {
      this.doWrite(t, () => {
        this.writable = !0, this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const e = this.opts.secure ? "https" : "http", t = this.query || {};
    return this.opts.timestampRequests !== !1 && (t[this.opts.timestampParam] = Se()), !this.supportsBinary && !t.sid && (t.b64 = 1), this.createUri(e, t);
  }
}
let Te = !1;
try {
  Te = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const et = Te;
function tt() {
}
class st extends Ze {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(e) {
    if (super(e), typeof location < "u") {
      const t = location.protocol === "https:";
      let n = location.port;
      n || (n = t ? "443" : "80"), this.xd = typeof location < "u" && e.hostname !== location.hostname || n !== e.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data - data to send.
   * @param {Function} fn - called upon flush.
   * @private
   */
  doWrite(e, t) {
    const n = this.request({
      method: "POST",
      data: e
    });
    n.on("success", t), n.on("error", (i, r) => {
      this.onError("xhr post error", i, r);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const e = this.request();
    e.on("data", this.onData.bind(this)), e.on("error", (t, n) => {
      this.onError("xhr poll error", t, n);
    }), this.pollXhr = e;
  }
}
class y extends u {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(e, t, n) {
    super(), this.createRequest = e, M(this, n), this._opts = n, this._method = n.method || "GET", this._uri = t, this._data = n.data !== void 0 ? n.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var e;
    const t = Ee(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    t.xdomain = !!this._opts.xd;
    const n = this._xhr = this.createRequest(t);
    try {
      n.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          n.setDisableHeaderCheck && n.setDisableHeaderCheck(!0);
          for (let i in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(i) && n.setRequestHeader(i, this._opts.extraHeaders[i]);
        }
      } catch {
      }
      if (this._method === "POST")
        try {
          n.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch {
        }
      try {
        n.setRequestHeader("Accept", "*/*");
      } catch {
      }
      (e = this._opts.cookieJar) === null || e === void 0 || e.addCookies(n), "withCredentials" in n && (n.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (n.timeout = this._opts.requestTimeout), n.onreadystatechange = () => {
        var i;
        n.readyState === 3 && ((i = this._opts.cookieJar) === null || i === void 0 || i.parseCookies(
          // @ts-ignore
          n.getResponseHeader("set-cookie")
        )), n.readyState === 4 && (n.status === 200 || n.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof n.status == "number" ? n.status : 0);
        }, 0));
      }, n.send(this._data);
    } catch (i) {
      this.setTimeoutFn(() => {
        this._onError(i);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = y.requestsCount++, y.requests[this._index] = this);
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(e) {
    this.emitReserved("error", e, this._xhr), this._cleanup(!0);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(e) {
    if (!(typeof this._xhr > "u" || this._xhr === null)) {
      if (this._xhr.onreadystatechange = tt, e)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete y.requests[this._index], this._xhr = null;
    }
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const e = this._xhr.responseText;
    e !== null && (this.emitReserved("data", e), this.emitReserved("success"), this._cleanup());
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
}
y.requestsCount = 0;
y.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", me);
  else if (typeof addEventListener == "function") {
    const s = "onpagehide" in f ? "pagehide" : "unload";
    addEventListener(s, me, !1);
  }
}
function me() {
  for (let s in y.requests)
    y.requests.hasOwnProperty(s) && y.requests[s].abort();
}
const nt = (function() {
  const s = Ce({
    xdomain: !1
  });
  return s && s.responseType !== null;
})();
class it extends st {
  constructor(e) {
    super(e);
    const t = e && e.forceBase64;
    this.supportsBinary = nt && !t;
  }
  request(e = {}) {
    return Object.assign(e, { xd: this.xd }, this.opts), new y(Ce, this.uri(), e);
  }
}
function Ce(s) {
  const e = s.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!e || et))
      return new XMLHttpRequest();
  } catch {
  }
  if (!e)
    try {
      return new f[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const Ae = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class rt extends J {
  get name() {
    return "websocket";
  }
  doOpen() {
    const e = this.uri(), t = this.opts.protocols, n = Ae ? {} : Ee(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (n.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(e, t, n);
    } catch (i) {
      return this.emitReserved("error", i);
    }
    this.ws.binaryType = this.socket.binaryType, this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      this.opts.autoUnref && this.ws._socket.unref(), this.onOpen();
    }, this.ws.onclose = (e) => this.onClose({
      description: "websocket connection closed",
      context: e
    }), this.ws.onmessage = (e) => this.onData(e.data), this.ws.onerror = (e) => this.onError("websocket error", e);
  }
  write(e) {
    this.writable = !1;
    for (let t = 0; t < e.length; t++) {
      const n = e[t], i = t === e.length - 1;
      z(n, this.supportsBinary, (r) => {
        try {
          this.doWrite(n, r);
        } catch {
        }
        i && B(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    typeof this.ws < "u" && (this.ws.onerror = () => {
    }, this.ws.close(), this.ws = null);
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const e = this.opts.secure ? "wss" : "ws", t = this.query || {};
    return this.opts.timestampRequests && (t[this.opts.timestampParam] = Se()), this.supportsBinary || (t.b64 = 1), this.createUri(e, t);
  }
}
const U = f.WebSocket || f.MozWebSocket;
class ot extends rt {
  createSocket(e, t, n) {
    return Ae ? new U(e, t, n) : t ? new U(e, t) : new U(e);
  }
  doWrite(e, t) {
    this.ws.send(t);
  }
}
class at extends J {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (e) {
      return this.emitReserved("error", e);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((e) => {
      this.onError("webtransport error", e);
    }), this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((e) => {
        const t = He(Number.MAX_SAFE_INTEGER, this.socket.binaryType), n = e.readable.pipeThrough(t).getReader(), i = $e();
        i.readable.pipeTo(e.writable), this._writer = i.writable.getWriter();
        const r = () => {
          n.read().then(({ done: h, value: a }) => {
            h || (this.onPacket(a), r());
          }).catch((h) => {
          });
        };
        r();
        const o = { type: "open" };
        this.query.sid && (o.data = `{"sid":"${this.query.sid}"}`), this._writer.write(o).then(() => this.onOpen());
      });
    });
  }
  write(e) {
    this.writable = !1;
    for (let t = 0; t < e.length; t++) {
      const n = e[t], i = t === e.length - 1;
      this._writer.write(n).then(() => {
        i && B(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    var e;
    (e = this._transport) === null || e === void 0 || e.close();
  }
}
const ht = {
  websocket: ot,
  webtransport: at,
  polling: it
}, ct = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, lt = [
  "source",
  "protocol",
  "authority",
  "userInfo",
  "user",
  "password",
  "host",
  "port",
  "relative",
  "path",
  "directory",
  "file",
  "query",
  "anchor"
];
function H(s) {
  if (s.length > 8e3)
    throw "URI too long";
  const e = s, t = s.indexOf("["), n = s.indexOf("]");
  t != -1 && n != -1 && (s = s.substring(0, t) + s.substring(t, n).replace(/:/g, ";") + s.substring(n, s.length));
  let i = ct.exec(s || ""), r = {}, o = 14;
  for (; o--; )
    r[lt[o]] = i[o] || "";
  return t != -1 && n != -1 && (r.source = e, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = ut(r, r.path), r.queryKey = pt(r, r.query), r;
}
function ut(s, e) {
  const t = /\/{2,9}/g, n = e.replace(t, "/").split("/");
  return (e.slice(0, 1) == "/" || e.length === 0) && n.splice(0, 1), e.slice(-1) == "/" && n.splice(n.length - 1, 1), n;
}
function pt(s, e) {
  const t = {};
  return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(n, i, r) {
    i && (t[i] = r);
  }), t;
}
const W = typeof addEventListener == "function" && typeof removeEventListener == "function", O = [];
W && addEventListener("offline", () => {
  O.forEach((s) => s());
}, !1);
let Ne = class v extends u {
  constructor(e, t = {}) {
    var n, i;
    if (super(), this.binaryType = Ke, this.writeBuffer = [], this._prevBufferLen = 0, this._upgrades = [], this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, e && typeof e == "object" && (t = e, e = null), e) {
      const r = H(e);
      t.hostname = r.host, t.secure = r.protocol === "https" || r.protocol === "wss", t.port = r.port, r.query && (t.query = r.query);
    } else t.host && (t.hostname = H(t.host).host);
    if (M(this, t), this.secure = t.secure != null ? t.secure : typeof location < "u" && location.protocol === "https:", t.hostname && !t.port && (t.port = this.secure ? "443" : "80"), this.hostname = t.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = t.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), t.transportImplementations && t.transports)
      throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");
    t.transportImplementations || !((n = t.transports) === null || n === void 0) && n.length && typeof t.transports[0] == "function" ? (this.transports = [], this._transportsByName = /* @__PURE__ */ Object.create(null), ((i = t.transportImplementations) !== null && i !== void 0 ? i : t.transports).forEach((r) => {
      const o = r.prototype.name;
      this.transports.push(o), this._transportsByName[o] = r;
    })) : (this.transports = t.transports ? [...t.transports] : ["polling", "websocket", "webtransport"], this._transportsByName = ht), this.opts = Object.assign({
      path: "/engine.io",
      agent: !1,
      withCredentials: !1,
      upgrade: !0,
      timestampParam: "t",
      rememberUpgrade: !1,
      addTrailingSlash: !0,
      rejectUnauthorized: !0,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: !1
    }, t), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = Qe(this.opts.query)), W && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, O.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(e) {
    const t = Object.assign({}, this.opts.query);
    t.EIO = _e, t.transport = e, this.id && (t.sid = this.id);
    const n = Object.assign({}, this.opts, {
      query: t,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[e]);
    return new this._transportsByName[e](n);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const e = this.opts.rememberUpgrade && v.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const t = this.createTransport(e);
    t.open(), this.setTransport(t);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(e) {
    this.transport && this.transport.removeAllListeners(), this.transport = e, e.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (t) => this._onClose("transport close", t));
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(e) {
    let t = this.createTransport(e), n = !1;
    v.priorWebsocketSuccess = !1;
    const i = () => {
      n || (t.send([{ type: "ping", data: "probe" }]), t.once("packet", (g) => {
        if (!n)
          if (g.type === "pong" && g.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", t), !t)
              return;
            v.priorWebsocketSuccess = t.name === "websocket", this.transport.pause(() => {
              n || this.readyState !== "closed" && (p(), this.setTransport(t), t.send([{ type: "upgrade" }]), this.emitReserved("upgrade", t), t = null, this.upgrading = !1, this.flush());
            });
          } else {
            const w = new Error("probe error");
            w.transport = t.name, this.emitReserved("upgradeError", w);
          }
      }));
    };
    function r() {
      n || (n = !0, p(), t.close(), t = null);
    }
    const o = (g) => {
      const w = new Error("probe error: " + g);
      w.transport = t.name, r(), this.emitReserved("upgradeError", w);
    };
    function h() {
      o("transport closed");
    }
    function a() {
      o("socket closed");
    }
    function d(g) {
      t && g.name !== t.name && r();
    }
    const p = () => {
      t.removeListener("open", i), t.removeListener("error", o), t.removeListener("close", h), this.off("close", a), this.off("upgrading", d);
    };
    t.once("open", i), t.once("error", o), t.once("close", h), this.once("close", a), this.once("upgrading", d), this._upgrades.indexOf("webtransport") !== -1 && e !== "webtransport" ? this.setTimeoutFn(() => {
      n || t.open();
    }, 200) : t.open();
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    if (this.readyState = "open", v.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush(), this.readyState === "open" && this.opts.upgrade)
      for (let e = 0; e < this._upgrades.length; e++)
        this._probe(this._upgrades[e]);
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(e) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing")
      switch (this.emitReserved("packet", e), this.emitReserved("heartbeat"), e.type) {
        case "open":
          this.onHandshake(JSON.parse(e.data));
          break;
        case "ping":
          this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
          break;
        case "error":
          const t = new Error("server error");
          t.code = e.data, this._onError(t);
          break;
        case "message":
          this.emitReserved("data", e.data), this.emitReserved("message", e.data);
          break;
      }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(e) {
    this.emitReserved("handshake", e), this.id = e.sid, this.transport.query.sid = e.sid, this._upgrades = this._filterUpgrades(e.upgrades), this._pingInterval = e.pingInterval, this._pingTimeout = e.pingTimeout, this._maxPayload = e.maxPayload, this.onOpen(), this.readyState !== "closed" && this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const e = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + e, this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, e), this.opts.autoUnref && this._pingTimeoutTimer.unref();
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen), this._prevBufferLen = 0, this.writeBuffer.length === 0 ? this.emitReserved("drain") : this.flush();
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const e = this._getWritablePackets();
      this.transport.send(e), this._prevBufferLen = e.length, this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    if (!(this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1))
      return this.writeBuffer;
    let t = 1;
    for (let n = 0; n < this.writeBuffer.length; n++) {
      const i = this.writeBuffer[n].data;
      if (i && (t += Je(i)), n > 0 && t > this._maxPayload)
        return this.writeBuffer.slice(0, n);
      t += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime)
      return !0;
    const e = Date.now() > this._pingTimeoutTime;
    return e && (this._pingTimeoutTime = 0, B(() => {
      this._onClose("ping timeout");
    }, this.setTimeoutFn)), e;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(e, t, n) {
    return this._sendPacket("message", e, t, n), this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(e, t, n) {
    return this._sendPacket("message", e, t, n), this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type - packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(e, t, n, i) {
    if (typeof t == "function" && (i = t, t = void 0), typeof n == "function" && (i = n, n = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    n = n || {}, n.compress = n.compress !== !1;
    const r = {
      type: e,
      data: t,
      options: n
    };
    this.emitReserved("packetCreate", r), this.writeBuffer.push(r), i && this.once("flush", i), this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const e = () => {
      this._onClose("forced close"), this.transport.close();
    }, t = () => {
      this.off("upgrade", t), this.off("upgradeError", t), e();
    }, n = () => {
      this.once("upgrade", t), this.once("upgradeError", t);
    };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? n() : e();
    }) : this.upgrading ? n() : e()), this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(e) {
    if (v.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
      return this.transports.shift(), this._open();
    this.emitReserved("error", e), this._onClose("transport error", e);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(e, t) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), W && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const n = O.indexOf(this._offlineEventListener);
        n !== -1 && O.splice(n, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", e, t), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(e) {
    const t = [];
    for (let n = 0; n < e.length; n++)
      ~this.transports.indexOf(e[n]) && t.push(e[n]);
    return t;
  }
};
Ne.protocol = _e;
function dt(s, e = "", t) {
  let n = s;
  t = t || typeof location < "u" && location, s == null && (s = t.protocol + "//" + t.host), typeof s == "string" && (s.charAt(0) === "/" && (s.charAt(1) === "/" ? s = t.protocol + s : s = t.host + s), /^(https?|wss?):\/\//.test(s) || (typeof t < "u" ? s = t.protocol + "//" + s : s = "https://" + s), n = H(s)), n.port || (/^(http|ws)$/.test(n.protocol) ? n.port = "80" : /^(http|ws)s$/.test(n.protocol) && (n.port = "443")), n.path = n.path || "/";
  const r = n.host.indexOf(":") !== -1 ? "[" + n.host + "]" : n.host;
  return n.id = n.protocol + "://" + r + ":" + n.port + e, n.href = n.protocol + "://" + r + (t && t.port === n.port ? "" : ":" + n.port), n;
}
const ft = typeof ArrayBuffer == "function", gt = (s) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(s) : s.buffer instanceof ArrayBuffer, Oe = Object.prototype.toString, mt = typeof Blob == "function" || typeof Blob < "u" && Oe.call(Blob) === "[object BlobConstructor]", yt = typeof File == "function" || typeof File < "u" && Oe.call(File) === "[object FileConstructor]";
function j(s) {
  return ft && (s instanceof ArrayBuffer || gt(s)) || mt && s instanceof Blob || yt && s instanceof File;
}
function R(s, e) {
  if (!s || typeof s != "object")
    return !1;
  if (Array.isArray(s)) {
    for (let t = 0, n = s.length; t < n; t++)
      if (R(s[t]))
        return !0;
    return !1;
  }
  if (j(s))
    return !0;
  if (s.toJSON && typeof s.toJSON == "function" && arguments.length === 1)
    return R(s.toJSON(), !0);
  for (const t in s)
    if (Object.prototype.hasOwnProperty.call(s, t) && R(s[t]))
      return !0;
  return !1;
}
function bt(s) {
  const e = [], t = s.data, n = s;
  return n.data = P(t, e), n.attachments = e.length, { packet: n, buffers: e };
}
function P(s, e, t) {
  if (!s)
    return s;
  if (j(s)) {
    const n = { _placeholder: !0, num: e.length };
    return e.push(s), n;
  } else if (Array.isArray(s)) {
    const n = new Array(s.length);
    for (let i = 0; i < s.length; i++)
      n[i] = P(s[i], e);
    return n;
  } else if (typeof s == "object" && !(s instanceof Date)) {
    if (s.toJSON && typeof s.toJSON == "function" && !t)
      return P(s.toJSON(), e, !0);
    const n = {};
    for (const i in s)
      Object.prototype.hasOwnProperty.call(s, i) && (n[i] = P(s[i], e));
    return n;
  }
  return s;
}
function wt(s, e) {
  return s.data = K(s.data, e), delete s.attachments, s;
}
function K(s, e) {
  if (!s)
    return s;
  if (s && s._placeholder === !0) {
    if (typeof s.num == "number" && s.num >= 0 && s.num < e.length)
      return e[s.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(s))
    for (let t = 0; t < s.length; t++)
      s[t] = K(s[t], e);
  else if (typeof s == "object")
    for (const t in s)
      Object.prototype.hasOwnProperty.call(s, t) && (s[t] = K(s[t], e));
  return s;
}
const vt = [
  "connect",
  // used on the client side
  "connect_error",
  // used on the client side
  "disconnect",
  // used on both sides
  "disconnecting",
  // used on the server side
  "newListener",
  // used by the Node.js EventEmitter
  "removeListener"
  // used by the Node.js EventEmitter
];
var l;
(function(s) {
  s[s.CONNECT = 0] = "CONNECT", s[s.DISCONNECT = 1] = "DISCONNECT", s[s.EVENT = 2] = "EVENT", s[s.ACK = 3] = "ACK", s[s.CONNECT_ERROR = 4] = "CONNECT_ERROR", s[s.BINARY_EVENT = 5] = "BINARY_EVENT", s[s.BINARY_ACK = 6] = "BINARY_ACK";
})(l || (l = {}));
class kt {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(e) {
    this.replacer = e;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(e) {
    return (e.type === l.EVENT || e.type === l.ACK) && R(e) ? this.encodeAsBinary({
      type: e.type === l.EVENT ? l.BINARY_EVENT : l.BINARY_ACK,
      nsp: e.nsp,
      data: e.data,
      id: e.id
    }) : [this.encodeAsString(e)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(e) {
    let t = "" + e.type;
    return (e.type === l.BINARY_EVENT || e.type === l.BINARY_ACK) && (t += e.attachments + "-"), e.nsp && e.nsp !== "/" && (t += e.nsp + ","), e.id != null && (t += e.id), e.data != null && (t += JSON.stringify(e.data, this.replacer)), t;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(e) {
    const t = bt(e), n = this.encodeAsString(t.packet), i = t.buffers;
    return i.unshift(n), i;
  }
}
class X extends u {
  /**
   * Decoder constructor
   */
  constructor(e) {
    super(), this.opts = Object.assign({
      reviver: void 0,
      maxAttachments: 10
    }, typeof e == "function" ? { reviver: e } : e);
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(e) {
    let t;
    if (typeof e == "string") {
      if (this.reconstructor)
        throw new Error("got plaintext data when reconstructing a packet");
      t = this.decodeString(e);
      const n = t.type === l.BINARY_EVENT;
      n || t.type === l.BINARY_ACK ? (t.type = n ? l.EVENT : l.ACK, this.reconstructor = new xt(t)) : super.emitReserved("decoded", t);
    } else if (j(e) || e.base64)
      if (this.reconstructor)
        t = this.reconstructor.takeBinaryData(e), t && (this.reconstructor = null, super.emitReserved("decoded", t));
      else
        throw new Error("got binary data when not reconstructing a packet");
    else
      throw new Error("Unknown type: " + e);
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(e) {
    let t = 0;
    const n = {
      type: Number(e.charAt(0))
    };
    if (l[n.type] === void 0)
      throw new Error("unknown packet type " + n.type);
    if (n.type === l.BINARY_EVENT || n.type === l.BINARY_ACK) {
      const r = t + 1;
      for (; e.charAt(++t) !== "-" && t != e.length; )
        ;
      const o = e.substring(r, t);
      if (o != Number(o) || e.charAt(t) !== "-")
        throw new Error("Illegal attachments");
      const h = Number(o);
      if (!_t(h) || h < 1)
        throw new Error("Illegal attachments");
      if (h > this.opts.maxAttachments)
        throw new Error("too many attachments");
      n.attachments = h;
    }
    if (e.charAt(t + 1) === "/") {
      const r = t + 1;
      for (; ++t && !(e.charAt(t) === "," || t === e.length); )
        ;
      n.nsp = e.substring(r, t);
    } else
      n.nsp = "/";
    const i = e.charAt(t + 1);
    if (i !== "" && Number(i) == i) {
      const r = t + 1;
      for (; ++t; ) {
        const o = e.charAt(t);
        if (o == null || Number(o) != o) {
          --t;
          break;
        }
        if (t === e.length)
          break;
      }
      n.id = Number(e.substring(r, t + 1));
    }
    if (e.charAt(++t)) {
      const r = this.tryParse(e.substr(t));
      if (X.isPayloadValid(n.type, r))
        n.data = r;
      else
        throw new Error("invalid payload");
    }
    return n;
  }
  tryParse(e) {
    try {
      return JSON.parse(e, this.opts.reviver);
    } catch {
      return !1;
    }
  }
  static isPayloadValid(e, t) {
    switch (e) {
      case l.CONNECT:
        return ye(t);
      case l.DISCONNECT:
        return t === void 0;
      case l.CONNECT_ERROR:
        return typeof t == "string" || ye(t);
      case l.EVENT:
      case l.BINARY_EVENT:
        return Array.isArray(t) && (typeof t[0] == "number" || typeof t[0] == "string" && vt.indexOf(t[0]) === -1);
      case l.ACK:
      case l.BINARY_ACK:
        return Array.isArray(t);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null);
  }
}
class xt {
  constructor(e) {
    this.packet = e, this.buffers = [], this.reconPack = e;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(e) {
    if (this.buffers.push(e), this.buffers.length === this.reconPack.attachments) {
      const t = wt(this.reconPack, this.buffers);
      return this.finishedReconstruction(), t;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null, this.buffers = [];
  }
}
const _t = Number.isInteger || function(s) {
  return typeof s == "number" && isFinite(s) && Math.floor(s) === s;
};
function ye(s) {
  return Object.prototype.toString.call(s) === "[object Object]";
}
const Et = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: X,
  Encoder: kt,
  get PacketType() {
    return l;
  }
}, Symbol.toStringTag, { value: "Module" }));
function m(s, e, t) {
  return s.on(e, t), function() {
    s.off(e, t);
  };
}
const St = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Re extends u {
  /**
   * `Socket` constructor.
   */
  constructor(e, t, n) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = e, this.nsp = t, n && n.auth && (this.auth = n.auth), this._opts = Object.assign({}, n), this.io._autoConnect && this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs)
      return;
    const e = this.io;
    this.subs = [
      m(e, "open", this.onopen.bind(this)),
      m(e, "packet", this.onpacket.bind(this)),
      m(e, "error", this.onerror.bind(this)),
      m(e, "close", this.onclose.bind(this))
    ];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    return this.connected ? this : (this.subEvents(), this.io._reconnecting || this.io.open(), this.io._readyState === "open" && this.onopen(), this);
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...e) {
    return e.unshift("message"), this.emit.apply(this, e), this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(e, ...t) {
    var n, i, r;
    if (St.hasOwnProperty(e))
      throw new Error('"' + e.toString() + '" is a reserved event name');
    if (t.unshift(e), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(t), this;
    const o = {
      type: l.EVENT,
      data: t
    };
    if (o.options = {}, o.options.compress = this.flags.compress !== !1, typeof t[t.length - 1] == "function") {
      const p = this.ids++, g = t.pop();
      this._registerAckCallback(p, g), o.id = p;
    }
    const h = (i = (n = this.io.engine) === null || n === void 0 ? void 0 : n.transport) === null || i === void 0 ? void 0 : i.writable, a = this.connected && !(!((r = this.io.engine) === null || r === void 0) && r._hasPingExpired());
    return this.flags.volatile && !h || (a ? (this.notifyOutgoingListeners(o), this.packet(o)) : this.sendBuffer.push(o)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(e, t) {
    var n;
    const i = (n = this.flags.timeout) !== null && n !== void 0 ? n : this._opts.ackTimeout;
    if (i === void 0) {
      this.acks[e] = t;
      return;
    }
    const r = this.io.setTimeoutFn(() => {
      delete this.acks[e];
      for (let h = 0; h < this.sendBuffer.length; h++)
        this.sendBuffer[h].id === e && this.sendBuffer.splice(h, 1);
      t.call(this, new Error("operation has timed out"));
    }, i), o = (...h) => {
      this.io.clearTimeoutFn(r), t.apply(this, h);
    };
    o.withError = !0, this.acks[e] = o;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(e, ...t) {
    return new Promise((n, i) => {
      const r = (o, h) => o ? i(o) : n(h);
      r.withError = !0, t.push(r), this.emit(e, ...t);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(e) {
    let t;
    typeof e[e.length - 1] == "function" && (t = e.pop());
    const n = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: e,
      flags: Object.assign({ fromQueue: !0 }, this.flags)
    };
    e.push((i, ...r) => (this._queue[0], i !== null ? n.tryCount > this._opts.retries && (this._queue.shift(), t && t(i)) : (this._queue.shift(), t && t(null, ...r)), n.pending = !1, this._drainQueue())), this._queue.push(n), this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(e = !1) {
    if (!this.connected || this._queue.length === 0)
      return;
    const t = this._queue[0];
    t.pending && !e || (t.pending = !0, t.tryCount++, this.flags = t.flags, this.emit.apply(this, t.args));
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(e) {
    e.nsp = this.nsp, this.io._packet(e);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    typeof this.auth == "function" ? this.auth((e) => {
      this._sendConnectPacket(e);
    }) : this._sendConnectPacket(this.auth);
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(e) {
    this.packet({
      type: l.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, e) : e
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(e) {
    this.connected || this.emitReserved("connect_error", e);
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(e, t) {
    this.connected = !1, delete this.id, this.emitReserved("disconnect", e, t), this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((e) => {
      if (!this.sendBuffer.some((n) => String(n.id) === e)) {
        const n = this.acks[e];
        delete this.acks[e], n.withError && n.call(this, new Error("socket has been disconnected"));
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(e) {
    if (e.nsp === this.nsp)
      switch (e.type) {
        case l.CONNECT:
          e.data && e.data.sid ? this.onconnect(e.data.sid, e.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case l.EVENT:
        case l.BINARY_EVENT:
          this.onevent(e);
          break;
        case l.ACK:
        case l.BINARY_ACK:
          this.onack(e);
          break;
        case l.DISCONNECT:
          this.ondisconnect();
          break;
        case l.CONNECT_ERROR:
          this.destroy();
          const n = new Error(e.data.message);
          n.data = e.data.data, this.emitReserved("connect_error", n);
          break;
      }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(e) {
    const t = e.data || [];
    e.id != null && t.push(this.ack(e.id)), this.connected ? this.emitEvent(t) : this.receiveBuffer.push(Object.freeze(t));
  }
  emitEvent(e) {
    if (this._anyListeners && this._anyListeners.length) {
      const t = this._anyListeners.slice();
      for (const n of t)
        n.apply(this, e);
    }
    super.emit.apply(this, e), this._pid && e.length && typeof e[e.length - 1] == "string" && (this._lastOffset = e[e.length - 1]);
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(e) {
    const t = this;
    let n = !1;
    return function(...i) {
      n || (n = !0, t.packet({
        type: l.ACK,
        id: e,
        data: i
      }));
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(e) {
    const t = this.acks[e.id];
    typeof t == "function" && (delete this.acks[e.id], t.withError && e.data.unshift(null), t.apply(this, e.data));
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(e, t) {
    this.id = e, this.recovered = t && this._pid === t, this._pid = t, this.connected = !0, this.emitBuffered(), this._drainQueue(!0), this.emitReserved("connect");
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((e) => this.emitEvent(e)), this.receiveBuffer = [], this.sendBuffer.forEach((e) => {
      this.notifyOutgoingListeners(e), this.packet(e);
    }), this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy(), this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    this.subs && (this.subs.forEach((e) => e()), this.subs = void 0), this.io._destroy(this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    return this.connected && this.packet({ type: l.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(e) {
    return this.flags.compress = e, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    return this.flags.volatile = !0, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(e) {
    return this.flags.timeout = e, this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(e) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.push(e), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(e) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(e), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(e) {
    if (!this._anyListeners)
      return this;
    if (e) {
      const t = this._anyListeners;
      for (let n = 0; n < t.length; n++)
        if (e === t[n])
          return t.splice(n, 1), this;
    } else
      this._anyListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(e) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(e), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(e) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(e), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(e) {
    if (!this._anyOutgoingListeners)
      return this;
    if (e) {
      const t = this._anyOutgoingListeners;
      for (let n = 0; n < t.length; n++)
        if (e === t[n])
          return t.splice(n, 1), this;
    } else
      this._anyOutgoingListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(e) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const t = this._anyOutgoingListeners.slice();
      for (const n of t)
        n.apply(this, e.data);
    }
  }
}
function k(s) {
  s = s || {}, this.ms = s.min || 100, this.max = s.max || 1e4, this.factor = s.factor || 2, this.jitter = s.jitter > 0 && s.jitter <= 1 ? s.jitter : 0, this.attempts = 0;
}
k.prototype.duration = function() {
  var s = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var e = Math.random(), t = Math.floor(e * this.jitter * s);
    s = (Math.floor(e * 10) & 1) == 0 ? s - t : s + t;
  }
  return Math.min(s, this.max) | 0;
};
k.prototype.reset = function() {
  this.attempts = 0;
};
k.prototype.setMin = function(s) {
  this.ms = s;
};
k.prototype.setMax = function(s) {
  this.max = s;
};
k.prototype.setJitter = function(s) {
  this.jitter = s;
};
class V extends u {
  constructor(e, t) {
    var n;
    super(), this.nsps = {}, this.subs = [], e && typeof e == "object" && (t = e, e = void 0), t = t || {}, t.path = t.path || "/socket.io", this.opts = t, M(this, t), this.reconnection(t.reconnection !== !1), this.reconnectionAttempts(t.reconnectionAttempts || 1 / 0), this.reconnectionDelay(t.reconnectionDelay || 1e3), this.reconnectionDelayMax(t.reconnectionDelayMax || 5e3), this.randomizationFactor((n = t.randomizationFactor) !== null && n !== void 0 ? n : 0.5), this.backoff = new k({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(t.timeout == null ? 2e4 : t.timeout), this._readyState = "closed", this.uri = e;
    const i = t.parser || Et;
    this.encoder = new i.Encoder(), this.decoder = new i.Decoder(), this._autoConnect = t.autoConnect !== !1, this._autoConnect && this.open();
  }
  reconnection(e) {
    return arguments.length ? (this._reconnection = !!e, e || (this.skipReconnect = !0), this) : this._reconnection;
  }
  reconnectionAttempts(e) {
    return e === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = e, this);
  }
  reconnectionDelay(e) {
    var t;
    return e === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = e, (t = this.backoff) === null || t === void 0 || t.setMin(e), this);
  }
  randomizationFactor(e) {
    var t;
    return e === void 0 ? this._randomizationFactor : (this._randomizationFactor = e, (t = this.backoff) === null || t === void 0 || t.setJitter(e), this);
  }
  reconnectionDelayMax(e) {
    var t;
    return e === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = e, (t = this.backoff) === null || t === void 0 || t.setMax(e), this);
  }
  timeout(e) {
    return arguments.length ? (this._timeout = e, this) : this._timeout;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect();
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(e) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new Ne(this.uri, this.opts);
    const t = this.engine, n = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = m(t, "open", function() {
      n.onopen(), e && e();
    }), r = (h) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", h), e ? e(h) : this.maybeReconnectOnOpen();
    }, o = m(t, "error", r);
    if (this._timeout !== !1) {
      const h = this._timeout, a = this.setTimeoutFn(() => {
        i(), r(new Error("timeout")), t.close();
      }, h);
      this.opts.autoUnref && a.unref(), this.subs.push(() => {
        this.clearTimeoutFn(a);
      });
    }
    return this.subs.push(i), this.subs.push(o), this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(e) {
    return this.open(e);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup(), this._readyState = "open", this.emitReserved("open");
    const e = this.engine;
    this.subs.push(
      m(e, "ping", this.onping.bind(this)),
      m(e, "data", this.ondata.bind(this)),
      m(e, "error", this.onerror.bind(this)),
      m(e, "close", this.onclose.bind(this)),
      // @ts-ignore
      m(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(e) {
    try {
      this.decoder.add(e);
    } catch (t) {
      this.onclose("parse error", t);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(e) {
    B(() => {
      this.emitReserved("packet", e);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(e) {
    this.emitReserved("error", e);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(e, t) {
    let n = this.nsps[e];
    return n ? this._autoConnect && !n.active && n.connect() : (n = new Re(this, e, t), this.nsps[e] = n), n;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(e) {
    const t = Object.keys(this.nsps);
    for (const n of t)
      if (this.nsps[n].active)
        return;
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(e) {
    const t = this.encoder.encode(e);
    for (let n = 0; n < t.length; n++)
      this.engine.write(t[n], e.options);
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((e) => e()), this.subs.length = 0, this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = !0, this._reconnecting = !1, this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(e, t) {
    var n;
    this.cleanup(), (n = this.engine) === null || n === void 0 || n.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", e, t), this._reconnection && !this.skipReconnect && this.reconnect();
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const e = this;
    if (this.backoff.attempts >= this._reconnectionAttempts)
      this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = !1;
    else {
      const t = this.backoff.duration();
      this._reconnecting = !0;
      const n = this.setTimeoutFn(() => {
        e.skipReconnect || (this.emitReserved("reconnect_attempt", e.backoff.attempts), !e.skipReconnect && e.open((i) => {
          i ? (e._reconnecting = !1, e.reconnect(), this.emitReserved("reconnect_error", i)) : e.onreconnect();
        }));
      }, t);
      this.opts.autoUnref && n.unref(), this.subs.push(() => {
        this.clearTimeoutFn(n);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const e = this.backoff.attempts;
    this._reconnecting = !1, this.backoff.reset(), this.emitReserved("reconnect", e);
  }
}
const x = {};
function L(s, e) {
  typeof s == "object" && (e = s, s = void 0), e = e || {};
  const t = dt(s, e.path || "/socket.io"), n = t.source, i = t.id, r = t.path, o = x[i] && r in x[i].nsps, h = e.forceNew || e["force new connection"] || e.multiplex === !1 || o;
  let a;
  return h ? a = new V(n, e) : (x[i] || (x[i] = new V(n, e)), a = x[i]), t.query && !e.query && (e.query = t.queryKey), a.socket(t.path, e);
}
Object.assign(L, {
  Manager: V,
  Socket: Re,
  io: L,
  connect: L
});
class Tt {
  constructor({ socketUrl: e, headers: t = {} }) {
    this.socketUrl = e, this.headers = { ...t }, this.socket = null;
  }
  setHeaders(e) {
    this.headers = { ...this.headers, ...e };
  }
  setUrl(e) {
    this.socketUrl = e;
  }
  // Whether a socket is currently open (or connecting).
  hasSocket() {
    return !!this.socket;
  }
  connect({ identifier: e, token: t, siteKey: n, type: i }) {
    return this.socket || !e || !this.socketUrl ? this.socket : (this.socket = L(this.socketUrl, {
      query: { user_id: e },
      auth: { token: t, siteKey: n, type: i, ...this.headers },
      reconnection: !0,
      reconnectionAttempts: 1 / 0
    }), this.socket);
  }
  onChatEvent(e) {
    var t;
    (t = this.socket) == null || t.on("clientMessageReceived", e);
  }
  // Resolves once the socket is connected, or after `timeoutMs`; at once
  // when there is no socket. The first message never waits forever for a
  // slow socket.
  connected(e = 5e3) {
    const t = this.socket;
    return !t || t.connected ? Promise.resolve() : new Promise((n) => {
      const i = setTimeout(r, e);
      function r() {
        clearTimeout(i), t.off("connect", r), n();
      }
      t.once("connect", r);
    });
  }
  disconnect() {
    var e;
    (e = this.socket) == null || e.disconnect(), this.socket = null;
  }
}
const Ct = ':host{--csn-brand: #237697;--csn-brand-dark: #1a5a73;--csn-brand-red-dark: #b91c1c;--csn-surface-blue: #e5f7ff;--csn-surface-cream-2: #fbf1de;--csn-surface-muted: #f5f5f2;--csn-ink: #1f1f1d;--csn-ink-muted: #6b6a67;--csn-line: #e7e6e2;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--csn-ink)}*,*:before,*:after{box-sizing:border-box}button{font:inherit}.csn-bubble{position:fixed;bottom:var(--csn-offset-bottom, 24px);right:var(--csn-offset-right, 16px);z-index:50;display:inline-flex;align-items:center;gap:10px;padding:14px 20px;border:0;border-radius:999px;background:var(--csn-brand);color:#fff;font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 8px 24px #0000002e;transition:background .15s ease,opacity .2s ease,transform .2s ease}.csn-bubble:hover{background:var(--csn-brand-dark)}.csn-bubble[hidden]{display:none}:host([data-position="bottom-left"]) .csn-bubble{right:auto;left:var(--csn-offset-left, 16px)}:host([data-position="top-right"]) .csn-bubble{bottom:auto;top:var(--csn-offset-top, 24px)}:host([data-position="top-left"]) .csn-bubble{bottom:auto;top:var(--csn-offset-top, 24px);right:auto;left:var(--csn-offset-left, 16px)}@media(min-width:640px){.csn-bubble{right:var(--csn-offset-right, 24px)}:host([data-position="bottom-left"]) .csn-bubble{left:var(--csn-offset-left, 24px)}:host([data-position="top-left"]) .csn-bubble{left:var(--csn-offset-left, 24px)}}.csn-panel{position:fixed;top:0;right:0;bottom:0;left:0;z-index:60;display:flex;flex-direction:column;overflow:hidden;background:#fff;transform-origin:bottom right;transition:opacity .2s ease-out,transform .2s ease-out,width .2s ease-out,height .2s ease-out}.csn-panel[hidden]{display:none}:host([data-position="bottom-left"]) .csn-panel{transform-origin:bottom left}:host([data-position="top-right"]) .csn-panel{transform-origin:top right}:host([data-position="top-left"]) .csn-panel{transform-origin:top left}@media(min-width:640px){.csn-panel{inset:auto;right:var(--csn-offset-right, 20px);bottom:var(--csn-offset-bottom, 20px);width:480px;height:min(720px,calc(100% - 40px));border-radius:22px;box-shadow:0 24px 64px #00000040}.csn-panel.csn-expanded{width:min(880px,calc(100% - 40px));height:calc(100% - 40px)}:host([data-position="bottom-left"]) .csn-panel{right:auto;left:var(--csn-offset-left, 20px)}:host([data-position="top-right"]) .csn-panel{bottom:auto;top:var(--csn-offset-top, 20px);height:min(720px,calc(100% - var(--csn-offset-top, 20px) - 20px))}:host([data-position="top-right"]) .csn-panel.csn-expanded{height:calc(100% - var(--csn-offset-top, 20px) - 20px)}:host([data-position="top-left"]) .csn-panel{bottom:auto;top:var(--csn-offset-top, 20px);right:auto;left:var(--csn-offset-left, 20px);height:min(720px,calc(100% - var(--csn-offset-top, 20px) - 20px))}:host([data-position="top-left"]) .csn-panel.csn-expanded{height:calc(100% - var(--csn-offset-top, 20px) - 20px)}}.csn-panel.csn-entering{opacity:0;transform:translateY(12px) scale(.95)}:host([data-position^="top-"]) .csn-panel.csn-entering{transform:translateY(-12px) scale(.95)}.csn-header{position:relative;display:flex;align-items:center;gap:12px;padding:18px 20px;background:var(--csn-brand);color:#fff}.csn-avatar{display:grid;flex-shrink:0;place-items:center;width:48px;height:48px;padding:6px;border-radius:999px;background:#fff;color:var(--csn-brand)}.csn-avatar img,.csn-avatar svg{width:100%;height:100%;object-fit:contain}.csn-header-text{min-width:0;flex:1}.csn-header-text h2{margin:0;padding-right:40px;font-size:24px;font-weight:700;line-height:1.2}.csn-header-text p{margin:0;font-size:14px;line-height:1.4;color:#ffffffe6}@media(min-width:640px){.csn-header-text h2{padding-right:64px}.csn-header-text p{font-size:16px}}.csn-header-actions{position:absolute;top:12px;right:12px;display:flex;align-items:center;gap:4px}.csn-icon-btn{padding:4px;border:0;border-radius:6px;background:transparent;color:#ffffffd9;cursor:pointer;transition:background .15s ease,color .15s ease}.csn-icon-btn:hover{background:#ffffff26;color:#fff}@media(max-width:639px){.csn-expand-btn{display:none}}.csn-scroller{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px}.csn-messages{display:flex;flex-direction:column;gap:10px}.csn-message{max-width:85%;padding:12px 15px;border-radius:14px;font-size:14.5px;line-height:1.45;white-space:pre-line;overflow-wrap:break-word;animation:csn-message-in .2s ease-out}.csn-message-user{align-self:flex-end;background:var(--csn-surface-cream-2)}.csn-message-bot{align-self:flex-start;background:var(--csn-surface-blue)}.csn-message a{display:block;margin-top:4px;color:inherit}.csn-message small{display:block;margin-top:6px;font-size:12px;color:var(--csn-ink-muted)}@keyframes csn-message-in{0%{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}.csn-typing{display:flex;align-self:flex-start;gap:4px;padding:14px;border-radius:14px;background:var(--csn-surface-blue);animation:csn-message-in .2s ease-out}.csn-typing span{width:7px;height:7px;border-radius:999px;background:var(--csn-ink-muted);animation:csn-typing-dot 1s infinite}.csn-typing span:nth-child(2){animation-delay:.15s}.csn-typing span:nth-child(3){animation-delay:.3s}@keyframes csn-typing-dot{0%,60%,to{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}.csn-step-form{padding:12px;border:1px solid var(--csn-line);border-radius:14px;background:#fff;animation:csn-message-in .2s ease-out}.csn-phone-row{display:flex;overflow:hidden;border:1.5px solid var(--csn-line);border-radius:10px;transition:border-color .15s ease}.csn-phone-row:focus-within{border-color:var(--csn-brand)}.csn-phone-prefix{padding:12px;background:var(--csn-surface-muted);font-size:14px;white-space:nowrap}.csn-step-form input{min-width:0;flex:1;padding:12px;border:0;background:transparent;color:var(--csn-ink);font-size:15px;outline:none}.csn-step-form input::placeholder{color:var(--csn-ink-muted)}@media(pointer:coarse){.csn-step-form input{font-size:16px}}.csn-name-input{width:100%;padding:12px;border:1.5px solid var(--csn-line);border-radius:10px;background:transparent;transition:border-color .15s ease}.csn-name-input:focus{border-color:var(--csn-brand)}.csn-error{margin:6px 0 0;font-size:12.5px;color:var(--csn-brand-red-dark)}.csn-privacy{margin:8px 0 0;font-size:12px;color:var(--csn-ink-muted)}.csn-form-actions{display:flex;gap:8px;margin-top:10px}.csn-btn{flex:1;padding:10px 16px;border:1.5px solid transparent;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;transition:background .15s ease,color .15s ease}.csn-btn-teal{background:var(--csn-brand);color:#fff}.csn-btn-teal:hover{background:var(--csn-brand-dark)}.csn-btn-outline-teal{border-color:var(--csn-brand);background:#fff;color:var(--csn-brand)}.csn-btn-outline-teal:hover{background:var(--csn-surface-blue)}.csn-suggestions{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px}.csn-suggestions[hidden]{display:none}.csn-suggestion{padding:8px 14px;border:1px solid var(--csn-line);border-radius:999px;background:#fff;color:var(--csn-ink);font-size:13.5px;line-height:1.3;cursor:pointer;transition:border-color .15s ease}.csn-suggestion:hover{border-color:var(--csn-brand)}.csn-composer{display:flex;align-items:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--csn-line)}.csn-composer textarea{min-width:0;flex:1;height:46px;padding:11px;border:1.5px solid var(--csn-line);border-radius:12px;background:#fff;color:var(--csn-ink);font:inherit;font-size:14.5px;line-height:20px;resize:none;outline:none;transition:border-color .15s ease}.csn-composer textarea:focus{border-color:var(--csn-brand)}.csn-composer textarea:disabled{background:var(--csn-surface-muted)}.csn-composer textarea::placeholder{color:var(--csn-ink-muted)}@media(pointer:coarse){.csn-composer textarea{font-size:16px}}.csn-send{display:grid;flex-shrink:0;place-items:center;width:46px;height:46px;border:0;border-radius:12px;background:var(--csn-brand);color:#fff;transition:background .15s ease,opacity .15s ease}.csn-send:enabled{cursor:pointer}.csn-send:enabled:hover{background:var(--csn-brand-dark)}.csn-send:disabled{opacity:.4}', At = 700, Nt = 5e3, Ot = {
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  "maximize-2": '<path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />',
  "minimize-2": '<path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" />',
  "send-plane": '<path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />'
};
function S(s, e = 18) {
  return `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Ot[s] || ""}</svg>`;
}
function Rt(s) {
  if (typeof s == "number" && Number.isFinite(s)) return `${s}px`;
  if (typeof s == "string") {
    const e = s.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(e) || e === "auto")
      return e;
  }
  return null;
}
const Pt = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4" /><circle cx="12" cy="3" r="1" /><circle cx="9" cy="13" r="1" fill="currentColor" /><circle cx="15" cy="13" r="1" fill="currentColor" /><path d="M9 17h6" /></svg>', Lt = `
  <button type="button" class="csn-bubble" part="bubble"></button>
  <section class="csn-panel" role="dialog" aria-label="CSN Assistant" hidden>
    <header class="csn-header">
      <span class="csn-avatar"></span>
      <div class="csn-header-text">
        <h2></h2>
        <p></p>
      </div>
      <div class="csn-header-actions">
        <button type="button" class="csn-icon-btn csn-expand-btn" aria-label="Expand chat" title="Expand"></button>
        <button type="button" class="csn-icon-btn csn-close-btn" aria-label="Close chat" title="Close">${S("x", 20)}</button>
      </div>
    </header>
    <div class="csn-scroller">
      <div class="csn-messages"></div>
    </div>
    <div class="csn-suggestions" hidden></div>
    <form class="csn-composer">
      <textarea rows="1" aria-label="Message"></textarea>
      <button type="submit" class="csn-send" aria-label="Send message">${S("send-plane", 18)}</button>
    </form>
  </section>
`;
class Bt {
  constructor(e) {
    var t;
    this.config = e, this.strings = e.strings || F({}), this.customStrings = { ...e.customStrings || {} }, this.t = pe(e.locale, this.strings), this.api = new Le(e), this.socket = new Tt(e), this.token = Be(e.siteKey, e.type), this.step = "greet", this.messages = [], this.hasCustomSuggestions = Array.isArray(this.config.theme.suggestions), this.suggestions = this.hasCustomSuggestions ? [...this.config.theme.suggestions] : [...this.t.suggestions], this.showSuggestions = ((t = this.config.theme) == null ? void 0 : t.isSuggestionsShow) !== !1, this.typing = !1, this.replying = !1, this.expanded = !1, this.open = !1, this.phone = "", this.phoneError = "", this.name = "", this.firstMessage = "", this.messageId = 0, this.run = 0, this.sending = Promise.resolve(), this.buildDom();
  }
  // ---------- DOM ----------
  buildDom() {
    this.host = document.createElement("div"), this.host.setAttribute("data-csn-assistant", ""), document.body.appendChild(this.host), this.shadow = this.host.attachShadow({ mode: "open" });
    const e = document.createElement("style");
    e.textContent = Ct, this.shadow.appendChild(e);
    const t = document.createElement("div");
    for (t.innerHTML = Lt; t.firstChild; ) this.shadow.appendChild(t.firstChild);
    this.bubble = this.shadow.querySelector(".csn-bubble"), this.bubble.innerHTML = `${S("message-circle", 18)}<span></span>`, this.panel = this.shadow.querySelector(".csn-panel"), this.applyTheme(), this.expandBtn = this.shadow.querySelector(".csn-expand-btn"), this.expandBtn.innerHTML = S("maximize-2", 18), this.scroller = this.shadow.querySelector(".csn-scroller"), this.messagesEl = this.shadow.querySelector(".csn-messages"), this.suggestionsEl = this.shadow.querySelector(".csn-suggestions"), this.composerForm = this.shadow.querySelector(".csn-composer"), this.composer = this.shadow.querySelector(".csn-composer textarea"), this.sendBtn = this.shadow.querySelector(".csn-send"), this.bubble.addEventListener("click", () => this.openChat()), this.shadow.querySelector(".csn-close-btn").addEventListener("click", () => this.closeChat()), this.expandBtn.addEventListener("click", () => this.toggleExpanded()), this.composerForm.addEventListener("submit", (n) => {
      n.preventDefault(), this.send();
    }), this.composer.addEventListener("input", () => this.updateComposer()), this.composer.addEventListener("keydown", (n) => this.onComposerKey(n)), this.updateComposer();
  }
  // ---------- open / close ----------
  openChat() {
    var e, t;
    this.open || (this.open = !0, this.panel.hidden = !1, this.bubble.hidden = !0, this.panel.classList.add("csn-entering"), requestAnimationFrame(() => this.panel.classList.remove("csn-entering")), this.messages.length || (this.token ? this.resume() : this.start()), (t = (e = this.config).onOpen) == null || t.call(e));
  }
  closeChat() {
    var e, t;
    this.open && (this.open = !1, this.panel.hidden = !0, this.bubble.hidden = !1, (t = (e = this.config).onClose) == null || t.call(e));
  }
  toggleChat() {
    this.open ? this.closeChat() : this.openChat();
  }
  toggleExpanded() {
    this.expanded = !this.expanded, this.panel.classList.toggle("csn-expanded", this.expanded), this.expandBtn.innerHTML = S(this.expanded ? "minimize-2" : "maximize-2", 18), this.expandBtn.setAttribute("aria-label", this.expanded ? "Collapse chat" : "Expand chat"), this.expandBtn.title = this.expanded ? "Collapse" : "Expand";
  }
  // ---------- rendering ----------
  get locked() {
    return this.step === "phone" || this.step === "name";
  }
  // A message is `text`, optionally followed by a bold `strong` part, a
  // plain `rest`, the `files` sent with it and a muted `note` line.
  pushMessage(e) {
    var t, n;
    this.messages.push({ id: ++this.messageId, ...e }), this.render(), (n = (t = this.config).onMessage) == null || n.call(t, e);
  }
  render() {
    this.messagesEl.replaceChildren();
    for (const t of this.messages) {
      const n = document.createElement("p");
      if (n.className = `csn-message csn-message-${t.from === "user" ? "user" : "bot"}`, n.append(document.createTextNode(t.text || "")), t.strong) {
        const i = document.createElement("strong");
        i.textContent = t.strong, n.append(i);
      }
      t.rest && n.append(document.createTextNode(t.rest));
      for (const i of t.files || []) {
        const r = document.createElement("a");
        r.href = i.src, r.target = "_blank", r.rel = "noopener", r.textContent = `📎 ${i.name}`, n.append(r);
      }
      if (t.note) {
        const i = document.createElement("small");
        i.textContent = t.note, n.append(i);
      }
      this.messagesEl.append(n);
    }
    if (this.typing || this.replying) {
      const t = document.createElement("div");
      t.className = "csn-typing", t.append(document.createElement("span"), document.createElement("span"), document.createElement("span")), this.messagesEl.append(t);
    }
    this.typing || (this.step === "phone" && this.messagesEl.append(this.phoneForm()), this.step === "name" && this.messagesEl.append(this.nameForm()));
    const e = this.showSuggestions && this.step === "greet" && !this.typing && this.suggestions.length > 0;
    if (this.suggestionsEl.hidden = !e, e) {
      this.suggestionsEl.replaceChildren();
      for (const t of this.suggestions) {
        const n = document.createElement("button");
        n.type = "button", n.className = "csn-suggestion", n.textContent = t, n.addEventListener("click", () => this.send(t)), this.suggestionsEl.append(n);
      }
    }
    this.updateComposer(), this.scrollToBottom();
  }
  phoneForm() {
    const e = document.createElement("form");
    e.className = "csn-step-form";
    const t = document.createElement("div");
    t.className = "csn-phone-row";
    const n = document.createElement("span");
    n.className = "csn-phone-prefix", n.textContent = "🇮🇹 +39";
    const i = document.createElement("input");
    if (i.type = "tel", i.inputMode = "tel", i.autocomplete = "tel-national", i.placeholder = this.t.phonePlaceholder, i.setAttribute("aria-label", this.t.phoneAriaLabel), i.value = this.phone, i.addEventListener("input", (a) => this.onPhoneInput(a)), t.append(n, i), e.append(t), this.phoneError) {
      const a = document.createElement("p");
      a.className = "csn-error", a.textContent = this.phoneError, e.append(a);
    }
    const r = document.createElement("p");
    r.className = "csn-privacy", r.textContent = this.t.phonePrivacy, e.append(r);
    const o = document.createElement("div");
    o.className = "csn-form-actions";
    const h = document.createElement("button");
    return h.type = "submit", h.className = "csn-btn csn-btn-teal", h.textContent = this.t.phoneContinue, o.append(h), e.append(o), e.addEventListener("submit", (a) => {
      a.preventDefault(), this.submitPhone();
    }), this.phoneField = i, e;
  }
  nameForm() {
    const e = document.createElement("form");
    e.className = "csn-step-form";
    const t = document.createElement("input");
    t.className = "csn-name-input", t.autocomplete = "given-name", t.placeholder = this.t.namePlaceholder, t.setAttribute("aria-label", this.t.namePlaceholder), t.value = this.name, t.addEventListener("input", (o) => {
      this.name = o.target.value;
    }), e.append(t);
    const n = document.createElement("div");
    n.className = "csn-form-actions";
    const i = document.createElement("button");
    i.type = "button", i.className = "csn-btn csn-btn-outline-teal", i.textContent = this.t.nameSkip, i.addEventListener("click", () => this.submitName(""));
    const r = document.createElement("button");
    return r.type = "submit", r.className = "csn-btn csn-btn-teal", r.textContent = this.t.phoneContinue, n.append(i, r), e.append(n), e.addEventListener("submit", (o) => {
      o.preventDefault(), this.submitName(this.name);
    }), this.nameField = t, e;
  }
  updateComposer() {
    this.composer.placeholder = this.locked ? this.t.composerLockedPlaceholder : this.t.composerPlaceholder, this.composer.disabled = this.locked, this.sendBtn.disabled = this.locked || this.typing || !this.composer.value.trim();
  }
  scrollToBottom() {
    this.scroller && (this.scroller.scrollTop = this.scroller.scrollHeight);
  }
  focus(e) {
    requestAnimationFrame(() => e == null ? void 0 : e.focus());
  }
  botSay(e) {
    const t = this.run;
    return this.typing = !0, this.render(), new Promise((n) => {
      setTimeout(() => {
        t === this.run && (this.typing = !1, this.pushMessage({ from: "bot", ...e }), n());
      }, At);
    });
  }
  // ---------- conversation flow ----------
  // Welcome message, in two parts: the title is shown bold, the message
  // as normal text after it — exactly like the original default
  // ("Welcome to CSN Assistant 👋" bold, then "I can help you…" below it).
  // Either part can be replaced per host; an unset part keeps its default.
  // The line break below the title is built in — a host never needs to
  // put `\n` in the title (or at the start of the message) to get it.
  greetingMessage() {
    var n, i;
    const e = ((n = this.config.theme) == null ? void 0 : n.welcomeMessageTitle) ?? this.t.greetingStrong, t = (((i = this.config.theme) == null ? void 0 : i.welcomeMessage) ?? this.t.greetingRest).replace(/^\s+/, "");
    return {
      strong: e,
      rest: e && t ? `
${t}` : t
    };
  }
  start() {
    this.run++, this.messages = [], this.typing = !1, this.replying = !1, this.step = "greet", this.phone = "", this.phoneError = "", this.name = "", this.firstMessage = "", this.botSay(this.greetingMessage());
  }
  // A returning visitor, still signed in to Helpdesk: their chat so far,
  // straight to the composer.
  async resume() {
    const e = ++this.run;
    this.messages = [], this.replying = !1, this.step = "chat", this.typing = !0, this.render();
    try {
      const { messages: t } = await this.connect();
      if (e !== this.run) return;
      for (const n of t) this.pushMessage(this.fromApi(n));
      t.length || this.pushMessage({ from: "bot", ...this.greetingMessage() });
    } catch (t) {
      if (e !== this.run) return;
      if (t.status === 401) {
        this.signOut(), this.start();
        return;
      }
      this.pushMessage({ from: "bot", text: this.t.loadFailed });
    } finally {
      e === this.run && (this.typing = !1, this.render());
    }
  }
  // Enter sends, Shift+Enter adds a new line. Skipped while an IME is
  // composing (Safari flags it as keyCode 229).
  onComposerKey(e) {
    e.isComposing || e.keyCode === 229 || e.key === "Enter" && !e.shiftKey && (e.preventDefault(), this.send());
  }
  send(e) {
    const t = (e ?? this.composer.value).trim();
    !t || this.locked || this.typing || (this.composer.value = "", this.updateComposer(), this.pushMessage({ from: "user", text: t }), this.step === "greet" ? (this.firstMessage = t, this.askPhone()) : this.post(t));
  }
  async askPhone() {
    this.step = "phone", await this.botSay({ text: this.t.askPhoneText, strong: this.t.askPhoneStrong, rest: this.t.askPhoneRest }), this.focus(this.phoneField);
  }
  // Keeps digits only and groups them as "333 123 4567".
  onPhoneInput(e) {
    const t = e.target.value.replace(/\D/g, "");
    this.phone = t.replace(/^(\d{3})(\d{1,3})(\d{0,4}).*/, (n, i, r, o) => `${i} ${r}${o ? ` ${o}` : ""}`), e.target.value = this.phone;
  }
  async submitPhone() {
    const e = this.phone.replace(/\D/g, "");
    if (e.startsWith("0") ? this.phoneError = this.t.phoneLandlineError : /^3\d{8,9}$/.test(e) ? this.phoneError = "" : this.phoneError = this.t.phoneInvalidError, this.phoneError) {
      this.render(), this.focus(this.phoneField);
      return;
    }
    this.step = "name", this.pushMessage({ from: "user", text: `+39 ${this.phone}` }), await this.botSay({ text: this.t.askNameText, note: this.t.askNameNote }), this.focus(this.nameField);
  }
  async submitName(e) {
    var h;
    const t = e.trim(), n = this.run;
    this.name = t, this.pushMessage({ from: "user", text: t || this.t.skipForNow }), this.typing = !0, this.render();
    try {
      if (this.token = await this.api.signUp({
        phoneNumber: `+39${this.phone.replace(/\D/g, "")}`,
        firstName: t || null
      }), n !== this.run) return;
      ue(this.config.siteKey, this.config.type, this.token);
    } catch (a) {
      if (n !== this.run) return;
      this.typing = !1, this.step = "phone", this.phoneError = ((h = a.data) == null ? void 0 : h.message) ?? a.message ?? this.t.genericError, this.render(), this.focus(this.phoneField);
      return;
    }
    const i = t ? this.t.perfectWithName(t) : this.t.perfectWithoutName, r = `+39 ${this.phone}`, o = this.t.keepWritingNote;
    /service/i.test(this.firstMessage) ? await this.botSay({ text: `${i}${this.t.greetingService}`, note: o }) : /documents/i.test(this.firstMessage) ? await this.botSay({ text: `${i}${this.t.greetingDocuments}`, note: o }) : /operator/i.test(this.firstMessage) ? await this.botSay({ text: `${i}${this.t.greetingOperator}`, strong: r, rest: this.t.greetingOperatorRest, note: o }) : await this.botSay({ text: `${i}${this.t.greetingDefault}`, strong: r, rest: this.t.greetingDefaultRest, note: o }), this.step = "chat", this.render(), this.focus(this.composer);
    try {
      await this.connect(), await this.socket.connected(Nt);
    } catch {
    }
    n === this.run && this.post(this.firstMessage);
  }
  // Sends the visitor's message to the team, once the ones before it have
  // gone, so Helpdesk keeps them in the order written; the reply comes on
  // the socket (onChatEvent).
  post(e) {
    const t = this.run;
    this.replying = !1, this.render(), this.sending = this.sending.then(async () => {
      var n;
      try {
        await this.api.sendMessage(this.token, e);
      } catch (i) {
        if (t !== this.run) return;
        if (i.status === 401) {
          this.signOut(), this.locked ? this.firstMessage = `${this.firstMessage}

${e}` : (this.firstMessage = e, this.askPhone());
          return;
        }
        this.pushMessage({ from: "bot", text: ((n = i.data) == null ? void 0 : n.message) ?? i.message ?? this.t.genericError });
      }
    });
  }
  // Loads the visitor's chat so far, oldest first, and starts listening for
  // the team's replies.
  async connect() {
    const { messages: e, socketIdentifier: t } = await this.api.getMessages(this.token);
    return this.socketIdentifier = t, this.listen(t), { messages: e };
  }
  listen(e) {
    !e || !this.config.socketUrl || (this.socket.connect({
      identifier: e,
      token: this.token,
      siteKey: this.config.siteKey,
      type: this.config.type
    }), this.socket.onChatEvent((t) => this.onChatEvent(t)));
  }
  // Helpdesk's chat events: the team's replies, and the assistant's being
  // written.
  onChatEvent(e) {
    if (!e.branch_id) {
      if (e.kind === "writing" && (this.replying = !0), e.kind === "stopped" && (this.replying = !1), e.kind === "message" && !e.from_client) {
        this.replying = !1, this.pushMessage(this.fromApi(e));
        return;
      }
      this.render();
    }
  }
  // A message as Helpdesk's chat API gives it, as this widget shows it.
  fromApi(e) {
    return {
      from: e.is_received ? "bot" : "user",
      text: e.message,
      files: e.attachments ?? []
    };
  }
  // Forgets the expired token, and stops listening on its chat.
  signOut() {
    this.token = null, ue(this.config.siteKey, this.config.type, null), this.socket.disconnect();
  }
  // ---------- runtime config ----------
  setType(e) {
    !e || e === this.config.type || (this.signOut(), this.config.type = e, this.api.setType(e), this.token = null, this.start());
  }
  setHeaders(e) {
    this.config.headers = { ...this.config.headers, ...e }, this.api.setHeaders(e), this.socket.setHeaders(e);
  }
  // Switch the socket.io server live — the open chat is kept, the socket
  // just reconnects to the new server with the same chat. A no-op when the
  // socket has not connected yet: listen() will use the new URL then.
  setSocketUrl(e) {
    const t = (e || "").replace(/\/$/, "");
    !t || t === this.config.socketUrl || (this.config.socketUrl = t, this.socket.setUrl(t), this.socket.hasSocket() && (this.socket.disconnect(), this.socketIdentifier && this.listen(this.socketIdentifier)));
  }
  // Live theme change — title / subtitle / logo / colour / bubble text /
  // quick replies / show-or-hide quick replies — without re-creating the
  // widget or losing the chat.
  setTheme(e = {}) {
    const t = { ...e };
    t.logo && !t.avatarUrl && (t.avatarUrl = t.logo), t.avatarUrl && (t.logo = t.avatarUrl), t.isSuggestionsShow === void 0 && t.showSuggestions !== void 0 && (t.isSuggestionsShow = t.showSuggestions), t.welcomeMessage === void 0 && t.greeting !== void 0 && (t.welcomeMessage = t.greeting), t.welcomeMessageTitle === void 0 && t.welcomeTitle !== void 0 && (t.welcomeMessageTitle = t.welcomeTitle), t.welcomeMessageTitle === void 0 && t.greetingStrong !== void 0 && (t.welcomeMessageTitle = t.greetingStrong), this.config.theme = { ...this.config.theme, ...t }, Array.isArray(t.suggestions) ? (this.suggestions = [...t.suggestions], this.hasCustomSuggestions = !0) : t.suggestions === null && (this.hasCustomSuggestions = !1, this.suggestions = [...this.t.suggestions]), t.isSuggestionsShow !== void 0 && (this.showSuggestions = t.isSuggestionsShow !== !1), (t.welcomeMessage !== void 0 || t.welcomeMessageTitle !== void 0) && this.step === "greet" && this.messages.length === 1 && this.messages[0].from === "bot" && (this.messages[0] = { id: this.messages[0].id, from: "bot", ...this.greetingMessage() }), this.applyTheme(), this.render();
  }
  // Switch language live — the open chat is kept. Strings, bubble text,
  // quick replies (unless the host passed its own theme.suggestions) and
  // the greeting swap to the new locale, exactly like setTheme() swaps
  // the greeting when it is still the only message shown.
  setLocale(e) {
    const t = e && this.strings[e] ? e : "en";
    t !== this.config.locale && this.applyLocale(t);
  }
  applyLocale(e) {
    this.config.locale = e, this.t = pe(e, this.strings), this.hasCustomSuggestions || (this.suggestions = [...this.t.suggestions]), this.step === "greet" && this.messages.length === 1 && this.messages[0].from === "bot" && (this.messages[0] = { id: this.messages[0].id, from: "bot", ...this.greetingMessage() }), this.applyTheme(), this.render();
  }
  // Merge new language strings live — same merge as init: each locale's
  // new keys go over its current strings, anything not passed is kept.
  // If the current locale got new strings, it is re-applied right away.
  setConfig(e) {
    if (!e || typeof e != "object") return;
    let t = !1;
    for (const [n, i] of Object.entries(e))
      !i || typeof i != "object" || (this.customStrings[n] = { ...this.customStrings[n] || {}, ...i }, n === this.config.locale && (t = !0));
    this.strings = F(this.customStrings), t && this.applyLocale(this.config.locale);
  }
  applyTheme() {
    const e = this.config.theme, t = ["bottom-right", "bottom-left", "top-right", "top-left"].includes(e.position) ? e.position : "bottom-right";
    this.host.setAttribute("data-position", t), this.host.style.setProperty("--csn-brand", e.color);
    for (const i of ["top", "bottom", "left", "right"]) {
      const r = Rt(e[i]);
      r ? this.host.style.setProperty(`--csn-offset-${i}`, r) : this.host.style.removeProperty(`--csn-offset-${i}`);
    }
    this.bubble.querySelector("span").textContent = e.bubbleText || this.t.helpBubble, this.panel.setAttribute("aria-label", e.title);
    const n = this.shadow.querySelector(".csn-avatar");
    if (n.replaceChildren(), e.avatarUrl) {
      const i = document.createElement("img");
      i.src = e.avatarUrl, i.alt = "", n.appendChild(i);
    } else
      n.innerHTML = Pt;
    this.shadow.querySelector(".csn-header-text h2").textContent = e.title, this.shadow.querySelector(".csn-header-text p").textContent = e.subtitle;
  }
  destroy() {
    this.socket.disconnect(), this.host.remove();
  }
}
const Mt = "https://helpdesk.test/api";
function It(s) {
  try {
    return new URL(s).origin;
  } catch {
    return;
  }
}
function A(s) {
  if (typeof s == "number" && Number.isFinite(s)) return `${s}px`;
  if (typeof s == "string") {
    const e = s.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(e) || e === "auto")
      return e;
  }
  return null;
}
function qt(s = {}) {
  var o, h, a, d, p, g, w, Q, G, Z, ee, te, se, ne, ie, re, oe, ae, he, ce, le;
  const e = (s.apiUrl || Mt).replace(/\/$/, ""), t = (s.socketUrl || It(e) || "").replace(/\/$/, ""), n = {
    ...s.messages || {},
    ...s.i18n || {},
    ...s.locales || {},
    ...s.config || {}
  }, i = F(n), r = typeof s.locale == "string" && s.locale ? s.locale : "en";
  return {
    siteKey: s.siteKey || "default",
    type: s.type || "affiliate",
    apiUrl: e,
    socketUrl: t || void 0,
    locale: r,
    strings: i,
    customStrings: n,
    headers: { ...s.headers || {} },
    theme: {
      color: ((o = s.theme) == null ? void 0 : o.color) || "#237697",
      position: ["bottom-right", "bottom-left", "top-right", "top-left"].includes((h = s.theme) == null ? void 0 : h.position) ? s.theme.position : "bottom-right",
      // Distance from the screen edge for the chosen position: top-*
      // positions use `top` (default 24px), bottom-* positions use
      // `bottom` (default 24px); `left` / `right` the same way (16px).
      // The offset for the other side is ignored for that position.
      // A number means pixels, a string is a CSS length ('80px', '5rem').
      top: A((a = s.theme) == null ? void 0 : a.top),
      bottom: A((d = s.theme) == null ? void 0 : d.bottom),
      left: A((p = s.theme) == null ? void 0 : p.left),
      right: A((g = s.theme) == null ? void 0 : g.right),
      title: ((w = s.theme) == null ? void 0 : w.title) || "CSN Assistant",
      subtitle: ((Q = s.theme) == null ? void 0 : Q.subtitle) || "Here 24/7 for your services",
      // Logo is dynamic per host: `logo` and `avatarUrl` are aliases for
      // the same header image — pass either one, the other follows.
      logo: ((G = s.theme) == null ? void 0 : G.logo) || ((Z = s.theme) == null ? void 0 : Z.avatarUrl) || null,
      avatarUrl: ((ee = s.theme) == null ? void 0 : ee.avatarUrl) || ((te = s.theme) == null ? void 0 : te.logo) || null,
      // Floating "chat menu" button text — defaults to the locale's
      // "Do you need help?" when not given.
      bubbleText: ((se = s.theme) == null ? void 0 : se.bubbleText) || null,
      // Quick-reply chips under the greeting — defaults to the locale's
      // suggestions when not given (or not an array). An empty array is
      // honoured: it means "no suggestions", not "use the defaults".
      suggestions: Array.isArray((ne = s.theme) == null ? void 0 : ne.suggestions) ? s.theme.suggestions : null,
      // Show / hide the quick-reply chips — dynamic per host project.
      // Default true. `showSuggestions` is accepted as an alias.
      isSuggestionsShow: ((ie = s.theme) == null ? void 0 : ie.isSuggestionsShow) ?? ((re = s.theme) == null ? void 0 : re.showSuggestions) ?? !0,
      // Welcome message — dynamic per host project, in two parts:
      // `welcomeMessageTitle` is shown bold, `welcomeMessage` is shown
      // as normal text on the line below it. Defaults: title "Welcome to
      // CSN Assistant 👋", message "I can help you find a service…".
      // The line break below the title is built in — no `\n` needed in
      // either value. `welcomeTitle` / `greetingStrong` are aliases for
      // the title, `greeting` is an alias for the message.
      welcomeMessageTitle: ((oe = s.theme) == null ? void 0 : oe.welcomeMessageTitle) ?? ((ae = s.theme) == null ? void 0 : ae.welcomeTitle) ?? ((he = s.theme) == null ? void 0 : he.greetingStrong) ?? null,
      welcomeMessage: ((ce = s.theme) == null ? void 0 : ce.welcomeMessage) ?? ((le = s.theme) == null ? void 0 : le.greeting) ?? null
    },
    autoOpen: !!s.autoOpen,
    onReady: s.onReady || null,
    onOpen: s.onOpen || null,
    onClose: s.onClose || null,
    onMessage: s.onMessage || null
  };
}
let c = null;
function Ut(s) {
  const e = () => {
    var t;
    c = new Bt(s), s.autoOpen && c.openChat(), (t = s.onReady) == null || t.call(s, c);
  };
  return document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e, { once: !0 }) : e(), c;
}
const Pe = {
  init(s = {}) {
    return s.siteKey || console.warn('[CSN Assistant] init() called without siteKey — using "default". Pass a siteKey so each site keeps its own chat.'), c && c.destroy(), c = null, Ut(qt(s));
  },
  open() {
    c == null || c.openChat();
  },
  close() {
    c == null || c.closeChat();
  },
  toggle() {
    c == null || c.toggleChat();
  },
  destroy() {
    c == null || c.destroy(), c = null;
  },
  setType(s) {
    c == null || c.setType(s);
  },
  setHeaders(s) {
    c == null || c.setHeaders(s);
  },
  setSocketUrl(s) {
    c == null || c.setSocketUrl(s);
  },
  setTheme(s) {
    c == null || c.setTheme(s);
  },
  setLocale(s) {
    c == null || c.setLocale(s);
  },
  setConfig(s) {
    c == null || c.setConfig(s);
  }
};
function Dt() {
  if (typeof document > "u") return;
  const s = document.currentScript;
  if (!s || !s.dataset) return;
  const e = s.dataset;
  if (!["siteKey", "type", "apiUrl", "socketUrl", "locale", "config", "color", "position", "top", "bottom", "left", "right", "title", "subtitle", "avatar", "logo", "bubbleText", "suggestions", "isSuggestionsShow", "showSuggestions", "welcomeMessageTitle", "welcomeTitle", "greetingStrong", "welcomeMessage", "greeting", "autoInit"].some(
    (a) => e[a] !== void 0
  )) return;
  let n = {};
  if (e.headers)
    try {
      n = JSON.parse(e.headers);
    } catch {
      console.warn("[CSN Assistant] data-headers is not valid JSON — ignoring it.");
    }
  let i = {};
  if (e.config)
    try {
      const a = JSON.parse(e.config);
      a && typeof a == "object" && (i = a);
    } catch {
      console.warn("[CSN Assistant] data-config is not valid JSON — ignoring it.");
    }
  let r = null;
  if (e.suggestions)
    try {
      const a = JSON.parse(e.suggestions);
      Array.isArray(a) && (r = a);
    } catch {
      console.warn("[CSN Assistant] data-suggestions is not valid JSON — ignoring it.");
    }
  const o = e.isSuggestionsShow ?? e.showSuggestions, h = o === void 0 ? void 0 : o !== "false";
  Pe.init({
    siteKey: e.siteKey,
    type: e.type,
    apiUrl: e.apiUrl,
    socketUrl: e.socketUrl,
    locale: e.locale,
    config: i,
    headers: n,
    theme: {
      color: e.color,
      position: e.position,
      top: e.top,
      bottom: e.bottom,
      left: e.left,
      right: e.right,
      title: e.title,
      subtitle: e.subtitle,
      avatarUrl: e.avatar || e.logo,
      logo: e.logo || e.avatar,
      bubbleText: e.bubbleText,
      suggestions: r,
      isSuggestionsShow: h,
      welcomeMessageTitle: e.welcomeMessageTitle || e.welcomeTitle || e.greetingStrong || void 0,
      welcomeMessage: e.welcomeMessage || e.greeting || void 0
    },
    autoOpen: e.autoOpen === "true"
  });
}
Dt();
typeof window < "u" && (window.CSNAssistant = Pe);
export {
  Pe as default
};
//# sourceMappingURL=widget.esm.js.map
