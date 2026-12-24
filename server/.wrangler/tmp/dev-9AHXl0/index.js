var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
import { DurableObject } from "cloudflare:workers";

// ../spel/js/balans.js
var PLATSER = 6;
var TID = { tema: 5, kla: 110, forsta: 60, catwalk: 7, resultat: 14, klaraVanta: 4 };
var MAXNIVA = 40;
var PRIS = { bas: 128, niva: 0.055, mangd: { plagg: 1, stor: 1.35, pose: 1.2, scen: 2.6, monster: 1.1, farg: 1.3 } };
var prisVid = /* @__PURE__ */ __name((niva, slag = "plagg") => Math.round(PRIS.bas * (1 + PRIS.niva * (niva - 1)) * PRIS.mangd[slag] / 5) * 5, "prisVid");
var SCENER = [["koksbordet", 1], ["spiselhyllan", 6], ["pianot", 12], ["vaxthuset", 14], ["badkaret", 20], ["manskenstaket", 28]];
var POSER = [["nigning", 1], ["hand", 1], ["snurr", 1], ["stjarna", 4], ["kyss", 6], ["tanka", 8], ["hopp", 10], ["flygel", 13], ["kung", 17], ["robot", 21], ["balett", 26], ["triumf", 33]];
var MONSTER = [["slat", 1], ["rand", 3], ["prick", 3], ["rut", 4], ["blom", 6], ["hjarta", 8], ["stjarna", 10], ["stick", 12], ["zigzag", 15], ["fjall", 18], ["leopard", 21], ["mane", 24], ["spets", 28], ["paljett", 32], ["frukt", 36]];

