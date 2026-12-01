/* ---- Stage 6 draft: "트리플릿" (Triplet), F major, 140 BPM ----
   A waltz that turns into rock. The verses are in 3/4 (a music box, oom-pah-pah piano and pizzicato strings), the
   pre-chorus leans into a hemiola (two-beat notes across three-beat bars) and the chorus lands in 4/4 with a full kit.
   Half-note triplets (three notes across four beats) run through the choruses and the bridge, where the triple star
   lives; the last chorus adds three short quarter-note-triplet runs. The grid is 12 steps a beat (sub: 12), which
   holds both sixteenth notes (3 steps) and triplets (4 steps for an eighth triplet, 8 for a quarter, 16 for a half). */
const SUB6 = 12, T3 = 4 / 3, Q3 = 2 / 3;
const NOTE6 = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const CH6 = { F: [53, 57, 60], C: [55, 60, 64], C7: [55, 58, 64], Dm: [53, 57, 62], Am: [52, 57, 60], Bb: [53, 58, 62], Gm: [55, 58, 62], A: [52, 57, 61] };
const RT6 = { F: 41, C: 36, C7: 36, Dm: 38, Am: 45, Bb: 34, Gm: 43, A: 45 };
const tri = (b, n) => b + n * T3, q3 = (b, n) => b + n * Q3;   // half-note and quarter-note triplets from beat b
// phrases: meter (beats a bar), chords (one per bar), the melody [beat, note, length] and the taps, from the phrase start
const PH6 = {
  intro: { meter: 3, chords: ['F', 'F', 'C', 'C', 'F', 'Bb', 'C7', 'F'], taps: [12, 15, 18, 21],
    mel: [[0, 'C5', 1], [1, 'F5', 1], [2, 'A5', 1], [3, 'C6', 2], [5, 'A5', 1], [6, 'G5', 1], [7, 'A5', 0.5], [7.5, 'G5', 0.5], [8, 'F5', 1], [9, 'E5', 3],
      [12, 'C5', 1], [13, 'F5', 1], [14, 'A5', 1], [15, 'D6', 2], [17, 'C6', 1], [18, 'Bb5', 1], [19, 'A5', 1], [20, 'G5', 1], [21, 'F5', 3]] },
  verse: { meter: 3, chords: ['F', 'Am', 'Bb', 'F', 'Gm', 'C', 'F', 'F', 'Dm', 'Bb', 'Gm', 'C'], taps: [0, 3, 6, 9, 12, 15, 18, 21, 23, 24, 27, 30, 32, 33],
    mel: [[0, 'A4', 1.5], [1.5, 'Bb4', 0.5], [2, 'C5', 1], [3, 'E5', 2], [5, 'C5', 1], [6, 'D5', 1], [7, 'C5', 1], [8, 'Bb4', 1], [9, 'A4', 3],
      [12, 'G4', 1.5], [13.5, 'A4', 0.5], [14, 'Bb4', 1], [15, 'E5', 2], [17, 'D5', 1], [18, 'C5', 1], [19, 'A4', 1], [20, 'F4', 1], [21, 'C5', 2], [23, 'C5', 1],
      [24, 'F5', 2], [26, 'E5', 1], [27, 'D5', 1], [28, 'F5', 1], [29, 'D5', 1], [30, 'Bb4', 1], [31, 'D5', 1], [32, 'G5', 1], [33, 'E5', 2], [35, 'C5', 1]] },
  verse2: { meter: 3, chords: ['F', 'Am', 'Bb', 'F', 'Gm', 'C', 'F', 'C'], taps: [0, 3, 5, 6, 9, 12, 15, 17, 18, 21],
    mel: null },   // the first eight bars of the verse, a new turn at the end (below)
  // hemiola: the last four bars move in two-beat steps, so three bars of three feel like two bars of... three halves
  pre: { meter: 3, chords: ['Bb', 'C', 'Am', 'Dm', 'Gm', 'Gm', 'C', 'C7'], taps: [0, 3, 6, 9, 12, 14, 16, 18, 20, 22],
    mel: [[0, 'D5', 1], [1, 'F5', 1], [2, 'Bb5', 1], [3, 'G5', 2], [5, 'E5', 1], [6, 'E5', 1], [7, 'A5', 1], [8, 'C6', 1], [9, 'A5', 2], [11, 'F5', 1],
      [12, 'G4', 2], [14, 'Bb4', 2], [16, 'D5', 2], [18, 'E5', 2], [20, 'G5', 2], [22, 'Bb5', 2]] },
  chorus: { meter: 4, chords: ['F', 'C', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C'], taps: [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, tri(24, 0), tri(24, 1), tri(24, 2), 28],
    mel: [[0, 'A5', 1.5], [1.5, 'G5', 0.5], [2, 'F5', 1], [3, 'C5', 1], [4, 'E5', 1.5], [5.5, 'F5', 0.5], [6, 'G5', 2],
      [8, 'F5', 1.5], [9.5, 'E5', 0.5], [10, 'D5', 1], [11, 'A4', 1], [12, 'Bb4', 1], [13, 'D5', 1], [14, 'F5', 2],
      [16, 'A5', 1.5], [17.5, 'Bb5', 0.5], [18, 'C6', 2], [20, 'G5', 1.5], [21.5, 'A5', 0.5], [22, 'E5', 2],
      [tri(24, 0), 'F5', T3], [tri(24, 1), 'G5', T3], [tri(24, 2), 'A5', T3], [28, 'G5', 2], [30, 'E5', 1], [31, 'C5', 1]] },
  chorus2: { meter: 4, chords: ['F', 'C', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C'],
    taps: [0, 2, 4, 6, tri(8, 0), tri(8, 1), tri(8, 2), 12, 14, 16, 18, 20, 22, tri(24, 0), tri(24, 1), tri(24, 2), 28, 30],
    mel: null },   // the chorus, its third bar turned into a triplet (below)
  // the triple star: four quiet bars, then four bars of half-note triplets, three planets to every four beats
  bridge: { meter: 4, chords: ['Dm', 'Bb', 'F', 'C', 'Dm', 'Bb', 'Gm', 'C'],
    taps: [0, 4, 8, 12, ...[16, 20, 24, 28].flatMap(b => [tri(b, 0), tri(b, 1), tri(b, 2)])],
    mel: [[0, 'F5', 3], [3, 'E5', 1], [4, 'D5', 4], [8, 'C5', 3], [11, 'A4', 1], [12, 'G4', 4],
      [tri(16, 0), 'D5', T3], [tri(16, 1), 'F5', T3], [tri(16, 2), 'A5', T3], [tri(20, 0), 'D5', T3], [tri(20, 1), 'F5', T3], [tri(20, 2), 'Bb5', T3],
      [tri(24, 0), 'D5', T3], [tri(24, 1), 'G5', T3], [tri(24, 2), 'Bb5', T3], [tri(28, 0), 'E5', T3], [tri(28, 1), 'G5', T3], [tri(28, 2), 'C6', T3]] },
  // the last chorus: three quick quarter-note-triplet runs on the hook, the only hard rhythm in the song
  final: { meter: 4, chords: ['F', 'C', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C', 'F', 'F'],
    taps: [0, 2, 4, q3(6, 0), q3(6, 1), q3(6, 2), 8, 10, 12, 14, 16, 18, 20, q3(22, 0), q3(22, 1), q3(22, 2), tri(24, 0), tri(24, 1), tri(24, 2), 28, q3(30, 0), q3(30, 1), q3(30, 2), 32],
    mel: null },
  outro: { meter: 3, chords: ['F', 'Bb', 'C', 'F', 'F'], taps: [0, 3, 6, 9],
    mel: [[0, 'A5', 1], [1, 'C6', 1], [2, 'F6', 1], [3, 'E6', 2], [5, 'C6', 1], [6, 'D6', 1], [7, 'Bb5', 1], [8, 'G5', 1], [9, 'F5', 6]] },
};
PH6.verse2.mel = PH6.verse.mel.filter(([o]) => o < 18).concat([[18, 'C5', 1], [19, 'A4', 1], [20, 'C5', 1], [21, 'E5', 2], [23, 'G5', 1]]);
PH6.chorus2.mel = PH6.chorus.mel.filter(([o]) => o < 8 || o >= 12).concat([[tri(8, 0), 'F5', T3], [tri(8, 1), 'E5', T3], [tri(8, 2), 'D5', T3]]);
PH6.final.mel = PH6.chorus.mel.filter(([o]) => !(o >= 6 && o < 8) && !(o >= 20 && o < 24) && o < 28).concat([
  [q3(6, 0), 'G5', Q3], [q3(6, 1), 'F5', Q3], [q3(6, 2), 'E5', Q3],
  [20, 'G5', 1.5], [21.5, 'A5', 0.5], [q3(22, 0), 'G5', Q3], [q3(22, 1), 'F5', Q3], [q3(22, 2), 'E5', Q3],
  [28, 'G5', 2], [q3(30, 0), 'Bb5', Q3], [q3(30, 1), 'A5', Q3], [q3(30, 2), 'G5', Q3], [32, 'F5', 4], [36, 'C6', 4]]);
// the song in order: [phrase, start beat, pass]
const SEG6 = (() => {
  const order = [['intro', 1], ['verse', 1], ['pre', 1], ['chorus', 1], ['verse2', 2], ['pre', 2], ['chorus2', 2], ['bridge', 1], ['final', 1], ['outro', 1]];
  let at = 0; return order.map(([k, pass]) => { const ph = PH6[k], len = ph.chords.length * ph.meter, s = { k, at, pass, len, ph }; at += len; return s; });
})();
const END6 = SEG6[SEG6.length - 1].at + SEG6[SEG6.length - 1].len;
const seg6 = b => { let s = SEG6[0]; for (const x of SEG6) if (b >= x.at - 1e-6) s = x; return s; };
const chordAtBeat6 = b => { const s = seg6(b), name = s.ph.chords[Math.max(0, Math.min(s.ph.chords.length - 1, Math.floor((b - s.at + 1e-6) / s.ph.meter)))]; return { ch: CH6[name], root: RT6[name] }; };

// a diatonic third (or fourth) under a note, in F major: the harmony line of the choruses
const KEY6 = [5, 7, 9, 10, 0, 2, 4];
const harm6 = m => { let h = m - 3; while (h > m - 5 && !KEY6.includes(((h % 12) + 12) % 12)) h--; return h; };
const STAGE6 = {
  name: T('트리플릿'), en: 'Triplet', bpm: 140, endBeat: END6, sub: SUB6,
  world: { art: 'higher', hue: 40, sky: ['#ffe9c9', '#e0a98a', '#4a2a5e'] },
  early: 0.2, late: 0.23,
  chart: SEG6.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {}, gems: [],
  minTw: 0.12,
};

/* ---- the band ---- */
const MEL6 = (() => { const M = new Map(); for (const s of SEG6) for (const [o, n, d] of s.ph.mel) M.set(Math.round((s.at + o) * SUB6), { m: NOTE6(n), dur: d }); return M; })();
function melody6() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => { const step = Math.round(b * SUB6), n = MEL6.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 72, dur: (n ? n.dur : Math.min(gap, 2)) * SBEAT }); });
  return M;
}
// drums, shared with the screen effects. pos counts beats in the bar, f the fraction of the beat.
function drumAt6(i) {
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, core: 0, open: 0, ride: 0, tom: 0, brush: 0, tri: 0 };
  const b = i / SUB6, s = seg6(b), lb = b - s.at, k = s.k, mt = s.ph.meter, sb = Math.round(lb * SUB6), bar = Math.floor(sb / (mt * SUB6)),
    inBar = sb - bar * mt * SUB6, beat = Math.floor(inBar / SUB6), f = inBar % SUB6, last = lb >= s.len - mt;
  if (k === 'intro') {
    if (lb >= 12 && f === 0 && beat === 0) o.kick = 0.4;
    if (lb >= 12 && f === 0 && beat > 0) o.brush = 0.03;
  } else if (k === 'verse' || k === 'verse2') {
    if (f === 0 && beat === 0) o.kick = 0.55;
    if (f === 0 && beat > 0) o.brush = s.pass === 2 ? 0.05 : 0.04;
    if (s.pass === 2 && f === 6) o.hat = 0.018;
    if (f === 0 && beat === 0 && bar % 4 === 0) o.tri = 0.05;
    if (lb === 0) o.crash = s.pass === 2 ? 0.18 : 0.1;
  } else if (k === 'pre') {
    if (lb < 12) { if (f === 0 && beat === 0) o.kick = 0.7; if (f === 0 && beat > 0) o.clap = 0.14; if (f === 6) o.hat = 0.025; }
    else {   // the hemiola: the kit plays two-beat bars against the three-beat waltz
      const h = Math.round((lb - 12) * SUB6);
      if (h % (2 * SUB6) === 0) o.kick = 0.85;
      if (h % (2 * SUB6) === SUB6) o.clap = 0.22;
      if (h % 6 === 0) o.hat = 0.03;
      if (lb >= 20 && h % 3 === 0) o.snare = 0.05 + (lb - 20) * 0.06;
    }
  } else if (k === 'chorus' || k === 'chorus2' || k === 'final') {
    const fin = k === 'final';
    if (f === 0 && (beat === 0 || beat === 2)) { o.kick = 0.95; o.core = 1; }
    if (f === 6 && beat === 2) o.kick = 0.6;
    if (f === 0 && (beat === 1 || beat === 3)) o.clap = 0.34;
    if (f % 6 === 0) o.hat = f === 6 ? 0.04 : 0.025;
    if (s.pass === 2 || fin) { if (f === 0) o.ride = 0.025; }
    if (lb === 0 || lb === 16 || (fin && lb % 8 === 0 && lb < 32)) o.crash = 0.22;
    // the triplet bars: toms on the triplets under the comet's three planets
    const tr = s.ph.taps.filter(x => Math.abs(x * 3 - Math.round(x * 3)) < 1e-6 && Math.abs(x - Math.round(x)) > 1e-6);
    if (tr.some(x => Math.abs(x - lb) < 1e-6)) o.tom = 2 + (Math.round(lb * 3) % 3);
    if (fin && lb >= 32) { o.kick = 0; o.clap = 0; o.hat = 0; o.ride = 0; if (lb === 32) { o.kick = 1; o.core = 1; o.crash = 0.3; } }
    if (!fin && lb >= 30 && f % 3 === 0) o.snare = 0.06 + (lb - 30) * 0.05;
  } else if (k === 'bridge') {
    const t3 = Math.round(lb * SUB6) % 4 === 0;   // eighth-note triplets: the 12/8 shuffle
    if (lb < 16) { if (f === 0 && beat === 0) o.kick = 0.5; if (f === 0 && beat === 2) o.clap = 0.16; if (lb >= 8 && t3) o.hat = 0.015; }
    else { if (f === 0 && (beat === 0 || beat === 2)) o.kick = 0.8; if (f === 0 && (beat === 1 || beat === 3)) o.clap = 0.28; if (t3) o.hat = f === 0 ? 0.03 : 0.022;
      if (Math.round(lb * SUB6) % 16 === 0) o.tom = 2 + Math.round((lb - 16) * 0.75) % 3; if (lb >= 28 && t3) o.snare = 0.05 + (lb - 28) * 0.05; }
    if (lb === 16) o.crash = 0.2;
  } else if (k === 'outro') {
    if (lb === 0) { o.crash = 0.16; }
    if (lb < 9 && f === 0 && beat === 0) o.kick = 0.45;
    if (lb < 9 && f === 0 && beat > 0) o.brush = 0.03;
  }
  return o;
}

