// UA mobile, пробна версія: один гравець, піксельний Київ.
// Світ: x на схід, z на південь, 1 = 1 метр. Напрямок h: вперед = (sin h, cos h).
"use strict";
(async () => {
const $ = id => document.getElementById(id);
let T;
try { T = await import("./vendor/three.min.js"); await Promise.all([document.fonts.load("8px Px", "Київ"), document.fonts.load("8px Px", "UA")]); }
catch (e) { $("ld").textContent = "Гра не завантажилась. Перевір інтернет і онови сторінку."; return; }

const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const angle = d => Math.atan2(Math.sin(d), Math.cos(d));
const uah = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, " ") + " грн";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Місто щоразу однакове: власний генератор випадкових чисел.
let seed = 7; const sr = () => (seed = (seed * 16807) % 2147483647) / 2147483647, sp = a => a[Math.floor(sr() * a.length)];

/* ---------- збереження ---------- */
const KEY = "uam_save1";
const fresh = () => ({ v: 1, ch: 0, name: "", money: 1000, xp: 0, pass: false, lic: { A: false, B: false }, paid: { A: false, B: false }, theory: { A: false, B: false },
  cars: [], scoot: null, rented: false, del: 0, taxi: 0, x: -30, z: -8, set: { snd: true, px: 2, shadow: true } });
let saved = null;
try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* пошкоджене збереження: починаємо нову гру */ }
let S = fresh();
if (saved && saved.v === 1) { for (const k in S) if (k in saved) S[k] = ["lic", "paid", "theory", "set"].includes(k) ? { ...S[k], ...saved[k] } : saved[k]; }
const save = () => { S.x = P.x; S.z = P.z; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* приватний режим: граємо без збереження */ } };
const need = l => (l - 1) * (l + 2) / 2;
const level = () => { let l = 1; while (S.xp >= need(l + 1)) l++; return l; };

/* ---------- кубики ---------- */
const lin = {}; const col = c => lin[c] || (lin[c] = new T.Color(c).toArray());
const FACES = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]]];
class Batch {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.i = []; this.at(0, 0, 0); }
  at(x, y, z, ry = 0) { this.o = [x, y, z]; this.s = Math.sin(ry); this.k = Math.cos(ry); return this; }
  // Кубик: центр x,z, низ y. tile — скільки метрів займає одна картинка текстури.
  box(x, y, z, w, h, d, c, tile = 2) {
    const C = col(c), H = [w / 2, h / 2, d / 2], M = [x, y + h / 2, z], { s, k, o } = this;
    for (const [n, a, b] of FACES) {
      if (n[1] < 0 && y + o[1] < .2) continue;
      const base = this.p.length / 3, su = 2 * Math.abs(a[0] * H[0] + a[1] * H[1] + a[2] * H[2]) / tile, sv = 2 * Math.abs(b[0] * H[0] + b[1] * H[1] + b[2] * H[2]) / tile;
      for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const q = [0, 1, 2].map(j => M[j] + H[j] * (n[j] + a[j] * e + b[j] * f));
        this.p.push(q[0] * k + q[2] * s + o[0], q[1] + o[1], -q[0] * s + q[2] * k + o[2]);
        this.n.push(n[0] * k + n[2] * s, n[1], -n[0] * s + n[2] * k);
        this.c.push(C[0], C[1], C[2]);
        this.u.push(n[1] ? 0.02 : (e + 1) / 2 * su, n[1] ? 0.02 : (f + 1) / 2 * sv);
      }
      this.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    return this;
  }
  mesh(mat, shadow = true) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i);
    const m = new T.Mesh(g, mat); m.castShadow = shadow; m.receiveShadow = true; return m;
  }
}
const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return c; };
const tex = (w, h, draw) => { const t = new T.CanvasTexture(canvas(w, h, draw)); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return t; };
const noise = (g, w, h, amt) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = 255 - Math.floor(sr() * amt); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 1, 1); } };
const M = {
  flat: new T.MeshLambertMaterial({ vertexColors: true }),
  rough: new T.MeshLambertMaterial({ vertexColors: true, map: tex(16, 16, g => noise(g, 16, 16, 34)) }),
  // Вікно квартири: рама, скло з відблиском, підвіконня.
  win: new T.MeshLambertMaterial({ vertexColors: true, map: tex(16, 16, g => { noise(g, 16, 16, 16); g.fillStyle = "#fff"; g.fillRect(4, 3, 8, 10); g.fillStyle = "#3f6f96"; g.fillRect(5, 4, 6, 8); g.fillStyle = "#8fc4e6"; g.fillRect(5, 4, 2, 4); g.fillRect(9, 4, 2, 2); g.fillStyle = "#fff"; g.fillRect(8, 4, 1, 8); g.fillStyle = "#999"; g.fillRect(3, 13, 10, 1); }) }),
  glass: new T.MeshLambertMaterial({ vertexColors: true, map: tex(16, 16, g => { g.fillStyle = "#6fb3da"; g.fillRect(0, 0, 16, 16); g.fillStyle = "#a6dbf5"; for (let i = 0; i < 6; i++) g.fillRect(3 + i, 11 - i, 2, 1); g.fillStyle = "#e9eef2"; g.fillRect(0, 0, 16, 1); g.fillRect(0, 0, 1, 16); }) })
};

/* ---------- люди ---------- */
const CH = [
  { n: "Коричневі джинси", hair: "#5a3a22", skin: "#f0c39b", eye: "#2f7be0", leg: "#7a4f2c", shoe: "#ffffff", top: "#f7f7f2", stripes: "#22242c" },
  { n: "Чорна куртка", hair: "#2b2320", skin: "#e8b48a", eye: "#4d8a3c", leg: "#22242c", shoe: "#3a3d48", top: "#23262f", shirt: true },
  { n: "Чорне пальто", hair: "#17161b", skin: "#f3c9a4", eye: "#6b3f1d", leg: "#3b3d4a", shoe: "#17161b", top: "#262832", girl: true },
  { n: "Кепка", hair: "#f07b1e", skin: "#f7d2b2", eye: "#2f9e6e", leg: "#3b3d4a", shoe: "#ffffff", top: "#262832", girl: true, cap: "#17161b" }
];
function makePerson(o) {
  const g = new T.Group(), b = new Batch(), coat = o.girl;
  b.box(0, .8, 0, .5, .62, .28, o.top);
  if (coat) { b.box(0, .5, 0, .54, .34, .32, o.top); b.box(0, 1.0, .15, .04, .3, .02, "#8b8d99"); }
  if (o.shirt) { b.box(0, .82, .145, .2, .58, .03, "#ffffff"); for (let i = 0; i < 4; i++) b.box(0, .86 + i * .14, .165, .2, .06, .02, "#3f7fd6"); }
  if (o.stripes) for (let i = 0; i < 3; i++) b.box(0, 1.06 + i * .09, .145, .3, .04, .02, o.stripes);
  b.box(0, 1.42, 0, .16, .08, .16, o.skin);
  b.box(0, 1.48, 0, .46, .44, .42, o.skin);
  for (const s of [-1, 1]) { b.box(s * .11, 1.65, .215, .12, .12, .02, "#ffffff"); b.box(s * .1, 1.65, .23, .06, .12, .02, o.eye); b.box(s * .11, 1.8, .22, .12, .03, .02, o.hair); }
  b.box(0, 1.54, .215, .14, .03, .02, "#b5544a");
  b.box(0, 1.86, -.02, .5, .12, .48, o.cap || o.hair); b.box(0, 1.6, -.2, .5, .3, .1, o.hair);
  if (coat) { b.box(0, 1.2, -.22, .5, .5, .1, o.hair); for (const s of [-1, 1]) b.box(s * .24, 1.3, -.08, .06, .58, .24, o.hair); }
  if (o.cap) b.box(0, 1.86, .3, .44, .05, .22, o.cap);
  g.add(b.mesh(M.flat));
  const limb = (x, y, w, h, c, end) => { const q = new Batch(); q.box(0, 0, 0, w, h, w + .03, c); q.box(0, -.12, end ? .04 : 0, w, .13, end ? w + .1 : w, end || o.skin); q.p = q.p.map((v, i) => i % 3 === 1 ? v - h : v); const m = q.mesh(M.flat); m.position.set(x, y, 0); g.add(m); return m; };
  g.userData = { la: limb(-.33, 1.4, .15, .5, o.top), ra: limb(.33, 1.4, .15, .5, o.top), ll: limb(-.13, .82, .2, .68, o.leg, o.shoe), rl: limb(.13, .82, .2, .68, o.leg, o.shoe), ph: 0 };
  return g;
}
function pose(m, v, dt, sit) {
  const u = m.userData;
  if (sit) { u.ll.rotation.x = u.rl.rotation.x = -1.35; u.la.rotation.x = u.ra.rotation.x = -1.1; return; }
  u.ph += v * dt * 2.6; const a = v > .2 ? Math.sin(u.ph) * Math.min(.9, .25 + v * .12) : 0;
  u.ll.rotation.x = a; u.rl.rotation.x = -a; u.la.rotation.x = -a; u.ra.rotation.x = a;
}

