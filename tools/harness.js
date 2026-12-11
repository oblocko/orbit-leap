// Test helpers: a copy of the game with test hooks, and a browser that serves three.js locally.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
// Writes tools/.out/test.html: the game with a fake song clock (__S.setT) and handles on its state.
function makeTestPage() {
  let s = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8');
  const clock = 'function songTime() {\n';
  if (!s.includes(clock)) throw new Error('harness: songTime not found');
  s = s.replace(clock, 'let __fakeT = null;\nfunction songTime() {\n  if (__fakeT !== null) return __fakeT;\n');
  const boot = 'refreshBest();\nenterMenu();';
  if (!s.includes(boot)) throw new Error('harness: boot not found');
  s = s.replace(boot, boot + '\nwindow.__S={get G(){return G},update,stagePress,startStage,get SB(){return SB},setT:t=>{__fakeT=t},get mode(){return mode},stats:()=>stats1,STATS,WORLDS,SBUILD,inputUp, press, kiteGrab, start, toMenu, startTut, get TUT_LV(){return TUT_LV}, refreshMenu, skillRun, get SKILL(){return SKILL}, memLives, memPlan, startMemory, get MEM(){return MEM}};');
  const out = path.join(__dirname, '.out'); fs.mkdirSync(out, { recursive: true });
  const f = path.join(out, 'test.html'); fs.writeFileSync(f, s); return f;
}
// three.js comes from a CDN in the game; tests serve the npm copy (cd tools && npm install) when it is there.
async function newContext(browser, opts = {}) {
  const { fresh, ...o } = opts;
  const ctx = await browser.newContext(o);
  // tests skip the first-visit account card unless they ask for a fresh player
  if (!fresh) await ctx.addInitScript(() => { try { if (!localStorage.getItem('orbit.acct')) localStorage.setItem('orbit.acct', 'true'); } catch (e) {} });
  let three = null; try { three = fs.readFileSync(require.resolve('three/build/three.min.js', { paths: [__dirname] }), 'utf8'); } catch (e) {}
  if (three) await ctx.route('https://cdnjs.cloudflare.com/**', r => r.fulfill({ contentType: 'application/javascript', body: three }));
  await ctx.route('https://fonts.*/**', r => r.abort());
  return ctx;
}
module.exports = { root, makeTestPage, newContext };
