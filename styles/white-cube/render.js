// node styles/white-cube/render.js OUT.png  (needs tools/node_modules: cd tools && npm install)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 480 } });
  p.on('console', m => console.log(m.text()));
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route('http://banner.local/**', route => {
    const f = path.join(ROOT, new URL(route.request().url()).pathname);
    const type = f.endsWith('.html') ? 'text/html' : 'text/javascript';
    route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(f) });
  });
  await p.goto('http://banner.local/styles/white-cube/banner.html');
  await p.waitForFunction(() => window.done, null, { timeout: 90000 });
  await p.waitForTimeout(300);
  await p.screenshot({ path: process.argv[2] });
  await b.close();
})();