/* instruments: the stage-5 orchestra (piano, strings, glockenspiel, brass, choir, pizzicato, lead) and the kit,
   plus a music box, brushes, a triangle and a violin-like lead for the waltz */
function vBox6(bus, t, m, v, send) {   // a music box: a bright sine with a short metallic tine
  vTone(bus, t, m, 1.1, 'sine', v, null, 0.002, send);
  vTone(bus, t, m + 24, 0.18, 'sine', v * 0.3, null, 0.001);
  vTone(bus, t, m + 31.02, 0.08, 'sine', v * 0.12, null, 0.001);
}
function vBrush6(bus, t, v) { vNoise(bus, t, 0.12, 'bandpass', 4200, v, 0.6); }
function vTri6(bus, t, v) { vTone(bus, t, 100, 1.2, 'sine', v, null, 0.001); vTone(bus, t, 106.3, 0.9, 'sine', v * 0.5, null, 0.001); }
function vViolin6(bus, t, m, dur, v, send) {   // a bowed lead: a saw through a body filter, with vibrato that grows in
  const d = Math.max(0.15, dur), f = AC.createBiquadFilter(), f2 = AC.createBiquadFilter(), g = AC.createGain();
  f.type = 'lowpass'; f.frequency.value = 3200; f.Q.value = 0.8; f2.type = 'peaking'; f2.frequency.value = 1200; f2.gain.value = 5; f2.Q.value = 1.2;
  const vib = AC.createOscillator(), vg = AC.createGain(); vib.frequency.value = 5.4; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(mtof(m) * 0.008 * (d > 0.4 ? 1 : 0.3), t + Math.min(0.4, d)); vib.connect(vg);
  for (const det of [-0.05, 0.05]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + det); vg.connect(o.frequency); o.connect(f); o.start(t); o.stop(t + d + 0.12); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.05); g.gain.setValueAtTime(v * 0.9, t + d * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.1);
  f.connect(f2); f2.connect(g); g.connect(bus); if (send) g.connect(send);
  vib.start(t); vib.stop(t + d + 0.12);
}
function vGuitar6(bus, t, m, dur, v) {   // an overdriven power chord note: two saws, a low cutoff and a palm-mute choke
  const f = AC.createBiquadFilter(), g = AC.createGain(), d = Math.max(0.08, dur);
  f.type = 'lowpass'; f.frequency.value = 1700; f.Q.value = 1.5;
  for (const [det, type] of [[-0.12, 'sawtooth'], [0.12, 'sawtooth'], [7, 'square']]) { const o = AC.createOscillator(); o.type = type; o.frequency.value = mtof(m + det); o.connect(f); o.start(t); o.stop(t + d + 0.05); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.006); g.gain.setValueAtTime(v * 0.8, t + d * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.04);
  f.connect(g); g.connect(bus);
}

