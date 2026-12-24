// Fotoalbumet och bilden man delar. Fotot tas av världen (varld.fota) när dockan poserar.
import { minne, stat, iApp } from './telefon.js';
export const ANTAL = 20, HJARTAN = 3;
const nytt = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
let L = null; const las = () => (L ||= minne.las('album', []));
const spara = () => { while (!minne.spara('album', L) && L.length > 3) { const i = L.findLastIndex((x) => !x.h); L.splice(i < 0 ? L.length - 1 : i, 1); } };
export const album = {
  lista: las, hangda: () => las().filter((x) => x.h).slice(0, HJARTAN),
  // nyast först. De tre första får hjärta av sig själva, så att det alltid hänger något hemma
  lagg(foto, tema) { const c = nytt(360, 450), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(foto, 0, 0, foto.width, foto.height, 0, 0, 360, 450); const l = las(); l.unshift({ b: c.toDataURL('image/jpeg', .8), tema, t: Date.now(), h: l.filter((q) => q.h).length < HJARTAN ? 1 : 0 }); while (l.length > ANTAL) { const i = l.findLastIndex((q) => !q.h); l.splice(i, 1); } spara(); stat('foto_taget'); },
  hjarta(i) { const l = las(), q = l[i]; if (!q) return; if (q.h) q.h = 0; else { const h = l.filter((y) => y.h); if (h.length >= HJARTAN) h[h.length - 1].h = 0; q.h = 1; } spara(); },
  bort(i) { las().splice(i, 1); spara(); },
};
export const bildAv = (src) => new Promise((ja, nej) => { const b = new Image(); b.onload = () => ja(b); b.onerror = nej; b.src = src; });
const rund = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); };
// 1080×1350: fotot i en sydd ram, temat och spelets namn
export function kort(foto, { titel, under }) {
  const c = nytt(1080, 1350), x = c.getContext('2d'), rad = (txt, y, st, f, max) => { let s = st; do { x.font = `600 ${s}px Dyna, sans-serif`; s -= 2; } while (x.measureText(txt).width > max && s > 22); x.fillStyle = f; x.fillText(txt, 540, y); }; x.imageSmoothingQuality = 'high'; x.fillStyle = '#b8405e'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#c9587a'; for (let r = 0; r < 15; r++) for (let k = 0; k < 13; k++) { x.beginPath(); x.arc(k * 90 + (r % 2) * 45, r * 96 + 10, 13, 0, 7); x.fill(); }
  x.fillStyle = '#4a1830'; x.globalAlpha = .28; rund(x, 62, 70, 956, 1236, 48); x.fill(); x.globalAlpha = 1; x.fillStyle = '#fff6e6'; rund(x, 62, 54, 956, 1236, 48); x.fill(); x.strokeStyle = '#dcb98a'; x.lineWidth = 5; x.setLineDash([20, 14]); rund(x, 82, 74, 916, 1196, 36); x.stroke(); x.setLineDash([]);
  x.save(); rund(x, 110, 102, 860, 960, 26); x.clip(); const w = 860, h = 960, k = Math.max(w / foto.width, h / foto.height), fw = foto.width * k, fh = foto.height * k; x.drawImage(foto, 110 + (w - fw) / 2, 102 + (h - fh) * .55, fw, fh); x.restore(); x.textAlign = 'center'; rad(titel, 1146, 62, '#4a2f3f', 820); rad(under, 1218, 40, '#b03052', 820); return c;
}
export async function dela(c, text, reserv) {
  stat('bild_delad'); const fil = await new Promise((ja) => c.toBlob((b) => ja(new File([b], 'dollhouse-runway.jpg', { type: 'image/jpeg' })), 'image/jpeg', .92));
  try { if (navigator.canShare?.({ files: [fil] })) { await navigator.share({ files: [fil], text }); return 'delad'; } } catch (e) { if (/abort|cancel/i.test(e?.name + e?.message)) return 'avbruten'; }
  if (iApp()) { reserv?.(); return 'reserv'; } const a = document.createElement('a'); a.href = URL.createObjectURL(fil); a.download = fil.name; a.click(); return 'sparad';
}
