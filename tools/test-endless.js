// Endless check: the developer bot flies endless runs, fast-forwarded, and reports how far they get.
// Usage: node test-endless.js [runs] [minutes per run]. Slow: about 3 minutes for 20 runs of 10 minutes.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const { root, newContext } = require('./harness');
const RUNS = +process.argv[2] || 20, MIN = +process.argv[3] || 10;
(async () => {
  const src = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8').replace('refreshBest();\nenterMenu();', 'refreshBest();\nenterMenu();\nwindow.__E={start,update,get G(){return G},bot(){devMode=true;botOn=true;}};');
  const out = path.join(__dirname, '.out'); fs.mkdirSync(out, { recursive: true }); const f = path.join(out, 'endless.html'); fs.writeFileSync(f, src);
  const b = await chromium.launch(), ctx = await newContext(b), pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + f); await pg.waitForTimeout(600);
  const r = await pg.evaluate(([RUNS, MIN]) => { const E = __E; E.bot(); const res = [];
    for (let run = 0; run < RUNS; run++) { E.start();
      for (let i = 0; i < 60 * 60 * MIN; i++) { E.update(1 / 60); if (E.G.player.state === 'dead') break; }
      res.push({ idx: E.G.maxIdx, cause: E.G.cause || 'alive' }); }
    return res; }, [RUNS, MIN]);
  const idx = r.map(x => x.idx).sort((a, b) => a - b), q = k => idx[Math.floor(k * (idx.length - 1))];
  const causes = r.reduce((a, x) => (a[x.cause] = (a[x.cause] || 0) + 1, a), {});
  console.log(`planets reached: median ${q(0.5)}, quartiles ${q(0.25)}-${q(0.75)}, best ${q(1)}`);
  console.log(`ended by: ${JSON.stringify(causes)} ("alive" = still flying after ${MIN} min)`);
  console.log('errors:', errs.length ? errs.slice(0, 3) : 'none');
  await b.close();
})();
