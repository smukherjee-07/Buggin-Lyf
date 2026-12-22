module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { a, b } = req.body || {}, key = process.env.GEMINI_API_KEY;
  const ok = (v) => typeof v === 'string' && v.length < 30;
  if (!key || !ok(a) || !ok(b)) return res.status(204).end();
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || 'gemini-flash-latest'}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, signal: AbortSignal.timeout(4000),
      body: JSON.stringify({ generationConfig: { responseMimeType: 'application/json' }, contents: [{ parts: [{ text:
        `A hedge-wizard student combines "${a}" and "${b}" into a weapon against an enchanted-forest swarm of bugs (ants, grasshoppers, wasps, beetles). Reply JSON {"name":"2-3 word funny weapon name","type":"throw|slash|blast|shield|trap","joke":"max 12 words"}` }] }] }),
    });
    const o = JSON.parse((await r.json()).candidates[0].content.parts[0].text);
    res.json({ name: String(o.name).slice(0, 30), type: o.type, joke: String(o.joke).slice(0, 90) });
  } catch { res.status(204).end(); }
};
