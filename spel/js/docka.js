// Leddockan: kropp med synliga kulleder, ansikte i pixlar och en egen ram per led. Kläderna ritas av kladform.js, håret av har.js, smyckena av smycken.js.
import { T, Bygg, rgb, lerp } from './form.js';
import { ALLA } from './plagg.js';
import { FARGER } from './balans.js';
import { PROFIL, KROPPAR, kroppen, benet, armen, HUVUD } from './matt.js';
import { kladPa } from './kladform.js';
import { harPa } from './har.js';
import { smyckePa } from './smycken.js';
export const PALETT = FARGER.flatMap((f) => f[1]);
export const HUD = ['#fbe0cf', '#f6cfb3', '#eab98f', '#d99f72', '#c1845a', '#a16a45', '#7f4f34', '#5f3a29', '#9fd3c7', '#c9b8ec'];   // de två sista är målat trä: mint och syren
export const LED = { bal: [0, 1.42, 0], huvud: [0, 2.3, 0], axelV: [.3, 2.13, 0], armV: [.3, 1.74, 0], handV: [.3, 1.37, 0], axelH: [-.3, 2.13, 0], armH: [-.3, 1.74, 0], handH: [-.3, 1.37, 0], larV: [.125, 1.4, 0], smalV: [.125, .8, 0], fotV: [.125, .15, 0], larH: [-.125, 1.4, 0], smalH: [-.125, .8, 0], fotH: [-.125, .15, 0] };
const FORALDER = { huvud: 'bal', axelV: 'bal', axelH: 'bal', armV: 'axelV', armH: 'axelH', handV: 'armV', handH: 'armH', larV: 'bal', larH: 'bal', smalV: 'larV', smalH: 'larH', fotV: 'smalV', fotH: 'smalH' };
const HOJD = HUVUD.y, HR = HUVUD.r;
export { KROPPAR, HUVUD };
// --- ansiktet: 48×48 bildpunkter på en böjd yta framför huvudet
const OGON = [['##aa', 'rund'], ['', 'mandel'], ['', 'stor'], ['', 'glad'], ['', 'sova'], ['', 'knapp']], IRIS = ['#4a7fb5', '#5c8f4e', '#7a5230', '#7b5bb0', '#c0632f', '#3a3347'];
function rutaAnsikte(c, { ansikte = 0, hud = 2 }, smink, min, har) {
  const x = c.getContext('2d'), p = (a, b, w = 1, h = 1, f) => { x.fillStyle = f; x.fillRect(a, b, w, h); }, skinn = new T.Color(HUD[hud]), mork = '#' + skinn.clone().multiplyScalar(.62).getHexString(), lapp0 = '#' + skinn.clone().lerp(new T.Color('#c4425a'), .45).getHexString(), svart = '#2b2033', S = smink?.form || {}, f1 = smink?.f1 || '#e86a92', f2 = smink?.f2 || '#fff', o = OGON[ansikte][1], iris = IRIS[ansikte], irisL = '#' + new T.Color(iris).lerp(new T.Color('#ffd9b0'), .16).getHexString(), bryn = har ? '#' + new T.Color(har).multiplyScalar(.6).lerp(skinn, .22).getHexString() : mork, lappM = '#' + new T.Color(S.lapp ? f1 : lapp0).multiplyScalar(.6).getHexString();
  x.clearRect(0, 0, 48, 48);
  if (S.kind) { x.globalAlpha = .3 + S.kind * .6; for (const s of [6, 34]) { p(s, 29, 8, 4, f1); p(s + 1, 28, 6, 6, f1); } x.globalAlpha = 1; } else { x.globalAlpha = .34; for (const s of [5, 35]) { p(s, 30, 8, 2, '#e8788a'); p(s + 1, 29, 6, 4, '#e8788a'); } x.globalAlpha = 1; }
  for (const [i, X] of [[0, 9], [1, 29]]) {   // ögonen: 10 breda, spegelvända
    const m = (a, b, w, h, f) => p(i ? X + 10 - a - w : X + a, b, w, h, f);
    if (S.ogon) { x.globalAlpha = .8; m(-1, 14, 11, 4, f1); m(0, 13, 9, 1, f1); x.globalAlpha = 1; }
    if (min === 'blink' || o === 'sova') { m(0, 23, 10, 2, svart); m(-1, 22, 1, 2, svart); if (o === 'sova' && min !== 'blink') { m(1, 25, 8, 2, '#fff'); m(3, 25, 4, 3, iris); } m(-2, 21, 2, 1, svart); }
    else if (min === 'glad' || o === 'glad') { m(1, 21, 8, 2, svart); m(0, 23, 2, 2, svart); m(8, 23, 2, 2, svart); }
    else if (o === 'knapp') { m(1, 17, 8, 10, svart); m(0, 19, 10, 6, svart); m(3, 19, 2, 2, '#cfc6d8'); m(6, 19, 2, 2, '#cfc6d8'); m(3, 23, 2, 2, '#cfc6d8'); m(6, 23, 2, 2, '#cfc6d8'); }
    else { const t = o === 'mandel' ? 18 : o === 'stor' ? 15 : 16, h = o === 'mandel' ? 8 : o === 'stor' ? 13 : 11; m(1, t, 8, h, '#fffaf2'); m(0, t + 2, 10, h - 4, '#fffaf2'); m(2, t + 1, 6, h - 1, iris); m(3, t + h - 4, 4, 3, irisL); m(3, t + 2, 4, h - 6, svart); m(3, t + 2, 2, 3, '#fff'); m(6, t + h - 4, 1, 2, '#ffffff'); m(0, t - 1, 10, 2, svart); m(-1, t, 2, 2, svart); m(2, t + h, 6, 1, mork); m(-2, t - 1, 2, 1, svart); }
    if (S.eye) { m(-3, 15, 3, 2, f1); m(-4, 13, 2, 2, f1); m(-1, 16, 10, 1, f1); }
    m(2, 9, 7, 2, bryn); m(0, 10, 3, 2, bryn);
  }
  p(23, 28, 2, 2, mork); const L = S.lapp ? f1 : lapp0;
  if (min === 'glad' || min === 'ler') { p(18, 33, 1, 2, lappM); p(29, 33, 1, 2, lappM); p(19, 34, 10, 1, lappM); p(19, 35, 10, 2, '#fffaf2'); p(19, 37, 10, 1, '#8c2f45'); p(20, 38, 8, 1, '#8c2f45'); p(21, 39, 6, 1, '#f08a96'); p(22, 40, 4, 1, L); } else { p(18, 34, 1, 1, lappM); p(29, 34, 1, 1, lappM); p(19, 35, 2, 1, lappM); p(27, 35, 2, 1, lappM); if (S.lapp) { p(21, 35, 2, 1, L); p(25, 35, 2, 1, L); } p(21, 36, 6, 1, lappM); p(21, 37, 6, 1, L); p(22, 38, 4, 1, L); }
  if (S.frakne) for (const [a, b] of [[9, 29], [12, 31], [15, 29], [32, 29], [35, 31], [38, 29], [19, 28], [28, 28]]) p(a, b, 1, 1, mork);
  if (S.form === 'hjarta') for (const a of [6, 36]) { p(a, 29, 2, 3, f1); p(a + 4, 29, 2, 3, f1); p(a + 1, 30, 4, 3, f1); p(a + 2, 33, 2, 1, f1); }
  if (S.form === 'glitter') for (const [a, b] of [[6, 29], [9, 31], [12, 29], [7, 33], [34, 29], [37, 31], [40, 29], [38, 33]]) p(a, b, 2, 1, (a + b) % 2 ? f1 : f2);
  if (S.form === 'morrhar') { for (const [a, b] of [[2, 29], [2, 33], [37, 29], [37, 33]]) p(a, b, 9, 1, f1); p(22, 27, 4, 2, f1); }
  if (S.form === 'stjarna') { p(37, 27, 2, 8, f1); p(34, 30, 8, 2, f1); p(35, 29, 6, 4, f1); }
  if (S.form === 'snoflinga') for (const a of [8, 38]) { p(a, 28, 1, 7, f2); p(a - 3, 31, 7, 1, f2); p(a - 2, 29, 1, 1, f2); p(a + 2, 33, 1, 1, f2); p(a + 2, 29, 1, 1, f2); p(a - 2, 33, 1, 1, f2); }
  if (S.form === 'vinge') { p(2, 11, 5, 5, f1); p(3, 17, 4, 4, f2); p(41, 11, 5, 5, f1); p(41, 17, 4, 4, f2); p(4, 13, 2, 2, f2); p(42, 13, 2, 2, f2); }
}
export class Docka {
  constructor(utseende = {}, kladsel = {}, bara = null) { this.bara = bara; this.rot = new T.Group(); this.led = {}; this.mesh = {}; for (const [n, q] of Object.entries(LED)) { const g = new T.Group(), f = FORALDER[n], o = f ? LED[f] : [0, 0, 0]; g.position.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]); (f ? this.led[f] : this.rot).add(g); this.led[n] = g; }
    this.c = document.createElement('canvas'); this.c.width = this.c.height = 48; this.tex = new T.CanvasTexture(this.c); this.tex.magFilter = this.tex.minFilter = T.NearestFilter; this.tex.generateMipmaps = false; this.tex.colorSpace = T.SRGBColorSpace;
    const g = new Bygg().yta(10, 8, (u, v) => { const t = (u - .5) * 1.75, f = lerp(.95, 2.3, v); return [Math.sin(t) * Math.sin(f) * HR[0] * 1.012, HOJD - LED.huvud[1] + Math.cos(f) * HR[1] * 1.012, Math.cos(t) * Math.sin(f) * HR[2] * 1.02]; }).geo(), uv = g.getAttribute('uv'); for (let i = 0; i < uv.count; i++) { const x = g.getAttribute('position').getX(i), y = g.getAttribute('position').getY(i) - (HOJD - LED.huvud[1]); uv.setXY(i, x / .74 + .5, y / .74 + .56); }
    this.ansikte = new T.Mesh(g, new T.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: .05, polygonOffset: true, polygonOffsetFactor: -2 })); this.led.huvud.add(this.ansikte); if (bara && bara !== 'smink') this.ansikte.visible = false;
    this.fas = Math.random() * 9; this.fart = 0; this.min = ''; this.blinkT = 2 + Math.random() * 3; this.satt(utseende, kladsel); }
  satt(utseende, kladsel) { this.u = { hud: 2, ansikte: 0, kropp: 0, ...utseende }; this.kladsel = kladsel || {}; this.ritaOm(); }
  ritaOm() {
    const K = KROPPAR[this.u.kropp] || KROPPAR[0], hud = rgb(HUD[this.u.hud] || HUD[2]), led = hud.map((x) => x * .72), B = {}, b = (n) => (B[n] ||= new Bygg()), o = {}; this.K = K;
    for (const [p, v] of Object.entries(this.kladsel)) { const g = ALLA[v[0]]; if (g) o[p] = { ...g, f1: PALETT[v[1]] || PALETT[0], f2: PALETT[v[2]] || PALETT[0], mo: v[3] || 'slat' }; } this.o = o;
    const skinn = (n) => b(n).hem().penna(hud, hud, 'hud'), kula = (n, x, y, z, r) => b(n).penna(led, led, 'hud').klot(x, y, z, r, r, r, 10, 7);
    const hel = !this.bara || ['frisyr', 'smink', 'orhange', 'naglar', 'ring'].includes(this.bara); if (hel) {
    // kroppen med ett fast underplagg i gräddvitt
    skinn('bal').ringar([[2.4, .08, .08], ...PROFIL.slice(1, 5).map(([y]) => [y, ...kroppen(y, K.b)])], 16); b('bal').penna('#f6eadf', '#f0b9c4', 'prick', 0, 3.2).ringar(PROFIL.slice(4).map(([y]) => [y, ...kroppen(y, K.b).map((r) => r * 1.004)]), 16);
    for (const [s, t] of [['V', 1], ['H', -1]]) {
      kula('bal', t * .272, 2.12, 0, .072); kula('axel' + s, t * .3, 1.74, 0, .056); kula('arm' + s, t * .3, 1.365, 0, .044); kula('bal', t * .125, 1.36, 0, .115); kula('lar' + s, t * .125, .8, 0, .08); kula('smal' + s, t * .125, .15, 0, .055);
      skinn('axel' + s).ringar([[2.16, .03, .03], [2.12, .07, .07], [1.95, .066, .066], [1.78, .055, .055]].map((r) => [...r, t * .3]), 8); skinn('arm' + s).ringar([[1.7, .054, .054], [1.6, .056, .056], [1.4, .042, .042]].map((r) => [...r, t * .3]), 8);
      b('lar' + s).hem().penna('#f6eadf', '#f0b9c4', 'prick', 0, 3.2).ringar([[1.34, .118 * K.b, .125 * K.b], [1.2, .114 * K.b, .12 * K.b]].map((r) => [...r, t * .125]), 12); skinn('lar' + s).ringar([[1.2, .112 * K.b, .117 * K.b], [1.05, .1 * K.b, .104 * K.b], [.86, .08, .082]].map((r) => [...r, t * .125]), 12); skinn('smal' + s).ringar([[.76, .076, .08], [.55, .083, .09], [.2, .05, .053]].map((r) => [...r, t * .125]), 12);
      this.hand(b('hand' + s), t, hud, o); if (!o.sko) skinn('fot' + s).yta(9, 5, (u, v) => { const a = u * Math.PI * 2, f = v * Math.PI; return [t * .125 + Math.sin(a) * Math.sin(f) * .062, .055 + Math.cos(f) * .055 * (Math.cos(a) > 0 ? .8 : 1.25), .05 + Math.cos(a) * Math.sin(f) * .13]; });
    }
    skinn('huvud').yta(22, 14, (u, v) => { const a = u * Math.PI * 2, f = v * Math.PI, k = f > 1.7 ? 1 - (f - 1.7) * .17 : 1; return [Math.sin(a) * Math.sin(f) * HR[0] * k, HOJD + Math.cos(f) * HR[1], Math.cos(a) * Math.sin(f) * HR[2] * k]; }); for (const t of [1, -1]) b('huvud').klot(t * .425, HOJD - .06, 0, .05, .08, .05, 6, 4);
    }
    if (this.bara) for (const n in B) if (!(n === 'huvud' && ['frisyr', 'smink', 'orhange'].includes(this.bara)) && !(/^hand/.test(n) && ['naglar', 'ring'].includes(this.bara))) delete B[n];
    const d = { b, K, o }; kladPa(d); harPa(d); smyckePa(d);
    for (const n in this.mesh) { this.led[n].remove(this.mesh[n]); this.mesh[n].geometry.dispose(); } this.mesh = {};
    for (const n in B) { if (B[n].tom()) continue; const m = B[n].mesh(), q = LED[n]; m.geometry.translate(-q[0], -q[1], -q[2]); this.led[n].add(m); this.mesh[n] = m; }
    this.lyft = d.lyft || 0; this.rot.scale.set(1, K.h, 1); this.kjol = d.kjol || 0; this.vidd = d.vidd || 0; this.rymd = !!d.vinge; this.ansiktsbild();
  }
  hand(B, t, hud, o) {   // stor hand med fyra fingrar och en tumme, så att naglar och ringar syns
    const h = o.armband?.form.typ; if (h === 'vante' || h === 'handske') return; B.hem().penna(hud, hud, 'hud').klot(t * .3, 1.29, 0, .036, .062, .056, 7, 5); const N = o.naglar?.form;
    for (let i = 0; i < 5; i++) { const tum = i === 4, z = tum ? .062 : .039 - i * .026, l = tum ? .055 : [.075, .09, .085, .066][i], y = tum ? 1.3 : 1.245, vx = tum ? .3 : 0; B.penna(hud, hud, 'hud').ror([[t * .3, y, z], [t * (.3 - vx * .02), y - l * .55, z * (tum ? 1.25 : 1.12)], [t * (.3 - .012), y - l, z * (tum ? 1.3 : 1.16)]], (v) => .0145 - v * .002, 5); B.klot(t * .288, y - l, z * (tum ? 1.3 : 1.16), .0135, .0135, .0135, 5, 4);
      if (N) { const lang = N.typ === 'kort' ? .012 : N.typ === 'klo' ? .055 : .034, f = N.monster === 'prick' ? (i % 2 ? o.naglar.f1 : o.naglar.f2) : N.monster === 'rand' ? (i % 2 ? o.naglar.f2 : o.naglar.f1) : N.monster === 'tona' ? rgb(o.naglar.f1).map((c, k) => lerp(c, rgb(o.naglar.f2)[k], i / 4)) : o.naglar.f1, X = t * (.3 + .004), Y = y - l - .004, Z = z * (tum ? 1.3 : 1.16); B.penna(f, f, 'hud', N.monster === 'glitter' ? .8 : .45); B.lada(X, Y - lang / 2, Z, .02, lang + .016, .024, 1); if (N.typ !== 'kort') { B.flytta(X, Y - lang - .008, Z, Math.PI); B.penna(N.spets ? o.naglar.f2 : f, f, 'hud', .5).lada(0, .009, 0, .02, .02, .024, N.typ === 'klo' ? .15 : .55); B.hem(); } } }
  }
  ansiktsbild() { rutaAnsikte(this.c, this.u, this.o.smink, this.min, this.o.frisyr?.f1); this.tex.needsUpdate = true; }
  minen(m) { if (m !== this.min) { this.min = m; this.ansiktsbild(); } }
  // rörelser: gång, vila och poser. mal = vinklar per led som lederna glider mot
  rora(dt, t, { gang = 0, pose = null, posT = 0 } = {}) {
    const L = this.led, m = {}, s = Math.sin, w = t * 9.2 + this.fas, a = Math.min(1, gang); this.tid = t;
    const satt = (n, x = 0, y = 0, z = 0) => { m[n] = [x, y, z]; }, and = s(t * 1.9 + this.fas) * .02, stel = this.kjol > .6 ? .55 : 1;
    satt('bal', a * .06 + and * .4, s(w) * .09 * a, s(t * .9 + this.fas) * .015 * (1 - a)); satt('huvud', -a * .04 - and, s(t * .53 + this.fas) * .16 * (1 - a), s(t * .7 + this.fas) * .03);
    satt('axelV', s(w) * .75 * a, 0, .13 + and + this.vidd * .42); satt('axelH', -s(w) * .75 * a, 0, -.13 - and - this.vidd * .42); satt('armV', -.16 - a * .5); satt('armH', -.16 - a * .5); satt('handV'); satt('handH');
    satt('larV', -s(w) * .72 * a * stel); satt('larH', s(w) * .72 * a * stel); satt('smalV', Math.max(0, s(w + 1.1)) * .95 * a * stel); satt('smalH', Math.max(0, -s(w + 1.1)) * .95 * a * stel); satt('fotV', -m.larV[0] * .3); satt('fotH', -m.larH[0] * .3);
    let hopp = Math.abs(s(w)) * .05 * a, vrid = 0, luta = 0; if (pose) { const P = POS[pose]; if (P) { const r = P(posT, satt, m) || {}; hopp = r.hopp || 0; vrid = r.vrid || 0; luta = r.luta || 0; } }
    // handen hålls upp mot kameran när man väljer naglar, ringar och armband
    if (this.visarHand) { const s2 = this.visarHand, S2 = s2 > 0 ? 'V' : 'H'; m['axel' + S2] = [-.35, 0, s2 * .42]; m['arm' + S2] = [-.25, 0, s2 * 2.35]; m['hand' + S2] = [0, -s2 * 1.45, 0]; m.huvud = [.04, s2 * .28, s2 * .05]; }
    if (this.hoger && !(this.visarHand < 0)) { m.axelH = [-.62, 0, -.28]; m.armH = [-.75, 0, 0]; } const k = 1 - Math.exp(-dt * 13);
    for (const n in m) { const r = L[n].rotation; r.x += (m[n][0] - r.x) * k; r.y += (m[n][1] - r.y) * k; r.z += (m[n][2] - r.z) * k; }
    this.hopp = lerp(this.hopp || 0, hopp, k); this.vrid = pose ? vrid : 0; L.bal.position.y = LED.bal[1] + this.lyft + this.hopp; L.bal.rotation.y += 0; this.inre ||= 0; this.rot.children[0].position.x = luta;
    if (t < this.blinkT - 6) this.blinkT = t + 1; if (t > this.blinkT) { if (this.min === 'blink') { this.minen(this.vilomin || ''); this.blinkT = t + 1.8 + Math.random() * 3.4; } else if (this.min === (this.vilomin || '')) { this.minen('blink'); this.blinkT = t + .13; } }
  }
  slapp() { for (const n in this.mesh) this.mesh[n].geometry.dispose(); this.tex.dispose(); this.ansikte.geometry.dispose(); this.ansikte.material.dispose(); this.rot.removeFromParent(); }
}
const PI = Math.PI;
export const POS = {
  nigning: (t, s) => { const k = Math.min(1, t * 2) * (t > 1.6 ? Math.max(0, 1 - (t - 1.6) * 2.5) : 1); s('bal', .32 * k); s('huvud', .22 * k); s('axelV', .1, 0, .95 * k + .12); s('axelH', .1, 0, -.95 * k - .12); s('armV', 0, 0, .3 * k); s('armH', 0, 0, -.3 * k); s('larV', -.55 * k); s('smalV', 1.0 * k); s('larH', .45 * k); s('smalH', .55 * k); return { hopp: -.13 * k }; },
  hand: (t, s) => { s('handH', 0, 1.4, 0); s('axelH', 0, 0, -2.55); s('armH', 0, 0, -.35 + Math.sin(t * 9) * .42); s('axelV', .15, 0, .62); s('armV', 0, 0, -1.35); s('huvud', 0, 0, -.14); s('larV', 0, 0, .1); },
  snurr: (t, s) => { s('axelV', 0, 0, 1.35); s('axelH', 0, 0, -1.35); s('armV', 0, 0, .25); s('armH', 0, 0, -.25); s('larH', .1); s('smalH', .75); return { vrid: t * 5.2, hopp: .03 }; },
  stjarna: (t, s) => { const h = Math.max(0, Math.sin(t * 4.4)); s('axelV', 0, 0, 2.35); s('axelH', 0, 0, -2.35); s('larV', 0, 0, .5 * h + .22); s('larH', 0, 0, -.5 * h - .22); return { hopp: h * .32 }; },
  kyss: (t, s) => { const k = (t * .9) % 1.5; s('axelH', k < .7 ? -1.75 : -1.35, 0, k < .7 ? .3 : -.35); s('armH', k < .7 ? -1.75 : -.25); s('axelV', .15, 0, .62); s('armV', 0, 0, -1.35); s('huvud', .05, .15, .13); s('larH', 0, 0, -.12); },
  tanka: (t, s) => { s('axelH', -1.05, 0, .22); s('armH', -2.0, 0, 0); s('axelV', -.55, 0, -.45); s('armV', -1.1, 0, -.7); s('huvud', -.12, .28 + Math.sin(t * 1.5) * .1, .12); },
  hopp: (t, s) => { const h = Math.abs(Math.sin(t * 5)); s('axelV', 0, 0, 2.1 + h * .4); s('axelH', 0, 0, -2.1 - h * .4); s('smalV', h * 1.5); s('smalH', h * 1.5); s('larV', -h * .4); s('larH', -h * .4); return { hopp: h * .42 }; },
  flygel: (t, s) => { const f = Math.sin(t * 6) * .4; s('axelV', .2, 0, 1.5 + f); s('axelH', .2, 0, -1.5 - f); s('armV', 0, 0, .3 - f * .6); s('armH', 0, 0, -.3 + f * .6); s('larH', .5); s('smalH', .7); s('bal', .16); return { hopp: .1 + Math.sin(t * 6) * .05 }; },
  kung: (t, s) => { s('axelV', .25, 0, .68); s('armV', 0, 0, -1.45); s('axelH', .25, 0, -.68); s('armH', 0, 0, 1.45); s('larV', -.1, 0, .2); s('larH', .05, 0, -.2); s('huvud', -.16, Math.sin(t * 1.3) * .35); s('bal', -.06); },
  robot: (t, s) => { const k = Math.floor(t * 2.6) % 4; s('axelV', [-1.5, 0, -1.5, 0][k], 0, [.05, 1.5, .05, 1.5][k]); s('armV', [0, -1.5, -1.5, 0][k]); s('axelH', [0, -1.5, 0, -1.5][k], 0, [-1.5, -.05, -1.5, -.05][k]); s('armH', [-1.5, 0, 0, -1.5][k]); s('huvud', 0, [.5, 0, -.5, 0][k]); s('bal', 0, [.25, 0, -.25, 0][k]); },
  balett: (t, s) => { s('axelV', 0, 0, 2.75); s('axelH', 0, 0, -2.75); s('armV', 0, 0, .7); s('armH', 0, 0, -.7); s('larV', -.3, 0, 1.0); s('smalV', 0, 0, -1.75); return { vrid: t * 2.6, hopp: .07 }; },
  triumf: (t, s) => { const p = Math.abs(Math.sin(t * 6)) * .15; s('axelH', -.2, 0, -2.9 - p); s('armH', 0, 0, .1); s('axelV', .2, 0, .68); s('armV', 0, 0, -1.4); s('larV', -.5, 0, .1); s('smalV', .75); s('huvud', -.22, 0, -.05); s('bal', -.08); return { hopp: p * .3 }; },
};
