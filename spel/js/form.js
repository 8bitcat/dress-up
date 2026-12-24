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
    const g = []; for (let j = 0; j <= nv; j++) { const r = []; for (let i = 0; i <= nu; i++) { const q = f(i / nu, j / nv); r.push([q[0], q[1], q[2], 0, 0, ton ? ton(i / nu, j / nv) : 1]); } g.push(r); }
    let omk = runt; if (omk == null) { omk = 0; const r = g[Math.floor(nv / 2)]; for (let i = 1; i <= nu; i++) omk += Math.hypot(r[i][0] - r[i - 1][0], r[i][1] - r[i - 1][1], r[i][2] - r[i - 1][2]); } omk = Math.max(1, Math.round(omk * this.tat)) / this.tat;
    let v = 0; for (let j = 0; j <= nv; j++) { if (j) { const k = Math.floor(nu / 4); v += Math.hypot(...[0, 1, 2].map((x) => g[j][k][x] - g[j - 1][k][x])); } for (let i = 0; i <= nu; i++) { g[j][i][3] = i / nu * omk; g[j][i][4] = -v; } }
    // mjuka normaler: varje hörn får medelvärdet av grannrutorna, men skarpa kanter (kjolfållar, spolar, tallrikar) förblir skarpa
    const M = this.M, W = g.map((r) => r.map((q) => { if (!M) return q; const w = V1.set(q[0], q[1], q[2]).applyMatrix4(M); return [w.x, w.y, w.z]; })), N = [], lika = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-4, mi = W[Math.floor(nv / 2)], sluten = lika(mi[0], mi[nu]), stangd = nv > 2 && lika(W[0][0], W[nv][0]) && lika(W[0][1], W[nv][1]) && !lika(W[0][0], W[0][1]);
    for (let j = 0; j < nv; j++) { N.push([]); for (let i = 0; i < nu; i++) { const a = W[j][i], b = W[j + 1][i], c = W[j + 1][i + 1], d = W[j][i + 1]; N[j].push(kryss(c[0] - a[0], c[1] - a[1], c[2] - a[2], d[0] - b[0], d[1] - b[1], d[2] - b[2], 1)); } }
    const mjuk = (cj, ci, dj, di) => { const e = N[cj][ci], le = Math.hypot(...e) || 1, s = [0, 0, 0]; for (const j0 of [cj, cj + dj]) for (const i0 of [ci, ci + di]) { let j = j0, i = i0; if (j < 0 || j >= nv) { if (!stangd) continue; j = (j + nv) % nv; } if (i < 0 || i >= nu) { if (!sluten) continue; i = (i + nu) % nu; } const q = N[j][i], l = Math.hypot(...q); if (l < 1e-9 || (e[0] * q[0] + e[1] * q[1] + e[2] * q[2]) / l / le < .5) continue; s[0] += q[0]; s[1] += q[1]; s[2] += q[2]; } const l = Math.hypot(...s) || 1; return [s[0] / l, s[1] / l, s[2] / l]; };
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = g[j][i], b = g[j + 1][i], c = g[j + 1][i + 1], d = g[j][i + 1], na = mjuk(j, i, -1, -1), nb = mjuk(j, i, 1, -1), nc = mjuk(j, i, 1, 1), nd = mjuk(j, i, -1, 1), norm = (l, t = 1) => { const k = this.n.length - 18; l.forEach((q, x) => { for (let y = 0; y < 3; y++) this.n[k + x * 3 + y] = q[y] * t; }); }; this.fyr(a, b, c, d); norm([na, nb, nc, na, nc, nd]); if (baksida) { const m = (h) => [...h.slice(0, 5), h[5] * baksida]; this.fyr(m(d), m(c), m(b), m(a)); norm([nd, nc, nb, nd, nb, na], -1); } }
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
const V1 = new T.Vector3(), kryss = (ax, ay, az, bx, by, bz, ra) => { const x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx, l = ra ? 1 : Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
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
