// Tygerna: 32×32 bildpunkter per mönster i en atlas. Rött = hur mycket färg 2, grönt = ljushet (128 = som den är), blått = glimt.
import * as T from '../vendor/three.module.js';
export const RUTOR = 5;
const NAMN = ['slat', 'rand', 'prick', 'rut', 'blom', 'hjarta', 'stjarna', 'stick', 'zigzag', 'fjall', 'leopard', 'mane', 'spets', 'paljett', 'frukt', 'tra', 'tegel', 'tapet', 'matta', 'hud', 'har', 'marmor', 'kakel', 'bok', 'gras'];
export const MONSTERNR = Object.fromEntries(NAMN.map((n, i) => [n, i]));
const bild = (rader) => rader.trim().split('\n').map((r) => r.trim());
const STAMP = { blom: bild(`..11..
.1111.
11..11
11..11
.1111.
..11..`), hjarta: bild(`.11.11.
1111111
1111111
.11111.
..111..
...1...`), stjarna: bild(`...1...
...1...
.11111.
1111111
..111..
.11.11.
.1...1.`), mane: bild(`..111.
.11...
11....
11....
11....
.11..1
..111.`), frukt: bild(`...2..
..22..
.1111.
111111
111111
111111
.1111.`) };
let tex = null;
const kant = (n) => ((n % 32) + 32) % 32;
export function ritaMonster(namn) {   // → Uint8 rgb 32×32
  const ut = new Uint8ClampedArray(32 * 32 * 3), s = (x, y, r, g = 128, b = 0) => { const i = (kant(y) * 32 + kant(x)) * 3; ut[i] = r; ut[i + 1] = g; ut[i + 2] = b; }, r0 = (x, y) => { const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5; return h - Math.floor(h); };
  const alla = (f) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const q = f(x, y); if (Array.isArray(q)) s(x, y, q[0], q[1] ?? 128, q[2] ?? 0); else s(x, y, q); } };
  const vav = (x, y) => 128 - ((x + y) % 2 ? 0 : 5) - (y % 4 === 3 ? 3 : 0), stampla = (b, x0, y0, r = 255) => b.forEach((rad, y) => [...rad].forEach((c, x) => { if (c !== '.') s(x0 + x, y0 + y, c === '2' ? 110 : r, y > b.length * .6 ? 116 : 132); }));
  switch (namn) {
    case 'rand': alla((x, y) => [y % 16 < 8 ? 0 : 255, vav(x, y) - (y % 8 === 7 ? 8 : 0)]); break;
    case 'prick': alla((x, y) => { const X = (x + (y >= 16 ? 8 : 0)) % 16 - 8, Y = y % 16 - 8; return [X * X + Y * Y < 14 ? 255 : 0, vav(x, y)]; }); break;
    case 'rut': alla((x, y) => { const a = x % 16 < 7, b = y % 16 < 7, l = x % 16 === 11 || y % 16 === 11; return [a && b ? 255 : a || b ? 130 : l ? 200 : 0, vav(x, y) - (a && b ? 4 : 0)]; }); break;
    case 'blom': alla((x, y) => [0, vav(x, y)]); for (const [x, y] of [[3, 3], [19, 9], [8, 19], [25, 24]]) { stampla(STAMP.blom, x, y); s(x - 2, y + 6, 150, 100); s(x - 1, y + 7, 150, 100); s(x + 7, y - 1, 150, 100); } break;
    case 'hjarta': alla((x, y) => [0, vav(x, y)]); stampla(STAMP.hjarta, 4, 5); stampla(STAMP.hjarta, 20, 21); break;
    case 'stjarna': alla((x, y) => [0, vav(x, y)]); stampla(STAMP.stjarna, 3, 4); stampla(STAMP.stjarna, 19, 20); for (const [x, y] of [[22, 6], [8, 24], [27, 13], [13, 15]]) s(x, y, 255, 140, 255); break;
    case 'mane': alla((x, y) => [0, vav(x, y)]); stampla(STAMP.mane, 5, 4); stampla(STAMP.mane, 21, 19); for (const [x, y] of [[20, 5], [21, 6], [8, 20], [9, 21], [28, 12], [14, 27]]) s(x, y, 255, 140, 255); break;
    case 'frukt': alla((x, y) => [0, vav(x, y)]); stampla(STAMP.frukt, 4, 4); stampla(STAMP.frukt, 20, 19); stampla(STAMP.frukt, 21, 3, 220); break;
    case 'stick': alla((x, y) => { const X = x % 8, V = (y + (X < 4 ? X : 7 - X)) % 4; const fig = Math.floor(y / 8) === 2 && (Math.floor(x / 4) % 2); return [fig ? 255 : 0, V === 0 ? 104 : V === 1 ? 134 : 126 - (X === 0 || X === 7 ? 12 : 0)]; }); break;
    case 'zigzag': alla((x, y) => { const t = Math.abs(x % 16 - 8); return [(y + t) % 16 < 5 ? 255 : (y + t) % 16 < 7 ? 110 : 0, vav(x, y)]; }); break;
    case 'fjall': alla((x, y) => { const rad = Math.floor(y / 8), X = (x + (rad % 2) * 4) % 8 - 3.5, Y = y % 8, d = Math.hypot(X, Y); return [d > 4.2 ? 0 : Y < 2 ? 60 : 190, d > 3.4 && d < 4.4 ? 96 : 140 - Y * 3, Y < 1.5 && Math.abs(X) < 1.2 ? 255 : 0]; }); break;
    case 'leopard': alla((x, y) => [0, vav(x, y)]); for (let i = 0; i < 11; i++) { const cx = Math.floor(i * 11.7 % 32), cy = Math.floor(i * 7.3 % 32 + (i % 3) * 3), hal = Math.floor(r0(i, 3) * 8); for (let k = 0; k < 8; k++) if (k !== hal && k !== (hal + 1) % 8) { const X = [0, 1, 2, 2, 2, 1, 0, 0][k], Y = [0, 0, 0, 1, 2, 2, 2, 1][k]; s(cx + X * 1.4 | 0, cy + Y, 255, 118); s((cx + X * 1.4 | 0) + 1, cy + Y, 255, 122); } s(cx + 2, cy + 1, 90, 120); } break;
    case 'spets': alla((x, y) => { const X = x % 8 - 3.5, Y = y % 8 - 3.5, d = Math.hypot(X, Y); return [d < 1.3 ? 255 : d > 2.6 && d < 3.7 ? 235 : (x + y) % 4 === 0 || (x - y + 32) % 4 === 0 ? 190 : 0, 130]; }); break;
    case 'paljett': alla((x, y) => { const rad = Math.floor(y / 4), X = (x + (rad % 2) * 2) % 4, Y = y % 4, n = r0(Math.floor((x + (rad % 2) * 2) / 4), rad); return [n > .62 ? 255 : n * 160, Y === 3 || X === 3 ? 92 : 118 + n * 50, X === 1 && Y === 0 && n > .4 ? 255 : 0]; }); break;
    case 'tra': alla((x, y) => { const p = Math.floor(y / 8), n = r0(p, 7), k = r0(Math.floor((x + p * 11) / 5), y); return [y % 8 === 0 || (x + p * 13) % 32 === 0 ? 255 : n * 70 + (k > .72 ? 60 : 0), y % 8 === 1 ? 140 : 128 - (k > .8 ? 8 : 0)]; }); break;
    case 'tegel': alla((x, y) => { const p = Math.floor(y / 8), X = (x + (p % 2) * 8) % 16; return [y % 8 === 0 || X === 0 ? 255 : 0, 120 + r0(Math.floor((x + (p % 2) * 8) / 16), p) * 20 + (y % 8 === 1 ? 8 : 0)]; }); break;
    case 'tapet': alla((x, y) => { const X = Math.abs(x % 16 - 8), Y = y % 16, d = X + Math.abs(Y - 8); return [d === 7 || (d < 3) ? 255 : x % 16 === 0 ? 120 : 0, 128]; }); break;
    case 'matta': alla((x, y) => { const b = Math.min(x, y, 31 - x, 31 - y); return [b === 2 || b === 3 || b === 6 ? 255 : (Math.abs(x - 15.5) + Math.abs(y - 15.5) < 8 && Math.abs(x - 15.5) + Math.abs(y - 15.5) > 5) ? 255 : 0, 120 + ((x + y) % 2) * 10]; }); break;
    case 'har': alla((x, y) => { const n = r0(x, Math.floor(y / 11 + r0(x, 1) * 3)); return [n > .7 ? 255 : 0, n < .22 ? 108 : n > .85 ? 146 : 128, n > .93 ? 255 : 0]; }); break;
    case 'marmor': alla((x, y) => { const v = Math.sin(x * .4 + Math.sin(y * .39) * 2.2 + y * .2); return [Math.abs(v) < .13 ? 200 : Math.abs(v) < .3 ? 60 : 0, 128]; }); break;
    case 'kakel': alla((x, y) => [(Math.floor(x / 16) + Math.floor(y / 16)) % 2 ? 255 : 0, x % 16 === 0 || y % 16 === 0 ? 108 : x % 16 === 1 || y % 16 === 1 ? 140 : 128]); break;
    case 'bok': alla((x, y) => { const p = Math.floor(x / 5), n = r0(p, 2); return [x % 5 === 0 ? 255 : y > 3 && y < 7 ? 170 : n * 120, x % 5 === 1 ? 142 : 122]; }); break;
    case 'gras': alla((x, y) => { const n = r0(x, y >> 1); return [n > .8 ? 255 : 0, n < .2 ? 116 : 128]; }); break;
    case 'hud': alla(() => [0, 128]); break;
    default: alla((x, y) => [0, vav(x, y)]);
  }
  return ut;
}
export function monsterAtlas() {
  if (tex) return tex; const W = 32 * RUTOR, d = new Uint8Array(W * W * 4);
  NAMN.forEach((n, i) => { const b = ritaMonster(n), ox = (i % RUTOR) * 32, oy = Math.floor(i / RUTOR) * 32; for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { const q = ((oy + 31 - y) * W + ox + x) * 4, k = (y * 32 + x) * 3; d[q] = b[k]; d[q + 1] = b[k + 1]; d[q + 2] = b[k + 2]; d[q + 3] = 255; } });
  tex = new T.DataTexture(d, W, W); tex.magFilter = tex.minFilter = T.NearestFilter; tex.colorSpace = T.NoColorSpace; tex.needsUpdate = true; return tex;
}
