// Proxy en Vercel: pide los aviones cerca de Ezeiza a varias fuentes gratuitas (sin CORS ni claves)
const SRC = [
  'https://api.adsb.lol/v2/point/-34.8222/-58.5358/25',
  'https://api.airplanes.live/v2/point/-34.8222/-58.5358/25',
  'https://opendata.adsb.fi/api/v2/lat/-34.8222/lon/-58.5358/dist/25'
];
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=1, stale-while-revalidate=2');
  for (const u of SRC) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'ezeiza-radar/1.0' }, signal: AbortSignal.timeout(4000) });
      if (!r.ok) continue;
      const j = await r.json();
      const ac = j.ac || j.aircraft;
      if (Array.isArray(ac)) { res.status(200).json({ ac, src: new URL(u).hostname }); return; }
    } catch (e) {}
  }
  res.status(502).json({ error: 'ninguna fuente respondió' });
};
