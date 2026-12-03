// Renders a stage's song (band + every tap note played on time) to a WAV, offline and faster than real time.
//   node render-song.js 3 out.wav                         a stage that is in the game
//   node render-song.js 4 out.wav ../drafts/stage4/song4.js   a draft stage (the file defines STAGE4 and SONG4)
//   FROM=88 LEN=8 node render-song.js 1 out.wav       only beats 88 to 96 (and a short tail), for clips
// Prints the peak and the loudness of every 8 beats, to compare against the other stages.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const { root, newContext } = require('./harness.js');
const n = +process.argv[2] || 1, outFile = process.argv[3] || `song${n}.wav`, draft = process.argv[4];
let s = fs.readFileSync(path.join(root, 'src/game.html'), 'utf8');
const boot = 'refreshBest();\nenterMenu();';
let inject = '';
if (draft) inject += fs.readFileSync(draft, 'utf8') + `\nSBUILD.DEFS[${n}] = STAGE${n}; SONGS[${n}] = SONG${n};\n`;
const FROM = +(process.env.FROM || 0), LEN = process.env.LEN ? +process.env.LEN : null;
inject += `window.__render = async (n) => {
  if (window.__ready) await window.__ready;
  useStage(n); const sr = 44100, from = ${FROM}, LB = ${LEN} || (SB.def.endBeat - from), len = (LB + (${LEN} ? 1.5 : 4)) * SBEAT;
  AC = new OfflineAudioContext(2, Math.ceil(sr * len), sr); noiseBuf = null; uiBus = null;
  master = outputChain(AC, MASTER_GAIN); musicBus = voiceBus = sfxBus = null;
  const bus = AC.createGain(); bus.gain.value = 0.9; bus.connect(master);
  const voice = AC.createGain(); voice.gain.value = 0.9; voice.connect(master);
  const dl = AC.createDelay(1); dl.delayTime.value = SBEAT * 0.75; const fb = AC.createGain(); fb.gain.value = 0.38; const send = AC.createGain(); send.gain.value = 0.55;
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600; send.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(bus);
  mus = { bus, voice, send, rate: 1, t0: 0.05, noAudio: false };
  for (let i = Math.round(from * SUB); i < Math.min(SB.def.endBeat, from + LB) * SUB; i++) {
    const t = mus.t0 + (i - from * SUB) * STEP; SONG.step(bus, i, t);
    if (TAPS.has(i)) { const mel = MELODY.get(i); if (mel && !mel.pickup) (SONG.voiceFn || voiceNote)(t, mel.m, mel.dur, SONG.voice(i / SUB), i / SUB); }
  }
  const buf = await AC.startRendering(), L = buf.getChannelData(0), R = buf.getChannelData(1), n2 = L.length, out = new DataView(new ArrayBuffer(44 + n2 * 4));
  const w = (o, str) => { for (let i = 0; i < str.length; i++) out.setUint8(o + i, str.charCodeAt(i)); };
  w(0, 'RIFF'); out.setUint32(4, 36 + n2 * 4, true); w(8, 'WAVE'); w(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
  out.setUint32(24, sr, true); out.setUint32(28, sr * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); w(36, 'data'); out.setUint32(40, n2 * 4, true);
  let pk = 0, clip = 0; const beatLen = Math.round(sr * SBEAT), rms = [];
  for (let i = 0; i < n2; i++) {
    const a = Math.max(Math.abs(L[i]), Math.abs(R[i])); pk = Math.max(pk, a); if (a >= 0.999) clip++;
    const k = Math.floor(i / (beatLen * 8)); rms[k] = (rms[k] || 0) + (L[i] * L[i] + R[i] * R[i]) / 2;
    out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true);
  }
  const db = rms.map(x => Math.round(10 * Math.log10(x / (beatLen * 8) + 1e-12)));
  const bytes = new Uint8Array(out.buffer); let bin = ''; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  const NM = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const mel = [...MELODY.entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => +(k / SUB).toFixed(2) + ':' + NM[v.m % 12] + (Math.floor(v.m / 12) - 1) + (v.pickup ? '*' : '')).join(' ');
  return { b64: btoa(bin), peak: pk, clip, db, mel, taps: TAPS.size, planets: SB.planets.length };
};
`;
s = s.replace(boot, inject + boot);
const tmp = path.join(__dirname, '.out'); fs.mkdirSync(tmp, { recursive: true });
const page = path.join(tmp, 'render.html'); fs.writeFileSync(page, s);
(async () => {
  const b = await chromium.launch(), ctx = await newContext(b), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + page); await pg.waitForTimeout(600);
  const r = await pg.evaluate(k => window.__render(k), n);
  fs.writeFileSync(outFile, Buffer.from(r.b64, 'base64'));
  console.log(`stage ${n}: ${r.taps} taps, ${r.planets} planets, peak ${r.peak.toFixed(3)}, clipped ${r.clip}`);
  console.log('dB per 8 beats:', r.db.join(' '));
  if (process.env.MEL) console.log('melody:', r.mel);
  if (errs.length) console.log('page errors:', errs.slice(0, 3));
  await b.close();
})();
