// Recalcul indépendant des nombres de la carte maths-1ac-four (node test/verif-maths-1ac-four.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-1ac-four.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/DH|\s/g, '').replace('−', '-').replace(',', '.'));
const opt = f => num(f.o[f.a]);
chk('4 + 3 × 2 = 10', 4 + 3 * 2, 10); chk('piège gauche-droite 14', (4 + 3) * 2, 14);
chk('5 + 2 × 6', 5 + 2 * 6, D[0].frags[1].ans); chk('20 − 2 × 5', 20 - 2 * 5, opt(D[0].frags[2])); chk('piège 90', (20 - 2) * 5, num(D[0].frags[2].o[1]));
chk('mot de passe porte 2', 4 + 3 * 2, num(D[1].key.o[D[1].key.a]));
chk('5 × (2 + 4) = 30', 5 * (2 + 4), 5 * 2 + 5 * 4); chk('piège 14', 5 * 2 + 4, 14);
chk('7 × 12', 7 * 12, D[1].frags[1].ans); chk('7 × (10 + 2)', 7 * 10 + 7 * 2, 84); chk('3 × (10 − 2)', 3 * (10 - 2), opt(D[1].frags[2])); chk('piège 28', 3 * 10 - 2, num(D[1].frags[2].o[1]));
chk('mot de passe porte 3', 5 * (2 + 4), num(D[2].key.o[D[2].key.a]));
const p1 = 14 / 2; chk('prix 1 kg', p1, D[2].frags[1].ans); chk('6 kg = 42', 14 * (6 / 2), 6 * p1); chk('5 kg', 5 * p1, opt(D[2].frags[2])); chk('piège additif 18', 14 + 4, 18);
chk('mot de passe coffre', 14 * 3, num(D[3].key.o[D[3].key.a]));
chk('défi 1 : 2 + 3 × 4 = 14', 2 + 3 * 4, 14); chk('défi 2 : 4 × (5 + 3) = 32', 4 * 5 + 4 * 3, 4 * (5 + 3)); chk('défi 3 : 9 msemen = 18 DH', 6 * (9 / 3), 18);
['maths-1ac-priorites', 'maths-1ac-developpement', 'maths-1ac-proportionnalite'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', D[i].id === id && !D[i].url ? 1 : 0, 1));
chk('coffre défi sans leçon', D[3].chest && D[3].course === false ? 1 : 0, 1);
for (const d of D) { if (!d.chest) { chk(d.id + ' pari', d.bet && d.bet.o.length >= 2 ? 1 : 0, 1); for (const f of d.frags) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options distinctes', new Set(f.o).size, 3); } } }
chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
