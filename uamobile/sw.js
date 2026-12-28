// UA mobile: щоб гра відкривалась без інтернету. Спершу мережа, без неї збережена копія.
const CACHE = "uamobile-v2";
const FILES = ["./", "index.html", "game.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "vendor/three.min.js",
  "vendor/press-start-2p-cyrillic-400-normal.woff2", "vendor/press-start-2p-latin-400-normal.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
// Сховище спільне для всього сайту, тому чистимо тільки свої старі копії.
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("uamobile-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
