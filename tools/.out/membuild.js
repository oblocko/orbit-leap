const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
(async () => { const b = await chromium.launch(), ctx = await newContext(b, {}), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(600);
  const N = +(process.argv[2] || 6);
  for (let i = 0; i < N; i++) { const r = await pg.evaluate(i => { const seed = 1000 + i * 7919; const t0 = performance.now(); let ok;
    const p = __S.memPlan(seed, false);
    try { __S.SBUILD.buildStage(p.def); ok = 'ok'; } catch (e) { ok = e.message; }
    return [seed, ok, p.def.chart.length, Math.round(performance.now() - t0)]; }, i); console.log(r.join(' ')); }
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
