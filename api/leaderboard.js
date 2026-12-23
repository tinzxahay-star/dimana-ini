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

  // Papan skor menyimpan SKOR TERBAIK tiap akun (hash lb_best: usernameLower -> entry JSON).
  // Jadi benar 3 tercatat 3, lalu main lagi benar 4 otomatis naik menjadi 4 (tidak dobel).
  async function readAll() {
    const byUser = {};
    function consider(entry) {
      if (!entry || !entry.name) return;
      const key = String(entry.name).toLowerCase();
      const old = byUser[key];
      if (!old || entry.correct > old.correct || (entry.correct === old.correct && entry.score > old.score)) {
        byUser[key] = entry;
      }
    }
    try {
      const h = await redis("/hgetall/lb_best");
      const flat = Array.isArray(h.result) ? h.result : [];
      for (let i = 0; i + 1 < flat.length; i += 2) {
        try { consider(JSON.parse(flat[i + 1])); } catch (e) {}
      }
    } catch (e) {}
    try {
      const d = await redis("/lrange/leaderboard/0/199");
      const rows = Array.isArray(d.result) ? d.result : [];
      rows.forEach(function (s) { try { consider(JSON.parse(s)); } catch (e) {} });
    } catch (e) {}
    return sortEntries(Object.values(byUser));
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
      // Hanya timpa catatan terbaik akun ini bila run kali ini lebih baik.
      const prevRaw = await redis("/hget/lb_best/" + encodeURIComponent(lower)).then(function (d) { return d.result; }).catch(function () { return null; });
      let better = true;
      if (prevRaw) {
        try {
          const prev = JSON.parse(prevRaw);
          better = correct > prev.correct || (correct === prev.correct && score > prev.score);
        } catch (e) {}
      }
      if (better) {
        await redis("/hset/lb_best/" + encodeURIComponent(lower) + "/" + encodeURIComponent(JSON.stringify(entry)));
      }
      return res.status(200).json({ configured: true, entries: await readAll(), improved: better });
    }

    return res.status(400).json({ error: "unknown_action" });
  } catch (e) {
    return res.status(500).json({ error: "server_error" });
  }
};