function vChip6(bus, t, m, dur, v, send) {   // an 8-bit pulse (12.5% duty) with a quick pitch blip, like an old console
  const o = AC.createOscillator(), g = AC.createGain(), n = 32, re = new Float32Array(n), im = new Float32Array(n);
  for (let k = 1; k < n; k++) im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * 0.125);
  o.setPeriodicWave(AC.createPeriodicWave(re, im)); o.frequency.setValueAtTime(mtof(m + 12), t); o.frequency.setValueAtTime(mtof(m), t + 0.012);
  g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v * 0.7, t + dur * 0.5); g.gain.linearRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus); if (send) g.connect(send); o.start(t); o.stop(t + dur + 0.02);
}
function voice6(t, m, dur, v, b) {
  const bus = mus.voice || mus.bus, d = Math.min(1.4, dur);
  if (v === 'box6') { vBox6(bus, t, m, 0.1, mus.send); vBox6(bus, t, m - 12, 0.03, null); }
  else if (v === 'violin6') { vViolin6(bus, t, m, d, 0.06, mus.send); vPiano5(bus, t, m, d, 0.035, null); }
  else { vLead5(bus, t, m, d, 0.055, null); vLead5(bus, t, harm6(m), d, 0.024, null); vViolin6(bus, t, m + 12, d, 0.02, null); if (v === 'big6') vLead5(bus, t, m - 12, d, 0.022, null); }
}

