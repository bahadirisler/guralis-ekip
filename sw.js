/* Sayfanın kendi dosyaları: önce internet, olmazsa saklanan kopya. İş bilgisi buradan geçmez (merkez istekleri başka adrestedir) */
const KASA = 'guralis-ekip-1', DOSYA = ['./', 'ekip.css', 'ekip.js', 'cekirdek.js', 'logo-beyaz.svg', 'manifest.webmanifest', 'simge-180.png', 'simge-192.png', ...['sans-400', 'sans-600', 'sans-700', 'mono-600'].flatMap((a) => [`yazitipi/plex-${a}-latin.ttf`, `yazitipi/plex-${a}-latin-ext.ttf`])];
self.addEventListener('install', (o) => { o.waitUntil(caches.open(KASA).then((k) => k.addAll(DOSYA)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (o) => { o.waitUntil(caches.keys().then((l) => Promise.all(l.filter((a) => a.startsWith('guralis-ekip-') && a !== KASA).map((a) => caches.delete(a)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (o) => {
  const u = new URL(o.request.url); if (o.request.method !== 'GET' || u.origin !== location.origin) return;
  o.respondWith((async () => {
    const k = await caches.open(KASA), ad = o.request.mode === 'navigate' ? './' : o.request; if (u.pathname.includes('/yazitipi/')) { const v = await k.match(ad); if (v) return v; }
    try { const r = await fetch(o.request, { signal: AbortSignal.timeout(6000) }); if (r.ok) k.put(ad, r.clone()); return r; } catch { return (await k.match(ad)) || Response.error(); }
  })());
});
