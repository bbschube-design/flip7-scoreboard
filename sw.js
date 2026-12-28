// Offline support: answer from the saved copy at once, then refresh that copy
// in the background, so a new version shows up the next time the app is opened.
const CACHE = 'flip7-scoreboard-v1';
const FILES = [
  './', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/barlow-latin-500-normal.woff2', 'fonts/barlow-latin-700-normal.woff2',
  'fonts/bowlby-one-latin-400-normal.woff2',
];
const HOME = new URL('./', self.location).href;
const URLS = new Set(FILES.map(f => new URL(f, self.location).href));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Other pages on the same github.io address share this storage: remove only our own old caches
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('flip7-scoreboard-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  u.search = u.hash = '';
  if (u.href === HOME + 'index.html') u.href = HOME;
  if (!URLS.has(u.href)) return;
  const fresh = caches.open(CACHE).then(async c => {
    const r = await fetch(u.href, {cache: 'no-cache'});
    if (r.ok && !r.redirected) await c.put(u.href, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(u.href)).then(hit => hit || fresh));
});
