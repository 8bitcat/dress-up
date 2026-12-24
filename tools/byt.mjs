// Hjälp för exakta byten: import { byt } from './byt.mjs'; byt('spel/js/x.js', [[gammalt, nytt], …]). Varje gammalt måste finnas exakt en gång.
import fs from 'node:fs';
export function byt(f, l) { let s = fs.readFileSync(f, 'utf8'); let fel = 0; for (const [a, b] of l) { const n = s.split(a).length - 1; if (n !== 1) { console.log('FEL', f, n, a.slice(0, 90)); fel++; continue; } s = s.replace(a, () => b); } if (fel) process.exitCode = 1; else { fs.writeFileSync(f, s); console.log('ok', f, l.length); } }
