export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/health' && request.method === 'GET') {
      const ready = Boolean(env.DB && env.MEDIA);
      return Response.json({ ready }, {status: ready ? 200 : 503, headers: {'Cache-Control': 'no-store'}});
    }
    if (url.pathname === '/api' || url.pathname.startsWith('/api/')) {
      return new Response('Not found', { status: 404 });
    }
    return env.ASSETS.fetch(request);
  }
};
