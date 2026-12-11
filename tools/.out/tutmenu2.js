const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
const OUT = process.argv[2];
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  for (const [loc, W, H] of [['ko-KR', 390, 780], ['en-US', 360, 640], ['ko-KR', 1280, 720]]) {
    const ctx = await newContext(b, { viewport: { width: W, height: H }, deviceScaleFactor: 1, locale: loc }), pg = await ctx.newPage();
    await ctx.addInitScript(() => { try { localStorage.setItem('orbit.tutDone', '1'); } catch (e) {} }); const errs = []; pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(800);
    await pg.evaluate(() => document.querySelector('.tab[data-tab="stages"]').click()); await pg.waitForTimeout(500); for (let i = 0; i < 3; i++) await pg.evaluate(() => { const b = document.getElementById('carPrev'); if (!b.disabled) b.click(); }), await pg.waitForTimeout(500);
    await pg.waitForTimeout(600); await pg.screenshot({ path: `${OUT}/menu-${loc}-${W}.png` });
    await pg.evaluate(() => document.getElementById('tutLvBtn').click()); await pg.waitForTimeout(500); await pg.screenshot({ path: `${OUT}/sheet-${loc}-${W}.png` });
    await pg.evaluate(() => document.querySelector('#tutLv button:nth-child(4)').click()); await pg.waitForTimeout(500); await pg.screenshot({ path: `${OUT}/menu4-${loc}-${W}.png` });
    console.log('sheet closed', await pg.evaluate(() => document.getElementById('tutLvSheet').hidden), await pg.textContent('#tutLvLbl'));
    console.log(loc, W, await pg.textContent('#worldSub'), errs);
    await ctx.close();
  }
  await b.close(); })();
