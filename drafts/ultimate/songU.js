/* ---- Ultimate Challenge draft: "궁극의 도전" (Ultimate Challenge), F# minor -> G minor, 190 BPM ----
   Hardcore EDM with neurofunk. Intro (a tense detuned synth over a sub drone), a build-up whose percussion speeds
   up from quarters to sixteenths to triplets, a hardcore drop with a distorted kick, a reese bass and hoover stabs,
   a break that stops dead and then breathes, a second drop that turns to 7/8 and then plays three against four,
   a final drop a semitone higher with gabber kicks and a choir, and a hard ending. 12 grid steps a beat. */
const SUBU = 12, T3U = 4 / 3;
const NOTEU = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const CHU = { 'F#m': [54, 57, 61], D: [54, 57, 62], E: [56, 59, 64], 'C#': [56, 61, 65], Bm: [54, 59, 62], G: [55, 59, 62], A: [57, 61, 64] };
const RTU = { 'F#m': 42, D: 38, E: 40, 'C#': 37, Bm: 47, G: 43, A: 45 };
const triU = (b, n) => b + n * T3U;
// phrases: bars (beats in each bar), chords (one per bar), melody [beat, note, length], taps, transpose
const PHU = {
  intro: { bars: Array(8).fill(4), chords: ['F#m', 'F#m', 'D', 'D', 'Bm', 'Bm', 'C#', 'C#'], taps: [16, 18, 20, 22, 24, 26, 28, 30],
    mel: [[16, 'C#5', 2], [18, 'F#5', 2], [20, 'D5', 2], [22, 'A4', 2], [24, 'B4', 2], [26, 'D5', 2], [28, 'C#5', 2], [30, 'E#5', 2]] },
  build: { bars: Array(8).fill(4), chords: ['F#m', 'D', 'Bm', 'C#', 'F#m', 'D', 'E', 'C#'],
    taps: [0, 2, 4, 6, 8, 10, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30],
    mel: [[0, 'F#4', 2], [2, 'A4', 2], [4, 'D5', 2], [6, 'C#5', 2], [8, 'B4', 2], [10, 'D5', 2], [12, 'E#5', 2], [14, 'C#5', 2],
      [16, 'F#5', 1], [17, 'E5', 1], [18, 'D5', 1], [19, 'C#5', 1], [20, 'D5', 1], [21, 'E5', 1], [22, 'F#5', 1], [23, 'A5', 1],
      [24, 'G#5', 1], [25, 'A5', 1], [26, 'B5', 1], [27, 'C#6', 1], [28, 'D6', 1], [29, 'E6', 1], [30, 'F#6', 2]] },
  drop1: { bars: Array(16).fill(4), chords: ['F#m', 'F#m', 'D', 'D', 'E', 'E', 'C#', 'C#', 'F#m', 'F#m', 'D', 'D', 'Bm', 'C#', 'F#m', 'C#'],
    taps: [0, 1.5, 3, 4, 6, 7, 8, 9.5, 11, 12, 14, 15, 16, 17.5, 19, 20, 22, 23, 24, 25, 26, 27, 28, 30,
      32, 33.5, 35, 36, 38, 39, 40, 41.5, 43, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57.5, 59, 60, 61, 62, 63],
    mel: [[0, 'F#5', 1.5], [1.5, 'F#5', 1.5], [3, 'A5', 1], [4, 'C#6', 2], [6, 'B5', 1], [7, 'A5', 1],
      [8, 'F#5', 1.5], [9.5, 'F#5', 1.5], [11, 'A5', 1], [12, 'D6', 2], [14, 'C#6', 1], [15, 'A5', 1],
      [16, 'G#5', 1.5], [17.5, 'G#5', 1.5], [19, 'B5', 1], [20, 'E6', 2], [22, 'D6', 1], [23, 'B5', 1],
      [24, 'E#5', 1], [25, 'G#5', 1], [26, 'C#6', 1], [27, 'E#6', 1], [28, 'C#6', 2], [30, 'G#5', 2]] },
  break: { bars: Array(8).fill(4), chords: ['D', 'D', 'Bm', 'Bm', 'G', 'G', 'C#', 'C#'], taps: [4, 8, 12, 16, 20, 24, 26, 28, 29, 30, 31],
    mel: [[4, 'A5', 4], [8, 'F#5', 4], [12, 'D5', 3], [15, 'E5', 1], [16, 'F#5', 4], [20, 'G5', 4], [24, 'F#5', 2], [26, 'E#5', 2],
      [28, 'G#5', 1], [29, 'C#6', 1], [30, 'E#6', 1], [31, 'G#6', 1]] },
  // 7/8 (2+2+3 eighths), then three against four
  drop2: { bars: [...Array(8).fill(3.5), ...Array(8).fill(4)], chords: ['F#m', 'F#m', 'D', 'D', 'E', 'E', 'C#', 'C#', 'F#m', 'D', 'Bm', 'C#', 'F#m', 'D', 'E', 'C#'],
    taps: null, mel: null },
  final: { bars: Array(16).fill(4), chords: ['F#m', 'F#m', 'D', 'D', 'E', 'E', 'C#', 'C#', 'F#m', 'D', 'Bm', 'C#', 'F#m', 'D', 'C#', 'C#'], tr: 1,
    taps: null, mel: null },
  outro: { bars: [4, 4, 4, 4], chords: ['F#m', 'D', 'C#', 'F#m'], tr: 1, taps: [0, 3, 4, 7, 8, 10, 11, 12],
    mel: [[0, 'F#5', 3], [3, 'A5', 1], [4, 'D6', 3], [7, 'C#6', 1], [8, 'E#5', 2], [10, 'G#5', 1], [11, 'C#6', 1], [12, 'F#6', 4]] },
};
// drop 2: 7/8 bars (taps on the 2+2+3), then 4/4 bars where the taps run in half-note triplets over the straight beat
{
  const t = [], m = [], hook = ['F#5', 'A5', 'C#6', 'B5', 'A5', 'F#5', 'G#5', 'B5', 'E6', 'D6', 'C#6', 'B5', 'E#5', 'G#5', 'C#6', 'E#6'];
  let at = 0;
  for (let bar = 0; bar < 8; bar++) { [0, 1, 2].forEach((o, j) => { t.push(at + o); m.push([at + o, hook[(bar * 3 + j) % 16], j === 2 ? 1.5 : 1]); }); at += 3.5; }
  const tri = ['F#5', 'C#6', 'A5', 'D6', 'A5', 'F#5', 'D6', 'B5', 'F#5', 'G#5', 'E#5', 'C#6', 'F#5', 'A5', 'C#6', 'D6', 'F#6', 'D6', 'E6', 'B5', 'G#5', 'G#5', 'C#6', 'E#6'];
  for (let bar = 0; bar < 8; bar++) { for (let j = 0; j < 3; j++) { const b = triU(at, j); t.push(b); m.push([b, tri[(bar * 3 + j) % 24], T3U]); } at += 4; }
  PHU.drop2.taps = t; PHU.drop2.mel = m;
}
// the final: drop 1's hook a semitone up, fuller, with one-beat runs that never let go
PHU.final.mel = PHU.drop1.mel.concat(PHU.drop1.mel.map(([o, n, d]) => [o + 32, n, d]));
PHU.final.taps = [...PHU.drop1.taps.filter(b => b < 32), 32, 33, 34, 35, 36, 37, 38, 39, 40, 41.5, 43, 44, 45, 46, 47, 48, triU(48, 1), triU(48, 2), 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63];
const SEGU = (() => {
  const order = ['intro', 'build', 'drop1', 'break', 'drop2', 'final', 'outro'];
  let at = 0; return order.map(k => { const ph = PHU[k], len = ph.bars.reduce((a, x) => a + x, 0), s = { k, at, len, ph, tr: ph.tr || 0 }; at += len; return s; });
})();
const ENDU = SEGU[SEGU.length - 1].at + SEGU[SEGU.length - 1].len;
const segU = b => { let s = SEGU[0]; for (const x of SEGU) if (b >= x.at - 1e-6) s = x; return s; };
const barOfU = (s, lb) => { let a = 0; for (let i = 0; i < s.ph.bars.length; i++) { if (lb < a + s.ph.bars[i] - 1e-6) return { bar: i, at: a, len: s.ph.bars[i] }; a += s.ph.bars[i]; } return { bar: s.ph.bars.length - 1, at: a - s.ph.bars[s.ph.bars.length - 1], len: s.ph.bars[s.ph.bars.length - 1] }; };
const chordAtU = b => { const s = segU(b), { bar } = barOfU(s, b - s.at), name = s.ph.chords[bar]; return { ch: CHU[name].map(x => x + s.tr), root: RTU[name] + s.tr }; };

