// En visning från tema till pall. Ren logik utan skärm: samma fil körs på telefonen (ensam mot husdockor) och på servern (rum).
import { PLATSER, TID } from './balans.js';
import { ALLA, AV, PER, PLATS } from './plagg.js';
const LIKA = 12, ANDEL = .7;   // så nära husdockans egen poäng ska en riktig spelares klädsel ligga, och hur ofta den används
import { TEMA } from './teman.js';
// En klädsel är {plats: [plaggnr, färg1, färg2, mönster]}. Färgerna är index i en lång lista (0–11 grundfärgerna).
const GRUPP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 8, 5, 6, 4, 7, 3, 2, 3, 5, 9, 9, 2, 11, 11, 11, 3, 6, 0, 8, 11, 4, 7, 3, 1, 2, 5, 6, 4, 7, 10];   // färgens närmaste grundfärg
export const fargGrupp = (i) => GRUPP[i] ?? 0;
const STORA = { klanning: 3, topp: 1.6, kjol: 1.6, byxa: 1.6, jacka: 1.5, sko: 1, frisyr: 1, hatt: 1, rygg: 1 };
// Poäng 0–100: klädd 25, stil 45, färg 15, helhet 15
export function poang(kladsel, temaId, vrid = 'klassisk', partner = null) {
  const t = TEMA[temaId], plagg = Object.entries(kladsel).map(([p, v]) => [p, ALLA[v[0]], v]).filter((x) => x[1]);
  const har = (p) => !!kladsel[p], hel = har('klanning') || (har('topp') && (har('kjol') || har('byxa')));
  const tillbehor = ['jacka', 'strumpa', 'hatt', 'glasogon', 'orhange', 'halsband', 'armband', 'ring', 'naglar', 'smink', 'vaska', 'rygg'].filter(har).length;
  const kladd = (hel ? 13 : har('topp') || har('kjol') || har('byxa') ? 5 : 0) + (har('sko') ? 4 : 0) + (har('frisyr') ? 2 : 0) + Math.min(6, tillbehor * 1.2);
  let s = 0, v = 0; const grupper = {};
  for (const [p, g, val] of plagg) { const w = STORA[p] || .6; let m = 0; for (const k in t.stil) m = Math.max(m, (g.stil[k] || 0) / 3 * [0, .6, .85, 1][t.stil[k]]); s += w * m; v += w; const c = fargGrupp(val[1]); if (!['frisyr', 'smink'].includes(p)) grupper[c] = (grupper[c] || 0) + w; }
  const stil = v ? 45 * Math.min(1, s / Math.max(v * .62, 4.2)) : 0, sum = Object.values(grupper).reduce((a, b) => a + b, 0) || 1;
  const farg = 15 * Math.min(1, t.farg.reduce((a, c) => a + (grupper[c] || 0), 0) / sum / .6);
  const antal = Object.values(grupper).filter((x) => x / sum > .08).length; let helhet = plagg.length < 3 ? 2 : antal <= 1 ? 9 : antal <= 3 ? 15 : antal === 4 ? 11 : 6, extra = 0;
  if (vrid === 'tvafarger') extra = antal <= 2 ? 5 : -12;
  if (vrid === 'duo' && partner) { let lika = 0; for (const [p, g, val] of plagg) { const o = partner[p]; if (o) lika += (o[0] === g.nr ? 1.5 : 0) + (fargGrupp(o[1]) === fargGrupp(val[1]) ? 1 : 0); } extra = Math.min(12, lika * 1.6) - 6; }
  const summa = Math.max(3, Math.min(100, kladd + stil + farg + helhet + extra));
  return { summa, kladd, stil, farg, helhet, extra, hel, antal };
}
export const knapparAv = (p, smak = 0) => Math.max(1, Math.min(5, Math.round(p / 19 + smak)));
export const slumpFro = (fro) => { let a = fro >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// En husdocka klär sig: ju högre smak desto bättre till temat. Färgerna tas mest ur temat.
export function husdockaKlar(temaId, smak, slump, niva = 10) {
  const t = TEMA[temaId], ut = {}, bast = (p, w) => { const l = PER[p].filter((g) => !g.koll && g.niva <= niva + 6); const x = l.map((g) => { let m = 0; for (const k in t.stil) m += (g.stil[k] || 0) * t.stil[k]; return [m * smak + slump() * 3 * (1.25 - smak), g]; }).sort((a, b) => b[0] - a[0])[0]; return x && slump() < w ? x[1] : null; };
  const f = () => (slump() < .35 + smak * .6 ? t.farg[Math.floor(slump() * t.farg.length)] : Math.floor(slump() * 12)), a = f(); let b = f(); for (let i = 0; i < 4 && b === a; i++) b = f();
  const ta = (p, w) => { const g = bast(p, w); if (g) ut[p] = [g.nr, p === 'frisyr' ? [1, 9, 3, 2, 4, 8, 7][Math.floor(slump() * 7)] : slump() < .7 ? a : b, slump() < .7 ? b : a, g.monster === 'slat' && slump() < .25 ? 'prick' : g.monster]; };
  if (slump() < .5) ta('klanning', 1); else { ta('topp', 1); ta(slump() < .55 ? 'kjol' : 'byxa', 1); }
  for (const [p, w] of [['sko', .97], ['frisyr', 1], ['strumpa', .5], ['jacka', .3], ['hatt', .55], ['glasogon', .2], ['orhange', .4], ['halsband', .45], ['armband', .3], ['ring', .3], ['naglar', .4], ['smink', .5], ['vaska', .4], ['rygg', .2]]) ta(p, p === 'frisyr' || p === 'sko' ? 1 : w * (.6 + smak * .5));
  if (ut.sko) ut.sko[2] = b; return ut;
}
export const HUSDOCKOR = ['Tilda', 'Mimmi', 'Otto', 'Vera', 'Nils', 'Pim', 'Dagny', 'Sixten', 'Lova', 'Bosse', 'Ester', 'Folke'];
const RUMSRUNDA = ['kladkammaren', 'kallaren', 'salongen', 'skrinet', 'vinden'];
export class Visning {
  // deltagare: [{id, namn, utseende, hus?, niva}]. tid i ms.
  constructor({ tema, vrid = 'klassisk', deltagare = [], nu = Date.now(), fro = Math.random() * 1e9, scen = 'koksbordet', forsta = false, hus = true, niva = 1, stilar = null }) {
    Object.assign(this, { tema, vrid, scen, forsta, niva, slump: slumpFro(fro), fas: 'tema', slutar: nu + TID.tema * 1000, tur: -1, d: [], roster: {}, handelser: [] }); this.stilar = stilar;
    for (const x of deltagare) this.in(x); if (hus) this.fyll();
    if (vrid === 'duo') this.d.forEach((x, i) => { x.par = this.d[i ^ 1]?.id; });
  }
  in(x) { if (this.d.length >= PLATSER) return false; this.d.push({ kladsel: {}, klar: false, ...x }); return true; }
  fyll() { const upptagna = new Set(this.d.map((x) => x.namn)); let i = Math.floor(this.slump() * HUSDOCKOR.length); while (this.d.length < PLATSER) { const namn = HUSDOCKOR[i++ % HUSDOCKOR.length]; if (upptagna.has(namn)) continue; const smak = (this.forsta ? .1 : .05) + this.slump() * (this.forsta ? .3 : .3 + Math.min(.3, this.niva * .0075)); this.d.push({ id: 'h' + this.d.length + namn, namn, hus: true, smak, utseende: { hud: Math.floor(this.slump() * 10), ansikte: Math.floor(this.slump() * 6), kropp: Math.floor(this.slump() * 3) }, kladsel: {}, mal: null, klar: false, rum: RUMSRUNDA[this.d.length % 5] }); if (this.stilar) this.riktig(this.d[this.d.length - 1]); } }
  // husets dockor går klädda i det riktiga spelare har haft till samma tema, när poängen ligger nära den som husdockan ändå skulle ha fått
  riktig(x) { const l = this.stilar; if (!l?.length || this.slump() > ANDEL) return; const mal = husdockaKlar(this.tema, x.smak, this.slump, this.niva), p = poang(mal, this.tema).summa, namn = new Set(this.d.map((y) => y.namn)); x.mal = mal; let b = -1, d = LIKA; l.forEach((s, i) => { const k = Math.abs(poang(s.k, this.tema).summa - p); if (k <= d && !namn.has(s.namn)) { d = k; b = i; } }); if (b < 0) return; const [s] = l.splice(b, 1); Object.assign(x, { mal: s.k, namn: s.namn, utseende: s.u }); }
  ut(id) { const i = this.d.findIndex((x) => x.id === id); if (i < 0) return; if (this.fas === 'tema' || this.fas === 'kla') this.d.splice(i, 1); else this.d[i].borta = true; }
  hitta(id) { return this.d.find((x) => x.id === id); }
  kladd(id, kladsel) { const x = this.hitta(id); if (x && (this.fas === 'kla' || this.fas === 'tema')) x.kladsel = kladsel; }
  klar(id, v = true) { const x = this.hitta(id); if (x) x.klar = v; }
  rosta(fran, till, n) { if (fran === till || !this.hitta(fran) || this.fas !== 'catwalk') return false; const x = this.d[this.tur]; if (!x || x.id !== till) return false; (this.roster[till] ||= {})[fran] = Math.max(1, Math.min(5, n | 0)); return true; }
  klatid() { return (this.forsta ? TID.forsta : this.vrid === 'blixt' ? TID.kla * .5 : TID.kla) * 1000; }
  steg(nu) {
    // husdockorna klär sig bit för bit medan tiden går
    if (this.fas === 'kla') { const kvar = (this.slutar - nu) / this.klatid(); for (const x of this.d) if (x.hus) { x.mal ||= husdockaKlar(this.tema, x.smak, this.slump, this.niva); const l = PLATS.filter((p) => x.mal[p]), n = Math.min(l.length, Math.floor((1 - kvar) * (x.par && !this.hitta(x.par)?.hus ? 5 : 1.25) * l.length)); if (Object.keys(x.kladsel).length < n) { x.kladsel = Object.fromEntries(l.slice(0, n).map((p) => [p, x.mal[p]])); x.rum = RUMSRUNDA[Math.floor(this.slump() * 5)]; this.handelser.push(['kladd', x.id]); } }
      if (this.vrid === 'byte' && !this.bytt && kvar < .5) { this.bytt = true; const EGET = ['frisyr', 'smink'], l = this.d.map((x) => x.kladsel), val = (k, eget) => Object.fromEntries(Object.entries(k).filter(([p]) => EGET.includes(p) === eget)); this.d.forEach((x, i) => { x.kladsel = { ...val(l[(i + 1) % l.length], false), ...val(l[i], true) }; if (x.hus) x.mal = { ...x.mal, ...Object.fromEntries(Object.entries(x.kladsel).slice(0, 4)) }; }); this.sparat = 0; for (const x of this.d) if (!x.hus) x.klar = false; this.handelser.push(['bytt']); }
      // alla klara: tiden kortas (i klädbytet bara fram till bytet). Ångrar någon sig kommer den sparade tiden tillbaka
      const m = this.d.filter((x) => !x.hus), alla = m.length && m.every((x) => x.klar); if (alla && !this.sparat) { const over = this.slutar - nu - (this.vrid === 'byte' && !this.bytt ? this.klatid() / 2 - 1 : TID.klaraVanta * 1000); if (over > 0) { this.sparat = over; this.slutar -= over; } } else if (!alla && this.sparat) { this.slutar += this.sparat; this.sparat = 0; } }
    if (nu < this.slutar) return false;
    if (this.fas === 'tema') { this.fas = 'kla'; this.slutar = nu + this.klatid(); }
    else if (this.fas === 'kla') { for (const x of this.d) if (x.hus) x.kladsel = x.mal || husdockaKlar(this.tema, x.smak, this.slump, this.niva); this.d.sort(() => this.slump() - .5); if (this.forsta) { const i = this.d.findIndex((x) => !x.hus); this.d.splice(1, 0, ...this.d.splice(i, 1)); } this.fas = 'catwalk'; this.tur = 0; this.slutar = nu + TID.catwalk * 1000; }
    else if (this.fas === 'catwalk') { this.husroster(this.d[this.tur]); if (++this.tur >= this.d.length) { this.fas = 'resultat'; this.slutar = nu + TID.resultat * 1000; this.res = this.rakna(); } else this.slutar = nu + TID.catwalk * 1000; }
    else if (this.fas === 'resultat') this.fas = 'slut';
    return true;
  }
  husroster(x) { const p = this.poangFor(x).summa; for (const h of this.d) if (h.hus && h !== x) (this.roster[x.id] ||= {})[h.id] = knapparAv(p, (this.slump() - .5) * 1.3 + (this.forsta && !x.hus ? .5 : 0)); }
  poangFor(x) { return poang(x.kladsel, this.tema, this.vrid, x.par ? this.hitta(x.par)?.kladsel : null); }
  rakna() { const l = this.d.map((x) => { const r = Object.values(this.roster[x.id] || {}), sn = r.length ? r.reduce((a, b) => a + b, 0) / r.length : 1; return { id: x.id, namn: x.namn, hus: !!x.hus, knappar: Math.round(sn * (this.d.length - 1)), snitt: sn, poang: this.poangFor(x).summa }; });
    if (this.vrid === 'duo') for (const y of l) { const p = l.find((z) => z.id === this.hitta(y.id).par); y.lag = p ? (y.snitt + p.snitt) / 2 : y.snitt; }
    l.sort((a, b) => (b.lag ?? b.snitt) - (a.lag ?? a.snitt) || b.poang - a.poang); return l.map((x, i) => ({ ...x, plats: this.vrid === 'duo' ? i >> 1 : i })); }
}
export { AV };
