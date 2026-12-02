/* ---- Stage 7 draft: "사일런트" (working title), G minor, 128 BPM ----
   Minimal techno with rests. In a rest the whole band stops dead and only the player's own notes sound (with an
   echo, so the silence rings); in the game the guide will vanish too, and the beat has to be counted inside.
   A reverse swell warns a beat before each rest; a crash brings the band back. The rests start short (half a bar,
   one bar), and the build ends in two whole bars of silence before the drop. */
const NOTE7 = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const CH7 = { Gm: [55, 58, 62], Eb: [55, 58, 63], Cm: [55, 60, 63], D: [54, 57, 62], Bb: [53, 58, 62], F: [53, 57, 60] };
const RT7 = { Gm: 43, Eb: 39, Cm: 36, D: 38, Bb: 34, F: 41 };
// phrases (4/4): chords one per bar, melody [beat, note, length], taps, and rests [start, length], from the phrase start
const PH7 = {
  intro: { chords: ['Gm', 'Gm', 'Gm', 'Gm'], taps: [8, 12], rests: [],
    mel: [[8, 'D5', 2], [10, 'Bb4', 2], [12, 'G5', 2], [14, 'F5', 2]] },
  pulse: { chords: ['Gm', 'Gm', 'Eb', 'Eb', 'Cm', 'Cm', 'D', 'D'], taps: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30], rests: [[28, 4]],
    mel: [[0, 'G4', 1.5], [1.5, 'Bb4', 0.5], [2, 'D5', 2], [4, 'C5', 1.5], [5.5, 'Bb4', 0.5], [6, 'A4', 2],
      [8, 'G4', 1.5], [9.5, 'Bb4', 0.5], [10, 'Eb5', 2], [12, 'D5', 1.5], [13.5, 'C5', 0.5], [14, 'Bb4', 2],
      [16, 'C5', 1.5], [17.5, 'Eb5', 0.5], [18, 'G5', 2], [20, 'F5', 1.5], [21.5, 'Eb5', 0.5], [22, 'D5', 2],
      [24, 'F#4', 1.5], [25.5, 'A4', 0.5], [26, 'D5', 2], [28, 'C5', 2], [30, 'A4', 2]] },
  groove: { chords: ['Gm', 'Eb', 'Cm', 'D', 'Gm', 'Eb', 'Cm', 'D'], taps: [0, 2, 4, 5.5, 8, 10, 12, 14, 16, 18, 20, 21.5, 24, 26, 28, 30], rests: [[12, 2], [28, 4]],
    mel: [[0, 'D5', 1], [1, 'Bb4', 1], [2, 'G4', 1.5], [3.5, 'Bb4', 0.5], [4, 'Eb5', 1.5], [5.5, 'D5', 1.5], [7, 'Bb4', 1],
      [8, 'C5', 1], [9, 'Eb5', 1], [10, 'G5', 2], [12, 'F#5', 2], [14, 'D5', 2],
      [16, 'D5', 1], [17, 'Bb4', 1], [18, 'G4', 1.5], [19.5, 'Bb4', 0.5], [20, 'Eb5', 1.5], [21.5, 'G5', 1.5], [23, 'F5', 1],
      [24, 'Eb5', 1], [25, 'D5', 1], [26, 'C5', 2], [28, 'A4', 2], [30, 'D5', 2]] },
  breakdown: { chords: ['Eb', 'Bb', 'Cm', 'Gm', 'Eb', 'Bb', 'Cm', 'D'], taps: [0, 4, 8, 12, 16, 20, 24, 28], rests: [],
    mel: [[0, 'G5', 3], [3, 'F5', 1], [4, 'D5', 4], [8, 'Eb5', 3], [11, 'D5', 1], [12, 'Bb4', 4],
      [16, 'G5', 2], [18, 'Bb5', 2], [20, 'F5', 4], [24, 'G5', 2], [26, 'Eb5', 2], [28, 'F#5', 3], [31, 'A5', 1]] },
  build: { chords: ['Cm', 'Cm', 'D', 'D'], taps: [0, 2, 4, 6, 8, 10, 12, 13, 14, 15], rests: [],
    mel: [[0, 'G4', 2], [2, 'A4', 2], [4, 'Bb4', 2], [6, 'C5', 2], [8, 'D5', 2], [10, 'Eb5', 2], [12, 'D5', 1], [13, 'F#5', 1], [14, 'A5', 1], [15, 'D6', 1]] },
  // two bars of nothing: only the player's notes
  silence: { chords: ['D', 'D'], taps: [0, 2, 4, 6], rests: [[0, 8]],
    mel: [[0, 'G5', 2], [2, 'F#5', 2], [4, 'D5', 2], [6, 'A4', 2]] },
  // the drop: the only hard rhythm (pushed notes, one-beat runs), and short stutter rests
  drop: { chords: ['Gm', 'Eb', 'Cm', 'D', 'Gm', 'Eb', 'Cm', 'D'], taps: [0, 2, 4, 5.5, 7, 8, 10, 12, 14, 16, 18, 20, 21.5, 23, 24, 26, 28, 29, 30, 31], rests: [[14, 2], [28, 4]],
    mel: null },
  final: { chords: ['Gm', 'Eb', 'Bb', 'F', 'Gm', 'Eb', 'Cm', 'D'], taps: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30], rests: [[12, 4], [28, 4]],
    mel: [[0, 'G5', 1.5], [1.5, 'F5', 0.5], [2, 'D5', 2], [4, 'Eb5', 1.5], [5.5, 'F5', 0.5], [6, 'G5', 2],
      [8, 'F5', 1.5], [9.5, 'D5', 0.5], [10, 'Bb4', 2], [12, 'C5', 2], [14, 'A4', 2],
      [16, 'Bb4', 1.5], [17.5, 'D5', 0.5], [18, 'G5', 2], [20, 'G5', 1.5], [21.5, 'Bb5', 0.5], [22, 'A5', 2],
      [24, 'G5', 1.5], [25.5, 'Eb5', 0.5], [26, 'C5', 2], [28, 'D5', 2], [30, 'F#5', 2]] },
  outro: { chords: ['Gm', 'Gm', 'Eb', 'Eb', 'Gm', 'Gm'], taps: [0, 4, 8, 16], rests: [[12, 4]],
    mel: [[0, 'G5', 4], [4, 'D5', 4], [8, 'Eb5', 4], [12, 'D5', 4], [16, 'G4', 8]] },
};
PH7.drop.mel = PH7.groove.mel.filter(([o]) => o < 28).concat([[28, 'A4', 1], [29, 'C5', 1], [30, 'D5', 1], [31, 'F#5', 1]]);
const SEG7 = (() => {
  const order = ['intro', 'pulse', 'groove', 'breakdown', 'build', 'silence', 'drop', 'final', 'outro'];
  let at = 0; return order.map(k => { const ph = PH7[k], len = ph.chords.length * 4, s = { k, at, len, ph }; at += len; return s; });
})();
const END7 = SEG7[SEG7.length - 1].at + SEG7[SEG7.length - 1].len;
const seg7 = b => { let s = SEG7[0]; for (const x of SEG7) if (b >= x.at) s = x; return s; };
const RESTS7 = SEG7.flatMap(s => s.ph.rests.map(([o, l]) => [s.at + o, s.at + o + l]));
const restAt7 = b => RESTS7.some(([a, z]) => b >= a && b < z);
const chordAt7 = b => { const s = seg7(b), name = s.ph.chords[Math.min(s.ph.chords.length - 1, Math.floor((b - s.at) / 4))]; return { ch: CH7[name], root: RT7[name] }; };