// the countermelody of the second chorus and the last one
const CM6 = [[0, 'C6', 2], [2, 'A5', 2], [4, 'G5', 2], [6, 'C6', 2], [8, 'A5', 2], [10, 'F5', 2], [12, 'F5', 2], [14, 'Bb5', 2],
  [16, 'C6', 2], [18, 'F6', 2], [20, 'E6', 2], [22, 'C6', 2], [24, 'D6', 4], [28, 'E6', 4]];
const CMSTEP6 = new Map(CM6.map(([o, n, d]) => [Math.round(o * SUB6), { m: NOTE6(n), dur: d }]));

function playStep6(bus, i, t) {
  const b = i / SUB6, end = SB.def.endBeat;
  if (b >= end) return;
  const s = seg6(b), k = s.k, lb = b - s.at, mt = s.ph.meter, sb = Math.round(lb * SUB6), bar = Math.floor(sb / (mt * SUB6)),
    inBar = sb - bar * mt * SUB6, beatN = Math.floor(inBar / SUB6), f = inBar % SUB6;
  const { ch, root } = chordAtBeat6(b), d = drumAt6(i), send = mus.send, r = mus.rate, beat = SBEAT / r;
  const chorus = k === 'chorus' || k === 'chorus2' || k === 'final', fin = k === 'final', full = s.pass === 2 || fin;
  // drums
  if (d.kick) vKick5(bus, t, d.kick);
  if (d.clap) vSnare5(bus, t, d.clap, k === 'bridge' && lb < 16 ? send : null);
  if (d.snare) vNoise(bus, t, 0.07, 'bandpass', 1900 + lb * 15, d.snare, 1.1);
  if (d.hat) vNoise(bus, t, 0.03, 'highpass', 9000, d.hat);
  if (d.brush) vBrush6(bus, t, d.brush);
  if (d.tri) vTri6(bus, t, d.tri * 0.25);
  if (d.ride) vNoise(bus, t, 0.4, 'bandpass', 6200, d.ride, 4);
  if (d.tom) vTom5(bus, t, d.tom, 0.4);
  if (d.crash) vCrash(bus, t, d.crash);
  // transitions
  const at = x => Math.abs(b - x) < 1e-6, segAt = n => SEG6.find(x => x.k === n);
  for (const x of SEG6) if (x.k === 'chorus' || x.k === 'chorus2' || x.k === 'final') {
    if (at(x.at - 8)) vRiser(bus, t, 8 * beat - 0.05);
    if (at(x.at - 1)) vNoiseSwell(bus, t, beat, 0.12, 500, 8000);
    if (at(x.at)) vImpact5(bus, t, x.k === 'final' ? 0.55 : 0.42);
  }
  if (at(segAt('bridge').at + 12)) vRiser(bus, t, 4 * beat - 0.05);
  // the tune between the taps (the taps are the player's)
  const mel = MEL6.get(i);
  if (mel && !TAPS.has(i)) {
    const dd = mel.dur * beat;
    if (k === 'intro' || k === 'outro') vBox6(bus, t, mel.m, 0.06, send);
    else if (k === 'verse' || k === 'verse2' || k === 'pre') vViolin6(bus, t, mel.m, dd, 0.045, send);
    else if (k === 'bridge' && lb < 16) vViolin6(bus, t, mel.m, dd, 0.04, send);
    else { vLead5(bus, t, mel.m, dd, 0.043, null); if (chorus) vLead5(bus, t, harm6(mel.m), dd, 0.019, null); if (full) vLead5(bus, t, mel.m - 12, dd, 0.016, null); }
  }
  // waltz accompaniment: oom on one, pah-pah on two and three
  if ((k === 'intro' && lb >= 12) || k === 'verse' || k === 'verse2' || (k === 'pre' && lb < 12) || (k === 'outro' && lb < 9)) {
    if (f === 0 && beatN === 0) vPiano5(bus, t, root + 12, beat * 0.95, 0.04, null);
    if (f === 0 && beatN > 0) ch.forEach(m => vPiano5(bus, t, m + 12, beat * 0.5, 0.017, null));
    if (k !== 'intro' && f === 0 && beatN > 0) ch.forEach(m => vPizz5(bus, t, m, 0.012, null));
    if (full && f === 0 && beatN === 0) ch.forEach(m => vStr5(bus, t, m + 12, beat * 3.05, 0.009, null));
    if (k === 'pre' && f === 0 && beatN === 0) ch.forEach(m => vStr5(bus, t, m, beat * 3.05, 0.012, send));
  }
  if (k === 'intro' && f === 0) {   // the music box winding up
    if (lb < 12 && beatN === 0) vTone(bus, t, root + 12, beat * 2.9, 'sine', 0.06, null, 0.02);
    if (lb < 12 && beatN > 0) vBox6(bus, t, ch[beatN] + 12, 0.02, null);
  }
  if (k === 'pre' && lb >= 12) {   // the hemiola: stabs and bass every two beats
    const h = Math.round((lb - 12) * SUB6);
    if (h % (2 * SUB6) === 0) { ch.forEach(m => vStab5(bus, t, m + 12, 0.012 + (lb - 12) * 0.001)); vOct5(bus, t, root, 0.07); ch.forEach(m => vStr5(bus, t, m + 12, beat * 2, 0.012, null)); }
    if (h % 6 === 0) vTone(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][(h / 6) % 4] + 24, 0.08, 'square', 0.01, 1400 + lb * 60, 0.003);
  }
  // rock: power chords on eighths, piano, strings, the octave bass
  if (chorus && !(fin && lb >= 32)) {
    if (f % 6 === 0) vGuitar6(bus, t, root + 12, f === 0 ? beat * 0.45 : beat * 0.4, 0.015);
    if (f === 0) vGuitar6(bus, t, root + 24, beat * 0.9, 0.006);                                  // a second guitar, an octave up
    if (f === 0 && beatN === 0) vTone(bus, t, root - 12, beat * 3.8, 'sine', 0.07, null, 0.02);  // sub
    if (f === 6) ch.forEach(m => vStr5(bus, t, m + 12, beat * 0.4, 0.0055, null));             // strings breathing on the off-beats
    // rock piano: pounding eighth-note chords, the beat accented, a run up the chord into every other bar
    if (f % 6 === 0) ch.forEach(m => vPiano5(bus, t, m + 12, beat * 0.42, f === 0 ? 0.016 : 0.011, null));
    if (f % 6 === 0) vPiano5(bus, t, root + 12, beat * 0.42, f === 0 ? 0.02 : 0.012, null);
    if (bar % 2 === 1 && beatN === 3 && f % 3 === 0) vPiano5(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12][f / 3] + 24, beat * 0.3, 0.016, send);
    // retro: an 8-bit arpeggio in sixteenths over the chord, with a little echo
    if (f % 3 === 0) vChip6(bus, t, [ch[0], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[0] + 12, ch[1] + 12][(sb / 3) % 8] + 24, beat * 0.22, fin ? 0.013 : 0.011, send);
    if (f % 3 === 0) vNoise(bus, t, 0.05, 'bandpass', 8200, f % 6 === 0 ? 0.012 : 0.008, 2);     // tambourine
    if (f === 6 && (beatN === 1 || beatN === 3)) vNoise(bus, t, 0.18, 'highpass', 7200, 0.03);   // open hat
    if (bar % 2 === 1 && beatN === 3 && (f === 0 || f === 6)) ch.forEach(m => vBrass5(bus, t, m + 12, 0.18, 0.014, null));   // brass answers
    if (f === 0 && beatN === 0 && bar % 2 === 0) vChoir5(bus, t, ch, beat * 7.8, fin ? 0.012 : 0.013, fin ? 'o' : 'a', send);
    { const cm = CMSTEP6.get(sb); if (cm) vStr5(bus, t, cm.m - 12, cm.dur * beat, 0.011, send); }   // the countermelody on strings, from the first chorus
    if (f === 0 && beatN === 0) { ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, 0.011, null)); ch.forEach(m => vPiano5(bus, t, m + 12, beat * 2, 0.022, null)); }
    if (f === 0 && beatN === 2) ch.forEach(m => vPiano5(bus, t, m + 12, beat * 1.5, 0.016, null));
    if (f % 6 === 0) vOct5(bus, t, root + (f === 6 ? 12 : 0), 0.07);
  }
  if (fin && lb >= 32) {
    if (lb === 32) { ch.forEach(m => vBrass5(bus, t, m + 12, beat * 3.5, 0.026, send)); vChoir5(bus, t, ch, beat * 7.5, 0.024, 'a', send); vTone(bus, t, root, beat * 7.5, 'sine', 0.15, null, 0.01); }
    if (f % 4 === 0 && lb < 38) vBox6(bus, t, [ch[0], ch[1], ch[2]][(Math.round(lb * 3)) % 3] + 24, 0.022 * (1 - (lb - 32) / 7), send);
  }
  // the bridge: a triplet piano under long violin notes, then the triple star in full
  if (k === 'bridge') {
    const t3 = Math.round(lb * SUB6) % 4 === 0, n3 = Math.round(lb * 3);
    if (t3) vPiano5(bus, t, [ch[0], ch[1], ch[2]][n3 % 3] + 12 + (lb >= 16 ? 12 : 0), beat * 0.6, lb >= 16 ? 0.014 : 0.018, send);
    if (f === 0 && beatN === 0) { ch.forEach(m => vStr5(bus, t, m + 12, beat * 4.1, lb >= 16 ? 0.012 : 0.014, send)); vTone(bus, t, root, beat * 3.9, 'sine', 0.11, null, 0.03); }
    if (lb >= 16) {
      if (Math.round(lb * SUB6) % 16 === 0) ch.forEach(m => vBrass5(bus, t, m + 12, beat * 1.2, 0.015, null));
      if (f % 6 === 0) vGuitar6(bus, t, root + 12, beat * 0.4, 0.012);
      if (t3) vChip5(bus, t, [ch[0], ch[1], ch[2]][n3 % 3] + 36, 0.06, 0.006);
    }
  }
  // bass
  if ((k === 'verse' || k === 'verse2' || (k === 'pre' && lb < 12)) && f === 0) { if (beatN === 0) vPluck5(bus, t, root, beat * 0.9, 0.07); }
  if (k === 'outro' && lb >= 9 && at(s.at + 9)) { vTone(bus, t, root, beat * 6, 'sine', 0.14, null, 0.01); ch.forEach(m => vStr5(bus, t, m + 12, beat * 6, 0.016, send)); }
  if (k === 'outro' && lb < 9 && f === 0 && beatN === 0) vTone(bus, t, root, beat * 2.8, 'sine', 0.1, null, 0.02);
  // later colours: countermelody, choir, brass answers, a chiptune sparkle in the last chorus
  if ((k === 'chorus2' || fin) && lb < 32) {
    const cm = CMSTEP6.get(sb);
    if (cm) { vGlock5(bus, t, cm.m, 0.03, send); if (fin) vBrass5(bus, t, cm.m - 12, cm.dur * beat, 0.02, null); }
    if (fin && f === 0 && beatN === 0 && bar % 2 === 0) vChoir5(bus, t, ch, beat * 7.8, 0.02, 'a', send);
  }
  if (k === 'verse2' && f === 0 && beatN === 0 && bar % 2 === 0) vGlock5(bus, t, ch[2] + 24, 0.02, send);
}

