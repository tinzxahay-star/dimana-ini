/* API papan skor online mode Endless (Vercel serverless function).
   Penyimpanan: Upstash Redis lewat Vercel KV. Aktifkan STORAGE di dashboard Vercel:
   Storage -> Create Database -> KV (Upstash). Vercel menyuntikkan env
   KV_REST_API_URL dan KV_REST_API_TOKEN otomatis ke project.
   Tanpa env itu, GET mengembalikan {configured:false} dan POST 503. */
module.exports = async function handler(req, res) {
  // Vercel KV lama menyuntikkan KV_REST_API_*, storage Redis/Upstash baru menyuntikkan UPSTASH_REDIS_REST_*.
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REDIS_REST_TOKEN;
  if (!url || !token) {
    if (req.method === "GET") return res.status(200).json({ configured: false, entries: [] });
    return res.status(503).json({ error: "not_configured" });
  }

  async function redis(path) {
    const r = await fetch(url + path, { headers: { Authorization: "Bearer " + token } });
    if (!r.ok) throw new Error("kv " + r.status);
    return r.json();
  }

  function sortEntries(list) {
    return list
      .filter(function (e) { return e && typeof e.name === "string" && e.name; })
      .sort(function (a, b) {
        return (b.correct - a.correct) || (b.score - a.score) || (a.ts - b.ts);
      })
      .slice(0, 50);
  }

  async function readAll() {
    const d = await redis("/lrange/leaderboard/0/199");
    const rows = Array.isArray(d.result) ? d.result : [];
    return sortEntries(rows.map(function (s) { try { return JSON.parse(s); } catch (e) { return null; } }));
  }

  function readBody() {
    return new Promise(function (resolve) {
      if (req.body && typeof req.body === "object") return resolve(req.body);
      if (typeof req.body === "string") { try { return resolve(JSON.parse(req.body)); } catch (e) { return resolve({}); } }
      let data = "";
      req.on("data", function (c) { data += c; });
      req.on("end", function () { try { resolve(JSON.parse(data || "{}")); } catch (e) { resolve({}); } });
      req.on("error", function () { resolve({}); });
    });
  }

  try {
    if (req.method === "GET") {
      return res.status(200).json({ configured: true, entries: await readAll() });
    }
    if (req.method === "POST") {
      const b = await readBody();
      const name = String(b.name || "").trim().slice(0, 18) || "Pemain";
      const correct = Math.max(0, Math.min(100000, parseInt(b.correct, 10) || 0));
      const score = Math.max(0, Math.min(100000000, parseInt(b.score, 10) || 0));
      const entry = { name: name, correct: correct, score: score, ts: Date.now() };
      await redis("/lpush/leaderboard/" + encodeURIComponent(JSON.stringify(entry)));
      return res.status(200).json({ configured: true, entries: await readAll() });
    }
    return res.status(405).json({ error: "method_not_allowed" });
  } catch (e) {
    return res.status(500).json({ error: "server_error" });
  }
};
