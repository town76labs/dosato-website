// Sayfadaki tek canlı çizgi. Şekiller ve renkler uygulamanın onaylı çizgisinden gelir (taslak/ekranlar/cizgi.js, basari.js, yazi.js, ekran/nasil.js).
// Nokta: [x, y, opaklık, kalınlık]
export const TAU = Math.PI * 2, PI = Math.PI;
export const ara = (a, b, t) => a + (b - a) * t;
export const kis = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const yumus = t => t * t * (3 - 2 * t);
export const dizi = (n, f) => Array.from({ length: n }, (_, i) => f(n > 1 ? i / (n - 1) : 0, i));
export const az = matchMedia('(prefers-reduced-motion: reduce)');

export class Yay {
  constructor(x, k, c) { this.x = this.h = x; this.v = 0; this.k = k; this.c = c; }
  adim(dt) { if (az.matches) { this.v = 0; return this.x = this.h; } const n = Math.ceil(dt / .008), d = dt / n; for (let i = 0; i < n; i++) { this.v += ((this.h - this.x) * this.k - this.v * this.c) * d; this.x += this.v * d; } return this.x; }
}

const SICAK = [[255, 176, 32], [255, 106, 44], [255, 62, 84], [255, 72, 150]], N = 512;
const renkler = dizi(N, (_, i) => { const u = i / N, t = (u < .5 ? u * 2 : 2 - u * 2) * 3, k = Math.min(2, t | 0), f = t - k; return SICAK[k].map((c, j) => c + (SICAK[k + 1][j] - c) * f); });
const yazili = renkler.map(c => `rgb(${c.map(Math.round)})`);
const yer = u => (((u % 1) + 1) % 1 * N) | 0;
const renk = (u, a, zemin) => a > .995 ? yazili[yer(u)] : `rgb(${renkler[yer(u)].map((c, i) => Math.round(ara(zemin[i], c, a)))})`;

// Çizgiyi basar: önce biçim (üstten geçen yerlerde iki yana boşluk), sonra sıcak renk. y0–y1 dışında kalan parçalar atlanır.
export function dok(cx, P, son, faz, { bas = 0, ust = [], bosluk = 8, zemin = [255, 255, 255], y0 = -1e9, y1 = 1e9 } = {}) {
  const dis = k => (P[k][1] < y0 && P[k + 1][1] < y0) || (P[k][1] > y1 && P[k + 1][1] > y1), kal = i => Math.round(P[i][3] * 2) / 2, ustte = i => ust.some(([a, b]) => i > a && i < b);
  const yol = (a, b) => { let acik = false; cx.beginPath(); for (let k = a; k < b; k++) { if (dis(k)) { acik = false; continue; } if (!acik) { cx.moveTo(P[k][0], P[k][1]); acik = true; } cx.lineTo(P[k + 1][0], P[k + 1][1]); } cx.stroke(); };
  cx.lineJoin = 'round'; cx.strokeStyle = '#000'; cx.globalCompositeOperation = 'source-over'; son = Math.min(son, P.length - 1);
  for (let i = bas; i < son;) {
    const m = ustte(i), w = kal(i); let j = i + 1; while (j < son && kal(j) === w && ustte(j) === m) j++;
    if (m && bosluk) { cx.globalCompositeOperation = 'destination-out'; cx.lineCap = 'butt'; cx.lineWidth = w + bosluk; yol(i, j); cx.globalCompositeOperation = 'source-over'; }
    cx.lineCap = 'round'; cx.lineWidth = w; yol(Math.max(bas, i - (m ? 1 : 0)), j); i = j;
  }
  cx.globalCompositeOperation = 'source-atop';
  for (let i = bas, n; i < son; i += n) { n = P[i][2] === P[Math.min(son, i + 4)][2] ? 4 : 1; const j = Math.min(son, i + n + 1), a = Math.max(bas, i - 2); /* solan yerde adım küçülür, basamak görünmez */ if (dis(i) && dis(j - 1)) continue; cx.lineCap = i < bas + 5 || i > son - 12 ? 'round' : 'butt'; cx.lineWidth = P[i][3] + 3; cx.strokeStyle = renk(faz(i), P[i][2], zemin); yol(a, j); }
  cx.globalCompositeOperation = 'source-over';
}

