import { byt } from './byt.mjs';
byt('spel/js/visning.js', [
["import { ALLA, AV, PER, PLATS } from './plagg.js';", "import { ALLA, AV, PER, PLATS } from './plagg.js';\nconst LIKA = 12, ANDEL = .7;   // så nära husdockans egen poäng ska en riktig spelares klädsel ligga, och hur ofta den används"],
["forsta = false, hus = true, niva = 1 })", "forsta = false, hus = true, niva = 1, stilar = null })"],
["tur: -1, d: [], roster: {}, handelser: [] });", "tur: -1, d: [], roster: {}, handelser: [] }); this.stilar = stilar;"],
["  ut(id) { const i", `  // husets dockor går klädda i det riktiga spelare har haft till samma tema, när poängen ligger nära den som husdockan ändå skulle ha fått
  riktig(x) { const l = this.stilar; if (!l?.length || this.slump() > ANDEL) return; const mal = husdockaKlar(this.tema, x.smak, this.slump, this.niva), p = poang(mal, this.tema).summa, namn = new Set(this.d.map((y) => y.namn)); x.mal = mal; let b = -1, d = LIKA; l.forEach((s, i) => { const k = Math.abs(poang(s.k, this.tema).summa - p); if (k <= d && !namn.has(s.namn)) { d = k; b = i; } }); if (b < 0) return; const [s] = l.splice(b, 1); Object.assign(x, { mal: s.k, namn: s.namn, utseende: s.u }); }
  ut(id) { const i`],
["mal: null, klar: false, rum: RUMSRUNDA[this.d.length % 5] }); } }", "mal: null, klar: false, rum: RUMSRUNDA[this.d.length % 5] }); if (this.stilar) this.riktig(this.d[this.d.length - 1]); } }"]]);
byt('spel/js/vanner.js', [["  async ropa(rum)", `  // klädseln från en visning: servern räknar poängen. dagens = dagens nummer, då svarar den med platsen på dagens lista
  stil: (o) => anrop('/stil', { id: vanner.id(), ...o }), async stilar(tema) { return (await anrop(\`/stilar?tema=\${tema}&id=\${vanner.id()}\`))?.lista || null; }, dagens: (dag) => anrop(\`/dagens?dag=\${dag}&id=\${vanner.id()}\`),
  sparaHem: (o) => anrop('/hem', { id: vanner.id(), ...o }), hem: (kod) => anrop(\`/hem?id=\${vanner.id()}&kod=\${kod}\`),
  async ropa(rum)`]]);
