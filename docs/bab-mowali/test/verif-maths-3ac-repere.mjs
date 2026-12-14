// Recalcul indépendant des nombres de la carte maths-3ac-repere (node test/verif-maths-3ac-repere.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-3ac-repere.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
const A = [4, 5], B = [12, 11], dist = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]), mil = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const pente = (P, Q) => (Q[1] - P[1]) / (Q[0] - P[0]);
chk('AB = 10 m', dist(A, B), 10); chk('milieu de [AB] = (8 ; 8)', mil(A, B)[0] + mil(A, B)[1] * 100, 808);
chk('porte 1 : EF = 5', dist([2, 1], [5, 5]), D[0].frags[1].ans); chk('porte 1 : milieu de [CD]', mil([2, 6], [8, 10])[0] * 100 + mil([2, 6], [8, 10])[1], 508);
chk('porte 2 : vecteur AB = (8 ; 6)', (B[0] - A[0]) * 100 + (B[1] - A[1]), 806); chk('C′ abscisse = 10', 2 + 8, D[1].frags[1].ans); chk('C′ ordonnée = 9', 3 + 6, 9);
chk('porte 3 : a = 0,75', pente(A, B), 0.75); chk('porte 3 : b = 2', A[1] - 0.75 * A[0], 2);
chk('porte 3 : f(2)=7, f(6)=19 ⇒ a = 3', pente([2, 7], [6, 19]), D[2].frags[1].ans); chk('f(4) = 5 pour 0,75x + 2', 0.75 * 4 + 2, num(D[2].frags[2].o[D[2].frags[2].a]));
chk('défi : 0,75x + 2 = 0,25x + 6 ⇒ x = 8', (6 - 2) / (0.75 - 0.25), 8); chk('défi : y = 8, c’est le milieu M', 0.75 * 8 + 2, mil(A, B)[1]); chk('défi : second drone y(8) = 8', 0.25 * 8 + 6, 8);
chk('mot de passe porte 2 : Pythagore', D[1].key.a, 0); chk('mot de passe porte 3 : vecteur (8 ; 6)', D[2].key.o[D[2].key.a] === '(8 ; 6)' ? 1 : 0, 1);
chk('mot de passe coffre : ordonnée à l’origine', D[3].key.a, 0);
['maths-3ac-repere', 'maths-3ac-vecteurs-translation', 'maths-3ac-fonction-affine'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4); chk('coffre sans leçon', D[3].course === false && D[3].chest ? 1 : 0, 1);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
