// Players, the leaderboard and the developer's player list, for the GitHub Pages build (inserted by build.js when
// firebase-config.json is filled in; the claude.ai copy has none of this and hides the leaderboard).
// Every device signs in anonymously and keeps two documents: players/{uid} (private: the player and admins) and
// board/{uid} (public: name, stars, endless best). Admins are the accounts listed in the admins collection (made by
// hand in the Firebase console) and sign in with Google. Blocking writes blocks/{uid}; the rules then refuse that
// player's writes, and the block removes their board entry.
// Exposes window.orbitOnline.
const CFG = __FIREBASE_CONFIG__;
const V = '10.12.2', base = `https://www.gstatic.com/firebasejs/${V}`;
let fb = null, userP = null;
async function load() {
  if (fb) return fb;
  const [{ initializeApp }, auth, fs] = await Promise.all([import(`${base}/firebase-app.js`), import(`${base}/firebase-auth.js`), import(`${base}/firebase-firestore.js`)]);
  const app = initializeApp(CFG, 'online');
  fb = { auth, fs, a: auth.getAuth(app), db: fs.getFirestore(app) };
  return fb;
}
// the signed-in user: the anonymous one, or the developer's Google account on the developer's device
function user() {
  if (userP) return userP;
  userP = (async () => {
    const { auth, a } = await load();
    await auth.setPersistence(a, auth.browserLocalPersistence).catch(() => {});
    const u = await new Promise(ok => { const off = auth.onAuthStateChanged(a, x => { off(); ok(x); }); });
    if (u) return u;
    return (await auth.signInAnonymously(a)).user;
  })();
  userP.catch(() => { userP = null; });
  return userP;
}
// names are counted in visible characters, so fancy letters (two UTF-16 units each, like 𝓸𝓻𝓫𝓲𝓽) are not cut in half
const clean = s => Array.from(String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim()).slice(0, 12).join('');
window.orbitOnline = {
  async uid() { return (await user()).uid; },
  deviceUids() { return [localStorage.getItem('orbit.joined'), localStorage.getItem('orbit.joinedG')].filter(Boolean); },   // the accounts this device has used
  async blocked() { const u = await user(), { fs, db } = fb; try { return (await fs.getDoc(fs.doc(db, 'blocks', u.uid))).exists(); } catch (e) { return false; } },
  // the player's records: the private document always, the public board entry only with a name and when allowed
  async sync(d) {
    const u = await user(), { fs, db } = fb;
    // a name the admin gave this player (for an unsuitable one) is taken once; after that the player may change it again
    let renamed = null;
    try {
      const cur = await fs.getDoc(fs.doc(db, 'players', u.uid)), f = cur.exists() && cur.data().forced;
      const at = f && f.at && f.at.toMillis ? String(f.at.toMillis()) : null;
      if (f && at && localStorage.getItem('orbit.nameAck') !== at) { renamed = clean(f.name); localStorage.setItem('orbit.nameAck', at); d.name = renamed; }
    } catch (e) {}
    // the developer's Google account is listed under its own uid; the anonymous account this device used before
    // (orbit.joined) stops being updated, so its entries are removed (admins may delete them) and the device shows once
    const joinKey = u.isAnonymous ? 'orbit.joined' : 'orbit.joinedG', prevAnon = localStorage.getItem('orbit.joined');
    // no nickname yet: a default one from the account, so every player shows on the board unless they turn it off
    const name = clean(d.name) || (d.lang === 'en' ? 'Traveler ' : '여행자 ') + u.uid.slice(-4).toUpperCase();
    await fs.setDoc(fs.doc(db, 'players', u.uid), {
      name, lang: d.lang, platform: d.platform, dev: !!d.dev, stars: d.stars | 0, gems: d.gems | 0, endless: d.endless | 0,
      tries: d.tries | 0, stages: d.stages || {}, lastSeen: fs.serverTimestamp(),
      ...(localStorage.getItem(joinKey) === u.uid ? {} : { created: fs.serverTimestamp() }),   // when this player first appeared
    }, { merge: true });
    localStorage.setItem(joinKey, u.uid);
    const old = localStorage.getItem('orbit.joined');
    if (u.isAnonymous && prevAnon && prevAnon !== u.uid) {   // this device signed in anew: its old account goes (allowed for admins; otherwise the rules refuse and it stays)
      await fs.deleteDoc(fs.doc(db, 'board', prevAnon)).catch(() => {});
      await fs.deleteDoc(fs.doc(db, 'players', prevAnon)).catch(() => {});
    }
    if (!u.isAnonymous && old && old !== u.uid) {
      await fs.deleteDoc(fs.doc(db, 'board', old)).catch(() => {});
      await fs.deleteDoc(fs.doc(db, 'players', old)).catch(() => {});
    }
    if (name && d.board) await fs.setDoc(fs.doc(db, 'board', u.uid), { name, stars: d.stars | 0, endless: d.endless | 0, updated: fs.serverTimestamp() });
    else await fs.deleteDoc(fs.doc(db, 'board', u.uid)).catch(() => {});
    return { renamed };
  },
  async board(kind) {   // kind: 'endless' | 'stars'
    const u = await user(), { fs, db } = fb;
    const q = fs.query(fs.collection(db, 'board'), fs.orderBy(kind, 'desc'), fs.limit(100));
    let devs = new Set(); try { devs = new Set((await fs.getDocs(fs.collection(db, 'admins'))).docs.map(x => x.id)); } catch (e) {}   // developers get a badge (if the rules allow reading the list)
    return { me: u.uid, rows: (await fs.getDocs(q)).docs.map(x => ({ uid: x.id, ...x.data(), dev: devs.has(x.id) })) };
  },
  // developer
  async adminSignIn() {
    const { auth, a } = await load();
    const p = new auth.GoogleAuthProvider();
    // a popup only: phones often block it, and the redirect way fails on phones too when the site and Firebase have
    // different addresses (the browser keeps their storage apart), so the game falls back to registering this device
    await auth.signInWithPopup(a, p);
    userP = null; return this.admin();
  },
  async adminSignOut() {   // one account per device: the Google account's entries go with it, and the device carries on anonymously
    const { auth, a, fs, db } = await load(), u = await user();
    if (u && !u.isAnonymous) {
      await fs.deleteDoc(fs.doc(db, 'board', u.uid)).catch(() => {});
      await fs.deleteDoc(fs.doc(db, 'players', u.uid)).catch(() => {});
      localStorage.removeItem('orbit.joinedG');
    }
    await auth.signOut(a); userP = null; await user();
  },
  async admin() {   // { uid, email, isAdmin }
    const u = await user(), { fs, db } = fb;
    let isAdmin = false; try { isAdmin = (await fs.getDoc(fs.doc(db, 'admins', u.uid))).exists(); } catch (e) {}   // this device's own account (anonymous or Google) listed in admins
    return { uid: u.uid, email: u.email || '', anon: u.isAnonymous, isAdmin };
  },
  async players() {
    const { fs, db } = fb; await user();
    const [ps, bs] = await Promise.all([fs.getDocs(fs.query(fs.collection(db, 'players'), fs.orderBy('lastSeen', 'desc'), fs.limit(300))), fs.getDocs(fs.collection(db, 'blocks'))]);
    const blocked = new Map(bs.docs.map(x => [x.id, x.data()]));
    return ps.docs.map(x => { const d = x.data(); return { uid: x.id, ...d, lastSeen: d.lastSeen && d.lastSeen.toMillis ? d.lastSeen.toMillis() : 0, blocked: blocked.get(x.id) || null }; });
  },
  async remove(uid) { const { fs, db } = fb; await fs.deleteDoc(fs.doc(db, 'board', uid)).catch(() => {}); await fs.deleteDoc(fs.doc(db, 'players', uid)); },   // an old account of the same device
  async block(uid, reason) { const { fs, db } = fb; await fs.setDoc(fs.doc(db, 'blocks', uid), { reason: String(reason || '').slice(0, 80), at: fs.serverTimestamp() }); await fs.deleteDoc(fs.doc(db, 'board', uid)).catch(() => {}); },
  async rename(uid, name) {   // the admin replaces an unsuitable name; the player's device takes it on its next sync
    const { fs, db } = fb, n = clean(name); if (!n) return;
    await fs.updateDoc(fs.doc(db, 'players', uid), { name: n, forced: { name: n, at: fs.serverTimestamp() } });
    await fs.updateDoc(fs.doc(db, 'board', uid), { name: n }).catch(() => {});
    return n;
  },
  async unblock(uid) { const { fs, db } = fb; await fs.deleteDoc(fs.doc(db, 'blocks', uid)); },
};
window.dispatchEvent(new Event('orbit-online'));