/* ---------- транспорт ---------- */
// Силует збоку, перед праворуч: R дах, G скло, P стійка, B кузов.
const SIL = {
  zaz: ["....RRRRR......", "...GGGPGGG.....", "..GGGGPGGGG....", "BBBBBBBBBBBBBB.", "BBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBB"],
  sedan: ["....RRRRRR.......", "...GGGPGGGG......", "..GGGGPGGGGG.....", "BBBBBBBBBBBBBBBB.", "BBBBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBBBB"],
  hatch: ["..RRRRRRR.......", ".GGGGPGGGG......", "GGGGGPGGGGG.....", "BBBBBBBBBBBBBBB.", "BBBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBBB"],
  brick: ["....RRRRRRR.......", "...GGGGPGGGG......", "...GGGGPGGGGG.....", "BBBBBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBBBBB"],
  wagon: [".RRRRRRRRRR.......", ".GGGPGGGPGGG......", "GGGGPGGGPGGGG.....", "BBBBBBBBBBBBBBBBB.", "BBBBBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBBBBB"],
  long: [".....RRRRRRR.......", "...GGGGPGGGGG......", "..GGGGGPGGGGGG.....", ".BBBBBBBBBBBBBBBBB.", "BBBBBBBBBBBBBBBBBBB", "BBBBBBBBBBBBBBBBBBB"]
};
const V = {
  scoot: { n: "Білий скутер", k: "scooter", max: 14, acc: 5, c: "#f7f7f2" },
  exA: { n: "Навчальний мотоцикл", k: "moto", max: 14, acc: 6, c: "#e2483d" },
  exB: { n: "Навчальне авто", k: "car", sil: "sedan", w: 1.7, max: 14, acc: 5, c: "#f7f7f2", learn: true },
  jawa: { n: "Ява 350", k: "moto", t: "Мотоцикли", max: 28, acc: 7, price: 15000, c: "#a32b22" },
  cb500: { n: "Honda CB500", k: "moto", t: "Мотоцикли", max: 36, acc: 9, price: 45000, c: "#2f5fc0" },
  zaz968: { n: "ЗАЗ-968", k: "car", t: "Економ", sil: "zaz", w: 1.55, max: 22, acc: 4, price: 20000, c: "#e8842c", round: 1 },
  vaz2107: { n: "ВАЗ-2107", k: "car", t: "Економ", sil: "sedan", w: 1.65, max: 26, acc: 5, price: 40000, c: "#8c2f2a", chrome: 1 },
  vaz2109: { n: "ВАЗ-2109", k: "car", t: "Економ", sil: "hatch", w: 1.65, max: 27, acc: 5.5, price: 52000, c: "#3b7d4a" },
  vaz2114: { n: "ВАЗ-2114", k: "car", t: "Економ", sil: "hatch", w: 1.65, max: 28, acc: 6, price: 65000, c: "#a9b2bd", spoiler: 1 },
  nexia: { n: "Daewoo Nexia", k: "car", t: "Економ", sil: "sedan", w: 1.7, max: 30, acc: 6, price: 70000, c: "#e9e6da" },
  volvo242: { n: "Volvo 242", k: "car", t: "Економ", sil: "brick", w: 1.75, max: 31, acc: 6, price: 90000, c: "#d8b04a", chrome: 1, round: 1 },
  octavia: { n: "Skoda Octavia", k: "car", t: "Середній клас", sil: "long", w: 1.8, max: 34, acc: 7, price: 150000, c: "#3d6fb5" },
  passat: { n: "VW Passat B6", k: "car", t: "Середній клас", sil: "long", w: 1.8, max: 35, acc: 7.5, price: 165000, c: "#59616e", chrome: 1 },
  e90: { n: "BMW 3 серія E90", k: "car", t: "Середній клас", sil: "sedan", w: 1.8, max: 38, acc: 9, price: 180000, c: "#23262f", kidney: 1 },
  v60: { n: "Volvo V60", k: "car", t: "Преміум", sil: "wagon", w: 1.85, max: 40, acc: 9.5, price: 380000, c: "#2d4d78" },
  a6: { n: "Audi A6", k: "car", t: "Преміум", sil: "long", w: 1.85, max: 42, acc: 10.5, price: 450000, c: "#e8ebef" },
  eclass: { n: "Mercedes E-Class", k: "car", t: "Преміум", sil: "long", w: 1.88, max: 43, acc: 11, price: 650000, c: "#17181f", chrome: 1 }
};
const CLASS = { "Економ": 1, "Середній клас": 1.8, "Преміум": 3 }, COLORS = ["#f7f7f2", "#23262f", "#b8322a", "#2f5fc0", "#3b7d4a", "#e8b52c"];
const wheel = (b, x, z, r) => { b.box(x, 0, z, .2, r * 2, r * 1.3, "#1c1d22"); b.box(x, r * .35, z, .19, r * 1.3, r * 2, "#1c1d22"); b.box(x, r * .65, z, .23, r * .7, r * .7, "#c8ccd2"); };
function buildVehicle(b, id, color) {
  const v = V[id], c = color || v.c;
  if (v.k === "scooter") {
    wheel(b, 0, .62, .24); wheel(b, 0, -.58, .24);
    b.box(0, .3, 0, .34, .1, .8, "#33353d"); b.box(0, .34, .46, .42, .62, .1, c); b.box(0, .4, .62, .24, .16, .5, c);
    b.box(0, .3, -.5, .42, .42, .74, c); b.box(0, .72, -.42, .32, .12, .7, "#22242c"); b.box(0, .5, -.9, .2, .1, .06, "#e2483d");
    b.box(0, .94, .5, .14, .16, .12, c); b.box(0, 1.06, .46, .66, .07, .08, "#33353d"); b.box(0, .9, .57, .16, .14, .06, "#fff3a8");
  } else if (v.k === "moto") {
    wheel(b, 0, .74, .32); wheel(b, 0, -.68, .32);
    b.box(0, .4, 0, .3, .36, .6, "#8d939c"); b.box(0, .74, .16, .34, .24, .56, c); b.box(0, .78, -.42, .3, .12, .66, "#22242c"); b.box(0, .66, -.86, .22, .12, .3, c);
    b.box(0, .5, .66, .1, .56, .1, "#8d939c"); b.box(0, 1.06, .52, .74, .06, .08, "#33353d"); b.box(0, .86, .7, .22, .2, .1, "#fff3a8"); b.box(.2, .3, -.5, .1, .12, .8, "#c8ccd2"); b.box(0, .7, -1.02, .16, .08, .05, "#e2483d");
  } else {
    const rows = SIL[v.sil], cz = .25, cy = .2, L = rows[4].length * cz, y0 = .32, w = v.w;
    rows.forEach((r, i) => {
      const y = y0 + (5 - i) * cy;
      for (const m of r.matchAll(/R+|G+|P+|B+/g)) {
        const z = (m.index + m[0].length / 2) * cz - L / 2, t = m[0][0], up = i < 3;
        b.box(0, y, z, up ? w - .28 + (t === "P" ? .02 : 0) : w, cy, m[0].length * cz, t === "G" ? "#33536b" : c);
      }
    });
    b.box(0, y0 - .04, 0, w - .1, .06, L - .2, "#22242c");
    for (const s of [-1, 1]) {
      b.box(0, y0, s * L / 2, w + .04, .15, .14, v.chrome ? "#c8ccd2" : "#33353d"); b.box(0, y0 + .19, s * (L / 2 + .01), .5, .12, .05, "#ffffff");
      for (const z of [-L * .3, L * .32]) { b.box(s * w / 2, .1, z, .06, .56, .74, "#22242c"); wheel(b, s * (w / 2 - .04), z, .3); }
      if (v.round) { b.box(s * (w / 2 - .24), y0 + .3, L / 2, .26, .16, .08, "#fff3a8"); b.box(s * (w / 2 - .24), y0 + .25, L / 2, .16, .26, .08, "#fff3a8"); }
      else b.box(s * (w / 2 - .22), y0 + .24, L / 2, .4, .16, .08, "#fff3a8");
      b.box(s * (w / 2 - .18), y0 + .24, -L / 2, .3, .18, .08, "#d8332a"); b.box(s * (w / 2 + .06), y0 + .6, L * .12, .16, .12, .1, c);
      if (v.kidney) b.box(s * .13, y0 + .2, L / 2 + .02, .2, .2, .06, "#c8ccd2");
    }
    if (!v.kidney) b.box(0, y0 + .26, L / 2 + .01, w - 1, .12, .06, v.chrome ? "#c8ccd2" : "#22242c");
    if (v.spoiler) b.box(0, y0 + 1.2, -L / 2 + .3, w - .3, .06, .3, c);
    if (v.learn) { b.box(0, y0 + 1.2, -.3, .7, .28, .3, "#e2483d"); b.box(0, y0 + 1.27, -.3, .3, .14, .34, "#ffffff"); }
    if (id === "police") b.box(0, y0 + 1.2, 0, .8, .12, .2, "#2f7be0");
    return L;
  }
  return 1.9;
}
function makeVehicle(id, color) { const b = new Batch(), L = buildVehicle(b, id, color), mesh = b.mesh(M.flat); return { id, color, mesh, L, x: 0, z: 0, h: 0, v: 0, steer: 0, k: V[id].k }; }