// Boşluğun bittiği uç alttaki kolun kenarını geçene kadar uzar; yoksa kolda basamak kalır.
const altinda = (P, i, o, alt, g0) => { const [x, y, , w] = P[i], l = Math.hypot(x - P[o][0], y - P[o][1]) || 1, g = (w + g0) / 2 / l, dx = (P[o][1] - y) * g, dy = (x - P[o][0]) * g; return alt.some(k => { const [a, b, , e] = P[k]; return Math.min(Math.hypot(a - x - dx, b - y - dy), Math.hypot(a - x + dx, b - y + dy)) < e / 2 + .5; }); };
const yakini = (P, i, son, m) => { const [x, y] = P[i], l = []; for (let k = 0; k < son; k++) if (Math.abs(P[k][0] - x) < m && Math.abs(P[k][1] - y) < m) l.push(k); return l; };
export const ustTam = (P, [a, b], g0) => {
  const A = Math.max(1, Math.floor(a) + 1), B = Math.min(P.length - 2, Math.ceil(b)), m = P[A][3] * 7, uz = (bas, y) => { const alt = yakini(P, bas, A - 8, m); let i = bas; for (let l = 0; l < m && i > 1 && i < P.length - 2; i += y) { if (!altinda(P, i, i - y, alt, g0)) return i; l += Math.hypot(P[i + y][0] - P[i][0], P[i + y][1] - P[i][1]); } return bas; };
  return [Math.min(a, uz(A, -1) - 1), Math.max(b, uz(B, 1))];
};

// f eğrisinin üstüne x=u noktasında gözlü ilmek atar
export function ilmekli(f, x0, x1, u, r, { alfa = () => 1, egim = 1, say = [340, 620, 340], w = 10 } = {}) {
  const P = [], [A0, B0, C0] = say, d = r * .42, e = 9, th = kis(Math.atan2(f(u + e) - f(u - e), 2 * e) * .6, -.5, .5) * egim, c = Math.cos(th), s = Math.sin(th), y = f(u), tg = Math.tan(th);
  const yr = (lx, ly) => [u + lx * c + ly * s, y + lx * s - ly * c], A = yr(-d, 0), B = yr(d, 0), duz = x => ara(f(x), y + (x - u) * tg, Math.exp(-(((x - u) / (r * 1.25)) ** 4)));
  for (let i = 0; i < A0; i++) { const x = ara(x0, A[0], i / A0); P.push([x, duz(x), alfa(x), w]); }
  for (let i = 0; i < B0; i++) { const p = i / B0 * TAU, [px, py] = yr(r * Math.sin(p) + d * (p / PI - 1), r * (1 - Math.cos(p))); P.push([px, py, 1, w]); }
  for (let i = 0; i < C0; i++) { const x = ara(B[0], x1, i / (C0 - 1)); P.push([x, duz(x), alfa(x), w]); }
  P.merkez = yr(0, r); P.r = r; P.ust = [A0 + B0 * .7, A0 + B0 + C0 * .012]; return P;
}

// n haftalık kayıt için n ilmekli tek çizgi; alttan girer, alttan çıkar
export function rozet(cx, cy, R, n, { say = 620, dolu = n, soluk = .16, w = 10 } = {}) {
  const k = n <= 4 ? 1.75 : n <= 12 ? 2.5 : 2.9, q0 = k / (n - 1), o = R / (1 + q0), q = q0 * o; const P = dizi(say, t => { const a = PI / 2 - t * TAU, b = -(n - 1) * a + PI + n * PI / 2; return [cx + o * Math.cos(a) + q * Math.cos(b), cy + o * Math.sin(a) + q * Math.sin(b), t * n <= dolu + 1e-6 ? 1 : soluk, w]; });
  P.taban = cy + o - q; return P;
}

export const yay = (cx, cy, r, a, b, n) => dizi(n + 1, t => { const f = ara(a, b, t); return [cx + r * Math.cos(f), cy + r * Math.sin(f)]; });
export const dogru = (a, b, n) => dizi(n + 1, t => [ara(a[0], b[0], t), ara(a[1], b[1], t)]);
export const bez = (...k) => dizi(41, t => { let l = k; while (l.length > 1) l = l.slice(1).map((p, i) => [ara(l[i][0], p[0], t), ara(l[i][1], p[1], t)]); return l[0]; });
const kivrim = (x, y, aci, boy, bend, n = 40) => { const P = [[x, y]]; let a = aci; for (let i = 0; i < n; i++) { const t = i / n, e = t < .42 ? 0 : (t - .42) / .58; a = aci + bend * e; x += Math.cos(a) * boy / n; y += Math.sin(a) * boy / n; P.push([x, y]); } return P; };