const STAGE7 = {
  name: T('사일런트'), en: 'Silent', bpm: 128, endBeat: END7,
  world: { art: 'waltz', hue: 200, sky: ['#d8e4f0', '#8a9cc0', '#1e2440'] },
  early: 0.2, late: 0.23,
  chart: SEG7.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {}, gems: [],
};

/* ---- the band ---- */
const MEL7 = (() => { const M = new Map(); for (const s of SEG7) for (const [o, n, d] of s.ph.mel) M.set(Math.round((s.at + o) * 4), { m: NOTE7(n), dur: d }); return M; })();
function melody7() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => { const step = Math.round(b * 4), n = MEL7.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 67, dur: (n ? n.dur : Math.min(gap, 2)) * SBEAT }); });
  return M;
}
function drumAt7(i) {
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, core: 0, open: 0, ride: 0 };
  const b = i / 4, s = seg7(b), lb = b - s.at, k = s.k, pos = i % 16;
  if (restAt7(b)) return o;
  const back = RESTS7.some(([, z]) => z === b);   // the first step after a rest
  if (k === 'intro') {
    if (b >= 4 && pos % 4 === 2) o.hat = 0.02 + b * 0.0015;
    if (b >= 8 && pos % 4 === 0) o.kick = 0.6;
  } else if (k === 'pulse' || k === 'groove' || k === 'drop' || k === 'final') {
    const big = k === 'drop' || k === 'final';
    if (pos % 4 === 0) { o.kick = big ? 1 : 0.85; o.core = big ? 1 : 0; }
    if (pos % 4 === 2) o.open = big ? 0.06 : 0.045;
    if (k !== 'pulse' && (pos === 4 || pos === 12)) o.clap = big ? 0.32 : 0.26;
    if (k !== 'pulse' || lb >= 16) o.hat = pos % 2 ? 0.022 : 0.012;
    if ((k === 'groove' || big) && (pos === 3 || pos === 11 || pos === 14)) o.rim = 0.12;
    if (big && pos % 4 === 0) o.ride = 0.02;
    if (lb === 0 || back) o.crash = big ? 0.24 : 0.16;
  } else if (k === 'breakdown') {
    if (lb >= 16 && pos % 8 === 0) o.kick = 0.45;
    if (pos % 4 === 2 && lb >= 8) o.hat = 0.012;
    if (lb === 0) o.crash = 0.14;
  } else if (k === 'build') {
    if (pos % 4 === 0) o.kick = 0.8;
    const dens = lb < 8 ? 4 : lb < 12 ? 2 : 1; if (i % dens === 0) o.snare = 0.05 + lb * 0.012;
    if (pos % 4 === 2) o.open = 0.04;
  } else if (k === 'outro') {
    if (lb < 12 && pos % 4 === 0) o.kick = 0.75 - lb * 0.03;
    if (lb < 12 && pos % 4 === 2) o.open = 0.035;
    if (lb < 12 && pos % 2 === 1) o.hat = 0.012;
    if (back) o.crash = 0.18;
  }
  return o;
}