const STAGEU = {
  name: T('궁극의 도전'), en: 'Ultimate Challenge', bpm: 190, endBeat: ENDU, sub: SUBU,
  world: { art: 'waltz', hue: 0, sky: ['#ffd0c8', '#a04060', '#140818'] },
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
  ch.forEach((b, j) => { const step = Math.round(b * SUBU), n = MELU.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 78, dur: (n ? n.dur : Math.min(gap, 1.5)) * SBEAT }); });
  return M;
}
// a hard-clipping curve for the hardcore kick, made once
const CLIPU = (() => { const n = 1024, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * 6) * 0.9; } return c; })();
function vKickU(bus, t, v, long) {   // a distorted hardcore kick: a fast pitch drop through a clipper, with a click
  const o = AC.createOscillator(), g = AC.createGain(), ws = AC.createWaveShaper(), out = AC.createGain();
  ws.curve = CLIPU; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(52, t + 0.06); o.frequency.exponentialRampToValueAtTime(44, t + (long ? 0.3 : 0.16));
  g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.3, t + (long ? 0.22 : 0.12)); g.gain.exponentialRampToValueAtTime(0.001, t + (long ? 0.34 : 0.19));
  out.gain.value = v; o.connect(g); g.connect(ws); ws.connect(out); out.connect(bus); o.start(t); o.stop(t + (long ? 0.36 : 0.2));
  vNoise(bus, t, 0.006, 'highpass', 2500, v * 0.2, 0.7);
}
function vHoover(bus, t, m, dur, v, send) {   // the hoover: detuned saws that bend down into the note, an octave under
  const f = AC.createBiquadFilter(), g = AC.createGain(), d = Math.max(0.1, dur); f.type = 'lowpass'; f.frequency.value = 3200; f.Q.value = 1;
  for (const [det, gain] of [[-0.18, 1], [0.18, 1], [-12, 0.8], [0.05, 0.6]]) {
    const o = AC.createOscillator(), og = AC.createGain(); o.type = 'sawtooth'; og.gain.value = gain;
    o.frequency.setValueAtTime(mtof(m + det + 2), t); o.frequency.exponentialRampToValueAtTime(mtof(m + det), t + 0.07);
    o.connect(og); og.connect(f); o.start(t); o.stop(t + d + 0.06);
  }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.setValueAtTime(v * 0.8, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.05);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
}
function vTense(bus, t, ch, dur, v, open) {   // the intro's tense synth: a detuned saw chord whose filter slowly opens
  const f = AC.createBiquadFilter(), g = AC.createGain(); f.type = 'lowpass'; f.Q.value = 6; f.frequency.setValueAtTime(300 + open * 2000, t); f.frequency.linearRampToValueAtTime(400 + open * 2600, t + dur);
  ch.forEach(m => { for (const det of [-0.12, 0.12]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + det); o.connect(f); o.start(t); o.stop(t + dur + 0.05); } });
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.2); g.gain.setValueAtTime(v, t + dur * 0.85); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  f.connect(g); g.connect(bus);
}
function voiceU(t, m, dur, v, b) {   // the player: a sharp pluck lead, with the hoover doubling it in the drops
  const bus = mus.voice || mus.bus, d = Math.min(0.9, dur);
  vTone(bus, t, m, d, 'sawtooth', 0.05, 3800, 0.002); vTone(bus, t, m + 12, d * 0.4, 'square', 0.02, 5000, 0.002);
  if (v === 'hooverU') vHoover(bus, t, m, d, 0.035, null);
  if (v === 'echoU') vTone(bus, t, m, d, 'triangle', 0.05, null, 0.002, mus.send);
}

