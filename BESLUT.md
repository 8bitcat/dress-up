# Beslut – Dollhouse Runway: Dress Up

Rekommenderade val utan att fråga (uppdraget 2026-12-24, start-1798115513996).

## 2026-12-24
- Namn «Dollhouse Runway: Dress Up»: ingen exakt träff i App Store. Värld: leddockor i ett dockhus vid midnatt, röster är knappar. Skäl: genren är full och Apple avslår kopior (4.3a).
- Systerspelet Fashion Tycoon: Dress Shop är en pixelateljé. Det här är 3D i realtid, så spelen krockar inte.
- Repot ligger i C:\GamesProjects\dress-up. D:\GamesProjects\dress-up kunde inte bytas mot en junction medan VS Code har mappen öppen. C: är den riktiga.
- Bara byggkedjan, serverskalet för vänner och de delade filerna (stats8, kopskydd, flerspel8, balans8) kopieras. Allt spel skrivs nytt.
- Ljudet görs i kod. AI-ljud får inte skickas in utan att Carl har lyssnat (OMRITNING.md).
- Knappar säljs i en burk men är spelets vanliga mynt. Ingen särskild köpvaluta.
- Namn på spelare väljs ur ordlistor, ingen fri text. Skäl: spelet drar till sig barn.
- Grafikstil: tre prov i spelets motor (`tools/bevis/stil-a|b|c.png`). A slät low poly: tygerna försvinner. B hela bilden pixlad: ansikten, naglar och ringar går inte att läsa på en telefon. **C low poly med pixlade tyger valdes**: snitt och mönster syns, och det finns inget likadant i genren. Allt ritas i kod av Opus 5.6.

## Balansen (24 dec 2026)
- `node krav.mjs dollhouserunway` svarar **I BALANS**: 14 av 18 mål klaras och 4 är inte aktuella, eftersom inget i spelet tar tid att bygga och det inte finns någon särskild köpvaluta.
- Dagsbonusen räknas på antal spelade dagar och nollas aldrig, så en missad dag kostar ingenting.
- Startpaketet ligger alltid kvar i butiken till samma pris. Ingen nedräkning visas.
- Servern gör om ett rum till husdockor när någon lämnar, så att visningen går klart för de andra.
- 24 dec: Servern för flera spelare ligger hos Hetzner, på samma maskin som statistiken (Carl: «flytta allting till samma ställe som statistikservern»). Cloudflare tog inte emot fler Durable Objects. Ingen ny kostnad.
- 24 dec: Appikonen är dockan med tekopp på huvudet på det månbelysta taket. Den syns tydligt i litet format och liknar inget annat klädspel.
- 24 dec: Kategori Games → Casual, Role Playing. Köpens priser: 0,99 / 4,99 / 2,99 / 2,99 / 1,99 / 19,99 dollar, samma som butiken i spelet räknar med.
- 24 dec: UX-kontrollen är gjord i två varv av två fristående granskare (14 och 18 fynd). Alla är rättade och har prov i `tools/uxprov.cjs`. Varv två hittade ett stopp i guiden; därför fryser klockan aldrig efter att man tryckt på Klar.
- 24 dec: Klädbytet byter inte frisyr och smink, så att ingen står utan hår. I Duo räknas bara de två bästa paren som pallplats.
- 24 dec: Med en vän: två telefoner provade mot den riktiga servern (vänkod, eget rum, samma visning, tappat nät), 8 av 8 godkända.
- 24 dec: Balansen är I BALANS, 14 av 18 mål. De fyra andra gäller väntetider och en särskild köpvaluta, som spelet inte har.
- 24 dec: Mätningen är provad på riktigt under namnet prov-dollhouserunway.
- 24 dec: 1.0 bygge 1 är VALID, ute i TestFlight och inskickad till App Review med alla sex köpen. Släpps av sig själv efter godkännandet. Under granskningen släpps ingen självuppdatering; ändringar går som nytt bygge till TestFlight.

## Omritningen (24 dec 2026, Opus 5.6)
- Stilen behålls: low poly med pixlade tyger. Allt var redan ritat av Opus 5.6, så bara det svaga ritades om.
- Runda ytor har mjuka normaler med skarpa fållar. En docka tar 13 ms att bygga (förut 9), eftersom huvud och leder har fler ytor.
- Naglar, ringar och armband visas med handen upp mot kameran. Bär dockan en väska visas den andra handen.
- Tavlan rakt bakom dockan göms i närbild, eftersom den såg ut som en hatt.
- Underplagget har fått prickar och korta ben.

## Apprapporten (24 dec 2026)
- Första rapporten efter 1.0 i TestFlight: https://kingensdator.taildec823.ts.net/rapport/dress-up/ (36 förslag, 33 kan gå som självuppdatering efter Apples godkännande). Ingen kod ändrades. Carl väljer i rapporten vad som byggs först.
- Störst: hyllorna visar inte vilka kläder som passar temat, bara 8 av 12 poser går att använda (`main.js`, `slice(0, 8)`), och husets dockor är för duktiga (spelaren vinner 6 % av visningarna, provad ändring i förslag b1).

## 24 dec kväll – Storsalen (Carl: «rita spelet i high poly … ett stort rum … med kläder överallt»)
- Hela spelet ritat om i high poly: ny ritmotor (form.js), mjuka tyger (tyg.js), slät docka med målat ansikte, nytt hår, naglar och ikoner. Inga pixlar kvar.
- Våningarna och stegen är borta. Ett enda rum med sex avdelningar, fri gång och riktiga plagg ur spelet på stänger, skyltdockor, hyllor, väggar och tvättlinor. Rum-id, priser och nivåer är oförändrade.
- «Vinden» och «Källaren» heter nu «Hattar»/«Hatthyllan» och «Skohyllan» (15 språk), eftersom rummen är borta.
- Rapportens b1 är med: husets dockor .22 → .05 och .009 → .0075 (tak .30). Balans: I BALANS (mätt 24 dec 19:12 UTC). Rapportens a2 (stegen) utgår: stegen finns inte längre.
- Skärpan sänks av sig själv om telefonen inte hinner med.