/* ---------- місто ---------- */
const scene = new T.Scene(); scene.background = new T.Color("#8fd0f5"); scene.fog = new T.Fog("#a9dcf7", 90, 270);
const sun = new T.DirectionalLight("#fff1d0", 2.5); sun.position.set(50, 90, 40); scene.add(sun, sun.target, new T.HemisphereLight("#dff2ff", "#8a9a70", 1.7));
sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 10, far: 220 }); sun.shadow.bias = -.002;
const N = 8, B = 60, E = N * B / 2, boxes = [], circles = [], poi = {}, special = {};
const cen = i => -E + B / 2 + i * B;
const solid = (x, z, w, d, h) => boxes.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h });
const parks = [];
{
  const g = new Batch(), r = new Batch(), wn = new Batch(), gl = new Batch(); // рівне, шорстке, вікна, скло
  const tree = (x, z, s = 1) => { const c = sp(["#4f9d3f", "#5fae48", "#3f8a3c", "#7ab648"]); r.box(x, 0, z, .5, 2 * s, .5, "#7a5230"); r.box(x, 1.7 * s, z, 3 * s, 1.8 * s, 3 * s, c); r.box(x, 3.4 * s, z, 2 * s, 1.2 * s, 2 * s, c); circles.push({ x, z, r: .45 }); };
  const flag = (x, z, h) => { g.box(x, 0, z, .14, h, .14, "#d9dde2"); g.box(x + .95, h - 1.2, z, 1.8, .6, .06, "#ffd23f"); g.box(x + .95, h - .6, z, 1.8, .6, .06, "#2f7be0"); };
  const lamp = (x, z) => { g.box(x, 0, z, .16, 4.6, .16, "#3c4250"); g.box(x, 4.6, z, .5, .3, .5, "#fff3a8"); };
  const sign = (txt, x, y, z, w, bg, ry) => { const cw = Math.max(64, txt.length * 8 + 12); const t = tex(cw, 16, c => { c.fillStyle = bg; c.fillRect(0, 0, cw, 16); c.fillStyle = "#fff"; c.font = "8px Px"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, cw / 2, 9); });
    const m = new T.Mesh(new T.PlaneGeometry(w, w * 16 / cw), new T.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); };
  // земля, дороги, розмітка
  r.box(0, -.5, 0, 900, .5, 900, "#79b356", 6); r.box(0, -.4, 0, E * 2 + 14, .42, E * 2 + 14, "#5a5f6b", 4);
  r.box(E + 47, -.4, 0, 66, .45, 900, "#3f8fd0", 5); g.box(E + 11, 0, 0, 1, 1.1, E * 2 + 14, "#b9b3a3");
  for (let k = 0; k <= N; k++) for (let s = 0; s < N; s++) for (let q = -18; q <= 18; q += 6) { const a = -E + k * B, m = cen(s) + q; g.box(a, .02, m, .2, .02, 2.6, "#f1efe4"); g.box(m, .02, a, 2.6, .02, .2, "#f1efe4"); }
  for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) { const x = -E + a * B, z = -E + b * B; for (let q = -4; q <= 4; q += 2) { if (a < N) g.box(x + 7.5, .02, z + q, 2.4, .02, .9, "#f1efe4"); if (b < N) g.box(x + q, .02, z + 7.5, .9, .02, 2.4, "#f1efe4"); if (a) g.box(x - 7.5, .02, z + q, 2.4, .02, .9, "#f1efe4"); if (b) g.box(x + q, .02, z - 7.5, .9, .02, 2.4, "#f1efe4"); } }
  // міст через Дніпро, поки закритий
  r.box(E + 47, .1, 0, 72, .4, 11, "#8f939d", 3); for (const s of [-1, 1]) { g.box(E + 47, .5, s * 5.3, 72, .9, .3, "#d9dde2"); for (let q = 0; q < 4; q++) g.box(E + 22 + q * 17, .5, s * 5.3, .8, 11, .8, "#d9dde2"); g.box(E + 47, 11, s * 5.3, 54, .7, .7, "#d9dde2"); }
  for (let q = -5; q <= 5; q++) g.box(E + 9.5, .6, q, .4, .7, 1, q % 2 ? "#ffffff" : "#e2483d"); g.box(E + 9.5, 0, 0, .3, .6, 10, "#d9dde2"); sign("МІСТ: СКОРО", E + 9.2, 2.6, 0, 8, "#e2483d", -Math.PI / 2);
  for (let i = 0; i < 70; i++) { const a = sr() * 4 | 0, t = sr() * 520 - 260, o = E + 16 + sr() * 26; if (a === 0) tree(-o, t, 1.4); else if (a === 1) tree(t, -o, 1.4); else if (a === 2) tree(t, o, 1.4); else tree(E + 86 + sr() * 20, t, 1.6); }
  for (let i = 0; i < 16; i++) { const h = 12 + 3 * (sr() * 6 | 0); wn.box(E + 118, 0, -250 + i * 33, 18, h, 21, sp(["#e4d3b0", "#cdd6de", "#e8c3a8"]), 3); }

  const shop = (key, i, j, dir, o) => { // dir 1: фасад на південь, -1: на північ
    special[i + "," + j] = 1; const x = cen(i), z = cen(j) - dir * 7, f = z + dir * o.d / 2;
    r.box(x, .05, cen(j), 46, .05, 46, o.floor || "#c9c3b4", 3);
    wn.box(x, 0, z, o.w, o.h, o.d, o.c, 3); g.box(x, o.h, z, o.w + .8, .5, o.d + .8, o.roof || "#6b6f7a");
    gl.box(x, .1, f, o.w - 2, 3, .3, "#ffffff", 3); g.box(x, 3.2, f + dir * .8, o.w - 1, .25, 1.8, o.bg); solid(x, z, o.w, o.d + .4, o.h);
    sign(o.txt, x, 4.9, f + dir * .25, Math.min(o.w - 1, o.txt.length * 1.5), o.bg, dir > 0 ? 0 : Math.PI);
    for (const s of [-1, 1]) { tree(x + s * 20, cen(j) - dir * 17); lamp(x + s * 21, cen(j) + dir * 21); }
    poi[key] = { x, z: cen(j) + dir * 11, n: o.name, c: o.bg };
  };
  shop("rent", 3, 4, -1, { w: 18, d: 12, h: 6, c: "#f2ead6", bg: "#2f9e6e", txt: "СКУТЕРИ", name: "Оренда скутера" });
  shop("pizza", 4, 3, 1, { w: 18, d: 12, h: 6, c: "#f0b98a", bg: "#c8372d", txt: "ПІЦЕРІЯ", name: "Піцерія" });
  shop("pass", 2, 3, 1, { w: 24, d: 14, h: 9, c: "#dfe5ea", bg: "#2f5fc0", txt: "ЦНАП ПАСПОРТ", name: "ЦНАП: паспорт" });
  shop("school", 2, 5, 1, { w: 24, d: 14, h: 9, c: "#f2dc9b", bg: "#7a3fb0", txt: "АВТОШКОЛА", name: "Автошкола" });
  shop("salon", 5, 5, 1, { w: 33, d: 15, h: 6, c: "#e9eef2", bg: "#22242c", txt: "АВТОСАЛОН", name: "Автосалон" });
  for (let q = 0; q < 6; q++) { const x = cen(2) - 18 + q * 2.4, z = cen(5) + 16; g.box(x, .1, z, .5, .1, .5, "#22242c"); g.box(x, .2, z, .3, .5, .3, "#f07b1e"); g.box(x, .4, z, .32, .12, .32, "#fff"); }
  gl.box(cen(5), 0, cen(5) - 7, 33.2, 5.4, 15.4, "#ffffff", 3);
  ["zaz968", "e90", "v60", "vaz2109"].forEach((id, q) => { const x = cen(5) + [-17, -11, 11, 17][q], z = cen(5) + 12; buildVehicle(g.at(x, .1, z, .3), id); solid(x, z, 3, 4.4, 1.5); }); g.at(0, 0, 0);
  for (let q = 0; q < 4; q++) buildVehicle(g.at(cen(3) - 6 + q * 1.6 - 5, .1, cen(4) - 6, Math.PI), "scoot"); g.at(0, 0, 0); solid(cen(3) - 8.6, cen(4) - 6, 6.4, 2, 1.2);

  { // Майдан Незалежності
    special["3,3"] = 1; const x = cen(3), z = cen(3);
    r.box(x, .05, z, 46, .05, 46, "#cfc4b0", 2); for (let q = -20; q <= 20; q += 8) { g.box(x + q, .1, z, .5, .02, 44, "#a89880"); g.box(x, .1, z + q, 44, .02, .5, "#a89880"); }
    r.box(x, .1, z - 5, 11, .6, 11, "#e9e4d6"); r.box(x, .7, z - 5, 7.5, .7, 7.5, "#e9e4d6"); g.box(x, 1.4, z - 5, 4.6, 5, 4.6, "#f7f4ea"); g.box(x, 6.4, z - 5, 5.6, .8, 5.6, "#e0b030"); for (const s of [-1, 1]) { g.box(x + s * 2.35, 1.4, z - 5, .3, 5, 1.4, "#e0b030"); g.box(x, 1.4, z - 5 + s * 2.35, 1.4, 5, .3, "#e0b030"); }
    g.box(x, 7.2, z - 5, 1.7, 15, 1.7, "#fbf9f1"); g.box(x, 22.2, z - 5, 2.8, .7, 2.8, "#e0b030"); g.box(x, 22.9, z - 5, 1.6, 1, 1.6, "#e0b030");
    // статуя з калиновою гілкою над головою
    g.box(x, 23.9, z - 5, 1, 1.9, .9, "#e8bd3c"); g.box(x, 25.8, z - 5, .6, .7, .6, "#e8bd3c"); for (const s of [-1, 1]) { g.box(x + s * .7, 25.4, z - 5, .35, 1.7, .35, "#e8bd3c"); g.box(x + s * .75, 23.7, z - 5.4, .8, 1.4, .2, "#e8bd3c"); } g.box(x, 27, z - 5, 2.4, .3, .4, "#e8bd3c");
    solid(x, z - 5, 11, 11, 24);
    for (const s of [-1, 1]) { r.box(x + s * 14, .1, z + 9, 7, .7, 7, "#e9e4d6"); g.box(x + s * 14, .7, z + 9, 6, .16, 6, "#56b4e8"); g.box(x + s * 14, .8, z + 9, .4, 1.8, .4, "#d3f0ff"); g.box(x + s * 14, 2.3, z + 9, 1.4, .3, 1.4, "#d3f0ff"); solid(x + s * 14, z + 9, 7, 7, 1); flag(x + s * 8, z - 14, 9); flag(x + s * 13, z - 14, 9); tree(x + s * 19, z - 8); tree(x + s * 19, z - 16); lamp(x + s * 21, z + 21); }
  }
  { // Верховна Рада
    special["5,2"] = 1; const x = cen(5), z = cen(2) - 5; r.box(x, .05, cen(2), 46, .05, 46, "#d5cfbf", 2);
    wn.box(x, 0, z, 36, 12, 21, "#f6efdc", 3); g.box(x, 12, z, 37, .8, 22, "#e6dcc2"); r.box(x, .1, z + 12.5, 28, .6, 5, "#e6dcc2"); for (let q = -5; q <= 5; q++) g.box(x + q * 2.4, .7, z + 13, .9, 9.6, .9, "#fffaf0"); g.box(x, 10.3, z + 12.6, 28, 1.6, 3.4, "#efe6d0");
    gl.box(x, 12.8, z, 15, 1.6, 15, "#e8f5fb", 2); gl.box(x, 14.4, z, 12, 1.6, 12, "#e8f5fb", 2); gl.box(x, 16, z, 8, 1.3, 8, "#e8f5fb", 2); g.box(x, 17.3, z, 3, .8, 3, "#e6dcc2"); g.box(x, 18, z, .18, 5, .18, "#d9dde2"); g.box(x + 1.4, 21, z, 2.6, .9, .08, "#ffd23f"); g.box(x + 1.4, 21.9, z, 2.6, .9, .08, "#2f7be0");
    solid(x, z + 2, 36, 26, 14); sign("ВЕРХОВНА РАДА", x, 11.1, z + 14.4, 15, "#7d6a45", 0); poi.rada = { x, z: cen(2) + 17, n: "Верховна Рада", c: "#7d6a45", look: 1 };
    for (const s of [-1, 1]) { flag(x + s * 16, cen(2) + 16, 8); tree(x + s * 21, cen(2) + 12); }
  }
  { // Софійський собор
    special["2,1"] = 1; const x = cen(2), z = cen(1); r.box(x, .05, z, 46, .05, 46, "#8cbf62", 3); r.box(x, .06, z + 14, 6, .06, 18, "#cfc4b0", 2);
    const dome = (dx, dz, y, s, c) => { g.box(x + dx, y, z + dz, 3 * s, 3 * s, 3 * s, "#fdfbf4"); g.box(x + dx, y + 3 * s, z + dz, 3.8 * s, 1.3 * s, 3.8 * s, c); g.box(x + dx, y + 4.3 * s, z + dz, 2.8 * s, 1.1 * s, 2.8 * s, c); g.box(x + dx, y + 5.4 * s, z + dz, 1.3 * s, .9 * s, 1.3 * s, c); g.box(x + dx, y + 6.3 * s, z + dz, .25, 1.6 * s, .25, "#ffe07a"); g.box(x + dx, y + 7 * s, z + dz, .9 * s, .25, .25, "#ffe07a"); };
    wn.box(x, 0, z - 3, 24, 9, 18, "#ffffff", 3); g.box(x, 9, z - 3, 25, .6, 19, "#4c8a5a"); dome(0, -3, 9.6, 1.5, "#e8b52c"); for (const [a, b] of [[-9, -9], [9, -9], [-9, 3], [9, 3]]) dome(a, b, 9.6, .9, "#3f9a62"); solid(x, z - 3, 24, 18, 12);
    g.box(x + 16, 0, z + 14, 6, 13, 6, "#6fb3da"); g.box(x + 16, 13, z + 14, 6.6, .6, 6.6, "#fdfbf4"); g.box(x + 16, 13.6, z + 14, 4.4, 6, 4.4, "#6fb3da"); g.box(x + 16, 19.6, z + 14, 5, 1.6, 5, "#e8b52c"); g.box(x + 16, 21.2, z + 14, 2.6, 1.6, 2.6, "#e8b52c"); g.box(x + 16, 22.8, z + 14, .3, 2, .3, "#ffe07a"); solid(x + 16, z + 14, 6, 6, 20);
    for (const [a, b] of [[-18, -16], [18, -16], [-18, 0], [-17, 15], [19, 0]]) tree(x + a, z + b);
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const x = cen(i), z = cen(j); r.box(x, 0, z, 48, .06, 48, "#b9b6ad", 2);
    if (special[i + "," + j]) continue;
    if (["4,4", "1,5", "6,1", "0,2", "6,6"].includes(i + "," + j)) { // парк
      parks.push([x, z]); r.box(x, .06, z, 42, .05, 42, "#6fb04c", 3); r.box(x, .1, z, 42, .03, 3, "#d8c79c", 2); r.box(x, .1, z, 3, .03, 42, "#d8c79c", 2);
      for (let q = 0; q < 14; q++) { const a = 5 + sr() * 14, b = 5 + sr() * 14; tree(x + a * (q & 1 ? 1 : -1), z + b * (q & 2 ? 1 : -1), .8 + sr() * .5); }
      for (const s of [-1, 1]) { g.box(x + s * 8, .1, z + 2.4, 2.4, .5, .7, "#a86b3a"); g.box(x + s * 8, .6, z + 2.7, 2.4, .6, .12, "#a86b3a"); lamp(x + s * 4, z + 4); } continue;
    }
    r.box(x, .06, z, 38, .04, 38, "#8cbf62", 3);
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const w = sp([12, 15]), d = sp([12, 15]), h = 3 * (3 + (sr() * 6 | 0)), bx = x + a * 11, bz = z + b * 11, c = sp(["#f0dcae", "#e9c79a", "#f2e6cf", "#d9b7a0", "#cfd8e0", "#e8b4a0", "#c9d9b8", "#f4cf7a"]);
      wn.box(bx, 0, bz, w, h, d, c, 3); g.box(bx, h, bz, w + .6, .5, d + .6, sp(["#8a4b3c", "#6b6f7a", "#4c7a6a"])); g.box(bx + 2, h + .5, bz, 1.6, 1.4, 1.6, "#a7a294"); solid(bx, bz, w, d, h);
      const aw = sp(["#c8372d", "#2f7be0", "#2f9e6e", "#e8842c"]); gl.box(bx, .1, bz + b * d / 2, w - 3, 2.6, .24, "#ffffff", 3); for (let q = 0; q < w - 3; q++) g.box(bx - (w - 4) / 2 + q, 2.8, bz + b * (d / 2 + .6), 1, .22, 1.2, q % 2 ? "#ffffff" : aw);
    }
    if (sr() < .7) tree(x, z); for (const s of [-1, 1]) { lamp(x + s * 22.5, z + 2); lamp(x + 2, z + s * 22.5); if (sr() < .6) tree(x + s * 21.5, z - 12); }
  }
  scene.add(g.mesh(M.flat), r.mesh(M.rough), wn.mesh(M.win), gl.mesh(M.glass));
}
const clouds = new T.Group(); for (let i = 0; i < 14; i++) { const b = new Batch(); b.box(0, 0, 0, rnd(14, 26), 3, rnd(8, 14), "#ffffff"); b.box(3, 2.4, 1, 10, 3, 7, "#ffffff"); const m = b.mesh(new T.MeshBasicMaterial({ vertexColors: true, fog: false }), false); m.position.set(rnd(-330, 330), rnd(75, 100), rnd(-330, 330)); clouds.add(m); } scene.add(clouds);