// ../spel/js/plagg.js
var STILAR = ["mys", "spok", "kung", "sport", "hav", "vinter", "blom", "fest", "retro", "rymd", "jobb", "sot"];
var P = /* @__PURE__ */ __name((fri, stor, t) => ({ fri, stor, rader: t.trim().split("\n").map((r) => r.split("|").map((x) => x.trim())) }), "P");
var L = {
  topp: P(5, 0, `
linne|lang=.95 arm=0 hals=djup|sport1 blom1|0 6
tshirt|lang=1 arm=.35 hals=rund|sport1 retro1|6 0
randtroja|lang=1 arm=1 hals=bat|hav2 retro1|0 6|rand
blus|lang=1 arm=.4 hals=krage puff=.6 knapp=1|jobb1 blom1|0 8
sticktroja|lang=1.05 arm=1 hals=polo vid=.12|mys2 vinter1|3 0|stick
kortlinne|lang=.62 arm=0 hals=rak|fest1 sport1|8 0
skjorta|lang=1.12 arm=1 hals=krage knapp=1|jobb2 retro1|5 0|rut
piratskjorta|lang=1.1 arm=1 puff=.5 hals=v volang=1|hav2 spok1|0 1
korsett|lang=.85 arm=0 hals=hjart knyt=1|kung2 spok1|11 0
munktroja|lang=1.15 arm=1 hals=huva vid=.15 ficka=1|sport1 mys2|10 0
ballongtopp|lang=.7 arm=.45 hals=rak puff=1|sot2 fest1|8 0
holter|lang=.75 arm=0 hals=halter|fest2 hav1|3 4
tunika|lang=1.45 arm=.6 hals=v vid=.25|mys1 blom1|7 3
vast|lang=.9 arm=0 hals=djup knapp=1|jobb2 retro1|9 4
rymdtopp|lang=1 arm=1 hals=polo axel=.5|rymd3|10 6
volangtopp|lang=.9 arm=.3 hals=bat volang=2|blom1 sot1|4 0
smokingtopp|lang=1 arm=1 hals=krage rosett=1|kung1 fest2|0 1
idrottslinne|lang=.95 arm=0 hals=rund nummer=1|sport3|2 0
fladdermus|lang=.95 arm=1 vingarm=1 hals=bat|spok2 retro1|1 7
drottningtopp|lang=.95 arm=.8 puff=.8 hals=hjart krage=1|kung3|7 4`),
  kjol: P(3, 0, `
kortkjol|langd=.32 vid=.35|sport1 sot1|6 0
veckkjol|langd=.36 vid=.5 veck=16|jobb1 retro2|2 1|rut
langkjol|langd=.95 vid=.45|blom1 mys1|5 0
pennkjol|langd=.55 vid=.02|jobb3|1 0
tyllkjol|langd=.4 vid=.9 lager=3|sot2 fest1|8 0
jeanskjol|langd=.36 vid=.12 ficka=1|retro1 mys1|6 0
ballongkjol|langd=.42 ballong=1 vid=.55|sot1 fest1|4 8
volangkjol|langd=.7 vid=.5 lager=3|hav1 blom2|0 2
asymkjol|langd=.75 vid=.5 sned=.35|spok1 fest1|7 1
solkjol|langd=.6 vid=.95|retro3|3 0|prick
kilt|langd=.42 vid=.3 veck=20|jobb1 vinter1|5 2|rut
krinolin|langd=.98 vid=1.15 lager=2|kung3|8 4
bladkjol|langd=.5 vid=.6 flikar=9|blom3|5 4
manetkjol|langd=.6 vid=.8 flikar=16|hav3|11 8
planetkjol|langd=.42 vid=1.1 ring=1|rymd3|7 3`),
  byxa: P(3, 0, `
jeans|langd=.95 vid=.03 ficka=1|retro1 mys1|6 0
shorts|langd=.28 vid=.08|sport2 hav1|3 0
leggings|langd=.97 vid=-.01|sport2|1 8
mjukisbyxa|langd=.95 vid=.1 mudd=1|mys3|10 0
utsvangda|langd=1 utsv=.2|retro3 fest1|9 4
kostymbyxa|langd=.98 vid=.05 press=1|jobb2 kung1|1 0
cargobyxa|langd=.95 vid=.08 lomma=1|jobb2 sport1|5 9
pirat|langd=.62 vid=.12 mudd=1|hav2 spok1|9 0|rand
cykelbyxa|langd=.42 vid=0|sport3|7 4
haremsbyxa|langd=.93 vid=.26 mudd=1|fest1 blom1|7 3
hangselbyxa|langd=.95 vid=.07 hangsle=1|jobb2 blom1|6 0
ridbyxa|langd=.95 vid=.12 rid=1|jobb1 kung1|0 9
skidbyxa|langd=.97 vid=.1 rand=1|vinter3 sport1|2 0
rymdbyxa|langd=.97 vid=.07 ledring=1|rymd3|10 3
glansbyxa|langd=.97 vid=0|fest3|7 8|paljett`),
  klanning: P(3, 1, `
sommarklanning|langd=.5 vid=.5 arm=0 hals=rund|blom2 hav1|4 0
tshirtklanning|langd=.35 vid=.15 arm=.35 hals=rund|sport1 mys1|6 0|rand
hangselklanning|langd=.45 vid=.35 arm=0 hals=rak|jobb1 retro1|9 0|rut
swingklanning|langd=.6 vid=.9 arm=.2 hals=bat skarp=1|retro3|2 0|prick
aftonklanning|langd=1 vid=.25 arm=0 hals=hjart slep=.3|kung2 fest2|7 4
stickklanning|langd=.5 vid=.05 arm=1 hals=polo|mys2 vinter2|0 2|stick
tomteklanning|langd=.45 vid=.6 arm=1 puff=.3 hals=rund ludd=1|vinter3|2 0
vampyrklanning|langd=1 vid=.5 arm=1 hals=v krage=1 utarm=1|spok3|1 2
sjojungfru|langd=1 fisk=1 arm=0 hals=hjart|hav3|11 4|fjall
balklanning|langd=1 vid=1.1 arm=.25 puff=1 hals=bat lager=2|kung3|8 0
kakaklanning|langd=.5 vid=1 arm=.2 puff=.8 hals=rund lager=3|sot3|8 0
regnklanning|langd=.55 vid=.5 arm=1 hals=huva knapp=1|hav1 mys1 jobb1|4 6
flapper|langd=.5 vid=.08 arm=0 hals=djup frans=3|retro2 fest2|1 4|zigzag
rymdklanning|langd=.35 vid=.7 arm=.3 axel=.7 hals=polo|rymd3|10 7
trollklanning|langd=1 vid=.45 arm=1 utarm=1 hals=v skarp=1|spok2 rymd1|7 4|stjarna
kronblad|langd=.6 vid=.8 arm=0 hals=hjart flikar=8|blom3|8 5
tennisklanning|langd=.32 vid=.6 arm=0 hals=krage veck=14|sport3|0 5
istapp|langd=.95 vid=.6 arm=1 hals=bat flikar=14|vinter3 kung1|10 6
stjarnfall|langd=1 vid=.8 arm=0 hals=halter slep=.4|rymd2 fest2|1 4|stjarna
kejsar|langd=1 vid=1 arm=.8 puff=.9 hals=hjart slep=.7 krage=1 lager=2|kung3 fest1|4 2`),
  jacka: P(2, 1, `
kofta|lang=1.1 knapp=1|mys3|9 0|stick
jeansjacka|lang=.8 krage=1 ficka=1|retro2|6 0
kavaj|lang=1.15 krage=1 knapp=1|jobb3|1 0
regnrock|lang=1.7 huva=1 vid=.25|hav2 jobb1|4 0
bomberjacka|lang=.85 mudd=1 vid=.12|sport2 retro1|5 3
skinnjacka|lang=.8 krage=1 sned=1|retro2 fest1|1 10
dunjacka|lang=.95 dun=1 vid=.2|vinter3|2 0
cape|lang=1.3 cape=1 vid=.6|spok2 kung1|7 1
frack|lang=1 slip=1 krage=1|kung2 fest1|1 0
paltsjacka|lang=.95 ludd=1 vid=.16|vinter1 kung1 fest1|0 9
labbrock|lang=1.7 krage=1 ficka=1|jobb2 rymd1|0 6
kimonojacka|lang=1.5 utarm=1|blom2 mys1|8 7|blom
kaptensjacka|lang=1.05 krage=1 knapp=2 epalett=1|hav2 kung1|6 4
manrock|lang=1.8 krage=1 vid=.4|rymd2 spok1|1 7|mane
kungamantel|lang=2 cape=1 ludd=1 vid=.7|kung3|2 0`),
  strumpa: P(2, 0, `
ankel|langd=.12|sport1|0 0
kna|langd=.5|jobb1 retro1|0 1
randstrumpa|langd=.5|sot1 spok1|1 7|rand
stickstrumpa|langd=.36 vid=.03|mys2 vinter1|2 0|stick
strumpbyxa|langd=1|vinter1 kung1|1 1
fotboll|langd=.46 kant=1|sport3|2 0
spetsstrumpa|langd=.62 volang=1|sot1 kung1|0 8
benvarmare|langd=.4 lost=1|retro2 sport1|8 4|stick
natstrumpa|langd=1|spok1 fest2|1 1|rut
stjarnstrumpa|langd=.62|rymd2|6 4|stjarna`),
  sko: P(3, 0, `
sneakers|typ=sneaker|sport2 retro1|2 0
ballerina|typ=ballerina|sot1 blom1|8 0
sandal|typ=sandal|hav2 blom1|9 4
kanga|typ=boot skaft=.2|jobb2|9 4
gummistovel|typ=boot skaft=.42 rund=1|hav1 mys1 blom1|4 0
pump|typ=pump klack=.1|kung1 fest2|2 2
toffel|typ=toffel|mys3|8 0
loafer|typ=ballerina rem=1|jobb2 retro1|9 4
hogstovel|typ=boot skaft=.62 klack=.06|spok1 jobb1|1 10
basket|typ=sneaker skaft=.14|sport3|0 2
platasko|typ=sneaker plata=.1|retro2 fest1|7 0
vinterstovel|typ=boot skaft=.3 ludd=1|vinter3|9 0
maryjane|typ=pump klack=.05 rem=1|sot2 retro1|1 1
rullskridsko|typ=sneaker skaft=.2 hjul=1|retro2 sport1|0 8
skridsko|typ=boot skaft=.22 skena=1|vinter3 sport1|0 10
glassko|typ=pump klack=.12 glas=1|kung3|10 6
hovsko|typ=boot skaft=.3 hov=1|spok2|1 9
manboots|typ=boot skaft=.34 plata=.07 rund=1|rymd3|10 6
snabelsko|typ=ballerina snabel=1|kung1 spok1 fest1|5 4
vingsko|typ=sneaker vinge=1|rymd1 sport1 fest1|4 0`),
  frisyr: P(4, 0, `
bob|bas=bob langd=.3 lugg=rak|retro1|9 9
rak|bas=lang langd=.75 lugg=mitt|blom1|1 1
hastsvans|bas=svans langd=.6 lugg=sida|sport2|3 3
kort|bas=kort lugg=sida|jobb1 sport1|9 9
tofsar|bas=tofsar langd=.5 lugg=rak|sot2|8 8
flator|bas=flator langd=.7 lugg=mitt|mys1 blom1|3 3
lockar|bas=lockar langd=.55 lugg=sida|fest1 blom1|2 2
knut|bas=knut lugg=bak|jobb1 kung1|1 1
afro|bas=afro storlek=1|retro2 fest1|9 9
dubbelknut|bas=knutar lugg=rak|rymd2 sot1|7 7
page|bas=bob langd=.42 lugg=sida vag=1|retro2|4 4
mohikan|bas=kam|spok1 fest1|5 5
vagor|bas=lang langd=.95 lugg=sida vag=1|hav2|11 11
rakad|bas=kort lugg=bak tunn=1|sport1 rymd1|1 1
fiskflata|bas=flata langd=.9 lugg=sida|hav1 mys1|3 3
luva|bas=lockar langd=.35 lugg=bak|mys1|9 9
bikupa|bas=bikupa|retro3|1 1
prinsessa|bas=lockar langd=.95 lugg=mitt|kung3|4 4
nals|bas=kort lugg=spret|spok1 sport1|7 7
kransflata|bas=krans lugg=mitt|kung1 blom2|3 3
svansar|bas=tofsar langd=1 lugg=rak|sot1 rymd1|6 6
istagg|bas=lang langd=.6 lugg=spret tagg=1|vinter2|10 6
dreads|bas=lang langd=.7 lugg=bak tagg=1 tat=1|hav1 fest1|9 3
moln|bas=afro storlek=1.35|sot2 rymd1|8 8`),
  hatt: P(1, 0, `
mossa|typ=mossa|mys2 vinter1|2 0|stick
keps|typ=keps|sport2|6 0
solhatt|typ=bred|hav1 blom2|4 2
basker|typ=basker|retro1 jobb1|2 2
haxhatt|typ=kon brim=1|spok3|1 7
krona|typ=krona|kung3|4 2
cylinder|typ=cylinder|kung1 fest1 spok1|1 2
blomkrans|typ=krans|blom3|8 4
tomteluva|typ=luva|vinter3|2 0
piratehatt|typ=trekant|hav3|1 4
kattoron|typ=oron form=katt|sot1 spok1|1 8
kaninoron|typ=oron form=kanin|sot2|0 8
bygghjalm|typ=hjalm|jobb3|3 0
rymdhjalm|typ=glob|rymd3|0 6
partyhatt|typ=kon litet=1|fest3|8 4|prick
gloria|typ=ring|kung1 sot1 rymd1|4 4
svamphatt|typ=svamp|blom1 mys1 spok1|2 0|prick
radiomossa|typ=horlur|rymd1 sport1 retro1|7 10
rosett|typ=rosett|sot3|8 8
tekopp|typ=kopp|mys2 sot1|0 6|blom`),
  glasogon: P(1, 0, `
runda|typ=runda|jobb1 mys1|1 1
solglas|typ=sol|hav2 fest1|1 1
hjartglas|typ=hjarta|sot2|2 8
skidglas|typ=skid|vinter2 sport1|3 6
kattglas|typ=katt|retro3|2 1
monokel|typ=en|kung1 spok1|4 4
stjarnglas|typ=stjarna|fest2 rymd1|4 7
visir|typ=visir|rymd3|11 11`),
  orhange: P(1, 0, `
prickar|typ=kula|kung1|4 4
ringar|typ=ring|fest1 retro1|4 4
tarar|typ=droppe|kung2|6 6
bar|typ=bar|sot2|2 5
manar|typ=mane|spok1 rymd1|4 4
fjadrar|typ=fjader|blom1 fest1|11 4
snackor|typ=snacka|hav2|0 8
planeter|typ=planet|rymd2|7 3
istappar|typ=tapp|vinter2|10 6
ljuskronor|typ=krona|kung3|4 0`),
  halsband: P(1, 0, `
parlor|typ=parlor|kung1 retro1|0 0
hjarthange|typ=hange form=hjarta|sot2|4 2
choker|typ=band|spok1 fest1|1 4
halsduk|typ=duk|vinter2 mys1|2 0|rand
medalj|typ=hange form=medalj|sport2|4 6
snackband|typ=parlor form=snacka|hav2|0 8
blomband|typ=parlor form=blom|blom2|8 4
fluga|typ=fluga|jobb1 fest1|2 2
nyckel|typ=hange form=nyckel|spok1 retro1|4 4
manhange|typ=hange form=mane|rymd2|10 6
slips|typ=slips|jobb2|6 4|rand
kragsmycke|typ=krage|kung3|4 5`),
  armband: P(1, 0, `
trad|typ=band|mys1 blom1|2 4
bangles|typ=flera|fest1 retro1|4 4
klocka|typ=klocka|jobb2|9 4
pannband|typ=mudd|sport2|0 2
berlock|typ=berlock|sot1 kung1|10 8
nitar|typ=nitar|spok1 fest1|1 10
handskar|typ=handske|kung2 vinter1|0 0
vantar|typ=vante|vinter3|2 0|stick`),
  ring: P(1, 0, `
bandring|typ=band|mys1|4 4
sten|typ=sten|kung2|4 6
blomring|typ=blom|blom2|4 8
dodskalle|typ=skalle|spok2|10 1
godis|typ=stor|sot2|2 8
parlring|typ=parla|hav1 kung1|4 0
stjarnring|typ=stjarna|rymd2|10 4
allaringar|typ=alla|fest2 retro1|4 2`),
  naglar: P(3, 0, `
kortnagel|typ=kort|jobb1 mys1|8 0
langnagel|typ=lang|fest1 kung1|2 0
franska|typ=lang spets=1|kung1|8 0
prickig|typ=kort monster=prick|sot1 retro1|6 0
klor|typ=klo|spok2|1 7
ombre|typ=lang monster=tona|hav1 rymd1|11 7
glitter|typ=lang monster=glitter|fest2|4 0
bi|typ=kort monster=rand|blom1|4 1
galax|typ=klo monster=glitter|rymd2|7 6
isnagel|typ=klo spets=1|vinter2|6 0`),
  smink: P(2, 0, `
naturligt|kind=.2|mys1|8 8
frakner|frakne=1|blom1 hav1|9 8
rosa|kind=.6 lapp=1|sot1|8 8
vinge|eye=1 lapp=1|retro2|1 2
hjartkind|kind=0 form=hjarta|sot2|2 8
glitterkind|form=glitter ogon=1|fest2|4 8
katt|form=morrhar|spok1 sot1|1 8
stjarnoga|form=stjarna eye=1|rymd2|6 4
frostlapp|ogon=1 lapp=1 form=snoflinga|vinter2|6 10
sommarfagel|form=vinge ogon=1|blom2 fest1|7 3`),
  vaska: P(1, 0, `
tygkasse|typ=kasse|mys1 jobb1|0 5
handvaska|typ=vaska|kung1 retro1|2 4
ryggsack|typ=rygg|sport1 jobb1|5 9
korg|typ=korg|blom2 mys1|9 2
hink|typ=hink|hav1 sot1|4 6
bok|typ=bok|jobb2 spok1|7 4
paraply|typ=paraply|hav1 mys1|2 0
lykta|typ=lykta|spok2 vinter1|1 4
spira|typ=stav|kung2 rymd1|4 7
ballonger|typ=ballong|fest3|2 6`),
  rygg: P(0, 1, `
fevingar|typ=fe|blom2 sot1|6 8
fladdervingar|typ=fladder|spok3|1 7
slangkappa|typ=mantel|kung1 rymd1|2 1
rosettrygg|typ=rosett|sot2 fest1|8 8
raket|typ=raket|rymd3|10 2
snackskal|typ=skal|hav2|9 3
nyckelvrid|typ=vrid|retro2 jobb1|4 4
fjarilar|typ=fjaril|blom3|3 1`)
};
var X = {
  manmal: { kjol: "nattkjol|langd=.7 vid=.8 flikar=8|spok2 rymd1|7 4|mane", topp: "nattopp|lang=.8 arm=.8 utarm=1 hals=v|spok2 rymd1|7 4", rygg: "malvingar|typ=mal|spok2 blom1|9 4", hatt: "antenner|typ=oron form=antenn|spok1 sot1|9 4" },
  opal: { klanning: "opalklanning|langd=1 vid=.95 arm=.3 puff=.7 hals=hjart slep=.5|hav2 kung1|11 8|fjall", sko: "opalsko|typ=pump klack=.1 glas=1|hav1 kung2|8 11", hatt: "opalkrona|typ=krona hog=1|hav1 kung2|8 11", halsband: "opalkrage|typ=krage|hav1 kung2|8 11", orhange: "opaldroppe|typ=droppe|hav2|8 11", vaska: "opalspira|typ=stav|hav1 kung2|11 8", rygg: "opalvingar|typ=fe|hav2 kung1|11 8", naglar: "opalnagel|typ=lang monster=glitter|hav2|8 11" },
  frost: { jacka: "frostkappa|lang=1.9 krage=1 ludd=1 vid=.45|vinter3|6 0|stjarna", klanning: "frostklanning|langd=.8 vid=.8 arm=1 hals=bat flikar=12|vinter3|0 6", sko: "froststovel|typ=boot skaft=.5 ludd=1 klack=.05|vinter3|0 6", hatt: "frostkrona|typ=krona tagg=1|vinter2 kung1|10 6", halsband: "froststjarna|typ=hange form=stjarna|vinter2|10 6", armband: "frosthandske|typ=handske|vinter2|6 0", vaska: "frostlykta|typ=lykta|vinter2|10 6", rygg: "frostvingar|typ=fe tagg=1|vinter3|6 0" }
};
var PLATS = Object.keys(L);
var tolka = /* @__PURE__ */ __name((plats, r) => {
  const [id, m, s, f, mo] = r, form = {};
  for (const x of m.split(/\s+/)) {
    const [k, v] = x.split("=");
    form[k] = isNaN(+v) ? v : +v;
  }
  const stil = {};
  for (const x of s.split(/\s+/)) stil[x.slice(0, -1)] = +x.slice(-1);
  const [a, b] = f.split(/\s+/).map(Number);
  return { id, plats, form, stil, c1: a, c2: b, monster: mo || "slat" };
}, "tolka");
var ALLA = [];
var AV = {};
var PER = {};
PLATS.forEach((plats, pi) => {
  const { fri, stor, rader } = L[plats], n = rader.length;
  PER[plats] = rader.map((r, i) => {
    const g = tolka(plats, r);
    g.fri = i < fri;
    g.niva = g.fri ? 1 : Math.min(MAXNIVA - 1, Math.max(1, Math.round(1 + (MAXNIVA - 2) * Math.pow((i - fri + pi % 5 * 0.2 + 0.1) / (n - fri), 1.02))));
    g.pris = g.fri ? 0 : prisVid(g.niva, stor ? "stor" : "plagg");
    return g;
  });
});
for (const [koll, o] of Object.entries(X)) for (const [plats, r] of Object.entries(o)) {
  const g = tolka(plats, r.split("|").map((x) => x.trim()));
  g.koll = koll;
  g.niva = 1;
  g.pris = 0;
  PER[plats].push(g);
}
for (const p of PLATS) for (const g of PER[p]) {
  g.nr = ALLA.length;
  ALLA.push(g);
  AV[g.id] = g;
}
var KOLLEKTIONER = Object.fromEntries(STILAR.map((s) => {
  const l = ALLA.filter((g) => !g.koll && g.stil[s] >= 2).sort((a, b) => b.stil[s] - a.stil[s] || a.niva - b.niva), ut = [], sedda = /* @__PURE__ */ new Set();
  for (const g of l) if (!sedda.has(g.plats) && ut.length < 5) {
    sedda.add(g.plats);
    ut.push(g.id);
  }
  return [s, ut];
}));
var KOPKOLL = Object.fromEntries(Object.entries(X).map(([k, o]) => [k, Object.values(o).map((r) => r.split("|")[0].trim())]));

