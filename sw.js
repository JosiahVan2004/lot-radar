// Old public copy retired: drop the cached app and send any open window to the private app.
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
  .then(() => self.clients.claim()).then(() => self.clients.matchAll({type: "window"})).then(cs => cs.forEach(c => c.navigate("https://lot-radar-7e091.firebaseapp.com/").catch(() => {})))));
self.addEventListener("fetch", e => { if (e.request.mode === "navigate") e.respondWith(Response.redirect("https://lot-radar-7e091.firebaseapp.com/", 302)); });
