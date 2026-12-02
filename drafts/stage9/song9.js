/* ---- Stage 9 draft: gugak and samulnori (working title), A minor pentatonic (gyemyeonjo colour), 100 dotted-quarter beats a minute ----
   A samulnori quartet (kkwaenggwari, jing, janggu, buk) with taepyeongso, haegeum, daegeum, gayageum, geomungo and ajaeng. The beat is a dotted quarter split in three (12/8), as in the
   gutgeori jangdan. Intro (daegeum alone over a drone and the jing), two verses in gutgeori (haegeum melody, gayageum
   ostinato, janggu), a build that speeds the janggu up, a chorus in jajinmori with a four-on-the-floor kick, kkwaenggwari
   and buk, a bridge in eotmori (10/8: 3+2+2+3, a limping metre of its own), the chorus again, a hwimori finale with
   runs of three taps a beat, an outro on the jing.
   12 grid steps a beat: an eighth note is 4 steps (a third of the beat). */
const SUBK = 12, E1 = 1 / 3, E2 = 2 / 3;
const NOTEK = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
// chords with an added colour (add9 or m7), voiced between A3 and A4
const PCK = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const QK = { m: [0, 3, 7, 14], M: [0, 4, 7, 14], m7: [0, 3, 7, 10] };
const chordK = name => { const mm = name.match(/^([A-G])(m7|m|M)?$/); const r = PCK[mm[1]], q = mm[2] || 'M';
  return { root: r, voicing: QK[q].map(iv => { let n = 45 + r + iv; while (n < 57) n += 12; while (n > 76) n -= 12; return n; }).sort((a, b) => a - b), q }; };
