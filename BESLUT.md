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