// Başarı anı: ilmeğin sapı yükselir ve d olur. sap 0 iken ilmek, 1 iken d.
export function dHarfi(f, x0, x1, u, R, { w = 14, sap = 1, hop = 0, bend = 0, say = [140, 90], gw = w } = {}) {
  const y = f(u), cy = y - R, sx = u + R, a = R * .75, s = kis(sap), son = ara(u, sx + a, s), en = R * 2.6;
  const g = x => { const d = x < u - R ? u - R - x : x > son + 2 ? x - son - 2 : 0, k = kis(1 - d / en); return k * k * (3 - 2 * k); }, tb = x => ara(f(x), y, g(x));
  const S = kivrim(sx, cy, -PI / 2, R * (2.1 + Math.abs(bend) * .22) * Math.max(0, sap), bend), ayak = [...dogru([sx, cy], [sx, y - a], 6), ...yay(sx + a, y - a, a, PI, PI / 2, 24).slice(1)], kapali = yay(u, cy, R, 0, PI / 2, ayak.length - 1);
  const yan = n => t => { const x = n ? ara(son, x1, t) : ara(x0, u, t); return [x, tb(x) - hop * g(x), 1, ara(w, gw, g(x))]; };
  const govde = [...yay(u, cy, R, PI / 2, 0, 24).slice(1), ...S.slice(1), ...[...S].reverse().slice(1), ...yay(u, cy, R, 0, TAU, 100).slice(1), ...ayak.map((p, i) => [ara(kapali[i][0], p[0], s), ara(kapali[i][1], p[1], s)]).slice(1)].map(p => [p[0], p[1] - hop, 1, gw]);
  const A = [...dizi(say[0], yan(0)), ...govde, ...dizi(say[1], yan(1)).slice(1)]; A.merkez = [u, cy - hop]; A.r = R; return A;
}

// "dosato" tek kalemde. Birim: harf gövdesinin yarıçapı 1, gövde merkezi y=0, taban y=1. Son o'nun tepesinde biter.
const O1 = 3.3, A_ = 7.86, T_ = 10.16; export const O2 = 12.26;
export function yazi(sol) {
  const p = [], H = PI / 2, ek = q => { for (const k of q) if (!p.length || Math.hypot(k[0] - p.at(-1)[0], k[1] - p.at(-1)[1]) > 1e-4) p.push(k); }, b = (...k) => { ek(bez(k[0], k[1], k[2], k[3])); for (let i = 3; i + 3 < k.length; i += 3) ek(bez(k[i], k[i + 1], k[i + 2], k[i + 3])); };
  const u = (x0, x1, y1 = 0) => b([x0, 0], [x0, .62], [ara(x0, x1, .2), 1], [ara(x0, x1, .5), 1], [ara(x0, x1, .8), 1], [x1, .62], [x1, y1]), x = O1 + 2.04;
  ek(dogru([-sol - 1, 1], [0, 1], 60)); ek(yay(0, 0, 1, H, H - 1.25 * TAU, 150)); ek(dogru([1, 0], [1, -2.75], 30)); ek(dogru([1, -2.75], [1, 0], 30));
  u(1, O1 - 1); ek(yay(O1, 0, 1, PI, PI + 1.25 * TAU, 150)); b([O1, -1], [O1 + .62, -1], [O1 + .84, -.82], [O1 + 1.2, -.82], [O1 + 1.58, -.82], [O1 + 1.82, -1.04], [x, -1.32]);
  b([x, -1.32], [x + .02, -.52], [x + .78, -.32], [x + .78, .28], [x + .78, .74], [x + .46, 1], [x + .02, 1], [x - .28, 1], [x - .5, .9], [x - .66, .7]); b([x - .66, .7], [x - .5, .9], [x - .28, 1], [x + .02, 1], [x + .8, 1], [A_ - 1, .8], [A_ - 1, 0]);
  ek(yay(A_, 0, 1, PI, PI + 1.5 * TAU, 170)); u(A_ + 1, T_); ek(dogru([T_, 0], [T_, -2.3], 24)); ek(dogru([T_, -2.3], [T_, 1], 30)); ek(dogru([T_, 1], [T_, -1], 20)); ek(dogru([T_, -1], [T_ - .78, -1], 10)); ek(dogru([T_ - .78, -1], [O2, -1], 30)); ek(yay(O2, 0, 1, -H, -H + TAU, 130)); return p;
}

