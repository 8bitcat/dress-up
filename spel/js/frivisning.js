// Den fria modevisningen: sex dockor, ingen klocka, inget tema. Man klär dem i salen, väljer scen och musik och kör.
import { t } from './i18n.js';
import * as F from './framsteg.js';
import { el, kn, xkn, pb } from './ui.js';
import { ik, standard } from './bilder.js';
import { HUSDOCKOR } from './visning.js';
import { SCENER, TID } from './balans.js';
import { AV } from './plagg.js';
import { HEM } from './hus.js';
import { ljud, musik } from './ljud.js';
import { stat } from './telefon.js';
const PLATS_ = [[-1.5, 0], [0, .5], [1.5, 0], [-1.5, -2.2], [0, -1.7], [1.5, -2.2]];
const START = [['tshirt', 'jeans', 'sneakers', 'kort'], ['sommarklanning', 'sandal', 'rak'], ['linne', 'langkjol', 'ballerina', 'flator'], ['hangselklanning', 'sneakers', 'hastsvans'], ['blus', 'veckkjol', 'ballerina', 'bob'], ['randtroja', 'shorts', 'sandal', 'kort']];
export class FriVisning {
  constructor(sp) { this.sp = sp; const s = F.S; s.fri ||= { d: START.map((l, i) => ({ n: HUSDOCKOR[(i * 5 + 1) % 12], u: { hud: [2, 5, 0, 7, 3, 1][i], ansikte: i, kropp: i % 3 }, k: Object.fromEntries(l.map((id) => [AV[id].plats, standard(AV[id])])) })), scen: s.scen, musik: 'cat' }; this.f = s.fri; this.tur = -1; }
  get d() { return this.f.d; }
  // planeringen: alla sex i salen, en panel nertill
  plan(slut) {
    const sp = this.sp, v = sp.v; this.tur = -1; this.klar_ = false; sp.fri = false; sp.egen = null; sp.gard.stang(true); v.tillHus(); v.rensa(['jag']); v.hus.las(F.S.niva); v.hus.lys = null; v.kvar = null; this.d.forEach((x, i) => { const id = i ? 'f' + i : 'jag', d = v.docka(id, x.u, x.k); v.placera(id, PLATS_[i][0], 0, HEM.z + PLATS_[i][1]); d.vilomin = slut ? 'glad' : ''; d.minen(d.vilomin); d.vand = 0; d.pose = null; if (slut) { d.pose = ['hopp', 'klapp', 'triumf'][i % 3]; d.poseT = v.t; setTimeout(() => { d.pose = null; }, 2600); } }); el('namn').innerHTML = ''; sp.nm = []; this.hud(slut); musik('hus'); v.hopp(); if (slut) { ljud('vinst'); v.jubel = 1; v.konfetti(0, 4.4, HEM.z + .5, 80); }
  }
  hud(slut) {
    const sp = this.sp, sc = SCENER.filter((x) => F.S.scener.includes(x[0])), val = (a, vald, txt) => kn(a, txt, vald ? '' : 'lin'), bild = (x) => pb(x.k.klanning || x.k.jacka || x.k.topp || Object.values(x.k)[0] || standard(AV.tshirt));
    sp.ui.hud(`<div class="topp"><button class="kn hav" data-a="hem">${ik('pil', 's')}${t('hem')}</button><div class="pil2"></div></div><div class="res kort friplan"><h2>${slut ? t('fri.slut') : t('fri')}</h2><div class="fsex">${this.d.map((x, i) => `<button class="pk" data-a="friklad:${i}">${bild(x)}<small>${x.n}</small></button>`).join('')}</div>${sc.length > 1 ? `<div class="drag2">${sc.map(([id]) => val('friscen:' + id, this.f.scen === id, t('scen.' + id))).join('')}</div>` : ''}<div class="rad smal">${['cat', 'hus'].map((m) => val('frimusik:' + m, this.f.musik === m, ik('not', 's') + t('musik.' + m))).join('')}</div>${kn('frikor', slut ? t('fri.igen') : t('fri.kor'), 'stor')}</div>`); sp.v.kamHus('f1', 6.2, (el('hud').querySelector('.res')?.offsetHeight || 330) / innerHeight, .2);
  }
  // klä en av dockorna i salen med hela garderoben
  klad(i) { const sp = this.sp; this.i = i; sp.egen = this.d[i]; sp.kladPa(sp.egen.k); sp.garderoben(); }
  kor() {
    const sp = this.sp, v = sp.v; if (sp.gard.oppen) sp.gard.stang(true); stat('fri_visning'); sp.egen = null; sp.fri = false; ljud('niva'); sp.tona(() => { v.tillScen(this.f.scen); v.visaPil = false; el('namn').innerHTML = ''; this.d.forEach((x, i) => v.docka(i ? 'f' + i : 'jag', x.u, x.k)); musik(this.f.musik); this.nasta(0); v.hopp(); });
  }
  id(i) { return i ? 'f' + i : 'jag'; }
  nasta(i) { const sp = this.sp, v = sp.v; if (i >= this.d.length) { this.tur = -1; sp.tona(() => this.plan(true)); return; } this.tur = i; this.t0 = v.t; this.pose = null; this.nara = this.klick = this.kast = false; v.jubel = 0; v.sitt(this.d.map((x, k) => k).filter((k) => k !== i).map((k) => this.id(k))); const d = v.dockor.get(this.id(i)); d.vilomin = 'glad'; d.minen(''); v.catwalk(d, 0, null, TID.catwalk); v.kamScen('hel', .22); const P = F.S.poser; sp.ui.hud(`<div class="topp"><div class="pil2"></div>${xkn('friplan').replace(' x"', '"')}</div><div class="namnskylt kort">${this.d[i].n}<small>${i + 1}/${this.d.length}</small></div><div class="rost kort"><h3>${t('valj.pose')}</h3><div class="poser ${P.length > 3 ? 'drag' : ''}" id="poser">${P.map((p) => kn('fripose:' + p, t('pose.' + p), 'lin')).join('')}</div></div>${kn('frinasta', t('nasta'), 'hav', 'b-snabb')}`); for (let k = 0; k < 6; k++) setTimeout(() => ljud('steg'), k * 400); }
  satPose(p) { this.pose = p; ljud('pose'); for (const b of el('poser')?.children || []) b.classList.toggle('lin', b.dataset.a !== 'fripose:' + p); }
  steg() {
    if (this.tur < 0 || this.sp.v.plats !== 'scen') return; const v = this.sp.v, tt = v.t - this.t0, d = v.dockor.get(this.id(this.tur)), P = F.S.poser; if (!d) return; v.catwalk(d, tt, this.pose || P[(this.tur * 2 + 1) % P.length], TID.catwalk);
    if (tt > 1.5 && !this.nara) { this.nara = true; v.kamScen('nara', .24); } if (tt > 2.75 && !this.klick) { this.klick = true; ljud('pose'); d.minen('glad'); } if (tt > 4 && !this.kast) { this.kast = true; v.jubel = 1; ljud('applad'); v.konfetti(0, 4, -.6, 24); } if (tt > TID.catwalk) this.nasta(this.tur + 1);
  }
  gor(n, x) {
    if (n === 'fri') this.plan(); else if (n === 'friplan') this.sp.v.plats === 'scen' ? this.sp.tona(() => this.plan()) : this.plan(); else if (n === 'friklad') this.klad(+x); else if (n === 'friscen') { this.f.scen = x; F.spara(); this.hud(); } else if (n === 'frimusik') { this.f.musik = x; F.spara(); musik(x); this.hud(); } else if (n === 'frikor') this.kor(); else if (n === 'fripose') this.satPose(x); else if (n === 'frinasta') { if (this.sp.v.t - this.t0 > .5) this.nasta(this.tur + 1); }
  }
}
