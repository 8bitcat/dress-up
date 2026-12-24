// Små bilder i luften: hjärtan, stjärnor och glitter ur poserna, och plaggen som flyger vid klädbytet.
import { T } from './form.js';
const N = 96, R = Math.random, PI = Math.PI;
const stj = (x, r, n, i) => { x.beginPath(); for (let k = 0; k < n * 2; k++) { const a = -PI / 2 + k * PI / n, q = k % 2 ? r * i : r; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); };
const M = {   // ritas kring mitten i en ruta 96×96
  hjarta: (x) => { x.beginPath(); x.moveTo(0, 32); x.bezierCurveTo(-54, -4, -28, -44, 0, -16); x.bezierCurveTo(28, -44, 54, -4, 0, 32); }, stjarna: (x) => stj(x, 38, 5, .5), glitter: (x) => stj(x, 42, 4, .28),
  krona: (x) => { x.beginPath(); x.moveTo(-34, 24); x.lineTo(-38, -20); x.lineTo(-17, -2); x.lineTo(0, -32); x.lineTo(17, -2); x.lineTo(38, -20); x.lineTo(34, 24); x.closePath(); }, fjader: (x) => { x.beginPath(); x.moveTo(-32, 30); x.quadraticCurveTo(-34, -20, 30, -36); x.quadraticCurveTo(34, 18, -20, 24); x.closePath(); },
  blixt: (x) => { x.beginPath(); for (const [a, b] of [[6, -40], [-26, 6], [-4, 6], [-10, 40], [26, -8], [4, -8]]) x.lineTo(a, b); x.closePath(); }, blad: (x) => { x.beginPath(); x.ellipse(0, 0, 34, 20, .5, 0, 7); }, knapp: (x) => { x.beginPath(); x.arc(0, 0, 34, 0, 7); }, moln: (x) => { x.beginPath(); for (const [a, b, r] of [[-18, 6, 20], [2, -8, 24], [20, 8, 19]]) { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); } },
  fraga: (x) => { x.beginPath(); x.arc(0, 0, 34, 0, 7); } };
const minne = {}; function mat(form, farg) {
  const k = form + farg; if (minne[k]) return minne[k]; const c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'); x.translate(N / 2, N / 2); x.lineJoin = 'round'; M[form](x); x.fillStyle = farg; if (form !== 'moln') { x.lineWidth = 9; x.strokeStyle = '#fffaf0'; x.stroke(); } x.fill(); x.save(); x.clip(); x.fillStyle = '#ffffff70'; x.beginPath(); x.ellipse(-10, -16, 20, 10, -.5, 0, 7); x.fill(); x.restore();
  if (form === 'knapp') { x.fillStyle = '#4a2f3f'; for (const [a, b] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) { x.beginPath(); x.arc(a, b, 4.5, 0, 7); x.fill(); } } if (form === 'fraga') { x.fillStyle = '#fffaf0'; x.font = '700 50px Dyna, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', 0, 3); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return (minne[k] = new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); }
const GUL = '#f7c948', ROSA = '#ec6f9a', ROD = '#e0605a', BLA = '#6db3e0', GRON = '#6fae62', LILA = '#a884d6', VIT = '#fff3dc';
// pose → [form, färger, antal per sekund, varifrån (x, y, z), fart (x, y, z), spridning, storlek, tyngd]
const EFF = {
  stjarna: [['stjarna'], [GUL, BLA, ROSA], 9, [0, 2.3, .1], [0, 1.1, .4], 2.6, .34, -.8], kyss: [['hjarta'], [ROSA, ROD], 4.5, [-.1, 2.45, .5], [.25, .75, 1.5], .55, .36, .5], tanka: [['fraga'], [BLA, LILA], 1.6, [.35, 3.35, .1], [.15, .7, .1], .3, .4, .1],
  hopp: [['knapp'], [GUL, ROD, GRON, BLA], 9, [0, .25, .2], [0, 3.1, .5], 2.2, .27, -6], flygel: [['fjader'], [VIT, BLA], 7, [0, 2.1, -.1], [0, .1, .2], 1.9, .36, -.5], kung: [['krona', 'glitter', 'glitter'], [GUL], 5.5, [0, 3.35, .1], [0, .7, .1], 1.25, .34, -.6],
  robot: [['blixt'], [GUL, BLA], 6, [0, 2.2, .2], [0, .5, .5], 2.8, .32, -1], balett: [['blad'], ['#f6b3c6', ROSA], 9, [0, 3.7, 0], [0, -.35, .1], 1.5, .24, -.55], triumf: [['stjarna', 'glitter'], [GUL, ROD, BLA], 11, [-.35, 3.6, .1], [0, 2.3, .3], 2.1, .32, -3.6], snurr: [['glitter'], [VIT, GUL], 4, [0, 1.2, 0], [0, .5, 0], 1.5, .22, -.2] };
