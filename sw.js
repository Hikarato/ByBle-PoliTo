/* ByBle PoliTo: ogni parte ha la sua cache; una materia si salva la prima volta che la apri */
const V = {"analisi": "byble-analisi-f4683dd9", "chimica": "byble-chimica-4b5e7ae0", "informatica": "byble-informatica-44fb7e1c", "pdfjs": "byble-pdfjs-4463aee3", "py": "byble-python-0.29.5", "ocr": "byble-ocr-7.0.0", "data": "byble-data-584b62ae", "core": "byble-core-526afde1"};
const CORE = ['./', 'manifest.webmanifest', 'favicon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
const BASE = new URL('./', self.location).href;
function norm(url) { const u = new URL(url); u.search = ''; u.hash = ''; if (u.pathname.endsWith('/index.html')) u.pathname = u.pathname.slice(0, -10); return u.href; }
function bucket(href) {
  const rel = href.slice(BASE.length);
  if (rel.startsWith('informatica/py/')) return V.py;
  for (const s of ['analisi', 'chimica', 'informatica', 'ocr', 'pdfjs', 'data']) if (rel.startsWith(s + '/')) return V[s];
  return V.core;
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V.core).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  const keep = Object.values(V);
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('byble-') && !keep.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(BASE)) return;
  const key = norm(req.url);
  e.respondWith((async () => {
    const c = await caches.open(bucket(key));
    const hit = await c.match(key);
    if (hit) return hit;
    try {
      const r = await fetch(req);
      if (r.ok && r.type === 'basic') c.put(key, r.clone());
      return r;
    } catch (x) {
      if (req.mode === 'navigate') { const h = await (await caches.open(V.core)).match(BASE); if (h) return h; }
      throw x;
    }
  })());
});
