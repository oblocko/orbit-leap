/* ---- Ultimate Challenge draft 2: "얼티밋 챌린지" (Ultimate Challenge) · Beyond Every Limit, F# minor -> G minor, 190 BPM ----
   Modern hardcore with neurofunk and an epic, cinematic side. Wide extended chords (m9, maj7, add9, sus4) on a
   supersaw pad that pumps with the kick; an epic lead (stacked saws over an octave-down square, its filter blooming
   open); cinematic string ostinatos, taiko and orchestral hits; a neuro growl bass in the second drop.
   Intro, build-up, drop 1, break (a dead stop, then piano, choir and strings), a second build, drop 2 (7/8, then
   three against four, then half-time neuro), an orchestral bridge, a three-part final a semitone higher (the hook,
   then gabber kicks, then the climax), outro. 12 grid steps a beat. */
const SUBU = 12, T3U = 4 / 3;
const NOTEU = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
// wide voicings, and the bass note under each
const CHU = { 'F#m9': [54, 61, 64, 68], Dmaj7: [50, 57, 61, 66], Aadd9: [57, 64, 69, 71], 'E/G#': [56, 59, 64, 68], Bm7: [47, 54, 57, 62],
  'C#sus': [49, 56, 61, 66], 'C#': [49, 56, 61, 65], Gmaj7: [55, 62, 66, 71], 'F#m': [54, 61, 66, 69] };
const RTU = { 'F#m9': 42, Dmaj7: 38, Aadd9: 45, 'E/G#': 44, Bm7: 47, 'C#sus': 37, 'C#': 37, Gmaj7: 43, 'F#m': 42 };
const triU = (b, n) => b + n * T3U;
// the hook: leaps and held notes, not a scale run
const HOOK = [[0, 'C#5', 1.5], [1.5, 'E5', 1], [2.5, 'F#5', 1.5], [4, 'E5', 1], [5, 'C#5', 1], [6, 'B4', 2],
  [8, 'A4', 1.5], [9.5, 'C#5', 1], [10.5, 'F#5', 1.5], [12, 'E5', 2], [14, 'C#5', 1], [15, 'A4', 1],
  [16, 'B4', 1.5], [17.5, 'C#5', 1], [18.5, 'E5', 1.5], [20, 'F#5', 1], [21, 'G#5', 1], [22, 'A5', 2],
  [24, 'G#5', 1.5], [25.5, 'E5', 1], [26.5, 'B4', 1.5], [28, 'C#5', 3], [31, 'G#4', 1]];
