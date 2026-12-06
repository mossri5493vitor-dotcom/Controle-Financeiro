// Guarda só a "casca" do aplicativo (esta página, ícones e manifesto) para abrir rápido.
// Os dados e o app em si vêm sempre do Apps Script, pela internet.
const VERSAO = 'cf-v1';
const ARQUIVOS = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // só arquivos desta página
  e.respondWith(fetch(e.request).then(r => {
    const c = r.clone(); caches.open(VERSAO).then(ch => ch.put(e.request, c)); return r;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
