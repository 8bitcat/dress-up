// Dockans mått. Kläder, hår och smycken byggs runt samma siffror.
import { lerp } from './form.js';
export const PROFIL = [[2.36, .085, .085], [2.28, .088, .088], [2.22, .15, .115], [2.15, .235, .15], [2.02, .232, .178], [1.9, .205, .168], [1.74, .165, .138], [1.62, .2, .16], [1.5, .24, .19], [1.38, .238, .185], [1.28, .16, .13]];
export const KROPPAR = [{ b: 1, h: 1 }, { b: 1.16, h: .97 }, { b: .93, h: 1.06 }];
export const kroppen = (y, b = 1) => { for (let i = 1; i < PROFIL.length; i++) if (y >= PROFIL[i][0]) { const [y0, x0, z0] = PROFIL[i - 1], [y1, x1, z1] = PROFIL[i], t = Math.max(0, Math.min(1, (y0 - y) / (y0 - y1))), k = y > 2.24 ? 1 : b; return [lerp(x0, x1, t) * k, lerp(z0, z1, t) * k]; } return [.16 * b, .13 * b]; };
export const benet = (y, b = 1) => (y > .8 ? lerp(.078, .122, Math.min(1, (y - .8) / .5)) : y > .5 ? lerp(.082, .078, (y - .5) / .3) : lerp(.05, .082, Math.max(0, (y - .12) / .38))) * (y > .7 ? b : 1);
export const armen = (y) => (y > 1.74 ? lerp(.055, .07, (y - 1.74) / .4) : lerp(.045, .056, Math.max(0, (y - 1.36) / .38)));
const HOJD = 2.72, HR = [.43, .42, .4];
export const HUVUD = { y: HOJD, r: HR };
