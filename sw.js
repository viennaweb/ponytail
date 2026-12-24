// Ponytail Service Worker: App-Dateien beim Installieren cachen, danach offline aus dem Cache.
// Nach jeder Code-Änderung VERSION erhöhen, sonst sehen installierte Apps die alte Version.
const VERSION = 'ponytail-v15';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './css/style.css', './css/fonts.css', './js/app.js',
  './fonts/archivo-latin.woff2', './fonts/archivo-latin-ext.woff2',
  './fonts/inter-latin.woff2', './fonts/inter-latin-ext.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Seite: zuerst Netz (damit Updates ankommen), ohne Netz aus dem Cache.
// Übrige eigene Dateien: zuerst Cache, sonst Netz. Fremde Adressen (YouTube-Links) gehen am Worker vorbei.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
