/* ---- Stage 5 draft: "뫼비우스루프" (MobiusLoop), D major -> E major, 152 BPM, eurobeat-flavoured synth pop ----
   Draft only: pasted into src/game.html when stage 5 is built. tools/render-song.js injects it to hear the song first.

   A real song form: intro, verse, pre-chorus, chorus, then a repeat sign (도돌이표) sends the whole verse-to-chorus
   back round for a second pass (same tune and taps, a fuller band), a 2nd ending into the bridge, a two-chord pivot,
   and the last chorus a whole step up (전조), where the screen turns over.
   The melody is written in full; the taps land on its strong notes, the band plays the notes in between. */

const NOTE5 = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const CH5 = { G: [55, 59, 62], A: [57, 61, 64], 'F#m': [54, 57, 61], Bm: [54, 59, 62], D: [54, 57, 62], Em: [55, 59, 64], C: [55, 60, 64], Gm: [55, 58, 62] };
const RT5 = { G: 43, A: 45, 'F#m': 42, Bm: 47, D: 38, Em: 40, C: 36, Gm: 43 };
// phrases: chords (one per bar), the melody [beat, note, length] and the taps, all counted from the phrase start
const PH5 = {
  intro: { chords: ['G', 'A', 'F#m', 'Bm'], taps: [8, 12],
    mel: [[8, 'D5', 0.5], [8.5, 'E5', 0.5], [9, 'F#5', 1], [10, 'A5', 1.5], [11.5, 'F#5', 0.5], [12, 'E5', 2], [14, 'C#5', 1], [15, 'A4', 1]] },
  verse: { chords: ['Bm', 'G', 'D', 'A', 'Bm', 'G', 'A', 'A'], taps: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28],
    mel: [[0, 'F#4', 0.5], [0.5, 'F#4', 0.5], [1, 'A4', 1], [2, 'B4', 1], [3, 'A4', 0.5], [3.5, 'F#4', 0.5],
      [4, 'G4', 0.5], [4.5, 'A4', 0.5], [5, 'B4', 1], [6, 'D5', 1], [7, 'B4', 1],
      [8, 'A4', 1.5], [9.5, 'F#4', 0.5], [10, 'A4', 1], [11, 'D5', 1],
      [12, 'C#5', 2], [14, 'E5', 1], [15, 'C#5', 1],
      [16, 'B4', 0.5], [16.5, 'B4', 0.5], [17, 'D5', 1], [18, 'E5', 1], [19, 'D5', 0.5], [19.5, 'B4', 0.5],
      [20, 'G4', 0.5], [20.5, 'B4', 0.5], [21, 'D5', 1], [22, 'G5', 1], [23, 'F#5', 1],
      [24, 'E5', 1.5], [25.5, 'D5', 0.5], [26, 'C#5', 1], [27, 'A4', 1],
      [28, 'E5', 3], [31, 'D5', 0.5], [31.5, 'E5', 0.5]] },
  pre: { chords: ['Em', 'F#m', 'G', 'A'], taps: [0, 2, 4, 6, 8, 10, 12, 14],
    mel: [[0, 'G4', 1], [1, 'B4', 1], [2, 'E5', 1.5], [3.5, 'D5', 0.5],
      [4, 'A4', 1], [5, 'C#5', 1], [6, 'F#5', 1.5], [7.5, 'E5', 0.5],
      [8, 'B4', 1], [9, 'D5', 1], [10, 'G5', 1], [11, 'F#5', 1],
      [12, 'E5', 1], [13, 'F#5', 1], [14, 'G5', 1], [15, 'A5', 1]] },
  chorus: { chords: ['G', 'A', 'F#m', 'Bm', 'G', 'A'], taps: [0, 2, 4, 5.5, 8, 10, 12, 14, 16, 18, 20, 21.5],
    mel: [[0, 'B4', 0.5], [0.5, 'D5', 0.5], [1, 'E5', 1], [2, 'F#5', 1.5], [3.5, 'E5', 0.5],
      [4, 'E5', 0.5], [4.5, 'F#5', 1], [5.5, 'A5', 1.5], [7, 'G5', 0.5], [7.5, 'F#5', 0.5],
      [8, 'F#5', 0.5], [8.5, 'E5', 0.5], [9, 'C#5', 1], [10, 'E5', 1.5], [11.5, 'F#5', 0.5],
      [12, 'D5', 2], [14, 'B4', 1], [15, 'C#5', 1],
      [16, 'B4', 0.5], [16.5, 'D5', 0.5], [17, 'E5', 1], [18, 'F#5', 1.5], [19.5, 'G5', 0.5],
      [20, 'F#5', 0.5], [20.5, 'A5', 1], [21.5, 'B5', 1.5], [23, 'A5', 1]] },
  end1: { chords: ['D', 'A'], taps: [0, 2, 4, 6],     // 1st ending: turns round, back to the verse
    mel: [[0, 'A5', 2], [2, 'F#5', 1], [3, 'E5', 1], [4, 'D5', 1], [5, 'C#5', 1], [6, 'E5', 1], [7, 'A4', 1]] },
  end2: { chords: ['D', 'A'], taps: [0, 2, 4, 6],     // 2nd ending: climbs out into the bridge
    mel: [[0, 'A5', 2], [2, 'B5', 1], [3, 'A5', 1], [4, 'F#5', 2], [6, 'E5', 1], [7, 'C#5', 1]] },
  bridge: { chords: ['Bm', 'A', 'G', 'Gm', 'Em', 'F#m', 'G', 'A'], taps: [0, 4, 8, 12, 16, 20, 24, 28, 30],
    mel: [[0, 'F#5', 3], [3, 'E5', 1], [4, 'E5', 2], [6, 'C#5', 2], [8, 'D5', 3], [11, 'B4', 1], [12, 'Bb4', 4],
      [16, 'B4', 2], [18, 'E5', 2], [20, 'C#5', 2], [22, 'F#5', 2], [24, 'G5', 2], [26, 'F#5', 2], [28, 'E5', 2], [30, 'A5', 2]] },
  pivot: { chords: ['C', 'D'], taps: [0, 2, 4, 6],    // bVI - bVII of the new key
    mel: [[0, 'E5', 1], [1, 'G5', 1], [2, 'C6', 1.5], [3.5, 'B5', 0.5], [4, 'A5', 1], [5, 'F#5', 0.5], [5.5, 'A5', 0.5], [6, 'A5', 1], [7, 'B5', 0.5]] },
  final: { chords: ['G', 'A', 'F#m', 'Bm', 'G', 'A', 'D', 'D'], taps: [0, 2, 4, 5.5, 8, 10, 12, 14, 16, 18, 20, 21.5, 24, 26, 28],
    mel: null },   // the chorus, plus a resolved ending (below)
  outro: { chords: ['G', 'A', 'D', 'D'], taps: [0, 4, 8],
    mel: [[0, 'A5', 2], [2, 'F#5', 2], [4, 'G5', 2], [6, 'E5', 2], [8, 'D5', 4]] },
};
PH5.final.mel = PH5.chorus.mel.concat([[24, 'A5', 2], [26, 'F#5', 1], [27, 'E5', 1], [28, 'D5', 3], [31, 'A4', 1]]);
// the song in order: [phrase, start beat, pass, transpose]. 96: the repeat sign sends the comet back to the verse.
const SEG5 = [['intro', 0, 1, 0], ['verse', 16, 1, 0], ['pre', 48, 1, 0], ['chorus', 64, 1, 0], ['end1', 88, 1, 0],
  ['verse', 96, 2, 0], ['pre', 128, 2, 0], ['chorus', 144, 2, 0], ['end2', 168, 2, 0],
  ['bridge', 176, 1, 0], ['pivot', 208, 1, 0], ['final', 216, 1, 2], ['outro', 248, 1, 2]]
  .map(([k, at, pass, tr]) => ({ k, at, pass, tr, len: PH5[k].chords.length * 4, ph: PH5[k] }));
