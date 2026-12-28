// UA mobile, пробна версія: один гравець, піксельний Київ.
// Софіївська Борщагівка: 3 на 3 квартали на захід від Києва, до неї веде одна дорога.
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
  cars: [], scoot: null, rented: false, bank: 0, fines: [], t: 0, del: 0, taxi: 0, x: -30, z: -8, set: { snd: true, px: 1, shadow: true } });
let saved = null;
try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* пошкоджене збереження: починаємо нову гру */ }
let S = fresh();
if (saved && saved.v === 1) { for (const k in S) if (k in saved) S[k] = ["lic", "paid", "theory", "set"].includes(k) ? { ...S[k], ...saved[k] } : saved[k]; }
const save = () => { S.x = P.x; S.z = P.z; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* приватний режим: граємо без збереження */ } };
const need = l => (l - 1) * (l + 2) / 2;
const level = () => { let l = 1; while (S.xp >= need(l + 1)) l++; return l; };

// Гроші: спершу готівка, решта з рахунку в банку.
const rich = () => S.money + S.bank, spend = n => { const c = Math.min(S.money, n); S.money -= c; S.bank -= n - c; };
// Штрафи як у справжніх правилах: понад 20 км/год зайвих 340 грн, понад 50 км/год 1 700 грн. Хто платить швидко, платить половину.
const LIMIT = 50, HURRY = 600, due = f => S.t - f.t < HURRY ? f.sum / 2 : f.sum, owed = () => S.fines.reduce((a, f) => a + due(f), 0);

/* ---------- форми ---------- */
const SPH = new T.SphereGeometry(1, 12, 8), DOME = new T.SphereGeometry(1, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2), ICO = new T.IcosahedronGeometry(1, 1);
const CYL = new T.CylinderGeometry(1, 1, 1, 12), CYLX = CYL.clone().rotateZ(Math.PI / 2), CYLZ = CYL.clone().rotateX(Math.PI / 2);
const HIP = new T.CylinderGeometry(.3, Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4).toNonIndexed(); HIP.computeVertexNormals();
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
  // Будь-яка форма з three.js: центр x,y,z і розтяг по осях.
  add(G, c, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
    const C = col(c), p = G.attributes.position, n = G.attributes.normal, base = this.p.length / 3, { s, k, o } = this;
    for (let i = 0; i < p.count; i++) {
      const px = p.getX(i) * sx + x, py = p.getY(i) * sy + y, pz = p.getZ(i) * sz + z; let a = n.getX(i) / sx, b = n.getY(i) / sy, d = n.getZ(i) / sz; const l = Math.hypot(a, b, d) || 1; a /= l; b /= l; d /= l;
      this.p.push(px * k + pz * s + o[0], py + o[1], -px * s + pz * k + o[2]); this.n.push(a * k + d * s, b, -a * s + d * k); this.c.push(C[0], C[1], C[2]); this.u.push((px + pz) / 2, py / 2);
    }
    if (G.index) for (let i = 0; i < G.index.count; i++) this.i.push(base + G.index.getX(i)); else for (let i = 0; i < p.count; i++) this.i.push(base + i);
    return this;
  }
  ball(x, y, z, a, b, c, color) { return this.add(SPH, color, x, y, z, a, b, c); }
  cyl(x, y, z, h, r1, r2, color, flat = 1, seg = 12) { return this.add(new T.CylinderGeometry(r2, r1, h, seg), color, x, y + h / 2, z, 1, 1, flat); } // r1 низ, r2 верх
  hip(x, y, z, w, h, d, color) { return this.add(HIP, color, x, y + h / 2, z, w, h, d); }
  // Силует збоку [z, y], витягнутий на ширину w; warp звужує його зверху чи спереду.
  side(pts, w, color, bev = 0, x = 0, warp = null) {
    const G = new T.ExtrudeGeometry(new T.Shape(pts.map(([a, b]) => ({ x: a, y: b }))), { depth: w - 2 * bev, steps: 1, curveSegments: 1, bevelEnabled: bev > 0, bevelSize: bev, bevelOffset: -bev, bevelThickness: bev, bevelSegments: 1 }), q = G.attributes.position;
    for (let i = 0; i < q.count; i++) { const a = [w / 2 - bev - q.getZ(i) + x, q.getY(i), q.getX(i)]; if (warp) a[0] *= warp(a[1], a[2]); q.setXYZ(i, ...a); }
    G.computeVertexNormals(); this.add(G, color); G.dispose(); return this;
  }
  mesh(mat, shadow = true) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(this.u, 2)); g.setIndex(this.i);
    const m = new T.Mesh(g, mat); m.castShadow = shadow; m.receiveShadow = true; return m;
  }
}
// Місто ріжемо на клітинки 90 на 90 м, щоб не малювати те, чого не видно.
function chunks(b, mat) {
  const cells = {}, map = {}, g = new T.Group();
  for (let t = 0; t < b.i.length; t += 3) {
    const f = b.i[t] * 3, key = Math.floor(b.p[f] / 90) + "," + Math.floor(b.p[f + 2] / 90), q = cells[key] || (map[key] = new Map(), cells[key] = new Batch());
    for (let e = 0; e < 3; e++) { const v = b.i[t + e]; let n = map[key].get(v); if (n === undefined) { n = q.p.length / 3; map[key].set(v, n); for (const [k, w] of [["p", 3], ["n", 3], ["c", 3], ["u", 2]]) for (let j = 0; j < w; j++) q[k].push(b[k][v * w + j]); } q.i.push(n); }
  }
  for (const k in cells) g.add(cells[k].mesh(mat)); return g;
}
const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return c; };
const tex = (w, h, draw) => { const t = new T.CanvasTexture(canvas(w, h, draw)); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; return t; };
const noise = (g, w, h, amt) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = 255 - Math.floor(sr() * amt); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 1, 1); } };
const M = {
  flat: new T.MeshLambertMaterial({ vertexColors: true }),
  rough: new T.MeshLambertMaterial({ vertexColors: true, map: tex(16, 16, g => noise(g, 16, 16, 34)) }),
  // Вікно квартири: рама, скло з відблиском, підвіконня.
  win: new T.MeshLambertMaterial({ vertexColors: true, map: tex(32, 32, g => { noise(g, 32, 32, 12); g.fillStyle = "#c9c9c9"; g.fillRect(0, 31, 32, 1); g.fillStyle = "#fff"; g.fillRect(8, 6, 16, 20); g.fillStyle = "#35607f"; g.fillRect(10, 8, 12, 16); g.fillStyle = "#6ea6c8"; g.fillRect(10, 8, 12, 5); g.fillStyle = "#a9d4ea"; for (let i = 0; i < 5; i++) g.fillRect(11 + i, 21 - i * 2, 1, 2); g.fillStyle = "#e9e2cf"; g.fillRect(10, 8, 2, 12); g.fillRect(20, 8, 2, 12); g.fillStyle = "#fff"; g.fillRect(16, 8, 1, 16); g.fillRect(10, 13, 12, 1); g.fillStyle = "#8f8f8f"; g.fillRect(7, 26, 18, 1); }) }),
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
  if (coat) { b.cyl(0, .6, 0, .84, .25, .185, o.top, .68); b.box(0, .66, .15, .02, .7, .03, "#0f1016"); for (let i = 0; i < 3; i++) b.ball(.05, .95 + i * .15, .145, .016, .016, .012, "#9a9caa"); b.cyl(0, 1.4, 0, .1, .13, .085, o.top, .8); }
  else b.cyl(0, .86, 0, .58, .165, .2, o.top, .64);
  b.ball(0, 1.41, 0, .235, .1, .13, o.top);
  if (o.shirt) { b.box(0, .88, .112, .15, .56, .03, "#ffffff"); for (let i = 0; i < 5; i++) b.box(0, .92 + i * .11, .118, .15, .045, .03, "#3f7fd6"); for (const s of [-1, 1]) b.box(s * .09, .88, .118, .03, .54, .04, "#3a3d48"); }
  if (o.stripes) for (let i = 0; i < 3; i++) b.box(0, 1.15 + i * .07, .113, .2, .03, .03, o.stripes);
  b.cyl(0, 1.44, 0, .12, .06, .06, o.skin); b.ball(0, 1.665, 0, .145, .18, .158, o.skin); b.ball(0, 1.65, .16, .02, .028, .02, o.skin);
  for (const s of [-1, 1]) { b.ball(s * .056, 1.685, .137, .036, .028, .02, "#ffffff"); b.ball(s * .054, 1.685, .15, .019, .024, .012, o.eye); b.box(s * .056, 1.725, .14, .066, .014, .02, o.hair); }
  b.box(0, 1.575, .137, .06, .013, .02, "#b5544a");
  b.ball(0, 1.715, -.032, .16, .165, .162, o.hair);
  if (coat) { b.ball(0, 1.55, -.09, .165, .26, .095, o.hair); for (const s of [-1, 1]) b.ball(s * .135, 1.56, -.01, .04, .2, .075, o.hair); }
  if (o.cap) { b.add(DOME, o.cap, 0, 1.735, -.015, .175, .155, .182); b.ball(0, 1.742, .19, .125, .016, .11, o.cap); }
  g.add(b.mesh(M.flat));
  const limb = (x, y, h, r1, r2, c, foot) => { const q = new Batch(); q.at(0, -h, 0); q.cyl(0, 0, 0, h, r2, r1, c); q.ball(0, h, 0, r1, r1, r1, c); if (foot) q.ball(0, -.03, .045, .075, .062, .14, foot); else q.ball(0, -.03, 0, .05, .065, .05, o.skin); const m = q.mesh(M.flat); m.position.set(x, y, 0); g.add(m); return m; };
  g.userData = { la: limb(-.25, 1.4, .52, .072, .055, o.top), ra: limb(.25, 1.4, .52, .072, .055, o.top), ll: limb(-.095, .88, .8, .1, .07, o.leg, o.shoe), rl: limb(.095, .88, .8, .1, .07, o.leg, o.shoe), ph: 0 };
  return g;
}
function pose(m, v, dt, sit) {
  const u = m.userData;
  if (sit) { u.ll.rotation.x = u.rl.rotation.x = -1.35; u.la.rotation.x = u.ra.rotation.x = -.95; u.la.rotation.z = -.3; u.ra.rotation.z = .3; return; }
  u.la.rotation.z = u.ra.rotation.z = 0;
  u.ph += v * dt * 2.6; const a = v > .2 ? Math.sin(u.ph) * Math.min(.9, .25 + v * .12) : 0;
  u.ll.rotation.x = a; u.rl.rotation.x = -a; u.la.rotation.x = -a; u.ra.rotation.x = a;
}

