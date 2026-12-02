/* ---- Stage 8 draft: big band swing (working title), Bb major, 160 BPM, swung eighths ----
   Rhythm changes in AABA with an original head. Intro (piano and walking bass), the head (A A B A: trumpets and saxes
   in unison over the rhythm section), the trades (call and response: the trumpet plays four bars, the player answers
   the same rhythm in the next four), a shout chorus (the whole band in hits), the head out, a tag ending.
   12 grid steps a beat: a swung eighth falls on the last triplet (2/3 of the beat). */
const SUB8 = 12, SW = 2 / 3;
const NOTE8 = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
// chords by name: root (pitch class) and quality; rootless voicings (3rd, 7th, 9th, 5th/13th) kept between G3 and A#4
const Q8 = { maj7: [4, 11, 14, 7], m7: [3, 10, 14, 7], 7: [4, 10, 14, 9], '6': [4, 9, 14, 7] };
const PC8 = { C: 0, Db: 1, D: 2, Eb: 3, E: 4, F: 5, Gb: 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const chord8 = name => { const m = name.match(/^([A-G]b?)(maj7|m7|7|6)$/); const r = PC8[m[1]]; return { root: r, voicing: Q8[m[2]].map(iv => { let n = 48 + r + iv; while (n < 55) n += 12; while (n > 70) n -= 12; return n; }).sort((a, b) => a - b), q: m[2] }; };
const A8 = ['Bbmaj7', 'G7', 'Cm7', 'F7', 'Dm7', 'G7', 'Cm7', 'F7', 'Fm7', 'Bb7', 'Ebmaj7', 'Ab7', 'Dm7', 'G7', 'Cm7', 'F7'];   // two chords a bar
const B8 = ['D7', 'D7', 'D7', 'D7', 'G7', 'G7', 'G7', 'G7', 'C7', 'C7', 'C7', 'C7', 'F7', 'F7', 'F7', 'F7'];
const shift8 = (mel, by) => mel.map(([o, n, d]) => [o + by, n, d]);
const HEAD_A = [[0, 'D5', 1], [1, 'F5', SW], [1 + SW, 'A5', 1.33], [3, 'G5', 1], [4, 'Eb5', 1], [5, 'C5', SW], [5 + SW, 'A4', 1.33], [7, 'Bb4', 1],
  [8, 'F5', 1], [9, 'D5', SW], [9 + SW, 'B4', 1.33], [11, 'G4', 1], [12, 'Eb5', SW], [12 + SW, 'D5', 0.33], [13, 'C5', 1], [14, 'A4', 2],
  [16, 'Ab5', 1], [17, 'G5', SW], [17 + SW, 'F5', 1.33], [19, 'D5', 1], [20, 'G5', SW], [20 + SW, 'F5', 0.33], [21, 'Eb5', 1], [22, 'C5', 2],
  [24, 'D5', 1], [25, 'F5', 1], [26, 'B4', SW], [26 + SW, 'D5', 0.33], [27, 'F5', 1], [28, 'Eb5', 1], [29, 'D5', SW], [29 + SW, 'C5', 0.33], [30, 'Bb4', 2]];
const HEAD_A_TAPS = [0, 1 + SW, 4, 5 + SW, 8, 9 + SW, 12, 14, 16, 17 + SW, 20, 22, 24, 26, 28, 30];
const HEAD_B = [[0, 'F#5', 1], [1, 'A5', SW], [1 + SW, 'C6', 1.33], [3, 'A5', 1], [4, 'F#5', 1], [5, 'D5', 1], [6, 'E5', SW], [6 + SW, 'F#5', 1.33],
  [8, 'B5', 1], [9, 'G5', SW], [9 + SW, 'F5', 1.33], [11, 'D5', 1], [12, 'B4', 1], [13, 'D5', 1], [14, 'F5', SW], [14 + SW, 'A5', 1.33],
  [16, 'G5', 1], [17, 'E5', SW], [17 + SW, 'C5', 1.33], [19, 'Bb4', 1], [20, 'G4', 1], [21, 'Bb4', 1], [22, 'C5', SW], [22 + SW, 'E5', 1.33],
  [24, 'A5', 1], [25, 'G5', SW], [25 + SW, 'F5', 1.33], [27, 'Eb5', 1], [28, 'C5', 1], [29, 'A4', 1], [30, 'F4', 2]];
const HEAD_B_TAPS = [0, 1 + SW, 4, 6, 8, 9 + SW, 12, 14, 16, 17 + SW, 20, 22, 24, 25 + SW, 28];
// the trades: the trumpet's call, then the player answers in the same rhythm with an answering line
const R1 = [0, 1 + SW, 3, 4 + SW, 6, 8, 9 + SW, 11, 12], R2 = [0, 1, 2 + SW, 4, 5 + SW, 7, 8 + SW, 10, 12, 13 + SW];
const CALL1 = ['F5', 'A5', 'C6', 'Bb5', 'G5', 'F5', 'D5', 'Eb5', 'F5'], ANS1 = ['D5', 'F5', 'A5', 'G5', 'Eb5', 'D5', 'Bb4', 'C5', 'D5'];
const CALL2 = ['Ab5', 'G5', 'F5', 'D5', 'Eb5', 'G5', 'Bb5', 'Ab5', 'G5', 'F5'], ANS2 = ['F5', 'Eb5', 'D5', 'B4', 'C5', 'Eb5', 'G5', 'F5', 'Eb5', 'D5'];
const line = (R, notes, at) => R.map((o, i) => [at + o, notes[i], i < R.length - 1 ? R[i + 1] - o : 2]);
// phrases: chords (two a bar), melody, taps, and calls (beats the band plays and the player only listens)
const PH8 = {
  intro: { chords: ['Bbmaj7', 'G7', 'Cm7', 'F7', 'Bbmaj7', 'G7', 'Cm7', 'F7', 'Dm7', 'G7', 'Cm7', 'F7', 'Dm7', 'G7', 'Cm7', 'F7'], taps: [16, 20, 24, 28, 30],
    mel: [[16, 'D5', 2], [18, 'F5', 2], [20, 'D5', 2], [22, 'Bb4', 2], [24, 'A4', 2], [26, 'C5', 2], [28, 'Eb5', 2], [30, 'F5', 2]] },
  a1: { chords: A8, taps: HEAD_A_TAPS, mel: HEAD_A },
  a2: { chords: A8, taps: HEAD_A_TAPS, mel: HEAD_A },
  b: { chords: B8, taps: HEAD_B_TAPS, mel: HEAD_B },
  a3: { chords: A8, taps: HEAD_A_TAPS, mel: HEAD_A },
  trade: { chords: [...A8, ...A8], calls: [[0, 16], [32, 48]],
    taps: [0, ...R1.map(o => 16 + o), 32, ...R2.map(o => 48 + o)],
    mel: [...line(R1, CALL1, 0), ...line(R1, ANS1, 16), ...line(R2, CALL2, 32), ...line(R2, ANS2, 48)] },
  shout: { chords: A8, taps: [0, 1 + SW, 3, 4, 5 + SW, 7, 8, 9 + SW, 11, 12, 14, 16, 17 + SW, 19, 20, 21 + SW, 23, 24, 25 + SW, 27, 28, 30],
    mel: [[0, 'Bb5', 1], [1 + SW, 'D6', 1.33], [3, 'C6', 1], [4, 'Bb5', 1], [5 + SW, 'G5', 1.33], [7, 'A5', 1], [8, 'F5', 1], [9 + SW, 'Ab5', 1.33], [11, 'G5', 1],
      [12, 'Eb5', 2], [14, 'F5', 2], [16, 'Ab5', 1], [17 + SW, 'C6', 1.33], [19, 'Bb5', 1], [20, 'G5', 1], [21 + SW, 'Bb5', 1.33], [23, 'Ab5', 1],
      [24, 'F5', 1], [25 + SW, 'Ab5', 1.33], [27, 'G5', 1], [28, 'F5', 2], [30, 'D5', 2]] },
  a4: { chords: A8, taps: HEAD_A_TAPS, mel: HEAD_A },
  tag: { chords: ['Cm7', 'F7', 'Dm7', 'G7', 'Cm7', 'F7', 'Bb6', 'Bb6'], taps: [0, 2, 4, 6, 8, 10, 12],
    mel: [[0, 'Eb5', 2], [2, 'C5', 2], [4, 'F5', 2], [6, 'D5', 2], [8, 'Eb5', 1], [9, 'G5', SW], [9 + SW, 'A5', 1.33], [12, 'Bb5', 4]] },
};
const SEG8 = (() => {
  const order = ['intro', 'a1', 'a2', 'b', 'a3', 'trade', 'shout', 'a4', 'tag'];
  let at = 0; return order.map(k => { const ph = PH8[k], len = ph.chords.length * 2, s = { k, at, len, ph }; at += len; return s; });
})();
const END8 = SEG8[SEG8.length - 1].at + SEG8[SEG8.length - 1].len;
const seg8 = b => { let s = SEG8[0]; for (const x of SEG8) if (b >= x.at - 1e-6) s = x; return s; };
const chordAt8 = b => { const s = seg8(b); return chord8(s.ph.chords[Math.min(s.ph.chords.length - 1, Math.floor((b - s.at + 1e-6) / 2))]); };
const callAt8 = b => { const s = seg8(b); return (s.ph.calls || []).some(([a, z]) => b - s.at >= a && b - s.at < z); };

const STAGE8 = {
  name: T('스윙 재즈'), en: 'Swing', bpm: 160, endBeat: END8, sub: SUB8,
  world: { art: 'waltz', hue: 35, sky: ['#ffe2b8', '#c98a5a', '#2a1a2e'] },
  early: 0.2, late: 0.23,
  chart: SEG8.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {}, gems: [],
  minTw: 0.15,
};

/* ---- the band ---- */
const MEL8 = (() => { const M = new Map(); for (const s of SEG8) for (const [o, n, d] of s.ph.mel) M.set(Math.round((s.at + o) * SUB8), { m: NOTE8(n), dur: d }); return M; })();
function melody8() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => { const step = Math.round(b * SUB8), n = MEL8.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 70, dur: (n ? n.dur : Math.min(gap, 1.5)) * SBEAT }); });
  return M;
}
function vUpright(bus, t, m, dur, v) {   // a plucked upright bass: a little bend into the note, a woody body
  const o = AC.createOscillator(), o2 = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain();
  o.type = 'triangle'; o2.type = 'sine'; o.frequency.setValueAtTime(mtof(m + 0.35), t); o.frequency.exponentialRampToValueAtTime(mtof(m), t + 0.04); o2.frequency.value = mtof(m);
  f.type = 'lowpass'; f.frequency.setValueAtTime(1400, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.15); f.Q.value = 1.5;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(v * 0.35, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f); o2.connect(f); f.connect(g); g.connect(bus); o.start(t); o2.start(t); o.stop(t + dur + 0.02); o2.stop(t + dur + 0.02);
}
function vRide8(bus, t, v) {   // a ride cymbal: a ping and a long wash
  vNoise(bus, t, 0.55, 'bandpass', 5200, v * 0.5, 2.5);
  for (const f of [3520, 5130, 6890]) { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * 0.08, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4); o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.42); }
}
function vBrass8(bus, t, m, dur, v, kind, fall, send) {   // trumpet ('tp'), sax ('sx'), trombone ('tb'): a scoop into the note, vibrato on long notes, an optional fall
  const d = Math.max(0.1, dur), f = AC.createBiquadFilter(), f2 = AC.createBiquadFilter(), g = AC.createGain();
  const bright = kind === 'tp' ? 4200 : kind === 'sx' ? 2600 : 1600;
  f.type = 'lowpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(bright * 0.35, t); f.frequency.exponentialRampToValueAtTime(bright, t + 0.04); f.frequency.exponentialRampToValueAtTime(bright * 0.7, t + Math.min(d, 0.4));
  f2.type = 'peaking'; f2.frequency.value = kind === 'sx' ? 1300 : 1600; f2.gain.value = kind === 'sx' ? 7 : 4; f2.Q.value = 1.4;
  const vib = AC.createOscillator(), vg = AC.createGain(); vib.frequency.value = 5.5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(d > 0.5 ? mtof(m) * 0.006 : 0, t + Math.min(d, 0.5)); vib.connect(vg);
  for (const [det, type, gn] of [[-0.06, 'sawtooth', 1], [0.06, 'sawtooth', 0.8], [kind === 'sx' ? -12 : 0, kind === 'sx' ? 'square' : 'sawtooth', 0.3]]) {
    const o = AC.createOscillator(), og = AC.createGain(); o.type = type; og.gain.value = gn; vg.connect(o.frequency);
    o.frequency.setValueAtTime(mtof(m + det - 0.7), t); o.frequency.exponentialRampToValueAtTime(mtof(m + det), t + 0.045);   // the scoop
    if (fall) { o.frequency.setValueAtTime(mtof(m + det), t + d * 0.6); o.frequency.exponentialRampToValueAtTime(mtof(m + det - 7), t + d + 0.2); }
    o.connect(og); og.connect(f); o.start(t); o.stop(t + d + 0.25);
  }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.setValueAtTime(v * 0.85, t + d * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + d + (fall ? 0.22 : 0.08));
  f.connect(f2); f2.connect(g); g.connect(bus); if (send) g.connect(send);
  vib.start(t); vib.stop(t + d + 0.25);
  if (kind === 'sx') vNoise(bus, t, Math.min(d, 0.3), 'bandpass', 2400, v * 0.12, 1);   // breath
}
function vMuted8(bus, t, m, dur, v, send) {   // the player's horn: a muted trumpet, nasal and close
  const d = Math.max(0.1, dur), f = AC.createBiquadFilter(), g = AC.createGain();
  f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = 2.2;
  for (const det of [-0.05, 0.05]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(mtof(m + det - 0.5), t); o.frequency.exponentialRampToValueAtTime(mtof(m + det), t + 0.04); o.connect(f); o.start(t); o.stop(t + d + 0.1); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.012); g.gain.setValueAtTime(v * 0.8, t + d * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.06);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
  vTone(bus, t, m, Math.min(d, 0.5), 'sine', v * 0.5, null, 0.01);
}
function voice8(t, m, dur, v, b) { const bus = mus.voice || mus.bus; vMuted8(bus, t, m, Math.min(1.2, dur), v === 'mute8big' ? 0.11 : 0.09, mus.send); if (v === 'mute8big') vBrass8(bus, t, m - 12, Math.min(1, dur), 0.025, 'tb', false, null); }