const REPEAT5 = { from: 16, to: 96, len: 72 };   // beats 16-88 come round again at 96-168
const seg5 = b => { let s = SEG5[0]; for (const x of SEG5) if (b >= x.at) s = x; return s; };

const STAGE5 = {
  name: '뫼비우스루프', en: 'MobiusLoop', bpm: 152, endBeat: 264,
  world: { art: 'mobius', hue: 330, sky: ['#ffd9e8', '#d79ac8', '#4a2a6e'] },
  early: 0.21, late: 0.24,
  chart: SEG5.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {},
  gems: [],
};
(() => {   // styles for the draft layout: big planets for the bridge's four-beat taps, small ones before the pushed notes
  const ch = STAGE5.chart, st = STAGE5.styles = { big: [], small: [], flip: [], long: [] };
  ch.forEach((b, j) => {
    const gp = j ? b - ch[j - 1] : 9;
    if (gp >= 4) st.big.push(b);
    else if (gp === 1.5) st.small.push(b);
    else if (j % 3 === 1) st.flip.push(b);
  });
  st.long.push(174, 214);
  STAGE5.gems = [ch.find(b => b === 85.5), ch.find(b => b === 206), ch.find(b => b === 237.5)];
})();

// the chord and key at a beat: everything from the final chorus on is a whole step higher
const tr5 = b => seg5(b).tr;
function chordAt5(bar) { const b = bar * 4, s = seg5(b), name = s.ph.chords[clamp(Math.floor((b - s.at) / 4), 0, s.ph.chords.length - 1)]; return CH5[name].map(m => m + s.tr); }
function rootAt5(bar) { const b = bar * 4, s = seg5(b), name = s.ph.chords[clamp(Math.floor((b - s.at) / 4), 0, s.ph.chords.length - 1)]; return RT5[name] + s.tr; }
const KEYPC5 = b => [2, 4, 6, 7, 9, 11, 1].map(p => (p + tr5(b)) % 12);
// the whole tune, step -> {m, dur}: taps are played by the player's voice, the rest by the band
const MEL5 = (() => {
  const M = new Map();
  for (const s of SEG5) for (const [o, n, d] of s.ph.mel) M.set(Math.round((s.at + o) * 4), { m: NOTE5(n) + s.tr, dur: d });
  return M;
})();
function melody5() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => {
    const step = Math.round(b * 4), n = MEL5.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4;
    M.set(step, { m: n ? n.m : 74, dur: (n ? n.dur : Math.min(gap, 2)) * SBEAT });
  });
  return M;
}
const harm5 = (m, b) => { const pcs = KEYPC5(b); let h = m - 3; while (h > m - 5 && !pcs.includes(((h % 12) + 12) % 12)) h--; return h; };

