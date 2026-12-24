// Dollhouse Runway – servern (Cloudflare Worker + en SQLite-Durable Object, gratisnivån, ingen cron). Kontraktet står i README.md.
//   POST /reg       {id, namn, sprak, tz, token?, niva?}     → {kod}
//   GET  /vanner?id=                                        → {kod, vanner:[{kod, namn, niva, inne, rum}]}
//   POST /van       {id, kod}                                → {ok} | {ok:false, fel:'kod'|'egen'|'full'|'id'}
//   POST /van/bort  {id, kod, blockera?}                     → {ok}
//   POST /ropa      {id, rum}                                → {ok, antal}     push till kompisarna: «kom till mitt rum»
//   POST /bort      {id}                                     → {ok}            tar bort allt om installationen
//   GET  /spel?id=&namn=&niva=&u=&rum=<kod>|snabb&vrid=       WebSocket, se rum.js
//   GET  /r/<kod>, /v/<kod>  landningssida för delade koder   ·   GET / → en rad text
//   POST /test/skicka {nyckel, token, sprak} · /test/tillbaka {nyckel, nu, koder} · /test/larm {nyckel}
import { DurableObject } from 'cloudflare:workers';
import { Rum, fel, vridRen } from './rum.js';
import { SPRAK, TITEL, text } from './texter.js';
import { giltigtNamn, namnFor } from '../../spel/js/namn.js';
const APP_ID = '6851697766', APPSTORE = `https://apps.apple.com/app/id${APP_ID}`, TILLATNA = new Set(['capacitor://localhost', 'https://dollhouserunway.8bitcat.io']), LOKALT = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
function cors(req) { const o = req.headers.get('origin') || '', h = { 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' }; if (TILLATNA.has(o) || LOKALT.test(o)) h['access-control-allow-origin'] = o; return h; }
const ID_RE = /^[0-9A-Za-z-]{16,64}$/, KOD_RE = /^[0-9]{6}$/, TOKEN_RE = /^[0-9a-f]{64,200}$/i;
const MIN = 60e3, H = 3600e3, DAG = 24 * H, SEDD = 2 * MIN, MAX_VANNER = 30, INNE = 5 * MIN, TB = [3 * DAG, 7 * DAG, 14 * DAG], GLOM = 180 * DAG, PER_VARV = 40;
const sprakRen = (v) => { const s = String(v ?? '').toLowerCase().replace('_', '-').split('-')[0]; return s === 'no' || s === 'nn' ? 'nb' : s === 'in' ? 'id' : SPRAK.includes(s) ? s : 'en'; };
const heltal = (v, min, max) => Math.max(min, Math.min(max, Math.round(+v || 0))), namnRen = (n, id) => (giltigtNamn(n) ? n : namnFor([...String(id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9999, 7)));
function tzRen(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return String(heltal(v, -840, 720));
  const s = String(v ?? '');
  if (s.length <= 40 && /^[A-Za-z_]+(\/[A-Za-z0-9_+\-]+){0,2}$/.test(s)) {
    try { new Intl.DateTimeFormat('en-CA', { timeZone: s }); return s; } catch { /* okänd zon */ }
  }
  return '0';
}
// mottagarens lokala timme och datum
function lokal(nu, tz) {
  if (!/^-?\d+$/.test(tz || '')) {
    try {
      const p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(nu));
      const g = (t) => p.find((x) => x.type === t).value;
      return { h: +g('hour') % 24, dag: `${g('year')}-${g('month')}-${g('day')}` };
    } catch { tz = '0'; }
  }
  const d = new Date(nu - +tz * 60000);
  return { h: d.getUTCHours(), dag: d.toISOString().slice(0, 10) };
}
const TYST_FRAN = 21, TYST_TILL = 8; // tysta timmar 21–08 hos mottagaren (spelens notisregel)
const tystH = (h) => h < TYST_TILL || h >= TYST_FRAN;
const tyst = (nu, tz) => tystH(lokal(nu, tz).h);

// ---------- APNs ----------
let jwt = null, jwtT = 0;
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
async function apnsJwt(env) {
  const s = Math.floor(Date.now() / 1000);
  if (jwt && s - jwtT < 50 * 60) return jwt;
  const pem = String(env.APNS_KEY || '').replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const enc = (o) => b64u(new TextEncoder().encode(JSON.stringify(o)));
  const h = enc({ alg: 'ES256', kid: env.APNS_KEY_ID }), k = enc({ iss: env.TEAM_ID, iat: s });
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(`${h}.${k}`));
  jwt = `${h}.${k}.${b64u(sig)}`; jwtT = s;
  return jwt;
}
async function skickaPush(env, token, body, typ, extra = {}) {
  if (!env.APNS_KEY) return { status: 0, reason: 'ingen APNS_KEY' };
  try {
    const r = await fetch(`https://api.push.apple.com/3/device/${token}`, { method: 'POST', headers: { authorization: `bearer ${await apnsJwt(env)}`, 'apns-topic': env.TOPIC, 'apns-push-type': 'alert', 'apns-priority': '5', 'apns-expiration': String(Math.floor(Date.now() / 1000) + (typ === 'rum' ? 1800 : 21600)), 'apns-collapse-id': typ, 'content-type': 'application/json' }, body: JSON.stringify({ aps: { alert: { title: TITEL, body }, sound: 'default' }, typ, ...extra }) });
    if (r.status === 200) return { status: 200 }; const f = await r.json().catch(() => ({})); return { status: r.status, reason: f.reason || '' };
  } catch (e) { return { status: 0, reason: String(e) }; }
}
const borta = (r) => r.status === 410 || /BadDeviceToken|DeviceTokenNotForTopic|Unregistered/.test(r.reason || ''), hubOf = (env) => env.HUB.get(env.HUB.idFromName('hub'));
async function pushAlla(env, lista, typ, namn, extra, hub = hubOf(env)) { const res = await Promise.all(lista.map((p) => skickaPush(env, p.token, text(typ, p.sprak, namn), typ, extra))), bort = lista.filter((p, i) => borta(res[i])).map((p) => p.token); if (bort.length) await hub.glomToken(bort); return res; }
const landning = (kod, rum) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="apple-itunes-app" content="app-id=${APP_ID}"><meta name="robots" content="noindex"><title>Dollhouse Runway</title>
<style>html,body{height:100%;margin:0}body{background:#2b2140;color:#4a2a3a;font:600 18px/1.45 ui-rounded,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;text-align:center}main{padding:30px 24px;max-width:330px;background:#fff6e6;border-radius:24px;margin:16px;outline:2px dashed #dcb98a;outline-offset:-10px}h1{font-size:28px;line-height:1.1;margin:0 0 10px}p{margin:0 0 18px}.kod{font:800 38px/1 ui-rounded,system-ui,sans-serif;letter-spacing:6px;color:#b03052;margin:0 0 24px}a{display:block;background:#b03052;color:#fff;text-decoration:none;padding:16px 20px;border-radius:16px}</style></head><body><main><h1>Dollhouse Runway</h1><p>${rum ? 'A friend is waiting in the dollhouse. Open the game, tap Friends and type this room code:' : 'A friend wants to dress up with you. Open the game, tap Friends and add this code:'}</p><div class="kod">${kod}</div><a href="${APPSTORE}">Get the game on the App Store</a></main></body></html>`;

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), C = cors(req), sok = url.pathname.replace(/\/+$/, '') || '/', nu = Date.now(), hub = hubOf(env);
    const svar = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...C } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: C });
    if (req.method === 'GET' || req.method === 'HEAD') {
      if (sok === '/') return new Response('Dollhouse Runway – the clock strikes midnight.\n', { headers: { 'content-type': 'text/plain; charset=utf-8', ...C } });
      if (sok === '/spel') return spelIn(req, env, url.searchParams, nu);
      if (/^\/[rv]\/\d{6}$/.test(sok)) return new Response(landning(sok.slice(3), sok[1] === 'r'), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
      if (sok === '/vanner') { const id = url.searchParams.get('id') || ''; return ID_RE.test(id) ? svar(await hub.vanner(id, nu)) : svar({ ok: false, fel: 'id' }, 400); }
      return svar({ ok: false, fel: 'okänd adress' }, 404);
    }
    if (req.method !== 'POST') return svar({ ok: false, fel: 'metod' }, 405);
    let d; try { const t = await req.text(); if (t.length > 3000) return svar({ ok: false, fel: 'för stort' }, 413); d = JSON.parse(t); } catch { return svar({ ok: false, fel: 'trasig JSON' }, 400); } if (!d || typeof d !== 'object' || Array.isArray(d)) return svar({ ok: false, fel: 'trasig JSON' }, 400);
    if (sok.startsWith('/test/')) {
      if (!env.TEST_NYCKEL || d.nyckel !== env.TEST_NYCKEL) return svar({ ok: false, fel: 'fel nyckel' }, 403);
      if (sok === '/test/skicka') return TOKEN_RE.test(String(d.token)) ? svar({ ok: true, apple: await skickaPush(env, d.token, text('tillbaka', sprakRen(d.sprak)), 'tillbaka') }) : svar({ ok: false, fel: 'token' }, 400);
      if (sok === '/test/tillbaka') { const koder = (Array.isArray(d.koder) ? d.koder : []).map(String).filter((k) => KOD_RE.test(k)), vid = +d.nu || nu, l = koder.length ? await hub.plan(vid, koder) : []; await hub.tbKlart(l, vid); return svar({ ok: true, plan: l.map((p) => ({ kod: p.kod, steg: p.steg, text: text('tillbaka', p.sprak) })) }); }
      if (sok === '/test/larm') return svar({ ok: true, larm: await hub.larmTid() }); return svar({ ok: false, fel: 'okänd adress' }, 404);
    }
    const id = String(d.id || ''); if (!ID_RE.test(id)) return svar({ ok: false, fel: 'id' }, 400);
    if (sok === '/reg') { const p = { namn: d.namn == null ? null : namnRen(d.namn, id), sprak: d.sprak == null ? null : sprakRen(d.sprak), tz: d.tz == null ? null : tzRen(d.tz), niva: d.niva == null ? null : heltal(d.niva, 1, 99) }; if ('token' in d) { const tok = String(d.token || ''); if (tok && !TOKEN_RE.test(tok)) return svar({ ok: false, fel: 'token' }, 400); p.token = tok.toLowerCase(); } return svar(await hub.reg(id, p, nu)); }
    if (sok === '/van' || sok === '/van/bort') { const kod = String(d.kod ?? '').replace(/\D/g, ''); if (!KOD_RE.test(kod)) return svar({ ok: false, fel: 'kod' }); if (sok === '/van/bort') return svar(await hub.vanBort(id, kod, !!d.blockera, nu)); const r = await hub.van(id, kod, nu); if (r.push?.length) ctx.waitUntil(pushAlla(env, r.push, 'van', r.namn, {})); return svar({ ok: r.ok, fel: r.fel }); }
    if (sok === '/ropa') { const r = await hub.ropa(id, String(d.rum || ''), nu); if (r.push?.length) ctx.waitUntil(pushAlla(env, r.push, 'rum', r.namn, { rum: r.rum })); return svar({ ok: r.ok, fel: r.fel, antal: r.push?.length || 0 }); }
    if (sok === '/bort') return svar(await hub.bort(id)); return svar({ ok: false, fel: 'okänd adress' }, 404);
  },
};
async function spelIn(req, env, q, nu) {
  if (req.headers.get('upgrade') !== 'websocket') return new Response('WebSocket\n', { status: 426 }); const id = q.get('id') || '', rum = q.get('rum') || '', vrid = vridRen(q.get('vrid')); if (!ID_RE.test(id)) return fel('id'); let r;
  if (rum === 'snabb') r = await hubOf(env).snabb(id, vrid, nu); else if (KOD_RE.test(rum)) r = await hubOf(env).rumLov(id, rum, nu); else return fel('kod'); if (!r.ok) return fel(r.fel);
  const u = new URL('https://rum/'); u.search = new URLSearchParams({ id, kod: r.kod || '', rum: r.rum, snabb: rum === 'snabb' ? 1 : 0, vrid, namn: namnRen(q.get('namn'), id), niva: heltal(q.get('niva'), 1, 99), u: String(q.get('u') || '0.0.0').slice(0, 12) }).toString();
  return env.HUB.get(env.HUB.idFromName('rum:' + r.rum)).fetch(new Request(u, { headers: req.headers }));
}

