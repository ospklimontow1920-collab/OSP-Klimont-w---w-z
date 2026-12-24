// Najpierw sieć (świeża wersja), bez sieci: kopia z pamięci telefonu
const CACHE = 'woz-41829-v1';
const HOSTS = [self.location.host, 'cdnjs.cloudflare.com', 'www.gstatic.com'];
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !HOSTS.includes(new URL(r.url).host)) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy)));
      }
      return res;
    }).catch(() => caches.match(r).then(m => m || Response.error()))
  );
});