// Позначки місць: жовта рамка на землі та стрілка над нею.
function marker(c, s = 2) { const g = new T.Group(), b = new Batch(); for (const q of [-1, 1]) { b.box(q * s, .12, 0, .3, .1, s * 2 + .3, c); b.box(0, .12, q * s, s * 2 + .3, .1, .3, c); } const a = new Batch(); for (let i = 0; i < 4; i++) a.box(0, i * .35, 0, .35 + i * .5, .35, .35 + i * .5, c); const am = a.mesh(new T.MeshBasicMaterial({ vertexColors: true }), false); g.add(b.mesh(new T.MeshBasicMaterial({ vertexColors: true }), false), am); g.userData.a = am; scene.add(g); return g; }
for (const k in poi) if (!poi[k].look) { poi[k].m = marker("#ffd23f"); poi[k].m.position.set(poi[k].x, 0, poi[k].z); }
const beam = marker("#ff5a4a", 3), pole = new T.Mesh(new T.BoxGeometry(1.2, 60, 1.2), new T.MeshBasicMaterial({ color: "#ff5a4a", transparent: true, opacity: .35, fog: false })); pole.position.y = 30; beam.add(pole);

/* ---------- звук: 8-бітний, без файлів ---------- */
let ac, eng, engG;
function audio() { if (ac) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); eng = ac.createOscillator(); engG = ac.createGain(); eng.type = "square"; engG.gain.value = 0; eng.connect(engG).connect(ac.destination); eng.start(); }
function beep(notes, type = "square", vol = .05) { if (!ac || !S.set.snd) return; let t = ac.currentTime; for (const [f, d] of notes) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.setValueAtTime(0, t + d * .9); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); t += d; } }
const snd = { coin: () => beep([[988, .07], [1319, .2]]), win: () => beep([[523, .1], [659, .1], [784, .1], [1047, .25]]), bad: () => beep([[220, .15], [165, .25]]), tap: () => beep([[660, .04]]), hit: () => beep([[90, .08]], "sawtooth", .08), horn: () => beep([[392, .3]], "square", .08) };

/* ---------- гравець і рух ---------- */
const P = { x: S.x, z: S.z, h: 0, v: 0, mesh: null, veh: null };
let mine = null, rental = null, camYaw = 0, camPitch = .32, dragT = 0, job = null, exam = null, paused = true, started = false, way = null;
const inp = { x: 0, y: 0, gas: false, brk: false }, keys = {};
function setPerson(i) { if (P.mesh) scene.remove(P.mesh); P.mesh = makePerson(CH[i]); scene.add(P.mesh); }
function push(p, r) { // виштовхуємо з будинків і дерев
  let nx = 0, nz = 0; const add = (dx, dz) => { p.x += dx; p.z += dz; nx += dx; nz += dz; };
  for (const b of boxes) {
    const dx = p.x - clamp(p.x, b.x0, b.x1), dz = p.z - clamp(p.z, b.z0, b.z1), d = Math.hypot(dx, dz);
    if (d >= r) continue;
    if (d > 0) add(dx / d * (r - d), dz / d * (r - d));
    else { const o = [[b.x0 - r - p.x, 0], [b.x1 + r - p.x, 0], [0, b.z0 - r - p.z], [0, b.z1 + r - p.z]].sort((a, c) => Math.hypot(...a) - Math.hypot(...c))[0]; add(o[0], o[1]); }
  }
  for (const c of circles) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = r + c.r; if (d < m && d > 0) add(dx / d * (m - d), dz / d * (m - d)); }
  const L = E + 6, qx = clamp(p.x, -L, L), qz = clamp(p.z, -L, L); if (qx !== p.x || qz !== p.z) add(qx - p.x, qz - p.z);
  return [nx, nz];
}
function pushCircle(p, r, o, R) { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz) || .01, m = r + R; if (d >= m) return null; const a = [dx / d * (m - d), dz / d * (m - d)]; p.x += a[0]; p.z += a[1]; return a; }
const ends = v => v.k === "car" ? [-1, 1].map(s => ({ x: v.x + Math.sin(v.h) * s * v.L * .28, z: v.z + Math.cos(v.h) * s * v.L * .28 })) : [{ x: v.x, z: v.z }];
function roadSpot(x, z) { // найближче місце на правій смузі
  const k = v => clamp(Math.round((v + E) / B), 0, N) * B - E, ax = k(x), az = k(z);
  return Math.abs(x - ax) < Math.abs(z - az) ? { x: ax + 3, z: clamp(z, -E, E), h: Math.PI } : { x: clamp(x, -E, E), z: az + 3, h: Math.PI / 2 };
}
function place(v, s) { v.x = s.x; v.z = s.z; v.h = s.h; v.v = 0; scene.add(v.mesh); v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.set(0, v.h, 0); }
function enter(v) { P.veh = v; dragT = 0; camYaw = v.h; P.mesh.visible = v.k !== "car"; hudMode(); }
function leave() {
  const v = P.veh; if (!v) return; P.veh = null; v.v = 0; P.x = v.x - Math.cos(v.h) * 1.9; P.z = v.z + Math.sin(v.h) * 1.9; push(P, .4);
  P.mesh.visible = true; P.mesh.rotation.set(0, v.h, 0); P.h = v.h; hudMode(); save();
}
function drop(v) { if (!v) return; if (P.veh === v) leave(); scene.remove(v.mesh); v.mesh.geometry.dispose(); }
function drive(v, dt) {
  const t = V[v.id], up = keys.up || inp.gas || inp.y > .4, dn = keys.dn || inp.brk || inp.y < -.4, st = clamp((keys.rt ? 1 : 0) - (keys.lt ? 1 : 0) + inp.x, -1, 1);
  if (dn) v.v = v.v > .3 ? Math.max(0, v.v - 20 * dt) : Math.max(-5, v.v - 5 * dt);
  else if (up) v.v += (v.v < 0 ? 16 : t.acc * (1 - Math.max(0, v.v) / t.max)) * dt * 1.4;
  else v.v -= Math.sign(v.v) * Math.min(Math.abs(v.v), 2.6 * dt);
  v.steer += (st - v.steer) * Math.min(1, dt * 8);
  const sp0 = Math.abs(v.v); v.h -= v.steer * Math.sign(v.v) * Math.min(1, sp0 / 5) * (v.k === "car" ? 1.5 : 1.9) / (1 + sp0 / 26) * dt;
  v.x += Math.sin(v.h) * v.v * dt; v.z += Math.cos(v.h) * v.v * dt;
  const r = v.k === "car" ? 1 : .55; let nx = 0, nz = 0;
  for (const e of ends(v)) {
    const p = { ...e }, n = push(p, r); for (const c of traffic) for (const q of ends(c)) { const a = pushCircle(p, r, q, 1); if (a) { n[0] += a[0]; n[1] += a[1]; } }
    for (const o of [mine, rental]) if (o && o !== v) for (const q of ends(o)) { const a = pushCircle(p, r, q, o.k === "car" ? 1 : .5); if (a) { n[0] += a[0]; n[1] += a[1]; } }
    v.x += p.x - e.x; v.z += p.z - e.z; nx += n[0]; nz += n[1];
    for (const w of walkers) if (w.out <= 0 && pushCircle(w, .4, p, r)) { w.out = 1.2; if (sp0 > 3) toast("Обережно! Тут люди ходять.", 1500); }
  }
  const nl = Math.hypot(nx, nz); if (nl > .001) { const f = (Math.sin(v.h) * nx + Math.cos(v.h) * nz) / nl; if (f * v.v < 0) { if (Math.abs(v.v * f) > 5) snd.hit(); v.v *= 1 - Math.min(.95, Math.abs(f) * .95); } }
  v.mesh.position.set(v.x, 0, v.z); v.mesh.rotation.set(0, v.h, 0); if (v.k !== "car") v.mesh.rotateZ(v.steer * Math.min(.35, sp0 * .03));
  P.x = v.x; P.z = v.z; P.h = v.h; P.v = v.v;
  if (v.k !== "car") { P.mesh.position.set(v.x - Math.sin(v.h) * .35, v.k === "moto" ? .1 : .04, v.z - Math.cos(v.h) * .35); P.mesh.rotation.copy(v.mesh.rotation); pose(P.mesh, 0, dt, true); }
}
function walk(dt) {
  let x = inp.x + (keys.rt ? 1 : 0) - (keys.lt ? 1 : 0), y = inp.y + (keys.up ? 1 : 0) - (keys.dn ? 1 : 0); const l = Math.hypot(x, y);
  P.v = l > .15 ? Math.min(1, l) * 6 : 0;
  if (P.v) {
    const s = Math.sin(camYaw), c = Math.cos(camYaw), dx = s * y - c * x, dz = c * y + s * x; P.h += angle(Math.atan2(dx, dz) - P.h) * Math.min(1, dt * 12);
    P.x += dx / l * P.v * dt; P.z += dz / l * P.v * dt; push(P, .4);
    for (const c2 of traffic) for (const q of ends(c2)) pushCircle(P, .4, q, 1); for (const o of [mine, rental]) if (o) for (const q of ends(o)) pushCircle(P, .4, q, o.k === "car" ? 1 : .4);
  }
  P.mesh.position.set(P.x, .06, P.z); P.mesh.rotation.set(0, P.h, 0); pose(P.mesh, P.v, dt);
}

