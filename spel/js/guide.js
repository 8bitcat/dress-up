// Guiden: spelaren lär sig genom att göra sin första visning. Varje steg går vidare när saken är gjord.
// Målet kontrolleras innan det visas (U4), pulserar starkare efter 8 s, hoppas över efter 20 s om det inte går att göra (U7).
import { t } from './i18n.js';
import { ikonUrl } from './bilder.js';
import { ljud } from './ljud.js';
import { stat, minne } from './telefon.js';
const rot = document.getElementById('guide');
// pa = det man ska trycka på. fri = inget spärras, bubblan bara förklarar. mjuk = knappen lyser men allt annat går att trycka på. klart = redan gjort?
export const STEG = [
  { id: 'rum', pa: '#rum-kladkammaren', klart: (s) => s.gard.rum === 'kladkammaren' },
  { id: 'plagg', pa: '#gard .hylla .pk:not(.last):not(.pa)', klart: (s) => s.guidePlagg },
  { id: 'fler', pa: '.rumrad', mjuk: true, utanhand: true, klart: (s) => s.antalPa() >= 5 || s.jagKlar || s.V?.fas === 'catwalk' },
  { id: 'klar', pa: '#b-klar', mjuk: true, klart: (s) => s.V && s.V.fas !== 'kla' && s.V.fas !== 'tema' || s.jagKlar },
  { id: 'rosta', pa: '#fem', klart: (s) => s.harRostat },
  { id: 'pose', pa: '#poser', klart: (s) => s.harPoserat },
];
export class Guide {
  constructor(sp, fran = 0) { this.sp = sp; this.igang = true; this.i = fran - 1; this.vidare(); }
  get steg() { return STEG[this.i] || {}; }
  vidare() { if (!this.igang) return; this.i++; while (this.i < STEG.length && STEG[this.i].klart(this.sp)) this.i++; rot.innerHTML = ''; this.r = null; if (this.i >= STEG.length) { this.slut(); return; } minne.spara('guide', this.i); stat('guide_steg_' + (this.i + 1)); this.t0 = performance.now(); this.t1 = 0; }
  rita() {
    const s = this.steg; rot.innerHTML = `${s.pa ? `${s.mjuk ? '' : '<div class="tack"></div>'}<div class="hal ${s.mjuk ? 'mjuk' : ''}"></div><img class="pekh" src="${ikonUrl('hand')}" alt=""${s.utanhand ? ' style="display:none"' : ''}>` : ''}<div class="kort bubbla"><span>${t('g.' + s.id)}</span><button class="hoppa" data-a="hoppa">${t('g.hoppa')}</button></div>`;
    rot.querySelector('.tack')?.addEventListener('click', (e) => { const r = this.r, m = this.mal(); if (r && m && e.clientX >= r.left - 6 && e.clientX <= r.right + 6 && e.clientY >= r.top - 6 && e.clientY <= r.bottom + 6) { rot.style.visibility = 'hidden'; const u = document.elementFromPoint(e.clientX, e.clientY); rot.style.visibility = ''; (m.contains(u) ? u.closest('button') || m : m.matches('button') ? m : m.querySelector('button'))?.click(); } else { rot.style.visibility = 'hidden'; const u = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-a="paus"]'); rot.style.visibility = ''; u ? u.click() : this.fel(); } });
  }
  mal() { const l = [...document.querySelectorAll(this.steg.pa)]; return l.find((m) => { const r = m.getBoundingClientRect(); return r.width >= 40 && r.left >= 0 && r.right <= innerWidth + 1 && r.top >= 0 && r.bottom <= innerHeight; }) || null; }
  fel() { ljud('nej'); const h = rot.querySelector('.hal'); if (h) { h.classList.remove('skak'); void h.offsetWidth; h.classList.add('skak'); } }
  // körs varje bild
  tick() {
    if (!this.igang) return; const s = this.steg, sp = this.sp; if (s.klart?.(sp)) { this.vidare(); return; }
    const fas = sp.V?.fas, ratt = { rum: fas === 'kla', plagg: fas === 'kla', fler: fas === 'kla', klar: fas === 'kla', rosta: fas === 'catwalk' && sp.turD?.id !== sp.jagId(), pose: fas === 'catwalk' && sp.turD?.id === sp.jagId()}[s.id], m = s.pa && this.mal(), vila = !ratt || !!sp.ui.oppet || (s.pa && !m); if (s.id === 'plagg' && fas === 'kla' && !sp.gard.oppen && !sp.jagGar()) { this.i = -1; this.vidare(); return; }
    rot.classList.toggle('vilar', vila); document.body.classList.toggle('guidad', !vila && (!s.pa || !!s.mjuk)); if (vila) { this.t1 = 0; if (!ratt) this.t0 = performance.now(); if (s.pa && ratt && !m && performance.now() - this.t0 > 20000) { stat('guide_fast_' + s.id); this.vidare(); } return; }
    if (!rot.firstChild) this.rita(); this.t1 ||= performance.now(); const b = rot.querySelector('.bubbla'), H = innerHeight;
    if (!s.pa) { b.style.top = 'calc(var(--t) + 64px)'; return; }
    const r = this.r = m.getBoundingClientRect(), h = rot.querySelector('.hal'), p = rot.querySelector('.pekh'); Object.assign(h.style, { left: r.left - 5 + 'px', top: r.top - 5 + 'px', width: r.width + 10 + 'px', height: r.height + 11 + 'px' }); h.classList.toggle('stark', performance.now() - this.t1 > 8000); const over = r.top > H * .45; Object.assign(p.style, { left: Math.min(innerWidth - 60, Math.max(4, r.left + r.width / 2 - 24)) + 'px', top: over ? r.top - 66 + 'px' : r.bottom + 10 + 'px', rotate: over ? '180deg' : '0deg' }); b.style.top = s.mjuk ? 'calc(var(--t) + 64px)' : over ? Math.max(66, r.top - 82 - b.offsetHeight) + 'px' : r.bottom + 82 + 'px';
  }
  // släpper guiden igenom trycket?
  sparr(b) { if (!this.igang || rot.classList.contains('vilar') || !this.steg.pa || this.steg.mjuk || !rot.firstChild || b.dataset.a === 'hoppa' || b.dataset.a === 'paus' || b.closest('#ark, #ruta')) return false; if (b.closest(this.steg.pa)) return false; this.fel(); return true; }
  slut(hoppad) { if (!this.igang) return; this.igang = false; document.body.classList.remove('guidad'); rot.innerHTML = ''; rot.classList.remove('vilar'); minne.spara('guide', -1); stat(hoppad ? 'guide_hoppad' : 'intro_klar', { steg: this.i + 1 }); this.sp.guideSlut(hoppad); }
}