/* ---------- транспорт ---------- */
// Кузови, метри: L довжина, hood/deck/top висоти капота, багажника й даху, nose передок,
// уздовж авто (перед додатний): cowl низ лобового скла, rf/rr дах, rg низ заднього скла.
const SIL = {
  zaz: { L: 3.75, hood: .82, deck: .86, top: 1.4, cowl: .75, rf: .3, rr: -.72, rg: -1.2, nose: .7 },
  sedan: { L: 4.15, hood: .88, deck: .92, top: 1.44, cowl: .78, rf: .22, rr: -.88, rg: -1.3, nose: .82 },
  sport: { L: 4.5, hood: .85, deck: .97, top: 1.42, cowl: 1.02, rf: .15, rr: -.95, rg: -1.65, nose: .66 },
  hatch: { L: 4, hood: .84, deck: .95, top: 1.4, cowl: .85, rf: .2, rr: -1.3, rg: -1.85, nose: .72 },
  brick: { L: 4.8, hood: .94, deck: .97, top: 1.46, cowl: .78, rf: .38, rr: -1, rg: -1.45, nose: .9 },
  wagon: { L: 4.65, hood: .87, deck: .98, top: 1.5, cowl: 1.05, rf: .2, rr: -1.7, rg: -2.2, nose: .7 },
  long: { L: 4.85, hood: .87, deck: .99, top: 1.46, cowl: 1.1, rf: .2, rr: -1, rg: -1.8, nose: .68 }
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
  e90: { n: "BMW 3 серія E90", k: "car", t: "Середній клас", sil: "sport", w: 1.8, max: 38, acc: 9, price: 180000, c: "#23262f", kidney: 1 },
  v60: { n: "Volvo V60", k: "car", t: "Преміум", sil: "wagon", w: 1.85, max: 40, acc: 9.5, price: 380000, c: "#2d4d78" },
  a6: { n: "Audi A6", k: "car", t: "Преміум", sil: "long", w: 1.85, max: 42, acc: 10.5, price: 450000, c: "#e8ebef" },
  police: { n: "Поліція", k: "car", sil: "long", w: 1.85, c: "#f7f7f2", police: 1 },
  eclass: { n: "Mercedes E-Class", k: "car", t: "Преміум", sil: "long", w: 1.88, max: 43, acc: 11, price: 650000, c: "#17181f", chrome: 1 }
};
const CLASS = { "Економ": 1, "Середній клас": 1.8, "Преміум": 3 }, COLORS = ["#f7f7f2", "#23262f", "#b8322a", "#2f5fc0", "#3b7d4a", "#e8b52c"];
const wheel = (b, x, z, r, w = .2) => { b.add(CYLX, "#1c1d22", x, r, z, w, r, r); b.add(CYLX, "#b9bec6", x, r, z, w + .03, r * .56, r * .56); b.add(CYLX, "#6f757f", x, r, z, w + .05, r * .18, r * .18); };
function buildVehicle(b, id, color) {
  const v = V[id], c = color || v.c;
  if (v.k === "scooter") {
    wheel(b, 0, .66, .25, .11); wheel(b, 0, -.6, .25, .11);
    b.box(0, .28, .05, .34, .08, .7, "#33353d"); b.side([[.34, .3], [.46, .28], [.63, .98], [.55, 1.02]], .42, c, .03);
    b.ball(0, .42, .67, .1, .14, .27, c); b.ball(0, .52, -.5, .23, .25, .46, c); b.ball(0, .79, -.36, .16, .07, .38, "#22242c"); b.box(0, .5, -.95, .16, .09, .05, "#e2483d");
    b.ball(0, 1.03, .54, .12, .12, .12, c); b.add(CYLX, "#8d939c", 0, 1.1, .5, .6, .02, .02); for (const s of [-1, 1]) { b.add(CYLX, "#22242c", s * .3, 1.1, .48, .13, .03, .03); b.ball(s * .27, 1.26, .53, .05, .05, .02, "#c8ccd2"); }
    b.ball(0, 1.03, .64, .075, .075, .04, "#fff3a8"); b.add(CYLZ, "#c8ccd2", .19, .3, -.62, .05, .05, .4);
  } else if (v.k === "moto") {
    wheel(b, 0, .74, .33, .12); wheel(b, 0, -.68, .33, .15);
    b.ball(0, .5, .02, .17, .2, .28, "#8d939c"); for (let i = 0; i < 3; i++) b.box(0, .5 + i * .07, .08, .3, .03, .3, "#5b606b"); b.ball(0, .86, .2, .17, .15, .34, c); b.ball(0, .83, -.42, .15, .07, .42, "#22242c"); b.ball(0, .72, -.86, .11, .09, .26, c); b.ball(0, .64, .74, .09, .1, .28, c);
    for (const s of [-1, 1]) b.side([[.7, .32], [.76, .32], [.54, 1.08], [.48, 1.08]], .04, "#c8ccd2", 0, s * .09);
    b.add(CYLX, "#33353d", 0, 1.1, .46, .72, .022, .022); for (const s of [-1, 1]) b.add(CYLX, "#22242c", s * .32, 1.1, .45, .13, .032, .032); b.ball(0, .95, .66, .11, .11, .08, "#c8ccd2"); b.ball(0, .95, .72, .09, .09, .04, "#fff3a8");
    b.add(CYLZ, "#c8ccd2", .17, .34, -.5, .055, .055, .8); b.box(0, .73, -1.1, .14, .07, .05, "#e2483d");
  } else {
    const q = SIL[v.sil], { L, hood, deck, top, cowl, rf, rr, rg, nose } = q, w = v.w, F = L / 2, y0 = .26;
    const plan = (y, z) => 1 - .1 * Math.pow(Math.abs(z) / F, 6), slim = y => 1 - .2 * clamp((y - deck) / (top - deck), 0, 1.2);
    b.side([[-F + .06, y0], [-F, .5], [-F + .03, deck - .06], [-F + .14, deck], [rg, deck + .02], [cowl, hood + .07], [F - .3, (hood + nose) / 2 + .03], [F - .05, nose], [F, .5], [F - .08, y0]], w, c, .05, 0, plan);
    b.side([[rg + .04, deck - .04], [rr, top - .05], [rf, top - .05], [cowl - .03, hood]], w - .1, "#2b475c", .02, 0, slim); // скло
    b.side([[rr - .05, top - .06], [rr + .12, top], [rf - .15, top + .01], [rf + .04, top - .06]], w - .08, c, .02, 0, slim);
    const mid = (rf + rr) / 2; for (const s of [-1, 1]) {
      const X = s * (w / 2 - .06), pil = (a, y, d, e) => b.side([[a, y], [d, top - .04], [d - e, top - .04], [a - e, y]], .05, c, 0, X, slim);
      pil(cowl, hood, rf + .03, .08); pil(mid + .05, deck - .05, mid + .05, .1); pil(rg + .28, deck - .05, rr + .16, .26); if (v.sil === "wagon" || v.sil === "long" || v.sil === "sport") pil(rr + .2, deck - .05, rr + .24, .07);
      for (const z of [mid + .02, cowl - .12]) b.box(s * w / 2, .42, z, .012, deck - .5, .02, "#22242c"); b.box(s * w / 2, deck - .16, mid + .18, .03, .03, .14, "#c8ccd2"); b.box(s * (w / 2 - .01), .38, 0, .03, .06, L * .42, v.chrome ? "#c8ccd2" : "#22242c");
      for (const z of [-L * .3, L * .315]) { b.add(CYLX, "#15161a", s * (w / 2 - .1), .33, z, .21, .37, .37); wheel(b, s * (w / 2 - .09), z, .31); }
      b.ball(s * (w / 2 + .08), hood + .16, cowl - .22, .09, .07, .06, c);
      const lx = s * (w / 2 - .3), ly = Math.min(nose - .1, .68);
      if (v.round) { b.add(CYLZ, "#c8ccd2", lx, ly, F - .03, .13, .13, .1); b.add(CYLZ, "#fff3c4", lx, ly, F, .1, .1, .1); } else if (v.sil === "sedan" || v.sil === "hatch") b.box(lx, ly - .08, F - .04, .34, .16, .08, "#fff3c4"); else b.ball(lx, ly, F - .1, .24, .08, .12, "#fff3c4");
      if (v.sil === "wagon") b.box(s * (w / 2 - .16), .62, -F + .03, .16, .5, .08, "#d8332a"); else b.box(s * (w / 2 - .3), deck - .3, -F + .01, .36, .17, .06, "#d8332a");
    }
    for (const s of [-1, 1]) { b.side(s > 0 ? [[F - .1, .34], [F + .05, .36], [F + .05, .47], [F - .1, .49]] : [[-F - .05, .36], [-F + .1, .34], [-F + .1, .49], [-F - .05, .47]], w * .94, v.chrome ? "#c8ccd2" : v.t === "Економ" || v.learn ? "#33353d" : c, .02); b.box(0, .37, s * (F + .055), .5, .11, .02, "#ffffff"); }
    if (v.kidney) for (const s of [-1, 1]) b.ball(s * .12, nose - .14, F - .02, .1, .08, .05, "#22242c"); else if (v.sil !== "zaz") b.box(0, Math.min(nose - .2, .6), F - .02, w - 1.05, .14, .05, v.chrome ? "#8d939c" : "#22242c");
    if (v.spoiler) b.side([[-F + .02, deck + .12], [-F + .3, deck + .15], [-F + .3, deck + .19], [-F + .02, deck + .17]], w - .3, c);
    if (v.police) { for (const q of [-1, 1]) { b.box(q * .3, top, -.3, .5, .14, .24, q > 0 ? "#2f7be0" : "#e2483d"); b.box(q * (w / 2 + .004), .62, 0, .02, .14, L * .8, "#2f5fc0"); b.box(q * (w / 2 + .006), .55, 0, .02, .05, L * .8, "#ffd23f"); } }
    if (v.learn) { b.box(0, top, -.35, .7, .24, .26, "#e2483d"); b.box(0, top + .06, -.35, .3, .12, .3, "#ffffff"); }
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
const parks = [], node = i => -E + i * B;
// Дороги: відрізки між перехрестями a,b. Київ 0..8, Борщагівка -5..-2, між ними траса.
const EDGES = [], ES = new Set(), road = (a, b, d) => { EDGES.push({ a, b, d }); ES.add([a, b, ...d].join()); ES.add([a + d[0], b + d[1], -d[0], -d[1]].join()); };
for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) { if (a < N) road(a, b, [1, 0]); if (b < N) road(a, b, [0, 1]); }
for (let a = -5; a <= -2; a++) for (let b = 4; b <= 7; b++) { if (a < -2) road(a, b, [1, 0]); if (b < 7) road(a, b, [0, 1]); }
road(-2, 5, [1, 0]); road(-1, 5, [1, 0]);
const AREA = [[-E - 6, E + 6, -E - 6, E + 6], [node(-5) - 6, node(-2) + 6, node(4) - 6, node(7) + 6], [node(-2), node(0), node(5) - 10, node(5) + 10]];
// Камери й блокпости стоять посередині дороги між перехрестями; d уздовж дороги.
const midway = ([a, b, d]) => ({ a, b, d, x: node(a) + d[0] * B / 2, z: node(b) + d[1] * B / 2 });
const CAMS = [[5, 2, [0, 1]], [6, 6, [1, 0]], [1, 3, [0, 1]], [4, 1, [1, 0]], [2, 7, [1, 0]], [-1, 5, [1, 0]], [-4, 6, [1, 0]]].map(midway), POSTS = [[-2, 5, [1, 0]], [6, 1, [0, 1]]].map(midway);
const CLOSED = new Set(POSTS.flatMap(({ a, b, d }) => [[a, b, ...d].join(), [a + d[0], b + d[1], -d[0], -d[1]].join()])); // міські машини блокпости об'їжджають
const wnBooth = (g, gl, x, z) => { g.box(x, .02, z, 2.6, 1.1, 2.6, "#e9eef2"); gl.box(x, 1.1, z, 2.5, 1.2, 2.5, "#ffffff", 1.3); g.box(x, 2.3, z, 3, .3, 3, "#2f5fc0"); };
const BLOCKS = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) BLOCKS.push([i, j]); for (let i = -5; i < -2; i++) for (let j = 4; j < 7; j++) BLOCKS.push([i, j]);
{
  const g = new Batch(), r = new Batch(), wn = new Batch(), gl = new Batch(); // рівне, шорстке, вікна, скло
  const tree = (x, z, s = 1) => { const c = sp(["#4f9d3f", "#5fae48", "#3f8a3c", "#7ab648"]); r.cyl(x, -.3, z, 2.2 * s + .3, .24, .15, "#7a5230", 1, 6); r.add(ICO, c, x, 2.9 * s, z, 1.55 * s, 1.35 * s, 1.55 * s); r.add(ICO, c, x + .9 * s, 2.4 * s, z + .5 * s, s, .9 * s, s); r.add(ICO, c, x - .7 * s, 3.6 * s, z - .3 * s, 1.05 * s, .95 * s, 1.05 * s); circles.push({ x, z, r: .45 }); };
  const flag = (x, z, h) => { g.cyl(x, 0, z, h, .08, .05, "#d9dde2", 1, 6); g.box(x + .95, h - 1.2, z, 1.8, .6, .06, "#ffd23f"); g.box(x + .95, h - .6, z, 1.8, .6, .06, "#2f7be0"); };
  const lamp = (x, z) => { g.cyl(x, 0, z, 4.6, .1, .06, "#3c4250", 1, 6); g.ball(x, 4.75, z, .24, .24, .24, "#fff3a8"); };
  const sign = (txt, x, y, z, w, bg, ry, fg = "#fff") => { const cw = Math.max(64, txt.length * 8 + 12); const t = tex(cw, 16, c => { c.fillStyle = bg; c.fillRect(0, 0, cw, 16); c.fillStyle = fg; c.font = "8px Px"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, cw / 2, 9); });
    const m = new T.Mesh(new T.PlaneGeometry(w, w * 16 / cw), new T.MeshBasicMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); };
  // земля, дороги, розмітка
  r.box(-120, -.7, 0, 1300, .5, 900, "#79b356", 6); // нижче за асфальт, інакше трава проступає крізь дорогу
  r.box(0, -.4, 0, E * 2 + 14, .42, E * 2 + 14, "#5a5f6b", 4); r.box((node(-5) + node(-2)) / 2, -.4, (node(4) + node(7)) / 2, 194, .42, 194, "#5a5f6b", 4); r.box((node(-2) + node(0)) / 2, -.4, node(5), 106, .42, 13, "#5a5f6b", 4);
  r.box(E + 47, -.4, 0, 66, .45, 900, "#3f8fd0", 5); g.box(E + 11, 0, 0, 1, 1.1, E * 2 + 14, "#b9b3a3");
  for (const { a, b, d } of EDGES) {
    const x = node(a), z = node(b), put = (along, across, l, w) => g.box(x + d[0] * along + d[1] * across, .02, z + d[1] * along + d[0] * across, d[0] ? l : w, .045, d[0] ? w : l, "#f1efe4");
    for (let q = 12; q <= 48; q += 6) put(q, 0, 2.6, .18);
    for (let q = -4; q <= 4; q += 2) { if (a !== -1) put(7.5, q, 2.4, .9); if (a + d[0] !== -1) put(B - 7.5, q, 2.4, .9); }
  }
  // міст через Дніпро, поки закритий
  r.box(E + 47, .1, 0, 72, .4, 11, "#8f939d", 3); for (const s of [-1, 1]) { g.box(E + 47, .5, s * 5.3, 72, .9, .3, "#d9dde2"); for (let q = 0; q < 4; q++) g.box(E + 22 + q * 17, .5, s * 5.3, .8, 11, .8, "#d9dde2"); g.box(E + 47, 11, s * 5.3, 54, .7, .7, "#d9dde2"); }
  for (let q = -5; q <= 5; q++) g.box(E + 9.5, .6, q, .4, .7, 1, q % 2 ? "#ffffff" : "#e2483d"); g.box(E + 9.5, 0, 0, .3, .6, 10, "#d9dde2"); sign("МІСТ: СКОРО", E + 9.2, 2.6, 0, 8, "#e2483d", -Math.PI / 2);
  for (let i = 0; i < 70; i++) { const a = sr() * 4 | 0, t = sr() * 520 - 260, o = E + 16 + sr() * 26; if (a === 0) { if (Math.abs(t - node(5)) > 14) tree(-o, t, 1.4); } else if (a === 1) tree(t, -o, 1.4); else if (a === 2) tree(t, o, 1.4); else tree(E + 86 + sr() * 20, t, 1.6); }
  for (let i = 0; i < 16; i++) { const h = 12 + 3 * (sr() * 6 | 0); wn.box(E + 118, 0, -250 + i * 33, 18, h, 21, sp(["#e4d3b0", "#cdd6de", "#e8c3a8"]), 3); }

  const dome = (x, z, y, s, c) => { g.cyl(x, y, z, 3 * s, 1.5 * s, 1.5 * s, "#fdfbf4"); for (let q = 0; q < 8; q++) g.box(x + Math.sin(q * Math.PI / 4) * 1.46 * s, y + .8 * s, z + Math.cos(q * Math.PI / 4) * 1.46 * s, .4 * s, 1.5 * s, .4 * s, "#4b6f88"); g.cyl(x, y + 2.9 * s, z, .25 * s, 1.75 * s, 1.75 * s, "#fdfbf4"); g.ball(x, y + 4.2 * s, z, 1.85 * s, 1.5 * s, 1.85 * s, c); g.cyl(x, y + 5.3 * s, z, 1.3 * s, .95 * s, .08 * s, c); g.ball(x, y + 6.7 * s, z, .2 * s, .2 * s, .2 * s, "#ffe07a"); g.box(x, y + 6.7 * s, z, .14, 1.3 * s, .14, "#ffe07a"); g.box(x, y + 7.4 * s, z, .7 * s, .14, .14, "#ffe07a"); };
  const shop = (key, i, j, dir, o) => { // dir 1: фасад на південь, -1: на північ
    special[i + "," + j] = 1; const x = cen(i), z = cen(j) - dir * 7, f = z + dir * o.d / 2;
    r.box(x, .05, cen(j), 46, .05, 46, o.floor || "#c9c3b4", 3);
    wn.box(x, 0, z, o.w, o.h, o.d, o.c, 3); g.box(x, o.h, z, o.w + .8, .5, o.d + .8, o.roof || "#6b6f7a"); g.box(x, o.h + .5, z, o.w - 4, .9, o.d - 4, "#a7a294");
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
  for (const [key, i, j, dir, name] of [["bank", 3, 2, 1, "Банк"], ["bank2", -5, 5, -1, "Банк, Борщагівка"]]) {
    shop(key, i, j, dir, { w: 24, d: 14, h: 9, c: "#e9eef2", roof: "#2a7a4b", bg: "#2a7a4b", txt: "БАНК", name });
    const x = cen(i), f = cen(j) - dir * 7 + dir * 8.4; for (const q of [-10, -5, 5, 10]) g.cyl(x + q, .1, f, 8.6, .55, .45, "#ffffff"); r.side([[f - 1.6, 8.7], [f, 11.2], [f + 1.6, 8.7]], 25, "#f4f0e2", 0, x); for (const q of [-1, 1]) solid(x + q * 7.5, f, 6.4, 1.1, 9);
  }
  for (let q = 0; q < 6; q++) { const x = cen(2) - 18 + q * 2.4, z = cen(5) + 16; g.box(x, .1, z, .5, .1, .5, "#22242c"); g.box(x, .2, z, .3, .5, .3, "#f07b1e"); g.box(x, .4, z, .32, .12, .32, "#fff"); }
  gl.box(cen(5), 0, cen(5) - 7, 33.2, 5.4, 15.4, "#ffffff", 3);
  ["zaz968", "e90", "v60", "vaz2109"].forEach((id, q) => { const x = cen(5) + [-17, -11, 11, 17][q], z = cen(5) + 12; buildVehicle(g.at(x, .1, z, .3), id); solid(x, z, 3, 4.4, 1.5); }); g.at(0, 0, 0);
  for (let q = 0; q < 4; q++) buildVehicle(g.at(cen(3) - 6 + q * 1.6 - 5, .1, cen(4) - 6, Math.PI), "scoot"); g.at(0, 0, 0); solid(cen(3) - 8.6, cen(4) - 6, 6.4, 2, 1.2);

  { // Майдан Незалежності
    special["3,3"] = 1; const x = cen(3), z = cen(3);
    r.box(x, .05, z, 46, .05, 46, "#cfc4b0", 2); for (let q = -20; q <= 20; q += 8) { g.box(x + q, .1, z, .5, .02, 44, "#a89880"); g.box(x, .1, z + q, 44, .02, .5, "#a89880"); }
    r.box(x, .1, z - 5, 11, .6, 11, "#e9e4d6"); r.box(x, .7, z - 5, 7.5, .7, 7.5, "#e9e4d6"); g.box(x, 1.4, z - 5, 4.6, 5, 4.6, "#f7f4ea"); g.box(x, 6.4, z - 5, 5.6, .8, 5.6, "#e0b030"); for (const s of [-1, 1]) { g.box(x + s * 2.35, 1.4, z - 5, .3, 5, 1.4, "#e0b030"); g.box(x, 1.4, z - 5 + s * 2.35, 1.4, 5, .3, "#e0b030"); }
    g.cyl(x, 7.2, z - 5, .8, 1.3, 1, "#e0b030", 1, 16); g.cyl(x, 8, z - 5, 14.2, .95, .8, "#fbf9f1", 1, 16); g.cyl(x, 22.2, z - 5, .8, .9, 1.6, "#e0b030", 1, 16); g.ball(x, 23.3, z - 5, .85, .7, .85, "#e0b030");
    // статуя з калиновою гілкою над головою
    g.cyl(x, 23.7, z - 5, 2.1, .75, .34, "#e8bd3c"); g.ball(x, 25.75, z - 5, .45, .3, .28, "#e8bd3c"); g.ball(x, 26.4, z - 5, .26, .33, .28, "#e8bd3c");
    for (const s of [-1, 1]) { g.cyl(x + s * .6, 25.7, z - 5, 1.6, .13, .1, "#e8bd3c"); g.ball(x + s * .7, 24.6, z - 5.35, .5, 1.1, .14, "#e8bd3c"); } g.add(CYLX, "#e8bd3c", x, 27.4, z - 5, 2.2, .1, .1); for (let q = -3; q <= 3; q++) g.ball(x + q * .34, 27.5, z - 5, .18, .16, .16, "#f0cc55");
    solid(x, z - 5, 11, 11, 24);
    for (const s of [-1, 1]) { r.cyl(x + s * 14, .1, z + 9, .7, 3.6, 3.5, "#e9e4d6", 1, 20); g.cyl(x + s * 14, .75, z + 9, .1, 3.1, 3.1, "#56b4e8", 1, 20); g.cyl(x + s * 14, .8, z + 9, 1.9, .16, .3, "#d3f0ff"); g.ball(x + s * 14, 2.6, z + 9, .9, .3, .9, "#d3f0ff"); solid(x + s * 14, z + 9, 7, 7, 1); flag(x + s * 8, z - 14, 9); flag(x + s * 13, z - 14, 9); tree(x + s * 19, z - 8); tree(x + s * 19, z - 16); lamp(x + s * 21, z + 21); }
  }
  { // Верховна Рада
    special["5,2"] = 1; const x = cen(5), z = cen(2) - 5; r.box(x, .05, cen(2), 46, .05, 46, "#d5cfbf", 2);
    wn.box(x, 0, z, 36, 12, 21, "#f6efdc", 3); g.box(x, 12, z, 37, .8, 22, "#e6dcc2"); r.box(x, .1, z + 12.5, 28, .6, 5, "#e6dcc2"); for (let q = -5; q <= 5; q++) { g.cyl(x + q * 2.4, .7, z + 13, 9.6, .52, .42, "#fffaf0"); g.box(x + q * 2.4, 9.9, z + 13, 1.2, .4, 1.2, "#efe6d0"); } g.box(x, 10.3, z + 12.6, 28, 1.6, 3.4, "#efe6d0");
    g.cyl(x, 12.8, z, 1, 8, 8, "#e6dcc2", 1, 20); gl.add(DOME, "#e8f5fb", x, 13.8, z, 7.6, 4, 7.6); g.cyl(x, 17.5, z, .8, 1.2, .9, "#e6dcc2"); g.box(x, 18, z, .18, 5, .18, "#d9dde2"); g.box(x + 1.4, 21, z, 2.6, .9, .08, "#ffd23f"); g.box(x + 1.4, 21.9, z, 2.6, .9, .08, "#2f7be0");
    solid(x, z + 2, 36, 26, 14); sign("ВЕРХОВНА РАДА", x, 11.1, z + 14.4, 15, "#7d6a45", 0); poi.rada = { x, z: cen(2) + 17, n: "Верховна Рада", c: "#7d6a45", look: 1 };
    for (const s of [-1, 1]) { flag(x + s * 16, cen(2) + 16, 8); tree(x + s * 21, cen(2) + 12); }
  }
  { // Софійський собор
    special["2,1"] = 1; const x = cen(2), z = cen(1); r.box(x, .05, z, 46, .05, 46, "#8cbf62", 3); r.box(x, .06, z + 14, 6, .06, 18, "#cfc4b0", 2);
    wn.box(x, 0, z - 3, 24, 9, 18, "#ffffff", 3); g.box(x, 9, z - 3, 25, .6, 19, "#4c8a5a"); dome(x, z - 3, 9.6, 1.5, "#e8b52c"); for (const [a, b] of [[-9, -9], [9, -9], [-9, 3], [9, 3]]) dome(x + a, z + b, 9.6, .9, "#3f9a62"); solid(x, z - 3, 24, 18, 12);
    g.box(x + 16, 0, z + 14, 6, 13, 6, "#6fb3da"); g.box(x + 16, 13, z + 14, 6.6, .6, 6.6, "#fdfbf4"); g.box(x + 16, 13.6, z + 14, 4.4, 6, 4.4, "#6fb3da"); g.ball(x + 16, 20.6, z + 14, 2.3, 1.6, 2.3, "#e8b52c"); g.cyl(x + 16, 21.8, z + 14, 1.6, 1.1, .1, "#e8b52c"); g.box(x + 16, 23.3, z + 14, .2, 1.8, .2, "#ffe07a"); g.box(x + 16, 24.3, z + 14, .9, .2, .2, "#ffe07a"); solid(x + 16, z + 14, 6, 6, 20);
    for (const [a, b] of [[-18, -16], [18, -16], [-18, 0], [-17, 15], [19, 0]]) tree(x + a, z + b);
  }
  shop("pizza2", -3, 5, -1, { w: 18, d: 12, h: 6, c: "#f0b98a", bg: "#c8372d", txt: "ПІЦЕРІЯ", name: "Піцерія, Борщагівка" });
  poi.borsh = { x: cen(-4), z: node(5) + 9, n: "Софіївська Борщагівка", c: "#2f9e9e", look: 1 };
  for (const c of CAMS) { // камера на стовпі та знаки 50 з обох боків
    const [dx, dz] = c.d, px = c.x - dz * 7.2, pz = c.z + dx * 7.2; g.cyl(px, 0, pz, 5, .11, .08, "#8d939c", 1, 6); g.box(px + dz * .7, 4.9, pz - dx * .7, dz ? 1.6 : .5, .16, dz ? .5 : 1.6, "#8d939c"); g.box(px + dz * 1.5, 4.5, pz - dx * 1.5, .5, .42, .5, "#ffffff"); g.box(px + dz * 1.5, 4.6, pz - dx * 1.5, .54, .2, .54, "#22242c"); g.box(px, 1, pz, .5, .9, .5, "#ffd23f");
    for (const q of [-1, 1]) { const hx = dx * q, hz = dz * q, sx = c.x - hx * 20 - hz * 7.2, sz = c.z - hz * 20 + hx * 7.2; g.cyl(sx, 0, sz, 3.3, .06, .06, "#8d939c", 1, 6); const t = new T.CanvasTexture(signArt("s50")); t.magFilter = t.minFilter = T.NearestFilter; t.generateMipmaps = false; t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.PlaneGeometry(1.5, 1.5), new T.MeshBasicMaterial({ map: t, alphaTest: .5 })); m.position.set(sx - hx * .1, 3, sz - hz * .1); m.rotation.y = Math.atan2(-hx, -hz); scene.add(m); }
  }
  for (const c of POSTS) { // блокпост: шлагбаум, бетонні блоки, будка, поліція
    const [dx, dz] = c.d, at = (al, ac) => [c.x + dx * al - dz * ac, c.z + dz * al + dx * ac], bx = (al, ac, y, l, h, w, k) => { const [x, z] = at(al, ac); g.box(x, y, z, dx ? l : w, h, dx ? w : l, k); return [x, z]; };
    for (const s of [-1, 1]) { const [x, z] = at(0, s * 8.6); for (let q = 0; q < 3; q++) bx(0, s * (7.6 + q), .02, 1.1, 1, .96, q % 2 ? "#e2483d" : "#f4f0e2"); solid(x, z, dx ? 1.2 : 3, dx ? 3 : 1.2, 1.1); }
    for (const [a, b] of [[-13, 1], [13, -1]]) { bx(a, b * 6.4, .02, 2.6, .9, .9, "#b9b6ad"); const [x, z] = at(a, b * 6.4); solid(x, z, dx ? 2.6 : .9, dx ? .9 : 2.6, 1); }
    { const [x, z] = at(5, 9); wnBooth(g, gl, x, z); solid(x, z, 2.8, 2.8, 3); sign("ПОЛІЦІЯ", at(3.4, 9)[0], 3.2, at(3.4, 9)[1], 3, "#2f5fc0", Math.atan2(-dx, -dz)); sign("ПОЛІЦІЯ", at(6.6, 9)[0], 3.2, at(6.6, 9)[1], 3, "#2f5fc0", Math.atan2(dx, dz)); flag(...at(8, 9.4), 6); }
    { const [x, z] = at(-6, -8.2); buildVehicle(g.at(x, .06, z, Math.atan2(dx, dz)), "police"); g.at(0, 0, 0); solid(x, z, dx ? 4.8 : 2, dx ? 2 : 4.8, 1.4); }
    const m = makePerson({ hair: "#2b2320", skin: "#f0c39b", eye: "#3a5f8a", leg: "#1b2440", shoe: "#17161b", top: "#1f2c55", cap: "#1b2440" }); [m.position.x, m.position.z] = at(-2, 5.4); m.rotation.y = Math.atan2(-dx + dz, -dz - dx); scene.add(m); c.cop = m;
    const arm = new Batch(); for (let q = 0; q < 12; q++) arm.box(.5 + q, -.08, 0, 1, .18, .14, q % 2 ? "#ffffff" : "#e2483d"); arm.box(-.5, -.3, 0, 1, .6, .3, "#33353d"); c.arm = new T.Group(); c.arm.add(arm.mesh(M.flat)); const [ax, az] = at(0, -6.3); c.arm.position.set(ax, 1.1, az); c.arm.rotation.y = Math.atan2(-dx, -dz); scene.add(c.arm); bx(0, -6.3, 0, .35, 1.1, .35, "#33353d");
    solid(c.x, c.z, dx ? .4 : 12.4, dx ? 12.4 : .4, 1.3); c.box = boxes[boxes.length - 1];
  }
  for (const [x, z, t, ry, w] of [[node(-2) + 14, node(5) - 9.5, "СОФІЇВСЬКА БОРЩАГІВКА", Math.PI / 2, 9], [node(0) - 14, node(5) + 9.5, "КИЇВ", -Math.PI / 2, 5]]) { for (const s of [-1, 1]) g.cyl(x - Math.sin(ry) * .1, 0, z + s * w * .4, 2.8, .07, .07, "#8d939c", 1, 6); g.box(x - Math.sin(ry) * .06, 1.55, z, .08, w / 6 + 1, w + .3, "#22242c"); sign(t, x, 2.3, z, w, "#ffffff", ry, "#10182c"); }
  for (let q = 0; q < 60; q++) { const t = sr() * 230, o = 14 + sr() * 30, x = node(-5) - 20 + t, z = q & 1 ? node(4) - o : node(7) + o; tree(x, z, 1.2); if (q % 4 === 0) tree(node(-5) - o, node(4) + sr() * 180, 1.3); if (q % 6 === 0) tree(node(-2) + 18 + sr() * 80, node(5) + (q & 2 ? 1 : -1) * (16 + sr() * 40), 1.1); }
  const lawn = (x, z) => r.box(x, .06, z, 40, .04, 40, "#8cbf62", 3), BOR = {
    towers(x, z) { // новобудови
      lawn(x, z); r.box(x, .1, z, 10, .02, 40, "#8f939d", 3); const ac = sp(["#e8842c", "#3f9e8a", "#b8463c", "#3d6fb5"]);
      for (const [a, b] of [[-12, -11], [12, -11], [-12, 11], [12, 11]]) { const h = 3 * (9 + (sr() * 7 | 0)); wn.box(x + a, 0, z + b, 12, h, 15, "#f4efe4", 3); for (const s of [-1, 1]) { wn.box(x + a, 0, z + b + s * .2, 3, h, 15, ac, 3); for (let f = 3; f < h; f += 3) { g.box(x + a + s * 6.5, f, z + b + 3, 1, .9, 2.6, ac); g.box(x + a + s * 6.5, f, z + b - 3, 1, .9, 2.6, "#d9d4c6"); } } g.box(x + a, h, z + b, 12.4, .9, 15.4, "#c9c3b4"); g.box(x + a, h + .9, z + b, 4, 2.2, 4, ac); solid(x + a, z + b, 12.4, 15.6, h); }
      ["nexia", "octavia", "vaz2114"].forEach((id, q) => { buildVehicle(g.at(x - 2.8, .1, z - 9 + q * 9, 0), id, sp(COLORS)); solid(x - 2.8, z - 9 + q * 9, 1.9, 4.6, 1.4); }); g.at(0, 0, 0); tree(x + 3.6, z - 8); tree(x + 3.6, z + 6);
    },
    houses(x, z) { // приватні будинки з дворами
      lawn(x, z); for (const a of [-1, 1]) for (const b of [-1, 0, 1]) {
        const X = x + a * 11, Z = z + b * 13.4, h = sp([3, 3, 6]), c = sp(["#f2e6cf", "#e9c79a", "#d98d6a", "#f4f0e2"]); wn.box(X, 0, Z, 9, h, 7.5, c, 3); r.side([[Z - 4.5, h - .1], [Z, h + 2.9], [Z + 4.5, h - .1]], 10, sp(["#a8452f", "#7a4a36", "#4c7a5a", "#6b6f7a"]), 0, X); r.box(X + 2.4, h + .8, Z + 1.4, .8, 2.6, .8, "#a8604a"); g.box(X + a * 4.6, 0, Z, .2, 2.1, 1.1, "#6b4228"); solid(X, Z, 9.4, 8, h + 2.5);
        for (let q = -6; q <= 6; q += 1) if (Math.abs(q) > 1) g.box(x + a * 19.6, .06, Z + q, .12, 1.2, .75, "#a87a4a"); if (sr() < .7) tree(x + a * 4, Z + 3.5, .75);
      }
      for (const a of [-1, 1]) for (const b of [-1, 0, 1]) for (const s of [-1, 1]) solid(x + a * 19.6, z + b * 13.4 + s * 4, .3, 5, 1.2);
    },
    play(x, z) { // дитячий майданчик
      parks.push([x, z]); r.box(x, .06, z, 42, .05, 42, "#6fb04c", 3); r.box(x, .1, z, 20, .03, 16, "#e6cf8f", 2);
      for (const s of [-1, 1]) { g.cyl(x - 5, .1, z + s * 2, 2.6, .07, .07, "#e2483d", 1, 6); g.box(x - 5, .7, z + s * 1, .5, .08, .9, "#ffd23f"); for (const q of [-.4, .4]) g.box(x - 5, .7, z + s * 1 + q, .04, 1.9, .04, "#8d939c"); } g.add(CYLZ, "#e2483d", x - 5, 2.7, z, .07, .07, 4.4); // гойдалка
      for (const a of [-1, 1]) for (const b of [-1, 1]) g.cyl(x + 5 + a, .1, z + b, 2.2, .07, .07, "#2f7be0", 1, 6); g.box(x + 5, 1.4, z, 2.2, .12, 2.2, "#ffd23f"); g.hip(x + 5, 2.3, z, 2.8, 1, 2.8, "#e2483d"); g.side([[z + 1, 1.45], [z + 1, 1.3], [z + 4.6, .15], [z + 4.6, .3]], 1, "#ffd23f", 0, x + 5); solid(x + 5, z, 2.4, 2.4, 3);
      for (let q = 0; q < 16; q++) { const t = q / 16 * Math.PI * 2; tree(x + Math.cos(t) * 17, z + Math.sin(t) * 16, .8 + sr() * .4); } for (const s of [-1, 1]) { g.box(x + s * 3, .1, z - 10, 2.4, .5, .7, "#a86b3a"); lamp(x + s * 11, z - 9); }
    },
    church(x, z) { lawn(x, z); r.box(x, .1, z - 13, 5, .03, 16, "#cfc4b0", 2); wn.box(x, 0, z, 11, 7, 16, "#ffffff", 3); r.side([[z - 8.6, 6.9], [z - 7.6, 10], [z + 7.6, 10], [z + 8.6, 6.9]], 12, "#3f8a62", 0, x); dome(x, z + 2, 9.4, 1.1, "#e8b52c"); dome(x, z - 6, 9.4, .7, "#e8b52c"); g.box(x, .1, z - 8.1, 2.2, 3.2, .3, "#6b4228"); solid(x, z, 11.4, 16.6, 12); for (const [a, b] of [[-15, -14], [15, -14], [-15, 0], [15, 2], [-14, 14], [14, 15]]) tree(x + a, z + b); }
  };
  const PLAN = { "-5,4": "towers", "-4,4": "towers", "-3,4": "houses", "-4,5": "play", "-5,6": "church", "-4,6": "towers", "-3,6": "houses" };
  for (const [i, j] of BLOCKS) {
    const x = cen(i), z = cen(j); r.box(x, 0, z, 48, .06, 48, "#b9b6ad", 2);
    if (special[i + "," + j]) continue;
    if (i < 0) { BOR[PLAN[i + "," + j]](x, z); for (const s of [-1, 1]) lamp(x + s * 22.5, z + 2); continue; }
    if (["4,4", "1,5", "6,1", "0,2", "6,6"].includes(i + "," + j)) { // парк
      parks.push([x, z]); r.box(x, .06, z, 42, .05, 42, "#6fb04c", 3); r.box(x, .1, z, 42, .03, 3, "#d8c79c", 2); r.box(x, .1, z, 3, .03, 42, "#d8c79c", 2);
      for (let q = 0; q < 14; q++) { const a = 5 + sr() * 14, b = 5 + sr() * 14; tree(x + a * (q & 1 ? 1 : -1), z + b * (q & 2 ? 1 : -1), .8 + sr() * .5); }
      for (const s of [-1, 1]) { g.box(x + s * 8, .1, z + 2.4, 2.4, .5, .7, "#a86b3a"); g.box(x + s * 8, .6, z + 2.7, 2.4, .6, .12, "#a86b3a"); lamp(x + s * 4, z + 4); } continue;
    }
    r.box(x, .06, z, 38, .04, 38, "#8cbf62", 3);
    for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const w = sp([12, 15]), d = sp([12, 15]), h = 3 * (3 + (sr() * 6 | 0)), bx = x + a * 11, bz = z + b * 11, c = sp(["#f0dcae", "#e9c79a", "#f2e6cf", "#d9b7a0", "#cfd8e0", "#e8b4a0", "#c9d9b8", "#f4cf7a"]);
      wn.box(bx, 0, bz, w, h, d, c, 3); const rc = sp(["#8a4b3c", "#6b6f7a", "#4c7a6a"]); g.box(bx, h, bz, w + .8, .5, d + .8, "#e9e4d6"); if (sr() < .6) r.hip(bx, h + .5, bz, w + .6, 3, d + .6, rc); else g.box(bx, h + .5, bz, w, .6, d, rc); r.box(bx + 3, h + .5, bz + 2, 1.2, 3.4, 1.2, "#a8604a"); solid(bx, bz, w, d, h); g.box(bx, 3.3, bz, w + .3, .25, d + .3, "#e9e4d6");
      if (sr() < .55) for (const s of [-1, 1]) for (let f = 6; f < h - 1; f += 3) { g.box(bx + s * (w / 2 + .4), f, bz, .9, .15, 2.6, "#e9e4d6"); g.box(bx + s * (w / 2 + .8), f + .15, bz, .1, .8, 2.6, "#5b606b"); }
      const aw = sp(["#c8372d", "#2f7be0", "#2f9e6e", "#e8842c"]); gl.box(bx, .1, bz + b * d / 2, w - 3, 2.6, .24, "#ffffff", 3); for (let q = 0; q < w - 3; q++) g.box(bx - (w - 4) / 2 + q, 2.8, bz + b * (d / 2 + .6), 1, .22, 1.2, q % 2 ? "#ffffff" : aw);
    }
    if (sr() < .7) tree(x, z); for (const s of [-1, 1]) { lamp(x + s * 22.5, z + 2); lamp(x + 2, z + s * 22.5); if (sr() < .6) tree(x + s * 21.5, z - 12); }
  }
  scene.add(chunks(g, M.flat), chunks(r, M.rough), chunks(wn, M.win), chunks(gl, M.glass));
}
const clouds = new T.Group(); for (let i = 0; i < 14; i++) { const b = new Batch(); for (let q = 0; q < 5; q++) b.ball((q - 2) * 5, rnd(-.5, 1.5), rnd(-2, 2), rnd(5, 7), rnd(2, 3.6), rnd(4, 6), "#ffffff"); const m = b.mesh(new T.MeshBasicMaterial({ vertexColors: true, fog: false }), false); m.position.set(rnd(-600, 330), rnd(75, 100), rnd(-330, 330)); clouds.add(m); } scene.add(clouds);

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
    if (b.off) continue;
    const dx = p.x - clamp(p.x, b.x0, b.x1), dz = p.z - clamp(p.z, b.z0, b.z1), d = Math.hypot(dx, dz);
    if (d >= r) continue;
    if (d > 0) add(dx / d * (r - d), dz / d * (r - d));
    else { const o = [[b.x0 - r - p.x, 0], [b.x1 + r - p.x, 0], [0, b.z0 - r - p.z], [0, b.z1 + r - p.z]].sort((a, c) => Math.hypot(...a) - Math.hypot(...c))[0]; add(o[0], o[1]); }
  }
  for (const c of circles) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = r + c.r; if (d < m && d > 0) add(dx / d * (m - d), dz / d * (m - d)); }
  let best = null; for (const [x0, x1, z0, z1] of AREA) { const dx = clamp(p.x, x0, x1) - p.x, dz = clamp(p.z, z0, z1) - p.z, d = Math.hypot(dx, dz); if (!best || d < best[2]) best = [dx, dz, d]; }
  if (best[2]) add(best[0], best[1]);
  return [nx, nz];
}
function pushCircle(p, r, o, R) { const dx = p.x - o.x, dz = p.z - o.z, d = Math.hypot(dx, dz) || .01, m = r + R; if (d >= m) return null; const a = [dx / d * (m - d), dz / d * (m - d)]; p.x += a[0]; p.z += a[1]; return a; }
const ends = v => v.k === "car" ? [-1, 1].map(s => ({ x: v.x + Math.sin(v.h) * s * v.L * .28, z: v.z + Math.cos(v.h) * s * v.L * .28 })) : [{ x: v.x, z: v.z }];
function roadSpot(x, z) { // найближче місце на правій смузі
  let best = null;
  for (const { a, b, d } of EDGES) { const t = clamp((x - node(a)) * d[0] + (z - node(b)) * d[1], 10, B - 10), s = { x: node(a) + d[0] * t - d[1] * 3, z: node(b) + d[1] * t + d[0] * 3, h: Math.atan2(d[0], d[1]) }; s.q = Math.hypot(s.x - x, s.z - z); if (!best || s.q < best.q) best = s; }
  return best;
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
const FREE = EDGES.filter(e => !CLOSED.has([e.a, e.b, ...e.d].join()));
const lane = (a, b, d, s) => ({ x: node(a) + d[0] * s - d[1] * 3, z: node(b) + d[1] * s + d[0] * 3 });
for (let i = 0; i < 18; i++) { const c = makeVehicle(pick(["vaz2107", "vaz2109", "nexia", "octavia", "passat", "v60", "zaz968"]), pick(COLORS)); Object.assign(c, i < 3 ? EDGES[EDGES.length - 4 - i * 6] : FREE[(i * 11 + 5) % 140]); c.leg = 1; place(c, { ...lane(c.a, c.b, c.d, 12 + i % 3 * 12), h: Math.atan2(c.d[0], c.d[1]) }); c.max = rnd(7, 10); c.wait = 0; traffic.push(c); }
function drivers(dt) {
  for (const c of traffic) {
    const t = lane(c.a, c.b, c.d, c.leg ? B - 9 : 9), dx = t.x - c.x, dz = t.z - c.z, d = Math.hypot(dx, dz);
    if (d < 1.2) { if (c.leg) { c.a += c.d[0]; c.b += c.d[1]; const o = c.d; c.d = pick(DIR.filter(q => !(q[0] === -o[0] && q[1] === -o[1]) && ES.has([c.a, c.b, ...q].join()) && !CLOSED.has([c.a, c.b, ...q].join()))); c.leg = 0; } else c.leg = 1; continue; }
    const ux = dx / d, uz = dz / d, near = o => { const ox = o.x - c.x, oz = o.z - c.z, f = ox * ux + oz * uz; return f > 0 && f < 8 && Math.abs(ox * uz - oz * ux) < 2.1; };
    const me = near(P) || (mine && near(mine)) || (rental && near(rental)) || walkers.some(w => near(w) && dist(w, c) < 5), other = traffic.some(o => o !== c && near(o));
    if (me || other) { c.wait += dt; if (me && !P.veh && c.wait > 3 && c.wait - dt <= 3 && dist(c, P) < 9) snd.horn(); } else c.wait = 0;
    const go = !me && (!other || c.wait > 4) ? c.max * (c.leg ? 1 : .6) : 0; c.v += clamp(go - c.v, -18 * dt, 5 * dt);
    c.x += ux * c.v * dt; c.z += uz * c.v * dt; c.h += angle(Math.atan2(ux, uz) - c.h) * Math.min(1, c.v * dt * .5); c.mesh.position.set(c.x, 0, c.z); c.mesh.rotation.y = c.h;
  }
}
const spot = () => { for (;;) { const [i, j] = pick(BLOCKS), s = pick([-1, 1]) * 22.6, q = rnd(-16, 16); if (special[i + "," + j]) continue; return Math.random() < .5 ? { x: cen(i) + s, z: cen(j) + q, i, j } : { x: cen(i) + q, z: cen(j) + s, i, j }; } };
const randPerson = () => ({ hair: pick(["#5a3a22", "#2b2320", "#e0b050", "#a8552a"]), skin: pick(["#f0c39b", "#e8b48a", "#f7d2b2"]), eye: "#3a5f8a", leg: pick(["#3b4d75", "#22242c", "#7a6a50"]), shoe: "#33353d", top: pick(["#c8372d", "#2f7be0", "#e8b52c", "#5b8f4a", "#8a5bb0", "#e8e4d8"]), girl: Math.random() < .5 });
for (let i = 0; i < 20; i++) { const s = i < 5 ? { x: cen(3) + rnd(-20, 20), z: cen(3) + 22.6, i: 3, j: 3 } : i < 9 ? { x: cen(-4) + rnd(-20, 20), z: cen(5) - 22.8, i: -4, j: 5 } : spot(), m = makePerson(randPerson()); scene.add(m); walkers.push({ ...s, m, h: 0, c: 0, cw: i & 1, out: 0, v: rnd(1.2, 2) }); }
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
const west = p => p.x < -300, far = min => { const go = P.veh || mine || rental; let s; do s = spot(); while (dist(s, P) < min || (!go && west(s) !== west(P))); return s; }; // пішки в інший район не посилаємо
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

/* ---------- камери, штрафи, блокпости ---------- */
const camNear = () => P.veh && !exam && CAMS.find(c => dist(P, c) < 50);
function law(dt) {
  S.t += dt;
  if (S.bank && Math.floor(S.t / 300) > Math.floor((S.t - dt) / 300)) { const n = Math.min(1000, Math.floor(S.bank / 100)); if (n) { S.bank += n; toast(`Банк додав тобі 1%<br>+${uah(n)}`); save(); } }
  const kmh = Math.abs(P.v * 3.6);
  for (const c of CAMS) {
    c.cool = (c.cool || 0) - dt; if (!P.veh || exam || c.cool > 0 || kmh <= LIMIT + 20) continue;
    if (Math.abs((P.x - c.x) * c.d[0] + (P.z - c.z) * c.d[1]) < 5 && Math.abs((P.z - c.z) * c.d[0] - (P.x - c.x) * c.d[1]) < 7) { c.cool = 12; const f = { v: Math.round(kmh), sum: kmh > LIMIT + 50 ? 1700 : 340, t: S.t }; S.fines.push(f); snd.bad(); toast(`Камера! ${f.v} км/год, а можна ${LIMIT}.<br>Штраф ${uah(f.sum)}`, 4000); save(); }
  }
  for (const c of POSTS) {
    const d = dist(P, c); if (c.box.off && d > 25) c.box.off = false;
    c.up = clamp((c.up || 0) + (c.box.off ? dt : -dt) * 1.4, 0, 1); c.arm.rotation.z = c.up * 1.35;
    if (!P.veh || exam || c.box.off) { if (d > 30) c.said = false; continue; }
    if (d < 24 && !c.said) { c.said = true; toast("Блокпост. Зупинись біля шлагбаума."); }
    if (d < 11 && Math.abs(P.v) < 1.5) { if (c.last !== undefined && S.t - c.last < 180) { openPost(c); toast("Тебе вже перевіряли. Проїжджай!"); } else stopped(c); }
  }
}
let post = null;
function openPost(c) { c.box.off = true; c.last = S.t; snd.tap(); }
function stopped(c) { post = c; win(`<h2>Поліція</h2><p>Добрий день! Покажи, будь ласка, документи.</p><div class="acts"><button class="b" data-a="showdocs">ПОКАЗАТИ ДОКУМЕНТИ</button></div>`); $("x").classList.add("hide"); }
function checked() {
  const v = P.veh, cat = !v || v.k === "scooter" ? "" : v.k === "car" ? "B" : "A", n = S.fines.length, ok = (a, b) => `<p>${a ? "Є" : "НЕМА"}: ${b}</p>`, sum = owed();
  win(`<h2>Перевірка</h2>${ok(S.pass, S.pass ? "паспорт, " + esc(S.name) : "паспорт. Зроби його в ЦНАПі")}${cat ? ok(S.lic[cat], "права категорії " + cat) : "<p>Для скутера права не потрібні.</p>"}<p>${n ? `Несплачених штрафів: ${n}, разом ${uah(sum)}.` : "Штрафів немає. Молодець!"}</p>${n >= 3 && rich() >= sum ? "<p>Три штрафи або більше треба сплатити зараз.</p>" : n ? "<p>Не забудь сплатити їх у банку.</p>" : ""}<div class="acts">${n >= 3 && rich() >= sum ? `<button class="b" data-a="postpay">СПЛАТИТИ ${uah(sum)}</button>` : `<button class="b" data-a="postgo">ЩАСЛИВОЇ ДОРОГИ!</button>`}</div>`); $("x").classList.add("hide");
}
function payFines(i) { const a = i === undefined ? S.fines : [S.fines[i]], sum = a.reduce((q, f) => q + due(f), 0); if (!a[0] || rich() < sum) return false; spend(sum); S.fines = i === undefined ? [] : S.fines.filter((f, k) => k !== +i); snd.coin(); save(); return true; }

/* ---------- іспит з водіння ---------- */
const TRACK = [[-20, 123], [3, 88], [-30, 57], [-90, 57], [-123, 90], [-90, 123]];
function startDrive(cat) { closeWin(); endJob(); if (P.veh) leave(); const v = makeVehicle(cat === "A" ? "exA" : "exB"); place(v, { x: -84, z: 123, h: Math.PI / 2 }); exam = { cat, i: 0, t: 90, v }; enter(v); toast("Проїдь через усі 6 позначок.<br>Кермо: ліворуч. Газ: праворуч.", 4000); }
function endDrive(ok, why) { const { cat, v } = exam; exam = null; drop(v); P.x = poi.school.x; P.z = poi.school.z + 4; if (ok) { S.lic[cat] = true; snd.win(); docs(`Вітаю! Іспит складено, категорія ${cat} твоя.`); } else { snd.bad(); win(`<h2>Ще не вийшло</h2><p>${why} Спробуй ще раз, це безкоштовно.</p><div class="acts"><button class="b" data-a="drive:${cat}">ЩЕ РАЗ</button></div>`); } save(); }
function examStep(dt) { if (!exam) return; exam.t -= dt; const [x, z] = TRACK[exam.i]; if (dist(P, { x, z }) < 6) { exam.i++; snd.tap(); if (exam.i === TRACK.length) return endDrive(true); } if (exam.t <= 0) endDrive(false, "Час закінчився."); else if (!P.veh) endDrive(false, "Ти вийшов з транспорту."); }

/* ---------- ціль ---------- */
function goal() {
  if (exam) return { t: `Іспит: ${exam.i}/${TRACK.length}, час ${Math.ceil(exam.t)}`, x: TRACK[exam.i][0], z: TRACK[exam.i][1] };
  if (job) return { t: job.t === "pizza" ? `Відвези піцу: ${uah(job.pay)}` : !taxiCar() ? "Повернись у своє авто" : job.t === "call" ? "Забери пасажира" : `Відвези пасажира: ${uah(job.pay)}`, x: job.x, z: job.z };
  const at = (t, k) => (poi[k + "2"] && dist(P, poi[k + "2"]) < dist(P, poi[k]) && (k += "2"), { t, x: poi[k].x, z: poi[k].z, k });
  if (way) return { t: `Їдемо: ${way.n}`, x: way.x, z: way.z };
  if (S.fines.length && rich() >= owed()) return at(`Сплати штрафи в банку: ${S.fines.length}`, "bank");
  if (!S.rented) return at("Візьми скутер в оренду", "rent");
  if (!S.pass) return at("Зроби паспорт у ЦНАПі", "pass");
  if (S.del < 3) return at(`Розвези піцу: ${S.del}/3`, "pizza");
  if (!S.lic.B) return S.paid.B || rich() >= 5000 ? at("Здай на права B", "school") : at("Зароби 5 000 на права", "pizza");
  if (!S.cars.some(c => V[c.id].k === "car")) return rich() >= 20000 ? at("Купи перше авто!", "salon") : at("Зароби 20 000 на ЗАЗ", "pizza");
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
const carPic = (id, c) => { const k = V[id].k === "car" ? .82 : .4; return shot(id + (c || ""), () => makeVehicle(id, c).mesh, 150, 100, [[6.4 * k, 3.4 * k, 7.4 * k], [0, .65, 0]]); };
const facePic = i => shot("f" + i, () => makePerson(CH[i]), 72, 72, [[.35, 1.72, 1.25], [0, 1.6, 0]]), bodyPic = i => shot("b" + i, () => makePerson(CH[i]), 108, 144, [[1.2, 1.45, 3.7], [0, .94, 0]]);
let lastFocus;
function win(html) { if ($("modal").classList.contains("hide")) lastFocus = document.activeElement; paused = true; resetInput(); $("win").innerHTML = `<button id="x" class="b w" data-a="close" aria-label="Закрити">X</button>` + html; $("modal").classList.remove("hide"); $("win").scrollTop = 0; $("x").focus({ preventScroll: true }); }
function closeWin() { $("modal").classList.add("hide"); paused = false; if (lastFocus) lastFocus.blur(); }
let toastT; function toast(h, ms = 2600) { const t = $("toast"); t.innerHTML = h; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), ms); }
const row = (img, a, b, btn) => `<div class="row">${img ? `<img src="${img}" alt="">` : ""}<div>${a}<small>${b}</small></div>${btn}</div>`;

