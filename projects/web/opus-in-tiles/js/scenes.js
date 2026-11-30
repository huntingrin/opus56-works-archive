/* The six pictures. Each builder returns { tiles, grout, frame?, ... } for the current viewport. */
(function (root) {
"use strict";
const { Bed, rng, vnoise, TAU } = root.Mosaic;

const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
const P = {};
Object.entries({
  night: "#0d1440", lapis0: "#111c5c", lapis1: "#1a2f88", lapis2: "#2346ae", lapis3: "#3a68cf", sky: "#86aee6", ice: "#c9dcf2",
  gold: "#e0a92e", gold2: "#f5cf63", gold3: "#b87f1c", white: "#f3f2ec", marble: "#e2e1d8", stone: "#c9c9c0",
  basalt: "#1b1b24", basalt2: "#2f2f3a", clay: "#d97757", clay2: "#c4532f", rust: "#8f3420", porphyry: "#6a1c3d", rose: "#e7a48c",
  malachite: "#1f7a5c", olive: "#788c5d", sea: "#146a86", sea2: "#2a93a8", foam: "#bfe3e2",
  flesh: "#f6c6a0", flesh2: "#eeaa82", flesh3: "#ffe2c4", umber: "#4a2a20"
}).forEach(([k, v]) => P[k] = hex(v));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const vary = (c, t, amt) => { const k = 1 + (t.r - .5) * amt; return [c[0] * k, c[1] * k, c[2] * k * (1 + (t.q - .5) * amt * .3)]; };
const pick = (arr, r) => arr[Math.min(arr.length - 1, r * arr.length | 0)];
const ss = (a, b, x) => { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
const ramp = (stops, t) => {
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (t - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  return stops[stops.length - 1][1];
};

const HOLE = 1, BG = 2;
const FACE = "1000 100px 'Ysabeau Office','Gill Sans','Arial Black',sans-serif";

function panelPath(c, r, g) {
  const x = r.x - g, y = r.y - g, w = r.w + 2 * g, h = r.h + 2 * g, m = r.y + r.h / 2, k = r.wing;
  c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y);
  if (k) { c.lineTo(x + w, m - 24 - g); c.lineTo(x + w + k, m - 46 - g); c.lineTo(x + w + k, m + 46 + g); c.lineTo(x + w, m + 24 + g); }
  c.lineTo(x + w, y + h); c.lineTo(x, y + h);
  if (k) { c.lineTo(x, m + 24 + g); c.lineTo(x - k, m + 46 + g); c.lineTo(x - k, m - 46 - g); c.lineTo(x, m - 24 - g); }
  c.closePath(); c.fill();
}
const hole = (bed, E) => bed.paint(HOLE, c => panelPath(c, E.panel, 2));
const pitchFor = (E, n) => Math.max(6.5, Math.min(16, Math.sqrt(E.W * E.H / n)));

/* Fit lines of text into a box, every line set to the same measure. */
function setLines(lines, box, justify) {
  const c = document.createElement("canvas").getContext("2d");
  const m = lines.map(l => {
    c.font = FACE; if ("letterSpacing" in c) c.letterSpacing = "4px";
    const q = c.measureText(l);
    return { l, w: q.actualBoundingBoxRight + q.actualBoundingBoxLeft, up: q.actualBoundingBoxAscent, dn: Math.max(0, q.actualBoundingBoxDescent), left: q.actualBoundingBoxLeft };
  });
  const widest = Math.max(...m.map(q => q.w));
  m.forEach(q => q.s = box.w / (justify ? q.w : widest));
  const gap = .2, height = () => m.reduce((a, q, i) => a + (q.up + q.dn) * q.s + (i ? gap * q.up * q.s : 0), 0);
  const k = Math.min(1, box.h / height());
  m.forEach(q => q.s *= k);
  let y = box.y + (box.h - height()) / 2;
  return m.map((q, i) => {
    if (i) y += gap * q.up * q.s;
    y += q.up * q.s;
    const out = { l: q.l, s: q.s, x: box.x + (box.w - q.w * q.s) / 2 + q.left * q.s, y };
    y += q.dn * q.s;
    return out;
  });
}
function drawLine(c, o) {
  c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); c.font = FACE;
  if ("letterSpacing" in c) c.letterSpacing = "4px";
  c.fillText(o.l, 0, 0); c.restore();
}
function splitWord(s, portrait) {
  const w = s.trim().split(/\s+/);
  if (!portrait && s.length <= 11) return [w.join(" ")];
  if (w.length === 1) return portrait && s.length > 12 ? [s.slice(0, Math.ceil(s.length / 2)), s.slice(Math.ceil(s.length / 2))] : [s];
  if (portrait) return w.slice(0, 4);
  let best = [w.join(" ")], score = 1e9;
  for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "), q = Math.max(a.length, b.length); if (q < score) { score = q; best = [a, b]; } }
  return best;
}

/* 0. The wall: letters in gold on lapis. */
function opus(E, word) {
  const { W, H, small } = E, p = pitchFor(E, 10200), bed = new Bed(W, H, 11), n = vnoise(5);
  const bw = p * 4, top = bw + p * 2.5, A = 3, B = 4;
  bed.ids.fill(BG);
  const side = small ? p * 5 : Math.max(p * 9, W * .085);
  const box = { x: side, y: top, w: W - 2 * side, h: E.panel.y - top - p * 5 };
  const custom = word && word.trim();
  const lines = custom ? splitWord(word, small) : small ? ["OPUS", "5.6", "ANTHROPIC"] : ["OPUS 5.6", "ANTHROPIC"];
  setLines(lines, box, !custom).forEach((o, i) => bed.paint(!custom && i === lines.length - 1 ? B : A, c => drawLine(c, o)));
  hole(bed, E); bed.bake();
  bed.border(p, 4, (k, r) => r === 0 ? [P.porphyry, 0] : r === 1 ? [(k >> 1) % 2 ? P.gold : P.gold2, 1] : r === 2 ? [(k % 4 < 2) ? P.white : P.clay2, 0] : [P.gold3, 1], HOLE);
  [A, B].forEach(id => { const q = bed.fit(id, p * .92, small ? 3.6 : 5); bed.rows(id, q); bed.gaps(id, q); });
  const R = rng(21), stars = [];
  for (let tries = 0; tries < 1400 && stars.length < (small ? 30 : 64); tries++) {
    const r = p * (1.5 + R() * 1.1), x = bw + r + R() * (W - 2 * bw - 2 * r), y = bw + r + R() * (H - 2 * bw - 2 * r);
    if (bed.idAt(x, y) !== BG || bed.d(x, y) < r + p * 2.2 || stars.some(s => Math.hypot(s.x - x, s.y - y) < r + s.r + p * 3.2)) continue;
    stars.push({ x, y, r }); bed.star(x, y, r, P.gold2, P.white, BG);
  }
  bed.rows(BG, p, 3);
  bed.fillGrid(BG, p, (x, y) => [x, y + Math.sin(x * .006) * p * 1.2]);
  bed.gaps(BG, p);
  const letters = [];
  bed.tiles.forEach((t, j) => {
    if (t.id === A) { t.c = vary(t.d < p ? pick([P.gold, P.gold3, P.gold], t.q) : pick([P.gold2, P.gold, P.gold2, P.gold], t.q), t, .2); t.m = 1; letters.push(j); }
    else if (t.id === B) { t.c = vary(pick([P.white, P.white, P.marble, P.ice], t.q), t, .1); letters.push(j); }
    else if (!t.c) {
      const s = n(x2(t.x), x2(t.y)) * .75 + t.r * .45;
      if (t.d < p && t.nb === HOLE) { t.c = t.q > .5 ? P.gold : P.gold2; t.m = 1; }
      else if (t.d < p && (t.nb === A || t.nb === B)) t.c = vary(P.lapis0, t, .35);
      else if (t.d < 2 * p && t.nb === A) t.c = vary(P.lapis3, t, .3);
      else t.c = vary(s < .34 ? P.lapis0 : s < .56 ? P.lapis1 : s < .86 ? P.lapis2 : P.lapis3, t, .2);
    }
    t.late = t.id === A ? .35 : t.id === B ? .6 : 0;
  });
  const star = []; bed.tiles.forEach((t, j) => { if (t.star) star.push(j); });
  return {
    tiles: bed.tiles, grout: P.night,
    frame(t, A2) {
      const sweep = ((t * .16) % 1.4 - .2) * W;
      for (const j of letters) { const q = A2.slot[j], d = (A2.x[q] - sweep + (A2.y[q] - H * .4) * .35) / 62; A2.lift[q] += Math.exp(-d * d) * .85; }
      for (const j of star) { const q = A2.slot[j]; A2.lift[q] += .28 + .28 * Math.sin(t * 2.2 + bed.tiles[j].x * .031 + bed.tiles[j].y * .017); }
    }
  };
}
const x2 = v => v * .011, hex2 = hex("#ec7f5f");

/* 1. The labyrinth: black and white marble, one gold thread. */
function labyrinth(E, n) {
  const { W, H, small } = E, p = pitchFor(E, 11200), bed = new Bed(W, H, 31);
  const WALL = 3, PATH = 4, MID = 5, bw = p * 4;
  const free = small ? { x: bw, y: bw, w: W - 2 * bw, h: E.panel.y - bw - p } : { x: E.panel.x + E.panel.w + E.panel.wing, y: bw, w: W - bw - (E.panel.x + E.panel.w + E.panel.wing), h: H - 2 * bw };
  const R = Math.min(free.w, free.h) / 2 - p * 5, cx = free.x + free.w / 2, cy = free.y + free.h / 2 - (small ? 0 : p * .4);
  const rc = R * .2, rw = (R - rc) / n, lane = rw * .64, rr = j => rc + (j + .5) * rw, Q = TAU / 4, f0 = Math.PI / 2;
  const pts = [], at = (r, a) => pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  const arc = (r, a, b) => { const k = Math.max(2, Math.ceil(Math.abs(b - a) * r / 4)); for (let i = 0; i <= k; i++) at(r, a + (b - a) * i / k); };
  at(R + rw * .5 + p * 2, f0); at(rr(0), f0);
  for (let s = 0; s < 4; s++) {
    const a0 = f0 + s * Q, a1 = a0 + Q;
    for (let i = 0; i < n; i++) {
      const j = s % 2 ? n - 1 - i : i, r = rr(j);
      const a = a0 + (s === 0 ? rw : rw / 2) / r, b = a1 - (s === 3 ? rw : rw / 2) / r;
      i % 2 ? arc(r, b, a) : arc(r, a, b);
    }
  }
  at(0, 0);
  bed.ids.fill(BG);
  bed.paint(WALL, c => { c.beginPath(); c.arc(cx, cy, R + rw * .16, 0, TAU); c.fill(); });
  bed.paint(PATH, c => { c.lineWidth = lane; c.lineJoin = "round"; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); });
  bed.paint(MID, c => { c.beginPath(); c.arc(cx, cy, rc * .78, 0, TAU); c.fill(); });
  hole(bed, E); bed.bake();
  bed.border(p, 4, (k, r) => r === 0 ? [P.basalt, 0] : r === 3 ? [P.basalt2, 0] : [((k >> 1) + r) % 2 ? P.white : P.basalt, 0], HOLE);
  const pw = bed.fit(PATH, p * .85, 4.2), ww = bed.fit(WALL, p * .85, 3.8);
  bed.fillPolar(MID, p * .85, cx, cy, rc);
  bed.rows(PATH, pw); bed.rows(WALL, ww); bed.gaps(PATH, pw); bed.gaps(WALL, ww);
  bed.rows(BG, p, 4); bed.fillGrid(BG, p); bed.gaps(BG, p);
  // distance along the path for every tile in the lane
  const seg = [0]; for (let i = 1; i < pts.length; i++) seg[i] = seg[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const total = seg[seg.length - 1], dense = [];
  for (let i = 1; i < pts.length; i++) { const L = seg[i] - seg[i - 1], k = Math.ceil(L / 4); for (let m = 0; m < k; m++) { const u = m / k; dense.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u, (seg[i - 1] + L * u) / total]); } }
  const thread = [], mid = [];
  bed.tiles.forEach((t, j) => {
    if (t.id === PATH) {
      t.c = vary(pick([P.white, P.white, P.marble], t.q), t, .12);
      let bd = 1e9, bs = 0; for (const q of dense) { const d = (q[0] - t.x) * (q[0] - t.x) + (q[1] - t.y) * (q[1] - t.y); if (d < bd) { bd = d; bs = q[2]; } }
      if (Math.sqrt(bd) < Math.max(pw * .95, lane * .2)) { t.s = bs; thread.push(j); }
    }
    else if (t.id === MID) { t.c = vary(P.clay2, t, .25); mid.push(j); }
    else if (t.id === WALL) t.c = vary(pick([P.basalt, P.basalt, P.basalt2], t.q), t, .4);
    else if (!t.c) {
      if (t.d < p && t.nb === HOLE) t.c = vary(P.clay2, t, .25);
      else if (t.d < 3 * p && t.d >= 2 * p) t.c = vary(P.basalt, t, .5);
      else t.c = vary(pick([P.white, P.marble, P.white, P.stone], t.q), t, .1);
    }
  });
  const dur = 1.8 + total / Math.min(W, H) * .5;
  return {
    tiles: bed.tiles, grout: hex("#a9a89f"), born: 0,
    enter(t) { this.born = t; },
    frame(t, A) {
      const u = Math.max(0, t - this.born - 1.1) % (dur + 4), head = Math.min(1, u / dur), out = ss(dur + 2.8, dur + 3.9, u), won = u > dur ? ss(dur, dur + .7, u) : 0;
      for (const j of thread) {
        const q = A.slot[j], s = bed.tiles[j].s, on = ss(s - .0005, s + .004, head) * (s < out ? 0 : 1);
        if (on > 0) { A.paint(q, P.gold2, on, on); }
        const d = (head - s) * total / 26; if (d > -1 && d < 5 && head < 1) A.lift[q] += Math.exp(-d * d * .5) * 1.3;
        if (won > 0 && won < 1) { const w = (1 - s) * 3 - won * 3.4 + .3; A.lift[q] += Math.exp(-w * w * 9) * .9; }
      }
      for (const j of mid) { const q = A.slot[j], k = won * (1 - ss(dur + 2.8, dur + 3.9, u)); if (k > 0) A.paint(q, P.gold2, k, k); A.lift[q] += k * (.35 + .3 * Math.sin(t * 5 + bed.tiles[j].ring)); }
    }
  };
}

