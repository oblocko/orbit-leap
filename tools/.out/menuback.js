// After a card took its island still, the menu's islands still draw: node .out/menuback.js OUT
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
(async () => { const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: 390, height: 780 }, deviceScaleFactor: 1 }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(() => localStorage.setItem('orbit.tutDone', '1'));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(900);
  await pg.evaluate(() => { const S = __S; S.setT(0); S.startStage(false, 3); for (let i = 0; i < 300; i++) { S.setT(i / 60); S.update(1 / 60); } });
  await pg.keyboard.press('p'); await pg.waitForTimeout(400);
  await pg.evaluate(() => __S.toMenu()); await pg.waitForTimeout(500);
  await pg.evaluate(() => { const t = [...document.querySelectorAll('button')].find(b => /^(스테이지|Stages)$/.test(b.textContent.trim())); t && t.click(); });
  await pg.waitForTimeout(1500); await pg.screenshot({ path: process.argv[2] + '/menuback.png' });
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
