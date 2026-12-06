const app = require('../../backend/server');

const DUMMY_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

function invokeApp(method, urlPath, body = null, headers = {}) {
  return new Promise((resolve) => {
    const req = {
      method,
      url: urlPath,
      originalUrl: urlPath,
      body: body || {},
      headers: { 'content-type': 'application/json', ...headers },
      socket: { remoteAddress: '127.0.0.1' },
      ip: '127.0.0.1'
    };
    const res = {
      statusCode: 200,
      headersSent: false,
      _headers: {},
      status(code) {
        this.statusCode = code;
        return this;
      },
      setHeader(k, v) {
        this._headers[k.toLowerCase()] = v;
      },
      getHeader(k) {
        return this._headers[k.toLowerCase()];
      },
      vary() {
        return this;
      },
      json(data) {
        this.headersSent = true;
        resolve({ status: this.statusCode, data });
      },
      send(data) {
        this.headersSent = true;
        resolve({ status: this.statusCode, data });
      }
    };
    app.handle(req, res, (err) => {
      resolve({ status: err ? err.status || 500 : 404, error: err, data: err ? { message: err.message } : null });
    });
  });
}

module.exports = { app, invokeApp, DUMMY_PNG };
