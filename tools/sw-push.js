// Background push for the service worker (inserted by build.js when firebase-config.json is filled in).
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp(__FIREBASE_CONFIG__);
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
