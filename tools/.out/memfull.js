// Memory mode played perfectly to the end of all rounds (several runs): every planet reached, the end card, no errors.
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
(async () => { const b = await chromium.launch(), ctx = await newContext(b, {}), pg = await ctx.newPage();
  await ctx.addInitScript(() => { localStorage.setItem('orbit.tutDone', '1'); localStorage.setItem('orbit.stage8', JSON.stringify({ tries: 3, clears: 1, best: 100, hist: [], gems: [false, false, false] })); });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(700);
  for (const off of [0, 0.03, -0.03]) for (let run = 0; run < 2; run++) {
    const r = await pg.evaluate(off => { const S = __S; S.setT(0); S.startMemory(); let t = 0, k = -1, deaths = 0;
      for (let f = 0; f < 120 * 700; f++) { const G = S.G;
        if (S.mode === 'memOver') return { out: 'over', score: S.MEM.score, rounds: S.MEM.plan.rounds.length, deaths, lives: S.MEM.lives, t: Math.round(t) };
        if (G.player.state === 'dead' && G.stage.deadT < 0.01) deaths++;
        t += 1 / 120; S.setT(t); S.update(1 / 120);
        if (S.G !== G) { t = S.G.stage.startBeat * S.SB.beat; S.setT(t); k = -1; continue; }
        const s = S.G.stage, P = S.G.player;
        if (P.state === 'orbit' && !P.p.goal && s.k !== k && t >= P.p.tRel + off) { k = s.k; S.stagePress(); }
      } return { out: 'timeout', k: S.G.stage.k }; }, off);
    console.log(off, JSON.stringify(r));
  }
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
