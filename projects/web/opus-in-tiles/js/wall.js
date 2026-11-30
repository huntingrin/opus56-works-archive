/* The wall: one pool of tiles, moved on the CPU and drawn as instanced quads with WebGL2. */
(function (root) {
"use strict";
const N = 16000, STRIDE = 11;

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 corner;
layout(location=1) in vec3 aPos;
layout(location=2) in vec2 aSize;
layout(location=3) in vec4 aCol;
layout(location=4) in vec2 aLS;
uniform vec2 uRes, uPtr; uniform float uTime, uMode; uniform vec4 uRip[4];
out vec2 vUv, vPos, vN; out vec4 vCol; out vec2 vHalf; out float vLift, vSeed;
float h1(float n){ return fract(sin(n)*43758.5453); }
void main(){
  float seed=aLS.y, lift=aLS.x; vec2 pos=aPos.xy; float flip=0.;
  for(int i=0;i<4;i++){ vec4 r=uRip[i]; if(r.w<=0.) continue; float d=distance(pos,r.xy), w=(d-r.z*820.)/64.; float k=exp(-w*w)*r.w; lift+=k*1.1; flip+=k*3.14159; }
  vec2 dp=pos-uPtr; float g=exp(-dot(dp,dp)/(2.*95.*95.)); lift+=g*.42;
  float ci=corner.x*2.+corner.y*3.+5.;
  vec2 j=vec2(h1(seed*91.7+ci*7.1),h1(seed*37.3+ci*13.7))-.5;
  vec2 q=(corner+j*.13)*aSize; q.x*=max(.12,abs(cos(flip)));
  q*=1.+lift*.2;
  float c=cos(aPos.z), s=sin(aPos.z);
  vec2 wp=pos+mat2(c,s,-s,c)*q;
  if(uMode>.5 && lift<.06) wp=vec2(-9999.);
  if(uMode>.5 && uMode<1.5) wp+=vec2(3.,5.)*lift*1.5; else wp.y-=lift*3.5;
  vUv=corner*2.; vHalf=aSize*.5; vPos=wp; vCol=aCol; vLift=lift; vSeed=seed;
  vec2 tl=(vec2(h1(seed*17.1),h1(seed*53.9))-.5)*.62;
  tl+=.10*vec2(sin(pos.y*.012+uTime*.9+seed*2.),cos(pos.x*.010-uTime*.7));
  tl+=dp/95.*g*.55;
  vN=tl;
  vec2 ndc=wp/uRes*2.-1.; gl_Position=vec4(ndc.x,-ndc.y,0.,1.);
}`;
const FS = `#version 300 es
precision highp float;
in vec2 vUv, vPos, vN; in vec4 vCol; in vec2 vHalf; in float vLift, vSeed;
uniform vec2 uRes, uPtr; uniform float uTime, uMode, uLamp;
out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  if(uMode>.5 && uMode<1.5){ o=vec4(0.,0.,0.,.34*min(1.,vLift)); return; }
  vec3 col=vCol.rgb; float metal=vCol.a;
  vec2 e=(1.-abs(vUv))*vHalf;
  vec3 N=normalize(vec3(vN,1.));
  vec3 Ls=normalize(vec3(cos(uTime*.23)*.75,-.75+.25*sin(uTime*.31),.95));
  vec2 toL=uPtr-vPos; vec3 Lp=normalize(vec3(toL,240.)); float at=uLamp/(1.+dot(toL,toL)/(300.*300.));
  col*=.90+.2*n(vPos*.32+vSeed*90.);
  float d1=max(dot(N,Ls),0.), d2=max(dot(N,Lp),0.)*at;
  float s1=pow(max(dot(N,normalize(Ls+vec3(0,0,1))),0.),mix(34.,15.,metal));
  float s2=pow(max(dot(N,normalize(Lp+vec3(0,0,1))),0.),mix(40.,18.,metal))*at;
  vec3 spec=mix(vec3(1.),col*1.35+vec3(.22,.16,.02),metal);
  vec3 c=col*(.60+.46*d1+.34*d2)+spec*(s1*mix(.10,.48,metal)+s2*mix(.20,.62,metal));
  float lit=smoothstep(1.6,.2,min(e.x,e.y))*.5;
  float dir=dot(normalize(vUv+1e-4),normalize(vec2(-.6,-.8)));
  c*=1.+lit*dir*.5;
  c+=vLift*.05*col;
  o=vec4(c,1.);
}`;
const BVS = `#version 300 es
layout(location=0) in vec2 p; out vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;
const BFS = `#version 300 es
precision highp float; in vec2 v; uniform vec3 uG; uniform vec2 uRes; out vec4 o;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){ vec2 p=v*uRes; float k=n(p*.02)*.5+n(p*.11)*.3+n(p*.6)*.2; o=vec4(uG*(.92+.14*k),1.); }`;

function prog(gl, a, b) {
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]].forEach(([t, s]) => {
    const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h);
    if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h));
    gl.attachShader(p, h);
  });
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {}, k = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < k; i++) { const nme = gl.getActiveUniform(p, i).name.replace("[0]", ""); u[nme] = gl.getUniformLocation(p, nme); }
  return { p, u };
}

