/* Kinderbüechli RDW – Service Worker (Offline-Fähigkeit)
 * Bei jeder neuen Version CACHE_VERSION ändern – nur dann holen sich installierte Handys die neue Version. */
const CACHE_VERSION = 'app-1.4-76d77c';
const CACHE = 'kinderbuechli-' + CACHE_VERSION;
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "apple-touch-icon.png", "favicon-32.png", "atkinson-hyperlegible-next-latin-400-normal.woff2", "atkinson-hyperlegible-next-latin-600-normal.woff2", "atkinson-hyperlegible-next-latin-700-normal.woff2", "atkinson-hyperlegible-next-latin-800-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kinderbuechli-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); if (u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith(caches.match('index.html').then(r => r || fetch(e.request))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