// drums, shared with the screen effects
function drumAt5(i) {
  const b = i / 4, pos = i % 16, s = seg5(b), lb = b - s.at, bar = Math.floor(lb / 4), k = s.k, last = lb >= s.len - 4;
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, flip: 0, core: 0, open: 0, ride: 0, tom: 0, shaker: 0 };
  if (k === 'intro') {
    if (b >= 4 && pos % 2 === 0) o.hat = 0.025 + b * 0.001;
    if (b >= 8 && pos % 4 === 0) o.kick = 0.5;
    if (b >= 12 && b < 15.75) { const dens = b < 14 ? 2 : 1; if (i % dens === 0) o.snare = 0.04 + (b - 12) * 0.03; }
  } else if (k === 'verse') {
    if (pos === 0 || pos === 6 || pos === 8) o.kick = 0.68;
    if (pos === 4 || pos === 12) o.clap = 0.2;
    if (pos % 2 === 0) o.hat = pos % 4 === 2 ? 0.05 : 0.03;
    if (s.pass === 2 && pos % 2 === 1) o.shaker = 0.02;
    if (lb === 0) o.crash = s.pass === 2 ? 0.16 : 0.1;
    if (lb >= 30 && lb < 31.9 && i % 1 === 0 && pos >= 8) o.snare = 0.1 + (lb - 30) * 0.05;
  } else if (k === 'pre') {
    if (pos % 4 === 0) o.kick = 0.85;
    if (!last && (pos === 4 || pos === 12)) o.clap = 0.28;
    if (pos % 4 === 2) o.open = 0.05;
    if (last && lb < 15.75) { const dens = lb < 14 ? 2 : 1; if (i % dens === 0) o.snare = 0.08 + (lb - 12) * 0.035; }
  } else if (k === 'chorus' || k === 'final') {
    o.kick = pos % 4 === 0 ? 0.95 : 0; o.core = o.kick ? 1 : 0;
    if (pos === 4 || pos === 12) o.clap = 0.34;
    if (pos % 4 === 2) o.open = 0.07;
    o.hat = pos % 2 === 1 ? 0.02 : 0;
    if (s.pass === 2 || k === 'final') { if (pos % 4 === 0) o.ride = 0.03; if (pos % 2 === 1) o.hat = 0.03; }
    if (lb === 0 || lb === 16 || (k === 'final' && lb % 8 === 0)) o.crash = 0.22;
    if (k === 'final' && lb >= 30 && lb < 32 && pos % 2 === 0) o.tom = 1 + (pos >> 1);
  } else if (k === 'end1' || k === 'end2') {
    if (lb < 4) { o.kick = pos % 4 === 0 ? 0.9 : 0; if (pos === 4 || pos === 12) o.clap = 0.32; if (pos % 4 === 2) o.open = 0.06; }
    else if (lb < 7) { if (i % 1 === 0) o.tom = 1 + Math.floor((lb - 4) * 2); if (pos === 0 || pos === 6) o.kick = 0.8; }
    else if (k === 'end2') { if (pos % 2 === 0) o.snare = 0.2; }
  } else if (k === 'bridge') {
    if (pos === 0 || (lb >= 16 && pos === 10)) o.kick = 0.7;
    if (pos === 8) o.clap = 0.32;
    if (pos % 4 === 0) o.hat = 0.03;
    if (lb >= 16 && pos % 4 === 2) o.ride = 0.025;
    if (lb === 0) o.crash = 0.16;
  } else if (k === 'pivot') {
    if (lb < 7.5) { if (pos % 4 === 0) o.kick = 0.85; o.snare = 0.06 + lb * 0.03; if (pos % 4 === 0) o.tom = 1 + Math.floor(lb); }
  } else if (k === 'outro') {
    if (lb < 8 && pos % 4 === 0) o.kick = 0.85;
    if (lb < 8 && (pos === 4 || pos === 12)) o.clap = 0.3;
    if (lb < 8 && pos % 4 === 2) o.open = 0.05;
    if (lb === 8) { o.kick = 1; o.core = 1; o.crash = 0.28; }
  }
  return o;
}