/* ---------- машини та люди міста ---------- */
const traffic = [], walkers = [], DIR = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const node = i => -E + i * B, lane = (a, b, d, s) => ({ x: node(a) + d[0] * s - d[1] * 3, z: node(b) + d[1] * s + d[0] * 3 });
for (let i = 0; i < 13; i++) { const c = makeVehicle(pick(["vaz2107", "vaz2109", "nexia", "octavia", "passat", "v60", "zaz968"]), pick(COLORS)); c.a = i * 5 % N; c.b = (i * 3 + 1) % N; c.d = i & 1 ? [1, 0] : [0, 1]; c.leg = 1; place(c, { ...lane(c.a, c.b, c.d, 12 + i % 3 * 12), h: Math.atan2(c.d[0], c.d[1]) }); c.max = rnd(7, 10); c.wait = 0; traffic.push(c); }
function drivers(dt) {
  for (const c of traffic) {
    const t = lane(c.a, c.b, c.d, c.leg ? B - 9 : 9), dx = t.x - c.x, dz = t.z - c.z, d = Math.hypot(dx, dz);
    if (d < 1.2) { if (c.leg) { c.a += c.d[0]; c.b += c.d[1]; const o = c.d; c.d = pick(DIR.filter(q => !(q[0] === -o[0] && q[1] === -o[1]) && c.a + q[0] >= 0 && c.a + q[0] <= N && c.b + q[1] >= 0 && c.b + q[1] <= N)); c.leg = 0; } else c.leg = 1; continue; }
    const ux = dx / d, uz = dz / d, near = o => { const ox = o.x - c.x, oz = o.z - c.z, f = ox * ux + oz * uz; return f > 0 && f < 8 && Math.abs(ox * uz - oz * ux) < 2.1; };
    const me = near(P) || (mine && near(mine)) || (rental && near(rental)) || walkers.some(w => near(w) && dist(w, c) < 5), other = traffic.some(o => o !== c && near(o));
    if (me || other) { c.wait += dt; if (me && !P.veh && c.wait > 3 && c.wait - dt <= 3 && dist(c, P) < 9) snd.horn(); } else c.wait = 0;
    const go = !me && (!other || c.wait > 4) ? c.max * (c.leg ? 1 : .6) : 0; c.v += clamp(go - c.v, -18 * dt, 5 * dt);
    c.x += ux * c.v * dt; c.z += uz * c.v * dt; c.h += angle(Math.atan2(ux, uz) - c.h) * Math.min(1, c.v * dt * .5); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h;
  }
}
const spot = () => { for (;;) { const i = Math.random() * N | 0, j = Math.random() * N | 0, s = pick([-1, 1]) * 22.6, q = rnd(-16, 16); if (special[i + "," + j]) continue; return Math.random() < .5 ? { x: cen(i) + s, z: cen(j) + q, i, j } : { x: cen(i) + q, z: cen(j) + s, i, j }; } };
const randPerson = () => ({ hair: pick(["#5a3a22", "#2b2320", "#e0b050", "#a8552a"]), skin: pick(["#f0c39b", "#e8b48a", "#f7d2b2"]), eye: "#3a5f8a", leg: pick(["#3b4d75", "#22242c", "#7a6a50"]), shoe: "#33353d", top: pick(["#c8372d", "#2f7be0", "#e8b52c", "#5b8f4a", "#8a5bb0", "#e8e4d8"]), girl: Math.random() < .5 });
for (let i = 0; i < 16; i++) { const s = i < 5 ? { x: cen(3) + rnd(-20, 20), z: cen(3) + 22.6, i: 3, j: 3 } : spot(), m = makePerson(randPerson()); scene.add(m); walkers.push({ ...s, m, h: 0, c: 0, cw: i & 1, out: 0, v: rnd(1.2, 2) }); }
function people(dt) { // ходять тротуаром навколо свого кварталу
  const K = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (const w of walkers) {
    w.out -= dt; const k = K[w.cw ? w.c : 3 - w.c], tx = cen(w.i) + k[0] * 22.8, tz = cen(w.j) + k[1] * 22.8, dx = tx - w.x, dz = tz - w.z, d = Math.hypot(dx, dz);
    if (d < .5) { w.c = (w.c + 1) % 4; continue; }
    const stop = dist(w, P) < 1.4 || w.out > 0, v = stop ? 0 : w.v; w.x += dx / d * v * dt; w.z += dz / d * v * dt; if (!stop) w.h += angle(Math.atan2(dx, dz) - w.h) * Math.min(1, dt * 8);
    const c = w.m; c.position.set(w.x, .06, w.z); c.rotation.y = w.h; c.visible = dist(w, P) < 110; pose(c, v, dt);
  }
}

/* ---------- робота ---------- */
const mult = () => 1 + (level() - 1) * .1;
function earn(n, why) { const l = level(); S.money += n; S.xp++; snd.coin(); toast(`${why}<br>+${uah(n)}`); if (level() > l) { setTimeout(() => { snd.win(); toast(`Новий рівень: ${level()}!` + (level() === 3 ? "<br>Скутер більше не безкоштовний" : ""), 3500); }, 1800); if (level() === 3 && S.scoot && S.scoot.free) S.scoot = { left: 600 }; } save(); }
function far(min) { let s; do s = spot(); while (dist(s, P) < min); return s; }
function takePizza() { const s = far(90); job = { t: "pizza", ...s, pay: Math.round((600 + dist(s, P) * 4) * mult() / 50) * 50, time: 0, fast: dist(s, P) / 5 + 12 }; toast("Піца гаряча! Їдь до червоного стовпа."); snd.tap(); }
const taxiCar = () => P.veh && P.veh === mine && mine.k === "car";
function takeTaxi() { const s = far(50), m = makePerson(randPerson()); m.position.set(s.x, .06, s.z); scene.add(m); job = { t: "call", ...s, m }; toast("Пасажир чекає. Під'їдь і зупинись поруч."); }
function endJob() { if (job && job.m) scene.remove(job.m); job = null; }
function jobs(dt) {
  if (!job) return; job.time = (job.time || 0) + dt; if (job.t !== "pizza" && !taxiCar()) return;
  if (dist(P, job) > 7 || Math.abs(P.v) > (P.veh ? 2 : 9)) return;
  if (job.t === "pizza") { const tip = job.time < job.fast ? 200 : 0, pay = job.pay; endJob(); S.del++; earn(pay + tip, tip ? "Піцу привезено! Чайові 200 за швидкість" : "Піцу привезено!"); }
  else if (job.t === "call") { scene.remove(job.m); const s = far(110); job = { t: "ride", ...s, pay: Math.round((1500 + dist(s, P) * 8) * mult() * CLASS[V[mine.id].t] / 50) * 50 }; toast("Пасажир сів. Поїхали!"); snd.tap(); }
  else { const pay = job.pay; endJob(); S.taxi++; earn(pay, "Дякую за поїздку!"); }
}

/* ---------- іспит з водіння ---------- */
const TRACK = [[-20, 123], [3, 88], [-30, 57], [-90, 57], [-123, 90], [-90, 123]];
function startDrive(cat) { closeWin(); endJob(); if (P.veh) leave(); const v = makeVehicle(cat === "A" ? "exA" : "exB"); place(v, { x: -84, z: 123, h: Math.PI / 2 }); exam = { cat, i: 0, t: 90, v }; enter(v); toast("Проїдь через усі 6 позначок.<br>Кермо: ліворуч. Газ: праворуч.", 4000); }
function endDrive(ok, why) { const { cat, v } = exam; exam = null; drop(v); P.x = poi.school.x; P.z = poi.school.z + 4; if (ok) { S.lic[cat] = true; snd.win(); docs(`Вітаю! Іспит складено, категорія ${cat} твоя.`); } else { snd.bad(); win(`<h2>Ще не вийшло</h2><p>${why} Спробуй ще раз, це безкоштовно.</p><div class="acts"><button class="b" data-a="drive:${cat}">ЩЕ РАЗ</button></div>`); } save(); }
function examStep(dt) { if (!exam) return; exam.t -= dt; const [x, z] = TRACK[exam.i]; if (dist(P, { x, z }) < 6) { exam.i++; snd.tap(); if (exam.i === TRACK.length) return endDrive(true); } if (exam.t <= 0) endDrive(false, "Час закінчився."); else if (!P.veh) endDrive(false, "Ти вийшов з транспорту."); }

/* ---------- ціль ---------- */
function goal() {
  if (exam) return { t: `Іспит: ${exam.i}/${TRACK.length}, час ${Math.ceil(exam.t)}`, x: TRACK[exam.i][0], z: TRACK[exam.i][1] };
  if (job) return { t: job.t === "pizza" ? `Відвези піцу: ${uah(job.pay)}` : !taxiCar() ? "Повернись у своє авто" : job.t === "call" ? "Забери пасажира" : `Відвези пасажира: ${uah(job.pay)}`, x: job.x, z: job.z };
  const at = (t, k) => ({ t, x: poi[k].x, z: poi[k].z, k });
  if (way) return { t: `Їдемо: ${way.n}`, x: way.x, z: way.z };
  if (!S.rented) return at("Візьми скутер в оренду", "rent");
  if (!S.pass) return at("Зроби паспорт у ЦНАПі", "pass");
  if (S.del < 3) return at(`Розвези піцу: ${S.del}/3`, "pizza");
  if (!S.lic.B) return S.paid.B || S.money >= 5000 ? at("Здай на права B", "school") : at("Зароби 5 000 на права", "pizza");
  if (!S.cars.some(c => V[c.id].k === "car")) return S.money >= 20000 ? at("Купи перше авто!", "salon") : at("Зароби 20 000 на ЗАЗ", "pizza");
  if (S.taxi < 3) return { t: `Таксі в меню: ${S.taxi}/3` };
  return { t: "Накопич на авто мрії" };
}

