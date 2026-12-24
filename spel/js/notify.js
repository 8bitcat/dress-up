// Påminnelser på telefonen och push från vår server. Spelets egen ruta frågar efter första visningen. Högst en om dagen, aldrig 21–09, inget efter 14 dagar.
import { LANG, t } from './i18n.js';
import { tillagg, minne, stat, FRAGA } from './telefon.js';
import { vanner } from './vanner.js';
import { nastaTema, dagensTema, dagNr } from './teman.js';
const M = { fragad: false, av: false, token: '', timme: 18, ...minne.las('notis', {}) }, spara = () => minne.spara('notis', M), prov = FRAGA.has('testnotis') ? { checkPermissions: async () => ({ display: 'prompt' }), requestPermissions: async () => ({ display: 'granted' }) } : null;
const lokal = () => tillagg('LocalNotifications') || prov, push = () => tillagg('PushNotifications'), ID = [801, 802, 803, 804]; let jag = () => ({});
export const timmen = () => Math.min(20, Math.max(10, M.timme));
export function plan(nu = Date.now()) { const om = (d, m) => { const x = new Date(nu); x.setDate(x.getDate() + d); x.setHours(timmen(), m, 0, 0); return +x; }; return [[801, 1, t('l.dagens', t('tema.' + dagensTema(dagNr(nu) + 1).id))], [802, 2, t('l.gava')], [803, 4, t('l.fyra')], [804, 8, t('l.atta')]].map(([id, d, body]) => ({ id, body, tid: om(d, 0) })); }
const lov = async () => { try { return (await lokal()?.checkPermissions())?.display === 'granted'; } catch { return false; } }, stada = async () => { try { await lokal()?.cancel?.({ notifications: ID.map((id) => ({ id })) }); } catch { /* inget planerat */ } };
async function lagg() { if (M.av || !lokal()?.schedule || !(await lov())) return; try { await stada(); await lokal().schedule({ notifications: plan().map((n) => ({ id: n.id, title: 'Dollhouse Runway', body: n.body, schedule: { at: new Date(n.tid), allowWhileIdle: true } })) }); } catch (e) { console.warn('notiser', e?.message || e); } }
async function anmal() { const p = push(); if (!p) return; try { if ((await p.checkPermissions())?.receive === 'prompt') await p.requestPermissions(); if ((await p.checkPermissions())?.receive === 'granted') await p.register(); } catch { /* nästa gång */ } }
export const kanFraga = () => !M.fragad && !!lokal(); export const notiserPa = () => M.fragad && !M.av;
export async function fragaApple() { M.fragad = true; M.av = false; spara(); const l = lokal(); if (!l) return; try { if ((await l.checkPermissions())?.display === 'prompt') stat((await l.requestPermissions())?.display === 'granted' ? 'notis_ja' : 'notis_nej'); } catch { /* svarar inte */ } anmal(); }
export function nejTack() { M.fragad = true; M.av = true; spara(); stat('notis_nej'); }
export function vaxla(pa) { if (pa && !M.fragad) { fragaApple(); return; } M.av = !pa; spara(); if (pa) anmal(); else stada(); sagTill(true); }
let sist = '', sistT = 0; export function sagTill(genast) { const j = jag(); if (!j.namn) return; const R = { namn: j.namn, sprak: LANG, token: M.token && !M.av ? M.token : null, niva: j.niva }, id = JSON.stringify(R), nu = Date.now(); if (!genast && id === sist && nu - sistT < 6e5) return; sist = id; sistT = nu; vanner.reg(R); }
export function startaNotiser(o) { jag = o.jag; M.timme = new Date().getHours(); spara(); const opp = (h) => { stat('notis_oppnad'); o.oppnad?.(h?.notification?.data || {}); }; lokal()?.addListener?.('localNotificationActionPerformed', opp); const p = push(); if (p?.addListener) { p.addListener('registration', (k) => { if (k?.value) { M.token = k.value; spara(); sagTill(true); } }); p.addListener('pushNotificationActionPerformed', opp); if (notiserPa()) anmal(); } document.addEventListener('visibilitychange', () => { if (document.hidden) lagg(); else { stada(); sagTill(); } }); stada(); sagTill(); }
void nastaTema;