export function monoton(d) {
  const n = d.length, m = [], s = []; for (let i = 0; i < n - 1; i++) s.push((d[i + 1][1] - d[i][1]) / (d[i + 1][0] - d[i][0])); m[0] = s[0]; m[n - 1] = s[n - 2]; for (let i = 1; i < n - 1; i++) m[i] = s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]);
  return x => { if (x <= d[0][0]) return d[0][1]; if (x >= d[n - 1][0]) return d[n - 1][1]; let i = 0; while (x > d[i + 1][0]) i++; const h = d[i + 1][0] - d[i][0], t = (x - d[i][0]) / h, a = t * t, b = a * t; return (2 * b - 3 * a + 1) * d[i][1] + (b - 2 * a + t) * h * m[i] + (3 * a - 2 * b) * d[i + 1][1] + (b - a) * h * m[i + 1]; };
}

// Gözler: açık, gülen ya da uyuyan. Her çift kendi kırpma saatini taşır.
export class Goz {
  constructor(renk = '#141210') { this.renk = renk; this.bak = [0, 0]; this.z = 1.5 + Math.random() * 3; this.ac = new Yay(0, 120, 20); this.hal = 'acik'; }
  ciz(cx, dt, [mx, my], r, hedef = [0, 0], { kapak = 0 } = {}) {
    const { bak } = this; for (let k = 0; k < 2; k++) bak[k] = az.matches ? 0 : ara(bak[k], hedef[k], 1 - Math.exp(-dt * 9)); this.z -= dt; if (this.z < 0) this.z = 2.4 + Math.random() * 3; this.ac.h = 1; const a = kis(this.ac.adim(dt), 0, 1.1), kp = this.z < .14 && !az.matches ? Math.abs(this.z / .07 - 1) : 1, ox = mx + bak[0] * r * .2, oy = my + bak[1] * r * .17;
    cx.fillStyle = cx.strokeStyle = this.renk; cx.globalAlpha = kis(a * 1.5); cx.lineCap = 'round';
    for (const s of [-1, 1]) {
      const ex = ox + s * r * .3; if (this.hal !== 'acik') { const y = this.hal === 'uyku' ? -1 : 1; cx.lineWidth = r * .11; cx.beginPath(); cx.arc(ex, oy + r * .08 * y, r * .15, y > 0 ? PI * 1.1 : PI * .1, y > 0 ? PI * 1.9 : PI * .9); cx.stroke(); continue; }
      const rx = r * .115, ry = Math.max(1.2, r * .2 * kp * a); if (kapak < .02) { cx.beginPath(); cx.ellipse(ex, oy, rx, ry, 0, 0, TAU); cx.fill(); continue; }
      const ust = oy - ry + ry * 1.04 * kapak, eg = r * .075 * kapak * s; cx.save(); cx.beginPath(); cx.moveTo(ex - rx * 2, ust - eg * 1.6); cx.lineTo(ex + rx * 2, ust + eg * 1.6); cx.lineTo(ex + rx * 2, oy + r); cx.lineTo(ex - rx * 2, oy + r); cx.clip(); cx.beginPath(); cx.ellipse(ex, oy, rx, ry, 0, 0, TAU); cx.fill(); cx.restore();
      if (kp > .5) { cx.lineWidth = r * .07; cx.beginPath(); cx.moveTo(ex - rx * 1.5, ust - eg); cx.lineTo(ex + rx * 1.5, ust + eg); cx.stroke(); }
    }
    cx.globalAlpha = 1;
  }
}

// İmleç nerede? Dokunmatikte gözler son dokunulan yere, sonra yavaşça öne bakar.
export const imlec = { x: 0, y: 0, z: 0 };
for (const o of ['pointermove', 'pointerdown']) addEventListener(o, e => { imlec.x = e.clientX; imlec.y = e.clientY; imlec.z = performance.now(); }, { passive: true });
// x, y: gözün ekrandaki yeri
export const bakis = (x, y) => { if (!imlec.z || performance.now() - imlec.z > 6000) return [0, 0]; const dx = imlec.x - x, dy = imlec.y - y, l = Math.hypot(dx, dy) || 1, k = Math.min(1, l / 160); return [dx / l * k, dy / l * k]; };
export const tuval = (cv, w, h) => { const d = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } const cx = cv.getContext('2d'); cx.setTransform(d, 0, 0, d, 0, 0); cx.clearRect(0, 0, w, h); return cx; };
