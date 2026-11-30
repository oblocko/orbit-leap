// Sends the update notification in updates/latest.json to every registered device.
// Run by .github/workflows/notify.yml when that file changes. Needs the FIREBASE_SERVICE_ACCOUNT secret.
const admin = require('firebase-admin'), fs = require('fs'), path = require('path');
const note = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'updates', 'latest.json'), 'utf8'));
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
(async () => {
  const db = admin.firestore(), snap = await db.collection('pushTokens').get();
  const byLang = { ko: [], en: [] };
  snap.forEach(d => (byLang[d.get('lang') === 'en' ? 'en' : 'ko']).push(d.id));
  let sent = 0, dropped = 0;
  for (const lang of ['ko', 'en']) {
    const t = note[lang], tokens = byLang[lang];
    for (let i = 0; i < tokens.length; i += 500) {
      const batch = tokens.slice(i, i + 500);
      const res = await admin.messaging().sendEachForMulticast({ tokens: batch, data: { id: note.id, title: t.title, body: t.body, url: note.url }, webpush: { headers: { Urgency: 'normal', TTL: String(3 * 24 * 3600) } } });
      sent += res.successCount;
      // devices that are gone are removed so the list stays clean
      await Promise.all(res.responses.map((r, j) => !r.success && /registration-token-not-registered|invalid-registration-token|invalid-argument/.test(r.error && r.error.code || '') ? (dropped++, db.collection('pushTokens').doc(batch[j]).delete()) : null));
    }
  }
  console.log(`update "${note.id}": sent to ${sent} devices, removed ${dropped} stale ones`);
})().catch(e => { console.error(e); process.exit(1); });
