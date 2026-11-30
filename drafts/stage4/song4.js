/* ---- Stage 4 draft: "프리즘워프" (PrismWarp), D minor, 172 BPM, liquid -> neuro drum & bass ----
   Draft only: this file is pasted into src/game.html (before the boot lines) when stage 4 is built.
   tools/render-song.js injects it to render the song to audio before the stage exists.

   The taps sit on the half-time pulse (every 2 beats = 0.70 s); in the drops some land with the kick on the "and" (1.5 beats).
   The difficulty of the stage comes from the warp gates, not the rhythm: a gate halfway through a flight
   throws the comet out of another gate somewhere else on the map, in a new direction. */
const STAGE4 = {
  name: '프리즘워프', en: 'PrismWarp', bpm: 172, endBeat: 252,
  world: { art: 'prism', hue: 190, sky: ['#c9f1f4', '#7fb8d8', '#24345e'] },
  early: 0.21, late: 0.24,
  chart: [
    8, 12, 14,                                                                                     // prism: the light comes in
    16, 18, 20, 22, 24, 26, 28, 30, 32, 36, 38, 40, 42, 44, 46, 48, 52, 54, 56, 58, 60, 62,        // refraction: the first gates
    64, 68, 72, 76, 80, 84, 88, 92,                                                                // spectrum: half time, wide orbits
    96, 98, 100, 102, 104, 106, 108, 110,                                                          // acceleration
    112, 114, 116, 118, 120, 122, 124, 126,                                                        // warp drop: on the beat, then
    128, 130.5, 132, 134, 136, 138.5, 140, 142,                                                    // with the kick on the "and"
    144, 146, 148, 150, 152, 154.5, 156, 158,
    160, 162, 164, 166, 168, 170.5, 172, 174,
    176, 180, 184, 188, 192, 196, 200, 202, 204, 206,                                              // white light
    208, 210.5, 212, 214, 216, 218, 220, 222, 224, 226.5, 228, 230, 232, 234, 236, 238,             // the last spectrum
    240],                                                                                          // the end of the rainbow
  styles: {
    warp: [32, 48, 68, 80, 120, 144, 168, 184, 216, 232],
    big: [64, 72, 88, 176, 192],
    small: [130.5, 138.5, 154.5, 170.5, 210.5, 226.5],
    flip: [18, 22, 26, 30, 38, 42, 46, 54, 58, 62, 76, 84, 98, 102, 106, 110, 116, 124, 132, 140, 148, 152, 158, 162, 172, 180, 196, 204, 212, 222, 228, 236],
    long: [92, 188, 238],
  },
  gems: [48, 120, 232],
};

/* ---- the song ---- */
const CH4 = {                    // jazz voicings, liquid style: the same upper notes move over a moving bass
  Dm9: [53, 57, 60, 64], Bbmaj7: [53, 57, 58, 62], Gm9: [53, 57, 58, 62], A7: [55, 57, 61, 64],
  C: [55, 60, 62, 64], F: [53, 57, 60, 64], Am7: [52, 55, 60, 64], D: [54, 57, 61, 64],
};
const RT4 = { Dm9: 38, Bbmaj7: 34, Gm9: 31, A7: 33, C: 36, F: 41, Am7: 33, D: 38 };
const LOOP4 = ['Dm9', 'Bbmaj7', 'Gm9', 'A7'];
const BARS4 = [].concat(
  ['Dm9', 'Dm9', 'Bbmaj7', 'A7'],                          // prism
  LOOP4, LOOP4, LOOP4,                                     // refraction
  ['Bbmaj7', 'F', 'Gm9', 'Dm9', 'Bbmaj7', 'F', 'Gm9', 'A7'], // spectrum
  ['Gm9', 'Bbmaj7', 'C', 'A7'],                            // acceleration
  LOOP4, LOOP4, LOOP4, LOOP4,                              // warp drop
  ['Bbmaj7', 'C', 'F', 'Am7', 'Bbmaj7', 'C', 'Gm9', 'A7'], // white light
  LOOP4, LOOP4,                                            // the last spectrum
  ['D', 'D', 'D', 'D']);                                   // the end of the rainbow: D major
