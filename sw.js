// Fotolabor: hält die App offline verfügbar. Fotos werden hier nie gespeichert oder versendet.
const CACHE = 'fotolabor-v202612192236';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('fotolabor-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const same = new URL(e.request.url).origin === location.origin;
  // immer zuerst die neueste Version holen (am Browser-Zwischenspeicher vorbei), offline aus dem Cache
  e.respondWith(fetch(same ? new Request(e.request, { cache: 'no-cache' }) : e.request).then(r => { if (r.ok && same) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
