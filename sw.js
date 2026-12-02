// Minimal Service Worker - required for Chrome "Install app"
self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', function(event) {
  // Network first, no caching needed for now
  event.respondWith(fetch(event.request).catch(function() {
    return new Response('Offline');
  }));
});
