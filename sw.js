// Offline support. Network first, so a phone that is online always gets the latest
// version; the cached copy is only used when there is no connection.
const CACHE = 'topshelf-v9';
const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'js/main.js',
  'js/build.js',
  'js/physics.js',
  'js/drinks.js',
  'js/stages.js',
  'js/beach.js',
  'js/hawaii.js',
  'js/audio.js',
  'assets/art.json',
  'assets/props/hawaii.png',
  'assets/audio/luau.mp3',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await Promise.race([
        fetch(req, { cache: 'no-cache' }),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 4000)),
      ]);
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw err;
    }
  })());
});
