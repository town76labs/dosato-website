// Sayfanın çizgisi: bölümleri yukarıdan aşağıya dolaşır, kaydırdıkça önden çizilir.
import { TAU, Yay, ara, az, bakis, bez, dHarfi, dizi, dok, Goz, ilmekli, imlec, kis, O2, tuval, ustTam, yay, yazi, yumus } from './cizgi.js';
import { sahne } from './sahne.js';
import { nasil } from './nasil.js';

const V = JSON.parse(document.getElementById('veri').textContent), $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const ana = $('main'), kap = $('.iplik'), BOY = 900, TEN = '#141210', ACIK = '#f6f3ee', KOYU = [20, 18, 16];
let W = 0, dar = false, K = 12, parcalar = [], kalem = 0, acilis = 0, karolar = [];

const kutu = s => { const k = typeof s === 'string' ? $(s) : s, r = k.getBoundingClientRect(), a = ana.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; };
// Bir parçayı hazırlar: boyunca uzunluk, renk yeri (u0'dan başlar, dalga: bir renk turunun boyu), çizilme sırası
function parca(P, { u0, u1, dalga = dar ? 1500 : 3600, akis = 1, goz = [], ust, bosluk = 8, zemin, canli, gecis = [], U, tetik } = {}) {
  const L = new Float64Array(P.length), Y = new Float64Array(P.length); let t = -1e9; for (let i = 0; i < P.length; i++) { if (i) L[i] = L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); t = Math.max(t, P[i][1]); Y[i] = tetik ?? t; }
  const uz = L.at(-1), once = parcalar.at(-1), b = u0 ?? (once ? once.uSon : .5), f = U || (i => u1 === undefined ? b - L[i] / dalga : ara(b, u1, L[i] / uz)), ys = P.map(p => p[1]);
  const q = { P, L, Y, uz, bas: once ? once.bas + once.uz : 0, U: Float32Array.from(P, (_, i) => f(i)), uSon: f(P.length - 1), akis, goz, ust: ust ? [ustTam(P, ust, bosluk)] : [], bosluk, zemin, canli, gecis, ust0: Math.min(...ys) - 90, alt0: Math.max(...ys) + 90 }; parcalar.push(q); return q;
}

// Telefonun içindeki çizgi: noktalar uygulamanın kendi ekranından alındı, telefonun sayfadaki yerine taşınır
const telefonda = (V, R, w) => { const o = R.w / 390, P = V.P.filter(p => p[0] >= 0 && p[0] <= 390).map(([x, y, , k]) => [R.x + x * o, R.y + y * o, 1, k * o * (w || 1)]); P.o = o; return P; };
const kalinlas = (P, a, b) => { const l = P.length - 1; P.forEach((p, i) => { p[2] = 1; p[3] = ara(a, b, yumus(i / l)); }); return P; };

const hop = new Yay(0, 220, 13), sap = new Yay(0, 150, 13), dGoz = new Goz(), kapali = new Goz(ACIK), doruk = new Goz(); let dHop = 0, kapaliZ = 0;

