// Memory mode: plays perfectly for a few rounds, then misses on purpose until the lives run out. Screenshots to DIR.
const { chromium } = require('playwright'); const { makeTestPage, newContext } = require('../harness.js');
const DIR = process.argv[2] || null, W = +(process.argv[3] || 390), H = +(process.argv[4] || 780), LOC = process.env.LOC || 'ko-KR';
(async () => { const b = await chromium.launch(), ctx = await newContext(b, { viewport: { width: W, height: H }, locale: LOC }), pg = await ctx.newPage();
  await ctx.addInitScript(() => { localStorage.setItem('orbit.tutDone', '1'); localStorage.setItem('orbit.stage8', JSON.stringify({ tries: 3, clears: 1, best: 100, hist: [], gems: [false, false, false] })); localStorage.setItem('orbit.stage1', JSON.stringify({ tries: 3, clears: 1, best: 100, hist: [], gems: [false, false, false] })); });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + makeTestPage()); await pg.waitForTimeout(900);
  const shot = async n => { if (DIR) await pg.screenshot({ path: `${DIR}/${n}.png` }); };
  await shot('home');
  console.log('memBtn locked:', await pg.evaluate(() => document.getElementById('memBtn').classList.contains('locked')));
  await pg.evaluate(() => { __S.setT(0); __S.startMemory(); window.__t = 0; window.__k = -1; });
  // run until cond(beat, state) is true; perfect while MEM.score < pr, then let the planets go by
  const run = (until, pr, max = 120 * 600) => pg.evaluate(([until, pr, max]) => { const S = __S, cond = new Function('b', 'S', 'return ' + until); const log = [];
    for (let f = 0; f < max; f++) { const G = S.G, s = G.stage;
      if (S.mode === 'memOver') return { out: 'over', log, score: S.MEM.score };
      if (cond(__t / S.SB.beat, S)) return { out: 'cond', log, score: S.MEM.score, b: +(__t / S.SB.beat).toFixed(2), k: s.k, lives: S.MEM.lives };
      __t += 1 / 120; S.setT(__t); S.update(1 / 120);
      if (S.G !== G) { __t = S.G.stage.startBeat * S.SB.beat; S.setT(__t); __k = -1; log.push(['respawn', S.G.stage.k, +S.G.stage.startBeat.toFixed(2), S.MEM.lives]); continue; }
      const s2 = S.G.stage, P2 = S.G.player;
      if (P2.state === 'orbit' && !P2.p.goal && s2.k !== __k && __t >= P2.p.tRel) { __k = s2.k; if (S.MEM.score < pr) S.stagePress(); }
      if (P2.state === 'dead' && s2.deadT < 1 / 100) log.push(['dead', s2.k, S.MEM.lives]);
    } return { out: 'max', log }; }, [until, pr, max]);
  const R = await pg.evaluate(() => __S.MEM.plan.rounds.slice(0, 6).map(x => [x.r, x.c0, x.c1, x.r0, x.end, x.m]));
  console.log('rounds', JSON.stringify(R));
  console.log(JSON.stringify(await run(`b >= ${R[1][1] + 1.6}`, 99))); await shot('call');
  console.log(JSON.stringify(await run(`b >= ${R[1][3] + 1.05}`, 99))); await shot('answer');
  console.log(JSON.stringify(await run(`S.G.player.state === 'dead' && S.G.stage.deadT > 0.3`, 2))); await shot('broken');
  console.log(JSON.stringify(await run(`S.G.player.state === 'dead' && S.G.stage.deadT > 0.8`, 2))); await shot('mend');
  console.log(JSON.stringify(await run(`S.G.player.state === 'dead' && S.G.stage.deadT > 1.5`, 2))); await shot('soul');
  await pg.waitForTimeout(800); if (DIR) await pg.locator('#memHud').screenshot({ path: DIR + '/lives.png' });
  console.log(JSON.stringify(await run(`false`, 2)));
  await pg.waitForTimeout(400); await shot('over');
  console.log('over shown', await pg.evaluate(() => [!document.getElementById('memOver').hidden, document.getElementById('moBest').textContent, localStorage.getItem('orbit.memBest'), __S.SKILL.lv]));
  console.log('errors', errs.length ? errs : 'none'); await b.close(); })();
