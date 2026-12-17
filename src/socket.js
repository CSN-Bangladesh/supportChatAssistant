import { io } from 'socket.io-client';

// The live Helpdesk socket. One socket per widget instance, with infinite
// reconnection — a dropped connection comes back on its own.
//
// Browsers cannot set custom HTTP headers on a WebSocket handshake, so the
// custom headers are sent through socket.io's `auth` payload instead, next
// to the token, the siteKey and the chat type.

export class ChatSocket {
  constructor({ socketUrl, headers = {} }) {
    this.socketUrl = socketUrl;
    this.headers = { ...headers };
    this.socket = null;
  }

  setHeaders(headers) {
    this.headers = { ...this.headers, ...headers };
  }

  setUrl(url) {
    this.socketUrl = url;
  }

  // Whether a socket is currently open (or connecting).
  hasSocket() {
    return Boolean(this.socket);
  }

  connect({ identifier, token, siteKey, type }) {
    if (this.socket || !identifier || !this.socketUrl) return this.socket;

    this.socket = io(this.socketUrl, {
      query: { user_id: identifier },
      auth: { token, siteKey, type, ...this.headers },
      reconnection: true,
      reconnectionAttempts: Infinity,
    });

    return this.socket;
  }

  onChatEvent(handler) {
    // listen() can run again on the same socket (a re-signup after a 401,
    // or setSocketUrl): replace the old handler instead of stacking a
    // second one, or every reply would be pushed once per handler.
    this.socket?.off('clientMessageReceived');
    this.socket?.on('clientMessageReceived', handler);
  }

  // Resolves once the socket is connected, or after `timeoutMs`; at once
  // when there is no socket. The first message never waits forever for a
  // slow socket.
  connected(timeoutMs = 5000) {
    const socket = this.socket;

    if (!socket || socket.connected) return Promise.resolve();

    return new Promise((resolve) => {
      const timer = setTimeout(done, timeoutMs);

      function done() {
        clearTimeout(timer);
        socket.off('connect', done);
        resolve();
      }

      socket.once('connect', done);
    });
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
  }
}
