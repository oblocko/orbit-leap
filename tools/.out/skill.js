// The hidden level: climbs with good runs, falls slowly only after two weeks of low runs, stricter when high.
//   node .out/skill.js   (runs the real skillRun inside the page with a faked clock)
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
(async () => { const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: 390, height: 780 } }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(700);
  const r = await pg.evaluate(() => { const S = __S, out = []; let now = Date.now(); const realNow = Date.now; Date.now = () => now;
    const run = o => S.skillRun(o), lv = () => +S.SKILL.lv.toFixed(2);
    out.push(['start', lv(), 'lives', S.memLives()]);
    for (let i = 0; i < 10; i++) run({ kind: 'stage', n: 1, clear: true, acc: 0.97, attempts: 1 });
    out.push(['10 clears of stage 1', lv()]);
    for (let i = 0; i < 10; i++) run({ kind: 'stage', n: 4, clear: true, acc: 0.9, attempts: 2 });
    out.push(['10 clears of stage 4', lv(), 'lives', S.memLives()]);
    run({ kind: 'stage', n: 9, prog: 0.1 }); out.push(['a death early in stage 9 (far above)', lv()]);
    run({ kind: 'endless', planets: 20 }); run({ kind: 'endless', planets: 15 }); out.push(['two bad endless runs', lv()]);
    for (let d = 0; d < 14; d++) { now += 864e5; for (let i = 0; i < 3; i++) run({ kind: 'endless', planets: 30 }); }
    out.push(['two weeks of endless 30 planets (evidence 3)', lv()]);
    run({ kind: 'endless', planets: 900 }); out.push(['one 900-planet endless run', lv()]);
    for (let i = 0; i < 40; i++) run({ kind: 'endless', planets: 900 }); out.push(['forty more', lv(), 'peak', +S.SKILL.peak.toFixed(1)]);
    const hi = S.SKILL.lv; for (let d = 0; d < 20; d++) { now += 864e5; for (let i = 0; i < 3; i++) run({ kind: 'endless', planets: hi * 10 * 0.6 }); }
    out.push(['20 days at 60% of the level (bar is about 75%)', lv()]);
    run({ kind: 'stage', n: 3, clear: true, acc: 1, bot: true }); out.push(['a bot run changes nothing', lv()]);
    Date.now = realNow; return out; });
  for (const x of r) console.log(...x); console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
