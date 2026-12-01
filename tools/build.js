// Builds the GitHub Pages page (index.html) from the source (src/game.html).
// The source is also what is published as the claude.ai artifact, so it carries its icons inline;
// the built page points at the icon files and the web app manifest instead.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let s = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8');
const swap = (re, to) => { if (!re.test(s)) throw new Error('build: pattern not found ' + re); s = s.replace(re, to); };
swap(/<link rel="apple-touch-icon"[^>]*>/, '<link rel="apple-touch-icon" sizes="180x180" href="icons/icon-180.png">');
swap(/<link rel="icon" type="image\/png"[^>]*>/, [
  '<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">',
  '<link rel="manifest" href="manifest.webmanifest">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black">'].join('\n'));
s = '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' + s;
if (/base64/.test(s.slice(0, 4000))) throw new Error('build: inline icon left in the head');
// Push notifications: only when firebase-config.json is filled in
let fbc = null;
try { const c = JSON.parse(fs.readFileSync(path.join(root, 'firebase-config.json'), 'utf8')); if (c.apiKey && c.projectId && c.messagingSenderId && c.appId && c.vapidKey) { delete c._note; fbc = c; } } catch (e) {}
if (fbc) s += '\n<script type="module">\n' + fs.readFileSync(path.join(__dirname, 'push-client.js'), 'utf8').replace('__FIREBASE_CONFIG__', JSON.stringify(fbc)) + '</script>\n';
// Players and the leaderboard (players/board/blocks in Firestore), with the same project
if (fbc) { const { vapidKey, ...web } = fbc; s += '\n<script type="module">\n' + fs.readFileSync(path.join(__dirname, 'online-client.js'), 'utf8').replace('__FIREBASE_CONFIG__', JSON.stringify(web)) + '</script>\n'; }
// Offline play: the built page registers a service worker (the claude.ai artifact does not)
s += '\n<script>if (\'serviceWorker\' in navigator && location.protocol !== \'file:\') addEventListener(\'load\', () => navigator.serviceWorker.register(\'sw.js\').catch(() => {}));</script>\n';
fs.writeFileSync(path.join(root, 'index.html'), s);
// The worker's cache name carries a hash of the page, so every new build replaces the old copy
const version = require('crypto').createHash('sha1').update(s).digest('hex').slice(0, 10);
let sw = fs.readFileSync(path.join(__dirname, 'sw.template.js'), 'utf8').replace('__VERSION__', version);
if (fbc) { const { vapidKey, ...web } = fbc; sw = fs.readFileSync(path.join(__dirname, 'sw-push.js'), 'utf8').replace('__FIREBASE_CONFIG__', JSON.stringify(web)) + '\n' + sw; }
fs.writeFileSync(path.join(root, 'sw.js'), sw);
console.log(`index.html built (${(s.length / 1024).toFixed(0)} KB), sw.js ${version}, push ${fbc ? 'on' : 'off (firebase-config.json is empty)'}`);
