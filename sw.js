/**
 * Service Worker für Clinical-Reasoning-Trainer
 * ------------------------------------------------------------
 * Cache-Strategie:
 *   - HTML (index.html / Navigation):  network-first
 *     → so bekommen Lernende Updates sofort, wenn online.
 *   - Assets (CSS, JS, Daten, Icons):  stale-while-revalidate
 *     → sofort aus dem Cache, Update im Hintergrund.
 *
 * Bei einer neuen CACHE_VERSION verwirft die PWA die alten Caches
 * automatisch beim nächsten Aktivieren. Version bei jedem Release
 * hochzählen (z. B. crt-v1 → crt-v2).
 *
 * WICHTIG: dozenten-auswertung.html wird bewusst NICHT gecacht
 * und ist kein Teil der PWA-Oberfläche.
 */

const CACHE_VERSION = 'crt-v54';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/app.css',
  './js/app.js',
  './js/data/faelle.js',
  './js/data/modelle.js',
  './js/data/fachbegriffe.js',
  './fonts/inter-var.woff2',
  './icons/favicon-16.png',
  './icons/favicon-32.png',
  './icons/icon-72.png',
  './icons/icon-96.png',
  './icons/icon-128.png',
  './icons/icon-144.png',
  './icons/icon-152.png',
  './icons/icon-192.png',
  './icons/icon-384.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

// ---- INSTALL: Kern-Dateien vorab in den Cache legen ----
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(function(cache) { return cache.addAll(CORE_ASSETS); })
      .then(function() { return self.skipWaiting(); })
  );
});

// ---- ACTIVATE: alte Cache-Versionen aufräumen ----
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(names) {
      return Promise.all(
        names
          .filter(function(n) { return n.indexOf('crt-v') === 0 && n !== CACHE_VERSION; })
          .map(function(n)  { return caches.delete(n); })
      );
    }).then(function() { return self.clients.claim(); })
  );
});

// ---- FETCH: Anfragen abfangen ----
self.addEventListener('fetch', function(event) {
  if (event.request.method !== 'GET') return;

  var url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  // Dozenten-Auswertung NICHT durch die PWA laufen lassen
  if (url.pathname.indexOf('dozenten-auswertung') !== -1) return;

  var isHTML = event.request.mode === 'navigate'
            || event.request.destination === 'document';

  if (isHTML) {
    // HTML: erst Netzwerk, dann Cache als Fallback
    event.respondWith(
      fetch(event.request).then(function(res) {
        var clone = res.clone();
        caches.open(CACHE_VERSION).then(function(c) {
          c.put(event.request, clone);
        });
        return res;
      }).catch(function() {
        return caches.match(event.request).then(function(r) {
          return r || caches.match('./index.html');
        });
      })
    );
    return;
  }

  // Assets: Cache sofort, im Hintergrund aktualisieren (stale-while-revalidate)
  event.respondWith(
    caches.match(event.request).then(function(cached) {
      var network = fetch(event.request).then(function(res) {
        if (res && res.ok) {
          var clone = res.clone();
          caches.open(CACHE_VERSION).then(function(c) { c.put(event.request, clone); });
        }
        return res;
      }).catch(function() { return cached; });
      return cached || network;
    })
  );
});
