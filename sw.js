const CACHE_NAME = 'diario-raul-fanny-v1';

self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
    // Deja pasar las peticiones a la red normalmente para mantener Firebase en vivo
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
