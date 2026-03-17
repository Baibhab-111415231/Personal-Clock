/* ═══════════════════════════════════════════════════
   SERVICE WORKER — sw.js
   Clock Dashboard PWA

   HOW A SERVICE WORKER WORKS:
   ────────────────────────────
   A service worker is a script the browser runs in the
   background, separate from your web page. It sits
   between your app and the network, like a middleman.

   When you visit the app for the first time:
     1. The browser downloads and installs this file
     2. The 'install' event fires → we cache all files
     3. Next time you open the app, even with no internet,
        the service worker serves files from cache

   CACHE STRATEGY used here: "Cache First"
     → Always try cache first (fast, works offline)
     → If not in cache, fetch from network
     → If network also fails, show nothing (rare)
═══════════════════════════════════════════════════ */

// Version tag — change this string whenever you update
// the app files. The old cache will be deleted and all
// files will be re-downloaded fresh.
const CACHE_NAME = 'clockdash-v1';

// All the files the app needs to work offline.
// These are fetched and stored during install.
const FILES_TO_CACHE = [
  './index.html',
  './manifest.json',
  './sw.js'
];

/* ─────────────────────────────────────────────────────
   INSTALL EVENT
   Fires once when the service worker is first registered.
   We open a cache and store all the app files inside it.
───────────────────────────────────────────────────── */
self.addEventListener('install', event => {
  console.log('[SW] Installing and caching files...');

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[SW] Caching app shell');
        return cache.addAll(FILES_TO_CACHE);
      })
      .then(() => {
        // Skip waiting so the new SW activates immediately
        // instead of waiting for all tabs to close
        return self.skipWaiting();
      })
  );
});

/* ─────────────────────────────────────────────────────
   ACTIVATE EVENT
   Fires when the SW takes control. We use this to clean
   up any old caches from previous versions of the app.
───────────────────────────────────────────────────── */
self.addEventListener('activate', event => {
  console.log('[SW] Activating...');

  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          // Find caches that are NOT the current version
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
          })
      );
    }).then(() => {
      // Take control of all open tabs immediately
      return self.clients.claim();
    })
  );
});

/* ─────────────────────────────────────────────────────
   FETCH EVENT
   Fires every time the app requests any resource
   (HTML, CSS, JS, fonts, etc.)

   Strategy: Cache First
     1. Check if the request is in the cache
     2. If yes → return cached version (fast, offline-safe)
     3. If no  → fetch from network, then cache it for next time
───────────────────────────────────────────────────── */
self.addEventListener('fetch', event => {
  // Only handle GET requests (not POST, etc.)
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // ── Cache hit → return immediately ──
        if (cachedResponse) {
          return cachedResponse;
        }

        // ── Cache miss → go to network ──
        return fetch(event.request)
          .then(networkResponse => {
            // Don't cache bad responses
            if (!networkResponse || networkResponse.status !== 200) {
              return networkResponse;
            }

            // Clone the response — a response can only be
            // consumed once, so we need two copies:
            // one to cache, one to return to the page
            const responseToCache = networkResponse.clone();

            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseToCache);
            });

            return networkResponse;
          })
          .catch(() => {
            // Network failed and nothing in cache — nothing we can do
            console.warn('[SW] Fetch failed for:', event.request.url);
          });
      })
  );
});