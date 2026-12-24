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
