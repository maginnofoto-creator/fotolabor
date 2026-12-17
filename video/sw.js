// Alter Speicherort des Videolabors: meldet sich selbst ab.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => ['videolabor-v202612172200', 'videolabor-v202612172100b'].includes(k)).map(k => caches.delete(k)))).then(() => self.registration.unregister())); });