const UI = {
  rent() { const free = level() < 3; win(`<h2>Оренда скутера</h2>${row(carPic("scoot"), V.scoot.n, free ? "Безкоштовно до 3 рівня" : "15 хвилин катання", "")}<p>Для скутера права не потрібні.</p><div class="acts">${S.scoot ? `<button class="b" data-a="callscoot">ПРИГНАТИ СКУТЕР</button>` : `<button class="b" data-a="rentgo" ${!free && rich() < 5000 ? "disabled" : ""}>${free ? "ВЗЯТИ" : "ВЗЯТИ ЗА 5 000"}</button>`}</div>${!S.scoot && !free && rich() < 5000 ? `<p>Не вистачає ${uah(5000 - rich())}.</p>` : ""}`); },
  pass() { if (S.pass) return docs("Паспорт у тебе вже є."); win(`<h2>Паспорт</h2><p>Без паспорта не пустять в автошколу. Як тебе звати в грі?</p><input id="nm" maxlength="14" autocomplete="off" aria-label="Ім'я" value="${esc(S.name)}"><div class="acts"><button class="b" data-a="passgo">ОТРИМАТИ</button></div>`); },
  pizza() { if (job) return win(`<h2>Піцерія</h2><p>Спочатку закінчи роботу, яку взяв.</p><div class="acts"><button class="b w" data-a="quit">КИНУТИ РОБОТУ</button></div>`); win(`<h2>Піцерія</h2><p>Відвези гарячу піцу. Чим далі їхати, тим більше платять. Встигнеш швидко, дадуть чайові.</p><p>Твій рівень ${level()}: плата +${(level() - 1) * 10}%.</p><div class="acts"><button class="b" data-a="pizzago">ВЗЯТИ ЗАМОВЛЕННЯ</button></div>`); },
  school() {
    if (!S.pass) return win(`<h2>Автошкола</h2><p>Потрібен паспорт. Його роблять у ЦНАПі.</p><div class="acts"><button class="b" data-a="way:pass">ПОКАЗАТИ ШЛЯХ</button></div>`);
    const c = (k, n, pr, id) => row(carPic(id), `${k}: ${n}`, S.lic[k] ? "Права є" : S.theory[k] ? "Знаки здано, лишилась їзда" : S.paid[k] ? "Оплачено" : uah(pr), S.lic[k] ? "" : `<button class="b" data-a="${S.paid[k] ? "learn" : "pay"}:${k}" ${!S.paid[k] && rich() < pr ? "disabled" : ""}>${S.paid[k] ? "ДАЛІ" : "ВЧИТИСЬ"}</button>`);
    win(`<h2>Автошкола</h2><p>Спочатку 5 питань про дорожні знаки, потім їзда.</p>${c("A", "мотоцикли", 3000, "exA")}${c("B", "легкові авто", 5000, "exB")}`);
  },
  bank() {
    const b = (a, v, n, max) => `<button class="b w" data-a="${a}:${v}" ${max < 1 || (v !== "all" && max < v) ? "disabled" : ""}>${n}</button>`, set = (a, max) => b(a, 1000, "1 000", max) + b(a, 5000, "5 000", max) + b(a, "all", "УСЕ", max);
    win(`<h2>Банк</h2><div class="row"><div>Готівка<small>${uah(S.money)}</small></div><div>На рахунку<small>${uah(S.bank)}</small></div></div><h3>Покласти на рахунок</h3><div class="acts">${set("put", S.money)}</div><h3>Зняти з рахунку</h3><div class="acts">${set("take", S.bank)}</div><p style="margin-top:12px">Кожні 5 хвилин гри банк додає 1%. У магазинах можна платити з рахунку.</p><h3>Штрафи</h3>${S.fines.length ? S.fines.map((f, i) => row("", `${f.v} км/год замість ${LIMIT}`, due(f) < f.sum ? `Зараз половина: ${uah(due(f))}, потім ${uah(f.sum)}` : uah(f.sum), `<button class="b" data-a="fine:${i}" ${rich() < due(f) ? "disabled" : ""}>СПЛАТИТИ</button>`)).join("") : "<p>Штрафів немає.</p>"}`);
  },
  salon() {
    let h = `<h2>Автосалон</h2><p>У тебе ${uah(rich())}${S.bank ? ", з них у банку " + uah(S.bank) : ""}</p>`, t = "";
    for (const id in V) { const v = V[id]; if (!v.price) continue; if (v.t !== t) h += `<h3>${t = v.t}</h3>`; const own = S.cars.some(c => c.id === id); h += row(carPic(id), v.n, `${uah(v.price)}<br>до ${Math.round(v.max * 3.6)} км/год`, own ? "Твоє" : `<button class="b" data-a="look:${id}">ДИВИТИСЬ</button>`); }
    win(h);
  }
};
UI.pizza2 = UI.pizza; UI.bank2 = UI.bank;
function look(id, c) {
  const v = V[id], cat = v.k === "moto" ? "A" : "B", no = !S.lic[cat] ? `Потрібні права категорії ${cat}.` : rich() < v.price ? `Не вистачає ${uah(v.price - rich())}.` : "";
  win(`<h2>${v.n}</h2><img src="${carPic(id, c)}" alt="" class="car"><p>${uah(v.price)}. Швидкість до ${Math.round(v.max * 3.6)} км/год.${v.k === "car" && CLASS[v.t] > 1 ? ` У таксі платять у ${String(CLASS[v.t]).replace(".", ",")} раза більше.` : ""}</p><div>${COLORS.map((q, i) => `<button class="sw ${q === c ? "on" : ""}" style="background:${q}" data-a="look:${id}:${q}" aria-label="Колір ${i + 1}"></button>`).join("")}</div>${no ? `<p>${no}</p>` : ""}<div class="acts"><button class="b" data-a="buy:${id}:${c || ""}" ${no ? "disabled" : ""}>КУПИТИ</button><button class="b w" data-a="salon">НАЗАД</button></div>`);
}
function docs(msg) { win(`<h2>Документи</h2>${msg ? `<p>${msg}</p>` : ""}${S.pass ? `<div class="doc"><img src="${facePic(S.ch)}" alt=""><div>ПАСПОРТ<br>${esc(S.name)}<br>м. Київ</div></div>` : "<p>Паспорта ще немає.</p>"}${["A", "B"].filter(k => S.lic[k]).map(k => `<div class="doc y"><img src="${facePic(S.ch)}" alt=""><div>ПОСВІДЧЕННЯ ВОДІЯ<br>${esc(S.name)}<br>Категорія ${k}</div></div>`).join("") || "<p>Прав водія ще немає.</p>"}<div class="acts"><button class="b" data-a="close">ДОБРЕ</button></div>`); }
function menu() {
  let h = `<h2>Меню</h2><h3>Мій транспорт</h3>`;
  if (S.scoot) h += row(carPic("scoot"), V.scoot.n, S.scoot.free ? "Оренда безкоштовна" : `Лишилось ${Math.ceil(S.scoot.left / 60)} хв`, `<button class="b" data-a="callscoot">СЮДИ</button>`);
  S.cars.forEach((c, i) => h += row(carPic(c.id, c.c), V[c.id].n, `до ${Math.round(V[c.id].max * 3.6)} км/год`, `<button class="b" data-a="call:${i}">СЮДИ</button>`)); if (!S.scoot && !S.cars.length) h += "<p>Поки порожньо. Почни з оренди скутера.</p>";
  h += `<h3>Робота</h3><p>${job ? "Ти вже на роботі." : S.fines.length >= 3 ? "Таксі не працює, поки є 3 несплачені штрафи. Сплати їх у банку." : "Таксі: сядь у своє авто й вези пасажирів."}</p><div class="acts">${job ? `<button class="b w" data-a="quit">КИНУТИ РОБОТУ</button>` : `<button class="b" data-a="taxi" ${taxiCar() && S.fines.length < 3 ? "" : "disabled"}>ПОЧАТИ ТАКСІ</button>`}</div>`;
  h += `<h3>Інше</h3><div class="acts"><button class="b w" data-a="map">КАРТА</button><button class="b w" data-a="docs">ДОКУМЕНТИ</button><button class="b w" data-a="set">НАЛАШТУВАННЯ</button></div><h3>Скоро в грі</h3><p>Львів, Одеса, Дніпро, Донецьк та гра онлайн.</p>`; win(h);
}
function settings() { const s = S.set, b = (a, n) => `<button class="b w" data-a="${a}">${n}</button>`; win(`<h2>Налаштування</h2><div class="acts">${b("snd", "ЗВУК: " + (s.snd ? "Є" : "НЕМА"))}${b("shd", "ТІНІ: " + (s.shadow ? "Є" : "НЕМА"))}${b("px", "ПІКСЕЛІ: " + ({ 1: "ДРІБНІ", 1.5: "СЕРЕДНІ", 2: "ВЕЛИКІ" }[s.px] || "ДРІБНІ"))}</div><h3>Нова гра</h3><p>Усі гроші, права й машини зникнуть.</p><div class="acts">${b("wipe", "ПОЧАТИ СПОЧАТКУ")}</div>`); }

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
const signPic = k => signArt(k).toDataURL();
function signArt(k) {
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
  });
}
let quiz;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function ask() { const q = quiz.q[quiz.i]; quiz.o = shuffle([q[1], ...q[2]]); win(`<h2>Знак ${quiz.i + 1} з 5</h2><img class="sign" src="${signPic(q[0])}" alt=""><p>Що означає цей знак?</p>${quiz.o.map((o, i) => `<button class="b w ans" data-a="ans:${i}">${o}</button>`).join("")}`); }
function answer(i) { const q = quiz.q[quiz.i], ok = quiz.o[i] === q[1]; if (ok) { quiz.ok++; snd.coin(); } else snd.bad(); quiz.i++; win(`<h2>${ok ? "Правильно!" : "Не зовсім"}</h2><img class="sign" src="${signPic(q[0])}" alt=""><p>${q[3]}</p><div class="acts"><button class="b" data-a="next">ДАЛІ</button></div>`); }
function nextQ() { if (quiz.i < 5) return ask(); if (quiz.ok >= 4) { S.theory[quiz.cat] = true; save(); snd.win(); win(`<h2>Знаки здано: ${quiz.ok} з 5</h2><p>Тепер їзда: 6 позначок за 90 секунд.</p><div class="acts"><button class="b" data-a="drive:${quiz.cat}">ЗА КЕРМО</button></div>`); } else win(`<h2>Поки ${quiz.ok} з 5</h2><p>Треба хоча б 4. Тепер ти вже знаєш більше знаків.</p><div class="acts"><button class="b" data-a="learn:${quiz.cat}">ЩЕ РАЗ</button></div>`); }

