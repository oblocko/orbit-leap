// node styles/white-cube/render.js OUT.png [PAGE.html W H]  (default banner.html 1920 480; needs tools/node_modules: cd tools && npm install)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const [, , OUT, PAGE = 'banner.html', W = 1920, H = 480] = process.argv;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +W, height: +H } });
  p.on('console', m => console.log(m.text()));
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route('http://banner.local/**', route => {
    const f = path.join(ROOT, new URL(route.request().url()).pathname);
    const type = f.endsWith('.html') ? 'text/html' : 'text/javascript';
    route.fulfill({ status: 200, contentType: type, body: fs.readFileSync(f) });
  });
  await p.goto('http://banner.local/styles/white-cube/' + PAGE);
  await p.waitForFunction(() => window.done, null, { timeout: 90000 });
  await p.waitForTimeout(300);
  await p.screenshot({ path: OUT });
  await b.close();
})();
