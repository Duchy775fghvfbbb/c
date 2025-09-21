export default async function handler(req, res) {
  const { mobile } = req.query;
  if (!mobile) return res.status(400).json({ error: "missing mobile" });
  try {
    const url = `https://flipcartstore.serv00.net/INFO.php?api_key=chxInfo&mobile=${encodeURIComponent(mobile)}`;
    const r = await fetch(url);
    const text = await r.text();
    try { res.status(200).json(JSON.parse(text)); }
    catch { res.status(200).send(text); }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}