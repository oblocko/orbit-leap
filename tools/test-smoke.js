// Smoke test: the built page loads, the menu works, both stages start and return to the menu without errors.
const { chromium } = require('playwright'), path = require('path');
const { root, newContext } = require('./harness');
(async () => {
  const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: 390, height: 844 } });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message)); pg.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });   // fonts are blocked on purpose
  await pg.addInitScript(() => {
    localStorage.setItem('orbit.stage1', JSON.stringify({ tries: 1, best: 100, clears: 1, firstClear: 1, bestPractice: 0, hist: [100] }));
    // every setting away from its default: a saved setting must never break the start
    localStorage.setItem('orbit.settings', JSON.stringify({ vol: { master: 60, music: 50, voice: 70, sfx: 40 }, gfx: 0, fps: 30, showFps: true, shake: false, flash: false, arrows: false, judge: false, buzz: false }));
  });
  await pg.goto('file://' + path.join(root, 'index.html')); await pg.waitForTimeout(900);
  let ok = true;
  for (const n of [0, 1]) {
    await pg.click('.tab[data-tab="stages"]'); await pg.waitForTimeout(200);
    if (n) await pg.click('#carNext');
    await pg.waitForTimeout(400); await pg.click('#playBtn'); await pg.waitForTimeout(900);
    const started = await pg.isVisible('#stageHud'), name = await pg.textContent('#bannerName');
    console.log(`stage ${n + 1}: started=${started} (${name})`); ok = ok && started;
    await pg.click('#menuBtn'); await pg.waitForTimeout(200);   // the top-left button pauses
    const paused = await pg.isVisible('#pause'); console.log(`  pause card: ${paused}`); ok = ok && paused;
    await pg.click('#pMenu'); await pg.waitForTimeout(300);
  }
  await pg.click('#gearBtn'); await pg.waitForTimeout(300);   // settings sit behind the gear; the fourth tab is the comet skins
  await pg.click('.tab[data-tab="skins"]'); await pg.waitForTimeout(200); console.log('skins tab:', await pg.isVisible('#skinList .skin')); await pg.click('#gearBtn'); await pg.waitForTimeout(200);
  console.log('settings open:', await pg.isVisible('#gfxCv'));
  console.log('errors:', errs.length ? errs : 'none');
  await b.close();
  if (!ok || errs.length) process.exit(1);
})();
