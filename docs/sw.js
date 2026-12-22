// A versão muda a cada build, o que renova a cache.
const V = 'timbila-03290077dc', FONTS = 'timbila-fontes';
const CORE = ['./', 'manifest.webmanifest', 'icon-192.png'];
const CSS = 'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;600;800&family=Dela+Gothic+One&display=swap';
const isFont = u => u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';

self.addEventListener('install', e => e.waitUntil((async () => {
  await (await caches.open(V)).addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
  self.skipWaiting();
})()));

// As letras vêm depois, a pedido da página, para não atrasarem o modo offline.
// Só o alfabeto latino: a letra dos títulos traz mais de cem ficheiros de japonês.
self.addEventListener('message', e => { if (e.data === 'letras') e.waitUntil((async () => {
  try {
    const c = await caches.open(FONTS);
    if (await c.match(CSS, { ignoreVary: true })) return;
    const r = await fetch(CSS), t = await r.clone().text();
    const latin = [...t.matchAll(/\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/g)].map(m => m[1]);
    await Promise.all([...new Set(latin)].map(async u => c.put(u, await fetch(u))));
    await c.put(CSS, r);
  } catch {}
})()); });

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('timbila-') && k !== V && k !== FONTS) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !isFont(u))) return;
  e.respondWith((async () => {
    // Página: rede primeiro, para receber versões novas; cache se estiver offline ou lenta.
    if (e.request.mode === 'navigate') {
      const saved = await caches.match('./', { cacheName: V });
      // no-cache: o GitHub Pages deixa a página 10 minutos em cache e escondia versões novas.
      const net = fetch(e.request.url, { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(V)).put('./', r.clone()); return r; });
      if (!saved) return net;
      e.waitUntil(net.catch(() => {})); // guarda a versão nova mesmo que se mostre já a antiga
      return Promise.race([net.catch(() => saved), new Promise(r => setTimeout(r, 2500, saved))]);
    }
    return (await caches.match(e.request, { ignoreVary: true })) || fetch(e.request);
  })());
});
