// The itch.io upload: src/game.html as index.html in a zip (HTML game, played in the page's frame).
// It is the stand-alone build (like the claude.ai artifact): no service worker, push or leaderboard.
//   node tools/itch.js OUT_DIR                          -> OUT_DIR/orbit-leap-itch.zip
//   node tools/itch.js OUT_DIR --portal crazygames      -> OUT_DIR/orbit-leap-crazygames.zip
// A portal build sets window.ORBIT_PORTAL: no nickname sheet on the first visit (random nickname, changeable in settings),
// and carries the leaderboard (tools/online-client.js, the same Firestore board as the GitHub site). No push or service worker.
// The CrazyGames build also saves through the CrazyGames SDK data module (tools/crazygames-boot.js).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const args = process.argv.slice(2), pi = args.indexOf('--portal'), portal = pi >= 0 ? args.splice(pi, 2)[1] : '';
if (pi >= 0 && !/^[a-z0-9-]+$/.test(portal || '')) throw new Error('--portal needs a name like crazygames');
const root = path.join(__dirname, '..'), out = path.resolve(args[0] || path.join(__dirname, '.out'));
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'itch-'));
let html = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8');
// the same head as the GitHub build (build.js): without a charset the page can be decoded wrongly where the server
// sends none, and without the viewport tag phones lay it out at desktop width
html = '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' + html;
if (portal) {
  const at = html.indexOf('<script>'); if (at < 0) throw new Error('itch: no <script> in game.html');
  html = html.slice(0, at) + `<script>window.ORBIT_PORTAL = '${portal}';</script>\n` + html.slice(at);
  if (portal === 'crazygames') {
    // the CrazyGames SDK's data module holds the save: park the main script and let crazygames-boot.js run it once the SDK is up
    const m = html.indexOf('<script>', at + 1), end = html.indexOf('</script>', m);
    html = html.slice(0, m) + '<script type="text/plain" id="orbitMain">' + html.slice(m + 8, end + 9) +
      '\n<script>\n' + fs.readFileSync(path.join(__dirname, 'crazygames-boot.js'), 'utf8') + '</script>' + html.slice(end + 9);
  }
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
