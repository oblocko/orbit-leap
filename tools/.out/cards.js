// In-game cards (tutorial card, pause, clear, endless over, tutorial done) screenshots: node .out/cards.js OUT [W H] (ST=stage for clear/pause)
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
const [OUT, W = 390, H = 780] = process.argv.slice(2), ST = +(process.env.ST || 3);
(async () => { const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: +W, height: +H }, deviceScaleFactor: 1, locale: process.env.LOC || 'ko-KR' }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(900);
  const shot = async n => { await pg.waitForTimeout(2200); await pg.screenshot({ path: `${OUT}/${n}.png` }); };
  // tutorial card
  await pg.evaluate(() => { const S = __S; S.setT(0); S.startTut(0); let t = 0; for (let i = 0; i < 600 && S.G.stage.tutCard == null; i++) { t += 1 / 60; S.setT(t); S.update(1 / 60); } });
  await shot('tutcard');
  // a stage: play a while, pause
  const play = (st, until) => pg.evaluate(([st, until]) => { const S = __S; S.setT(0); S.startStage(false, st); let t = 0, k = -1;
    for (let i = 0; i < 60 * 400; i++) { t += 1 / 60; S.setT(t); S.update(1 / 60); const G = S.G, P = G.player;
      if (P.state === 'dead') return 'dead'; if (G.stage.cleared) return 'clear'; if (until && t > until) return 'time';
      if (P.state === 'orbit' && P.p.kite && !G.stage.hold && S.kiteGrab) S.kiteGrab();
      if (P.state === 'orbit' && !P.p.goal && G.stage.k !== k && t >= P.p.tRel) { k = G.stage.k; if (P.p.kite) S.inputUp(); else S.stagePress(); } } return '?'; }, [st, until]);
  console.log('pause run', await play(ST, 20)); await pg.keyboard.press('p'); await shot('pause');
  await pg.keyboard.press('p'); await pg.waitForTimeout(100);
  console.log('clear run', await play(ST, 0));
  await pg.evaluate(async () => { const S = __S; for (let i = 0; i < 600 && S.mode !== 'stageClear'; i++) { S.update(1 / 60); await new Promise(r => setTimeout(r, 0)); } });
  await shot('clear');
  // endless: drift off
  await pg.evaluate(async () => { const S = __S; S.start(); for (let i = 0; i < 60 * 30 && S.mode !== 'over'; i++) { S.update(1 / 60); if (i === 60) S.press(); } });
  console.log('mode', await pg.evaluate(() => __S.mode)); await shot('over');
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
