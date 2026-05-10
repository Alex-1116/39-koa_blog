const proxy = require('http-proxy-middleware');

const target = process.env.API_PROXY_TARGET || 'http://localhost:8082';

module.exports = function(app) {
  app.use(
    '/api',
    proxy({
      target,
      changeOrigin: true,
      secure: false,
      logLevel: 'warn',
    })
  );
};
