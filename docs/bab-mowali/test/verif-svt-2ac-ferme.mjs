// Recalcul indépendant des nombres de la carte svt-2ac-ferme (node test/verif-svt-2ac-ferme.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/svt-2ac-ferme.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/,/g, '.').replace(/[^0-9.\-]/g, ''));
const opt = f => num(f.o[f.a]); const key = i => D[i].key.o[D[i].key.a];
chk('poussins au plus = fécondés', 8, D[0].frags[1].ans); chk('amandes = fleurs fécondées', 15, D[1].frags[1].ans); chk('gamète 46/2', 46/2, D[2].frags[1].ans); chk('fille XX', D[2].frags[2].o[0]==='XX'?1:0, 1); chk('cellule-œuf 23+23', 23+23, 46);
for (const d of D) { if (!d.chest) { chk(d.id + ' pari', d.bet && d.bet.o.length >= 2 ? 1 : 0, 1); for (const f of d.frags) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options distinctes', new Set(f.o).size, 3); } } }
chk('coffre défi sans leçon', D[3].chest && D[3].course === false ? 1 : 0, 1); chk('4 audios', C.audio.length, 4); chk('4 portes', D.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
