export default async function handler(req, res) {
  const { upi_id } = req.query;
  if (!upi_id) return res.status(400).json({ error: "missing upi_id" });
  try {
    const url = `https://upi-info.vercel.app/api/upi?upi_id=${encodeURIComponent(upi_id)}`;
    const r = await fetch(url);
    const text = await r.text();
    try { res.status(200).json(JSON.parse(text)); }
    catch { res.status(200).send(text); }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}