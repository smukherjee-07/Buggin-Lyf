module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { a, b } = req.body || {}, key = process.env.GEMINI_API_KEY;
  const ok = (v) => typeof v === 'string' && v.trim().length > 0 && v.length < 30;
  const banned = /\b(enchanted|cursed|recursive|moonlit|overcaffeinated|undefined|sleep-deprived|deprecated)\b/i;
  if (!key || !ok(a) || !ok(b)) return res.status(204).end();
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.GEMINI_MODEL || 'gemini-flash-latest'}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, signal: AbortSignal.timeout(4000),
      body: JSON.stringify({ generationConfig: { responseMimeType: 'application/json' }, contents: [{ parts: [{ text:
        `Combine "${a}" and "${b}" into a physical weapon. Reply JSON only: {"name":"exactly 2 concrete physical words","type":"throw|slash|blast|shield|trap","joke":"dry specific line, at most 8 words"}. No puns, memes, exclamation marks or banned words.` }] }] }),
    });
    const o = JSON.parse((await r.json()).candidates[0].content.parts[0].text);
    const name = String(o.name || '').trim(), joke = String(o.joke || '').trim(), words = name.split(/\s+/);
    if (words.length !== 2 || !['throw', 'slash', 'blast', 'shield', 'trap'].includes(o.type) || joke.split(/\s+/).filter(Boolean).length > 8 || /!/.test(name+' '+joke) || banned.test(name+' '+joke)) return res.status(204).end();
    res.json({ name: name.slice(0, 30), type: o.type, joke: joke.slice(0, 90) });
  } catch { res.status(204).end(); }
};
