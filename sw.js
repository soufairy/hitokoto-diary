// オフラインでも開けるように画面を保存する。日記の中身はここでは扱わない。
const PRE = 'hitokoto-diary-', CACHE = PRE + 'v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => {
  // 同じgithub.ioにある別アプリのキャッシュは消さない
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PRE) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const old = await c.match(e.request, { ignoreSearch: !font });
    if (font && old) return old;
    const net = fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') e.waitUntil(c.put(e.request, r.clone()));
      return r;
    });
    if (!old) return net;
    // 新しい版を優先し、3秒待ってもつながらなければ保存済みの画面を出す
    return Promise.race([net.catch(() => old), new Promise(r => setTimeout(() => r(old), 3000))]);
  })());
});
