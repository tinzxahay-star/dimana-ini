/* Service worker "Dimana ini?" oleh TINZX
   - App shell (HTML, ikon, Leaflet) di-cache saat install -> bisa dibuka offline
   - Tile peta, bendera, dan aset CDN lain di-cache saat dipakai (cache-first)
   - Naikkan VERSION kalau app shell berubah besar. */

const VERSION = "v25";
const CACHE_PREFIX = "dimana-ini-";
const LEGACY_CACHE_PREFIX = "dimana-negara-"; // cache dari nama lama ikut dibersihkan
const APP_CACHE = CACHE_PREFIX + "app-" + VERSION;
const RUNTIME_CACHE = CACHE_PREFIX + "runtime-" + VERSION;
const TILE_CACHE = CACHE_PREFIX + "tiles-" + VERSION;
const MAX_TILES = 900;

const APP_SHELL = [
  "./",
  "./index.html",
  "./countries.js",
  "./manifest.webmanifest",
  "./bg-download.jpg",
  "./bg-download-mobile.jpg",
  "./bg-pilihan.jpg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(APP_CACHE);
      // Satu per satu supaya CDN yang gagal tidak menggagalkan seluruh install
      await Promise.allSettled(
        APP_SHELL.map((url) => cache.add(new Request(url, { cache: "reload" })))
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) =>
            (k.indexOf(CACHE_PREFIX) === 0 || k.indexOf(LEGACY_CACHE_PREFIX) === 0) &&
            k.indexOf(VERSION) === -1
          )
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  // Navigasi halaman: network-first, fallback ke app shell yang sudah di-cache
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          const cache = await caches.open(APP_CACHE);
          cache.put("./index.html", fresh.clone());
          return fresh;
        } catch (e) {
          const cache = await caches.open(APP_CACHE);
          return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
        }
      })()
    );
    return;
  }

  // Tile peta: cache-first + simpan tile yang sudah pernah dilihat (batas 900)
  const isTile =
    /(^|\.)arcgisonline\.com$/.test(url.hostname) ||
    url.hostname === "tile.openstreetmap.org" ||
    url.hostname.endsWith(".tile.openstreetmap.org");
  if (isTile) {
    event.respondWith(cacheFirst(req, TILE_CACHE, MAX_TILES));
    return;
  }

  // Bendera (flagcdn), Leaflet, dan aset lain: cache-first
  event.respondWith(cacheFirst(req, RUNTIME_CACHE));
});

async function cacheFirst(req, cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    // opaque = respons cross-origin tanpa CORS (gambar <img>), tetap bisa disimpan
    if (res && (res.ok || res.type === "opaque")) {
      await cache.put(req, res.clone());
      if (maxEntries) trimCache(cacheName, maxEntries);
    }
    return res;
  } catch (e) {
    return hit || Response.error();
  }
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  for (let i = 0; i < keys.length - maxEntries; i++) {
    await cache.delete(keys[i]);
  }
}
