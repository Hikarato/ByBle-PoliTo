/* ByBle PoliTo: ogni parte ha la sua cache; una materia si salva la prima volta che la apri */
const V = {"analisi": "byble-analisi-4c21cb53", "chimica": "byble-chimica-e54e0e96", "informatica": "byble-informatica-3fed7d5d", "pdfjs": "byble-pdfjs-4463aee3", "py": "byble-python-0.29.5", "ocr": "byble-ocr-7.0.0", "formulari": "byble-formulari-a7cc5a8f", "video": "byble-video-2ee498ad", "laboratorio": "byble-laboratorio-a9532032", "data": "byble-data-4e2bdc22", "core": "byble-core-d5c5629e"};
const CORE = ['./', 'manifest.webmanifest', 'favicon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'fonts/inter-latin.woff2', 'fonts/inter-latin-ext.woff2', 'fonts/newsreader.woff2', 'fonts/caveat.woff2', 'fonts/jbmono-400.woff2', 'fonts/jbmono-500.woff2'];
const FORM = ["formulari/analisi-1.webp", "formulari/analisi-2.webp", "formulari/chimica-1.webp", "formulari/chimica-2.webp", "formulari/informatica-1.webp", "formulari/informatica-2.webp", "formulari/informatica-3.webp", "formulari/informatica-4.webp"];
const BASE = new URL('./', self.location).href;
function norm(url) { const u = new URL(url); u.search = ''; u.hash = ''; if (u.pathname.endsWith('/index.html')) u.pathname = u.pathname.slice(0, -10); return u.href; }
function bucket(href) {
  const rel = href.slice(BASE.length);
  if (rel.startsWith('informatica/py/')) return V.py;
  for (const s of ['analisi', 'chimica', 'informatica', 'video', 'laboratorio', 'ocr', 'pdfjs', 'data', 'formulari']) if (rel.startsWith(s + '/')) return V[s];
  return V.core;
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V.core).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
  /* i formulari si salvano subito, così ci sono anche senza rete; se non riesce non blocca l'aggiornamento */
  e.waitUntil(caches.open(V.formulari).then(c => Promise.all(FORM.map(u => c.match(new URL(u, BASE).href).then(h => h || c.add(new Request(u, { cache: 'reload' })))))).catch(() => {}));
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
      if (req.mode === 'navigate') { const h = await (await caches.open(V.core)).match(BASE); if (h) return key === BASE ? h : Response.redirect(BASE); }
      throw x;
    }
  })());
});
