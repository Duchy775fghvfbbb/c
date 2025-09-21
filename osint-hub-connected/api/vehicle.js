export default async function handler(req, res) {
  const { rc_number } = req.query;
  if (!rc_number) return res.status(400).json({ error: "missing rc_number" });
  try {
    const url = `https://vehicle0-api.vercel.app/?rc_number=${encodeURIComponent(rc_number)}`;
    const r = await fetch(url);
    const text = await r.text();
    try { res.status(200).json(JSON.parse(text)); }
    catch { res.status(200).send(text); }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}