const SKY_HUE6 = [[0, 40], [24, 30], [60, 15], [84, 0], [116, 30], [140, 15], [164, -5], [196, -60], [212, -40], [228, 5], [260, 40], [END6, 45]];
const PLANET_HUE6 = [[0, 35], [24, 25], [84, 5], [116, 25], [164, 0], [196, 270], [228, 10], [260, 40]];
const SECTIONS6 = SEG6.map(s => ({ at: s.at, name: { intro: T('오르골'), verse: T('1절 · 왈츠'), verse2: T('2절 · 왈츠'), pre: T('헤미올라'), chorus: T('후렴 · 4박'), chorus2: T('후렴 · 4박'), bridge: T('삼중성'), final: T('마지막 후렴'), outro: T('오르골') }[s.k], hue: 30, ph: 25 }));
const SONG6 = {
  ver: 3, key: 5, sub: SUB6, drum: i => drumAt6(i), step: (bus, i, t) => playStep6(bus, i, t), melody: () => melody6(),
  chordAt: bar => chordAtBeat6(bar * 4).ch,
  voice: b => { const k = seg6(b).k; return k === 'intro' || k === 'outro' ? 'box6' : k === 'verse' || k === 'verse2' || k === 'pre' ? 'violin6' : k === 'final' || k === 'chorus2' ? 'big6' : 'rock6'; },
  voiceFn: voice6,
  bd: { aurora: [24, 60], dust: [196, 212], streak: [60, 84], drop: [84, 116], dawn: [260, 290] }, spin: 1, dropHue: 30,
  sections: SECTIONS6, sky: SKY_HUE6, planet: PLANET_HUE6, hint: HINT_STAGE,
};
// quick triplet runs hop between close planets
STAGE6.styles.short = STAGE6.chart.filter((b, j, c) => j < c.length - 1 && c[j + 1] - b < 1);