const chordAt4 = bar => CH4[BARS4[clamp(bar, 0, BARS4.length - 1)]];
const rootAt4 = bar => RT4[BARS4[clamp(bar, 0, BARS4.length - 1)]];
const sec4 = b => b < 16 ? 0 : b < 64 ? 1 : b < 96 ? 2 : b < 112 ? 3 : b < 176 ? 4 : b < 208 ? 5 : b < 240 ? 6 : 7;
// a warp gate is crossed halfway through the flight after a warp tap: that 16th step gets the zap
const WARP4 = (() => {
  const ch = STAGE4.chart, m = new Map();
  for (const b of STAGE4.styles.warp) { const j = ch.indexOf(b), nb = ch[j + 1] ?? b + 4; m.set(Math.round((b + (nb - b) / 2) * 4), b); }
  return m;
})();

// The tune, written out tap by tap (MIDI notes). The drops share one hook: A F D F | G A E C#.
// Every warp tap leaps up, so the jump through a gate is also the high point of its phrase.
const N4 = { C4: 60, D4: 62, E4: 64, F4: 65, G4: 67, A4: 69, Bb4: 70, C5: 72, 'C#5': 73, D5: 74, E5: 76, F5: 77, G5: 79, A5: 81, Bb5: 82, 'C#6': 85 };
const MEL4 = Object.fromEntries(Object.entries({
  8: 'D5', 12: 'C#5', 14: 'E5',                                                              // prism
  16: 'A4', 18: 'C5', 20: 'D5', 22: 'F5', 24: 'D5', 26: 'Bb4', 28: 'A4', 30: 'E5',            // refraction
  32: 'A5', 36: 'F5', 38: 'D5', 40: 'D5', 42: 'Bb4', 44: 'C#5', 46: 'E5',
  48: 'A5', 52: 'F5', 54: 'D5', 56: 'G5', 58: 'F5', 60: 'E5', 62: 'C#5',
  64: 'D5', 68: 'A5', 72: 'G5', 76: 'F5', 80: 'A5', 84: 'F5', 88: 'D5', 92: 'E5',            // spectrum
  96: 'D4', 98: 'F4', 100: 'A4', 102: 'D5', 104: 'E5', 106: 'G5', 108: 'A5', 110: 'C#6',     // acceleration
  112: 'A5', 114: 'F5', 116: 'D5', 118: 'F5', 120: 'G5', 122: 'A5', 124: 'E5', 126: 'C#5',   // warp drop: the hook
  128: 'D5', 130.5: 'E5', 132: 'F5', 134: 'A5', 136: 'Bb5', 138.5: 'A5', 140: 'G5', 142: 'E5',
  144: 'A5', 146: 'F5', 148: 'D5', 150: 'F5', 152: 'G5', 154.5: 'A5', 156: 'E5', 158: 'C#5',
  160: 'D5', 162: 'F5', 164: 'A5', 166: 'F5', 168: 'Bb5', 170.5: 'A5', 172: 'G5', 174: 'E5',
  176: 'D5', 180: 'E5', 184: 'A5', 188: 'E5', 192: 'F5', 196: 'G5', 200: 'G5', 202: 'A5', 204: 'C#5', 206: 'E5', // white light
  208: 'A5', 210.5: 'F5', 212: 'D5', 214: 'F5', 216: 'G5', 218: 'A5', 220: 'E5', 222: 'C#5', // the last spectrum
  224: 'D5', 226.5: 'F5', 228: 'A5', 230: 'F5', 232: 'Bb5', 234: 'A5', 236: 'G5', 238: 'E5',
  240: 'D5',
}).map(([b, n]) => [b, N4[n]]));
function melody4() {
  const M = new Map(), ch = SB.def.chart;
  let cur = 69;
  ch.forEach((b, j) => {
    const gap = j < ch.length - 1 ? ch[j + 1] - b : 4;
    if (MEL4[b] != null) cur = MEL4[b];
    else {   // a tap without a written note (if the chart changes): the nearest chord tone
      const pcs = chordAt4(Math.floor(b / 4)).map(x => x % 12); let best = cur, bd = 99;
      for (let m = 60; m <= 81; m++) if (pcs.includes(m % 12) && Math.abs(m - cur) < bd) { bd = Math.abs(m - cur); best = m; }
      cur = best;
    }
    M.set(Math.round(b * 4), { m: cur, dur: Math.min(gap, 2) * SBEAT * 0.8 });
  });
  [[6, 65], [6.5, 67], [7, 69], [7.5, 72]].forEach(([b, m]) => M.set(b * 4, { m, dur: SBEAT * 0.5, pickup: true }));
  return M;
}