/* ---- instruments: a pop kit with toms, a piano, a brassy lead, supersaw stabs, strings, plucked and octave basses, a glockenspiel ---- */
function vKick5(bus, t, v) {
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.09);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.34);
  vNoise(bus, t, 0.01, 'highpass', 4000, v * 0.12, 0.7);
}
function vSnare5(bus, t, v, send) {   // a snare with a hand clap on top
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(175, t + 0.07);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * 0.5, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.12);
  vNoise(bus, t, 0.17, 'bandpass', 1800, v * 0.8, 0.8);
  for (const d of [0, 0.011, 0.023]) vNoise(send || bus, t + d, 0.035 + (d ? 0 : 0.08), 'bandpass', 1250, v * 0.5, 2);
}
function vTom5(bus, t, k, v) {   // toms, higher to lower as k grows
  const f = [0, 240, 200, 170, 145, 125, 110, 95, 85][clamp(k, 1, 8)];
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.22);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.28);
}
function vPiano5(bus, t, m, dur, v, send) {
  const d = Math.min(1.6, dur);
  vTone(bus, t, m, d, 'triangle', v, null, 0.003, send);
  vTone(bus, t, m + 0.06, d * 0.8, 'triangle', v * 0.5, null, 0.003);
  vTone(bus, t, m + 12, d * 0.45, 'sine', v * 0.35, null, 0.003);
  vTone(bus, t, m + 19, d * 0.2, 'sine', v * 0.12, null, 0.003);
}
function vLead5(bus, t, m, dur, v, send) {   // a bright brassy lead: two detuned saws and a square an octave down through an opening filter, with vibrato on long notes
  const d = Math.max(0.12, dur), f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = 'lowpass'; f.Q.value = 2; f.frequency.setValueAtTime(600, t); f.frequency.exponentialRampToValueAtTime(4200, t + 0.03); f.frequency.exponentialRampToValueAtTime(1800, t + Math.min(d, 0.6));
  const vib = AC.createOscillator(), vg = AC.createGain(); vib.frequency.value = 5.6; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(mtof(m) * 0.006 * (d > 0.35 ? 1 : 0), t + Math.min(0.35, d)); vib.connect(vg);
  for (const [det, type, gain] of [[-0.08, 'sawtooth', 1], [0.08, 'sawtooth', 1], [-12, 'square', 0.35]]) {
    const o = AC.createOscillator(), og = AC.createGain(); o.type = type; o.frequency.value = mtof(m + det); vg.connect(o.frequency); og.gain.value = gain;
    o.connect(og); og.connect(f); o.start(t); o.stop(t + d + 0.08);
  }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.setValueAtTime(v * 0.85, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.06);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
  vib.start(t); vib.stop(t + d + 0.08);
}
function vStab5(bus, t, m, v) {   // a supersaw chord stab, one note of it
  for (const det of [-0.14, 0, 0.14]) vTone(bus, t, m + det, 0.14, 'sawtooth', v, 3600, 0.003);
}
function vStr5(bus, t, m, dur, v, send) {   // strings: a slow detuned-saw section
  const g = AC.createGain(), f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2000;
  for (const det of [-0.07, 0.07]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + det); o.connect(f); o.start(t); o.stop(t + dur + 0.1); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + Math.min(0.5, dur * 0.4)); g.gain.setValueAtTime(v, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
}
function vPluck5(bus, t, m, dur, v) {   // a plucked funk bass
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'square'; o.frequency.value = mtof(m);
  f.type = 'lowpass'; f.Q.value = 4; f.frequency.setValueAtTime(2200, t); f.frequency.exponentialRampToValueAtTime(260, t + 0.14);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.02);
  vTone(bus, t, m, dur, 'sine', v * 0.8, null, 0.004);
}
function vOct5(bus, t, m, v) {   // the eurobeat octave bass, one eighth note
  vTone(bus, t, m, 0.17, 'sawtooth', v, 1300, 0.004);
  vTone(bus, t, m, 0.17, 'sine', v * 0.9, null, 0.004);
}
function vGlock5(bus, t, m, v, send) {
  vTone(bus, t, m, 0.9, 'sine', v, null, 0.002, send);
  vTone(bus, t, m + 24, 0.25, 'sine', v * 0.25, null, 0.002);
}
function vRewind5(bus, t, dur) {   // the repeat sign: a tape spun back
  const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 3; f.frequency.value = 1800;
  const n = 10; for (let k = 0; k <= n; k++) o.frequency.setValueAtTime(k % 2 ? 300 + k * 60 : 1400 - k * 40, t + dur * k / n);
  for (let k = 0; k < n; k++) o.frequency.linearRampToValueAtTime(k % 2 ? 1400 - k * 40 : 300 + k * 60, t + dur * (k + 0.9) / n);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + dur * 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.02);
  vNoiseSwell(bus, t, dur, 0.06, 6000, 500);
}
function vImpact5(bus, t, v) { vDrop(bus, t, 110, 32, 1.1, v); vNoise(bus, t, 0.9, 'lowpass', 500, v * 0.3, 0.7); }

