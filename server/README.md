# Servern för Dollhouse Runway

En Node-process som håller registret (kompiskoder, SQLite) och rummen (WebSocket, i minnet). Adress: https://dollhouserunway.8bitcat.io

- `src/index.js`: alla adresser, registret, notiserna. `src/rum.js`: ett rum och dess visning. Reglerna i visningen är samma fil som i spelet: `../spel/js/visning.js`.
- `src/server.mjs`: HTTP och WebSocket, takt per IP. `src/plattform.js`: ersätter Durable Objects (koden skrevs först för Cloudflare).
- `src/push.mjs`: skickar till Apple. Körs i en egen container, eftersom huvudcontainern inte har något nätverk ut.
- Prova: `node test.mjs [adress]` (35 prov). Två telefoner: `UTANCSP=1 node tools/natprov.cjs <adress>`.
- Driftsätt: `bash tools/server-deploy.sh`. Ligger i `/srv/dhr` hos Hetzner, samma maskin som statistiken. Kopia av databasen varje natt kl. 02:45.
- Inget sparas om en visning. Den som inte har spelat på 180 dagar tas bort.
