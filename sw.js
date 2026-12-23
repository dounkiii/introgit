// ネットワーク優先、失敗したら端末のキャッシュ（オフライン対応）
const CACHE = 'ccna-v1';
const FILES = ['./', 'index.html', 'app.css', 'manifest.webmanifest', 'js/app.js', 'js/ui.js', 'js/anim.js', 'js/content.js', 'js/db.js', 'js/logic.js', 'icons/icon-192.png', 'icons/icon-180.png',
  'content/blueprint.js', 'content/lessons/basics.js', 'content/lessons/switching-routing.js', 'content/lessons/services-security-automation.js',
  'content/questions/pontis.json', 'content/questions/ccna-practice-mit.json', 'content/ja/pontis.json', 'content/cards.json', 'content/ja/cards-1.json', 'content/ja/cards-2.json', 'content/ja/decks.json', 'api/packs',
  'labs/index.html', 'labs/app.js', 'labs/app.css'];
const precache = async () => { const c = await caches.open(CACHE); await Promise.all(FILES.map((f) => c.add(new Request(f, { cache: 'reload' })).catch(() => console.warn('保存できません', f)))); };
self.addEventListener('install', (e) => e.waitUntil(precache().then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'precache') e.waitUntil(precache()); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('/api/health')) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
    try {
      const res = await fetch(e.request, { signal: ctl.signal });
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    } catch {
      return (await cache.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && (await cache.match('index.html'))) || Response.error();
    } finally { clearTimeout(t); }
  })());
});
