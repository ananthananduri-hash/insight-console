/* Kite Planner 2027 offline worker. Caches the planner so it opens without a connection.
   Entries are never stored here; they stay in the browser's own storage. */
const VERSION = 'kite-2027-v1';
const CORE = [
  './kite-planner-2027.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('kite-2027-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const scopePath = new URL(self.registration.scope).pathname;
const inScope = url => url.origin === self.location.origin && url.pathname.startsWith(scopePath);

// Planner page: try the network first so updates show, fall back to the saved copy offline.
async function pageFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await Promise.race([
      fetch(req),
      new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000))
    ]);
    if (res && res.ok) cache.put('./kite-planner-2027.html', res.clone());
    return res;
  } catch {
    return (await cache.match('./kite-planner-2027.html')) || Response.error();
  }
}

// Icons, manifest and fonts: use the saved copy, refresh it in the background.
async function savedFirst(req) {
  const cache = await caches.open(VERSION);
  const hit = await cache.match(req, { ignoreSearch: true });
  const fresh = fetch(req).then(res => {
    if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
    return res;
  }).catch(() => null);
  return hit || (await fresh) || Response.error();
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (inScope(url)) {
    if (req.mode === 'navigate' || url.pathname.endsWith('.html')) return e.respondWith(pageFirst(req));
    return e.respondWith(savedFirst(req));
  }
  if (FONT_HOSTS.includes(url.hostname)) return e.respondWith(savedFirst(req));
  // Anything else (like the news headlines) goes straight to the network.
});
