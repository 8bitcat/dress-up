// Dockan: slät kropp, målat ansikte och en egen ram per led. Kläderna ritas av kladform.js, håret av har.js, smyckena av smycken.js.
import { T, Bygg, rgb, lerp, kval } from './form.js';
import { ALLA } from './plagg.js';
import { FARGER } from './balans.js';
import { PROFIL, KROPPAR, kroppen, benet, armen, HUVUD, huvudyta, HUVUDSKALA, RESNING } from './matt.js';
import { kladPa } from './kladform.js';
import { harPa } from './har.js';
import { smyckePa } from './smycken.js';
export const PALETT = FARGER.flatMap((f) => f[1]);
export const HUD = ['#fbe0cf', '#f6cfb3', '#eab98f', '#d99f72', '#c1845a', '#a16a45', '#7f4f34', '#5f3a29', '#9fd3c7', '#c9b8ec'];   // de två sista är målat trä: mint och syren
export const LED = { bal: [0, 1.42, 0], huvud: [0, 2.3, 0], axelV: [.3, 2.13, 0], armV: [.3, 1.74, 0], handV: [.3, 1.37, 0], axelH: [-.3, 2.13, 0], armH: [-.3, 1.74, 0], handH: [-.3, 1.37, 0], larV: [.125, 1.4, 0], smalV: [.125, .8, 0], fotV: [.125, .15, 0], larH: [-.125, 1.4, 0], smalH: [-.125, .8, 0], fotH: [-.125, .15, 0], kjol: [0, 1.7, 0] };
const FORALDER = { huvud: 'bal', axelV: 'bal', axelH: 'bal', armV: 'axelV', armH: 'axelH', handV: 'armV', handH: 'armH', larV: 'bal', larH: 'bal', smalV: 'larV', smalH: 'larH', fotV: 'smalV', fotH: 'smalH', kjol: 'bal' };
const HOJD = HUVUD.y, HR = HUVUD.r;
export { KROPPAR, HUVUD };
// --- ansiktet: målat mjukt på en böjd yta framför huvudet. Måtten är i ett rutnät 48×48.
const OGON = ['rund', 'mandel', 'stor', 'glad', 'sova', 'knapp'], IRIS = ['#4a86c5', '#5f9a55', '#8a5a34', '#8262c0', '#c9702f', '#3a3347'], AN = 384;
const hexa = (c) => '#' + c.getHexString(), bl = (a, b, k) => hexa(new T.Color(a).lerp(new T.Color(b), k));
function rutaAnsikte(c, { ansikte = 0, hud = 2 }, smink, min, har) {
  const x = c.getContext('2d'), skinn = HUD[hud], mal = hud > 7, mork = bl(skinn, '#5a2a26', .55), lapp0 = bl(skinn, '#c8405c', mal ? .4 : .55), S = smink?.form || {}, f1 = smink?.f1 || '#e86a92', f2 = smink?.f2 || '#fff', o = OGON[ansikte], iris = IRIS[ansikte], frans = '#2a1a22', bryn = bl(har || '#5a3a30', '#2a1a1a', .38);
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, AN, AN); x.scale(AN / 48, AN / 48); x.lineCap = x.lineJoin = 'round';
  const tona = (X, Y, r, f, a, sy = 1) => { x.save(); x.translate(X, Y); x.scale(1, sy); const g = x.createRadialGradient(0, 0, 0, 0, 0, r), q = new T.Color(f), k = [q.r, q.g, q.b].map((v) => Math.round((v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055) * 255)); g.addColorStop(0, `rgba(${k},${a})`); g.addColorStop(.55, `rgba(${k},${a * .55})`); g.addColorStop(1, `rgba(${k},0)`); x.fillStyle = g; x.fillRect(-r, -r, r * 2, r * 2); x.restore(); };
  const vag = (f, pkt, w) => { x.strokeStyle = f; x.lineWidth = w; x.beginPath(); x.moveTo(...pkt[0]); if (pkt.length === 3) x.quadraticCurveTo(...pkt[1], ...pkt[2]); else x.bezierCurveTo(...pkt[1], ...pkt[2], ...pkt[3]); x.stroke(); };
  // rouge, näsans skugga
  for (const s of [9, 39]) tona(s, 30, 6.5, S.kind ? f1 : '#ef7388', S.kind ? .35 + S.kind * .5 : .42, .72); tona(24, 31.2, 3, mork, .3, .4); for (const s of [-1, 1]) tona(24 + s * 1.1, 30.4, .7, mork, .75, .6); tona(24.2, 27, 1.1, '#ffffff', .28, 1.6);
  for (const sida of [-1, 1]) {   // ögat ritas som det vänstra i bild och speglas
    x.save(); x.translate(24 + sida * 9.9, 21.2); x.scale(sida, 1); const H = o === 'mandel' ? 4 : o === 'stor' ? 6.1 : 5.1, B = o === 'stor' ? 5.6 : 5.4, vrid = o === 'mandel' ? -1.1 : -.4;
    if (S.ogon) { tona(.4, -3.4, 8, f1, .85, .62); tona(3.4, -2.6, 4, f2, .3, .6); } else tona(.2, -3, 7, mork, .2, .55);
    const kropp = () => { x.beginPath(); x.moveTo(-B, .9); x.bezierCurveTo(-B * .62, -H * 1.02, B * .5, -H * 1.16, B, vrid); x.bezierCurveTo(B * .72, H * .78, -B * .55, H * .92, -B, .9); x.closePath(); };
    if (min === 'blink' || o === 'sova' && min !== 'glad') { if (o === 'sova' && min !== 'blink') { x.save(); x.beginPath(); x.rect(-7, .1, 14, 7); x.clip(); kropp(); x.fillStyle = '#fffdf8'; x.fill(); x.clip(); x.fillStyle = iris; x.beginPath(); x.arc(0, .7, 3.1, 0, 7); x.fill(); x.fillStyle = '#1d1218'; x.beginPath(); x.arc(0, .7, 1.5, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-1.1, 1.1, .7, 0, 7); x.fill(); x.restore(); vag(frans, [[-B, .9], [0, -.9], [B + .4, -.3]], .95); } else vag(frans, [[-B, .2], [0, 3.6], [B + .4, -.4]], .85); for (const [a, b2] of [[B - .2, 1.5], [B - 1.9, 2.4], [B + .4, .3]]) vag(frans, [[a - .7, b2 - (o === 'sova' ? 1.6 : 1.2)], [a + .7, b2 - .5], [a + 1.6, b2 - .1]], .5); }
    else if (min === 'glad' || o === 'glad') { vag(frans, [[-B + .2, 1.6], [-B * .4, -4.2], [B * .55, -4.2], [B, .9]], 1.05); for (const a of [0, 1]) vag(frans, [[B - .2 - a * 1.3, .1 - a * 1.5], [B + 1, -1 - a * 1.4], [B + 1.7 - a * .4, -1.8 - a * 1.3]], .5); }
    else if (o === 'knapp') { const g = x.createRadialGradient(-1.4, -1.8, .4, 0, 0, 5.4); g.addColorStop(0, '#6a5f7e'); g.addColorStop(1, '#231a2c'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 5, 0, 7); x.fill(); x.strokeStyle = '#8a7fa0'; x.lineWidth = .5; x.beginPath(); x.arc(0, 0, 3.9, 0, 7); x.stroke(); x.fillStyle = '#d9cfe6'; for (const a of [-1.3, 1.3]) for (const b2 of [-1.3, 1.3]) { x.beginPath(); x.arc(a, b2, .72, 0, 7); x.fill(); } vag('#d9cfe6', [[-1.3, -1.3], [0, 0], [1.3, 1.3]], .4); vag('#d9cfe6', [[-1.3, 1.3], [0, 0], [1.3, -1.3]], .4); }
    else { x.save(); kropp(); x.fillStyle = '#fffdf9'; x.fill(); x.clip(); const r = H * .86, cy = -.15; let g = x.createRadialGradient(0, cy + r * .45, r * .1, 0, cy, r); g.addColorStop(0, bl(iris, '#fff2cf', .5)); g.addColorStop(.55, iris); g.addColorStop(1, bl(iris, '#160c18', .62)); x.fillStyle = g; x.beginPath(); x.arc(0, cy, r, 0, 7); x.fill(); x.strokeStyle = bl(iris, '#ffffff', .35); x.lineWidth = .16; x.globalAlpha = .55; for (let i = 0; i < 22; i++) { const a = i / 22 * PI2; x.beginPath(); x.moveTo(Math.cos(a) * r * .48, cy + Math.sin(a) * r * .48); x.lineTo(Math.cos(a) * r * .86, cy + Math.sin(a) * r * .86); x.stroke(); } x.globalAlpha = 1; x.fillStyle = '#150b14'; x.beginPath(); x.arc(0, cy, r * .46, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(-r * .34 * sida, cy - r * .42, r * .27, r * .33, 0, 0, 7); x.fill(); x.globalAlpha = .75; x.beginPath(); x.arc(r * .4 * sida, cy + r * .42, r * .14, 0, 7); x.fill(); x.globalAlpha = 1; g = x.createLinearGradient(0, -H, 0, -H * .25); g.addColorStop(0, 'rgba(60,30,40,.5)'); g.addColorStop(1, 'rgba(60,30,40,0)'); x.fillStyle = g; x.fillRect(-7, -H - 1, 14, H); x.restore();
      x.fillStyle = frans; x.beginPath(); x.moveTo(-B - .1, 1); x.bezierCurveTo(-B * .66, -H * 1.12, B * .5, -H * 1.36, B + 1.5, vrid - 1.5); x.bezierCurveTo(B * .55, -H * .98, -B * .5, -H * .84, -B - .1, 1); x.fill(); for (const [a, b2, l] of [[B * .98, vrid - .5, 1.5], [B * .72, -H * .62, 1.5], [B * .4, -H * .86, 1.3]]) vag(frans, [[a, b2], [a + l * .7, b2 - l * .3], [a + l, b2 - l]], .45); vag(bl(skinn, '#5a2a26', .7), [[-B * .5, H * .62], [B * .2, H * .86], [B * .85, H * .22]], .3); vag(mork, [[-B * .75, -H * .86], [0, -H * 1.42], [B * .9, -H * .72]], .28); }
    if (S.eye) { x.fillStyle = f1; x.beginPath(); x.moveTo(-B, -.3); x.bezierCurveTo(-B * .6, -H * 1.2, B * .4, -H * 1.5, B + 4, -4.6); x.bezierCurveTo(B * .9, -H * .5, B * .2, -H * .98, -B, -.3); x.fill(); }
    x.strokeStyle = bryn; x.globalAlpha = .92; x.fillStyle = bryn; x.beginPath(); x.moveTo(-4.9, -8.5); x.bezierCurveTo(-1.6, -11.1, 2.6, -11.5, 6.2, -9); x.bezierCurveTo(2.6, -10.3, -1.4, -9.7, -4.7, -7.2); x.closePath(); x.fill(); x.globalAlpha = 1; x.restore();
  }
  // munnen
  const L = S.lapp ? f1 : lapp0, Lm = bl(L, '#4a1020', .42), Ll = bl(L, '#ffffff', .4);
  if (min === 'glad' || min === 'ler') { x.beginPath(); x.moveTo(18, 34); x.quadraticCurveTo(24, 35.6, 30, 34); x.bezierCurveTo(29, 41, 19, 41, 18, 34); x.closePath(); x.fillStyle = '#7a2036'; x.fill(); x.save(); x.clip(); x.fillStyle = '#fffdf8'; x.beginPath(); x.moveTo(17, 33); x.lineTo(31, 33); x.lineTo(30, 36.4); x.quadraticCurveTo(24, 37.6, 18, 36.4); x.fill(); tona(24, 40.3, 3.6, '#f0808f', 1, .6); x.restore(); x.lineWidth = 1.15; x.strokeStyle = L; x.stroke(); vag(Lm, [[17.3, 33.4], [17.7, 34], [18.3, 34.2]], .4); vag(Lm, [[30.7, 33.4], [30.3, 34], [29.7, 34.2]], .4); }
  else { x.fillStyle = L; x.beginPath(); x.moveTo(19.2, 35.5); x.bezierCurveTo(21, 34.6, 22.6, 33.3, 24, 34.3); x.bezierCurveTo(25.4, 33.3, 27, 34.6, 28.8, 35.5); x.bezierCurveTo(27.4, 38.3, 25.6, 39, 24, 39); x.bezierCurveTo(22.4, 39, 20.6, 38.3, 19.2, 35.5); x.fill(); vag(Lm, [[18.8, 35.1], [21.6, 36.2], [26.4, 36.2], [29.2, 35.1]], .42); tona(24, 37.5, 2, Ll, S.lapp ? .85 : .5, .45); }
  const prick = (a, b2, r, f, al = 1) => { x.globalAlpha = al; x.fillStyle = f; x.beginPath(); x.arc(a, b2, r, 0, 7); x.fill(); x.globalAlpha = 1; };
  if (S.frakne) for (const [a, b2, r] of [[9.5, 29, .42], [12, 31, .5], [15, 29.4, .4], [13.4, 28.3, .3], [33, 29.4, .4], [36, 31, .5], [38.6, 29, .42], [34.8, 28.2, .3], [20.6, 28.3, .34], [27.6, 28.1, .34]]) prick(a, b2, r, mork, .75);
  const stjarna = (a, b2, r, n, inre, f) => { x.fillStyle = f; x.beginPath(); for (let k = 0; k < n * 2; k++) { const v = -Math.PI / 2 + k * Math.PI / n, q = k % 2 ? r * inre : r; x.lineTo(a + Math.cos(v) * q, b2 + Math.sin(v) * q); } x.closePath(); x.fill(); }, hj = (a, b2, r, f) => { x.fillStyle = f; x.beginPath(); x.moveTo(a, b2 + r); x.bezierCurveTo(a - r * 1.6, b2 - r * .1, a - r * .8, b2 - r * 1.2, a, b2 - r * .35); x.bezierCurveTo(a + r * .8, b2 - r * 1.2, a + r * 1.6, b2 - r * .1, a, b2 + r); x.fill(); };
  if (S.form === 'hjarta') for (const a of [8.5, 39.5]) hj(a, 31, 2.6, f1);
  if (S.form === 'glitter') for (const [a, b2, r] of [[6.5, 29, .9], [9, 31.6, 1.2], [12, 29, .7], [7.6, 33.4, .6], [35.6, 29, .7], [38.4, 31.6, 1.2], [41.2, 29, .9], [40, 33.4, .6], [10, 28, .5], [38, 28, .5]]) stjarna(a, b2, r * 1.3, 4, .35, r > .8 ? f1 : f2);
  if (S.form === 'morrhar') { for (const s of [-1, 1]) for (const [dy, v] of [[29.6, -.8], [31.6, 0], [33.6, .8]]) vag(f1, [[24 + s * 8, dy], [24 + s * 14, dy + v * .4], [24 + s * 20, dy + v * 1.6]], .5); x.fillStyle = f1; x.beginPath(); x.moveTo(21.8, 28.4); x.quadraticCurveTo(24, 27.4, 26.2, 28.4); x.quadraticCurveTo(25.4, 30.6, 24, 31.2); x.quadraticCurveTo(22.6, 30.6, 21.8, 28.4); x.fill(); }
  if (S.form === 'stjarna') stjarna(38.8, 30.6, 4, 5, .45, f1);
  if (S.form === 'snoflinga') for (const a of [8.8, 39.2]) for (let k = 0; k < 6; k++) { const v = k * Math.PI / 3, X = a + Math.cos(v) * 3.4, Y = 31 + Math.sin(v) * 3.4; vag(f2, [[a, 31], [(a + X) / 2, (31 + Y) / 2], [X, Y]], .5); prick(a + Math.cos(v) * 2.4, 31 + Math.sin(v) * 2.4, .55, f2); }
  if (S.form === 'vinge') for (const s of [-1, 1]) for (const [a, b2, r, f, v] of [[18, 13.4, 3.1, f1, -.7], [19.4, 18.6, 2.3, f2, .5], [18.4, 13.2, 1.3, f2, -.7]]) { x.fillStyle = f; x.beginPath(); x.ellipse(24 + s * a, b2, r * .72, r, s * -v, 0, 7); x.fill(); }
}
const PI2 = Math.PI * 2;
export class Docka {
  constructor(utseende = {}, kladsel = {}, bara = null) { this.bara = bara; this.rot = new T.Group(); this.led = {}; this.mesh = {}; for (const [n, q] of Object.entries(LED)) { const g = new T.Group(), f = FORALDER[n], o = f ? LED[f] : [0, 0, 0]; g.position.set(q[0] - o[0], q[1] - o[1], q[2] - o[2]); (f ? this.led[f] : this.rot).add(g); this.led[n] = g; }
    this.c = document.createElement('canvas'); this.medAnsikte = !bara || bara === 'smink' || bara === 'frisyr'; this.c.width = this.c.height = this.medAnsikte ? AN : 4; this.tex = new T.CanvasTexture(this.c); this.tex.anisotropy = 4; this.tex.colorSpace = T.SRGBColorSpace;
    const g = new Bygg().yta(34, 28, (u, v) => { const q = huvudyta((u - .5) * 2.3, lerp(.72, 2.62, v), 1.006); return [q[0], q[1] - LED.huvud[1], q[2] + .003]; }, { fast: 1 }).geo(), uv = g.getAttribute('uv'); for (let i = 0; i < uv.count; i++) { const x = g.getAttribute('position').getX(i), y = g.getAttribute('position').getY(i) - (HOJD - LED.huvud[1]); uv.setXY(i, x / .74 + .5, y / .74 + .56); }
    this.ansikte = new T.Mesh(g, new T.MeshStandardMaterial({ map: this.tex, transparent: true, roughness: .42, envMapIntensity: .6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); this.ansikte.renderOrder = 1; this.ansikte.receiveShadow = true; this.led.huvud.scale.setScalar(HUVUDSKALA); this.led.huvud.add(this.ansikte); if (bara && bara !== 'smink') this.ansikte.visible = false; this.tathet = bara ? .8 : 1;
    this.fas = Math.random() * 9; this.fart = 0; this.min = ''; this.blinkT = 2 + Math.random() * 3; this.satt(utseende, kladsel); }
  satt(utseende, kladsel) { this.u = { hud: 2, ansikte: 0, kropp: 0, ...utseende }; this.kladsel = kladsel || {}; this.ritaOm(); }
  ritaOm() {
    kval.q = this.tathet; const K = KROPPAR[this.u.kropp] || KROPPAR[0], hud = rgb(HUD[this.u.hud] || HUD[2]), led = hud.map((x) => x * .985), B = {}, b = (n) => (B[n] ||= new Bygg()), o = {}; this.K = K;
    for (const [p, v] of Object.entries(this.kladsel)) { const g = ALLA[v[0]]; if (g) o[p] = { ...g, f1: PALETT[v[1]] || PALETT[0], f2: PALETT[v[2]] || PALETT[0], mo: v[3] || 'slat' }; } this.o = o;
    const skinn = (n) => b(n).hem().penna(hud, hud, 'hud'), kula = (n, x, y, z, r) => b(n).penna(led, led, 'hud').klot(x, y, z, r, r, r, 8, 5);
    const hel = !this.bara || ['frisyr', 'smink', 'orhange', 'naglar', 'ring'].includes(this.bara); if (hel) {
    // kroppen med ett fast underplagg i gräddvitt
    skinn('bal').ringar([[2.4, .08, .08], ...PROFIL.slice(1, 5).map(([y]) => [y, ...kroppen(y, K.b)])], 12); b('bal').penna('#f6eadf', '#f0b9c4', 'prick', 0, 3.2).ringar(PROFIL.slice(4).map(([y]) => [y, ...kroppen(y, K.b).map((r) => r * 1.004)]), 12);
    for (const [s, t] of [['V', 1], ['H', -1]]) {
      kula('bal', t * .272, 2.12, 0, .072); kula('axel' + s, t * .3, 1.74, 0, .056); kula('arm' + s, t * .3, 1.365, 0, .044); kula('bal', t * .125, 1.36, 0, .115); kula('lar' + s, t * .125, .8, 0, .08); kula('smal' + s, t * .125, .15, 0, .055);
      skinn('axel' + s).ringar([[2.16, .03, .03], [2.12, .07, .07], [1.95, .066, .066], [1.78, .055, .055]].map((r) => [...r, t * .3]), 8); skinn('arm' + s).ringar([[1.7, .054, .054], [1.6, .056, .056], [1.4, .042, .042]].map((r) => [...r, t * .3]), 8);
      b('lar' + s).hem().penna('#f6eadf', '#f0b9c4', 'prick', 0, 3.2).ringar([[1.34, .118 * K.b, .125 * K.b], [1.2, .114 * K.b, .12 * K.b]].map((r) => [...r, t * .125]), 9); skinn('lar' + s).ringar([[1.2, .112 * K.b, .117 * K.b], [1.05, .1 * K.b, .104 * K.b], [.86, .08, .082]].map((r) => [...r, t * .125]), 9); skinn('smal' + s).ringar([[.76, .076, .08], [.55, .083, .09], [.2, .05, .053]].map((r) => [...r, t * .125]), 9);
      this.hand(b('hand' + s), t, hud, o); if (!o.sko) skinn('fot' + s).yta(9, 5, (u, v) => { const a = u * Math.PI * 2, f = v * Math.PI; return [t * .125 + Math.sin(a) * Math.sin(f) * .062, .055 + Math.cos(f) * .055 * (Math.cos(a) > 0 ? .8 : 1.25), .05 + Math.cos(a) * Math.sin(f) * .13]; });
    }
    skinn('huvud').yta(64, 44, (u, v) => { const w = u * 2 - 1, a = Math.sign(w) * Math.pow(Math.abs(w), 1.35) * Math.PI; return huvudyta(a, v * Math.PI); }, { fast: 1 }); for (const t of [1, -1]) b('huvud').klot(t * .425, HOJD - .06, 0, .05, .08, .05, 6, 4);
    }
    if (this.bara) for (const n in B) if (!(n === 'huvud' && ['frisyr', 'smink', 'orhange'].includes(this.bara)) && !(/^hand/.test(n) && ['naglar', 'ring'].includes(this.bara))) delete B[n];
    const d = { b, K, o }; kladPa(d); harPa(d); smyckePa(d);
    for (const n in this.mesh) { this.led[n].remove(this.mesh[n]); this.mesh[n].geometry.dispose(); } this.mesh = {};
    for (const n in B) { if (B[n].tom()) continue; const m = B[n].mesh(), q = LED[n]; m.geometry.translate(-q[0], -q[1], -q[2]); this.led[n].add(m); this.mesh[n] = m; }
    this.lyft = d.lyft || 0; this.rot.scale.set(1, K.h * RESNING, 1); kval.q = 1; this.kjol = d.kjol || 0; this.vidd = d.vidd || 0; this.rymd = !!d.vinge; this.ansiktsbild();
  }
  hand(B, t, hud, o) {   // stor hand med fyra fingrar och en tumme, så att naglar och ringar syns
    const h = o.armband?.form.typ; if (h === 'vante' || h === 'handske') return; B.hem().penna(hud, hud, 'hud').klot(t * .3, 1.29, 0, .036, .062, .056, 7, 5); const N = o.naglar?.form;
    for (let i = 0; i < 5; i++) { const tum = i === 4, z = tum ? .062 : .039 - i * .026, l = tum ? .055 : [.075, .09, .085, .066][i], y = tum ? 1.3 : 1.245, vx = tum ? .3 : 0; B.penna(hud, hud, 'hud').ror([[t * .3, y, z], [t * (.3 - vx * .02), y - l * .55, z * (tum ? 1.25 : 1.12)], [t * (.3 - .012), y - l, z * (tum ? 1.3 : 1.16)]], (v) => .0145 - v * .002, 5); B.klot(t * .288, y - l, z * (tum ? 1.3 : 1.16), .0135, .0135, .0135, 5, 4);
      if (N) { const lang = N.typ === 'kort' ? .012 : N.typ === 'klo' ? .055 : .034, f = N.monster === 'prick' ? (i % 2 ? o.naglar.f1 : o.naglar.f2) : N.monster === 'rand' ? (i % 2 ? o.naglar.f2 : o.naglar.f1) : N.monster === 'tona' ? rgb(o.naglar.f1).map((c, k) => lerp(c, rgb(o.naglar.f2)[k], i / 4)) : o.naglar.f1, X = t * (.3 + .004), Y = y - l - .004, Z = z * (tum ? 1.3 : 1.16); B.penna(f, f, 'hud', N.monster === 'glitter' ? .8 : .45); const sp = N.typ === 'klo' ? .25 : .8, l2 = lang + .012; B.ringar([[Y + .014, .001, .001], [Y + .011, .0085, .009], [Y, .0118, .0125], [Y - l2 * .55, .0112, .0125 * lerp(sp, 1, .5)], [Y - l2 * .92, .008 * sp + .001, .0095 * sp + .001], [Y - l2, .001, .001]].map((q) => [...q, X, Z]), 12); if (N.typ !== 'kort' && N.spets) B.penna(o.naglar.f2, o.naglar.f2, 'hud', .5).ringar([[Y - l2 * .6, .0125, .0135], [Y - l2 * .93, .009, .0105], [Y - l2 * 1.03, .001, .001]].map((q) => [...q, X, Z]), 12); B.hem(); } }
  }
  ansiktsbild() { if (this.medAnsikte) rutaAnsikte(this.c, this.u, this.o.smink, this.min, this.o.frisyr?.f1); else return; this.tex.needsUpdate = true; }
  minen(m) { if (m !== this.min) { this.min = m; this.ansiktsbild(); } }
  // rörelser: gång, vila och poser. mal = vinklar per led som lederna glider mot
  rora(dt, t, { gang = 0, pose = null, posT = 0 } = {}) {
    const L = this.led, m = {}, s = Math.sin, w = t * 9.2 + this.fas, a = Math.min(1, gang); this.tid = t;
    const satt = (n, x = 0, y = 0, z = 0) => { m[n] = [x, y, z]; }, and = s(t * 1.9 + this.fas) * .02, stel = this.kjol > .6 ? .55 : 1;
    satt('bal', a * .06 + and * .4, s(w) * .09 * a, s(t * .9 + this.fas) * .015 * (1 - a)); satt('huvud', -a * .04 - and, s(t * .53 + this.fas) * .16 * (1 - a), s(t * .7 + this.fas) * .03);
    satt('axelV', s(w) * .75 * a, 0, .13 + and + this.vidd * .42); satt('axelH', -s(w) * .75 * a, 0, -.13 - and - this.vidd * .42); satt('armV', -.16 - a * .5); satt('armH', -.16 - a * .5); satt('handV'); satt('handH');
    satt('larV', -s(w) * .72 * a * stel); satt('larH', s(w) * .72 * a * stel); satt('smalV', Math.max(0, s(w + 1.1)) * .95 * a * stel); satt('smalH', Math.max(0, -s(w + 1.1)) * .95 * a * stel); satt('fotV', -m.larV[0] * .3); satt('fotH', -m.larH[0] * .3);
    let hopp = Math.abs(s(w)) * .05 * a, vrid = 0, luta = 0; if (pose) { const P = POS[pose]; if (P) { const r = P(posT, satt, m) || {}; hopp = r.hopp || 0; vrid = r.vrid || 0; luta = r.luta || 0; }
      // i en lång kjol hålls benen närmare varandra, annars går knäna genom tyget
      if (this.kjol > .5) { for (const b of ['larV', 'larH']) if (m[b]) m[b] = [m[b][0] * .42, 0, m[b][2] * .38]; for (const b of ['smalV', 'smalH']) if (m[b]) m[b] = [m[b][0] * .16, 0, m[b][2] * .2]; if (pose === 'nigning') hopp *= .6; } }
    // handen hålls upp mot kameran när man väljer naglar, ringar och armband
    if (this.visarHand) { const s2 = this.visarHand, S2 = s2 > 0 ? 'V' : 'H'; m['axel' + S2] = [-.35, 0, s2 * .42]; m['arm' + S2] = [-.25, 0, s2 * 2.35]; m['hand' + S2] = [0, -s2 * 1.45, 0]; m.huvud = [.04, s2 * .28, s2 * .05]; }
    if (this.hoger && !(this.visarHand < 0)) { m.axelH = [-.62, 0, -.28]; m.armH = [-.75, 0, 0]; } const k = 1 - Math.exp(-dt * 13);
    for (const n in m) { const r = L[n].rotation; r.x += (m[n][0] - r.x) * k; r.y += (m[n][1] - r.y) * k; r.z += (m[n][2] - r.z) * k; }
    if (this.mesh.kjol) this.kjolen(dt, w, a, pose); this.hopp = lerp(this.hopp || 0, hopp, k); this.vrid = pose ? vrid : 0; L.bal.position.y = LED.bal[1] + this.lyft + this.hopp; L.bal.rotation.y += 0; this.inre ||= 0; this.rot.children[0].position.x = luta;
    if (t < this.blinkT - 6) this.blinkT = t + 1; if (t > this.blinkT) { if (this.min === 'blink') { this.minen(this.vilomin || ''); this.blinkT = t + 1.8 + Math.random() * 3.4; } else if (this.min === (this.vilomin || '')) { this.minen('blink'); this.blinkT = t + .13; } }
  }
  // kjolen hänger i midjan och skjuvas: den svänger med stegen, släpar efter i farten och ger plats åt ett lyft ben
  kjolen(dt, w, a, pose) {
    const L = this.led, V = L.larV.rotation, H = L.larH.rotation, q = this.sving ||= { x: 0, z: 0, vx: 0, vz: 0, s: 0 }, d = Math.min(.034, dt), fram = Math.max(0, -V.x, -H.x), bak = Math.max(0, V.x, H.x), lang = this.kjol > .5 ? 1 : .7, S = Math.sin;
    const mx = -S(w) * .13 * a * lang + (pose ? -(V.z + H.z) * .6 : 0), mz = a * (.07 + S(w * 2) * .045) + (pose ? (bak - fram) * .5 : 0);
    for (let i = 0; i < 2; i++) { q.vx += ((mx - q.x) * 120 - q.vx * 11) * d / 2; q.vz += ((mz - q.z) * 120 - q.vz * 11) * d / 2; q.x += q.vx * d / 2; q.z += q.vz * d / 2; }
    q.s += ((pose === 'snurr' || pose === 'balett' ? .1 : pose ? Math.min(.08, (fram + bak) * .16) : 0) - q.s) * Math.min(1, dt * 6); const G = L.kjol, p = G.position; G.matrixAutoUpdate = false; G.matrix.set(1 + q.s, q.x, 0, p.x, 0, 1, 0, p.y, 0, q.z, 1 + q.s, p.z, 0, 0, 0, 1); G.matrixWorldNeedsUpdate = true;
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
  kung: (t, s) => { const v = Math.sin(t * 2.1); s('axelV', .25, 0, .68); s('armV', 0, 0, -1.45); s('axelH', -.1, 0, -2.2 - v * .1); s('armH', -.2, 0, -.55 + v * .28); s('handH', 0, Math.sin(t * 6.3) * .7, 0); s('larV', -.1, 0, .16); s('larH', .05, 0, -.12); s('huvud', -.14 + Math.max(0, Math.sin(t * 1.1)) * .22, v * .3, v * .06); s('bal', -.05, v * .16, v * .05); },
  klapp: (t, s) => { const k = Math.abs(Math.sin(t * 7)); for (const [n, q] of [['V', 1], ['H', -1]]) { s('axel' + n, -.72, 0, q * (.12 - .1 * (1 - k))); s('arm' + n, -1.25, 0, q * (-.62 + k * .34)); s('hand' + n, -.2, q * .3, 0); } s('huvud', -.05, Math.sin(t * 1.7) * .16, Math.sin(t * 3.5) * .05); s('bal', .03, 0, Math.sin(t * 3.5) * .035); return { hopp: k * .03 }; },
  provar: (t, s) => { const v = Math.sin(t * 2.4); s('axelV', -.35, 0, 2.35); s('armV', -.9, 0, .7); s('axelH', -.35, 0, -2.35); s('armH', -.9, 0, -.7); s('huvud', -.04, v * .4, v * .07); s('bal', 0, v * .22); },
  robot: (t, s) => { const k = Math.floor(t * 2.6) % 4; s('axelV', [-1.5, 0, -1.5, 0][k], 0, [.05, 1.5, .05, 1.5][k]); s('armV', [0, -1.5, -1.5, 0][k]); s('axelH', [0, -1.5, 0, -1.5][k], 0, [-1.5, -.05, -1.5, -.05][k]); s('armH', [-1.5, 0, 0, -1.5][k]); s('huvud', 0, [.5, 0, -.5, 0][k]); s('bal', 0, [.25, 0, -.25, 0][k]); },
  balett: (t, s) => { s('axelV', 0, 0, 2.75); s('axelH', 0, 0, -2.75); s('armV', 0, 0, .7); s('armH', 0, 0, -.7); s('larV', -.3, 0, 1.0); s('smalV', 0, 0, -1.75); return { vrid: t * 2.6, hopp: .07 }; },
  triumf: (t, s) => { const p = Math.abs(Math.sin(t * 6)) * .15; s('axelH', -.2, 0, -2.9 - p); s('armH', 0, 0, .1); s('axelV', .2, 0, .68); s('armV', 0, 0, -1.4); s('larV', -.5, 0, .1); s('smalV', .75); s('huvud', -.22, 0, -.05); s('bal', -.08); return { hopp: p * .3 }; },
};