/* ---------- вікна ---------- */
let thumbR, thumbS, thumbC; const thumbs = {};
function shot(key, make, w, h, cam) {
  if (thumbs[key]) return thumbs[key];
  if (!thumbR) { thumbR = new T.WebGLRenderer({ alpha: true, antialias: false }); thumbS = new T.Scene(); const l = new T.DirectionalLight("#fff", 2.6); l.position.set(4, 6, 5); thumbS.add(l, new T.HemisphereLight("#fff", "#889", 1.6)); thumbC = new T.PerspectiveCamera(30, 1, .1, 50); }
  const m = make(); thumbS.add(m); thumbR.setSize(w, h, false); thumbC.aspect = w / h; thumbC.position.set(...cam[0]); thumbC.lookAt(...cam[1]); thumbC.updateProjectionMatrix(); thumbR.render(thumbS, thumbC); thumbs[key] = thumbR.domElement.toDataURL(); thumbS.remove(m); return thumbs[key];
}
const carPic = (id, c) => { const k = V[id].k === "car" ? .82 : .4; return shot(id + (c || ""), () => makeVehicle(id, c).mesh, 72, 48, [[6.4 * k, 3.4 * k, 7.4 * k], [0, .65, 0]]); };
const facePic = i => shot("f" + i, () => makePerson(CH[i]), 36, 36, [[.7, 1.75, 2.2], [0, 1.6, 0]]), bodyPic = i => shot("b" + i, () => makePerson(CH[i]), 48, 64, [[1.4, 1.5, 4.2], [0, .98, 0]]);
let lastFocus;
function win(html) { if ($("modal").classList.contains("hide")) lastFocus = document.activeElement; paused = true; resetInput(); $("win").innerHTML = `<button id="x" class="b w" data-a="close" aria-label="Закрити">X</button>` + html; $("modal").classList.remove("hide"); $("win").scrollTop = 0; $("x").focus({ preventScroll: true }); }
function closeWin() { $("modal").classList.add("hide"); paused = false; if (lastFocus) lastFocus.blur(); }
let toastT; function toast(h, ms = 2600) { const t = $("toast"); t.innerHTML = h; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), ms); }
const row = (img, a, b, btn) => `<div class="row">${img ? `<img src="${img}" alt="">` : ""}<div>${a}<small>${b}</small></div>${btn}</div>`;

const UI = {
  rent() { const free = level() < 3; win(`<h2>Оренда скутера</h2>${row(carPic("scoot"), V.scoot.n, free ? "Безкоштовно до 3 рівня" : "15 хвилин катання", "")}<p>Для скутера права не потрібні.</p><div class="acts">${S.scoot ? `<button class="b" data-a="callscoot">ПРИГНАТИ МІЙ СКУТЕР</button>` : `<button class="b" data-a="rentgo" ${!free && S.money < 5000 ? "disabled" : ""}>${free ? "ВЗЯТИ" : "ВЗЯТИ ЗА 5 000"}</button>`}</div>${!S.scoot && !free && S.money < 5000 ? `<p>Не вистачає ${uah(5000 - S.money)}.</p>` : ""}`); },
  pass() { if (S.pass) return docs("Паспорт у тебе вже є."); win(`<h2>Паспорт</h2><p>Без паспорта не пустять в автошколу. Як тебе звати в грі?</p><input id="nm" maxlength="14" autocomplete="off" aria-label="Ім'я" value="${esc(S.name)}"><div class="acts"><button class="b" data-a="passgo">ОТРИМАТИ</button></div>`); },
  pizza() { if (job) return win(`<h2>Піцерія</h2><p>Спочатку закінчи роботу, яку взяв.</p><div class="acts"><button class="b w" data-a="quit">КИНУТИ РОБОТУ</button></div>`); win(`<h2>Піцерія</h2><p>Відвези гарячу піцу. Чим далі їхати, тим більше платять. Встигнеш швидко, дадуть чайові.</p><p>Твій рівень ${level()}: плата +${(level() - 1) * 10}%.</p><div class="acts"><button class="b" data-a="pizzago">ВЗЯТИ ЗАМОВЛЕННЯ</button></div>`); },
  school() {
    if (!S.pass) return win(`<h2>Автошкола</h2><p>Потрібен паспорт. Його роблять у ЦНАПі.</p><div class="acts"><button class="b" data-a="way:pass">ПОКАЗАТИ ШЛЯХ</button></div>`);
    const c = (k, n, pr, id) => row(carPic(id), `${k}: ${n}`, S.lic[k] ? "Права є" : S.theory[k] ? "Знаки здано, лишилась їзда" : S.paid[k] ? "Оплачено" : uah(pr), S.lic[k] ? "" : `<button class="b" data-a="${S.paid[k] ? "learn" : "pay"}:${k}" ${!S.paid[k] && S.money < pr ? "disabled" : ""}>${S.paid[k] ? "ДАЛІ" : "ВЧИТИСЬ"}</button>`);
    win(`<h2>Автошкола</h2><p>Спочатку 5 питань про дорожні знаки, потім їзда.</p>${c("A", "мотоцикли", 3000, "exA")}${c("B", "легкові авто", 5000, "exB")}`);
  },
  salon() {
    let h = `<h2>Автосалон</h2><p>У тебе ${uah(S.money)}</p>`, t = "";
    for (const id in V) { const v = V[id]; if (!v.price) continue; if (v.t !== t) h += `<h3>${t = v.t}</h3>`; const own = S.cars.some(c => c.id === id); h += row(carPic(id), v.n, `${uah(v.price)}<br>до ${Math.round(v.max * 3.6)} км/год`, own ? "Твоє" : `<button class="b" data-a="look:${id}">ДИВИТИСЬ</button>`); }
    win(h);
  }
};
function look(id, c) {
  const v = V[id], cat = v.k === "moto" ? "A" : "B", no = !S.lic[cat] ? `Потрібні права категорії ${cat}.` : S.money < v.price ? `Не вистачає ${uah(v.price - S.money)}.` : "";
  win(`<h2>${v.n}</h2><img src="${carPic(id, c)}" alt="" class="car"><p>${uah(v.price)}. Швидкість до ${Math.round(v.max * 3.6)} км/год.${v.k === "car" && CLASS[v.t] > 1 ? ` У таксі платять у ${String(CLASS[v.t]).replace(".", ",")} раза більше.` : ""}</p><div>${COLORS.map((q, i) => `<button class="sw ${q === c ? "on" : ""}" style="background:${q}" data-a="look:${id}:${q}" aria-label="Колір ${i + 1}"></button>`).join("")}</div>${no ? `<p>${no}</p>` : ""}<div class="acts"><button class="b" data-a="buy:${id}:${c || ""}" ${no ? "disabled" : ""}>КУПИТИ</button><button class="b w" data-a="salon">НАЗАД</button></div>`);
}
function docs(msg) { win(`<h2>Документи</h2>${msg ? `<p>${msg}</p>` : ""}${S.pass ? `<div class="doc"><img src="${facePic(S.ch)}" alt=""><div>ПАСПОРТ<br>${esc(S.name)}<br>м. Київ</div></div>` : "<p>Паспорта ще немає.</p>"}${["A", "B"].filter(k => S.lic[k]).map(k => `<div class="doc y"><img src="${facePic(S.ch)}" alt=""><div>ПОСВІДЧЕННЯ ВОДІЯ<br>${esc(S.name)}<br>Категорія ${k}</div></div>`).join("") || "<p>Прав водія ще немає.</p>"}<div class="acts"><button class="b" data-a="close">ДОБРЕ</button></div>`); }
function menu() {
  let h = `<h2>Меню</h2><h3>Мій транспорт</h3>`;
  if (S.scoot) h += row(carPic("scoot"), V.scoot.n, S.scoot.free ? "Оренда безкоштовна" : `Лишилось ${Math.ceil(S.scoot.left / 60)} хв`, `<button class="b" data-a="callscoot">СЮДИ</button>`);
  S.cars.forEach((c, i) => h += row(carPic(c.id, c.c), V[c.id].n, `до ${Math.round(V[c.id].max * 3.6)} км/год`, `<button class="b" data-a="call:${i}">СЮДИ</button>`)); if (!S.scoot && !S.cars.length) h += "<p>Поки порожньо. Почни з оренди скутера.</p>";
  h += `<h3>Робота</h3><p>${job ? "Ти вже на роботі." : "Таксі: сядь у своє авто й вези пасажирів."}</p><div class="acts">${job ? `<button class="b w" data-a="quit">КИНУТИ РОБОТУ</button>` : `<button class="b" data-a="taxi" ${taxiCar() ? "" : "disabled"}>ПОЧАТИ ТАКСІ</button>`}</div>`;
  h += `<h3>Інше</h3><div class="acts"><button class="b w" data-a="map">КАРТА</button><button class="b w" data-a="docs">ДОКУМЕНТИ</button><button class="b w" data-a="set">НАЛАШТУВАННЯ</button></div><h3>Скоро в грі</h3><p>Львів, Одеса, Дніпро, Донецьк, банки, штрафи, камери та блокпости.</p>`; win(h);
}
function settings() { const s = S.set, b = (a, n) => `<button class="b w" data-a="${a}">${n}</button>`; win(`<h2>Налаштування</h2><div class="acts">${b("snd", "ЗВУК: " + (s.snd ? "Є" : "НЕМА"))}${b("shd", "ТІНІ: " + (s.shadow ? "Є" : "НЕМА"))}${b("px", "ПІКСЕЛІ: " + ({ 1.5: "ДРІБНІ", 2: "СЕРЕДНІ", 3: "ВЕЛИКІ" }[s.px] || "СЕРЕДНІ"))}</div><h3>Нова гра</h3><p>Усі гроші, права й машини зникнуть.</p><div class="acts">${b("wipe", "ПОЧАТИ СПОЧАТКУ")}</div>`); }