/* instruments: a deep techno kick, a rolling bass, a dub chord stab with echo, an acid line, pads and the stage-5
   piano and glockenspiel; the player plays a glassy FM bell that rings out into the rests */
function vKick7(bus, t, v) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.47);
  vNoise(bus, t, 0.008, 'highpass', 3000, v * 0.1, 0.7);
}
function vRim7(bus, t, v) { vTone(bus, t, 83, 0.04, 'square', v * 0.2, 2500, 0.001); vNoise(bus, t, 0.02, 'bandpass', 1800, v, 4); }
function vBass7(bus, t, m, dur, v) {   // a short rolling bass note: saw through a low filter that blips open
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(m);
  f.type = 'lowpass'; f.Q.value = 3; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(180, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.02);
  vTone(bus, t, m - 12, dur, 'sine', v * 0.9, null, 0.005);
}
function vDub7(bus, t, ch, v, send) {   // a dub techno chord stab: filtered saws, sent into the echo
  const f = AC.createBiquadFilter(), g = AC.createGain(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.4;
  ch.forEach(m => { for (const det of [-0.1, 0.1]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + 12 + det); o.connect(f); o.start(t); o.stop(t + 0.25); } });
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
}
function vAcid7(bus, t, m, dur, v, cut, acc) {   // a 303-style line: saw through a resonant filter that snaps shut
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(m);
  f.type = 'lowpass'; f.Q.value = 14; f.frequency.setValueAtTime(cut * (acc ? 2.2 : 1), t); f.frequency.exponentialRampToValueAtTime(Math.max(120, cut * 0.25), t + dur * 0.9);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * (acc ? 1.4 : 1), t + 0.004); g.gain.setValueAtTime(v, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.02);
}
function vPad7(bus, t, ch, dur, v, send) { ch.forEach(m => vStr5(bus, t, m + 12, dur, v, send)); }

