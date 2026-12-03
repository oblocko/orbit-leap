/* ---- Stage 9 draft: gugak and samulnori (working title), namdo gyemyeonjo on A, 100 dotted-quarter beats a minute ----
   A samulnori quartet (kkwaenggwari, jing, janggu, buk) with taepyeongso, haegeum, daegeum, gayageum, geomungo and
   ajaeng. No chords: every instrument plays the same tune in its own way (heterophony) over a drone, the way a folk
   ensemble does. The mode is namdo gyemyeonjo: la (A) is the plain centre, mi (E) trembles widely, do (C) breaks down
   toward ti when the tune falls.
   The beat is a dotted quarter split in three (12/8). Intro (the daegeum alone over the ajaeng's drone and the jing,
   then the lead kkwaenggwari calls the band in), two verses in gutgeori, a build where the two kkwaenggwari trade, a
   chorus in jajinmori led by the taepyeongso, a bridge in eotmori (10/8: 3+2+2+3), the chorus again with the daegeum
   wandering round the tune (sinawi), a hwimori finale with runs of three taps a beat, an outro on the jing.
   The instruments are modelled, not sampled: plucked strings by Karplus-Strong, drums and gongs by their modes,
   bowed and blown lines by additive synthesis with a breathing, wandering pitch; each is rendered once into a buffer.
   12 grid steps a beat: an eighth note is 4 steps (a third of the beat). */