// the two-step break: kick on 1 and the "and" of 3, snare on 2 and 4, ghost notes between
function drumAt4(i) {
  const b = i / 4, pos = i % 16, bar = Math.floor(b / 4), o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0, flip: 0, core: 0, ghost: 0, open: 0, ride: 0 };
  if (WARP4.has(i)) o.flip = 1;
  const sec = sec4(b);
  const twoStep = (k, sn) => {
    if (pos === 0 || pos === 10) o.kick = k;
    if (pos === 4 || pos === 12) o.clap = sn;
    if (pos === 7 || pos === 14 || (bar % 2 === 1 && pos === 9)) o.ghost = 0.07;
  };
  if (sec === 0) { if (b >= 8 && pos % 2 === 0) o.hat = pos % 4 === 2 ? 0.03 : 0.015; if (b >= 12 && (pos === 0 || pos === 10)) o.kick = 0.5; }
  else if (sec === 1) {
    twoStep(0.68, 0.24); o.hat = pos % 2 === 0 ? (pos % 4 === 2 ? 0.05 : 0.028) : (b >= 32 ? 0.014 : 0); if (pos === 6 && bar % 2) o.open = 0.05;
    if (b === 16 || b === 48) o.crash = 0.14;
  }
  else if (sec === 2) { if (pos === 0) o.kick = 0.75; if (pos === 8) o.clap = 0.3; if (b >= 80 && pos % 4 === 2) o.hat = 0.03; if (b === 64) o.crash = 0.12; }
  else if (sec === 3) {
    if (pos % 4 === 0) o.kick = 0.8;
    const dens = b < 100 ? 8 : b < 104 ? 4 : b < 108 ? 2 : 1;
    if (b < 111.5 && i % dens === 0) o.snare = 0.05 + (b - 96) * 0.012;
  }
  else if (sec === 4 || sec === 6) {
    twoStep(0.85, 0.32); o.core = o.kick ? 1 : 0;
    o.hat = pos % 2 === 0 ? (pos % 4 === 2 ? 0.075 : 0.035) : 0.022;
    if (pos % 4 === 0) o.ride = 0.03;
    if (pos === 6 || pos === 14) o.open = 0.05;
    if (b === 112 || b === 128 || b === 144 || b === 160 || b === 208 || b === 224) o.crash = 0.22;
  }
  else if (sec === 5) {
    if (b < 192) { if (pos === 0) o.kick = 0.6; if (b === 176) o.crash = 0.16; }
    else { if (pos % 4 === 0) o.kick = 0.75; const dens = b < 200 ? 4 : b < 204 ? 2 : 1; if (b < 207.5 && i % dens === 0) o.snare = 0.05 + (b - 192) * 0.01; if (b === 192) o.crash = 0.12; }
  }
  else if (b === 240) { o.kick = 1; o.core = 1; o.crash = 0.26; }
  return o;
}

