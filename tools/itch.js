// The itch.io upload: src/game.html as index.html in a zip (HTML game, played in the page's frame).
// It is the stand-alone build (like the claude.ai artifact): no service worker, push or leaderboard.
//   node tools/itch.js OUT_DIR   -> OUT_DIR/orbit-leap-itch.zip
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), out = path.resolve(process.argv[2] || path.join(__dirname, '.out'));
const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'itch-'));
fs.copyFileSync(path.join(root, 'src/game.html'), path.join(tmp, 'index.html'));
fs.mkdirSync(out, { recursive: true });
const zip = path.join(out, 'orbit-leap-itch.zip'); fs.rmSync(zip, { force: true });
execFileSync('zip', ['-q', '-9', zip, 'index.html'], { cwd: tmp });
fs.rmSync(tmp, { recursive: true, force: true });
console.log(zip, (fs.statSync(zip).size / 1024 / 1024).toFixed(2) + ' MB');
