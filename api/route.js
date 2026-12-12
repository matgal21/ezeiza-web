// Proxy en Vercel para origen/destino de cada vuelo (adsb.lol routeset)
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  try {
    const r = await fetch('https://api.adsb.lol/api/0/routeset', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body || {}), signal: AbortSignal.timeout(5000)
    });
    const t = await r.text();
    res.status(r.status); res.setHeader('Content-Type', 'application/json'); res.send(t);
  } catch (e) { res.status(502).json([]); }
};