function voice7(t, m, dur, v, b) {
  const bus = mus.voice || mus.bus, d = Math.min(1.4, dur), rest = restAt7(b);
  vFM(bus, t, m, Math.max(0.5, d), rest ? 0.11 : 0.085, 3.5, 1.4, mus.send);   // a glass bell, into the echo
  vTone(bus, t, m, d * 0.8, 'sine', rest ? 0.07 : 0.05, null, 0.003);
  if (v === 'big7') vTone(bus, t, m + 12, d * 0.4, 'sine', 0.025, null, 0.003);
}

function playStep7(bus, i, t) {
  const b = i / 4, end = SB.def.endBeat;
  if (b >= end) return;
  const s = seg7(b), k = s.k, lb = b - s.at, pos = i % 16, bar = Math.floor(lb / 4);
  const { ch, root } = chordAt7(b), send = mus.send, r = mus.rate, beat = SBEAT / r;
  // a rest is coming: a reverse swell that stops dead on the rest
  for (const [a] of RESTS7) if (b === a - 1) vNoiseSwell(bus, t, beat, a === 128 ? 0.14 : 0.1, 600, 9000);
  if (b === 112) vRiser(bus, t, 16 * beat - 0.05);
  if (restAt7(b)) return;   // the band is silent; only the player's notes sound
  const d = drumAt7(i), big = k === 'drop' || k === 'final';
  if (d.kick) vKick7(bus, t, d.kick);
  if (d.core) vCore(bus, t, 0.5);
  if (d.clap) vSnare5(bus, t, d.clap, k === 'breakdown' ? send : null);
  if (d.snare) vNoise(bus, t, 0.06, 'bandpass', 2000 + lb * 40, d.snare, 1.1);
  if (d.hat) vNoise(bus, t, 0.025, 'highpass', 9500, d.hat);
  if (d.open) vNoise(bus, t, 0.16, 'highpass', 7500, d.open);
  if (d.rim) vRim7(bus, t, d.rim);
  if (d.ride) vNoise(bus, t, 0.35, 'bandpass', 6400, d.ride, 4);
  if (d.crash) vCrash(bus, t, d.crash);
  if (RESTS7.some(([, z]) => z === b) && big) vImpact5(bus, t, 0.35);
  if (b === 136) vImpact5(bus, t, 0.6);
  // the tune between the taps
  const mel = MEL7.get(i);
  if (mel && !TAPS.has(i)) {
    const dd = mel.dur * beat;
    if (k === 'breakdown') vPiano5(bus, t, mel.m, dd, 0.05, send);
    else if (k === 'intro' || k === 'outro') vGlock5(bus, t, mel.m, 0.04, send);
    else vFM(bus, t, mel.m, Math.max(0.3, dd), 0.05, 3.5, 1.2, send);
  }
  // bass: offbeat in the pulse, rolling sixteenths in the groove and the drop
  if (k === 'intro' && b >= 8 && pos % 4 === 2) vBass7(bus, t, root, beat * 0.4, 0.07);
  if (k === 'pulse' && pos % 4 === 2) vBass7(bus, t, root, beat * 0.45, 0.085);
  if ((k === 'groove' || big) && pos % 4 !== 0) vBass7(bus, t, root + (pos % 4 === 3 ? 12 : 0), beat * 0.22, big ? 0.085 : 0.075);
  if (k === 'build' && pos % 2 === 0) vBass7(bus, t, root + (lb >= 8 && pos % 4 === 2 ? 12 : 0), beat * 0.2, 0.07);
  if (k === 'outro' && lb < 12 && pos % 4 === 2) vBass7(bus, t, root, beat * 0.4, 0.07 - lb * 0.004);
  // dub stabs with echo
  if ((k === 'pulse' && lb >= 8) || k === 'groove' || big) { if (pos === 6 || pos === 14 || (big && pos === 10)) vDub7(bus, t, ch, big ? 0.03 : 0.024, send); }
  // the acid line: the groove's second half and the drops, opening up bar by bar
  if ((k === 'groove' && lb >= 16) || big) {
    const pat = [0, 0, 12, 0, 3, 0, 12, 7, 0, 0, 10, 0, 3, 12, 0, 7], cut = 500 + (bar % 4) * 350 + (big ? 600 : 0);
    if (pos % 4 !== 0 || pos === 8) vAcid7(bus, t, root + 12 + pat[pos], beat * 0.24, big ? 0.03 : 0.025, cut, pos === 6 || pos === 14);
  }
  // pads and piano
  if (k === 'intro' && pos === 0) vPad7(bus, t, ch, beat * 4.1, 0.007 + b * 0.0005, send);
  if (k === 'breakdown') {
    if (pos === 0) vPad7(bus, t, ch, beat * 4.1, 0.014, send);
    if (pos % 4 === 0) vPiano5(bus, t, [ch[0], ch[1], ch[2], ch[1]][(i >> 2) % 4] + 12, beat * 0.9, 0.018, send);
    if (lb >= 16 && pos % 2 === 0) vGlock5(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][(i >> 1) % 4] + 24, 0.012, send);
  }
  if (k === 'build' && pos === 0) vPad7(bus, t, ch, beat * 4.1, 0.01 + lb * 0.001, send);
  if (big && pos === 0 && bar % 2 === 0) vPad7(bus, t, ch, beat * 8, 0.008, send);
  if (k === 'final' && pos === 0) vChoir5(bus, t, ch, beat * 3.9, 0.016, 'a', send);
  if (big && pos % 2 === 0) vChip5(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][(i >> 1) % 4] + 24, 0.05, 0.006);
  if (k === 'outro' && pos === 0 && lb < 12) vPad7(bus, t, ch, beat * 4.1, 0.012, send);
  if (k === 'outro' && b === s.at + 16) { vPad7(bus, t, ch, beat * 8, 0.016, send); vTone(bus, t, root, beat * 8, 'sine', 0.13, null, 0.01); }
}

const SKY_HUE7 = [[0, 210], [16, 200], [48, 190], [80, 240], [112, 260], [128, 270], [136, 180], [168, 170], [200, 210], [END7, 215]];
const PLANET_HUE7 = [[0, 205], [16, 195], [80, 235], [136, 175], [200, 205]];
const SECTIONS7 = SEG7.map(s => ({ at: s.at, name: s.k, hue: 200, ph: 195 }));
const SONG7 = {
  ver: 1, key: 7, drum: i => drumAt7(i), step: (bus, i, t) => playStep7(bus, i, t), melody: () => melody7(),
  chordAt: bar => chordAt7(bar * 4).ch,
  voice: b => { const k = seg7(b).k; return k === 'drop' || k === 'final' ? 'big7' : 'bell7'; },
  voiceFn: voice7,
  bd: { aurora: [16, 48], dust: [80, 112], streak: [112, 128], drop: [136, 200], dawn: [200, 240] }, spin: 1, dropHue: 190,
  sections: SECTIONS7, sky: SKY_HUE7, planet: PLANET_HUE7, hint: HINT_STAGE,
};