const SIGNS = [
  ["stop", "Зупинись і пропусти всіх", ["Їдь швидше", "Тут паркуються автобуси"], "STOP: треба зупинитись повністю."],
  ["yield", "Дай дорогу іншим", ["Ти їдеш першим", "Дорога закінчилась"], "Трикутник вершиною вниз: пропусти інших."],
  ["noentry", "В'їзд заборонено", ["Стоянка для авто", "Дорога для пішоходів"], "Червоний круг з білою смугою: сюди їхати не можна."],
  ["cross", "Пішохідний перехід", ["Тут гуляють тільки діти", "Зупинка трамвая"], "Тут пішоходи переходять дорогу. Пропусти їх."],
  ["s50", "Не швидше 50 км/год", ["До міста 50 кілометрів", "Не повільніше 50 км/год"], "Число в червоному колі: найбільша дозволена швидкість."],
  ["main", "Головна дорога", ["Небезпечний поворот", "Кінець міста"], "Жовтий ромб: ти на головній дорозі."],
  ["park", "Місце для стоянки", ["Поліція", "Поворот праворуч"], "Літера P: тут можна залишити авто."],
  ["kids", "Обережно, діти", ["Дитячий майданчик", "Бігати заборонено"], "Поруч школа або садок. Їдь повільно."]
];
function signPic(k) {
  return canvas(40, 40, g => {
    const poly = (p, c) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.fill(); }, circ = (r, c) => { g.fillStyle = c; g.beginPath(); g.arc(20, 20, r, 0, 7); g.fill(); }, txt = (t, y, c, f = "8px Px") => { g.fillStyle = c; g.font = f; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(t, 20.5, y); };
    const man = (x, y, c) => { g.fillStyle = c; g.fillRect(x + 1, y, 3, 3); g.fillRect(x, y + 4, 5, 5); g.fillRect(x - 2, y + 5, 2, 2); g.fillRect(x + 5, y + 5, 2, 2); g.fillRect(x - 1, y + 9, 2, 4); g.fillRect(x + 4, y + 9, 2, 4); };
    if (k === "stop") { const o = r => [0, 1, 2, 3, 4, 5, 6, 7].map(i => [20 + r * Math.cos((i + .5) * Math.PI / 4), 20 + r * Math.sin((i + .5) * Math.PI / 4)]); poly(o(20), "#fff"); poly(o(18), "#d8332a"); txt("STOP", 21, "#fff"); }
    if (k === "yield") { poly([[1, 4], [39, 4], [20, 38]], "#d8332a"); poly([[8, 8], [32, 8], [20, 30]], "#fff"); }
    if (k === "noentry") { circ(19, "#d8332a"); g.fillStyle = "#fff"; g.fillRect(8, 16, 24, 8); }
    if (k === "cross") { g.fillStyle = "#2f5fc0"; g.fillRect(2, 2, 36, 36); poly([[20, 5], [36, 34], [4, 34]], "#fff"); man(18, 14, "#10182c"); g.fillStyle = "#10182c"; for (let i = 0; i < 4; i++) g.fillRect(9 + i * 6, 29, 3, 4); }
    if (k === "s50") { circ(19, "#d8332a"); circ(14, "#fff"); txt("50", 21, "#10182c"); }
    if (k === "main") { poly([[20, 1], [39, 20], [20, 39], [1, 20]], "#fff"); poly([[20, 7], [33, 20], [20, 33], [7, 20]], "#ffc21a"); }
    if (k === "park") { g.fillStyle = "#2f5fc0"; g.fillRect(2, 2, 36, 36); txt("P", 23, "#fff", "24px Px"); }
    if (k === "kids") { poly([[20, 2], [39, 36], [1, 36]], "#d8332a"); poly([[20, 10], [32, 32], [8, 32]], "#fff"); man(13, 18, "#10182c"); man(22, 18, "#10182c"); }
  }).toDataURL();
}
let quiz;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function ask() { const q = quiz.q[quiz.i]; quiz.o = shuffle([q[1], ...q[2]]); win(`<h2>Знак ${quiz.i + 1} з 5</h2><img class="sign" src="${signPic(q[0])}" alt=""><p>Що означає цей знак?</p>${quiz.o.map((o, i) => `<button class="b w ans" data-a="ans:${i}">${o}</button>`).join("")}`); }
function answer(i) { const q = quiz.q[quiz.i], ok = quiz.o[i] === q[1]; if (ok) { quiz.ok++; snd.coin(); } else snd.bad(); quiz.i++; win(`<h2>${ok ? "Правильно!" : "Не зовсім"}</h2><img class="sign" src="${signPic(q[0])}" alt=""><p>${q[3]}</p><div class="acts"><button class="b" data-a="next">ДАЛІ</button></div>`); }
function nextQ() { if (quiz.i < 5) return ask(); if (quiz.ok >= 4) { S.theory[quiz.cat] = true; save(); snd.win(); win(`<h2>Знаки здано: ${quiz.ok} з 5</h2><p>Тепер їзда: 6 позначок за 90 секунд.</p><div class="acts"><button class="b" data-a="drive:${quiz.cat}">ЗА КЕРМО</button></div>`); } else win(`<h2>Поки ${quiz.ok} з 5</h2><p>Треба хоча б 4. Тепер ти вже знаєш більше знаків.</p><div class="acts"><button class="b" data-a="learn:${quiz.cat}">ЩЕ РАЗ</button></div>`); }

function drawMap(g, w, x0, z0, scale, big) {
  const X = x => (x - x0) * scale + w / 2, Z = z => (z - z0) * scale + w / 2, R = (x, z, a, b, c) => { g.fillStyle = c; g.fillRect(Math.round(X(x - a / 2)), Math.round(Z(z - b / 2)), Math.ceil(a * scale), Math.ceil(b * scale)); };
  g.fillStyle = "#79b356"; g.fillRect(0, 0, w, w); R(E + 47, 0, 66, 900, "#3f8fd0"); R(0, 0, E * 2 + 14, E * 2 + 14, "#5a5f6b");
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) R(cen(i), cen(j), 48, 48, "#d3cdbb"); for (const [x, z] of parks) R(x, z, 46, 46, "#6fb04c"); for (const b of boxes) R((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, b.x1 - b.x0, b.z1 - b.z0, "#a39b86");
  const s = big ? 9 : 5, dot = (x, z, c, q = s) => { const px = clamp(Math.round(X(x)), 4, w - 4), pz = clamp(Math.round(Z(z)), 4, w - 4); g.fillStyle = "#10182c"; g.fillRect(px - q / 2 - 1, pz - q / 2 - 1, q + 2, q + 2); g.fillStyle = c; g.fillRect(px - q / 2, pz - q / 2, q, q); };
  for (const k in poi) if (big || (Math.abs(X(poi[k].x) - w / 2) < w / 2 && Math.abs(Z(poi[k].z) - w / 2) < w / 2)) dot(poi[k].x, poi[k].z, poi[k].c); for (const o of [mine, rental]) if (o && o !== P.veh) dot(o.x, o.z, "#fff", 3);
  const t = goal(); if (t.x !== undefined) dot(t.x, t.z, "#ff5a4a", s);
  g.save(); g.translate(X(P.x), Z(P.z)); g.rotate(-P.h); g.fillStyle = "#10182c"; g.beginPath(); g.moveTo(0, s + 1); g.lineTo(-s + .5, -s); g.lineTo(s - .5, -s); g.fill(); g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(0, s - 1.5); g.lineTo(-s + 2, -s + 1.2); g.lineTo(s - 2, -s + 1.2); g.fill(); g.restore();
}
function map() {
  win(`<h2>Карта Києва</h2><canvas id="big" width="210" height="210"></canvas><p style="margin-top:12px">Вибери, куди їхати:</p><div class="acts">${Object.keys(poi).map(k => `<button class="b w" data-a="way:${k}"><span style="color:${poi[k].c}">■</span> ${poi[k].n}</button>`).join("")}${way ? `<button class="b" data-a="noway">ПРИБРАТИ ЦІЛЬ</button>` : ""}</div>`);
  drawMap($("big").getContext("2d"), 210, 15, 0, 210 / 530, true);
}
const DO = {
  close: closeWin, menu, map, docs: () => docs(), set: settings, salon: () => UI.salon(), next: nextQ,
  rentgo() { const free = level() < 3; if (!free) { if (S.money < 5000) return; S.money -= 5000; } S.scoot = free ? { free: true } : { left: 900 }; S.rented = true; DO.callscoot(); save(); },
  callscoot() { if (exam) return toast("Спочатку закінчи іспит."); closeWin(); if (P.veh) leave(); drop(rental); rental = makeVehicle("scoot"); place(rental, roadSpot(P.x, P.z)); toast("Скутер стоїть на дорозі поруч."); snd.tap(); },
  call(i) { if (exam) return toast("Спочатку закінчи іспит."); const c = S.cars[i]; closeWin(); if (P.veh) leave(); drop(mine); mine = makeVehicle(c.id, c.c); place(mine, roadSpot(P.x, P.z)); toast(`${V[c.id].n} чекає на дорозі поруч.`); snd.tap(); },
  passgo() { const n = $("nm").value.trim(); if (!n) { $("nm").focus(); return; } S.name = n; S.pass = true; snd.win(); save(); docs("Паспорт готовий!"); },
  pizzago() { closeWin(); takePizza(); }, taxi() { closeWin(); takeTaxi(); }, quit() { endJob(); closeWin(); toast("Роботу скасовано."); },
  pay(k) { const p = k === "A" ? 3000 : 5000; if (S.money < p || S.paid[k]) return; S.money -= p; S.paid[k] = true; save(); DO.learn(k); },
  learn(k) { if (S.theory[k]) return win(`<h2>Іспит з їзди</h2><p>6 позначок за 90 секунд.</p><div class="acts"><button class="b" data-a="drive:${k}">ЗА КЕРМО</button></div>`); quiz = { cat: k, q: shuffle(SIGNS).slice(0, 5), i: 0, ok: 0 }; ask(); },
  drive: startDrive, ans: i => answer(+i), look,
  buy(id, c) { const v = V[id]; if (S.money < v.price || !S.lic[v.k === "moto" ? "A" : "B"] || S.cars.some(q => q.id === id)) return; S.money -= v.price; S.cars.push({ id, c: c || v.c }); snd.win(); save(); DO.call(S.cars.length - 1); toast(`Вітаю! ${v.n} твій!<br>Він на дорозі поруч.`, 4000); },
  way(k) { way = poi[k]; closeWin(); }, noway() { way = null; closeWin(); },
  snd() { S.set.snd = !S.set.snd; save(); settings(); }, shd() { S.set.shadow = !S.set.shadow; applySet(); save(); settings(); }, px() { S.set.px = { 1.5: 2, 2: 3, 3: 1.5 }[S.set.px] || 2; applySet(); save(); settings(); },
  wipe() { win(`<h2>Точно спочатку?</h2><p>Це не можна повернути.</p><div class="acts"><button class="b w" data-a="wipego">ТАК, СТЕРТИ</button><button class="b" data-a="close">НІ, ГРАТИ ДАЛІ</button></div>`); },
  wipego() { clearInterval(saver); started = false; localStorage.removeItem(KEY); location.reload(); }
};
$("modal").addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled) return; const [a, ...r] = b.dataset.a.split(":"); DO[a](...r); });

