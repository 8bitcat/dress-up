// Spelversionen och adresserna. Självuppdatering: node tools/slapp.mjs X.Y.Z "…"
export const VERSION = '1.0.0';
export const WEB = 'https://8bitcat.github.io/dress-up/';
export const APP_STORE_ID = '6851697766';
export const BUNDLE = 'io.eightbitcat.dollhouserunway';
export const STATS_APP = 'dollhouserunway';
// ?server=http://127.0.0.1:8931 gäller bara när spelet körs lokalt i webbläsaren
export const SERVER = (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && location.protocol === 'http:' && new URLSearchParams(location.search).get('server')) || 'https://dollhouserunway.8bitcat.io';