const HOOK_TAPS = [0, 1.5, 2.5, 4, 6, 8, 9.5, 10.5, 12, 14, 16, 17.5, 18.5, 20, 21, 22, 24, 25.5, 26.5, 28];
const HOOK_CH = ['F#m9', 'F#m9', 'Dmaj7', 'Dmaj7', 'Aadd9', 'Aadd9', 'E/G#', 'C#sus'];
const shift = (mel, by) => mel.map(([o, n, d]) => [o + by, n, d]);
// phrases: bars (beats in each), chords (one per bar), melody [beat, note, length], taps, transpose
const PHU = {
  intro: { bars: Array(8).fill(4), chords: ['F#m9', 'F#m9', 'Dmaj7', 'Dmaj7', 'Bm7', 'Bm7', 'C#sus', 'C#'], taps: [16, 20, 24, 26, 28, 30],
    mel: [[16, 'F#4', 4], [20, 'C#5', 4], [24, 'B4', 2], [26, 'A4', 2], [28, 'G#4', 2], [30, 'C#5', 2]] },
  build: { bars: Array(8).fill(4), chords: ['F#m9', 'Dmaj7', 'Bm7', 'C#sus', 'F#m9', 'Dmaj7', 'E/G#', 'C#'],
    taps: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30],
    mel: [[0, 'C#5', 2], [2, 'F#5', 2], [4, 'E5', 2], [6, 'C#5', 2], [8, 'B4', 2], [10, 'F#5', 2], [12, 'G#5', 2], [14, 'E#5', 2],
      [16, 'C#5', 2], [18, 'F#5', 1], [19, 'C#5', 1], [20, 'A5', 2], [22, 'F#5', 1], [23, 'D5', 1], [24, 'B5', 1], [25, 'G#5', 1], [26, 'E5', 1], [27, 'B4', 1],
      [28, 'C#5', 1], [29, 'E#5', 1], [30, 'G#5', 2]] },
  drop1: { bars: Array(16).fill(4), chords: [...HOOK_CH, ...HOOK_CH],
    taps: [...HOOK_TAPS, ...HOOK_TAPS.map(b => b + 32).filter(b => b < 60), 60, 61, 62, 63],
    mel: [...HOOK, ...shift(HOOK.filter(([o]) => o < 28), 32), [60, 'C#5', 1], [61, 'E5', 1], [62, 'G#5', 1], [63, 'C#6', 1]] },
  // a dead stop, then the hook slowly on piano, choir and strings
  break: { bars: Array(12).fill(4), chords: ['Dmaj7', 'Dmaj7', 'Aadd9', 'Aadd9', 'Bm7', 'Bm7', 'Gmaj7', 'Gmaj7', 'Dmaj7', 'Aadd9', 'E/G#', 'C#sus'],
    taps: [4, 8, 12, 16, 20, 24, 28, 32, 34, 36, 38, 40, 42, 44, 46],
    mel: [[4, 'F#5', 4], [8, 'E5', 4], [12, 'C#5', 4], [16, 'E5', 3], [19, 'F#5', 1], [20, 'B4', 4], [24, 'D5', 4], [28, 'F#5', 2], [30, 'E5', 2],
      [32, 'F#5', 2], [34, 'A5', 2], [36, 'G#5', 2], [38, 'E5', 2], [40, 'B4', 2], [42, 'E5', 2], [44, 'C#5', 2], [46, 'G#4', 2]] },
  build2: { bars: Array(4).fill(4), chords: ['F#m9', 'Dmaj7', 'E/G#', 'C#'], taps: [0, 2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 15],
    mel: [[0, 'F#4', 2], [2, 'C#5', 2], [4, 'A4', 2], [6, 'F#5', 2], [8, 'G#4', 1], [9, 'B4', 1], [10, 'E5', 1], [11, 'G#5', 1], [12, 'C#5', 1], [13, 'E#5', 1], [14, 'G#5', 1], [15, 'C#6', 1]] },
  // 7/8 (2+2+3), three against four, then half-time neuro
  drop2: { bars: [...Array(8).fill(3.5), ...Array(8).fill(4), ...Array(8).fill(4)],
    chords: ['F#m9', 'F#m9', 'Dmaj7', 'Dmaj7', 'Bm7', 'Bm7', 'C#sus', 'C#', 'F#m9', 'Dmaj7', 'Aadd9', 'E/G#', 'F#m9', 'Dmaj7', 'Bm7', 'C#', ...HOOK_CH], taps: null, mel: null },
  // the orchestra: taiko, brass, choir, the hook in long notes
  bridge: { bars: Array(8).fill(4), chords: ['Bm7', 'Gmaj7', 'Dmaj7', 'Aadd9', 'Bm7', 'Gmaj7', 'C#sus', 'C#'], taps: [0, 3, 4, 8, 11, 12, 16, 19, 20, 24, 26, 28, 29, 30, 31],
    mel: [[0, 'F#5', 3], [3, 'D5', 1], [4, 'B4', 4], [8, 'A5', 3], [11, 'F#5', 1], [12, 'E5', 4], [16, 'F#5', 3], [19, 'G5', 1], [20, 'B5', 4],
      [24, 'G#5', 2], [26, 'E#5', 2], [28, 'C#5', 1], [29, 'E#5', 1], [30, 'G#5', 1], [31, 'C#6', 1]] },
  final: { bars: Array(36).fill(4), chords: [...HOOK_CH, ...HOOK_CH, ...HOOK_CH, ...HOOK_CH.slice(0, 6), 'Bm7', 'C#sus', 'Dmaj7', 'E/G#', 'C#sus', 'C#'], tr: 1, taps: null, mel: null },
  outro: { bars: [4, 4, 4, 4], chords: ['F#m9', 'Dmaj7', 'C#sus', 'F#m'], tr: 1, taps: [0, 2.5, 4, 6.5, 8, 10, 11, 12],
    mel: [[0, 'C#5', 2.5], [2.5, 'F#5', 1.5], [4, 'A5', 2.5], [6.5, 'F#5', 1.5], [8, 'G#5', 2], [10, 'E#5', 1], [11, 'C#5', 1], [12, 'F#5', 4]] },
};
{ // drop 2
  const t = [], m = [], cell = ['F#5', 'C#5', 'E5', 'F#5', 'A5', 'E5', 'D5', 'A4', 'C#5', 'B4', 'F#5', 'D5', 'G#4', 'C#5', 'E#5', 'G#5'];
  let at = 0;
  for (let bar = 0; bar < 8; bar++) { [0, 1, 2].forEach((o, j) => { t.push(at + o); m.push([at + o, cell[(bar * 2 + j) % 16], j === 2 ? 1.5 : 1]); }); at += 3.5; }
  const tri = ['C#5', 'F#5', 'A5', 'A4', 'D5', 'F#5', 'C#5', 'E5', 'A5', 'B4', 'E5', 'G#5', 'C#5', 'F#5', 'A5', 'D5', 'F#5', 'A5', 'B4', 'D5', 'F#5', 'C#5', 'E#5', 'G#5'];
  for (let bar = 0; bar < 8; bar++) { for (let j = 0; j < 3; j++) { const b = triU(at, j); t.push(b); m.push([b, tri[bar * 3 + j], T3U]); } at += 4; }
  // half-time neuro: the hook, cut up and pushed off the beat
  const hb = at; HOOK.forEach(([o, n, d]) => m.push([hb + o, n, d]));
  [0, 1.5, 3, 4, 6, 7.5, 9, 10.5, 12, 14, 15, 16, 17.5, 19, 20, 22, 23, 24, 25.5, 27, 28, 29, 30, 31].forEach(o => t.push(hb + o));
  PHU.drop2.taps = t; PHU.drop2.mel = m;
}
{ // the final, a semitone up: the hook, then gabber with one-beat runs, then a long climax (the hook with triplets
  // and pushes, the hook again with one-beat fills, and a four-bar run to the top)
  const fills = [[7, 'C#5', 1], [11, 'A4', 1], [23, 'G#5', 1], [27, 'C#5', 1]];
  const m = [...HOOK, ...shift(HOOK, 32), ...shift(HOOK, 64), ...shift(HOOK, 96), ...shift(fills, 96),
    [128, 'C#5', 1], [129, 'E5', 1], [130, 'G#5', 1], [131, 'B5', 1], [132, 'C#6', 2], [134, 'B5', 1], [135, 'G#5', 1],
    [136, 'A5', 2], [138, 'G#5', 1], [139, 'E5', 1], [140, 'E#5', 1], [141, 'G#5', 1], [142, 'B5', 1], [143, 'C#6', 1]];
  const t = [...HOOK_TAPS,
    32, 33, 34, 35, 36, 37, 38, 39, 40, 41.5, 42.5, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57.5, 58.5, 60, 61, 62, 63,
    64, triU(64, 1), triU(64, 2), 68, 69, 70, 72, triU(72, 1), triU(72, 2), 76, 77.5, 78.5, 80, triU(80, 1), triU(80, 2), 84, 85, 86, 88, 89.5, 90.5, 92, 94,
    96, 97.5, 98.5, 100, 101, 102, 103, 104, 105.5, 106.5, 108, 110, 111, 112, 113.5, 114.5, 116, 117, 118, 119, 120, 121.5, 122.5, 124, 125, 126, 127,
    128, 129, 130, 131, 132, 134, 135, 136, 138, 139, 140, 141, 142, 143];
  PHU.final.mel = m; PHU.final.taps = t;
}
const SEGU = (() => {
  const order = ['intro', 'build', 'drop1', 'break', 'build2', 'drop2', 'bridge', 'final', 'outro'];
  let at = 0; return order.map(k => { const ph = PHU[k], len = ph.bars.reduce((a, x) => a + x, 0), s = { k, at, len, ph, tr: ph.tr || 0 }; at += len; return s; });
})();
const ENDU = SEGU[SEGU.length - 1].at + SEGU[SEGU.length - 1].len;
const segU = b => { let s = SEGU[0]; for (const x of SEGU) if (b >= x.at - 1e-6) s = x; return s; };
const barOfU = (s, lb) => { let a = 0; for (let i = 0; i < s.ph.bars.length; i++) { if (lb < a + s.ph.bars[i] - 1e-6) return { bar: i, at: a, len: s.ph.bars[i] }; a += s.ph.bars[i]; } const L = s.ph.bars.length - 1; return { bar: L, at: a - s.ph.bars[L], len: s.ph.bars[L] }; };
const chordAtU = b => { const s = segU(b), { bar } = barOfU(s, b - s.at), name = s.ph.chords[bar]; return { ch: CHU[name].map(x => x + s.tr), root: RTU[name] + s.tr }; };

