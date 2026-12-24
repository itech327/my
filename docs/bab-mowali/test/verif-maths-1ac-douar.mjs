// Recalcul indépendant des nombres de la carte maths-1ac-douar (node test/verif-maths-1ac-douar.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-1ac-douar.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[a-z°\s]/gi, '').replace(',', '.'));
const opt = f => num(f.o[f.a]); const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// médiatrice : tout point (4, y) est à égale distance de A(0,0) et B(8,0)
const A = [0, 0], Bp = [8, 0]; for (const y of [0, 3, -5, 12]) chk('médiatrice y=' + y, dist([4, y], A), dist([4, y], Bp));
chk('MB = MA', 5, D[0].frags[1].ans); chk('AI = AB/2', 8 / 2, opt(D[0].frags[2]));
chk('mot de passe porte 2', 5, num(D[1].key.o[D[1].key.a]));
chk('diamètre fontaine', 2 * 3, 6); chk('diamètre r=7', 2 * 7, D[1].frags[1].ans); chk('rayon d=10', 10 / 2, opt(D[1].frags[2]));
chk('mot de passe porte 3', 6, num(D[2].key.o[D[2].key.a]));
// parallélogramme A(0,0) B(5,0) D(1.5,2.6) C = B + D − A
const P = { A: [0, 0], B: [5, 0], D: [1.5, 2.6] }; P.C = [P.B[0] + P.D[0], P.B[1] + P.D[1]];
chk('DC = AB', dist(P.D, P.C), dist(P.A, P.B)); chk('DC = 5', dist(P.D, P.C), 5);
const O1 = [(P.A[0] + P.C[0]) / 2, (P.A[1] + P.C[1]) / 2], O2 = [(P.B[0] + P.D[0]) / 2, (P.B[1] + P.D[1]) / 2]; chk('diagonales même milieu', dist(O1, O2), 0);
chk('AO = AC/2', 10 / 2, D[2].frags[1].ans); chk('angle B = 180 − 70', 180 - 70, opt(D[2].frags[2]));
chk('mot de passe coffre', 5, num(D[3].key.o[D[3].key.a]));
chk('coffre : périmètre 7×3 = 20 m', 2 * (7 + 3), 20); chk('coffre : 21 = aire', 7 * 3, 21);
['maths-1ac-mediatrice', 'maths-1ac-cercle', 'maths-1ac-parallelogramme', 'maths-1ac-perimetre-aire'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', D[i].id === id && !D[i].url ? 1 : 0, 1));
chk('chestCourse', C.chestCourse === 'Périmètre et aire' ? 1 : 0, 1);
for (const d of D) { if (!d.chest) { chk(d.id + ' pari', d.bet && d.bet.o.length >= 2 ? 1 : 0, 1); for (const f of d.frags) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options distinctes', new Set(f.o).size, 3); } } }
chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
