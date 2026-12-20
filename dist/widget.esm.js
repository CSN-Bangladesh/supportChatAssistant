var Is = Object.defineProperty;
var Pt = (n) => {
  throw TypeError(n);
};
var Os = (n, e, t) => e in n ? Is(n, e, { enumerable: !0, configurable: !0, writable: !0, value: t }) : n[e] = t;
var E = (n, e, t) => Os(n, typeof e != "symbol" ? e + "" : e, t), qs = (n, e, t) => e.has(n) || Pt("Cannot " + t);
var Lt = (n, e, t) => e.has(n) ? Pt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(n) : e.set(n, t);
var ie = (n, e, t) => (qs(n, e, "access private method"), t);
function pt() {
  return { async: !1, breaks: !1, extensions: null, gfm: !0, hooks: null, pedantic: !1, renderer: null, silent: !1, tokenizer: null, walkTokens: null };
}
var te = pt();
function Jt(n) {
  te = n;
}
var G = { exec: () => null };
function Y(n) {
  let e = [];
  return (t) => {
    let s = Math.max(0, Math.min(3, t - 1)), i = e[s];
    return i || (i = n(s), e[s] = i), i;
  };
}
function m(n, e = "") {
  let t = typeof n == "string" ? n : n.source, s = { replace: (i, r) => {
    let o = typeof r == "string" ? r : r.source;
    return o = o.replace(v.caret, "$1"), t = t.replace(i, o), s;
  }, getRegex: () => new RegExp(t, e) };
  return s;
}
var Qe = ((n = "") => {
  try {
    return !!new RegExp("(?<=1)(?<!1)" + n);
  } catch {
    return !1;
  }
})(), es = "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)", v = { codeRemoveIndent: /^(?: {0,3}\t| {1,4})/gm, listInterruptsParagraph: /^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^( {1,3})(?:`{3}|~{3})/, beginningSpace: /^[ \t]{1,3}/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, endingSpaceTabChar: /[ \t]$/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, leadingSpaceTab: /^[ \t]+/, multipleSpaceGlobal: /\s+/g, multipleSpaceTabGlobal: /[ \t\r\n]+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, textIndentedContinuation: /^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, blockquoteMarkerWhitespace: /^( {0,3}>)(\t[ \t]*)/gm, blockquoteFenceOpen: /^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/, blockquoteFenceClose: /^ {0,3}(`{3,}|~{3,})[ \t]*$/, blockquoteListItemStart: /^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/, nestedBlockMarker: /^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/, listSetextUnderline: /^ {0,3}(?:=+|-+)[ \t]*$/, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\][ \t]+\S/, listReplaceTask: /^\[[ xX]\][ \t]+/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableHeader: new RegExp(es + "(?:\\n|$)"), tableDelimiter: /[:|]/, tableContent: /[^ \t\r\n]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, numericCharacterReference: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/, numericCharacterReferenceOrAmpersand: /&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (n) => new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: Y((n) => new RegExp(`^ {0,${n}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)), hrRegex: Y((n) => new RegExp(`^ {0,${n}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)), fencesBeginRegex: Y((n) => new RegExp(`^ {0,${n}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)), headingBeginRegex: Y((n) => new RegExp(`^ {0,${n}}#{1,6}(?:[ \\t\\n]|$)`)), pedanticHeadingBeginRegex: Y((n) => new RegExp(`^ {0,${n}}#`)), htmlBeginRegex: Y((n) => new RegExp(`^ {0,${n}}(?:</?(?:${ut})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`, "i")), blockquoteBeginRegex: Y((n) => new RegExp(`^ {0,${n}}>`)), nestedContainerMarkers: /^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/, listTextInterrupt: /^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/ }, zs = /^(?:[ \t]*(?:\n|$))+/, Ms = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, Fs = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/, we = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, Ds = /^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/, ve = / {0,3}#{1,6}(?:[ \t\n]|$)/, dt = / {0,3}(?:[*+-]|\d{1,9}[.)])/, ut = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Ee = m(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag", ut).getRegex(), ts = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/, ss = (n) => m(ts).replace(/bull/g, dt).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, n).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g, "").replace(/html/g, Ee).getRegex(), $t = ss(ve), Nt = m(ts).replace(/bull/g, dt).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, ve).replace(/hr/g, / {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g, Ee).getRegex(), ft = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/, Us = /^[^\n]+/, gt = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/, Hs = m(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", gt).replace("title", /(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(), Ws = m(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g, dt).getRegex(), mt = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, js = m("^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", mt).replace("tag", ut).replace("attribute", /[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(), bt = (n, e = ve) => m(ft).replace("hr", we).replace("heading", e).replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", n).replace("html", Ee).getRegex(), Ks = bt(v.listInterruptsParagraph), ns = / {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/, Vs = bt(ns), Bt = / {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/, is = (n) => m(/^(first)(?:next)*/).replace("first", m(Bt).replace("blank", /[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next", m(Bt).replace("blank", /[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g, n).getRegex(), Zs = is(Vs), xt = { blockquote: Zs, code: Ms, def: Hs, fences: Fs, heading: Ds, hr: we, html: js, lheading: $t, lheadingAfterDef: m($t).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), list: Ws, newline: zs, paragraph: Ks, table: G, text: Us }, Ys = m(es + "(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", we).replace("heading", ve).replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", " {0,3}(?:[*+-]|0{0,8}1[.)])[ \\t]").replace("html", Ee).getRegex(), Xs = { ...xt, lheading: Nt, lheadingAfterDef: m(Nt).replace("(?: {4}| {0,3}\\t)|", "").getRegex(), table: Ys, paragraph: m(ft).replace("hr", we).replace("heading", ve).replace("|lheading", "").replace("table", v.tableHeader).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list", v.listInterruptsParagraph).replace("html", Ee).getRegex() }, rs = / {0,3}#{1,6}(?:\s|$)/, Gs = ss(rs), Qs = { ...xt, blockquote: is(bt(ns, rs)), html: m(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment", mt).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: G, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: m(ft).replace("hr", we).replace("heading", ` *#{1,6} *[^
<<<<<<< HEAD
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").replace("lheading", Gs).getRegex() }, Js = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, en = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, os = /^( {2,}|\\)\n(?!\s*$)[ \t]*/, tn = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, F = /[\p{P}\p{S}]/u, ae = /[\s\p{P}\p{S}]/u, le = /[^\s\p{P}\p{S}]/u, sn = m(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, ae).getRegex(), nn = /[\p{Pi}\p{Ps}"']/u, as = /(?!~)[\p{P}\p{S}]/u, rn = /(?!~)[\s\p{P}\p{S}]/u, on = /(?:[^\s\p{P}\p{S}]|~)/u, an = m(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Qe ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), ls = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, ln = m(ls, "u").replace(/punct/g, F).getRegex(), cn = m(ls, "u").replace(/punct/g, as).getRegex(), hn = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, pn = m(hn, "u").replace(/openQuote/g, nn).replace(/punct/g, F).getRegex(), cs = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", dn = m(cs, "gu").replace(/notPunctSpace/g, le).replace(/punctSpace/g, ae).replace(/punct/g, F).getRegex(), un = m(cs, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${le.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, on).replace(/punctSpace/g, rn).replace(/punct/g, as).getRegex(), fn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", gn = m(fn, "gu").replace(/notPunctSpace/g, le).replace(/punctSpace/g, ae).replace(/punct/g, F).getRegex(), mn = m("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, le).replace(/punctSpace/g, ae).replace(/punct/g, F).getRegex(), bn = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", xn = m(bn, "gu").replace(/notPunctSpace/g, le).replace(/punctSpace/g, ae).replace(/punct/g, F).getRegex(), kn = m(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, F).getRegex(), yn = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", wn = m(yn, "gu").replace(/notPunctSpace/g, le).replace(/punctSpace/g, ae).replace(/punct/g, F).getRegex(), vn = m(/\\(punct)/, "gu").replace(/punct/g, F).getRegex(), En = m(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, F).getRegex(), Sn = m(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), _n = m(mt).replace("(?:-->|$)", "-->").getRegex(), Cn = m("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", _n).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), hs = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, ze = m(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", hs).getRegex(), De = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/, An = m(/\((?:char)*\)/).replace("char", De).getRegex(), Tn = m(/\((?:char|p1)*\)/).replace("char", De).replace("p1", An).getRegex(), Rn = m(/\((?:char|p2)*\)/).replace("char", De).replace("p2", Tn).getRegex(), Pn = m(/(?!<)(?:char|p3)+/).replace("char", De).replace("p3", Rn).getRegex(), Ln = m(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", ze).replace("href", m(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", Pn).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(), $n = m(/^!?\[(label)\]\[(ref)\]/).replace("label", ze).replace("ref", gt).getRegex(), Nn = m(/^!?\[(ref)\](?:\[\])?/).replace("ref", gt).getRegex(), It = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, Bn = m(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", hs).getRegex(), In = m("reflink|nolink(?!\\()", "g").replace("reflink", m(/^!?\[(label)\]\[(ref)\]/).replace("label", Bn).replace("ref", It).getRegex()).replace("nolink", m(/^!?\[(ref)\](?:\[\])?/).replace("ref", It).getRegex()).getRegex(), Ot = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, On = /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/, qn = m(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, On).getRegex(), kt = { _backpedal: G, anyPunctuation: vn, anyPunctuationOutsideCode: En, autolink: Sn, blockSkip: an, br: os, code: en, del: G, delLDelim: G, delRDelim: G, emStrongLDelim: ln, emStrongRDelimAst: dn, emStrongRDelimUnd: mn, escape: Js, link: Ln, nolink: Nn, punctuation: sn, reflink: $n, reflinkSearch: In, tag: Cn, text: tn, url: G }, zn = { ...kt, emStrongLDelim: pn, emStrongRDelimAst: gn, emStrongRDelimUnd: xn, link: m(/^!?\[(label)\]\((.*?)\)/).replace("label", ze).getRegex(), reflink: m(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ze).getRegex() }, Je = { ...kt, emStrongRDelimAst: un, emStrongLDelim: cn, delLDelim: kn, delRDelim: wn, url: m(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", qn).replace("protocol", Ot).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: m(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart", Qe ? "(?<![a-zA-Z])" : "").replace("protocol", Ot).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", Qe ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex() }, Mn = { ...Je, br: m(os).replace("{2,}", "*").getRegex(), text: m(Je.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, Ce = { normal: xt, gfm: Xs, pedantic: Qs }, fe = { normal: kt, gfm: Je, breaks: Mn, pedantic: zn }, Fn = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, qt = (n) => Fn[n];
=======
]`).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").replace("lheading", Gs).getRegex() }, Js = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, en = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, os = /^( {2,}|\\)\n(?!\s*$)[ \t]*/, tn = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, F = /[\p{P}\p{S}]/u, le = /[\s\p{P}\p{S}]/u, ce = /[^\s\p{P}\p{S}]/u, sn = m(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, le).getRegex(), nn = /[\p{Pi}\p{Ps}"']/u, as = /(?!~)[\p{P}\p{S}]/u, rn = /(?!~)[\s\p{P}\p{S}]/u, on = /(?:[^\s\p{P}\p{S}]|~)/u, an = m(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Qe ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), ls = /^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/, ln = m(ls, "u").replace(/punct/g, F).getRegex(), cn = m(ls, "u").replace(/punct/g, as).getRegex(), hn = /^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/, pn = m(hn, "u").replace(/openQuote/g, nn).replace(/punct/g, F).getRegex(), cs = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", dn = m(cs, "gu").replace(/notPunctSpace/g, ce).replace(/punctSpace/g, le).replace(/punct/g, F).getRegex(), un = m(cs, "gu").replace(/\(\?=\[\\s\]\|\$\)/g, "(?=~*(?:[\\s]|$))").replace(/\(\?=punctSpace\|\$\)/g, "(?=~*(?:punctSpace|$))").replace(/\(\?=notPunctSpace\)/g, `(?=~*${ce.source})`).replace(/\(\?=punct\)/g, "(?=~*punct)").replace(/notPunctSpace/g, on).replace(/punctSpace/g, rn).replace(/punct/g, as).getRegex(), fn = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)", gn = m(fn, "gu").replace(/notPunctSpace/g, ce).replace(/punctSpace/g, le).replace(/punct/g, F).getRegex(), mn = m("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, ce).replace(/punctSpace/g, le).replace(/punct/g, F).getRegex(), bn = "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)", xn = m(bn, "gu").replace(/notPunctSpace/g, ce).replace(/punctSpace/g, le).replace(/punct/g, F).getRegex(), kn = m(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, F).getRegex(), yn = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", wn = m(yn, "gu").replace(/notPunctSpace/g, ce).replace(/punctSpace/g, le).replace(/punct/g, F).getRegex(), vn = m(/\\(punct)/, "gu").replace(/punct/g, F).getRegex(), En = m(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/, "gu").replace(/punct/g, F).getRegex(), Sn = m(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), _n = m(mt).replace("(?:-->|$)", "-->").getRegex(), Cn = m("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", _n).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), hs = /\[(?:\\[\s\S]|[^\[\]\\])*\]/, ze = m(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets", hs).getRegex(), De = /\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/, An = m(/\((?:char)*\)/).replace("char", De).getRegex(), Tn = m(/\((?:char|p1)*\)/).replace("char", De).replace("p1", An).getRegex(), Rn = m(/\((?:char|p2)*\)/).replace("char", De).replace("p2", Tn).getRegex(), Pn = m(/(?!<)(?:char|p3)+/).replace("char", De).replace("p3", Rn).getRegex(), Ln = m(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label", ze).replace("href", m(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref", Pn).getRegex()).replace("title", /"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(), $n = m(/^!?\[(label)\]\[(ref)\]/).replace("label", ze).replace("ref", gt).getRegex(), Nn = m(/^!?\[(ref)\](?:\[\])?/).replace("ref", gt).getRegex(), It = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/, Bn = m(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets", hs).getRegex(), In = m("reflink|nolink(?!\\()", "g").replace("reflink", m(/^!?\[(label)\]\[(ref)\]/).replace("label", Bn).replace("ref", It).getRegex()).replace("nolink", m(/^!?\[(ref)\](?:\[\])?/).replace("ref", It).getRegex()).getRegex(), Ot = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, On = /[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/, qn = m(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g, On).getRegex(), kt = { _backpedal: G, anyPunctuation: vn, anyPunctuationOutsideCode: En, autolink: Sn, blockSkip: an, br: os, code: en, del: G, delLDelim: G, delRDelim: G, emStrongLDelim: ln, emStrongRDelimAst: dn, emStrongRDelimUnd: mn, escape: Js, link: Ln, nolink: Nn, punctuation: sn, reflink: $n, reflinkSearch: In, tag: Cn, text: tn, url: G }, zn = { ...kt, emStrongLDelim: pn, emStrongRDelimAst: gn, emStrongRDelimUnd: xn, link: m(/^!?\[(label)\]\((.*?)\)/).replace("label", ze).getRegex(), reflink: m(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", ze).getRegex() }, Je = { ...kt, emStrongRDelimAst: un, emStrongLDelim: cn, delLDelim: kn, delRDelim: wn, url: m(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol", qn).replace("protocol", Ot).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: m(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocolStart", Qe ? "(?<![a-zA-Z])" : "").replace("protocol", Ot).replace(/emailProtocol/g, /(?:mailto|xmpp):/).replace("wwwStart", Qe ? "(?<![^\\s*_~(])www\\." : "www\\.").getRegex() }, Mn = { ...Je, br: m(os).replace("{2,}", "*").getRegex(), text: m(Je.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, Ce = { normal: xt, gfm: Xs, pedantic: Qs }, ge = { normal: kt, gfm: Je, breaks: Mn, pedantic: zn }, Fn = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, qt = (n) => Fn[n];
>>>>>>> 47c57fa59e05bec62d0d447d48053871b77b7947
function R(n, e) {
  if (e) {
    if (v.escapeTest.test(n)) return n.replace(v.escapeReplace, qt);
  } else if (v.escapeTestNoEncode.test(n)) return n.replace(v.escapeReplaceNoEncode, qt);
  return n;
}
function Dn(n) {
  return v.numericCharacterReference.test(n) ? n.replace(v.numericCharacterReferenceOrAmpersand, (e, t, s) => {
    if (t === void 0 && s === void 0) return "&amp;";
    let i = t === void 0 ? Number.parseInt(s, 16) : Number.parseInt(t, 10);
    return i === 0 || i > 1114111 || i >= 55296 && i <= 57343 ? "�" : i === 38 ? "&amp;" : String.fromCodePoint(i);
  }) : n;
}
function zt(n) {
  try {
    n = encodeURI(n).replace(v.percentDecode, "%");
  } catch {
    return null;
  }
  return n;
}
function Ke(n, e) {
  let t = n.replace(v.findPipe, (r, o, a) => {
    let l = !1, p = o;
    for (; --p >= 0 && a[p] === "\\"; ) l = !l;
    return l ? "|" : " |";
  }), s = t.split(v.splitPipe), i = 0;
  if (v.tableContent.test(s[0]) || s.shift(), s.length > 0 && !v.tableContent.test(s[s.length - 1]) && s.pop(), e) if (s.length > e) s.splice(e);
  else for (; s.length < e; ) s.push("");
  for (; i < s.length; i++) {
    let r = s[i], o = r.search(v.tableContent);
    if (o === -1) {
      s[i] = "";
      continue;
    }
    let a = r.length;
    for (; !v.tableContent.test(r[a - 1]); ) a--;
    s[i] = r.slice(o, a).replace(v.slashPipe, "|");
  }
  return s;
}
function j(n, e, t) {
  let s = n.length;
  if (s === 0) return "";
  let i = 0;
  for (; i < s && n.charAt(s - i - 1) === e; )
    i++;
  return n.slice(0, s - i);
}
function Mt(n) {
  let e = n.split(`
`), t = e.length - 1;
  for (; t >= 0 && v.blankLine.test(e[t]); ) t--;
  return e.length - t <= 2 ? n : e.slice(0, t + 1).join(`
`);
}
function Me(n, e = !1) {
  let t = e ? v.multipleSpaceGlobal : v.multipleSpaceTabGlobal;
  return n.trim().replace(t, " ").toLowerCase().toUpperCase().toLowerCase();
}
function Ft(n, e) {
  if (n.indexOf(e[0]) === -1 && n.indexOf(e[1]) === -1) return -1;
  let t = 0;
  for (let s = 0; s < n.length; s++) if (n[s] === "\\") s++;
  else if (n[s] === e[0]) t++;
  else if (n[s] === e[1] && (t--, t < 0)) return s;
  return t > 0 ? -2 : -1;
}
var ae = /* @__PURE__ */ new WeakMap();
function yt(n) {
  let e = { "*": -1, _: -1 }, t = -1, s = n.length;
  for (let i = 0; i < s; i++) {
    let r = n[i];
    if (r !== "*" && r !== "_" && r !== "~") continue;
    let o = i === 0 ? `
` : n[i - 1], a = i + 1;
    for (; a < s && n[a] === r; ) a++;
    o !== " " && o !== "	" && o !== `
` && o !== "\r" && o !== "\f" && (r === "~" ? t = i : e[r] = i), i = a - 1;
  }
  return { maskedSrc: n, lastPossibleEmStrongCloserIndex: e, lastPossibleDelCloserIndex: t };
}
function Un(n, e) {
  let t = yt(e), s = ae.get(n);
  s ? s.push(t) : ae.set(n, [t]);
}
function Hn(n) {
  let e = ae.get(n);
  e && (e.pop(), e.length === 0 && ae.delete(n));
}
function ps(n, e, t) {
  var i;
  let s = (i = ae.get(n)) == null ? void 0 : i.at(-1);
  return s && s.maskedSrc === e ? s.lastPossibleEmStrongCloserIndex[t] : yt(e).lastPossibleEmStrongCloserIndex[t];
}
function ds(n, e) {
  var s;
  let t = (s = ae.get(n)) == null ? void 0 : s.at(-1);
  return t && t.maskedSrc === e ? t.lastPossibleDelCloserIndex : yt(e).lastPossibleDelCloserIndex;
}
function me(n, e = 0) {
  let t = e, s = "";
  for (let i of n) if (i === "	") {
    let r = 4 - t % 4;
    s += " ".repeat(r), t += r;
  } else s += i, t++;
  return s;
}
function Wn(n) {
  let e, t = !1;
  return n.map((s) => {
    var p, c;
    if (t) return s;
    let { depth: i, expanded: r, keptIndent: o, content: a } = jn(s, (e == null ? void 0 : e.depth) ?? 1 / 0);
    if ((e == null ? void 0 : e.depth) !== i && (e = void 0), e) {
      let h = (p = v.blockquoteFenceClose.exec(a)) == null ? void 0 : p[1];
      return !h || h[0] !== e.marker[0] || h.length < e.marker.length ? o : (e = void 0, r);
    }
    if (t = v.blockquoteListItemStart.test(a), t) return s;
    let l = (c = v.blockquoteFenceOpen.exec(a)) == null ? void 0 : c[1];
    return l && (e = { marker: l, depth: i }), r;
  }).join(`
`);
}
function jn(n, e) {
  let t = 0, s = 0, i = 0, r = 0, o = "";
  for (; i < e; ) {
    let c = t, h = s;
    for (; n[c] === " " || n[c] === "	"; ) h += Dt(n[c], h), c++;
    if (n[c] !== ">" || h - r > 3) break;
    o += " ".repeat(h - s) + ">", i++, t = c + 1, s = h + 1, r = n[t] === " " || n[t] === "	" ? s + 1 : s;
  }
  if (i === 0) return { depth: i, expanded: n, keptIndent: n, content: n };
  let a = "", l = "";
  for (; (n[t] === " " || n[t] === "	") && s < r + 4; ) {
    let c = Dt(n[t], s);
    a += " ".repeat(c), l += s < r && c > 1 ? " ".repeat(c) : n[t], s += c, t++;
  }
  let p = n.slice(t);
  return { depth: i, expanded: o + a + p, keptIndent: o + l + p, content: " ".repeat(Math.max(0, s - r)) + p };
}
function Dt(n, e) {
  return n === "	" ? 4 - e % 4 : 1;
}
function Kn(n, e) {
  let t = "";
  for (let s = 0; s < n.length; s++) {
    if (n[s] === "`") {
      let i = e.inline.code.exec(n.slice(s));
      if (i) {
        t += i[0], s += i[0].length - 1;
        continue;
      }
    }
    if (n[s] === "\\" && (n[s + 1] === "[" || n[s + 1] === "]")) {
      t += n[s + 1], s++;
      continue;
    }
    t += n[s];
  }
  return t;
}
function Ut(n, e, t, s, i) {
  let r = e.href, o = e.title || null, a = Kn(n[1], i), l = n[0].charAt(0) === "!", p = s.state.inLink, c = s.state.linkEmitted, h = s.state.inRawBlock;
  s.state.inLink = !0, s.state.linkEmitted = !1;
  let f = s.inlineTokens(a), d = s.state.linkEmitted;
  if (s.state.linkEmitted = c, s.state.inLink = p, !l) {
    if (d) {
      s.state.inRawBlock = h;
      return;
    }
    s.state.linkEmitted = !0;
  }
  return { type: l ? "image" : "link", raw: t, href: r, title: o, text: a, tokens: f };
}
function Vn(n, e, t, s) {
  let i = n.match(t.other.indentCodeCompensation);
  if (i === null) return e;
  let r = i[1].length;
  return e.split(`
`).map((o) => {
    let a = o.match(t.other.beginningSpace);
    if (a === null) return o;
    let [l] = a, p = l.indexOf("	");
    if (p !== -1 && p < r) {
      if (s) return " ".repeat(4 - r) + o.slice(p + 1);
      if (n[r] === "~") return o;
    }
    return o.slice(Math.min(l.length, r));
  }).join(`
`);
}
function Ht(n, e, t) {
  let s = n, i;
  for (; !e.test(s) && (i = t.other.nestedBlockMarker.exec(s)); ) s = s.slice(i[0].length);
  return s;
}
function Wt(n, e, t, s) {
  if (!e.includes("<")) return !1;
  for (let i = 0; i < e.length; i++) {
    if (e[i] === "\\") {
      i++;
      continue;
    }
    if (e[i] === "`") {
      let a = s.inline.code.exec(e.slice(i));
      if (a) {
        i += a[0].length - 1;
        continue;
      }
    }
    if (e[i] !== "<") continue;
    let r = n.slice(t + i), o = s.inline.tag.exec(r) || s.inline.autolink.exec(r);
    if (o) {
      if (o[0].length > e.length - i) return !0;
      i += o[0].length - 1;
    }
  }
  return !1;
}
var Q = class {
  constructor(n) {
    E(this, "options");
    E(this, "rules");
    E(this, "lexer");
    this.options = n || te;
  }
  space(n) {
    let e = this.rules.block.newline.exec(n);
    if (e && e[0].length > 0) return { type: "space", raw: e[0] };
  }
  code(n) {
    var t, s;
    if (!this.options.pedantic && ((s = (t = this.lexer) == null ? void 0 : t.state.lastToken) == null ? void 0 : s.type) === "def") return;
    let e = this.rules.block.code.exec(n);
    if (e) {
      let i = this.options.pedantic ? e[0] : Mt(e[0]), r = i.replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: i, codeBlockStyle: "indented", text: r };
    }
  }
  fences(n) {
    let e = this.rules.block.fences.exec(n);
    if (e) {
      let t = e[0], s = Vn(t, e[3] || "", this.rules, this.lexer.state.top && !this.lexer.state.inBlockquote);
      e[3] !== void 0 && (s === "" || s.endsWith(`
`)) && (s += `
`);
      let i = e[2];
      if (i) {
        let r = 0, o = i.length;
        for (; r < o && (i[r] === " " || i[r] === "	"); ) r++;
        for (; o > r && (i[o - 1] === " " || i[o - 1] === "	"); ) o--;
        i = i.slice(r, o).replace(this.rules.inline.anyPunctuation, "$1");
      }
      return { type: "code", raw: t, lang: i, text: s };
    }
  }
  heading(n) {
    let e = this.rules.block.heading.exec(n);
    if (e) {
      let t = e[2].trim();
      if (this.rules.other.endingHash.test(t)) {
        let s = j(t, "#");
        (this.options.pedantic || !s || this.rules.other.endingSpaceTabChar.test(s)) && (t = s.trim());
      }
      return { type: "heading", raw: j(e[0], `
`), depth: e[1].length, text: t, tokens: this.lexer.inline(t) };
    }
  }
  hr(n) {
    let e = this.rules.block.hr.exec(n);
    if (e) return { type: "hr", raw: j(e[0], `
`) };
  }
  blockquote(n) {
    let e = this.rules.block.blockquote.exec(n);
    if (e) {
      let t = j(e[0], `
`).split(`
`), s = "", i = "", r = [];
      for (; t.length > 0; ) {
        let o = !1, a = [], l;
        for (l = 0; l < t.length; l++) if (this.rules.other.blockquoteStart.test(t[l])) a.push(t[l]), o = !0;
        else if (!o) a.push(t[l]);
        else break;
        t = t.slice(l);
        let p = a.join(`
<<<<<<< HEAD
`), c = (this.lexer.state.top && !this.lexer.state.inBlockquote && p.includes("	") ? Wn(a) : p).replace(this.rules.other.blockquoteMarkerWhitespace, (C, k, w) => w.startsWith(" ") ? k + " " + w.slice(1) : k + ge(w, k.length)).replace(this.rules.other.blockquoteSetextReplace, `
=======
`), c = (this.lexer.state.top && !this.lexer.state.inBlockquote && p.includes("	") ? Wn(a) : p).replace(this.rules.other.blockquoteMarkerWhitespace, (C, k, w) => w.startsWith(" ") ? k + " " + w.slice(1) : k + me(w, k.length)).replace(this.rules.other.blockquoteSetextReplace, `
>>>>>>> 47c57fa59e05bec62d0d447d48053871b77b7947
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${p}` : p, i = i ? `${i}
${c}` : c;
        let h = this.lexer.state.top, f = this.lexer.state.inBlockquote, d = this.lexer.state.lastToken;
        if (this.lexer.state.top = !0, this.lexer.state.inBlockquote = !0, this.lexer.blockTokens(c, r, !0), this.lexer.state.top = h, this.lexer.state.inBlockquote = f, t.length === 0) break;
        let u = r.length - 1;
        for (; !this.options.pedantic && u >= 0 && r[u].type === "space"; ) u--;
        let g = r[u], x = r.slice(u + 1).map((C) => C.raw).join("");
        if ((g == null ? void 0 : g.type) === "code" || (g == null ? void 0 : g.type) === "heading" || (g == null ? void 0 : g.type) === "hr" || (g == null ? void 0 : g.type) === "html" || (g == null ? void 0 : g.type) === "table") break;
        if ((g == null ? void 0 : g.type) === "blockquote") {
          let C = g, k = t.join(`
`), w = C.raw + x + `
` + k.replace(this.rules.other.blockquoteSetextReplace2, "");
          this.lexer.state.inBlockquote = !0, this.lexer.state.lastToken = r[u - 1];
          let P = this.blockquote(w);
          this.lexer.state.inBlockquote = f, this.lexer.state.lastToken = d, r.splice(u, r.length - u, P);
          let S = w.substring(P.raw.length).replace(/^\n/, ""), q = S ? S.split(`
`).length : 0, D = q ? t.slice(0, -q) : t;
          if (D.length > 0 && (s = `${s}
${D.join(`
`)}`), i = i.substring(0, i.length - x.length - C.text.length) + P.text, t = t.slice(D.length), t.length > 0 && this.rules.other.blockquoteStart.test(t[0])) continue;
          break;
        } else if ((g == null ? void 0 : g.type) === "list") {
          let C = g, k = C.raw + x + `
` + t.join(`
`);
          this.lexer.state.inBlockquote = !0, this.lexer.state.lastToken = r[u - 1];
          let w = this.list(k);
          this.lexer.state.top = h, this.lexer.state.inBlockquote = f, this.lexer.state.lastToken = d, r.splice(u, r.length - u, w);
          let P = C.raw.length + x.length, S = w.raw.length > P ? k.slice(P + 1, w.raw.length).split(`
`).length : 0;
          if (S > 0) {
            let q = t.slice(0, S).join(`
`);
            s = `${s}
${q}`, i = `${i}
${q}`;
          }
          if (t = t.slice(S), t.length > 0 && !this.rules.other.blockquoteStart.test(t[0])) break;
          continue;
        }
      }
      return { type: "blockquote", raw: s, tokens: r, text: i };
    }
  }
  list(n) {
    var t;
    let e = this.rules.block.list.exec(n);
    if (e) {
      if (!this.options.pedantic && ((t = this.lexer.state.lastToken) == null ? void 0 : t.type) === "text" && !this.rules.other.listInterruptsParagraph.test(n)) return;
      let s = n, i = () => s.length - n.length, r = e[1].trim(), o = r.length > 1, a = { type: "list", raw: "", ordered: o, start: o ? +r.slice(0, -1) : "", loose: !1, items: [] };
      r = o ? `\\d{1,9}\\${r.slice(-1)}` : `\\${r}`, this.options.pedantic && (r = o ? r : "[*+-]");
      let l = this.rules.other.listItemRegex(r), p = !1;
      for (; n; ) {
        let d = !1, u = "";
        if (!(e = l.exec(n)) || this.rules.block.hr.test(n)) break;
        let g = i();
        n = n.substring(e[0].length);
        let x = e[2].split(`
`, 1)[0], C = e[1].length, k = this.options.pedantic ? me(x, C) : x.replace(this.rules.other.leadingSpaceTab, (D) => me(D, C)), w = n.split(`
`, 1)[0], P = !k.trim(), S = 0;
        if (this.options.pedantic ? (S = 2, u = k.trimStart()) : P ? S = C + 1 : (S = k.search(this.rules.other.nonSpaceChar), S = S > 4 ? 1 : S, u = k.slice(S), k = u, S += C), P && this.rules.other.blankLine.test(w) && (n = n.substring(w.length + 1), d = !0), !d) {
          let D = this.rules.other.nextBulletRegex(S), se = this.rules.other.hrRegex(S), Z = this.rules.other.fencesBeginRegex(S), pe = this.options.pedantic ? this.rules.other.pedanticHeadingBeginRegex(S) : this.rules.other.headingBeginRegex(S), de = this.rules.other.htmlBeginRegex(S), Bs = this.rules.other.blockquoteBeginRegex(S), Se = !1, K = this.options.pedantic ? -2 : -1, At = 0, _e = 0;
          for (; n; ) {
            let Tt = n.split(`
`, 1)[0], U;
            if (w = Tt, this.options.pedantic ? (w = w.replace(this.rules.other.listReplaceNesting, "  "), U = w) : U = w.replace(this.rules.other.leadingSpaceTab, (H) => me(H)), Z.test(w) || pe.test(w) || de.test(w) || Bs.test(w) || D.test(w) || se.test(w)) break;
            if (U.search(this.rules.other.nonSpaceChar) >= S || !w.trim()) u += `
` + U.slice(S), Se = !1;
            else {
              if (P) break;
              if (K > -2 && _e <= u.length) {
                for (let T of u.slice(_e).split(`
`)) {
                  let ne = T.search(this.rules.other.nonSpaceChar);
                  if (K >= 0 && ne >= 0 && (ne >= K + 4 || !this.rules.other.listTextInterrupt.test(T.slice(ne)))) continue;
                  K = -1;
<<<<<<< HEAD
                  let W = T.includes("	") ? T : Ht(T, se, this.rules), ue = W.search(this.rules.other.nonSpaceChar);
                  if (ue < 0 || ue > 3) continue;
                  let je = W.slice(ue);
=======
                  let W = T.includes("	") ? T : Ht(T, se, this.rules), fe = W.search(this.rules.other.nonSpaceChar);
                  if (fe < 0 || fe > 3) continue;
                  let je = W.slice(fe);
>>>>>>> 47c57fa59e05bec62d0d447d48053871b77b7947
                  if (!this.rules.other.listTextInterrupt.test(je)) K = T.length - je.length, At = W === T ? K + 4 : 0;
                  else if ("`~<".includes(je[0])) {
                    K = -2;
                    break;
                  }
                }
                _e = u.length + 1;
              }
              let H = k;
              if (!this.options.pedantic && !u.includes(`
`) && !k.includes("	") && (H = Ht(k, se, this.rules), !H.trim())) break;
              let We = H.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4;
<<<<<<< HEAD
              if (We && K < 0 || Z.test(H) || he.test(H) || pe.test(H) || se.test(H)) break;
=======
              if (We && K < 0 || Z.test(H) || pe.test(H) || de.test(H) || se.test(H)) break;
>>>>>>> 47c57fa59e05bec62d0d447d48053871b77b7947
              if (!this.options.pedantic && !Se) {
                let T = k.replace(this.rules.other.nestedContainerMarkers, "");
                if (this.rules.block.fences.test(T) || this.rules.block.heading.test(T) || this.rules.block.hr.test(T)) break;
              }
              let Rt = !this.options.pedantic && this.rules.other.listSetextUnderline.test(w) && (We || !w.includes("	") && this.rules.block.lheading.test(`${k}
<<<<<<< HEAD
${w}`)) ? " ".repeat(We ? At : 4) + w.trimStart() : w, de = !this.options.pedantic && !Se && U.startsWith("    ") ? this.rules.block.list.exec(k) : null;
              if (de != null && de[2]) {
                let T = de[1].length, ne = de[2].replace(this.rules.other.leadingSpaceTab, (ue) => ge(ue, T)), W = ne.search(this.rules.other.nonSpaceChar);
=======
${w}`)) ? " ".repeat(We ? At : 4) + w.trimStart() : w, ue = !this.options.pedantic && !Se && U.startsWith("    ") ? this.rules.block.list.exec(k) : null;
              if (ue != null && ue[2]) {
                let T = ue[1].length, ne = ue[2].replace(this.rules.other.leadingSpaceTab, (fe) => me(fe, T)), W = ne.search(this.rules.other.nonSpaceChar);
>>>>>>> 47c57fa59e05bec62d0d447d48053871b77b7947
                W > 0 && W <= 4 && !this.rules.other.nestedBlockMarker.test(ne.slice(W)) && U.search(this.rules.other.nonSpaceChar) >= T + W && this.rules.other.listInterruptsParagraph.test(U.slice(T + W)) && (Rt = `    ${U}`);
              }
              u += `
` + Rt, _e = u.length + 1, Se = !0;
            }
            P = !w.trim(), n = n.substring(Tt.length + 1), k = U.slice(S);
          }
        }
        let q = s.slice(g, i());
        a.loose || (p ? a.loose = !0 : this.rules.other.doubleBlankLine.test(q) && (p = !0)), a.items.push({ type: "list_item", raw: q, task: !!this.options.gfm && this.rules.other.listIsTask.test(u), loose: !1, text: u, tokens: [] });
      }
      let c = a.items.at(-1);
      if (c) c.raw = c.raw.trimEnd(), c.text = c.text.trimEnd();
      else return;
      a.raw = s.slice(0, i()).trimEnd();
      let h = [], f = this.lexer.state.top;
      for (let d of a.items) if (this.lexer.state.top = !1, h.push(this.lexer.inlineQueue.length), d.tokens = this.lexer.blockTokens(d.text, []), !a.loose) {
        let u = d.tokens.filter((x) => x.type === "space"), g = u.length > 0 && u.some((x) => this.rules.other.anyLine.test(x.raw));
        a.loose = g;
      }
      this.lexer.state.top = f;
      for (let d = 0; d < a.items.length; d++) {
        let u = a.items[d], g = u.tokens[0];
        if (u.task && ((g == null ? void 0 : g.type) === "text" || (g == null ? void 0 : g.type) === "paragraph")) {
          u.text = u.text.replace(this.rules.other.listReplaceTask, ""), g.raw = g.raw.replace(this.rules.other.listReplaceTask, ""), g.text = g.text.replace(this.rules.other.listReplaceTask, "");
          let x = this.lexer.inlineQueue;
          for (let k = h[d]; k < x.length; k++) if (x[k].tokens === g.tokens) {
            x[k].src = x[k].src.replace(this.rules.other.listReplaceTask, "");
            break;
          }
          let C = this.rules.other.listTaskCheckbox.exec(u.raw);
          if (C) {
            let k = { type: "checkbox", raw: C[0] + " ", checked: C[0] !== "[ ]" };
            u.checked = k.checked, a.loose ? u.tokens[0] && ["paragraph", "text"].includes(u.tokens[0].type) && "tokens" in u.tokens[0] && u.tokens[0].tokens ? (u.tokens[0].raw = k.raw + u.tokens[0].raw, u.tokens[0].text = k.raw + u.tokens[0].text, u.tokens[0].tokens.unshift(k)) : u.tokens.unshift({ type: "paragraph", raw: k.raw, text: k.raw, tokens: [k] }) : u.tokens.unshift(k);
          }
        } else u.task && (u.task = !1);
      }
      if (a.loose) for (let d of a.items) {
        d.loose = !0;
        for (let u of d.tokens) u.type === "text" && (u.type = "paragraph");
      }
      return a;
    }
  }
  html(n) {
    var t;
    let e = this.rules.block.html.exec(n);
    if (e) {
      let s = (t = this.lexer.state.lastToken) == null ? void 0 : t.type;
      if (!this.options.pedantic && (s === "paragraph" || s === "text") && !this.rules.other.htmlBeginRegex(4).test(n)) return;
      let i = Mt(e[0]);
      return { type: "html", block: !0, raw: i, pre: e[1] === "pre" || e[1] === "script" || e[1] === "style", text: i };
    }
  }
  def(n) {
    let e = this.rules.block.def.exec(n);
    if (e) {
      if (!this.rules.other.startAngleBracket.test(e[2]) && Ft(e[2], "()") !== -1) return;
      let t = Me(e[1], this.options.pedantic), s = e[2] ? e[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = e[3] ? e[3].substring(1, e[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : e[3];
      return { type: "def", tag: t, raw: j(e[0], `
`), href: s, title: i };
    }
  }
  table(n) {
    let e, t;
    if (this.options.gfm && !this.options.pedantic) {
      let o = this.rules.other.tableHeader.exec(n);
      if (!o || !this.rules.other.tableDelimiter.test(o[2]) || (e = Ke(o[1]), t = o[2].replace(this.rules.other.tableAlignChars, "").split("|"), e.length !== t.length)) return;
    }
    let s = this.rules.block.table.exec(n);
    if (!s || !this.rules.other.tableDelimiter.test(s[2])) return;
    e ?? (e = Ke(s[1])), t ?? (t = s[2].replace(this.rules.other.tableAlignChars, "").split("|"));
    let i = this.rules.other.tableContent.test(s[3] ?? "") ? s[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], r = { type: "table", raw: j(s[0], `
`), header: [], align: [], rows: [] };
    if (e.length === t.length) {
      for (let o of t) this.rules.other.tableAlignRight.test(o) ? r.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? r.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? r.align.push("left") : r.align.push(null);
      for (let o = 0; o < e.length; o++) r.header.push({ text: e[o], tokens: this.lexer.inline(e[o]), header: !0, align: r.align[o] });
      for (let o of i) r.rows.push(Ke(o, r.header.length).map((a, l) => ({ text: a, tokens: this.lexer.inline(a), header: !1, align: r.align[l] })));
      return r;
    }
  }
  lheading(n) {
    var t, s;
    let e = (!this.options.pedantic && ((s = (t = this.lexer) == null ? void 0 : t.state.lastToken) == null ? void 0 : s.type) === "def" ? this.rules.block.lheadingAfterDef : this.rules.block.lheading).exec(n);
    if (e) {
      let i = e[1].trim();
      return { type: "heading", raw: j(e[0], `
`), depth: e[2].charAt(0) === "=" ? 1 : 2, text: i, tokens: this.lexer.inline(i) };
    }
  }
  paragraph(n) {
    let e = this.rules.block.paragraph.exec(n);
    if (e) {
      let t = e[1].charAt(e[1].length - 1) === `
` ? e[1].slice(0, -1) : e[1];
      return { type: "paragraph", raw: e[0], text: t, tokens: this.lexer.inline(t) };
    }
  }
  text(n) {
    let e = this.rules.block.text.exec(n);
    if (e) {
      let t = e[0], s = e[0], i = this.rules.other.textIndentedContinuation.exec(n.slice(t.length));
      return i && (t += i[0], s += i[0].replace(this.rules.other.codeRemoveIndent, "")), { type: "text", raw: t, text: s, tokens: this.lexer.inline(s) };
    }
  }
  escape(n) {
    if (n.charCodeAt(0) !== 92) return;
    let e = this.rules.inline.escape.exec(n);
    if (e) return { type: "escape", raw: e[0], text: e[1] };
  }
  tag(n) {
    if (n.charCodeAt(0) !== 60) return;
    let e = this.rules.inline.tag.exec(n);
    if (e) return !this.lexer.state.inLink && this.rules.other.startATag.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(e[0]) && (this.lexer.state.inRawBlock = !1), { type: "html", raw: e[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: !1, text: e[0] };
  }
  link(n) {
    if (this.lexer.state.linkParenPossible === !1) return;
    let e = n.charCodeAt(0);
    if (e !== 91 && e !== 33) return;
    let t = this.rules.inline.link.exec(n);
    if (t) {
      let s = t[0].charAt(0) === "!" ? 2 : 1;
      if (!this.options.pedantic && Wt(n, t[1], s, this.rules)) return;
      let i = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(i)) {
        if (!this.rules.other.endAngleBracket.test(i)) return;
        let l = j(i.slice(0, -1), "\\");
        if ((i.length - l.length) % 2 === 0) return;
      } else {
        let l = Ft(t[2], "()");
        if (l === -2) return;
        if (l > -1) {
          let p = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + l;
          t[2] = t[2].substring(0, l), t[0] = t[0].substring(0, p).trim(), t[3] = "";
        }
      }
      let r = j(t[0].slice(0, -1), "\\");
      if ((t[0].length - r.length) % 2 === 0) return;
      let o = t[2], a = "";
      if (this.options.pedantic) {
        let l = this.rules.other.pedanticHrefTitle.exec(o);
        l && (o = l[1], a = l[3]);
      } else a = t[3] ? t[3].slice(1, -1) : "";
      return this.options.pedantic && (o = o.trim()), this.rules.other.startAngleBracket.test(o) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(i) ? o = o.slice(1) : o = o.slice(1, -1)), Ut(t, { href: o && o.replace(this.rules.inline.anyPunctuation, "$1"), title: a && a.replace(this.rules.inline.anyPunctuation, "$1") }, t[0], this.lexer, this.rules);
    }
  }
  reflink(n, e) {
    let t = n.charCodeAt(0);
    if (t !== 91 && t !== 33) return;
    let s;
    if ((s = this.rules.inline.reflink.exec(n)) || (s = this.rules.inline.nolink.exec(n))) {
      let i = s[0].charAt(0) === "!" ? 2 : 1;
      if (!this.options.pedantic && Wt(n, s[1], i, this.rules)) return;
      let r = e[Me(s[2] || s[1], this.options.pedantic)];
      if (!r) {
        let o = s[0].charAt(0);
        return { type: "text", raw: o, text: o };
      }
      return Ut(s, r, s[0], this.lexer, this.rules);
    }
  }
  emStrong(n, e, t = "") {
    let s = this.rules.inline.emStrongLDelim.exec(n);
    if (!s || !s[1] && !s[2] && !s[3] && !s[4]) return;
    let i = s[0][0], r = t === i, o = e.length - n.length, a = o;
    for (; !this.options.pedantic && a > 0 && e[a - 1] === i; ) a--;
    let l = [...e.slice(Math.max(0, a - 2), a)].at(-1) ?? "", p = l === "*" || l === "_" || !!this.rules.inline.punctuation.exec(l);
    a < o && (t = l);
    let c = a < o ? p : t === "*" || t === "_" || !!this.rules.inline.punctuation.exec(t);
    if (s[4] && t.match(this.rules.other.unicodeAlphaNumeric)) return;
    let h = s[1] || s[3] || "";
    if (!h || !t || c) {
      let f = [...s[0]].length - 1, d, u, g = f, x = 0, C = o - a + f, k = !this.options.pedantic && !!l.trim() && (!!h || i === "*" && !p);
      if (i !== "*" && i !== "_") return;
      let w = i === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd, P = ps(this, e, i), S = e.length - n.length + f;
      if (P < S) return;
      e = e.slice(-1 * n.length + f);
      let q = P - S;
      for (w.lastIndex = 0; (s = w.exec(e)) !== null && !(s.index > q); ) {
        if (d = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !d) continue;
        u = [...d].length;
        let D = u > g - f;
        if (s[3] || s[4]) {
          g += u;
          continue;
        } else if ((s[5] || s[6] || k && D) && C % 3 && !((C + u) % 3)) {
          if (r && (s[5] || s[6])) break;
          x += u;
          continue;
        }
        if (g -= u, g > 0) continue;
        u = Math.min(u, u + g + x);
        let se = [...s[0]][0].length, Z = n.slice(0, f + s.index + se + u);
        if (Math.min(f, u) % 2) {
          let de = Z.slice(1, -1);
          return { type: "em", raw: Z, text: de, tokens: this.lexer.inlineTokens(de) };
        }
        let pe = Z.slice(2, -2);
        return { type: "strong", raw: Z, text: pe, tokens: this.lexer.inlineTokens(pe) };
      }
    }
  }
  codespan(n) {
    if (n.charCodeAt(0) !== 96) return;
    let e = this.rules.inline.code.exec(n);
    if (e) {
      let t = e[2].replace(this.rules.other.newLineCharGlobal, " "), s = this.rules.other.nonSpaceChar.test(t), i = this.rules.other.startingSpaceChar.test(t) && this.rules.other.endingSpaceChar.test(t);
      return s && i && (t = t.substring(1, t.length - 1)), { type: "codespan", raw: e[0], text: t };
    }
  }
  br(n) {
    let e = n.charCodeAt(0);
    if (e !== 32 && e !== 92 && e !== 10) return;
    let t = this.rules.inline.br.exec(n);
    if (t) return { type: "br", raw: t[0] };
  }
  del(n, e, t = "") {
    if (n.charCodeAt(0) !== 126) return;
    let s = this.rules.inline.delLDelim.exec(n);
    if (s && (!s[1] || !t || this.rules.inline.punctuation.exec(t))) {
      let i = [...s[0]].length - 1, r, o, a = i, l = this.rules.inline.delRDelim, p = ds(this, e), c = e.length - n.length + i;
      if (p < c) return;
      e = e.slice(-1 * n.length + i);
      let h = p - c;
      for (l.lastIndex = 0; (s = l.exec(e)) !== null && !(s.index > h); ) {
        if (r = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !r || (o = [...r].length, o !== i)) continue;
        if (s[3] || s[4]) {
          a += o;
          continue;
        }
        if (a -= o, a > 0) continue;
        o = Math.min(o, o + a);
        let f = [...s[0]][0].length, d = n.slice(0, i + s.index + f + o), u = d.slice(i, -i);
        return { type: "del", raw: d, text: u, tokens: this.lexer.inlineTokens(u) };
      }
    }
  }
  autolink(n) {
    if (n.charCodeAt(0) !== 60) return;
    let e = this.rules.inline.autolink.exec(n);
    if (e) {
      let t, s;
      return e[2] === "@" ? (t = e[1], s = "mailto:" + t) : (t = e[1], s = t), { type: "link", raw: e[0], text: t, href: s, autolink: !0, tokens: [{ type: "text", raw: t, text: t }] };
    }
  }
  url(n) {
    var t;
    let e;
    if (e = this.rules.inline.url.exec(n)) {
      let s, i;
      if (e[2] === "@") s = e[0], i = "mailto:" + s;
      else {
        let r;
        do
          r = e[0], e[0] = ((t = this.rules.inline._backpedal.exec(e[0])) == null ? void 0 : t[0]) ?? "";
        while (r !== e[0]);
        s = e[0], e[1] === "www." ? i = "http://" + e[0] : i = e[0];
      }
      return { type: "link", raw: e[0], text: s, href: i, autolink: !0, tokens: [{ type: "text", raw: s, text: s }] };
    }
  }
  inlineText(n) {
    let e = this.rules.inline.text.exec(n);
    if (e) {
      let t = this.lexer.state.inRawBlock;
      return { type: "text", raw: e[0], text: t ? e[0] : Dn(e[0]), escaped: t };
    }
  }
}, O, us, et, fs, gs, J, B = (J = class {
  constructor(e) {
    Lt(this, O);
    E(this, "tokens");
    E(this, "options");
    E(this, "state");
    E(this, "inlineQueue");
    E(this, "tokenizer");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || te, this.options.tokenizer = this.options.tokenizer || new Q(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: !1, inRawBlock: !1, linkEmitted: !1, linkParenPossible: !0, top: !0, inBlockquote: !1 };
    let t = { other: v, block: Ce.normal, inline: ge.normal };
    this.options.pedantic ? (t.block = Ce.pedantic, t.inline = ge.pedantic) : this.options.gfm && (t.block = Ce.gfm, this.options.breaks ? t.inline = ge.breaks : t.inline = ge.gfm), this.tokenizer.rules = t;
  }
  static get rules() {
    return { block: Ce, inline: ge };
  }
  static lex(e, t) {
    return new J(t).lex(e);
  }
  static lexInline(e, t) {
    let s = new J(t);
    return e.includes("\r") && (e = e.replace(v.carriageReturn, `
`)), s.inlineTokens(e);
  }
  lex(e) {
    e = e.replace(v.carriageReturn, `
`), this.blockTokens(e, this.tokens);
    for (let t = 0; t < this.inlineQueue.length; t++) {
      let s = this.inlineQueue[t];
      this.state.inRawBlock = !1, this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, t = [], s = !1) {
    var l, p, c;
    this.tokenizer.lexer = this;
    let i = this.state.lastToken;
    this.options.pedantic && (e = e.replace(v.tabCharGlobal, "    ").replace(v.spaceLine, ""));
    let r = 1 / 0, o, a = this.options.gfm && !this.options.pedantic && this.tokenizer.paragraph === Q.prototype.paragraph;
    for (; e; ) {
      if (e.length < r) r = e.length;
      else {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
      this.state.lastToken = t.at(-1);
      let h;
      if ((p = (l = this.options.extensions) == null ? void 0 : l.block) != null && p.some((d) => (h = d.call({ lexer: this }, e, t)) ? (e = e.substring(h.raw.length), t.push(h), !0) : !1)) continue;
      if (h = this.tokenizer.space(e)) {
        e = e.substring(h.raw.length);
        let d = t.at(-1);
        h.raw.length === 1 && d !== void 0 ? d.raw += `
` : t.push(h);
        continue;
      }
      if (h = this.tokenizer.code(e)) {
        e = e.substring(h.raw.length);
        let d = t.at(-1);
        (d == null ? void 0 : d.type) === "paragraph" || (d == null ? void 0 : d.type) === "text" ? (d.raw += (d.raw.endsWith(`
`) ? "" : `
`) + h.raw, d.text += `
` + h.text, this.inlineQueue.at(-1).src = d.text) : t.push(h);
        continue;
      }
      if (h = this.tokenizer.fences(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.heading(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.hr(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.blockquote(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.list(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.html(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.def(e)) {
        e = e.substring(h.raw.length);
        let d = t.at(-1);
        (d == null ? void 0 : d.type) === "paragraph" || (d == null ? void 0 : d.type) === "text" ? (d.raw += (d.raw.endsWith(`
`) ? "" : `
`) + h.raw, d.text += `
` + h.raw, this.inlineQueue.at(-1).src = d.text) : (this.tokens.links[h.tag] || (this.tokens.links[h.tag] = { href: h.href, title: h.title }), t.push(h));
        continue;
      }
      if (h = this.tokenizer.table(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      if (h = this.tokenizer.lheading(e)) {
        e = e.substring(h.raw.length), t.push(h);
        continue;
      }
      let f = e;
      if ((c = this.options.extensions) != null && c.startBlock) {
        let d = 1 / 0, u = e.slice(1), g;
        this.options.extensions.startBlock.forEach((x) => {
          g = x.call({ lexer: this }, u), typeof g == "number" && g >= 0 && (d = Math.min(d, g));
        }), d < 1 / 0 && d >= 0 && (f = e.substring(0, d + 1));
      }
      if (this.state.top && (h = this.tokenizer.paragraph(f))) {
        let d = t.at(-1);
        (s || d === o && a) && (d == null ? void 0 : d.type) === "paragraph" ? (d.raw += (d.raw.endsWith(`
`) ? "" : `
`) + h.raw, d.text += `
` + h.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = d.text, o = d) : (t.push(h), o = h), s = f.length !== e.length, e = e.substring(h.raw.length);
        continue;
      }
      if (h = this.tokenizer.text(e)) {
        e = e.substring(h.raw.length);
        let d = t.at(-1);
        (d == null ? void 0 : d.type) === "text" ? (d.raw += (d.raw.endsWith(`
`) ? "" : `
`) + h.raw, d.text += `
` + h.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = d.text) : t.push(h);
        continue;
      }
      if (e) {
        this.infiniteLoopError(e.charCodeAt(0));
        break;
      }
    }
    return this.state.top = !0, this.state.lastToken = i, t;
  }
  inline(e, t = []) {
    return this.inlineQueue.push({ src: e, tokens: t }), t;
  }
  linkInText(e) {
    if (!e.includes("[")) return !1;
    let t = this.tokenizer.rules.inline.link;
    for (let s of e.matchAll(this.tokenizer.rules.inline.blockSkip)) if (t.test(s[0]) && e.charAt(s.index - 1) !== "!") return !0;
    for (let s of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)) {
      let i = s[0], r = i.lastIndexOf("[");
      if (!(i.charAt(0) === "!" || !Object.hasOwn(this.tokens.links, Me(i.slice(r + 1, -1), this.options.pedantic))) && !(r > 1 && this.linkInText(i.slice(1, r - 1)))) return !0;
    }
    return !1;
  }
  inlineTokens(e, t = []) {
    this.tokenizer.lexer = this;
    let s = this.state.linkParenPossible;
    this.state.linkParenPossible = e.includes(")");
    try {
      return ie(this, O, us).call(this, e, t);
    } finally {
      this.state.linkParenPossible = s;
    }
  }
  infiniteLoopError(e) {
    let t = "Infinite loop on byte: " + e;
    if (this.options.silent) console.error(t);
    else throw new Error(t);
  }
}, O = new WeakSet(), us = function(e, t) {
  var r;
  let s = e.includes("*") || e.includes("_") || e.includes("~"), i = s || (r = this.options.hooks) != null && r.emStrongMask || this.tokenizer.emStrong !== Q.prototype.emStrong || this.tokenizer.del !== Q.prototype.del ? ie(this, O, gs).call(this, e) : e;
  if (!s) return ie(this, O, et).call(this, e, i, t);
  Un(this.tokenizer, i);
  try {
    return ie(this, O, et).call(this, e, i, t);
  } finally {
    Hn(this.tokenizer);
  }
}, et = function(e, t, s) {
  var a, l, p;
  let i = !1, r = "", o = 1 / 0;
  for (; e; ) {
    if (e.length < o) o = e.length;
    else {
      this.infiniteLoopError(e.charCodeAt(0));
      break;
    }
    i || (r = ""), i = !1;
    let c;
    if ((l = (a = this.options.extensions) == null ? void 0 : a.inline) != null && l.some((d) => (c = d.call({ lexer: this }, e, s)) ? (e = e.substring(c.raw.length), s.push(c), !0) : !1)) continue;
    if (c = this.tokenizer.escape(e)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.tag(e)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.link(e)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.reflink(e, this.tokens.links)) {
      e = e.substring(c.raw.length);
      let d = s.at(-1);
      c.type === "text" && (d == null ? void 0 : d.type) === "text" ? (d.raw += c.raw, d.text += c.text) : s.push(c);
      continue;
    }
    let h = e[0];
    if (h === "*" || h === "_") {
      let d = t.length - e.length;
      if (ps(this.tokenizer, t, h) <= d) {
        let u = 1;
        for (; u < e.length && e.charCodeAt(u) === h.charCodeAt(0); ) u++;
        let g = e.substring(0, u), x = s.at(-1);
        (x == null ? void 0 : x.type) === "text" && !!x.escaped === this.state.inRawBlock ? (x.raw += g, x.text += g) : s.push({ type: "text", raw: g, text: g, escaped: this.state.inRawBlock }), e = e.substring(u), r = h, i = !0;
        continue;
      }
    } else if (h === "~") {
      let d = t.length - e.length;
      if (ds(this.tokenizer, t) <= d) {
        let u = 1;
        for (; u < e.length && e.charCodeAt(u) === 126; ) u++;
        let g = e.substring(0, u), x = s.at(-1);
        (x == null ? void 0 : x.type) === "text" && !!x.escaped === this.state.inRawBlock ? (x.raw += g, x.text += g) : s.push({ type: "text", raw: g, text: g, escaped: this.state.inRawBlock }), e = e.substring(u), r = h, i = !0;
        continue;
      }
    }
    if (c = this.tokenizer.emStrong(e, t, r)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.codespan(e)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.br(e)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.del(e, t, r)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (c = this.tokenizer.autolink(e)) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    if (!this.state.inLink && (c = this.tokenizer.url(e))) {
      e = e.substring(c.raw.length), s.push(c);
      continue;
    }
    let f = e;
    if ((p = this.options.extensions) != null && p.startInline) {
      let d = 1 / 0, u = e.slice(1), g;
      this.options.extensions.startInline.forEach((x) => {
        g = x.call({ lexer: this }, u), typeof g == "number" && g >= 0 && (d = Math.min(d, g));
      }), d < 1 / 0 && d >= 0 && (f = e.substring(0, d + 1));
    }
    if (c = this.tokenizer.inlineText(f)) {
      e = e.substring(c.raw.length), c.raw.slice(-1) !== "_" && (r = c.raw.slice(-1)), i = !0;
      let d = s.at(-1);
      (d == null ? void 0 : d.type) === "text" ? (d.raw += c.raw, d.text += c.text) : s.push(c);
      continue;
    }
    if (e) {
      this.infiniteLoopError(e.charCodeAt(0));
      break;
    }
  }
  return s;
}, fs = function(e, t) {
  let { blockSkip: s, tag: i, autolink: r } = this.tokenizer.rules.inline, o = "", a = 0, l;
  for (s.lastIndex = 0; l = s.exec(e); ) {
    let p = l.index + (l[2] ? l[2].length : 0), c = l.index + l[0].length;
    if (e.charAt(p) === "<") {
      let h = t.slice(p), f = i.exec(h) || r.exec(h);
      if (!f) {
        s.lastIndex = p + 1;
        continue;
      }
      c = p + f[0].length, s.lastIndex = c;
    }
    o += e.slice(a, p) + "[" + "a".repeat(c - p - 2) + "]", a = c;
  }
  return o + e.slice(a);
}, gs = function(e) {
  var s, i;
  let t = e;
  if (this.tokens.links && e.includes("[")) {
    let r = this.tokenizer.rules.inline.reflinkSearch, o = (a) => {
      let l = a.lastIndexOf("[");
      if (!Object.hasOwn(this.tokens.links, Me(a.slice(l + 1, -1), this.options.pedantic))) return a;
      if (l > 1 && a.charAt(0) !== "!") {
        let p = a.slice(1, l - 1);
        if (this.linkInText(p)) return "[" + p.replace(r, o) + "][" + "a".repeat(a.length - l - 2) + "]";
      }
      return "[" + "a".repeat(a.length - 2) + "]";
    };
    t = t.replace(r, o);
  }
  return t = t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode, (r, o, a) => a ? "+".repeat(r.length) : o ? o + r.slice(o.length, -o.length).replace(/`/g, "+") + o : r), t = ie(this, O, fs).call(this, t, e), t = ((i = (s = this.options.hooks) == null ? void 0 : s.emStrongMask) == null ? void 0 : i.call({ lexer: this }, t)) ?? t, t;
}, J);
function tt(n, e = !1) {
  let t;
  for (let s = 0; s < n.length; s++) {
    let i = n[s], r = i;
    if (i.type === "codespan" || i.type === "escape" || e && i.type === "text") {
      let o = R(i.text, !0);
      o !== i.text && (r = { ...i, text: o });
    } else if (i.type === "link" && i.autolink) {
      let o = R(i.text, !0), a = i.tokens, l = a && (a.length === 1 && a[0].type === "text" && a[0].text === i.text ? o !== i.text ? [{ ...a[0], text: o }] : a : tt(a, !0));
      (o !== i.text || l !== a) && (r = l !== a ? { ...i, text: o, tokens: l } : { ...i, text: o });
    } else if ("tokens" in i && i.tokens) {
      let o = tt(i.tokens, e);
      o !== i.tokens && (r = { ...i, tokens: o });
    }
    r !== i ? (t || (t = n.slice(0, s)), t.push(r)) : t && t.push(i);
  }
  return t || n;
}
var Fe = class {
  constructor(n) {
    E(this, "options");
    E(this, "parser");
    this.options = n || te;
  }
  space(n) {
    return "";
  }
  code({ text: n, lang: e, escaped: t }) {
    var r;
    let s = (r = (e || "").trim().match(v.notSpaceStart)) == null ? void 0 : r[0], i = n ? n.replace(v.endingNewline, "") + `
` : "";
    return s ? '<pre><code class="language-' + R(s) + '">' + (t ? i : R(i, !0)) + `</code></pre>
` : "<pre><code>" + (t ? i : R(i, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: n }) {
    return `<blockquote>
${this.parser.parse(n)}</blockquote>
`;
  }
  html({ text: n }) {
    return n;
  }
  def(n) {
    return "";
  }
  heading({ tokens: n, depth: e }) {
    return `<h${e}>${this.parser.parseInline(n)}</h${e}>
`;
  }
  hr(n) {
    return `<hr>
`;
  }
  list(n) {
    let e = n.ordered, t = n.start, s = "";
    for (let o = 0; o < n.items.length; o++) {
      let a = n.items[o];
      s += this.listitem(a);
    }
    let i = e ? "ol" : "ul", r = e && t !== 1 ? ' start="' + t + '"' : "";
    return "<" + i + r + `>
` + s + "</" + i + `>
`;
  }
  listitem(n) {
    return `<li>${this.parser.parse(n.tokens)}</li>
`;
  }
  checkbox({ checked: n }) {
    return "<input " + (n ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
  }
  paragraph({ tokens: n }) {
    return `<p>${this.parser.parseInline(n)}</p>
`;
  }
  table(n) {
    let e = "", t = "";
    for (let i = 0; i < n.header.length; i++) t += this.tablecell(n.header[i]);
    e += this.tablerow({ text: t });
    let s = "";
    for (let i = 0; i < n.rows.length; i++) {
      let r = n.rows[i];
      t = "";
      for (let o = 0; o < r.length; o++) t += this.tablecell(r[o]);
      s += this.tablerow({ text: t });
    }
    return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + s + `</table>
`;
  }
  tablerow({ text: n }) {
    return `<tr>
${n}</tr>
`;
  }
  tablecell(n) {
    let e = this.parser.parseInline(n.tokens), t = n.header ? "th" : "td";
    return (n.align ? `<${t} align="${n.align}">` : `<${t}>`) + e + `</${t}>
`;
  }
  strong({ tokens: n }) {
    return `<strong>${this.parser.parseInline(n)}</strong>`;
  }
  em({ tokens: n }) {
    return `<em>${this.parser.parseInline(n)}</em>`;
  }
  codespan({ text: n }) {
    return `<code>${R(n, !0)}</code>`;
  }
  br(n) {
    return "<br>";
  }
  del({ tokens: n }) {
    return `<del>${this.parser.parseInline(n)}</del>`;
  }
  link({ href: n, title: e, text: t, tokens: s, autolink: i }) {
    let r = i ? R(t, !0) : this.parser.parseInline(s), o = zt(n);
    if (o === null) return r;
    n = R(o, i);
    let a = '<a href="' + n + '"';
    return e && (a += ' title="' + R(e) + '"'), a += ">" + r + "</a>", a;
  }
  image({ href: n, title: e, text: t, tokens: s }) {
    s && (t = this.parser.parseInline(tt(s), this.parser.textRenderer));
    let i = zt(n);
    if (i === null) return R(t);
    n = i;
    let r = `<img src="${R(n)}" alt="${R(t)}"`;
    return e && (r += ` title="${R(e)}"`), r += ">", r;
  }
  text(n) {
    return "tokens" in n && n.tokens ? this.parser.parseInline(n.tokens) : "escaped" in n && n.escaped ? n.text : R(n.text);
  }
}, wt = class {
  constructor() {
    E(this, "parser");
  }
  strong({ text: n, tokens: e }) {
    return e ? this.parser.parseInline(e, this) : n;
  }
  em({ text: n, tokens: e }) {
    return e ? this.parser.parseInline(e, this) : n;
  }
  codespan({ text: n }) {
    return n;
  }
  del({ text: n, tokens: e }) {
    return e ? this.parser.parseInline(e, this) : n;
  }
  html({ text: n }) {
    return n;
  }
  text({ text: n }) {
    return n;
  }
  link({ text: n, tokens: e }) {
    return e ? this.parser.parseInline(e, this) : n;
  }
  image({ text: n, tokens: e }) {
    return e ? this.parser.parseInline(e, this) : n;
  }
  br() {
    return `
`;
  }
  checkbox({ raw: n }) {
    return n;
  }
}, I = class st {
  constructor(e) {
    E(this, "options");
    E(this, "renderer");
    E(this, "textRenderer");
    this.options = e || te, this.options.renderer = this.options.renderer || new Fe(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new wt(), this.textRenderer.parser = this;
  }
  static parse(e, t) {
    return new st(t).parse(e);
  }
  static parseInline(e, t) {
    return new st(t).parseInline(e);
  }
  parse(e) {
    var s;
    this.renderer.parser = this;
    let t = "";
    for (let i = 0; i < e.length; i++) {
      let r = e[i], o = (s = this.options.extensions) == null ? void 0 : s.renderers;
      if (o && Object.hasOwn(o, r.type) && o[r.type]) {
        let l = r, p = o[l.type].call({ parser: this }, l);
        if (p !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "checkbox", "html", "def", "paragraph", "text"].includes(l.type)) {
          t += p === !1 ? "" : p ?? "";
          continue;
        }
      }
      let a = r;
      switch (a.type) {
        case "space": {
          t += this.renderer.space(a);
          break;
        }
        case "hr": {
          t += this.renderer.hr(a);
          break;
        }
        case "heading": {
          t += this.renderer.heading(a);
          break;
        }
        case "code": {
          t += this.renderer.code(a);
          break;
        }
        case "table": {
          t += this.renderer.table(a);
          break;
        }
        case "blockquote": {
          t += this.renderer.blockquote(a);
          break;
        }
        case "list": {
          t += this.renderer.list(a);
          break;
        }
        case "checkbox": {
          t += this.renderer.checkbox(a);
          break;
        }
        case "html": {
          t += this.renderer.html(a);
          break;
        }
        case "def": {
          t += this.renderer.def(a);
          break;
        }
        case "paragraph": {
          t += this.renderer.paragraph(a);
          break;
        }
        case "text": {
          t += this.renderer.text(a);
          break;
        }
        default: {
          let l = 'Token with "' + a.type + '" type was not found.';
          if (this.options.silent) return console.error(l), "";
          throw new Error(l);
        }
      }
    }
    return t;
  }
  parseInline(e, t = this.renderer) {
    var i;
    t.parser = this;
    let s = "";
    for (let r = 0; r < e.length; r++) {
      let o = e[r], a = (i = this.options.extensions) == null ? void 0 : i.renderers;
      if (a && Object.hasOwn(a, o.type) && a[o.type]) {
        let p = a[o.type].call({ parser: this }, o);
        if (p !== !1 || !["escape", "html", "link", "image", "checkbox", "strong", "em", "codespan", "br", "del", "text"].includes(o.type)) {
          s += p === !1 ? "" : p ?? "";
          continue;
        }
      }
      let l = o;
      switch (l.type) {
        case "escape": {
          s += t.text(l);
          break;
        }
        case "html": {
          s += t.html(l);
          break;
        }
        case "link": {
          s += t.link(l);
          break;
        }
        case "image": {
          s += t.image(l);
          break;
        }
        case "checkbox": {
          s += t.checkbox(l);
          break;
        }
        case "strong": {
          s += t.strong(l);
          break;
        }
        case "em": {
          s += t.em(l);
          break;
        }
        case "codespan": {
          s += t.codespan(l);
          break;
        }
        case "br": {
          s += t.br(l);
          break;
        }
        case "del": {
          s += t.del(l);
          break;
        }
        case "text": {
          s += t.text(l);
          break;
        }
        default: {
          let p = 'Token with "' + l.type + '" type was not found.';
          if (this.options.silent) return console.error(p), "";
          throw new Error(p);
        }
      }
    }
    return s;
  }
}, Le, X = (Le = class {
  constructor(n) {
    E(this, "options");
    E(this, "block");
    this.options = n || te;
  }
  preprocess(n) {
    return n;
  }
  postprocess(n) {
    return n;
  }
  processAllTokens(n) {
    return n;
  }
  emStrongMask(n) {
    return n;
  }
  provideLexer(n = this.block) {
    return n ? B.lex : B.lexInline;
  }
  provideParser(n = this.block) {
    return n ? I.parse : I.parseInline;
  }
}, E(Le, "passThroughHooks", /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"])), E(Le, "passThroughHooksRespectAsync", /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"])), Le);
function V(n, e) {
  if (Array.isArray(e)) for (let t = 0; t < e.length; t++) n.push(e[t]);
  else n.push(e);
}
var Zn = class {
  constructor(...n) {
    E(this, "defaults", pt());
    E(this, "options", this.setOptions);
    E(this, "parse", this.parseMarkdown(!0));
    E(this, "parseInline", this.parseMarkdown(!1));
    E(this, "Parser", I);
    E(this, "Renderer", Fe);
    E(this, "TextRenderer", wt);
    E(this, "Lexer", B);
    E(this, "Tokenizer", Q);
    E(this, "Hooks", X);
    this.use(...n);
  }
  walkTokens(n, e) {
    var s, i;
    let t = [];
    for (let r of n) switch (V(t, e.call(this, r)), r.type) {
      case "table": {
        let o = r;
        for (let a of o.header) V(t, this.walkTokens(a.tokens, e));
        for (let a of o.rows) for (let l of a) V(t, this.walkTokens(l.tokens, e));
        break;
      }
      case "list": {
        let o = r;
        V(t, this.walkTokens(o.items, e));
        break;
      }
      default: {
        let o = r;
        (i = (s = this.defaults.extensions) == null ? void 0 : s.childTokens) != null && i[o.type] ? this.defaults.extensions.childTokens[o.type].forEach((a) => {
          if (o[a]) {
            let l = o[a].flat(1 / 0);
            V(t, this.walkTokens(l, e));
          }
        }) : o.tokens && V(t, this.walkTokens(o.tokens, e));
      }
    }
    return t;
  }
  use(...n) {
    let e = this.defaults.extensions || { renderers: /* @__PURE__ */ Object.create(null), childTokens: /* @__PURE__ */ Object.create(null) };
    return n.forEach((t) => {
      let s = { ...t };
      if (s.async = this.defaults.async || s.async || !1, t.extensions && (t.extensions.forEach((i) => {
        if (!i.name) throw new Error("extension name required");
        if ("renderer" in i && i.renderer) {
          let r = i.renderer, o = e.renderers[i.name];
          o ? e.renderers[i.name] = function(...a) {
            let l = r.apply(this, a);
            return l === !1 && (l = o.apply(this, a)), l;
          } : e.renderers[i.name] = r;
        }
        if ("tokenizer" in i && i.tokenizer) {
          if (!i.level || i.level !== "block" && i.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let r = e[i.level];
          r ? r.unshift(i.tokenizer) : e[i.level] = [i.tokenizer], i.start && (i.level === "block" ? e.startBlock ? e.startBlock.push(i.start) : e.startBlock = [i.start] : i.level === "inline" && (e.startInline ? e.startInline.push(i.start) : e.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (e.childTokens[i.name] = i.childTokens);
      }), s.extensions = e), t.renderer) {
        let i = this.defaults.renderer || new Fe(this.defaults);
        for (let r in t.renderer) {
          if (!(r in i)) throw new Error(`renderer '${r}' does not exist`);
          if (["options", "parser"].includes(r)) continue;
          let o = r, a = t.renderer[o];
          if (a === void 0) continue;
          let l = i[o];
          i[o] = (...p) => {
            let c = a.apply(i, p);
            return c === !1 && (c = l.apply(i, p)), c === !1 ? "" : c ?? "";
          };
        }
        s.renderer = i;
      }
      if (t.tokenizer) {
        let i = this.defaults.tokenizer || new Q(this.defaults);
        for (let r in t.tokenizer) {
          if (!(r in i)) throw new Error(`tokenizer '${r}' does not exist`);
          if (["options", "rules", "lexer"].includes(r)) continue;
          let o = r, a = t.tokenizer[o];
          if (a === void 0) continue;
          let l = i[o];
          i[o] = (...p) => {
            let c = a.apply(i, p);
            return c === !1 && (c = l.apply(i, p)), c;
          };
        }
        s.tokenizer = i;
      }
      if (t.hooks) {
        let i = this.defaults.hooks || new X();
        for (let r in t.hooks) {
          if (!(r in i)) throw new Error(`hook '${r}' does not exist`);
          if (["options", "block"].includes(r)) continue;
          let o = r, a = t.hooks[o];
          if (a === void 0) continue;
          let l = i[o];
          if (X.passThroughHooks.has(r)) {
            let p = X.passThroughHooksRespectAsync.has(r);
            i[o] = function(c) {
              var d, u;
              let h = (this && typeof this == "object" ? "options" in this && this.options ? this : "lexer" in this ? (u = (d = this.lexer) == null ? void 0 : d.options) == null ? void 0 : u.hooks : void 0 : void 0) ?? i;
              if (p && h.options.async) return (async () => {
                let g = await a.call(h, c);
                return l.call(h, g);
              })();
              let f = a.call(h, c);
              return l.call(h, f);
            };
          } else i[o] = function(...p) {
            let c = this && typeof this == "object" && this.options ? this : i;
            if (c.options.async) return (async () => {
              let f = await a.apply(c, p);
              return f === !1 && (f = await l.apply(c, p)), f;
            })();
            let h = a.apply(c, p);
            return h === !1 && (h = l.apply(c, p)), h;
          };
        }
        s.hooks = i;
      }
      if (t.walkTokens) {
        let i = this.defaults.walkTokens, r = t.walkTokens;
        s.walkTokens = function(o) {
          let a = [];
          return V(a, r.call(this, o)), i && V(a, i.call(this, o)), a;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(n) {
    return this.defaults = { ...this.defaults, ...n }, this;
  }
  lexer(n, e) {
    return B.lex(n, e ?? this.defaults);
  }
  parser(n, e) {
    return I.parse(n, e ?? this.defaults);
  }
  parseMarkdown(n) {
    return (e, t) => {
      let s = { ...t }, i = { ...this.defaults, ...s }, r = this.onError(!!i.silent, !!i.async);
      if (this.defaults.async === !0 && s.async === !1) return r(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof e > "u" || e === null) return r(new Error("marked(): input parameter is undefined or null"));
      if (typeof e != "string") return r(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(e) + ", string expected"));
      if (i.hooks && ((i.async || i.hooks !== this.defaults.hooks) && Object.getPrototypeOf(i.hooks) === X.prototype && (i.hooks = Object.assign(Object.create(X.prototype), i.hooks)), i.hooks.options = i, i.hooks.block = n), i.async) return (async () => {
        let o = i.hooks ? await i.hooks.preprocess(e) : e, a = await (i.hooks ? await i.hooks.provideLexer(n) : n ? B.lex : B.lexInline)(o, i), l = i.hooks ? await i.hooks.processAllTokens(a) : a;
        i.walkTokens && await Promise.all(this.walkTokens(l, i.walkTokens));
        let p = await (i.hooks ? await i.hooks.provideParser(n) : n ? I.parse : I.parseInline)(l, i);
        return i.hooks ? await i.hooks.postprocess(p) : p;
      })().catch(r);
      try {
        i.hooks && (e = i.hooks.preprocess(e));
        let o = (i.hooks ? i.hooks.provideLexer(n) : n ? B.lex : B.lexInline)(e, i);
        i.hooks && (o = i.hooks.processAllTokens(o)), i.walkTokens && this.walkTokens(o, i.walkTokens);
        let a = (i.hooks ? i.hooks.provideParser(n) : n ? I.parse : I.parseInline)(o, i);
        return i.hooks && (a = i.hooks.postprocess(a)), a;
      } catch (o) {
        return r(o);
      }
    };
  }
  onError(n, e) {
    return (t) => {
      let s = t instanceof Error ? t : new Error(String(t)), i = s.message + `
Please report this to https://github.com/markedjs/marked.`;
      if (n) {
        let r = "<p>An error occurred:</p><pre>" + R(i, !0) + "</pre>";
        return e ? Promise.resolve(r) : r;
      }
      try {
        s.message = i;
      } catch {
      }
      if (e) return Promise.reject(s);
      throw s;
    };
  }
}, ee = new Zn();
function _(n, e) {
  return ee.parse(n, e);
}
function Yn(n, e) {
  return ee.parseInline(n, e);
}
_.options = _.setOptions = function(n) {
  return ee.setOptions(n), _.defaults = ee.defaults, Jt(_.defaults), _;
};
_.getDefaults = pt;
_.defaults = te;
function Xn(...n) {
  return ee.use(...n), _.defaults = ee.defaults, Jt(_.defaults), _;
}
_.use = Xn;
_.walkTokens = function(n, e) {
  return ee.walkTokens(n, e);
};
_.parseInline = Yn;
_.Parser = I;
_.parser = I.parse;
_.Renderer = Fe;
_.TextRenderer = wt;
_.Lexer = B;
_.lexer = B.lex;
_.Tokenizer = Q;
_.Hooks = X;
_.parse = _;
_.options;
_.setOptions;
_.walkTokens;
_.parseInline;
I.parse;
var Gn = B.lex;
class Qn {
  constructor({ apiUrl: e, siteKey: t, type: s, locale: i, headers: r = {} }) {
    this.apiUrl = e.replace(/\/$/, ""), this.siteKey = t, this.type = s, this.locale = i, this.headers = { ...r };
  }
  setType(e) {
    this.type = e;
  }
  setHeaders(e) {
    this.headers = { ...this.headers, ...e };
  }
  buildHeaders(e = {}, { contentType: t = !0 } = {}) {
    const s = {
      Accept: "application/json",
      ...t ? { "Content-Type": "application/json" } : {},
      "X-Requested-With": "XMLHttpRequest",
      "Accept-Language": this.locale,
      ...this.headers,
      ...e
    };
    if (!t)
      for (const i of Object.keys(s))
        i.toLowerCase() === "content-type" && delete s[i];
    return this.siteKey && !s["X-Site-Key"] && (s["X-Site-Key"] = this.siteKey), s;
  }
  async request(e, { method: t = "GET", body: s, formData: i, token: r } = {}) {
    const o = this.buildHeaders(
      r ? { Authorization: `Bearer ${r}` } : {},
      { contentType: !i }
    ), a = await fetch(`${this.apiUrl}${e}`, {
      method: t,
      headers: o,
      body: i ?? (s === void 0 ? void 0 : JSON.stringify(s))
    }), l = await a.json().catch(() => ({}));
    if (!a.ok) {
      const p = new Error(l.message || `Helpdesk request failed (${a.status})`);
      throw p.status = a.status, p.data = l, p;
    }
    return l;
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
  // Same endpoint, multipart: the message (possibly empty) plus each
  // file as `documents[]` — the Laravel-style array Helpdesk reads
  // with $request->file('documents'), as the client app sends them. No manual Content-Type: the
  // browser sets the multipart boundary (see buildHeaders). `onProgress`
  // hears the share of it sent so far, 0 to 1.
  async sendMessageWithAttachments(e, t, s, i = null) {
    const r = new FormData();
    r.append("message", t ?? ""), r.append("type", this.type), r.append("site_key", this.siteKey);
    for (const o of s || [])
      r.append("documents[]", o, o.name);
    return i ? this.upload("/v1/chat-app/send-message", { token: e, formData: r, onProgress: i }) : this.request("/v1/chat-app/send-message", {
      method: "POST",
      token: e,
      formData: r
    });
  }
  // A multipart POST as request() sends it, by XMLHttpRequest: fetch can't
  // tell how much of an upload has gone. Fails as request() does.
  upload(e, { token: t, formData: s, onProgress: i }) {
    const r = this.buildHeaders(t ? { Authorization: `Bearer ${t}` } : {}, { contentType: !1 });
    return new Promise((o, a) => {
      const l = new XMLHttpRequest();
      l.open("POST", `${this.apiUrl}${e}`);
      for (const [p, c] of Object.entries(r)) l.setRequestHeader(p, c);
      l.upload.addEventListener("progress", (p) => {
        p.lengthComputable && i(p.loaded / p.total);
      }), l.addEventListener("load", () => {
        let p = {};
        try {
          p = JSON.parse(l.responseText);
        } catch {
          p = {};
        }
        if (l.status >= 200 && l.status < 300) {
          o(p);
          return;
        }
        const c = new Error(p.message || `Helpdesk request failed (${l.status})`);
        c.status = l.status, c.data = p, a(c);
      }), l.addEventListener("error", () => a(new TypeError("Failed to fetch"))), l.send(s);
    });
  }
}
function nt(n, e) {
  return `csn.chat.token:${n}:${e}`;
}
function Jn(n, e) {
  try {
    return localStorage.getItem(nt(n, e));
  } catch {
    return null;
  }
}
function jt(n, e, t) {
  try {
    t ? localStorage.setItem(nt(n, e), t) : localStorage.removeItem(nt(n, e));
  } catch {
  }
}
const ye = {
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
    attachFile: "Attach a file",
    removeAttachment: "Remove attachment",
    attachmentTooLarge: "That file is too large. Please choose a file up to 10 MB.",
    attachmentTooMany: "You can attach up to 5 files at a time.",
    attachmentTypeNotAllowed: "That file type is not supported. Please choose an image, video, PDF or document.",
    loadFailed: "Your chat couldn’t be loaded. Please try again later.",
    genericError: "Something went wrong. Please try again.",
    keepWritingNote: "You can keep writing here in the meantime.",
    // Words in the visitor's first message that pick the reply after
    // sign-up: greetingService, greetingDocuments or greetingOperator, in
    // that order; with none of them, greetingDefault.
    serviceWords: ["service"],
    documentsWords: ["documents"],
    operatorWords: ["operator"],
    greetingService: "Tell me a bit about your situation (e.g. tax return, ISEE, residence permit) and I’ll suggest the right service.",
    greetingDocuments: "Which service are you interested in? I’ll list the documents to prepare.",
    greetingOperator: "Your request is registered. An operator will message you on ",
    greetingOperatorRest: " (Mon–Fri, 9:00–18:00).",
    greetingDefault: "I’ve passed your message to our team. They’ll reply on ",
    greetingDefaultRest: ".",
    perfectWithName: (n) => `Perfect, ${n}! ✅ `,
    perfectWithoutName: "Perfect! ✅ ",
    skipForNow: "Skip for now",
    viewCourse: "View course",
    enroll: "Enroll",
    enrollIn: (n) => `I’d like to enroll in “${n}”`,
    enrolled: "You’re enrolled",
    viewExam: "View details",
    register: "Register",
    registerFor: (n, e) => `I’d like to register for “${n}” (${e})`,
    free: "Free",
    priceFrom: (n) => `from ${n}`,
    pricePeriods: { monthly: "/ month", quarterly: "/ quarter", yearly: "/ year" }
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
    attachFile: "ফাইল সংযুক্ত করুন",
    removeAttachment: "সংযুক্তি সরান",
    attachmentTooLarge: "ফাইলটি অনেক বড়। অনুগ্রহ করে সর্বোচ্চ ১০ MB-এর ফাইল বেছে নিন।",
    attachmentTooMany: "একবারে সর্বোচ্চ ৫টি ফাইল সংযুক্ত করতে পারবেন।",
    attachmentTypeNotAllowed: "এই ধরনের ফাইল সমর্থিত নয়। অনুগ্রহ করে ছবি, ভিডিও, PDF বা ডকুমেন্ট বেছে নিন।",
    loadFailed: "আপনার চ্যাট লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।",
    genericError: "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
    keepWritingNote: "এর মধ্যে আপনি এখানে লিখতে থাকতে পারেন।",
    serviceWords: ["সেবা", "service"],
    documentsWords: ["ডকুমেন্ট", "নথি", "documents"],
    operatorWords: ["অপারেটর", "operator"],
    greetingService: "আপনার পরিস্থিতি সম্পর্কে একটু বলুন (যেমন ট্যাক্স রিটার্ন, ISEE, রেসিডেন্স পারমিট), আমি সঠিক সেবাটি সাজেস্ট করব।",
    greetingDocuments: "আপনি কোন সেবায় আগ্রহী? আমি প্রস্তুত করার ডকুমেন্টগুলোর তালিকা দেব।",
    greetingOperator: "আপনার অনুরোধটি নিবন্ধিত হয়েছে। একজন অপারেটর আপনাকে মেসেজ করবেন ",
    greetingOperatorRest: " (সোম–শুক্র, ৯:০০–১৮:০০)।",
    greetingDefault: "আমি আপনার মেসেজটি আমাদের টিমের কাছে পৌঁছে দিয়েছি। তারা উত্তর দেবে ",
    greetingDefaultRest: "।",
    perfectWithName: (n) => `দারুণ, ${n}! ✅ `,
    perfectWithoutName: "দারুণ! ✅ ",
    skipForNow: "এখন এড়িয়ে যান",
    viewCourse: "কোর্সের বিস্তারিত",
    enroll: "ভর্তি হন",
    enrollIn: (n) => `আমি “${n}” কোর্সে ভর্তি হতে চাই`,
    enrolled: "ভর্তি সম্পন্ন হয়েছে",
    viewExam: "বিস্তারিত দেখুন",
    register: "রেজিস্ট্রেশন",
    registerFor: (n, e) => `আমি “${n}” পরীক্ষায় রেজিস্ট্রেশন করতে চাই (${e})`,
    free: "ফ্রি",
    priceFrom: (n) => `${n} থেকে`,
    pricePeriods: { monthly: "/ মাস", quarterly: "/ ৩ মাস", yearly: "/ বছর" }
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
    attachFile: "Allega un file",
    removeAttachment: "Rimuovi allegato",
    attachmentTooLarge: "Il file è troppo grande. Scegli un file fino a 10 MB.",
    attachmentTooMany: "Puoi allegare fino a 5 file alla volta.",
    attachmentTypeNotAllowed: "Questo tipo di file non è supportato. Scegli un’immagine, un video, un PDF o un documento.",
    loadFailed: "Non è stato possibile caricare la chat. Riprova più tardi.",
    genericError: "Qualcosa è andato storto. Riprova.",
    keepWritingNote: "Nel frattempo puoi continuare a scrivere qui.",
    // Stems: 'servizi' also finds servizio, 'document' documento / documenti
    // and the English documents, 'operator' operatore / operatori.
    serviceWords: ["servizi", "service"],
    documentsWords: ["document"],
    operatorWords: ["operator"],
    greetingService: "Raccontami un po’ della tua situazione (ad es. dichiarazione dei redditi, ISEE, permesso di soggiorno) e ti suggerirò il servizio giusto.",
    greetingDocuments: "A quale servizio sei interessato? Ti elencherò i documenti da preparare.",
    greetingOperator: "La tua richiesta è stata registrata. Un operatore ti scriverà su ",
    greetingOperatorRest: " (lun–ven, 9:00–18:00).",
    greetingDefault: "Ho inoltrato il tuo messaggio al nostro team. Ti risponderanno su ",
    greetingDefaultRest: ".",
    perfectWithName: (n) => `Perfetto, ${n}! ✅ `,
    perfectWithoutName: "Perfetto! ✅ ",
    skipForNow: "Salta per ora",
    viewCourse: "Dettagli del corso",
    enroll: "Iscriviti",
    enrollIn: (n) => `Vorrei iscrivermi al corso “${n}”`,
    enrolled: "Iscrizione completata",
    viewExam: "Dettagli dell’esame",
    register: "Iscrizione",
    registerFor: (n, e) => `Vorrei iscrivermi all’esame “${n}” (${e})`,
    free: "Gratis",
    priceFrom: (n) => `da ${n}`,
    pricePeriods: { monthly: "/ mese", quarterly: "/ trimestre", yearly: "/ anno" }
  }
};
function Kt(n, e) {
  const t = e || ye;
  return t[n] || t.en || ye.en;
}
function it(n) {
  const e = { ...ye };
  if (!n || typeof n != "object") return e;
  for (const [t, s] of Object.entries(n))
    !s || typeof s != "object" || (e[t] = { ...ye[t] || ye.en, ...s });
  return e;
}
const M = /* @__PURE__ */ Object.create(null);
M.open = "0";
M.close = "1";
M.ping = "2";
M.pong = "3";
M.message = "4";
M.upgrade = "5";
M.noop = "6";
const $e = /* @__PURE__ */ Object.create(null);
Object.keys(M).forEach((n) => {
  $e[M[n]] = n;
});
const rt = { type: "error", data: "parser error" }, ms = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", bs = typeof ArrayBuffer == "function", xs = (n) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(n) : n && n.buffer instanceof ArrayBuffer, vt = ({ type: n, data: e }, t, s) => ms && e instanceof Blob ? t ? s(e) : Vt(e, s) : bs && (e instanceof ArrayBuffer || xs(e)) ? t ? s(e) : Vt(new Blob([e]), s) : s(M[n] + (e || "")), Vt = (n, e) => {
  const t = new FileReader();
  return t.onload = function() {
    const s = t.result.split(",")[1];
    e("b" + (s || ""));
  }, t.readAsDataURL(n);
};
function Zt(n) {
  return n instanceof Uint8Array ? n : n instanceof ArrayBuffer ? new Uint8Array(n) : new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
}
let Ve;
function ei(n, e) {
  if (ms && n.data instanceof Blob)
    return n.data.arrayBuffer().then(Zt).then(e);
  if (bs && (n.data instanceof ArrayBuffer || xs(n.data)))
    return e(Zt(n.data));
  vt(n, !1, (t) => {
    Ve || (Ve = new TextEncoder()), e(Ve.encode(t));
  });
}
const Yt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ke = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let n = 0; n < Yt.length; n++)
  ke[Yt.charCodeAt(n)] = n;
const ti = (n) => {
  let e = n.length * 0.75, t = n.length, s, i = 0, r, o, a, l;
  n[n.length - 1] === "=" && (e--, n[n.length - 2] === "=" && e--);
  const p = new ArrayBuffer(e), c = new Uint8Array(p);
  for (s = 0; s < t; s += 4)
    r = ke[n.charCodeAt(s)], o = ke[n.charCodeAt(s + 1)], a = ke[n.charCodeAt(s + 2)], l = ke[n.charCodeAt(s + 3)], c[i++] = r << 2 | o >> 4, c[i++] = (o & 15) << 4 | a >> 2, c[i++] = (a & 3) << 6 | l & 63;
  return p;
}, si = typeof ArrayBuffer == "function", Et = (n, e) => {
  if (typeof n != "string")
    return {
      type: "message",
      data: ks(n, e)
    };
  const t = n.charAt(0);
  return t === "b" ? {
    type: "message",
    data: ni(n.substring(1), e)
  } : $e[t] ? n.length > 1 ? {
    type: $e[t],
    data: n.substring(1)
  } : {
    type: $e[t]
  } : rt;
}, ni = (n, e) => {
  if (si) {
    const t = ti(n);
    return ks(t, e);
  } else
    return { base64: !0, data: n };
}, ks = (n, e) => {
  switch (e) {
    case "blob":
      return n instanceof Blob ? n : new Blob([n]);
    case "arraybuffer":
    default:
      return n instanceof ArrayBuffer ? n : n.buffer;
  }
}, ys = "", ii = (n, e) => {
  const t = n.length, s = new Array(t);
  let i = 0;
  n.forEach((r, o) => {
    vt(r, !1, (a) => {
      s[o] = a, ++i === t && e(s.join(ys));
    });
  });
}, ri = (n, e) => {
  const t = n.split(ys), s = [];
  for (let i = 0; i < t.length; i++) {
    const r = Et(t[i], e);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function oi() {
  return new TransformStream({
    transform(n, e) {
      ei(n, (t) => {
        const s = t.length;
        let i;
        if (s < 126)
          i = new Uint8Array(1), new DataView(i.buffer).setUint8(0, s);
        else if (s < 65536) {
          i = new Uint8Array(3);
          const r = new DataView(i.buffer);
          r.setUint8(0, 126), r.setUint16(1, s);
        } else {
          i = new Uint8Array(9);
          const r = new DataView(i.buffer);
          r.setUint8(0, 127), r.setBigUint64(1, BigInt(s));
        }
        n.data && typeof n.data != "string" && (i[0] |= 128), e.enqueue(i), e.enqueue(t);
      });
    }
  });
}
let Ze;
function Ae(n) {
  return n.reduce((e, t) => e + t.length, 0);
}
function Te(n, e) {
  if (n[0].length === e)
    return n.shift();
  const t = new Uint8Array(e);
  let s = 0;
  for (let i = 0; i < e; i++)
    t[i] = n[0][s++], s === n[0].length && (n.shift(), s = 0);
  return n.length && s < n[0].length && (n[0] = n[0].slice(s)), t;
}
function ai(n, e) {
  Ze || (Ze = new TextDecoder());
  const t = [];
  let s = 0, i = -1, r = !1;
  return new TransformStream({
    transform(o, a) {
      for (t.push(o); ; ) {
        if (s === 0) {
          if (Ae(t) < 1)
            break;
          const l = Te(t, 1);
          r = (l[0] & 128) === 128, i = l[0] & 127, i < 126 ? s = 3 : i === 126 ? s = 1 : s = 2;
        } else if (s === 1) {
          if (Ae(t) < 2)
            break;
          const l = Te(t, 2);
          i = new DataView(l.buffer, l.byteOffset, l.length).getUint16(0), s = 3;
        } else if (s === 2) {
          if (Ae(t) < 8)
            break;
          const l = Te(t, 8), p = new DataView(l.buffer, l.byteOffset, l.length), c = p.getUint32(0);
          if (c > Math.pow(2, 21) - 1) {
            a.enqueue(rt);
            break;
          }
          i = c * Math.pow(2, 32) + p.getUint32(4), s = 3;
        } else {
          if (Ae(t) < i)
            break;
          const l = Te(t, i);
          a.enqueue(Et(r ? l : Ze.decode(l), e)), s = 0;
        }
        if (i === 0 || i > n) {
          a.enqueue(rt);
          break;
        }
      }
    }
  });
}
const ws = 4;
function A(n) {
  if (n) return li(n);
}
function li(n) {
  for (var e in A.prototype)
    n[e] = A.prototype[e];
  return n;
}
A.prototype.on = A.prototype.addEventListener = function(n, e) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + n] = this._callbacks["$" + n] || []).push(e), this;
};
A.prototype.once = function(n, e) {
  function t() {
    this.off(n, t), e.apply(this, arguments);
  }
  return t.fn = e, this.on(n, t), this;
};
A.prototype.off = A.prototype.removeListener = A.prototype.removeAllListeners = A.prototype.removeEventListener = function(n, e) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var t = this._callbacks["$" + n];
  if (!t) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + n], this;
  for (var s, i = 0; i < t.length; i++)
    if (s = t[i], s === e || s.fn === e) {
      t.splice(i, 1);
      break;
    }
  return t.length === 0 && delete this._callbacks["$" + n], this;
};
A.prototype.emit = function(n) {
  this._callbacks = this._callbacks || {};
  for (var e = new Array(arguments.length - 1), t = this._callbacks["$" + n], s = 1; s < arguments.length; s++)
    e[s - 1] = arguments[s];
  if (t) {
    t = t.slice(0);
    for (var s = 0, i = t.length; s < i; ++s)
      t[s].apply(this, e);
  }
  return this;
};
A.prototype.emitReserved = A.prototype.emit;
A.prototype.listeners = function(n) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + n] || [];
};
A.prototype.hasListeners = function(n) {
  return !!this.listeners(n).length;
};
const Ue = typeof Promise == "function" && typeof Promise.resolve == "function" ? (e) => Promise.resolve().then(e) : (e, t) => t(e, 0), L = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), ci = "arraybuffer";
function vs(n, ...e) {
  return e.reduce((t, s) => (n.hasOwnProperty(s) && (t[s] = n[s]), t), {});
}
const hi = L.setTimeout, pi = L.clearTimeout;
function He(n, e) {
  e.useNativeTimers ? (n.setTimeoutFn = hi.bind(L), n.clearTimeoutFn = pi.bind(L)) : (n.setTimeoutFn = L.setTimeout.bind(L), n.clearTimeoutFn = L.clearTimeout.bind(L));
}
const di = 1.33;
function ui(n) {
  return typeof n == "string" ? fi(n) : Math.ceil((n.byteLength || n.size) * di);
}
function fi(n) {
  let e = 0, t = 0;
  for (let s = 0, i = n.length; s < i; s++)
    e = n.charCodeAt(s), e < 128 ? t += 1 : e < 2048 ? t += 2 : e < 55296 || e >= 57344 ? t += 3 : (s++, t += 4);
  return t;
}
function Es() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function gi(n) {
  let e = "";
  for (let t in n)
    n.hasOwnProperty(t) && (e.length && (e += "&"), e += encodeURIComponent(t) + "=" + encodeURIComponent(n[t]));
  return e;
}
function mi(n) {
  let e = {}, t = n.split("&");
  for (let s = 0, i = t.length; s < i; s++) {
    let r = t[s].split("=");
    e[decodeURIComponent(r[0])] = decodeURIComponent(r.slice(1).join("="));
  }
  return e;
}
class bi extends Error {
  constructor(e, t, s) {
    super(e), this.description = t, this.context = s, this.type = "TransportError";
  }
}
class St extends A {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(e) {
    super(), this.writable = !1, He(this, e), this.opts = e, this.query = e.query, this.socket = e.socket, this.supportsBinary = !e.forceBase64;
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
    return super.emitReserved("error", new bi(e, t, s)), this;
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
    const t = Et(e, this.socket.binaryType);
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
    const t = gi(e);
    return t.length ? "?" + t : "";
  }
}
class xi extends St {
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
    ri(e, this.socket.binaryType).forEach(t), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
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
    this.writable = !1, ii(e, (t) => {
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
    return this.opts.timestampRequests !== !1 && (t[this.opts.timestampParam] = Es()), !this.supportsBinary && !t.sid && (t.b64 = 1), this.createUri(e, t);
  }
}
let Ss = !1;
try {
  Ss = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const ki = Ss;
function yi() {
}
class wi extends xi {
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
    s.on("success", t), s.on("error", (i, r) => {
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
    e.on("data", this.onData.bind(this)), e.on("error", (t, s) => {
      this.onError("xhr poll error", t, s);
    }), this.pollXhr = e;
  }
}
class z extends A {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(e, t, s) {
    super(), this.createRequest = e, He(this, s), this._opts = s, this._method = s.method || "GET", this._uri = t, this._data = s.data !== void 0 ? s.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var e;
    const t = vs(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    t.xdomain = !!this._opts.xd;
    const s = this._xhr = this.createRequest(t);
    try {
      s.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          s.setDisableHeaderCheck && s.setDisableHeaderCheck(!0);
          for (let i in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(i) && s.setRequestHeader(i, this._opts.extraHeaders[i]);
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
        var i;
        s.readyState === 3 && ((i = this._opts.cookieJar) === null || i === void 0 || i.parseCookies(
          // @ts-ignore
          s.getResponseHeader("set-cookie")
        )), s.readyState === 4 && (s.status === 200 || s.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof s.status == "number" ? s.status : 0);
        }, 0));
      }, s.send(this._data);
    } catch (i) {
      this.setTimeoutFn(() => {
        this._onError(i);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = z.requestsCount++, z.requests[this._index] = this);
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
      if (this._xhr.onreadystatechange = yi, e)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete z.requests[this._index], this._xhr = null;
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
z.requestsCount = 0;
z.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", Xt);
  else if (typeof addEventListener == "function") {
    const n = "onpagehide" in L ? "pagehide" : "unload";
    addEventListener(n, Xt, !1);
  }
}
function Xt() {
  for (let n in z.requests)
    z.requests.hasOwnProperty(n) && z.requests[n].abort();
}
const vi = (function() {
  const n = _s({
    xdomain: !1
  });
  return n && n.responseType !== null;
})();
class Ei extends wi {
  constructor(e) {
    super(e);
    const t = e && e.forceBase64;
    this.supportsBinary = vi && !t;
  }
  request(e = {}) {
    return Object.assign(e, { xd: this.xd }, this.opts), new z(_s, this.uri(), e);
  }
}
function _s(n) {
  const e = n.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!e || ki))
      return new XMLHttpRequest();
  } catch {
  }
  if (!e)
    try {
      return new L[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const Cs = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class Si extends St {
  get name() {
    return "websocket";
  }
  doOpen() {
    const e = this.uri(), t = this.opts.protocols, s = Cs ? {} : vs(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (s.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(e, t, s);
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
      const s = e[t], i = t === e.length - 1;
      vt(s, this.supportsBinary, (r) => {
        try {
          this.doWrite(s, r);
        } catch {
        }
        i && Ue(() => {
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
    return this.opts.timestampRequests && (t[this.opts.timestampParam] = Es()), this.supportsBinary || (t.b64 = 1), this.createUri(e, t);
  }
}
const Ye = L.WebSocket || L.MozWebSocket;
class _i extends Si {
  createSocket(e, t, s) {
    return Cs ? new Ye(e, t, s) : t ? new Ye(e, t) : new Ye(e);
  }
  doWrite(e, t) {
    this.ws.send(t);
  }
}
class Ci extends St {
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
        const t = ai(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = e.readable.pipeThrough(t).getReader(), i = oi();
        i.readable.pipeTo(e.writable), this._writer = i.writable.getWriter();
        const r = () => {
          s.read().then(({ done: a, value: l }) => {
            a || (this.onPacket(l), r());
          }).catch((a) => {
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
      const s = e[t], i = t === e.length - 1;
      this._writer.write(s).then(() => {
        i && Ue(() => {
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
const Ai = {
  websocket: _i,
  webtransport: Ci,
  polling: Ei
}, Ti = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Ri = [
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
function ot(n) {
  if (n.length > 8e3)
    throw "URI too long";
  const e = n, t = n.indexOf("["), s = n.indexOf("]");
  t != -1 && s != -1 && (n = n.substring(0, t) + n.substring(t, s).replace(/:/g, ";") + n.substring(s, n.length));
  let i = Ti.exec(n || ""), r = {}, o = 14;
  for (; o--; )
    r[Ri[o]] = i[o] || "";
  return t != -1 && s != -1 && (r.source = e, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = Pi(r, r.path), r.queryKey = Li(r, r.query), r;
}
function Pi(n, e) {
  const t = /\/{2,9}/g, s = e.replace(t, "/").split("/");
  return (e.slice(0, 1) == "/" || e.length === 0) && s.splice(0, 1), e.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function Li(n, e) {
  const t = {};
  return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, i, r) {
    i && (t[i] = r);
  }), t;
}
const at = typeof addEventListener == "function" && typeof removeEventListener == "function", Ne = [];
at && addEventListener("offline", () => {
  Ne.forEach((n) => n());
}, !1);
let As = class oe extends A {
  constructor(e, t = {}) {
    var s, i;
    if (super(), this.binaryType = ci, this.writeBuffer = [], this._prevBufferLen = 0, this._upgrades = [], this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, e && typeof e == "object" && (t = e, e = null), e) {
      const r = ot(e);
      t.hostname = r.host, t.secure = r.protocol === "https" || r.protocol === "wss", t.port = r.port, r.query && (t.query = r.query);
    } else t.host && (t.hostname = ot(t.host).host);
    if (He(this, t), this.secure = t.secure != null ? t.secure : typeof location < "u" && location.protocol === "https:", t.hostname && !t.port && (t.port = this.secure ? "443" : "80"), this.hostname = t.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = t.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), t.transportImplementations && t.transports)
      throw new Error("specifying both 'transportImplementations' and 'transports' options is not supported");
    t.transportImplementations || !((s = t.transports) === null || s === void 0) && s.length && typeof t.transports[0] == "function" ? (this.transports = [], this._transportsByName = /* @__PURE__ */ Object.create(null), ((i = t.transportImplementations) !== null && i !== void 0 ? i : t.transports).forEach((r) => {
      const o = r.prototype.name;
      this.transports.push(o), this._transportsByName[o] = r;
    })) : (this.transports = t.transports ? [...t.transports] : ["polling", "websocket", "webtransport"], this._transportsByName = Ai), this.opts = Object.assign({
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
    }, t), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = mi(this.opts.query)), at && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, Ne.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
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
    t.EIO = ws, t.transport = e, this.id && (t.sid = this.id);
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
    const e = this.opts.rememberUpgrade && oe.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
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
    oe.priorWebsocketSuccess = !1;
    const i = () => {
      s || (t.send([{ type: "ping", data: "probe" }]), t.once("packet", (h) => {
        if (!s)
          if (h.type === "pong" && h.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", t), !t)
              return;
            oe.priorWebsocketSuccess = t.name === "websocket", this.transport.pause(() => {
              s || this.readyState !== "closed" && (c(), this.setTransport(t), t.send([{ type: "upgrade" }]), this.emitReserved("upgrade", t), t = null, this.upgrading = !1, this.flush());
            });
          } else {
            const f = new Error("probe error");
            f.transport = t.name, this.emitReserved("upgradeError", f);
          }
      }));
    };
    function r() {
      s || (s = !0, c(), t.close(), t = null);
    }
    const o = (h) => {
      const f = new Error("probe error: " + h);
      f.transport = t.name, r(), this.emitReserved("upgradeError", f);
    };
    function a() {
      o("transport closed");
    }
    function l() {
      o("socket closed");
    }
    function p(h) {
      t && h.name !== t.name && r();
    }
    const c = () => {
      t.removeListener("open", i), t.removeListener("error", o), t.removeListener("close", a), this.off("close", l), this.off("upgrading", p);
    };
    t.once("open", i), t.once("error", o), t.once("close", a), this.once("close", l), this.once("upgrading", p), this._upgrades.indexOf("webtransport") !== -1 && e !== "webtransport" ? this.setTimeoutFn(() => {
      s || t.open();
    }, 200) : t.open();
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    if (this.readyState = "open", oe.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush(), this.readyState === "open" && this.opts.upgrade)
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
      const i = this.writeBuffer[s].data;
      if (i && (t += ui(i)), s > 0 && t > this._maxPayload)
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
    return e && (this._pingTimeoutTime = 0, Ue(() => {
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
  _sendPacket(e, t, s, i) {
    if (typeof t == "function" && (i = t, t = void 0), typeof s == "function" && (i = s, s = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    s = s || {}, s.compress = s.compress !== !1;
    const r = {
      type: e,
      data: t,
      options: s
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
    if (oe.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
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
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), at && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const s = Ne.indexOf(this._offlineEventListener);
        s !== -1 && Ne.splice(s, 1);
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
As.protocol = ws;
function $i(n, e = "", t) {
  let s = n;
  t = t || typeof location < "u" && location, n == null && (n = t.protocol + "//" + t.host), typeof n == "string" && (n.charAt(0) === "/" && (n.charAt(1) === "/" ? n = t.protocol + n : n = t.host + n), /^(https?|wss?):\/\//.test(n) || (typeof t < "u" ? n = t.protocol + "//" + n : n = "https://" + n), s = ot(n)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + e, s.href = s.protocol + "://" + r + (t && t.port === s.port ? "" : ":" + s.port), s;
}
const Ni = typeof ArrayBuffer == "function", Bi = (n) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(n) : n.buffer instanceof ArrayBuffer, Ts = Object.prototype.toString, Ii = typeof Blob == "function" || typeof Blob < "u" && Ts.call(Blob) === "[object BlobConstructor]", Oi = typeof File == "function" || typeof File < "u" && Ts.call(File) === "[object FileConstructor]";
function _t(n) {
  return Ni && (n instanceof ArrayBuffer || Bi(n)) || Ii && n instanceof Blob || Oi && n instanceof File;
}
function Be(n, e) {
  if (!n || typeof n != "object")
    return !1;
  if (Array.isArray(n)) {
    for (let t = 0, s = n.length; t < s; t++)
      if (Be(n[t]))
        return !0;
    return !1;
  }
  if (_t(n))
    return !0;
  if (n.toJSON && typeof n.toJSON == "function" && arguments.length === 1)
    return Be(n.toJSON(), !0);
  for (const t in n)
    if (Object.prototype.hasOwnProperty.call(n, t) && Be(n[t]))
      return !0;
  return !1;
}
function qi(n) {
  const e = [], t = n.data, s = n;
  return s.data = Ie(t, e), s.attachments = e.length, { packet: s, buffers: e };
}
function Ie(n, e, t) {
  if (!n)
    return n;
  if (_t(n)) {
    const s = { _placeholder: !0, num: e.length };
    return e.push(n), s;
  } else if (Array.isArray(n)) {
    const s = new Array(n.length);
    for (let i = 0; i < n.length; i++)
      s[i] = Ie(n[i], e);
    return s;
  } else if (typeof n == "object" && !(n instanceof Date)) {
    if (n.toJSON && typeof n.toJSON == "function" && !t)
      return Ie(n.toJSON(), e, !0);
    const s = {};
    for (const i in n)
      Object.prototype.hasOwnProperty.call(n, i) && (s[i] = Ie(n[i], e));
    return s;
  }
  return n;
}
function zi(n, e) {
  return n.data = lt(n.data, e), delete n.attachments, n;
}
function lt(n, e) {
  if (!n)
    return n;
  if (n && n._placeholder === !0) {
    if (typeof n.num == "number" && n.num >= 0 && n.num < e.length)
      return e[n.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(n))
    for (let t = 0; t < n.length; t++)
      n[t] = lt(n[t], e);
  else if (typeof n == "object")
    for (const t in n)
      Object.prototype.hasOwnProperty.call(n, t) && (n[t] = lt(n[t], e));
  return n;
}
const Mi = [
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
var y;
(function(n) {
  n[n.CONNECT = 0] = "CONNECT", n[n.DISCONNECT = 1] = "DISCONNECT", n[n.EVENT = 2] = "EVENT", n[n.ACK = 3] = "ACK", n[n.CONNECT_ERROR = 4] = "CONNECT_ERROR", n[n.BINARY_EVENT = 5] = "BINARY_EVENT", n[n.BINARY_ACK = 6] = "BINARY_ACK";
})(y || (y = {}));
class Fi {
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
    return (e.type === y.EVENT || e.type === y.ACK) && Be(e) ? this.encodeAsBinary({
      type: e.type === y.EVENT ? y.BINARY_EVENT : y.BINARY_ACK,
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
    return (e.type === y.BINARY_EVENT || e.type === y.BINARY_ACK) && (t += e.attachments + "-"), e.nsp && e.nsp !== "/" && (t += e.nsp + ","), e.id != null && (t += e.id), e.data != null && (t += JSON.stringify(e.data, this.replacer)), t;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(e) {
    const t = qi(e), s = this.encodeAsString(t.packet), i = t.buffers;
    return i.unshift(s), i;
  }
}
class Ct extends A {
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
      const s = t.type === y.BINARY_EVENT;
      s || t.type === y.BINARY_ACK ? (t.type = s ? y.EVENT : y.ACK, this.reconstructor = new Di(t)) : super.emitReserved("decoded", t);
    } else if (_t(e) || e.base64)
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
    if (y[s.type] === void 0)
      throw new Error("unknown packet type " + s.type);
    if (s.type === y.BINARY_EVENT || s.type === y.BINARY_ACK) {
      const r = t + 1;
      for (; e.charAt(++t) !== "-" && t != e.length; )
        ;
      const o = e.substring(r, t);
      if (o != Number(o) || e.charAt(t) !== "-")
        throw new Error("Illegal attachments");
      const a = Number(o);
      if (!Ui(a) || a < 1)
        throw new Error("Illegal attachments");
      if (a > this.opts.maxAttachments)
        throw new Error("too many attachments");
      s.attachments = a;
    }
    if (e.charAt(t + 1) === "/") {
      const r = t + 1;
      for (; ++t && !(e.charAt(t) === "," || t === e.length); )
        ;
      s.nsp = e.substring(r, t);
    } else
      s.nsp = "/";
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
      s.id = Number(e.substring(r, t + 1));
    }
    if (e.charAt(++t)) {
      const r = this.tryParse(e.substr(t));
      if (Ct.isPayloadValid(s.type, r))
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
      case y.CONNECT:
        return Gt(t);
      case y.DISCONNECT:
        return t === void 0;
      case y.CONNECT_ERROR:
        return typeof t == "string" || Gt(t);
      case y.EVENT:
      case y.BINARY_EVENT:
        return Array.isArray(t) && (typeof t[0] == "number" || typeof t[0] == "string" && Mi.indexOf(t[0]) === -1);
      case y.ACK:
      case y.BINARY_ACK:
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
class Di {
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
      const t = zi(this.reconPack, this.buffers);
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
const Ui = Number.isInteger || function(n) {
  return typeof n == "number" && isFinite(n) && Math.floor(n) === n;
};
function Gt(n) {
  return Object.prototype.toString.call(n) === "[object Object]";
}
const Hi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Ct,
  Encoder: Fi,
  get PacketType() {
    return y;
  }
}, Symbol.toStringTag, { value: "Module" }));
function N(n, e, t) {
  return n.on(e, t), function() {
    n.off(e, t);
  };
}
const Wi = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Rs extends A {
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
      N(e, "open", this.onopen.bind(this)),
      N(e, "packet", this.onpacket.bind(this)),
      N(e, "error", this.onerror.bind(this)),
      N(e, "close", this.onclose.bind(this))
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
    var s, i, r;
    if (Wi.hasOwnProperty(e))
      throw new Error('"' + e.toString() + '" is a reserved event name');
    if (t.unshift(e), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(t), this;
    const o = {
      type: y.EVENT,
      data: t
    };
    if (o.options = {}, o.options.compress = this.flags.compress !== !1, typeof t[t.length - 1] == "function") {
      const c = this.ids++, h = t.pop();
      this._registerAckCallback(c, h), o.id = c;
    }
    const a = (i = (s = this.io.engine) === null || s === void 0 ? void 0 : s.transport) === null || i === void 0 ? void 0 : i.writable, l = this.connected && !(!((r = this.io.engine) === null || r === void 0) && r._hasPingExpired());
    return this.flags.volatile && !a || (l ? (this.notifyOutgoingListeners(o), this.packet(o)) : this.sendBuffer.push(o)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(e, t) {
    var s;
    const i = (s = this.flags.timeout) !== null && s !== void 0 ? s : this._opts.ackTimeout;
    if (i === void 0) {
      this.acks[e] = t;
      return;
    }
    const r = this.io.setTimeoutFn(() => {
      delete this.acks[e];
      for (let a = 0; a < this.sendBuffer.length; a++)
        this.sendBuffer[a].id === e && this.sendBuffer.splice(a, 1);
      t.call(this, new Error("operation has timed out"));
    }, i), o = (...a) => {
      this.io.clearTimeoutFn(r), t.apply(this, a);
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
    return new Promise((s, i) => {
      const r = (o, a) => o ? i(o) : s(a);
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
    e.push((i, ...r) => (this._queue[0], i !== null ? s.tryCount > this._opts.retries && (this._queue.shift(), t && t(i)) : (this._queue.shift(), t && t(null, ...r)), s.pending = !1, this._drainQueue())), this._queue.push(s), this._drainQueue();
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
      type: y.CONNECT,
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
        case y.CONNECT:
          e.data && e.data.sid ? this.onconnect(e.data.sid, e.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case y.EVENT:
        case y.BINARY_EVENT:
          this.onevent(e);
          break;
        case y.ACK:
        case y.BINARY_ACK:
          this.onack(e);
          break;
        case y.DISCONNECT:
          this.ondisconnect();
          break;
        case y.CONNECT_ERROR:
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
    return function(...i) {
      s || (s = !0, t.packet({
        type: y.ACK,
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
    return this.connected && this.packet({ type: y.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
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
function he(n) {
  n = n || {}, this.ms = n.min || 100, this.max = n.max || 1e4, this.factor = n.factor || 2, this.jitter = n.jitter > 0 && n.jitter <= 1 ? n.jitter : 0, this.attempts = 0;
}
he.prototype.duration = function() {
  var n = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var e = Math.random(), t = Math.floor(e * this.jitter * n);
    n = (Math.floor(e * 10) & 1) == 0 ? n - t : n + t;
  }
  return Math.min(n, this.max) | 0;
};
he.prototype.reset = function() {
  this.attempts = 0;
};
he.prototype.setMin = function(n) {
  this.ms = n;
};
he.prototype.setMax = function(n) {
  this.max = n;
};
he.prototype.setJitter = function(n) {
  this.jitter = n;
};
class ct extends A {
  constructor(e, t) {
    var s;
    super(), this.nsps = {}, this.subs = [], e && typeof e == "object" && (t = e, e = void 0), t = t || {}, t.path = t.path || "/socket.io", this.opts = t, He(this, t), this.reconnection(t.reconnection !== !1), this.reconnectionAttempts(t.reconnectionAttempts || 1 / 0), this.reconnectionDelay(t.reconnectionDelay || 1e3), this.reconnectionDelayMax(t.reconnectionDelayMax || 5e3), this.randomizationFactor((s = t.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new he({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(t.timeout == null ? 2e4 : t.timeout), this._readyState = "closed", this.uri = e;
    const i = t.parser || Hi;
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
    this.engine = new As(this.uri, this.opts);
    const t = this.engine, s = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = N(t, "open", function() {
      s.onopen(), e && e();
    }), r = (a) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", a), e ? e(a) : this.maybeReconnectOnOpen();
    }, o = N(t, "error", r);
    if (this._timeout !== !1) {
      const a = this._timeout, l = this.setTimeoutFn(() => {
        i(), r(new Error("timeout")), t.close();
      }, a);
      this.opts.autoUnref && l.unref(), this.subs.push(() => {
        this.clearTimeoutFn(l);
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
      N(e, "ping", this.onping.bind(this)),
      N(e, "data", this.ondata.bind(this)),
      N(e, "error", this.onerror.bind(this)),
      N(e, "close", this.onclose.bind(this)),
      // @ts-ignore
      N(this.decoder, "decoded", this.ondecoded.bind(this))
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
    Ue(() => {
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
    return s ? this._autoConnect && !s.active && s.connect() : (s = new Rs(this, e, t), this.nsps[e] = s), s;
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
        e.skipReconnect || (this.emitReserved("reconnect_attempt", e.backoff.attempts), !e.skipReconnect && e.open((i) => {
          i ? (e._reconnecting = !1, e.reconnect(), this.emitReserved("reconnect_error", i)) : e.onreconnect();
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
const be = {};
function Oe(n, e) {
  typeof n == "object" && (e = n, n = void 0), e = e || {};
  const t = $i(n, e.path || "/socket.io"), s = t.source, i = t.id, r = t.path, o = be[i] && r in be[i].nsps, a = e.forceNew || e["force new connection"] || e.multiplex === !1 || o;
  let l;
  return a ? l = new ct(s, e) : (be[i] || (be[i] = new ct(s, e)), l = be[i]), t.query && !e.query && (e.query = t.queryKey), l.socket(t.path, e);
}
Object.assign(Oe, {
  Manager: ct,
  Socket: Rs,
  io: Oe,
  connect: Oe
});
class ji {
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
  connect({ identifier: e, token: t, siteKey: s, type: i }) {
    return this.socket || !e || !this.socketUrl ? this.socket : (this.socket = Oe(this.socketUrl, {
      query: { user_id: e },
      auth: { token: t, siteKey: s, type: i, ...this.headers },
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
      const i = setTimeout(r, e);
      function r() {
        clearTimeout(i), t.off("connect", r), s();
      }
      t.once("connect", r);
    });
  }
  disconnect() {
    var e;
    (e = this.socket) == null || e.disconnect(), this.socket = null;
  }
}
const Ki = ':host{--csn-brand: #237697;--csn-brand-dark: #1a5a73;--csn-brand-red-dark: #b91c1c;--csn-surface-blue: #e5f7ff;--csn-surface-cream-2: #fbf1de;--csn-surface-muted: #f5f5f2;--csn-ink: #1f1f1d;--csn-ink-muted: #6b6a67;--csn-line: #e7e6e2;--csn-success: #16a34a;--csn-success-dark: #15803d;--csn-surface-green: #f0fdf4;--csn-line-green: #bbf7d0;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--csn-ink)}*,*:before,*:after{box-sizing:border-box}button{font:inherit}.csn-bubble{position:fixed;bottom:var(--csn-offset-bottom, 24px);right:var(--csn-offset-right, 16px);z-index:50;display:inline-flex;align-items:center;gap:10px;padding:14px 20px;border:0;border-radius:999px;background:var(--csn-brand);color:#fff;font-size:14px;font-weight:500;cursor:pointer;box-shadow:0 8px 24px #0000002e;transition:background .15s ease,opacity .2s ease,transform .2s ease}.csn-bubble:hover{background:var(--csn-brand-dark)}.csn-bubble[hidden]{display:none}:host([data-position="bottom-left"]) .csn-bubble{right:auto;left:var(--csn-offset-left, 16px)}:host([data-position="top-right"]) .csn-bubble{bottom:auto;top:var(--csn-offset-top, 24px)}:host([data-position="top-left"]) .csn-bubble{bottom:auto;top:var(--csn-offset-top, 24px);right:auto;left:var(--csn-offset-left, 16px)}@media(min-width:640px){.csn-bubble{right:var(--csn-offset-right, 24px)}:host([data-position="bottom-left"]) .csn-bubble{left:var(--csn-offset-left, 24px)}:host([data-position="top-left"]) .csn-bubble{left:var(--csn-offset-left, 24px)}}.csn-panel{position:fixed;z-index:60;display:flex;flex-direction:column;overflow:hidden;background:#fff;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);max-width:calc(100vw - 24px);max-width:calc(100dvw - 24px);transform-origin:bottom right;transition:opacity .2s ease-out,transform .2s ease-out,width .2s ease-out,height .2s ease-out,top .2s ease-out,right .2s ease-out,bottom .2s ease-out,left .2s ease-out,border-radius .2s ease-out}.csn-panel[hidden]{display:none}:host([data-position="bottom-left"]) .csn-panel{transform-origin:bottom left}:host([data-position="top-right"]) .csn-panel{transform-origin:top right}:host([data-position="top-left"]) .csn-panel{transform-origin:top left}@media(max-width:639px){.csn-panel{--csn-safe-top: env(safe-area-inset-top, 0px);--csn-safe-right: env(safe-area-inset-right, 0px);--csn-safe-bottom: env(safe-area-inset-bottom, 0px);--csn-safe-left: env(safe-area-inset-left, 0px);right:calc(12px + var(--csn-safe-right));bottom:calc(12px + var(--csn-safe-bottom));left:calc(12px + var(--csn-safe-left));width:auto;height:calc(100vh - 24px - var(--csn-safe-top) - var(--csn-safe-bottom));height:calc(100dvh - 24px - var(--csn-safe-top) - var(--csn-safe-bottom));border-radius:22px;box-shadow:0 24px 64px #00000040}:host([data-position^="top-"]) .csn-panel{top:calc(12px + var(--csn-safe-top));bottom:auto}.csn-panel.csn-expanded,:host([data-position^="top-"]) .csn-panel.csn-expanded{top:var(--csn-safe-top);right:0;bottom:auto;left:0;height:calc(100vh - var(--csn-safe-top) - var(--csn-safe-bottom));height:calc(100dvh - var(--csn-safe-top) - var(--csn-safe-bottom));max-height:calc(100vh - var(--csn-safe-top) - var(--csn-safe-bottom));max-height:calc(100dvh - var(--csn-safe-top) - var(--csn-safe-bottom));max-width:100vw;max-width:100dvw;border-radius:0;box-shadow:none}}@media(min-width:640px){.csn-panel{inset:auto;right:var(--csn-offset-right, 20px);bottom:var(--csn-offset-bottom, 20px);width:min(480px,calc(100vw - 40px));width:min(480px,calc(100dvw - 40px));height:min(720px,calc(100vh - 40px));height:min(720px,calc(100dvh - 40px));border-radius:22px;box-shadow:0 24px 64px #00000040}.csn-panel.csn-expanded{width:min(880px,calc(100vw - 40px));width:min(880px,calc(100dvw - 40px));height:calc(100vh - 40px);height:calc(100dvh - 40px)}:host([data-position="bottom-left"]) .csn-panel{right:auto;left:var(--csn-offset-left, 20px)}:host([data-position="top-right"]) .csn-panel{bottom:auto;top:var(--csn-offset-top, 20px);height:min(720px,calc(100vh - var(--csn-offset-top, 20px) - 20px));height:min(720px,calc(100dvh - var(--csn-offset-top, 20px) - 20px))}:host([data-position="top-right"]) .csn-panel.csn-expanded{height:calc(100vh - var(--csn-offset-top, 20px) - 20px);height:calc(100dvh - var(--csn-offset-top, 20px) - 20px)}:host([data-position="top-left"]) .csn-panel{bottom:auto;top:var(--csn-offset-top, 20px);right:auto;left:var(--csn-offset-left, 20px);height:min(720px,calc(100vh - var(--csn-offset-top, 20px) - 20px));height:min(720px,calc(100dvh - var(--csn-offset-top, 20px) - 20px))}:host([data-position="top-left"]) .csn-panel.csn-expanded{height:calc(100vh - var(--csn-offset-top, 20px) - 20px);height:calc(100dvh - var(--csn-offset-top, 20px) - 20px)}}.csn-panel.csn-entering{opacity:0;transform:translateY(12px) scale(.95)}:host([data-position^="top-"]) .csn-panel.csn-entering{transform:translateY(-12px) scale(.95)}.csn-header{position:relative;display:flex;align-items:center;gap:12px;padding:18px 20px;background:var(--csn-brand);color:#fff}.csn-avatar{display:grid;flex-shrink:0;place-items:center;width:48px;height:48px;padding:6px;border-radius:999px;background:#fff;color:var(--csn-brand)}.csn-avatar img,.csn-avatar svg{width:100%;height:100%;object-fit:contain}.csn-header-text{min-width:0;flex:1}.csn-header-text h2{margin:0;padding-right:40px;font-size:24px;font-weight:700;line-height:1.2}.csn-header-text p{margin:0;font-size:14px;line-height:1.4;color:#ffffffe6}@media(min-width:640px){.csn-header-text h2{padding-right:64px}.csn-header-text p{font-size:16px}}.csn-header-actions{position:absolute;top:12px;right:12px;display:flex;align-items:center;gap:4px}.csn-icon-btn{padding:4px;border:0;border-radius:6px;background:transparent;color:#ffffffd9;cursor:pointer;transition:background .15s ease,color .15s ease}.csn-icon-btn:hover{background:#ffffff26;color:#fff}@media(max-width:639px){.csn-header-text h2{padding-right:72px}}.csn-scroller{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:16px}.csn-messages{display:flex;flex-direction:column;gap:10px}.csn-message{max-width:85%;padding:12px 15px;border-radius:14px;font-size:14.5px;line-height:1.45;white-space:pre-line;overflow-wrap:break-word;animation:csn-message-in .2s ease-out}.csn-message-user{align-self:flex-end;background:var(--csn-surface-cream-2)}.csn-message-bot{align-self:flex-start;background:var(--csn-surface-blue)}.csn-message-link{color:var(--csn-brand-dark);text-decoration:underline;overflow-wrap:anywhere}.csn-message-link:hover{color:var(--csn-brand)}.csn-markdown{white-space:normal}.csn-markdown>*,.csn-markdown li>*{margin:0}.csn-markdown>*+*,.csn-markdown li>*+*{margin-top:8px}.csn-markdown ul,.csn-markdown ol{padding-left:20px}.csn-markdown li+li{margin-top:4px}.csn-markdown li::marker{color:var(--csn-brand)}.csn-markdown strong{font-weight:600}.csn-markdown code{padding:1px 4px;border-radius:4px;background:#0000000f;font-size:13px}.csn-markdown pre{overflow-x:auto;padding:8px 10px;border-radius:8px;background:#0000000f}.csn-markdown pre code{padding:0;background:none}.csn-markdown blockquote{padding-left:10px;border-left:3px solid var(--csn-line);color:var(--csn-ink-muted)}.csn-markdown hr{border:0;border-top:1px solid var(--csn-line)}.csn-file-link{display:block;margin-top:4px;color:inherit}.csn-message-media-button{display:block;max-width:100%;margin-top:8px;padding:0;border:0;background:transparent;cursor:zoom-in}.csn-message-media-button:focus-visible{outline:2px solid var(--csn-brand);outline-offset:2px;border-radius:10px}.csn-message-media{display:block;max-width:100%;max-height:320px;border-radius:10px}.csn-message-image{width:auto;height:auto;object-fit:contain;cursor:zoom-in}.csn-message-video{width:100%;margin-top:8px;background:#000}.csn-media-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;margin-top:8px}.csn-media-grid .csn-message-media-button{width:100%;margin-top:0}.csn-media-grid .csn-message-image{width:100%;max-height:none;aspect-ratio:1;border-radius:8px;object-fit:cover}.csn-upload-progress{display:block;height:3px;margin-top:8px;overflow:hidden;border-radius:999px;background:var(--csn-line)}.csn-upload-progress>span{display:block;width:0;height:100%;background:var(--csn-brand);transition:width .2s ease}.csn-panel.csn-dropping{outline:2px dashed var(--csn-brand);outline-offset:-6px}.csn-pdf-preview{position:relative;display:flex;flex-direction:column;width:100%;max-width:100%;height:220px;margin-top:8px;overflow:hidden;border:1px solid var(--csn-line);border-radius:10px;background:#ffffffa6}.csn-pdf-preview-frame{flex:1;width:100%;min-height:0;border:0;background:#fff;pointer-events:none}.csn-pdf-preview-open{position:absolute;top:0;right:0;bottom:36px;left:0;padding:0;border:0;background:transparent;cursor:zoom-in}.csn-pdf-preview-open:focus-visible{outline:2px solid var(--csn-brand);outline-offset:-2px}.csn-pdf-preview-name{display:block;flex:none;height:36px;padding:8px 10px;overflow:hidden;border-top:1px solid var(--csn-line);color:inherit;font-size:13px;font-weight:600;line-height:20px;text-decoration:none;text-overflow:ellipsis;white-space:nowrap}.csn-pdf-preview-name:hover{color:var(--csn-brand-dark);text-decoration:underline}.csn-link-preview{display:block;margin-top:8px;overflow:hidden;border:1px solid var(--csn-line);border-radius:10px;background:#ffffffa6;color:inherit;text-decoration:none}.csn-link-preview:hover{border-color:var(--csn-brand)}.csn-link-preview-image{display:block;width:100%;max-height:160px;object-fit:cover}.csn-link-preview-body{display:block;padding:8px 10px}.csn-link-preview-site{display:block;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--csn-ink-muted)}.csn-link-preview-title{display:-webkit-box;margin-top:2px;overflow:hidden;font-size:14px;font-weight:600;line-height:1.35;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}.csn-link-preview-description{display:-webkit-box;margin-top:2px;overflow:hidden;font-size:13px;line-height:1.4;color:var(--csn-ink-muted);-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}.csn-message small{display:block;margin-top:6px;font-size:12px;color:var(--csn-ink-muted)}@keyframes csn-message-in{0%{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}.csn-typing{display:flex;align-self:flex-start;gap:4px;padding:14px;border-radius:14px;background:var(--csn-surface-blue);animation:csn-message-in .2s ease-out}.csn-typing span{width:7px;height:7px;border-radius:999px;background:var(--csn-ink-muted);animation:csn-typing-dot 1s infinite}.csn-typing span:nth-child(2){animation-delay:.15s}.csn-typing span:nth-child(3){animation-delay:.3s}@keyframes csn-typing-dot{0%,60%,to{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}.csn-step-form{padding:12px;border:1px solid var(--csn-line);border-radius:14px;background:#fff;animation:csn-message-in .2s ease-out}.csn-phone-row{display:flex;overflow:hidden;border:1.5px solid var(--csn-line);border-radius:10px;transition:border-color .15s ease}.csn-phone-row:focus-within{border-color:var(--csn-brand)}.csn-phone-prefix{padding:12px;background:var(--csn-surface-muted);font-size:14px;white-space:nowrap}.csn-step-form input{min-width:0;flex:1;padding:12px;border:0;background:transparent;color:var(--csn-ink);font-size:15px;outline:none}.csn-step-form input::placeholder{color:var(--csn-ink-muted)}@media(pointer:coarse){.csn-step-form input{font-size:16px}}.csn-name-input{width:100%;padding:12px;border:1.5px solid var(--csn-line);border-radius:10px;background:transparent;transition:border-color .15s ease}.csn-name-input:focus{border-color:var(--csn-brand)}.csn-error{margin:6px 0 0;font-size:12.5px;color:var(--csn-brand-red-dark)}.csn-privacy{margin:8px 0 0;font-size:12px;color:var(--csn-ink-muted)}.csn-form-actions{display:flex;gap:8px;margin-top:10px}.csn-btn{flex:1;padding:10px 16px;border:1.5px solid transparent;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer;transition:background .15s ease,color .15s ease}.csn-btn-teal{background:var(--csn-brand);color:#fff}.csn-btn-teal:hover{background:var(--csn-brand-dark)}.csn-btn-outline-teal{border-color:var(--csn-brand);background:#fff;color:var(--csn-brand)}.csn-btn-outline-teal:hover{background:var(--csn-surface-blue)}.csn-cards{position:relative}.csn-cards-track{display:flex;gap:10px;margin:0 -16px;padding:2px 16px 6px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;scrollbar-width:none}.csn-cards-track::-webkit-scrollbar{display:none}.csn-cards-arrow{position:absolute;top:calc(50% - 2px);z-index:1;display:grid;place-items:center;width:36px;height:36px;padding:0;border:1px solid var(--csn-line);border-radius:999px;background:#fff;box-shadow:0 2px 8px #0000002e;color:var(--csn-brand-dark);cursor:pointer;transform:translateY(-50%);transition:opacity .15s ease,visibility .15s ease,background .15s ease,color .15s ease}@media(hover:hover){.csn-cards-arrow:hover{border-color:var(--csn-brand);background:var(--csn-brand);color:#fff}}.csn-cards-arrow:focus-visible{outline:2px solid var(--csn-brand);outline-offset:2px}.csn-cards-arrow[hidden]{display:grid;opacity:0;visibility:hidden;pointer-events:none}.csn-cards-prev{left:-10px}.csn-cards-next{right:-10px}.csn-links{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin:2px 0 6px}.csn-links-top{margin:6px 0 2px}.csn-link-btn{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:10px 18px;border-radius:10px;background:var(--csn-brand);color:#fff;font-size:15px;font-weight:600;text-decoration:none;transition:background .15s ease}.csn-link-btn:hover{background:var(--csn-brand-dark)}.csn-link-btn:focus-visible{outline:2px solid var(--csn-brand-dark);outline-offset:2px}.csn-enrolled{display:flex;flex-direction:column;gap:12px;box-sizing:border-box;width:85%;padding:14px;border:1px solid var(--csn-line-green);border-radius:14px;background:var(--csn-surface-green)}.csn-enrolled-head{display:flex;align-items:center;gap:12px}.csn-enrolled-tick{display:inline-flex;flex:none;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:var(--csn-success);color:#fff}.csn-enrolled-text{display:flex;flex-direction:column;gap:2px;min-width:0;font-size:14px;line-height:1.35;overflow-wrap:break-word}.csn-enrolled-text strong{color:var(--csn-success-dark);font-size:15px}.csn-enrolled .csn-link-btn{justify-content:center}.csn-card{display:flex;flex:0 0 210px;flex-direction:column;overflow:hidden;border:1px solid var(--csn-line);border-radius:12px;background:#fff;color:var(--csn-ink);text-decoration:none;scroll-snap-align:start;transition:border-color .15s ease,box-shadow .15s ease}.csn-card:hover{border-color:var(--csn-brand);box-shadow:0 2px 10px #00000014}.csn-card:focus-visible{outline:2px solid var(--csn-brand);outline-offset:2px}.csn-card-open{display:flex;flex:1;flex-direction:column;color:inherit;text-decoration:none}.csn-card-open:focus-visible{outline:2px solid var(--csn-brand);outline-offset:-2px;border-radius:12px 12px 0 0}.csn-card-enroll{min-height:40px;margin:0 12px 12px;padding:8px 12px;border:0;border-radius:8px;background:var(--csn-brand);color:#fff;font-size:14px;font-weight:600;cursor:pointer;transition:background .15s ease}.csn-card-enroll:hover{background:var(--csn-brand-dark)}.csn-card-enroll:focus-visible{outline:2px solid var(--csn-brand-dark);outline-offset:2px}.csn-card-media{aspect-ratio:16 / 9;background:var(--csn-surface-blue)}.csn-card-media img{display:block;width:100%;height:100%;object-fit:cover}.csn-card-date{padding:12px 12px 10px;background:var(--csn-surface-blue);color:var(--csn-brand-dark);font-size:17px;font-weight:700;line-height:1.2}.csn-card-body{display:flex;flex:1;flex-direction:column;gap:4px;padding:10px 12px 12px}.csn-card-title{display:-webkit-box;overflow:hidden;font-size:14px;font-weight:600;line-height:1.3;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2}.csn-card-meta{color:var(--csn-ink-muted);font-size:12.5px;line-height:1.3}.csn-card-price{font-size:14px;font-weight:600}.csn-card-price s{margin-right:6px;color:var(--csn-ink-muted);font-weight:400}.csn-card-action{margin-top:auto;padding-top:6px;color:var(--csn-brand-dark);font-size:13px;font-weight:600}.csn-suggestions{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px}.csn-suggestions[hidden]{display:none}.csn-suggestion{padding:8px 14px;border:1px solid var(--csn-line);border-radius:999px;background:#fff;color:var(--csn-ink);font-size:13.5px;line-height:1.3;cursor:pointer;transition:border-color .15s ease}.csn-suggestion:hover{border-color:var(--csn-brand)}.csn-composer{display:flex;align-items:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--csn-line)}.csn-composer textarea{min-width:0;flex:1;height:46px;padding:11px;border:1.5px solid var(--csn-line);border-radius:12px;background:#fff;color:var(--csn-ink);font:inherit;font-size:14.5px;line-height:20px;resize:none;outline:none;transition:border-color .15s ease}.csn-composer textarea:focus{border-color:var(--csn-brand)}.csn-composer textarea:disabled{background:var(--csn-surface-muted)}.csn-composer textarea::placeholder{color:var(--csn-ink-muted)}@media(pointer:coarse){.csn-composer textarea{font-size:16px}}.csn-send{display:grid;flex-shrink:0;place-items:center;width:46px;height:46px;border:0;border-radius:12px;background:var(--csn-brand);color:#fff;transition:background .15s ease,opacity .15s ease}.csn-send:enabled{cursor:pointer}.csn-send:enabled:hover{background:var(--csn-brand-dark)}.csn-send:disabled{opacity:.4}.csn-attach{display:grid;flex-shrink:0;place-items:center;width:46px;height:46px;border:1.5px solid var(--csn-line);border-radius:12px;background:#fff;color:var(--csn-brand);transition:border-color .15s ease,opacity .15s ease}.csn-attach[hidden]{display:none}.csn-attach:enabled{cursor:pointer}.csn-attach:enabled:hover{border-color:var(--csn-brand)}.csn-attach:disabled{opacity:.4}.csn-attachment-input{display:none}.csn-attachment-previews{display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px 0}.csn-attachment-previews[hidden]{display:none}.csn-attachment-chip{display:flex;align-items:center;gap:8px;max-width:100%;padding:6px 8px 6px 6px;border:1px solid var(--csn-line);border-radius:12px;background:var(--csn-surface-muted)}.csn-attachment-thumb{flex-shrink:0;width:40px;height:40px;border-radius:8px;object-fit:cover}.csn-attachment-meta{display:flex;flex-direction:column;min-width:0;line-height:1.25}.csn-attachment-name{max-width:160px;overflow:hidden;color:var(--csn-ink);font-size:13px;font-weight:500;text-overflow:ellipsis;white-space:nowrap}.csn-attachment-size{color:var(--csn-ink-muted);font-size:12px}.csn-attachment-remove{display:grid;flex-shrink:0;place-items:center;width:24px;height:24px;padding:0;border:0;border-radius:999px;background:transparent;color:var(--csn-ink-muted);font-size:18px;line-height:1;cursor:pointer}.csn-attachment-remove:hover{background:var(--csn-line);color:var(--csn-ink)}.csn-lightbox{position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:grid;place-items:center;padding:24px;background:#000000e0;opacity:0;transition:opacity .22s ease-out}.csn-lightbox.csn-lightbox-open{opacity:1}.csn-lightbox[hidden]{display:none}.csn-lightbox-image{display:block;max-width:92vw;max-height:92vh;border-radius:10px;object-fit:contain;box-shadow:0 24px 64px #00000073;opacity:0;transform:scale(.96);transition:opacity .22s ease-out,transform .22s ease-out}.csn-lightbox.csn-lightbox-open .csn-lightbox-image,.csn-lightbox.csn-lightbox-open .csn-lightbox-pdf{opacity:1;transform:scale(1)}.csn-lightbox-image[hidden],.csn-lightbox-pdf[hidden]{display:none}.csn-lightbox-pdf{display:block;width:92vw;height:92vh;max-width:92vw;max-height:92vh;border:0;border-radius:10px;background:#fff;box-shadow:0 24px 64px #00000073;opacity:0;transform:scale(.96);transition:opacity .22s ease-out,transform .22s ease-out}.csn-lightbox-close{position:absolute;top:16px;right:16px;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:999px;background:#ffffff24;color:#fff;cursor:pointer;transition:background .15s ease}.csn-lightbox-close:hover,.csn-lightbox-close:focus-visible{background:#ffffff47;outline:none}.csn-lightbox-nav{position:absolute;top:50%;display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:999px;background:#ffffff24;color:#fff;cursor:pointer;transform:translateY(-50%);transition:background .15s ease}.csn-lightbox-nav:hover,.csn-lightbox-nav:focus-visible{background:#ffffff47;outline:none}.csn-lightbox-nav[hidden]{display:none}.csn-lightbox-prev{left:16px}.csn-lightbox-next{right:16px}@media(prefers-reduced-motion:reduce){.csn-lightbox,.csn-lightbox-image,.csn-lightbox-pdf{transition:none}}', Vi = 700, Zi = 5e3, Yi = 6e4, Xi = 220, Gi = {
  "message-circle": '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />',
  x: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
  "maximize-2": '<path d="M15 3h6v6" /><path d="M9 21H3v-6" /><path d="M21 3l-7 7" /><path d="M3 21l7-7" />',
  "minimize-2": '<path d="M4 14h6v6" /><path d="M20 10h-6V4" /><path d="M14 10l7-7" /><path d="M3 21l7-7" />',
  "send-plane": '<path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" />',
  paperclip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />',
  "chevron-left": '<path d="m15 18-6-6 6-6" />',
  "chevron-right": '<path d="m9 18 6-6-6-6" />',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />',
  "arrow-right": '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  check: '<path d="M20 6 9 17l-5-5" />'
};
function $(n, e = 18) {
  return `<svg width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Gi[n] || ""}</svg>`;
}
const Qi = /\b(?:https?:\/\/|www\.)[^\s<>"'`]+/gi;
function Ji(n) {
  let e = n;
  for (; e; ) {
    const t = e[e.length - 1];
    if (".,!?;:".includes(t)) {
      e = e.slice(0, -1);
      continue;
    }
    if (")]}".includes(t)) {
      const s = { ")": "(", "]": "[", "}": "{" }[t], i = e.split(s).length - 1;
      if (e.split(t).length - 1 > i) {
        e = e.slice(0, -1);
        continue;
      }
    }
    break;
  }
  return e;
}
function qe(n) {
  try {
    const e = new URL(/^www\./i.test(n) ? `https://${n}` : n);
    return e.protocol !== "http:" && e.protocol !== "https:" || !e.hostname ? null : e.href;
  } catch {
    return null;
  }
}
function Xe(n) {
  if (!n) return [];
  const e = [];
  for (const t of String(n).matchAll(Qi)) {
    const s = Ji(t[0]), i = s && qe(s);
    i && e.push({ raw: s, href: i, index: t.index });
  }
  return e;
}
async function er(n) {
  var e, t;
  if (!/^image\/(jpeg|webp)$/i.test(n.type) || typeof createImageBitmap != "function") return n;
  try {
    const s = await createImageBitmap(n, { imageOrientation: "from-image" }), i = ir / Math.max(s.width, s.height);
    if (i >= 1)
      return (e = s.close) == null || e.call(s), n;
    const r = document.createElement("canvas");
    r.width = Math.round(s.width * i), r.height = Math.round(s.height * i), r.getContext("2d").drawImage(s, 0, 0, r.width, r.height), (t = s.close) == null || t.call(s);
    const o = await new Promise((a) => r.toBlob(a, "image/jpeg", 0.85));
    return !o || o.size >= n.size ? n : new File([o], n.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg", lastModified: n.lastModified });
  } catch {
    return n;
  }
}
function tr(n) {
  try {
    return new URL(n).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}
const Ps = /* @__PURE__ */ new Set(["jpg", "jpeg", "png", "gif", "webp", "avif", "svg"]), Ls = /* @__PURE__ */ new Set(["mp4", "webm", "mov", "ogv"]), sr = 5, nr = 10 * 1024 * 1024, ir = 2e3, rr = 320, or = "image/*,video/*,application/pdf,.doc,.docx,.xls,.xlsx,.txt,.zip", ar = /* @__PURE__ */ new Set([
  ...Ps,
  ...Ls,
  "pdf",
  "doc",
  "docx",
  "xls",
  "xlsx",
  "txt",
  "zip"
]), lr = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain",
  "application/zip",
  "application/x-zip-compressed"
]);
function cr(n) {
  const e = String((n == null ? void 0 : n.type) || "").toLowerCase();
  return e.startsWith("image/") || e.startsWith("video/") || lr.has(e) ? !0 : ar.has(ht((n == null ? void 0 : n.name) || ""));
}
function hr(n) {
  const e = Number(n) || 0;
  return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${Math.round(e / 1024)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
function re(n) {
  if (!n || typeof n != "string") return null;
  try {
    const e = new URL(n, document.baseURI);
    return e.protocol !== "http:" && e.protocol !== "https:" ? null : e.href;
  } catch {
    return null;
  }
}
function ht(n) {
  if (!n || typeof n != "string") return "";
  let e = n;
  try {
    e = new URL(n, document.baseURI).pathname;
  } catch {
    e = n.split(/[?#]/)[0];
  }
  const t = /\.([a-z0-9]+)$/i.exec(e.trim());
  return t ? t[1].toLowerCase() : "";
}
function xe(n) {
  const e = typeof n == "string" ? { src: n } : n || {}, t = String(
    e.mime || e.mime_type || e.mimeType || e.content_type || e.contentType || e.type || ""
  ).toLowerCase();
  if (t.startsWith("image/")) return "image";
  if (t.startsWith("video/")) return "video";
  if (t.startsWith("application/pdf")) return "pdf";
  const s = ht(e.name) || ht(e.src || e.url || "");
  return Ps.has(s) ? "image" : Ls.has(s) ? "video" : s === "pdf" ? "pdf" : null;
}
function Ge(n, e) {
  const t = typeof (n == null ? void 0 : n.name) == "string" ? n.name.trim() : "";
  if (t) return t;
  try {
    return decodeURIComponent(new URL(e).pathname.split("/").filter(Boolean).pop() || "Attachment");
  } catch {
    return "Attachment";
  }
}
function Re(n) {
  return typeof n == "string" ? n.trim() : "";
}
function $s(n, e) {
  if (!n || typeof n != "object") return null;
  const t = Re(n.title), s = Re(n.description), i = Re(n.siteName) || tr(e);
  let r = "";
  const o = Re(n.image);
  if (o)
    try {
      const a = new URL(o, e);
      (a.protocol === "http:" || a.protocol === "https:") && (r = a.href);
    } catch {
      r = "";
    }
  return !t && !r ? null : { title: t, description: s, image: r, siteName: i };
}
function pr(n, e) {
  if (typeof DOMParser > "u") return null;
  const t = new DOMParser().parseFromString(n, "text/html"), s = (i) => {
    var r;
    return ((r = t.querySelector(i)) == null ? void 0 : r.getAttribute("content")) || "";
  };
  return $s(
    {
      title: s('meta[property="og:title"]') || t.title || "",
      description: s('meta[property="og:description"]') || s('meta[name="description"]'),
      image: s('meta[property="og:image"]'),
      siteName: s('meta[property="og:site_name"]')
    },
    e
  );
}
function Qt(n) {
  if (typeof n == "number" && Number.isFinite(n)) return `${n}px`;
  if (typeof n == "string") {
    const e = n.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(e) || e === "auto")
      return e;
  }
  return null;
}
const dr = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 8V4" /><circle cx="12" cy="3" r="1" /><circle cx="9" cy="13" r="1" fill="currentColor" /><circle cx="15" cy="13" r="1" fill="currentColor" /><path d="M9 17h6" /></svg>', ur = `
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
        <button type="button" class="csn-icon-btn csn-close-btn" aria-label="Close chat" title="Close">${$("x", 20)}</button>
      </div>
    </header>
    <div class="csn-scroller">
      <div class="csn-messages"></div>
    </div>
    <div class="csn-suggestions" hidden></div>
    <div class="csn-attachment-previews" hidden></div>
    <form class="csn-composer">
      <button type="button" class="csn-attach" hidden>${$("paperclip", 20)}</button>
      <input type="file" class="csn-attachment-input" multiple hidden />
      <textarea rows="1" aria-label="Message"></textarea>
      <button type="submit" class="csn-send" aria-label="Send message">${$("send-plane", 18)}</button>
    </form>
  </section>
  <div class="csn-lightbox" role="dialog" aria-modal="true" aria-label="Image preview" hidden>
    <button type="button" class="csn-lightbox-close" aria-label="Close image preview" title="Close">${$("x", 24)}</button>
    <button type="button" class="csn-lightbox-nav csn-lightbox-prev" aria-label="Previous image" hidden>${$("chevron-left", 28)}</button>
    <button type="button" class="csn-lightbox-nav csn-lightbox-next" aria-label="Next image" hidden>${$("chevron-right", 28)}</button>
    <img class="csn-lightbox-image" alt="" />
    <iframe class="csn-lightbox-pdf" title="PDF preview" hidden></iframe>
  </div>
`;
class fr {
  constructor(e) {
    this.config = e, this.strings = e.strings || it({}), this.customStrings = { ...e.customStrings || {} }, this.t = Kt(e.locale, this.strings), this.api = new Qn(e), this.socket = new ji(e), this.token = Jn(e.siteKey, e.type), this.step = "greet", this.messages = [], this.suggestions = [...this.t.suggestions], this.showSuggestions = this.config.isSuggestionsShow !== !1, this.attachmentEnabled = this.config.attachment === !0, this.selectedFiles = [], this.selectedFileId = 0, this.firstAttachments = [], this.typing = !1, this.replying = !1, this.replyingTimer = null, this.expanded = !1, this.open = !1, this.phone = "", this.phoneError = "", this.name = "", this.firstMessage = "", this.messageId = 0, this.bubbleEls = /* @__PURE__ */ new Map(), this.bubbleSigs = /* @__PURE__ */ new Map(), this.cardEls = /* @__PURE__ */ new Map(), this.linkEls = /* @__PURE__ */ new Map(), this.cardsObserver = typeof ResizeObserver == "function" ? new ResizeObserver((t) => {
      for (const s of t) this.updateCardArrows(s.target.parentNode);
    }) : null, this.typingEl = null, this.stepFormEl = null, this.stepFormStep = null, this.linkPreviewCache = /* @__PURE__ */ new Map(), this.lightboxReturnFocus = null, this.lightboxClosing = !1, this.lightboxCloseTimer = null, this.lightboxFinishClose = null, this.lightboxSeq = 0, this.onDocumentKeydown = (t) => {
      t.key === "Escape" && this.lightbox && !this.lightbox.hidden && (t.preventDefault(), this.closeLightbox()), (t.key === "ArrowLeft" || t.key === "ArrowRight") && this.lightbox && !this.lightbox.hidden && this.lightboxGallery.length && (t.preventDefault(), this.stepLightbox(t.key === "ArrowLeft" ? -1 : 1));
    }, this.lightboxGallery = [], this.lightboxIndex = 0, this.run = 0, this.sending = Promise.resolve(), this.buildDom();
  }
  // ---------- DOM ----------
  buildDom() {
    this.host = document.createElement("div"), this.host.setAttribute("data-csn-assistant", ""), document.body.appendChild(this.host), this.shadow = this.host.attachShadow({ mode: "open" });
    const e = document.createElement("style");
    e.textContent = Ki, this.shadow.appendChild(e);
    const t = document.createElement("div");
    for (t.innerHTML = ur; t.firstChild; ) this.shadow.appendChild(t.firstChild);
    this.bubble = this.shadow.querySelector(".csn-bubble"), this.bubble.innerHTML = `${$("message-circle", 18)}<span></span>`, this.panel = this.shadow.querySelector(".csn-panel"), this.applyTheme(), this.expandBtn = this.shadow.querySelector(".csn-expand-btn"), this.expandBtn.innerHTML = $("maximize-2", 18), this.scroller = this.shadow.querySelector(".csn-scroller"), this.messagesEl = this.shadow.querySelector(".csn-messages"), this.suggestionsEl = this.shadow.querySelector(".csn-suggestions"), this.composerForm = this.shadow.querySelector(".csn-composer"), this.composer = this.shadow.querySelector(".csn-composer textarea"), this.sendBtn = this.shadow.querySelector(".csn-send"), this.attachBtn = this.shadow.querySelector(".csn-attach"), this.attachmentInput = this.shadow.querySelector(".csn-attachment-input"), this.attachmentInput.accept = or, this.attachmentPreviewsEl = this.shadow.querySelector(".csn-attachment-previews"), this.lightbox = this.shadow.querySelector(".csn-lightbox"), this.lightboxImage = this.shadow.querySelector(".csn-lightbox-image"), this.lightboxPdf = this.shadow.querySelector(".csn-lightbox-pdf"), this.lightboxCloseBtn = this.shadow.querySelector(".csn-lightbox-close"), this.lightboxPrevBtn = this.shadow.querySelector(".csn-lightbox-prev"), this.lightboxNextBtn = this.shadow.querySelector(".csn-lightbox-next"), this.lightboxPrevBtn.addEventListener("click", () => this.stepLightbox(-1)), this.lightboxNextBtn.addEventListener("click", () => this.stepLightbox(1)), this.lightbox.addEventListener("click", (s) => {
      s.target === this.lightbox && this.closeLightbox();
    }), this.lightboxCloseBtn.addEventListener("click", () => this.closeLightbox()), this.lightbox.addEventListener("transitionend", (s) => {
      var i;
      s.target === this.lightbox && s.propertyName === "opacity" && ((i = this.lightboxFinishClose) == null || i.call(this));
    }), document.addEventListener("keydown", this.onDocumentKeydown), this.bubble.addEventListener("click", () => this.openChat()), this.shadow.querySelector(".csn-close-btn").addEventListener("click", () => this.closeChat()), this.expandBtn.addEventListener("click", () => this.toggleExpanded()), this.composerForm.addEventListener("submit", (s) => {
      s.preventDefault(), this.send();
    }), this.composer.addEventListener("input", () => this.updateComposer()), this.composer.addEventListener("keydown", (s) => this.onComposerKey(s)), this.attachBtn.addEventListener("click", () => this.attachmentInput.click()), this.composer.addEventListener("paste", (s) => {
      var r;
      const i = [...((r = s.clipboardData) == null ? void 0 : r.files) || []];
      !i.length || !this.attachmentEnabled || (s.preventDefault(), this.addSelectedFiles(i));
    }), this.panel.addEventListener("dragover", (s) => {
      var i;
      !this.attachmentEnabled || this.locked || ![...((i = s.dataTransfer) == null ? void 0 : i.types) || []].includes("Files") || (s.preventDefault(), this.panel.classList.add("csn-dropping"));
    }), this.panel.addEventListener("dragleave", (s) => {
      this.panel.contains(s.relatedTarget) || this.panel.classList.remove("csn-dropping");
    }), this.panel.addEventListener("drop", (s) => {
      var r;
      this.panel.classList.remove("csn-dropping");
      const i = [...((r = s.dataTransfer) == null ? void 0 : r.files) || []];
      !i.length || !this.attachmentEnabled || (s.preventDefault(), this.addSelectedFiles(i));
    }), this.attachmentInput.addEventListener("change", (s) => {
      this.addSelectedFiles([...s.target.files || []]), s.target.value = "";
    }), this.renderAttachmentChips(), this.updateComposer();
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
    this.expanded = !this.expanded, this.panel.classList.toggle("csn-expanded", this.expanded), this.expandBtn.innerHTML = $(this.expanded ? "minimize-2" : "maximize-2", 18), this.expandBtn.setAttribute("aria-label", this.expanded ? "Collapse chat" : "Expand chat"), this.expandBtn.title = this.expanded ? "Collapse" : "Expand";
  }
  // ---------- rendering ----------
  get locked() {
    return this.step === "phone" || this.step === "name";
  }
  // A message is `text`, optionally followed by a bold `strong` part, a
  // plain `rest`, the `files` sent with it and a muted `note` line. A
  // `markdown` message's text is markdown (appendMarkdown()).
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
    let i = 0;
    for (const { raw: r, href: o, index: a } of Xe(s)) {
      a > i && e.append(document.createTextNode(s.slice(i, a)));
      const l = this.messageLink(o);
      l.textContent = r, e.append(l), i = a + r.length;
    }
    i < s.length && e.append(document.createTextNode(s.slice(i)));
  }
  // A link in message text, opened in a new tab.
  messageLink(e) {
    const t = document.createElement("a");
    return t.className = "csn-message-link", t.href = e, t.target = "_blank", t.rel = "noopener noreferrer", t;
  }
  // Append a team reply's markdown (the assistant's bold names, lists):
  // marked only splits it into pieces, built here with DOM APIs like any
  // message, so nothing is parsed as HTML — a tag in a reply shows as
  // its text, and only web, mail and phone links become links.
  appendMarkdown(e, t) {
    const s = document.createElement("div");
    s.className = "csn-markdown";
    for (const i of Gn(String(t || ""), { gfm: !0, breaks: !0 }))
      this.appendMarkdownBlock(s, i);
    e.append(s);
  }
  appendMarkdownBlock(e, t) {
    switch (t.type) {
      case "space":
      case "def":
        return;
      case "paragraph":
        e.append(this.markdownElement("p", t.tokens));
        return;
      case "heading": {
        const s = document.createElement("p");
        s.append(this.markdownElement("strong", t.tokens)), e.append(s);
        return;
      }
      case "text":
        this.appendMarkdownInline(e, t.tokens ?? [t]);
        return;
      case "list": {
        const s = document.createElement(t.ordered ? "ol" : "ul");
        t.ordered && t.start > 1 && (s.start = t.start);
        for (const i of t.items) {
          const r = document.createElement("li");
          for (const o of i.tokens) this.appendMarkdownBlock(r, o);
          s.append(r);
        }
        e.append(s);
        return;
      }
      case "blockquote": {
        const s = document.createElement("blockquote");
        for (const i of t.tokens) this.appendMarkdownBlock(s, i);
        e.append(s);
        return;
      }
      case "code": {
        const s = document.createElement("pre");
        s.append(document.createElement("code")), s.firstChild.textContent = t.text, e.append(s);
        return;
      }
      case "hr":
        e.append(document.createElement("hr"));
        return;
      default: {
        const s = document.createElement("p");
        s.textContent = t.raw, e.append(s);
      }
    }
  }
  appendMarkdownInline(e, t = []) {
    var s;
    for (const i of t)
      switch (i.type) {
        case "strong":
        case "em":
          e.append(this.markdownElement(i.type, i.tokens));
          break;
        case "del":
          e.append(this.markdownElement("s", i.tokens));
          break;
        case "codespan": {
          const r = document.createElement("code");
          r.textContent = i.text, e.append(r);
          break;
        }
        case "br":
          e.append(document.createElement("br"));
          break;
        case "link":
        case "image": {
          const r = /^(https?:|mailto:|tel:)/i.test(i.href) ? this.messageLink(i.href) : e;
          (s = i.tokens) != null && s.length ? this.appendMarkdownInline(r, i.tokens) : r.append(document.createTextNode(i.text || i.href)), r !== e && e.append(r);
          break;
        }
        default:
          i.tokens ? this.appendMarkdownInline(e, i.tokens) : e.append(document.createTextNode(i.text ?? i.raw ?? ""));
      }
  }
  markdownElement(e, t) {
    const s = document.createElement(e);
    return this.appendMarkdownInline(s, t), s;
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
        const i = t.includes("?") ? "&" : "?", r = await fetch(`${t}${i}url=${encodeURIComponent(e)}`, {
          headers: { Accept: "application/json" },
          credentials: "omit",
          referrerPolicy: "no-referrer"
        });
        return r.ok ? $s(await r.json(), e) : null;
      }
      const s = await fetch(e, {
        headers: { Accept: "text/html" },
        credentials: "omit",
        referrerPolicy: "no-referrer"
      });
      return s.ok ? pr(await s.text(), e) : null;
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
    const i = document.createElement("span");
    if (i.className = "csn-link-preview-body", t.siteName) {
      const r = document.createElement("span");
      r.className = "csn-link-preview-site", r.textContent = t.siteName, i.append(r);
    }
    if (t.title) {
      const r = document.createElement("span");
      r.className = "csn-link-preview-title", r.textContent = t.title, i.append(r);
    }
    if (t.description) {
      const r = document.createElement("span");
      r.className = "csn-link-preview-description", r.textContent = t.description, i.append(r);
    }
    return s.append(i), s;
  }
  // Show the preview card for a message's first link, once its metadata
  // arrives. Nothing shows while loading; the card is inserted into its
  // own bubble (before the anchor fillBubble left for it), so the rest
  // of the list is never rebuilt. A direct image/video/PDF link is shown
  // inline by fillBubble instead — never both.
  addLinkPreview(e, t, s, i) {
    !i || xe(i.href) || this.linkPreview(i.href).then((r) => {
      !r || s.parentNode !== e || e.querySelector(".csn-link-preview") || (e.insertBefore(this.linkPreviewCard(i.href, r), s), this.scrollToBottom());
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
  pdfPreviewElement(e, t, s = !1) {
    const i = document.createElement("div");
    i.className = "csn-pdf-preview";
    const r = document.createElement("iframe");
    r.className = "csn-pdf-preview-frame", r.src = `${e}${e.includes("#") ? "&" : "#"}toolbar=0&navpanes=0`, r.title = t, r.loading = "lazy", r.tabIndex = -1, r.setAttribute("aria-hidden", "true"), i.append(r);
    const o = document.createElement("button");
    o.type = "button", o.className = "csn-pdf-preview-open", o.title = t, o.setAttribute("aria-label", `Open PDF preview: ${t}`), o.addEventListener("click", () => this.openLightbox(e, t, o, "pdf", [], s)), i.append(o);
    const a = document.createElement("a");
    return a.className = "csn-pdf-preview-name", a.href = e, a.target = "_blank", a.rel = "noopener noreferrer", a.title = t, a.textContent = `📄 ${t}`, i.append(a), i;
  }
  // An image, video or PDF shown inline in a bubble, like WhatsApp /
  // Messenger. An image is a thumbnail button — clicking it opens the
  // full preview (lightbox). A video plays inline with its controls. A
  // PDF shows in a preview box — clicking it opens the full viewer in
  // the lightbox. The src is set as a DOM property and only ever an
  // http(s) address (checked by the caller), never innerHTML.
  //
  // A picture Helpdesk sent with its `thumbnail` shows that small copy, the
  // full one opening in the lightbox; with its width and height, its place
  // is kept while it loads, so the chat doesn't jump. `gallery` is the
  // message's pictures, for the lightbox's arrows; in a grid the tile's
  // size is the grid's.
  mediaElement(e, t, s, i = null, r = [], o = !1, a = !1) {
    if (t === "pdf") return this.pdfPreviewElement(e, s, a);
    if (t === "video") {
      const f = document.createElement("video");
      return f.className = "csn-message-media csn-message-video", f.controls = !0, f.preload = "metadata", f.playsInline = !0, f.src = e, f.title = s, f.setAttribute("aria-label", s), f.textContent = s, f;
    }
    const l = document.createElement("button");
    l.type = "button", l.className = "csn-message-media-button", l.title = s, l.setAttribute("aria-label", `Open image preview: ${s}`);
    const p = document.createElement("img");
    p.className = "csn-message-media csn-message-image", p.src = re(i == null ? void 0 : i.thumbnail) || e, p.alt = s, p.title = s, p.loading = "lazy", p.decoding = "async";
    const c = Number(i == null ? void 0 : i.width), h = Number(i == null ? void 0 : i.height);
    return c > 0 && h > 0 && !o && (p.style.aspectRatio = `${c} / ${h}`, p.style.width = `min(100%, ${Math.round(rr * c / h)}px, ${c}px)`), l.append(p), l.addEventListener("click", () => this.openLightbox(e, s, l, "image", r, a)), l;
  }
  // The lightbox's next (+1) or previous (-1) picture of its message,
  // round from the last to the first.
  stepLightbox(e) {
    const t = this.lightboxGallery.length;
    if (!t) return;
    this.lightboxIndex = (this.lightboxIndex + e + t) % t;
    const { src: s, label: i, trusted: r } = this.lightboxGallery[this.lightboxIndex], o = r && typeof s == "string" && s.startsWith("blob:") ? s : re(s);
    o && (this.lightboxImage.src = o, this.lightboxImage.alt = i || "", this.lightbox.setAttribute("aria-label", i ? `Image preview: ${i}` : "Image preview"));
  }
  // Full image/PDF preview over the chat, inside the Shadow DOM so the
  // host page's CSS cannot break it. A PDF gets the browser's full
  // viewer (no toolbar=0 fragment) so every page can be read and
  // scrolled. Opening/closing never touches the chat panel's state.
  // `trusted` is set only for a file this widget created locally (the
  // visitor's own just-sent attachment, shown from its blob: object
  // URL). Everything else must be http(s), so a remote message still
  // cannot smuggle a blob:/data: address into the lightbox.
  openLightbox(e, t, s, i = "image", r = [], o = !1) {
    const a = o && typeof e == "string" && e.startsWith("blob:") ? e : re(e);
    if (!a || !this.lightbox) return;
    this.lightboxReturnFocus = s || this.shadow.activeElement || null, this.lightboxGallery = i === "image" && r.length > 1 ? r : [], this.lightboxIndex = Math.max(0, this.lightboxGallery.findIndex((p) => p.src === a)), this.lightboxPrevBtn.hidden = this.lightboxNextBtn.hidden = !this.lightboxGallery.length, i === "pdf" ? (this.lightboxImage.hidden = !0, this.lightboxImage.removeAttribute("src"), this.lightboxImage.alt = "", this.lightboxPdf.src = a, this.lightboxPdf.title = t || "PDF preview", this.lightboxPdf.hidden = !1, this.lightbox.setAttribute("aria-label", t ? `PDF preview: ${t}` : "PDF preview"), this.lightboxCloseBtn.setAttribute("aria-label", "Close PDF preview")) : (this.lightboxPdf.hidden = !0, this.lightboxPdf.removeAttribute("src"), this.lightboxImage.src = a, this.lightboxImage.alt = t || "", this.lightboxImage.hidden = !1, this.lightbox.setAttribute("aria-label", t ? `Image preview: ${t}` : "Image preview"), this.lightboxCloseBtn.setAttribute("aria-label", "Close image preview")), this.cancelLightboxClose();
    const l = ++this.lightboxSeq;
    this.lightbox.hidden = !1, this.lightboxCloseBtn.focus(), requestAnimationFrame(() => {
      l === this.lightboxSeq && !this.lightbox.hidden && !this.lightboxClosing && this.lightbox.classList.add("csn-lightbox-open");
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
      this.cancelLightboxClose(), this.lightbox.hidden = !0, this.lightboxImage.removeAttribute("src"), this.lightboxImage.alt = "", this.lightboxPdf.hidden = !0, this.lightboxPdf.removeAttribute("src"), this.lightboxGallery = [], this.lightboxPrevBtn.hidden = this.lightboxNextBtn.hidden = !0;
      const t = this.lightboxReturnFocus;
      this.lightboxReturnFocus = null, t != null && t.isConnected && t.focus();
    };
    if (this.prefersReducedMotion()) {
      e();
      return;
    }
    this.lightboxClosing = !0, this.lightboxFinishClose = e, this.lightboxCloseTimer = setTimeout(e, Xi + 60);
  }
  // One attachment sent with a message: an image/video/PDF shows inline,
  // anything else keeps the plain "📎 name" file link. An attachment
  // whose address is not http(s) is skipped rather than rendered.
  attachmentElement(e, t = [], s = !1) {
    const i = (e == null ? void 0 : e.src) || (e == null ? void 0 : e.url) || "", r = !!(e != null && e.local && typeof i == "string" && i.startsWith("blob:")), o = r ? i : re(i);
    if (!o) return null;
    const a = Ge(e, o), l = xe(e);
    if (l) return this.mediaElement(o, l, a, e, t, s, r);
    const p = document.createElement("a");
    return p.className = "csn-file-link", p.href = o, p.target = "_blank", p.rel = "noopener noreferrer", p.textContent = `📎 ${a}`, p;
  }
  // Fill a bubble with a message's contents. Built with DOM APIs on
  // purpose: a visitor's message (or an operator's) is never parsed as
  // HTML.
  fillBubble(e, t) {
    if (e.className = `csn-message csn-message-${t.from === "user" ? "user" : "bot"}`, e.replaceChildren(), t.markdown ? this.appendMarkdown(e, t.text) : this.appendLinkified(e, t.text || ""), t.strong) {
      const c = document.createElement("strong");
      c.textContent = t.strong, e.append(c);
    }
    t.rest && this.appendLinkified(e, t.rest);
    const s = document.createComment("csn-link-preview");
    e.append(s);
    const i = Xe(t.text)[0] || Xe(t.rest)[0], r = i ? xe(i.href) : null;
    i && r ? e.insertBefore(
      this.mediaElement(i.href, r, Ge(null, i.href)),
      s
    ) : this.addLinkPreview(e, t, s, i);
    const o = t.files || [], a = o.filter((c) => xe(c) === "image"), l = a.length > 1 ? document.createElement("div") : null;
    l && (l.className = "csn-media-grid", e.append(l));
    const p = a.map((c) => {
      const h = (c == null ? void 0 : c.src) || (c == null ? void 0 : c.url) || "", f = !!(c != null && c.local && typeof h == "string" && h.startsWith("blob:"));
      return {
        src: f ? h : re(h),
        label: Ge(c, h),
        trusted: f
      };
    }).filter((c) => c.src);
    for (const c of o) {
      const h = !!l && a.includes(c), f = this.attachmentElement(c, p, h);
      f && (h ? l : e).append(f);
    }
    if (t.note) {
      const c = document.createElement("small");
      c.textContent = t.note, e.append(c);
    }
  }
  // A reply's course and session cards (Helpdesk's blocks), in a row that
  // scrolls sideways under its bubble, with an arrow on each side while
  // there are more cards that way: built once, removed with it.
  renderCards(e, t) {
    var r;
    if (this.cardEls.has(e.id)) return;
    const s = document.createElement("div");
    s.className = "csn-cards-track";
    for (const o of e.blocks || [])
      for (const a of o.items || []) {
        const l = o.type === "course_cards" ? this.courseCard(a) : o.type === "session_cards" ? this.sessionCard(a) : null;
        l && s.append(l);
      }
    if (!s.childElementCount) return;
    const i = document.createElement("div");
    i.className = "csn-cards", i.append(s, this.cardsArrow(s, -1), this.cardsArrow(s, 1)), s.addEventListener("scroll", () => this.updateCardArrows(i), { passive: !0 }), t.after(i), this.cardEls.set(e.id, i), this.updateCardArrows(i), (r = this.cardsObserver) == null || r.observe(s);
  }
  // A reply's buttons that open a page (Helpdesk's "links" block): a
  // course enrollment's Pay button and the one that opens the course,
  // under its bubble and cards, in a new tab, http(s) only; the course
  // enrolled in just now (kind "enrolled") in a success card, above its
  // bubble: the news first, then what comes next. Built once, removed
  // with it.
  renderLinks(e, t) {
    if (this.linkEls.has(e.id)) return;
    const s = document.createElement("div");
    s.className = "csn-links";
    for (const i of e.blocks || [])
      if (i.type === "links")
        for (const r of i.items || []) {
          const o = re(r == null ? void 0 : r.url);
          if (!o || typeof r.label != "string" || !r.label.trim()) continue;
          const a = document.createElement("a");
          a.className = "csn-link-btn", a.href = o, a.target = "_blank", a.rel = "noopener noreferrer", a.innerHTML = $(r.kind === "pay" ? "lock" : "arrow-right", 16), a.append(r.label.trim());
          const l = r.kind === "enrolled" && typeof r.course == "string" ? r.course.trim() : "";
          s.append(l ? this.enrolledCard(l, a) : a);
        }
    s.childElementCount && (s.querySelector(".csn-enrolled") ? (s.classList.add("csn-links-top"), t.before(s)) : (this.cardEls.get(e.id) || t).after(s), this.linkEls.set(e.id, s));
  }
  // The success card of a course enrolled in just now: a green tick,
  // "You're enrolled", the course's title, and its button.
  enrolledCard(e, t) {
    const s = document.createElement("span");
    s.className = "csn-enrolled-tick", s.innerHTML = $("check", 20);
    const i = document.createElement("strong");
    i.textContent = this.t.enrolled;
    const r = document.createElement("span");
    r.textContent = e;
    const o = document.createElement("div");
    o.className = "csn-enrolled-text", o.append(i, r);
    const a = document.createElement("div");
    a.className = "csn-enrolled-head", a.append(s, o);
    const l = document.createElement("div");
    return l.className = "csn-enrolled", l.append(a, t), l;
  }
  // The arrow that scrolls a card row one card back (-1) or on (1).
  cardsArrow(e, t) {
    const s = document.createElement("button");
    return s.type = "button", s.className = `csn-cards-arrow ${t < 0 ? "csn-cards-prev" : "csn-cards-next"}`, s.setAttribute("aria-label", t < 0 ? "Previous" : "Next"), s.innerHTML = $(t < 0 ? "chevron-left" : "chevron-right", 20), s.hidden = !0, s.addEventListener("click", () => {
      const i = e.firstElementChild, r = parseFloat(getComputedStyle(e).columnGap) || 0;
      e.scrollBy({ left: t * (i.offsetWidth + r), behavior: this.prefersReducedMotion() ? "auto" : "smooth" });
    }), s;
  }
  // Each arrow shows only while there is more of the row its way.
  updateCardArrows(e) {
    const t = e.querySelector(".csn-cards-track"), [s, i] = e.querySelectorAll(".csn-cards-arrow"), r = t.scrollWidth - t.clientWidth;
    s.hidden = t.scrollLeft <= 2, i.hidden = t.scrollLeft >= r - 2;
  }
  // The replies to tap of the team's last message, while it is the chat's last.
  lastButtons() {
    const e = this.messages[this.messages.length - 1];
    if ((e == null ? void 0 : e.from) !== "bot") return [];
    const t = (e.blocks || []).find((s) => s.type === "buttons");
    return ((t == null ? void 0 : t.items) || []).filter((s) => typeof s == "string" && s.trim());
  }
  // A course: its picture, name, price and a link to its page, and an
  // Enroll button under them that asks to enroll in it, as the visitor's
  // message (as a reply to tap does). The card is no link itself: a
  // button can't sit in one.
  courseCard(e) {
    var a;
    const t = this.cardLink(e.url);
    if (!t) return null;
    t.className = "csn-card-open";
    const s = document.createElement("div");
    if (s.className = "csn-card-media", e.image && qe(e.image)) {
      const l = document.createElement("img");
      l.src = qe(e.image), l.alt = "", l.loading = "lazy", l.decoding = "async", s.append(l);
    }
    const i = document.createElement("span");
    if (i.className = "csn-card-price", e.price === 0)
      i.textContent = this.t.free;
    else if (typeof e.price == "number") {
      if (e.regular_price > e.price) {
        const p = document.createElement("s");
        p.textContent = this.formatPrice(e.regular_price), i.append(p);
      }
      const l = (a = this.t.pricePeriods) == null ? void 0 : a[e.period];
      i.append(`${this.formatPrice(e.price)}${l ? ` ${l}` : ""}`);
    }
    t.append(s, this.cardBody(e.title, null, i, this.t.viewCourse));
    const r = document.createElement("button");
    r.type = "button", r.className = "csn-card-enroll", r.textContent = this.t.enroll, r.addEventListener("click", () => this.send(
      typeof this.t.enrollIn == "function" ? this.t.enrollIn(e.title) : `${this.t.enroll}: ${e.title}`
    ));
    const o = document.createElement("div");
    return o.className = "csn-card", o.append(t, r), o;
  }
  // An exam session: its date, exam and level, city, price and a link to
  // its page, and a Register button under them that asks to register for
  // it here, as the visitor's message (as a course card's Enroll button
  // does), with its level, city and date, which tell it from the others.
  sessionCard(e) {
    const t = this.cardLink(e.url);
    if (!t) return null;
    t.className = "csn-card-open";
    const s = document.createElement("div");
    s.className = "csn-card-date", s.textContent = this.formatDate(e.date);
    const i = document.createElement("span");
    if (i.className = "csn-card-price", typeof e.price == "number") {
      const c = this.formatPrice(e.price);
      i.textContent = e.from && typeof this.t.priceFrom == "function" ? this.t.priceFrom(c) : c;
    }
    const r = [e.level, e.city].filter(Boolean).join(" · ");
    t.append(s, this.cardBody(e.title || e.level || "", r, i, this.t.viewExam || this.t.viewCourse));
    const o = e.level || e.title || "", a = [e.city, this.formatDate(e.date)].filter(Boolean).join(", "), l = document.createElement("button");
    l.type = "button", l.className = "csn-card-enroll", l.textContent = this.t.register, l.addEventListener("click", () => this.send(
      typeof this.t.registerFor == "function" ? this.t.registerFor(o, a) : `${this.t.register}: ${o} (${a})`
    ));
    const p = document.createElement("div");
    return p.className = "csn-card", p.append(t, l), p;
  }
  // A card: a link to its page in a new tab, http(s) only.
  cardLink(e) {
    const t = typeof e == "string" ? qe(e) : null;
    if (!t) return null;
    const s = document.createElement("a");
    return s.className = "csn-card", s.href = t, s.target = "_blank", s.rel = "noopener noreferrer", s;
  }
  cardBody(e, t, s, i) {
    const r = document.createElement("span");
    r.className = "csn-card-body";
    const o = document.createElement("span");
    if (o.className = "csn-card-title", o.textContent = e, r.append(o), t) {
      const l = document.createElement("span");
      l.className = "csn-card-meta", l.textContent = t, r.append(l);
    }
    s.childNodes.length && r.append(s);
    const a = document.createElement("span");
    return a.className = "csn-card-action", a.textContent = `${i} →`, r.append(a), r;
  }
  // A price in euros, in the chat's language; whole euros without cents.
  formatPrice(e) {
    try {
      return new Intl.NumberFormat(this.config.locale || "en", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: e % 1 ? 2 : 0
      }).format(e);
    } catch {
      return `€${e}`;
    }
  }
  // A YYYY-MM-DD date as the day, short month and year, in the chat's language.
  formatDate(e) {
    const [t, s, i] = String(e || "").split("-").map(Number);
    if (!t || !s || !i) return String(e || "");
    try {
      return new Intl.DateTimeFormat(this.config.locale || "en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(t, s - 1, i));
    } catch {
      return String(e);
    }
  }
  render() {
    var o, a, l, p, c;
    const e = /* @__PURE__ */ new Set();
    for (const h of this.messages)
      h.id === void 0 && (h.id = ++this.messageId), e.add(h.id);
    for (const [h, f] of this.bubbleEls)
      if (!e.has(h)) {
        f.remove();
        const d = this.cardEls.get(h);
        d && ((o = this.cardsObserver) == null || o.unobserve(d.firstElementChild)), d == null || d.remove(), (a = this.linkEls.get(h)) == null || a.remove(), this.bubbleEls.delete(h), this.bubbleSigs.delete(h), this.cardEls.delete(h), this.linkEls.delete(h);
      }
    const t = () => {
      var h, f;
      return ((h = this.typingEl) == null ? void 0 : h.parentNode) === this.messagesEl ? this.typingEl : ((f = this.stepFormEl) == null ? void 0 : f.parentNode) === this.messagesEl ? this.stepFormEl : null;
    };
    for (const h of this.messages) {
      let f = this.bubbleEls.get(h.id);
      f ? this.bubbleSigs.get(h.id) !== this.bubbleSig(h) && (this.fillBubble(f, h), this.bubbleSigs.set(h.id, this.bubbleSig(h))) : (f = document.createElement("div"), this.fillBubble(f, h), this.bubbleEls.set(h.id, f), this.bubbleSigs.set(h.id, this.bubbleSig(h)), this.messagesEl.insertBefore(f, t())), this.renderCards(h, f), this.renderLinks(h, f);
    }
    this.typing || this.replying ? this.typingEl || (this.typingEl = document.createElement("div"), this.typingEl.className = "csn-typing", this.typingEl.append(
      document.createElement("span"),
      document.createElement("span"),
      document.createElement("span")
    ), this.messagesEl.insertBefore(
      this.typingEl,
      ((l = this.stepFormEl) == null ? void 0 : l.parentNode) === this.messagesEl ? this.stepFormEl : null
    )) : this.typingEl && (this.typingEl.remove(), this.typingEl = null);
    const s = !this.typing && (this.step === "phone" || this.step === "name") ? this.step : null;
    s ? this.stepFormEl && this.stepFormStep === s ? this.updateStepForm() : ((c = this.stepFormEl) == null || c.remove(), this.stepFormEl = s === "phone" ? this.phoneForm() : this.nameForm(), this.stepFormStep = s, this.messagesEl.append(this.stepFormEl)) : ((p = this.stepFormEl) == null || p.remove(), this.stepFormEl = null, this.stepFormStep = null);
    let i = [];
    this.step === "greet" && this.showSuggestions && (i = this.suggestions), this.step === "chat" && !this.replying && (i = this.lastButtons());
    const r = !this.typing && i.length > 0;
    if (this.suggestionsEl.hidden = !r, r) {
      this.suggestionsEl.replaceChildren();
      for (const h of i) {
        const f = document.createElement("button");
        f.type = "button", f.className = "csn-suggestion", f.textContent = h, f.addEventListener("click", () => this.send(h)), this.suggestionsEl.append(f);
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
        const [s, i] = e.querySelectorAll(".csn-form-actions button");
        s.textContent = this.t.nameSkip, i.textContent = this.t.phoneContinue;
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
    const i = document.createElement("input");
    if (i.type = "tel", i.inputMode = "tel", i.autocomplete = "tel-national", i.placeholder = this.t.phonePlaceholder, i.setAttribute("aria-label", this.t.phoneAriaLabel), i.value = this.phone, i.addEventListener("input", (l) => this.onPhoneInput(l)), t.append(s, i), e.append(t), this.phoneError) {
      const l = document.createElement("p");
      l.className = "csn-error", l.textContent = this.phoneError, e.append(l);
    }
    const r = document.createElement("p");
    r.className = "csn-privacy", r.textContent = this.t.phonePrivacy, e.append(r);
    const o = document.createElement("div");
    o.className = "csn-form-actions";
    const a = document.createElement("button");
    return a.type = "submit", a.className = "csn-btn csn-btn-teal", a.textContent = this.t.phoneContinue, o.append(a), e.append(o), e.addEventListener("submit", (l) => {
      l.preventDefault(), this.submitPhone();
    }), this.phoneField = i, e;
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
    const i = document.createElement("button");
    i.type = "button", i.className = "csn-btn csn-btn-outline-teal", i.textContent = this.t.nameSkip, i.addEventListener("click", () => this.submitName(""));
    const r = document.createElement("button");
    return r.type = "submit", r.className = "csn-btn csn-btn-teal", r.textContent = this.t.phoneContinue, s.append(i, r), e.append(s), e.addEventListener("submit", (o) => {
      o.preventDefault(), this.submitName(this.name);
    }), this.nameField = t, e;
  }
  // ---------- attachments (opt-in) ----------
  // Turn the attach button on/off live. Turning it off drops any files
  // picked but not sent; the open chat is kept either way.
  setAttachment(e) {
    this.attachmentEnabled = e === !0, this.config.attachment = this.attachmentEnabled, this.attachmentEnabled || this.clearSelectedFiles(), this.renderAttachmentChips(), this.updateComposer();
  }
  clearSelectedFiles() {
    for (const e of this.selectedFiles)
      if (e.url)
        try {
          URL.revokeObjectURL(e.url);
        } catch {
        }
    this.selectedFiles = [];
  }
  // Files the visitor picked: phone photos shrunk first (shrinkPhoto(), so
  // a big one isn't refused for its size), validated (count, size, type),
  // previewed as chips above the composer, sent with the next message. A
  // rejected file gets one localized bot message per reason, and is not
  // queued.
  async addSelectedFiles(e) {
    if (!this.attachmentEnabled || this.locked || this.typing) return;
    const t = await Promise.all(e.map(er)), s = /* @__PURE__ */ new Set();
    for (const i of t) {
      if (this.selectedFiles.length >= sr) {
        s.add(this.t.attachmentTooMany);
        continue;
      }
      if (!cr(i)) {
        s.add(this.t.attachmentTypeNotAllowed);
        continue;
      }
      if (i.size > nr) {
        s.add(this.t.attachmentTooLarge);
        continue;
      }
      let r = "";
      try {
        r = URL.createObjectURL(i);
      } catch {
        r = "";
      }
      this.selectedFiles.push({ id: ++this.selectedFileId, file: i, url: r });
    }
    this.renderAttachmentChips(), this.updateComposer();
    for (const i of s) this.pushMessage({ from: "bot", text: i });
  }
  removeSelectedFile(e) {
    const t = this.selectedFiles.findIndex((i) => i.id === e);
    if (t === -1) return;
    const [s] = this.selectedFiles.splice(t, 1);
    if (s.url)
      try {
        URL.revokeObjectURL(s.url);
      } catch {
      }
    this.renderAttachmentChips(), this.updateComposer();
  }
  // Preview chips for the picked files. Rebuilt only when the selection
  // (or locale) changes — never on a socket event, so a remove button
  // keeps focus while the team is typing.
  renderAttachmentChips() {
    if (!this.attachmentPreviewsEl) return;
    const e = this.attachmentEnabled && this.selectedFiles.length > 0;
    if (this.attachmentPreviewsEl.hidden = !e, this.attachmentPreviewsEl.replaceChildren(), !!e)
      for (const t of this.selectedFiles) {
        const s = document.createElement("div");
        if (s.className = "csn-attachment-chip", t.url && xe({ name: t.file.name, type: t.file.type }) === "image") {
          const l = document.createElement("img");
          l.className = "csn-attachment-thumb", l.src = t.url, l.alt = "", s.append(l);
        }
        const i = document.createElement("span");
        i.className = "csn-attachment-meta";
        const r = document.createElement("span");
        r.className = "csn-attachment-name", r.textContent = t.file.name, r.title = t.file.name;
        const o = document.createElement("span");
        o.className = "csn-attachment-size", o.textContent = hr(t.file.size), i.append(r, o), s.append(i);
        const a = document.createElement("button");
        a.type = "button", a.className = "csn-attachment-remove", a.textContent = "×", a.setAttribute("aria-label", `${this.t.removeAttachment}: ${t.file.name}`), a.title = this.t.removeAttachment, a.addEventListener("click", () => this.removeSelectedFile(t.id)), s.append(a), this.attachmentPreviewsEl.append(s);
      }
  }
  updateComposer() {
    this.composer.placeholder = this.locked ? this.t.composerLockedPlaceholder : this.t.composerPlaceholder, this.composer.disabled = this.locked;
    const e = !!this.composer.value.trim(), t = this.attachmentEnabled && this.selectedFiles.length > 0;
    this.sendBtn.disabled = this.locked || this.typing || !e && !t, this.attachBtn.hidden = !this.attachmentEnabled, this.attachBtn.disabled = this.locked || this.typing, this.attachBtn.setAttribute("aria-label", this.t.attachFile), this.attachBtn.title = this.t.attachFile, this.attachmentPreviewsEl && (this.attachmentPreviewsEl.hidden = !(this.attachmentEnabled && this.selectedFiles.length > 0));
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
      }, Vi);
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
    this.run++, this.messages = [], this.typing = !1, this.replying = !1, this.step = "greet", this.phone = "", this.phoneError = "", this.name = "", this.firstMessage = "", this.firstAttachments = [], this.clearSelectedFiles(), this.renderAttachmentChips(), this.botSay(this.greetingMessage());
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
    const t = (e ?? this.composer.value).trim(), s = e === void 0 && this.attachmentEnabled ? this.selectedFiles : [];
    if (!t && !s.length || this.locked || this.typing) return;
    const i = s.map((o) => o.file), r = s.map((o) => ({
      src: o.url,
      name: o.file.name,
      type: o.file.type,
      local: !0
    }));
    this.composer.value = "", s.length && (this.selectedFiles = [], this.renderAttachmentChips()), this.updateComposer(), this.pushMessage({
      from: "user",
      text: t,
      ...r.length ? { files: r } : {}
    }), this.step === "greet" ? (this.firstMessage = t, this.firstAttachments = i, this.askPhone()) : this.post(t, i, this.messages[this.messages.length - 1].id);
  }
  // How much of a message's files has gone up: a thin bar along the
  // bottom of its bubble, gone once the upload is over (null).
  uploadProgress(e, t) {
    const s = this.bubbleEls.get(e);
    if (!s) return;
    let i = s.querySelector(".csn-upload-progress");
    if (t === null) {
      i == null || i.remove();
      return;
    }
    i || (i = document.createElement("span"), i.className = "csn-upload-progress", i.append(document.createElement("span")), s.append(i)), i.firstChild.style.width = `${Math.round(t * 100)}%`;
  }
  async askPhone() {
    this.step = "phone", await this.botSay({ text: this.t.askPhoneText, strong: this.t.askPhoneStrong, rest: this.t.askPhoneRest }), this.focus(this.phoneField);
  }
  // Keeps digits only and groups them as "333 123 4567".
  onPhoneInput(e) {
    const t = e.target.value.replace(/\D/g, "");
    this.phone = t.replace(/^(\d{3})(\d{1,3})(\d{0,4}).*/, (s, i, r, o) => `${i} ${r}${o ? ` ${o}` : ""}`), e.target.value = this.phone;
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
    var p;
    const t = e.trim(), s = this.run;
    this.name = t, this.pushMessage({ from: "user", text: t || this.t.skipForNow }), this.typing = !0, this.render();
    try {
      if (this.token = await this.api.signUp({
        phoneNumber: `+39${this.phone.replace(/\D/g, "")}`,
        firstName: t || null
      }), s !== this.run) return;
      jt(this.config.siteKey, this.config.type, this.token);
    } catch (c) {
      if (s !== this.run) return;
      this.typing = !1, this.step = "phone", this.phoneError = ((p = c.data) == null ? void 0 : p.message) ?? c.message ?? this.t.genericError, this.render(), this.focus(this.phoneField);
      return;
    }
    const i = t ? this.t.perfectWithName(t) : this.t.perfectWithoutName, r = `+39 ${this.phone}`, o = this.t.keepWritingNote, a = this.firstMessage.toLowerCase(), l = (c) => c.some((h) => a.includes(h.toLowerCase()));
    l(this.t.serviceWords) ? await this.botSay({ text: `${i}${this.t.greetingService}`, note: o }) : l(this.t.documentsWords) ? await this.botSay({ text: `${i}${this.t.greetingDocuments}`, note: o }) : l(this.t.operatorWords) ? await this.botSay({ text: `${i}${this.t.greetingOperator}`, strong: r, rest: this.t.greetingOperatorRest, note: o }) : await this.botSay({ text: `${i}${this.t.greetingDefault}`, strong: r, rest: this.t.greetingDefaultRest, note: o }), this.step = "chat", this.render(), this.focus(this.composer);
    try {
      await this.connect(), await this.socket.connected(Zi);
    } catch {
    }
    if (s === this.run) {
      const c = this.firstAttachments;
      this.firstAttachments = [], this.post(this.firstMessage, c);
    }
  }
  // Sends the visitor's message to the team, once the ones before it have
  // gone, so Helpdesk keeps them in the order written; the reply comes on
  // the socket (onChatEvent).
  post(e, t = [], s = null) {
    const i = this.run;
    this.replying = !1, this.render(), this.sending = this.sending.then(async () => {
      var r;
      try {
        if (t.length) {
          const o = s === null ? null : (a) => this.uploadProgress(s, a);
          try {
            await this.api.sendMessageWithAttachments(this.token, e, t, o);
          } finally {
            o && this.uploadProgress(s, null);
          }
        } else
          await this.api.sendMessage(this.token, e);
      } catch (o) {
        if (i !== this.run) return;
        if (o.status === 401) {
          this.signOut(), this.locked ? (this.firstMessage = this.firstMessage ? `${this.firstMessage}

${e}` : e, this.firstAttachments = [...this.firstAttachments, ...t]) : (this.firstMessage = e, this.firstAttachments = t, this.askPhone());
          return;
        }
        this.pushMessage({ from: "bot", text: ((r = o.data) == null ? void 0 : r.message) ?? o.message ?? this.t.genericError });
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
  // Helpdesk's chat events: the team's replies, and the assistant's
  // "typing...".
  onChatEvent(e) {
    if (!e.branch_id) {
      if (e.kind === "writing" && (this.replying = !0, clearTimeout(this.replyingTimer), this.replyingTimer = setTimeout(() => {
        this.replying = !1, this.render();
      }, Yi)), e.kind === "stopped" && (this.replying = !1), e.kind === "message" && !e.from_client) {
        this.replying = !1, this.pushMessage(this.fromApi(e)), this.signIn(e.blocks);
        return;
      }
      this.render();
    }
  }
  // The assistant signed the visitor in to the host's own site (a Cepron
  // account, by a code in the chat): its one-time token goes to the host's
  // `onSignin`, which trades it for a sign-in there. Only a reply as it
  // comes: a past one's token is used or expired.
  signIn(e) {
    var s, i;
    const t = (Array.isArray(e) ? e : []).find((r) => (r == null ? void 0 : r.type) === "signin");
    typeof (t == null ? void 0 : t.token) == "string" && t.token && ((i = (s = this.config).onSignin) == null || i.call(s, t.token));
  }
  // A message as Helpdesk's chat API gives it, as this widget shows it:
  // the team's replies (the assistant's among them) are markdown, the
  // visitor's own text stays as typed.
  fromApi(e) {
    return {
      from: e.is_received ? "bot" : "user",
      text: e.message,
      markdown: !!e.is_received,
      files: e.attachments ?? [],
      // The assistant's cards, buttons and replies to tap (renderCards(), renderLinks(), lastButtons()).
      blocks: Array.isArray(e.blocks) ? e.blocks : []
    };
  }
  // Forgets the expired token, and stops listening on its chat.
  signOut() {
    this.token = null, jt(this.config.siteKey, this.config.type, null), this.socket.disconnect();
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
      t[s] !== void 0 && (t[s] = Qt(t[s]));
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
    this.config.locale = e, this.t = Kt(e, this.strings), this.suggestions = [...this.t.suggestions], this.step === "greet" && this.messages.length === 1 && this.messages[0].from === "bot" && (this.messages[0] = { id: this.messages[0].id, from: "bot", ...this.greetingMessage() }), this.applyTheme(), this.renderAttachmentChips(), this.render();
  }
  // Merge new language strings live — same merge as init: each locale's
  // new keys go over its current strings, anything not passed is kept.
  // If the current locale got new strings, it is re-applied right away.
  setConfig(e) {
    if (!e || typeof e != "object") return;
    let t = !1;
    for (const [s, i] of Object.entries(e))
      !i || typeof i != "object" || (this.customStrings[s] = { ...this.customStrings[s] || {}, ...i }, s === this.config.locale && (t = !0));
    this.strings = it(this.customStrings), t && this.applyLocale(this.config.locale);
  }
  applyTheme() {
    const e = this.config.theme, t = ["bottom-right", "bottom-left", "top-right", "top-left"].includes(e.position) ? e.position : "bottom-right";
    this.host.setAttribute("data-position", t), this.host.style.setProperty("--csn-brand", e.color);
    for (const i of ["top", "bottom", "left", "right"]) {
      const r = Qt(e[i]);
      r ? this.host.style.setProperty(`--csn-offset-${i}`, r) : this.host.style.removeProperty(`--csn-offset-${i}`);
    }
    this.bubble.querySelector("span").textContent = this.t.helpBubble, this.panel.setAttribute("aria-label", this.t.title);
    const s = this.shadow.querySelector(".csn-avatar");
    if (s.replaceChildren(), e.avatarUrl) {
      const i = document.createElement("img");
      i.src = e.avatarUrl, i.alt = "", s.appendChild(i);
    } else
      s.innerHTML = dr;
    this.shadow.querySelector(".csn-header-text h2").textContent = this.t.title, this.shadow.querySelector(".csn-header-text p").textContent = this.t.subtitle;
  }
  destroy() {
    var e;
    this.clearSelectedFiles(), this.cancelLightboxClose(), clearTimeout(this.replyingTimer), document.removeEventListener("keydown", this.onDocumentKeydown), (e = this.cardsObserver) == null || e.disconnect(), this.socket.disconnect(), this.host.remove();
  }
}
const gr = "https://helpdesk.test/api";
function mr(n) {
  try {
    return new URL(n).origin;
  } catch {
    return;
  }
}
function Pe(n) {
  if (typeof n == "number" && Number.isFinite(n)) return `${n}px`;
  if (typeof n == "string") {
    const e = n.trim();
    if (/^-?\d+(\.\d+)?(px|rem|em|%|vh|vw|vmin|vmax|ch|pt|cm|mm|in|pc)?$/i.test(e) || e === "auto")
      return e;
  }
  return null;
}
function br(n = {}) {
  var l, p, c, h, f, d, u, g, x, C;
  const e = (n.apiUrl || gr).replace(/\/$/, ""), t = (n.socketUrl || mr(e) || "").replace(/\/$/, ""), s = {
    ...n.messages || {},
    ...n.i18n || {},
    ...n.locales || {},
    ...n.config || {}
  }, i = it(s), r = typeof n.locale == "string" && n.locale ? n.locale : "en", o = n.isSuggestionsShow ?? n.showSuggestions ?? !0, a = n.attachment === !0;
  return {
    siteKey: n.siteKey || "default",
    type: n.type || "affiliate",
    apiUrl: e,
    socketUrl: t || void 0,
    locale: r,
    strings: i,
    customStrings: s,
    isSuggestionsShow: o,
    attachment: a,
    // Optional host endpoint for link preview cards: GET
    // `${linkPreviewUrl}?url=<encoded>` returning JSON
    // { title, description, image, siteName }. Without it the widget
    // tries to fetch the linked page itself, which most sites block
    // with CORS — the link stays clickable either way.
    linkPreviewUrl: typeof n.linkPreviewUrl == "string" && n.linkPreviewUrl.trim() ? n.linkPreviewUrl.trim() : null,
    headers: { ...n.headers || {} },
    theme: {
      color: ((l = n.theme) == null ? void 0 : l.color) || "#237697",
      position: ["bottom-right", "bottom-left", "top-right", "top-left"].includes((p = n.theme) == null ? void 0 : p.position) ? n.theme.position : "bottom-right",
      // Distance from the screen edge for the chosen position: top-*
      // positions use `top` (default 24px), bottom-* positions use
      // `bottom` (default 24px); `left` / `right` the same way (16px).
      // The offset for the other side is ignored for that position.
      // A number means pixels, a string is a CSS length ('80px', '5rem').
      top: Pe((c = n.theme) == null ? void 0 : c.top),
      bottom: Pe((h = n.theme) == null ? void 0 : h.bottom),
      left: Pe((f = n.theme) == null ? void 0 : f.left),
      right: Pe((d = n.theme) == null ? void 0 : d.right),
      // Logo is dynamic per host: `logo` and `avatarUrl` are aliases for
      // the same header image — pass either one, the other follows.
      logo: ((u = n.theme) == null ? void 0 : u.logo) || ((g = n.theme) == null ? void 0 : g.avatarUrl) || null,
      avatarUrl: ((x = n.theme) == null ? void 0 : x.avatarUrl) || ((C = n.theme) == null ? void 0 : C.logo) || null
      // NOTE: title, subtitle, bubble text, welcome message and
      // suggestions are NOT theme fields. They are language strings and
      // come only from `config` (per locale) — see src/i18n.js. Theme is
      // visual only: colour, position, offsets, logo.
    },
    autoOpen: !!n.autoOpen,
    onReady: n.onReady || null,
    onOpen: n.onOpen || null,
    onClose: n.onClose || null,
    onMessage: n.onMessage || null,
    onSignin: n.onSignin || null
  };
}
let b = null;
function xr(n) {
  const e = () => {
    var t;
    b = new fr(n), n.autoOpen && b.openChat(), (t = n.onReady) == null || t.call(n, b);
  };
  return document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", e, { once: !0 }) : e(), b;
}
const Ns = {
  init(n = {}) {
    return n.siteKey || console.warn('[CSN Assistant] init() called without siteKey — using "default". Pass a siteKey so each site keeps its own chat.'), b && b.destroy(), b = null, xr(br(n));
  },
  open() {
    b == null || b.openChat();
  },
  close() {
    b == null || b.closeChat();
  },
  toggle() {
    b == null || b.toggleChat();
  },
  destroy() {
    b == null || b.destroy(), b = null;
  },
  setType(n) {
    b == null || b.setType(n);
  },
  setHeaders(n) {
    b == null || b.setHeaders(n);
  },
  setSocketUrl(n) {
    b == null || b.setSocketUrl(n);
  },
  setTheme(n) {
    b == null || b.setTheme(n);
  },
  setShowSuggestions(n) {
    b == null || b.setShowSuggestions(n);
  },
  setAttachment(n) {
    b == null || b.setAttachment(n);
  },
  setLocale(n) {
    b == null || b.setLocale(n);
  },
  setConfig(n) {
    b == null || b.setConfig(n);
  }
};
function kr() {
  if (typeof document > "u") return;
  const n = document.currentScript;
  if (!n || !n.dataset) return;
  const e = n.dataset;
  if (!["siteKey", "type", "apiUrl", "socketUrl", "locale", "config", "color", "position", "top", "bottom", "left", "right", "avatar", "logo", "isSuggestionsShow", "showSuggestions", "linkPreviewUrl", "attachment", "autoInit"].some(
    (l) => e[l] !== void 0
  )) return;
  let s = {};
  if (e.headers)
    try {
      s = JSON.parse(e.headers);
    } catch {
      console.warn("[CSN Assistant] data-headers is not valid JSON — ignoring it.");
    }
  let i = {};
  if (e.config)
    try {
      const l = JSON.parse(e.config);
      l && typeof l == "object" && (i = l);
    } catch {
      console.warn("[CSN Assistant] data-config is not valid JSON — ignoring it.");
    }
  const r = e.isSuggestionsShow ?? e.showSuggestions, o = r === void 0 ? void 0 : r !== "false", a = e.attachment === "true";
  Ns.init({
    siteKey: e.siteKey,
    type: e.type,
    apiUrl: e.apiUrl,
    socketUrl: e.socketUrl,
    locale: e.locale,
    config: i,
    isSuggestionsShow: o,
    attachment: a,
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
kr();
typeof window < "u" && (window.CSNAssistant = Ns);
export {
  Ns as default
};
//# sourceMappingURL=widget.esm.js.map