// ../spel/js/teman.js
var TEMAN = `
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
stjarnbilder|rymd2 kung1|1 4 6|28`.trim().split("\n").map((r) => {
  const [id, s, f, n] = r.split("|");
  return { id, stil: Object.fromEntries(s.split(" ").map((x) => [x.slice(0, -1), +x.slice(-1)])), farg: f.split(" ").map(Number), niva: +n };
});
var TEMA = Object.fromEntries(TEMAN.map((t) => [t.id, t]));
var hash = /* @__PURE__ */ __name((n) => {
  n = Math.imul(n ^ n >>> 15, 739982445);
  n = Math.imul(n ^ n >>> 12, 695872825);
  return (n ^ n >>> 15) >>> 0;
}, "hash");
var dagNr = /* @__PURE__ */ __name((t = Date.now()) => {
  const d = new Date(t);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}, "dagNr");
var dagensTema = /* @__PURE__ */ __name((dag = dagNr()) => TEMAN[(dag * 17 + 5) % TEMAN.length], "dagensTema");
var nastaTema = /* @__PURE__ */ __name((niva, senaste = [], slump = Math.random()) => {
  const l = TEMAN.filter((t) => t.niva <= niva && !senaste.includes(t.id));
  return l[Math.floor(slump * l.length)] || TEMAN[hash(slump * 1e6 | 0) % 10];
}, "nastaTema");

// ../spel/js/visning.js
var GRUPP = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 8, 5, 6, 4, 7, 3, 2, 3, 5, 9, 9, 2, 11, 11, 11, 3, 6, 0, 8, 11, 4, 7, 3, 1, 2, 5, 6, 4, 7, 10];
var fargGrupp = /* @__PURE__ */ __name((i) => GRUPP[i] ?? 0, "fargGrupp");
var STORA = { klanning: 3, topp: 1.6, kjol: 1.6, byxa: 1.6, jacka: 1.5, sko: 1, frisyr: 1, hatt: 1, rygg: 1 };
function poang(kladsel, temaId, vrid = "klassisk", partner = null) {
  const t = TEMA[temaId], plagg = Object.entries(kladsel).map(([p, v2]) => [p, ALLA[v2[0]], v2]).filter((x) => x[1]);
  const har = /* @__PURE__ */ __name((p) => !!kladsel[p], "har"), hel = har("klanning") || har("topp") && (har("kjol") || har("byxa"));
  const tillbehor = ["jacka", "strumpa", "hatt", "glasogon", "orhange", "halsband", "armband", "ring", "naglar", "smink", "vaska", "rygg"].filter(har).length;
  const kladd = (hel ? 13 : har("topp") || har("kjol") || har("byxa") ? 5 : 0) + (har("sko") ? 4 : 0) + (har("frisyr") ? 2 : 0) + Math.min(6, tillbehor * 1.2);
  let s = 0, v = 0;
  const grupper = {};
  for (const [p, g, val] of plagg) {
    const w = STORA[p] || 0.6;
    let m = 0;
    for (const k in t.stil) m = Math.max(m, (g.stil[k] || 0) / 3 * [0, 0.6, 0.85, 1][t.stil[k]]);
    s += w * m;
    v += w;
    const c = fargGrupp(val[1]);
    if (!["frisyr", "smink"].includes(p)) grupper[c] = (grupper[c] || 0) + w;
  }
  const stil = v ? 45 * Math.min(1, s / Math.max(v * 0.62, 4.2)) : 0, sum = Object.values(grupper).reduce((a, b) => a + b, 0) || 1;
  const farg = 15 * Math.min(1, t.farg.reduce((a, c) => a + (grupper[c] || 0), 0) / sum / 0.6);
  const antal = Object.values(grupper).filter((x) => x / sum > 0.08).length;
  let helhet = plagg.length < 3 ? 2 : antal <= 1 ? 9 : antal <= 3 ? 15 : antal === 4 ? 11 : 6, extra = 0;
  if (vrid === "tvafarger") extra = antal <= 2 ? 5 : -12;
  if (vrid === "duo" && partner) {
    let lika = 0;
    for (const [p, g, val] of plagg) {
      const o = partner[p];
      if (o) lika += (o[0] === g.nr ? 1.5 : 0) + (fargGrupp(o[1]) === fargGrupp(val[1]) ? 1 : 0);
    }
    extra = Math.min(12, lika * 1.6) - 6;
  }
  const summa = Math.max(3, Math.min(100, kladd + stil + farg + helhet + extra));
  return { summa, kladd, stil, farg, helhet, extra, hel, antal };
}
__name(poang, "poang");
var knapparAv = /* @__PURE__ */ __name((p, smak = 0) => Math.max(1, Math.min(5, Math.round(p / 19 + smak))), "knapparAv");
var slumpFro = /* @__PURE__ */ __name((fro) => {
  let a = fro >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}, "slumpFro");
