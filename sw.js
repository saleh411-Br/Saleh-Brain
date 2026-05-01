// Saleh's Brain — Service Worker
// Caches the app shell so the PWA installs and the UI loads offline.
// API calls are NOT cached — they fall through to the network and fail
// gracefully when offline. Full offline write-queue support is a v2 concern.

const CACHE = 'sb-shell-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(names =>
      Promise.all(names.filter(n => n !== CACHE).map(n => caches.delete(n)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);

  // Don't cache API calls (script.google.com) or any cross-origin requests.
  if (url.origin !== location.origin) return;
  // Don't cache non-GET (POSTs, etc.)
  if (e.request.method !== 'GET') return;

  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetched = fetch(e.request).then(res => {
        // Update cache in the background
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);  // offline → fall back to cache
      return cached || fetched;
    })
  );
});