/* 2. The face. It watches the pointer. */
function face(E) {
  const { W, H, small } = E, p = pitchFor(E, 11000) * .96, bed = new Bed(W, H, 41), n = vnoise(9);
  const EYE = 3, LID = 4, BROW = 5, SKIN = 6, HAIR = 7, bw = p * 3;
  const area = E.panel.y, Re = small ? W * .2 : Math.min(W * .132, H * .205), sp = Re * 1.36, ex = W / 2, ey = small ? area * .5 : area * .53;
  const eyes = [-1, 1].map(s => ({ s, x: ex + s * sp, y: ey }));
  const almond = (c, o, g) => { c.beginPath(); c.moveTo(o.x - Re - g, o.y + g * .2); c.quadraticCurveTo(o.x, o.y - Re * .98 - g * 1.6, o.x + Re + g, o.y + g * .2); c.quadraticCurveTo(o.x, o.y + Re * .78 + g * 1.4, o.x - Re - g, o.y + g * .2); c.closePath(); };
  bed.ids.fill(BG);
  const fx = sp + Re * 1.62, fy = Re * 3.35, fcy = ey + Re * .62;
  bed.paint(HAIR, c => { c.beginPath(); c.ellipse(ex, fcy - Re * .25, fx + Re * .52, fy + Re * .5, 0, 0, TAU); c.fill(); });
  bed.paint(SKIN, c => { c.beginPath(); c.ellipse(ex, fcy + Re * .25, fx, fy, 0, 0, TAU); c.fill(); });
  bed.paint(BROW, c => {
    eyes.forEach(o => {
      const X = u => o.x + o.s * u * Re, Y = v => o.y + v * Re;
      c.beginPath(); c.moveTo(X(-1.02), Y(-.5)); c.bezierCurveTo(X(-.7), Y(-1.12), X(.5), Y(-1.22), X(1.28), Y(-.42));
      c.bezierCurveTo(X(.5), Y(-.98), X(-.4), Y(-.86), X(-.86), Y(-.4)); c.closePath(); c.fill();
      c.lineWidth = p * 1.9; c.lineCap = "round"; c.beginPath(); c.moveTo(X(-.95), Y(-.48)); c.bezierCurveTo(X(-1.08), Y(.1), X(-1.12), Y(.6), X(-.92), Y(1.16)); c.stroke();
    });
    c.lineWidth = p * 1.9; c.beginPath(); c.moveTo(ex - sp + Re * .92, ey + Re * 1.16); c.quadraticCurveTo(ex, ey + Re * 1.56, ex + sp - Re * .92, ey + Re * 1.16); c.stroke();
  });
  eyes.forEach(o => { bed.paint(LID, c => { almond(c, o, p * 1.9); c.fill(); }); bed.paint(EYE, c => { almond(c, o, 0); c.fill(); }); });
  hole(bed, E); bed.bake();
  bed.border(p, 3, (k, r) => r === 0 ? [P.porphyry, 0] : r === 1 ? [(k >> 1) % 2 ? P.white : P.porphyry, 0] : [P.gold3, 1], HOLE);
  const lp = bed.fit(LID, p * .9, 4.2), bp = bed.fit(BROW, p * .9, 4.2), sk = p * .98, ep = p * .84;
  bed.rows(LID, lp).gaps(LID, lp); bed.rows(BROW, bp).gaps(BROW, bp);
  eyes.forEach(o => bed.fillPolar(EYE, ep, o.x, o.y, Re * 1.05)); bed.gaps(EYE, ep);
  bed.rows(SKIN, sk).gaps(SKIN, sk); bed.rows(HAIR, p).gaps(HAIR, p);
  bed.rows(BG, p, 2); bed.fillPolar(BG, p, ex, ey, Math.hypot(W, H)); bed.gaps(BG, p);
  const eye = [], halo = fx + Re * 1.05;
  bed.tiles.forEach((t, j) => {
    const dx = t.x - ex, dy = t.y - ey;
    if (t.id === EYE) { const o = t.x < ex ? eyes[0] : eyes[1]; t.o = o; t.c = vary(P.white, t, .1); eye.push(j); t.cls = 9; t.flip = 0; }
    else if (t.id === LID) t.c = vary(t.q > .25 ? P.basalt : P.umber, t, .4);
    else if (t.id === BROW) t.c = vary(pick([P.umber, P.basalt, P.rust], t.q), t, .4);
    else if (t.id === HAIR) t.c = vary(pick([P.umber, P.basalt2, P.umber, P.rust], t.q * .7 + n(t.x * .02, t.y * .02) * .3), t, .4);
    else if (t.id === SKIN) {
      const cheek = Math.max(0, 1 - Math.hypot(Math.abs(dx) - sp * 1.2, dy - Re * 1.35) / (Re * .85)), nose = Math.max(0, 1 - Math.hypot(dx * 1.5, (dy - Re * .5) * .55) / (Re * .55)), edge = Math.max(0, 1 - ((1 - Math.hypot(dx / fx, (t.y - fcy) / fy)) / .22));
      let c = mix(P.flesh, P.flesh2, n(t.x * .012, t.y * .012) * .6 + t.r * .35);
      c = mix(c, hex2, cheek * .8); c = mix(c, P.flesh3, nose * .9); c = mix(c, P.olive, Math.min(.85, edge * .9));
      if (t.d < sk && (t.nb === LID || t.nb === BROW)) c = mix(c, t.q > .5 ? P.clay2 : P.olive, .55);
      t.c = vary(c, t, .16);
    }
    else if (!t.c) {
      const r = Math.hypot(dx, dy);
      if (t.d < p && t.nb === HOLE) t.c = P.porphyry;
      else if (Math.abs(r - halo) < p * 1.1) t.c = vary(P.clay2, t, .2);
      else if (Math.abs(r - halo - p * 2) < p) t.c = vary(P.white, t, .1);
      else { t.c = vary(pick([P.gold, P.gold2, P.gold, P.gold3], t.q), t, .22); t.m = 1; }
    }
    if (t.id === SKIN && t.d < sk && t.nb === HOLE) t.c = P.porphyry;
  });
  const look = { x: 0, y: 0 }, ri = Re * .47, rp = Re * .2, mxX = Re * .36, mxY = Re * .16;
  let next = 2.4, blink = -9, roam = [0, 0], roamAt = 0;
  return {
    tiles: bed.tiles, grout: hex("#7d4f3a"),
    enter(t) { next = t + 3; },
    frame(t, A, env) {
      let tx, ty;
      if (env.idle > 4) { if (t > roamAt) { roam = [(Math.random() * 2 - 1), (Math.random() * 2 - 1) * .8]; roamAt = t + .7 + Math.random() * 1.8; } tx = roam[0]; ty = roam[1]; }
      else { const dx = env.px - ex, dy = env.py - ey, l = Math.hypot(dx, dy) || 1, k = Math.min(1, l / (Re * 1.6)); tx = dx / l * k; ty = dy / l * k; }
      look.x += (tx - look.x) * Math.min(1, env.dt * 9); look.y += (ty - look.y) * Math.min(1, env.dt * 9);
      if (t > next) { blink = t; next = t + 2.2 + Math.random() * 4; }
      const bt = (t - blink) / .42, b = bt > 0 && bt < 1 ? Math.sin(bt * Math.PI) : 0;
      for (const j of eye) {
        const tl = bed.tiles[j], q = A.slot[j], o = tl.o, X = tl.x - o.x, Y = tl.y - o.y, gx = look.x * mxX, gy = look.y * mxY;
        const d = Math.hypot(X - gx, Y - gy), u = 1 - (X / Re) * (X / Re), yt = -.49 * Re * u, yb = .39 * Re * u, shut = yt + (yb - yt) * b * 1.05;
        let cls, c;
        if (b > .02 && Y < shut) { cls = 7; c = Y > shut - p * 1.1 ? P.umber : tl.q > .5 ? P.flesh2 : P.clay; }
        else if (Math.hypot(X - gx + ri * .36, Y - gy + ri * .4) < Re * .1) { cls = 0; c = P.white; }
        else if (d < rp) { cls = 1; c = P.basalt; }
        else if (d < ri * .6) { cls = 2; c = tl.q > .4 ? P.gold2 : P.gold; }
        else if (d < ri * .9) { cls = 3; c = tl.q > .66 ? P.sky : tl.q > .3 ? P.lapis3 : P.lapis2; }
        else if (d < ri * 1.06) { cls = 4; c = P.lapis0; }
        else { cls = 5; c = Y < yt + Re * .13 ? P.sky : tl.q > .75 ? P.ice : P.white; }
        if (cls !== tl.cls) { tl.cls = cls; tl.flip = 1; }
        tl.flip = Math.max(0, tl.flip - env.dt * 4.5);
        A.paint(q, c, 1, cls === 2 ? 1 : 0); A.lift[q] += tl.flip * .7;
      }
      const br = t * .9;
      if (A.breathe) A.breathe(br);
    }
  };
}