const STAGEU = {
  name: T('얼티밋 챌린지'), en: 'Ultimate Challenge', tagline: T('모든 한계를 넘어서'), bpm: 190, endBeat: ENDU, sub: SUBU,
  world: { art: 'silent', hue: 0, sky: ['#ffd0c8', '#a04060', '#140818'] },
  early: 0.17, late: 0.2,
  chart: SEGU.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {}, gems: [],
  minTw: 0.1,
};
STAGEU.styles.short = STAGEU.chart.filter((b, j, c) => j < c.length - 1 && c[j + 1] - b <= 1);

/* ---- the band ---- */
const MELU = (() => { const M = new Map(); for (const s of SEGU) for (const [o, n, d] of s.ph.mel) M.set(Math.round((s.at + o) * SUBU), { m: NOTEU(n) + s.tr, dur: d }); return M; })();
function melodyU() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => { const step = Math.round(b * SUBU), n = MELU.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 73, dur: (n ? n.dur : Math.min(gap, 1.5)) * SBEAT }); });
  return M;
}
const CLIPU = (() => { const n = 1024, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * 3.2) * 0.95; } return c; })();
function vKickU(bus, t, v, root, long) {   // a modern hardcore kick: a fast pitch drop through soft clipping, its tail tuned to the root
  const o = AC.createOscillator(), g = AC.createGain(), ws = AC.createWaveShaper(), out = AC.createGain(), tail = mtof(root - 12), L = long ? 0.42 : 0.2;
  ws.curve = CLIPU; o.frequency.setValueAtTime(380, t); o.frequency.exponentialRampToValueAtTime(tail * 1.6, t + 0.045); o.frequency.exponentialRampToValueAtTime(tail, t + 0.12);
  g.gain.setValueAtTime(1.3, t); g.gain.exponentialRampToValueAtTime(0.55, t + L * 0.55); g.gain.exponentialRampToValueAtTime(0.001, t + L);
  out.gain.value = v; o.connect(g); g.connect(ws); ws.connect(out); out.connect(bus); o.start(t); o.stop(t + L + 0.02);
  vNoise(bus, t, 0.005, 'highpass', 3000, v * 0.35, 0.7);
}
function vPumpPad(bus, t, ch, beats, beat, v, cut, send) {   // a supersaw chord for a whole bar, ducking after every kick (sidechain)
  const f = AC.createBiquadFilter(), g = AC.createGain(), d = beats * beat; f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.7;
  ch.forEach(m => { for (const det of [-0.16, 0, 0.16]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + 12 + det); o.connect(f); o.start(t); o.stop(t + d + 0.05); } });
  g.gain.setValueAtTime(0.0001, t);
  for (let k = 0; k < Math.ceil(beats); k++) { const tk = t + k * beat; g.gain.setValueAtTime(v * 0.12, tk); g.gain.linearRampToValueAtTime(v, tk + beat * 0.55); }
  g.gain.setValueAtTime(v, t + d - 0.03); g.gain.linearRampToValueAtTime(0.0001, t + d);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
}
function vEpic(bus, t, m, dur, v, send) {   // the epic lead: stacked saws over a square an octave down, the filter blooming open, vibrato on held notes
  const d = Math.max(0.12, dur), f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = 'lowpass'; f.Q.value = 1.4; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(5200, t + 0.06); f.frequency.exponentialRampToValueAtTime(2600, t + Math.min(d, 0.5));
  const vib = AC.createOscillator(), vg = AC.createGain(); vib.frequency.value = 5.2; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(d > 0.45 ? mtof(m) * 0.007 : 0, t + Math.min(0.4, d)); vib.connect(vg);
  for (const [det, type, gain] of [[-0.12, 'sawtooth', 0.8], [0.12, 'sawtooth', 0.8], [0, 'sawtooth', 0.6], [-12, 'square', 0.5], [7, 'sawtooth', 0.18]]) {
    const o = AC.createOscillator(), og = AC.createGain(); o.type = type; o.frequency.value = mtof(m + det); og.gain.value = gain; vg.connect(o.frequency);
    o.connect(og); og.connect(f); o.start(t); o.stop(t + d + 0.1);
  }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.01); g.gain.setValueAtTime(v * 0.85, t + d * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.08);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
  vib.start(t); vib.stop(t + d + 0.1);
}
function vSpic(bus, t, m, v) { vTone(bus, t, m, 0.11, 'sawtooth', v, 1700, 0.003); vTone(bus, t, m + 0.08, 0.1, 'sawtooth', v * 0.7, 1500, 0.003); }   // spiccato strings
function vTaiko(bus, t, v, send) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.25);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
  o.connect(g); g.connect(bus); if (send) g.connect(send); o.start(t); o.stop(t + 0.72);
  vNoise(bus, t, 0.08, 'lowpass', 500, v * 0.6, 0.8);
}
function vGrowl(bus, t, m, dur, v, vowel) {   // a neuro growl: an FM-ed saw through a moving formant filter
  const c = AC.createOscillator(), md = AC.createOscillator(), mg = AC.createGain(), f = AC.createBiquadFilter(), g = AC.createGain();
  c.type = 'sawtooth'; c.frequency.value = mtof(m); md.frequency.value = mtof(m) * 2; mg.gain.setValueAtTime(mtof(m) * 4, t); mg.gain.linearRampToValueAtTime(mtof(m) * (1 + vowel), t + dur);
  md.connect(mg); mg.connect(c.frequency);
  f.type = 'bandpass'; f.Q.value = 4; f.frequency.setValueAtTime(400 + vowel * 900, t); f.frequency.exponentialRampToValueAtTime(1600 - vowel * 700, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.setValueAtTime(v, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  c.connect(f); f.connect(g); g.connect(bus); c.start(t); md.start(t); c.stop(t + dur + 0.02); md.stop(t + dur + 0.02);
  vTone(bus, t, m - 12, dur, 'sine', v * 1.2, null, 0.005);
}
function voiceU(t, m, dur, v, b) {
  const bus = mus.voice || mus.bus, d = Math.min(1.2, dur);
  if (v === 'pianoU') { vPiano5(bus, t, m, d, 0.07, mus.send); vEpic(bus, t, m, d, 0.02, mus.send); }
  else { vEpic(bus, t, m, d, v === 'epicBig' ? 0.05 : 0.045, null); if (v === 'epicBig') vEpic(bus, t, m + 12, d, 0.016, null); }
}

function posU(i) { const b = i / SUBU, s = segU(b), lb = b - s.at, B = barOfU(s, lb), ib = Math.round((lb - B.at) * SUBU); return { b, s, k: s.k, lb, bar: B.bar, bl: B.len, ib, f: ib % SUBU, beatN: Math.floor(ib / SUBU) }; }
function drumAtU(i) {
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, core: 0, open: 0, ride: 0, tom: 0, taiko: 0 };
  const { s, k, lb, ib, f, beatN } = posU(i);
  if (k === 'intro') {
    if (f === 0 && beatN === 0) o.taiko = 0.35 + lb * 0.008;
    if (lb >= 16 && f === 0 && beatN === 2) o.taiko = 0.3;
    if (lb >= 24 && f % 6 === 0) o.hat = 0.012;
  } else if (k === 'build' || k === 'build2') {
    const L = s.len, u = lb / L;
    if (f === 0) o.kick = 0.7 + u * 0.3;
    const step = u < 0.25 ? 12 : u < 0.5 ? 6 : u < 0.7 ? 3 : u < 0.87 ? 2 : 1;
    if (ib % step === 0) o.snare = 0.05 + u * 0.22;
    if (f % 6 === 0) o.hat = 0.015;
    if (lb >= L - 1) { o.kick = 0; o.hat = 0; }
  } else if (k === 'drop1' || k === 'final') {
    const fin = k === 'final', gab = fin && lb >= 32 && lb < 64;
    if (f === 0) { o.kick = 1; o.core = 1; } if (gab && f === 6) o.kick = 0.8;
    if (f === 0 && beatN % 2 === 1) o.clap = 0.34;
    if (f === 6) o.open = 0.05;
    if (f === 3 || f === 9) o.hat = 0.018;
    if (fin && f === 0) o.ride = 0.02;
    if (lb % 16 === 0) o.crash = 0.24;
    if (lb % 32 >= 30 && f % 3 === 0) o.tom = 1 + Math.floor((lb % 32 - 30) * 4);
  } else if (k === 'break') {
    if (lb < 4) return o;
    if (lb === 4) o.crash = 0.14;
    if (lb >= 20 && f === 0 && beatN === 0) o.taiko = 0.3;
    if (lb >= 32 && f === 0 && beatN === 2) o.clap = 0.16;
  } else if (k === 'drop2') {
    if (lb < 28) {
      if (ib === 0 || ib === 24) { o.kick = 1; o.core = 1; } if (ib === 12) o.clap = 0.3; if (ib === 33) o.clap = 0.22; if (ib % 6 === 3) o.hat = 0.02; if (ib === 18) o.rim = 0.12;
      if (ib === 36) o.blink = 1;   // the cut at the end of each 7/8 bar: the screen blinks with it
    } else if (lb < 60) {
      if (ib === 0 || ib === 18 || ib === 30) { o.kick = 1; o.core = 1; } if (ib === 12 || ib === 36) o.clap = 0.32; if (f % 3 === 0) o.hat = f % 6 ? 0.012 : 0.022; if (ib % 16 === 0) o.tom = 2 + (ib / 16) % 3;
    } else {   // half-time: kick on 1, snare on 3, ghost notes
      if (ib === 0 || ib === 30) { o.kick = 1; o.core = 1; } if (ib === 24) o.clap = 0.38; if (ib === 9 || ib === 39 || ib === 45) o.snare = 0.07; if (f % 3 === 0) o.hat = f % 6 ? 0.01 : 0.022;
    }
    if (lb === 0 || lb === 28 || lb === 60) o.crash = 0.24;
  } else if (k === 'bridge') {
    if (f === 0) o.taiko = beatN % 2 ? 0.28 : 0.42; if (f === 6 && beatN === 3) o.taiko = 0.3;
    if (f === 0 && beatN === 2) o.clap = 0.24; if (lb === 0 || lb === 16) o.crash = 0.2;
    if (lb >= 28 && f % 3 === 0) o.snare = 0.06 + (lb - 28) * 0.05;
  } else if (k === 'outro') {
    if (lb < 12 && f === 0) { o.kick = 1; o.core = 1; } if (lb < 12 && f === 0 && beatN % 2) o.clap = 0.34; if (lb === 0 || lb === 12) { o.crash = 0.3; o.taiko = 0.5; }
  }
  return o;
}

function playStepU(bus, i, t) {
  const { b, s, k, lb, bar, bl, ib, f, beatN } = posU(i); if (b >= SB.def.endBeat) return;
  const { ch, root } = chordAtU(b), d = drumAtU(i), send = mus.send, beat = SBEAT / mus.rate, at = x => Math.abs(b - x) < 1e-6;
  const drop = k === 'drop1' || k === 'drop2' || k === 'final', fin = k === 'final';
  if (d.kick) vKickU(bus, t, d.kick * 0.26, root, !(fin && lb >= 32 && lb < 64));
  if (d.core) vCore(bus, t, 0.3);
  if (d.clap) { vSnare5(bus, t, d.clap, send); vNoise(bus, t, 0.25, 'bandpass', 3000, d.clap * 0.25, 0.8); }
  if (d.snare) vNoise(bus, t, 0.05, 'bandpass', 2200 + lb * 15, d.snare, 1.1);
  if (d.hat) vNoise(bus, t, 0.02, 'highpass', 9800, d.hat);
  if (d.open) vNoise(bus, t, 0.12, 'highpass', 7800, d.open);
  if (d.rim) vNoise(bus, t, 0.02, 'bandpass', 1800, d.rim, 4);
  if (d.ride) vNoise(bus, t, 0.3, 'bandpass', 6400, d.ride, 4);
  if (d.tom) vTom5(bus, t, d.tom, 0.35);
  if (d.taiko) vTaiko(bus, t, d.taiko * 0.5, send);
  if (d.crash) vCrash(bus, t, d.crash);
  // transitions: risers, swells, impacts with an orchestral hit, a downlifter out of each drop
  for (const x of SEGU) {
    if ((x.k === 'build' || x.k === 'build2') && at(x.at)) vRiser(bus, t, x.len * beat - 0.05);
    if ((x.k === 'drop1' || x.k === 'drop2' || x.k === 'final' || x.k === 'bridge') && at(x.at)) { vImpact5(bus, t, 0.55); ch.forEach(m => vBrass5(bus, t, m + 12, beat * 1.5, 0.02, send)); }
    if ((x.k === 'bridge' || x.k === 'final') && at(x.at - 8)) vRiser(bus, t, 8 * beat - 0.05);
    if (at(x.at - 1) && x.k !== 'intro') vNoiseSwell(bus, t, beat, 0.12, 500, 9000);
    if ((x.k === 'break' || x.k === 'outro') && at(x.at)) vNoiseSwell(bus, t, beat * 4, 0.08, 7000, 300);
  }
  // the tune between the taps
  const mel = MELU.get(i);
  if (mel && !TAPS.has(i)) { const dd = mel.dur * beat; if (k === 'break' || k === 'intro') vPiano5(bus, t, mel.m, dd, 0.05, send); else vEpic(bus, t, mel.m, dd, 0.036, null); }
  // the chord bed: a pumping supersaw in the drops, a slow wide pad elsewhere
  if (ib === 0) {
    if (drop || k === 'outro') vPumpPad(bus, t, ch, bl, beat, fin ? 0.011 : 0.009, fin ? 3600 : 2800, null);
    else if (k === 'intro' || k === 'build' || k === 'build2') vPumpPad(bus, t, ch, bl, beat, 0.006 + (k === 'intro' ? 0 : lb / s.len * 0.004), k === 'intro' ? 600 + lb * 30 : 1800 + lb * 60, send);
    else if (k === 'break' && lb >= 4) ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, 0.012, send));
    else if (k === 'bridge') { ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, 0.013, send)); vChoir5(bus, t, ch.slice(1), beat * 3.9, 0.02, 'a', send); }
  }
  // cinematic string ostinato in the intro, the builds and the bridge
  if ((k === 'intro' && lb >= 8) || k === 'build' || k === 'bridge' || k === 'build2') {
    if (f % 6 === 0) vSpic(bus, t, [root + 12, root + 24, ch[1] + 12, root + 24][(ib / 6) % 4], 0.014 + (k === 'bridge' ? 0.004 : 0));
  }
  // bass: a sub with the reese on the off-eighths; a growl in drop 2
  if (k === 'drop1' || fin) {
    if (f === 6 || f === 9) vReese(bus, t, root, beat * 0.22, 0.035, 900 + (lb % 8) * 100, 6, 900);
    if (f === 0) vTone(bus, t, root - 12, beat * 0.9, 'sine', 0.05, null, 0.01);
  }
  if (k === 'drop2') {
    const sev = lb < 28, half = lb >= 60;
    if (sev ? (ib === 6 || ib === 18 || ib === 30) : half ? (ib === 15 || ib === 33 || ib === 42) : (f === 6)) vGrowl(bus, t, root, beat * (half ? 0.55 : 0.4), 0.04, (ib / 6) % 3 / 2);
    if (ib === 0) vTone(bus, t, root - 12, beat * bl * 0.95, 'sine', 0.045, null, 0.01);
  }
  if (k === 'bridge' && ib === 0) vTone(bus, t, root - 12, beat * 3.9, 'sine', 0.08, null, 0.02);
  if (k === 'break' && lb >= 4 && ib === 0) vTone(bus, t, root - 12, beat * 3.9, 'sine', 0.07, null, 0.05);
  // colours: brass answers and a choir in the drops, piano arpeggios in the break, a counterline in the climax
  if (drop && bar % 2 === 1 && beatN === 3 && (f === 0 || f === 6)) ch.forEach(m => vBrass5(bus, t, m + 12, 0.17, 0.013, null));
  if ((fin || (k === 'drop1' && lb >= 32)) && ib === 0 && bar % 2 === 0) vChoir5(bus, t, ch.slice(1), beat * 7.8, fin ? 0.02 : 0.014, 'a', send);
  if (k === 'break' && lb >= 4 && f % 6 === 0) vPiano5(bus, t, [ch[0], ch[1], ch[2], ch[3], ch[2], ch[1]][Math.round(lb * 2) % 6] + 12, beat * 0.9, 0.012, send);
  if (fin && lb >= 64 && f === 0) { const cl = [ch[3], ch[2], ch[3], ch[1]][beatN]; vEpic(bus, t, cl + 12, beat * 0.9, 0.012, send); }
  if (k === 'outro' && at(s.at + 12)) { vImpact5(bus, t, 0.7); ch.forEach(m => { vBrass5(bus, t, m + 12, beat * 3.5, 0.02, send); vStr5(bus, t, m + 12, beat * 4, 0.014, send); }); vChoir5(bus, t, ch.slice(1), beat * 3.8, 0.024, 'a', send); vTone(bus, t, root - 12, beat * 4, 'sine', 0.14, null, 0.01); vTaiko(bus, t, 0.4, send); }
  if (k === 'outro' && lb < 12 && (f === 6 || f === 9)) vReese(bus, t, root, beat * 0.22, 0.035, 1200, 6, 900);
}

