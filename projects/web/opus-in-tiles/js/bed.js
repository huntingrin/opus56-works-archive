/* A mortar bed that tiles get laid into.
   Paint regions, bake one distance field, then lay rows that follow each region's outline
   (opus vermiculatum) and fill the rest with straight or ringed courses (opus tessellatum). */
(function (root) {
"use strict";
const TAU = Math.PI * 2;

function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const C = 2; // field resolution in css px
const scratch = document.createElement("canvas");
const sctx = scratch.getContext("2d", { willReadFrequently: true });

class Bed {
  constructor(W, H, seed) {
    this.W = W; this.H = H;
    this.gw = Math.ceil(W / C) + 1; this.gh = Math.ceil(H / C) + 1;
    this.ids = new Uint8Array(this.gw * this.gh);
    this.occ = new Uint8Array(W * H);
    this.tiles = [];
    this.rand = rng(seed || 1);
  }

  paint(id, fn) {
    const { gw, gh } = this;
    if (scratch.width !== gw || scratch.height !== gh) { scratch.width = gw; scratch.height = gh; }
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, gw, gh);
    sctx.setTransform(1 / C, 0, 0, 1 / C, 0, 0);
    sctx.fillStyle = sctx.strokeStyle = "#fff";
    sctx.lineCap = "butt"; sctx.lineJoin = "round";
    fn(sctx);
    const px = sctx.getImageData(0, 0, gw, gh).data, ids = this.ids;
    for (let i = 0, j = 3; i < ids.length; i++, j += 4) if (px[j] > 127) ids[i] = id;
    return this;
  }

  bake() {
    const { gw, gh, ids } = this, n = gw * gh, INF = 1e12;
    const f = new Float64Array(n);
    for (let y = 0, i = 0; y < gh; y++) for (let x = 0; x < gw; x++, i++) {
      const v = ids[i];
      f[i] = (x > 0 && ids[i - 1] !== v) || (x < gw - 1 && ids[i + 1] !== v) ||
             (y > 0 && ids[i - gw] !== v) || (y < gh - 1 && ids[i + gw] !== v) ? 0 : INF;
    }
    const m = Math.max(gw, gh), g = new Float64Array(m), d = new Float64Array(m), v = new Int32Array(m), z = new Float64Array(m + 1);
    const line = len => {
      let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF;
      for (let q = 1; q < len; q++) {
        let s;
        do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1);
        k++; v[k] = q; z[k] = s; z[k + 1] = INF;
      }
      k = 0;
      for (let q = 0; q < len; q++) { while (z[k + 1] < q) k++; const r = v[k]; d[q] = (q - r) * (q - r) + g[r]; }
    };
    for (let x = 0; x < gw; x++) {
      for (let y = 0; y < gh; y++) g[y] = f[y * gw + x];
      line(gh);
      for (let y = 0; y < gh; y++) f[y * gw + x] = d[y];
    }
    this.dist = new Float32Array(n);
    for (let y = 0; y < gh; y++) {
      const o = y * gw;
      for (let x = 0; x < gw; x++) g[x] = f[o + x];
      line(gw);
      for (let x = 0; x < gw; x++) this.dist[o + x] = Math.min(5000, Math.sqrt(d[x]) * C + C * .5);
    }
    return this;
  }

  idAt(x, y) {
    const gx = Math.round(x / C), gy = Math.round(y / C);
    if (gx < 0 || gy < 0 || gx >= this.gw || gy >= this.gh) return 255;
    return this.ids[gy * this.gw + gx];
  }

  d(x, y) {
    let gx = x / C, gy = y / C;
    const w = this.gw, h = this.gh, f = this.dist;
    gx = gx < 0 ? 0 : gx > w - 1.001 ? w - 1.001 : gx;
    gy = gy < 0 ? 0 : gy > h - 1.001 ? h - 1.001 : gy;
    const ix = gx | 0, iy = gy | 0, tx = gx - ix, ty = gy - iy, i = iy * w + ix;
    return (f[i] * (1 - tx) + f[i + 1] * tx) * (1 - ty) + (f[i + w] * (1 - tx) + f[i + w + 1] * tx) * ty;
  }

  grad(x, y, e) {
    e = e || 3;
    const gx = (this.d(x + e, y) - this.d(x - e, y)) / (2 * e), gy = (this.d(x, y + e) - this.d(x, y - e)) / (2 * e);
    return [gx, gy];
  }

  // Direction along the outline, from a doubled-angle average so ridges stay stable.
  tangent(x, y) {
    let cx = 0, cy = 0;
    for (let k = 0; k < 5; k++) {
      const ox = k === 1 ? 4 : k === 2 ? -4 : 0, oy = k === 3 ? 4 : k === 4 ? -4 : 0;
      const [gx, gy] = this.grad(x + ox, y + oy, 2.5);
      cx += gx * gx - gy * gy; cy += 2 * gx * gy;
    }
    return Math.atan2(cy, cx) / 2 + Math.PI / 2;
  }

  maxDist(id) {
    const hist = new Uint32Array(600); let n = 0;
    for (let i = 0; i < this.ids.length; i++) if (this.ids[i] === id) { hist[Math.min(599, this.dist[i] * 2 | 0)]++; n++; }
    let acc = 0;
    for (let k = 599; k >= 0; k--) { acc += hist[k]; if (acc > n * .04) return (k + 1) / 2; }
    return 1;
  }

  // A pitch close to p that fits a whole number of rows into each stroke.
  fit(id, p, min) {
    const m = this.maxDist(id), n = Math.max(1, Math.round(m / p));
    return Math.max(min || 4, Math.min(p * 1.25, m / n));
  }

  place(id, x, y, rot, w, h, over, extra) {
    const W = this.W, H = this.H, occ = this.occ, cos = Math.cos(rot), sin = Math.sin(rot);
    let hit = 0;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) {
      const u = a * .23 * w, v = b * .23 * h, px = x + u * cos - v * sin | 0, py = y + u * sin + v * cos | 0;
      if (px >= 0 && py >= 0 && px < W && py < H && occ[py * W + px]) hit++;
    }
    if (hit > (over === undefined ? 3 : over)) return null;
    const ex = Math.abs(cos) * w / 2 + Math.abs(sin) * h / 2, ey = Math.abs(sin) * w / 2 + Math.abs(cos) * h / 2;
    const x0 = Math.max(0, x - ex | 0), x1 = Math.min(W - 1, Math.ceil(x + ex)), y0 = Math.max(0, y - ey | 0), y1 = Math.min(H - 1, Math.ceil(y + ey));
    for (let py = y0; py <= y1; py++) for (let px = x0; px <= x1; px++) {
      const dx = px - x, dy = py - y;
      if (Math.abs(dx * cos + dy * sin) <= w * .5 && Math.abs(-dx * sin + dy * cos) <= h * .5) occ[py * W + px] = 1;
    }
    const t = { x, y, rot, w, h, id, d: 0, nb: 0, r: this.rand(), q: this.rand(), c: null, m: 0 };
    if (this.dist) {
      t.d = this.d(x, y);
      if (t.d < 40) { const [gx, gy] = this.grad(x, y), l = Math.hypot(gx, gy) || 1; t.nb = this.idAt(x - gx / l * (t.d + 4), y - gy / l * (t.d + 4)); }
    }
    if (extra) Object.assign(t, extra);
    this.tiles.push(t);
    return t;
  }

  // Courses that follow the outline.
  rows(id, p, count) {
    const { gw, gh, ids, dist } = this, n = count || 60, buckets = [];
    for (let i = 0; i < ids.length; i++) {
      if (ids[i] !== id) continue;
      const k = dist[i] / p | 0;
      if (k >= n || Math.abs(dist[i] - (k + .5) * p) > C * .75) continue;
      (buckets[k] || (buckets[k] = [])).push(i);
    }
    for (let k = 0; k < buckets.length; k++) {
      const L = (k + .5) * p, list = buckets[k];
      if (!list) continue;
      for (let s = 0; s < list.length; s++) {
        const i = list[s], x = (i % gw) * C, y = (i / gw | 0) * C;
        if (this.occ[Math.min(this.H - 1, y) * this.W + Math.min(this.W - 1, x)]) continue;
        const sz = p * .93, a = this.tangent(x, y);
        if (!this.place(id, x, y, a, sz, sz)) continue;
        this._walk(id, x, y, a, p, L); this._walk(id, x, y, a + Math.PI, p, L);
      }
    }
    return this;
  }

  _walk(id, x, y, a, p, L) {
    for (let guard = 0; guard < 4000; guard++) {
      const px = x, py = y, st = p * (.94 + this.rand() * .12);
      x += Math.cos(a) * st; y += Math.sin(a) * st;
      for (let it = 0; it < 2; it++) {
        const [gx, gy] = this.grad(x, y), l = gx * gx + gy * gy;
        if (l < .2) break;
        const e = L - this.d(x, y); x += gx * e * .8; y += gy * e * .8;
      }
      if (x < 0 || y < 0 || x >= this.W || y >= this.H) return;
      if (this.idAt(x, y) !== id || Math.abs(this.d(x, y) - L) > p * .42) return;
      let t = this.tangent(x, y);
      if (Math.cos(t) * (x - px) + Math.sin(t) * (y - py) < 0) t += Math.PI;
      const sz = p * .93;
      if (!this.place(id, x, y, t, sz * (.9 + this.rand() * .12), sz)) return;
      a = t;
    }
  }

  fillGrid(id, p, map) {
    const { W, H } = this;
    for (let v = -2; v * p < H + 2 * p; v++) {
      const off = (v & 1) * .5;
      for (let u = -2; u * p < W + 2 * p; u++) {
        let x = (u + off + .5) * p, y = (v + .5) * p, a = 0;
        if (map) { const a0 = map(x, y), a1 = map(x + 2, y); a = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]); x = a0[0]; y = a0[1]; }
        if (this.idAt(x, y) !== id || this.d(x, y) < p * .4) continue;
        this.place(id, x, y, a, p * (.86 + this.rand() * .1), p * .92, 4);
      }
    }
    return this;
  }

  fillPolar(id, p, cx, cy, rmax) {
    for (let k = 0; (k + .5) * p < rmax; k++) {
      const r = (k + .5) * p, n = Math.max(1, Math.floor(TAU * r / p)), o = this.rand() * TAU;
      for (let s = 0; s < n; s++) {
        const a = o + s / n * TAU, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (x < -p || y < -p || x > this.W + p || y > this.H + p) continue;
        if (this.idAt(Math.max(0, Math.min(this.W - 1, x)), Math.max(0, Math.min(this.H - 1, y))) !== id || this.d(x, y) < p * .4) continue;
        this.place(id, x, y, a + Math.PI / 2, TAU * r / n * .93, p * .92, 4, { ring: k });
      }
    }
    return this;
  }

  // Chips: small stones for the gaps that are left.
  gaps(id, p) {
    const st = p * .55, sz = p * .58;
    for (let y = st; y < this.H; y += st) for (let x = st; x < this.W; x += st) {
      const px = x + (this.rand() - .5) * st * .6, py = y + (this.rand() - .5) * st * .6;
      if (this.idAt(px, py) !== id || this.d(px, py) < sz * .4) continue;
      if (this.occ[(py | 0) * this.W + (px | 0)]) continue;
      this.place(id, px, py, this.tangent(px, py), sz, sz, 3);
    }
    return this;
  }

  // Straight border courses around the whole wall. colour(k, row) -> [rgb, metal]
  border(p, nRows, colour, hole) {
    const { W, H } = this;
    for (let r = 0; r < nRows; r++) {
      const o = (r + .5) * p, nx = Math.round((W - 2 * o) / p), ny = Math.round((H - 2 * o) / p), sx = (W - 2 * o) / nx, sy = (H - 2 * o) / ny;
      const put = (x, y, k, a) => {
        if (this.idAt(x, y) === hole) return;
        const t = this.place(0, x, y, a, p * .92, p * .92, 4); if (t) { const c = colour(k, r); t.c = c[0]; t.m = c[1]; t.edge = 1; }
      };
      for (let k = 0; k < nx; k++) { put(o + k * sx, o, k, 0); put(W - o - k * sx, H - o, k, 0); }
      for (let k = 0; k < ny; k++) { put(W - o, o + k * sy, k, 0); put(o, H - o - k * sy, k, 0); }
    }
    return this;
  }

  // An eight-rayed star.
  star(x, y, r, gold, white, bgId) {
    const s = r / 3.1;
    const add = (px, py, a, w, h, c, m) => { const t = this.place(bgId, px, py, a, w, h, 1); if (t) { t.c = c; t.m = m; t.star = 1; } };
    add(x, y, Math.PI / 4, s * 1.2, s * 1.2, white, 0);
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * TAU, L = k % 2 ? .78 : 1;
      add(x + Math.cos(a) * s * 1.25, y + Math.sin(a) * s * 1.25, a, s * .95, s * .85, gold, 1);
      if (k % 2 === 0) add(x + Math.cos(a) * s * 2.3 * L, y + Math.sin(a) * s * 2.3 * L, a, s * 1.15, s * .6, gold, 1);
    }
  }
}

function vnoise(seed) {
  const h = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + seed | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  return (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y); let fx = x - ix, fy = y - iy;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    return (h(ix, iy) * (1 - fx) + h(ix + 1, iy) * fx) * (1 - fy) + (h(ix, iy + 1) * (1 - fx) + h(ix + 1, iy + 1) * fx) * fy;
  };
}

root.Mosaic = { Bed, rng, vnoise, TAU };
})(window);
