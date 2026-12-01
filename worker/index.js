export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, env.API_ORIGIN);
    const proxied = new Request(target, request);
    proxied.headers.set('ngrok-skip-browser-warning', 'true');
    return fetch(proxied);
  },
};