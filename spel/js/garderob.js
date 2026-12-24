// Garderoben: panelen där man tar på sig saker. En flik per sort i rummet, en hylla med plagg, och färger i Färgköket och hos frisören.
import { t, tal } from './i18n.js';
import { ik, foreBild, tygprov, standard } from './bilder.js';
import * as F from './framsteg.js';
import { ALLA, AV, PER, PLATS, RUMPLATS, KOPKOLL } from './plagg.js';
import { FARGER, MONSTER } from './balans.js';
import { PALETT } from './docka.js';
import { TEMA } from './teman.js';
import { pb, fyll, el, visnKvar, xkn } from './ui.js';
import { ljud } from './ljud.js';
import { skaka, stat } from './telefon.js';
const KROCK = { klanning: ['topp', 'kjol', 'byxa'], topp: ['klanning'], kjol: ['klanning', 'byxa'], byxa: ['klanning', 'kjol'] };
const forst = FARGER.map((f, i) => FARGER.slice(0, i).reduce((a, x) => a + x[1].length, 0));
export class Garderob {
  constructor(sp) { this.sp = sp; this.rum = null; this.plats = null; this.prova = null; this.valt = null; }
  get oppen() { return !!this.rum; }
  oppna(rum, plats) { this.rum = rum; this.plats = plats || (rum === 'fargkoket' ? 'farg' : RUMPLATS[rum][0]); if (rum === 'fargkoket') this.valt = this.sp.klader()[this.valt] ? this.valt : PLATS.find((p) => this.sp.klader()[p] && p !== 'frisyr' && p !== 'smink') || 'frisyr'; ljud('oppna'); this.rita(true); }
  stang(tyst) { if (!this.rum) return; this.angra(); this.rum = null; el('gard')?.remove(); if (!tyst) ljud('stang'); }
  // det man bara provar ligger ovanpå tills man köper eller väljer något annat
  angra() { if (this.prova) { this.prova = null; this.sp.kladPa(this.sp.klader()); } }
  sortera(p) { const tema = this.sp.temaNu(), pas = (g) => { if (!tema) return 0; let m = 0; for (const k in TEMA[tema].stil) m = Math.max(m, g.stil[k] || 0); return m >= 2 ? m : 0; }, kopk = this.sp.V ? null : PER[p].find((g) => KOPKOLL[g.koll] && !F.ager(g)), lan = F.lanadKoll(), v = (g) => { const l = F.lagePlagg(g), s = pas(g) > 0; return lan && g.koll === lan ? -1 : l === 'agd' ? (s ? 0 : 2) : l === 'ok' ? (s ? 1 : 3) : { dyr: 3, kop: 4, last: 5 }[l]; }; this.passar = pas; return PER[p].filter((g) => !g.koll || F.ager(g) || g === kopk).sort((a, b) => v(a) - v(b) || pas(b) - pas(a) || a.niva - b.niva); }
  rita(ny) {
    if (!this.rum) return; const k = this.sp.klader(), farg = this.rum === 'fargkoket', flikar = farg ? PLATS.filter((p) => k[p] && p !== 'smink') : RUMPLATS[this.rum]; let q = el('gard'); const rullX = !ny && q?.querySelector('.hylla')?.scrollLeft, fy = !ny && q?.querySelector('.fk')?.scrollTop;
    const flik = (p) => { const vald = p === (farg ? this.valt : this.plats); return `<button class="flik ${vald ? 'vald' : ''}" data-a="flik:${p}">${pb(farg ? k[p] : foreBild(p))}${t('plats.' + p)}</button>`; };
    const inne = `<div class="hv">${farg && flikar.length > 5 ? `<div class="hylla fl" style="display:flex;padding:0;-webkit-mask:none;mask:none">${flikar.map(flik).join('').replaceAll('class="flik', 'style="flex:none;width:66px" class="flik')}</div>` : flikar.map(flik).join('')}</div>${xkn('stanggard')}${farg ? this.fargerna(this.valt) : `<div class="hylla">${this.sortera(this.plats).map((g) => this.sp.ui.kortet(g, 'plagg', this.prova ? this.prova.id === g.id : k[this.plats]?.[0] === g.nr, this.prova?.id === g.id, F.lagePlagg(g) !== 'last' && this.passar(g) > 0)).join('')}</div>${this.plats === 'frisyr' ? `<div class="farger">${this.fargRad(k.frisyr, 1, 'frisyr')}</div>` : ''}`}`;
    if (!q) { q = document.createElement('div'); q.id = 'gard'; q.className = 'gard kort' + (this.sp.V ? ' medklar' : ''); el('hud').prepend(q); } else q.style.animation = 'none'; q.innerHTML = inne; fyll(q); for (const e of q.querySelectorAll('[data-mo]')) e.append(tygprov(e.dataset.mo, +e.dataset.f1, +e.dataset.f2, 38)); if (rullX) q.querySelector('.hylla').scrollLeft = rullX; if (fy) q.querySelector('.fk').scrollTop = fy;
    this.sp.kamera();
  }
  fargRad(v, nr, p) { if (!v) return ''; const s = F.S; return FARGER.flatMap(([id, l, niva], gi) => { const ag = s.farger.includes(id); if (!ag && niva > s.niva + 6) return []; return l.map((h, i) => { const n = forst[gi] + i; return `<button class="${v[nr] === n ? 'vald' : ''} ${ag ? '' : 'last'}" style="background:${h}" data-a="${ag ? `farg:${p}:${nr}:${n}` : 'kopextra:farg:' + id}" aria-label="${h}">${ag ? '' : ik(niva > s.niva ? 'las' : 'knapp')}</button>`; }); }).join(''); }
  fargerna(p) { const v = this.sp.klader()[p], s = F.S; if (!v) return `<div class="fk"><p>${t('farg.tom')}</p></div>`; return `<div class="fk"><label>${t('farg.1')}</label><div class="farger">${this.fargRad(v, 1, p)}</div><label>${t('farg.2')}</label><div class="farger">${this.fargRad(v, 2, p)}</div>${p === 'frisyr' ? '' : `<label>${t('farg.monster')}</label><div class="farger">${MONSTER.map(([id, niva]) => { const ag = s.monster.includes(id); return `<button class="ty ${v[3] === id ? 'vald' : ''} ${ag ? '' : 'last'}" data-mo="${id}" data-f1="${v[1]}" data-f2="${v[2] === v[1] ? 0 : v[2]}" data-a="${ag ? `monster:${p}:${id}` : 'kopextra:monster:' + id}">${ag ? '' : ik(niva > s.niva ? 'las' : 'knapp')}</button>`; }).join('')}<button class="ty guld ${v[3] === 'guld' ? 'vald' : ''} ${s.agt.includes('fingerborg') ? '' : 'last'}" data-mo="guld" data-f1="${v[1]}" data-f2="4" data-a="${s.agt.includes('fingerborg') ? `monster:${p}:guld` : 'guldtyg'}">${s.agt.includes('fingerborg') ? '' : ik('fingerborg')}</button></div>`}</div>`; }
  flik(p) { this.angra(); if (this.rum === 'fargkoket') this.valt = p; else { this.plats = p; this.sp.gaTillPlats(p); } ljud('tryck'); this.rita(); }
  // tryck på ett plagg
  plagg(id, knapp) {
    const nu = performance.now(); if (this.sist === id && nu - this.sistT < 420) return; this.sist = id; this.sistT = nu;   // ett dubbeltryck köper inget
    const g = AV[id], l = F.lagePlagg(g), k = { ...this.sp.klader() };
    if (l === 'last') { this.sp.ui.skak(knapp); this.sp.ui.lapp(t('last.t', g.niva, visnKvar(g.niva))); return; }
    if (l === 'agd') { this.prova = null; if (k[g.plats]?.[0] === g.nr) { delete k[g.plats]; ljud('av'); } else { k[g.plats] = this.farga(g, k[g.plats]); for (const p of KROCK[g.plats] || []) delete k[p]; ljud('tyg'); this.sp.tagPa(g, knapp); } skaka(6); this.sp.sattKlader(k); this.rita(); return; }
    if (l === 'kop' && this.prova?.id === id) { this.sp.gor('koll:' + g.koll); return; } if (l === 'kop') stat('kopplagg_provat', { plagg: id });
    if (this.prova?.id === id) { if (l === 'dyr') { this.sp.ui.skak(knapp); this.sp.saknas(g.pris); return; } const p = F.kopPlagg(g); if (!p) return; stat('plagg_kop', { plagg: id }); this.sp.koptNagot(p, 'plagg:' + id); this.prova = null; k[g.plats] = this.farga(g, null); for (const q of KROCK[g.plats] || []) delete k[q]; this.sp.sattKlader(k); this.sp.tagPa(g, knapp); this.rita(); return; }
    this.prova = g; for (const p of KROCK[g.plats] || []) delete k[p]; k[g.plats] = standard(g); ljud('tyg'); this.sp.kladPa(k); this.rita(); const i = F.S.nya.indexOf(id); if (i >= 0) { F.S.nya.splice(i, 1); F.spara(); }
  }
  // håret behåller sin färg när man byter frisyr
  farga(g, fore) { return g.plats === 'frisyr' && fore ? [g.nr, fore[1], fore[2], g.monster] : standard(g); }
  farg(p, nr, f) { const k = { ...this.sp.klader() }, v = [...k[p]]; v[nr] = f; if (p === 'frisyr' && nr === 1 && this.rum !== 'fargkoket') v[2] = f; k[p] = v; ljud('farg'); skaka(6); this.sp.sattKlader(k); this.rita(); if (F.hand('farg', 1).length) this.sp.uppKlart(); F.spara(); }
  monster(p, id) { const k = { ...this.sp.klader() }, v = [...k[p]]; v[3] = id; if (id === 'guld') v[2] = v[1] === 4 ? 0 : 4; else if (v[2] === v[1]) v[2] = v[1] === 0 ? 1 : 0; k[p] = v; ljud('farg'); this.sp.sattKlader(k); this.rita(); if (F.hand('farg', 1).length) this.sp.uppKlart(); F.spara(); }
}
void ALLA; void tal; void PALETT;