/* ---- instruments, new for this stage: a breakbeat kit, FM keys, a reese bass, a vowel pad ---- */
function vKick4(bus, t, vol) {   // a short, punchy DnB kick with a click on top
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.setValueAtTime(185, t); o.frequency.exponentialRampToValueAtTime(46, t + 0.07);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.26);
  vNoise(bus, t, 0.012, 'highpass', 3500, vol * 0.12, 0.7);
}
function vSnare4(bus, t, vol, send) {   // a tight snare: a tone body under bright noise
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(230, t); o.frequency.exponentialRampToValueAtTime(170, t + 0.06);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * 0.7, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.1);
  vNoise(bus, t, 0.15, 'bandpass', 2000, vol, 0.9);
  vNoise(send || bus, t, 0.07, 'highpass', 5200, vol * 0.5, 0.7);
}
function vFM(bus, t, m, dur, vol, ratio, index, send) {   // two-operator FM: an electric piano at ratio 1, a glass bell at 3.5
  const f = mtof(m), c = AC.createOscillator(), mo = AC.createOscillator(), mg = AC.createGain(), g = AC.createGain();
  c.frequency.value = f; mo.frequency.value = f * ratio;
  mg.gain.setValueAtTime(f * index, t); mg.gain.exponentialRampToValueAtTime(f * index * 0.08 + 1, t + Math.min(dur, 0.6));
  mo.connect(mg); mg.connect(c.frequency);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  c.connect(g); g.connect(bus); if (send) g.connect(send);
  c.start(t); mo.start(t); c.stop(t + dur + 0.05); mo.stop(t + dur + 0.05);
}
function vReese(bus, t, m, dur, vol, cut, lfoHz, depth) {   // two detuned saws through a filter that a synced LFO pulls open
  const g = AC.createGain(), f = AC.createBiquadFilter(), lfo = AC.createOscillator(), lg = AC.createGain();
  f.type = 'lowpass'; f.Q.value = 6; f.frequency.value = cut;
  lfo.type = 'triangle'; lfo.frequency.value = lfoHz; lg.gain.value = depth; lfo.connect(lg); lg.connect(f.frequency);
  for (const det of [-0.16, 0.16]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + det); o.connect(f); o.start(t); o.stop(t + dur + 0.05); }
  const sq = AC.createOscillator(); sq.type = 'square'; sq.frequency.value = mtof(m - 12); const sg = AC.createGain(); sg.gain.value = 0.35; sq.connect(sg); sg.connect(f); sq.start(t); sq.stop(t + dur + 0.05);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.setValueAtTime(vol, t + dur * 0.85); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  f.connect(g); g.connect(bus); lfo.start(t); lfo.stop(t + dur + 0.05);
}
function vSub(bus, t, m, dur, vol) {   // a clean sine sub under everything
  const o = AC.createOscillator(), g = AC.createGain();
  o.frequency.value = mtof(m);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.setValueAtTime(vol, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05);
}
function vPad4(bus, t, m, dur, vol, cut, send) {   // a slow detuned-saw pad
  const g = AC.createGain(), f = AC.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = cut; f.Q.value = 0.5;
  for (const det of [-0.1, 0.1]) { const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m + det); o.connect(f); o.start(t); o.stop(t + dur + 0.1); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35); g.gain.setValueAtTime(vol, t + dur * 0.7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  f.connect(g); g.connect(bus); if (send) g.connect(send);
}
const VOWEL4 = { a: [800, 1200], o: [480, 850], e: [420, 2000] };
function vVox(bus, t, m, dur, vol, vowel, send) {   // a wordless "ah": a saw through two formant filters
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = 'sawtooth'; o.frequency.value = mtof(m);
  const vib = AC.createOscillator(), vg = AC.createGain(); vib.frequency.value = 5; vg.gain.value = mtof(m) * 0.006; vib.connect(vg); vg.connect(o.frequency);
  for (const fr of VOWEL4[vowel]) { const f = AC.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = fr; f.Q.value = 7; o.connect(f); f.connect(g); }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(0.12, dur * 0.3)); g.gain.setValueAtTime(vol, t + dur * 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(bus); if (send) g.connect(send);
  o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
}
function vZap(bus, t, vol) {   // the warp: a falling glassy zap
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = 'square'; o.frequency.setValueAtTime(2800, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.16);
  const f = AC.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 4000;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(f); f.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.2);
}