const GUT = ['Am', 'Am', 'Am', 'Am', 'F', 'F', 'G', 'G', 'Am', 'Am', 'Em7', 'Em7', 'F', 'G', 'Am', 'Am'];   // a chord every two beats
const CHO = ['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'G', 'Am', 'F', 'C', 'G', 'F', 'G', 'Am', 'Am'];
// the verse melody (haegeum): dotted quarters and quarter-eighth pairs, the swaying gutgeori rhythm
const VERSE = [[0, 'A4', 1], [1, 'C5', E2], [1 + E2, 'D5', E1], [2, 'E5', 2], [4, 'G5', 1], [5, 'E5', E2], [5 + E2, 'D5', E1], [6, 'E5', 2],
  [8, 'C5', 1], [9, 'D5', E2], [9 + E2, 'E5', E1], [10, 'G5', 1], [11, 'A5', 1], [12, 'G5', E2], [12 + E2, 'E5', E1], [13, 'D5', 1], [14, 'E5', 2],
  [16, 'A5', 1], [17, 'C6', E2], [17 + E2, 'A5', E1], [18, 'G5', 2], [20, 'E5', 1], [21, 'G5', E2], [21 + E2, 'E5', E1], [22, 'D5', 2],
  [24, 'C5', 1], [25, 'D5', 1], [26, 'E5', E2], [26 + E2, 'G5', E1], [27, 'D5', 1], [28, 'A4', 4]];
// the chorus hook (piri over haegeum)
const HOOK = [[0, 'A5', 1], [1, 'C6', 1], [2, 'A5', E2], [2 + E2, 'G5', E1], [3, 'E5', 1], [4, 'G5', 1], [5, 'E5', E2], [5 + E2, 'D5', E1], [6, 'E5', 2],
  [8, 'A5', 1], [9, 'C6', 1], [10, 'D6', E2], [10 + E2, 'C6', E1], [11, 'A5', 1], [12, 'G5', 1], [13, 'A5', E2], [13 + E2, 'G5', E1], [14, 'E5', 2],
  [16, 'C6', 1], [17, 'D6', 1], [18, 'E6', E2], [18 + E2, 'D6', E1], [19, 'C6', 1], [20, 'D6', 1], [21, 'C6', E2], [21 + E2, 'A5', E1], [22, 'G5', 2],
  [24, 'A5', E2], [24 + E2, 'G5', E1], [25, 'E5', 1], [26, 'G5', E2], [26 + E2, 'A5', E1], [27, 'C6', 1], [28, 'A5', 4]];
const HOOK_TAPS = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28];
// eotmori: ten eighths a bar in 3+2+2+3, so a bar is 10/3 beats and its accents fall at 0, 1, 1 2/3 and 2 1/3
const EOT = 10 / 3, EOT_ACC = [0, 1, 1 + E2, 2 + E1];
const BRIDGE_CH = ['Am', 'C', 'Dm7', 'Em7', 'F', 'Am'];
const BRIDGE_NOTES = [['E5', 'D5', 'C5', 'A4'], ['C5', 'D5', 'E5', 'G5'], ['A5', 'G5', 'E5', 'D5'], ['E5', 'G5', 'A5', 'C6'], ['D6', 'C6', 'A5', 'G5'], ['A5']];
const bridgeMel = (() => { const out = []; BRIDGE_NOTES.forEach((ns, bar) => ns.forEach((n, j) => { const o = bar * EOT + EOT_ACC[j], nx = j < ns.length - 1 ? bar * EOT + EOT_ACC[j + 1] : (bar + 1) * EOT; out.push([o, n, bar === 5 ? EOT : nx - o]); })); return out; })();
const PHK = {
  intro: { len: 16, chords: ['Am'], taps: [8, 12, 14],
    mel: [[0, 'E5', 3], [3, 'G5', 1], [4, 'A5', 4], [8, 'C6', 2], [10, 'A5', 2], [12, 'G5', 1 + E1], [13 + E1, 'E5', E2], [14, 'D5', 2]] },
  gut1: { len: 32, chords: GUT, mel: VERSE, taps: [0, 2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 27, 28] },
  gut2: { len: 32, chords: GUT, mel: VERSE, taps: [0, 1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 20, 21, 22, 24, 25, 26, 27, 28] },
  build: { len: 16, chords: ['F', 'F', 'G', 'G', 'Am', 'Am', 'Em7', 'Em7'],
    mel: [[0, 'E5', 1], [1, 'G5', 1], [2, 'A5', 1], [3, 'G5', 1], [4, 'A5', 1], [5, 'C6', 1], [6, 'D6', 1], [7, 'C6', 1], [8, 'D6', 1], [9, 'E6', 1], [10, 'G6', 1], [11, 'E6', 1],
      [12, 'E6', E1], [12 + E1, 'D6', E1], [12 + E2, 'C6', E1], [13, 'D6', E1], [13 + E1, 'C6', E1], [13 + E2, 'A5', E1], [14, 'E6', 2]],
    taps: [0, 2, 4, 6, 8, 9, 10, 11, 12, 13, 14] },
  cho1: { len: 32, chords: CHO, mel: HOOK, taps: HOOK_TAPS },
  eot: { len: 6 * EOT, chords: null, mel: bridgeMel, taps: bridgeMel.filter(([o]) => o < 5 * EOT).map(([o]) => o).concat([5 * EOT]) },
  cho2: { len: 32, chords: CHO, mel: HOOK, taps: HOOK_TAPS },
  hwi: { len: 16, chords: ['Am', 'Am', 'F', 'F', 'G', 'G', 'Am', 'Am'],
    mel: [[0, 'A5', 1], [1, 'C6', 1], [2, 'D6', 1], [3, 'E6', E1], [3 + E1, 'D6', E1], [3 + E2, 'C6', E1], [4, 'A5', 1], [5, 'G5', 1], [6, 'A5', 1], [7, 'C6', E1], [7 + E1, 'A5', E1], [7 + E2, 'G5', E1],
      [8, 'E5', 1], [9, 'G5', 1], [10, 'A5', E1], [10 + E1, 'C6', E1], [10 + E2, 'D6', E1], [11, 'E6', 1], [12, 'A6', 4]],
    taps: [0, 1, 2, 3, 3 + E1, 3 + E2, 5, 6, 7, 7 + E1, 7 + E2, 9, 10, 10 + E1, 10 + E2, 12] },
  outro: { len: 8, chords: ['Am'], mel: [], taps: [] },
};
const SEGK = (() => { const order = ['intro', 'gut1', 'gut2', 'build', 'cho1', 'eot', 'cho2', 'hwi', 'outro']; let at = 0;
  return order.map(k => { const ph = PHK[k], s = { k, at, len: ph.len, ph }; at += ph.len; return s; }); })();
const ENDK = SEGK[SEGK.length - 1].at + SEGK[SEGK.length - 1].len;
const segK = b => { let s = SEGK[0]; for (const x of SEGK) if (b >= x.at - 1e-6) s = x; return s; };
const chordAtK = b => { const s = segK(b), lb = b - s.at;
  if (s.k === 'eot') return chordK(BRIDGE_CH[Math.min(5, Math.floor((lb + 1e-6) / EOT))]);
  return chordK(s.ph.chords[Math.min(s.ph.chords.length - 1, Math.floor((lb + 1e-6) / 2))]); };