/* 3. "Claude" in clay on marble, and the bridge it turns into. */
function bridge(E) {
  const { W, H, small } = E, p = pitchFor(E, 10600), bw = p * 3;
  // off
  const a = new Bed(W, H, 51), LT = 3;
  a.ids.fill(BG);
  const top = small ? E.panel.y : H, box = small ? { x: p * 5, y: bw, w: W - 10 * p, h: top - bw - p * 3 } : { x: W * .13, y: H * .1, w: W * .74, h: Math.max(H * .3, E.panel.y - H * .16) };
  setLines(["Claude"], box).forEach(o => a.paint(LT, c => drawLine(c, o)));
  hole(a, E); a.bake();
  a.border(p, 3, (k, r) => r === 1 ? [(k >> 1) % 2 ? P.white : P.lapis2, 0] : [P.lapis1, 0], HOLE);
  const lq = a.fit(LT, p * .95, 5); a.rows(LT, lq).gaps(LT, lq); a.rows(BG, p, 4); a.fillGrid(BG, p); a.gaps(BG, p);
  a.tiles.forEach(t => {
    if (t.id === LT) t.c = vary(t.d < lq ? P.clay2 : pick([P.clay, P.clay, P.rose], t.q), t, .18);
    else if (!t.c) t.c = t.d < p ? vary(t.nb === HOLE ? P.lapis1 : P.white, t, .15) : t.nb === LT && t.d < 2 * p ? vary(P.sky, t, .2) : t.nb === LT && t.d < 4 * p ? vary(P.ice, t, .12) : vary(pick([P.white, P.marble, P.white], t.q), t, .09);
  });
  // on
  const b = new Bed(W, H, 52), n = vnoise(3), SKY = 3, SUN = 4, HILL = 5, SEA = 6, TOW = 7, CAB = 8;
  const Ht = small ? E.panel.y - p : H, hz = Ht * (small ? .7 : .6), deck = hz - Ht * .075, tt = Ht * .12, sunX = W * (small ? .5 : .57), sunY = hz - Ht * .16, sunR = Math.round(Ht * (small ? .13 : .16) / p) * p;
  const TX = small ? [W * .24, W * .78] : [W * .33, W * .81], tw = p * (small ? 2 : 3), gap = p * 3;
  const towB = hz + Ht * .07, bars = [0, 1, 2, 3].map(k => tt + p * 2 + (deck - tt) * k * .26);
  const cab = x => { const [l, r] = TX, m = (l + r) / 2, s = (r - l) / 2; if (x >= l && x <= r) { const u = (x - m) / s; return deck - p * 2.6 + (tt + p * 2 - deck + p * 2.6) * u * u; } const e = x < l ? (l - x) / (l + W * .12) : (x - r) / (W * 1.12 - r); return tt + p * 2 + (deck - tt - p * 2) * Math.min(1, Math.pow(e, .82) * 1.02); };
  b.ids.fill(SKY);
  b.paint(SUN, c => { c.beginPath(); c.arc(sunX, sunY, sunR, 0, TAU); c.fill(); });
  b.paint(HILL, c => {
    c.beginPath(); c.moveTo(0, hz); c.lineTo(0, hz - Ht * .2); c.bezierCurveTo(W * .08, hz - Ht * .26, W * .13, hz - Ht * .06, W * .24, hz - Ht * .035); c.lineTo(W * .28, hz); c.fill();
    c.beginPath(); c.moveTo(W, hz); c.lineTo(W, hz - Ht * .27); c.bezierCurveTo(W * .95, hz - Ht * .3, W * .91, hz - Ht * .05, W * .82, hz - Ht * .02); c.lineTo(W * .78, hz); c.fill();
  });
  b.paint(SEA, c => { c.fillRect(0, hz, W, H); });
  b.paint(CAB, c => { c.lineWidth = p * 1.25; c.beginPath(); for (let x = -4; x <= W + 4; x += 4) x < 0 ? c.moveTo(x, cab(x)) : c.lineTo(x, cab(x)); c.stroke(); });
  b.paint(TOW, c => {
    c.fillRect(0, deck, W, p * 1.9);
    TX.forEach(x => { c.fillRect(x - gap / 2 - tw, tt, tw, towB - tt); c.fillRect(x + gap / 2, tt, tw, towB - tt); bars.forEach(y => c.fillRect(x - gap / 2 - 1, y, gap + 2, p * 2)); });
  });
  hole(b, E); b.bake();
  b.border(p, 3, (k, r) => r === 1 ? [(k >> 1) % 2 ? P.gold2 : P.gold, 1] : [P.rust, 0], HOLE);
  const cq = p * .62;
  const block = (x, y, w, h) => { const nx = Math.max(1, Math.round(w / p)), ny = Math.max(1, Math.round(h / p)), sx = w / nx, sy = h / ny; for (let v = 0; v < ny; v++) for (let u = 0; u < nx; u++) { const X = x + (u + .5) * sx, Y = y + (v + .5) * sy; if (b.idAt(X, Y) === TOW) b.place(TOW, X, Y, 0, sx * .93, sy * .93, 4, { col: u, nx }); } };
  block(0, deck, W, p * 1.9);
  TX.forEach(x => { block(x - gap / 2 - tw, tt, tw, deck - tt); block(x + gap / 2, tt, tw, deck - tt); block(x - gap / 2 - tw, deck + p * 1.9, tw, towB - deck - p * 1.9); block(x + gap / 2, deck + p * 1.9, tw, towB - deck - p * 1.9); bars.forEach(y => block(x - gap / 2, y, gap, p * 2)); });
  b.rows(CAB, cq).gaps(CAB, cq);
  const step = p * (small ? 3.4 : 4);
  for (let x = bw + step; x < W - bw; x += step) { if (TX.some(q => Math.abs(q - x) < tw + gap)) continue; for (let y = cab(x) + p * 1.2; y < deck - p * .3; y += p * .98) { const t = b.place(SKY, x, y, 0, p * .34, p * .86, 2); if (t) { t.c = vary(P.rust, t, .3); t.m = 0; } } }
  b.fillPolar(SUN, p, sunX, sunY, sunR + 1); b.gaps(SUN, p); b.gaps(SUN, p * .75);
  b.rows(HILL, p, 3); b.fillGrid(HILL, p, (x, y) => [x, y + Math.sin(x * .02) * p]); b.gaps(HILL, p);
  const wave = (x, y) => [x, y + Math.sin(x * .017 + y * .03) * p * (.4 + 1.1 * Math.max(0, (y - hz) / (H - hz)))];
  b.rows(SEA, p, 1); b.fillGrid(SEA, p, wave); b.gaps(SEA, p);
  b.fillPolar(SKY, p, sunX, sunY, Math.hypot(W, H)); b.gaps(SKY, p); b.gaps(SKY, p * .72);
  const skyR = [[0, P.gold2], [.16, hex("#f2b45a")], [.3, P.clay], [.46, hex("#c25a63")], [.64, hex("#7a4a8a")], [.84, P.lapis2], [1, P.lapis1]], span = Math.hypot(W * .55, hz);
  const sea = [];
  b.tiles.forEach((t, j) => {
    if (t.id === SUN && t.d < p && t.nb === SKY) { t.c = vary(P.clay, t, .15); t.m = .6; }
    else if (t.id === SUN) { t.c = vary(pick([P.white, P.gold2, hex("#fff0b8")], t.q * .6 + Math.hypot(t.x - sunX, t.y - sunY) / sunR * .4), t, .1); t.m = 1; }
    else if (t.id === TOW) t.c = vary(t.nx > 1 && t.nx < 9 ? (t.col === 0 ? P.clay : t.col === t.nx - 1 ? P.rust : P.clay2) : pick([P.clay2, P.clay, P.rust], t.q), t, .16);
    else if (t.id === CAB) t.c = vary(t.q > .3 ? P.clay2 : P.rust, t, .2);
    else if (t.id === HILL) t.c = vary(pick([P.malachite, P.olive, P.sea, P.malachite], t.q * .6 + n(t.x * .02, t.y * .03) * .4), t, .3);
    else if (t.id === SEA) { t.c = vary(P.sea, t, .3); if (t.d < p && t.nb === HOLE) t.c = P.gold; else sea.push(j); }
    else if (!t.c) { const r = Math.hypot(t.x - sunX, t.y - sunY) / span, k = Math.max(0, Math.min(1, r + (t.r - .5) * .12)); t.c = vary(ramp(skyR, k), t, .14); t.m = r < .25 ? .6 : 0; t.sky = 1; }
    const far = Math.hypot((t.x - W * .57) / W, (t.y - Ht * .4) / Ht);
    t.thr = .03 + .94 * Math.min(1, Math.max(0, far * 1.05 + (t.r - .5) * .3));
  });
  const sky = []; b.tiles.forEach((t, j) => { if (t.sky) sky.push(j); });
  return {
    tiles: a.tiles, alt: b.tiles, grout: hex("#b9b7ab"), altGrout: hex("#4b3247"),
    frame(t, A) {
      for (const j of sea) {
        const tl = b.tiles[j], q = A.altSlot[j]; if (q < 0 || !A.onAlt(q)) continue;
        const k = (tl.y - hz) / (H - hz), w = Math.sin(tl.x * .017 + tl.y * .06 - t * 1.7) + .6 * Math.sin(tl.x * -.023 + tl.y * .11 - t * 2.3 + tl.r * 2);
        const glare = Math.max(0, 1 - Math.abs(tl.x - sunX + Math.sin(tl.y * .07 - t * 2) * 26) / (sunR * (.7 + k * 1.1)));
        let c = mix(mix(P.sea, P.lapis1, k * .8), w > .9 ? P.foam : P.sea2, w > .9 ? .8 : Math.max(0, w) * .55);
        if (glare * (.7 + w * .5) > .3 + tl.q * .4) { c = tl.q > .5 ? P.gold2 : P.clay; A.paint(q, c, .95, 1); } else A.paint(q, c, .95, 0);
        A.lift[q] += Math.max(0, w - .5) * .28;
      }
      for (const j of sky) { const q = A.altSlot[j]; if (q < 0 || !A.onAlt(q)) continue; const tl = b.tiles[j]; const r = Math.hypot(tl.x - sunX, tl.y - sunY), w = Math.sin(r * .03 - t * 2.1); if (w > .6) A.lift[q] += (w - .6) * .7; }
    }
  };
}

