// GDD – deník: offline reading (AH-1070). Version 09b1525d42f1 changes with the page's code, not with the book.
const V = 'denik-09b1525d42f1';
const FILES = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
  .then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location).pathname)) return;
  const nav = r.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('index.html');
  const key = nav ? './' : r;
  e.respondWith(fetch(r, {cache: 'no-cache'}).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(V).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.open(V).then(c => c.match(key, {ignoreSearch: true})).then(m => m || Response.error())));
});
