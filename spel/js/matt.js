// Dockans mått. Kläder, hår och smycken byggs runt samma siffror.
import { lerp } from './form.js';
export const PROFIL = [[2.36, .085, .085], [2.28, .088, .088], [2.22, .15, .115], [2.15, .235, .15], [2.02, .232, .178], [1.9, .205, .168], [1.74, .165, .138], [1.62, .2, .16], [1.5, .24, .19], [1.38, .238, .185], [1.28, .16, .13]];
export const KROPPAR = [{ b: 1, h: 1 }, { b: 1.16, h: .97 }, { b: .93, h: 1.06 }];
export const kroppen = (y, b = 1) => { for (let i = 1; i < PROFIL.length; i++) if (y >= PROFIL[i][0]) { const [y0, x0, z0] = PROFIL[i - 1], [y1, x1, z1] = PROFIL[i], t = Math.max(0, Math.min(1, (y0 - y) / (y0 - y1))), k = y > 2.24 ? 1 : b; return [lerp(x0, x1, t) * k, lerp(z0, z1, t) * k]; } return [.16 * b, .13 * b]; };
export const benet = (y, b = 1) => (y > .8 ? lerp(.078, .122, Math.min(1, (y - .8) / .5)) : y > .5 ? lerp(.082, .078, (y - .5) / .3) : lerp(.05, .082, Math.max(0, (y - .12) / .38))) * (y > .7 ? b : 1);
export const armen = (y) => (y > 1.74 ? lerp(.055, .07, (y - 1.74) / .4) : lerp(.045, .056, Math.max(0, (y - 1.36) / .38)));
const HOJD = 2.72, HR = [.43, .42, .4];
export const HUVUD = { y: HOJD, r: HR };
// huvudets yta: a = vinkel runt (0 = mitt fram), f = hur långt ner (0 = hjässan). Haka, kinder, näsa och läppar.
const klocka = (x, y, x0, y0, sx, sy) => Math.exp(-(((x - x0) / sx) ** 2) - ((y - y0) / sy) ** 2);
export const huvudyta = (a, f, k = 1) => { const S = Math.sin(a), C = Math.cos(a), sf = Math.sin(f), n = Math.max(0, f - 1.62), smal = 1 - Math.pow(n, 1.25) * .2, y0 = Math.cos(f) * HR[1] * (f > 1.6 ? 1.03 : 1); let x = S * sf * HR[0] * smal, z = C * sf * HR[2] * (1 - n * .1 * (C > 0 ? .4 : 1));
  if (C > 0) z += C * (.034 * klocka(x, y0, 0, -.112, .034, .034) + .012 * klocka(x, y0, 0, -.05, .026, .07) + .012 * klocka(x, y0, 0, -.235, .075, .03) + .01 * (klocka(x, y0, .2, -.14, .1, .08) + klocka(x, y0, -.2, -.14, .1, .08)) - .013 * (klocka(x, y0, .155, .0, .1, .08) + klocka(x, y0, -.155, 0, .1, .08)) + .014 * klocka(x, y0, 0, -.36, .09, .05)); return [x * k, HOJD + y0 * k, z * k]; };
export const HUVUDSKALA = .86, RESNING = 1.05;   // huvudet mot kroppen, och hur mycket längre dockan är än måtten
export const synlig = (y) => (y > 2.3 ? 2.3 + (y - 2.3) * HUVUDSKALA : y) * RESNING;