const STAGE9 = {
  name: T('국악 퓨전'), en: 'Gugak', bpm: 100, endBeat: ENDK, sub: SUBK,
  world: { art: 'waltz', hue: 350, sky: ['#f4d9c8', '#b5504a', '#1d1424'] },
  early: 0.2, late: 0.23,
  chart: SEGK.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {}, gems: [],
  minTw: 0.07,
};

/* ---- the band ---- */
// gyemyeonjo ornaments: mi (E) trembles widely, do (C) breaks down toward ti when the tune falls after it
const pcK = m => ((m % 12) + 12) % 12;
const ornOf = (m, next) => pcK(m) === 4 ? 'shake' : pcK(m) === 0 && next != null && next < m ? 'fall' : null;
const MELK = (() => { const M = new Map(); for (const s of SEGK) s.ph.mel.forEach(([o, n, d], j) => { const m = NOTEK(n), nx = s.ph.mel[j + 1]; M.set(Math.round((s.at + o) * SUBK), { m, dur: d, orn: ornOf(m, nx ? NOTEK(nx[1]) : null) }); }); return M; })();
function melodyK() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => { const step = Math.round(b * SUBK), n = MELK.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 69, dur: (n ? n.dur : Math.min(gap, 1.5)) * SBEAT }); });
  return M;
}
const envK = (g, t, v, a, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
const oscK = (type, f, t, stop) => { const o = AC.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.start(t); o.stop(stop); return o; };
// janggu: the left (gungpyeon) a deep, round hand drum; the right (chaepyeon) a sharp crack of the stick
function vKung(bus, t, v) {
  const o = oscK('sine', 120, t, t + 0.5), g = AC.createGain(); o.frequency.exponentialRampToValueAtTime(72, t + 0.12);
  envK(g, t, v, 0.004, 0.45); o.connect(g); g.connect(bus);
  vNoise(bus, t, 0.06, 'lowpass', 400, v * 0.5, 0.7);
}
function vDeok(bus, t, v) {
  vNoise(bus, t, 0.07, 'bandpass', 2600, v * 0.9, 1.8);
  const o = oscK('triangle', 460, t, t + 0.1), g = AC.createGain(); o.frequency.exponentialRampToValueAtTime(380, t + 0.06); envK(g, t, v * 0.5, 0.002, 0.08); o.connect(g); g.connect(bus);
}
function vBuk(bus, t, v) {   // the barrel drum: a deep boom and the slap of the stick
  const o = oscK('sine', 95, t, t + 0.9), g = AC.createGain(); o.frequency.exponentialRampToValueAtTime(48, t + 0.25); envK(g, t, v, 0.005, 0.8); o.connect(g); g.connect(bus);
  vNoise(bus, t, 0.05, 'bandpass', 900, v * 0.4, 1);
}
function vJing(bus, t, v, send) {   // the gong: a low, wavering hum that swells a little after the strike and rings for seconds
  const f0 = 104;
  for (const [r, a, d] of [[1, 1, 5], [1.012, 0.7, 5], [1.51, 0.35, 3.2], [2.02, 0.3, 3], [2.47, 0.18, 2.2], [3.05, 0.12, 1.6]]) {
    const o = oscK('sine', f0 * r * 0.982, t, t + d + 0.1), g = AC.createGain(); o.frequency.exponentialRampToValueAtTime(f0 * r, t + 0.5);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v * a * 0.6, t + 0.02); g.gain.exponentialRampToValueAtTime(v * a, t + 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(bus); if (send) g.connect(send);
  }
  vNoise(bus, t, 0.12, 'bandpass', 700, v * 0.25, 1);
}
function vKkwaeng(bus, t, v, open, lead) {   // the small gong: bright and clangy, damped by the fingers inside it for the
  // short strokes; the lead player (sangsoe) is tuned a little above the second (busoe), who answers him
  const d = open ? 0.28 : 0.05, sc = lead === false ? 0.86 : 1;
  for (const [f, a] of [[1480, 0.3], [2310, 1], [3170, 0.75], [4090, 0.55], [5580, 0.35]]) {
    const o = oscK('square', f * sc, t, t + d + 0.03), g = AC.createGain(), bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * sc; bp.Q.value = 7;
    envK(g, t, v * a * 0.5, 0.001, d * (f > 4000 ? 0.7 : 1)); o.connect(bp); bp.connect(g); g.connect(bus);
  }
  vNoise(bus, t, d * 0.5, 'highpass', 6000, v * 0.35, 0.7);
}
// gayageum: a plucked silk string; nonghyeon, the left hand's vibrato, wakes after the pluck; bend lifts the note into place
function vGaya(bus, t, m, dur, v, send, bend) {
  const d = Math.min(1.8, Math.max(0.3, dur + 0.35)), f = mtof(m), lp = AC.createBiquadFilter(), g = AC.createGain();
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(5200, t); lp.frequency.exponentialRampToValueAtTime(1100, t + 0.4);
  const vib = oscK('sine', 6, t, t + d), vg = AC.createGain(); vg.gain.setValueAtTime(0, t); vg.gain.setValueAtTime(0, t + 0.16); vg.gain.linearRampToValueAtTime(f * 0.014, t + 0.4); vib.connect(vg);
  for (const [mul, type, a] of [[1, 'triangle', 1], [2, 'sine', 0.35], [3, 'sine', 0.14]]) {
    const o = oscK(type, f * mul * (bend ? 0.9439 : 1), t, t + d), og = AC.createGain(); og.gain.value = a;
    if (bend) o.frequency.exponentialRampToValueAtTime(f * mul, t + 0.12);
    vg.connect(o.frequency); o.connect(og); og.connect(lp);
  }
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.003); g.gain.exponentialRampToValueAtTime(v * 0.3, t + 0.18); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  lp.connect(g); g.connect(bus); if (send) g.connect(send);
  vNoise(bus, t, 0.015, 'bandpass', 3200, v * 0.3, 2);   // the pluck
}
// the melodic voices, each sliding up into its note: haegeum (two silk strings, nasal), daegeum (a big bamboo flute
// with a buzzing membrane and breath), piri (a small double reed), taepyeongso (the shawm of the farmers' band, loud and
// bright), ajaeng (a low bowed zither, rough and dark). The gyemyeonjo ornaments: 'shake' (mi trembles widely),
// 'fall' (do breaks down a half step toward ti near its end).
const KINDK = {
  hae: { types: ['sawtooth', 'sawtooth'], det: [-0.08, 0.08], bpF: 1200, bpQ: 1.1, pkF: 2600, pkG: 6, vib: 5.2, vd: 0.016, scoop: 1, att: 0.06 },
  dae: { types: ['sine', 'triangle'], det: [0, 0.04], bpF: 1800, bpQ: 0.5, pkF: 3000, pkG: 3, vib: 4.6, vd: 0.02, scoop: 2, att: 0.09 },
  piri: { types: ['square', 'sawtooth'], det: [-0.05, 0.05], bpF: 1500, bpQ: 0.9, pkF: 3100, pkG: 7, vib: 6, vd: 0.012, scoop: 1, att: 0.03 },
  tae: { types: ['sawtooth', 'square'], det: [-0.07, 0.07], bpF: 2000, bpQ: 0.55, pkF: 3500, pkG: 10, vib: 6.4, vd: 0.016, scoop: 2, att: 0.02 },
  ajaeng: { types: ['sawtooth', 'sawtooth'], det: [-0.14, 0.14], bpF: 650, bpQ: 0.8, pkF: 1300, pkG: 5, vib: 4.2, vd: 0.01, scoop: 0.6, att: 0.2 },
};
function vLineK(bus, t, m, dur, v, kind, send, orn) {
  const d = Math.max(0.12, dur), f = mtof(m), g = AC.createGain(), bp = AC.createBiquadFilter(), pk = AC.createBiquadFilter(), cfg = KINDK[kind];
  bp.type = 'bandpass'; bp.frequency.value = cfg.bpF; bp.Q.value = cfg.bpQ; pk.type = 'peaking'; pk.frequency.value = cfg.pkF; pk.gain.value = cfg.pkG; pk.Q.value = 1.2;
  const shake = orn === 'shake', vib = oscK('sine', shake ? 4.3 : cfg.vib, t, t + d + 0.3), vg = AC.createGain(), depth = f * cfg.vd * (shake ? 2.6 : 1);
  vg.gain.setValueAtTime(0, t); vg.gain.setValueAtTime(0, t + (shake ? 0.08 : Math.min(0.25, d * 0.4))); vg.gain.linearRampToValueAtTime(d > 0.45 || shake ? depth : depth * 0.3, t + Math.min(d, shake ? 0.3 : 0.7)); vib.connect(vg);
  cfg.types.forEach((type, j) => {
    const f1 = mtof(m + cfg.det[j]), o = oscK(type, mtof(m + cfg.det[j] - cfg.scoop), t, t + d + 0.3); o.frequency.exponentialRampToValueAtTime(f1, t + 0.09);
    if (orn === 'fall' && d > 0.25) { o.frequency.setValueAtTime(f1, t + d * 0.55); o.frequency.exponentialRampToValueAtTime(f1 * 0.9439, t + d * 0.55 + 0.09); }
    vg.connect(o.frequency); const og = AC.createGain(); og.gain.value = j ? 0.6 : 1; o.connect(og); og.connect(bp);
  });
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + cfg.att); g.gain.setValueAtTime(v * 0.9, t + d * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.14);
  bp.connect(pk); pk.connect(g); g.connect(bus); if (send) g.connect(send);
  if (kind === 'dae') { vNoise(bus, t, d, 'bandpass', f * 2, v * 0.12, 3); const bz = oscK('square', f, t, t + d + 0.1), bzh = AC.createBiquadFilter(), bzg = AC.createGain(); bzh.type = 'highpass'; bzh.frequency.value = 2500; envK(bzg, t, v * 0.05, 0.05, d + 0.1); bz.connect(bzh); bzh.connect(bzg); bzg.connect(bus); }
  if (kind === 'hae' || kind === 'ajaeng') vNoise(bus, t, Math.min(d, kind === 'ajaeng' ? d : 0.25), 'bandpass', kind === 'ajaeng' ? 1500 : 3400, v * (kind === 'ajaeng' ? 0.15 : 0.08), 1.2);   // the bow, rosin on the strings
}
function vGeomungo(bus, t, m, dur, v) {   // the geomungo: a low zither struck with a bamboo stick, a hard knock then a deep, buzzing tone
  const d = Math.min(1.6, Math.max(0.25, dur)), f = mtof(m), lp = AC.createBiquadFilter(), g = AC.createGain();
  lp.type = 'lowpass'; lp.frequency.setValueAtTime(2400, t); lp.frequency.exponentialRampToValueAtTime(420, t + 0.2); lp.Q.value = 2;
  for (const [mul, type, a] of [[1, 'sawtooth', 0.7], [1, 'triangle', 1], [2, 'sine', 0.3]]) { const o = oscK(type, f * mul * 1.03, t, t + d), og = AC.createGain(); o.frequency.exponentialRampToValueAtTime(f * mul, t + 0.05); og.gain.value = a; o.connect(og); og.connect(lp); }
  envK(g, t, v, 0.002, d); lp.connect(g); g.connect(bus);
  vNoise(bus, t, 0.03, 'lowpass', 500, v * 0.7, 1); vNoise(bus, t, 0.015, 'bandpass', 1600, v * 0.4, 2);   // the stick on the board
}
function vSubK(bus, t, v) { const o = oscK('sine', 70, t, t + 0.4), g = AC.createGain(); o.frequency.exponentialRampToValueAtTime(40, t + 0.15); envK(g, t, v, 0.004, 0.38); o.connect(g); g.connect(bus); }
function voice9(t, m, dur, v, b) {   // the player's notes: the instrument that carries the tune there
  const bus = mus.voice || mus.bus, d = Math.min(1.4, dur), n = MELK.get(Math.round(b * SUBK)), orn = n ? n.orn : ornOf(m, null);
  if (v === 'gaya9') vGaya(bus, t, m, d, 0.16, mus.send, true);
  else if (v === 'dae9') vLineK(bus, t, m, d, 0.09, 'dae', mus.send, orn);
  else if (v === 'tae9') { vLineK(bus, t, m, d, 0.06, 'tae', mus.send, orn); vLineK(bus, t, m - 12, d, 0.03, 'hae', null, orn); }
  else vLineK(bus, t, m, d, 0.085, 'hae', mus.send, orn);
}

