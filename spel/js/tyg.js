// Tygerna: 256×256 punkter per mönster i en bildstapel, mjukt ritade. Rött = hur mycket färg 2, grönt = ljushet (128 = som den är), blått = glimt, alfa = höjd (trådar, maskor och veck).
import * as T from '../vendor/three.module.js';
const NAMN = ['slat', 'rand', 'prick', 'rut', 'blom', 'hjarta', 'stjarna', 'stick', 'zigzag', 'fjall', 'leopard', 'mane', 'spets', 'paljett', 'frukt', 'tra', 'tegel', 'tapet', 'matta', 'hud', 'har', 'marmor', 'kakel', 'bok', 'gras'];
export const MONSTERNR = Object.fromEntries(NAMN.map((n, i) => [n, i])), ANTAL = NAMN.length;
const N = 256, PI = Math.PI, r0 = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return h - Math.floor(h); };
// brus som går ihop i kanterna
const brus = (x, y, n, f = 0) => { const X = x / N * n, Y = y / N * n, i = Math.floor(X), j = Math.floor(Y), u = X - i, v = Y - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (a, b) => r0(((a % n) + n) % n + f * 17, ((b % n) + n) % n); return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t; };
// hårstrån: brus som är långt på höjden och går ihop i kanterna
const strag = (x, y, n, f) => { const s = x + Math.sin(y / N * PI * 2 + f) * 5; return brus(((s % N) + N) % N, 0, n, f) * .75 + (.5 + .5 * Math.sin(y / N * PI * 2 + brus(((s % N) + N) % N, 0, n, f + 4) * 12)) * .25; };
const vav = (x, y) => { const a = Math.sin(x / N * PI * 2 * 32), b = Math.sin(y / N * PI * 2 * 32), o = ((Math.floor(x / 4) + Math.floor(y / 4)) & 1); return .5 + (o ? a : b) * .22 + (r0(x, y) - .5) * .12; };
// formerna i vitt: x = ritytan, allt ritas även över kanterna
const runt = (x, X, Y, r, f) => { for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) { if (X + a < -r * 1.5 || X + a > N + r * 1.5 || Y + b < -r * 1.5 || Y + b > N + r * 1.5) continue; x.save(); x.translate(X + a, Y + b); f(x); x.restore(); } };
const G = (v) => `rgb(${v},0,0)`, cirkel = (x, r, v = 255) => { x.fillStyle = G(v); x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); };
const stj = (x, r, n = 5, i = .45, v = 255) => { x.fillStyle = x.strokeStyle = G(v); x.lineJoin = 'round'; x.lineWidth = r * .22; x.beginPath(); for (let k = 0; k < n * 2; k++) { const a = -PI / 2 + k * PI / n, q = k % 2 ? r * i : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fill(); x.stroke(); };
const hjarta = (x, r, v = 255) => { x.fillStyle = G(v); x.beginPath(); x.moveTo(0, r * .9); x.bezierCurveTo(-r * 1.5, -r * .1, -r * .8, -r * 1.1, 0, -r * .35); x.bezierCurveTo(r * .8, -r * 1.1, r * 1.5, -r * .1, 0, r * .9); x.fill(); };
const mane = (x, r, v = 255) => { x.fillStyle = G(v); x.beginPath(); x.arc(0, 0, r, .6, 2 * PI - .6); x.quadraticCurveTo(-r * .25, 0, Math.cos(.6) * r, Math.sin(.6) * r); x.fill(); };
const blad = (x, r, a, v) => { x.save(); x.rotate(a); x.fillStyle = G(v); x.beginPath(); x.ellipse(r * .62, 0, r * .55, r * .34, 0, 0, 7); x.fill(); x.restore(); };
const FORM = {
  rand: (x) => { x.fillStyle = G(255); x.fillRect(0, 64, N, 64); x.fillRect(0, 192, N, 64); },
  prick: (x) => { for (const [a, b] of [[64, 64], [192, 64], [0, 192], [128, 192]]) runt(x, a, b, 32, () => cirkel(x, 31)); },
  rut: (x) => { x.globalCompositeOperation = 'lighter'; x.fillStyle = G(125); for (const k of [0, 128]) { x.fillRect(k, 0, 58, N); x.fillRect(0, k, N, 58); } x.fillStyle = G(70); for (const k of [92, 220]) { x.fillRect(k, 0, 6, N); x.fillRect(0, k, N, 6); } x.globalCompositeOperation = 'source-over'; },
  blom: (x) => { [[50, 48, 34, 0], [182, 92, 27, .5], [86, 176, 29, .3], [218, 214, 33, .9]].forEach(([a, b, r, v]) => { runt(x, a, b, r * 2, () => { x.strokeStyle = G(130); x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-r * .8, r, -r * 1.3, r * 1.1); x.stroke(); blad(x, r * .9, 2.2 + v, 140); blad(x, r * .8, 2.9 + v, 120); }); runt(x, a, b, r, () => { for (let k = 0; k < 5; k++) blad(x, r, k / 5 * PI * 2 + v, 255); cirkel(x, r * .27, 60); }); }); for (const [a, b] of [[128, 20], [20, 120], [150, 160], [130, 236]]) runt(x, a, b, 7, () => cirkel(x, 6, 200)); },
  hjarta: (x) => { runt(x, 64, 62, 40, () => hjarta(x, 32)); runt(x, 192, 190, 40, () => hjarta(x, 32)); runt(x, 192, 62, 12, () => hjarta(x, 9, 170)); runt(x, 64, 190, 12, () => hjarta(x, 9, 170)); },
  stjarna: (x) => { runt(x, 60, 58, 34, () => stj(x, 28)); runt(x, 188, 186, 34, () => stj(x, 28)); for (const [a, b, r] of [[186, 52, 8], [66, 196, 8], [222, 108, 5], [108, 124, 6], [24, 128, 4], [150, 236, 4]]) runt(x, a, b, r, () => stj(x, r, 4, .4)); },
  mane: (x) => { runt(x, 66, 60, 34, () => { x.rotate(-.4); mane(x, 30); }); runt(x, 194, 188, 34, () => { x.rotate(.3); mane(x, 30); }); for (const [a, b, r] of [[176, 48, 10], [70, 176, 10], [226, 100, 5], [116, 220, 6], [128, 116, 5]]) runt(x, a, b, r, () => stj(x, r, 4, .35)); },
  frukt: (x) => { for (const [a, b] of [[62, 66], [190, 194]]) runt(x, a, b, 44, () => { x.strokeStyle = G(120); x.lineWidth = 5; x.beginPath(); x.moveTo(-14, 14); x.quadraticCurveTo(-6, -22, 8, -34); x.moveTo(16, 18); x.quadraticCurveTo(14, -16, 8, -34); x.stroke(); x.save(); x.translate(8, -34); blad(x, 24, .3, 120); x.restore(); x.save(); x.translate(-15, 18); cirkel(x, 16); x.translate(32, 5); cirkel(x, 16); x.restore(); }); },
  zigzag: (x) => { x.lineJoin = 'miter'; for (const y of [32, 160]) for (const [w, v, d] of [[34, 255, 0], [9, 120, 44]]) { x.strokeStyle = G(v); x.lineWidth = w; for (const e of [-N, 0, N]) { x.beginPath(); for (let k = -1; k <= 5; k++) x.lineTo(k * 64, y + e + d + (k & 1 ? 32 : -32)); x.stroke(); } } },
  leopard: (x) => { for (let i = 0; i < 17; i++) { const a = r0(i, 1) * N * .25 + (i % 4) * 64, b = Math.floor(i / 4) * 60 + r0(i, 2) * 26, r = 17 + r0(i, 3) * 7, h = r0(i, 4) * 6; runt(x, a, b, r * 1.4, () => { x.scale(1.2, 1); cirkel(x, r * .75, 95); x.strokeStyle = G(255); x.lineCap = 'round'; x.lineWidth = 9; for (const [s, e] of [[h, h + 1.5], [h + 2.2, h + 3.5], [h + 4.2, h + 5.4]]) { x.beginPath(); x.arc(0, 0, r, s, e); x.stroke(); } }); } },
  spets: (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) runt(x, i * 64 + 32, j * 64 + 32, 32, () => { x.strokeStyle = G(235); x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 27, 0, 7); x.stroke(); for (let k = 0; k < 6; k++) blad(x, 17, k / 6 * PI * 2, 255); cirkel(x, 4, 80); }); x.strokeStyle = G(190); x.lineWidth = 3; for (let k = 0; k <= 8; k++) { x.beginPath(); x.moveTo(k * 32, 0); x.lineTo(k * 32, N); x.moveTo(0, k * 32); x.lineTo(N, k * 32); x.stroke(); } },
  tapet: (x) => { for (const [a, b] of [[64, 64], [192, 64], [0, 192], [128, 192]]) runt(x, a, b, 60, () => { x.strokeStyle = G(180); x.lineWidth = 3.5; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, 56); x.bezierCurveTo(s * 50, 26, s * 40, -22, 0, -56); x.stroke(); x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(s * 26, 22, s * 26, 0, s * 12, -2); x.stroke(); } for (const v of [-PI / 2, -PI / 2 - .75, -PI / 2 + .75]) blad(x, 24, v, 230); cirkel(x, 5, 255); }); },
  matta: (x) => { x.strokeStyle = G(255); x.lineWidth = 9; x.strokeRect(16, 16, 224, 224); x.lineWidth = 3; x.strokeRect(30, 30, 196, 196); x.strokeRect(6, 6, 244, 244); runt(x, 128, 128, 90, () => { x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 66, 0, 7); x.stroke(); for (let k = 0; k < 12; k++) blad(x, 56, k / 12 * PI * 2, k % 2 ? 235 : 130); cirkel(x, 13, 40); cirkel(x, 7, 255); }); for (const a of [52, 204]) for (const b of [52, 204]) runt(x, a, b, 18, () => { for (let k = 0; k < 4; k++) blad(x, 19, k * PI / 2 + PI / 4, 220); }); },
};
// ljus, glimt och höjd per punkt; k = hur mycket färg 2 punkten har
const mitt = (v) => Math.min(v, 1 - v);
const YTA = {
  stick: (x, y) => { const X = x / 32 % 1, V = (y / 16 + Math.abs(X - .5) * 1.4) % 1, b = Math.sin(V * PI) * Math.pow(Math.sin(Math.abs(X - .5) * 2 * PI), .5) || 0, rad = Math.floor(y / 64) === 2; return [108 + b * 26, 0, b, rad && Math.floor(x / 32) % 2 ? 255 : 0]; },
  fjall: (x, y) => { const rad = Math.floor(y / 32), X = ((x + (rad % 2) * 16) % 32 - 16) / 16, Y = (y % 32) / 32, d = Math.hypot(X, Y * 1.1), i = d < 1; return [i ? 118 + (1 - Y) * 26 : 96, i && Y < .3 ? 160 * (1 - Math.abs(X)) : 0, i ? .35 + Y * .6 : .1, i ? 40 + Y * 200 : 0]; },
  paljett: (x, y) => { const rad = Math.floor(y / 16), X = (x + (rad % 2) * 8), i = Math.floor(X / 16) % 16, dx = X % 16 - 8, dy = y % 16 - 8, d = Math.hypot(dx, dy) / 8, n = r0(i, rad); return [d < 1 ? 104 + n * 46 : 78, d < 1 && n > .45 ? 255 * (1 - d * .5) : 0, d < 1 ? .5 + (dx * (n - .5) + dy * (r0(rad, i) - .5)) * .08 : 0, d < 1 ? (n > .6 ? 255 : n * 170) : 0]; },
  tra: (x, y) => { const p = Math.floor(y / 64), s = (x + p * 97) % N, f = Math.min(y % 64, 64 - y % 64, s, N - s), a = brus(x, y * 1, 4, p) * 5 + brus(x * 1, y, 32, p + 3) * .8, ad = .5 + .5 * Math.sin((y / 64 * 5 + a) * PI * 2), k = f < 1.6 ? 1 : 0, n = r0(p, 7); return [k ? 92 : 124 + ad * 7 - (r0(x >> 3, y) > .9 ? 7 : 0), 0, k ? 0 : .6 + ad * .1, k ? 230 : n * 70 + ad * 95]; },
  tegel: (x, y) => { const p = Math.floor(y / 64), X = (x + (p % 2) * 64) % 128, f = Math.min(y % 64, 64 - y % 64, X, 128 - X), n = r0(Math.floor((x + (p % 2) * 64) / 128) % 2, p), b = brus(x, y, 32); return [f < 4 ? 124 : 112 + n * 22 + b * 12, 0, Math.min(1, f / 7) * .7 + b * .25, f < 4 ? 255 : b * 30]; },
  hud: (x, y) => [128, 0, .5 + (brus(x, y, 64) - .5) * .1, 0],
  har: (x, y) => { const n = strag(x, y, 48, 0), m = strag(x, y, 14, 2), o = strag(x, y, 100, 5); return [108 + n * 20 + m * 18 + o * 6, 0, n * .45 + m * .45 + o * .1, Math.max(0, (m - .5) * 420) * (.6 + n * .4)]; },
  marmor: (x, y) => { const v = Math.abs(Math.sin((x + y * 1) / N * PI * 2 + (brus(x, y, 4) * 5 + brus(x, y, 12) * 1.8))); return [128, 0, .5, Math.pow(1 - v, 7) * 230 + brus(x, y, 6, 3) * 34]; },
  kakel: (x, y) => { const f = Math.min(x % 128, 128 - x % 128, y % 128, 128 - y % 128); return [f < 2.5 ? 100 : 128, 0, Math.min(1, f / 7), (Math.floor(x / 128) + Math.floor(y / 128)) % 2 ? 255 : 0]; },
  bok: (x, y) => { const p = Math.floor(x / 32), X = x % 32 / 32; return [100 + Math.sin(X * PI) * 34, 0, Math.sin(X * PI), y > 34 && y < 48 || y > 200 && y < 208 ? 230 : r0(p, 2) * 130]; },
  gras: (x, y) => { const n = brus(x, y / 4, 64), m = brus(x, y, 8); return [100 + n * 40 + m * 10, 0, n, m * 150 + (n > .7 ? 60 : 0)]; },
};
const klara = {};
export function ritaMonster(namn) {   // → Uint8 rgba 256×256
  if (klara[namn]) return klara[namn]; const ut = new Uint8Array(N * N * 4), F = FORM[namn], Y = YTA[namn]; let d = null;
  if (F) { const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, N, N); F(x); d = x.getImageData(0, 0, N, N).data; }
  for (let y = 0, i = 0; y < N; y++) for (let x = 0; x < N; x++, i += 4) { if (Y) { const q = Y(x, y); ut[i] = q[3]; ut[i + 1] = q[0]; ut[i + 2] = q[1]; ut[i + 3] = Math.max(0, Math.min(255, q[2] * 255)); } else { const v = namn === 'matta' ? .5 + (r0(x >> 1, y >> 1) - .5) * .7 : vav(x, y), k = d ? d[i] : 0; ut[i] = k; ut[i + 1] = 128 + (v - .5) * 20 + (k > 128 ? 2 : 0); ut[i + 2] = (namn === 'stjarna' || namn === 'mane') && k > 200 ? 90 : 0; ut[i + 3] = v * 200 + k * .2; } }
  return (klara[namn] = ut);
}
let tex = null; void mitt;
export function monsterStapel() {
  if (tex) return tex; const d = new Uint8Array(N * N * 4 * ANTAL); NAMN.forEach((n, l) => { const b = ritaMonster(n); for (let y = 0; y < N; y++) d.set(b.subarray(y * N * 4, (y + 1) * N * 4), (l * N + N - 1 - y) * N * 4); });
  tex = new T.DataArrayTexture(d, N, N, ANTAL); tex.format = T.RGBAFormat; tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.magFilter = T.LinearFilter; tex.minFilter = T.LinearMipmapLinearFilter; tex.generateMipmaps = true; tex.anisotropy = 4; tex.colorSpace = T.NoColorSpace; tex.needsUpdate = true; return tex;
}
export const RUTA = N;