byt('server/src/rum.js', [
["const MON = new Set(MONSTER.map((m) => m[0]))", "const MON = new Set([...MONSTER.map((m) => m[0]), 'guld'])"],
["const alt = [...SC];", "const alt = [...SC]; let stilar = null; try { stilar = await this.hub().stilar(tema, ''); } catch { /* husdockorna klär sig själva */ }"],
["niva, nu, deltagare: l.map", "niva, nu, stilar, deltagare: l.map"]]);
byt('server/src/index.js', [
["//   POST /bort      {id}", "//   POST /stil      {id, tema, k, u, namn, dagens?}         → {ok, p, plats?, antal?, topp?}   klädseln från en visning, poängen räknas här\n//   GET  /stilar?tema=&id=  /dagens?dag=&id=                → {lista:[{k,u,namn,p}]}  ·  {plats, antal, topp}\n//   POST /hem       {id, r, k, u}  ·  GET /hem?id=&kod=      → {ok}  ·  {ok, namn, r, k, u}    det egna rummet, bara för kompisar\n//   POST /bort      {id}"],
["import { Rum, fel, vridRen } from './rum.js';", "import { Rum, fel, vridRen, rensaKladsel } from './rum.js';\nimport { poang } from '../../spel/js/visning.js';\nimport { TEMA, dagensTema, dagNr } from '../../spel/js/teman.js';"],
["const heltal =", "const utseendeRen = (u) => ({ hud: heltal(u?.hud, 0, 9), ansikte: heltal(u?.ansikte, 0, 5), kropp: heltal(u?.kropp, 0, 2) }), TOPP = 20;\nconst heltal ="],
["      return svar({ ok: false, fel: 'okänd adress' }, 404);\n    }\n    if (req.method !== 'POST')", `      if (sok === '/stilar') { const tema = url.searchParams.get('tema') || ''; return Object.hasOwn(TEMA, tema) ? svar({ lista: await hub.stilar(tema, url.searchParams.get('id') || '') }) : svar({ ok: false, fel: 'tema' }, 400); }
      if (sok === '/dagens') { const id = url.searchParams.get('id') || ''; return ID_RE.test(id) ? svar(hub.dagens(id, heltal(url.searchParams.get('dag'), 0, 1e6))) : svar({ ok: false, fel: 'id' }, 400); }
      if (sok === '/hem') { const id = url.searchParams.get('id') || '', kod = url.searchParams.get('kod') || ''; return ID_RE.test(id) && KOD_RE.test(kod) ? svar(hub.hemma(id, kod)) : svar({ ok: false, fel: 'id' }, 400); }
      return svar({ ok: false, fel: 'okänd adress' }, 404);
    }
    if (req.method !== 'POST')`],
["    if (sok === '/bort') return", `    if (sok === '/stil') { if (!Object.hasOwn(TEMA, String(d.tema))) return svar({ ok: false, fel: 'tema' }, 400); return svar(hub.stil(id, { tema: d.tema, k: rensaKladsel(d.k), u: utseendeRen(d.u), namn: namnRen(d.namn, id), dag: Number.isInteger(d.dagens) ? d.dagens : 0 }, nu)); }
    if (sok === '/hem') return svar(hub.sparaHem(id, { r: (Array.isArray(d.r) ? d.r : []).slice(0, 12).map((v) => heltal(v, -1, 60)), k: rensaKladsel(d.k), u: utseendeRen(d.u) }, nu));
    if (sok === '/bort') return`],
["vilka TEXT NOT NULL);`);", `vilka TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS stilar (id TEXT NOT NULL, tema TEXT NOT NULL, k TEXT NOT NULL, u TEXT NOT NULL, namn TEXT NOT NULL, p REAL NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (id, tema)); CREATE INDEX IF NOT EXISTS stilar_tema ON stilar (tema);
      CREATE TABLE IF NOT EXISTS dagens (dag INTEGER NOT NULL, id TEXT NOT NULL, namn TEXT NOT NULL, p REAL NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (dag, id)); CREATE INDEX IF NOT EXISTS dagens_p ON dagens (dag, p);
      CREATE TABLE IF NOT EXISTS hem (id TEXT PRIMARY KEY, r TEXT NOT NULL, k TEXT NOT NULL, u TEXT NOT NULL, t INTEGER NOT NULL);\`);`],
["  plan(nu, koder) {", `  // --- riktiga spelares klädslar, dagens lista och de egna rummen. Poängen räknas alltid här, aldrig på telefonen.
  stil(id, { tema, k, u, namn, dag }, nu) {
    const p = Math.round(poang(k, tema).summa * 10) / 10, g = this.rad('SELECT p, t FROM stilar WHERE id = ? AND tema = ?', id, tema); if (Object.keys(k).length >= 4 && p >= 25 && (!g || p >= g.p || nu - g.t > 7 * DAG)) this.sql.exec('INSERT OR REPLACE INTO stilar (id, tema, k, u, namn, p, t) VALUES (?, ?, ?, ?, ?, ?, ?)', id, tema, JSON.stringify(k), JSON.stringify(u), namn, p, nu);
    if (!dag || Math.abs(dag - dagNr(nu)) > 1 || dagensTema(dag).id !== tema) return { ok: true, p }; const f = this.rad('SELECT p FROM dagens WHERE dag = ? AND id = ?', dag, id); if (!f || p > f.p) this.sql.exec('INSERT OR REPLACE INTO dagens (dag, id, namn, p, t) VALUES (?, ?, ?, ?, ?)', dag, id, namn, p, nu); return { ok: true, p, ...this.dagens(id, dag) };
  }
  stilar(tema, id) { return this.rader('SELECT k, u, namn, p FROM stilar WHERE tema = ? AND id <> ? ORDER BY RANDOM() LIMIT 24', tema, id).map((r) => ({ k: JSON.parse(r.k), u: JSON.parse(r.u), namn: r.namn, p: r.p })); }
  dagens(id, dag) { const j = this.rad('SELECT p, t FROM dagens WHERE dag = ? AND id = ?', dag, id), topp = this.rader('SELECT id, namn, p FROM dagens WHERE dag = ? ORDER BY p DESC, t LIMIT ?', dag, TOPP).map((r) => ({ namn: r.namn, p: Math.round(r.p), ...(r.id === id ? { jag: 1 } : {}) })); return { antal: this.rad('SELECT COUNT(*) AS n FROM dagens WHERE dag = ?', dag).n, plats: j ? 1 + this.rad('SELECT COUNT(*) AS n FROM dagens WHERE dag = ? AND (p > ? OR (p = ? AND t < ?))', dag, j.p, j.p, j.t).n : null, p: j ? Math.round(j.p) : null, topp }; }
  sparaHem(id, { r, k, u }, nu) { if (!this.jag(id, nu)) return { ok: false, fel: 'id' }; this.sql.exec('INSERT OR REPLACE INTO hem (id, r, k, u, t) VALUES (?, ?, ?, ?, ?)', id, JSON.stringify(r), JSON.stringify(k), JSON.stringify(u), nu); return { ok: true }; }
  hemma(id, kod) { const jag = this.rad('SELECT kod FROM spelare WHERE id = ?', id); if (!jag || this.blockad(jag.kod, kod) || !this.rad('SELECT 1 AS x FROM vanner WHERE a = ? AND b = ?', jag.kod, kod)) return { ok: false, fel: 'kod' }; const h = this.rad('SELECT s.namn, h.r, h.k, h.u FROM spelare s JOIN hem h ON h.id = s.id WHERE s.kod = ?', kod); return h ? { ok: true, namn: h.namn, r: JSON.parse(h.r), k: JSON.parse(h.k), u: JSON.parse(h.u) } : { ok: false, fel: 'tomt' }; }
  plan(nu, koder) {`],
["this.sql.exec('DELETE FROM spelare WHERE id = ?', id); } return { ok: true }; }", "this.sql.exec('DELETE FROM spelare WHERE id = ?', id); } for (const T of ['stilar', 'dagens', 'hem']) this.sql.exec(`DELETE FROM ${T} WHERE id = ?`, id); return { ok: true }; }"],
["this.sql.exec('DELETE FROM snabb WHERE till < ?', nu - H); }\n}", "this.sql.exec('DELETE FROM snabb WHERE till < ?', nu - H); this.sql.exec('DELETE FROM stilar WHERE t < ?', nu - 90 * DAG); this.sql.exec('DELETE FROM hem WHERE t < ?', nu - GLOM); this.sql.exec('DELETE FROM dagens WHERE dag < ?', dagNr(nu) - 3); }\n}"]]);
byt('spel/js/main.js', [
["temaFor(vrid) { return", "// nästa tema väljs i förväg, så att riktiga spelares klädslar till det hinner hämtas\n  forbered(vrid = S().lage) { if (FRAGA.has('ensam') && !FRAGA.has('stilar') || navigator.onLine === false || S().visningar < 1) return; const l = this.klart ||= {}, tema = this.temaFor(vrid), q = l[vrid]; if (q && (q.tema === tema || vrid === 'klassisk') && Date.now() - q.t < 36e5) return; const n = l[vrid] = { tema, t: Date.now(), stilar: null }; vanner.stilar(tema).then((s) => { n.stilar = s; }); }\n  temaFor(vrid) { return"],
["const s = S(), forsta = s.visningar === 0; const V = new Visning({ tema: forsta ? 'tradgardsfest' : this.temaFor(vrid),", "const s = S(), forsta = s.visningar === 0, fk = this.klart?.[vrid]; delete this.klart?.[vrid]; const redo = !forsta && fk && F.lageOppet('klassisk') && (vrid === 'klassisk' || fk.tema === this.temaFor(vrid)) && fk; const V = new Visning({ tema: forsta ? 'tradgardsfest' : redo ? redo.tema : this.temaFor(vrid), stilar: (redo && redo.stilar?.map((x) => ({ ...x }))) || null,"],
["this.husfolk(); this.linan(); this.hemHud();", "this.husfolk(); this.linan(); this.hemHud(); this.forbered();"],
["S().uppVantar = [...(S().uppVantar || []), ...this.beloning.upp.map((u) => u.niva)]; F.spara(); }", "S().uppVantar = [...(S().uppVantar || []), ...this.beloning.upp.map((u) => u.niva)]; F.spara(); this.skickaStil(V); this.forbered(V.vrid === 'dagens' ? 'klassisk' : V.vrid); }"],
["  // nivårutan väntar i spardatan", `  // klädseln skickas till servern: andra spelare kan få möta den, och dagens tema har en lista
  skickaStil(V) { const dag = V.vrid === 'dagens' && V.tema === dagensTema().id ? dagNr() : 0; if ((FRAGA.has('ensam') && !FRAGA.has('stilar')) || V.vrid === 'byte') return; vanner.stil({ tema: V.tema, k: this.show.kladsel, u: S().utseende, namn: S().namn, ...(dag ? { dagens: dag } : {}) }).then((r) => { if (!r?.plats || this.V !== V || V.fas === 'tema') return; this.lista = r; if (this.harHamtat) this.resHud(false); }); }
  // nivårutan väntar i spardatan`],
["</div><b class=\"dy\">${s.xp}/${xpFor(s.niva)}</b></div>` : ''}<div class=\"rad\"", "</div><b class=\"dy\">${s.xp}/${xpFor(s.niva)}</b></div>` : ''}${this.lista ? `<button class=\"lrad jag\" data-a=\"daglista\" style=\"width:100%\">${ik('lista')}<span><b>${t('lista.dag')}</b></span>${t('lista.plats', this.lista.plats, this.lista.antal)}</button>` : ''}<div class=\"rad\""],
["case 'album': ui.album(); break;", "case 'album': ui.album(); break; case 'daglista': ui.daglista(); break;"]]);
byt('spel/js/ui.js', [
["  // fotoalbumet, och ett foto", `  // dagens lista: alla som har klätt sig till dagens tema
  async daglista() { const dag = dagNr(), visa = (r) => this.ark('daglista', t('lista.dag'), \`<p style="text-align:center">\${t('tema.' + dagensTema().id)}</p>\${r ? (r.topp?.length ? r.topp.map((x, i) => \`<div class="lrad \${x.jag ? 'jag' : ''}"><b style="width:26px">\${i + 1}</b><span>\${x.jag ? t('du') : x.namn}</span><b>\${x.p}</b></div>\`).join('') + (r.plats > r.topp.length ? \`<div class="lrad jag"><b style="width:44px">\${r.plats}</b><span>\${t('du')}</span><b>\${r.p}</b></div>\` : '') : '') + (r.plats ? \`<p style="text-align:center">\${t('lista.plats', r.plats, r.antal)}</p>\` : \`<p style="text-align:center">\${t('lista.tom')}</p>\${F.lageOppet('dagens') && !this.sp.V ? kn('spela:dagens', t('spela'), 'stor') : ''}\`) : \`<div class="lrad"><span>\${t('nat.saknas')}</span></div>\`}\`); this.oppet = null; this.ark('daglista', t('lista.dag'), ''); const r = await vanner.dagens(dag); if (this.oppet === 'daglista') visa(r?.topp ? r : null); }
  // fotoalbumet, och ett foto`],
["import { album } from './foto.js';", "import { album } from './foto.js';\nimport { vanner } from './vanner.js';"],
["this.ark('liga', t('liga'), `<div style=\"text-align:center\">${t('liga.t', d)}</div>", "this.ark('liga', t('liga'), `${kn('daglista', t('lista.dag'), 'hav')}<div style=\"text-align:center\">${t('liga.t', d)}</div>"]]);