function kur() {
  W = ana.clientWidth; dar = W < 860; K = kis(W * .0098, 8, 15); parcalar = []; const D = W + 60;
  // 1. Giriş: çizgi soldan girer, "dosato" yazar, telefonun ana ekranından geçip sağdan çıkar
  {
    const Y = kutu('.yazi'), o = Y.w / (O2 + 2.1), x0 = Y.x + 1.05 * o, y0 = Y.y + 2.95 * o, R = kutu('#t-ana img'), q = yazi((x0 + 60) / o - 1).map(([x, y]) => [x0 + x * o, y0 + y * o, 1, .4 * o]), A = q.at(-1), w = .4 * o;
    const T = telefonda(V.ana, R), ok = T[0], renkY = P => i => .47 - .33 * kis(P[i][0] / (Y.x + Y.w)), g = { yer: () => [x0 + O2 * o, y0], r: o, z: new Goz(), son: q.length - 20 };
    const m = V.ana.merkez, G = { r: V.ana.r * T.o, z: new Goz(), telefon: true }, kesik = V.ana.dugum, i0 = V.ana.P.findIndex(p => p[0] >= 0);
    const telP = son => { const cik = kalinlas(bez(son, [son[0] + 40, son[1]], [D - 60, son[1] + (dar ? 0 : 14)], [D, son[1] + (dar ? 0 : 10)]), son[3], K); return cik.slice(1); };
    const bagla = (P, bas) => { const dm = bas - i0, [a, b] = kesik.map(k => k + dm); G.yer = () => [R.x + m[0] * T.o, R.y + m[1] * T.o - hop.x * T.o]; G.son = b; return { ust: [a + .7 * (b - a), b + 6], bosluk: 8 * T.o, canli: s => { hop.adim(s); if (Math.abs(hop.x) < .01 && Math.abs(hop.v) < .01) return P; return P.map((p, i) => { const u = i < a ? a - i : i > b ? i - b : 0, k = kis(1 - u / 26); return k ? [p[0], p[1] - hop.x * T.o * k * k, 1, p[3]] : p; }); } }; };
    if (dar) {
      const P = [...q, ...kalinlas(bez(A, [A[0] + o, A[1]], [D - 40, A[1] + .15 * o], [D, A[1] + .1 * o]), w, w * .8).slice(1)]; parca(P, { U: renkY(P), akis: 0, goz: [g] });
      const gir = kalinlas(bez([-60, ok[1]], [-20, ok[1]], [R.x - 20, ok[1]], ok), K, ok[3]), Q = [...gir.slice(0, -1), ...T, ...telP(T.at(-1))]; parca(Q, { goz: [G], u0: .1, ...bagla(Q, gir.length - 1) });
    } else {
      const x1 = A[0] + 1.35 * o, B = kalinlas([...bez(A, [A[0] + .45 * o, A[1]], [A[0] + .9 * o, A[1]], [x1, A[1] + .04 * o]), ...bez([x1, A[1] + .04 * o], [ara(x1, ok[0], .5), A[1] + .1 * o], [ara(x1, ok[0], .45), ok[1]], ok).slice(1)], w, ok[3]);
      const P = [...q, ...B.slice(1, -1), ...T, ...telP(T.at(-1))]; parca(P, { U: (f => i => P[i][0] <= Y.x + Y.w ? f(i) : .14 - (P[i][0] - Y.x - Y.w) / 5200)(renkY(P)), akis: 0, goz: [g, G], ...bagla(P, q.length + B.length - 2) });
    }
    acilis = parcalar[0].uz;
  }
  // 2. Doz: sağdan döner, telefonun arkasından geçer, d olur
  {
    const R = kutu('.dkutu'), r = Math.min(R.h / 4.1, R.w * (dar ? .2 : .29)), tb = R.y + R.h - K, x = R.x + R.w * .46, f = v => tb + Math.sin(v * .006) * K * .5, yap = (s, h, b) => { const P = dHarfi(f, -60, D, x, r, { w: K, gw: Math.max(K * 1.5, r * .27), sap: s, hop: h, bend: b }), M = P.merkez; P.reverse(); P.merkez = M; return P; }, P = yap(1, 0, -.08); let z = 0;
    const q = parca(P, { goz: [{ yer: () => q.simdi.merkez, r: r * .95, z: dGoz, son: 60 }], canli: s => { const bitti = kalem >= q.bas + q.uz * .96; sap.h = bitti ? 1 : 0; sap.adim(s); if (bitti) z += s; dGoz.hal = sap.x > .5 ? 'gul' : 'acik'; const h = az.matches ? 0 : bitti && z < 2.6 ? Math.max(0, Math.sin((z - .15) / .8 * Math.PI)) * [1, .6, .35][Math.min(2, (z - .15) / .8 | 0)] : 0; dHop *= Math.exp(-s * 5); return yap(sap.x, (h + dHop) * r * .4, (az.matches ? 0 : Math.sin(z * 1.25) * .1) - .08 - h * .3); } });
  }
  // 3. Yemek: soldan girer, tabağın etrafını dolaşır, sağdan çıkar
  {
    const R = kutu('.tabak'), o = R.w / 310, T = V.tabak.map(([x, y, w]) => [R.x + x * R.w, R.y + y * R.h, 1, w * o * .92]), a = T[0], b = T.at(-1), z = kutu('.yemek .toplam'), ys = dar ? b[1] : Math.max(b[1], z.y + z.h + 40), P = [ // çıkan çizgi sağdaki yazının altından geçer
      ...kalinlas(bez([-60, a[1]], [R.x * .3, a[1]], [R.x * .8, a[1]], a), K, a[3]).slice(0, -1), ...T, ...kalinlas(bez(b, [ara(b[0], D, .22), b[1] + (dar ? 0 : 20)], [ara(b[0], D, .3), ys], [D, ys]), b[3], K).slice(1)], e = $$('.tabak span');
    parca(P, { u0: .02, dalga: dar ? 2600 : 4600, gecis: e.map((k, i) => [40 + T.length * [.3, .52, .7, .94][i] | 0, k]) });
  }
  // 4. Doktor raporu: iki sayfanın kendi çizgilerini birbirine bağlar
  {
    const [A, B] = $$('.kagitlar img').map(kutu), k = V.kagit, no = (R, q) => [R.y + q[0] * R.h, Math.max(3, q[1] * R.h)], [y1, w1] = no(A, k.sag[0]), [y2, w2] = no(A, k.sag[1]), [y3, w3] = no(B, k.sol2), [y4, w4] = no(B, k.sag2), s1 = A.x + A.w - 1, sol2 = B.x + 1, s2 = B.x + B.w - 1;
    parca(kalinlas(bez([D, y1], [ara(D, s1, .4), y1], [ara(D, s1, .7), y1], [s1, y1]), K, w1), { u0: .2, u1: .5, akis: 0 });
    if (dar) { parca(kalinlas(bez([s1, y2], [s1 + 12, y2], [D - 30, y2], [D, y2]), w2, w2), { u0: .1, u1: .06, akis: 0 }); parca(kalinlas(bez([-60, y3], [-30, y3], [sol2 - 12, y3], [sol2, y3]), w3, w3), { u0: .44, u1: .5, akis: 0 }); }
    else parca(kalinlas(bez([s1, y2], [ara(s1, sol2, .6), y2], [ara(s1, sol2, .4), y3], [sol2, y3]), w2, w3), { u0: .1, u1: .5, akis: 0 });
    parca(kalinlas(bez([s2, y4], [s2 + 20, y4], [D - 30, y4], [D, y4]), w4, K), { u0: .08, u1: .02, akis: 0 });
  }
  // 5. Kartların arkası
  { const R = kutu('.raf'), y = R.y + R.h * .62; parca(dizi(120, t => [ara(D, -60, t), y + Math.sin(t * 9) * 3, 1, K]), {}); }
  // 6. Gizlilik: gözünü kapatan ilmek
  {
    const R = kutu('.uyuyan'), r = R.h / 2.25, tb = R.y + R.h - K, w = Math.max(K * 1.7, r * .2), f = x => tb + Math.sin(x * .005) * K * .4, P = ilmekli(f, -60, D, R.x + R.w / 2, r, { w, say: [160, 260, 160] });
    const q = parca(P, { ust: P.ust, bosluk: w * .55, goz: [{ yer: () => P.merkez, r: r * .96, z: kapali, son: 420 }], zemin: KOYU, canli: s => { kapaliZ = q.son > 420 ? kapaliZ + s : 0; kapali.hal = kapaliZ > 1.5 || az.matches ? 'uyku' : 'acik'; return P; } });
  }
  // 7. Son: ufuktan doğan koca ilmek
  {
    const R = kutu('.dogan'), r = Math.min(R.w * .42, R.h * .86), w = r * .2, cx = R.x + R.w / 2, cy = R.y + w * .6 + r, P = yay(cx, cy, r, Math.PI * 1.04 - .5, TAU + .46, 260).map(p => [...p, 1, w]);
    parca(P, { u0: .56, u1: .06, akis: .5, tetik: R.y + R.h * .3, goz: [{ yer: () => [cx, cy - r * .3], r: r * 1.02, z: doruk, son: 200 }] });
  }
  // Karolar: sayfa boyunca dizili tuvaller; yalnız görünenler boyanır
  const H = ana.scrollHeight, n = Math.ceil(H / BOY); kap.style.height = H + 'px'; while (karolar.length < n) { const c = document.createElement('canvas'); c.style.top = karolar.length * BOY + 'px'; kap.append(c); karolar.push({ c, dolu: false }); } while (karolar.length > n) karolar.pop().c.remove();
  for (const k of karolar) k.dolu = false; if (az.matches) kalem = 1e9;
}