/* 4. The price chart: one tile, one dollar. */
const PRICES = [["3", 15, 75], ["4", 15, 75], ["4.1", 15, 75], ["4.5", 5, 25], ["4.6", 5, 25], ["4.7", 5, 25], ["4.8", 5, 25], ["5", 5, 25], ["5.5", 4, 20], ["5.6", null, null]];
function price(E) {
  const { W, H, small } = E, p = pitchFor(E, 11000), bed = new Bed(W, H, 61), R = rng(77);
  bed.ids.fill(BG); hole(bed, E); bed.bake();
  bed.border(p, 3, (k, r) => r === 1 ? [(k >> 1) % 2 ? P.white : P.lapis2, 0] : [P.lapis1, 0], HOLE);
  // frame the panel only
  bed.rows(BG, p, 1);
  bed.tiles = bed.tiles.filter(t => t.edge || t.nb === HOLE);
  bed.tiles.forEach(t => { if (!t.edge) { t.c = t.q > .5 ? P.gold : P.gold2; t.m = 1; } });
  const N = PRICES.length, pad = small ? p * 3 + 10 : Math.max(p * 7, W * .065), slot = (W - 2 * pad) / N, across = small ? 3 : 5;
  const base = H - (small ? 150 : Math.max(170, H * .21)), maxRows = Math.ceil(75 / across);
  const roomTop = small ? E.panel.y + E.panel.h + 44 : p * 3 + 64;
  const ts = Math.min((slot - (small ? 5 : 16)) / across, (base - roomTop) / maxRows), cw = ts * across;
  const cols = [], chart = [];
  PRICES.forEach(([name, inn, out], i) => {
    const x0 = pad + slot * i + (slot - cw) / 2;
    cols.push({ name, inn, out, x: x0, w: cw, base, h: out ? Math.ceil(out / across) * ts : ts * maxRows * .36 });
    for (let k = 0; k < (out || 0); k++) {
      const r = k / across | 0, c = k % across, t = { x: x0 + (c + .5) * ts, y: base - (r + .5) * ts, rot: (R() - .5) * .07, w: ts * .9, h: ts * .9, id: 3, r: R(), q: R(), d: 0, nb: 0, m: 0, col: i, row: r };
      t.c = vary(pick([P.lapis2, P.lapis2, P.lapis3], t.q), t, .18); t.late = .1 + i * .05 + r * .02;
      chart.push(t);
    }
  });
  // the heap: everything not yet laid
  const heap = [], hx = pad + slot * 9.5, count = small ? 1700 : 5200, spread = W * (small ? .5 : .36), peak = small ? 84 : Math.max(104, H * .15), mixc = [P.lapis1, P.lapis2, P.lapis3, P.gold, P.gold2, P.white, P.clay, P.clay2, P.basalt2, P.malachite, P.sky, P.porphyry, P.flesh];
  for (let k = 0; k < count; k++) {
    const g = (R() + R() + R() - 1.5) / 1.5, x = hx - Math.abs(g) * spread * 1.5 + (R() - .35) * slot, hgt = peak * Math.exp(-Math.pow((x - hx) / spread, 2) * 1.6);
    const f = Math.pow(R(), .8), y = H - p * 1 - f * hgt;
    if (x > W - p * 2 || x < p * 3) continue;
    const s = p * (.7 + R() * .35), t = { x, y, rot: R() * TAU, w: s, h: s, id: 4, r: R(), q: R(), d: 0, nb: 0, m: 0, f };
    t.c = vary(pick(mixc, t.q), t, .2); t.m = (t.c[0] > .7 && t.c[2] < .5 && t.c[1] > .55) ? 1 : 0; heap.push(t);
  }
  heap.sort((a, b) => b.f - a.f);
  const o = bed.tiles.length, tiles = bed.tiles.concat(chart, heap), hs = o + chart.length;
  let hop = -1, hopAt = 0, hover = -1; const hops = [];
  return {
    tiles, grout: hex("#e3e7e6"), cols, setHover(i) { hover = i; },
    frame(t, A) {
      if (t > hopAt) { hopAt = t + .05 + Math.random() * .1; hops.push({ j: hs + (Math.random() * Math.min(heap.length, 1800) | 0), t, vx: (Math.random() - .5) * 60, h: 30 + Math.random() * 90 }); if (hops.length > 60) hops.shift(); }
      for (const k of hops) { const u = (t - k.t) / .85; if (u < 1) { const q = A.slot[k.j]; if (q >= 0) { A.y[q] -= Math.sin(u * Math.PI) * k.h; A.x[q] += Math.sin(u * Math.PI) * k.vx; A.rot[q] += u * Math.PI * 2; A.lift[q] += Math.sin(u * Math.PI); } } }
      const sweep = (t * .5) % 4 * .5;
      for (let i = 0; i < chart.length; i++) { const q = A.slot[o + i], c = chart[i], w = sweep * 12 - c.col * .7 - c.row * .22; A.lift[q] += Math.exp(-w * w * 2) * .5 + (hover === c.col ? .55 : 0); if (hover === c.col) A.paint(q, P.gold2, .9, 1); }
    }
  };
}