const SKY_HUEU = [[0, 340], [32, 350], [64, 0], [128, 260], [176, 300], [192, 320], [284, 280], [316, 330], [317, 15], [ENDU, 5]];
const PLANET_HUEU = [[0, 345], [64, 5], [128, 265], [192, 320], [284, 285], [317, 20]];
const SECTIONSU = SEGU.map(s => ({ at: s.at, name: s.k, hue: 0, ph: 0 }));
const SONGU = {
  ver: 1, key: 6, drum: i => drumAtU(i), step: (bus, i, t) => playStepU(bus, i, t), melody: () => melodyU(),
  chordAt: bar => chordAtU(bar * 4).ch,
  voice: b => { const k = segU(b).k; return k === 'final' || k === 'outro' ? 'epicBig' : k === 'break' || k === 'intro' ? 'pianoU' : 'epicU'; },
  voiceFn: voiceU,
  bd: { aurora: [0, 32], dust: [128, 176], streak: [32, 64], drop: [64, 128], dawn: [ENDU - 16, ENDU + 20] }, spin: 1, dropHue: 0,
  sections: SECTIONSU, sky: SKY_HUEU, planet: PLANET_HUEU, hint: HINT_STAGE,
};
// for render-song.js (node render-song.js 8 out.wav ../drafts/ultimate/songU.js): the draft stands in as stage 8
const STAGE8 = STAGEU, SONG8 = SONGU;
