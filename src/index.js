// Pieni Worker: jakaa pelin staattiset tiedostot ja pitää kävijälaskuria.
// Laskuri tallentaa vain lukumäärät päivittäin (peli, päivä, tapahtuma, määrä).
// Ei evästeitä, ei IP-osoitteita, ei selaintietoja.
const EVENTS = new Set(['avaus', 'pelaa', 'yhteenveto']);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === '/api/hit') {
      if (req.method !== 'POST') return new Response('POST only', { status: 405 });
      const ev = url.searchParams.get('e');
      if (!EVENTS.has(ev) || !env.DB) return new Response(null, { status: 204 });
      const day = new Date().toISOString().slice(0, 10);
      try {
        await env.DB.prepare(
          'INSERT INTO hits (game, day, event, n) VALUES (?, ?, ?, 1) ' +
          'ON CONFLICT (game, day, event) DO UPDATE SET n = n + 1'
        ).bind(env.GAME, day, ev).run();
      } catch (e) { /* laskurin vika ei saa kaataa peliä */ }
      return new Response(null, { status: 204 });
    }

    if (url.pathname === '/api/stats') {
      if (!env.DB) return Response.json({ error: 'no db' }, { status: 503 });
      const total = await env.DB.prepare(
        'SELECT event, SUM(n) AS n FROM hits WHERE game = ? GROUP BY event'
      ).bind(env.GAME).all();
      const days = await env.DB.prepare(
        'SELECT day, event, n FROM hits WHERE game = ? ORDER BY day DESC, event LIMIT 90'
      ).bind(env.GAME).all();
      const sum = Object.fromEntries(total.results.map(r => [r.event, r.n]));
      return Response.json({ peli: env.GAME, yhteensa: sum, paivittain: days.results },
        { headers: { 'cache-control': 'no-store' } });
    }

    return env.ASSETS.fetch(req);
  }
};
