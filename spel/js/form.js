// Ritverktyget: låg-poly-former som samlas per led. Varje hörn bär två färger, ett mönster och en glans, så att allt i spelet ritas med ett enda material.
import * as T from '../vendor/three.module.js';
import { monsterAtlas, MONSTERNR, RUTOR } from './tyg.js';
export { T };
const C = new T.Color(), farg = (h) => { C.set(h).convertSRGBToLinear?.(); return [C.r, C.g, C.b]; }, minne = {};
export const rgb = (h) => (minne[h] ||= (() => { const c = new T.Color(h); return [c.r, c.g, c.b]; })());
const lerp = (a, b, t) => a + (b - a) * t;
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
  yta(nu, nv, f, { ton = null, runt = null, baksida = 0 } = {}) {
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
  ringar(l, seg = 10, o = {}) { const n = l.length - 1; return this.yta(seg, n, (u, v) => { const r = l[Math.round(v * n)], t = u * Math.PI * 2; return [(r[3] || 0) + Math.sin(t) * r[1], r[0], (r[4] || 0) + Math.cos(t) * (r[2] ?? r[1])]; }, o); }
  klot(x, y, z, rx, ry = rx, rz = rx, seg = 8, rad = 5) { return this.yta(seg, rad, (u, v) => { const t = u * Math.PI * 2, f = v * Math.PI; return [x + Math.sin(t) * Math.sin(f) * rx, y + Math.cos(f) * ry, z + Math.cos(t) * Math.sin(f) * rz]; }); }
  lada(x, y, z, w, h, d, smal = 1) { const a = w / 2, b = h / 2, c = d / 2, s = smal, P = [[-a, -b, -c], [a, -b, -c], [a, -b, c], [-a, -b, c], [-a * s, b, -c * s], [a * s, b, -c * s], [a * s, b, c * s], [-a * s, b, c * s]].map((q) => [q[0] + x, q[1] + y, q[2] + z]); const uv = (q, i, j) => [...q, i, j], F = (q, r, s2, t, W, H) => this.fyr(uv(P[q], 0, 0), uv(P[r], W, 0), uv(P[s2], W, H), uv(P[t], 0, H)); F(3, 2, 6, 7, w, h); F(1, 0, 4, 5, w, h); F(2, 1, 5, 6, d, h); F(0, 3, 7, 4, d, h); F(7, 6, 5, 4, w, d); F(0, 1, 2, 3, w, d); return this; }
  ror(punkter, r, seg = 6, stangd = false) { const n = punkter.length - 1, V = punkter.map((q) => new T.Vector3(...q)), rad = typeof r === 'function' ? r : () => r; let x0 = null; const ram = V.map((_, i) => { const t = (i === 0 ? (stangd ? V[1].clone().sub(V[n - 1]) : V[1].clone().sub(V[0])) : i === n ? (stangd ? V[1].clone().sub(V[n - 1]) : V[n].clone().sub(V[n - 1])) : V[i + 1].clone().sub(V[i - 1])).normalize(); let a = x0 ? x0.clone() : Math.abs(t.y) > .9 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0); a.sub(t.clone().multiplyScalar(a.dot(t))).normalize(); x0 = a; return [a, t.clone().cross(a)]; });
    return this.yta(seg, n, (u, v) => { const i = Math.round(v * n), t = -u * Math.PI * 2, q = V[i], [a, b] = ram[i], R = rad(i / n); return [q.x + (a.x * Math.cos(t) + b.x * Math.sin(t)) * R, q.y + (a.y * Math.cos(t) + b.y * Math.sin(t)) * R, q.z + (a.z * Math.cos(t) + b.z * Math.sin(t)) * R]; }); }
  torus(x, y, z, R, r, { rx = 0, ry = 0, rz = 0, n = 12, seg = 5, platt = 1 } = {}) { const e = new T.Euler(rx, ry, rz), l = []; for (let i = 0; i <= n; i++) { const t = i / n * Math.PI * 2, q = new T.Vector3(Math.sin(t) * R, 0, Math.cos(t) * R * platt).applyEuler(e); l.push([q.x + x, q.y + y, q.z + z]); } return this.ror(l, r, seg, true); }
  // platt figur med tjocklek ur en kontur [[x, y] …] moturs
  skiva(kontur, dj, x = 0, y = 0, z = 0) { const n = kontur.length; let cx = 0, cy = 0; for (const q of kontur) { cx += q[0] / n; cy += q[1] / n; } for (let i = 0; i < n; i++) { const a = kontur[i], b = kontur[(i + 1) % n], f = dj / 2; this.tri([a[0] + x, a[1] + y, z + f], [b[0] + x, b[1] + y, z + f], [cx + x, cy + y, z + f]); this.tri([b[0] + x, b[1] + y, z - f], [a[0] + x, a[1] + y, z - f], [cx + x, cy + y, z - f]); this.fyr([a[0] + x, a[1] + y, z - f], [b[0] + x, b[1] + y, z - f], [b[0] + x, b[1] + y, z + f], [a[0] + x, a[1] + y, z + f], .82); } return this; }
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
// Materialet: två färger blandas av mönsteratlasen, hårda pixlar, mjukt ljus i tre steg och en varm kant
let mat = null; export const stil = { monster: 1, steg: 1 };
export function material() {
  if (mat) return mat; mat = new T.MeshLambertMaterial({ side: T.FrontSide }); mat.onBeforeCompile = (s) => {
    s.uniforms.atlas = { value: monsterAtlas() }; s.uniforms.medMonster = { value: stil.monster }; mat.userData.s = s;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fa; attribute vec3 fb; attribute vec2 mg; varying vec3 vFa; varying vec3 vFb; varying vec2 vMg; varying vec2 vTyg; varying vec3 vBlick; varying vec3 vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvFa=fa; vFb=fb; vMg=mg; vTyg=uv; vNo=normalize(normalMatrix*normal); vBlick=-(modelViewMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D atlas; uniform float medMonster; varying vec3 vFa; varying vec3 vFb; varying vec2 vMg; varying vec2 vTyg; varying vec3 vBlick; varying vec3 vNo;')
      .replace('#include <color_fragment>', `float nr=floor(vMg.x+.5); vec2 r=(floor(fract(vTyg)*32.)+.5)/32.; vec4 t=texture2D(atlas,(vec2(mod(nr,${RUTOR}.),floor(nr/${RUTOR}.))+r)/${RUTOR}.); vec3 kl=mix(vFa,vFb,t.r*medMonster); kl*=mix(1.,t.g*2.,medMonster); diffuseColor.rgb*=kl;`)
      .replace('#include <opaque_fragment>', `float kant=pow(1.-abs(dot(normalize(vNo),normalize(vBlick))),3.); float mj=(floor(vMg.x+.5)==19.)?.55:.16; outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.02,mj); outgoingLight+=diffuseColor.rgb*kant*.3*vec3(1.,.86,.72); outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,min(1.,vMg.y)); if(vMg.y>0.02&&vMg.y<.9){ float sp=pow(max(0.,dot(normalize(vNo),normalize(normalize(vBlick)+vec3(-.35,.7,.45)))),18.); outgoingLight+=vec3(1.,.95,.88)*sp*vMg.y*2.4*(t.b>.5?1.6:.7);}\n#include <opaque_fragment>`);
  }; return mat;
}
export { lerp };
