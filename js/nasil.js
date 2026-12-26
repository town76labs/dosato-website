// "Bugün nasılsın?": uygulamadaki boncuklu çizginin aynısı. Boncuk yukarı çekilir, ilmeğin yüzü en ağır belirtiye uyar. Hiçbir şey kaydedilmez.
import { TAU, Yay, ara, az, bakis, dok, Goz, kis, tuval, yumus } from './cizgi.js';

const PI = Math.PI, gecis = (t, a, b) => yumus(kis((t - a) / (b - a)));
export function nasil(kok, V) {
  const ip = kok.querySelector('.ip'), cv = kok.querySelector('canvas'), bon = [...kok.querySelectorAll('[role=slider]')], ad = [...kok.querySelectorAll('.ad')], gz = new Goz(), n = bon.length, aile = getComputedStyle(document.body).fontFamily;
  const s = bon.map(() => 0), Y = bon.map(() => new Yay(0, 260, 17)), X = bon.map(() => new Yay(0, 300, 14)), tin = bon.map(() => null), hop = new Yay(0, 230, 12), ruh = new Yay(1, 90, 15); gz.hal = 'gul';
  let gos = 0, W = 0, H = 0, tb = 0, TEPE = 30, r = 24, w = 9, ilk = 0, son = 0, ar = 0, z = 0, tut = -1, dokundu = false, tan = -1.2;
  const sut = i => ilk + ar * i, gor = i => i ? s[i] : Math.max(s[0], gos), // gos: gösterinin çektiği boy; yalnız çizimde durur, boncuğun değerine yazılmaz
    isaret = i => { ad[i + 1].classList.toggle('var', gor(i) >= .5); ad[0].classList.toggle('var', bon.every((_, k) => gor(k) < .5)); }, soyle = i => { const v = Math.min(3, Math.round(s[i])); bon[i].setAttribute('aria-valuenow', v); bon[i].setAttribute('aria-valuetext', V.siddet[v]); isaret(i); };
  const yerles = () => bon.forEach((b, i) => { b.style.transform = `translate(${sut(i + 1) - 28}px,${tb - 28 - gor(i) * TEPE}px)`; });
  function kur() {
    W = ip.clientWidth; H = ip.clientHeight; const dar = W < 760, en = Math.min(W, 1180), k = (W - en) / 2; TEPE = dar ? 38 : 62; r = dar ? 27 : 46; w = dar ? 9 : 14; tb = H - (dar ? 66 : 74); ilk = k + (dar ? 40 : 100); son = k + (dar ? 28 : 100); ar = (W - ilk - son) / n;
    // Dar ekranda adlar iki sıradır; aynı sıradakiler kendi boncuğunun altında durur, komşusuna değecekse yana kayar
    for (const sira of dar ? [0, 1] : [0]) { const l = ad.map((k, i) => ({ k, i, w: k.offsetWidth, x: sut(i) - k.offsetWidth / 2 })).filter(q => !dar || q.i % 2 === sira); let s = W - 8; for (const q of [...l].reverse()) { q.x = Math.min(q.x, s - q.w); s = q.x - 8; } s = 8; for (const q of l) { q.x = Math.max(q.x, s); s = q.x + q.w + 8; q.k.style.left = q.x + 'px'; q.k.style.top = tb + (dar ? 18 + sira * 20 : 28) + 'px'; } } bon.forEach((_, i) => soyle(i)); yerles();
  }
  const koy = (i, v) => { const iyi = s.every(k => k < .5); s[i] = v; tin[i] = { t: 0, a: 7 }; dokundu = true; if (!iyi && s.every(k => k < .5)) hop.v = 9; soyle(i); yerles(); };
  bon.forEach((b, i) => {
    let bas = null, s0 = 0, oyn = 0;
    b.addEventListener('pointerdown', e => { bas = [e.clientX, e.clientY]; s0 = Y[i].x; oyn = 0; tut = i; dokundu = true; if (!i) { s[0] = gor(0); gos = 0; } try { b.setPointerCapture(e.pointerId); } catch { /* sentetik olay */ } });
    b.addEventListener('pointermove', e => { if (!bas) return; const dx = e.clientX - bas[0], dy = e.clientY - bas[1]; oyn = Math.max(oyn, Math.hypot(dx, dy)); if (oyn < 5) return; s[i] = kis(s0 - dy / TEPE, 0, 3.12); X[i].h = kis(dx * .5, -22, 22); soyle(i); });
    const birak = iptal => { if (!bas) return; bas = null; tut = -1; X[i].h = 0; koy(i, !iptal && oyn < 5 ? (Math.round(s[i]) + 1) % 4 : Math.min(3, Math.round(s[i]))); }; b.addEventListener('pointerup', () => birak(false)); b.addEventListener('pointercancel', () => birak(true));
    b.addEventListener('focus', () => { dokundu = true; }); // odak gelince gösteri durur
    b.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowRight: 1, PageUp: 1, End: 3, ArrowDown: -1, ArrowLeft: -1, PageDown: -1, Home: -3 }[e.key]; if (!d && e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); koy(i, d ? kis(Math.round(s[i]) + d, 0, 3) : (Math.round(s[i]) + 1) % 4); });
  });
  function kare(dt) {
    const R = ip.getBoundingClientRect(); if (!W || R.bottom < 0 || R.top > innerHeight) return; z += dt; let goster = -1; // dokunulmadıysa ilk boncuk arada kendi kendine çekilir
    if (!dokundu && !az.matches) { tan += dt; const t = tan % 6.5; if (tan > 0) { gos = gecis(t, .5, .85) + gecis(t, 1.1, 1.4) - 2 * gecis(t, 3.1, 3.35); goster = t > .3 && t < 3.3 ? 0 : -1; if (t > 3.3 && t - dt <= 3.3) { tin[0] = { t: 0, a: 9 }; hop.v = 8; } isaret(0); yerles(); } } else if (gos) { gos = 0; isaret(0); yerles(); }
    Y.forEach((q, i) => { q.h = gor(i); [q.k, q.c] = tut === i || goster === i ? [900, 60] : [260, 17]; q.adim(dt); X[i].adim(dt); if (tin[i]) tin[i].t += dt; });
    const en = Math.min(TEPE * .87, ar * .37), salla = az.matches ? 0 : 1, f = x => { let y = tb - Math.sin(x * .018 + z * 1.4) * 1.4 * salla; for (let i = 0; i < n; i++) { const X0 = sut(i + 1), d = (x - X0 - X[i].x * Math.exp(-(((x - X0) / en) ** 2))) / en, t = tin[i]; if (Math.abs(d) < 4) y -= Y[i].x * TEPE * Math.exp(-(Math.abs(d) ** (tut === i ? 1.5 : 2))); if (t && t.t < 1.3 && salla) y -= t.a * 1.4 * Math.exp(-t.t * 4.2) * Math.sin(t.t * 40) * Math.cos((x - X0) * .035) * Math.exp(-(((x - X0) / (TEPE * 3)) ** 2)); } return y; };
    const agir = Math.max(0, ...bon.map((_, i) => gor(i))); ruh.h = 1 - kis(agir / 3); const kot = kis(1 - ruh.adim(dt)), ry = r * ara(1.02, .78, kot), rx = r * ara(1, 1.14, kot), yat = -.1 * kot, zip = Math.max(0, hop.adim(dt) * r * .5), fz = x => f(x) - zip * Math.exp(-(((x - ilk) / (r * 1.1)) ** 2));
    const P = [], d = rx * .42, y0 = fz(ilk), duz = x => ara(fz(x), y0, Math.exp(-(((x - ilk) / (rx * 1.3)) ** 4))); for (let i = 0; i < 90; i++) { const x = ara(-30, ilk - d, i / 90); P.push([x, duz(x), 1, w]); } for (let i = 0; i < 130; i++) { const q = i / 130 * TAU, h = ry * (1 - Math.cos(q)); P.push([ilk + rx * Math.sin(q) + d * (q / PI - 1) + yat * h, y0 - h, 1, w]); } for (let i = 0; i < 480; i++) { const x = ara(ilk + d, W + 30, i / 479); P.push([x, duz(x), 1, w]); }
    const cx = tuval(cv, W, H); dok(cx, P, P.length - 1, i => i / P.length * .62 + .12 - z * .035, { ust: [[90 + 130 * .7, 90 + 130 + 6]], bosluk: w * .8 });
    const m = [ilk + yat * ry, y0 - ry], a = tut >= 0 ? tut : goster; gz.hal = agir < .5 ? 'gul' : 'acik'; gz.ciz(cx, dt, m, r * 1.02, a >= 0 ? [1, kis((f(sut(a + 1)) - m[1]) / 90, -1, 1)] : bakis(R.left + m[0], R.top + m[1]), { kapak: kis((kot - .36) * 1.55) });
    for (let i = 0; i < n; i++) { const x = sut(i + 1) + X[i].x, y = f(x), o = tut === i ? 1.2 : 1, b = w * .92 * o, v = Math.min(3, Math.round(Y[i].x)); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, b * 1.42, 0, TAU); cx.fill(); cx.fillStyle = '#141210'; cx.beginPath(); cx.arc(x, y, b, 0, TAU); cx.fill(); if (v) { const yb = W < 760 ? 14 : 20; cx.font = `700 ${yb}px ${aile}`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; const g = cx.measureText(V.siddet[v]).width / 2 + 6; cx.fillText(V.siddet[v], kis(x, g, W - g), y - b * 1.4 - yb * .95 - (W < 760 && i % 2 && Math.round(Y[i - 1].x) === v ? 17 : 0)); } }
  }
  return { kur, kare };
}
