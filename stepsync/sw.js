const scope = new URL(self.registration.scope).pathname;
const prefix = "stepsync:" + scope + ":";
const cacheName = prefix + "7a26d8a06afd";
// Songs and backgrounds stay saved when the game itself is updated.
const mediaName = prefix + "media";
const files = ["assets/barlow-latin-600-normal-DFH1XzM5.woff2","assets/barlow-latin-800-normal-CduRrv8N.woff2","assets/barlow-latin-900-normal-B3bwmfwf.woff2","assets/import-worker-xf2NmepW.js","assets/index-BS5RyVx6.css","assets/index-Czj8DLk1.js","assets/press-start-2p-latin-400-normal-Bysbw2JZ.woff2","camera.html","credits.txt","drive.mp3","hit.wav","icon180.png","icon192.png","icon512.png","index.html","left.png","logo.png","manifest.webmanifest","mid.png","narrow.png","play.html","privacy.html","remix.html","right.png","sunset.png","terms.html"].map((name) => scope + name);
const media = ["media/afterglow-CTeHCJFL.mp3","media/arcade-mid-BKPBo2Y5.png","media/arcade-narrow-DyMYluvX.png","media/arcade-wide-CwlLxdA5.png","media/back-to-the-floor-Cu90u8me.mp3","media/barefoot-bay-CHGjIkud.mp3","media/block-mid-h7dzjOHo.png","media/block-narrow-Cckn8eLy.png","media/block-wide-DMC3_dbK.png","media/blue-laser-B-i-maFA.mp3","media/boss-door-hafvj-Tu.mp3","media/bubble-castle-aZMKdcGc.mp3","media/canopy-RC4W7cd0.mp3","media/caravan-B6DDeVwH.mp3","media/carnival-morning-CPpEggYn.mp3","media/chrome-sunset-RknvELa4.mp3","media/coin-rush-D1kDr5A3.mp3","media/copper-lamp-dErumhpg.mp3","media/corner-store-BTYgUIbv.mp3","media/dancing-dunes-DBXGe5Dc.mp3","media/desert-mid-BpniD9N6.png","media/desert-narrow-Ds9eQogS.png","media/desert-wide-D8lWzVYP.png","media/disco-elevator-4PZYldk8.mp3","media/extra-life-BYW5mL0g.mp3","media/fast-river-B5Oj2hik.mp3","media/fire-on-the-beach-EK3hc8hB.mp3","media/fresh-laces-CU4OfGfu.mp3","media/front-row-D4tUyaf5.mp3","media/funk-mid-CQw4PWDL.png","media/funk-narrow-CZxp6j1T.png","media/funk-wide-CHiyeO2L.png","media/glitch-garden-g9dFgvLB.mp3","media/gold-sneakers-DOVXpKAt.mp3","media/green-lightning-B1G0kZ0K.mp3","media/hands-up-high-CPsnbOSf.mp3","media/heavy-pockets-Cgy4O8s_.mp3","media/house-mid-q7RX-X61.png","media/house-narrow-BVvrJBKH.png","media/house-wide-Dc2PxBP7.png","media/island-mid-Dgbvqgdc.png","media/island-narrow-BoltVc3q.png","media/island-wide-DbbkTgq9.png","media/jungle-mid-CPY66AKv.png","media/jungle-narrow-IzJgS-kv.png","media/jungle-wide-DGz2E6qW.png","media/laser-mid-ZZG1cQyL.png","media/laser-narrow-DQWwO7Zv.png","media/laser-wide-a8jAyhTV.png","media/last-train-home-C-xxLYr8.mp3","media/lemon-soda-2niGfCtp.mp3","media/liquid-sky-CCVQ-jIG.mp3","media/lofi-mid-NIDqxM5S.png","media/lofi-narrow-Cd-f4Bye.png","media/lofi-wide-BSx3rFKR.png","media/mango-season-DeF3aaCG.mp3","media/midnight-coastline-CawksBPc.mp3","media/mirror-ball-DkPYlXiE.mp3","media/night-bus-BzsfLv8n.mp3","media/night-tiger-DZU4WlXA.mp3","media/orbit-ZrscBNlE.mp3","media/palm-shadow-45JbpSti.mp3","media/paper-lanterns-tWOmEL60.mp3","media/pulse-engine-DYDXOGIB.mp3","media/rainy-window-CNWH0cJo.mp3","media/rooftop-lights-CToBB8Si.mp3","media/silver-oasis-DeCj8_bq.mp3","media/slow-coffee-18HmN0ji.mp3","media/slow-tide-CTLagSaO.mp3","media/spice-market-bOTZYdKb.mp3","media/starlight-run-j0OJZ3f_.mp3","media/strut-C9LpWYXt.mp3","media/sunday-bounce-D6HCe16C.mp3","media/turbo-boulevard-Dh7ga394.mp3","media/velvet-room-C4923Ay_.mp3","media/warm-socks-Cu0w5UkY.mp3","media/zero-gravity-CoDQcD89.mp3"].map((name) => scope + name);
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