// Kalem, kaydırılan yere kadar olan çizgiyi sırayla çizer
function yurut(dt, ust, vh) {
  const sinir = ust + vh * .84, alt = ust + vh > ana.scrollHeight - 40; let hedef = acilis; // ad, ekran ne kadar kısa olursa olsun açılışta yazılır
  for (const q of parcalar) { if (alt || q.Y.at(-1) <= sinir) { hedef = q.bas + q.uz; continue; } let i = 0; while (i < q.Y.length && q.Y[i] <= sinir) i++; if (i) hedef = Math.max(acilis, q.bas + q.L[i - 1]); if (q.Y[0] > sinir) break; }
  const kalan = hedef - kalem; if (kalan <= 0) return; const ilk = kalem < acilis, k = dar ? .5 : 1; if (kalan > 9000) kalem = hedef - 3000; kalem = Math.min(hedef, kalem + dt * (ilk ? 1750 * W / (dar ? 900 : 1440) : kis(kalan * 2.2, 1300 * k, 7000)));
}

// Tabaktaki yiyecekler bulundukça protein ve lif toplanır
const PAY = [[37.2, 0], [4.65, 6.75], [9, 0], [1.5, 2.25]], toplam = [new Yay(0, 90, 18), new Yay(0, 90, 18)], hane = $$('[data-say]');
const say = () => { const e = $$('.tabak span'); toplam.forEach((y, i) => { y.h = e.reduce((a, k, j) => a + (k.classList.contains('var') ? PAY[j][i] : 0), 0); }); };
const saydir = dt => toplam.forEach((y, i) => { const m = '≈' + Math.round(Math.max(0, y.adim(dt))); if (hane[i].textContent !== m) hane[i].textContent = m; });

