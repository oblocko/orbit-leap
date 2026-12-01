// Background push for the service worker (inserted by build.js when firebase-config.json is filled in).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey":"AIzaSyBfeInC5UH-ohx_z5sbuW-OEEjgenqBzgU","authDomain":"orbit-leap-2005b.firebaseapp.com","projectId":"orbit-leap-2005b","messagingSenderId":"207678969925","appId":"1:207678969925:web:639c0baffa0496d44f6b2c"});
firebase.messaging().onBackgroundMessage(m => {
  const d = m.data || {};
  self.registration.showNotification(d.title || '궤도 도약', { body: d.body || '', icon: './icons/icon-192.png', badge: './icons/icon-192.png', tag: d.id || 'orbit-update', data: { url: d.url || './' } });
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil((async () => {
    for (const c of await self.clients.matchAll({ type: 'window', includeUncontrolled: true })) if ('focus' in c) { c.navigate && c.navigate(url).catch(() => {}); return c.focus(); }
    return self.clients.openWindow(url);
  })());
});

// Service worker for 궤도 도약: after the first visit the game opens without a connection.
// Built by tools/build.js from tools/sw.template.js; the version changes with every build.
const CACHE = 'orbit-leap-86295f436e';
const LOCAL = ['./', './index.html', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];
const REMOTE = ['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(LOCAL);
    // the 3D menu library is best effort: without it the game uses its 2D menu
    await Promise.all(REMOTE.map(u => fetch(u, { mode: 'cors' }).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('orbit-leap-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // the page itself: the network first so updates arrive, the saved copy when offline
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try { const r = await fetch(req); const c = await caches.open(CACHE); c.put('./index.html', r.clone()); return r; }
      catch (err) { return (await caches.match('./index.html')) || (await caches.match('./')) || Response.error(); }
    })());
    return;
  }
  // everything else (icons, three.js, fonts): the saved copy first, refreshed in the background
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(req);
    // only good answers are kept; the font stylesheet arrives opaque, so it is trusted by its host
    const net = fetch(req).then(r => { if (r && (r.ok || (r.type === 'opaque' && new URL(req.url).host === 'fonts.googleapis.com'))) c.put(req, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
