// Bilderna av plaggen: varje plagg ritas för sig med samma 3D-form som på dockan. Knapparnas ikoner är små pixelbilder.
import { T } from './form.js';
import { Docka, PALETT } from './docka.js';
import { ALLA, AV, PER } from './plagg.js';
import { MONSTERNR, ritaMonster } from './tyg.js';
import { Scen } from './scen.js';
const S = 132; let r = null, sc, cam; const minne = {}, ko = [];
function start() { r = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); r.setSize(S, S, false); r.setClearColor(0, 0); sc = new T.Scene(); sc.add(new T.HemisphereLight('#fff6ea', '#c9a6a6', 2.6)); const l = new T.DirectionalLight('#fff3dc', 2); l.position.set(-2, 4, 5); sc.add(l); cam = new T.PerspectiveCamera(20, 1, .1, 60); }
// vart kameran tittar när lådan inte räcker: ansiktet, handen
const RUTA = { smink: [0, 2.68, 0, .98, 0], frisyr: null, orhange: [.42, 2.52, .05, .6, .75], naglar: [.3, 1.21, .02, .31, 1.25], ring: [.3, 1.22, .02, .3, 1.25] };
function rita(v, plats, cv) {
  if (!r) start(); const d = new Docka({ hud: 2, ansikte: 0 }, { [plats]: v }, plats); d.minen(''); const hoger = plats === 'vaska' || plats === 'halsband'; d.rot.rotation.y = plats === 'rygg' ? Math.PI + .25 : plats === 'smink' ? 0 : plats === 'sko' ? -.75 : -.3;
  if (['naglar', 'ring', 'armband'].includes(plats)) { if (plats === 'armband') d.rot.rotation.y = .7; d.led.axelH.visible = false; } sc.add(d.rot); d.rot.updateMatrixWorld(true); const q = RUTA[plats], m = new T.Vector3(); let s;
  if (q) { d.rot.rotation.y = 0; m.set(q[0], q[1], q[2]); s = q[3]; const a = q[4]; cam.position.set(m.x + Math.sin(a) * 8, m.y + (plats === 'smink' ? 0 : .8), m.z + Math.cos(a) * 8); }
  else { const b = new T.Box3(); for (const n in d.mesh) if (!(plats === 'armband' && /H$/.test(n))) b.expandByObject(d.mesh[n], true); if (b.isEmpty()) { sc.remove(d.rot); d.slapp(); return; } b.getCenter(m); const e = b.getSize(new T.Vector3()); s = Math.max(e.x, e.y, .25) * 1.12; const di = 14; cam.position.set(m.x, m.y + (plats === 'sko' || plats === 'hatt' ? di * .3 : di * .12), m.z + di); }
  const av = cam.position.distanceTo(m); cam.fov = 2 * Math.atan(s / 2 / av) * 180 / Math.PI; cam.updateProjectionMatrix(); cam.lookAt(m); r.render(sc, cam); const c = cv.getContext('2d'); c.clearRect(0, 0, S, S); c.drawImage(r.domElement, 0, 0); void hoger; sc.remove(d.rot); d.slapp(); cv.klar = true; cv.nar?.forEach((f) => f());
}
// → canvas som fylls i strax. genast = rita nu
export function plaggBild(v, genast = false) { const g = ALLA[v[0]], k = v.join('|'); let c = minne[k]; if (!c) { c = minne[k] = document.createElement('canvas'); c.width = c.height = S; c.nar = []; if (genast) rita(v, g.plats, c); else ko.push([v, g.plats, c]); } else if (genast && !c.klar) { const i = ko.findIndex((x) => x[2] === c); if (i >= 0) ko.splice(i, 1); rita(v, g.plats, c); } return c; }
// scenerna och poserna i listan: små bilder ur spelets egen värld
const POSKLADER = { klanning: 'swingklanning', frisyr: 'bob', sko: 'pump' };
function ritaExtra(slag, id, cv) {
  if (!r) start(); if (slag === 'scen') { const s = new Scen(id), S2 = new T.Scene(), M = s.miljo; S2.background = new T.Color(M[0]); S2.add(s.rot, new T.HemisphereLight(M[1], M[2], 2.1)); const l = new T.DirectionalLight(M[3], 1.7); l.position.set(-6, 13, 9); S2.add(l); const k = new T.PerspectiveCamera(34, 1, .1, 90); k.position.set(0, 5.2, 13.5); k.lookAt(0, 3.1, -6); r.render(S2, k); s.slapp(); }
  else { const kl = Object.fromEntries(Object.entries(POSKLADER).filter(([, n]) => AV[n]).map(([p, n]) => [p, standard(AV[n])])), d = new Docka({ hud: 2, ansikte: 0 }, kl); d.minen('glad'); d.blinkT = 1e9; d.fas = 0; for (let i = 0; i < 30; i++) d.rora(.06, 1, { pose: id, posT: 1 }); d.rot.rotation.y = ['snurr', 'balett', 'flygel'].includes(id) ? .5 : 0; sc.add(d.rot); d.rot.updateMatrixWorld(true); cam.fov = 17.5; cam.position.set(0, 2.2, 12); cam.lookAt(0, 1.78, 0); cam.updateProjectionMatrix(); r.render(sc, cam); sc.remove(d.rot); d.slapp(); }
  const c = cv.getContext('2d'); c.clearRect(0, 0, S, S); c.drawImage(r.domElement, 0, 0); cv.klar = true; cv.nar?.forEach((f) => f());
}
export function extraEl(slag, id) { const k = slag + ':' + id; let c = minne[k]; if (!c) { c = minne[k] = document.createElement('canvas'); c.width = c.height = S; c.nar = []; ko.push([null, null, c, slag, id]); } const e = document.createElement('canvas'); e.width = e.height = S; e.className = 'pb xb ' + slag; const f = () => e.getContext('2d').drawImage(c, 0, 0); if (c.klar) f(); else c.nar.push(f); return e; }
export const standard = (g) => [g.nr, g.c1, g.c2, g.monster];
export function bildSteg() { const t = performance.now(); while (ko.length && performance.now() - t < 5) { const [v, p, c, slag, id] = ko.shift(); if (slag) ritaExtra(slag, id, c); else rita(v, p, c); } return ko.length; }
// ett element i DOM som visar bilden (samma canvas kan synas på flera ställen, så varje element får sin egen)
export function bildEl(v, cls = '') { const k = plaggBild(v), e = document.createElement('canvas'); e.width = e.height = S; e.className = 'pb ' + cls; const f = () => e.getContext('2d').drawImage(k, 0, 0); if (k.klar) f(); else k.nar.push(f); return e; }
const FORE = { topp: 'randtroja', klanning: 'swingklanning', jacka: 'jeansjacka', kjol: 'veckkjol', byxa: 'jeans', strumpa: 'randstrumpa', sko: 'sneakers', frisyr: 'bob', smink: 'rosa', halsband: 'hjarthange', orhange: 'ringar', armband: 'bangles', ring: 'sten', naglar: 'langnagel', hatt: 'basker', glasogon: 'hjartglas', vaska: 'handvaska', rygg: 'fevingar' };
export const foreBild = (plats) => { const g = AV[FORE[plats]] || PER[plats][0]; return standard(g); };
export function skyltBild(plats) { let c; if (plats === 'farg') { c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); ['#d9534f', '#f0a43a', '#f5d564', '#6fae62', '#4f8fc9', '#8a63b8'].forEach((f, i) => { const a = i / 6 * Math.PI * 2; x.fillStyle = f; x.beginPath(); x.arc(66 + Math.cos(a) * 34, 66 + Math.sin(a) * 34, 19, 0, 7); x.fill(); }); } else c = plaggBild(foreBild(plats), true); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
// ett tygprov: mönstret i två färger, 32 bildpunkter
export function tygprov(mo, f1, f2, st = 44) { const c = document.createElement('canvas'); c.width = c.height = 32; const b = ritaMonster(mo), x = c.getContext('2d'), d = x.createImageData(32, 32), h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), a = h(PALETT[f1] || f1), e = h(PALETT[f2] || f2); for (let i = 0; i < 1024; i++) { const t = b[i * 3] / 255, g = b[i * 3 + 1] / 128; for (let k = 0; k < 3; k++) d.data[i * 4 + k] = (a[k] + (e[k] - a[k]) * t) * g; d.data[i * 4 + 3] = 255; } x.putImageData(d, 0, 0); c.className = 'tygp'; c.style.width = c.style.height = st + 'px'; return c; }
void MONSTERNR;
// --- pixelikoner 12×12: # kontur, a ljus, b mellan, c mörk
const IK = {
  knapp: ['....####....', '..##aaaa##..', '.#aaaaaaab#.', '.#aabbbbab#.', '#aab#bb#bbb#', '#aabbbbbbbb#', '#aabbbbbbbb#', '#aab#bb#bbb#', '.#abbbbbbc#.', '.#bbbbbbcc#.', '..##cccc##..', '....####....'],
  las: ['....####....', '...#bbbb#...', '..#b####b#..', '..#b#..#b#..', '.##########.', '.#aaaaaaab#.', '.#aab##bbb#.', '.#aab##bbb#.', '.#aaab#bbb#.', '.#aabbbbbc#.', '.#bccccccc#.', '.##########.'],
  gava: ['..##....##..', '.#aa#..#aa#.', '.#a##aa##a#.', '..##a##a##..', '############', '#bbbbaabbbb#', '############', '.#bbbaabbc#.', '.#bbbaabbc#.', '.#bbbaabbc#.', '.#bbbaabcc#.', '.##########.'],
  stjarna: ['.....##.....', '....#aa#....', '....#aa#....', '...#aaab#...', '####aabb####', '#aaaaabbbbc#', '.#aaabbbbc#.', '..#aabbbc#..', '..#abbbbc#..', '.#abbccbcc#.', '.#bc####cc#.', '..##....##..'],
  bok: ['.##########.', '#aaaa##bbbb#', '#a##a##b##b#', '#aaaa##bbbb#', '#a##a##b##b#', '#aaaa##bbbb#', '#a##a##b##b#', '#aaaa##bbbb#', '#aaaa##bbbb#', '#cccc##cccc#', '.##########.', '............'],
  butik: ['.##########.', '#aabbaabbaa#', '#aabbaabbaa#', '#aabbaabbaa#', '.##########.', '.#aaaaaaaa#.', '.#a####aaa#.', '.#a#cc#a###.', '.#a#cc#a#c#.', '.#a#cc#a###.', '.#a#cc#aaa#.', '.##########.'],
  vanner: ['..###.......', '.#aaa#.###..', '.#aaa##bbb#.', '.#aaa##bbb#.', '..###.#bbb#.', '.#####.###..', '#aaaaa####..', '#aaaaa#bbb#.', '#aaaaa#bbbb#', '#aaaaa#bbbb#', '#aaaaa#bbbb#', '.###########'],
  kugge: ['....####....', '.##.#aa#.##.', '#aa##aa##ab#', '.#aaaaaaab#.', '..#aa##ab#..', '###a#..#b###', '###a#..#b###', '..#aa##bb#..', '.#aaaabbbc#.', '#ab##bb##cc#', '.##.#cc#.##.', '....####....'],
  pil: ['....##......', '...#a#......', '..#aa#......', '.#aaa#######', '#aaaaaaaaab#', '#aabbbbbbbc#', '.#bbb#######', '..#bb#......', '...#b#......', '....##......', '............', '............'],
  kryss: ['.##......##.', '#aa#....#ab#', '#aaa#..#abb#', '.#aaa##abb#.', '..#aaaabb#..', '...#aabb#...', '...#aabb#...', '..#aabbbb#..', '.#aab##bbb#.', '#aab#..#bbc#', '#ab#....#bc#', '.##......##.'],
  bock: ['..........##', '.........#a#', '........#ab#', '.......#ab#.', '##....#ab#..', '#a#..#ab#...', '#ab##ab#....', '.#abab#.....', '..#ab#......', '...##.......', '............', '............'],
  paus: ['.####..####.', '.#aa#..#aa#.', '.#ab#..#ab#.', '.#ab#..#ab#.', '.#ab#..#ab#.', '.#ab#..#ab#.', '.#ab#..#ab#.', '.#ab#..#ab#.', '.#ab#..#ab#.', '.#bc#..#bc#.', '.####..####.', '............'],
  klocka: ['...######...', '..#aaaaaa#..', '.#aaa##aaa#.', '#aaaa##aaab#', '#aaaa##aaab#', '#aaaa###aab#', '#aaaaa###ab#', '#aaaaaaaaab#', '#aaaaaaaabb#', '.#aaaaaabb#.', '..#bbbbbb#..', '...######...'],
  pokal: ['.##########.', '##aaaaaabb##', '#.#aaaabb#.#', '#.#aaaabb#.#', '.##aaaabb##.', '...#aabb#...', '....#ab#....', '....#ab#....', '...#aabb#...', '..#aaabbb#..', '..########..', '............'],
  lista: ['.##########.', '.#aaaaaaaa#.', '.#a#a####a#.', '.#aaaaaaaa#.', '.#a#a####a#.', '.#aaaaaaaa#.', '.#a#a####a#.', '.#aaaaaaaa#.', '.#a#a####a#.', '.#aaaaaaaa#.', '.#bbbbbbbb#.', '.##########.'],
  hjarta: ['............', '.###....###.', '#aaa#..#bbb#', '#aaaa##bbbb#', '#aaaabbbbbb#', '#aaabbbbbbc#', '.#aabbbbbc#.', '..#abbbbc#..', '...#bbbc#...', '....#bc#....', '.....##.....', '............'],
  ljud: ['.....##.....', '....#a#..#..', '...#aa#...#.', '####ab#.#.#.', '#aaaab#..#.#', '#aaabb#..#.#', '#aabbb#..#.#', '####bb#.#.#.', '...#bb#...#.', '....#b#..#..', '.....##.....', '............'],
  not: ['...#########', '...#aaaaaab#', '...#########', '...#a#...#b#', '...#a#...#b#', '...#a#...#b#', '...#a#...#b#', '.###a#.###b#', '#aaaa##aabb#', '#aabb##abbb#', '.####..####.', '............'],
  eld: ['.....#......', '....#a#.....', '....#ab#....', '...#aab#.#..', '..#aabb##a#.', '..#aabbbbb#.', '.#aabccbbb#.', '.#abbccccb#.', '.#abcc##cb#.', '..#bc#..#c#.', '...#######..', '............'],
  tarning: ['.##########.', '#aaaaaaaaab#', '#a##aaaa##b#', '#a##aaaa##b#', '#aaaaaaaaab#', '#aaaa##aaab#', '#aaaa##aaab#', '#aaaaaaaaab#', '#a##aaaa##b#', '#a##aaaa##b#', '#bbbbbbbbbc#', '.##########.'],
  tarrulla: ['.##########.', '#cccccccccc#', '.##########.', '..#abababa#.', '..#bababab#.', '..#abababa#.', '..#bababab#.', '..#abababa#.', '.##########.', '#cccccccccc#', '.##########.', '............'],
  galge: ['.....##.....', '....#..#....', '.......#....', '.....##.....', '.....##.....', '....#aa#....', '..##a##b##..', '.#aa#..#bb#.', '#aa#....#bb#', '#aaaaaaabbb#', '.##########.', '............'],
  hand: ['....##......', '...#aa#.....', '...#aa#.....', '...#aa###...', '...#aa#a##..', '.###aaaaab#.', '#a##aaaaab#.', '#aaaaaaaab#.', '.#aaaaaaab#.', '..#aaaaab#..', '...#aaab#...', '...######...'],
  blixt: ['......####..', '.....#aa#...', '....#aa#....', '...#aaa#....', '..#aaa####..', '..####aab#..', '.....#ab#...', '....#ab#....', '...#ab#.....', '..#ab#......', '..###.......', '............'],
  fraga: ['...######...', '..#aaaaab#..', '..#a####ab#.', '..###..#ab#.', '......#ab#..', '.....#ab#...', '....#ab#....', '....####....', '....#aa#....', '....#bb#....', '....####....', '............'],
  fingerborg: ['....####....', '..##aaab##..', '..#a#a#ab#..', '.#aaaaaabb#.', '.#a#a#a#bb#.', '.#aaaaaabb#.', '.#a#a#a#bb#.', '#aaaaaaabbb#', '############', '#ccccccccbb#', '############', '............'],
};
const TON = { knapp: ['#ffe08a', '#f2b63c', '#cf8a26'], las: ['#d9d3e2', '#a9a1b8', '#7d748f'], gava: ['#ffe08a', '#e0605a', '#b5403f'], stjarna: ['#fff0b0', '#f7c948', '#d99a26'], bok: ['#fff8ec', '#ffe9c9', '#b5776a'], butik: ['#fff3dc', '#e0605a', '#8a5a7a'], vanner: ['#f7a9bd', '#8fc3dd', '#5f93b5'], kugge: ['#efe9f7', '#b9aecb', '#8a7ea3'], pil: ['#fffaf0', '#f2dcc0', '#d9b48e'], kryss: ['#ffffff', '#ffd9d2', '#f2a79c'], bock: ['#ffffff', '#dff5d8', '#a9dca0'], paus: ['#fffaf0', '#f2dcc0', '#d9b48e'], klocka: ['#fffaf0', '#f2dcc0', '#c96'], pokal: ['#ffe9a0', '#f2b63c', '#c98524'], lista: ['#fffaf0', '#f2dcc0', '#c96'], hjarta: ['#ff9bb0', '#ec5f7f', '#bf3f60'], ljud: ['#fffaf0', '#f2dcc0', '#c96'], not: ['#cbb5f2', '#9a7ed1', '#6f55a6'], eld: ['#ffd65a', '#f98f3a', '#e0503c'], tarning: ['#fffaf0', '#f2dcc0', '#d9b48e'], tarrulla: ['#f7a9bd', '#e0708f', '#c89664'], galge: ['#ffe08a', '#e0a93c', '#b07a26'], hand: ['#fff3e0', '#f2cfa8', '#d9a878'], blixt: ['#fff0a0', '#f7b93c', '#d98a26'], fraga: ['#fffaf0', '#f2dcc0', '#d9b48e'], fingerborg: ['#fff3c4', '#e8b84a', '#c98b2e'] };
const url = {};
export function ikonUrl(n) { if (url[n]) return url[n]; const c = document.createElement('canvas'); c.width = c.height = 12; const x = c.getContext('2d'); IK[n].forEach((r2, y) => [...r2].forEach((t, i) => { if (t === '.') return; x.fillStyle = { '#': '#4a2f3f', a: TON[n][0], b: TON[n][1], c: TON[n][2] }[t]; x.fillRect(i, y, 1, 1); })); return (url[n] = c.toDataURL()); }
export const ik = (n, cls = '') => `<img class="ik ${cls}" src="${ikonUrl(n)}" alt="">`;
