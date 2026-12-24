// Startar servern i Node. SOCK = unix-socket (skarpt, bakom Caddy), PORT = lokalt prov. Utan PUSHSOCK är push av.
import http from 'node:http'; import fs from 'node:fs'; import { WebSocketServer } from 'ws';
import worker, { Hub, spelIn } from './index.js'; import { plattform } from './plattform.js';
const { SOCK, PORT = 8931, DATA = './data', PUSHSOCK, TEST_NYCKEL_FIL } = process.env; fs.mkdirSync(DATA, { recursive: true }); const env = { TEST_NYCKEL: TEST_NYCKEL_FIL && fs.existsSync(TEST_NYCKEL_FIL) ? fs.readFileSync(TEST_NYCKEL_FIL, 'utf8').trim() : process.env.TEST_NYCKEL };
if (PUSHSOCK) env.push = (o) => new Promise((ok) => { const r = http.request({ socketPath: PUSHSOCK, method: 'POST', path: '/', timeout: 9000 }, (s) => { let t = ''; s.on('data', (b) => { t += b; }).on('end', () => { try { ok(JSON.parse(t)); } catch { ok({ status: 0, reason: 'svar' }); } }); }); r.on('error', (e) => ok({ status: 0, reason: e.code })).on('timeout', () => r.destroy()); r.end(JSON.stringify(o)); });
const { db, antal } = plattform(Hub, env, `${DATA}/dhr.db`), MAX = 4000, vem = (req) => String(req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
// högst 240 anrop i minuten och 12 öppna anslutningar per adress. Adressen finns bara i minnet och sparas aldrig
const takt = new Map(), oppna = new Map(); setInterval(() => takt.clear(), 60e3).unref(); const formycket = (ip) => { const n = (takt.get(ip) || 0) + 1; takt.set(ip, n); return n > 240; };
const srv = http.createServer(async (req, res) => {
  try {
    if (formycket(vem(req))) { res.writeHead(429); return res.end(); } let kropp; if (req.method === 'POST') { const b = []; let n = 0; for await (const x of req) { n += x.length; if (n <= MAX) b.push(x); } kropp = n > MAX ? ' '.repeat(MAX) : Buffer.concat(b); }
    const r = await worker.fetch(new Request(`https://dollhouserunway.8bitcat.io${req.url.startsWith('/') ? req.url : '/'}`, { method: req.method, headers: { origin: req.headers.origin || '' }, body: kropp }), env, { waitUntil: (p) => { Promise.resolve(p).catch((e) => console.error('push', String(e).slice(0, 200))); } }); res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(req.method === 'HEAD' ? undefined : Buffer.from(await r.arrayBuffer()));
  } catch (e) { console.error('server', String(e?.stack || e).slice(0, 400)); if (!res.headersSent) res.writeHead(503); res.end(); }
});
const wss = new WebSocketServer({ noServer: true, maxPayload: MAX, perMessageDeflate: false });
srv.on('upgrade', async (req, sock, huvud) => {
  const u = new URL(req.url, 'http://x'), ip = vem(req), n = oppna.get(ip) || 0; sock.on('error', () => {}); if (u.pathname !== '/spel' || formycket(ip) || n >= 12 || wss.clients.size >= 3000) { sock.end('HTTP/1.1 429 Too Many Requests\r\n\r\n'); return; } oppna.set(ip, n + 1); sock.on('close', () => { const k = (oppna.get(ip) || 1) - 1; if (k) oppna.set(ip, k); else oppna.delete(ip); });
  let w; try { w = (await spelIn(env, u.searchParams, Date.now())).webSocket; } catch (e) { console.error('spel', String(e?.stack || e).slice(0, 400)); sock.destroy(); return; }
  const stangd = (kod) => { if (w.stangdt) return; w.stangdt = true; w.readyState = 3; Promise.resolve(w.rum?.webSocketClose(w, kod)).catch((e) => console.error('stäng', String(e?.stack || e).slice(0, 300))); }; if (sock.destroyed) { stangd(1006); return; }
  wss.handleUpgrade(req, sock, huvud, (r) => { w.riktig = r; r.lever = true; r.on('pong', () => { r.lever = true; }); r.on('error', () => {}); r.on('message', (d, bin) => { if (!bin && w.rum) Promise.resolve(w.rum.webSocketMessage(w, d.toString())).catch((e) => console.error('rum', String(e?.stack || e).slice(0, 400))); }); r.on('close', () => stangd(1000)); for (const m of w.ko.splice(0)) r.send(m); if (w.stang) r.close(...w.stang); });
});
// den som har tappat nätet utan att säga till märks inom en minut
setInterval(() => { for (const r of wss.clients) { if (!r.lever) r.terminate(); else { r.lever = false; r.ping(); } } }, 25e3).unref();
srv.requestTimeout = 15e3; if (SOCK) { fs.rmSync(SOCK, { force: true }); srv.listen(SOCK, () => { fs.chmodSync(SOCK, 0o666); console.log('lyssnar på socket'); }); } else srv.listen(+PORT, '127.0.0.1', () => console.log('lyssnar på', srv.address().port)); if (process.env.LAGE) setInterval(() => console.log('rum', antal(), 'spelare', wss.clients.size), 60e3).unref();
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { for (const r of wss.clients) r.close(1012); srv.close(() => { db.close(); process.exit(0); }); srv.closeAllConnections(); setTimeout(() => process.exit(0), 3000).unref(); });
