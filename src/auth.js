// The Helpdesk token, kept in localStorage so a returning visitor carries
// on with their chat. The key carries the siteKey and the chat type, so two
// sites (or two chat types) open in one browser never share a token.

function tokenKey(siteKey, type) {
  return `csn.chat.token:${siteKey}:${type}`;
}

export function readToken(siteKey, type) {
  try {
    return localStorage.getItem(tokenKey(siteKey, type));
  } catch {
    // Storage can be unavailable (private mode); the chat still works
    // until the page is left.
    return null;
  }
}

export function writeToken(siteKey, type, value) {
  try {
    if (value) {
      localStorage.setItem(tokenKey(siteKey, type), value);
    } else {
      localStorage.removeItem(tokenKey(siteKey, type));
    }
  } catch {
    // See readToken: the chat still works for this page load.
  }
}