let z = 0;
function ciz(dt) {
  const ust = -ana.getBoundingClientRect().top, vh = innerHeight; if (!az.matches) { yurut(dt, ust, vh); z += dt; }
  const gor = parcalar.filter(q => q.alt0 > ust - 60 && q.ust0 < ust + vh + 60 && kalem > q.bas);
  for (const q of gor) { q.simdi = q.canli ? q.canli(dt) : q.P; q.son = kalem >= q.bas + q.uz ? q.P.length - 1 : (() => { const l = kalem - q.bas; let a = 0, b = q.L.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (q.L[m] <= l) a = m; else b = m - 1; } return a; })(); for (const [i, k] of q.gecis) if (k.classList.contains('var') !== q.son >= i) { k.classList.toggle('var', q.son >= i); say(); } }
  karolar.forEach((k, i) => {
    const y = i * BOY, icte = y + BOY > ust - 40 && y < ust + vh + 40; if (!icte) { if (k.dolu && (y + BOY < ust - vh * 2 || y > ust + vh * 3)) { k.c.width = k.c.height = 0; k.dolu = false; } return; }
    const cx = tuval(k.c, W, BOY); k.dolu = true; cx.save(); cx.translate(0, -y);
    for (const q of gor) { if (q.alt0 < y || q.ust0 > y + BOY || q.son < 1) continue; const s = q.akis ? z * .035 * q.akis : Math.sin(z * .5) * .025, g = q.simdi.length !== q.P.length; dok(cx, q.simdi, g ? q.simdi.length - 1 : q.son, i => q.U[Math.min(i, q.U.length - 1)] - s, { ust: q.ust, bosluk: q.bosluk, zemin: q.zemin, y0: y - 120, y1: y + BOY + 120 }); }
    cx.restore();
  });
  saydir(dt);
  // Gözler tek kez ilerler; karo sınırında duran göz iki karoya da çizilir
  for (const q of gor) for (const g of q.goz) { if (q.son < g.son) continue; const [x, y] = g.yer(), b = bakis(x, y - ust), l = karolar.map((k, i) => [k, i * BOY]).filter(([k, t]) => k.dolu && y + g.r > t && y - g.r < t + BOY); l.forEach(([k, t], i) => { const cx = k.c.getContext('2d'); cx.save(); cx.translate(0, -t); g.z.ciz(cx, i ? 0 : dt, [x, y], g.r, b); cx.restore(); }); }
}