/* 5. The vault: rings of stars, turning against each other. */
function vault(E) {
  const { W, H } = E, cx = W / 2, cy = H / 2, RR = Math.hypot(W, H) / 2 + 6, p = Math.max(7.5, Math.sqrt(Math.PI * RR * RR / 13600)), R = rng(91), tiles = [];
  const rings = Math.ceil(RR / p), band = 7;
  for (let k = 0; k < rings; k++) {
    const r = (k + .5) * p, n = Math.max(3, Math.floor(TAU * r / p)), g = Math.floor(k / band), kk = k % band, dir = g % 2 ? -1 : 1;
    const m = Math.max(4, Math.round(TAU * (g * band + band / 2) * p / (p * 11)));
    for (let s = 0; s < n; s++) {
      const a = s / n * TAU, sec = (a / TAU * m) % 1, off = (sec - .5) * TAU * r / m / p, v = kk - 3;
      const t = { x: cx, y: cy, rot: 0, w: TAU * r / n * .92, h: p * .92, id: 3, r: R(), q: R(), d: 0, nb: 0, m: 0, R: r, A: a, g, dir, k };
      let c, met = 0;
      if (kk === 6) { c = g % 3 === 0 ? (s % 4 < 2 ? P.white : P.clay2) : g % 3 === 1 ? P.gold : (s % 6 < 3 ? P.porphyry : P.gold2); met = c === P.gold || c === P.gold2 ? 1 : 0; }
      else {
        const ray = Math.min(Math.abs(off), Math.abs(v)) < .55 && Math.max(Math.abs(off), Math.abs(v)) < 2.6, dia = Math.abs(Math.abs(off) - Math.abs(v)) < .6 && Math.abs(off) < 1.6;
        if (Math.abs(off) < .55 && Math.abs(v) < .55) { c = P.white; } else if (ray || dia) { c = P.gold2; met = 1; }
        else { const z = t.q * .6 + (g % 2) * .3; c = z < .25 ? P.lapis0 : z < .5 ? P.lapis1 : z < .78 ? P.lapis2 : P.lapis3; }
      }
      t.c = vary(c, t, .2); t.m = met; t.star = met; tiles.push(t);
    }
  }
  const q = E.panel, hw = q.w / 2 + 3, hh = q.h / 2 + 3, wing = q.wing;
  const sd = (x, y) => { const dx = Math.abs(x - cx) - hw, dy = Math.abs(y - (q.y + q.h / 2)) - hh; let s = Math.max(dx, dy); if (wing) { const wx = Math.abs(x - cx) - hw - wing, wy = Math.abs(y - (q.y + q.h / 2)) - 24 - 22 * Math.max(0, Math.min(1, dx / wing)); s = Math.min(s, Math.max(wx, wy)); } return s; };
  const place = (t, T) => { const a = t.A + T * t.dir * (.055 + .05 / (1 + t.g * .6)); t.x = cx + Math.cos(a) * t.R; t.y = cy + Math.sin(a) * t.R; t.rot = a + Math.PI / 2; };
  tiles.forEach(t => place(t, 0));
  const fb = new Bed(W, H, 92), fp = Math.max(8, p); fb.ids.fill(BG); hole(fb, E); fb.bake(); fb.rows(BG, fp, 1);
  const frameT = fb.tiles.filter(t => t.nb === HOLE); frameT.forEach(t => { t.c = t.q > .5 ? P.gold : P.gold2; t.m = 1; t.fix = 1; });
  const out = tiles.slice(0, 15800 - frameT.length).concat(frameT);
  const bw = out.map(t => [t.w, t.h]);
  out.forEach(t => { if (t.fix) return; const s = ss(fp + p * .25, fp + p * .75, sd(t.x, t.y)); t.w *= s; t.h *= s; });
  return {
    tiles: out, grout: P.night, t0: 0,
    enter(t) { this.t0 = t; },
    frame(t, A) {
      const T = t - this.t0, wav = t * 2.2;
      for (let j = 0; j < out.length; j++) {
        const i = A.slot[j]; if (i < 0) continue; const tl = out[j], e = A.prog[i]; if (e <= 0 || tl.fix) continue;
        place(tl, T * e);
        const s = ss(fp + p * .25, fp + p * .75, sd(tl.x, tl.y));
        A.x[i] += (tl.x - A.x[i]) * e; A.y[i] += (tl.y - A.y[i]) * e; if (e > .98) A.rot[i] = tl.rot;
        A.w[i] = bw[j][0] * s * e + A.w[i] * (1 - e); A.h[i] = bw[j][1] * s * e + A.h[i] * (1 - e);
        const w = Math.sin(tl.k * .24 - wav); if (w > .55) A.lift[i] += (w - .55) * .9 * e;
      }
    }
  };
}

root.Scenes = { opus, labyrinth, face, bridge, price, vault, P, PRICES, FACE };
})(window);
