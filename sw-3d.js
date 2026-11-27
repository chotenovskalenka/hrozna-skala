// Offline režim pro Hroznou skálu: vždy nejdřív zkusí internet (ať jsou vidět novinky),
// bez internetu vezme poslední uloženou verzi.
const CACHE = 'hrozna-skala-3d';
const FILES = ['3d.html', 'manifest-3d.webmanifest', 'ikona-192.png', 'ikona-512.png', 'ikona-maskable-512.png', 'ikona-apple-180.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch:true })));
});
