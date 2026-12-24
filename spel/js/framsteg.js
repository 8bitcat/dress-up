// Spelarens framsteg: sparfil, nivåer, knappar, köp, gåvor, uppdrag, liga. Ingen skärm här, så att balansagenten kan köra samma kod.
import { BEL, fakt, xpFor, MAXNIVA, prisVid, RUM, LAGEN, SCENER, POSER, MONSTER, FARGER, KOP, MOSS, GAVA, STREAK, UPPDRAG, KOLL_BEL, LIGA, STAMPEL, INRED } from './balans.js';
import { ALLA, AV, PER, PLATS, KOLLEKTIONER, KOPKOLL, SASPLAGG } from './plagg.js';
import { SORTER, ANTAL } from './inredning.js';
import { dagNr, sasongNu } from './teman.js';
const NYCKEL = 'dhr.spar';
const ny = () => ({ v: 1, knappar: 0, niva: 1, xp: 0, ags: {}, poser: ['nigning', 'hand', 'snurr'], scener: ['koksbordet'], monster: ['slat'], farger: ['grund'], kladsel: {}, sparade: [], utseende: { hud: 2, ansikte: 0, kropp: 0 }, namn: null, visningar: 0, vinster: 0, pallar: 0, bast: 0, plaggPa: 0, pass: 0, start: null, senast: 0, dagar: 0, streak: 0, streakDag: 0, frys: 1, gava: { nr: 0, dag: 0 }, dagens: { dag: 0, poang: 0 }, upp: { dag: 0, lista: [], tagen: 0 }, liga: { vecka: 0, p: 0 }, koll: [], bokford: [], agt: [], guide: 0, sedda: {}, nya: [], ljud: 1, musik: 1, notis: null, erbj: {}, pose: 'nigning', senasteTeman: [], likes: 0, lanat: {} });
export let S = ny();
let lag = null, tyst = false;
export const nollstall = () => { S = ny(); kladGrund(); };
function kladGrund() { for (const [p, id] of [['frisyr', 'bob'], ['topp', 'tshirt'], ['kjol', 'kortkjol'], ['sko', 'sneakers']]) { const g = AV[id]; S.kladsel[p] = [g.nr, g.c1, g.c2, g.monster]; } }
export function ladda() { try { lag = globalThis.localStorage; const r = lag.getItem(NYCKEL); if (r) S = { ...ny(), ...JSON.parse(r) }; else nollstall(); } catch { nollstall(); } for (const p in S.kladsel) if (!ALLA[S.kladsel[p][0]]) delete S.kladsel[p]; return S; }
export function spara() { if (tyst) return; try { (lag || globalThis.localStorage).setItem(NYCKEL, JSON.stringify(S)); } catch { /* fullt eller privat läge */ } }
export const seddFor = (k) => !!S.sedda[k]; export const markera = (k) => { S.sedda[k] = 1; spara(); };
// --- vad man äger och vad som är öppet
let lanad = null; export const lana = (k) => { lanad = k; }, lanadKoll = () => lanad;   // en köpkollektion som lånas i en enda visning
export const ager = (g) => (g.koll ? S.ags[g.id] === 1 || g.koll === lanad : g.fri || S.ags[g.id] === 1);
export const agerKoll = (k) => KOPKOLL[k].every((id) => S.ags[id] === 1), KOLLSKU = { manmal: 'startpaket' }, skuFor = (k) => KOLLSKU[k] || k;
export const oppen = (g) => g.koll || g.niva <= S.niva;
export const lagePlagg = (g) => (ager(g) ? 'agd' : g.koll ? 'kop' : g.niva > S.niva ? 'last' : S.knappar >= g.pris ? 'ok' : 'dyr');
export const rumOppet = (r) => S.niva >= RUM[r], lageOppet = (l) => S.niva >= LAGEN[l];
export const fargLista = () => FARGER.flatMap(([id, l]) => l.map((h) => ({ h, id })));
const EXTRA = { pose: [POSER, 'poser', 'pose'], scen: [SCENER, 'scener', 'scen'], monster: [MONSTER, 'monster', 'monster'], farg: [FARGER.map((f) => [f[0], f[2]]), 'farger', 'farg'] };
export const extraLista = (slag) => EXTRA[slag][0].map(([id, niva]) => ({ id, slag, niva, pris: prisVid(niva, slag), agd: S[EXTRA[slag][1]].includes(id), last: niva > S.niva }));
export function kopExtra(slag, id) { const x = extraLista(slag).find((e) => e.id === id); if (!x || x.agd || x.last || S.knappar < x.pris) return 0; S.knappar -= x.pris; S[EXTRA[slag][1]].push(id); spara(); return x.pris; }
export function kopPlagg(g) { if (lagePlagg(g) !== 'ok') return 0; S.knappar -= g.pris; S.ags[g.id] = 1; kollaKoll(); spara(); return g.pris; }
// det egna rummet: v = vad som står var (−1 tomt), ags = köpta möbler «sort.nr»
const FAST = ['tapet', 'golv', 'sang'];
export const rummet = () => (S.rum ||= { v: SORTER.map((s) => (FAST.includes(s) ? 0 : -1)), ags: {} });
export const inrLista = (s) => { const R = rummet(), j = SORTER.indexOf(s), f = FAST.includes(s); return Array.from({ length: ANTAL[s] }, (_, i) => ({ i, pris: f ? (i ? INRED[i - 1] : 0) : INRED[i], agd: (f && !i) || R.ags[s + '.' + i] === 1, vald: R.v[j] === i })); };
export function valjInr(s, i) { const R = rummet(), j = SORTER.indexOf(s); if (i < 0 && FAST.includes(s)) return false; R.v[j] = i; spara(); return true; }
export function kopInr(s, i) { const x = inrLista(s)[i]; if (!x || x.agd || S.knappar < x.pris) return 0; S.knappar -= x.pris; const R = rummet(); R.ags[s + '.' + i] = 1; R.v[SORTER.indexOf(s)] = i; spara(); return x.pris; }
export const inrGiltig = (s, i) => (Number.isInteger(i) && i >= 0 && i < ANTAL[s] ? i : FAST.includes(s) ? 0 : -1);
export const klarKoll = () => Object.entries(KOLLEKTIONER).filter(([k, l]) => !S.koll.includes(k) && l.every((id) => ager(AV[id]))).map((x) => x[0]);
let nyKoll = []; function kollaKoll() { for (const k of klarKoll()) { S.koll.push(k); S.knappar += Math.round(KOLL_BEL * fakt(S.niva)); nyKoll.push(k); } }
export const hamtaNyKoll = () => nyKoll.splice(0);
export const kopbara = () => [...ALLA.filter((g) => ['ok', 'dyr'].includes(lagePlagg(g))).map((g) => ({ pris: g.pris, kop: () => kopPlagg(g), namn: g.id, g })), ...Object.keys(EXTRA).flatMap((s) => extraLista(s).filter((x) => !x.agd && !x.last).map((x) => ({ pris: x.pris, kop: () => kopExtra(s, x.id), namn: s + ':' + x.id, slag: s }))), ...SORTER.flatMap((s) => inrLista(s).filter((x) => !x.agd).map((x) => ({ pris: x.pris, kop: () => kopInr(s, x.i), namn: 'inr:' + s + x.i, slag: 'inr' })))];
export const allt = () => S.niva >= MAXNIVA && ALLA.every((g) => g.koll || ager(g)) && Object.keys(EXTRA).every((s) => extraLista(s).every((x) => x.agd));
export const andel = () => { const l = ALLA.filter((g) => !g.koll); return [l.filter(ager).length, l.length]; };
// --- belöningar
export const bonus = () => 1 + (S.agt.includes('fingerborg') || S.agt.includes('allt') ? KOP.fingerborg.bonus : 0) + Math.min(STREAK.tak, STREAK.perDag * Math.max(0, S.dagar - 1));
export const ge = (n) => { S.knappar += n; return n; };
export function geXp(n) { const upp = []; S.xp += n; while (S.niva < MAXNIVA && S.xp >= xpFor(S.niva)) { S.xp -= xpFor(S.niva); S.niva++; upp.push({ niva: S.niva, nytt: nyttVid(S.niva) }); } if (S.niva >= MAXNIVA) S.xp = Math.min(S.xp, xpFor(MAXNIVA)); if (upp.length) S.nya.push(...upp.flatMap((u) => u.nytt.filter((x) => x.slag === 'plagg').map((x) => x.id))); return upp; }
export const nyttVid = (n) => [...Object.entries(RUM).filter((x) => x[1] === n).map((x) => ({ slag: 'rum', id: x[0] })), ...Object.entries(LAGEN).filter((x) => x[1] === n).map((x) => ({ slag: 'lage', id: x[0] })), ...SCENER.filter((x) => x[1] === n).map((x) => ({ slag: 'scen', id: x[0] })), ...POSER.filter((x) => x[1] === n).map((x) => ({ slag: 'pose', id: x[0] })), ...MONSTER.filter((x) => x[1] === n).map((x) => ({ slag: 'monster', id: x[0] })), ...FARGER.filter((x) => x[2] === n).map((x) => ({ slag: 'farg', id: x[0] })), ...ALLA.filter((g) => !g.koll && !g.fri && g.niva === n).map((g) => ({ slag: 'plagg', id: g.id }))];
export function forstaPlagg() { if (S.sedda.plagg1) return 0; S.sedda.plagg1 = 1; const n = ge(BEL.forstaPlagg); spara(); return n; }
// Belöningen efter en visning. rad = spelarens rad ur Visning.rakna()
export function visningKlar(rad, { tema, vrid = 'klassisk', antalPlagg = 0, nu = Date.now() } = {}) {
  const p = rad.plats, pall = p < (vrid === 'duo' ? 2 : 3), f = fakt(S.niva) * bonus() * (vrid === 'dagens' ? BEL.dagens : 1), forsta = S.visningar === 0;
  let k = Math.round((BEL.bas + BEL.stjarna * rad.snitt + (BEL.plats[p] || 0)) * f); if (forsta) k += BEL.forstaVisning;
  const x = Math.round(BEL.xpBas + BEL.xpStjarna * rad.snitt + (BEL.xpPlats[p] || 0));
  S.visningar++; if (p === 0) S.vinster++; if (pall) S.pallar++; S.bast = Math.max(S.bast, rad.poang); ge(k);
  S.senasteTeman = [tema, ...S.senasteTeman].slice(0, 12); const dag = dagNr(nu), dagensNy = vrid === 'dagens' && S.dagens.dag !== dag; if (vrid === 'dagens') S.dagens = { dag, poang: Math.max(dagensNy ? 0 : S.dagens.poang, Math.round(rad.poang)) };
  synkLiga(nu); if (lageOppet('liga')) S.liga.p += Math.round(rad.snitt * 10) + [20, 12, 6][p] * (p < 3 ? 1 : 0) || 0;
  const klara = [...hand('visning', 1), ...hand('knappar', rad.knappar), ...hand('pall', pall ? 1 : 0), ...hand('tillbehor', antalPlagg >= 9 ? 1 : 0), ...hand('lage', vrid !== 'klassisk' ? 1 : 0)];
  const stampel = forsta ? null : stampla(vrid, nu), upp = geXp(x); spara(); return { knappar: k, xp: x, upp, forsta, klara, stampel };
}
// --- säsongen: varje visning ger en stämpel, månadens eget tema två. Stämplarna ger åtta plagg.
export function sasLage(nu = Date.now()) { const s = sasongNu(nu); if (!s) return null; const ar = new Date(nu).getFullYear(); if (S.sas?.id !== s.id || S.sas.ar !== ar) S.sas = { id: s.id, ar, n: 0 }; const l = SASPLAGG[s.id].map((id, i) => ({ id, mal: STAMPEL.plagg[i], har: S.ags[id] === 1 })); return { ...s, n: S.sas.n, plagg: l, nasta: l.find((x) => !x.har && x.mal > S.sas.n) || null }; }
function stampla(vrid, nu) { const f = sasLage(nu); if (!f) return null; S.sas.n += STAMPEL[vrid === 'sasong' ? 'sasong' : 'ovrigt']; const ny = f.plagg.filter((x) => !x.har && x.mal <= S.sas.n).map((x) => x.id); for (const id of ny) S.ags[id] = 1; return { ...sasLage(nu), ny }; }
// --- dagar: streak som förlåter (ett frysskydd), sju gåvokort, uppdrag, mössen
export function startaPass(nu = Date.now()) {
  const dag = dagNr(nu); S.pass++; S.start ||= dag;
  if (S.streakDag !== dag) { const mellan = dag - S.streakDag; S.dagar++; if (mellan === 1 || !S.streakDag) S.streak++; else if (mellan === 2 && S.frys) { S.frys = 0; S.streak++; } else S.streak = 1; if (S.streak % 7 === 0) S.frys = 1; S.streakDag = dag; }
  if (S.upp.dag !== dag) { const l = Object.keys(UPPD).filter((k) => (k !== 'lage' || S.niva >= 4) && (k !== 'farg' || S.niva >= 3)); const ut = []; for (let i = 0; ut.length < UPPDRAG.antal; i++) { const k = l[(dag * 3 + i * 2 + (i > 2 ? 1 : 0)) % l.length]; if (!ut.some((x) => x.k === k)) ut.push({ k, mal: UPPD[k](S.niva), har: 0, tagen: 0 }); } S.upp = { dag, lista: ut, tagen: 0 }; }
  synkLiga(nu); spara();
}
const UPPD = { visning: () => 3, knappar: () => 40, pall: () => 1, tillbehor: () => 2, kop: () => 2, farg: () => 3, lage: () => 1, rosta: () => 10 };
export function hand(k, n) { const ut = []; for (const u of S.upp.lista) if (u.k === k && u.har < u.mal && n) { u.har = Math.min(u.mal, u.har + n); if (u.har >= u.mal) ut.push(k); } return ut; }
export const uppBel = () => Math.round(UPPDRAG.knappar * fakt(S.niva));
export function taUppdrag(i) { const u = S.upp.lista[i]; if (!u || u.tagen || u.har < u.mal) return 0; u.tagen = 1; let n = uppBel(); if (S.upp.lista.every((x) => x.tagen) && !S.upp.tagen) { S.upp.tagen = 1; n += Math.round(UPPDRAG.alla * fakt(S.niva)); } ge(n); spara(); return n; }
export const gavaKlar = (nu = Date.now()) => S.gava.dag !== dagNr(nu);
export function taGava(nu = Date.now()) { if (!gavaKlar(nu)) return null; const i = S.gava.nr % 7, v = GAVA[i]; S.gava = { nr: S.gava.nr + 1, dag: dagNr(nu) }; let ut;
  if (v === 'plagg') { const l = ALLA.filter((g) => !g.koll && !ager(g) && g.niva <= S.niva + 2); if (l.length) { const g = l[Math.floor(Math.random() * l.length)]; S.ags[g.id] = 1; kollaKoll(); ut = { plagg: g.id }; } else ut = { knappar: ge(Math.round(120 * fakt(S.niva))) }; } else ut = { knappar: ge(Math.round(v * fakt(S.niva) * bonus())) }; spara(); return { ...ut, kort: i }; }
