/* API papan skor online + akun pemain (Vercel serverless function).
   Penyimpanan: Upstash Redis lewat Vercel KV. Aktifkan STORAGE di dashboard Vercel:
   Storage -> Create Database -> KV/Redis (Upstash). Vercel menyuntikkan env
   KV_REST_API_URL/KV_REST_API_TOKEN (lama) atau UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN (baru).
   Tanpa env itu, GET mengembalikan {configured:false} dan POST 503 not_configured.
   Aksi POST: register | login | submit (submit wajib token akun). */
const crypto = require("crypto");

module.exports = async function handler(req, res) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || process.env.REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || process.env.REDIS_REST_TOKEN;
  if (!url || !token) {
    if (req.method === "GET") return res.status(200).json({ configured: false, entries: [] });
    return res.status(503).json({ error: "not_configured" });
  }
  const authSecret = process.env.LB_AUTH_SECRET || token;

  async function redis(path) {
    const r = await fetch(url + path, { headers: { Authorization: "Bearer " + token } });
    if (!r.ok) throw new Error("kv " + r.status);
    return r.json();
  }
  async function kvGet(key) {
    const d = await redis("/get/" + encodeURIComponent(key));
    return d.result == null ? null : d.result;
  }
  async function kvSet(key, value) {
    return redis("/set/" + encodeURIComponent(key) + "/" + encodeURIComponent(value));
  }

  function hashPass(password, salt) {
    return crypto.scryptSync(password, salt, 32).toString("hex");
  }
  function makeToken(lower) {
    const payload = lower + "." + Date.now();
    const sig = crypto.createHmac("sha256", authSecret).update(payload).digest("hex");
    return Buffer.from(payload).toString("base64url") + "." + sig;
  }
  function verifyToken(tok) {
    try {
      const parts = String(tok || "").split(".");
      if (parts.length !== 2) return null;
      const payload = Buffer.from(parts[0], "base64url").toString("utf8");
      const idx = payload.lastIndexOf(".");
      if (idx < 0) return null;
      const lower = payload.slice(0, idx);
      const ts = parseInt(payload.slice(idx + 1), 10) || 0;
      if (!ts || Date.now() - ts > 30 * 24 * 3600 * 1000) return null;
      const expect = crypto.createHmac("sha256", authSecret).update(payload).digest("hex");
      const a = Buffer.from(expect), b = Buffer.from(parts[1]);
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
      return lower;
    } catch (e) { return null; }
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
    if (req.method !== "POST") {
      return res.status(405).json({ error: "method_not_allowed" });
    }
    const b = await readBody();
    const action = b.action || "submit";

    if (action === "register" || action === "login") {
      const name = String(b.username || "").trim().slice(0, 18);
      const password = String(b.password || "");
      const lower = name.toLowerCase();
      if (!/^[a-z0-9_][a-z0-9_ .]*$/i.test(name) || name.length < 3 || password.length < 4) {
        return res.status(400).json({ error: "invalid_input" });
      }
      const raw = await kvGet("acct:" + lower);
      if (action === "register") {
        if (raw) return res.status(409).json({ error: "username_taken" });
        const salt = crypto.randomBytes(16).toString("hex");
        const acct = { username: name, pass: salt + ":" + hashPass(password, salt), created: Date.now() };
        await kvSet("acct:" + lower, JSON.stringify(acct));
        return res.status(200).json({ ok: true, token: makeToken(lower), username: name });
      }
      if (!raw) return res.status(401).json({ error: "invalid_credentials" });
      const acct = JSON.parse(raw);
      const parts = String(acct.pass || "").split(":");
      if (parts.length !== 2) return res.status(401).json({ error: "invalid_credentials" });
      const expect = hashPass(password, parts[0]);
      const a = Buffer.from(expect), c = Buffer.from(parts[1]);
      if (a.length !== c.length || !crypto.timingSafeEqual(a, c)) {
        return res.status(401).json({ error: "invalid_credentials" });
      }
      return res.status(200).json({ ok: true, token: makeToken(lower), username: acct.username });
    }

    if (action === "submit") {
      const auth = String(req.headers.authorization || "");
      const lower = auth.toLowerCase().startsWith("bearer ") ? verifyToken(auth.slice(7)) : null;
      if (!lower) return res.status(401).json({ error: "unauthorized" });
      const raw = await kvGet("acct:" + lower);
      const acct = raw ? JSON.parse(raw) : null;
      const name = (acct && acct.username) || lower;
      const correct = Math.max(0, Math.min(100000, parseInt(b.correct, 10) || 0));
      const score = Math.max(0, Math.min(100000000, parseInt(b.score, 10) || 0));
      const entry = { name: name, correct: correct, score: score, ts: Date.now() };
      await redis("/lpush/leaderboard/" + encodeURIComponent(JSON.stringify(entry)));
      return res.status(200).json({ configured: true, entries: await readAll() });
    }

    return res.status(400).json({ error: "unknown_action" });
  } catch (e) {
    return res.status(500).json({ error: "server_error" });
  }
};
