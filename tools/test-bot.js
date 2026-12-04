// Bot test: plays every stage with the song clock faked, perfect and with human-like timing noise.
// Prints clear rates so a change in difficulty shows up. Usage: node test-bot.js [runs per setting]
const { chromium } = require('playwright');
const { makeTestPage, newContext } = require('./harness');
const N = +process.argv[2] || 20;
(async () => {
  const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: 400, height: 820 } });
  const pg = await ctx.newPage(), errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(600);
  const ST = (process.env.STAGES || '1,2,3,4,5,6,7,8,9,10').split(',').map(Number);   // STAGES=5 node test-bot.js 30: one stage only
  const r = await pg.evaluate(([N, ST]) => {
    const S = __S, out = {};
    const g = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const run = (stage, off) => {
      S.setT(0); S.startStage(false, stage); let t = 0, k = -1, kOff = -2, o = 0; const dt = 1 / 60;
      for (let i = 0; i < 60 * 220; i++) {   // long enough for the longest stage (the Ultimate Challenge, about 3:10)
        t += dt; S.setT(t); S.update(dt); const G = S.G, P = G.player;
        if (P.state === 'dead') return { clear: false, prog: G.stage.prog };
        if (G.stage.cleared) return { clear: true, judge: G.stage.judge.slice() };
        if (G.stage.k !== kOff) { kOff = G.stage.k; o = off(); }   // one timing error per planet
        if (P.state === 'orbit' && P.p.kite && !G.stage.hold) S.kiteGrab();   // kite planets: take hold on landing (a player holds the press)
        if (P.state === 'orbit' && !P.p.goal && G.stage.k !== k && t >= P.p.tRel + o) { k = G.stage.k; S.stagePress(); }
      }
      return { clear: false, prog: -1 };
    };
    for (const st of ST) {
      const p = run(st, () => 0); out[`stage ${st} perfect`] = p.clear ? `clear ${p.judge}` : 'FAILED';
      for (const sd of [0.04, 0.06, 0.08, 0.1]) { let c = 0; for (let n = 0; n < N; n++) if (run(st, () => g() * sd).clear) c++; out[`stage ${st} ±${sd * 1000}ms`] = `${c}/${N}`; }
    }
    return out;
  }, [N, ST]);
  for (const [k, v] of Object.entries(r)) console.log(k.padEnd(18), v);
  console.log('errors:', errs.length ? errs : 'none');
  await b.close();
  if (errs.length || Object.values(r).includes('FAILED')) process.exit(1);
})();
