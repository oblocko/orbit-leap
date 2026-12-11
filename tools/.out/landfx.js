// Wide screen: a swing planet on screen, and the clear outro (the sun's lens streak): node .out/landfx.js OUT [stage]
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
const [OUT, ST = 3] = process.argv.slice(2);
(async () => { const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 }), pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(900);
  const run = stopAt => pg.evaluate(([st, stopAt]) => { const S = __S; if (!window.__run) { S.setT(0); S.startStage(false, st); window.__run = { t: 0, k: -1 }; } const R = window.__run;
    for (let i = 0; i < 60 * 400; i++) { R.t += 1 / 60; S.setT(R.t); S.update(1 / 60); const G = S.G, P = G.player;
      if (P.state === 'dead') return 'dead';
      if (stopAt === 'swing' && P.state === 'orbit' && P.p.swT && P.p.swung) return 'swing';
      if (stopAt === 'clear' && G.stage.outro && G.stage.outro.t > 2.2) return 'outro';
      if (P.state === 'orbit' && P.p.kite && !G.stage.hold && S.kiteGrab) S.kiteGrab();
      if (P.state === 'orbit' && !P.p.goal && G.stage.k !== R.k && R.t >= P.p.tRel) { R.k = G.stage.k; if (P.p.kite) S.inputUp(); else S.stagePress(); } } return '?'; }, [+ST, stopAt]);
  console.log(await run('swing')); await pg.waitForTimeout(200); await pg.screenshot({ path: `${OUT}/fx-swing.png` });
  console.log(await run('clear')); await pg.waitForTimeout(200); await pg.screenshot({ path: `${OUT}/fx-clear.png` });
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