function drumAtU(i) {
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, core: 0, open: 0, ride: 0, tom: 0 };
  const b = i / SUBU, s = segU(b), lb = b - s.at, k = s.k, sb = Math.round(lb * SUBU), { at: ba, len: bl } = barOfU(s, lb), ib = Math.round((lb - ba) * SUBU), f = ib % SUBU, beatN = Math.floor(ib / SUBU);
  if (k === 'intro') {
    if (lb >= 8 && f % 6 === 0) o.hat = 0.012 + lb * 0.0006;
    if (lb >= 16 && f === 0 && beatN % 2 === 0) o.kick = 0.5;
    if (lb >= 24 && f === 0 && beatN % 2 === 1) o.clap = 0.14;
  } else if (k === 'build') {   // quarters, eighths, sixteenths, sixteenth triplets, thirty-seconds
    if (f === 0) o.kick = 0.75 + lb * 0.006;
    const step = lb < 8 ? 12 : lb < 16 ? 6 : lb < 22 ? 3 : lb < 28 ? 2 : 1.5;
    if (Math.abs(ib / step - Math.round(ib / step)) < 1e-6 || (step === 1.5 && ib % 3 === 0)) o.snare = 0.05 + lb * 0.007;
    if (lb >= 30) { o.kick = 0; o.snare = f % 2 === 0 ? 0.3 : 0; }
  } else if (k === 'drop1' || k === 'final') {
    const fin = k === 'final';
    if (f === 0) { o.kick = 1; o.core = 1; }
    if (fin && lb >= 32 && f === 6) o.kick = 0.7;                                   // gabber: the kick doubles
    if (f === 0 && beatN % 2 === 1) o.clap = 0.34;
    if (f === 6) o.open = 0.06;
    if (f % 3 === 0 && f !== 0 && f !== 6) o.hat = 0.02;
    if (fin && f % 3 === 0) o.ride = 0.018;
    if (lb % 16 === 0) o.crash = 0.24;
    if (lb >= s.len - 2 && f % 3 === 0) o.tom = 1 + Math.floor((lb - s.len + 2) * 4);
  } else if (k === 'break') {
    if (lb < 4) return o;                                                            // the dead stop
    if (lb >= 16 && f === 0 && beatN === 0) o.kick = 0.5;
    if (lb >= 8 && f === 0 && beatN === 2) o.clap = 0.14;
    if (lb >= 24) { const dens = lb < 28 ? 6 : lb < 30 ? 3 : 1.5; if (ib % dens < 1e-6 || (dens === 1.5 && ib % 3 === 0)) o.snare = 0.06 + (lb - 24) * 0.03; }
    if (lb === 4) o.crash = 0.12;
  } else if (k === 'drop2') {
    if (lb < 28) {   // 7/8: kicks on the 2+2+3
      if (ib === 0 || ib === 24) { o.kick = 1; o.core = 1; } if (ib === 12) o.clap = 0.3; if (ib === 30) o.clap = 0.26;
      if (ib % 6 === 0 && ib !== 0 && ib !== 24) o.hat = 0.025; if (ib === 36) o.rim = 0.12;
    } else {         // 4/4 neurofunk break, with toms on the triplets
      if (ib === 0 || ib === 30) { o.kick = 1; o.core = 1; } if (ib === 24) o.clap = 0.36; if (ib === 42 || ib === 9) o.snare = 0.08;
      if (f % 3 === 0) o.hat = f % 6 ? 0.012 : 0.025; if (ib % 16 === 0) o.tom = 2 + (ib / 16) % 3;
    }
    if (lb === 0 || lb === 28) o.crash = 0.24;
  } else if (k === 'outro') {
    if (lb < 12 && f === 0) { o.kick = 1; o.core = 1; } if (lb < 12 && f === 0 && beatN % 2) o.clap = 0.34;
    if (lb === 0 || lb === 12) o.crash = 0.3;
  }
  return o;
}