function husdockaKlar(temaId, smak, slump, niva = 10) {
  const t = TEMA[temaId], ut = {}, bast = /* @__PURE__ */ __name((p, w) => {
    const l = PER[p].filter((g) => !g.koll && g.niva <= niva + 6);
    const x = l.map((g) => {
      let m = 0;
      for (const k in t.stil) m += (g.stil[k] || 0) * t.stil[k];
      return [m * smak + slump() * 3 * (1.25 - smak), g];
    }).sort((a2, b2) => b2[0] - a2[0])[0];
    return x && slump() < w ? x[1] : null;
  }, "bast");
  const f = /* @__PURE__ */ __name(() => slump() < 0.35 + smak * 0.6 ? t.farg[Math.floor(slump() * t.farg.length)] : Math.floor(slump() * 12), "f"), a = f();
  let b = f();
  for (let i = 0; i < 4 && b === a; i++) b = f();
  const ta = /* @__PURE__ */ __name((p, w) => {
    const g = bast(p, w);
    if (g) ut[p] = [g.nr, p === "frisyr" ? [1, 9, 3, 2, 4, 8, 7][Math.floor(slump() * 7)] : slump() < 0.7 ? a : b, slump() < 0.7 ? b : a, g.monster === "slat" && slump() < 0.25 ? "prick" : g.monster];
  }, "ta");
  if (slump() < 0.5) ta("klanning", 1);
  else {
    ta("topp", 1);
    ta(slump() < 0.55 ? "kjol" : "byxa", 1);
  }
  for (const [p, w] of [["sko", 0.97], ["frisyr", 1], ["strumpa", 0.5], ["jacka", 0.3], ["hatt", 0.55], ["glasogon", 0.2], ["orhange", 0.4], ["halsband", 0.45], ["armband", 0.3], ["ring", 0.3], ["naglar", 0.4], ["smink", 0.5], ["vaska", 0.4], ["rygg", 0.2]]) ta(p, p === "frisyr" || p === "sko" ? 1 : w * (0.6 + smak * 0.5));
  if (ut.sko) ut.sko[2] = b;
  return ut;
}
__name(husdockaKlar, "husdockaKlar");
var HUSDOCKOR = ["Tilda", "Mimmi", "Otto", "Vera", "Nils", "Pim", "Dagny", "Sixten", "Lova", "Bosse", "Ester", "Folke"];
var RUMSRUNDA = ["kladkammaren", "kallaren", "salongen", "skrinet", "vinden"];
var Visning = class {
  static {
    __name(this, "Visning");
  }
  // deltagare: [{id, namn, utseende, hus?, niva}]. tid i ms.
  constructor({ tema, vrid = "klassisk", deltagare = [], nu = Date.now(), fro = Math.random() * 1e9, scen = "koksbordet", forsta = false, hus = true, niva = 1 }) {
    Object.assign(this, { tema, vrid, scen, forsta, niva, slump: slumpFro(fro), fas: "tema", slutar: nu + TID.tema * 1e3, tur: -1, d: [], roster: {}, handelser: [] });
    for (const x of deltagare) this.in(x);
    if (hus) this.fyll();
    if (vrid === "duo") this.d.forEach((x, i) => {
      x.par = this.d[i ^ 1]?.id;
    });
  }
  in(x) {
    if (this.d.length >= PLATSER) return false;
    this.d.push({ kladsel: {}, klar: false, ...x });
    return true;
  }
  fyll() {
    const upptagna = new Set(this.d.map((x) => x.namn));
    let i = Math.floor(this.slump() * HUSDOCKOR.length);
    while (this.d.length < PLATSER) {
      const namn = HUSDOCKOR[i++ % HUSDOCKOR.length];
      if (upptagna.has(namn)) continue;
      const smak = (this.forsta ? 0.1 : 0.22) + this.slump() * (this.forsta ? 0.3 : 0.3 + Math.min(0.32, this.niva * 9e-3));
      this.d.push({ id: "h" + this.d.length + namn, namn, hus: true, smak, utseende: { hud: Math.floor(this.slump() * 10), ansikte: Math.floor(this.slump() * 6), kropp: Math.floor(this.slump() * 3) }, kladsel: {}, mal: null, klar: false, rum: RUMSRUNDA[this.d.length % 5] });
    }
  }
  ut(id) {
    const i = this.d.findIndex((x) => x.id === id);
    if (i < 0) return;
    if (this.fas === "tema" || this.fas === "kla") this.d.splice(i, 1);
    else this.d[i].borta = true;
  }
  hitta(id) {
    return this.d.find((x) => x.id === id);
  }
  kladd(id, kladsel) {
    const x = this.hitta(id);
    if (x && (this.fas === "kla" || this.fas === "tema")) x.kladsel = kladsel;
  }
  klar(id, v = true) {
    const x = this.hitta(id);
    if (x) x.klar = v;
  }
  rosta(fran, till, n) {
    if (fran === till || !this.hitta(fran) || this.fas !== "catwalk") return false;
    const x = this.d[this.tur];
    if (!x || x.id !== till) return false;
    (this.roster[till] ||= {})[fran] = Math.max(1, Math.min(5, n | 0));
    return true;
  }
  klatid() {
    return (this.forsta ? TID.forsta : this.vrid === "blixt" ? TID.kla * 0.5 : TID.kla) * 1e3;
  }
  steg(nu) {
    if (this.fas === "kla") {
      const kvar = (this.slutar - nu) / this.klatid();
      for (const x of this.d) if (x.hus) {
        x.mal ||= husdockaKlar(this.tema, x.smak, this.slump, this.niva);
        const l = PLATS.filter((p) => x.mal[p]), n = Math.min(l.length, Math.floor((1 - kvar) * 1.25 * l.length));
        if (Object.keys(x.kladsel).length < n) {
          x.kladsel = Object.fromEntries(l.slice(0, n).map((p) => [p, x.mal[p]]));
          x.rum = RUMSRUNDA[Math.floor(this.slump() * 5)];
          this.handelser.push(["kladd", x.id]);
        }
      }
      if (this.vrid === "byte" && !this.bytt && kvar < 0.5) {
        this.bytt = true;
        const l = this.d.map((x) => x.kladsel);
        this.d.forEach((x, i) => {
          x.kladsel = l[(i + 1) % l.length];
          if (x.hus) x.mal = { ...x.mal, ...Object.fromEntries(Object.entries(x.kladsel).slice(0, 4)) };
        });
        this.handelser.push(["bytt"]);
      }
      const m = this.d.filter((x) => !x.hus);
      if (m.length && m.every((x) => x.klar) && this.slutar - nu > TID.klaraVanta * 1e3) this.slutar = nu + TID.klaraVanta * 1e3;
    }
    if (nu < this.slutar) return false;
    if (this.fas === "tema") {
      this.fas = "kla";
      this.slutar = nu + this.klatid();
    } else if (this.fas === "kla") {
      for (const x of this.d) if (x.hus) x.kladsel = x.mal || husdockaKlar(this.tema, x.smak, this.slump, this.niva);
      this.d.sort(() => this.slump() - 0.5);
      if (this.forsta) {
        const i = this.d.findIndex((x) => !x.hus);
        this.d.splice(1, 0, ...this.d.splice(i, 1));
      }
      this.fas = "catwalk";
      this.tur = 0;
      this.slutar = nu + TID.catwalk * 1e3;
    } else if (this.fas === "catwalk") {
      this.husroster(this.d[this.tur]);
      if (++this.tur >= this.d.length) {
        this.fas = "resultat";
        this.slutar = nu + TID.resultat * 1e3;
        this.res = this.rakna();
      } else this.slutar = nu + TID.catwalk * 1e3;
    } else if (this.fas === "resultat") this.fas = "slut";
    return true;
  }
  husroster(x) {
    const p = this.poangFor(x).summa;
    for (const h of this.d) if (h.hus && h !== x) (this.roster[x.id] ||= {})[h.id] = knapparAv(p, (this.slump() - 0.5) * 1.3 + (this.forsta && !x.hus ? 0.5 : 0));
  }
  poangFor(x) {
    return poang(x.kladsel, this.tema, this.vrid, x.par ? this.hitta(x.par)?.kladsel : null);
  }
  rakna() {
    const l = this.d.map((x) => {
      const r = Object.values(this.roster[x.id] || {}), sn = r.length ? r.reduce((a, b) => a + b, 0) / r.length : 1;
      return { id: x.id, namn: x.namn, hus: !!x.hus, knappar: Math.round(sn * (this.d.length - 1)), snitt: sn, poang: this.poangFor(x).summa };
    });
    if (this.vrid === "duo") for (const y of l) {
      const p = l.find((z) => z.id === this.hitta(y.id).par);
      y.lag = p ? (y.snitt + p.snitt) / 2 : y.snitt;
    }
    l.sort((a, b) => (b.lag ?? b.snitt) - (a.lag ?? a.snitt) || b.poang - a.poang);
    return l.map((x, i) => ({ ...x, plats: this.vrid === "duo" ? i >> 1 : i }));
  }
};

