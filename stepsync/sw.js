const scope = new URL(self.registration.scope).pathname;
const prefix = "stepsync:" + scope + ":";
const cacheName = prefix + "13752be445dd";
// Songs and backgrounds stay saved when the game itself is updated.
const mediaName = prefix + "media";
const files = ["assets/city-D7AN1Mhj.png","assets/covers-CW82OXQl.png","assets/desert-Cj3_loQj.png","assets/ice-FBWa9c80.png","assets/icons-3PMuwiq0.png","assets/import-worker-DvtMY0e9.js","assets/index-BTTTknks.css","assets/index-BkPMYoK2.js","assets/lava-C2zyrysP.png","assets/orbit-D2fGmexA.png","assets/sky-BRQ-DRoa.png","assets/stage-f92Hl52w.png","assets/sunset-DhzAkOCR.png","assets/wear-Cy4MNRxf.png","camera.html","font-licence.txt","fonts/jersey.woff2","fonts/press-start.woff2","hit.wav","icon180.png","icon192.png","icon512.png","index.html","manifest.webmanifest","play.html","privacy.html","remix.html","support.html","terms.html"].map((name) => scope + name);
const media = ["media/a-night-of-dizzy-spells-o6mZKgmF.m4a","media/b-3-MJSiForR.m4a","media/battle-of-pogs-DzCLGBDp.m4a","media/beach-wedding-dance-fmBkcp9I.m4a","media/blippy-trance-CrbacFax.m4a","media/boss-theme-CKbhiDNz.m4a","media/brain-dance-sGXRyxQW.m4a","media/bush-week-B9oCArW4.m4a","media/can-t-stop-my-feet-Lf7v5tQj.m4a","media/caught-in-the-beat-B5TRo9ju.m4a","media/chibi-ninja-Thw_HCoL.m4a","media/cloud-dancer-eMzktFfj.m4a","media/cut-and-dry-DqBv0Vrn.m4a","media/dance-harder-CgvH4MuJ.m4a","media/day-bird-BCeCiBxH.m4a","media/desert-of-lost-souls-C18uFBpq.m4a","media/digital-mk-2-BzdMU0EL.m4a","media/dimension-CSrUAC1J.m4a","media/disco-con-tutti-CN5wbwco.m4a","media/drive-fast-Diuz4jke.m4a","media/enthusiast-CZLRTNUR.m4a","media/furious-freak-DOrQBJvy.m4a","media/go-to-the-picnic-tb0T3J8-.m4a","media/got-a-feeling-CqjmZGDd.m4a","media/happiest-days-cp8fWd3x.m4a","media/high-technologic-beat-explosion-DTRrOLSG.m4a","media/horizon-ending-YpA61s8w.m4a","media/i-m-on-fire-BVh_hQv-.m4a","media/inspiration-PgIGkUpQ.m4a","media/jalandhar-CJsyTCWo.m4a","media/lagoa-v2-DD24W34w.m4a","media/mega-hyper-ultrastorm-CikAN6yk.m4a","media/metalmania-q_imVnyI.m4a","media/mountain-emperor-DD6RrYdg.m4a","media/newer-wave-C7IHmO6l.m4a","media/night-owl-DETmjIER.m4a","media/place-on-fire-gVaKkepS.m4a","media/raving-energy-faster-B81JV6p7.m4a","media/rock-thing-C0AVzSdf.m4a","media/something-elated-wqnU3snn.m4a","media/stage-1-vJ978D1B.m4a","media/sweat-time-BvRO4SEH.m4a","media/the-other-side-B43Jvt-l.m4a","media/the-pirate-and-the-dancer-VqyS7bEv.m4a","media/the-spellbreaker-423-ipc-.m4a","media/tricks-byR94ayP.m4a","media/voxel-revolution-BTuRR6oi.m4a","media/we-re-the-resistors-BlhBgGD4.m4a"].map((name) => scope + name);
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
        if (name.startsWith(prefix) && name !== cacheName && name !== mediaName)
          await caches.delete(name);
      }
      const cache = await caches.open(mediaName);
      for (const request of await cache.keys())
        if (!media.includes(new URL(request.url).pathname))
          await cache.delete(request);
      await self.clients.claim();
    })(),
  ),
);
async function saved(name, key, request) {
  const cache = await caches.open(name);
  const match = await cache.match(key);
  if (match) return match;
  const response = await fetch(request);
  if (name === mediaName && response.status === 200)
    // A full disk must not stop the song.
    await cache.put(key, response.clone()).catch(() => {});
  return response;
}
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const key = url.pathname === scope ? scope + "index.html" : url.pathname;
  if (files.includes(key)) e.respondWith(saved(cacheName, key, e.request));
  else if (media.includes(key)) e.respondWith(saved(mediaName, key, e.request));
});
