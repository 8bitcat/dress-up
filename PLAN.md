# Dollhouse Runway: Dress Up – plan

Carls idé (IDE.md): gå runt i flera rum, klä sig på tid efter ett tema, visa upp sig på en catwalk, rösta på varandra, låsa upp mycket, i realtid med andra.

**App Store:** «Dollhouse Runway: Dress Up» (26 tecken), på telefonen «Dollhouse Runway». Sökt 2026-12-24: ingen app heter så. Bundle `io.eightbitcat.dollhouserunway`.

## Det som bara finns här (Apple 4.3a)
Spelaren är en **leddocka i ett dockhus**. När klockan i hallen slår midnatt vaknar dockorna. De har tills visaren gått runt på sig att klä sig, sedan är köksbordet, spiselhyllan eller pianot catwalk. Publiken röstar genom att **kasta 1–5 knappar**, och knapparna är spelets mynt.
- Förlagor vi inte ska likna: Dress to Impress (Roblox) och de platta 2D-klädspelen. Inga av deras namn, teman, poser eller skärmar.
- Namn, undertitel, första stycket och första bilden visar dockhuset och knapparna.

## Vad man gör
1. Ett tema visas («Picknick i regnet»). 2. Man springer mellan rummen och klär sig. 3. Man går på catwalken och väljer pose. 4. Man kastar knappar till de andra. 5. Pallen, belöningen och nästa mål.

**Rummen:** Klädkammaren (toppar, klänningar, jackor), Källaren (kjolar, byxor, strumpor, skor), Salongen (frisyr, hårfärg, smink), Smyckeskrinet (halsband, örhängen, ringar, armband, naglar), Vinden (hattar, glasögon, väskor, vingar), Färgköket (färger och mönster på allt).

**Kombinationer:** 18 platser på dockan, varje plagg har två färger och ett mönster.

## Med vänner
- Visningarna går i realtid med upp till sex dockor. Man ser varandra springa runt i samma hus.
- Eget rum med kod för kompisar. Tomma platser fylls med husets dockor, som är märkta som husdockor.
- **Duo:** två och två ska matcha varandra och får poäng ihop.
- Vänkod, vem som spelar nu, push från egen server. Ingen fri chatt: namn väljs ur ordlistor och man hälsar med gester. En vän går att ta bort och blockera.
- Spelet fungerar helt utan nät: samma motor (`visning.js`) kör på telefonen med husdockorna.

## Tre skäl att komma tillbaka
1. Dagens tema är samma för alla, med dagens lista. 2. Tolv kollektioner att samla, med belöning för varje. 3. Nytt på varje nivå (40 nivåer), daggåva, tre uppdrag om dagen och veckans liga.

## Grafikstil
Tre prov görs i spelets egen motor och väljs efter bild: slät low poly, hela bilden pixlad, och **low poly med pixlade tyger**. Valet skrivs i BESLUT.md.

# Balansplan
Siffrorna ligger i `spel/js/balans.js`. En visning tar cirka 3 min, så 20 min om dagen ger 6–7 visningar.

| Mål | Plan |
|---|---|
| Första belöningen inom 30 s | första plagget man tar på sig ger knappar |
| Första uppgraderingen inom 5 min | första visningen är kort (45 s), sedan räcker knapparna till ett plagg |
| 1–5 min mellan köpen | en visning ger ungefär ett köp, och priser och belöning växer i samma takt |
| Något nytt 14 dagar | nivåer, lägen, scener, kollektioner (listan nedan) |
| Allt upplåst tidigast dag 21 | 40 nivåer ≈ 150 visningar och ungefär 220 saker att köpa |
| Bortavaro högst 2× | mössen i väggen syr: några knappar i timmen, tak 8 timmar |
| Köparen högst 2× fortare | Gyllene fingerborgen ger +30 % knappar |

**Funktionsplan dag 1–14:** 1 klä, gå, rösta, köpa · 2 Smyckeskrinet och dagens tema · 3 Färgköket med mönster · 4 läget Två färger · 5 Vinden och veckans liga · 6 scenen Spiselhyllan · 7 läget Klädbyte · 8 första kollektionen klar · 9 läget Blixt · 10 nya poser · 11 Duo · 12 scenen Pianot · 13 läget Hemligt tema · 14 scenen Växthuset. Dag 21 och framåt: ligan, dagens tema, kollektionerna och kompisrummen.

**Köpplan** (inga köpknappar i första passet, högst ett erbjudande per pass, inga annonser, knapparna är spelets vanliga mynt)

| Köp | Pris | Ger | Svarar på | Gratisvägen |
|---|---|---|---|---|
| startpaket | 12 kr | Månmalens kollektion (4 plagg) + 600 knappar | «jag vill ha något eget», efter första pallplatsen, från pass 3 | andra kollektioner |
| fingerborg | 59 kr | +30 % knappar för alltid | när knapparna inte räcker | spela fler visningar |
| opal, frost | 39 kr styck | 8 plagg i en kollektion | man ser kollektionen på en husdocka | samma temapoäng finns i gratisplagg |
| knappburk | 29 kr | 1 500 knappar | när ett plagg fattas | cirka 10 visningar |
| allt | 229 kr | allt ovan utom burken + 5 000 knappar | den som vill ha allt | – |

Kläder som köps för pengar ger aldrig mer poäng än gratiskläder.
