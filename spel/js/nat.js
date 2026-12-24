// Visningen på nätet. Samma egenskaper som Visning i visning.js (fas, slutar, tur, d, res), men servern driver den och alla ser samma sak.
import { SERVER } from './config.js';
import { vanner } from './vanner.js';
import * as F from './framsteg.js';
import { TID } from './balans.js';
export class Rum {
  constructor(rum, vid, { vrid = 'klassisk' } = {}) { this.nat = true; this.rum = rum; this.vid = vid; this.fas = 'soker'; this.d = []; this.tur = -1; this.tema = null; this.vrid = vrid; this.slut = false; this.klar_ = false; this.pos = 0;
    const s = F.S, u = s.utseende, q = new URLSearchParams({ id: vanner.id(), namn: s.namn, niva: s.niva, u: [u.hud, u.ansikte, u.kropp].join('.'), rum, vrid }); try { this.w = new WebSocket(`${SERVER.replace(/^http/, 'ws')}/spel?${q}`); } catch { setTimeout(() => this.brutet('nat')); return; }
    this.tm = setTimeout(() => { if (!this.du) this.brutet('nat'); }, 7000); this.w.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } this.tag(m); }; this.w.onclose = this.w.onerror = () => this.brutet('nat'); }
  skicka(o) { if (this.w?.readyState === 1) this.w.send(JSON.stringify(o)); }
  tag(m) { const x = m.id && this.hitta(m.id); switch (m.t) {
    case 'in': this.du = m.du; this.kod = m.rum; this.agare = m.agare; clearTimeout(this.tm); this.d = m.d; this.fas = m.fas || 'lobby'; this.vid('in', m); break;
    case 'd': this.d = m.d.map((y) => ({ ...this.hitta(y.id), ...y })); this.agare = m.agare; this.vid('d'); break;
    case 's': { const fore = this.fas; if (m.fas === 'tema') this.klar_ = false; Object.assign(this, { fas: m.fas, slutar: Date.now() + m.kvar, tema: m.tema, vrid: m.vrid, scen: m.scen, tur: m.tur, res: m.res, kl: m.klatid, nr: m.nr }); if (m.d) this.d = m.d.map((y) => ({ ...this.hitta(y.id), ...y, ...(y.id === this.du && m.fas === 'kla' && this.min ? { kladsel: this.min } : {}) })); if (m.fas === 'tema') this.min = null; this.vid('fas', { fore }); break; }
    case 'k': if (x) { x.kladsel = m.k; if (m.rum) x.rum = m.rum; if (m.id === this.du) this.min = m.k; this.vid('kladd', { id: m.id, bytt: m.bytt }); } break;
    case 'l': if (x) this.vid('lage', m); break; case 'p': if (x) x.pose = m.p; break; case 'g': this.vid('gest', m); break; case 'r': this.vid('rost', m); break; case 'klar': if (x) x.klar = m.v; this.vid('klar', m); break; case 'tid': this.slutar = Date.now() + m.kvar; break;
    case 'ensam': this.stang(); this.vid('ensam'); break; case 'fel': this.brutet(m.fel); break; } }
  get jagId() { return this.du; } hitta(id) { return this.d.find((y) => y.id === id); } klatid() { return this.kl || TID.kla * 1000; } steg() { return false; }
  kladd(k) { this.min = k; const x = this.hitta(this.du); if (x) x.kladsel = k; clearTimeout(this.kt); this.kt = setTimeout(() => this.skicka({ t: 'k', k }), 220); } klar(v = true) { this.klar_ = v; clearTimeout(this.kt); if (this.min) this.skicka({ t: 'k', k: this.min }); this.skicka({ t: 'klar', v }); } rosta(n) { this.skicka({ t: 'r', n }); return true; } pose(p) { this.skicka({ t: 'p', p }); } gest(g) { this.skicka({ t: 'g', g }); } starta(vrid, scen) { this.skicka({ t: 'start', vrid, scen }); }
  lage(p, nu) { const n = [p.x, p.y, p.z].map((v) => Math.round(v * 20) / 20), s = n.join(); if (s === this.sist || nu - this.pos < 190) return; this.pos = nu; this.sist = s; this.skicka({ t: 'l', p: n }); }
  brutet(fel) { if (this.slut) return; this.stang(); this.vid('brutet', { fel }); } stang() { if (this.slut) return; this.slut = true; clearTimeout(this.tm); clearTimeout(this.kt); const w = this.w; if (w) { w.onmessage = w.onclose = w.onerror = null; try { w.close(1000); } catch { /* redan stängd */ } } }
}
