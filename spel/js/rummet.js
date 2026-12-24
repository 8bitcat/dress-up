// Det egna rummet: ett dockhusrum i genomskärning som man inreder med knappar. Kompisar kan titta in.
import { T, Bygg, kontur } from './form.js';
import { t, tal, LANG } from './i18n.js';
import * as F from './framsteg.js';
import { mobel, SORTER, PLATSEN, TAPET, GOLV } from './mobler.js';
import { el, fyll } from './ui.js';
import { ik } from './bilder.js';
import { vanner } from './vanner.js';
import { ljud, musik } from './ljud.js';
import { stat, skaka, FRAGA } from './telefon.js';
const X = 3.9, Z = 3.2, H = 4.7, TOPP = 6.7, MUR = '#c9607a', KANT = '#fff6e6';
const gavel = [[-X, 0], [X, 0], [X, H], [0, TOPP], [-X, H]];
// skalet: tak, gavlar, lister, fönster och ljusslinga. Väggar och golv ritas för sig, så att de går att byta.
function skal() {
  const B = new Bygg(), lut = Math.atan2(TOPP - H, X), L = Math.hypot(X, TOPP - H) + .55;
  B.penna(KANT, KANT, 'slat', .05); for (const s of [-1, 1]) { B.lada(s * (X + .11), H / 2 - .1, .02, .24, H + .3, Z * 2 + .1); B.penna(MUR, '#e58a9c', 'fjall', 0, .5).flytta(s * (X / 2 + .1), (H + TOPP) / 2 + .2, 0, 0, 0, -s * lut).lada(0, 0, 0, L, .2, Z * 2 + .5).hem().penna(KANT, KANT, 'slat', .05).flytta(s * (X / 2 + .1), (H + TOPP) / 2 + .2, Z + .27, 0, 0, -s * lut).lada(0, 0, 0, L, .32, .12).hem(); for (let i = 0; i < 9; i++) B.penna(i % 2 ? '#f7c948' : KANT, KANT, 'slat', .1).klot(s * (.3 + i * .47), TOPP + .02 - i * .47 * (TOPP - H) / X, Z + .34, .15, .15, .06, 12, 7).penna(KANT, KANT, 'slat', .05); }
  B.penna('#e0405f', '#e0405f', 'slat', .2).skiva(kontur.hjarta(.5), .2, 0, TOPP + .2, Z + .4); B.penna(KANT, KANT, 'slat').lada(0, -.26, 0, X * 2 + .7, .36, Z * 2 + .4).penna('#e9cfa8', '#c99f72', 'tra', 0, .5).lada(0, -.56, 0, X * 2 + 1.1, .26, Z * 2 + .9);
  B.penna(KANT, KANT, 'slat', .05).lada(0, .16, -Z + .05, X * 2, .32, .1).lada(0, H, -Z + .05, X * 2, .14, .12); for (const s of [-1, 1]) B.lada(s * (X - .05), .16, 0, .1, .32, Z * 2);
  // fönstret med kvällshimmel och gardiner
  const fx = -1.95, fy = 3.35; B.penna('#5a6fc0', '#ffe9b0', 'stjarna', .3, .8).lada(fx, fy, -Z + .04, 1.7, 1.7, .05).penna('#fff0b8', '#fff0b8', 'slat', .9).skiva(kontur.mane(.3), .04, fx + .35, fy + .3, -Z + .09).penna(KANT, KANT, 'slat', .1); for (const s of [-1, 0, 1]) B.lada(fx + s * .87, fy, -Z + .1, s ? .16 : .07, 1.9, .14).lada(fx, fy + s * .87, -Z + .1, 1.9, s ? .16 : .07, .14); B.lada(fx, fy - .98, -Z + .2, 2.1, .1, .34);
  B.penna('#e8b84a', '#e8b84a', 'slat', .5).ror([[fx - 1.3, fy + 1.12, -Z + .28], [fx + 1.3, fy + 1.12, -Z + .28]], .04, 8).klot(fx - 1.34, fy + 1.12, -Z + .28, .09, .09, .09, 10, 7).klot(fx + 1.34, fy + 1.12, -Z + .28, .09, .09, .09, 10, 7);
  for (const s of [-1, 1]) B.penna('#fffaf0', '#f7a9bd', 'prick', .05, 1).yta(14, 12, (u, v) => { const k = 1 - .45 * Math.exp(-(((v - .6) / .22) ** 2)); return [fx + s * (1.24 - (1 - u) * .62 * k), fy + 1.1 - v * 2.15, -Z + .28 + Math.sin(u * 19) * .05]; }, { baksida: .85 });
  // ljusslingan under taket
  for (let i = 0; i <= 14; i++) { const u = i / 14, x = (u - .5) * 2 * (X - .2), y = H - .28 - Math.sin(u * Math.PI * 3) ** 2 * .3; B.penna(['#ffe08a', '#ffb3c4', '#b8f0e4'][i % 3], '#fff', 'slat', .95).klot(x, y, -Z + .22, .075, .1, .075, 10, 7); }
  return B.mesh(false);
}
const tapet = (i) => { const [a, b, m, q] = TAPET[i], B = new Bygg().penna(a, b, m, .03, q); B.skiva(gavel, .12, 0, 0, -Z - .02); for (const s of [-1, 1]) B.lada(s * (X + .02), H / 2, 0, .08, H, Z * 2); const h = B.mesh(false); return h; };
const golv = (i) => { const [a, b, m, q] = GOLV[i]; return new Bygg().penna(a, b, m, 0, q).lada(0, -.05, 0, X * 2, .1, Z * 2).mesh(); };
export class RumBild {
  constructor() { this.rot = new T.Group(); this.del = {}; this.rot.add(skal()); }
  satt(v) { SORTER.forEach((s, j) => { const i = v[j]; if (this.del[s]?.i === i) return; const gammal = this.del[s]?.m; if (gammal) { gammal.removeFromParent(); gammal.geometry.dispose(); } if (i < 0) { this.del[s] = { i }; return; } const m = s === 'tapet' ? tapet(i) : s === 'golv' ? golv(i) : mobel(s, i), p = PLATSEN[s]; if (p) { m.position.set(p[0], p[1], p[2]); m.rotation.y = p[3]; } this.rot.add(m); this.del[s] = { i, m, hopp: gammal !== undefined || this.klar ? 0 : 1, p }; }); this.klar = true; }
  // en ny möbel studsar på plats
  steg(dt) { for (const s in this.del) { const d = this.del[s]; if (d.m && d.p && d.hopp < 1) { d.hopp = Math.min(1, d.hopp + dt * 2.6); const u = d.hopp, k = 1 + Math.sin(u * Math.PI * 2.5) * .16 * (1 - u); d.m.scale.set(2 - k, k, 2 - k); d.m.position.y = d.p[1] + Math.max(0, 1 - u * 3) * .8; } } }
  slapp() { this.rot.removeFromParent(); this.rot.traverse((o) => o.geometry?.dispose()); }
}
export class Rummet {
  constructor(sp) { this.sp = sp; this.sort = 'sang'; this.prova = null; }
  oppna() { const sp = this.sp; this.gast = null; stat('rum_oppnat'); sp.v.tillRum(F.rummet().v); this.dockan(F.S.utseende, F.S.kladsel); this.rita(true); this.kam(.47); sp.v.hopp(); }
  dockan(u, k) { const v = this.sp.v; v.rensa(['jag']); const d = v.docka('jag', u, k); v.placera('jag', .3, 0, .95); d.vilomin = 'glad'; d.minen('glad'); d.vand = 0; d.pose = 'hand'; d.poseT = v.t; setTimeout(() => { if (d.pose === 'hand') d.pose = null; }, 2200); el('namn').innerHTML = ''; this.sp.nm = []; v.visaPil = false; }
  kam(zon) { this.sp.v.kamRum(zon); }
  topp(mitt) { return `<div class="topp"><button class="kn hav" data-a="hem">${ik('pil', 's')}${t('hem')}</button><div class="pil2"></div>${mitt}</div>`; }
  visad() { const v = [...F.rummet().v]; if (this.prova) v[SORTER.indexOf(this.prova[0])] = this.prova[1]; return v; }
  rita(ny) {
    const v = F.rummet().v, S = this.sort, rull = !ny && document.querySelector('.rumgard .hv')?.scrollLeft, bild = (s, i, k = '') => `<i data-xb="inr|${s}.${i}" data-c="${k}"></i>`;
    const kort = F.inrLista(S).map((x) => { const pr = this.prova?.[0] === S && this.prova[1] === x.i, pa = pr || (!this.prova && x.vald) || (this.prova && this.prova[0] !== S && x.vald); return `<button class="pk ${pa ? 'pa' : ''} ${pr ? 'kop' : ''}" data-a="inred:${S}:${x.i}" aria-label="${t('inr.' + S)} ${x.i + 1}">${bild(S, x.i)}${x.agd ? (x.vald && !pr ? ik('bock', 'bo') : '') : `<em>${ik('knapp')}${tal(x.pris)}</em>`}</button>`; }).join('');
    const html = `<div class="hv">${SORTER.map((s, j) => `<button class="flik ${s === S ? 'vald' : ''}" data-a="inrsort:${s}">${bild(s, Math.max(0, v[j]))}${t('inr.' + s)}</button>`).join('')}</div><div class="inrhylla">${kort}</div>`;
    let q = document.querySelector('.rumgard'); if (!q || ny) { this.sp.ui.hud(`${this.topp(this.sp.ui.raknare(false))}<div class="gard kort rumgard"></div>`); q = document.querySelector('.rumgard'); } else q.style.animation = 'none'; q.innerHTML = html; fyll(q); const r = q.querySelector('.hv'); if (rull) r.scrollLeft = rull; if (ny) q.querySelector('.flik.vald')?.scrollIntoView({ inline: 'center', block: 'nearest' }); 
    this.sp.v.rumbild.satt(this.visad());
  }
  valjSort(s) { this.sort = s; this.prova = null; ljud('tryck'); this.rita(); }
  // första trycket provar, andra köper. Det man äger ställs in eller plockas bort.
  inred(s, i, b) {
    const nu = performance.now(), id = s + i; if (this.sist === id && nu - this.sistT < 420) return; this.sist = id; this.sistT = nu; const x = F.inrLista(s)[i];
    if (x.agd) { const bort = x.vald && !this.prova; this.prova = null; if (F.valjInr(s, bort ? -1 : i)) ljud(bort ? 'av' : 'tyg'); skaka(6); this.rita(); this.spara(); return; }
    if (this.prova?.[0] === s && this.prova[1] === i) { if (F.S.knappar < x.pris) { this.sp.ui.skak(b); this.sp.saknas(x.pris); return; } const p = F.kopInr(s, i); if (!p) return; this.prova = null; this.sp.koptNagot(p, 'inr:' + s + i); this.rita(); this.spara(); return; }
    this.prova = [s, i]; ljud('tyg'); this.rita();
  }
  // servern får rummet när man varit still en stund, så att kompisar ser det
  spara() { clearTimeout(this.sparT); this.sparT = setTimeout(() => this.skicka(), 1500); }
  async skicka() { clearTimeout(this.sparT); if (FRAGA.has('ensam') && !FRAGA.has('stilar')) return; const s = F.S; if (!vanner.kod()) { const r = await vanner.reg({ namn: s.namn, sprak: LANG, niva: s.niva }); if (!r?.kod) return; } vanner.sparaHem({ r: F.rummet().v, k: s.kladsel, u: s.utseende }); }
  // hos en kompis
  async hos(kod) { const sp = this.sp, r = await vanner.hem(kod); if (!r?.ok) { sp.ui.lapp(t(r?.fel === 'nat' ? 'nat.saknas' : 'rum.ej'), 3500); ljud('nej'); return; } stat('rum_besokt'); sp.ui.stangArk(); sp.tona(() => { sp.hem(true); sp.rummet = this; this.gast = r; const v = SORTER.map((s, j) => F.inrGiltig(s, r.r[j], j)); sp.v.tillRum(v); this.dockan(r.u, r.k); sp.ui.hud(`${this.topp('')}<div class="titel hosnamn"><h1>${t('rum.hos', r.namn)}</h1></div>`); this.kam(.06); sp.v.hopp(); musik('hus'); }); }
  stang() { if (!this.gast && this.sparT) this.skicka(); this.prova = null; }
}
