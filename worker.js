// Serves the static atlas from ./public. The only dynamic route is /cf.json, which tells the
// page the visitor's country (from Cloudflare's edge, nothing stored) so it can pick a default
// UI language. Everything else falls through to the static assets.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/cf.json') {
      return new Response(JSON.stringify({ country: (request.cf && request.cf.country) || null }), {
        headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