/* ---------- керування ---------- */
function resetInput() { inp.x = inp.y = 0; inp.gas = inp.brk = false; for (const k in keys) keys[k] = false; $("joy").firstElementChild.style.transform = ""; }
{
  const j = $("joy"), k = j.firstElementChild; let id = null;
  const mv = e => { const r = j.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / 44, y = -(e.clientY - r.top - r.height / 2) / 44; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } inp.x = Math.abs(x) < .12 ? 0 : x; inp.y = y; k.style.transform = `translate(${x * 40}px,${-y * 40}px)`; };
  j.addEventListener("pointerdown", e => { id = e.pointerId; j.setPointerCapture(id); mv(e); }); j.addEventListener("pointermove", e => { if (e.pointerId === id) mv(e); });
  for (const n of ["pointerup", "pointercancel"]) j.addEventListener(n, e => { if (e.pointerId !== id) return; id = null; inp.x = inp.y = 0; k.style.transform = ""; });
  for (const [b, p] of [["gas", "gas"], ["brk", "brk"]]) { $(b).addEventListener("pointerdown", e => { inp[p] = true; $(b).setPointerCapture(e.pointerId); }); for (const n of ["pointerup", "pointercancel"]) $(b).addEventListener(n, () => { inp[p] = false; }); }
  let cid = null, lx, ly; const c = $("c");
  c.addEventListener("pointerdown", e => { cid = e.pointerId; lx = e.clientX; ly = e.clientY; c.setPointerCapture(cid); });
  c.addEventListener("pointermove", e => { if (e.pointerId !== cid) return; camYaw -= (e.clientX - lx) * .007; camPitch = clamp(camPitch + (e.clientY - ly) * .004, .08, 1.1); lx = e.clientX; ly = e.clientY; dragT = 2; });
  for (const n of ["pointerup", "pointercancel"]) c.addEventListener(n, () => { cid = null; });
  const KM = { KeyW: "up", ArrowUp: "up", KeyS: "dn", ArrowDown: "dn", KeyA: "lt", ArrowLeft: "lt", KeyD: "rt", ArrowRight: "rt" };
  addEventListener("keydown", e => { if (!started) return; if (e.code === "Escape" && paused) return closeWin(); if (paused || e.target.tagName === "INPUT") return; if (KM[e.code]) { keys[KM[e.code]] = true; e.preventDefault(); } if (e.repeat) return; if (e.code === "KeyE") $("act").click(); if (e.code === "KeyF") $("ent").click(); if (e.code === "KeyH") snd.horn(); if (e.code === "KeyM") map(); });
  addEventListener("keyup", e => { if (KM[e.code]) keys[KM[e.code]] = false; }); addEventListener("blur", resetInput); addEventListener("contextmenu", e => e.preventDefault());
}
let actFn = null, entFn = null; $("act").onclick = () => actFn && actFn(); $("ent").onclick = () => entFn && entFn(); $("horn").onclick = () => snd.horn(); $("menu").onclick = menu; $("mm").onclick = map;
function hudMode() { const v = P.veh; $("ped").classList.toggle("hide", !v); $("horn").classList.toggle("hide", !v); $("spd").classList.toggle("hide", !v); $("side").classList.toggle("solo", !v); }
let hudT = 0;
const put = (el, h) => { if (el.__h !== h) { el.__h = h; el.innerHTML = h; } };
function hud(dt) {
  if ((hudT -= dt) > 0) return; hudT = .1; const l = level(), g = goal();
  put($("money"), uah(S.money)); put($("lvl"), "Рівень " + l); $("xp").firstElementChild.style.width = (S.xp - need(l)) / (need(l + 1) - need(l)) * 100 + "%";
  put($("goal"), g.t + (g.x !== undefined ? ` <b>${Math.round(dist(P, g))} м</b>` : "")); if (P.veh) put($("spd"), Math.abs(Math.round(P.v * 3.6)) + " км/год");
  beam.visible = g.x !== undefined && dist(P, g) > 4; if (beam.visible) beam.position.set(g.x, 0, g.z); for (const k in poi) if (poi[k].m) poi[k].m.visible = !beam.visible || g.x !== poi[k].x || g.z !== poi[k].z; if (way && dist(P, way) < 9) { toast(`Ти на місці: ${way.n}`); way = null; }
  drawMap($("mm").getContext("2d"), 52, P.x, P.z, .28);
  // що можна зробити поруч
  actFn = null; if (!exam && Math.abs(P.v) < 7) for (const k in poi) if (!poi[k].look && dist(P, poi[k]) < 5.5) { actFn = () => { snd.tap(); UI[k](); }; put($("act"), poi[k].n); }
  $("act").classList.toggle("hide", !actFn);
  entFn = null; let n = "";
  if (P.veh) { if (Math.abs(P.v) < 3) { entFn = leave; n = "ВИЙТИ"; } } else { const v = [mine, rental].filter(q => q && dist(q, P) < 4).sort((a, b) => dist(a, P) - dist(b, P))[0]; if (v) { n = "СІСТИ"; entFn = () => { const c = V[v.id].k === "car" ? "B" : "A"; if (v !== rental && !S.lic[c]) return toast(`Потрібні права ${c}.`); snd.tap(); enter(v); }; } }
  $("ent").classList.toggle("hide", !entFn); put($("ent"), n);
}

/* ---------- картинка ---------- */
const cam = new T.PerspectiveCamera(60, 1, .3, 420); let R;
try { R = new T.WebGLRenderer({ canvas: $("c"), antialias: false }); } catch (e) { $("ld").textContent = "Цей браузер не вміє показувати 3D. Спробуй Chrome."; return; }
R.shadowMap.type = T.BasicShadowMap;
let bump = 0;
function size() { const w = innerWidth, h = innerHeight, p = S.set.px + bump; R.setPixelRatio(1); R.setSize(Math.ceil(w / p), Math.ceil(h / p), false); cam.aspect = w / h; cam.fov = w < h ? 72 : 56; cam.updateProjectionMatrix(); }
function applySet() { R.shadowMap.enabled = sun.castShadow = S.set.shadow; for (const k in M) M[k].needsUpdate = true; bump = 0; size(); }
addEventListener("resize", size); applySet();
const cp = { x: 0, y: 0, z: 0 };
function camera(dt) {
  const v = P.veh; dragT -= dt; if (v && dragT <= 0 && Math.abs(v.v) > .5) camYaw += angle(v.h - camYaw) * Math.min(1, dt * 3.2);
  let d = v ? v.k === "car" ? 8.5 : 6.5 : 5.2; const ty = v ? 1.5 : 1.7, s = Math.sin(camYaw), c = Math.cos(camYaw), cs = Math.cos(camPitch), sn = Math.sin(camPitch);
  for (let q = 1; q <= d; q += .4) { const x = P.x - s * cs * q, y = ty + sn * q, z = P.z - c * cs * q; if (boxes.some(b => y < b.h && x > b.x0 - .3 && x < b.x1 + .3 && z > b.z0 - .3 && z < b.z1 + .3)) { d = Math.max(1.2, q - .5); break; } }
  cp.d = cp.d === undefined ? d : d < cp.d ? d : cp.d + (d - cp.d) * Math.min(1, dt * 4);
  cam.position.set(P.x - s * cs * cp.d, ty + sn * cp.d + .3, P.z - c * cs * cp.d); cam.lookAt(P.x, ty, P.z);
}
let last = 0, time = 0, slow = 0, frames = 0, ft = 0;
function step(dt) {
  if (P.veh) drive(P.veh, dt); else walk(dt);
  drivers(dt); people(dt); jobs(dt); examStep(dt);
  if (S.scoot && !S.scoot.free && (S.scoot.left -= dt) <= 0) { S.scoot = null; drop(rental); rental = null; toast("Час оренди скутера закінчився."); save(); }
  camera(dt); hud(dt);
}
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (t - last) / 1000 || 0), real = t - last; last = t; if (document.hidden) return; time += dt;
  if (started && !paused) { step(dt); if (real < 1000) { ft += real; frames++; } if (frames === 120) { if (ft / 120 > 45) { if (S.set.shadow && slow++ === 0) { R.shadowMap.enabled = sun.castShadow = false; for (const k in M) M[k].needsUpdate = true; } else if (bump < 1) { bump = 1; size(); } } frames = ft = 0; } }
  else if (!started) { const a = time * .12; cam.position.set(cen(3) + Math.sin(a) * 30, 13, cen(3) + 4 + Math.cos(a) * 30); cam.lookAt(cen(3), 9, cen(3) - 4); drivers(dt); people(dt); }
  for (const k in poi) if (poi[k].m) { poi[k].m.userData.a.visible = dist(P, poi[k]) > 6; poi[k].m.userData.a.position.y = 2.6 + Math.sin(time * 4) * .3; poi[k].m.userData.a.rotation.y = time; } beam.userData.a.position.y = 3.4 + Math.sin(time * 5) * .4;
  clouds.position.x = (time * 1.5) % 200 - 100; sun.target.position.set(P.x, 0, P.z); sun.position.set(P.x + 50, 90, P.z + 40);
  if (eng) { const v = P.veh; engG.gain.value = v && !paused && S.set.snd && !document.hidden ? .012 : 0; if (v) eng.frequency.value = 45 + Math.abs(v.v) * (v.k === "car" ? 5 : 8); }
  R.render(scene, cam);
}

/* ---------- старт ---------- */
setPerson(S.ch); P.mesh.position.set(P.x, .06, P.z); beam.visible = false;
const was = !!saved && saved.v === 1;
$("ld").textContent = was ? "З поверненням! Можна змінити героя." : "Вибери, ким будеш грати";
$("chs").innerHTML = CH.map((c, i) => `<button data-i="${i}" class="${i === S.ch ? "on" : ""}" aria-label="${c.n}"><img src="${bodyPic(i)}" alt=""></button>`).join("");
$("chs").onclick = e => { const b = e.target.closest("[data-i]"); if (!b) return; S.ch = +b.dataset.i; for (const q of $("chs").children) q.classList.toggle("on", q === b); setPerson(S.ch); P.mesh.position.set(P.x, .06, P.z); };
$("go").textContent = was ? "ПРОДОВЖИТИ" : "ГРАТИ"; $("go").classList.remove("hide");
let saver;
$("go").onclick = () => { audio(); push(P, .4); $("start").classList.add("hide"); $("hud").classList.remove("hide"); started = true; paused = false; hudMode(); hud(9); save(); saver = setInterval(save, 5000); if (!was) toast("Привіт у Києві!<br>Попереду магазин «Скутери». Йди до червоного стовпа.", 5000); };
addEventListener("pagehide", () => { if (started) save(); });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
requestAnimationFrame(frame);
// Для перевірок у браузері (scripts/check.mjs).
window.uam = { S, P, inp, poi, step, goal, TRACK, get job() { return job; }, get exam() { return exam; }, get mine() { return mine; }, get rental() { return rental; }, traffic, pause: v => { paused = v; } };
})();