const SUBK = 12, E1 = 1 / 3, E2 = 2 / 3;
const NOTEK = s => { const m = s.match(/^([A-G])(#|b)?(\d)$/); return 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
// the verse (gutgeori): la, a rise to a trembling mi, do breaking down to ti on the way home
const VERSE = [[0, 'A4', 1], [1, 'C5', 1], [2, 'E5', 2], [4, 'D5', E2], [4 + E2, 'C5', E1], [5, 'A4', 1], [6, 'E4', 2],
  [8, 'A4', 1], [9, 'C5', E2], [9 + E2, 'D5', E1], [10, 'E5', 1], [11, 'A5', 1], [12, 'G5', E2], [12 + E2, 'E5', E1], [13, 'D5', E2], [13 + E2, 'C5', E1], [14, 'A4', 2],
  [16, 'A5', 2], [18, 'C6', 1], [19, 'A5', 1], [20, 'E5', 2], [22, 'D5', 1], [23, 'C5', 1],
  [24, 'A4', 1], [25, 'C5', E2], [25 + E2, 'D5', E1], [26, 'E5', 1], [27, 'D5', E2], [27 + E2, 'C5', E1], [28, 'A4', 4]];
const VERSE_TAPS = [0, 1, 2, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16, 18, 19, 20, 22, 23, 24, 25, 26, 27, 28];
// the chorus (jajinmori, taepyeongso): the octave leap, a high trembling mi, a long fall home
const HOOK = [[0, 'A5', 1], [1, 'A5', 1], [2, 'C6', E2], [2 + E2, 'A5', E1], [3, 'E5', 1], [4, 'G5', E2], [4 + E2, 'E5', E1], [5, 'D5', E2], [5 + E2, 'C5', E1], [6, 'A4', 2],
  [8, 'E5', 1], [9, 'A5', 1], [10, 'C6', 1], [11, 'E6', 1], [12, 'D6', E2], [12 + E2, 'C6', E1], [13, 'A5', 1], [14, 'E5', 2],
  [16, 'A5', 1], [17, 'C6', 1], [18, 'E6', 1], [19, 'A6', 1], [20, 'G6', E2], [20 + E2, 'E6', E1], [21, 'D6', E2], [21 + E2, 'C6', E1], [22, 'A5', 2],
  [24, 'C6', 1], [25, 'A5', E2], [25 + E2, 'G5', E1], [26, 'E5', 1], [27, 'D5', E2], [27 + E2, 'C5', E1], [28, 'A4', 4]];
const HOOK_TAPS = [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28];
// eotmori: ten eighths a bar in 3+2+2+3, so a bar is 10/3 beats and its accents fall at 0, 1, 1 2/3 and 2 1/3
const EOT = 10 / 3, EOT_ACC = [0, 1, 1 + E2, 2 + E1];
const BRIDGE_NOTES = [['A4', 'C5', 'E5', 'A5'], ['G5', 'E5', 'D5', 'C5'], ['A4', 'C5', 'D5', 'E5'], ['A5', 'C6', 'A5', 'E5'], ['D5', 'C5', 'A4', 'E4'], ['A4']];
const bridgeMel = (() => { const out = []; BRIDGE_NOTES.forEach((ns, bar) => ns.forEach((n, j) => { const o = bar * EOT + EOT_ACC[j], nx = j < ns.length - 1 ? bar * EOT + EOT_ACC[j + 1] : (bar + 1) * EOT; out.push([o, n, bar === 5 ? EOT : nx - o]); })); return out; })();
const PHK = {
  intro: { len: 16, taps: [4, 8, 12],
    mel: [[0, 'E5', 3], [3, 'A5', 1], [4, 'A5', 2], [6, 'C6', 1], [7, 'A5', 1], [8, 'E5', 3], [11, 'D5', E2], [11 + E2, 'C5', E1], [12, 'A4', 4]] },
  gut1: { len: 32, mel: VERSE, taps: [0, 2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28] },
  gut2: { len: 32, mel: VERSE, taps: VERSE_TAPS },
  build: { len: 16,
    mel: [[0, 'A4', 1], [1, 'C5', 1], [2, 'D5', 1], [3, 'E5', 1], [4, 'A4', 1], [5, 'C5', 1], [6, 'E5', 1], [7, 'G5', 1], [8, 'A5', 1], [9, 'C6', 1], [10, 'D6', 1], [11, 'E6', 1], [12, 'E6', 2], [14, 'A6', 2]],
    taps: [0, 2, 4, 6, 8, 9, 10, 11, 12, 14] },
  cho1: { len: 32, mel: HOOK, taps: HOOK_TAPS },
  eot: { len: 6 * EOT, mel: bridgeMel, taps: bridgeMel.filter(([o]) => o < 5 * EOT).map(([o]) => o).concat([5 * EOT]) },
  cho2: { len: 32, mel: HOOK, taps: HOOK_TAPS },
  hwi: { len: 16,
    mel: [[0, 'A5', 1], [1, 'C6', 1], [2, 'D6', 1], [3, 'E6', E1], [3 + E1, 'D6', E1], [3 + E2, 'C6', E1], [4, 'A5', 1], [5, 'G5', 1], [6, 'A5', 1], [7, 'C6', E1], [7 + E1, 'A5', E1], [7 + E2, 'G5', E1],
      [8, 'E5', 1], [9, 'G5', 1], [10, 'A5', E1], [10 + E1, 'C6', E1], [10 + E2, 'D6', E1], [11, 'E6', 1], [12, 'A6', 4]],
    taps: [0, 1, 2, 3, 3 + E1, 3 + E2, 5, 6, 7, 7 + E1, 7 + E2, 9, 10, 10 + E1, 10 + E2, 12] },
  // pan: the samulnori alone. The lead kkwaenggwari calls (the player's taps are his strokes), the second answers,
  // the janggu and the buk join, it thickens into runs of three and ends on four strokes together
  sam: { len: 24, mel: [], taps: [0, 1, 2, 3, 4, 5, 6, 6 + E2, 7 + E1, 8, 9, 10, 11, 12, 12 + E2, 13 + E1, 14, 15, 16, 17, 18, 19, 20, 21, 21 + E1, 21 + E2, 22, 23] },
  outro: { len: 8, mel: [], taps: [] },
};
const SEGK = (() => { const order = ['intro', 'gut1', 'gut2', 'build', 'cho1', 'sam', 'eot', 'cho2', 'hwi', 'outro']; let at = 0;
  return order.map(k => { const ph = PHK[k], s = { k, at, len: ph.len, ph }; at += ph.len; return s; }); })();
const ENDK = SEGK[SEGK.length - 1].at + SEGK[SEGK.length - 1].len;
const segK = b => { let s = SEGK[0]; for (const x of SEGK) if (b >= x.at - 1e-6) s = x; return s; };
// no chord changes, only the drone on la and mi (the game's own layers ask for a chord now and then)
const DRONEK = { root: 9, voicing: [57, 64, 69] };
const chordAtK = () => DRONEK;
const STAGE9 = {
  name: T('국악'), en: 'Gugak', bpm: 100, endBeat: ENDK, sub: SUBK,
  world: { art: 'waltz', hue: 350, sky: ['#f4d9c8', '#b5504a', '#1d1424'] },
  early: 0.2, late: 0.23,
  chart: SEGK.flatMap(s => s.ph.taps.map(o => s.at + o)),
  styles: {}, gems: [],
  minTw: 0.07,
};

/* ---- the band ---- */
const pcK = m => ((m % 12) + 12) % 12;
const ornOf = (m, next) => pcK(m) === 4 ? 'shake' : pcK(m) === 0 && next != null && next < m ? 'fall' : null;
// every melody note with its ornament and the note before it (for the glide of the strings)
const MELLK = (() => { const L = []; for (const s of SEGK) s.ph.mel.forEach(([o, n, d], j) => { const m = NOTEK(n), nx = s.ph.mel[j + 1], pv = s.ph.mel[j - 1];
  L.push({ b: s.at + o, m, dur: d, orn: ornOf(m, nx ? NOTEK(nx[1]) : null), from: pv && o - (pv[0] + pv[2]) < 0.05 ? NOTEK(pv[1]) : null }); }); return L; })();
const MELK = new Map(MELLK.map(n => [Math.round(n.b * SUBK), n]));
const melAtK = b => { let r = null; for (const n of MELLK) { if (n.b > b + 1e-6) break; if (b < n.b + n.dur - 1e-6) r = n; } return r; };   // the note sounding at beat b
function melodyK() {
  const M = new Map(), ch = SB.def.chart;
  ch.forEach((b, j) => { const step = Math.round(b * SUBK), n = MELK.get(step), gap = j < ch.length - 1 ? ch[j + 1] - b : 4; M.set(step, { m: n ? n.m : 69, dur: (n ? n.dur : Math.min(gap, 1.5)) * SBEAT }); });
  return M;
}

/* ---- the instruments, modelled and rendered once into buffers ---- */
const hashK = (a, b = 0) => { const x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); };   // a steady "random" per step
const mkRngK = seed => { let s = (seed * 2654435761) % 2147483647 || 1; if (s < 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; };
const KB = new Map();
function bufK(key, sec, fill) {
  const sr = AC.sampleRate, kk = key + '@' + sr; let b = KB.get(kk); if (b) return b;
  const n = Math.max(1, Math.ceil(sec * sr)), d = new Float32Array(n); fill(d, sr, n);
  let pk = 0; for (let j = 0; j < n; j++) { const a = Math.abs(d[j]); if (a > pk) pk = a; }
  if (pk > 0) { const s = 0.9 / pk; for (let j = 0; j < n; j++) d[j] *= s; }
  b = AC.createBuffer(1, n, sr); b.getChannelData(0).set(d); KB.set(kk, b); return b;
}
// a hall made of decaying, darkening noise
const REVK = new WeakMap();
function revK(bus) {
  let r = REVK.get(bus); if (r) return r;
  const sr = AC.sampleRate, len = Math.ceil(sr * 2.4), ir = AC.createBuffer(2, len, sr), rnd = mkRngK(77);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0;
    for (let j = 0; j < len; j++) { const tt = j / sr, a = Math.exp(-tt / 0.55) * (tt < 0.012 ? tt / 0.012 : 1), k = 0.75 - 0.6 * Math.min(1, tt / 2); lp += (rnd() * 2 - 1 - lp) * k; d[j] = lp * a * 0.5; } }
  const cv = AC.createConvolver(); cv.buffer = ir; const g = AC.createGain(); g.gain.value = 0.28; cv.connect(g); g.connect(bus);
  r = cv; REVK.set(bus, r); return r;
}
// play a buffer; rate/curve bend it (the strings' nonghyeon), wet sends it to the hall
function playK(bus, t, buf, v, o = {}) {
  const s = AC.createBufferSource(); s.buffer = buf; const g = AC.createGain(); v *= 0.92; g.gain.value = v;
  if (o.curve) s.playbackRate.setValueCurveAtTime(o.curve, t, o.curveDur); else if (o.rate) s.playbackRate.value = o.rate;
  s.connect(g); g.connect(bus);
  if (o.wet) { const w = AC.createGain(); w.gain.value = o.wet; g.connect(w); w.connect(revK(bus)); }
  if (o.stop) { g.gain.setValueAtTime(v, t + o.stop); g.gain.exponentialRampToValueAtTime(0.0001, t + o.stop + 0.08); s.start(t); s.stop(t + o.stop + 0.1); }
  else s.start(t);
  return s;
}
// a two-pole resonator in place (bandpass), for noise colouring
function resoK(x, sr, f, q) { const w = 2 * Math.PI * f / sr, al = Math.sin(w) / (2 * q), a0 = 1 + al, b0 = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0;
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0; const y = new Float32Array(x.length); for (let j = 0; j < x.length; j++) { const v = b0 * x[j] - b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x[j]; y2 = y1; y1 = v; y[j] = v; } return y; }
const noiseK = (n, seed) => { const r = mkRngK(seed), a = new Float32Array(n); for (let j = 0; j < n; j++) a[j] = r() * 2 - 1; return a; };

/* drums: the skin itself is simulated. A grid of points on a round membrane obeys the wave equation, losing its
   high frequencies faster than its low ones; the mallet or stick presses it for a moment at a spot off the centre;
   the harder the skin is pushed the tighter it is, so the pitch sinks as the stroke dies away. The buk has two
   skins joined by the air inside the barrel. What is heard is the skin's movement as a whole (the boom) and at one
   point (the colour), then the shell's wood and the stick's own click are added. */
function memK(o, rnd) {
  const N = o.N, srs = o.srs, n = Math.ceil(o.sec * srs), R = (N - 1) / 2, NN = N * N, I = [];
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const dx = x - R, dy = y - R; if (dx * dx + dy * dy < (R - 1) * (R - 1)) I.push(y * N + x); }
  const II = Int32Array.from(I), cnt = II.length, heads = [];
  for (let h = 0; h < (o.heads || 1); h++) heads.push({ a: new Float32Array(NN), b: new Float32Array(NN), c: new Float32Array(NN), l2: h ? o.l2b : o.l2, V: 0, Vp: 0 });
  const ang = rnd() * 6.28, hr = o.hitR * (R - 1), hx = R + hr * Math.cos(ang), hy = R + hr * Math.sin(ang), hit = [];
  for (const k of II) { const x = k % N, y = (k - x) / N, dd = Math.hypot(x - hx, y - hy); if (dd < o.hitW) hit.push([k, 0.5 + 0.5 * Math.cos(Math.PI * dd / o.hitW)]); }
  const pa = ang + 2.2, pk = Math.round(R + 0.45 * (R - 1) * Math.sin(pa)) * N + Math.round(R + 0.45 * (R - 1) * Math.cos(pa));
  const s = o.sigma / srs, kap = o.kap, out = new Float32Array(n);
  let p = 0, env = 0, envPk = 1e-12, l2s = 1 + o.tm, ppv = 0;
  for (let j = 0; j < n; j++) {
    const tt = j / srs, F = tt < o.dur ? Math.pow(Math.sin(Math.PI * tt / o.dur), 1.5) * 1e-3 : 0;
    for (let h = 0; h < heads.length; h++) {
      const H = heads[h], u0 = H.a, u1 = H.b, u2 = H.c, l2 = H.l2 * l2s, inv = 1 / (1 + s), dmp = 1 - s; let V = 0;
      for (let q = 0; q < cnt; q++) { const k = II[q], L1 = u1[k - 1] + u1[k + 1] + u1[k - N] + u1[k + N] - 4 * u1[k], L0 = u0[k - 1] + u0[k + 1] + u0[k - N] + u0[k + N] - 4 * u0[k];
        const v = (2 * u1[k] - dmp * u0[k] + l2 * L1 + kap * (L1 - L0) + p) * inv; u2[k] = v; V += v; }
      if (h === 0 && F) for (const [k, w] of hit) u2[k] += F * w;
      H.a = u1; H.b = u2; H.c = u0; H.Vp = H.V; H.V = V;
    }
    let Vs = 0; for (const H of heads) Vs += H.V; p = o.air ? -o.air * Vs / cnt : 0;
    const H0 = heads[0], pv = H0.b[pk] - H0.a[pk];
    out[j] = (H0.V - H0.Vp) / cnt * o.mono + pv * o.point + (heads[1] ? (heads[1].V - heads[1].Vp) / cnt * o.mono * 0.6 : 0);
    // the tension follows how far the skin swings
    const a = Math.abs(H0.b[pk]); env = Math.max(a, env * 0.9995); if (env > envPk) envPk = env;
    if ((j & 15) === 0) l2s = 1 + o.tm * Math.min(1, env / envPk) * (tt < o.dur * 2 ? 1 : 1);
  }
  return out;
}
// resample from the simulation's rate into d (linear), with a gentle low-pass against the steps
function intoK(d, sr, n, x, srs, g) { const r = srs / sr; let lp = 0; const k = Math.min(1, srs / sr * 2.2);
  for (let j = 0; j < n; j++) { const q = j * r, i0 = Math.floor(q); if (i0 + 1 >= x.length) break; const v = x[i0] + (x[i0 + 1] - x[i0]) * (q - i0); lp += (v - lp) * k; d[j] += lp * g; } }
const normK = x => { let pk = 0; for (const v of x) pk = Math.max(pk, Math.abs(v)); if (pk > 0) for (let j = 0; j < x.length; j++) x[j] /= pk; return x; };

/* gongs: hundreds of the brass's modes, the strong low ones beating against their near twins, the high ones
   blooming a moment after the strike (the energy spreading upward through the metal) and dying sooner */
function gongK(d, sr, n, modes, rnd) {
  const B = 32, kk = 2 * Math.PI / sr;
  for (const m of modes) {
    let x = Math.cos(m.ph), y = Math.sin(m.ph);
    for (let s0 = 0; s0 < n; s0 += B) {
      const tt = s0 / sr, s1 = Math.min(n, s0 + B), te = s1 / sr; if (tt > 7 * m.dec) break;
      const env = u => m.a * Math.exp(-u / m.dec) * (m.rise ? 1 - Math.exp(-u / m.rise) : 1) * (m.wob ? 1 + m.wob * Math.sin(u * m.wobR * 6.283 + m.ph) : 1);
      const a0 = env(tt), da = (env(te) - a0) / (s1 - s0);   // the level glides sample by sample, no steps
      const f = m.f * (1 + (m.gl || 0) * (1 - Math.exp(-tt / 0.6))), w = kk * f, c = Math.cos(w), sn = Math.sin(w);
      let a = a0; for (let j = s0; j < s1; j++) { const nx = x * c - y * sn; y = x * sn + y * c; x = nx; d[j] += a * y; a += da; }
      const mg = 1 / Math.hypot(x, y); x *= mg; y *= mg;
    }
  }
}
// strength buckets: a harder stroke is a shorter, brighter contact, not just a louder one
const DRBASE = { kung: 0.95, deok: 0.38, buk: 1.6, jing: 0.85 };
function drumBufK(kind, varn, lvl = 1) {
  const sec = kind === 'jing' ? 7 : kind === 'buk' ? 1.5 : kind === 'kung' ? 1.2 : kind === 'deok' ? 0.45 : kind === 'kkwO' ? 1.4 : 0.3;
  return bufK('dr2' + kind + varn + 'L' + lvl, sec, (d, sr, n) => {
    const rnd = mkRngK(kind.length * 131 + varn * 17 + lvl * 5 + 3), j1 = () => 1 + (rnd() - 0.5) * 0.04, hard = [0.75, 1, 1.35][lvl];
    if (kind === 'kung') {   // the janggu's left skin under the gungchae: a round wooden ball, a deep boom with the skin's colour
      const x = memK({ N: 76, srs: 16000, sec, l2: 0.3 * j1(), sigma: 4.5, kap: 0.005, tm: 0.16 * hard, dur: 0.0014 / hard, hitR: 0.35 + rnd() * 0.15, hitW: 2, mono: 1, point: 1.2, air: 0 }, rnd);
      intoK(d, sr, n, normK(x), 16000, 1);
      const body = resoK(d, sr, 150, 2.5), b2 = resoK(d, sr, 480, 3); for (let j = 0; j < n; j++) d[j] += body[j] * 0.9 + b2[j] * 0.35;
      const nz = resoK(noiseK(n, varn * 3 + lvl + 11), sr, 900, 0.45); for (let j = 0; j < n; j++) d[j] += nz[j] * 0.9 * hard * Math.exp(-j / sr / 0.018);
    } else if (kind === 'deok') {   // the right skin, thin and tight, under the bamboo yeolchae: a crack and a short, high ring
      const x = memK({ N: 44, srs: 32000, sec, l2: 0.3 * j1(), sigma: 22, kap: 0.012, tm: 0.06 * hard, dur: 0.0006 / hard, hitR: 0.55 + rnd() * 0.2, hitW: 1.5, mono: 0.5, point: 1, air: 0 }, rnd);
      intoK(d, sr, n, normK(x), 32000, 1);
      const nz = noiseK(n, varn * 3 + lvl + 21), cr = resoK(nz, sr, 3800, 0.5), st = resoK(nz, sr, 1900 * j1(), 6);   // the stick on skin, the bamboo's own knock
      for (let j = 0; j < n; j++) { const tt = j / sr; d[j] += cr[j] * 3 * hard * Math.exp(-tt / 0.009) + st[j] * 3 * Math.exp(-tt / 0.02); }
      const body = resoK(d, sr, 640, 4); for (let j = 0; j < n; j++) d[j] += body[j] * 0.25;
    } else if (kind === 'buk') {   // the barrel drum: two thick skins joined by the air in the barrel, struck with a stick
      const x = memK({ N: 70, srs: 12000, sec, heads: 2, l2: 0.3 * j1(), l2b: 0.27 * j1(), sigma: 3.5, kap: 0.005, tm: 0.26 * hard, dur: 0.0009 / hard, hitR: 0.3 + rnd() * 0.2, hitW: 1.5, mono: 1, point: 1.2, air: 0.08 }, rnd);
      intoK(d, sr, n, normK(x), 12000, 1);
      const nz = noiseK(n, varn * 3 + lvl + 31), sl = resoK(nz, sr, 1500, 0.45), wd = resoK(nz, sr, 2600 * j1(), 5);
      for (let j = 0; j < n; j++) { const tt = j / sr; d[j] += sl[j] * 2.2 * hard * Math.exp(-tt / 0.014) + wd[j] * 1.6 * Math.exp(-tt / 0.012); }
      const shell = resoK(d, sr, 200, 2), boom = resoK(d, sr, 85, 3); for (let j = 0; j < n; j++) d[j] += shell[j] * 0.6 + boom[j] * 0.8;
    } else if (kind === 'jing') {   // the big gong under a padded mallet: a low hum that wavers and swells, shimmer above it
      // a padded mallet on a big, thin, bossless gong. The strike first: a splash of the metal's many inharmonic modes
      // (the "jing" of it) over the mallet's thud, gone within a fraction of a second; under it the gong's own modes,
      // spaced unevenly like a plate's (not a horn's harmonics), each a close pair that beats slowly (the gong's
      // "crying"); the lowest swells after the strike and its pitch lifts a little as the metal settles
      const f0 = 150 * j1(), M = [];
      const PART = [[1, 1, 5, 0.018], [1.43, 0.5, 3.2, 0.012], [1.87, 0.55, 2.8, 0.008], [2.34, 0.45, 2.4, 0.005], [2.79, 0.4, 2, 0.004], [3.31, 0.32, 1.7, 0],
        [3.86, 0.26, 1.4, 0], [4.47, 0.2, 1.2, 0], [5.12, 0.16, 1, 0], [5.83, 0.12, 0.85, 0], [6.61, 0.09, 0.7, 0], [7.42, 0.07, 0.6, 0]];
      for (const [r, a, dec, gl] of PART) {
        const bt = 0.5 + rnd() * 1.2, up = r > 1.2 ? (0.75 + 0.35 * hard) * (r < 4.6 ? 1.15 : 1.05) : 1, lg = r > 1.2 && r < 4.6 ? 1.15 : 1;
        M.push({ f: f0 * r * (1 + (rnd() - 0.5) * 0.01), a: a * up, dec: dec * lg * j1(), gl, rise: r === 1 ? 0.18 : 0.004, ph: rnd() * 6, wob: r === 1 ? 0.1 : 0, wobR: 0.6 });
        M.push({ f: f0 * r + bt, a: a * up * 0.55, dec: dec * lg * j1(), gl, rise: r === 1 ? 0.24 : 0.004, ph: rnd() * 6 });
      }
      // the splash of the strike
      // fewer, distinct modes ringing a little longer: a clear "jing" rather than a crash
      for (let k = 0; k < 28; k++) { const f = f0 * (3.6 + k * 0.97 + rnd() * 0.5); M.push({ f, a: 0.85 * hard * (0.6 + 0.4 * rnd()) * Math.pow(900 / f, 0.15), dec: (0.2 + 0.22 * rnd()) * Math.pow(1200 / f, 0.35), rise: 0.002, ph: rnd() * 6 }); }
      for (let k = 0; k < 40; k++) { const f = 500 + Math.pow(rnd(), 1.4) * 4500; M.push({ f, a: 0.08 * hard * (0.4 + rnd()), dec: 0.04 + 0.08 * rnd(), rise: 0.0015, ph: rnd() * 6 }); }
      // a smooth, quiet shimmer that blooms after it
      for (let k = 0; k < 40; k++) { const f = f0 * (8 + k * 0.53 + rnd() * 0.4); M.push({ f, a: 0.03 * hard * Math.pow(1400 / f, 0.6), dec: 0.6 + 0.5 * rnd(), rise: 0.15 + 0.1 * rnd(), ph: rnd() * 6 }); }
      gongK(d, sr, n, M, rnd);
      const nz = noiseK(n, varn + lvl + 41), th = resoK(nz, sr, 160, 1.2), sp = resoK(nz, sr, 900, 0.6); for (let j = 0; j < n; j++) { const tt = j / sr; d[j] += th[j] * 0.7 * Math.exp(-tt / 0.02) + sp[j] * 0.2 * hard * Math.exp(-tt / 0.008); }
    } else {   // kkwaenggwari: a small brass gong, a hard wooden mallet; 'kkwC' is damped by the fingers inside
      const open = kind === 'kkwO', lead = varn < 3, sc = lead ? 1 : 0.87, rk = mkRngK(lead ? 101 : 202), M = [];
      // the gong's own strong modes (the same gong every stroke), then the dense shimmer
      for (const [r, a] of [[1, 0.5], [1.62, 1], [1.634, 0.7], [2.21, 0.8], [2.86, 0.6], [2.885, 0.45], [3.61, 0.4], [4.4, 0.3]]) M.push({ f: 1150 * sc * r * (1 + (rk() - 0.5) * 0.01), a, dec: (open ? 0.9 : 0.05) * Math.pow(1800 / (1150 * r), 0.6), rise: 0, ph: rnd() * 6 });
      for (let k = 0; k < 140; k++) { const f = (1400 + Math.pow(rk(), 1.2) * 11000) * sc; M.push({ f, a: 0.13 * hard * (0.3 + rk()) * Math.pow(2500 / f, 0.4), dec: (open ? 0.5 : 0.035) * (0.4 + rk()) * Math.pow(2500 / f, 0.6), rise: open ? 0.004 + 0.03 * rk() : 0.002, ph: rnd() * 6 }); }
      gongK(d, sr, n, M, rnd);
      const nz = noiseK(n, varn + lvl + 51), ck = resoK(nz, sr, 6000, 0.7), wd = resoK(nz, sr, 1250, 4);   // the mallet's click
      for (let j = 0; j < n; j++) { const tt = j / sr; d[j] += ck[j] * 1.6 * hard * Math.exp(-tt / 0.0025) + wd[j] * 1.2 * Math.exp(-tt / 0.006); }
      if (!open) { const th = resoK(noiseK(n, varn + 61), sr, 900, 1.5); for (let j = 0; j < n; j++) d[j] += th[j] * 0.5 * Math.exp(-j / sr / 0.03); }   // the muffled thunk of the hand
    }
    for (let j = 0; j < 24 && j < n; j++) d[j] *= j / 24;
    const tail = Math.min(n, Math.round(sr * 0.05)); for (let j = 0; j < tail; j++) d[n - 1 - j] *= j / tail;
  });
}
const lvlK = (kind, v) => { const r = v / (DRBASE[kind] || 1); return r > 0.78 ? 2 : r > 0.45 ? 1 : 0; };
const vDrK = (bus, t, kind, v, i, wet) => playK(bus, t + (hashK(i, 31) - 0.5) * 0.008, drumBufK(kind, Math.floor(hashK(i, kind.length) * 3), lvlK(kind, v)), v * (0.92 + 0.16 * hashK(i, 9)), { wet });
const vKkwK = (bus, t, v, open, lead, i) => playK(bus, t + (hashK(i, 32) - 0.5) * 0.006, drumBufK(open ? 'kkwO' : 'kkwC', (lead ? 0 : 3) + Math.floor(hashK(i, 4) * 3), v > 0.3 ? 2 : v > 0.15 ? 1 : 0), v * (0.9 + 0.2 * hashK(i, 8)), { wet: open ? 0.5 : 0.25 });

// plucked strings by Karplus-Strong: gayageum (silk, soft and round) and geomungo (struck with a stick: a knock and a buzzing low tone)
function ksBufK(kind, m) {
  const geo = kind === 'geo', f = mtof(m), sec = geo ? 2 : Math.min(3, 1.2 + 200 / f);
  return bufK('ks' + kind + m, sec, (d, sr, n) => {
    const r = mkRngK(m * 3 + (geo ? 1 : 0)), P = sr / f - 0.5, N = Math.floor(P), fr = P - N, C = (1 - fr) / (1 + fr), L = N + 2, dl = new Float32Array(L);
    // the pluck: a burst shaped by where and how the string is plucked (the finger's flesh softens it)
    let lp = 0; const soft = geo ? 0.55 : 0.35; for (let j = 0; j < L; j++) { lp += (r() * 2 - 1 - lp) * soft; dl[j] = lp; }
    const pos = Math.max(1, Math.round(N * (geo ? 0.12 : 0.2))); for (let j = L - 1; j >= pos; j--) dl[j] -= dl[j - pos] * 0.8;
    const t60 = geo ? 1.1 : Math.min(2.6, 0.8 + 260 / f), rho = Math.pow(0.001, 1 / (f * t60)), br = geo ? 0.58 : 0.5;
    let w = 0, prev = 0, ap = 0, apx = 0;
    for (let j = 0; j < n; j++) {
      const x = dl[w], y = rho * (br * x + (1 - br) * prev); prev = x;
      const a = C * y + apx - C * ap; apx = y; ap = a;   // all-pass: the fractional part of the delay, to tune the string
      dl[w] = geo ? Math.tanh(a * 1.6) / 1.6 : a; w = (w + 1) % N;
      d[j] = x;
    }
    // the sound board
    const b1 = resoK(d, sr, geo ? 140 : 230, 2.5), b2 = resoK(d, sr, geo ? 420 : 520, 2);
    for (let j = 0; j < n; j++) d[j] = d[j] * 0.8 + b1[j] * 0.5 + b2[j] * 0.35;
    if (geo) { const nz = noiseK(n, m + 9), k1 = resoK(nz, sr, 260, 1.2), k2 = resoK(nz, sr, 1100, 1.5); for (let j = 0; j < n; j++) { const tt = j / sr; d[j] += (k1[j] * 3 * Math.exp(-tt / 0.02) + k2[j] * 1.2 * Math.exp(-tt / 0.008)) * 0.35; } }
    else { const nz = resoK(noiseK(n, m + 19), sr, 2800, 1.5); for (let j = 0; j < n; j++) d[j] += nz[j] * 0.25 * Math.exp(-j / sr / 0.004); }
  });
}
// nonghyeon: the left hand presses the string behind the bridge, so the note slides and sways
function bendCurveK(sec, o) {
  const n = Math.max(8, Math.ceil(sec * 120)), c = new Float32Array(n);
  for (let j = 0; j < n; j++) { const tt = j / 120; let cents = 0;
    if (o.scoop) cents -= o.scoop * Math.exp(-tt / 0.05);
    if (o.vib) { const on = Math.min(1, Math.max(0, (tt - o.vibAt) / 0.2)); cents += on * o.vib * Math.sin(2 * Math.PI * o.vibR * (tt - o.vibAt)) + (o.up ? on * o.vib * 0.6 : 0); }
    if (o.fall && tt > o.fall) cents -= Math.min(1, (tt - o.fall) / 0.07) * 100;
    c[j] = Math.pow(2, cents / 1200); }
  return c;
}
function vGayaK(bus, t, m, dur, v, i, o = {}) {
  const buf = ksBufK('gaya', m), len = Math.min(buf.duration, dur + 0.8), orn = o.orn;
  const bend = { scoop: o.bend ? 90 : 0, vib: orn === 'shake' ? 70 : dur > 0.5 ? 22 : 0, vibR: orn === 'shake' ? 4 : 5.2, vibAt: orn === 'shake' ? 0.12 : 0.22, up: orn === 'shake', fall: orn === 'fall' && dur > 0.3 ? dur * 0.55 : 0 };
  playK(bus, t + (hashK(i, 2) - 0.5) * 0.012, buf, v * (0.9 + 0.2 * hashK(i, 3)), { curve: bendCurveK(len, bend), curveDur: len, wet: o.wet == null ? 0.4 : o.wet, stop: len - 0.08 });
}
function vGeoK(bus, t, m, dur, v, i) {
  const buf = ksBufK('geo', m), len = Math.min(buf.duration, dur + 0.3);
  playK(bus, t + (hashK(i, 5) - 0.5) * 0.01, buf, v * (0.9 + 0.2 * hashK(i, 6)), { curve: bendCurveK(len, { scoop: 40, vib: dur > 0.8 ? 30 : 0, vibR: 4, vibAt: 0.3 }), curveDur: len, wet: 0.25, stop: len - 0.08 });
}

/* bowed and blown lines by additive synthesis: each block of samples sets the pitch (a glide in, the vibrato that
   wakes late and wanders, the gyemyeonjo ornaments, a slow drift) and every harmonic's level (a falling slope
   shaped by the instrument's resonances, brighter as the bow or breath presses harder); the bow's rosin, the reed's
   rasp and the flute's breath are filtered noise that follows the same swell.
   'shake': mi trembles wide and slow. 'fall': do is pushed up a little then breaks down a half step toward ti. Long
   notes settle at the end with a small drop. */
const LINEK = {
  hae: { H: 24, roll: 1.05, F: [[950, 2.2, 0.5], [2300, 2.6, 0.35], [3800, 1.6, 0.3]], f1: 0.55, att: 0.07, rel: 0.09, vib: 24, vibR: 5.3, scoop: 60, glide: 0.08, nz: 0.06, nzF: 3200, bright: 0.6, rough: 0.05 },
  tae: { H: 30, roll: 0.55, F: [[1250, 3, 0.45], [2800, 2.5, 0.35], [4300, 1.8, 0.3]], f1: 0.4, att: 0.03, rel: 0.06, vib: 18, vibR: 6, scoop: 80, glide: 0.06, nz: 0.08, nzF: 2600, bright: 0.45, rough: 0.08 },
  dae: { H: 10, roll: 1.9, F: [[1500, 1.2, 0.6]], f1: 1, att: 0.11, rel: 0.12, vib: 28, vibR: 4.6, scoop: 100, glide: 0.1, nz: 0.2, nzF: 0, bright: 0.9, rough: 0.02, buzz: 0.18 },
  aja: { H: 26, roll: 1, F: [[420, 2.5, 0.5], [1200, 2, 0.45], [2600, 1.4, 0.35]], f1: 0.8, att: 0.16, rel: 0.15, vib: 14, vibR: 4.2, scoop: 40, glide: 0.12, nz: 0.12, nzF: 1500, bright: 0.5, rough: 0.22 },
};
function lineBufK(kind, m, dur, orn, from) {
  const c = LINEK[kind], D = Math.max(0.12, Math.min(dur, 6)), sec = D + c.rel + 0.05, key = 'ln' + kind + m + '|' + D.toFixed(3) + (orn || '') + (from == null ? '' : from);
  return bufK(key, sec, (d, sr, n) => {
    const r = mkRngK(m * 13 + Math.round(D * 100) + kind.length), f0 = mtof(m), B = 32, kk = 2 * Math.PI / sr;
    const H = Math.min(c.H, Math.floor(Math.min(9500, sr * 0.45) / f0));
    const re = new Float64Array(H + 1), im = new Float64Array(H + 1); for (let h = 1; h <= H; h++) { const p = r() * 6.28; re[h] = Math.cos(p); im[h] = Math.sin(p); }
    const amp0 = new Float64Array(H + 1), ampA = new Float64Array(H + 1);
    for (let h = 1; h <= H; h++) { const fh = f0 * h; let g = (h === 1 ? c.f1 : 1) / Math.pow(h, c.roll); for (const [ff, gg, bw] of c.F) { const x = Math.log2(fh / ff) / bw; g *= 1 + (gg - 1) * Math.exp(-x * x); } amp0[h] = g; }
    // slow random drifts (pitch, level, vibrato rate), the stick-slip roughness, the noise
    let dr = 0, drv = 0, lv = 0, rg = 0, vph = r() * 6, vr = c.vibR * (0.9 + 0.2 * r());
    const nz = noiseK(n, m * 7 + kind.length), nzc = c.nzF ? resoK(nz, sr, c.nzF, 1.3) : resoK(nz, sr, f0 * 2, 3), nzl = resoK(nz, sr, 5200, 0.8);
    const shake = orn === 'shake', fall = orn === 'fall' && D > 0.28, settle = D >= 1.2 && !shake;
    const vibAt = shake ? 0.1 : Math.min(0.35, D * 0.4), vibDepth = shake ? 75 : D > 0.5 ? c.vib : c.vib * 0.35;
    const startC = from != null ? (from - m) * 100 : -c.scoop, gT = from != null ? c.glide : 0.06;
    for (let s0 = 0; s0 < n; s0 += B) {
      const tt = s0 / sr, s1 = Math.min(n, s0 + B);
      // pitch in cents
      dr += (r() - 0.5) * 0.6; drv = drv * 0.995 + dr * 0.005; dr *= 0.999;
      let cents = startC * Math.exp(-tt / gT) * (tt < gT * 4 ? 1 : 0) + drv * 2;
      const on = Math.min(1, Math.max(0, (tt - vibAt) / (shake ? 0.15 : 0.4)));
      vph += 2 * Math.PI * vr * B / sr; if (r() < 0.02) vr = c.vibR * (0.85 + 0.3 * r());
      cents += on * vibDepth * Math.sin(vph) + (shake ? on * vibDepth * 0.5 : 0);
      if (fall) { const tf = D * 0.55; if (tt > tf - 0.06 && tt < tf) cents += (tt - tf + 0.06) / 0.06 * 35; else if (tt >= tf) cents += 35 * Math.max(0, 1 - (tt - tf) / 0.05) - 100 * Math.min(1, (tt - tf) / 0.08); }
      if (settle && tt > D * 0.85) cents -= Math.min(1, (tt - D * 0.85) / (D * 0.15)) * 45;
      const f = f0 * Math.pow(2, cents / 1200);
      // the swell: attack, a breath or bow that grows a little through long notes, release
      let env = tt < c.att ? Math.pow(tt / c.att, 1.5) : 1;
      if (kind === 'dae' && D > 0.6) env *= 0.75 + 0.25 * Math.min(1, tt / D);
      if (tt > D) env *= Math.max(0, 1 - (tt - D) / c.rel);
      lv += ((r() - 0.5) * 0.08 - lv) * 0.05; rg += ((r() - 0.5) - rg) * 0.4;
      const amp = env * (1 + lv + c.rough * rg) * (1 + (shake ? 0.12 : 0.05) * on * Math.sin(vph));
      const bright = Math.pow(Math.max(env, 0.001), c.bright);
      for (let h = 1; h <= H; h++) { if (f * h > sr * 0.47) { ampA[h] = 0; continue; } ampA[h] = amp0[h] * amp * (h === 1 ? 1 : Math.pow(bright, Math.min(4, (h - 1) * 0.25))); }
      for (let h = 1; h <= H; h++) {
        const a = ampA[h]; if (a < 1e-5) continue; const w = kk * f * h, cs = Math.cos(w), sn = Math.sin(w); let x = re[h], y = im[h];
        for (let j = s0; j < s1; j++) { const nx = x * cs - y * sn; y = x * sn + y * cs; x = nx; d[j] += a * y; }
        const mg = 1 / Math.hypot(x, y); re[h] = x * mg; im[h] = y * mg;
      }
      for (let j = s0; j < s1; j++) {
        d[j] += nzc[j] * c.nz * amp * (kind === 'dae' ? 1 : 0.6) * 4;
        if (c.buzz) d[j] += nzl[j] * c.buzz * Math.pow(env, 3) * Math.abs(Math.sin(vph * 0 + kk * f * j)) * 2;   // the daegeum's membrane (cheong), buzzing as it is blown harder
      }
    }
  });
}
function vLineK(bus, t, m, dur, v, kind, i, o = {}) {
  const buf = lineBufK(kind, m, dur, o.orn, o.from);
  playK(bus, t + (hashK(i, kind.length + 1) - 0.5) * (o.tight ? 0.006 : 0.016), buf, v * (0.92 + 0.16 * hashK(i, 7)), { wet: o.wet == null ? 0.35 : o.wet });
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
const P_bar = sb => Math.floor(sb / 48);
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
  if (k === 'sam') {
    const tap = typeof TAPS !== 'undefined' && TAPS.has(i), ph = e % 3;
    if (lb < 4) { if (sb === 0) o.jing = 0.8; return fin(); }   // the lead alone
    const hit = JAJIN[e]; if (hit === 'deong') o.deong = 1; else if (hit === 'deok') o.deok = 0.9; else if (hit === 'kung') o.kung = 0.9; else if (hit === 'roll') o.roll = 0.9;
    if (lb >= 16 && !hit) o.deok = 0.55;
    if (!tap) { if (ph === 0 && lb >= 8) { o.kkw = 0.1; o.kkwOpen = true; } else o.kkw2 = 0.06; }
    if (lb >= 8 && ph === 0) o.buk = e === 0 ? 1 : 0.6; if (lb >= 16 && ph === 2) o.buk = 0.45;
    if (e === 0 && P_bar(sb) % 2 === 0) o.jing = 0.8;
    if (lb >= 22) { o.deong = 1; o.buk = 1; if (ph === 0) { o.kkw = 0.12; o.kkwOpen = true; } }
    if (sb === 23 * SUBK) o.jing = 1;
    return fin();
  }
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

// who carries the tune in each section, and how loud
// the winds belong to the opening and the close; in the middle the strings carry the tune softly and the drums lead
const LEADK = { intro: ['dae', 0.45], gut1: ['gaya', 0.5], gut2: ['gaya', 0.5], build: ['gaya', 0.52], cho1: ['gaya', 0.58, 0.1], cho2: ['tae', 0.24, 0.14], hwi: ['tae', 0.36, 0.2] };
function playStepK(bus, i, t) {
  const b = i / SUBK; if (b >= SB.def.endBeat) return;
  const P = posK(i), { k, lb, e, f, sb } = P, d = drumAtK(i), beat = SBEAT / mus.rate;
  const cho = k === 'cho1' || k === 'cho2', hwi = k === 'hwi', gut = k === 'gut1' || k === 'gut2', fin = hwi && lb >= 12;
  // samulnori: janggu (deong = both heads, gi-deok = a grace note then the crack), buk, jing, the two kkwaenggwari
  if (d.deong) { vDrK(bus, t, 'kung', 0.95 * d.deong, i, 0.15); vDrK(bus, t + 0.004, 'deok', 0.34 * d.deong, i, 0.15); }
  if (d.deok) { vDrK(bus, t - 0.04, 'deok', 0.12 * d.deok, i + 0.5, 0.1); vDrK(bus, t, 'deok', 0.38 * d.deok, i, 0.15); }
  if (d.kung) vDrK(bus, t, 'kung', 0.9 * d.kung, i, 0.15);
  if (d.roll) for (let j = 0; j < 4; j++) vDrK(bus, t + j * beat / 6, 'deok', (0.24 - j * 0.04) * d.roll, i + j * 0.1, 0.1);   // deo-reo-reo-reo
  if (d.jing) vDrK(bus, t, 'jing', 0.85 * d.jing, i, 0.45);
  if (d.buk) vDrK(bus, t, 'buk', 1.6 * d.buk, i, 0.2);
  if (d.kkw) vKkwK(bus, t, Math.min(0.5, d.kkw * 3.6), d.kkwOpen, d.kkwLead !== false, i);
  if (d.kkw2) vKkwK(bus, t + 0.006, Math.min(0.32, d.kkw2 * 3.4), false, false, i + 0.3);
  if (f !== 0) return;
  // the ajaeng's drone on la and mi, a long bow every bar (the eotmori bar is shorter)
  const barLen = k === 'eot' ? EOT : 4;
  if (e === 0 && k !== 'outro' && k !== 'sam' && !fin && !(k === 'intro' && lb > 0)) {
    const L = k === 'intro' ? 14 : barLen, lv = k === 'cho2' || hwi ? 0.1 : k === 'intro' ? 0.09 : 0.055;
    vLineK(bus, t, 45, L * beat, lv, 'aja', i, { wet: 0.4 }); vLineK(bus, t + 0.05, 52, L * beat, lv * 0.55, 'aja', i + 0.5, { wet: 0.4 });
  }
  // the tune itself (the player's taps play it where they fall)
  const mel = MELK.get(i), lead = LEADK[k];
  if (mel && !TAPS.has(i)) {
    const dd = mel.dur * beat * 1.03, o = { orn: mel.orn, from: mel.from };
    if (k === 'eot') vGayaK(bus, t, mel.m, dd, 0.5, i, { orn: mel.orn, bend: true });
    else if (lead) {
      if (lead[0] === 'gaya') vGayaK(bus, t, mel.m, dd, lead[1], i, { orn: mel.orn, bend: !!mel.from }); else vLineK(bus, t, mel.m, dd, lead[1], lead[0], i, o);
      if (lead[2]) vLineK(bus, t, mel.m - 12, dd, lead[2], 'hae', i + 0.5, o);
    }
  }
  // heterophony: the gayageum plucks the tune on each beat (an octave down when it climbs) and anticipates the
  // next beat's note on the last eighth; the geomungo strikes the bare bones of it low on the strong beats;
  // the daegeum wanders round it an octave up in the second verse and the second chorus
  const now = melAtK(b), nxt = melAtK(b + 1 / 3 + 1e-3);
  const low = m => { let x = m; while (x > 72) x -= 12; return x; };
  if ((gut || k === 'build' || cho || (hwi && !fin)) && e % 3 === 0 && now) vGayaK(bus, t, low(now.m), beat * 0.9, cho || hwi ? 0.2 : 0.16, i, { orn: now.orn, bend: hashK(i, 11) < 0.3 });
  if ((gut || cho) && e % 3 === 2 && nxt && hashK(i, 12) < 0.55) vGayaK(bus, t, low(nxt.m), beat * 0.3, 0.16, i, {});
  if ((gut || k === 'build' || cho || (hwi && !fin)) && (e === 0 || e === 6) && now) { let g = now.m; while (g > 52) g -= 12; vGeoK(bus, t, g, beat * 1.8, 0.42, i); }
  if (k === 'cho2' && e % 3 === 0) { const pv = melAtK(b - 1); if (pv && hashK(i, 13) < 0.7) vLineK(bus, t + beat * 0.05, pv.m + 12 > 90 ? pv.m : pv.m + 12, beat * (hashK(i, 14) < 0.5 ? 0.95 : 1.9), 0.11, 'dae', i, { orn: pv.orn }); }
  // intro: the gayageum's open strings answer the daegeum
  if (k === 'intro' && e % 3 === 0 && lb >= 4 && lb < 14 && Math.floor(lb) % 2 === 0) vGayaK(bus, t, [57, 64, 69, 64][Math.floor(lb / 2) % 4], beat * 1.5, 0.22, i, { wet: 0.6 });
  // eotmori: the geomungo on each bar, the daegeum answering on the last accent
  if (k === 'eot' && e === 0) vGeoK(bus, t, 45, beat * 2.5, 0.45, i);
  if (k === 'eot' && e === 7 && P.bar < 5) vLineK(bus, t, [76, 81, 76, 84, 76][P.bar], beat, 0.28, 'dae', i, { orn: 'shake' });
  // a run down the gayageum's strings into each chorus and the finale
  if (k === 'build' || k === 'eot' || (k === 'cho2' && lb >= 31)) {
    const toEnd = segK(b).len - lb;
    if (toEnd <= 1 + 1e-6 && toEnd > 0) { const run = [93, 88, 86, 84, 81, 76, 74, 72, 69, 64, 62, 60]; for (let j = 0; j < 12; j++) vGayaK(bus, t + j * beat / 12, run[j], beat * 0.4, 0.2, i + j * 0.07, { wet: j % 4 ? 0.2 : 0.5 }); }
  }
  // the last hit and the outro
  if (hwi && sb === 12 * SUBK) { vLineK(bus, t, 81, beat * 3.5, 0.45, 'tae', i, { orn: 'shake' }); vLineK(bus, t, 69, beat * 3.5, 0.25, 'hae', i, { orn: 'shake' }); vLineK(bus, t, 45, beat * 5, 0.2, 'aja', i); vGeoK(bus, t, 45, beat * 3, 0.5, i); }
  if (k === 'outro' && sb === 0) { vLineK(bus, t, 81, beat * 3, 0.42, 'dae', i, { orn: 'shake' }); vLineK(bus, t + 3 * beat, 76, beat * 1.5, 0.32, 'dae', i + 1, {}); vLineK(bus, t + 4.5 * beat, 69, beat * 3, 0.3, 'dae', i + 2, {}); vLineK(bus, t, 45, beat * 7, 0.14, 'aja', i); }
  if (k === 'outro' && sb === 3 * SUBK) { const run = [57, 60, 62, 64, 67, 69, 72, 74, 76, 79, 81]; run.forEach((m, j) => vGayaK(bus, t + j * beat / 10, m, beat * 1.5, 0.18, i + j * 0.07, { wet: 0.6 })); }
}
// the player's notes: the instrument that carries the tune there
function voice9(t, m, dur, v, b) {
  const bus = mus.voice || mus.bus, i = Math.round(b * SUBK), n = MELK.get(i), d = Math.min(2.2, dur * 1.03), o = { orn: n ? n.orn : ornOf(m, null), from: n ? n.from : null, tight: true };
  if (v === 'sam9') { vKkwK(bus, t, 0.5, true, true, i); vDrK(bus, t, 'kung', 0.55, i, 0.1); return; }   // the lead gong's stroke
  if (v === 'gaya9') vGayaK(bus, t, m, d, 0.55, i, { orn: o.orn, bend: true });
  else if (v === 'dae9') vLineK(bus, t, m, d, 0.55, 'dae', i, o);
  else if (v === 'tae9') { const q = segK(b).k === 'cho2' ? 0.6 : 1; vLineK(bus, t, m, d, 0.44 * q, 'tae', i, o); vLineK(bus, t, m - 12, d, 0.2 * q, 'hae', i + 0.5, o); }
  else vLineK(bus, t, m, d, 0.46, 'hae', i, o);
}

const SKY_HUEK = [[0, 350], [16, 345], [80, 355], [96, 5], [128, 25], [152, 340], [172, 5], [204, 15], [ENDK, 350]];
const PLANET_HUEK = [[0, 350], [16, 15], [96, 0], [128, 40], [152, 330], [172, 10], [220, 45]];
const SECTIONSK = SEGK.map(s => ({ at: s.at, name: s.k, hue: 350, ph: 350 }));
const SONG9 = {
  ver: 3, key: 9, sub: SUBK, drum: i => drumAtK(i), step: (bus, i, t) => playStepK(bus, i, t), melody: () => melodyK(),
  chordAt: () => DRONEK.voicing,
  voice: b => { const k = segK(b).k; return k === 'intro' || k === 'outro' ? 'dae9' : k === 'sam' ? 'sam9' : k === 'cho2' || k === 'hwi' ? 'tae9' : 'gaya9'; },
  voiceFn: voice9,
  bd: { aurora: [0, 16], dust: [16, 80], streak: [96, 152], drop: [172, 220], dawn: [ENDK - 8, ENDK + 20] }, spin: 1, dropHue: 350,
  sections: SECTIONSK, sky: SKY_HUEK, planet: PLANET_HUEK, hint: HINT_STAGE,
};