// src/rum.js
var MON = new Set(MONSTER.map((m) => m[0]));
var POS = new Set(POSER.map((p) => p[0]));
var SC = new Set(Object.keys(SCENER).length && !Array.isArray(SCENER) ? Object.keys(SCENER) : SCENER.map((s) => Array.isArray(s) ? s[0] : s.id));
var VANTA = 5e3;
var PAUS = 9e3;
var VRID = /* @__PURE__ */ new Set(["klassisk", "dagens", "tvafarger", "byte", "blixt", "duo", "hemligt"]);
var vridRen = /* @__PURE__ */ __name((v) => VRID.has(v) ? v : "klassisk", "vridRen");
function rensaKladsel(k) {
  const o = {};
  if (!k || typeof k !== "object") return o;
  for (const p of PLATS) {
    const v = k[p];
    if (!Array.isArray(v)) continue;
    const g = Number.isInteger(v[0]) && ALLA[v[0]], f = /* @__PURE__ */ __name((x) => Number.isInteger(x) && x >= 0 && x < 42 ? x : 0, "f");
    if (g && g.plats === p) o[p] = [g.nr, f(v[1]), f(v[2]), MON.has(v[3]) ? v[3] : g.monster];
  }
  if (o.klanning) {
    delete o.topp;
    delete o.kjol;
    delete o.byxa;
  }
  if (o.kjol) delete o.byxa;
  return o;
}
__name(rensaKladsel, "rensaKladsel");
var Rum = class {
  static {
    __name(this, "Rum");
  }
  constructor(ctx, env, hub) {
    this.ctx = ctx;
    this.env = env;
    this.hub = hub;
    this.takt = /* @__PURE__ */ new Map();
    ctx.blockConcurrencyWhile(async () => {
      const s = await ctx.storage.get("v");
      if (s) this.las(s);
    });
  }
  // --- läget
  las(s) {
    this.m = s.m;
    if (!s.V) {
      this.V = null;
      return;
    }
    const V = this.V = new Visning({ tema: s.V.tema, vrid: s.V.vrid, hus: false, fro: Math.random() * 1e9 });
    Object.assign(V, s.V);
    V.handelser = [];
    for (const w of this.alla()) {
      const x = V.hitta(w.a.du);
      if (!x || x.hus) continue;
      if (V.fas === "tema" || V.fas === "kla") {
        x.kladsel = w.a.k || {};
        x.klar = !!w.a.klar;
      }
      if (w.a.r && V.fas === "catwalk" && w.a.r[0] === V.tur) V.rosta(w.a.du, V.d[V.tur].id, w.a.r[1]);
    }
  }
  async spara() {
    const { m, V } = this;
    await this.ctx.storage.put("v", { m, V: V && { tema: V.tema, vrid: V.vrid, scen: V.scen, niva: V.niva, forsta: false, fas: V.fas, slutar: V.slutar, tur: V.tur, d: V.d, roster: V.roster, res: V.res, bytt: V.bytt } });
  }
  async vack(nu = Date.now()) {
    const V = this.V;
    let t = V ? V.slutar : this.m?.start || 0;
    if (V?.fas === "kla") t = Math.min(t, nu + 4e3, V.vrid === "byte" && !V.bytt ? V.slutar - V.klatid() / 2 + 20 : t);
    if (t) await this.ctx.storage.setAlarm(Math.max(nu + 30, t));
  }
  alla() {
    return this.ctx.getWebSockets().map((w) => ({ w, a: w.deserializeAttachment() })).filter((x) => x.a && !x.a.borta && x.w.readyState === 1).sort((p, q) => p.a.ord - q.a.ord);
  }
  satt(x, o) {
    Object.assign(x.a, o);
    x.w.serializeAttachment(x.a);
  }
  till(x, o) {
    try {
      x.w.send(typeof o === "string" ? o : JSON.stringify(o));
    } catch {
    }
  }
  ut(o, utom) {
    const s = JSON.stringify(o);
    for (const x of this.alla()) if (x.a.du !== utom) this.till(x, s);
  }
  agare(l = this.alla()) {
    return (l.find((x) => x.a.kod && x.a.kod === this.m?.kod) || l[0])?.a.du;
  }
  // det alla får se om deltagarna (aldrig installationens id eller kompiskod)
  dela() {
    if (!this.V) return this.alla().map(({ a }) => ({ id: a.du, namn: a.namn, niva: a.niva, utseende: a.u, kladsel: a.k || {} }));
    return this.V.d.map((x) => ({ id: x.id, namn: x.namn, niva: x.niva, utseende: x.utseende, kladsel: x.kladsel, hus: !!x.hus, klar: !!x.klar, par: x.par, rum: x.rum }));
  }
  fas(med = true) {
    const V = this.V;
    return { t: "s", fas: V.fas, kvar: Math.max(0, V.slutar - Date.now()), klatid: V.klatid(), tema: V.tema, vrid: V.vrid, scen: V.scen, tur: V.tur, nr: this.m.nr, ...med ? { d: this.dela() } : {}, ...V.res ? { res: V.res } : {} };
  }
  // --- någon kommer
  async fetch(req) {
    const q = new URL(req.url).searchParams, id = q.get("id"), kod = q.get("kod") || "", nu = Date.now();
    for (const x of this.alla()) if (x.a.id === id) {
      this.satt(x, { borta: 1 });
      try {
        x.w.close(1e3, "ny");
      } catch {
      }
      await this.gick(x.a);
    }
    const l = this.alla();
    this.m ||= { kod: q.get("rum"), snabb: q.get("snabb") === "1", vrid: vridRen(q.get("vrid")), nr: 0, start: 0 };
    if (!l.length && !this.V) {
      this.m.vrid = vridRen(q.get("vrid"));
      this.m.snabb = q.get("snabb") === "1";
      this.m.kod = q.get("rum");
    }
    if (l.length >= PLATSER) return fel("full");
    const p = new WebSocketPair();
    this.ctx.acceptWebSocket(p[1]);
    const du = "p" + crypto.randomUUID().slice(0, 8), u = String(q.get("u")).split(".").map(Number);
    const a = { id, kod, du, namn: q.get("namn"), niva: +q.get("niva") || 1, u: { hud: u[0] % 10 || 0, ansikte: u[1] % 6 || 0, kropp: u[2] % 3 || 0 }, ord: 1 + Math.max(0, ...l.map((x) => x.a.ord)), k: {}, klar: 0, akt: nu };
    p[1].serializeAttachment(a);
    const V = this.V;
    if (V && (V.fas === "tema" || V.fas === "kla")) {
      const i = V.d.findIndex((x) => x.hus);
      if (i >= 0) this.byt(i, a);
    }
    this.till({ w: p[1] }, { t: "in", du, rum: this.m.snabb ? null : this.m.kod, agare: this.agare(), lobby: !this.V && !this.m.snabb, fas: null, d: this.dela() });
    if (this.V) this.till({ w: p[1] }, this.fas());
    this.ut({ t: "d", d: this.dela(), agare: this.agare() }, du);
    if (this.m.snabb && !this.V) {
      if (!this.m.start) {
        this.m.start = nu + VANTA;
        await this.spara();
      }
      if (this.alla().length >= PLATSER) this.m.start = nu;
      await this.vack(nu);
    } else await this.spara();
    if (!this.m.snabb) await this.oppet(true);
    return new Response(null, { status: 101, webSocket: p[0] });
  }
  // en spelare tar en husdockas plats, eller tvärtom
  byt(i, a) {
    const V = this.V, g = V.d[i];
    V.d[i] = { id: a.du, namn: a.namn, niva: a.niva, utseende: a.u, kladsel: {}, klar: false, par: g.par };
    for (const x of V.d) if (x.par === g.id) x.par = a.du;
    if (V.roster[g.id]) delete V.roster[g.id];
  }
  async oppet(v) {
    try {
      await this.hub().rumLage(this.m.kod, v);
    } catch {
    }
  }
  // --- visningen
  async nyVisning(vrid = this.m.vrid, scen) {
    const l = this.alla();
    if (!l.length) return;
    const nu = Date.now(), niva = Math.round(l.reduce((s, x) => s + x.a.niva, 0) / l.length);
    this.m.vrid = vridRen(vrid);
    this.m.nr++;
    this.m.start = 0;
    if (SC.has(scen)) this.m.scen = scen;
    this.m.teman ||= [];
    const sista = this.m.vrid === "dagens" && this.m.nr > 1 ? "klassisk" : this.m.vrid, tema = (sista === "dagens" ? dagensTema() : nastaTema(niva, this.m.teman)).id;
    this.m.teman = [tema, ...this.m.teman].slice(0, 8);
    const alt = [...SC];
    for (const x of l) this.satt(x, { k: {}, klar: 0, r: null });
    this.V = new Visning({ tema, vrid: sista, scen: this.m.snabb ? alt[Math.floor(Math.random() * Math.min(alt.length, 2 + (niva >> 2)))] : this.m.scen || "koksbordet", niva, nu, deltagare: l.map(({ a }) => ({ id: a.du, namn: a.namn, niva: a.niva, utseende: a.u })) });
    this.ut(this.fas());
    await this.spara();
    await this.vack(nu);
    if (this.m.snabb) try {
      await this.hub().snabbLage(this.m.kod, this.m.vrid, l.length < PLATSER ? nu + TID.tema * 1e3 + this.V.klatid() * 0.3 : 0, l.length);
    } catch {
    }
  }
  async larm() {
    const nu = Date.now(), l = this.alla(), V = this.V;
    if (!l.length) {
      await this.tom();
      return;
    }
    if (!V) {
      if (this.m?.snabb && this.m.start && nu >= this.m.start - 40) {
        if (l.length < 2) {
          for (const x of l) {
            this.till(x, { t: "ensam" });
            this.satt(x, { borta: 1 });
            try {
              x.w.close(1e3);
            } catch {
            }
          }
          await this.tom();
        } else await this.nyVisning();
      } else if (this.m?.start) await this.vack(nu);
      return;
    }
    if (V.fas === "slut") {
      if (nu < V.slutar) {
        await this.vack(nu);
        return;
      }
      for (const x of l) if (nu - x.a.akt > 26e4) {
        this.satt(x, { borta: 1 });
        try {
          x.w.close(1e3, "vilar");
        } catch {
        }
      }
      const kvar = this.alla();
      if (kvar.length < (this.m.snabb ? 2 : 1)) {
        for (const x of kvar) {
          this.till(x, { t: "ensam" });
          this.satt(x, { borta: 1 });
          try {
            x.w.close(1e3);
          } catch {
          }
        }
        await this.tom();
      } else await this.nyVisning();
      return;
    }
    await this.driv(nu);
  }
  async driv(nu = Date.now()) {
    const V = this.V, slutar = V.slutar;
    let bytt = false;
    for (let i = 0; i < 3 && V.steg(nu + 25); i++) bytt = true;
    for (const [h, id] of V.handelser.splice(0)) {
      if (h === "kladd") {
        const x = V.hitta(id);
        this.ut({ t: "k", id, k: x.kladsel, rum: x.rum });
      }
      if (h === "bytt") for (const x of V.d) {
        this.ut({ t: "k", id: x.id, k: x.kladsel, bytt: 1 });
        const w = this.alla().find((q) => q.a.du === x.id);
        if (w) this.satt(w, { k: x.kladsel });
      }
    }
    if (bytt) {
      if (V.fas === "slut") V.slutar = nu + PAUS;
      this.ut(this.fas(V.fas !== "catwalk" || V.tur === 0));
      await this.spara();
    } else if (V.slutar !== slutar) {
      this.ut({ t: "tid", kvar: V.slutar - nu });
      await this.spara();
    }
    await this.vack(nu);
  }
  async meddelande(w, s) {
    if (typeof s !== "string" || s.length > 2500) return;
    const x = this.alla().find((q) => q.w === w);
    if (!x) return;
    const nu = Date.now(), t = this.takt.get(x.a.du) || [nu, 0];
    if (nu - t[0] > 1e3) {
      t[0] = nu;
      t[1] = 0;
    }
    this.takt.set(x.a.du, t);
    if (++t[1] > 25) return;
    let d;
    try {
      d = JSON.parse(s);
    } catch {
      return;
    }
    const V = this.V, du = x.a.du;
    if (!d || typeof d !== "object") return;
    if (nu - x.a.akt > 2e4) this.satt(x, { akt: nu });
    if (d.t === "l") {
      if (Array.isArray(d.p) && d.p.length === 3 && d.p.every((v) => Number.isFinite(v) && Math.abs(v) < 20) && (!V || V.fas === "tema" || V.fas === "kla")) this.ut({ t: "l", id: du, p: d.p }, du);
      return;
    }
    if (d.t === "k") {
      if (V && V.fas !== "tema" && V.fas !== "kla") return;
      const k = rensaKladsel(d.k);
      this.satt(x, { k });
      V?.kladd(du, k);
      this.ut({ t: "k", id: du, k }, du);
      return;
    }
    if (d.t === "g") {
      if (POS.has(d.g)) this.ut({ t: "g", id: du, g: d.g }, du);
      return;
    }
    if (!V) {
      if (d.t === "start" && !this.m.snabb && this.agare() === du) await this.nyVisning(d.vrid, d.scen);
      return;
    }
    if (d.t === "klar") {
      if (V.fas !== "kla") return;
      V.klar(du, !!d.v);
      this.satt(x, { klar: d.v ? 1 : 0 });
      this.ut({ t: "klar", id: du, v: !!d.v }, du);
      await this.driv(nu);
      return;
    }
    if (d.t === "r") {
      const m = V.d[V.tur], n = Math.max(1, Math.min(5, d.n | 0));
      if (V.fas === "catwalk" && m && V.rosta(du, m.id, n)) {
        this.satt(x, { r: [V.tur, n] });
        this.ut({ t: "r", id: du, n }, du);
      }
      return;
    }
    if (d.t === "p") {
      if (V.fas === "catwalk" && V.d[V.tur]?.id === du && POS.has(d.p)) this.ut({ t: "p", id: du, p: d.p }, du);
    }
  }
  // --- någon går. Dockan står kvar som husdocka så att visningen fortsätter för de andra.
  async gick(a) {
    this.takt.delete(a.du);
    const l = this.alla(), V = this.V;
    if (!l.length) {
      await this.tom();
      return;
    }
    if (V) {
      const x = V.hitta(a.du);
      if (x) {
        x.hus = true;
        x.klar = true;
        x.smak = 0.4;
        const har = Object.keys(x.kladsel).length;
        x.mal = har > 3 ? x.kladsel : { ...husdockaKlar(V.tema, 0.4, V.slump, V.niva), ...x.kladsel };
        if (V.fas !== "tema" && V.fas !== "kla") x.mal = x.kladsel;
      }
      await this.spara();
    }
    this.ut({ t: "d", d: this.dela(), agare: this.agare(l) });
    if (V?.fas === "kla") await this.driv();
  }
  async tom() {
    const m = this.m;
    this.V = null;
    this.m = null;
    await this.ctx.storage.deleteAlarm();
    await this.ctx.storage.deleteAll();
    if (m) try {
      if (m.snabb) await this.hub().snabbLage(m.kod, m.vrid, 0, 0);
      else await this.hub().rumLage(m.kod, false);
    } catch {
    }
  }
  async stangd(w, kod) {
    const a = w.deserializeAttachment();
    try {
      w.close(kod === 1005 || kod === 1006 ? 1e3 : kod);
    } catch {
    }
    if (!a || a.borta) return;
    w.serializeAttachment({ ...a, borta: 1 });
    await this.gick(a);
  }
};
var fel = /* @__PURE__ */ __name((f) => {
  const p = new WebSocketPair();
  p[1].accept();
  p[1].send(JSON.stringify({ t: "fel", fel: f }));
  p[1].close(1e3, f);
  return new Response(null, { status: 101, webSocket: p[0] });
}, "fel");

