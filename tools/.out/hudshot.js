// In-game small UI: the tap prompt and skip button in the tutorial, the countdown after a pause: node .out/hudshot.js OUT [W H]
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
const [OUT, W = 390, H = 780] = process.argv.slice(2);
(async () => { const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: +W, height: +H }, deviceScaleFactor: 1, locale: process.env.LOC || 'ko-KR' }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(900);
  await pg.evaluate(() => { const S = __S; S.setT(0); S.startTut(0); let t = 0;
    for (let i = 0; i < 2400; i++) { const s = S.G.stage; if (s.tutCard != null) { s.tutCardAt = -1e9; S.stagePress(); continue; } if (s.tutWait) break; t += 1 / 60; S.setT(t); S.update(1 / 60); } });
  await pg.waitForTimeout(600); await pg.screenshot({ path: `${OUT}/hud-prompt.png` });
  await pg.evaluate(() => { const S = __S; S.setT(0); S.startStage(false, 2); let t = 0, k = -1;
    for (let i = 0; i < 60 * 12; i++) { t += 1 / 60; S.setT(t); S.update(1 / 60); const G = S.G, P = G.player;
      if (P.state === 'orbit' && !P.p.goal && G.stage.k !== k && t >= P.p.tRel) { k = G.stage.k; S.stagePress(); }
      if (t > 8 && P.state === 'orbit') break; } });
  await pg.keyboard.press('p'); await pg.waitForTimeout(300); await pg.click('#pResume'); await pg.waitForTimeout(250);
  await pg.screenshot({ path: `${OUT}/hud-count.png` });
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
