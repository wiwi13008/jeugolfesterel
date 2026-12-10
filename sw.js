/* Service worker : le jeu marche même sans réseau */
const CACHE = 'jeugolfesterel-130e96bea9c4b20e2bce699d';
const FILES = [
  "README.md",
  "config.js",
  "data/course.json",
  "data/elev_1.png",
  "data/elev_2.png",
  "data/elev_3.png",
  "data/hole_1.jpg",
  "data/hole_1.json",
  "data/hole_2.jpg",
  "data/hole_2.json",
  "data/hole_3.jpg",
  "data/hole_3.json",
  "data/lie_1.png",
  "data/lie_2.png",
  "data/lie_3.png",
  "data/logo.png",
  "data/pucci.png",
  "data/pucci_tete.png",
  "favicon.png",
  "game.js",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "index.html",
  "manifest.json",
  "pwa-install.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) =>
    Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = e.request.mode === 'navigate';
  if (isPage) {
    e.respondWith(
      fetch(e.request).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((h) => h || caches.match('index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(e.request).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match('index.html'));
    })
  );
});
