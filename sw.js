// Light service worker: app shell works offline; lots.json is always fetched fresh (falls back to last copy offline).
const SHELL = "ipu-static-v2";
const SHELL_FILES = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./apple-touch-icon.png", "./icon.svg", "./inter.woff2"];
self.addEventListener("install", e => { e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, u.pathname.endsWith("lots.json") ? {cache: "no-store"} : undefined)
    .then(r => { if (r.ok) { const cp = r.clone(); caches.open(SHELL).then(c => c.put(u.pathname.endsWith("lots.json") ? "./lots.json" : e.request, cp)); } return r; })
    .catch(() => caches.match(u.pathname.endsWith("lots.json") ? "./lots.json" : e.request).then(r => r || caches.match("./index.html"))));
});