function playStepU(bus, i, t) {
  const b = i / SUBU, end = SB.def.endBeat; if (b >= end) return;
  const s = segU(b), k = s.k, lb = b - s.at, { at: ba, len: bl } = barOfU(s, lb), ib = Math.round((lb - ba) * SUBU), f = ib % SUBU, beatN = Math.floor(ib / SUBU);
  const { ch, root } = chordAtU(b), d = drumAtU(i), send = mus.send, beat = SBEAT / mus.rate, at = x => Math.abs(b - x) < 1e-6;
  const drop = k === 'drop1' || k === 'drop2' || k === 'final';
  if (d.kick) vKickU(bus, t, d.kick * 0.28, k !== 'final' || lb < 32);
  if (d.core) vCore(bus, t, 0.4);
  if (d.clap) vSnare5(bus, t, d.clap, k === 'break' ? send : null);
  if (d.snare) vNoise(bus, t, 0.05, 'bandpass', 2200 + lb * 25, d.snare, 1.1);
  if (d.hat) vNoise(bus, t, 0.02, 'highpass', 9500, d.hat);
  if (d.open) vNoise(bus, t, 0.12, 'highpass', 7500, d.open);
  if (d.rim) vNoise(bus, t, 0.02, 'bandpass', 1800, d.rim, 4);
  if (d.ride) vNoise(bus, t, 0.3, 'bandpass', 6400, d.ride, 4);
  if (d.tom) vTom5(bus, t, d.tom, 0.4);
  if (d.crash) vCrash(bus, t, d.crash);
  // transitions
  for (const x of SEGU) {
    if (x.k === 'build' && at(x.at)) vRiser(bus, t, 32 * beat - 0.05);
    if ((x.k === 'drop1' || x.k === 'drop2' || x.k === 'final') && at(x.at)) { vImpact5(bus, t, 0.6); vZap(bus, t, 0.05); }
    if ((x.k === 'drop2' || x.k === 'final') && at(x.at - 8)) vRiser(bus, t, 8 * beat - 0.05);
    if (at(x.at - 1) && x.k !== 'intro') vNoiseSwell(bus, t, beat, 0.12, 500, 9000);
  }
  // the tune between the taps
  const mel = MELU.get(i);
  if (mel && !TAPS.has(i)) { const dd = mel.dur * beat; if (drop) vHoover(bus, t, mel.m, dd, 0.035, null); else vTone(bus, t, mel.m, dd, 'sawtooth', 0.035, 3000, 0.003, send); }
  // intro: the tense synth and a ticking arpeggio over a sub drone
  if (k === 'intro') {
    if (ib === 0 && (s.ph.bars.length, true) && Math.round(lb) % 8 === 0) { vTense(bus, t, ch.map(m => m + 12), beat * 8, 0.012, lb / 32); vTone(bus, t, root - 12, beat * 8, 'sine', 0.12, null, 0.3); }
    if (f % 3 === 0 && lb >= 8) vTone(bus, t, [ch[0], ch[2], ch[1] + 12, ch[2]][(ib / 3) % 4] + 24, 0.06, 'square', 0.006 + lb * 0.0002, 2600, 0.002);
  }
  if (k === 'build') {
    if (ib === 0) { vTense(bus, t, ch.map(m => m + 12), beat * 4, 0.012 + lb * 0.0005, 0.6 + lb / 40); }
    if (f % 6 === 0) vReese(bus, t, root, beat * 0.45, 0.035, 300 + lb * 40, 4, 600);
  }
  // drops: reese bass on the eighths, hoover stabs, a chip arpeggio, pads
  if (drop) {
    const sev = k === 'drop2' && lb < 28;
    if (sev ? ib % 6 === 0 : f % 6 === 0) vReese(bus, t, root + (f === 6 && !sev ? 12 : 0), beat * 0.45, 0.04, 700 + (lb % 8) * 120, 6, 900);
    if (sev ? ib === 18 || ib === 33 : (f === 6 && beatN % 2 === 1)) vHoover(bus, t, ch[0] + 12, beat * 0.4, 0.022, null);
    if (f % 3 === 0) vChip5(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][(Math.round(lb * 4)) % 4] + 24, 0.04, k === 'final' ? 0.008 : 0.006);
    if (ib === 0) ch.forEach(m => vStr5(bus, t, m + 12, beat * bl, 0.008, null));
    if (k === 'final' && ib === 0 && barOfU(s, lb).bar % 2 === 0) vChoir5(bus, t, ch, beat * 7.8, 0.02, 'a', send);
    if (k === 'drop2' && lb >= 28 && Math.round(lb * SUBU) % 16 === 0) ch.forEach(m => vBrass5(bus, t, m + 12, beat * 1.2, 0.016, null));   // the triplets, on brass
  }
  // break: dead stop, then a pad and a piano, and a roll back in
  if (k === 'break' && lb >= 4) {
    if (ib === 0) { ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, 0.014, send)); vTone(bus, t, root, beat * 3.9, 'sine', 0.1, null, 0.05); }
    if (f % 6 === 0) vPiano5(bus, t, [ch[0], ch[1], ch[2], ch[1]][Math.round(lb * 2) % 4] + 24, beat * 0.8, 0.014, send);
  }
  if (k === 'outro') {
    if (lb < 12 && f % 6 === 0) vReese(bus, t, root, beat * 0.45, 0.04, 1200, 6, 900);
    if (lb < 12 && f === 6 && beatN % 2) vHoover(bus, t, ch[0] + 12, beat * 0.4, 0.024, null);
    if (at(s.at + 12)) { vImpact5(bus, t, 0.7); ch.forEach(m => vHoover(bus, t, m + 12, beat * 3.5, 0.02, send)); vChoir5(bus, t, ch, beat * 3.8, 0.024, 'a', send); vTone(bus, t, root - 12, beat * 4, 'sine', 0.16, null, 0.01); }
  }
}

