// Juniper's Learning Park offline-capable service worker (covers app shell, all art, and voice clips).
const V = '20261224142907-1de773';
const APPC = 'jl-app-' + V;
const ARTC = 'jl-art';
const VOC = 'jl-vo';

const LEARN_BASE = new URL(self.location.pathname.endsWith('/learn/sw.js') ? './' : './learn/', self.location.origin).href;
const CORE_FILES = [
  LEARN_BASE,
  LEARN_BASE + 'index.html',
  LEARN_BASE + 'manifest.webmanifest',
  LEARN_BASE + 'offline_assets.json',
  LEARN_BASE + 'vo/manifest.json',
  LEARN_BASE + 'icon-v8-180.png',
  LEARN_BASE + 'icon-v8-192.png',
  LEARN_BASE + 'icon-v8-512.png',
  LEARN_BASE + 'favicon-v8-32.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(APPC).then(c =>
      Promise.allSettled(CORE_FILES.map(url =>
        fetch(url, { cache: 'no-store' }).then(res => {
          if (res && res.ok && res.type === 'basic') return c.put(url, res);
        }).catch(() => {})
      ))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks =>
      Promise.all(ks.filter(k => k.startsWith('jl-app-') && k !== APPC).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;

  // Never serve stale version.json; offline gracefully fails
  if (u.pathname.endsWith('/version.json')) return;

  // Voice clips: content-hashed, cache-first in VOC
  if (/\/vo\/[a-z0-9_-]+\.mp3$/i.test(u.pathname)) {
    const clean = new Request(u.origin + u.pathname);
    e.respondWith(
      caches.open(VOC).then(c =>
        c.match(clean).then(r => r || fetch(clean).then(res => {
          if (res.status === 200 && res.type === 'basic') {
            const cl = res.clone();
            cl.arrayBuffer().then(ab => {
              if (ab.byteLength > 200) c.put(clean, new Response(ab, { status: 200, headers: { 'Content-Type': 'audio/mpeg' } }));
            }).catch(() => {});
          }
          return res;
        }))
      ).catch(() => fetch(req))
    );
    return;
  }

  // Art assets (/art/**): cache-first in ARTC, kept across builds
  if (u.pathname.includes('/art/')) {
    const clean = new Request(u.origin + u.pathname);
    e.respondWith(
      caches.open(ARTC).then(c =>
        c.match(clean, { ignoreSearch: true }).then(r => r || fetch(req).then(res => {
          if (res.status === 200 && res.type === 'basic') c.put(clean, res.clone()).catch(() => {});
          return res;
        }))
      ).catch(() => fetch(req))
    );
    return;
  }

  // Navigation to /learn/ or /learn/index.html: network-first, immediate cached index.html fallback offline
  if (req.mode === 'navigate' || u.pathname.endsWith('/learn/') || u.pathname.endsWith('/learn/index.html')) {
    e.respondWith(
      fetch(req, { cache: 'no-store' }).then(res => {
        if (res && res.ok) {
          const cl = res.clone();
          caches.open(APPC).then(c => {
            c.put(LEARN_BASE, cl.clone()).catch(() => {});
            c.put(LEARN_BASE + 'index.html', cl).catch(() => {});
          });
        }
        return res;
      }).catch(() =>
        caches.open(APPC).then(c =>
          c.match(LEARN_BASE + 'index.html', { ignoreSearch: true })
            .then(r => r || c.match(LEARN_BASE, { ignoreSearch: true }))
            .then(r => r || caches.match(req, { ignoreSearch: true }))
        )
      )
    );
    return;
  }

  // App shell files (manifest, icons, offline_assets.json, vo/manifest.json): network-first with cache fallback
  e.respondWith(
    fetch(req, { cache: 'no-store' }).then(res => {
      if (res && res.ok && res.type === 'basic') {
        const cl = res.clone();
        caches.open(APPC).then(c => c.put(u.origin + u.pathname, cl).catch(() => {}));
      }
      return res;
    }).catch(() => caches.match(u.origin + u.pathname, { ignoreSearch: true }).then(r => r || caches.match(req, { ignoreSearch: true })))
  );
});