// the jangdan on the janggu, as eighths in the bar (12 a bar of four beats; eotmori 10)
const GUTGEORI = { 0: 'deong', 2: 'deok', 3: 'kung', 5: 'deok', 6: 'kung', 7: 'roll', 9: 'kung', 11: 'deok' };
const JAJIN = { 0: 'deong', 2: 'deok', 3: 'kung', 4: 'deok', 5: 'deok', 6: 'deong', 8: 'deok', 9: 'kung', 10: 'roll' };
const EOTMORI = { 0: 'deong', 3: 'kung', 5: 'deok', 7: 'kung', 9: 'deok' };
function posK(i) {   // where step i falls: section, beat in it, eighth in the bar, step in the eighth
  const b = i / SUBK, s = segK(b), lb = b - s.at, sb = Math.round(lb * SUBK);
  if (s.k === 'eot') { const bar = Math.floor(sb / 40), inb = sb - bar * 40; return { b, s, k: s.k, lb, sb, bar, e: Math.floor(inb / 4), f: inb % 4, beatN: -1 }; }
  const bar = Math.floor(sb / 48), inb = sb - bar * 48; return { b, s, k: s.k, lb, sb, bar, e: Math.floor(inb / 4), f: inb % 4, beatN: Math.floor(inb / 12) };
}
// samulnori: kkwaenggwari (the lead, with a second answering him), janggu, buk and jing. What they play, per step.
function drumAtK(i) {
  const o = { kick: 0, clap: 0, hat: 0, rim: 0, crash: 0, snare: 0 };
  const { k, lb, e, f, bar, sb } = posK(i), cho = k === 'cho1' || k === 'cho2', hwi = k === 'hwi';
  const fin = () => { o.kick = o.buk || o.sub || 0; o.crash = o.jing > 0.7 ? 0.3 : 0; o.hat = o.kkw ? Math.min(0.08, o.kkw) : 0; o.rim = o.deong ? 0.5 : o.deok ? 0.3 : 0; o.clap = o.deong ? 0.4 : 0; return o; };
  if (f !== 0) return o;
  if (k === 'outro') { if (sb === 0) o.jing = 1; if (sb === 3 * SUBK) o.jing = 0.6; if (sb === 6 * SUBK) o.jing = 0.35; return fin(); }
  if (k === 'intro') {
    if (sb === 0) o.jing = 0.9; if (sb === 8 * SUBK) o.jing = 0.6;
    // the lead gong calls the band in: gaeng - gaeng - gae-gaeng!
    const call = { [14 * 3]: [0.07, 1], [14 * 3 + 2]: [0.04, 0], [15 * 3]: [0.08, 1], [15 * 3 + 1]: [0.05, 0], [15 * 3 + 2]: [0.11, 1] }[Math.round(lb * 3)];
    if (call) { o.kkw = call[0]; o.kkwOpen = !!call[1]; }
    if (Math.abs(lb - (15 + E2)) < 1e-6) { o.buk = 0.5; o.deong = 0.6; }
    return fin();
  }
  if (hwi && lb >= 12) { if (sb === 12 * SUBK) { o.jing = 1; o.buk = 1; o.deong = 1; o.kkw = 0.13; o.kkwOpen = true; o.sub = 0.6; } return fin(); }
  const pat = k === 'eot' ? EOTMORI : (cho || hwi || (k === 'build' && lb >= 8)) ? JAJIN : GUTGEORI, hit = pat[e];
  const jv = k === 'gut1' ? 0.7 : k === 'eot' ? 0.5 : 1;
  if (hit === 'deong') o.deong = jv; else if (hit === 'deok') o.deok = jv; else if (hit === 'kung') o.kung = jv; else if (hit === 'roll') o.roll = jv;
  if (hwi) { if (!hit) o.deok = 0.5; }
  if (k === 'eot') { if (e === 0 && bar % 3 === 0) o.jing = 0.5; if (e === 0) o.buk = 0.3; return fin(); }
  if (k === 'gut1') { if (e === 0) { o.buk = 0.5; o.jing = bar === 0 ? 0.8 : 0.5; } if (e === 6) o.buk = 0.3; }
  if (k === 'gut2') {
    if (e === 0) { o.buk = 0.6; o.jing = 0.6; } if (e === 6) o.buk = 0.45; if (e === 3 || e === 9) o.buk = 0.25;
    if (e === 0 || e === 6) { o.kkw = 0.06; o.kkwOpen = true; } else if (e === 2 || e === 3 || e === 5 || e === 8 || e === 9 || e === 11) o.kkw = 0.03;   // the gutgeori garak, softly
    if (sb === 0) o.jing = 0.9;
  }
  if (k === 'build') {
    // the lead and the second gong trade, then play together; the drums close in
    const half = Math.floor((lb + 1e-6) / 2) % 2, rush = lb >= 12;
    if (lb < 12) { o.kkw = (e % 3 === 0 ? 0.08 : 0.045) * (0.7 + lb / 24); o.kkwOpen = e % 3 === 0; o.kkwLead = half === 0; }
    else { o.kkw = e % 3 === 0 ? 0.11 : 0.07; o.kkwOpen = e % 3 === 0; o.kkw2 = 0.05; }
    if (e % 3 === 0) o.buk = 0.35 + lb / 16 * 0.4; if (rush && lb >= 14) o.buk = 0.5;
    if (sb === 0 || sb === 8 * SUBK) o.jing = 0.8;
  }
  if (cho || hwi) {
    // jajinmori: the lead gong on every eighth ("gaen-ji-gaeng"), the second gong answering on the third of each beat
    o.kkw = hwi ? (e % 3 === 0 ? 0.13 : 0.08) : (e % 3 === 0 ? 0.1 : e % 3 === 1 ? 0.045 : 0.06); o.kkwOpen = e % 3 === 0;
    if (e % 3 === 2 || hwi) o.kkw2 = hwi ? 0.055 : 0.05;
    if (e % 3 === 0) o.buk = e === 0 ? 0.8 : 0.55; if (e === 11) o.buk = 0.4; if (hwi && e % 3 === 2) o.buk = 0.45;
    if (e === 0 || e === 6) o.sub = e === 0 ? 0.5 : 0.35;
    if (e === 0) o.jing = sb === 0 ? 1 : 0.7; if (hwi && e === 6) o.jing = 0.6;
  }
  return fin();
}

