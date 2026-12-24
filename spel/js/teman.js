// Temana. id | stilar som passar | färggrupper som passar (index i grundfärgerna) | nivå då temat börjar komma
export const TEMAN = `
regnpicknick|blom2 hav1 mys1|4 5 6|1
midnattsmal|kung2 fest2|1 7 4|1
sommarlov|hav2 sport1 blom1|3 4 6|1
pyjamasparty|mys3 sot1|8 10 0|1
forstaskoldag|jobb2 retro1|2 6 9|1
godisaffar|sot3|8 2 4|1
fyrvaktare|hav2 jobb2|2 0 6|1
snobollskrig|vinter3 sport1|0 6 2|1
tradgardsfest|blom3|5 8 4|1
spoklikt|spok3|1 7 5|1
discokula|fest3 retro1|10 7 8|2
manpromenad|rymd3|10 1 6|2
tebjudning|kung1 mys1 blom1|8 0 5|2
matchdag|sport3|2 0 5|2
femtiotal|retro3|2 0 11|3
kungabesok|kung3|4 2 7|3
sjorovare|hav2 spok1|1 2 0|3
biblioteket|jobb2 mys1|9 5 1|3
karneval|fest2 sot1|3 7 11|4
skidsemester|vinter2 sport2|2 6 0|4
haxmarknad|spok2 blom1|7 5 1|4
uppfinnare|jobb2 rymd1|9 3 10|5
undervattensbal|hav2 kung2|11 6 8|5
kattcafe|sot2 mys2|0 9 8|5
robotverkstad|rymd2 jobb1|10 3 2|6
hostloven|mys2 blom1|3 2 9|6
rullskridskor|retro2 sport2|8 11 4|6
nyarsnatt|fest3 kung1|4 1 10|7
isslott|vinter2 kung2|0 6 10|7
detektiv|jobb2 spok1|9 1 0|7
bikupan|blom2 jobb1|4 1 3|8
rymdhamn|rymd2 hav1|11 10 3|8
kakbaket|sot2 mys1|9 0 2|9
teaterpremiar|kung1 fest1 retro1|2 4 1|9
akvariet|hav3|11 3 6|10
grottfolk|jobb1 spok1 mys1|9 10 5|10
flygarass|retro1 jobb2|9 0 4|11
vampyrmiddag|spok2 kung1|2 1 0|11
blomsterbud|blom2 sport1|2 5 4|12
lyktfest|vinter1 fest1 spok1|3 4 1|13
regnbagen|fest1 sot1 sport1|2 4 6|14
kometnatt|rymd2 fest1|7 6 4|15
hamnkrog|hav1 mys1 retro1|6 9 0|16
snodrottning|vinter3 kung1|6 0 10|18
drakjakt|kung1 jobb1 spok1|5 2 10|20
cirkus|fest2 retro1|2 4 0|22
mossbergen|blom1 mys1 vinter1|5 9 10|25
stjarnbilder|rymd2 kung1|1 4 6|28`.trim().split('\n').map((r) => { const [id, s, f, n] = r.split('|'); return { id, stil: Object.fromEntries(s.split(' ').map((x) => [x.slice(0, -1), +x.slice(-1)])), farg: f.split(' ').map(Number), niva: +n }; });
export const TEMA = Object.fromEntries(TEMAN.map((t) => [t.id, t]));
// Säsongerna: månad (0 = januari) → eget tema, egen scen och åtta plagg (SASPLAGG). De ligger utanför TEMAN, så att dagens tema räknas som förut.
export const SASONG = { 0: { id: 'nyar', tema: 'nyarsfest', scen: 'nyarstaket' }, 1: { id: 'hjartan', tema: 'hjartedag', scen: 'hjartehyllan' }, 2: { id: 'var', tema: 'varfest', scen: 'varhuset' } };
TEMA.nyarsfest = { id: 'nyarsfest', stil: { fest: 3, kung: 1 }, farg: [4, 1, 10], niva: 1 }; TEMA.hjartedag = { id: 'hjartedag', stil: { sot: 3, kung: 1 }, farg: [2, 8, 0], niva: 1 }; TEMA.varfest = { id: 'varfest', stil: { blom: 3, mys: 1 }, farg: [5, 8, 4], niva: 1 };
export const sasongNu = (t = Date.now()) => SASONG[globalThis.sasongProv ?? new Date(t).getMonth()] || null;
const hash = (n) => { n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d); n = Math.imul(n ^ (n >>> 12), 0x297a2d39); return (n ^ (n >>> 15)) >>> 0; };
export const dagNr = (t = Date.now()) => { const d = new Date(t); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
export const dagensTema = (dag = dagNr()) => TEMAN[(dag * 17 + 5) % TEMAN.length];      // 17 och 48 saknar gemensam delare: alla teman kommer innan något upprepas
export const nastaTema = (niva, senaste = [], slump = Math.random()) => { const l = TEMAN.filter((t) => t.niva <= niva && !senaste.includes(t.id)); return l[Math.floor(slump * l.length)] || TEMAN[hash(slump * 1e6 | 0) % 10]; };
