/* Service worker de Mon Arcade : permet le fonctionnement hors connexion.
   Quand tu modifies l’application, change le numéro de version ci-dessous
   (arcade-v2, arcade-v3…) pour que les appareils récupèrent la mise à jour. */
var V = 'arcade-v5';
var THREE_JS = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
var CORE = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'games/code-route/index.html', 'games/plus-ou-moins/index.html', 'games/skybeds/index.html', 'games/neon-runner/index.html'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V)
      .then(function (c) { return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }).concat(fetch(new Request(THREE_JS, { mode: 'no-cors' })).then(function (res) { return c.put(THREE_JS, res); }).catch(function () {}))); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

/* Les fichiers du site sont servis depuis le cache, puis mis à jour en arrière-plan. */
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.match(r).then(function (hit) {
      return hit || fetch(r).then(function (res) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); return res; });
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(
    caches.open(V).then(function (c) {
      return c.match(r, { ignoreSearch: true }).then(function (hit) {
        var net = fetch(r)
          .then(function (res) { if (res && res.ok) c.put(r, res.clone()); return res; })
          .catch(function () { return hit || c.match('index.html'); });
        return hit || net;
      });
    })
  );
});
