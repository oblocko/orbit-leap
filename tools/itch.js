// The itch.io upload: src/game.html as index.html in a zip (HTML game, played in the page's frame).
// It is the stand-alone build (like the claude.ai artifact): no service worker, push or leaderboard.
//   node tools/itch.js OUT_DIR                          -> OUT_DIR/orbit-leap-itch.zip
//   node tools/itch.js OUT_DIR --portal crazygames      -> OUT_DIR/orbit-leap-crazygames.zip
// A portal build sets window.ORBIT_PORTAL: no nickname sheet on the first visit (random nickname, changeable in settings),
// and carries the leaderboard (tools/online-client.js, the same Firestore board as the GitHub site). No push or service worker.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const args = process.argv.slice(2), pi = args.indexOf('--portal'), portal = pi >= 0 ? args.splice(pi, 2)[1] : '';
if (pi >= 0 && !/^[a-z0-9-]+$/.test(portal || '')) throw new Error('--portal needs a name like crazygames');
const root = path.join(__dirname, '..'), out = path.resolve(args[0] || path.join(__dirname, '.out'));
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'itch-'));
let html = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8');
if (portal) {
  const at = html.indexOf('<script>'); if (at < 0) throw new Error('itch: no <script> in game.html');
  html = html.slice(0, at) + `<script>window.ORBIT_PORTAL = '${portal}';</script>\n` + html.slice(at);
  const c = JSON.parse(fs.readFileSync(path.join(root, 'firebase-config.json'), 'utf8'));
  if (!(c.apiKey && c.projectId && c.appId)) throw new Error('itch: firebase-config.json is not filled in, no leaderboard');
  const { vapidKey, _note, ...web } = c;
  html += '\n<script type="module">\n' + fs.readFileSync(path.join(__dirname, 'online-client.js'), 'utf8').replace('__FIREBASE_CONFIG__', JSON.stringify(web)) + '</script>\n';
}
fs.writeFileSync(path.join(tmp, 'index.html'), html);
fs.mkdirSync(out, { recursive: true });
const zip = path.join(out, `orbit-leap-${portal || 'itch'}.zip`); fs.rmSync(zip, { force: true });
execFileSync('zip', ['-q', '-9', zip, 'index.html'], { cwd: tmp });
fs.rmSync(tmp, { recursive: true, force: true });
console.log(zip, (fs.statSync(zip).size / 1024 / 1024).toFixed(2) + ' MB');