function drumAt8(i) {
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, ride: 0 };
  const b = i / SUB8, s = seg8(b), lb = b - s.at, k = s.k, sb = Math.round(lb * SUB8), f = sb % SUB8, beat = Math.floor(lb + 1e-6) % 4;
  if (k === 'intro') { if (lb >= 8 && f === 0) o.brush = 0.03; return o; }
  if (k === 'tag' && lb >= 12) { if (Math.abs(lb - 12) < 1e-6) { o.crash = 0.3; o.kick = 0.7; } return o; }
  const swingOff = f === 8;   // the swung "and"
  if (f === 0) o.ride = beat === 0 || beat === 2 ? 0.05 : 0.06;
  if (swingOff && (beat === 1 || beat === 3)) o.ride = 0.035;
  if (f === 0 && (beat === 1 || beat === 3)) o.hat = 0.05;   // the hi-hat on 2 and 4
  if (f === 0) o.kick = 0.16;                                  // feathered quarters
  // comping: snare drops on swung offbeats, more in the shout
  const shout = k === 'shout', comp = (sb * 7 + Math.floor(lb / 4) * 3) % 11;
  if (swingOff && (shout ? comp < 5 : comp < 2)) o.snare = shout ? 0.12 : 0.05;
  if (shout) { const hit = PH8.shout.taps.some(x => Math.abs(x - lb) < 1e-6); if (hit) { o.snare = 0.2; o.kick = 0.5; if (Math.floor(lb) % 8 === 0 && f === 0) o.crash = 0.18; } }
  if (lb === 0 && (k === 'a1' || k === 'shout' || k === 'a4' || k === 'trade')) o.crash = 0.16;
  if (k === 'trade' && callAt8(b) === false && f === 0) o.ride = 0.05;
  return o;
}