// The player's instrument: an FM pluck, glassy in the quiet parts, with a detuned lead layer in the drops.
function voice4(t, m, dur, v, b) {
  const bus = mus.voice || mus.bus, d = Math.min(0.8, dur + 0.15);
  if (v === 'fm' || v === 'fmEcho') {
    vFM(bus, t, m, d, 0.13, 2, 2.2, v === 'fmEcho' ? mus.send : null);
    vFM(bus, t, m + 12, d * 0.5, 0.03, 3.5, 1.5, null);
  } else {   // 'fmLead'
    vFM(bus, t, m, d, 0.1, 2, 2.6, null);
    vTone(bus, t, m - 0.1, d, 'sawtooth', 0.035, 3200, 0.006);
    vTone(bus, t, m + 0.1, d, 'sawtooth', 0.035, 3200, 0.006);
    vTone(bus, t, m - 12, d * 0.8, 'triangle', 0.035, 1000, 0.01);
    const ch = chordAt4(Math.floor(b / 4)).map(x => x % 12);
    let h = m - 3; while (h > m - 10 && !ch.includes(((h % 12) + 12) % 12)) h--;
    vTone(bus, t, h, d * 0.9, 'sawtooth', 0.02, 1800, 0.01);
  }
}

function playStep4(bus, i, t) {
  const b = i / 4, bar = Math.floor(i / 16), pos = i % 16, end = SB.def.endBeat;
  if (b >= end) return;
  const ch = chordAt4(bar), root = rootAt4(bar), sec = sec4(b), d = drumAt4(i), send = mus.send, r = mus.rate, beat = SBEAT / r, st = STEP / r;
  // drums
  if (d.kick) vKick4(bus, t, d.kick);
  if (d.clap) vSnare4(bus, t, d.clap, send);
  if (d.ghost) vNoise(bus, t, 0.05, 'bandpass', 2300, d.ghost, 1.1);
  if (d.snare) { vSnare4(bus, t, d.snare, null); }
  if (d.hat) vNoise(bus, t, 0.028, 'highpass', 9000, d.hat);
  if (d.open) vNoise(bus, t, 0.2, 'highpass', 7500, d.open);
  if (d.ride) vNoise(bus, t, 0.35, 'bandpass', 5600, d.ride, 3);
  if (d.crash) vNoise(bus, t, 2.2, 'highpass', 4200, d.crash, 0.5);
  if (i === 96 * 4 || i === 192 * 4) vRiser(bus, t, 15.5 * beat);
  // warp gates: a prism shimmer climbs through the beat before, then the zap, a glass chord, and a sub thump
  if (WARP4.has(i + 4)) { vNoiseSwell(bus, t, beat, 0.1, 500, 9000); [0, 1, 2, 3].forEach(k => vFM(bus, t + k * st, ch[k % ch.length] + 24 + (k >> 2) * 12, 0.25, 0.022, 3.5, 1.2, send)); }
  if (WARP4.has(i)) { vZap(bus, t, 0.07); vDrop(bus, t, 160, 40, 0.45, 0.4); ch.forEach(m => vFM(bus, t, m + 24, 0.9, 0.022, 3.5, 1.4, send)); }
  // pads and the vowel choir
  if ((sec === 0 || sec === 2 || sec === 5) && pos === 0) ch.forEach(m => vPad4(bus, t, m, beat * 4.2, sec === 5 ? 0.02 : 0.015, sec === 5 ? 2200 : 1200, send));
  if ((sec === 1 || sec === 4 || sec === 6) && pos === 0) ch.forEach(m => vPad4(bus, t, m, beat * 4.1, 0.012, 900, null));
  if ((sec === 2 || (sec === 0 && b >= 8)) && pos === 0) vVox(bus, t, ch[1] + 12, beat * 3.6, 0.04, bar % 2 ? 'o' : 'a', send);
  if (sec === 5 && pos === 0) { vVox(bus, t, ch[3] + 12, beat * 3.8, 0.045, 'a', send); vVox(bus, t, ch[1] + 12, beat * 3.8, 0.04, 'o', send); }
  if (sec === 7 && pos === 0 && b < end - 4) { ch.forEach(m => vPad4(bus, t, m, beat * 8, 0.03, 2400, send)); vVox(bus, t, 69 + 12, beat * 6, 0.04, 'a', send); }
  // FM electric piano: liquid comping, on the one and pushed a 16th before the half-bar
  if ((sec === 1 || sec === 4 || sec === 6) && (pos === 0 || pos === 7 || (pos === 10 && bar % 2 === 0))) ch.forEach(m => vFM(bus, t, m, pos ? beat * 0.6 : beat * 1.5, (pos ? 0.016 : 0.022) * (sec === 1 ? 0.7 : 1), 1, 1.4, sec === 1 ? send : null));
  // glass bells: a rising arpeggio through the chord, an octave up
  const arp = [ch[0], ch[1], ch[2], ch[3], ch[2] + 12, ch[3] + 12, ch[0] + 24, ch[2] + 12];
  if (sec === 0 && pos % 2 === 0) vFM(bus, t, arp[(i >> 1) % 8] + 12, 0.5, 0.022 + b * 0.001, 3.5, 1.1, send);
  if (sec === 2 && pos % 4 === 0 && !TAPS.has(i)) vFM(bus, t, arp[(i >> 2) % 8] + 12, 0.8, 0.024, 3.5, 1.1, send);
  if (sec === 5 && pos % 2 === 0 && !TAPS.has(i)) vFM(bus, t, arp[(i >> 1) % 8] + 12, 0.4, 0.02, 3.5, 1.0, send);
  if (sec === 7 && pos % 2 === 0 && b < end - 4) vFM(bus, t, [62, 66, 69, 73, 76, 78, 81, 85][(i >> 1) % 8] + 12, 0.7, 0.024, 3.5, 1.0, send);
  if (sec === 6 && pos % 2 === 1 && !TAPS.has(i + 1) && !TAPS.has(i - 1)) vFM(bus, t, arp[i % 8] + 24, 0.12, 0.01, 3.5, 0.8, null);
  // bass: a round sub in the liquid parts, the reese growls in the drops
  if (sec === 0 && b >= 12 && pos === 0) vSub(bus, t, root + 12, beat * 3.8, 0.08);
  if (sec === 1 && (pos === 0 || pos === 10)) vSub(bus, t, root + 12, pos ? beat * 1.4 : beat * 2.3, 0.09);
  if (sec === 1 && pos === 14 && bar % 2) vSub(bus, t, root + 24, beat * 0.45, 0.07);
  if (sec === 2 && pos === 0) vSub(bus, t, root + 12, beat * 3.9, 0.07);
  if (sec === 3 && pos % 8 === 0) vReese(bus, t, root + 12, beat * 1.95, 0.05 + (b - 96) * 0.004, 200 + (b - 96) * 60, 2.87 * (b < 104 ? 1 : 2), 150 + (b - 96) * 30);
  if ((sec === 4 || sec === 6) && pos % 8 === 0) {
    const fast = sec === 6 || bar % 4 === 3;   // the last bar of each phrase and the whole last drop growl in 16ths
    vReese(bus, t, root + 12, beat * 1.95, 0.06, 500, fast ? 11.47 : 5.73, 420);
    vSub(bus, t, root + 12, beat * 1.9, 0.12);
  }
  if (sec === 5 && pos === 0) vSub(bus, t, root + 12, beat * 3.9, b < 192 ? 0.09 : 0.11);
  if (sec === 5 && b >= 192 && pos % 4 === 2) vReese(bus, t, root + 12, beat * 0.45, 0.04, 300 + (b - 192) * 70, 5.73, 200);
  // stabs: a bright chord answering the reese at the end of every other bar
  if ((sec === 4 || sec === 6) && bar % 2 === 1 && (pos === 13 || pos === 15)) ch.forEach(m => vFM(bus, t, m + 12, 0.18, 0.016, 1, 2.4, null));
  if (b === 240) { vSub(bus, t, 26 + 12, beat * 8, 0.13); }
  // pickup notes before the first taps
  const mel = MELODY.get(i);
  if (mel && mel.pickup) vFM(bus, t, mel.m, 0.6, 0.06, 3.5, 1.2, send);
}

const SONG4 = {
  key: 2, drum: i => drumAt4(i), step: (bus, i, t) => playStep4(bus, i, t), melody: () => melody4(), chordAt: bar => chordAt4(bar),
  voice: b => b < 64 ? 'fm' : b < 112 ? 'fmEcho' : b < 176 ? 'fmLead' : b < 208 ? 'fmEcho' : 'fmLead',
  voiceFn: voice4,
};