const S = sahne($('.sahne'), V), N = nasil($('.nasil'), V);
let once = 0, tek = 0; // çizgi yerindeyken renk akışı iki karede bir tazelenir
function dongu(t) {
  requestAnimationFrame(dongu); const dt = Math.min(.05, (t - once) / 1000 || .016); once = t; tek ^= 1;
  if (az.matches) { if (kirli) { kirli = false; ciz(.016); S.kare(.016); N.kare(.016); } return; } // hareket azaltılmışsa yalnız bir şey değişince çizilir
  const durgun = t - sonKay > 400 && kalem === sonKalem && Math.abs(hop.v) + Math.abs(sap.v) < .01 && t - imlec.z > 400; if (!durgun || tek) ciz(durgun ? dt * 2 : dt); sonKalem = kalem; S.kare(dt); N.kare(dt);
}
let sonKay = 0, sonKalem = -1, kirli = true; addEventListener('scroll', () => { sonKay = performance.now(); }, { passive: true }); for (const o of ['scroll', 'pointermove', 'pointerup', 'pointerleave', 'keydown']) addEventListener(o, () => { kirli = true; }, { passive: true });

const yenile = () => { kur(); S.kur(); N.kur(); kirli = true; };
let bek = 0; const boyut = new ResizeObserver(() => { clearTimeout(bek); bek = setTimeout(() => { if (ana.clientWidth !== W || Math.abs(ana.scrollHeight - kap.offsetHeight) > 1) yenile(); }, 80); });
(document.fonts?.ready || Promise.resolve()).then(() => { yenile(); boyut.observe(ana); document.documentElement.classList.add('hazir'); requestAnimationFrame(dongu); });

// ---- telefondaki ilmek ve d dokununca zıplar
$('#t-ana').addEventListener('click', () => { hop.v = 9; }); $('.dkutu').addEventListener('click', () => { dHop = 1.1; });

// ---- raf
{
  const raf = $('.raf'), git = y => { const w = raf.firstElementChild.offsetWidth + 16; raf.scrollBy({ left: y * w * (dar ? 1 : 2), behavior: az.matches ? 'auto' : 'smooth' }); }, dg = $$('.oklar button'), tazele = () => { dg[0].disabled = raf.scrollLeft < 8; dg[1].disabled = raf.scrollLeft > raf.scrollWidth - raf.clientWidth - 8; };
  dg[0].onclick = () => git(-1); dg[1].onclick = () => git(1); raf.addEventListener('scroll', tazele, { passive: true }); new ResizeObserver(tazele).observe(raf);
}

// ---- haber ver penceresi, dil menüsü
{
  const p = $('#haber'); $$('[data-haber]').forEach(b => b.addEventListener('click', e => { p.showModal(); if (e.detail) p.focus(); })); const disari = e => { const R = p.getBoundingClientRect(); return e.target === p && (e.clientX < R.left || e.clientX > R.right || e.clientY < R.top || e.clientY > R.bottom); }; let dis = false; // iç boşluğa dokunmak kapatmaz
  p.addEventListener('pointerdown', e => { dis = disari(e); }); p.addEventListener('click', e => { if ((dis && disari(e)) || e.target.closest('[data-kapat]')) p.close(); });
  const d = $('details.dil'); document.addEventListener('click', e => { if (!d.contains(e.target)) d.open = false; }); d.addEventListener('keydown', e => { if (e.key === 'Escape') { d.open = false; d.firstElementChild.focus(); } });
}
new IntersectionObserver(([e]) => document.documentElement.classList.toggle('inik', !e.isIntersecting), { rootMargin: '-72px 0px 0px' }).observe($('.yazi'));
// Üst çubuk aşağı inerken çekilir, yukarı çıkarken döner
{ let y0 = scrollY; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - y0) < 8) return; document.documentElement.classList.toggle('cekik', y > y0 && y > 120); y0 = y; }, { passive: true }); }
