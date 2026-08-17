const CACHE_NAME = 'c-lanches-v2';
const ARQUIVOS = [
  './',
  './index.html',
  './painel.html',
  './manifest.json',
  './icon.svg',
  './icon-painel.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ARQUIVOS))
    .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(nomes => {
      return Promise.all(nomes.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)));
    })
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});