function vChip5(bus, t, m, dur, v) { vTone(bus, t, m, dur, 'square', v, 5000, 0.002); }   // a chiptune pulse for sparkle arpeggios
function vBrass5(bus, t, m, dur, v, send) {   // a brass section note: two saws that bloom open after a soft attack
  const f = AC.createBiquadFilter(), g = AC.createGain(), d = Math.max(0.15, dur);
  f.type = 'lowpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(380, t); f.frequency.exponentialRampToValueAtTime(2800, t + 0.07); f.frequency.exponentialRampToValueAtTime(1300, t + d);
  for (const det of [-0.1, 0.1]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + det); o.connect(f); o.start(t); o.stop(t + d + 0.08); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.035); g.gain.setValueAtTime(v * 0.8, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.06);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
}
function vPizz5(bus, t, m, v, send) { vTone(bus, t, m, 0.2, 'triangle', v, 2400, 0.002, send); vTone(bus, t, m + 12, 0.08, 'sine', v * 0.3, null, 0.002); }
function vChoir5(bus, t, ch, dur, v, vowel, send) { ch.forEach((m, j) => vVox(bus, t, m + 12, dur, v, j % 2 ? 'o' : vowel, send)); }
// the countermelody of the second chorus and the last one: a real second line, high above the tune
const CM5 = [[0, 'D6', 2], [2, 'B5', 2], [4, 'C#6', 2], [6, 'E6', 2], [8, 'C#6', 2], [10, 'A5', 2], [12, 'B5', 3], [15, 'C#6', 1],
  [16, 'D6', 2], [18, 'B5', 2], [20, 'C#6', 2], [22, 'E6', 2], [24, 'F#6', 4], [28, 'C#6', 4]];
