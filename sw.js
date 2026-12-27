// Mon budget : met l'appli en cache pour qu'elle s'ouvre sans connexion.
// Change VERSION à chaque mise à jour des fichiers pour que les téléphones prennent la nouvelle version.
const VERSION = 'mon-budget-v7b';
const FILES = [
  './',
  'manifest.webmanifest',
  'fonts/big-shoulders-display-latin.woff2',
  'fonts/manrope-latin.woff2',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/avatar-placeholder.svg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all([c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))), fetch('index.html', {cache: 'no-store'}).then(r => c.put('index.html', r))])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // la page : réseau d'abord pour avoir la dernière version, cache si hors ligne
    e.respondWith(fetch(req.url, {cache: 'no-store', credentials: 'same-origin'}).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r; })
      .catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
