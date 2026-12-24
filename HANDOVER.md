# Dollhouse Runway: Dress Up – överlämning

Ett klädspel i 3D: dockorna i ett gammalt dockhus vaknar vid midnatt och håller modevisning. Tema, två minuter, sex rum, catwalk, alla röstar. Upp till sex spelare i samma rum i realtid.

- **Mapp:** `C:\GamesProjects\dress-up` (D:-mappen är en gammal kopia tills den går att göra till en junction).
- **App Store Connect:** Apple ID 6851697766, `io.eightbitcat.dollhouserunway`, telefonnamn «Dollhouse Runway». Repo: 8bitcat/dress-up (offentligt, för Pages).
- **Spelet:** `spel/` utan byggsteg. `js/visning.js` är reglerna för en visning och körs både på telefonen och på servern. `js/balans.js` har alla siffror.
- **Servern:** `server/README.md`. Ligger hos Hetzner.
- **Prova:** `tools/uxprov.cjs` (alla rättade UX-fel), `tools/statprov.cjs` (mätningen), `tools/spela.cjs` (första visningen med guide), `tools/skarmar.cjs` (alla menyer), `tools/sprakvy.cjs` (text som inte får plats, 15 språk), `tools/natprov.cjs https://dollhouserunway.8bitcat.io` (två telefoner), `tools/i18nkoll.mjs`. Safaris motor: `WEBKIT=1`.
- **Butiksbilder:** `node tools/storebilder.cjs <språk…>` och sedan `node asc/asc-app.mjs bilder --om`. Bilderna ligger inte i repot.
- **Balans:** ändras något i ekonomin, kör `bash tools/till-balans.sh` och `node krav.mjs dollhouserunway` i balansagenten.
- **Självuppdatering:** `node tools/slapp.mjs X.Y.Z "…"`, aldrig medan en version ligger hos App Review. Ändringar i `server/src` eller `js/visning.js`: kör också `bash tools/server-deploy.sh`.
- **Läge 24 dec:** 1.0 (1) väntar på App Review.
- **Köp:** alla sex är provade mot låtsasbutik (Köpkollen). Ett riktigt köp i TestFlight är INTE gjort.
- **Notiser:** kedjan till Apple svarar, men ingen notis är sedd på en riktig telefon än.
- **Omritningen (24 dec, grenen `omritning`):** före och efter på https://kingensdator.taildec823.ts.net/rapport/dress-up-omritning/. Bilderna tas med `node tools/omr.cjs efter [abcd]`, ikon och startbild med `node tools/ikon.cjs spel/assets/ui`, byggtiden mäts med `tools/byggtid.cjs`.
- **När 1.0 är godkänd:** skicka in 1.0.1 direkt med ny appikon och nya App Store-bilder (`tools/storebilder.cjs` på alla 15 språk). Butiken visar den gamla grafiken tills dess.
- **Känt sedan tidigare:** `uxprov` faller på «sökrutan syns» även före omritningen.
- **TestFlight 24 dec:** 1.0 (bygge 2) med omritningen, IN_BETA_TESTING. App Review har fortfarande bygge 1. Koppla inte om bygget. Efter godkännandet går omritningen ut som självuppdatering eller med 1.0.1.

- **Bygge 4 (24 dec kväll):** hela apprapporten utom p5 och p6 (väntar på Apples godkännande): säsong, fri visning, eget rum, klädslar från riktiga spelare, dagens lista, fotoalbum och två köpkollektioner. Nya filer: `rummet.js`, `mobler.js`, `inredning.js`, `frivisning.js`, `foto.js`. Möblernas och plaggens ordning får aldrig ändras (sparfiler och server).
- **Nya prov:** `tools/stilprov.cjs` och `server/test-stil.mjs` (kör mot en lokal server, `UTANCSP=1`), `tools/forslag.cjs` (bilder av allt nytt).
- **Kvar:** driftsätt servern (`bash tools/server-deploy.sh`), sedan 1.0.1 med köpen skog och sol, ny ikon och nya butiksbilder, och en App Store-händelse.
- **TestFlight 24 dec 22:11:** 1.0 (bygge 4) är VALID. App Review har fortfarande bygge 1. Före och efter: https://kingensdator.taildec823.ts.net/rapport/dress-up-storsalen/
- **1.0.1 är förberedd (24 dec sent):** texter i `asc/texter/` och bilder i `app/store/skarmbilder/` gäller 1.0.1. Ladda inte upp dem till 1.0. Ordningen står sist i BESLUT.md. Servern väntar på Carls ja.
