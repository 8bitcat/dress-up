// ALLA siffror som styr tempot. Mäts av balansagenten (C:/GamesProjects/balansagenten, node krav.mjs dollhouserunway).
export const PLATSER = 6;                                   // dockor per visning
export const TID = { tema: 5, kla: 110, forsta: 60, catwalk: 7, resultat: 14, klaraVanta: 4 };   // sekunder
export const MAXNIVA = 40;
export const xpFor = (n) => 80 + 41 * n;                    // från nivå n till n + 1
export const BEL = { bas: 30, stjarna: 14, plats: [40, 25, 15], xpBas: 60, xpStjarna: 18, xpPlats: [45, 28, 15], nivaFaktor: 0.055, dagens: 1.5, forstaPlagg: 20, forstaVisning: 60 };
export const fakt = (niva) => 1 + BEL.nivaFaktor * (niva - 1);
export const PRIS = { bas: 128, niva: 0.055, mangd: { plagg: 1, stor: 1.35, pose: 1.2, scen: 2.6, monster: 1.1, farg: 1.3 } };
export const prisVid = (niva, slag = 'plagg') => Math.round(PRIS.bas * (1 + PRIS.niva * (niva - 1)) * PRIS.mangd[slag] / 5) * 5;
export const RUM = { kladkammaren: 1, kallaren: 1, salongen: 1, skrinet: 2, fargkoket: 3, vinden: 5 };   // nivån då rummet öppnar
export const LAGEN = { klassisk: 1, dagens: 2, tvafarger: 4, liga: 5, byte: 7, blixt: 9, duo: 11, hemligt: 13 };
export const SCENER = [['koksbordet', 1], ['spiselhyllan', 6], ['pianot', 12], ['vaxthuset', 14], ['badkaret', 20], ['manskenstaket', 28]];
export const POSER = [['nigning', 1], ['hand', 1], ['snurr', 1], ['stjarna', 4], ['kyss', 6], ['tanka', 8], ['hopp', 10], ['flygel', 13], ['kung', 17], ['robot', 21], ['balett', 26], ['triumf', 33]];
export const MONSTER = [['slat', 1], ['rand', 3], ['prick', 3], ['rut', 4], ['blom', 6], ['hjarta', 8], ['stjarna', 10], ['stick', 12], ['zigzag', 15], ['fjall', 18], ['leopard', 21], ['mane', 24], ['spets', 28], ['paljett', 32], ['frukt', 36]];
export const FARGER = [   // [id, [hex …], nivå]
  ['grund', ['#f6efe2', '#3a3347', '#d9534f', '#f0a43a', '#f5d564', '#6fae62', '#4f8fc9', '#8a63b8', '#ef8fb0', '#8a5a3c', '#a9b1bd', '#2f6f78'], 1],
  ['pastell', ['#fbd3dc', '#cfe8d5', '#cfdcf5', '#fbe7b8', '#e2d1f2', '#fbd0b4'], 5], ['host', ['#a63d2f', '#c9762b', '#7d7a35', '#5b3a2a', '#d9b98a', '#6b2f45'], 11],
  ['hav', ['#0f4c5c', '#2aa198', '#8fd6d0', '#f2c6a0', '#1f3a68', '#e8f4f2'], 16], ['neon', ['#ff3d81', '#28e0c8', '#c6ff3d', '#7a4dff', '#ff8a1f', '#1a1026'], 23], ['juvel', ['#8c1c3f', '#14654a', '#24388f', '#b98a1e', '#5a1f7a', '#d8d2e6'], 30]];
export const KOP = {   // en = permanent
  startpaket: { sek: 12, usd: '$0.99', en: 1, knappar: 600, kollektion: 'manmal' }, fingerborg: { sek: 59, usd: '$4.99', en: 1, bonus: 0.3 },
  opal: { sek: 39, usd: '$2.99', en: 1, kollektion: 'opal' }, frost: { sek: 39, usd: '$2.99', en: 1, kollektion: 'frost' },
  skog: { sek: 39, usd: '$2.99', en: 1, kollektion: 'skog' }, sol: { sek: 39, usd: '$2.99', en: 1, kollektion: 'sol' },
  knappburk: { sek: 29, usd: "$1.99", knappar: 1500 }, allt: { sek: 229, usd: '$19.99', en: 1, knappar: 5000, bonus: 0.3, alla: 1 } };
export const ERBJ = { tidigastPass: 3 };
export const MOSS = { iTimmen: 9, takTimmar: 8 };          // mössen i väggen syr knappar medan man är borta
export const GAVA = [40, 55, 70, 90, 'plagg', 120, 250];   // sju kort, ett per speldag
export const STREAK = { perDag: 0.05, tak: 0.3 };
export const UPPDRAG = { antal: 3, knappar: 45, alla: 60 };
export const STAMPEL = { sasong: 2, ovrigt: 1, plagg: [3, 7, 12, 18, 25, 33, 42, 52] };   // stämplar per visning och hur många som ger säsongens åtta plagg
export const INRED = [120, 220, 340, 480, 640, 800];          // möblerna i det egna rummet, billigast först. Första tapeten, golvet och sängen är gratis
export const KOLL_BEL = 150;                                // knappar när en kollektion är komplett
export const LIGA = { platser: 20, bel: [400, 250, 150, 80, 80, 40, 40, 40, 40, 40] };
