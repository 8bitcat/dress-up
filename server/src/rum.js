// Ett rum med upp till sex spelare. Visningen drivs av spelets egen visning.js, så att servern och telefonen följer samma regler.
// Allt ligger i minnet på servern. Rummet får sova mellan händelserna: larmet väcker det vid nästa skifte, läget ligger i lagringen och var och ens klädsel på anslutningen.
import { Visning, husdockaKlar } from '../../spel/js/visning.js';
import { ALLA, PLATS } from '../../spel/js/plagg.js';
import { TEMA, dagensTema, nastaTema } from '../../spel/js/teman.js';
import { TID, MONSTER, POSER, SCENER, LAGEN, PLATSER } from '../../spel/js/balans.js';
import { par } from './plattform.js';
const MON = new Set([...MONSTER.map((m) => m[0]), 'guld']), POS = new Set(POSER.map((p) => p[0])), SC = new Set(Object.keys(SCENER).length && !Array.isArray(SCENER) ? Object.keys(SCENER) : SCENER.map((s) => (Array.isArray(s) ? s[0] : s.id))), VANTA = 5000, PAUS = 9000;
const VRID = new Set(['klassisk', 'dagens', 'tvafarger', 'byte', 'blixt', 'duo', 'hemligt']); void LAGEN;
export const vridRen = (v) => (VRID.has(v) ? v : 'klassisk');
// Bara plagg som finns, på rätt plats, i riktiga färger. Allt annat stryks.
export function rensaKladsel(k) {
  const o = {}; if (!k || typeof k !== 'object') return o;
  for (const p of PLATS) { const v = k[p]; if (!Array.isArray(v)) continue; const g = Number.isInteger(v[0]) && ALLA[v[0]], f = (x) => (Number.isInteger(x) && x >= 0 && x < 42 ? x : 0); if (g && g.plats === p) o[p] = [g.nr, f(v[1]), f(v[2]), MON.has(v[3]) ? v[3] : g.monster]; }
  if (o.klanning) { delete o.topp; delete o.kjol; delete o.byxa; } if (o.kjol) delete o.byxa; return o;
}
export class Rum {
  constructor(ctx, env, hub) { this.ctx = ctx; this.env = env; this.hub = hub; this.takt = new Map(); ctx.blockConcurrencyWhile(async () => { const s = await ctx.storage.get('v'); if (s) this.las(s); }); }
  // --- läget
  las(s) { this.m = s.m; if (!s.V) { this.V = null; return; } const V = this.V = new Visning({ tema: s.V.tema, vrid: s.V.vrid, hus: false, fro: Math.random() * 1e9 }); Object.assign(V, s.V); V.handelser = []; for (const w of this.alla()) { const x = V.hitta(w.a.du); if (!x || x.hus) continue; if (V.fas === 'tema' || V.fas === 'kla') { x.kladsel = w.a.k || {}; x.klar = !!w.a.klar; } if (w.a.r && V.fas === 'catwalk' && w.a.r[0] === V.tur) V.rosta(w.a.du, V.d[V.tur].id, w.a.r[1]); } }
  async spara() { const { m, V } = this; await this.ctx.storage.put('v', { m, V: V && { tema: V.tema, vrid: V.vrid, scen: V.scen, niva: V.niva, forsta: false, fas: V.fas, slutar: V.slutar, tur: V.tur, d: V.d, roster: V.roster, res: V.res, bytt: V.bytt, sparat: V.sparat } }); }
  async vack(nu = Date.now()) { const V = this.V; let t = V ? V.slutar : this.m?.start || 0; if (V?.fas === 'kla') t = Math.min(t, nu + 4000, V.vrid === 'byte' && !V.bytt ? V.slutar - V.klatid() / 2 + 20 : t); if (t) await this.ctx.storage.setAlarm(Math.max(nu + 30, t)); }
  alla() { return this.ctx.getWebSockets().map((w) => ({ w, a: w.deserializeAttachment() })).filter((x) => x.a && !x.a.borta && x.w.readyState === 1).sort((p, q) => p.a.ord - q.a.ord); }
  satt(x, o) { Object.assign(x.a, o); x.w.serializeAttachment(x.a); }
  till(x, o) { try { x.w.send(typeof o === 'string' ? o : JSON.stringify(o)); } catch { /* stängd */ } }
  ut(o, utom) { const s = JSON.stringify(o); for (const x of this.alla()) if (x.a.du !== utom) this.till(x, s); }
  agare(l = this.alla()) { return (l.find((x) => x.a.kod && x.a.kod === this.m?.kod) || l[0])?.a.du; }
  // det alla får se om deltagarna (aldrig installationens id eller kompiskod)
  dela() { if (!this.V) return this.alla().map(({ a }) => ({ id: a.du, namn: a.namn, niva: a.niva, utseende: a.u, kladsel: a.k || {} })); return this.V.d.map((x) => ({ id: x.id, namn: x.namn, niva: x.niva, utseende: x.utseende, kladsel: x.kladsel, hus: !!x.hus, klar: !!x.klar, par: x.par, rum: x.rum })); }
  fas(med = true) { const V = this.V; return { t: 's', fas: V.fas, kvar: Math.max(0, V.slutar - Date.now()), klatid: V.klatid(), tema: V.tema, vrid: V.vrid, scen: V.scen, tur: V.tur, nr: this.m.nr, ...(med ? { d: this.dela() } : {}), ...(V.res ? { res: V.res } : {}) }; }
  // --- någon kommer
  async fetch(req) {
    const q = new URL(req.url).searchParams, id = q.get('id'), kod = q.get('kod') || '', nu = Date.now(); for (const x of this.alla()) if (x.a.id === id) { this.satt(x, { borta: 1 }); try { x.w.close(1000, 'ny'); } catch { /* redan stängd */ } await this.gick(x.a); }
    const l = this.alla(); this.m ||= { kod: q.get('rum'), snabb: q.get('snabb') === '1', vrid: vridRen(q.get('vrid')), nr: 0, start: 0 }; if (!l.length && !this.V) { this.m.vrid = vridRen(q.get('vrid')); this.m.snabb = q.get('snabb') === '1'; this.m.kod = q.get('rum'); }
    if (l.length >= PLATSER) return fel('full'); const p = par(); this.ctx.acceptWebSocket(p[1]); const du = 'p' + crypto.randomUUID().slice(0, 8), u = String(q.get('u')).split('.').map(Number);
    const a = { id, kod, du, namn: q.get('namn'), niva: +q.get('niva') || 1, u: { hud: u[0] % 10 || 0, ansikte: u[1] % 6 || 0, kropp: u[2] % 3 || 0 }, ord: 1 + Math.max(0, ...l.map((x) => x.a.ord)), k: {}, klar: 0, akt: nu }; p[1].serializeAttachment(a);
    const V = this.V; if (V && (V.fas === 'tema' || V.fas === 'kla')) { const i = V.d.findIndex((x) => x.hus); if (i >= 0) this.byt(i, a); }
    this.till({ w: p[1] }, { t: 'in', du, rum: this.m.snabb ? null : this.m.kod, agare: this.agare(), lobby: !this.V && !this.m.snabb, fas: null, d: this.dela() }); if (this.V) this.till({ w: p[1] }, this.fas()); this.ut({ t: 'd', d: this.dela(), agare: this.agare() }, du);
    if (this.m.snabb && !this.V) { if (!this.m.start) { this.m.start = nu + VANTA; await this.spara(); } if (this.alla().length >= PLATSER) this.m.start = nu; await this.vack(nu); } else await this.spara();
    if (!this.m.snabb) await this.oppet(true); return { webSocket: p[0] };
  }
  // en spelare tar en husdockas plats, eller tvärtom
  byt(i, a) { const V = this.V, g = V.d[i]; V.d[i] = { id: a.du, namn: a.namn, niva: a.niva, utseende: a.u, kladsel: {}, klar: false, par: g.par }; for (const x of V.d) if (x.par === g.id) x.par = a.du; if (V.roster[g.id]) delete V.roster[g.id]; }
  async oppet(v) { try { await this.hub().rumLage(this.m.kod, v); } catch { /* bara kompislistan */ } }
  // --- visningen
  async nyVisning(vrid = this.m.vrid, scen) {
    const l = this.alla(); if (!l.length) return; const nu = Date.now(), niva = Math.round(l.reduce((s, x) => s + x.a.niva, 0) / l.length); this.m.vrid = vridRen(vrid); this.m.nr++; this.m.start = 0; if (SC.has(scen)) this.m.scen = scen; this.m.teman ||= [];
    const sista = this.m.vrid === 'dagens' && this.m.nr > 1 ? 'klassisk' : this.m.vrid, tema = (sista === 'dagens' ? dagensTema() : nastaTema(niva, this.m.teman)).id; this.m.teman = [tema, ...this.m.teman].slice(0, 8); const alt = [...SC]; let stilar = null; try { stilar = await this.hub().stilar(tema, ''); } catch { /* husdockorna klär sig själva */ }
    for (const x of l) this.satt(x, { k: {}, klar: 0, r: null }); this.V = new Visning({ tema, vrid: sista, scen: this.m.snabb ? alt[Math.floor(Math.random() * Math.min(alt.length, 2 + (niva >> 2)))] : this.m.scen || 'koksbordet', niva, nu, stilar, deltagare: l.map(({ a }) => ({ id: a.du, namn: a.namn, niva: a.niva, utseende: a.u })) });
    this.ut(this.fas()); await this.spara(); await this.vack(nu); if (this.m.snabb) try { await this.hub().snabbLage(this.m.kod, this.m.vrid, l.length < PLATSER ? nu + TID.tema * 1000 + this.V.klatid() * .3 : 0, l.length); } catch { /* bara matchningen */ }
  }
  async larm() {
    const nu = Date.now(), l = this.alla(), V = this.V; if (!l.length) { await this.tom(); return; }
    if (!V) { if (this.m?.snabb && this.m.start && nu >= this.m.start - 40) { if (l.length < 2) { for (const x of l) { this.till(x, { t: 'ensam' }); this.satt(x, { borta: 1 }); try { x.w.close(1000); } catch { /* stängd */ } } await this.tom(); } else await this.nyVisning(); } else if (this.m?.start) await this.vack(nu); return; }
    if (V.fas === 'slut') { if (nu < V.slutar) { await this.vack(nu); return; } for (const x of l) if (nu - x.a.akt > 26e4) { this.satt(x, { borta: 1 }); try { x.w.close(1000, 'vilar'); } catch { /* stängd */ } } const kvar = this.alla(); if (kvar.length < (this.m.snabb ? 2 : 1)) { for (const x of kvar) { this.till(x, { t: 'ensam' }); this.satt(x, { borta: 1 }); try { x.w.close(1000); } catch { /* stängd */ } } await this.tom(); } else await this.nyVisning(); return; }
    await this.driv(nu);
  }
  async driv(nu = Date.now()) {
    const V = this.V, slutar = V.slutar; let bytt = false; for (let i = 0; i < 3 && V.steg(nu + 25); i++) bytt = true;
    for (const [h, id] of V.handelser.splice(0)) { if (h === 'kladd') { const x = V.hitta(id); this.ut({ t: 'k', id, k: x.kladsel, rum: x.rum }); } if (h === 'bytt') for (const x of V.d) { this.ut({ t: 'k', id: x.id, k: x.kladsel, bytt: 1 }); const w = this.alla().find((q) => q.a.du === x.id); if (w) this.satt(w, { k: x.kladsel, klar: 0 }); } }
    if (bytt) { if (V.fas === 'slut') V.slutar = nu + PAUS; this.ut(this.fas(V.fas !== 'catwalk' || V.tur === 0)); await this.spara(); } else if (V.slutar !== slutar) { this.ut({ t: 'tid', kvar: V.slutar - nu }); await this.spara(); } await this.vack(nu);
  }
  async meddelande(w, s) {
    if (typeof s !== 'string' || s.length > 2500) return; const x = this.alla().find((q) => q.w === w); if (!x) return; const nu = Date.now(), t = this.takt.get(x.a.du) || [nu, 0]; if (nu - t[0] > 1000) { t[0] = nu; t[1] = 0; } this.takt.set(x.a.du, t); if (++t[1] > 25) return; let d; try { d = JSON.parse(s); } catch { return; } const V = this.V, du = x.a.du; if (!d || typeof d !== 'object') return;
    if (nu - x.a.akt > 2e4) this.satt(x, { akt: nu });
    if (d.t === 'l') { if (Array.isArray(d.p) && d.p.length === 3 && d.p.every((v) => Number.isFinite(v) && Math.abs(v) < 20) && (!V || V.fas === 'tema' || V.fas === 'kla')) this.ut({ t: 'l', id: du, p: d.p }, du); return; }
    if (d.t === 'k') { if (V && V.fas !== 'tema' && V.fas !== 'kla') return; const k = rensaKladsel(d.k); this.satt(x, { k }); V?.kladd(du, k); this.ut({ t: 'k', id: du, k }, du); return; }
    if (d.t === 'g') { if (POS.has(d.g)) this.ut({ t: 'g', id: du, g: d.g }, du); return; }
    if (!V) { if (d.t === 'start' && !this.m.snabb && this.agare() === du) await this.nyVisning(d.vrid, d.scen); return; }
    if (d.t === 'klar') { if (V.fas !== 'kla') return; V.klar(du, !!d.v); this.satt(x, { klar: d.v ? 1 : 0 }); this.ut({ t: 'klar', id: du, v: !!d.v }, du); await this.driv(nu); return; }
    if (d.t === 'r') { const m = V.d[V.tur], n = Math.max(1, Math.min(5, d.n | 0)); if (V.fas === 'catwalk' && m && V.rosta(du, m.id, n)) { this.satt(x, { r: [V.tur, n] }); this.ut({ t: 'r', id: du, n }, du); } return; }
    if (d.t === 'p') { if (V.fas === 'catwalk' && V.d[V.tur]?.id === du && POS.has(d.p)) this.ut({ t: 'p', id: du, p: d.p }, du); }
  }
  // --- någon går. Dockan står kvar som husdocka så att visningen fortsätter för de andra.
  async gick(a) {
    this.takt.delete(a.du); const l = this.alla(), V = this.V; if (!l.length) { await this.tom(); return; }
    if (V) { const x = V.hitta(a.du); if (x) { x.hus = true; x.klar = true; x.smak = .4; const har = Object.keys(x.kladsel).length; x.mal = har > 3 ? x.kladsel : { ...husdockaKlar(V.tema, .4, V.slump, V.niva), ...x.kladsel }; if (V.fas !== 'tema' && V.fas !== 'kla') x.mal = x.kladsel; } await this.spara(); }
    this.ut({ t: 'd', d: this.dela(), agare: this.agare(l) }); if (V?.fas === 'kla') await this.driv();
  }
  async tom() { const m = this.m; this.V = null; this.m = null; await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); if (m) try { if (m.snabb) await this.hub().snabbLage(m.kod, m.vrid, 0, 0); else await this.hub().rumLage(m.kod, false); } catch { /* bara listan */ } }
  async stangd(w, kod) { const a = w.deserializeAttachment(); try { w.close(kod === 1005 || kod === 1006 ? 1000 : kod); } catch { /* redan stängd */ } if (!a || a.borta) return; w.serializeAttachment({ ...a, borta: 1 }); await this.gick(a); }
}
export const fel = (f) => { const p = par(); p[1].accept(); p[1].send(JSON.stringify({ t: 'fel', fel: f })); p[1].close(1000, f); return { webSocket: p[0] }; };
void TEMA;
