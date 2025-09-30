// Service Worker for caching PDFs and JSON files
const CACHE_NAME = 'pm-standards-v1';
const PDF_CACHE = 'pm-standards-pdfs-v1';
const JSON_CACHE = 'pm-standards-json-v1';

// Files to cache immediately
const STATIC_CACHE = [
  '/data/content/pmbok.json',
  '/data/content/prince2.json',
  '/data/content/iso.json',
];

// Install event - cache JSON files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(JSON_CACHE).then((cache) => {
      console.log('📦 Caching JSON files...');
      return cache.addAll(STATIC_CACHE);
    })
  );
  self.skipWaiting();
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME && 
              cacheName !== PDF_CACHE && 
              cacheName !== JSON_CACHE) {
            console.log('🗑️ Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - cache strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) {
    return;
  }

  // PDF files - Cache First strategy (keep forever once loaded)
  if (url.pathname.includes('/books/') && url.pathname.endsWith('.pdf')) {
    event.respondWith(
      caches.open(PDF_CACHE).then((cache) => {
        return cache.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            console.log('✅ PDF from cache:', url.pathname);
            return cachedResponse;
          }

          console.log('📥 Downloading PDF:', url.pathname);
          return fetch(request).then((response) => {
            // Clone the response before caching
            const responseToCache = response.clone();
            cache.put(request, responseToCache);
            return response;
          });
        });
      })
    );
    return;
  }

  // JSON files - Cache First with network fallback
  if (url.pathname.includes('/data/content/') && url.pathname.endsWith('.json')) {
    event.respondWith(
      caches.open(JSON_CACHE).then((cache) => {
        return cache.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            console.log('✅ JSON from cache:', url.pathname);
            return cachedResponse;
          }

          return fetch(request).then((response) => {
            cache.put(request, response.clone());
            return response;
          });
        });
      })
    );
    return;
  }

  // All other requests - Network First
  event.respondWith(fetch(request));
});

