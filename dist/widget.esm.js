class Re {
  constructor({ apiUrl: e, siteKey: t, type: s, locale: n, headers: r = {} }) {
    this.apiUrl = e.replace(/\/$/, ""), this.siteKey = t, this.type = s, this.locale = n, this.headers = { ...r };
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
  async request(e, { method: t = "GET", body: s, token: n } = {}) {
    const r = this.buildHeaders(n ? { Authorization: `Bearer ${n}` } : {}), o = await fetch(`${this.apiUrl}${e}`, {
      method: t,
      headers: r,
      body: s === void 0 ? void 0 : JSON.stringify(s)
    }), c = await o.json().catch(() => ({}));
    if (!o.ok) {
      const a = new Error(c.message || `Helpdesk request failed (${o.status})`);
      throw a.status = o.status, a.data = c, a;
    }
    return c;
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
    const t = new URLSearchParams({ type: this.type, site_key: this.siteKey }), s = await this.request(`/v1/chat-app/messages?${t}`, { token: e });
    return {
      messages: s.data.messages ?? [],
      socketIdentifier: s.data.socket_identifier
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
function z(i, e) {
  return `csn.chat.token:${i}:${e}`;
}
function Pe(i, e) {
  try {
    return localStorage.getItem(z(i, e));
  } catch {
    return null;
  }
}
function ne(i, e, t) {
  try {
    t ? localStorage.setItem(z(i, e), t) : localStorage.removeItem(z(i, e));
  } catch {
  }
}
const S = {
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
    perfectWithName: (i) => `Perfect, ${i}! ✅ `,
    perfectWithoutName: "Perfect! ✅ ",
    skipForNow: "Skip for now"
  },
  bn: {
    title: "CSN Assistant",
    subtitle: "আপনার সেবায় ২৪/৭",
    helpBubble: "আপনার কি কোনো সাহায্য প্রয়োজন?",
    greetingStrong: "হ্যালো, স্বাগতম! 👋",
    greetingRest: "আমি আপনাকে প্রয়োজনীয় সেবা খুঁজে পেতে, সেবার শর্তাবলি বুঝতে এবং কী কী ডকুমেন্ট প্রস্তুত করতে হবে তা জানতে সাহায্য করতে পারি।",
    suggestions: [
      "আমার কোন সেবাটি প্রয়োজন?",
      "আমাকে কী কী ডকুমেন্ট প্রস্তুত করতে হবে?",
      "আমি একজন অপারেটরের সাথে কথা বলতে চাই"
    ],
    askPhoneText: `আপনার মেসেজের জন্য ধন্যবাদ! 😊

প্রথমে, আপনার `,
    askPhoneStrong: "মোবাইল নম্বর",
    askPhoneRest: " টি দিন, যাতে আমি আপনার অনুরোধটি আমাদের টিমের কাছে পৌঁছে দিতে পারি এবং তারা আপনার সাথে যোগাযোগ করতে পারে। 📱",
    phonePlaceholder: "333 123 4567",
    phoneAriaLabel: "Italian mobile number",
    phonePrivacy: "🔒 ব্যক্তিগত ও নিরাপদ। আমরা শুধু আপনাকে উত্তর দিতে এটি ব্যবহার করব, কখনো শেয়ার বা স্প্যাম করব না।",
    phoneLandlineError: "এটি ল্যান্ডলাইন নম্বর বলে মনে হচ্ছে। 3 দিয়ে শুরু হওয়া একটি ইতালিয়ান মোবাইল নম্বর দিন।",
    phoneInvalidError: "একটি সঠিক ইতালিয়ান মোবাইল নম্বর দিন, যেমন 333 123 4567",
    phoneContinue: "চালিয়ে যান",
    askNameText: "ধন্যবাদ! আপনাকে কী নামে ডাকব?",
    askNameNote: "ঐচ্ছিক — আপনি এড়িয়ে যেতে পারেন।",
    namePlaceholder: "আপনার নাম",
    nameSkip: "এখন এড়িয়ে যান",
    composerPlaceholder: "কথোপকথন শুরু করুন…",
    composerLockedPlaceholder: "উপরে আপনার নম্বর দিন…",
    loadFailed: "আপনার চ্যাট লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।",
    genericError: "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
    keepWritingNote: "এর মধ্যে আপনি এখানে লিখতে থাকতে পারেন।",
    greetingService: "আপনার পরিস্থিতি সম্পর্কে একটু বলুন (যেমন ট্যাক্স রিটার্ন, ISEE, রেসিডেন্স পারমিট), আমি সঠিক সেবাটি সাজেস্ট করব।",
    greetingDocuments: "আপনি কোন সেবায় আগ্রহী? আমি প্রস্তুত করার ডকুমেন্টগুলোর তালিকা দেব।",
    greetingOperator: "আপনার অনুরোধটি নিবন্ধিত হয়েছে। একজন অপারেটর আপনাকে মেসেজ করবেন ",
    greetingOperatorRest: " (সোম–শুক্র, ৯:০০–১৮:০০)।",
    greetingDefault: "আমি আপনার মেসেজটি আমাদের টিমের কাছে পৌঁছে দিয়েছি। তারা উত্তর দেবে ",
    greetingDefaultRest: "।",
    perfectWithName: (i) => `দারুণ, ${i}! ✅ `,
    perfectWithoutName: "দারুণ! ✅ ",
    skipForNow: "এখন এড়িয়ে যান"
  },
  it: {
    title: "CSN Assistant",
    subtitle: "Qui per te 24/7",
    helpBubble: "Hai bisogno di aiuto?",
    greetingStrong: "Ciao, benvenuto! 👋",
    greetingRest: "Posso aiutarti a trovare un servizio, capire i requisiti o sapere quali documenti preparare.",
    suggestions: [
      "Di quale servizio ho bisogno?",
      "Quali documenti devo preparare?",
      "Vorrei parlare con un operatore"
    ],
    askPhoneText: `Grazie per il tuo messaggio! 😊

Per prima cosa, condividi il tuo `,
    askPhoneStrong: "numero di cellulare",
    askPhoneRest: " così posso inoltrare la tua richiesta al nostro team e loro potranno contattarti. 📱",
    phonePlaceholder: "333 123 4567",
    phoneAriaLabel: "Italian mobile number",
    phonePrivacy: "🔒 Privato e sicuro. Lo useremo solo per risponderti, mai per condividerlo o inviarti spam.",
    phoneLandlineError: "Sembra un numero fisso. Inserisci un numero di cellulare italiano che inizia con 3.",
    phoneInvalidError: "Inserisci un numero di cellulare italiano valido, ad es. 333 123 4567",
    phoneContinue: "Continua",
    askNameText: "Grazie! Come dobbiamo chiamarti?",
    askNameNote: "Facoltativo — puoi saltare questo passaggio.",
    namePlaceholder: "Il tuo nome",
    nameSkip: "Salta per ora",
    composerPlaceholder: "Inizia la conversazione…",
    composerLockedPlaceholder: "Inserisci il tuo numero qui sopra…",
    loadFailed: "Non è stato possibile caricare la chat. Riprova più tardi.",
    genericError: "Qualcosa è andato storto. Riprova.",
    keepWritingNote: "Nel frattempo puoi continuare a scrivere qui.",
    greetingService: "Raccontami un po’ della tua situazione (ad es. dichiarazione dei redditi, ISEE, permesso di soggiorno) e ti suggerirò il servizio giusto.",
    greetingDocuments: "A quale servizio sei interessato? Ti elencherò i documenti da preparare.",
    greetingOperator: "La tua richiesta è stata registrata. Un operatore ti scriverà su ",
    greetingOperatorRest: " (lun–ven, 9:00–18:00).",
    greetingDefault: "Ho inoltrato il tuo messaggio al nostro team. Ti risponderanno su ",
    greetingDefaultRest: ".",
    perfectWithName: (i) => `Perfetto, ${i}! ✅ `,
    perfectWithoutName: "Perfetto! ✅ ",
    skipForNow: "Salta per ora"
  }
};
function re(i, e) {
  const t = e || S;
  return t[i] || t.en || S.en;
}
function K(i) {
  const e = { ...S };
  if (!i || typeof i != "object") return e;
  for (const [t, s] of Object.entries(i))
    !s || typeof s != "object" || (e[t] = { ...S[t] || S.en, ...s });
  return e;
}
const y = /* @__PURE__ */ Object.create(null);
y.open = "0";
y.close = "1";
y.ping = "2";
y.pong = "3";
y.message = "4";
y.upgrade = "5";
y.noop = "6";
const L = /* @__PURE__ */ Object.create(null);
Object.keys(y).forEach((i) => {
  L[y[i]] = i;
});
const H = { type: "error", data: "parser error" }, me = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", ge = typeof ArrayBuffer == "function", be = (i) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(i) : i && i.buffer instanceof ArrayBuffer, J = ({ type: i, data: e }, t, s) => me && e instanceof Blob ? t ? s(e) : oe(e, s) : ge && (e instanceof ArrayBuffer || be(e)) ? t ? s(e) : oe(new Blob([e]), s) : s(y[i] + (e || "")), oe = (i, e) => {
  const t = new FileReader();
  return t.onload = function() {
    const s = t.result.split(",")[1];
    e("b" + (s || ""));
  }, t.readAsDataURL(i);
};
function ae(i) {
  return i instanceof Uint8Array ? i : i instanceof ArrayBuffer ? new Uint8Array(i) : new Uint8Array(i.buffer, i.byteOffset, i.byteLength);
}
let U;
function Oe(i, e) {
  if (me && i.data instanceof Blob)
    return i.data.arrayBuffer().then(ae).then(e);
  if (ge && (i.data instanceof ArrayBuffer || be(i.data)))
    return e(ae(i.data));
  J(i, !1, (t) => {
    U || (U = new TextEncoder()), e(U.encode(t));
  });
}
const ce = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", _ = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let i = 0; i < ce.length; i++)
  _[ce.charCodeAt(i)] = i;
const Be = (i) => {
  let e = i.length * 0.75, t = i.length, s, n = 0, r, o, c, a;
  i[i.length - 1] === "=" && (e--, i[i.length - 2] === "=" && e--);
  const p = new ArrayBuffer(e), u = new Uint8Array(p);
  for (s = 0; s < t; s += 4)
    r = _[i.charCodeAt(s)], o = _[i.charCodeAt(s + 1)], c = _[i.charCodeAt(s + 2)], a = _[i.charCodeAt(s + 3)], u[n++] = r << 2 | o >> 4, u[n++] = (o & 15) << 4 | c >> 2, u[n++] = (c & 3) << 6 | a & 63;
  return p;
}, Ie = typeof ArrayBuffer == "function", X = (i, e) => {
  if (typeof i != "string")
    return {
      type: "message",
      data: ye(i, e)
    };
  const t = i.charAt(0);
  return t === "b" ? {
    type: "message",
    data: qe(i.substring(1), e)
  } : L[t] ? i.length > 1 ? {
    type: L[t],
    data: i.substring(1)
  } : {
    type: L[t]
  } : H;
}, qe = (i, e) => {
  if (Ie) {
    const t = Be(i);
    return ye(t, e);
  } else
    return { base64: !0, data: i };
}, ye = (i, e) => {
  switch (e) {
    case "blob":
      return i instanceof Blob ? i : new Blob([i]);
    case "arraybuffer":
    default:
      return i instanceof ArrayBuffer ? i : i.buffer;
  }
}, xe = "", Ue = (i, e) => {
  const t = i.length, s = new Array(t);
  let n = 0;
  i.forEach((r, o) => {
    J(r, !1, (c) => {
      s[o] = c, ++n === t && e(s.join(xe));
    });
  });
}, Fe = (i, e) => {
  const t = i.split(xe), s = [];
  for (let n = 0; n < t.length; n++) {
    const r = X(t[n], e);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function Me() {
  return new TransformStream({
    transform(i, e) {
      Oe(i, (t) => {
        const s = t.length;
        let n;
        if (s < 126)
          n = new Uint8Array(1), new DataView(n.buffer).setUint8(0, s);
        else if (s < 65536) {
          n = new Uint8Array(3);
          const r = new DataView(n.buffer);
          r.setUint8(0, 126), r.setUint16(1, s);
        } else {
          n = new Uint8Array(9);
          const r = new DataView(n.buffer);
          r.setUint8(0, 127), r.setBigUint64(1, BigInt(s));
        }
        i.data && typeof i.data != "string" && (n[0] |= 128), e.enqueue(n), e.enqueue(t);
      });
    }
  });
}
let F;
function C(i) {
  return i.reduce((e, t) => e + t.length, 0);
}
function T(i, e) {
  if (i[0].length === e)
    return i.shift();
  const t = new Uint8Array(e);
  let s = 0;
  for (let n = 0; n < e; n++)
    t[n] = i[0][s++], s === i[0].length && (i.shift(), s = 0);
  return i.length && s < i[0].length && (i[0] = i[0].slice(s)), t;
}
function De(i, e) {
  F || (F = new TextDecoder());
  const t = [];
  let s = 0, n = -1, r = !1;
  return new TransformStream({
    transform(o, c) {
      for (t.push(o); ; ) {
        if (s === 0) {
          if (C(t) < 1)
            break;
          const a = T(t, 1);
          r = (a[0] & 128) === 128, n = a[0] & 127, n < 126 ? s = 3 : n === 126 ? s = 1 : s = 2;
        } else if (s === 1) {
          if (C(t) < 2)
            break;
          const a = T(t, 2);
          n = new DataView(a.buffer, a.byteOffset, a.length).getUint16(0), s = 3;
        } else if (s === 2) {
          if (C(t) < 8)
            break;
          const a = T(t, 8), p = new DataView(a.buffer, a.byteOffset, a.length), u = p.getUint32(0);
          if (u > Math.pow(2, 21) - 1) {
            c.enqueue(H);
            break;
          }
          n = u * Math.pow(2, 32) + p.getUint32(4), s = 3;
        } else {
          if (C(t) < n)
            break;
          const a = T(t, n);
          c.enqueue(X(r ? a : F.decode(a), e)), s = 0;
        }
        if (n === 0 || n > i) {
          c.enqueue(H);
          break;
        }
      }
    }
  });
}
const ve = 4;
function d(i) {
  if (i) return $e(i);
}
function $e(i) {
  for (var e in d.prototype)
    i[e] = d.prototype[e];
  return i;
}
d.prototype.on = d.prototype.addEventListener = function(i, e) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + i] = this._callbacks["$" + i] || []).push(e), this;
};
d.prototype.once = function(i, e) {
  function t() {
    this.off(i, t), e.apply(this, arguments);
  }
  return t.fn = e, this.on(i, t), this;
};
d.prototype.off = d.prototype.removeListener = d.prototype.removeAllListeners = d.prototype.removeEventListener = function(i, e) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var t = this._callbacks["$" + i];
  if (!t) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + i], this;
  for (var s, n = 0; n < t.length; n++)
    if (s = t[n], s === e || s.fn === e) {
      t.splice(n, 1);
      break;
    }
  return t.length === 0 && delete this._callbacks["$" + i], this;
};
d.prototype.emit = function(i) {
  this._callbacks = this._callbacks || {};
  for (var e = new Array(arguments.length - 1), t = this._callbacks["$" + i], s = 1; s < arguments.length; s++)
    e[s - 1] = arguments[s];
  if (t) {
    t = t.slice(0);
    for (var s = 0, n = t.length; s < n; ++s)
      t[s].apply(this, e);
  }
  return this;
};
d.prototype.emitReserved = d.prototype.emit;
d.prototype.listeners = function(i) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + i] || [];
};
d.prototype.hasListeners = function(i) {
  return !!this.listeners(i).length;
};
const I = typeof Promise == "function" && typeof Promise.resolve == "function" ? (e) => Promise.resolve().then(e) : (e, t) => t(e, 0), f = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), ze = "arraybuffer";
function we(i, ...e) {
  return e.reduce((t, s) => (i.hasOwnProperty(s) && (t[s] = i[s]), t), {});
}
const Ke = f.setTimeout, He = f.clearTimeout;
function q(i, e) {
  e.useNativeTimers ? (i.setTimeoutFn = Ke.bind(f), i.clearTimeoutFn = He.bind(f)) : (i.setTimeoutFn = f.setTimeout.bind(f), i.clearTimeoutFn = f.clearTimeout.bind(f));
}
const Ve = 1.33;
function We(i) {
  return typeof i == "string" ? Ye(i) : Math.ceil((i.byteLength || i.size) * Ve);
}
function Ye(i) {
  let e = 0, t = 0;
  for (let s = 0, n = i.length; s < n; s++)
    e = i.charCodeAt(s), e < 128 ? t += 1 : e < 2048 ? t += 2 : e < 55296 || e >= 57344 ? t += 3 : (s++, t += 4);
  return t;
}
function ke() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function je(i) {
  let e = "";
  for (let t in i)
    i.hasOwnProperty(t) && (e.length && (e += "&"), e += encodeURIComponent(t) + "=" + encodeURIComponent(i[t]));
  return e;
}
function Je(i) {
  let e = {}, t = i.split("&");
  for (let s = 0, n = t.length; s < n; s++) {
    let r = t[s].split("=");
    e[decodeURIComponent(r[0])] = decodeURIComponent(r.slice(1).join("="));
  }
  return e;
}
class Xe extends Error {
  constructor(e, t, s) {
    super(e), this.description = t, this.context = s, this.type = "TransportError";
  }
}
class Q extends d {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(e) {
    super(), this.writable = !1, q(this, e), this.opts = e, this.query = e.query, this.socket = e.socket, this.supportsBinary = !e.forceBase64;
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
  onError(e, t, s) {
    return super.emitReserved("error", new Xe(e, t, s)), this;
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
    const t = X(e, this.socket.binaryType);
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
    const t = je(e);
    return t.length ? "?" + t : "";
  }
}
class Qe extends Q {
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
      let s = 0;
      this._polling && (s++, this.once("pollComplete", function() {
        --s || t();
      })), this.writable || (s++, this.once("drain", function() {
        --s || t();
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
    const t = (s) => {
      if (this.readyState === "opening" && s.type === "open" && this.onOpen(), s.type === "close")
        return this.onClose({ description: "transport closed by the server" }), !1;
      this.onPacket(s);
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
    this.writable = !1, Ue(e, (t) => {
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
    return this.opts.timestampRequests !== !1 && (t[this.opts.timestampParam] = ke()), !this.supportsBinary && !t.sid && (t.b64 = 1), this.createUri(e, t);
  }
}
let Ee = !1;
try {
  Ee = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const Ge = Ee;
function Ze() {
}
class et extends Qe {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(e) {
    if (super(e), typeof location < "u") {
      const t = location.protocol === "https:";
      let s = location.port;
      s || (s = t ? "443" : "80"), this.xd = typeof location < "u" && e.hostname !== location.hostname || s !== e.port;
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
    const s = this.request({
      method: "POST",
      data: e
    });
    s.on("success", t), s.on("error", (n, r) => {
      this.onError("xhr post error", n, r);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const e = this.request();
    e.on("data", this.onData.bind(this)), e.on("error", (t, s) => {
      this.onError("xhr poll error", t, s);
    }), this.pollXhr = e;
  }
}
class b extends d {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(e, t, s) {
    super(), this.createRequest = e, q(this, s), this._opts = s, this._method = s.method || "GET", this._uri = t, this._data = s.data !== void 0 ? s.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var e;
    const t = we(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    t.xdomain = !!this._opts.xd;
    const s = this._xhr = this.createRequest(t);
    try {
      s.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          s.setDisableHeaderCheck && s.setDisableHeaderCheck(!0);
          for (let n in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(n) && s.setRequestHeader(n, this._opts.extraHeaders[n]);
        }
      } catch {
      }
      if (this._method === "POST")
        try {
          s.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch {
        }
      try {
        s.setRequestHeader("Accept", "*/*");
      } catch {
      }
      (e = this._opts.cookieJar) === null || e === void 0 || e.addCookies(s), "withCredentials" in s && (s.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (s.timeout = this._opts.requestTimeout), s.onreadystatechange = () => {
        var n;
        s.readyState === 3 && ((n = this._opts.cookieJar) === null || n === void 0 || n.parseCookies(
          // @ts-ignore
          s.getResponseHeader("set-cookie")
        )), s.readyState === 4 && (s.status === 200 || s.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof s.status == "number" ? s.status : 0);
        }, 0));
      }, s.send(this._data);
    } catch (n) {
      this.setTimeoutFn(() => {
        this._onError(n);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = b.requestsCount++, b.requests[this._index] = this);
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
      if (this._xhr.onreadystatechange = Ze, e)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete b.requests[this._index], this._xhr = null;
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
b.requestsCount = 0;
b.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", he);
  else if (typeof addEventListener == "function") {
    const i = "onpagehide" in f ? "pagehide" : "unload";
    addEventListener(i, he, !1);
  }
}
function he() {
  for (let i in b.requests)
    b.requests.hasOwnProperty(i) && b.requests[i].abort();
}
const tt = (function() {
  const i = _e({
    xdomain: !1
  });
  return i && i.responseType !== null;
})();
class st extends et {
  constructor(e) {
    super(e);
    const t = e && e.forceBase64;
    this.supportsBinary = tt && !t;
  }
  request(e = {}) {
    return Object.assign(e, { xd: this.xd }, this.opts), new b(_e, this.uri(), e);
  }
}
function _e(i) {
  const e = i.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!e || Ge))
      return new XMLHttpRequest();
  } catch {
  }
  if (!e)
    try {
      return new f[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const Se = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class it extends Q {
  get name() {
    return "websocket";
  }
  doOpen() {
    const e = this.uri(), t = this.opts.protocols, s = Se ? {} : we(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (s.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(e, t, s);
    } catch (n) {
      return this.emitReserved("error", n);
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
      const s = e[t], n = t === e.length - 1;
      J(s, this.supportsBinary, (r) => {
        try {
          this.doWrite(s, r);
        } catch {
        }
        n && I(() => {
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
    return this.opts.timestampRequests && (t[this.opts.timestampParam] = ke()), this.supportsBinary || (t.b64 = 1), this.createUri(e, t);
  }
}
const M = f.WebSocket || f.MozWebSocket;
class nt extends it {
  createSocket(e, t, s) {
    return Se ? new M(e, t, s) : t ? new M(e, t) : new M(e);
  }
  doWrite(e, t) {
    this.ws.send(t);
  }
}
class rt extends Q {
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
        const t = De(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = e.readable.pipeThrough(t).getReader(), n = Me();
        n.readable.pipeTo(e.writable), this._writer = n.writable.getWriter();
        const r = () => {
          s.read().then(({ done: c, value: a }) => {
            c || (this.onPacket(a), r());
          }).catch((c) => {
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
      const s = e[t], n = t === e.length - 1;
      this._writer.write(s).then(() => {
        n && I(() => {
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
const ot = {
  websocket: nt,
  webtransport: rt,
  polling: st
}, at = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, ct = [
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
function V(i) {
  if (i.length > 8e3)
    throw "URI too long";
  const e = i, t = i.indexOf("["), s = i.indexOf("]");
  t != -1 && s != -1 && (i = i.substring(0, t) + i.substring(t, s).replace(/:/g, ";") + i.substring(s, i.length));
  let n = at.exec(i || ""), r = {}, o = 14;
  for (; o--; )
    r[ct[o]] = n[o] || "";
  return t != -1 && s != -1 && (r.source = e, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = ht(r, r.path), r.queryKey = lt(r, r.query), r;
}
function ht(i, e) {
  const t = /\/{2,9}/g, s = e.replace(t, "/").split("/");
  return (e.slice(0, 1) == "/" || e.length === 0) && s.splice(0, 1), e.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function lt(i, e) {
  const t = {};
  return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, n, r) {
    n && (t[n] = r);
  }), t;
}
const W = typeof addEventListener == "function" && typeof removeEventListener == "function", R = [];
W && addEventListener("offline", () => {
  R.forEach((i) => i());
}, !1);
let Ce = class v extends d {
  constructor(e, t = {}) {
    var s, n;
    if (super(), this.binaryType = ze, this.writeBuffer = [], this._prevBufferLen = 0, this._upgrades = [], this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, e && typeof e == "object" && (t = e, e = null), e) {
      const r = V(e);
      t.hostname = r.host, t.secure = r.protocol === "https" || r.protocol === "wss", t.port = r.port, r.query && (t.query = r.query);
    } else t.host && (t.hostname = V(t.host).host);
    if (q(this, t), this.secure = t.secure != null ? t.secure : typeof location < "u" && location.protocol === "https:", t.hostname && !t.port && (t.port = this.secure ? "443" : "80"), this.hostname = t.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = t.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), t.transportImplementations && t.transports)
      throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");
    t.transportImplementations || !((s = t.transports) === null || s === void 0) && s.length && typeof t.transports[0] == "function" ? (this.transports = [], this._transportsByName = /* @__PURE__ */ Object.create(null), ((n = t.transportImplementations) !== null && n !== void 0 ? n : t.transports).forEach((r) => {
      const o = r.prototype.name;
      this.transports.push(o), this._transportsByName[o] = r;
    })) : (this.transports = t.transports ? [...t.transports] : ["polling", "websocket", "webtransport"], this._transportsByName = ot), this.opts = Object.assign({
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
    }, t), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = Je(this.opts.query)), W && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, R.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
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
    t.EIO = ve, t.transport = e, this.id && (t.sid = this.id);
    const s = Object.assign({}, this.opts, {
      query: t,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[e]);
    return new this._transportsByName[e](s);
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
    let t = this.createTransport(e), s = !1;
    v.priorWebsocketSuccess = !1;
    const n = () => {
      s || (t.send([{ type: "ping", data: "probe" }]), t.once("packet", (m) => {
        if (!s)
          if (m.type === "pong" && m.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", t), !t)
              return;
            v.priorWebsocketSuccess = t.name === "websocket", this.transport.pause(() => {
              s || this.readyState !== "closed" && (u(), this.setTransport(t), t.send([{ type: "upgrade" }]), this.emitReserved("upgrade", t), t = null, this.upgrading = !1, this.flush());
            });
          } else {
            const x = new Error("probe error");
            x.transport = t.name, this.emitReserved("upgradeError", x);
          }
      }));
    };
    function r() {
      s || (s = !0, u(), t.close(), t = null);
    }
    const o = (m) => {
      const x = new Error("probe error: " + m);
      x.transport = t.name, r(), this.emitReserved("upgradeError", x);
    };
    function c() {
      o("transport closed");
    }
    function a() {
      o("socket closed");
    }
    function p(m) {
      t && m.name !== t.name && r();
    }
    const u = () => {
      t.removeListener("open", n), t.removeListener("error", o), t.removeListener("close", c), this.off("close", a), this.off("upgrading", p);
    };
    t.once("open", n), t.once("error", o), t.once("close", c), this.once("close", a), this.once("upgrading", p), this._upgrades.indexOf("webtransport") !== -1 && e !== "webtransport" ? this.setTimeoutFn(() => {
      s || t.open();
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
    for (let s = 0; s < this.writeBuffer.length; s++) {
      const n = this.writeBuffer[s].data;
      if (n && (t += We(n)), s > 0 && t > this._maxPayload)
        return this.writeBuffer.slice(0, s);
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
    return e && (this._pingTimeoutTime = 0, I(() => {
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
  write(e, t, s) {
    return this._sendPacket("message", e, t, s), this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(e, t, s) {
    return this._sendPacket("message", e, t, s), this;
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
  _sendPacket(e, t, s, n) {
    if (typeof t == "function" && (n = t, t = void 0), typeof s == "function" && (n = s, s = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    s = s || {}, s.compress = s.compress !== !1;
    const r = {
      type: e,
      data: t,
      options: s
    };
    this.emitReserved("packetCreate", r), this.writeBuffer.push(r), n && this.once("flush", n), this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const e = () => {
      this._onClose("forced close"), this.transport.close();
    }, t = () => {
      this.off("upgrade", t), this.off("upgradeError", t), e();
    }, s = () => {
      this.once("upgrade", t), this.once("upgradeError", t);
    };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? s() : e();
    }) : this.upgrading ? s() : e()), this;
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
        const s = R.indexOf(this._offlineEventListener);
        s !== -1 && R.splice(s, 1);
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
    for (let s = 0; s < e.length; s++)
      ~this.transports.indexOf(e[s]) && t.push(e[s]);
    return t;
  }
};
Ce.protocol = ve;
function pt(i, e = "", t) {
  let s = i;
  t = t || typeof location < "u" && location, i == null && (i = t.protocol + "//" + t.host), typeof i == "string" && (i.charAt(0) === "/" && (i.charAt(1) === "/" ? i = t.protocol + i : i = t.host + i), /^(https?|wss?):\/\//.test(i) || (typeof t < "u" ? i = t.protocol + "//" + i : i = "https://" + i), s = V(i)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + e, s.href = s.protocol + "://" + r + (t && t.port === s.port ? "" : ":" + s.port), s;
}
const dt = typeof ArrayBuffer == "function", ut = (i) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(i) : i.buffer instanceof ArrayBuffer, Te = Object.prototype.toString, ft = typeof Blob == "function" || typeof Blob < "u" && Te.call(Blob) === "[object BlobConstructor]", mt = typeof File == "function" || typeof File < "u" && Te.call(File) === "[object FileConstructor]";
function G(i) {
  return dt && (i instanceof ArrayBuffer || ut(i)) || ft && i instanceof Blob || mt && i instanceof File;
}
function P(i, e) {
  if (!i || typeof i != "object")
    return !1;
  if (Array.isArray(i)) {
    for (let t = 0, s = i.length; t < s; t++)
      if (P(i[t]))
        return !0;
    return !1;
  }
  if (G(i))
    return !0;
  if (i.toJSON && typeof i.toJSON == "function" && arguments.length === 1)
    return P(i.toJSON(), !0);
  for (const t in i)
    if (Object.prototype.hasOwnProperty.call(i, t) && P(i[t]))
      return !0;
  return !1;
}
function gt(i) {
  const e = [], t = i.data, s = i;
  return s.data = O(t, e), s.attachments = e.length, { packet: s, buffers: e };
}
function O(i, e, t) {
  if (!i)
    return i;
  if (G(i)) {
    const s = { _placeholder: !0, num: e.length };
    return e.push(i), s;
  } else if (Array.isArray(i)) {
    const s = new Array(i.length);
    for (let n = 0; n < i.length; n++)
      s[n] = O(i[n], e);
    return s;
  } else if (typeof i == "object" && !(i instanceof Date)) {
    if (i.toJSON && typeof i.toJSON == "function" && !t)
      return O(i.toJSON(), e, !0);
    const s = {};
    for (const n in i)
      Object.prototype.hasOwnProperty.call(i, n) && (s[n] = O(i[n], e));
    return s;
  }
  return i;
}
function bt(i, e) {
  return i.data = Y(i.data, e), delete i.attachments, i;
}
function Y(i, e) {
  if (!i)
    return i;
  if (i && i._placeholder === !0) {
    if (typeof i.num == "number" && i.num >= 0 && i.num < e.length)
      return e[i.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(i))
    for (let t = 0; t < i.length; t++)
      i[t] = Y(i[t], e);
  else if (typeof i == "object")
    for (const t in i)
      Object.prototype.hasOwnProperty.call(i, t) && (i[t] = Y(i[t], e));
  return i;
}
const yt = [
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
(function(i) {
  i[i.CONNECT = 0] = "CONNECT", i[i.DISCONNECT = 1] = "DISCONNECT", i[i.EVENT = 2] = "EVENT", i[i.ACK = 3] = "ACK", i[i.CONNECT_ERROR = 4] = "CONNECT_ERROR", i[i.BINARY_EVENT = 5] = "BINARY_EVENT", i[i.BINARY_ACK = 6] = "BINARY_ACK";
})(l || (l = {}));
class xt {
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
    return (e.type === l.EVENT || e.type === l.ACK) && P(e) ? this.encodeAsBinary({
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
    const t = gt(e), s = this.encodeAsString(t.packet), n = t.buffers;
    return n.unshift(s), n;
  }
}
class Z extends d {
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
      const s = t.type === l.BINARY_EVENT;
      s || t.type === l.BINARY_ACK ? (t.type = s ? l.EVENT : l.ACK, this.reconstructor = new vt(t)) : super.emitReserved("decoded", t);
    } else if (G(e) || e.base64)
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
    const s = {
      type: Number(e.charAt(0))
    };
    if (l[s.type] === void 0)
      throw new Error("unknown packet type " + s.type);
    if (s.type === l.BINARY_EVENT || s.type === l.BINARY_ACK) {
      const r = t + 1;
      for (; e.charAt(++t) !== "-" && t != e.length; )
        ;
      const o = e.substring(r, t);
      if (o != Number(o) || e.charAt(t) !== "-")
        throw new Error("Illegal attachments");
      const c = Number(o);
      if (!wt(c) || c < 1)
        throw new Error("Illegal attachments");
      if (c > this.opts.maxAttachments)
        throw new Error("too many attachments");
      s.attachments = c;
    }
    if (e.charAt(t + 1) === "/") {
      const r = t + 1;
      for (; ++t && !(e.charAt(t) === "," || t === e.length); )
        ;
      s.nsp = e.substring(r, t);
    } else
      s.nsp = "/";
    const n = e.charAt(t + 1);
    if (n !== "" && Number(n) == n) {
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
      s.id = Number(e.substring(r, t + 1));
    }
    if (e.charAt(++t)) {
      const r = this.tryParse(e.substr(t));
      if (Z.isPayloadValid(s.type, r))
        s.data = r;
      else
        throw new Error("invalid payload");
    }
    return s;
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
        return le(t);
      case l.DISCONNECT:
        return t === void 0;
      case l.CONNECT_ERROR:
        return typeof t == "string" || le(t);
      case l.EVENT:
      case l.BINARY_EVENT:
        return Array.isArray(t) && (typeof t[0] == "number" || typeof t[0] == "string" && yt.indexOf(t[0]) === -1);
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
class vt {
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
      const t = bt(this.reconPack, this.buffers);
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
const wt = Number.isInteger || function(i) {
  return typeof i == "number" && isFinite(i) && Math.floor(i) === i;
};
function le(i) {
  return Object.prototype.toString.call(i) === "[object Object]";
}
const kt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Z,
  Encoder: xt,
  get PacketType() {
    return l;
  }
}, Symbol.toStringTag, { value: "Module" }));
function g(i, e, t) {
  return i.on(e, t), function() {
    i.off(e, t);
  };
}
const Et = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Ne extends d {
  /**
   * `Socket` constructor.
   */
  constructor(e, t, s) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = e, this.nsp = t, s && s.auth && (this.auth = s.auth), this._opts = Object.assign({}, s), this.io._autoConnect && this.open();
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
      g(e, "open", this.onopen.bind(this)),
      g(e, "packet", this.onpacket.bind(this)),
      g(e, "error", this.onerror.bind(this)),
      g(e, "close", this.onclose.bind(this))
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
    var s, n, r;
    if (Et.hasOwnProperty(e))
      throw new Error('"' + e.toString() + '" is a reserved event name');
    if (t.unshift(e), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(t), this;
    const o = {
      type: l.EVENT,
      data: t
    };
    if (o.options = {}, o.options.compress = this.flags.compress !== !1, typeof t[t.length - 1] == "function") {
      const u = this.ids++, m = t.pop();
      this._registerAckCallback(u, m), o.id = u;
    }
    const c = (n = (s = this.io.engine) === null || s === void 0 ? void 0 : s.transport) === null || n === void 0 ? void 0 : n.writable, a = this.connected && !(!((r = this.io.engine) === null || r === void 0) && r._hasPingExpired());
    return this.flags.volatile && !c || (a ? (this.notifyOutgoingListeners(o), this.packet(o)) : this.sendBuffer.push(o)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(e, t) {
    var s;
    const n = (s = this.flags.timeout) !== null && s !== void 0 ? s : this._opts.ackTimeout;
    if (n === void 0) {
      this.acks[e] = t;
      return;
    }
    const r = this.io.setTimeoutFn(() => {
      delete this.acks[e];
      for (let c = 0; c < this.sendBuffer.length; c++)
        this.sendBuffer[c].id === e && this.sendBuffer.splice(c, 1);
      t.call(this, new Error("operation has timed out"));
    }, n), o = (...c) => {
      this.io.clearTimeoutFn(r), t.apply(this, c);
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
    return new Promise((s, n) => {
      const r = (o, c) => o ? n(o) : s(c);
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
    const s = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: e,
      flags: Object.assign({ fromQueue: !0 }, this.flags)
    };
    e.push((n, ...r) => (this._queue[0], n !== null ? s.tryCount > this._opts.retries && (this._queue.shift(), t && t(n)) : (this._queue.shift(), t && t(null, ...r)), s.pending = !1, this._drainQueue())), this._queue.push(s), this._drainQueue();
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
      if (!this.sendBuffer.some((s) => String(s.id) === e)) {
        const s = this.acks[e];
        delete this.acks[e], s.withError && s.call(this, new Error("socket has been disconnected"));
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
          const s = new Error(e.data.message);
          s.data = e.data.data, this.emitReserved("connect_error", s);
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
      for (const s of t)
        s.apply(this, e);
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
    let s = !1;
    return function(...n) {
      s || (s = !0, t.packet({
        type: l.ACK,
        id: e,
        data: n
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
      for (let s = 0; s < t.length; s++)
        if (e === t[s])
          return t.splice(s, 1), this;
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
      for (let s = 0; s < t.length; s++)
        if (e === t[s])
          return t.splice(s, 1), this;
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
      for (const s of t)
        s.apply(this, e.data);
    }
  }
}
function k(i) {
  i = i || {}, this.ms = i.min || 100, this.max = i.max || 1e4, this.factor = i.factor || 2, this.jitter = i.jitter > 0 && i.jitter <= 1 ? i.jitter : 0, this.attempts = 0;
}
k.prototype.duration = function() {
  var i = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var e = Math.random(), t = Math.floor(e * this.jitter * i);
    i = (Math.floor(e * 10) & 1) == 0 ? i - t : i + t;
  }
  return Math.min(i, this.max) | 0;
};
k.prototype.reset = function() {
  this.attempts = 0;
};
k.prototype.setMin = function(i) {
  this.ms = i;
};
k.prototype.setMax = function(i) {
  this.max = i;
};
k.prototype.setJitter = function(i) {
  this.jitter = i;
};
class j extends d {
  constructor(e, t) {
    var s;
    super(), this.nsps = {}, this.subs = [], e && typeof e == "object" && (t = e, e = void 0), t = t || {}, t.path = t.path || "/socket.io", this.opts = t, q(this, t), this.reconnection(t.reconnection !== !1), this.reconnectionAttempts(t.reconnectionAttempts || 1 / 0), this.reconnectionDelay(t.reconnectionDelay || 1e3), this.reconnectionDelayMax(t.reconnectionDelayMax || 5e3), this.randomizationFactor((s = t.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new k({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(t.timeout == null ? 2e4 : t.timeout), this._readyState = "closed", this.uri = e;
    const n = t.parser || kt;
    this.encoder = new n.Encoder(), this.decoder = new n.Decoder(), this._autoConnect = t.autoConnect !== !1, this._autoConnect && this.open();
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
    this.engine = new Ce(this.uri, this.opts);
    const t = this.engine, s = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const n = g(t, "open", function() {
      s.onopen(), e && e();
    }), r = (c) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", c), e ? e(c) : this.maybeReconnectOnOpen();
    }, o = g(t, "error", r);
    if (this._timeout !== !1) {
      const c = this._timeout, a = this.setTimeoutFn(() => {
        n(), r(new Error("timeout")), t.close();
      }, c);
      this.opts.autoUnref && a.unref(), this.subs.push(() => {
        this.clearTimeoutFn(a);
      });
    }
    return this.subs.push(n), this.subs.push(o), this;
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
      g(e, "ping", this.onping.bind(this)),
      g(e, "data", this.ondata.bind(this)),
      g(e, "error", this.onerror.bind(this)),
      g(e, "close", this.onclose.bind(this)),
      // @ts-ignore
      g(this.decoder, "decoded", this.ondecoded.bind(this))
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
    I(() => {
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
    let s = this.nsps[e];
    return s ? this._autoConnect && !s.active && s.connect() : (s = new Ne(this, e, t), this.nsps[e] = s), s;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(e) {
    const t = Object.keys(this.nsps);
    for (const s of t)
      if (this.nsps[s].active)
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
    for (let s = 0; s < t.length; s++)
      this.engine.write(t[s], e.options);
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
    var s;
    this.cleanup(), (s = this.engine) === null || s === void 0 || s.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", e, t), this._reconnection && !this.skipReconnect && this.reconnect();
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
      const s = this.setTimeoutFn(() => {
        e.skipReconnect || (this.emitReserved("reconnect_attempt", e.backoff.attempts), !e.skipReconnect && e.open((n) => {
          n ? (e._reconnecting = !1, e.reconnect(), this.emitReserved("reconnect_error", n)) : e.onreconnect();
        }));
      }, t);
      this.opts.autoUnref && s.unref(), this.subs.push(() => {
        this.clearTimeoutFn(s);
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
const E = {};
function B(i, e) {
  typeof i == "object" && (e = i, i = void 0), e = e || {};
  const t = pt(i, e.path || "/socket.io"), s = t.source, n = t.id, r = t.path, o = E[n] && r in E[n].nsps, c = e.forceNew || e["force new connection"] || e.multiplex === !1 || o;
  let a;
  return c ? a = new j(s, e) : (E[n] || (E[n] = new j(s, e)), a = E[n]), t.query && !e.query && (e.query = t.queryKey), a.socket(t.path, e);
}
Object.assign(B, {
  Manager: j,
  Socket: Ne,
  io: B,
  connect: B
});
class _t {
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
  connect({ identifier: e, token: t, siteKey: s, type: n }) {
    return this.socket || !e || !this.socketUrl ? this.socket : (this.socket = B(this.socketUrl, {
      query: { user_id: e },
      auth: { token: t, siteKey: s, type: n, ...this.headers },
      reconnection: !0,
      reconnectionAttempts: 1 / 0
    }), this.socket);
  }
  onChatEvent(e) {
    var t, s;
    (t = this.socket) == null || t.off("clientMessageReceived"), (s = this.socket) == null || s.on("clientMessageReceived", e);
  }
  // Resolves once the socket is connected, or after `timeoutMs`; at once
  // when there is no socket. The first message never waits forever for a
  // slow socket.
  connected(e = 5e3) {
    const t = this.socket;
    return !t || t.connected ? Promise.resolve() : new Promise((s) => {
      const n = setTimeout(r, e);
      function r() {
        clearTimeout(n), t.off("connect", r), s();
      }
      t.once("connect", r);
    });
  }
  disconnect() {
    var e;
    (e = this.socket) == null || e.disconnect(), this.socket = null;
  }
}
const St = ':host{--csn-brand: #237697;--csn-brand-dark: #1a5a73;--csn-brand-red-dark: #b91c1c;--csn-surface-blue: #e5f7ff;--csn-surface-cream-2: #fbf1de;--csn-surface-muted: #f5f5f2;--csn-ink: #1f1f1d;--csn-ink-muted: #6b6a67;--csn-line: #e7e6e2;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--csn-ink)}*,*:before,*:after{box-sizing:border-box}button{font:inherit}.csn-bubble{position:fixed;bottom:var(--csn-offset-bottom, 24px);right:var(--csn-offset-right, 16px);z-index:50;display:inline-flex;align-items:center;gap:10px;padding:14px 20px;border:0;border-radius:999px;background:var(--csn-brand);color:#fff;font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 8px 24px #0000002e;transition:background .15s ease,opacity .2s ease,transform .2s ease}.csn-bubble:hover{background:var(--csn-brand-dark)}.csn-bubble[hidden]{display:none}:host([data-position="bottom-left"]) .csn-bubble{right:auto;left:var(--csn-offset-left, 16px)}:host([data-position="top-right"]) .csn-bubble{bottom:auto;top:var(--csn-offset-top, 24px)}:host([data-position="top-left"]) .csn-bubble{bottom:auto;top:var(--csn-offset-top, 24px);right:auto;left:var(--csn-offset-left, 16px)}@media(min-width:640px){.csn-bubble{right:var(--csn-offset-right, 24px)}:host([data-position="bottom-left"]) .csn-bubble{left:var(--csn-offset-left, 24px)}:host([data-position="top-left"]) .csn-bubble{left:var(--csn-offset-left, 24px)}}.csn-panel{position:fixed;z-index:60;display:flex;flex-direction:column;overflow:hidden;background:#fff;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);max-width:calc(100vw - 24px);max-width:calc(100dvw - 24px);transform-origin:bottom right;transition:opacity .2s ease-out,transform .2s ease-out,width .2s ease-out,height .2s ease-out,top .2s ease-out,right .2s ease-out,bottom .2s ease-out,left .2s ease-out,border-radius .2s ease-out}.csn-panel[hidden]{display:none}:host([data-position="bottom-left"]) .csn-panel{transform-origin:bottom left}:host([data-position="top-right"]) .csn-panel{transform-origin:top right}:host([data-position="top-left"]) .csn-panel{transform-origin:top left}@media(max-width:639px){.csn-panel{--csn-safe-top: env(safe-area-inset-top, 0px);--csn-safe-right: env(safe-area-inset-right, 0px);--csn-safe-bottom: env(safe-area-inset-bottom, 0px);--csn-safe-left: env(safe-area-inset-left, 0px);right:calc(12px + var(--csn-safe-right));bottom:calc(12px + var(--csn-safe-bottom));left:calc(12px + var(--csn-safe-left));width:auto;height:calc(100vh - 24px - var(--csn-safe-top) - var(--csn-safe-bottom));height:calc(100dvh - 24px - var(--csn-safe-top) - var(--csn-safe-bottom));border-radius:22px;box-shadow:0 24px 64px #00000040}:host([data-position^="top-"]) .csn-panel{top:calc(12px + var(--csn-safe-top));bottom:auto}.csn-panel.csn-expanded,:host([data-position^="top-"]) .csn-panel.csn-expanded{top:var(--csn-safe-top);right:0;bottom:auto;left:0;height:calc(100vh - var(--csn-safe-top) - var(--csn-safe-bottom));height:calc(100dvh - var(--csn-safe-top) - var(--csn-safe-bottom));max-height:calc(100vh - var(--csn-safe-top) - var(--csn-safe-bottom));max-height:calc(100dvh - var(--csn-safe-top) - var(--csn-safe-bottom));max-width:100vw;max-width:100dvw;border-radius:0;box-shadow:none}}@media(min-width:640px){.csn-panel{inset:auto;right:var(--csn-offset-right, 20px);bottom:var(--csn-offset-bottom, 20px);width:min(480px,calc(100vw - 40px));width:min(480px,calc(100dvw - 40px));height:min(720px,calc(100vh - 40px));height:min(720px,calc(100dvh - 40px));border-radius:22px;box-shadow:0 24px 64px #00000040}.csn-panel.csn-expanded{width:min(880px,calc(100vw - 40px));width:min(880px,calc(100dvw - 40px));height:calc(100vh - 40px);height:calc(100dvh - 40px)}:host([data-position="bottom-left"]) .csn-panel{right:auto;left:var(--csn-offset-left, 20px)}:host([data-position="top-right"]) .csn-panel{bottom:auto;top:var(--csn-offset-top, 20px);height:min(720px,calc(100vh - var(--csn-offset-top, 20px) - 20px));height:min(720px,calc(100dvh - var(--csn-offset-top, 20px) - 20px))}:host([data-position="top-right"]) .csn-panel.csn-expanded{height:calc(100vh - var(--csn-offset-top, 20px) - 20px);height:calc(100dvh - var(--csn-offset-top, 20px) - 20px)}:host([data-position="top-left"]) .csn-panel{bottom:auto;top:var(--csn-offset-top, 20px);right:auto;left:var(--csn-offset-left, 20px);height:min(720px,calc(100vh - var(--csn-offset-top, 20px) - 20px));height:min(720px,calc(100dvh - var(--csn-offset-top, 20px) - 20px))}:host([data-position="top-left"]) .csn-panel.csn-expanded{height:calc(100vh - var(--csn-offset-top, 20px) - 20px);height:calc(100dvh - var(--csn-offset-top, 20px) - 20px)}}.csn-panel.csn-entering{opacity:0;transform:translateY(12px) scale(.95)}:host([data-position^="top-"]) .csn-panel.csn-entering{transform:translateY(-12px) scale(.95)}.csn-header{position:relative;display:flex;align-items:center;gap:12px;padding:18px 20px;background:var(--csn-brand);color:#fff}.csn-avatar{display:grid;flex-shrink:0;place-items:center;width:48px;height:48px;padding:6px;border-radius:999px;background:#fff;color:var(--csn-brand)}.csn-avatar img,.csn-avatar svg{width:100%;height:100%;object-fit:contain}.csn-header-text{min-width:0;flex:1}.csn-header-text h2{margin:0;padding-right:40px;font-size:24px;font-weight:700;line-height:1.2}.csn-header-text p{margin:0;font-size:14px;line-height:1.4;color:#ffffffe6}@media(min-width:640px){.csn-header-text h2{padding-right:64px}.csn-header-text p{font-size:16px}}.csn-header-actions{position:absolute;top:12px;right:12px;display:flex;align-items:center;gap:4px}.csn-icon-btn{padding:4px;border:0;border-radius:6px;background:transparent;color:#ffffffd9;cursor:pointer;transition:background .15s ease,color .15s ease}.csn-icon-btn:hover{background:#ffffff26;color:#fff}@media(max-width:639px){.csn-header-text h2{padding-right:72px}}.csn-scroller{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px}.csn-messages{display:flex;flex-direction:column;gap:10px}.csn-message{max-width:85%;padding:12px 15px;border-radius:14px;font-size:14.5px;line-height:1.45;white-space:pre-line;overflow-wrap:break-word;animation:csn-message-in .2s ease-out}.csn-message-user{align-self:flex-end;background:var(--csn-surface-cream-2)}.csn-message-bot{align-self:flex-start;background:var(--csn-surface-blue)}.csn-message-link{color:var(--csn-brand-dark);text-decoration:underline;overflow-wrap:anywhere}.csn-message-link:hover{color:var(--csn-brand)}.csn-file-link{display:block;margin-top:4px;color:inherit}.csn-message-media-button{display:block;max-width:100%;margin-top:8px;padding:0;border:0;background:transparent;cursor:zoom-in}.csn-message-media-button:focus-visible{outline:2px solid var(--csn-brand);outline-offset:2px;border-radius:10px}.csn-message-media{display:block;max-width:100%;max-height:320px;border-radius:10px}.csn-message-image{width:auto;height:auto;object-fit:contain;cursor:zoom-in}.csn-message-video{width:100%;margin-top:8px;background:#000}.csn-pdf-preview{position:relative;display:flex;flex-direction:column;width:100%;max-width:100%;height:220px;margin-top:8px;overflow:hidden;border:1px solid var(--csn-line);border-radius:10px;background:#ffffffa6}.csn-pdf-preview-frame{flex:1;width:100%;min-height:0;border:0;background:#fff;pointer-events:none}.csn-pdf-preview-open{position:absolute;top:0;right:0;bottom:36px;left:0;padding:0;border:0;background:transparent;cursor:zoom-in}.csn-pdf-preview-open:focus-visible{outline:2px solid var(--csn-brand);outline-offset:-2px}.csn-pdf-preview-name{display:block;flex:none;height:36px;padding:8px 10px;overflow:hidden;border-top:1px solid var(--csn-line);color:inherit;font-size:13px;font-weight:600;line-height:20px;text-decoration:none;text-overflow:ellipsis;white-space:nowrap}.csn-pdf-preview-name:hover{color:var(--csn-brand-dark);text-decoration:underline}.csn-link-preview{display:block;margin-top:8px;overflow:hidden;border:1px solid var(--csn-line);border-radius:10px;background:#ffffffa6;color:inherit;text-decoration:none}.csn-link-preview:hover{border-color:var(--csn-brand)}.csn-link-preview-image{display:block;width:100%;max-height:160px;object-fit:cover}.csn-link-preview-body{display:block;padding:8px 10px}.csn-link-preview-site{display:block;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--csn-ink-muted)}.csn-link-preview-title{display:-webkit-box;margin-top:2px;overflow:hidden;font-size:14px;font-weight:600;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}.csn-link-preview-description{display:-webkit-box;margin-top:2px;overflow:hidden;font-size:13px;line-height:1.4;color:var(--csn-ink-muted);-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}.csn-message small{display:block;margin-top:6px;font-size:12px;color:var(--csn-ink-muted)}@keyframes csn-message-in{0%{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}.csn-typing{display:flex;align-self:flex-start;gap:4px;padding:14px;border-radius:14px;background:var(--csn-surface-blue);animation:csn-message-in .2s ease-out}.csn-typing span{width:7px;height:7px;border-radius:999px;background:var(--csn-ink-muted);animation:csn-typing-dot 1s infinite}.csn-typing span:nth-child(2){animation-delay:.15s}.csn-typing span:nth-child(3){animation-delay:.3s}@keyframes csn-typing-dot{0%,60%,to{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}.csn-step-form{padding:12px;border:1px solid var(--csn-line);border-radius:14px;background:#fff;animation:csn-message-in .2s ease-out}.csn-phone-row{display:flex;overflow:hidden;border:1.5px solid var(--csn-line);border-radius:10px;transition:border-color .15s ease}.csn-phone-row:focus-within{border-color:var(--csn-brand)}.csn-phone-prefix{padding:12px;background:var(--csn-surface-muted);font-size:14px;white-space:nowrap}.csn-step-form input{min-width:0;flex:1;padding:12px;border:0;background:transparent;color:var(--csn-ink);font-size:15px;outline:none}.csn-step-form input::placeholder{color:var(--csn-ink-muted)}@media(pointer:coarse){.csn-step-form input{font-size:16px}}.csn-name-input{width:100%;padding:12px;border:1.5px solid var(--csn-line);border-radius:10px;background:transparent;transition:border-color .15s ease}.csn-name-input:focus{border-color:var(--csn-brand)}.csn-error{margin:6px 0 0;font-size:12.5px;color:var(--csn-brand-red-dark)}.csn-privacy{margin:8px 0 0;font-size:12px;color:var(--csn-ink-muted)}.csn-form-actions{display:flex;gap:8px;margin-top:10px}.csn-btn{flex:1;padding:10px 16px;border:1.5px solid transparent;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;transition:background .15s ease,color .15s ease}.csn-btn-teal{background:var(--csn-brand);color:#fff}.csn-btn-teal:hover{background:var(--csn-brand-dark)}.csn-btn-outline-teal{border-color:var(--csn-brand);background:#fff;color:var(--csn-brand)}.csn-btn-outline-teal:hover{background:var(--csn-surface-blue)}.csn-suggestions{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px}.csn-suggestions[hidden]{display:none}.csn-suggestion{padding:8px 14px;border:1px solid var(--csn-line);border-radius:999px;background:#fff;color:var(--csn-ink);font-size:13.5px;line-height:1.3;cursor:pointer;transition:border-color .15s ease}.csn-suggestion:hover{border-color:var(--csn-brand)}.csn-composer{display:flex;align-items:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--csn-line)}.csn-composer textarea{min-width:0;flex:1;height:46px;padding:11px;border:1.5px solid var(--csn-line);border-radius:12px;background:#fff;color:var(--csn-ink);font:inherit;font-size:14.5px;line-height:20px;resize:none;outline:none;transition:border-color .15s ease}.csn-composer textarea:focus{border-color:var(--csn-brand)}.csn-composer textarea:disabled{background:var(--csn-surface-muted)}.csn-composer textarea::placeholder{color:var(--csn-ink-muted)}@media(pointer:coarse){.csn-composer textarea{font-size:16px}}.csn-send{display:grid;flex-shrink:0;place-items:center;width:46px;height:46px;border:0;border-radius:12px;background:var(--csn-brand);color:#fff;transition:background .15s ease,opacity .15s ease}.csn-send:enabled{cursor:pointer}.csn-send:enabled:hover{background:var(--csn-brand-dark)}.csn-send:disabled{opacity:.4}.csn-lightbox{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:grid;place-items:center;padding:24px;background:#000000e0;opacity:0;transition:opacity .22s ease-out}.csn-lightbox.csn-lightbox-open{opacity:1}.csn-lightbox[hidden]{display:none}.csn-lightbox-image{display:block;max-width:92vw;max-height:92vh;border-radius:10px;object-fit:contain;box-shadow:0 24px 64px #00000073;opacity:0;transform:scale(.96);transition:opacity .22s ease-out,transform .22s ease-out}.csn-lightbox.csn-lightbox-open .csn-lightbox-image,.csn-lightbox.csn-lightbox-open .csn-lightbox-pdf{opacity:1;transform:scale(1)}.csn-lightbox-image[hidden],.csn-lightbox-pdf[hidden]{display:none}.csn-lightbox-pdf{display:block;width:92vw;height:92vh;max-width:92vw;max-height:92vh;border:0;border-radius:10px;background:#fff;box-shadow:0 24px 64px #00000073;opacity:0;transform:scale(.96);transition:opacity .22s ease-out,transform .22s ease-out}.csn-lightbox-close{position:absolute;top:16px;right:16px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:999px;background:#ffffff24;color:#fff;cursor:pointer;transition:background .15s ease}.csn-lightbox-close:hover,.csn-lightbox-close:focus-visible{background:#ffffff47;outline:none}@media(prefers-reduced-motion:reduce){.csn-lightbox,.csn-lightbox-image,.csn-lightbox-pdf{transition:none}}', Ct = 700, Tt = 5e3, Nt = 220, At = {
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  "maximize-2": '<path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />',
  "minimize-2": '<path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" />',
  "send-plane": '<path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />'
};
function w(i, e = 18) {
  return `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${At[i] || ""}</svg>`;
}
const Lt = /\b(?:https?:\/\/|www\.)[^\s<>"'`]+/gi;
function Rt(i) {
  let e = i;
  for (; e; ) {
    const t = e[e.length - 1];
    if (".,!?;:".includes(t)) {
      e = e.slice(0, -1);
      continue;
    }
    if (")]}".includes(t)) {
      const s = { ")": "(", "]": "[", "}": "{" }[t], n = e.split(s).length - 1;
      if (e.split(t).length - 1 > n) {
        e = e.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return e;
}
function Pt(i) {
  try {
    const e = new URL(/^www\./i.test(i) ? `https://${i}` : i);
    return e.protocol !== "http:" && e.protocol !== "https:" || !e.hostname ? null : e.href;
  } catch {
    return null;
  }
}
function D(i) {
  if (!i) return [];
  const e = [];
  for (const t of String(i).matchAll(Lt)) {
    const s = Rt(t[0]), n = s && Pt(s);
    n && e.push({ raw: s, href: n, index: t.index });
  }
  return e;
}
function Ot(i) {
  try {
    return new URL(i).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
const Bt = /* @__PURE__ */ new Set(["jpg", "jpeg", "png", "gif", "webp", "avif", "svg"]), It = /* @__PURE__ */ new Set(["mp4", "webm", "mov", "ogv"]);
function pe(i) {
  if (!i || typeof i != "string") return null;
  try {
    const e = new URL(i, document.baseURI);
    return e.protocol !== "http:" && e.protocol !== "https:" ? null : e.href;
  } catch {
    return null;
  }
}
function de(i) {
  if (!i || typeof i != "string") return "";
  let e = i;
  try {
    e = new URL(i, document.baseURI).pathname;
  } catch {
    e = i.split(/[?#]/)[0];
  }
  const t = /\.([a-z0-9]+)$/i.exec(e.trim());
  return t ? t[1].toLowerCase() : "";
}
function $(i) {
  const e = typeof i == "string" ? { src: i } : i || {}, t = String(
    e.mime || e.mime_type || e.mimeType || e.content_type || e.contentType || e.type || ""
  ).toLowerCase();
  if (t.startsWith("image/")) return "image";
  if (t.startsWith("video/")) return "video";
  if (t.startsWith("application/pdf")) return "pdf";
  const s = de(e.name) || de(e.src || e.url || "");
  return Bt.has(s) ? "image" : It.has(s) ? "video" : s === "pdf" ? "pdf" : null;
}
function ue(i, e) {
  const t = typeof (i == null ? void 0 : i.name) == "string" ? i.name.trim() : "";
  if (t) return t;
  try {
    return decodeURIComponent(new URL(e).pathname.split("/").filter(Boolean).pop() || "Attachment");
  } catch {
    return "Attachment";
  }
}
function N(i) {
  return typeof i == "string" ? i.trim() : "";
}
function Ae(i, e) {
  if (!i || typeof i != "object") return null;
  const t = N(i.title), s = N(i.description), n = N(i.siteName) || Ot(e);
  let r = "";
  const o = N(i.image);
  if (o)
    try {
      const c = new URL(o, e);
      (c.protocol === "http:" || c.protocol === "https:") && (r = c.href);
    } catch {
      r = "";
    }
  return !t && !r ? null : { title: t, description: s, image: r, siteName: n };
}
function qt(i, e) {
  if (typeof DOMParser > "u") return null;
  const t = new DOMParser().parseFromString(i, "text/html"), s = (n) => {
    var r;
    return ((r = t.querySelector(n)) == null ? void 0 : r.getAttribute("content")) || "";
  };
  return Ae(
    {
      title: s('meta[property="og:title"]') || t.title || "",
      description: s('meta[property="og:description"]') || s('meta[name="description"]'),
      image: s('meta[property="og:image"]'),
      siteName: s('meta[property="og:site_name"]')
    },
    e
  );
}
function fe(i) {
  if (typeof i == "number" && Number.isFinite(i)) return `${i}px`;
  if (typeof i == "string") {
    const e = i.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(e) || e === "auto")
      return e;
  }
  return null;
}
const Ut = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4" /><circle cx="12" cy="3" r="1" /><circle cx="9" cy="13" r="1" fill="currentColor" /><circle cx="15" cy="13" r="1" fill="currentColor" /><path d="M9 17h6" /></svg>', Ft = `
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
        <button type="button" class="csn-icon-btn csn-close-btn" aria-label="Close chat" title="Close">${w("x", 20)}</button>
      </div>
    </header>
    <div class="csn-scroller">
      <div class="csn-messages"></div>
    </div>
    <div class="csn-suggestions" hidden></div>
    <form class="csn-composer">
      <textarea rows="1" aria-label="Message"></textarea>
      <button type="submit" class="csn-send" aria-label="Send message">${w("send-plane", 18)}</button>
    </form>
  </section>
  <div class="csn-lightbox" role="dialog" aria-modal="true" aria-label="Image preview" hidden>
    <button type="button" class="csn-lightbox-close" aria-label="Close image preview" title="Close">${w("x", 24)}</button>
    <img class="csn-lightbox-image" alt="" />
    <iframe class="csn-lightbox-pdf" title="PDF preview" hidden></iframe>
  </div>
`;
class Mt {
  constructor(e) {
    this.config = e, this.strings = e.strings || K({}), this.customStrings = { ...e.customStrings || {} }, this.t = re(e.locale, this.strings), this.api = new Re(e), this.socket = new _t(e), this.token = Pe(e.siteKey, e.type), this.step = "greet", this.messages = [], this.suggestions = [...this.t.suggestions], this.showSuggestions = this.config.isSuggestionsShow !== !1, this.typing = !1, this.replying = !1, this.expanded = !1, this.open = !1, this.phone = "", this.phoneError = "", this.name = "", this.firstMessage = "", this.messageId = 0, this.bubbleEls = /* @__PURE__ */ new Map(), this.bubbleSigs = /* @__PURE__ */ new Map(), this.typingEl = null, this.stepFormEl = null, this.stepFormStep = null, this.linkPreviewCache = /* @__PURE__ */ new Map(), this.lightboxReturnFocus = null, this.lightboxClosing = !1, this.lightboxCloseTimer = null, this.lightboxFinishClose = null, this.lightboxSeq = 0, this.onDocumentKeydown = (t) => {
      t.key === "Escape" && this.lightbox && !this.lightbox.hidden && (t.preventDefault(), this.closeLightbox());
    }, this.run = 0, this.sending = Promise.resolve(), this.buildDom();
  }
  // ---------- DOM ----------
  buildDom() {
    this.host = document.createElement("div"), this.host.setAttribute("data-csn-assistant", ""), document.body.appendChild(this.host), this.shadow = this.host.attachShadow({ mode: "open" });
    const e = document.createElement("style");
    e.textContent = St, this.shadow.appendChild(e);
    const t = document.createElement("div");
    for (t.innerHTML = Ft; t.firstChild; ) this.shadow.appendChild(t.firstChild);
    this.bubble = this.shadow.querySelector(".csn-bubble"), this.bubble.innerHTML = `${w("message-circle", 18)}<span></span>`, this.panel = this.shadow.querySelector(".csn-panel"), this.applyTheme(), this.expandBtn = this.shadow.querySelector(".csn-expand-btn"), this.expandBtn.innerHTML = w("maximize-2", 18), this.scroller = this.shadow.querySelector(".csn-scroller"), this.messagesEl = this.shadow.querySelector(".csn-messages"), this.suggestionsEl = this.shadow.querySelector(".csn-suggestions"), this.composerForm = this.shadow.querySelector(".csn-composer"), this.composer = this.shadow.querySelector(".csn-composer textarea"), this.sendBtn = this.shadow.querySelector(".csn-send"), this.lightbox = this.shadow.querySelector(".csn-lightbox"), this.lightboxImage = this.shadow.querySelector(".csn-lightbox-image"), this.lightboxPdf = this.shadow.querySelector(".csn-lightbox-pdf"), this.lightboxCloseBtn = this.shadow.querySelector(".csn-lightbox-close"), this.lightbox.addEventListener("click", (s) => {
      s.target === this.lightbox && this.closeLightbox();
    }), this.lightboxCloseBtn.addEventListener("click", () => this.closeLightbox()), this.lightbox.addEventListener("transitionend", (s) => {
      var n;
      s.target === this.lightbox && s.propertyName === "opacity" && ((n = this.lightboxFinishClose) == null || n.call(this));
    }), document.addEventListener("keydown", this.onDocumentKeydown), this.bubble.addEventListener("click", () => this.openChat()), this.shadow.querySelector(".csn-close-btn").addEventListener("click", () => this.closeChat()), this.expandBtn.addEventListener("click", () => this.toggleExpanded()), this.composerForm.addEventListener("submit", (s) => {
      s.preventDefault(), this.send();
    }), this.composer.addEventListener("input", () => this.updateComposer()), this.composer.addEventListener("keydown", (s) => this.onComposerKey(s)), this.updateComposer();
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
    this.expanded = !this.expanded, this.panel.classList.toggle("csn-expanded", this.expanded), this.expandBtn.innerHTML = w(this.expanded ? "minimize-2" : "maximize-2", 18), this.expandBtn.setAttribute("aria-label", this.expanded ? "Collapse chat" : "Expand chat"), this.expandBtn.title = this.expanded ? "Collapse" : "Expand";
  }
  // ---------- rendering ----------
  get locked() {
    return this.step === "phone" || this.step === "name";
  }
  // A message is `text`, optionally followed by a bold `strong` part, a
  // plain `rest`, the `files` sent with it and a muted `note` line.
  pushMessage(e) {
    var t, s;
    this.messages.push({ id: ++this.messageId, ...e }), this.render(), (s = (t = this.config).onMessage) == null || s.call(t, e);
  }
  // What a bubble shows, as a comparable string: if a message's content
  // changes under the same id (the greeting swapping on setLocale()), the
  // bubble's contents are updated in place instead of rebuilt.
  bubbleSig(e) {
    return JSON.stringify([
      e.from,
      e.text || "",
      e.strong || "",
      e.rest || "",
      e.files || [],
      e.note || ""
    ]);
  }
  // Append message text with its links clickable, like WhatsApp /
  // Messenger: text nodes and <a> elements only, never innerHTML.
  appendLinkified(e, t) {
    const s = String(t || "");
    let n = 0;
    for (const { raw: r, href: o, index: c } of D(s)) {
      c > n && e.append(document.createTextNode(s.slice(n, c)));
      const a = document.createElement("a");
      a.className = "csn-message-link", a.href = o, a.target = "_blank", a.rel = "noopener noreferrer", a.textContent = r, e.append(a), n = c + r.length;
    }
    n < s.length && e.append(document.createTextNode(s.slice(n)));
  }
  // The preview metadata for a URL, from the cache when it was already
  // fetched (successfully or not) this session.
  linkPreview(e) {
    return this.linkPreviewCache.has(e) || this.linkPreviewCache.set(e, this.fetchLinkPreview(e).catch(() => null)), this.linkPreviewCache.get(e);
  }
  // Fetch a link's preview metadata. With a host `linkPreviewUrl`
  // endpoint, that endpoint returns the metadata as JSON — the reliable
  // path, since it can read Open Graph tags server-side. Without one,
  // the page itself is fetched and parsed; most sites block that with
  // CORS, which fails silently (no card, the link stays clickable).
  async fetchLinkPreview(e) {
    try {
      const t = this.config.linkPreviewUrl;
      if (t) {
        const n = t.includes("?") ? "&" : "?", r = await fetch(`${t}${n}url=${encodeURIComponent(e)}`, {
          headers: { Accept: "application/json" },
          credentials: "omit",
          referrerPolicy: "no-referrer"
        });
        return r.ok ? Ae(await r.json(), e) : null;
      }
      const s = await fetch(e, {
        headers: { Accept: "text/html" },
        credentials: "omit",
        referrerPolicy: "no-referrer"
      });
      return s.ok ? qt(await s.text(), e) : null;
    } catch {
      return null;
    }
  }
  // The preview card for a link: image, site/domain, title and
  // description — the whole card opens the link in a new tab. Every
  // text goes in with textContent, never innerHTML.
  linkPreviewCard(e, t) {
    const s = document.createElement("a");
    if (s.className = "csn-link-preview", s.href = e, s.target = "_blank", s.rel = "noopener noreferrer", s.dataset.url = e, t.image) {
      const r = document.createElement("img");
      r.className = "csn-link-preview-image", r.src = t.image, r.alt = "", s.append(r);
    }
    const n = document.createElement("span");
    if (n.className = "csn-link-preview-body", t.siteName) {
      const r = document.createElement("span");
      r.className = "csn-link-preview-site", r.textContent = t.siteName, n.append(r);
    }
    if (t.title) {
      const r = document.createElement("span");
      r.className = "csn-link-preview-title", r.textContent = t.title, n.append(r);
    }
    if (t.description) {
      const r = document.createElement("span");
      r.className = "csn-link-preview-description", r.textContent = t.description, n.append(r);
    }
    return s.append(n), s;
  }
  // Show the preview card for a message's first link, once its metadata
  // arrives. Nothing shows while loading; the card is inserted into its
  // own bubble (before the anchor fillBubble left for it), so the rest
  // of the list is never rebuilt. A direct image/video/PDF link is shown
  // inline by fillBubble instead — never both.
  addLinkPreview(e, t, s, n) {
    !n || $(n.href) || this.linkPreview(n.href).then((r) => {
      !r || s.parentNode !== e || e.querySelector(".csn-link-preview") || (e.insertBefore(this.linkPreviewCard(n.href, r), s), this.scrollToBottom());
    }).catch(() => {
    });
  }
  // A PDF shown as a preview box in a bubble: the browser's native
  // viewer (first page, toolbar/panes hidden where the fragment is
  // supported) over a file-name bar. The inline iframe takes no pointer
  // events, so it can never trap the chat's scroll or touch — the
  // transparent button over it opens the full PDF in the lightbox. The
  // name bar is a plain link to the PDF in a new tab, so it still works
  // as a fallback when the inline viewer cannot load.
  pdfPreviewElement(e, t) {
    const s = document.createElement("div");
    s.className = "csn-pdf-preview";
    const n = document.createElement("iframe");
    n.className = "csn-pdf-preview-frame", n.src = `${e}${e.includes("#") ? "&" : "#"}toolbar=0&navpanes=0`, n.title = t, n.loading = "lazy", n.tabIndex = -1, n.setAttribute("aria-hidden", "true"), s.append(n);
    const r = document.createElement("button");
    r.type = "button", r.className = "csn-pdf-preview-open", r.title = t, r.setAttribute("aria-label", `Open PDF preview: ${t}`), r.addEventListener("click", () => this.openLightbox(e, t, r, "pdf")), s.append(r);
    const o = document.createElement("a");
    return o.className = "csn-pdf-preview-name", o.href = e, o.target = "_blank", o.rel = "noopener noreferrer", o.title = t, o.textContent = `📄 ${t}`, s.append(o), s;
  }
  // An image, video or PDF shown inline in a bubble, like WhatsApp /
  // Messenger. An image is a thumbnail button — clicking it opens the
  // full preview (lightbox). A video plays inline with its controls. A
  // PDF shows in a preview box — clicking it opens the full viewer in
  // the lightbox. The src is set as a DOM property and only ever an
  // http(s) address (checked by the caller), never innerHTML.
  mediaElement(e, t, s) {
    if (t === "pdf") return this.pdfPreviewElement(e, s);
    if (t === "video") {
      const o = document.createElement("video");
      return o.className = "csn-message-media csn-message-video", o.controls = !0, o.preload = "metadata", o.playsInline = !0, o.src = e, o.title = s, o.setAttribute("aria-label", s), o.textContent = s, o;
    }
    const n = document.createElement("button");
    n.type = "button", n.className = "csn-message-media-button", n.title = s, n.setAttribute("aria-label", `Open image preview: ${s}`);
    const r = document.createElement("img");
    return r.className = "csn-message-media csn-message-image", r.src = e, r.alt = s, r.title = s, r.loading = "lazy", r.decoding = "async", n.append(r), n.addEventListener("click", () => this.openLightbox(e, s, n)), n;
  }
  // Full image/PDF preview over the chat, inside the Shadow DOM so the
  // host page's CSS cannot break it. A PDF gets the browser's full
  // viewer (no toolbar=0 fragment) so every page can be read and
  // scrolled. Opening/closing never touches the chat panel's state.
  openLightbox(e, t, s, n = "image") {
    const r = pe(e);
    if (!r || !this.lightbox) return;
    this.lightboxReturnFocus = s || this.shadow.activeElement || null, n === "pdf" ? (this.lightboxImage.hidden = !0, this.lightboxImage.removeAttribute("src"), this.lightboxImage.alt = "", this.lightboxPdf.src = r, this.lightboxPdf.title = t || "PDF preview", this.lightboxPdf.hidden = !1, this.lightbox.setAttribute("aria-label", t ? `PDF preview: ${t}` : "PDF preview"), this.lightboxCloseBtn.setAttribute("aria-label", "Close PDF preview")) : (this.lightboxPdf.hidden = !0, this.lightboxPdf.removeAttribute("src"), this.lightboxImage.src = r, this.lightboxImage.alt = t || "", this.lightboxImage.hidden = !1, this.lightbox.setAttribute("aria-label", t ? `Image preview: ${t}` : "Image preview"), this.lightboxCloseBtn.setAttribute("aria-label", "Close image preview")), this.cancelLightboxClose();
    const o = ++this.lightboxSeq;
    this.lightbox.hidden = !1, this.lightboxCloseBtn.focus(), requestAnimationFrame(() => {
      o === this.lightboxSeq && !this.lightbox.hidden && !this.lightboxClosing && this.lightbox.classList.add("csn-lightbox-open");
    });
  }
  // Visitors who ask their system for reduced motion get the preview
  // instantly, with no fade or zoom.
  prefersReducedMotion() {
    var e;
    try {
      return !!((e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches);
    } catch {
      return !1;
    }
  }
  cancelLightboxClose() {
    this.lightboxCloseTimer && clearTimeout(this.lightboxCloseTimer), this.lightboxCloseTimer = null, this.lightboxFinishClose = null, this.lightboxClosing = !1;
  }
  closeLightbox() {
    if (!this.lightbox || this.lightbox.hidden || this.lightboxClosing) return;
    this.lightboxSeq++, this.lightbox.classList.remove("csn-lightbox-open");
    const e = () => {
      this.cancelLightboxClose(), this.lightbox.hidden = !0, this.lightboxImage.removeAttribute("src"), this.lightboxImage.alt = "", this.lightboxPdf.hidden = !0, this.lightboxPdf.removeAttribute("src");
      const t = this.lightboxReturnFocus;
      this.lightboxReturnFocus = null, t != null && t.isConnected && t.focus();
    };
    if (this.prefersReducedMotion()) {
      e();
      return;
    }
    this.lightboxClosing = !0, this.lightboxFinishClose = e, this.lightboxCloseTimer = setTimeout(e, Nt + 60);
  }
  // One attachment sent with a message: an image/video/PDF shows inline,
  // anything else keeps the plain "📎 name" file link. An attachment
  // whose address is not http(s) is skipped rather than rendered.
  attachmentElement(e) {
    const t = pe((e == null ? void 0 : e.src) || (e == null ? void 0 : e.url) || "");
    if (!t) return null;
    const s = ue(e, t), n = $(e);
    if (n) return this.mediaElement(t, n, s);
    const r = document.createElement("a");
    return r.className = "csn-file-link", r.href = t, r.target = "_blank", r.rel = "noopener noreferrer", r.textContent = `📎 ${s}`, r;
  }
  // Fill a bubble with a message's contents. Built with DOM APIs on
  // purpose: a visitor's message (or an operator's) is never parsed as
  // HTML.
  fillBubble(e, t) {
    if (e.className = `csn-message csn-message-${t.from === "user" ? "user" : "bot"}`, e.replaceChildren(), this.appendLinkified(e, t.text || ""), t.strong) {
      const o = document.createElement("strong");
      o.textContent = t.strong, e.append(o);
    }
    t.rest && this.appendLinkified(e, t.rest);
    const s = document.createComment("csn-link-preview");
    e.append(s);
    const n = D(t.text)[0] || D(t.rest)[0], r = n ? $(n.href) : null;
    n && r ? e.insertBefore(
      this.mediaElement(n.href, r, ue(null, n.href)),
      s
    ) : this.addLinkPreview(e, t, s, n);
    for (const o of t.files || []) {
      const c = this.attachmentElement(o);
      c && e.append(c);
    }
    if (t.note) {
      const o = document.createElement("small");
      o.textContent = t.note, e.append(o);
    }
  }
  render() {
    var r, o, c;
    const e = /* @__PURE__ */ new Set();
    for (const a of this.messages)
      a.id === void 0 && (a.id = ++this.messageId), e.add(a.id);
    for (const [a, p] of this.bubbleEls)
      e.has(a) || (p.remove(), this.bubbleEls.delete(a), this.bubbleSigs.delete(a));
    const t = () => {
      var a, p;
      return ((a = this.typingEl) == null ? void 0 : a.parentNode) === this.messagesEl ? this.typingEl : ((p = this.stepFormEl) == null ? void 0 : p.parentNode) === this.messagesEl ? this.stepFormEl : null;
    };
    for (const a of this.messages) {
      let p = this.bubbleEls.get(a.id);
      p ? this.bubbleSigs.get(a.id) !== this.bubbleSig(a) && (this.fillBubble(p, a), this.bubbleSigs.set(a.id, this.bubbleSig(a))) : (p = document.createElement("p"), this.fillBubble(p, a), this.bubbleEls.set(a.id, p), this.bubbleSigs.set(a.id, this.bubbleSig(a)), this.messagesEl.insertBefore(p, t()));
    }
    this.typing || this.replying ? this.typingEl || (this.typingEl = document.createElement("div"), this.typingEl.className = "csn-typing", this.typingEl.append(
      document.createElement("span"),
      document.createElement("span"),
      document.createElement("span")
    ), this.messagesEl.insertBefore(
      this.typingEl,
      ((r = this.stepFormEl) == null ? void 0 : r.parentNode) === this.messagesEl ? this.stepFormEl : null
    )) : this.typingEl && (this.typingEl.remove(), this.typingEl = null);
    const s = !this.typing && (this.step === "phone" || this.step === "name") ? this.step : null;
    s ? this.stepFormEl && this.stepFormStep === s ? this.updateStepForm() : ((c = this.stepFormEl) == null || c.remove(), this.stepFormEl = s === "phone" ? this.phoneForm() : this.nameForm(), this.stepFormStep = s, this.messagesEl.append(this.stepFormEl)) : ((o = this.stepFormEl) == null || o.remove(), this.stepFormEl = null, this.stepFormStep = null);
    const n = this.showSuggestions && this.step === "greet" && !this.typing && this.suggestions.length > 0;
    if (this.suggestionsEl.hidden = !n, n) {
      this.suggestionsEl.replaceChildren();
      for (const a of this.suggestions) {
        const p = document.createElement("button");
        p.type = "button", p.className = "csn-suggestion", p.textContent = a, p.addEventListener("click", () => this.send(a)), this.suggestionsEl.append(p);
      }
    }
    this.updateComposer(), this.scrollToBottom();
  }
  // Refresh the showing phone/name form's texts in place — locale strings
  // and the phone error — without recreating it, so the input keeps its
  // value and focus.
  updateStepForm() {
    const e = this.stepFormEl;
    if (e) {
      if (this.stepFormStep === "phone") {
        const t = e.querySelector("input");
        t.placeholder = this.t.phonePlaceholder, t.setAttribute("aria-label", this.t.phoneAriaLabel), t.value !== this.phone && (t.value = this.phone), this.phoneField = t;
        let s = e.querySelector(".csn-error");
        this.phoneError ? (s || (s = document.createElement("p"), s.className = "csn-error", e.insertBefore(s, e.querySelector(".csn-privacy"))), s.textContent = this.phoneError) : s == null || s.remove(), e.querySelector(".csn-privacy").textContent = this.t.phonePrivacy, e.querySelector(".csn-form-actions button").textContent = this.t.phoneContinue;
      } else if (this.stepFormStep === "name") {
        const t = e.querySelector("input");
        t.placeholder = this.t.namePlaceholder, t.setAttribute("aria-label", this.t.namePlaceholder), t.value !== this.name && (t.value = this.name), this.nameField = t;
        const [s, n] = e.querySelectorAll(".csn-form-actions button");
        s.textContent = this.t.nameSkip, n.textContent = this.t.phoneContinue;
      }
    }
  }
  phoneForm() {
    const e = document.createElement("form");
    e.className = "csn-step-form";
    const t = document.createElement("div");
    t.className = "csn-phone-row";
    const s = document.createElement("span");
    s.className = "csn-phone-prefix", s.textContent = "🇮🇹 +39";
    const n = document.createElement("input");
    if (n.type = "tel", n.inputMode = "tel", n.autocomplete = "tel-national", n.placeholder = this.t.phonePlaceholder, n.setAttribute("aria-label", this.t.phoneAriaLabel), n.value = this.phone, n.addEventListener("input", (a) => this.onPhoneInput(a)), t.append(s, n), e.append(t), this.phoneError) {
      const a = document.createElement("p");
      a.className = "csn-error", a.textContent = this.phoneError, e.append(a);
    }
    const r = document.createElement("p");
    r.className = "csn-privacy", r.textContent = this.t.phonePrivacy, e.append(r);
    const o = document.createElement("div");
    o.className = "csn-form-actions";
    const c = document.createElement("button");
    return c.type = "submit", c.className = "csn-btn csn-btn-teal", c.textContent = this.t.phoneContinue, o.append(c), e.append(o), e.addEventListener("submit", (a) => {
      a.preventDefault(), this.submitPhone();
    }), this.phoneField = n, e;
  }
  nameForm() {
    const e = document.createElement("form");
    e.className = "csn-step-form";
    const t = document.createElement("input");
    t.className = "csn-name-input", t.autocomplete = "given-name", t.placeholder = this.t.namePlaceholder, t.setAttribute("aria-label", this.t.namePlaceholder), t.value = this.name, t.addEventListener("input", (o) => {
      this.name = o.target.value;
    }), e.append(t);
    const s = document.createElement("div");
    s.className = "csn-form-actions";
    const n = document.createElement("button");
    n.type = "button", n.className = "csn-btn csn-btn-outline-teal", n.textContent = this.t.nameSkip, n.addEventListener("click", () => this.submitName(""));
    const r = document.createElement("button");
    return r.type = "submit", r.className = "csn-btn csn-btn-teal", r.textContent = this.t.phoneContinue, s.append(n, r), e.append(s), e.addEventListener("submit", (o) => {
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
    return this.typing = !0, this.render(), new Promise((s) => {
      setTimeout(() => {
        t === this.run && (this.typing = !1, this.pushMessage({ from: "bot", ...e }), s());
      }, Ct);
    });
  }
  // ---------- conversation flow ----------
  // Welcome message, in two parts from the locale's strings only: the
  // title (greetingStrong) is shown bold, the message (greetingRest) as
  // normal text after it — exactly like the original default
  // ("Welcome to CSN Assistant 👋" bold, then "I can help you…" below it).
  // A host changes either part through `config`, per locale.
  // The line break below the title is built in — a host never needs to
  // put `\n` in the title (or at the start of the message) to get it.
  greetingMessage() {
    const e = this.t.greetingStrong, t = this.t.greetingRest.replace(/^\s+/, "");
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
      for (const s of t) this.pushMessage(this.fromApi(s));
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
    this.phone = t.replace(/^(\d{3})(\d{1,3})(\d{0,4}).*/, (s, n, r, o) => `${n} ${r}${o ? ` ${o}` : ""}`), e.target.value = this.phone;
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
    var c;
    const t = e.trim(), s = this.run;
    this.name = t, this.pushMessage({ from: "user", text: t || this.t.skipForNow }), this.typing = !0, this.render();
    try {
      if (this.token = await this.api.signUp({
        phoneNumber: `+39${this.phone.replace(/\D/g, "")}`,
        firstName: t || null
      }), s !== this.run) return;
      ne(this.config.siteKey, this.config.type, this.token);
    } catch (a) {
      if (s !== this.run) return;
      this.typing = !1, this.step = "phone", this.phoneError = ((c = a.data) == null ? void 0 : c.message) ?? a.message ?? this.t.genericError, this.render(), this.focus(this.phoneField);
      return;
    }
    const n = t ? this.t.perfectWithName(t) : this.t.perfectWithoutName, r = `+39 ${this.phone}`, o = this.t.keepWritingNote;
    /service/i.test(this.firstMessage) ? await this.botSay({ text: `${n}${this.t.greetingService}`, note: o }) : /documents/i.test(this.firstMessage) ? await this.botSay({ text: `${n}${this.t.greetingDocuments}`, note: o }) : /operator/i.test(this.firstMessage) ? await this.botSay({ text: `${n}${this.t.greetingOperator}`, strong: r, rest: this.t.greetingOperatorRest, note: o }) : await this.botSay({ text: `${n}${this.t.greetingDefault}`, strong: r, rest: this.t.greetingDefaultRest, note: o }), this.step = "chat", this.render(), this.focus(this.composer);
    try {
      await this.connect(), await this.socket.connected(Tt);
    } catch {
    }
    s === this.run && this.post(this.firstMessage);
  }
  // Sends the visitor's message to the team, once the ones before it have
  // gone, so Helpdesk keeps them in the order written; the reply comes on
  // the socket (onChatEvent).
  post(e) {
    const t = this.run;
    this.replying = !1, this.render(), this.sending = this.sending.then(async () => {
      var s;
      try {
        await this.api.sendMessage(this.token, e);
      } catch (n) {
        if (t !== this.run) return;
        if (n.status === 401) {
          this.signOut(), this.locked ? this.firstMessage = `${this.firstMessage}

${e}` : (this.firstMessage = e, this.askPhone());
          return;
        }
        this.pushMessage({ from: "bot", text: ((s = n.data) == null ? void 0 : s.message) ?? n.message ?? this.t.genericError });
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
    this.token = null, ne(this.config.siteKey, this.config.type, null), this.socket.disconnect();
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
  // Live theme change — visual only: colour, position, offsets, logo —
  // without re-creating the widget or losing the chat. Title, subtitle,
  // bubble text, welcome message and suggestions are language strings,
  // not theme: change them with setConfig() / setLocale(). Any of those
  // fields passed here are ignored silently (no crash).
  setTheme(e = {}) {
    const t = {};
    for (const s of ["color", "position", "top", "bottom", "left", "right", "logo", "avatarUrl"])
      e[s] !== void 0 && (t[s] = e[s]);
    for (const s of ["top", "bottom", "left", "right"])
      t[s] !== void 0 && (t[s] = fe(t[s]));
    t.logo && !t.avatarUrl && (t.avatarUrl = t.logo), t.avatarUrl && (t.logo = t.avatarUrl), this.config.theme = { ...this.config.theme, ...t }, this.applyTheme(), this.render();
  }
  // Show / hide the quick-reply chips live — the list is kept, so turning
  // them back on restores them. The open chat is kept.
  setShowSuggestions(e) {
    this.showSuggestions = e !== !1, this.render();
  }
  // Switch language live — the open chat is kept. Strings, bubble text,
  // quick replies and the greeting swap to the new locale (the greeting
  // swaps when it is still the only message shown).
  setLocale(e) {
    const t = e && this.strings[e] ? e : "en";
    t !== this.config.locale && this.applyLocale(t);
  }
  applyLocale(e) {
    this.config.locale = e, this.t = re(e, this.strings), this.suggestions = [...this.t.suggestions], this.step === "greet" && this.messages.length === 1 && this.messages[0].from === "bot" && (this.messages[0] = { id: this.messages[0].id, from: "bot", ...this.greetingMessage() }), this.applyTheme(), this.render();
  }
  // Merge new language strings live — same merge as init: each locale's
  // new keys go over its current strings, anything not passed is kept.
  // If the current locale got new strings, it is re-applied right away.
  setConfig(e) {
    if (!e || typeof e != "object") return;
    let t = !1;
    for (const [s, n] of Object.entries(e))
      !n || typeof n != "object" || (this.customStrings[s] = { ...this.customStrings[s] || {}, ...n }, s === this.config.locale && (t = !0));
    this.strings = K(this.customStrings), t && this.applyLocale(this.config.locale);
  }
  applyTheme() {
    const e = this.config.theme, t = ["bottom-right", "bottom-left", "top-right", "top-left"].includes(e.position) ? e.position : "bottom-right";
    this.host.setAttribute("data-position", t), this.host.style.setProperty("--csn-brand", e.color);
    for (const n of ["top", "bottom", "left", "right"]) {
      const r = fe(e[n]);
      r ? this.host.style.setProperty(`--csn-offset-${n}`, r) : this.host.style.removeProperty(`--csn-offset-${n}`);
    }
    this.bubble.querySelector("span").textContent = this.t.helpBubble, this.panel.setAttribute("aria-label", this.t.title);
    const s = this.shadow.querySelector(".csn-avatar");
    if (s.replaceChildren(), e.avatarUrl) {
      const n = document.createElement("img");
      n.src = e.avatarUrl, n.alt = "", s.appendChild(n);
    } else
      s.innerHTML = Ut;
    this.shadow.querySelector(".csn-header-text h2").textContent = this.t.title, this.shadow.querySelector(".csn-header-text p").textContent = this.t.subtitle;
  }
  destroy() {
    this.cancelLightboxClose(), document.removeEventListener("keydown", this.onDocumentKeydown), this.socket.disconnect(), this.host.remove();
  }
}
const Dt = "https://helpdesk.test/api";
function $t(i) {
  try {
    return new URL(i).origin;
  } catch {
    return;
  }
}
function A(i) {
  if (typeof i == "number" && Number.isFinite(i)) return `${i}px`;
  if (typeof i == "string") {
    const e = i.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(e) || e === "auto")
      return e;
  }
  return null;
}
function zt(i = {}) {
  var c, a, p, u, m, x, ee, te, se, ie;
  const e = (i.apiUrl || Dt).replace(/\/$/, ""), t = (i.socketUrl || $t(e) || "").replace(/\/$/, ""), s = {
    ...i.messages || {},
    ...i.i18n || {},
    ...i.locales || {},
    ...i.config || {}
  }, n = K(s), r = typeof i.locale == "string" && i.locale ? i.locale : "en", o = i.isSuggestionsShow ?? i.showSuggestions ?? !0;
  return {
    siteKey: i.siteKey || "default",
    type: i.type || "affiliate",
    apiUrl: e,
    socketUrl: t || void 0,
    locale: r,
    strings: n,
    customStrings: s,
    isSuggestionsShow: o,
    // Optional host endpoint for link preview cards: GET
    // `${linkPreviewUrl}?url=<encoded>` returning JSON
    // { title, description, image, siteName }. Without it the widget
    // tries to fetch the linked page itself, which most sites block
    // with CORS — the link stays clickable either way.
    linkPreviewUrl: typeof i.linkPreviewUrl == "string" && i.linkPreviewUrl.trim() ? i.linkPreviewUrl.trim() : null,
    headers: { ...i.headers || {} },
    theme: {
      color: ((c = i.theme) == null ? void 0 : c.color) || "#237697",
      position: ["bottom-right", "bottom-left", "top-right", "top-left"].includes((a = i.theme) == null ? void 0 : a.position) ? i.theme.position : "bottom-right",
      // Distance from the screen edge for the chosen position: top-*
      // positions use `top` (default 24px), bottom-* positions use
      // `bottom` (default 24px); `left` / `right` the same way (16px).
      // The offset for the other side is ignored for that position.
      // A number means pixels, a string is a CSS length ('80px', '5rem').
      top: A((p = i.theme) == null ? void 0 : p.top),
      bottom: A((u = i.theme) == null ? void 0 : u.bottom),
      left: A((m = i.theme) == null ? void 0 : m.left),
      right: A((x = i.theme) == null ? void 0 : x.right),
      // Logo is dynamic per host: `logo` and `avatarUrl` are aliases for
      // the same header image — pass either one, the other follows.
      logo: ((ee = i.theme) == null ? void 0 : ee.logo) || ((te = i.theme) == null ? void 0 : te.avatarUrl) || null,
      avatarUrl: ((se = i.theme) == null ? void 0 : se.avatarUrl) || ((ie = i.theme) == null ? void 0 : ie.logo) || null
      // NOTE: title, subtitle, bubble text, welcome message and
      // suggestions are NOT theme fields. They are language strings and
      // come only from `config` (per locale) — see src/i18n.js. Theme is
      // visual only: colour, position, offsets, logo.
    },
    autoOpen: !!i.autoOpen,
    onReady: i.onReady || null,
    onOpen: i.onOpen || null,
    onClose: i.onClose || null,
    onMessage: i.onMessage || null
  };
}
let h = null;
function Kt(i) {
  const e = () => {
    var t;
    h = new Mt(i), i.autoOpen && h.openChat(), (t = i.onReady) == null || t.call(i, h);
  };
  return document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e, { once: !0 }) : e(), h;
}
const Le = {
  init(i = {}) {
    return i.siteKey || console.warn('[CSN Assistant] init() called without siteKey — using "default". Pass a siteKey so each site keeps its own chat.'), h && h.destroy(), h = null, Kt(zt(i));
  },
  open() {
    h == null || h.openChat();
  },
  close() {
    h == null || h.closeChat();
  },
  toggle() {
    h == null || h.toggleChat();
  },
  destroy() {
    h == null || h.destroy(), h = null;
  },
  setType(i) {
    h == null || h.setType(i);
  },
  setHeaders(i) {
    h == null || h.setHeaders(i);
  },
  setSocketUrl(i) {
    h == null || h.setSocketUrl(i);
  },
  setTheme(i) {
    h == null || h.setTheme(i);
  },
  setShowSuggestions(i) {
    h == null || h.setShowSuggestions(i);
  },
  setLocale(i) {
    h == null || h.setLocale(i);
  },
  setConfig(i) {
    h == null || h.setConfig(i);
  }
};
function Ht() {
  if (typeof document > "u") return;
  const i = document.currentScript;
  if (!i || !i.dataset) return;
  const e = i.dataset;
  if (!["siteKey", "type", "apiUrl", "socketUrl", "locale", "config", "color", "position", "top", "bottom", "left", "right", "avatar", "logo", "isSuggestionsShow", "showSuggestions", "linkPreviewUrl", "autoInit"].some(
    (c) => e[c] !== void 0
  )) return;
  let s = {};
  if (e.headers)
    try {
      s = JSON.parse(e.headers);
    } catch {
      console.warn("[CSN Assistant] data-headers is not valid JSON — ignoring it.");
    }
  let n = {};
  if (e.config)
    try {
      const c = JSON.parse(e.config);
      c && typeof c == "object" && (n = c);
    } catch {
      console.warn("[CSN Assistant] data-config is not valid JSON — ignoring it.");
    }
  const r = e.isSuggestionsShow ?? e.showSuggestions, o = r === void 0 ? void 0 : r !== "false";
  Le.init({
    siteKey: e.siteKey,
    type: e.type,
    apiUrl: e.apiUrl,
    socketUrl: e.socketUrl,
    locale: e.locale,
    config: n,
    isSuggestionsShow: o,
    linkPreviewUrl: e.linkPreviewUrl,
    headers: s,
    theme: {
      color: e.color,
      position: e.position,
      top: e.top,
      bottom: e.bottom,
      left: e.left,
      right: e.right,
      avatarUrl: e.avatar || e.logo,
      logo: e.logo || e.avatar
    },
    autoOpen: e.autoOpen === "true"
  });
}
Ht();
typeof window < "u" && (window.CSNAssistant = Le);
export {
  Le as default
};
//# sourceMappingURL=widget.esm.js.map