export function gnistor(sc) {
  let l = [], pl = []; const ut = (m, x, y, z, vx, vy, vz, st, liv, g) => { if (l.length > 70) return; const s = new T.Sprite(m); s.position.set(x, y, z); s.scale.setScalar(.001); sc.add(s); l.push({ s, vx, vy, vz, st, t: 0, liv, g, v: (R() - .5) * 2.4 }); };
  const val = (a) => a[Math.floor(R() * a.length)];
  return {
    pose(p, d, dt, posT) { const E = EFF[p]; if (!E || posT < .25) return; d.gnT = (d.gnT || 0) + dt * E[2]; while (d.gnT > 1) { d.gnT--; const o = d.rot.position, [fx, fy, fz] = E[3], [vx, vy, vz] = E[4], q = E[5], a = R() * PI * 2; ut(mat(val(E[0]), val(E[1])), o.x + fx + Math.cos(a) * .12, o.y + fy, o.z + fz, vx + Math.cos(a) * q * .5 * (.5 + R()), vy * (.75 + R() * .5), vz + Math.sin(a) * q * .22, E[6] * (.75 + R() * .5), 1.25 + R() * .5, E[7]); } },
    puff(x, y, z, n = 7) { for (let i = 0; i < n; i++) { const a = i / n * PI * 2; ut(mat(i % 2 ? 'moln' : 'knapp', i % 2 ? '#fff3dc' : val([GUL, ROD, BLA, GRON])), x + Math.cos(a) * .25, y + (R() - .3) * .9, z + .35, Math.cos(a) * 1.7, .6 + R(), .3, i % 2 ? .6 : .26, .75 + R() * .3, i % 2 ? 0 : -3); } },
    plagg(bild, a, b, vanta) { const t = new T.CanvasTexture(bild); t.colorSpace = T.SRGBColorSpace; const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false })); s.visible = false; sc.add(s); pl.push({ s, t: -vanta / .62, a: { x: a.x, y: a.y, z: a.z }, b, h: 1.4 + R() * 1.1, r: (R() - .5) * 5, forst: vanta === 0 }); if (!bild.klar) bild.nar?.push(() => { t.needsUpdate = true; }); },
    steg(dt) {
      l = l.filter((g) => { g.t += dt; const u = g.t / g.liv; if (u >= 1) { g.s.removeFromParent(); return false; } g.vy += g.g * dt; const p = g.s.position; p.x += g.vx * dt; p.y += g.vy * dt; p.z += g.vz * dt; g.vx *= 1 - dt * .9; g.s.scale.setScalar(g.st * Math.min(1, u * 7) * Math.min(1, (1 - u) * 2.6) + .001); return true; });
      pl = pl.filter((g) => { g.t += dt / .62; const u = Math.max(0, g.t); g.s.visible = g.t > 0; const e = u * u * (3 - 2 * u); g.s.position.set(g.a.x + (g.b.x - g.a.x) * e, 1.5 + Math.sin(u * PI) * g.h, g.a.z + (g.b.z - g.a.z) * e + .4); g.s.scale.setScalar(.75 + Math.sin(u * PI) * .75); g.s.material.rotation = g.r * (1 - u); if (u >= 1) { if (g.forst) this.puff(g.b.x, 1.5, g.b.z); g.s.removeFromParent(); g.s.material.map.dispose(); g.s.material.dispose(); return false; } return true; });
    },
  };
}
