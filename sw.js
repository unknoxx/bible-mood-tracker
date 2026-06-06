const CACHE_NAME = 'selah-cache-v1';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/database.js',
  './js/app.js',
  './manifest.json',
  './icon.svg'
];

// Install Event - Cache assets
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Activate Event - Clean old caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Cache first, fallback to network
self.addEventListener('fetch', (e) => {
  // Only handle local GET requests (skip external API endpoints like Mistral)
  if (e.request.method !== 'GET' || e.request.url.includes('api.mistral.ai')) {
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Return cached, but fetch in background to update cache for next load
        fetch(e.request).then((networkResponse) => {
          if (networkResponse.status === 200) {
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, networkResponse));
          }
        }).catch(() => {/* Ignore network errors when offline */});
        
        return cachedResponse;
      }
      
      return fetch(e.request);
    })
  );
});