// ---------- samma klass har två roller: objektet «hub» är registret, alla andra är rum (kontots gratis objekttyper är få) ----------
export class Hub extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); if (!ctx.id.equals(env.HUB.idFromName('hub'))) { this.rummet = new Rum(ctx, env, () => hubOf(env)); return; } this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS spelare (id TEXT PRIMARY KEY, kod TEXT NOT NULL UNIQUE, namn TEXT NOT NULL, sprak TEXT NOT NULL, tz TEXT NOT NULL, token TEXT, niva INTEGER NOT NULL DEFAULT 1, sedd INTEGER NOT NULL, rum_t INTEGER, rpush INTEGER, tb INTEGER NOT NULL DEFAULT 0, tb_t INTEGER);
      CREATE INDEX IF NOT EXISTS spelare_sedd ON spelare (sedd); CREATE INDEX IF NOT EXISTS spelare_token ON spelare (token);
      CREATE TABLE IF NOT EXISTS vanner (a TEXT NOT NULL, b TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (a, b)); CREATE TABLE IF NOT EXISTS block (a TEXT NOT NULL, b TEXT NOT NULL, PRIMARY KEY (a, b));
      CREATE TABLE IF NOT EXISTS snabb (rum TEXT PRIMARY KEY, vrid TEXT NOT NULL, till INTEGER NOT NULL, n INTEGER NOT NULL, vilka TEXT NOT NULL);`);
  }
  fetch(req) { return this.rummet ? this.rummet.fetch(req) : new Response('Not found\n', { status: 404 }); } webSocketMessage(w, m) { return this.rummet?.meddelande(w, m); } webSocketClose(w, kod) { return this.rummet?.stangd(w, kod); } webSocketError(w) { return this.rummet?.stangd(w, 1000); }
  rader(q, ...a) { return this.sql.exec(q, ...a).toArray(); } rad(q, ...a) { return this.rader(q, ...a)[0] || null; }
  async vacka() { if ((await this.ctx.storage.getAlarm()) == null) await this.ctx.storage.setAlarm(Date.now() + H); } larmTid() { return this.ctx.storage.getAlarm(); }
  async alarm() { if (this.rummet) return this.rummet.larm(); const nu = Date.now(); try { if (new Date(nu).getUTCHours() === 3) this.rensa(nu); const l = this.plan(nu, null), res = await pushAlla(this.env, l, 'tillbaka', '', {}, this); this.tbKlart(l.filter((p, i) => res[i].status === 200), nu); } finally { if (this.rad('SELECT 1 AS x FROM spelare LIMIT 1')) await this.ctx.storage.setAlarm(nu + H); } }
  jag(id, nu, skriv = true) { const r = this.rad('SELECT * FROM spelare WHERE id = ?', id); if (skriv && r && (nu - r.sedd > SEDD || r.tb)) this.sql.exec('UPDATE spelare SET sedd = ?, tb = 0, tb_t = NULL WHERE id = ?', nu, id); return r; }
  nyKod() { const b = new Uint32Array(1); for (let i = 0; i < 200; i++) { crypto.getRandomValues(b); const k = String(100000 + (b[0] % 900000)); if (!this.rad('SELECT 1 AS x FROM spelare WHERE kod = ?', k)) return k; } throw new Error('inga lediga koder'); }
  // skriver bara när något har ändrats (Cloudflares radgräns)
  async reg(id, p, nu) {
    let r = this.rad('SELECT * FROM spelare WHERE id = ?', id); const ny = (v, g) => v != null && String(v) !== String(g ?? '');
    if (!r) { r = { kod: this.nyKod(), token: null }; this.sql.exec('INSERT INTO spelare (id, kod, namn, sprak, tz, niva, sedd) VALUES (?, ?, ?, ?, ?, ?, ?)', id, r.kod, p.namn || namnRen('', id), p.sprak || 'en', p.tz || '0', p.niva || 1, nu); }
    else if (ny(p.namn, r.namn) || ny(p.sprak, r.sprak) || ny(p.tz, r.tz) || ny(p.niva, r.niva) || r.tb || nu - r.sedd > SEDD) this.sql.exec('UPDATE spelare SET namn = COALESCE(?, namn), sprak = COALESCE(?, sprak), tz = COALESCE(?, tz), niva = COALESCE(?, niva), sedd = ?, tb = 0, tb_t = NULL WHERE id = ?', p.namn, p.sprak, p.tz, p.niva, nu, id);
    if (p.token !== undefined && (p.token || null) !== (r.token ?? null)) { if (p.token) this.sql.exec('UPDATE spelare SET token = NULL WHERE token = ? AND id <> ?', p.token, id); this.sql.exec('UPDATE spelare SET token = ? WHERE id = ?', p.token || null, id); } await this.vacka(); return { kod: r.kod };
  }
  vanner(id, nu) { const jag = this.jag(id, nu, false); if (!jag) return { ok: false, fel: 'id', kod: null, vanner: [] }; return { kod: jag.kod, vanner: this.rader('SELECT s.kod, s.namn, s.niva, s.sedd, s.rum_t FROM vanner v JOIN spelare s ON s.kod = v.b WHERE v.a = ? ORDER BY v.t', jag.kod).map((s) => ({ kod: s.kod, namn: s.namn, niva: s.niva, inne: nu - s.sedd < INNE, rum: s.rum_t && nu - s.rum_t < 45 * MIN ? s.kod : null })) }; }
  blockad(a, b) { return !!this.rad('SELECT 1 AS x FROM block WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)', a, b, b, a); }
  van(id, kod, nu) {
    const jag = this.jag(id, nu); if (!jag) return { ok: false, fel: 'id' }; if (kod === jag.kod) return { ok: false, fel: 'egen' }; const m = this.rad('SELECT * FROM spelare WHERE kod = ?', kod); if (this.rad('SELECT 1 AS x FROM block WHERE a = ? AND b = ?', jag.kod, kod)) this.sql.exec('DELETE FROM block WHERE a = ? AND b = ?', jag.kod, kod); if (!m || this.blockad(jag.kod, kod)) return { ok: false, fel: 'kod' };
    if (this.rad('SELECT 1 AS x FROM vanner WHERE a = ? AND b = ?', jag.kod, kod)) return { ok: true }; const antal = (k) => this.rad('SELECT COUNT(*) AS n FROM vanner WHERE a = ?', k).n; if (antal(jag.kod) >= MAX_VANNER || antal(kod) >= MAX_VANNER) return { ok: false, fel: 'full' };
    this.sql.exec('INSERT OR IGNORE INTO vanner (a, b, t) VALUES (?, ?, ?), (?, ?, ?)', jag.kod, kod, nu, kod, jag.kod, nu); return { ok: true, namn: jag.namn, push: m.token && !tyst(nu, m.tz) ? [{ token: m.token, sprak: m.sprak }] : [] };
  }
  vanBort(id, kod, block, nu) { const jag = this.jag(id, nu); if (!jag) return { ok: false, fel: 'id' }; this.sql.exec('DELETE FROM vanner WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)', jag.kod, kod, kod, jag.kod); if (block) this.sql.exec('INSERT OR IGNORE INTO block (a, b) VALUES (?, ?)', jag.kod, kod); return { ok: true }; }
  // ett eget rum heter som ägarens kod. Andra kommer in när ägaren har öppnat det, om ingen har blockerat den andra
  rumLov(id, rum, nu) { const jag = this.jag(id, nu); if (!jag) return { ok: false, fel: 'id' }; if (rum !== jag.kod) { const ag = this.rad('SELECT rum_t FROM spelare WHERE kod = ?', rum); if (!ag?.rum_t || nu - ag.rum_t > 6 * H || this.blockad(jag.kod, rum)) return { ok: false, fel: 'kod' }; } return { ok: true, rum, kod: jag.kod }; }
  rumLage(kod, uppe) { this.sql.exec('UPDATE spelare SET rum_t = ? WHERE kod = ?', uppe ? Date.now() : null, kod); }
  ropa(id, rum, nu) { const jag = this.jag(id, nu); if (!jag) return { ok: false, fel: 'id' }; const push = []; for (const f of this.rader('SELECT s.id, s.token, s.sprak, s.tz, s.rpush FROM vanner v JOIN spelare s ON s.kod = v.b WHERE v.a = ? AND s.token IS NOT NULL', jag.kod)) { if (tyst(nu, f.tz) || (f.rpush && nu - f.rpush < 30 * MIN)) continue; this.sql.exec('UPDATE spelare SET rpush = ? WHERE id = ?', nu, f.id); push.push({ token: f.token, sprak: f.sprak }); } return { ok: true, namn: jag.namn, rum: KOD_RE.test(rum) ? rum : jag.kod, push }; }
  // snabbmatch: ett rum som väntar eller nyss har börjat, i samma läge, utan någon man har blockerat
  snabb(id, vrid, nu) {
    const kod = this.jag(id, nu)?.kod || ''; for (const r of this.rader('SELECT * FROM snabb WHERE vrid = ? AND till > ? AND n < 6 ORDER BY till LIMIT 20', vrid, nu)) { const v = r.vilka.split(',').filter(Boolean); if (kod && v.some((k) => this.blockad(kod, k))) continue; this.sql.exec('UPDATE snabb SET n = n + 1, vilka = ? WHERE rum = ?', [...v, kod].join(), r.rum); return { ok: true, rum: r.rum, kod }; }
    const rum = 'q' + crypto.randomUUID().slice(0, 12); this.sql.exec('INSERT INTO snabb (rum, vrid, till, n, vilka) VALUES (?, ?, ?, 1, ?)', rum, vrid, nu + 4700, kod); if (Math.random() < .05) this.sql.exec('DELETE FROM snabb WHERE till < ?', nu - H); return { ok: true, rum, kod };
  }
  snabbLage(rum, vrid, till, n) { if (till) this.sql.exec('UPDATE snabb SET till = ?, n = ? WHERE rum = ?', till, n, rum); else this.sql.exec('DELETE FROM snabb WHERE rum = ?', rum); }
  plan(nu, koder) { const ut = []; for (const s of this.rader('SELECT kod, token, sprak, tz, sedd, tb FROM spelare WHERE tb < 3 AND sedd < ? AND (token IS NOT NULL OR ?) ORDER BY sedd LIMIT 400', nu - TB[0], koder ? 1 : 0)) { if (koder && !koder.includes(s.kod)) continue; const borta_ = nu - s.sedd; let steg = 0; while (steg < 3 && borta_ >= TB[steg]) steg++; if (steg <= s.tb) continue; const h = lokal(nu, s.tz).h; if (h < 16 || h > 19) continue; ut.push({ kod: s.kod, token: s.token, sprak: s.sprak, steg }); if (ut.length >= PER_VARV) break; } return ut; }
  tbKlart(l, nu) { for (const p of l) this.sql.exec('UPDATE spelare SET tb = ?, tb_t = ? WHERE kod = ?', p.steg, nu, p.kod); } glomToken(l) { for (const t of l) this.sql.exec('UPDATE spelare SET token = NULL WHERE token = ?', t); }
  bort(id) { const r = this.rad('SELECT kod FROM spelare WHERE id = ?', id); if (r) { this.sql.exec('DELETE FROM vanner WHERE a = ? OR b = ?', r.kod, r.kod); this.sql.exec('DELETE FROM block WHERE a = ? OR b = ?', r.kod, r.kod); this.sql.exec('DELETE FROM spelare WHERE id = ?', id); } return { ok: true }; }
  rensa(nu) { for (const k of ['a', 'b']) for (const T of ['vanner', 'block']) this.sql.exec(`DELETE FROM ${T} WHERE ${k} IN (SELECT kod FROM spelare WHERE sedd < ?)`, nu - GLOM); this.sql.exec('DELETE FROM spelare WHERE sedd < ?', nu - GLOM); this.sql.exec('DELETE FROM snabb WHERE till < ?', nu - H); }
}
