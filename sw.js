// Naikkan nomor versi setiap kali file situs diubah, supaya HP memakai versi terbaru.
const V = 'izk-v4';
const FILES = ['./', 'index.html', 'auth.js', 'firebase-config.js', 'manifest.webmanifest',
  'games/hadist-30.html', 'games/hafiz-kecil.html', 'games/puzzle-huruf-angka.html',
  'images/trio.webp', 'images/kid-i.webp', 'images/kid-zu.webp', 'images/kid-ha.webp', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Hanya file milik situs ini. Firebase, login, dan database (domain lain) tidak pernah disimpan.
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});