const SKY_HUEU = [[0, 340], [32, 350], [64, 0], [128, 260], [160, 320], [220, 330], [221, 20], [288, 10], [ENDU, 0]];
const PLANET_HUEU = [[0, 345], [64, 5], [128, 265], [160, 320], [221, 20]];
const SECTIONSU = SEGU.map(s => ({ at: s.at, name: s.k, hue: 0, ph: 0 }));
const SONGU = {
  ver: 1, key: 6, sub: SUBU, drum: i => drumAtU(i), step: (bus, i, t) => playStepU(bus, i, t), melody: () => melodyU(),
  chordAt: bar => chordAtU(bar * 4).ch,
  voice: b => { const k = segU(b).k; return k === 'drop1' || k === 'drop2' || k === 'final' ? 'hooverU' : k === 'break' ? 'echoU' : 'plainU'; },
  voiceFn: voiceU,
  bd: { aurora: [0, 32], dust: [128, 160], streak: [32, 64], drop: [64, 128], dawn: [288, 320] }, spin: 1, dropHue: 0,
  sections: SECTIONSU, sky: SKY_HUEU, planet: PLANET_HUEU, hint: HINT_STAGE,
};
// for render-song.js (node render-song.js 7 out.wav ../drafts/ultimate/songU.js): the draft stands in as stage 7
const STAGE7 = STAGEU, SONG7 = SONGU;
