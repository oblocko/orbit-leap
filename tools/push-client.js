// Push notifications for the GitHub Pages build (inserted by build.js when firebase-config.json is filled in).
// Exposes window.orbitPush for the settings switch: { supported, needsHomeScreen, isOn(), enable(lang), disable() }.
const CFG = __FIREBASE_CONFIG__;
const V = '10.12.2', base = `https://www.gstatic.com/firebasejs/${V}`;
const ios = /iP(hone|ad|od)/.test(navigator.userAgent), standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
let fb = null;
async function load() {
  if (fb) return fb;
  const [{ initializeApp }, msg, fs] = await Promise.all([import(`${base}/firebase-app.js`), import(`${base}/firebase-messaging.js`), import(`${base}/firebase-firestore.js`)]);
  const app = initializeApp(CFG);
  fb = { msg, fs, messaging: msg.getMessaging(app), db: fs.getFirestore(app) };
  return fb;
}
const saved = () => { try { return JSON.parse(localStorage.getItem('orbit.push')) || {}; } catch (e) { return {}; } };
window.orbitPush = {
  supported, needsHomeScreen: ios && !standalone && !('PushManager' in window),
  isOn: () => !!saved().token && Notification.permission === 'granted',
  async enable(lang) {
    if ((await Notification.requestPermission()) !== 'granted') return 'denied';
    const { msg, fs, messaging, db } = await load();
    const reg = await navigator.serviceWorker.ready;
    const token = await msg.getToken(messaging, { vapidKey: CFG.vapidKey, serviceWorkerRegistration: reg });
    if (!token) return 'error';
    await fs.setDoc(fs.doc(db, 'pushTokens', token), { lang, ios, created: fs.serverTimestamp() });
    localStorage.setItem('orbit.push', JSON.stringify({ token, lang }));
    return 'on';
  },
  async disable() {
    const t = saved().token; localStorage.removeItem('orbit.push');
    if (!t) return;
    try { const { msg, fs, messaging, db } = await load(); await fs.deleteDoc(fs.doc(db, 'pushTokens', t)); await msg.deleteToken(messaging); } catch (e) {}
  },
  async setLang(lang) { const s = saved(); if (!s.token || s.lang === lang) return; try { const { fs, db } = await load(); await fs.setDoc(fs.doc(db, 'pushTokens', s.token), { lang }, { merge: true }); localStorage.setItem('orbit.push', JSON.stringify({ ...s, lang })); } catch (e) {} },
};
