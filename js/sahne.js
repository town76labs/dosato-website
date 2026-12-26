// Yapışan sahne: aynı çizgi kaydırdıkça kiloya, seviyeye ve on iki haftanın rozetine dönüşür.
import { TAU, Yay, ara, az, bakis, dizi, dok, Goz, ilmekli, kis, monoton, rozet, tuval, ustTam, yumus } from './cizgi.js';

const ZEMIN = [243, 241, 238], MUR = o => `rgba(20,18,16,${o})`, SAY = [340, 620, 340], GECIS = .2, YAN = matchMedia('(max-height:520px) and (min-aspect-ratio:4/3)'); // YAN: yan tutulan telefon, yazı solda, çizim sağda (sayfa.css ile aynı koşul)
export function sahne(kok, V) {
  const yap = kok.querySelector('.yap'), cv = kok.querySelector('canvas'), ornek = kok.querySelector('.ornek'), sekme = kok.querySelector('.sekme'), adim = [...kok.querySelectorAll('.adim')], sek = [...kok.querySelectorAll('[role=tab]')], gz = new Goz(), dil = V.dil;
  const sayi = (n, b = 1) => n.toLocaleString(dil, { minimumFractionDigits: b, maximumFractionDigits: b }), bugun = Date.UTC(2026, 11, 26), gun = g => new Intl.DateTimeFormat(dil, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(bugun + Math.round(g) * 864e5);
  const kiloF = monoton(V.kilo), sevF = monoton(V.sev), mn = 86, mx = 93.2, tepe = Math.max(...V.sev.map(s => s[1])), aile = getComputedStyle(document.body).fontFamily;
  let W = 0, H = 0, dar = false, yan = false, w = 12, r = 30, kucuk = 1, orta = 0, D = [], z = 0, goster = 0, ustte = null, secili = -1; const u = new Yay(0, 200, 26), G = [-84, -28, 0], uzerinde = { x: null };
  // Kilo ve seviye grafiğinin yeri. tb: taban, tv: en yüksek nokta. Olağan boylarda taslaktaki oran; yazıya değecekse çizim aşağı iner, sığmıyorsa ilmek ve değer küçülür
  const egri = [
    { oran: () => [.5, dar ? .74 : .77], pay: () => yan ? 76 : dar ? 69 : 80, sol: () => yan ? W * .5 : dar ? 26 : W * .08, sag: () => dar ? 58 : W * .13, bas: -84, T: 84, v: kiloF, t: x => (x - mn) / (mx - mn), dene: ['88,8', 'kg'] },
    { oran: () => [.52, dar ? .75 : .78], pay: () => yan ? 62 : dar ? 58 : 60, sol: () => yan ? W * .5 : dar ? 18 : W * .06, sag: () => dar ? 34 : W * .09, bas: -29, T: 36, v: sevF, t: x => x / tepe, dene: ['≈8,8', 'mg'] }];
  const eksen = (i, tv, tb) => { const { sol, sag, bas, T, v, t } = egri[i], a = sol(), en = W - a - sag(), gx = g => a + (g - bas) / T * en, xg = x => (x - a) / en * T + bas, y = x => ara(tb, tv, t(v(xg(x)))); return { a, gx, xg, y: x => ara(tb, tv, t(x)), f: yan ? x => x >= a ? y(x) : ara(orta, y(a), yumus(kis((x - a) / (W * .1) + 1))) : y }; };
  function kur() {
    W = yap.clientWidth; H = yap.clientHeight; yan = YAN.matches; dar = W < 760 || yan; w = kis(W * .011, 8, 15); const r0 = dar ? 23 : kis(W * .027, 23, 40), ust = sekme.parentNode.querySelector('.adimlar').offsetTop, alt = dar ? ornek.offsetTop : sekme.offsetTop, cx = cv.getContext('2d'), R = yap.getBoundingClientRect();
    const metin = adim.map(k => [k.firstElementChild, k.lastElementChild].map((e, i) => { const q = document.createRange(); q.selectNodeContents(e); const b = [...q.getClientRects()].filter(x => x.width); return { l: Math.min(...b.map(x => x.left)) - R.left, r: Math.max(...b.map(x => x.right)) - R.left, b: ust + (i ? k : e).offsetHeight }; }));
    orta = (Math.max(...metin.map(m => m[1].b)) + sekme.offsetTop) / 2; const bosta = (M, l, s, y, pay) => (!yan || y > 6) && M.every(m => s < m.l - 8 || l > m.r + 8 || y > m.b + pay);
    for (kucuk = 1; ; kucuk -= .08) {
      r = r0 * kucuk; let tamam = true; D = egri.map((E, i) => {
        const [ov, ob] = E.oran(), tb = Math.min(H * ob, alt - E.pay()), son = tb - (dar ? 40 : 64), gen = genis(cx, ...E.dene), M = metin[i];
        for (let tv = Math.min(H * ov, son); ; tv += 3) { const { a, gx, f } = eksen(i, tv, tb); let iyi = true; for (let k = 0; k <= 40 && iyi; k++) { const x = ara(gx(E.bas), W, k / 40), [X, y] = yer(x, f(x) - 2 * r - w - (dar ? 14 : 20) * kucuk, gen, f, a); iyi = bosta(M, X - gen / 2, X + gen / 2, y - (dar ? 42 : 58) * kucuk, 2) && bosta(M, x - w, x + w, f(x) - w, 6); } if (iyi || tv + 3 > son) { tamam &&= iyi; return { tv, tb }; } }
      });
      if (tamam || kucuk < .6) break;
    }
    // On iki haftanın rozeti
    const a = yan ? W * .5 : 0, u0 = (yan ? 8 : metin[2][1].b + 8) + w, u1 = alt - 6 - w, Rz = Math.max(24, Math.min(H * (yan ? .4 : .225), (W - a) * .4, (u1 - u0) / 2.02)); D[2] = { x: (a + W) / 2, y: kis(H * (yan ? .5 : .61), u0 + Rz, u1 - Rz * 1.02), R: Rz };
  }
  const p = () => { const R = kok.getBoundingClientRect(); return kis(-R.top / (R.height - innerHeight)) * 3; };
  sek.forEach((b, i) => b.addEventListener('click', () => { const R = kok.getBoundingClientRect(); scrollTo({ top: scrollY + R.top + (R.height - innerHeight) * (i + .7) / 3, behavior: az.matches ? 'auto' : 'smooth' }); }));
  sekme.addEventListener('keydown', e => { const i = sek.indexOf(document.activeElement), j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 2 }[e.key]; if (j === undefined) return; e.preventDefault(); const b = sek[(j + 3) % 3]; b.focus({ preventScroll: true }); b.click(); });
  yap.addEventListener('pointermove', e => { if (e.pointerType === 'touch' && !e.buttons) return; const R = yap.getBoundingClientRect(); uzerinde.x = e.clientX - R.left; });
  for (const o of ['pointerleave', 'pointerup', 'pointercancel']) yap.addEventListener(o, e => { if (o === 'pointerleave' || e.pointerType === 'touch') uzerinde.x = null; });

  const yazi = (cx, m, x, y, { b = 14, k = 600, h = 'center', o = 1 } = {}) => { cx.font = `${k} ${b}px ${aile}`; cx.fillStyle = MUR(o); cx.textAlign = h; cx.textBaseline = 'middle'; cx.fillText(m, x, y); };
  const genis = (cx, a, b) => { const B = (dar ? 34 : 52) * kucuk; cx.font = `680 ${B}px ${aile}`; const g = cx.measureText(a).width; cx.font = `640 ${B * .46}px ${aile}`; return g + cx.measureText(b).width + 5; };
  const yer = (x, y, gen, f, sol = 0) => { const X = kis(x, (yan ? sol - r : 16) + gen / 2, W - gen / 2 - 16); for (let i = -6; i <= 6; i++) y = Math.min(y, f(X + gen / 12 * i) - w - (dar ? 14 : 20) * kucuk); return [X, y]; };
  // İlmeğin üstünde değer ve günü
  const deger = (cx, x, y0, a, b, c, o, E) => { cx.save(); cx.globalAlpha *= o; const k = kucuk, B = (dar ? 34 : 52) * k, gen = genis(cx, a, b), g2 = cx.measureText(b).width + 5, [X, y] = yer(x, y0, gen, E.f, E.a); yazi(cx, a, X - g2 / 2, y - (dar ? 28 : 36) * k, { b: B, k: 680 }); yazi(cx, b, X + (gen - g2) / 2 + 5, y - (dar ? 24 : 28) * k, { b: B * .46, k: 640 }); yazi(cx, c, X, y, { b: (dar ? 14 : 16) * Math.max(.86, k), k: 560, o: .72 }); cx.restore(); };
  const ustu = P => P.merkez[1] - r - w - (dar ? 14 : 20) * kucuk;

  const kilo = q => {
    const { tv, tb } = D[0], E = eksen(0, tv, tb), { a: sol, gx, xg, y, f } = E;
    u.h = uzerinde.x !== null && q.canli ? kis(xg(uzerinde.x), -84, 0) : G[0]; const g = kis(q.canli ? u.x : G[0], -84, 0), P = ilmekli(f, -40, W + 40, gx(g), r, { w, say: SAY, alfa: x => ara(1, .2, kis((x - gx(0) - r) / 26)) });
    P.arka = cx => { const a = gx(-56), K = [a, tv - r * 2 - (dar ? 62 : 84) * kucuk, W - a + 60, tb - tv + r * 2 + (dar ? 38 : 44) + (dar ? 62 : 84) * kucuk]; cx.fillStyle = MUR(.045); cx.beginPath(); if (cx.roundRect) cx.roundRect(...K, 28); else cx.rect(...K); cx.fill(); const by = tb + (dar ? 22 : 26); yazi(cx, `${sayi(2.5)} mg`, Math.max(sol, 22), by, { b: dar ? 14 : 17, k: 660, h: 'left' }); yazi(cx, `${sayi(5, 0)} mg`, a + 18, by, { b: dar ? 14 : 17, k: 660, h: 'left' }); [-84, -56, -28, 0].forEach((g, i) => (i === 2 && dar) || yazi(cx, i < 3 ? gun(g) : V.bugun, kis(gx(g) + (i === 1 ? 18 : 0), 22, W - 22), tb + (dar ? 56 : 72), { b: dar ? 13 : 15, h: i === 1 || !i ? 'left' : 'center', o: .72 })); };
    P.on = (cx, o) => { cx.fillStyle = `rgb(${ZEMIN})`; for (const [t, v] of V.kilo) { const X = gx(t); if (Math.abs(X - gx(g)) < r * 1.35) continue; cx.beginPath(); cx.arc(X, y(v), w * .2, 0, TAU); cx.fill(); } deger(cx, gx(g), ustu(P), sayi(kiloF(g)), 'kg', g > -1 ? V.bugun : gun(g), o, E); }; return P;
  };
  const seviye = q => {
    const { tv, tb } = D[1], E = eksen(1, tv, tb), { a: sol, gx, xg, f } = E, x0 = yan ? sol : 0;
    u.h = uzerinde.x !== null && q.canli ? kis(xg(uzerinde.x), -28.6, 6.6) : G[1]; const g = q.canli ? kis(u.x, -28.6, 6.6) : G[1], yk = Math.min(...V.doz.map(d => Math.abs(d[0] - g)), Math.abs(g)), P = ilmekli(f, -40, W + 40, gx(g), r, { w, say: SAY, egim: kis(yk / 36 * 14 - .2), alfa: x => ara(1, .3, kis((x - gx(0) - (Math.abs(g) < .6 ? r : 0)) / 20)) });
    P.arka = cx => { cx.beginPath(); cx.moveTo(x0, tb); for (let x = x0; x <= W; x += 4) cx.lineTo(x, f(x)); cx.lineTo(W, tb); cx.fillStyle = 'rgba(255,96,60,.12)'; cx.fill(); cx.fillStyle = MUR(.45); cx.fillRect(x0, tb, W, 1.5); const son = [0, 0], sira = (m, X, y, i, b) => { cx.font = `${b.k || 600} ${b.b}px ${aile}`; const g = cx.measureText(m).width / 2, x = Math.min(Math.max(X, 24, g + 4, son[i] + g + 5), W - g - 4); son[i] = x + g; yazi(cx, m, x, y, b); }; /* komşusuna değecek yazı yana kayar */ [...V.doz.filter(d => d[0] >= -29), [0, null]].forEach(([t, mg]) => { const X = gx(t); cx.fillStyle = MUR(1); cx.beginPath(); cx.arc(X, tb + .75, dar ? 5 : 6.5, 0, TAU); cx.fill(); sira(mg ? `${sayi(mg, 0)} mg` : V.bugun, X, tb + (dar ? 24 : 30), 0, { b: dar ? 14 : 17, k: 660 }); if (mg) sira(gun(t), X, tb + (dar ? 43 : 53), 1, { b: dar ? 13 : 15, o: .72 }); }); };
    P.on = (cx, o) => deger(cx, gx(g), ustu(P), `≈${sayi(sevF(g))}`, 'mg', Math.abs(g) < .6 ? V.bugun : gun(g), o, E); return P;
  };
  const haftalar = q => {
    const { x: cx0, y: cy, R } = D[2], dolu = az.matches ? 12 : kis(q.ic / .62) * 12, k = w * (dar ? .95 : 1.05), B = rozet(cx0, cy, R, 12, { say: SAY[1], dolu, w: k }), tam = dolu > 11.95, dip = x => yan ? ara(orta, cy + R * 1.02, yumus(kis((x / W - .42) / .18))) : cy + R * 1.02, kuy = x => ara(dip(x), B.taban, Math.exp(-(((x - cx0) / (R * .78)) ** 2))), P = [...dizi(SAY[0], v => ara(-40, cx0, v)).map(x => [x, kuy(x), 1, k]), ...B, ...dizi(SAY[2], v => ara(cx0, W + 40, v)).map(x => [x, kuy(x), tam ? 1 : .16, k])];
    P.on = (cx, o) => { const n = Math.min(12, Math.floor(dolu + .001)), b = R * .62; cx.save(); cx.globalAlpha *= o; yazi(cx, String(n), cx0, cy - R * .06, { b, k: 680 }); yazi(cx, V.hafta, cx0, cy + R * .3, { b: Math.max(14, R * .11), k: 600 }); cx.restore(); }; return P;
  };
  const SEKIL = [kilo, seviye, haftalar];

  function kare(dt) {
    const R = kok.getBoundingClientRect(), S = sekme.getBoundingClientRect(), vh = innerHeight, hal = (ad, k) => document.documentElement.classList.toggle(ad, k); hal('sahnede', R.top < 1 && R.bottom > vh - 1);
    hal('cikarken', R.top < 0 && R.bottom < vh - 1 && S.bottom > -160); hal('ustrenk', R.top < 160 && R.bottom > -20); hal('altrenk', R.top < vh + 160 && R.bottom > vh - 20); // sayfa.css: sahne kayıp giderken üst çubuk başlığın ve sekmelerin üstüne binmez, Safari çubukları karonun grisine boyanmaz
    if (!W || R.bottom < 0 || R.top > innerHeight) return; z += dt; goster = az.matches ? 1 : Math.min(1, goster + (R.top < innerHeight * .55 ? dt / 1.3 : 0));
    const s = p(), i = Math.min(2, s | 0), ic = s - i, e = i < 2 ? yumus(kis((ic - 1 + GECIS) / GECIS)) : 0, simdi = e > .5 ? i + 1 : i;
    // Kaydırdıkça ilmek çizginin üstünde yuvarlanır ve bugüne varır
    G[0] = az.matches ? 0 : ara(-84, 0, yumus(kis((s + .1) / .62))); G[1] = az.matches ? 0 : ara(-27, 0, yumus(kis((s - 1) / .62))); if (ustte !== i) { ustte = i; if (i < 2) { u.x = u.h = G[i]; u.v = 0; } }
    if (simdi !== secili) { secili = simdi; adim.forEach((k, j) => k.classList.toggle('acik', j === simdi)); sek.forEach((k, j) => { k.setAttribute('aria-selected', j === simdi); k.tabIndex = j === simdi ? 0 : -1; }); }
    const A = SEKIL[i]({ canli: true, ic: i === 2 ? ic : 0 }), B = e > 0 ? SEKIL[i + 1]({ canli: false, ic: 0 }) : null; if (uzerinde.x === null && Math.abs(u.h - u.x) < .02) u.x = u.h; u.adim(dt);
    const P = B ? A.map((a, j) => { const b = B[j]; return [ara(a[0], b[0], e), ara(a[1], b[1], e), ara(a[2], b[2], e), ara(a[3], b[3], e)]; }) : A, cx = tuval(cv, W, H), son = Math.round((P.length - 1) * yumus(goster)), fz = j => j / P.length * .62 - z * .035;
    const ust = A.ust && e < .02 && goster === 1 ? [ustTam(A, A.ust, w * .7)] : []; dok(cx, P, son, fz, { ust, bosluk: w * .7, zemin: ZEMIN });
    cx.globalCompositeOperation = 'destination-over'; const oA = kis(1 - e * 2.4) * kis(goster * 2 - .6), oB = kis(e * 2.4 - 1.4); if (A.arka && oA) { cx.globalAlpha = oA; A.arka(cx); } if (B?.arka && oB) { cx.globalAlpha = oB; B.arka(cx); } cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
    const m = A.merkez && (B?.merkez ? [ara(A.merkez[0], B.merkez[0], e), ara(A.merkez[1], B.merkez[1], e)] : A.merkez), ac = B && !B.merkez ? 1 - e * 3 : 1; if (m && goster > .9 && ac > 0) { cx.save(); const k = ac < 1 ? Math.max(.01, ac) : 1; gz.ciz(cx, dt, m, r * k, bakis(m[0] + yap.getBoundingClientRect().left, m[1] + yap.getBoundingClientRect().top)); cx.restore(); }
    if (goster > .85) { cx.globalAlpha = 1; if (oA) A.on?.(cx, oA * kis(goster * 6 - 5)); if (B && oB) B.on?.(cx, oB); }
  }
  return { kur, kare };
}
