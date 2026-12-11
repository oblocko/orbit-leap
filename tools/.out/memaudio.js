// Memory mode's song in real time for a while: the scheduler runs every step (no exceptions), with the autoplay allowed.
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
(async () => { const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] }), ctx = await newContext(b, {}), pg = await ctx.newPage();
  await ctx.addInitScript(() => { localStorage.setItem('orbit.tutDone', '1'); localStorage.setItem('orbit.stage8', JSON.stringify({ tries: 3, clears: 1, best: 100, hist: [], gems: [false, false, false] })); });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(700);
  await pg.click('#memBtn'); await pg.waitForTimeout(14000);
  console.log('mode', await pg.evaluate(() => __S.mode));
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