export function borta(nu = Date.now()) { const t = S.senast ? (nu - S.senast) / 36e5 : 0; S.senast = nu; if (t < .5 || S.visningar < 1) return 0; const n = Math.round(Math.min(MOSS.takTimmar, t) * MOSS.iTimmen * fakt(S.niva)); return n; }
export const taBorta = (n) => { ge(n); spara(); return n; };
// --- ligan: 20 dockor i veckan, 19 av dem räknas fram ur veckans nummer
export const veckoNr = (nu = Date.now()) => Math.floor((dagNr(nu) + 3) / 7);
export function ligaLista(nu = Date.now(), vecka = S.liga.vecka, p = S.liga.p, slut = false) { const del = slut ? 1 : ((dagNr(nu) + 3) % 7 + (new Date(nu).getHours() + 1) / 24) / 7; const l = []; for (let i = 0; i < LIGA.platser - 1; i++) { const h = Math.abs(Math.sin(vecka * 91.7 + i * 47.3)) % 1; l.push({ i, p: Math.round((90 + 1500 * h * h) * Math.min(1, del * (.8 + .4 * h))) }); } l.push({ jag: true, p }); return l.sort((a, b) => b.p - a.p || (a.jag ? -1 : 1)); }
let ligaRes = null; export const hamtaLiga = () => { const r = ligaRes; ligaRes = null; return r; };
function synkLiga(nu) { const v = veckoNr(nu); if (S.liga.vecka === v) return; if (S.liga.vecka && S.liga.p > 0) { const plats = ligaLista(nu, S.liga.vecka, S.liga.p, true).findIndex((x) => x.jag), n = Math.round((LIGA.bel[plats] || 20) * fakt(S.niva)); ge(n); ligaRes = { plats: plats + 1, knappar: n }; } S.liga = { vecka: v, p: 0 }; }
// --- köp i App Store
export function geKop(sku) { const k = KOP[sku]; if (!k) return; if (k.en && !S.agt.includes(sku)) S.agt.push(sku); if (k.knappar) ge(k.knappar); for (const koll of k.alla ? Object.keys(KOPKOLL) : k.kollektion ? [k.kollektion] : []) for (const id of KOPKOLL[koll]) S.ags[id] = 1; if (k.alla) for (const s of Object.keys(KOP).filter((x) => KOP[x].en && x !== 'allt')) if (!S.agt.includes(s)) S.agt.push(s); spara(); }
export const agerKop = (sku) => S.agt.includes(sku);
export const nastaMal = () => { const n = [...Array(MAXNIVA - S.niva)].map((_, i) => S.niva + 1 + i).find((x) => nyttVid(x).length); return n ? { niva: n, nytt: nyttVid(n), xp: S.xp, av: xpFor(S.niva) } : null; };
export const antalPlagg = (o) => PLATS.filter((p) => o[p]).length;
export { ALLA, AV, PER };