// src/texter.js
var SPRAK = ["en", "sv", "de", "fr", "es", "it", "pt", "nl", "da", "nb", "fi", "pl", "tr", "id", "ms"];
var TITEL = "Dollhouse Runway";
var T = {
  rum: {
    en: "{n} has opened a room in the dollhouse. Come and walk the runway!",
    sv: "{n} har \xF6ppnat ett rum i dockhuset. Kom och g\xE5 p\xE5 catwalken!",
    de: "{n} hat ein Zimmer im Puppenhaus ge\xF6ffnet. Komm auf den Laufsteg!",
    fr: "{n} a ouvert une pi\xE8ce dans la maison de poup\xE9e. Viens d\xE9filer !",
    es: "{n} ha abierto una sala en la casa de mu\xF1ecas. \xA1Ven a desfilar!",
    it: "{n} ha aperto una stanza nella casa delle bambole. Vieni a sfilare!",
    pt: "{n} abriu uma sala na casa de bonecas. Venha desfilar!",
    nl: "{n} heeft een kamer geopend in het poppenhuis. Kom de catwalk op!",
    da: "{n} har \xE5bnet et rum i dukkehuset. Kom og g\xE5 p\xE5 catwalken!",
    nb: "{n} har \xE5pnet et rom i dukkehuset. Kom og g\xE5 p\xE5 catwalken!",
    fi: "{n} avasi huoneen nukkekodissa. Tule catwalkille!",
    pl: "Pok\xF3j w domku dla lalek ju\u017C otwarty. {n} czeka na wybiegu!",
    tr: "{n} bebek evinde bir oda a\xE7t\u0131. Gel, podyuma \xE7\u0131k!",
    id: "{n} membuka ruangan di rumah boneka. Ayo naik ke catwalk!",
    ms: "{n} membuka bilik di rumah anak patung. Jom ke pentas peragaan!"
  },
  van: {
    en: "{n} added you as a friend. Dress up together!",
    sv: "{n} har lagt till dig som kompis. Kl\xE4 er tillsammans!",
    de: "{n} hat dich als Freund hinzugef\xFCgt. Zieht euch zusammen an!",
    fr: "{n} t\u2019a ajout\xE9 \xE0 ses amis. Habillez-vous ensemble !",
    es: "{n} te ha a\xF1adido a sus amistades. \xA1Vest\xEDos juntos!",
    it: "{n} ti ha aggiunto agli amici. Vestitevi insieme!",
    pt: "{n} adicionou voc\xEA aos amigos. Vistam-se juntos!",
    nl: "{n} heeft je als vriend toegevoegd. Kleed je samen aan!",
    da: "{n} har tilf\xF8jet dig som ven. Kl\xE6d jer p\xE5 sammen!",
    nb: "{n} har lagt deg til som venn. Kle dere sammen!",
    fi: "{n} lis\xE4si sinut kaveriksi. Pukeutukaa yhdess\xE4!",
    pl: "{n} ma ci\u0119 na li\u015Bcie znajomych. Przebierajcie si\u0119 razem!",
    tr: "{n} seni arkada\u015F olarak ekledi. Birlikte giyinin!",
    id: "{n} menambahkanmu sebagai teman. Berdandanlah bersama!",
    ms: "{n} menambah anda sebagai kawan. Bergaya bersama-sama!"
  },
  tillbaka: {
    en: "The mice have sewn on new buttons. There is a new theme tonight.",
    sv: "M\xF6ssen har sytt i nya knappar. I kv\xE4ll \xE4r det ett nytt tema.",
    de: "Die M\xE4use haben neue Kn\xF6pfe angen\xE4ht. Heute Abend gibt es ein neues Motto.",
    fr: "Les souris ont cousu de nouveaux boutons. Un nouveau th\xE8me t\u2019attend ce soir.",
    es: "Los ratones han cosido botones nuevos. Esta noche hay un tema nuevo.",
    it: "I topolini hanno cucito nuovi bottoni. Stasera c\u2019\xE8 un nuovo tema.",
    pt: "Os ratinhos costuraram bot\xF5es novos. Hoje \xE0 noite tem um tema novo.",
    nl: "De muizen hebben nieuwe knopen aangenaaid. Vanavond is er een nieuw thema.",
    da: "Musene har syet nye knapper i. I aften er der et nyt tema.",
    nb: "Musene har sydd i nye knapper. I kveld er det et nytt tema.",
    fi: "Hiiret ompelivat uusia nappeja. T\xE4n\xE4 iltana on uusi teema.",
    pl: "Myszy przyszy\u0142y nowe guziki. Dzi\u015B wieczorem czeka nowy temat.",
    tr: "Fareler yeni d\xFC\u011Fmeler dikti. Bu ak\u015Fam yeni bir tema var.",
    id: "Para tikus sudah menjahit kancing baru. Malam ini ada tema baru.",
    ms: "Tikus-tikus telah menjahit butang baharu. Malam ini ada tema baharu."
  }
};
var text = /* @__PURE__ */ __name((typ, sprak, namn = "") => (T[typ][sprak] || T[typ].en).replace("{n}", namn), "text");

// ../spel/js/namn.js
var EFTER = ["Velvet", "Tulle", "Tweed", "Satin", "Denim", "Paisley", "Chiffon", "Flannel", "Gingham", "Organza", "Corduroy", "Taffeta", "Merino", "Brocade", "Muslin", "Cotton"];
var FORN = [...HUSDOCKOR, "Ottilia", "Juni", "Hugo", "Minna", "Alva", "Theo", "Isolde", "Bruno", "Nelly", "Viggo", "Saga", "Milo"];
var namnFor = /* @__PURE__ */ __name((n) => `${FORN[Math.abs(n * 7 + 3) % FORN.length]} ${EFTER[Math.abs(n * 5 + (n >> 3)) % EFTER.length]}`, "namnFor");
var giltigtNamn = /* @__PURE__ */ __name((s) => {
  const [a, b, c] = String(s || "").split(" ");
  return FORN.includes(a) && EFTER.includes(b) && !c;
}, "giltigtNamn");

