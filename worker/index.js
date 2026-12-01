export default {
  async fetch(request, env) {
    if (!env.API_ORIGIN) {
      return new Response('API_ORIGIN non configurée', { status: 500 });
    }
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, env.API_ORIGIN);
    const proxied = new Request(target, request);
    proxied.headers.set('ngrok-skip-browser-warning', 'true');
    return fetch(proxied);
  },
};