function playStep8(bus, i, t) {
  const b = i / SUB8, end = SB.def.endBeat; if (b >= end) return;
  const s = seg8(b), k = s.k, lb = b - s.at, sb = Math.round(lb * SUB8), f = sb % SUB8, beatN = Math.floor(lb + 1e-6) % 4;
  const C = chordAt8(b), d = drumAt8(i), send = mus.send, beat = SBEAT / mus.rate;
  const head = k === 'a1' || k === 'a2' || k === 'b' || k === 'a3' || k === 'a4', shout = k === 'shout', call = k === 'trade' && callAt8(b);
  // drums
  if (d.ride) vRide8(bus, t, d.ride);
  if (d.hat) vNoise(bus, t, 0.04, 'highpass', 7000, d.hat);
  if (d.kick) vTone(bus, t, 36, 0.18, 'sine', d.kick * 0.5, null, 0.004);
  if (d.snare) vNoise(bus, t, 0.09, 'bandpass', 1900, d.snare, 1.1);
  if (d.brush) vNoise(bus, t, 0.2, 'bandpass', 3200, d.brush, 0.6);
  if (d.crash) vCrash(bus, t, d.crash);
  // walking bass: root on the chord, a chord tone, then a chromatic step into the next chord
  if (k !== 'intro' || lb >= 8) if (f === 0 && !(k === 'tag' && lb >= 12)) {
    const half = Math.floor(lb + 1e-6) % 2, nxt = chordAt8(b + (2 - half)), r = 36 + C.root, nr = 36 + nxt.root;
    const m = half === 0 ? r : (nr > r ? nr - 1 : nr + 1);
    vUpright(bus, t, (m < 34 ? m + 12 : m), beat * 0.95, 0.11);
  }
  // piano comping: the Charleston (on one and the swung "and" of two), lighter under the head
  const voic = C.voicing;
  if (k === 'intro' && f === 0) voic.forEach((m, j) => vPiano5(bus, t + j * 0.012, m + 12, beat * 1.6, 0.012, send));
  if (k !== 'intro' && !(k === 'tag' && lb >= 12)) {
    const pos = sb % (4 * SUB8);
    if (pos === 0 || pos === SUB8 + 8 || (shout && pos === 2 * SUB8 + 8)) voic.forEach(m => vPiano5(bus, t, m, beat * (pos ? 0.5 : 0.9), 0.016, null));
  }
  // horns: the head in unison (trumpet on top, sax under), the call on trumpet, the shout in full voicings with falls
  const mel = MEL8.get(i);
  if (mel && !TAPS.has(i)) {
    const dd = mel.dur * beat;
    if (head || k === 'intro' || k === 'tag') { vBrass8(bus, t, mel.m, dd, 0.035, 'tp', false, send); if (k !== 'intro') vBrass8(bus, t, mel.m - 12, dd, 0.028, 'sx', false, null); }
    else if (call) vBrass8(bus, t, mel.m, dd, 0.045, 'tp', false, send);
    else if (shout) vBrass8(bus, t, mel.m, dd, 0.04, 'tp', false, null);
  }
  if (call && f === 0 && beatN === 0) voic.forEach(m => vBrass8(bus, t, m - 12, beat * 3.5, 0.008, 'sx', false, send));   // saxes pad under the call
  if (shout && MEL8.get(i)) {   // the shout: every hit in full big band voicing, the trombones low, the last of each phrase falling off
    const mm = MEL8.get(i).m, dd = Math.min(1, MEL8.get(i).dur) * beat, fall = Math.abs(lb % 8 - 7) < 1e-6 || Math.abs(lb - 30) < 1e-6;
    voic.forEach(m => vBrass8(bus, t, m, dd, 0.016, 'sx', false, null));
    vBrass8(bus, t, mm - 12, dd, 0.03, 'tb', fall, null); vBrass8(bus, t, mm - 24 + 7, dd, 0.025, 'tb', false, null);
    if (fall) vBrass8(bus, t, mm, dd, 0.03, 'tp', true, send);
  }
  if (k === 'b' && f === 0 && beatN === 0) voic.forEach(m => vBrass8(bus, t, m - 12, beat * 3.8, 0.007, 'sx', false, send));   // the bridge: soft sax pads
  // the ending: a big final chord (Bb6/9) with the whole band, a drum roll into it, and a last cymbal
  if (k === 'tag' && lb >= 10 && lb < 12 && f % 3 === 0) vNoise(bus, t, 0.05, 'bandpass', 2000, 0.05 + (lb - 10) * 0.06, 1.1);
  if (k === 'tag' && Math.abs(lb - 12) < 1e-6) {
    [46, 53, 58, 62, 65, 67, 72, 74].forEach((m, j) => vBrass8(bus, t, m, beat * 3.5, j < 2 ? 0.03 : 0.02, j < 3 ? 'tb' : j < 6 ? 'sx' : 'tp', false, send));
    vUpright(bus, t, 34, beat * 4, 0.14); vPiano5(bus, t, 70, beat * 4, 0.03, send);
  }
}

const SKY_HUE8 = [[0, 30], [32, 28], [160, 20], [224, 15], [256, 35], [END8, 30]];
const PLANET_HUE8 = [[0, 35], [96, 200], [128, 35], [160, 10], [224, 30]];
const SECTIONS8 = SEG8.map(s => ({ at: s.at, name: s.k, hue: 30, ph: 30 }));
const SONG8 = {
  ver: 1, key: 10, sub: SUB8, drum: i => drumAt8(i), step: (bus, i, t) => playStep8(bus, i, t), melody: () => melody8(),
  chordAt: bar => chordAt8(bar * 4).voicing,
  voice: b => { const k = seg8(b).k; return k === 'shout' || k === 'a4' || k === 'tag' ? 'mute8big' : 'mute8'; },
  voiceFn: voice8,
  bd: { aurora: [0, 32], dust: [96, 128], streak: [160, 224], drop: [224, 256], dawn: [END8 - 16, END8 + 20] }, spin: 1, dropHue: 30,
  sections: SECTIONS8, sky: SKY_HUE8, planet: PLANET_HUE8, hint: HINT_STAGE,
};
