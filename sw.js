const CACHE_NAME = 'live-channels-v1';
const ASSETS = ['./index.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  // Don't cache HLS streams
  if (e.request.url.includes('.m3u8') || e.request.url.includes('.ts')) return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
