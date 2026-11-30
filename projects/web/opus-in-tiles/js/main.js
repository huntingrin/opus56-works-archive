/* Scroll picks the picture; the page text sits in inscriptions the tiles flow around. */
(function () {
"use strict";
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
const S = window.Scenes, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = $$("main > section"), links = $$(".tiles a");
let wall;
try { wall = new window.Wall($("#wall"), calm); }
catch (e) { document.documentElement.classList.add("no-gl"); sections.forEach(s => s.classList.add("is-on")); return; }

const st = { word: "", rings: 5, feature: 0 };
const build = [
  E => S.opus(E, st.word), E => S.labyrinth(E, st.rings), E => S.face(E), E => S.bridge(E), E => S.price(E), E => S.vault(E)
];
let cache = [], cur = -1, W = 0, H = 0, ready = false;
const clock = () => performance.now() / 1000;

function env(i) {
  const el = $(".panel", sections[i]), r = el.getBoundingClientRect(), wing = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--wing")) || 0;
  return { W, H, small: W <= 820, panel: { x: r.left, y: r.top, w: r.width, h: r.height, wing } };
}
function scene(i) { return cache[i] || (cache[i] = build[i](env(i))); }

function show(i, opt) {
  const s = scene(i), dir = i >= cur ? 1 : -1;
  cur = i;
  sections.forEach((q, k) => q.classList.toggle("is-on", k === i));
  links.forEach((a, k) => k === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  wall.go(s, clock(), Object.assign({ dir }, opt));
  if (s.alt && st.feature > 0) wall.dial(st.feature, clock());
  if (s.cols) labels(s.cols);
}
function pick() { return Math.max(0, Math.min(sections.length - 1, Math.round(scrollY / H) || 0)); }

function layout() {
  W = document.documentElement.clientWidth; H = sections[0].offsetHeight;
  wall.resize(W, H); cache = [];
  $("#wall").style.height = H + "px";
}

/* Build the other pictures while nothing else is happening. */
function warm() {
  const next = [1, 2, 3, 4, 5, 0].find(i => !cache[i]);
  if (next === undefined) return;
  (window.requestIdleCallback || (f => setTimeout(f, 120)))(() => { if (wall.A.prog[0] < 0) return; scene(next); setTimeout(warm, 60); }, { timeout: 1500 });
}

/* ---- price labels ---- */
function labels(cols) {
  const ol = $("#cols"); ol.textContent = "";
  cols.forEach((c, i) => {
    const li = document.createElement("li");
    li.style.cssText = `left:${c.x}px;top:${c.base - c.h}px;width:${c.w}px;height:${c.h}px`;
    const v = document.createElement("span"), n = document.createElement("span");
    v.className = "val"; n.className = "name"; n.innerHTML = "<i>Opus </i>"; n.append(c.name);
    if (c.out) {
      v.textContent = "$" + c.out; li.tabIndex = 0;
      li.setAttribute("aria-label", `Opus ${c.name}: $${c.out} output, $${c.inn} input`);
      const on = () => { $("#pricenote").textContent = `Opus ${c.name}: $${c.inn} for a million tokens in, $${c.out} for a million out.`; scene(4).setHover(i); };
      const off = () => { $("#pricenote").textContent = note; scene(4).setHover(-1); };
      li.addEventListener("pointerenter", on); li.addEventListener("pointerleave", off); li.addEventListener("focus", on); li.addEventListener("blur", off);
    } else { li.className = "bed"; v.textContent = "not listed"; }
    li.append(v, n); ol.append(li);
  });
}
const note = $("#pricenote").textContent;

/* ---- controls ---- */
let wt = 0;
function lay(now) {
  clearTimeout(wt);
  wt = setTimeout(() => {
    const w = $("#word").value.replace(/\s+/g, " ").trim();
    if (w === st.word) return;
    st.word = w; cache[0] = null;
    if (cur === 0) show(0, { soft: true });
  }, now ? 0 : 260);
}
$("#word").addEventListener("input", () => lay(false));
$("#lay").addEventListener("submit", e => { e.preventDefault(); lay(true); $("#word").blur(); });
$("#levels").addEventListener("change", e => { st.rings = +e.target.value; cache[1] = null; if (cur === 1) show(1, { soft: true }); });
$("#feature").addEventListener("input", e => {
  st.feature = e.target.value / 100; e.target.style.setProperty("--v", e.target.value);
  if (cur === 3) wall.dial(st.feature, clock());
});

const ptr = { x: innerWidth / 2, y: innerHeight * .4, at: -99, seen: false };
addEventListener("pointermove", e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = clock(); ptr.seen = true; }, { passive: true });
addEventListener("pointerdown", e => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.at = clock(); if (!calm && !e.target.closest("a,input,label,button")) wall.ripple(e.clientX, e.clientY, clock()); }, { passive: true });
document.addEventListener("pointerleave", () => { ptr.seen = false; });

addEventListener("scroll", () => { if (!ready) return; const i = pick(); if (i !== cur) show(i); }, { passive: true });
let rt = 0;
addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(() => {
    const w = document.documentElement.clientWidth, h = sections[0].offsetHeight;
    if (!ready || !w || !h || (w === W && h === H)) return;
    layout(); scrollTo({ top: cur * H, behavior: "instant" }); show(cur, { soft: true }); warm();
  }, 220);
});

/* ---- loop ---- */
let last = clock();
function frame() {
  requestAnimationFrame(frame);
  const t = clock(), dt = Math.min(.05, t - last); last = t;
  const lampTo = ptr.seen ? 1 : 0;
  wall.ptr.lamp += (lampTo - wall.ptr.lamp) * Math.min(1, dt * 5);
  wall.ptr.x = ptr.seen || wall.ptr.lamp > .02 ? ptr.x : -9999; wall.ptr.y = ptr.y;
  if (wall.scene) { wall.step(t, { dt, px: ptr.x, py: ptr.y, idle: t - ptr.at, still: 6 }); wall.draw(t); }
}

(async function start() {
  try { await Promise.race([Promise.all([document.fonts.load(S.FACE), document.fonts.load("400 40px Forum"), document.fonts.load("500 20px 'Ysabeau Office'")]), new Promise(r => setTimeout(r, 2500))]); } catch (e) {}
  while (!document.documentElement.clientWidth || !sections[0].offsetHeight) await new Promise(r => setTimeout(r, 120));
  layout(); ready = true;
  show(pick());
  requestAnimationFrame(frame);
  setTimeout(warm, calm ? 100 : 2600);
})();

window.wallSite = { wall, show, scene, st, get cur() { return cur; } };
})();
