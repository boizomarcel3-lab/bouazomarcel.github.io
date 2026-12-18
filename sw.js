const CACHE_NAME = 'dix-game-virtual-v1';

self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.pathname.includes('/virtual-game/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(cache => {
        return cache.match(event.request.url).then(response => {
          return response || new Response('Fichier introuvable dans le ZIP', { status: 404 });
        });
      })
    );
  }
});
