/* NOTE service worker: offline app shell only.
   Caches the page, manifest and icons so the app opens with no
   internet. Supabase API / auth / storage responses are NEVER
   cached — data sync is handled by the app itself (IndexedDB +
   outbox), not by this worker. */
var CACHE = 'note-shell-v2';
var SHELL = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var url = new URL(event.request.url);
  /* Never intercept Supabase (data, auth, receipt storage) or any
     non-GET request: those must hit the network or fail honestly
     so the app's outbox can queue them. */
  if (event.request.method !== 'GET') return;
  if (url.hostname.slice(-12) === 'supabase.co') return;

  if (event.request.mode === 'navigate') {
    /* Network-first for the page, cache fallback so the app
       opens offline with the last downloaded version. */
    event.respondWith(
      fetch(event.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html').then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  /* Static shell assets: cache-first, then network. */
  event.respondWith(
    caches.match(event.request).then(function (hit) {
      return hit || fetch(event.request).then(function (res) {
        if (res && res.ok && url.origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        }
        return res;
      });
    })
  );
});