function drawMap(g, w, h, x0, z0, scale, big) {
  const X = x => (x - x0) * scale + w / 2, Z = z => (z - z0) * scale + h / 2, R = (x, z, a, b, c) => { g.fillStyle = c; g.fillRect(Math.round(X(x - a / 2)), Math.round(Z(z - b / 2)), Math.ceil(a * scale), Math.ceil(b * scale)); };
  g.fillStyle = "#79b356"; g.fillRect(0, 0, w, h); R(E + 47, 0, 66, 900, "#3f8fd0"); for (const { a, b, d } of EDGES) R(node(a) + d[0] * B / 2, node(b) + d[1] * B / 2, d[0] ? B + 12 : 12, d[0] ? 12 : B + 12, "#5a5f6b");
  for (const [i, j] of BLOCKS) R(cen(i), cen(j), 48, 48, "#d3cdbb"); for (const [x, z] of parks) R(x, z, 46, 46, "#6fb04c"); for (const b of boxes) R((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, b.x1 - b.x0, b.z1 - b.z0, "#a39b86");
  const s = 9, dot = (x, z, c, q = s) => { const px = clamp(Math.round(X(x)), 10, w - 10), pz = clamp(Math.round(Z(z)), 10, h - 10); g.fillStyle = "#10182c"; g.fillRect(px - q / 2 - 1, pz - q / 2 - 1, q + 2, q + 2); g.fillStyle = c; g.fillRect(px - q / 2, pz - q / 2, q, q); };
  for (const k in poi) if (big || (Math.abs(X(poi[k].x) - w / 2) < w / 2 && Math.abs(Z(poi[k].z) - h / 2) < h / 2)) dot(poi[k].x, poi[k].z, poi[k].c); for (const c of CAMS) dot(c.x, c.z, "#ffd23f", 5); for (const c of POSTS) dot(c.x, c.z, "#4aa3ff", 7); for (const o of [mine, rental]) if (o && o !== P.veh) dot(o.x, o.z, "#fff", 6);
  const t = goal(); if (t.x !== undefined) { dot(t.x, t.z, "#ffffff", 17); dot(t.x, t.z, "#ff5a4a", 11); dot(t.x, t.z, "#ffffff", 3); }
  g.save(); g.translate(X(P.x), Z(P.z)); g.rotate(-P.h); g.fillStyle = "#10182c"; g.beginPath(); g.moveTo(0, s + 1); g.lineTo(-s + .5, -s); g.lineTo(s - .5, -s); g.fill(); g.fillStyle = "#ffd23f"; g.beginPath(); g.moveTo(0, s - 1.5); g.lineTo(-s + 2, -s + 1.2); g.lineTo(s - 2, -s + 1.2); g.fill(); g.restore();
}
function map() {
  win(`<h2>Карта</h2><div class="mapw"><canvas id="big" width="600" height="340"></canvas><div><p>Маленькі жовті: камери. Блакитні: блокпости.</p><p style="margin-top:8px">Куди їдемо?</p><div class="acts">${Object.keys(poi).map(k => `<button class="b w" data-a="way:${k}"><span style="color:${poi[k].c}">■</span> ${poi[k].n}</button>`).join("")}${way ? `<button class="b" data-a="noway">ПРИБРАТИ ЦІЛЬ</button>` : ""}</div></div></div>`);
  drawMap($("big").getContext("2d"), 600, 340, -120, 0, 600 / 880, true);
}
const DO = {
  close: closeWin, menu, map, docs: () => docs(), set: settings, salon: () => UI.salon(), next: nextQ,
  rentgo() { const free = level() < 3; if (!free) { if (rich() < 5000) return; spend(5000); } S.scoot = free ? { free: true } : { left: 900 }; S.rented = true; DO.callscoot(); save(); },
  callscoot() { if (exam) return toast("Спочатку закінчи іспит."); closeWin(); if (P.veh) leave(); drop(rental); rental = makeVehicle("scoot"); place(rental, roadSpot(P.x, P.z)); toast("Скутер стоїть на дорозі поруч."); snd.tap(); },
  call(i) { if (exam) return toast("Спочатку закінчи іспит."); const c = S.cars[i]; closeWin(); if (P.veh) leave(); drop(mine); mine = makeVehicle(c.id, c.c); place(mine, roadSpot(P.x, P.z)); toast(`${V[c.id].n} чекає на дорозі поруч.`); snd.tap(); },
  passgo() { const n = $("nm").value.trim(); if (!n) { $("nm").focus(); return; } S.name = n; S.pass = true; snd.win(); save(); docs("Паспорт готовий!"); },
  pizzago() { closeWin(); takePizza(); }, taxi() { closeWin(); takeTaxi(); }, quit() { endJob(); closeWin(); toast("Роботу скасовано."); },
  pay(k) { const p = k === "A" ? 3000 : 5000; if (rich() < p || S.paid[k]) return; spend(p); S.paid[k] = true; save(); DO.learn(k); },
  learn(k) { if (S.theory[k]) return win(`<h2>Іспит з їзди</h2><p>6 позначок за 90 секунд.</p><div class="acts"><button class="b" data-a="drive:${k}">ЗА КЕРМО</button></div>`); quiz = { cat: k, q: shuffle(SIGNS).slice(0, 5), i: 0, ok: 0 }; ask(); },
  drive: startDrive, ans: i => answer(+i), look,
  buy(id, c) { const v = V[id]; if (rich() < v.price || !S.lic[v.k === "moto" ? "A" : "B"] || S.cars.some(q => q.id === id)) return; spend(v.price); S.cars.push({ id, c: c || v.c }); snd.win(); save(); DO.call(S.cars.length - 1); toast(`Вітаю! ${v.n} твій!<br>Він на дорозі поруч.`, 4000); },
  put(v) { const n = v === "all" ? S.money : +v; if (n > S.money) return; S.money -= n; S.bank += n; snd.coin(); save(); UI.bank(); },
  take(v) { const n = v === "all" ? S.bank : +v; if (n > S.bank) return; S.bank -= n; S.money += n; snd.coin(); save(); UI.bank(); },
  fine(i) { if (payFines(+i)) UI.bank(); }, showdocs: checked, postgo() { closeWin(); openPost(post); }, postpay() { if (payFines()) DO.postgo(); },
  way(k) { way = poi[k]; closeWin(); }, noway() { way = null; closeWin(); },
  snd() { S.set.snd = !S.set.snd; save(); settings(); }, shd() { S.set.shadow = !S.set.shadow; applySet(); save(); settings(); }, px() { S.set.px = { 1: 1.5, 1.5: 2, 2: 1 }[S.set.px] || 1; applySet(); save(); settings(); },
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
  addEventListener("keydown", e => { if (!started) return; if (e.code === "Escape" && paused) return $("x").classList.contains("hide") ? undefined : closeWin(); if (paused || e.target.tagName === "INPUT") return; if (KM[e.code]) { keys[KM[e.code]] = true; e.preventDefault(); } if (e.repeat) return; if (e.code === "KeyE") $("act").click(); if (e.code === "KeyF") $("ent").click(); if (e.code === "KeyH") snd.horn(); if (e.code === "KeyM") map(); });
  addEventListener("keyup", e => { if (KM[e.code]) keys[KM[e.code]] = false; }); addEventListener("blur", resetInput); addEventListener("contextmenu", e => e.preventDefault());
}
let actFn = null, entFn = null; $("act").onclick = () => actFn && actFn(); $("ent").onclick = () => entFn && entFn(); $("horn").onclick = () => snd.horn(); $("menu").onclick = menu; $("mm").onclick = map;
function hudMode() { const v = P.veh; $("ped").classList.toggle("hide", !v); $("horn").classList.toggle("hide", !v); $("spd").classList.toggle("hide", !v); $("side").classList.toggle("solo", !v); }
let hudT = 0;
const put = (el, h) => { if (el.__h !== h) { el.__h = h; el.innerHTML = h; } };
function hud(dt) {
  if ((hudT -= dt) > 0) return; hudT = .1; const l = level(), g = goal();
  put($("money"), uah(S.money)); put($("lvl"), "Рівень " + l + (S.bank ? "<br>Банк: " + uah(S.bank) : "") + (S.fines.length ? `<br><b class="bad">Штрафи: ${S.fines.length}</b>` : "")); $("xp").firstElementChild.style.width = (S.xp - need(l)) / (need(l + 1) - need(l)) * 100 + "%";
  put($("goal"), g.t + (g.x !== undefined ? ` <b>${Math.round(dist(P, g))} м</b>` : "")); if (P.veh) { const k = Math.abs(Math.round(P.v * 3.6)), c = camNear(); put($("spd"), (c ? `<b class="${k > LIMIT ? "bad" : "yel"}">КАМЕРА ${LIMIT}</b><br>` : "") + k + " км/год"); }
  beam.visible = g.x !== undefined && dist(P, g) > 4; if (beam.visible) beam.position.set(g.x, 0, g.z); for (const k in poi) if (poi[k].m) poi[k].m.visible = !beam.visible || g.x !== poi[k].x || g.z !== poi[k].z; if (way && dist(P, way) < 9) { toast(`Ти на місці: ${way.n}`); way = null; }
  drawMap($("mm").getContext("2d"), 104, 104, P.x, P.z, .56);
  // що можна зробити поруч
  actFn = null; if (!exam && Math.abs(P.v) < 7) for (const k in poi) if (!poi[k].look && dist(P, poi[k]) < 5.5) { actFn = () => { snd.tap(); UI[k](); }; put($("act"), poi[k].n); }
  $("act").classList.toggle("hide", !actFn);
  entFn = null; let n = "";
  if (P.veh) { if (Math.abs(P.v) < 3) { entFn = leave; n = "ВИХІД"; } } else { const v = [mine, rental].filter(q => q && dist(q, P) < 4).sort((a, b) => dist(a, P) - dist(b, P))[0]; if (v) { n = "СІСТИ"; entFn = () => { const c = V[v.id].k === "car" ? "B" : "A"; if (v !== rental && !S.lic[c]) return toast(`Потрібні права ${c}.`); snd.tap(); enter(v); }; } }
  $("ent").classList.toggle("hide", !entFn && !P.veh); $("ent").disabled = !entFn; put($("ent"), P.veh ? "ВИХІД" : n);
}

/* ---------- картинка ---------- */
const cam = new T.PerspectiveCamera(60, 1, .3, 300); let R;
try { R = new T.WebGLRenderer({ canvas: $("c"), antialias: false }); } catch (e) { $("ld").textContent = "Цей браузер не вміє показувати 3D. Спробуй Chrome."; return; }
R.shadowMap.type = T.BasicShadowMap;
let bump = 0;
function size() { // Один піксель гри = ціле число пікселів екрана, тоді всі квадратики рівні.
  const w = innerWidth, h = innerHeight, dpr = devicePixelRatio || 1, k = Math.max(1, Math.round((S.set.px + bump) * dpr)), cw = Math.ceil(w * dpr / k), ch = Math.ceil(h * dpr / k), st = $("c").style;
  R.setPixelRatio(1); R.setSize(cw, ch, false); st.width = cw * k / dpr + "px"; st.height = ch * k / dpr + "px"; cam.aspect = w / h; cam.fov = w < h ? 72 : 56; cam.updateProjectionMatrix(); }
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
  drivers(dt); people(dt); jobs(dt); examStep(dt); law(dt);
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
$("go").onclick = () => { audio(); push(P, .4); $("start").classList.add("hide"); $("hud").classList.remove("hide"); started = true; paused = false; hudMode(); hud(9); save(); saver = setInterval(save, 5000); if (!was) toast("Привіт у Києві!<br>Попереду магазин «Скутери». Прямуй до червоного стовпа.", 5000); };
addEventListener("pagehide", () => { if (started) save(); });
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
requestAnimationFrame(frame);
// Для перевірок у браузері (scripts/check.mjs).
window.uam = { CAMS, POSTS, law, owed, info: () => ({ ...R.info.render, px: [R.domElement.width, R.domElement.height] }), cam: (y, p) => { camYaw = y; camPitch = p; dragT = 9; }, S, P, inp, poi, step, goal, TRACK, BLOCKS, get job() { return job; }, get exam() { return exam; }, get mine() { return mine; }, get rental() { return rental; }, traffic, pause: v => { paused = v; } };
})();
