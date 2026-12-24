// Alla plagg. En rad per plagg: id | form och mått | stilpoäng | standardfärger | mönster. Formen ritas i kladform.js och har.js.
// Nivå räknas fram ur ordningen i listan: de första `fri` är gratis, resten sprids ut till nivå 40.
import { MAXNIVA, prisVid } from './balans.js';
export const STILAR = ['mys', 'spok', 'kung', 'sport', 'hav', 'vinter', 'blom', 'fest', 'retro', 'rymd', 'jobb', 'sot'];
const P = (fri, stor, t) => ({ fri, stor, rader: t.trim().split('\n').map((r) => r.split('|').map((x) => x.trim())) });
const L = {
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
fjarilar|typ=fjaril|blom3|3 1`) };
// Kollektioner som bara finns som köp. Samma stilpoäng som gratisplaggen.
const X = { manmal: { kjol: 'nattkjol|langd=.7 vid=.8 flikar=8|spok2 rymd1|7 4|mane', topp: 'nattopp|lang=.8 arm=.8 utarm=1 hals=v|spok2 rymd1|7 4', rygg: 'malvingar|typ=mal|spok2 blom1|9 4', hatt: 'antenner|typ=oron form=antenn|spok1 sot1|9 4' },
opal: { klanning: 'opalklanning|langd=1 vid=.95 arm=.3 puff=.7 hals=hjart slep=.5|hav2 kung1|11 8|fjall', sko: 'opalsko|typ=pump klack=.1 glas=1|hav1 kung2|8 11', hatt: 'opalkrona|typ=krona hog=1|hav1 kung2|8 11', halsband: 'opalkrage|typ=krage|hav1 kung2|8 11', orhange: 'opaldroppe|typ=droppe|hav2|8 11', vaska: 'opalspira|typ=stav|hav1 kung2|11 8', rygg: 'opalvingar|typ=fe|hav2 kung1|11 8', naglar: 'opalnagel|typ=lang monster=glitter|hav2|8 11' },
frost: { jacka: 'frostkappa|lang=1.9 krage=1 ludd=1 vid=.45|vinter3|6 0|stjarna', klanning: 'frostklanning|langd=.8 vid=.8 arm=1 hals=bat flikar=12|vinter3|0 6', sko: 'froststovel|typ=boot skaft=.5 ludd=1 klack=.05|vinter3|0 6', hatt: 'frostkrona|typ=krona tagg=1|vinter2 kung1|10 6', halsband: 'froststjarna|typ=hange form=stjarna|vinter2|10 6', armband: 'frosthandske|typ=handske|vinter2|6 0', vaska: 'frostlykta|typ=lykta|vinter2|10 6', rygg: 'frostvingar|typ=fe tagg=1|vinter3|6 0' } };
// Senare tillägg: de numreras efter allt annat, så att gamla sparfiler och servern behåller sina nummer. Lägg alltid nytt SIST här.
const X2 = { skog: { klanning: 'skogsklanning|langd=1 vid=.85 arm=1 utarm=1 hals=hjart flikar=10 slep=.3|blom3 kung1|5 4|blom', sko: 'skogssko|typ=ballerina snabel=1|blom2 kung1|5 4', hatt: 'skogskrans|typ=krans|blom3|4 8', halsband: 'skogsband|typ=parlor form=blom|blom2 kung1|4 8', vaska: 'skogslykta|typ=lykta|blom1 kung1|9 4', rygg: 'skogsvingar|typ=fjaril|blom3|5 4', armband: 'skogshandske|typ=handske|kung2 blom1|5 4', orhange: 'skogsloven|typ=fjader|blom2|5 4' },
sol: { topp: 'soltopp|lang=.85 arm=0 hals=hjart knyt=1|fest3|4 3|paljett', byxa: 'solbyxa|langd=1 utsv=.25|fest3 retro1|4 3|paljett', jacka: 'solcape|lang=1.4 cape=1 vid=.7|fest2 kung2|3 4|stjarna', sko: 'solsko|typ=sneaker plata=.1|fest2 retro1|4 2', hatt: 'solkrona|typ=krona tagg=1 hog=1|kung2 fest2|4 2', glasogon: 'solstjarna|typ=stjarna|fest2 rymd1|3 4', orhange: 'solringar|typ=ring|fest2 retro1|4 4', armband: 'solband|typ=flera|fest2|4 3' } };
// Säsongernas plagg: tjänas in med stämplar, säljs aldrig.
const SAS = { nyar: ['klanning:nyarsklanning|langd=.6 vid=.75 arm=0 hals=hjart|fest3 kung1|1 4|paljett', 'glasogon:nyarsglas|typ=stjarna|fest2|4 4', 'hatt:nyarshatt|typ=cylinder|fest2 kung1|1 4|stjarna', 'sko:nyarssko|typ=pump klack=.1 glas=1|kung2 fest2|4 6', 'vaska:nyarsballong|typ=ballong|fest3|4 1', 'jacka:nyarsfrack|lang=1.05 slip=1 krage=1 knapp=1|fest2 kung2|1 4|paljett', 'orhange:nyarskronor|typ=krona|kung3|4 6', 'rygg:nyarsraket|typ=raket|fest3 rymd1|2 4|stjarna'],
hjartan: ['halsband:hjartband|typ=hange form=hjarta|sot2 kung1|4 2', 'glasogon:hjartsol|typ=hjarta|sot2 fest1|2 2', 'klanning:hjartklanning|langd=.62 vid=1 arm=.25 puff=.9 hals=hjart lager=2|sot3|2 8|hjarta', 'sko:hjartsko|typ=pump klack=.06 rem=1|sot2 kung1|2 8', 'hatt:hjartrosett|typ=rosett|sot3|2 8|hjarta', 'vaska:hjartkorg|typ=korg|sot2 blom1|8 2', 'jacka:hjartkofta|lang=1 knapp=1|sot2 mys2|0 2|hjarta', 'rygg:hjartvingar|typ=fe|sot3|0 8'],
var: ['hatt:varkrans|typ=krans|blom3|8 0', 'sko:varstovel|typ=boot skaft=.42 rund=1|blom2 mys1|8 5|blom', 'halsband:varband|typ=parlor form=blom|blom2|4 0', 'klanning:varklanning|langd=.6 vid=.95 arm=.25 puff=.7 hals=rund lager=2|blom3|5 0|blom', 'vaska:varparaply|typ=paraply|blom2 hav1|8 0|blom', 'jacka:varkappa|lang=1.7 huva=1 vid=.3|blom2 mys2|4 8|prick', 'hatt:varhatt|typ=bred|blom3 hav1|0 8|rut', 'rygg:varvingar|typ=fjaril|blom3|8 4'] };
export const PLATS = Object.keys(L);
const tolka = (plats, r) => { const [id, m, s, f, mo] = r, form = {}; for (const x of m.split(/\s+/)) { const [k, v] = x.split('='); form[k] = isNaN(+v) ? v : +v; } const stil = {}; for (const x of s.split(/\s+/)) stil[x.slice(0, -1)] = +x.slice(-1); const [a, b] = f.split(/\s+/).map(Number); return { id, plats, form, stil, c1: a, c2: b, monster: mo || 'slat' }; };
export const ALLA = [], AV = {}, PER = {};
PLATS.forEach((plats, pi) => { const { fri, stor, rader } = L[plats], n = rader.length; PER[plats] = rader.map((r, i) => { const g = tolka(plats, r); g.fri = i < fri; g.niva = g.fri ? 1 : Math.min(MAXNIVA - 1, Math.max(1, Math.round(1 + (MAXNIVA - 2) * Math.pow((i - fri + (pi % 5) * .2 + .1) / (n - fri), 1.02)))); g.pris = g.fri ? 0 : prisVid(g.niva, stor ? 'stor' : 'plagg'); return g; }); });
for (const [koll, o] of Object.entries(X)) for (const [plats, r] of Object.entries(o)) { const g = tolka(plats, r.split('|').map((x) => x.trim())); g.koll = koll; g.niva = 1; g.pris = 0; PER[plats].push(g); }
for (const p of PLATS) for (const g of PER[p]) { g.nr = ALLA.length; ALLA.push(g); AV[g.id] = g; }
const lagg = (plats, r, koll) => { const g = tolka(plats, r.split('|').map((x) => x.trim())); Object.assign(g, { koll, niva: 1, pris: 0, nr: ALLA.length }); PER[plats].push(g); ALLA.push(g); AV[g.id] = g; return g.id; };
for (const [koll, o] of Object.entries(X2)) for (const [plats, r] of Object.entries(o)) lagg(plats, r, koll);
export const SASPLAGG = Object.fromEntries(Object.entries(SAS).map(([k, l]) => [k, l.map((r) => { const i = r.indexOf(':'); return lagg(r.slice(0, i), r.slice(i + 1), 's:' + k); })]));
export const RUMPLATS = { kladkammaren: ['klanning', 'topp', 'jacka'], kallaren: ['kjol', 'byxa', 'strumpa', 'sko'], salongen: ['frisyr', 'smink'], skrinet: ['halsband', 'orhange', 'armband', 'ring', 'naglar'], vinden: ['hatt', 'glasogon', 'vaska', 'rygg'], fargkoket: [] };
// Kollektioner att samla: fem plagg med samma stil, en per stil. Belöning när alla fem ägs.
export const KOLLEKTIONER = Object.fromEntries(STILAR.map((s) => { const l = ALLA.filter((g) => !g.koll && g.stil[s] >= 2).sort((a, b) => b.stil[s] - a.stil[s] || a.niva - b.niva), ut = [], sedda = new Set(); for (const g of l) if (!sedda.has(g.plats) && ut.length < 5) { sedda.add(g.plats); ut.push(g.id); } return [s, ut]; }));
export const KOPKOLL = Object.fromEntries(Object.entries({ ...X, ...X2 }).map(([k, o]) => [k, Object.values(o).map((r) => r.split('|')[0].trim())]));
