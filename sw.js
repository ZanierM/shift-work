/* Keeps a copy of the game on the phone, so that it opens without a connection.
   Online you get the newest version. Offline, or if the network's slow to answer, you get the copy. */
const NAME = 'shift-work-1', HOME = new URL('./', location).href, FILES = [HOME, ...['manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'].map(f => HOME + f)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
/* other pages share this web address, so only ever clear out this game's old copies */
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('shift-work-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = e.request.url.split(/[?#]/)[0].replace(/index\.html$/, '');
  if (e.request.method !== 'GET' || !FILES.includes(url)) return;
  const cache = caches.open(NAME), copy = cache.then(c => c.match(url)), net = cache.then(async c => { const n = await fetch(url, { cache: 'no-cache' }); if (n.ok) await c.put(url, n.clone()); return n; });
  e.waitUntil(net.catch(() => 0));
  e.respondWith(copy.then(had => had ? Promise.race([net.then(n => n.ok ? n : had, () => had), new Promise(ok => setTimeout(ok, 2500, had))]) : net));
});
