/* ===========================================================
   Service Worker — CG Cloud Academy
   Strategy:
     • Pre-cache shell on install
     • Network-first for HTML (fresh content)
     • Cache-first for CSS/JS/fonts/icons
   =========================================================== */

const VERSION = 'cg-cloud-academy-v1';
const SHELL_CACHE = `shell-${VERSION}`;
const RUNTIME_CACHE = `runtime-${VERSION}`;

const SHELL_ASSETS = [
  './',
  './index.html',
  './introduction.html',
  './data-model.html',
  './retail-execution.html',
  './visit-management.html',
  './order-management.html',
  './assortment.html',
  './promotions.html',
  './mobile-offline.html',
  './einstein.html',
  './implementation.html',
  './architect-guide.html',
  './trailhead.html',
  './quiz.html',
  './glossary.html',
  './css/styles.css',
  './js/main.js',
  './js/quiz.js',
  './manifest.json'
];

// --- INSTALL ---
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => cache.addAll(SHELL_ASSETS).catch(err => {
        console.warn('[SW] Some assets failed to pre-cache:', err);
      }))
      .then(() => self.skipWaiting())
  );
});

// --- ACTIVATE — clean up old caches ---
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => ![SHELL_CACHE, RUNTIME_CACHE].includes(k))
            .map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// --- FETCH — strategy router ---
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // HTML: network-first
  if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(RUNTIME_CACHE).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // CSS/JS/fonts/icons: cache-first
  if (/\.(css|js|woff2?|png|svg|jpg|jpeg|webp|ico)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then(cached =>
        cached || fetch(req).then(res => {
          const copy = res.clone();
          caches.open(RUNTIME_CACHE).then(c => c.put(req, copy));
          return res;
        })
      )
    );
    return;
  }

  // Default: try network, fallback to cache
  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
