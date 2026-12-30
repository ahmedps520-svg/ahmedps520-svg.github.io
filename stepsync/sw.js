const scope = new URL(self.registration.scope).pathname;
const prefix = "stepsync:" + scope + ":";
const cacheName = prefix + "9727b03c4506";
const files = ["camera.html","credits.txt","drive.mp3","hit.wav","icon180.png","icon192.png","icon512.png","index.html","left.png","logo.png","manifest.webmanifest","mid.png","narrow.png","play.html","remix.html","right.png","sunset.png","assets/barlow-latin-600-normal-DFH1XzM5.woff2","assets/barlow-latin-800-normal-CduRrv8N.woff2","assets/barlow-latin-900-normal-B3bwmfwf.woff2","assets/import-worker-xf2NmepW.js","assets/index-B_9bIvED.js","assets/index-jvHBCiGM.css","assets/press-start-2p-latin-400-normal-Bysbw2JZ.woff2"].map((name) => scope + name);
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith(prefix) && name !== cacheName)
          await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const key = url.pathname === scope ? scope + "index.html" : url.pathname;
  if (files.includes(key))
    e.respondWith(
      caches
        .open(cacheName)
        .then(async (cache) => (await cache.match(key)) || fetch(e.request)),
    );
});
