// Kompisarna: ett slumpat id, en sexsiffrig kod och tre–fyra anrop till dollhouserunway.8bitcat.io. Utan nät fungerar spelet ändå.
import { SERVER } from './config.js';
import { minne } from './telefon.js';
const uuid = () => { try { return crypto.randomUUID(); } catch { return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)); } };
async function anrop(vag, body) { const a = new AbortController(), tm = setTimeout(() => a.abort(), 5000); try { const r = await fetch(SERVER + vag, { method: body ? 'POST' : 'GET', signal: a.signal, cache: 'no-store', ...(body ? { headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : {}) }); return await r.json(); } catch { return null; } finally { clearTimeout(tm); } }
export const vanner = {
  id() { let i = minne.las('id'); if (!i) minne.spara('id', i = uuid()); return i; }, kod: () => minne.las('kod'), cachad: () => minne.las('vanner', []),
  async reg(o) { const j = await anrop('/reg', { id: this.id(), tz: new Date().getTimezoneOffset(), ...o }); if (j?.kod) { minne.spara('kod', j.kod); return j; } return null; },
  async lista() { const j = await anrop('/vanner?id=' + this.id()); if (j?.vanner) { minne.spara('vanner', j.vanner); return j.vanner; } return null; },
  async laggTill(kod) { return (await anrop('/van', { id: this.id(), kod })) || { ok: false, fel: 'nat' }; }, async taBort(kod, blockera) { return (await anrop('/van/bort', { id: this.id(), kod, blockera: !!blockera })) || { ok: false }; },
  // klädseln från en visning: servern räknar poängen. dagens = dagens nummer, då svarar den med platsen på dagens lista
  stil: (o) => anrop('/stil', { id: vanner.id(), ...o }), async stilar(tema) { return (await anrop(`/stilar?tema=${tema}&id=${vanner.id()}`))?.lista || null; }, dagens: (dag) => anrop(`/dagens?dag=${dag}&id=${vanner.id()}`),
  sparaHem: (o) => anrop('/hem', { id: vanner.id(), ...o }), hem: (kod) => anrop(`/hem?id=${vanner.id()}&kod=${kod}`),
  async ropa(rum) { return (await anrop('/ropa', { id: this.id(), rum })) || { ok: false }; }, async radera() { const j = await anrop('/bort', { id: this.id() }); if (j?.ok) { minne.spara('id', null); minne.spara('kod', null); minne.spara('vanner', []); } return !!j?.ok; },
};
