const CACHE_NAME = 'cyis-github-pages-v10';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './cyis-logo.png',
  './apple-touch-icon.png',
  './apple-touch-icon-167.png',
  './apple-touch-icon-152.png',
  './cyis-icon-192.png',
  './cyis-icon-512.png'
];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil((async () => { const keys = await caches.keys(); await Promise.all(keys.filter(k => k.startsWith('cyis-portal-shell-') && k !== CACHE_NAME).map(k => caches.delete(k))); await self.clients.claim(); })()); });
self.addEventListener('fetch', event => { const req = event.request; const url = new URL(req.url); if (req.method !== 'GET' || url.origin !== self.location.origin) return; if (req.mode === 'navigate') { event.respondWith(fetch(req).then(res => { if (res.ok) caches.open(CACHE_NAME).then(c => c.put('/index.html', res.clone())); return res; }).catch(() => caches.match('/index.html'))); return; } if (SHELL.includes(url.pathname)) event.respondWith(caches.match(req).then(hit => hit || fetch(req))); });