class Wall {
  constructor(canvas, calm) {
    const gl = this.gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
    if (!gl) throw new Error("no webgl2");
    this.canvas = canvas; this.calm = calm;
    this.main = prog(gl, VS, FS); this.back = prog(gl, BVS, BFS);
    this.data = new Float32Array(N * STRIDE);
    const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5]), gl.STATIC_DRAW);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    [[1, 3, 0], [2, 2, 3], [3, 4, 5], [4, 2, 9]].forEach(([l, n, off]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, STRIDE * 4, off * 4); gl.vertexAttribDivisor(l, 1); });
    const full = gl.createBuffer(); this.bvao = gl.createVertexArray(); gl.bindVertexArray(this.bvao);
    gl.bindBuffer(gl.ARRAY_BUFFER, full); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const F = () => new Float32Array(N);
    const A = this.A = { x: F(), y: F(), rot: F(), w: F(), h: F(), r: F(), g: F(), b: F(), m: F(), lift: F(), prog: F(), slot: new Int32Array(N).fill(-1), altSlot: new Int32Array(N).fill(-1) };
    A.paint = (i, c, k, metal) => { k *= A.prog[i]; A.r[i] += (c[0] - A.r[i]) * k; A.g[i] += (c[1] - A.g[i]) * k; A.b[i] += (c[2] - A.b[i]) * k; A.m[i] += (metal - A.m[i]) * k; };
    A.onAlt = i => this.useAlt[i] === 1;
    const K = ["x", "y", "rot", "w", "h", "r", "g", "b", "m"];
    this.K = K; this.from = {}; this.to = {}; K.forEach(k => { this.from[k] = F(); this.to[k] = F(); });
    this.t0 = new Float64Array(N); this.dur = F().fill(1); this.arc = F(); this.spin = F(); this.seed = F();
    this.useAlt = new Uint8Array(N); this.alt = null; this.main0 = null;
    for (let i = 0; i < N; i++) this.seed[i] = Math.random();
    this.grout = [.05, .08, .25]; this.groutTo = this.grout.slice();
    this.rip = []; this.ptr = { x: -999, y: -999, lamp: 0 };
    this.scene = null; this.started = false;
  }

  resize(W, H) {
    this.W = W; this.H = H;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(W * dpr); this.canvas.height = Math.round(H * dpr);
  }

  ripple(x, y, t) { this.rip.push({ x, y, t }); if (this.rip.length > 4) this.rip.shift(); }

  _snapshot() { for (const k of this.K) this.from[k].set(this.A[k]); }

  _key(x, y, j) { return x + y * .35 + j * this.W * .28; }

  // Match every target to a tile already on the wall, so one picture becomes the next.
  go(scene, now, opt) {
    opt = opt || {};
    const A = this.A, T = scene.tiles, n = Math.min(T.length, N), to = this.to, from = this.from;
    this._snapshot();
    if (!this.started) {
      for (let i = 0; i < N; i++) { from.x[i] = Math.random() * this.W; from.y[i] = this.H + 30 + Math.random() * 260; from.rot[i] = Math.random() * 6; from.w[i] = from.h[i] = 0; }
    }
    const pool = [], spare = [];
    for (let i = 0; i < N; i++) (from.w[i] > .5 ? pool : spare).push(i);
    const pk = new Float32Array(N); for (const i of pool) pk[i] = this._key(from.x[i], from.y[i], Math.random());
    pool.sort((a, b) => pk[a] - pk[b]);
    const tk = new Float32Array(n), order = new Uint32Array(n);
    for (let j = 0; j < n; j++) { tk[j] = this._key(T[j].x, T[j].y, Math.random()); order[j] = j; }
    order.sort((a, b) => tk[a] - tk[b]);
    A.slot.fill(-1); A.altSlot.fill(-1); this.useAlt.fill(0); this.alt = null; this.altOf = null;
    const used = new Uint8Array(N), V = pool.length;
    const set = (i, j, born) => {
      const t = T[j]; used[i] = 1; A.slot[j] = i;
      if (born) { from.x[i] = t.x + (Math.random() - .5) * 40; from.y[i] = this.started ? t.y + 40 + Math.random() * 60 : this.H + 40 + Math.random() * 300; from.w[i] = from.h[i] = this.started ? 0 : t.w; from.rot[i] = Math.random() * 6; from.r[i] = t.c[0]; from.g[i] = t.c[1]; from.b[i] = t.c[2]; from.m[i] = t.m; }
      this._target(i, t);
    };
    if (V >= n) { for (let k = 0; k < n; k++) set(pool[Math.floor(k * V / n)], order[k], false); }
    else {
      let pi = 0, si = 0;
      for (let k = 0; k < n; k++) { const take = Math.floor((k + 1) * V / n) > Math.floor(k * V / n); if (take && pi < V) set(pool[pi++], order[k], false); else set(spare[si++], order[k], true); }
    }
    for (const i of pool) if (!used[i]) { to.x[i] = from.x[i]; to.y[i] = from.y[i] + 30; to.rot[i] = from.rot[i]; to.w[i] = to.h[i] = 0; to.r[i] = from.r[i]; to.g[i] = from.g[i]; to.b[i] = from.b[i]; to.m[i] = 0; }
    for (const i of spare) if (!used[i]) { to.w[i] = to.h[i] = from.w[i] = from.h[i] = 0; to.x[i] = from.x[i]; to.y[i] = from.y[i]; }
    // timing: a diagonal front crosses the wall, against the scroll
    const intro = !this.started, dir = opt.dir || 1, soft = opt.soft, sc = this.calm ? 0 : intro ? 1.5 : soft ? .55 : 1;
    for (let i = 0; i < N; i++) {
      const u = to.x[i] / this.W, v = dir > 0 ? 1 - to.y[i] / this.H : to.y[i] / this.H;
      const dx = to.x[i] - from.x[i], dy = to.y[i] - from.y[i], L = Math.hypot(dx, dy);
      this.t0[i] = now + sc * ((intro ? u * .75 + (1 - v) * .35 : v * .42 + u * .16) + Math.random() * .22);
      this.dur[i] = this.calm ? .001 : (intro ? .7 : .62) + Math.random() * .4 + Math.min(.35, L / 2600);
      this.arc[i] = (Math.random() - .5) * Math.min(170, L * .5);
      this.spin[i] = this._turn(from.rot[i], to.rot[i]) + (soft ? 0 : (Math.random() < .5 ? -1 : 1) * Math.PI * (Math.random() * 1.4 | 0));
    }
    for (let j = 0; j < n; j++) if (T[j].late && A.slot[j] >= 0) this.t0[A.slot[j]] += T[j].late * sc * (intro ? 1.6 : 1);
    this.groutTo = scene.grout.slice();
    this.scene = scene; this.started = true; this.swap = now + .25;
    if (scene.alt) this._alt(scene, pool, spare);
    if (scene.enter) scene.enter(now);
  }

  _turn(a, b) { const q = Math.PI / 2; let d = (b - a) % q; if (d > q / 2) d -= q; if (d < -q / 2) d += q; return d; }

  _target(i, t) { const o = this.to; o.x[i] = t.x; o.y[i] = t.y; o.rot[i] = t.rot; o.w[i] = t.w; o.h[i] = t.h; o.r[i] = t.c[0]; o.g[i] = t.c[1]; o.b[i] = t.c[2]; o.m[i] = t.m || 0; }

  // A second picture held by the same tiles; each tile flips to it past its own threshold.
  _alt(scene) {
    const A = this.A, T = scene.tiles, B = scene.alt, nb = Math.min(B.length, N), taken = [], rest = [];
    const own = new Int32Array(N).fill(-1);
    for (let j = 0; j < T.length && j < N; j++) if (A.slot[j] >= 0) own[A.slot[j]] = j;
    for (let i = 0; i < N; i++) (own[i] >= 0 ? taken : rest).push(i);
    const k1 = i => T[own[i]].x + T[own[i]].y * .5, o = Array.from({ length: nb }, (_, j) => j);
    const r1 = taken.map(i => [k1(i) + Math.random() * 300, i]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
    const r2 = o.map(j => [B[j].x + B[j].y * .5 + Math.random() * 300, j]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
    this.altOf = new Int32Array(N).fill(-1); this.own = own;
    const all = []; let ri = 0;
    if (r1.length >= nb) for (let k = 0; k < nb; k++) all.push(r1[Math.floor(k * r1.length / nb)]);
    else { let p = 0; for (let k = 0; k < nb; k++) { const take = Math.floor((k + 1) * r1.length / nb) > Math.floor(k * r1.length / nb); all.push(take && p < r1.length ? r1[p++] : rest[ri++]); } }
    for (let k = 0; k < nb; k++) { this.altOf[all[k]] = r2[k]; A.altSlot[r2[k]] = all[k]; }
    this.alt = B;
  }

  dial(s, now) {
    if (!this.alt) return;
    const T = this.scene.tiles, B = this.alt, A = this.A;
    for (let i = 0; i < N; i++) {
      const ai = this.altOf[i], oi = this.own[i]; if (ai < 0 && oi < 0) continue;
      const thr = ai >= 0 ? B[ai].thr : .5, want = s > thr ? 1 : 0;
      if (want === this.useAlt[i]) continue;
      this.useAlt[i] = want;
      for (const k of this.K) this.from[k][i] = A[k][i];
      const t = want ? (ai >= 0 ? B[ai] : null) : (oi >= 0 ? T[oi] : null);
      if (t) { if (this.from.w[i] < .5) { this.from.x[i] = t.x; this.from.y[i] = t.y + 60; this.from.r[i] = t.c[0]; this.from.g[i] = t.c[1]; this.from.b[i] = t.c[2]; } this._target(i, t); }
      else { this.to.w[i] = this.to.h[i] = 0; this.to.x[i] = this.from.x[i]; this.to.y[i] = this.from.y[i]; }
      const L = Math.hypot(this.to.x[i] - this.from.x[i], this.to.y[i] - this.from.y[i]);
      this.t0[i] = now + (this.calm ? 0 : Math.random() * .18); this.dur[i] = this.calm ? .001 : .5 + Math.random() * .35;
      this.arc[i] = (Math.random() - .5) * Math.min(150, L * .5); this.spin[i] = this._turn(this.from.rot[i], this.to.rot[i]) + (Math.random() < .5 ? Math.PI : 0);
    }
    const a = this.scene.grout, b = this.scene.altGrout;
    this.groutTo = a.map((v, k) => v + (b[k] - v) * s);
  }

  step(now, env) {
    const A = this.A, f = this.from, o = this.to;
    for (let i = 0; i < N; i++) {
      let p = (now - this.t0[i]) / this.dur[i]; p = p < 0 ? 0 : p > 1 ? 1 : p;
      const e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2, s = p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0;
      const dx = o.x[i] - f.x[i], dy = o.y[i] - f.y[i], L = s ? Math.hypot(dx, dy) || 1 : 1, a = s * this.arc[i];
      A.x[i] = f.x[i] + dx * e - dy / L * a; A.y[i] = f.y[i] + dy * e + dx / L * a;
      A.rot[i] = p >= 1 ? o.rot[i] : f.rot[i] + this.spin[i] * e;
      A.w[i] = f.w[i] + (o.w[i] - f.w[i]) * e; A.h[i] = f.h[i] + (o.h[i] - f.h[i]) * e;
      A.r[i] = f.r[i] + (o.r[i] - f.r[i]) * e; A.g[i] = f.g[i] + (o.g[i] - f.g[i]) * e; A.b[i] = f.b[i] + (o.b[i] - f.b[i]) * e; A.m[i] = f.m[i] + (o.m[i] - f.m[i]) * e;
      A.lift[i] = s * 1.5; A.prog[i] = e;
    }
    if (this.scene && this.scene.frame && !this.calm) this.scene.frame(now, A, env);
    else if (this.scene && this.scene.frame && this.calm) this.scene.frame(env.still, A, env);
    const k = Math.min(1, env.dt * 4); for (let c = 0; c < 3; c++) this.grout[c] += (this.groutTo[c] - this.grout[c]) * k;
  }

  draw(now) {
    const gl = this.gl, A = this.A, d = this.data;
    let m = 0;
    for (let i = 0; i < N; i++) {
      if (A.w[i] < .4) continue;
      const q = m++ * STRIDE;
      d[q] = A.x[i]; d[q + 1] = A.y[i]; d[q + 2] = A.rot[i]; d[q + 3] = A.w[i]; d[q + 4] = A.h[i];
      d[q + 5] = A.r[i]; d[q + 6] = A.g[i]; d[q + 7] = A.b[i]; d[q + 8] = A.m[i]; d[q + 9] = A.lift[i]; d[q + 10] = this.seed[i];
    }
    this.count = m;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.disable(gl.BLEND);
    gl.useProgram(this.back.p); gl.uniform3fv(this.back.u.uG, this.grout); gl.uniform2f(this.back.u.uRes, this.W, this.H);
    gl.bindVertexArray(this.bvao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const u = this.main.u; gl.useProgram(this.main.p); gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, m * STRIDE);
    gl.uniform2f(u.uRes, this.W, this.H); gl.uniform2f(u.uPtr, this.ptr.x, this.ptr.y); gl.uniform1f(u.uTime, this.calm ? 0 : now); gl.uniform1f(u.uLamp, this.ptr.lamp);
    const rp = new Float32Array(16);
    this.rip.forEach((r, i) => { const a = now - r.t; if (a < 2.4) { rp[i * 4] = r.x; rp[i * 4 + 1] = r.y; rp[i * 4 + 2] = a; rp[i * 4 + 3] = Math.max(0, 1 - a / 2.4); } });
    gl.uniform4fv(u.uRip, rp);
    gl.uniform1f(u.uMode, 0); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, m);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1f(u.uMode, 1); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, m);
    gl.disable(gl.BLEND);
    gl.uniform1f(u.uMode, 2); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, m);
    gl.bindVertexArray(null);
  }
}
root.Wall = Wall;
})(window);
