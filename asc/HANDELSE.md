# Händelse i App Store (p6), skapas när 1.0.1 är ute

Verktyg: kopiera `D:\GamesProjects\mobilfabriken\app\tools\asc-event.mjs` (app-id 6851697766). Kräver READY_FOR_SALE, och säsongen finns först i 1.0.1.

- **Vilken säsong:** den månad händelsen startar i (`spel/js/teman.js`, SASONG): januari Nyårsfesten, februari Alla hjärtans dag, mars Vårfesten. Högst 31 dagar.
- **Badge:** SPECIAL_EVENT. Gratis att delta (NO_COST_ASSOCIATED), alla länder utom Kina.
- **Bilder:** kort 1920×1080 och sida 1080×1920 ur säsongens scen, på 15 språk, utan text i bilden.
- **Länk:** URL-schemat finns i Info.plist, men spelet lyssnar inte på det än. Appen öppnas ändå på startsidan, där säsongens knapp syns.
