/* VRT offline app shell. Keep this list aligned with manifest.webmanifest. */
const CACHE_NAME = 'vrt-offline-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon/icon.svg',
  './icon/icon-192.png',
  './icon/icon-512.png',
  './icon/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Install succeeds only after the complete app shell is available offline.
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key.startsWith('vrt-offline-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put('./index.html', response.clone());
        }
        return response;
      } catch {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match('./index.html')) ||
          (await cache.match('./')) ||
          new Response('Aplikasi belum tersimpan untuk penggunaan offline. Buka VRT sekali saat online agar dapat digunakan offline berikutnya.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
      }
    })());
    return;
  }

  // Cache-first for the app shell and same-origin assets.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;

    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      return new Response('', { status: 504, statusText: 'Offline asset unavailable' });
    }
  })());
});
