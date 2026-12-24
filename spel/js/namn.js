// Namnen dockorna kan ha. Bara ord ur listorna, så ingen kan skriva något själv. Används av både spelet och servern.
import { HUSDOCKOR } from './visning.js';
export const EFTER = ['Velvet', 'Tulle', 'Tweed', 'Satin', 'Denim', 'Paisley', 'Chiffon', 'Flannel', 'Gingham', 'Organza', 'Corduroy', 'Taffeta', 'Merino', 'Brocade', 'Muslin', 'Cotton'], FORN = [...HUSDOCKOR, 'Ottilia', 'Juni', 'Hugo', 'Minna', 'Alva', 'Theo', 'Isolde', 'Bruno', 'Nelly', 'Viggo', 'Saga', 'Milo'];
export const namnFor = (n) => `${FORN[Math.abs(n * 7 + 3) % FORN.length]} ${EFTER[Math.abs(n * 5 + (n >> 3)) % EFTER.length]}`;
export const nyttNamn = () => namnFor(Math.floor(Math.random() * 9999)); export const giltigtNamn = (s) => { const [a, b, c] = String(s || '').split(' '); return FORN.includes(a) && EFTER.includes(b) && !c; };