function playStepK(bus, i, t) {
  const b = i / SUBK; if (b >= SB.def.endBeat) return;
  const P = posK(i), { k, lb, e, f, sb, beatN } = P, C = chordAtK(b), d = drumAtK(i), send = mus.send, beat = SBEAT / mus.rate;
  const cho = k === 'cho1' || k === 'cho2', hwi = k === 'hwi', gut = k === 'gut1' || k === 'gut2';
  // samulnori
  if (d.deong) { vKung(bus, t, 0.22 * d.deong); vDeok(bus, t, 0.12 * d.deong); }
  if (d.deok) { vDeok(bus, t - 0.035, 0.04 * d.deok); vDeok(bus, t, 0.13 * d.deok); }   // gi-deok: a grace note then the crack
  if (d.kung) vKung(bus, t, 0.2 * d.kung);
  if (d.roll) for (let j = 0; j < 4; j++) vDeok(bus, t + j * beat / 6, (0.07 - j * 0.012) * d.roll);   // deo-reo-reo-reo
  if (d.jing) vJing(bus, t, 0.1 * d.jing, send);
  if (d.buk) vBuk(bus, t, 0.34 * d.buk);
  if (d.sub) vSubK(bus, t, 0.3 * d.sub);
  if (d.kkw) vKkwaeng(bus, t, d.kkw, d.kkwOpen, d.kkwLead !== false);
  if (d.kkw2) vKkwaeng(bus, t + 0.004, d.kkw2, false, false);
  const root = 33 + C.root, voic = C.voicing;
  // the ajaeng's drone (root and fifth) under everything but the intro's first bars, a chord every two beats
  if (f === 0 && e % 6 === 0 && k !== 'eot' && k !== 'outro' && !(k === 'intro' && lb < 8) && !(hwi && lb >= 12)) { vLineK(bus, t, 45 + C.root, beat * 2, cho || hwi ? 0.035 : 0.025, 'ajaeng', send); vLineK(bus, t, 52 + C.root, beat * 2, 0.018, 'ajaeng', null); }
  if (k === 'intro' && sb === 0) { vLineK(bus, t, 45, beat * 8, 0.03, 'ajaeng', send); vLineK(bus, t, 52, beat * 8, 0.018, 'ajaeng', null); }
  if (k === 'eot' && f === 0 && e === 0) vLineK(bus, t, 45 + C.root, beat * EOT, 0.025, 'ajaeng', send);
  // intro: gayageum harmonics answering the daegeum
  if (k === 'intro' && f === 0 && e % 3 === 0 && lb >= 4 && lb < 14 && Math.floor(lb) % 2 === 0) vGaya(bus, t, [69, 76, 81, 76][Math.floor(lb / 2) % 4], beat, 0.05, send, false);
  // the gayageum's rolling figure under the verses and the build
  if ((gut || k === 'build') && f === 0) {
    const fig = [0, 2, 1, 3, 2, 1][e % 6], m = voic[fig % voic.length] + (e % 6 === 3 ? 12 : 0);
    vGaya(bus, t, m, beat * 0.5, 0.04, e % 3 === 0 ? send : null, false);
  }
  // the geomungo in the bass: struck on the strong beats
  if ((gut || k === 'build') && f === 0 && (e === 0 || e === 6)) vGeomungo(bus, t, root, beat * 1.6, 0.13);
  if ((cho || hwi) && f === 0 && e % 3 === 0 && !(hwi && lb >= 12)) vGeomungo(bus, t, root + (beatN % 2 ? 7 : 0), beat * 0.8, 0.14);
  if (k === 'eot' && f === 0 && e === 0) vGeomungo(bus, t, root, beat * 2, 0.12);
  // the melody: daegeum in the intro, haegeum in the verses (a piri under it the second time), the chorus and the
  // finale on taepyeongso with the haegeum an octave down, the bridge on gayageum
  const mel = MELK.get(i);
  if (mel && !TAPS.has(i)) {
    const dd = mel.dur * beat;
    if (k === 'intro') vLineK(bus, t, mel.m, dd, 0.08, 'dae', send, mel.orn);
    else if (gut || k === 'build') { vLineK(bus, t, mel.m, dd, 0.07, 'hae', send, mel.orn); if (k === 'gut2') vLineK(bus, t, mel.m - 12, dd, 0.03, 'piri', null, mel.orn); }
    else if (cho || hwi) { vLineK(bus, t, mel.m, dd, 0.055, 'tae', send, mel.orn); vLineK(bus, t, mel.m - 12, dd, 0.04, 'hae', null, mel.orn); }
    else if (k === 'eot') vGaya(bus, t, mel.m, dd, 0.14, send, true);
  }
  // sinawi: in the second chorus the daegeum wanders around the tune an octave up, a beat behind
  if (k === 'cho2' && f === 0) { const prev = MELK.get(i - SUBK); if (prev && e % 3 === 0) vLineK(bus, t, prev.m + 12, Math.min(1, prev.dur) * beat, 0.022, 'dae', send, prev.orn); }
  if (k === 'eot' && f === 0 && e === 5) vLineK(bus, t, voic[2] + 12, beat * 1.5, 0.035, 'dae', send, 'shake');
  // a gayageum glissando, a rush down the strings, into each chorus and the finale
  if ((k === 'build' || k === 'eot' || (k === 'cho2' && lb >= 31)) && f === 0) {
    const toEnd = segK(b).len - lb;
    if (toEnd <= 1 + 1e-6 && toEnd > 0) { const run = [93, 91, 88, 86, 84, 81, 79, 76, 74, 72, 69, 67]; for (let j = 0; j < 12; j++) vGaya(bus, t + j * beat / 12, run[j], beat * 0.4, 0.05, j % 4 ? null : send, false); }
  }
  // the last hit and the outro
  if (hwi && sb === 12 * SUBK) { vLineK(bus, t, 81, beat * 3.5, 0.06, 'tae', send, 'shake'); vLineK(bus, t, 69, beat * 3.5, 0.04, 'hae', null, 'shake'); vLineK(bus, t, 45, beat * 5, 0.04, 'ajaeng', send); vGeomungo(bus, t, 33, beat * 3, 0.18); }
  if (k === 'outro' && sb === 0) { vLineK(bus, t, 81, beat * 6, 0.07, 'dae', send, 'shake'); vLineK(bus, t, 45, beat * 7, 0.03, 'ajaeng', send); }
  if (k === 'outro' && sb === 3 * SUBK) { const run = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81]; run.forEach((m, j) => vGaya(bus, t + j * beat / 10, m, beat * 1.5, 0.05, send, false)); }
}

const SKY_HUEK = [[0, 350], [16, 345], [80, 355], [96, 5], [128, 340], [148, 5], [180, 15], [ENDK, 350]];
const PLANET_HUEK = [[0, 350], [16, 15], [96, 0], [128, 330], [148, 10], [196, 45]];
const SECTIONSK = SEGK.map(s => ({ at: s.at, name: s.k, hue: 350, ph: 350 }));
const SONG9 = {
  ver: 2, key: 9, sub: SUBK, drum: i => drumAtK(i), step: (bus, i, t) => playStepK(bus, i, t), melody: () => melodyK(),
  chordAt: bar => chordAtK(bar * 4).voicing,
  voice: b => { const k = segK(b).k; return k === 'intro' ? 'dae9' : k === 'eot' ? 'gaya9' : k === 'cho1' || k === 'cho2' || k === 'hwi' ? 'tae9' : 'hae9'; },
  voiceFn: voice9,
  bd: { aurora: [0, 16], dust: [16, 80], streak: [96, 128], drop: [148, 196], dawn: [ENDK - 8, ENDK + 20] }, spin: 1, dropHue: 350,
  sections: SECTIONSK, sky: SKY_HUEK, planet: PLANET_HUEK, hint: HINT_STAGE,
};