const CMSTEP5 = new Map(CM5.map(([o, n, d]) => [Math.round(o * 4), { m: NOTE5(n), dur: d }]));

function voice5(t, m, dur, v, b) {
  const bus = mus.voice || mus.bus, d = Math.min(1.2, dur);
  vLead5(bus, t, m, d, v === 'leadSoft' ? 0.045 : 0.06, v === 'leadEcho' ? mus.send : null);
  if (v === 'leadBig') { vLead5(bus, t, harm5(m, b), d, 0.028, null); vLead5(bus, t, m + 12, d, 0.02, null); }
}

function playStep5(bus, i, t) {
  const b = i / 4, bar = Math.floor(b / 4), pos = i % 16, end = SB.def.endBeat;
  if (b >= end) return;
  const s = seg5(b), k = s.k, lb = b - s.at, lbar = Math.floor(lb / 4), last = lb >= s.len - 4;
  const ch = chordAt5(bar), root = rootAt5(bar), d = drumAt5(i), send = mus.send, r = mus.rate, beat = SBEAT / r, st = STEP / r;
  const full = s.pass === 2 || k === 'final';
  // drums
  if (d.kick) vKick5(bus, t, d.kick);
  if (d.clap) vSnare5(bus, t, d.clap, k === 'bridge' ? send : null);
  if (d.snare) vNoise(bus, t, 0.07, 'bandpass', 1900 + lb * 20, d.snare, 1.1);
  if (d.hat) vNoise(bus, t, 0.03, 'highpass', 9000, d.hat);
  if (d.shaker) vNoise(bus, t, 0.05, 'bandpass', 7000, d.shaker, 2);
  if (d.open) vNoise(bus, t, 0.2, 'highpass', 7200, d.open);
  if (d.ride) vNoise(bus, t, 0.4, 'bandpass', 6200, d.ride, 4);
  if (d.tom) vTom5(bus, t, d.tom, 0.45);
  if (d.crash) vCrash(bus, t, d.crash);
  // transitions: risers and reverse cymbals into each chorus, the tape rewind at the repeat sign, impacts on arrival
  if (i === 8 * 4 || i === 48 * 4 || i === 128 * 4) vRiser(bus, t, (i === 8 * 4 ? 8 : 16) * beat - 0.05);
  if (i === 208 * 4) vRiser(bus, t, 7.5 * beat);
  if ([63, 143, 215].includes(b)) vNoiseSwell(bus, t, beat, 0.12, 500, 8000);
  if (b === 95) vRewind5(bus, t, beat);
  if (b === 64 || b === 144 || b === 216 || b === 256) vImpact5(bus, t, b === 216 ? 0.6 : 0.45);
  if (b === 216) [0, 4, 7, 12].forEach((x, n) => vTone(bus, t + n * 0.03, ch[0] + 24 + x, 0.6, 'triangle', 0.04, null, 0.004, send));
  // the tune between the taps, on the band's bus (the taps are the player's)
  const mel = MEL5.get(i);
  if (mel && !TAPS.has(i)) {
    const dd = mel.dur * beat;
    if (k === 'intro') vGlock5(bus, t, mel.m + 12, 0.05, send);
    else {
      vLead5(bus, t, mel.m, dd, k === 'bridge' ? 0.04 : 0.048, k === 'bridge' ? send : null);
      if (full && k !== 'bridge') { vLead5(bus, t, harm5(mel.m, b), dd, 0.022, null); if (k === 'final') vLead5(bus, t, mel.m + 12, dd, 0.016, null); }
    }
  }
  // chords
  if (k === 'intro' && pos % 2 === 0) vPiano5(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][(i >> 1) % 4] + 12, beat * 0.9, 0.035 + b * 0.0015, send);
  if (k === 'intro' && pos === 0) ch.forEach(m => vStr5(bus, t, m, beat * 4.1, 0.012, null));
  if (k === 'verse') {
    if (pos === 0) ch.forEach(m => vPiano5(bus, t, m + 12, beat * 1.4, 0.022, null));
    if (pos === 6 || pos === 10 || pos === 14) ch.forEach(m => vPiano5(bus, t, m + 12, beat * 0.45, 0.016, null));
    if (full && pos === 0) ch.forEach(m => vStr5(bus, t, m, beat * 4.1, 0.01, null));
  }
  if (k === 'pre') {
    if (pos === 0) ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, 0.014 + lbar * 0.003, send));
    const arp = [ch[0], ch[1], ch[2], ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[0] + 24, ch[2] + 12];
    vTone(bus, t, arp[i % 8] + 12, 0.09, 'square', 0.014, 900 + lb * 220, 0.003);
  }
  if (k === 'chorus' || k === 'final' || ((k === 'end1' || k === 'end2') && lb < 4)) {
    if (pos === 0) { ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, 0.011, null)); ch.forEach(m => vPiano5(bus, t, m + 12, beat * 2, 0.022, null)); }
    if (pos % 4 === 2) ch.forEach(m => vStab5(bus, t, m + 12, k === 'final' ? 0.015 : 0.011));
    if (k === 'final' && pos === 0) ch.forEach(m => vStr5(bus, t, m + 24, beat * 4.1, 0.008, send));   // the last chorus opens up an octave
    if (full && lbar % 4 === 3 && pos === 14) vVox(bus, t, ch[2] + 12, 0.16, 0.08, 'e', send);   // "hey!"
  }
  if (k === 'bridge') {
    if (pos === 0) ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.2, 0.013, send));
    if (pos % 2 === 0) vPiano5(bus, t, [ch[0], ch[1], ch[2], ch[1]][(i >> 1) % 4] + (lb >= 16 ? 12 : 0), beat, 0.018, send);
  }
  if (k === 'pivot' && pos % 4 === 0 && lb < 7.5) ch.forEach(m => vStab5(bus, t, m + 12, 0.016 + lb * 0.002));
  if (k === 'outro') {
    if (lb < 8 && pos % 4 === 2) ch.forEach(m => vStab5(bus, t, m + 12, 0.01));
    if (lb >= 8 && pos === 0 && b < end - 4) ch.forEach(m => vStr5(bus, t, m + 12, beat * 8, 0.02, send));
    if (lb >= 8 && pos % 2 === 0 && b < end - 2) vGlock5(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][(i >> 1) % 4] + 24, 0.03, send);
    if (lb < 8 && pos === 0) ch.forEach(m => vPiano5(bus, t, m + 12, beat * 2, 0.022, null));
  }
  // bass
  if (k === 'intro' && b >= 8 && pos === 0) vTone(bus, t, root, beat * 3.8, 'sine', 0.14, null, 0.02);
  if (k === 'verse') { const pat = { 0: 0, 3: 0, 6: 12, 8: 0, 11: 0, 14: 12 }; if (pat[pos] != null) vPluck5(bus, t, root + pat[pos], pos % 8 === 0 ? 0.3 : 0.18, 0.065); }
  if (k === 'pre' && pos % 2 === 0) vOct5(bus, t, root, 0.06);
  if ((k === 'chorus' || k === 'final' || ((k === 'end1' || k === 'end2') && lb < 4) || (k === 'outro' && lb < 8)) && pos % 2 === 0) vOct5(bus, t, root + (pos % 4 === 2 ? 12 : 0), 0.075);
  if ((k === 'end1' || k === 'end2') && lb >= 4 && pos === 0) vTone(bus, t, root, beat * 3, 'sine', 0.13, null, 0.01);
  if (k === 'bridge' && pos === 0) vTone(bus, t, root, beat * 3.9, 'sine', 0.1, null, 0.03);
  if (k === 'bridge' && lb >= 16 && pos === 8) vPluck5(bus, t, root + 12, beat * 1.5, 0.06);
  if (k === 'pivot' && pos % 2 === 0 && lb < 7.5) vOct5(bus, t, root + (pos % 4 === 2 ? 12 : 0), 0.075);
  if (k === 'outro' && lb === 8) vTone(bus, t, root, beat * 8, 'sine', 0.15, null, 0.01);
  if (b >= 144) lateColours5(bus, i, t, s, lb, ch, root, beat, send);
}
// From the second chorus on the band keeps adding colours: a countermelody on glockenspiel (and brass in the last
// chorus), a chiptune arpeggio, pumping strings, brass answers and a wordless choir. The bridge is left bare.
function lateColours5(bus, i, t, s, lb, ch, root, beat, send) {
  const k = s.k, pos = i % 16, lbar = Math.floor(lb / 4), fin = k === 'final';
  const arp = [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[0] + 12, ch[2] + 12];
  if (k === 'chorus' || k === 'final' || k === 'end2') {
    const cm = CMSTEP5.get(Math.round((k === 'end2' ? lb + 24 : lb) * 4));
    if (cm) { vGlock5(bus, t, cm.m + s.tr, 0.03, send); if (fin) vBrass5(bus, t, cm.m + s.tr - 12, cm.dur * beat, 0.022, null); }
  }
  if (k === 'chorus' || k === 'final') {
    if (fin || pos % 2 === 0) vChip5(bus, t, arp[(fin ? i : i >> 1) % 8] + 24, 0.07, fin ? 0.009 : 0.008);
    if (pos % 4 === 0) ch.forEach(m => vStr5(bus, t + 0.05, m, beat * 0.9, 0.008, null));   // strings that breathe with the kick
    if (lbar % 2 === 1 && (pos === 12 || pos === 14)) ch.forEach(m => vBrass5(bus, t, m + 12, 0.18, 0.016, null));
    if (fin && pos === 0 && lbar % 2 === 0) vChoir5(bus, t, ch, beat * 7.8, 0.022, 'a', send);
    if (fin && lb >= 14 && lb < 16 && pos % 2 === 0) vNoise(bus, t, 0.05, 'bandpass', 1300, 0.08 + (lb - 14) * 0.05, 2);
  }
  if (k === 'end2') {
    if (lb < 4 && pos % 4 === 0) ch.forEach(m => vBrass5(bus, t, m + 12 + (pos >> 2 === 3 ? 2 : 0), beat * 0.8, 0.018, null));
    if (lb >= 4 && pos === 0) vChoir5(bus, t, ch, beat * 4, 0.025, 'a', send);
  }
  // the bridge stays as it was: the quiet breath before the last climb
  if (k === 'pivot') {
    if (pos === 0) vChoir5(bus, t, ch, beat * 4, 0.02 + lbar * 0.012, 'a', send);
    if ((pos === 6 || pos === 12) && lb < 7.5) ch.forEach(m => vBrass5(bus, t, m + 12, 0.2, 0.018, null));
    if (lb < 7.5) vChip5(bus, t, arp[i % 8] + 12 + Math.floor(lb) * 2, 0.06, 0.006 + lb * 0.0012);
  }
  if (k === 'outro') {
    if (lb < 8) { vChip5(bus, t, arp[i % 8] + 24, 0.07, 0.008); if (pos === 0) vChoir5(bus, t, ch, beat * 4, 0.022, 'a', send); }
    if (lb === 8) { ch.forEach(m => vBrass5(bus, t, m + 12, beat * 2.5, 0.026, send)); vChoir5(bus, t, ch, beat * 7, 0.025, 'a', send); }
  }
}

const SONG5 = {
  key: 2, drum: i => drumAt5(i), step: (bus, i, t) => playStep5(bus, i, t), melody: () => melody5(), chordAt: bar => chordAt5(bar),
  voice: b => { const s = seg5(b); return s.k === 'intro' ? 'leadSoft' : s.k === 'bridge' ? 'leadEcho' : (s.pass === 2 && (s.k === 'chorus' || s.k === 'end2')) || s.k === 'final' || s.k === 'outro' ? 'leadBig' : 'lead'; },
  voiceFn: voice5,
};