// src/index.js
var APP_ID = "6851697766";
var APPSTORE = `https://apps.apple.com/app/id${APP_ID}`;
var TILLATNA = /* @__PURE__ */ new Set(["capacitor://localhost", "https://dollhouserunway.8bitcat.io"]);
var LOKALT = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
function cors(req) {
  const o = req.headers.get("origin") || "", h = { "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "content-type", "access-control-max-age": "86400", vary: "origin" };
  if (TILLATNA.has(o) || LOKALT.test(o)) h["access-control-allow-origin"] = o;
  return h;
}
__name(cors, "cors");
var ID_RE = /^[0-9A-Za-z-]{16,64}$/;
var KOD_RE = /^[0-9]{6}$/;
var TOKEN_RE = /^[0-9a-f]{64,200}$/i;
var MIN = 6e4;
var H = 36e5;
var DAG = 24 * H;
var SEDD = 2 * MIN;
var MAX_VANNER = 30;
var INNE = 5 * MIN;
var TB = [3 * DAG, 7 * DAG, 14 * DAG];
var GLOM = 180 * DAG;
var PER_VARV = 40;
var sprakRen = /* @__PURE__ */ __name((v) => {
  const s = String(v ?? "").toLowerCase().replace("_", "-").split("-")[0];
  return s === "no" || s === "nn" ? "nb" : s === "in" ? "id" : SPRAK.includes(s) ? s : "en";
}, "sprakRen");
var heltal = /* @__PURE__ */ __name((v, min, max) => Math.max(min, Math.min(max, Math.round(+v || 0))), "heltal");
var namnRen = /* @__PURE__ */ __name((n, id) => giltigtNamn(n) ? n : namnFor([...String(id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9999, 7)), "namnRen");
function tzRen(v) {
  if (typeof v === "number" && Number.isFinite(v)) return String(heltal(v, -840, 720));
  const s = String(v ?? "");
  if (s.length <= 40 && /^[A-Za-z_]+(\/[A-Za-z0-9_+\-]+){0,2}$/.test(s)) {
    try {
      new Intl.DateTimeFormat("en-CA", { timeZone: s });
      return s;
    } catch {
    }
  }
  return "0";
}
__name(tzRen, "tzRen");
function lokal(nu, tz) {
  if (!/^-?\d+$/.test(tz || "")) {
    try {
      const p = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date(nu));
      const g = /* @__PURE__ */ __name((t) => p.find((x) => x.type === t).value, "g");
      return { h: +g("hour") % 24, dag: `${g("year")}-${g("month")}-${g("day")}` };
    } catch {
      tz = "0";
    }
  }
  const d = new Date(nu - +tz * 6e4);
  return { h: d.getUTCHours(), dag: d.toISOString().slice(0, 10) };
}
__name(lokal, "lokal");
var TYST_FRAN = 21;
var TYST_TILL = 8;
var tystH = /* @__PURE__ */ __name((h) => h < TYST_TILL || h >= TYST_FRAN, "tystH");
var tyst = /* @__PURE__ */ __name((nu, tz) => tystH(lokal(nu, tz).h), "tyst");
var jwt = null;
var jwtT = 0;
var b64u = /* @__PURE__ */ __name((buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""), "b64u");
async function apnsJwt(env) {
  const s = Math.floor(Date.now() / 1e3);
  if (jwt && s - jwtT < 50 * 60) return jwt;
  const pem = String(env.APNS_KEY || "").replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const enc = /* @__PURE__ */ __name((o) => b64u(new TextEncoder().encode(JSON.stringify(o))), "enc");
  const h = enc({ alg: "ES256", kid: env.APNS_KEY_ID }), k = enc({ iss: env.TEAM_ID, iat: s });
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(`${h}.${k}`));
  jwt = `${h}.${k}.${b64u(sig)}`;
  jwtT = s;
  return jwt;
}
__name(apnsJwt, "apnsJwt");
async function skickaPush(env, token, body, typ, extra = {}) {
  if (!env.APNS_KEY) return { status: 0, reason: "ingen APNS_KEY" };
  try {
    const r = await fetch(`https://api.push.apple.com/3/device/${token}`, { method: "POST", headers: { authorization: `bearer ${await apnsJwt(env)}`, "apns-topic": env.TOPIC, "apns-push-type": "alert", "apns-priority": "5", "apns-expiration": String(Math.floor(Date.now() / 1e3) + (typ === "rum" ? 1800 : 21600)), "apns-collapse-id": typ, "content-type": "application/json" }, body: JSON.stringify({ aps: { alert: { title: TITEL, body }, sound: "default" }, typ, ...extra }) });
    if (r.status === 200) return { status: 200 };
    const f = await r.json().catch(() => ({}));
    return { status: r.status, reason: f.reason || "" };
  } catch (e) {
    return { status: 0, reason: String(e) };
  }
}
__name(skickaPush, "skickaPush");
var borta = /* @__PURE__ */ __name((r) => r.status === 410 || /BadDeviceToken|DeviceTokenNotForTopic|Unregistered/.test(r.reason || ""), "borta");
var hubOf = /* @__PURE__ */ __name((env) => env.HUB.get(env.HUB.idFromName("hub")), "hubOf");
async function pushAlla(env, lista, typ, namn, extra, hub = hubOf(env)) {
  const res = await Promise.all(lista.map((p) => skickaPush(env, p.token, text(typ, p.sprak, namn), typ, extra))), bort = lista.filter((p, i) => borta(res[i])).map((p) => p.token);
  if (bort.length) await hub.glomToken(bort);
  return res;
}
__name(pushAlla, "pushAlla");
var landning = /* @__PURE__ */ __name((kod, rum) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="apple-itunes-app" content="app-id=${APP_ID}"><meta name="robots" content="noindex"><title>Dollhouse Runway</title>
<style>html,body{height:100%;margin:0}body{background:#2b2140;color:#4a2a3a;font:600 18px/1.45 ui-rounded,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;text-align:center}main{padding:30px 24px;max-width:330px;background:#fff6e6;border-radius:24px;margin:16px;outline:2px dashed #dcb98a;outline-offset:-10px}h1{font-size:28px;line-height:1.1;margin:0 0 10px}p{margin:0 0 18px}.kod{font:800 38px/1 ui-rounded,system-ui,sans-serif;letter-spacing:6px;color:#b03052;margin:0 0 24px}a{display:block;background:#b03052;color:#fff;text-decoration:none;padding:16px 20px;border-radius:16px}</style></head><body><main><h1>Dollhouse Runway</h1><p>${rum ? "A friend is waiting in the dollhouse. Open the game, tap Friends and type this room code:" : "A friend wants to dress up with you. Open the game, tap Friends and add this code:"}</p><div class="kod">${kod}</div><a href="${APPSTORE}">Get the game on the App Store</a></main></body></html>`, "landning");
var src_default = {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), C = cors(req), sok = url.pathname.replace(/\/+$/, "") || "/", nu = Date.now(), hub = hubOf(env);
    const svar = /* @__PURE__ */ __name((data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...C } }), "svar");
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: C });
    if (req.method === "GET" || req.method === "HEAD") {
      if (sok === "/") return new Response("Dollhouse Runway \u2013 the clock strikes midnight.\n", { headers: { "content-type": "text/plain; charset=utf-8", ...C } });
      if (sok === "/spel") return spelIn(req, env, url.searchParams, nu);
      if (/^\/[rv]\/\d{6}$/.test(sok)) return new Response(landning(sok.slice(3), sok[1] === "r"), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
      if (sok === "/vanner") {
        const id2 = url.searchParams.get("id") || "";
        return ID_RE.test(id2) ? svar(await hub.vanner(id2, nu)) : svar({ ok: false, fel: "id" }, 400);
      }
      return svar({ ok: false, fel: "ok\xE4nd adress" }, 404);
    }
    if (req.method !== "POST") return svar({ ok: false, fel: "metod" }, 405);
    let d;
    try {
      const t = await req.text();
      if (t.length > 3e3) return svar({ ok: false, fel: "f\xF6r stort" }, 413);
      d = JSON.parse(t);
    } catch {
      return svar({ ok: false, fel: "trasig JSON" }, 400);
    }
    if (!d || typeof d !== "object" || Array.isArray(d)) return svar({ ok: false, fel: "trasig JSON" }, 400);
    if (sok.startsWith("/test/")) {
      if (!env.TEST_NYCKEL || d.nyckel !== env.TEST_NYCKEL) return svar({ ok: false, fel: "fel nyckel" }, 403);
      if (sok === "/test/skicka") return TOKEN_RE.test(String(d.token)) ? svar({ ok: true, apple: await skickaPush(env, d.token, text("tillbaka", sprakRen(d.sprak)), "tillbaka") }) : svar({ ok: false, fel: "token" }, 400);
      if (sok === "/test/tillbaka") {
        const koder = (Array.isArray(d.koder) ? d.koder : []).map(String).filter((k) => KOD_RE.test(k)), vid = +d.nu || nu, l = koder.length ? await hub.plan(vid, koder) : [];
        await hub.tbKlart(l, vid);
        return svar({ ok: true, plan: l.map((p) => ({ kod: p.kod, steg: p.steg, text: text("tillbaka", p.sprak) })) });
      }
      if (sok === "/test/larm") return svar({ ok: true, larm: await hub.larmTid() });
      return svar({ ok: false, fel: "ok\xE4nd adress" }, 404);
    }
    const id = String(d.id || "");
    if (!ID_RE.test(id)) return svar({ ok: false, fel: "id" }, 400);
    if (sok === "/reg") {
      const p = { namn: d.namn == null ? null : namnRen(d.namn, id), sprak: d.sprak == null ? null : sprakRen(d.sprak), tz: d.tz == null ? null : tzRen(d.tz), niva: d.niva == null ? null : heltal(d.niva, 1, 99) };
      if ("token" in d) {
        const tok = String(d.token || "");
        if (tok && !TOKEN_RE.test(tok)) return svar({ ok: false, fel: "token" }, 400);
        p.token = tok.toLowerCase();
      }
      return svar(await hub.reg(id, p, nu));
    }
    if (sok === "/van" || sok === "/van/bort") {
      const kod = String(d.kod ?? "").replace(/\D/g, "");
      if (!KOD_RE.test(kod)) return svar({ ok: false, fel: "kod" });
      if (sok === "/van/bort") return svar(await hub.vanBort(id, kod, !!d.blockera, nu));
      const r = await hub.van(id, kod, nu);
      if (r.push?.length) ctx.waitUntil(pushAlla(env, r.push, "van", r.namn, {}));
      return svar({ ok: r.ok, fel: r.fel });
    }
    if (sok === "/ropa") {
      const r = await hub.ropa(id, String(d.rum || ""), nu);
      if (r.push?.length) ctx.waitUntil(pushAlla(env, r.push, "rum", r.namn, { rum: r.rum }));
      return svar({ ok: r.ok, fel: r.fel, antal: r.push?.length || 0 });
    }
    if (sok === "/bort") return svar(await hub.bort(id));
    return svar({ ok: false, fel: "ok\xE4nd adress" }, 404);
  }
};
async function spelIn(req, env, q, nu) {
  if (req.headers.get("upgrade") !== "websocket") return new Response("WebSocket\n", { status: 426 });
  const id = q.get("id") || "", rum = q.get("rum") || "", vrid = vridRen(q.get("vrid"));
  if (!ID_RE.test(id)) return fel("id");
  let r;
  if (rum === "snabb") r = await hubOf(env).snabb(id, vrid, nu);
  else if (KOD_RE.test(rum)) r = await hubOf(env).rumLov(id, rum, nu);
  else return fel("kod");
  if (!r.ok) return fel(r.fel);
  const u = new URL("https://rum/");
  u.search = new URLSearchParams({ id, kod: r.kod || "", rum: r.rum, snabb: rum === "snabb" ? 1 : 0, vrid, namn: namnRen(q.get("namn"), id), niva: heltal(q.get("niva"), 1, 99), u: String(q.get("u") || "0.0.0").slice(0, 12) }).toString();
  return env.HUB.get(env.HUB.idFromName("rum:" + r.rum)).fetch(new Request(u, { headers: req.headers }));
}
__name(spelIn, "spelIn");
var Hub = class extends DurableObject {
  static {
    __name(this, "Hub");
  }
  constructor(ctx, env) {
    super(ctx, env);
    if (!ctx.id.equals(env.HUB.idFromName("hub"))) {
      this.rummet = new Rum(ctx, env, () => hubOf(env));
      return;
    }
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS spelare (id TEXT PRIMARY KEY, kod TEXT NOT NULL UNIQUE, namn TEXT NOT NULL, sprak TEXT NOT NULL, tz TEXT NOT NULL, token TEXT, niva INTEGER NOT NULL DEFAULT 1, sedd INTEGER NOT NULL, rum_t INTEGER, rpush INTEGER, tb INTEGER NOT NULL DEFAULT 0, tb_t INTEGER);
      CREATE INDEX IF NOT EXISTS spelare_sedd ON spelare (sedd); CREATE INDEX IF NOT EXISTS spelare_token ON spelare (token);
      CREATE TABLE IF NOT EXISTS vanner (a TEXT NOT NULL, b TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (a, b)); CREATE TABLE IF NOT EXISTS block (a TEXT NOT NULL, b TEXT NOT NULL, PRIMARY KEY (a, b));
      CREATE TABLE IF NOT EXISTS snabb (rum TEXT PRIMARY KEY, vrid TEXT NOT NULL, till INTEGER NOT NULL, n INTEGER NOT NULL, vilka TEXT NOT NULL);`);
  }
  fetch(req) {
    return this.rummet ? this.rummet.fetch(req) : new Response("Not found\n", { status: 404 });
  }
  webSocketMessage(w, m) {
    return this.rummet?.meddelande(w, m);
  }
  webSocketClose(w, kod) {
    return this.rummet?.stangd(w, kod);
  }
  webSocketError(w) {
    return this.rummet?.stangd(w, 1e3);
  }
  rader(q, ...a) {
    return this.sql.exec(q, ...a).toArray();
  }
  rad(q, ...a) {
    return this.rader(q, ...a)[0] || null;
  }
  async vacka() {
    if (await this.ctx.storage.getAlarm() == null) await this.ctx.storage.setAlarm(Date.now() + H);
  }
  larmTid() {
    return this.ctx.storage.getAlarm();
  }
  async alarm() {
    if (this.rummet) return this.rummet.larm();
    const nu = Date.now();
    try {
      if (new Date(nu).getUTCHours() === 3) this.rensa(nu);
      const l = this.plan(nu, null), res = await pushAlla(this.env, l, "tillbaka", "", {}, this);
      this.tbKlart(l.filter((p, i) => res[i].status === 200), nu);
    } finally {
      if (this.rad("SELECT 1 AS x FROM spelare LIMIT 1")) await this.ctx.storage.setAlarm(nu + H);
    }
  }
  jag(id, nu, skriv = true) {
    const r = this.rad("SELECT * FROM spelare WHERE id = ?", id);
    if (skriv && r && (nu - r.sedd > SEDD || r.tb)) this.sql.exec("UPDATE spelare SET sedd = ?, tb = 0, tb_t = NULL WHERE id = ?", nu, id);
    return r;
  }
  nyKod() {
    const b = new Uint32Array(1);
    for (let i = 0; i < 200; i++) {
      crypto.getRandomValues(b);
      const k = String(1e5 + b[0] % 9e5);
      if (!this.rad("SELECT 1 AS x FROM spelare WHERE kod = ?", k)) return k;
    }
    throw new Error("inga lediga koder");
  }
  // skriver bara när något har ändrats (Cloudflares radgräns)
  async reg(id, p, nu) {
    let r = this.rad("SELECT * FROM spelare WHERE id = ?", id);
    const ny = /* @__PURE__ */ __name((v, g) => v != null && String(v) !== String(g ?? ""), "ny");
    if (!r) {
      r = { kod: this.nyKod(), token: null };
      this.sql.exec("INSERT INTO spelare (id, kod, namn, sprak, tz, niva, sedd) VALUES (?, ?, ?, ?, ?, ?, ?)", id, r.kod, p.namn || namnRen("", id), p.sprak || "en", p.tz || "0", p.niva || 1, nu);
    } else if (ny(p.namn, r.namn) || ny(p.sprak, r.sprak) || ny(p.tz, r.tz) || ny(p.niva, r.niva) || r.tb || nu - r.sedd > SEDD) this.sql.exec("UPDATE spelare SET namn = COALESCE(?, namn), sprak = COALESCE(?, sprak), tz = COALESCE(?, tz), niva = COALESCE(?, niva), sedd = ?, tb = 0, tb_t = NULL WHERE id = ?", p.namn, p.sprak, p.tz, p.niva, nu, id);
    if (p.token !== void 0 && (p.token || null) !== (r.token ?? null)) {
      if (p.token) this.sql.exec("UPDATE spelare SET token = NULL WHERE token = ? AND id <> ?", p.token, id);
      this.sql.exec("UPDATE spelare SET token = ? WHERE id = ?", p.token || null, id);
    }
    await this.vacka();
    return { kod: r.kod };
  }
  vanner(id, nu) {
    const jag = this.jag(id, nu, false);
    if (!jag) return { ok: false, fel: "id", kod: null, vanner: [] };
    return { kod: jag.kod, vanner: this.rader("SELECT s.kod, s.namn, s.niva, s.sedd, s.rum_t FROM vanner v JOIN spelare s ON s.kod = v.b WHERE v.a = ? ORDER BY v.t", jag.kod).map((s) => ({ kod: s.kod, namn: s.namn, niva: s.niva, inne: nu - s.sedd < INNE, rum: s.rum_t && nu - s.rum_t < 45 * MIN ? s.kod : null })) };
  }
  blockad(a, b) {
    return !!this.rad("SELECT 1 AS x FROM block WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)", a, b, b, a);
  }
  van(id, kod, nu) {
    const jag = this.jag(id, nu);
    if (!jag) return { ok: false, fel: "id" };
    if (kod === jag.kod) return { ok: false, fel: "egen" };
    const m = this.rad("SELECT * FROM spelare WHERE kod = ?", kod);
    if (this.rad("SELECT 1 AS x FROM block WHERE a = ? AND b = ?", jag.kod, kod)) this.sql.exec("DELETE FROM block WHERE a = ? AND b = ?", jag.kod, kod);
    if (!m || this.blockad(jag.kod, kod)) return { ok: false, fel: "kod" };
    if (this.rad("SELECT 1 AS x FROM vanner WHERE a = ? AND b = ?", jag.kod, kod)) return { ok: true };
    const antal = /* @__PURE__ */ __name((k) => this.rad("SELECT COUNT(*) AS n FROM vanner WHERE a = ?", k).n, "antal");
    if (antal(jag.kod) >= MAX_VANNER || antal(kod) >= MAX_VANNER) return { ok: false, fel: "full" };
    this.sql.exec("INSERT OR IGNORE INTO vanner (a, b, t) VALUES (?, ?, ?), (?, ?, ?)", jag.kod, kod, nu, kod, jag.kod, nu);
    return { ok: true, namn: jag.namn, push: m.token && !tyst(nu, m.tz) ? [{ token: m.token, sprak: m.sprak }] : [] };
  }
  vanBort(id, kod, block, nu) {
    const jag = this.jag(id, nu);
    if (!jag) return { ok: false, fel: "id" };
    this.sql.exec("DELETE FROM vanner WHERE (a = ? AND b = ?) OR (a = ? AND b = ?)", jag.kod, kod, kod, jag.kod);
    if (block) this.sql.exec("INSERT OR IGNORE INTO block (a, b) VALUES (?, ?)", jag.kod, kod);
    return { ok: true };
  }
  // ett eget rum heter som ägarens kod. Andra kommer in när ägaren har öppnat det, om ingen har blockerat den andra
  rumLov(id, rum, nu) {
    const jag = this.jag(id, nu);
    if (!jag) return { ok: false, fel: "id" };
    if (rum !== jag.kod) {
      const ag = this.rad("SELECT rum_t FROM spelare WHERE kod = ?", rum);
      if (!ag?.rum_t || nu - ag.rum_t > 6 * H || this.blockad(jag.kod, rum)) return { ok: false, fel: "kod" };
    }
    return { ok: true, rum, kod: jag.kod };
  }
  rumLage(kod, uppe) {
    this.sql.exec("UPDATE spelare SET rum_t = ? WHERE kod = ?", uppe ? Date.now() : null, kod);
  }
  ropa(id, rum, nu) {
    const jag = this.jag(id, nu);
    if (!jag) return { ok: false, fel: "id" };
    const push = [];
    for (const f of this.rader("SELECT s.id, s.token, s.sprak, s.tz, s.rpush FROM vanner v JOIN spelare s ON s.kod = v.b WHERE v.a = ? AND s.token IS NOT NULL", jag.kod)) {
      if (tyst(nu, f.tz) || f.rpush && nu - f.rpush < 30 * MIN) continue;
      this.sql.exec("UPDATE spelare SET rpush = ? WHERE id = ?", nu, f.id);
      push.push({ token: f.token, sprak: f.sprak });
    }
    return { ok: true, namn: jag.namn, rum: KOD_RE.test(rum) ? rum : jag.kod, push };
  }
  // snabbmatch: ett rum som väntar eller nyss har börjat, i samma läge, utan någon man har blockerat
  snabb(id, vrid, nu) {
    const kod = this.jag(id, nu)?.kod || "";
    for (const r of this.rader("SELECT * FROM snabb WHERE vrid = ? AND till > ? AND n < 6 ORDER BY till LIMIT 20", vrid, nu)) {
      const v = r.vilka.split(",").filter(Boolean);
      if (kod && v.some((k) => this.blockad(kod, k))) continue;
      this.sql.exec("UPDATE snabb SET n = n + 1, vilka = ? WHERE rum = ?", [...v, kod].join(), r.rum);
      return { ok: true, rum: r.rum, kod };
    }
    const rum = "q" + crypto.randomUUID().slice(0, 12);
    this.sql.exec("INSERT INTO snabb (rum, vrid, till, n, vilka) VALUES (?, ?, ?, 1, ?)", rum, vrid, nu + 4700, kod);
    if (Math.random() < 0.05) this.sql.exec("DELETE FROM snabb WHERE till < ?", nu - H);
    return { ok: true, rum, kod };
  }
  snabbLage(rum, vrid, till, n) {
    if (till) this.sql.exec("UPDATE snabb SET till = ?, n = ? WHERE rum = ?", till, n, rum);
    else this.sql.exec("DELETE FROM snabb WHERE rum = ?", rum);
  }
  plan(nu, koder) {
    const ut = [];
    for (const s of this.rader("SELECT kod, token, sprak, tz, sedd, tb FROM spelare WHERE tb < 3 AND sedd < ? AND (token IS NOT NULL OR ?) ORDER BY sedd LIMIT 400", nu - TB[0], koder ? 1 : 0)) {
      if (koder && !koder.includes(s.kod)) continue;
      const borta_ = nu - s.sedd;
      let steg = 0;
      while (steg < 3 && borta_ >= TB[steg]) steg++;
      if (steg <= s.tb) continue;
      const h = lokal(nu, s.tz).h;
      if (h < 16 || h > 19) continue;
      ut.push({ kod: s.kod, token: s.token, sprak: s.sprak, steg });
      if (ut.length >= PER_VARV) break;
    }
    return ut;
  }
  tbKlart(l, nu) {
    for (const p of l) this.sql.exec("UPDATE spelare SET tb = ?, tb_t = ? WHERE kod = ?", p.steg, nu, p.kod);
  }
  glomToken(l) {
    for (const t of l) this.sql.exec("UPDATE spelare SET token = NULL WHERE token = ?", t);
  }
  bort(id) {
    const r = this.rad("SELECT kod FROM spelare WHERE id = ?", id);
    if (r) {
      this.sql.exec("DELETE FROM vanner WHERE a = ? OR b = ?", r.kod, r.kod);
      this.sql.exec("DELETE FROM block WHERE a = ? OR b = ?", r.kod, r.kod);
      this.sql.exec("DELETE FROM spelare WHERE id = ?", id);
    }
    return { ok: true };
  }
  rensa(nu) {
    for (const k of ["a", "b"]) for (const T2 of ["vanner", "block"]) this.sql.exec(`DELETE FROM ${T2} WHERE ${k} IN (SELECT kod FROM spelare WHERE sedd < ?)`, nu - GLOM);
    this.sql.exec("DELETE FROM spelare WHERE sedd < ?", nu - GLOM);
    this.sql.exec("DELETE FROM snabb WHERE till < ?", nu - H);
  }
};

// node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    const body = JSON.stringify(error);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-a0JgpO/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-a0JgpO/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  Hub,
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
