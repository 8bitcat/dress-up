// Ritverktyget: täta, mjuka former som samlas per led. Varje hörn bär två färger, ett mönster och en glans, så att allt i spelet ritas med ett enda material.
import * as T from '../vendor/three.module.js';
import { monsterStapel, MONSTERNR } from './tyg.js';
export { T };
const C = new T.Color(), farg = (h) => { C.set(h).convertSRGBToLinear?.(); return [C.r, C.g, C.b]; }, minne = {};
export const rgb = (h) => (minne[h] ||= (() => { const c = new T.Color(h); return [c.r, c.g, c.b]; })());
const lerp = (a, b, t) => a + (b - a) * t;
// hur tätt formerna delas upp: 1 = dockan man ser nära, lägre för det som står längre bort
export const kval = { q: 1 };
const tat = (bas, r) => Math.max(5, Math.round(Math.max(bas * .8, 9 + 30 * Math.sqrt(Math.max(0, r))) * lerp(.34, 1, Math.min(1, kval.q)) * (kval.q > 1 ? kval.q : 1)));
// en mjuk kurva genom punkterna. Skarpa hörn (över 48°) behåller sin vinkel men får en liten fas som fångar ljuset.
const mjuk = (P, vinkel, sluten = false, delar = 3) => { delar = Math.max(1, Math.round(delar * (kval.q < .4 ? .3 : kval.q < .7 ? .6 : 1)));
  const n = P.length; if (n < 2) return P; const d = P[0].length, dif = (a, b) => { const v = vinkel(a, b), l = Math.hypot(...v) || 1e-9; return [v, l]; }, H = [];
  for (let i = 0; i < n; i++) { const a = P[i - 1] || (sluten ? P[n - 2] : null), b = P[i + 1] || (sluten ? P[1] : null); if (!a || !b) { H.push(1); continue; } const [u, lu] = dif(a, P[i]), [v, lv] = dif(P[i], b); H.push(u.reduce((s2, x, k) => s2 + x * v[k], 0) / lu / lv < .67 ? 1 : 0); }
  const ut = []; for (let i = 0; i < n - 1; i++) { const p1 = P[i], p2 = P[i + 1], p0 = P[i - 1] || (sluten ? P[n - 2] : p1), p3 = P[i + 2] || (sluten ? P[1] : p2), l = dif(p1, p2)[1], l0 = dif(p0, p1)[1], l3 = dif(p2, p3)[1], rak = H[i] && H[i + 1];
    const t1 = (k) => (H[i] ? null : (p2[k] - p0[k]) / (l + l0) * l), t2 = (k) => (H[i + 1] ? null : (p3[k] - p1[k]) / (l + l3) * l), fas = Math.min(.018, l * .16) / l, steg = rak ? [0, 1] : Array.from({ length: delar + 1 }, (_, q) => q / delar);
    const lista = [...new Set([...(H[i] && i ? [fas] : [0]), ...steg.slice(1, -1), ...(H[i + 1] && i < n - 2 ? [1 - fas] : i === n - 2 ? [1] : [])])]; if (i === n - 2 && H[i + 1] && !lista.includes(1)) lista.push(1);
    for (const t of lista) { const q = []; for (let k = 0; k < d; k++) { const A = p1[k] || 0, B = p2[k] || 0; let m1 = t1(k), m2 = t2(k); const s1 = B - A; if (rak) { q.push(lerp(A, B, t)); continue; } if (m1 == null) m1 = m2 == null ? s1 : 1.5 * s1 - m2 / 2; if (m2 == null) m2 = 1.5 * s1 - m1 / 2; const t3 = t * t * t, tt = t * t; q.push((2 * t3 - 3 * tt + 1) * A + (t3 - 2 * tt + t) * m1 + (3 * tt - 2 * t3) * B + (t3 - tt) * m2); } ut.push(q); } }
  return ut;
};
export class Bygg {
  constructor() { this.p = []; this.n = []; this.u = []; this.a = []; this.b = []; this.m = []; this.f1 = rgb('#ffffff'); this.f2 = this.f1; this.mo = 0; this.gl = 0; this.tat = 5; this.M = null; }
  // pennan: färg 1, färg 2, mönster, glans (0 matt, 1 lyser), rutor per längdenhet
  penna(f1, f2 = f1, mo = 'slat', gl = 0, tat = 5) { this.f1 = typeof f1 === 'string' ? rgb(f1) : f1; this.f2 = typeof f2 === 'string' ? rgb(f2) : f2; this.mo = MONSTERNR[mo] ?? 0; this.gl = gl; this.tat = tat; return this; }
  flytta(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) { this.M = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s)); return this; }
  hem() { this.M = null; return this; }
  horn(x, y, z, u, v, nt = 1) { if (this.M) { const w = V1.set(x, y, z).applyMatrix4(this.M); x = w.x; y = w.y; z = w.z; } this.p.push(x, y, z); this.u.push(u, v); const n = nt; this.a.push(this.f1[0] * n, this.f1[1] * n, this.f1[2] * n); this.b.push(this.f2[0] * n, this.f2[1] * n, this.f2[2] * n); this.m.push(this.mo, this.gl); }
  tri(a, b, c, n) { for (const h of [a, b, c]) this.horn(h[0], h[1], h[2], (h[3] ?? h[0]) * this.tat, (h[4] ?? h[1]) * this.tat, h[5] ?? n); const P = this.p, i = P.length - 9, q = kryss(P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2], P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2]); this.n.push(...q, ...q, ...q); return this; }
  fyr(a, b, c, d, n) { this.tri(a, b, c, n); this.tri(a, c, d, n); }
  // en böjd yta: f(u, v) → [x, y, z] med u och v 0–1. UV följer den verkliga längden så att mönstret inte sträcks. ton(u, v) mörknar i veck.
  // nat = formen är ritad på just de här rutorna (veck, tänder): då mjukas rutnätet i stället för att räknas om
  yta(nu, nv, f, { ton = null, runt = null, baksida = 0, nat = 0, fast = 0 } = {}) {
    if (!fast) { const k = 1 + kval.q, u0 = nu, v0 = nv; nu = Math.round(nu * (nat ? (kval.q < .6 ? 2 : 3) : nu > 22 ? Math.max(1, k * .75) : k)); nv = nv === 1 && !nat ? 2 : Math.round(nv * (nv > 7 ? k * .8 : k)); if (nat) { const g = Array.from({ length: v0 + 1 }, (_, j) => Array.from({ length: u0 + 1 }, (_, i) => f(i / u0, j / v0))), sl = Math.hypot(...g[0][0].map((x, k2) => x - g[0][u0][k2])) < 1e-4, f0 = f, t0 = ton; void f0; f = (u, v) => { const x = Math.min(u0 - 1e-6, u * u0), i = Math.floor(x), t = x - i, y = Math.min(v0 - 1e-6, v * v0), j = Math.floor(y), w = y - j, q = (jj) => { const R = g[jj], a = R[i - 1] || (sl ? R[u0 - 1] : R[i]), b = R[i], c = R[i + 1], d = R[i + 2] || (sl ? R[1] : c); return b.map((B2, k2) => { const m1 = (c[k2] - a[k2]) / 2, m2 = (d[k2] - B2) / 2, tt = t * t, t3 = tt * t; return (2 * t3 - 3 * tt + 1) * B2 + (t3 - 2 * tt + t) * m1 + (3 * tt - 2 * t3) * c[k2] + (t3 - tt) * m2; }); }, A = q(j), B3 = q(j + 1); return A.map((z, k2) => lerp(z, B3[k2], w)); }; if (t0) ton = (u, v) => { const x = Math.min(u0 - 1e-6, u * u0), i = Math.floor(x), t = x - i; return lerp(t0(i / u0, v), t0((i + 1) / u0, v), t); }; } }
    const r = nu + 1, n = r * (nv + 1), P = new Float64Array(n * 3), TN = new Float64Array(n), U = new Float64Array(r), VV = new Float64Array(nv + 1), e = this.M?.elements;
    for (let j = 0, q = 0; j <= nv; j++) for (let i = 0; i <= nu; i++, q++) { const h = f(i / nu, j / nv); P[q * 3] = h[0]; P[q * 3 + 1] = h[1]; P[q * 3 + 2] = h[2]; TN[q] = ton ? ton(i / nu, j / nv) : 1; }
    const av = (a, b) => Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]), mi = Math.floor(nv / 2) * r, lika = (a, b) => av(a, b) < 1e-4;
    let omk = runt; if (omk == null) { omk = 0; for (let i = 1; i <= nu; i++) omk += av(mi + i, mi + i - 1); } omk = Math.max(1, Math.round(omk * this.tat)) / this.tat;
    const kv = Math.floor(nu / 4); for (let i = 0; i <= nu; i++) U[i] = i / nu * omk * this.tat; for (let j = 1; j <= nv; j++) VV[j] = VV[j - 1] - av(j * r + kv, (j - 1) * r + kv) * this.tat;
    const sluten = lika(mi, mi + nu), stangd = nv > 2 && lika(0, nv * r) && lika(1, nv * r + 1) && !lika(0, 1);
    if (e) for (let q = 0; q < n * 3; q += 3) { const x = P[q], y = P[q + 1], z = P[q + 2]; P[q] = e[0] * x + e[4] * y + e[8] * z + e[12]; P[q + 1] = e[1] * x + e[5] * y + e[9] * z + e[13]; P[q + 2] = e[2] * x + e[6] * y + e[10] * z + e[14]; }
    // mjuka normaler: varje hörn får medelvärdet av grannrutorna, men skarpa kanter (kjolfållar, spolar, tallrikar) förblir skarpa
    const N = new Float64Array(nu * nv * 3), L = new Float64Array(nu * nv);
    for (let j = 0, k = 0; j < nv; j++) for (let i = 0; i < nu; i++, k++) { const A = (j * r + i) * 3, B = A + r * 3, C = B + 3, D = A + 3, ax = P[C] - P[A], ay = P[C + 1] - P[A + 1], az = P[C + 2] - P[A + 2], bx = P[D] - P[B], by = P[D + 1] - P[B + 1], bz = P[D + 2] - P[B + 2], x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; N[k * 3] = x; N[k * 3 + 1] = y; N[k * 3 + 2] = z; L[k] = Math.sqrt(x * x + y * y + z * z); }
    const { p, n: ut, u, a: fa, b: fb, m } = this, [r1, g1, b1] = this.f1, [r2, g2, b2] = this.f2, H = new Float64Array(12);
    for (let j = 0, k = 0; j < nv; j++) for (let i = 0; i < nu; i++, k++) {
      const ex = N[k * 3], ey = N[k * 3 + 1], ez = N[k * 3 + 2], gr = L[k] * .5;
      for (let h = 0; h < 4; h++) { const dj = h === 1 || h === 2 ? 1 : -1, di = h > 1 ? 1 : -1; let x = ex, y = ey, z = ez;
        for (let w = 1; w < 4; w++) { let j2 = w & 1 ? j + dj : j, i2 = w & 2 ? i + di : i; if (j2 < 0 || j2 >= nv) { if (!stangd) continue; j2 = (j2 + nv) % nv; } if (i2 < 0 || i2 >= nu) { if (!sluten) continue; i2 = (i2 + nu) % nu; } const q = j2 * nu + i2, qx = N[q * 3], qy = N[q * 3 + 1], qz = N[q * 3 + 2]; if (ex * qx + ey * qy + ez * qz > gr * L[q]) { x += qx; y += qy; z += qz; } }
        const l = Math.sqrt(x * x + y * y + z * z) || 1; H[h * 3] = x / l; H[h * 3 + 1] = y / l; H[h * 3 + 2] = z / l; }
      for (let sida = 1; sida >= (baksida ? -1 : 1); sida -= 2) { const ord = sida > 0 ? FRAMOT : BAKOT; for (let o = 0; o < 6; o++) { const h = ord[o], jj = h === 1 || h === 2 ? j + 1 : j, ii = h > 1 ? i + 1 : i, q = jj * r + ii, t = TN[q] * (sida > 0 ? 1 : baksida); p.push(P[q * 3], P[q * 3 + 1], P[q * 3 + 2]); ut.push(H[h * 3] * sida, H[h * 3 + 1] * sida, H[h * 3 + 2] * sida); u.push(U[ii], VV[jj]); fa.push(r1 * t, g1 * t, b1 * t); fb.push(r2 * t, g2 * t, b2 * t); m.push(this.mo, this.gl); } }
    }
    return this;
  }
  // ringar runt y-axeln: [[y, rx, rz, cx, cz] …] uppifrån och ner
  ringar(l, seg = 10, o = {}) { const m = l.length > 1 ? mjuk(l.map((r) => [r[0], r[1], r[2] ?? r[1], r[3] || 0, r[4] || 0]), (a, b) => [b[0] - a[0], (b[1] - a[1] + b[2] - a[2]) / 2 + (b[3] - a[3])]) : l, n = m.length - 1, R = Math.max(...l.map((q) => Math.max(q[1], q[2] ?? 0))); return this.yta(tat(seg, R), n, (u, v) => { const r = m[Math.round(v * n)], t = u * Math.PI * 2; return [r[3] + Math.sin(t) * r[1], r[0], r[4] + Math.cos(t) * r[2]]; }, { ...o, fast: 1 }); }
  klot(x, y, z, rx, ry = rx, rz = rx, seg = 8, rad = 5) { const s = tat(seg, Math.max(rx, ry, rz)); return this.yta(s, Math.max(rad, Math.round(s * .55)), (u, v) => { const t = u * Math.PI * 2, f = v * Math.PI; return [x + Math.sin(t) * Math.sin(f) * rx, y + Math.cos(f) * ry, z + Math.cos(t) * Math.sin(f) * rz]; }, { fast: 1 }); }
  // låda med rundade kanter
  lada(x, y, z, w, h, d, smal = 1) {
    const H = [w / 2, h / 2, d / 2], r = Math.min(.07, Math.min(w, h, d) * .24), I = H.map((q) => q - r), tt = this.tat, M = this.M, V = new T.Vector3(), nm = M ? new T.Matrix3().getNormalMatrix(M) : null, { p, n, u, a, b, m } = this, [r1, g1, b1] = this.f1, [r2, g2, b2] = this.f2, stort = Math.max(w, h, d) > .09 && r > .004;
    for (const [ax, s] of [[2, 1], [2, -1], [0, 1], [0, -1], [1, 1], [1, -1]]) { const i1 = ax === 0 ? 2 : 0, i2 = ax === 1 ? 2 : 1, vrid = (ax === 2 ? s : ax === 0 ? -s : -s) > 0, G = stort ? [0, 1, 2, 3] : [0, 3], gp = (k, i) => (k === 0 ? -H[i] : k === 1 ? -I[i] : k === 2 ? I[i] : H[i]);
      const pt = (i, j) => { const q = [0, 0, 0]; q[ax] = s * H[ax]; q[i1] = gp(i, i1); q[i2] = gp(j, i2); let N; if (stort) { const c = q.map((v, k) => Math.max(-I[k], Math.min(I[k], v))), e = q.map((v, k) => v - c[k]), l = Math.hypot(...e) || 1; N = e.map((v) => v / l); for (let k = 0; k < 3; k++) q[k] = c[k] + N[k] * r; } else { N = [0, 0, 0]; N[ax] = s; } const sm = lerp(1, smal, (q[1] + H[1]) / h), P = [q[0] * sm + x, q[1] + y, q[2] * sm + z], uv = [q[i1] + H[i1], q[i2] + H[i2]]; if (M) { V.set(...P).applyMatrix4(M); P[0] = V.x; P[1] = V.y; P[2] = V.z; V.set(...N).applyMatrix3(nm).normalize(); N = [V.x, V.y, V.z]; } return [P, N, uv]; };
      for (let j = 0; j < G.length - 1; j++) for (let i = 0; i < G.length - 1; i++) { const A = pt(G[i], G[j]), B = pt(G[i + 1], G[j]), C2 = pt(G[i + 1], G[j + 1]), D = pt(G[i], G[j + 1]); for (const q of vrid ? [A, B, C2, A, C2, D] : [C2, B, A, D, C2, A]) { p.push(...q[0]); n.push(...q[1]); u.push(q[2][0] * tt, q[2][1] * tt); a.push(r1, g1, b1); b.push(r2, g2, b2); m.push(this.mo, this.gl); } } }
    return this;
  }
  ror(punkter, r, seg = 6, stangd = false) { const rad = typeof r === 'function' ? r : () => r, R0 = Math.max(rad(0), rad(.5), rad(.25)), P0 = punkter.length > 2 && !stangd ? mjuk(punkter.map((q, i) => [...q, i / (punkter.length - 1)]), (a, b) => [b[0] - a[0], b[1] - a[1], b[2] - a[2]], false, 4) : typeof r === 'function' ? Array.from({ length: (punkter.length - 1) * 6 + 1 }, (_, i) => { const x = i / 6, k = Math.min(punkter.length - 2, Math.floor(x)); return [...punkter[k].map((v, d) => lerp(v, punkter[k + 1][d], x - k)), x / (punkter.length - 1)]; }) : punkter.map((q, i) => [...q, i / (punkter.length - 1)]), n = P0.length - 1, V = P0.map((q) => new T.Vector3(q[0], q[1], q[2])); seg = tat(seg, R0); let x0 = null; const ram = V.map((_, i) => { const t = (i === 0 ? (stangd ? V[1].clone().sub(V[n - 1]) : V[1].clone().sub(V[0])) : i === n ? (stangd ? V[1].clone().sub(V[n - 1]) : V[n].clone().sub(V[n - 1])) : V[i + 1].clone().sub(V[i - 1])).normalize(); let a = x0 ? x0.clone() : Math.abs(t.y) > .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0); a.sub(t.clone().multiplyScalar(a.dot(t))).normalize(); x0 = a; return [a, t.clone().cross(a)]; });
    return this.yta(seg, n, (u, v) => { const i = Math.round(v * n), t = -u * Math.PI * 2, q = V[i], [a, b] = ram[i], R = rad(P0[i][3]); return [q.x + (a.x * Math.cos(t) + b.x * Math.sin(t)) * R, q.y + (a.y * Math.cos(t) + b.y * Math.sin(t)) * R, q.z + (a.z * Math.cos(t) + b.z * Math.sin(t)) * R]; }, { fast: 1 }); }
  torus(x, y, z, R, r, { rx = 0, ry = 0, rz = 0, n = 12, seg = 5, platt = 1 } = {}) { n = tat(n, R * 1.5); const e = new T.Euler(rx, ry, rz), l = []; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2, q = new T.Vector3(Math.sin(t) * R, 0, Math.cos(t) * R * platt).applyEuler(e); l.push([q.x + x, q.y + y, q.z + z]); } return this.ror(l, r, seg, true); }
  // platt figur med tjocklek ur en kontur [[x, y] …] moturs
  skiva(kontur, dj, x = 0, y = 0, z = 0) {
    let K = kontur; if (K.length > 5) { const l = K.map((q) => [...q]); l.push([...K[0]]); K = mjuk(l, (a, b) => [b[0] - a[0], b[1] - a[1]], true, 4); const a = K[0], b = K[K.length - 1]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-5) K.pop(); }
    const n = K.length, f = dj / 2; let cx = 0, cy = 0, S = 0; for (const q of K) { cx += q[0] / n; cy += q[1] / n; S = Math.max(S, Math.hypot(...q)); } const e = Math.min(f * .7, S * .12), inne = K.map((q, i) => { const a = K[(i + n - 1) % n], b = K[(i + 1) % n], X = b[1] - a[1], Y = a[0] - b[0], l = Math.hypot(X, Y) || 1; return [q[0] - X / l * e, q[1] - Y / l * e]; }), N = (nx, ny, nz) => { const l = Math.hypot(nx, ny, nz) || 1; return [nx / l, ny / l, nz / l]; };
    const nm = this.M ? new T.Matrix3().getNormalMatrix(this.M) : null, V = new T.Vector3(), T3 = (h) => { for (const [q, no] of h) { this.horn(q[0] + x, q[1] + y, q[2] + z, q[0] * this.tat, q[1] * this.tat); if (nm) { V.set(...no).applyMatrix3(nm).normalize(); this.n.push(V.x, V.y, V.z); } else this.n.push(...no); } };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, ut = (k) => { const a = K[(k + n - 1) % n], b = K[(k + 1) % n], X = b[1] - a[1], Y = a[0] - b[0], l = Math.hypot(X, Y) || 1; return [X / l, Y / l]; }, a = K[i], b = K[j], ai = inne[i], bi = inne[j], na = ut(i), nb = ut(j), lut = f * .45;
      for (const s of [1, -1]) { const fr = [0, 0, s], A = [[ai[0], ai[1], s * f], N(na[0] * .3, na[1] * .3, s)], B = [[bi[0], bi[1], s * f], N(nb[0] * .3, nb[1] * .3, s)], C2 = [[cx, cy, s * f], fr], A2 = [[a[0], a[1], s * lut], N(na[0], na[1], s * .5)], B2 = [[b[0], b[1], s * lut], N(nb[0], nb[1], s * .5)]; T3(s > 0 ? [A, B, C2] : [B, A, C2]); T3(s > 0 ? [A2, B2, B, A2, B, A] : [B2, A2, A, B2, A, B]); }
      T3([[[a[0], a[1], -lut], [na[0], na[1], 0]], [[b[0], b[1], -lut], [nb[0], nb[1], 0]], [[b[0], b[1], lut], [nb[0], nb[1], 0]], [[a[0], a[1], -lut], [na[0], na[1], 0]], [[b[0], b[1], lut], [nb[0], nb[1], 0]], [[a[0], a[1], lut], [na[0], na[1], 0]]]); }
    return this; }
  tom() { return !this.p.length; }
  geo() { const g = new T.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new T.BufferAttribute(new Float32Array(a), k)); F('position', this.p, 3); F('normal', this.n, 3); F('uv', this.u, 2); F('fa', this.a, 3); F('fb', this.b, 3); F('mg', this.m, 2); return g; }
  mesh(skugga = true) { const m = new T.Mesh(this.geo(), material()); m.castShadow = skugga; m.receiveShadow = true; return m; }
}
const FRAMOT = [0, 1, 2, 0, 2, 3], BAKOT = [3, 2, 1, 3, 1, 0], V1 = new T.Vector3(), kryss = (ax, ay, az, bx, by, bz) => { const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = Math.sqrt(x * x + y * y + z * z) || 1; return [x / l, y / l, z / l]; };
export const kontur = {
  hjarta: (s) => [[0, -.9], [.55, -.35], [.95, .15], [.9, .6], [.5, .85], [0, .5], [-.5, .85], [-.9, .6], [-.95, .15], [-.55, -.35]].map((q) => [q[0] * s, q[1] * s]),
  stjarna: (s, n = 5, inre = .45) => Array.from({ length: n * 2 }, (_, i) => { const t = Math.PI / 2 + i * Math.PI / n, r = i % 2 ? inre : 1; return [Math.cos(t) * r * s, Math.sin(t) * r * s]; }),
  mane: (s) => [[.35, .95], [-.2, .9], [-.72, .5], [-.9, 0], [-.72, -.5], [-.2, -.9], [.35, -.95], [-.05, -.5], [-.2, 0], [-.05, .5]].map((q) => [q[0] * s, q[1] * s]),
  rund: (s, n = 10) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * Math.PI * 2) * s, Math.sin(i / n * Math.PI * 2) * s]),
  blad: (s) => [[0, -1], [.42, -.45], [.5, .1], [.25, .65], [0, 1], [-.25, .65], [-.5, .1], [-.42, -.45]].map((q) => [q[0] * s, q[1] * s]),
};
// Materialet: två färger blandas av mönstret, trådarna ger ytan struktur, och glansen bestämmer om det är tyg, hud, hår, metall eller en lampa.
let mat = null;
export function material() {
  if (mat) return mat; mat = new T.MeshStandardMaterial({ side: T.FrontSide, roughness: .8, metalness: 0, envMapIntensity: .75 }); mat.onBeforeCompile = (s) => {
    s.uniforms.atlas = { value: monsterStapel() }; mat.userData.s = s;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fa; attribute vec3 fb; attribute vec2 mg; varying vec3 vFa; varying vec3 vFb; flat varying float vNr; varying float vGl; varying vec2 vTyg;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFa=fa; vFb=fb; vNr=mg.x; vGl=mg.y; vTyg=uv;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2DArray atlas; varying vec3 vFa; varying vec3 vFb; flat varying float vNr; varying float vGl; varying vec2 vTyg; vec4 tygT; float arHar; float arHud; float arTyg;`)
      .replace('#include <color_fragment>', `float nr=floor(vNr+.5); tygT=texture(atlas,vec3(vTyg,nr)); arHar=nr==${MONSTERNR.har}.?1.:0.; arHud=nr==${MONSTERNR.hud}.?1.:0.; arTyg=(1.-arHar)*(1.-arHud)*(1.-smoothstep(.04,.2,vGl))*((nr>14.5&&nr<17.5)||nr>20.5?0.:1.); diffuseColor.rgb*=mix(vFa,vFb,tygT.r)*tygT.g*2.;`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=mix(.82,.16,smoothstep(.02,.5,vGl)); roughnessFactor=mix(roughnessFactor,.46,arHud*(1.-smoothstep(.1,.4,vGl))); roughnessFactor=mix(roughnessFactor,.5,arHar); if(nr==${MONSTERNR.tra}.||nr==${MONSTERNR.marmor}.||nr==${MONSTERNR.kakel}.) roughnessFactor=min(roughnessFactor,.42); if(nr==${MONSTERNR.paljett}.) roughnessFactor=.24; roughnessFactor=clamp(roughnessFactor-tygT.b*.35,.08,1.);`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=smoothstep(.45,.62,vGl)*.62; if(nr==${MONSTERNR.paljett}.) metalnessFactor=.45;`)
      .replace('#include <normal_fragment_maps>', `{ float styrka=(arTyg*.0055+arHar*.012+(nr==${MONSTERNR.stick}.?.03:0.)+(nr==${MONSTERNR.tegel}.?.05:0.)+(nr==${MONSTERNR.paljett}.||nr==${MONSTERNR.fjall}.?.03:0.)+(nr==${MONSTERNR.kakel}.?.025:0.)); vec2 du=fwidth(vTyg); styrka*=1.-smoothstep(.004,arTyg>.5?.013:.03,max(du.x,du.y)); if(styrka>0.){ vec2 dh=vec2(dFdx(tygT.a),dFdy(tygT.a))*styrka; vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx); float det=dot(sx,r1); vec3 g=sign(det)*(dh.x*r1+dh.y*r2); normal=normalize(abs(det)*normal-g); } }`)
      .replace('#include <opaque_fragment>', `{ vec3 V=normalize(vViewPosition); float ndv=clamp(dot(normal,V),0.,1.), kant=pow(1.-ndv,3.); outgoingLight+=diffuseColor.rgb*kant*(arTyg*.5+arHud*.35)*vec3(1.,.86,.76); outgoingLight+=diffuseColor.rgb*vec3(.16,.05,.03)*arHud*(1.-ndv);
        if(arHar>.5){ vec3 q0=dFdx(-vViewPosition), q1=dFdy(-vViewPosition); vec2 t0=dFdx(vTyg), t1=dFdy(vTyg); vec3 S=-q0*t1.x+q1*t0.x; S=normalize(S-normal*dot(S,normal)+vec3(1e-5)); vec3 Hv=normalize(V+normalize(vec3(-.25,.9,.45))); float d=dot(S,Hv)+(tygT.a-.5)*.22, sp=pow(max(0.,1.-d*d),46.), s2=pow(max(0.,1.-(d+.16)*(d+.16)),18.); outgoingLight+=(vec3(1.,.95,.88)*sp*.2+diffuseColor.rgb*s2*.75)*smoothstep(0.,.45,ndv+.1); }
        float lys=smoothstep(.74,.98,vGl); outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.7,lys); outgoingLight+=tygT.b*diffuseColor.rgb*.25; }\n#include <opaque_fragment>`);
  }; return mat;
}
// omgivningen som speglas i pärlor, lack och metall: ett rum med varma fönster och lampor
export function omgivning(r) {
  const s = new T.Scene(), M = (f, k = 1) => new T.MeshBasicMaterial({ color: new T.Color(f).multiplyScalar(k), side: T.DoubleSide }), b = (x, y, z, w, h, d, m) => { const q = new T.Mesh(new T.BoxGeometry(w, h, d), m); q.position.set(x, y, z); s.add(q); };
  b(0, 0, 0, 20, 12, 20, new T.MeshBasicMaterial({ color: '#7d6a72', side: T.BackSide })); b(0, -5.8, 0, 20, .2, 20, M('#6b4a38')); b(0, 5.7, 0, 9, .1, 9, M('#fff1dc', 5)); b(-9.7, 1, 2, .1, 6, 5, M('#fff4e6', 6)); b(9.7, 1, -3, .1, 5, 3, M('#cfdcff', 3)); b(3, 1.5, 9.7, 6, 5, .1, M('#ffe9d2', 3.4)); b(-4, 2, -9.7, 4, 5, .1, M('#ffd9c0', 2));
  const p = new T.PMREMGenerator(r), t = p.fromScene(s, .04).texture; p.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.(); }); return t;
}
export { lerp };
