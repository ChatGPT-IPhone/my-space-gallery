// 李铭苑个人站 Service Worker：静态资源缓存优先，页面与数据走网络并保存离线副本
const CACHE = 'limingyuan-space-v1';
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('limingyuan-space-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      if (r && r.ok) { var c = r.clone(); caches.open(CACHE).then(function (ca) { ca.put(req, c); }); }
      return r;
    }).catch(function () { return caches.match(req); }));
    return;
  }
  var isAsset = /\.(css|js|png|jpg|jpeg|webp|svg|woff2)$/.test(u.pathname);
  if (isAsset && u.search.indexOf('v=') > -1) {
    e.respondWith(caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && r.ok) { var c = r.clone(); caches.open(CACHE).then(function (ca) { ca.put(req, c); }); }
        return r;
      });
    }));
  }
});
