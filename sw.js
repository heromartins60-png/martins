const V = 'martins-v3';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(['./index.html','./manifest.json'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k!==V).map(k=>caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (u.includes('api.') || u.includes('fonts.')) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
