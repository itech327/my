// Recalcul indépendant des nombres de la carte maths-3ac-riad (node test/verif-maths-3ac-riad.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-3ac-riad.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
chk('(3 + 2)² = 25', (3 + 2) ** 2, 25); chk('x² + 4x + 4 (x = 3)', 9 + 12 + 4, 25); chk('erreur de Lina x² + 4 = 13', 9 + 4, 13);
chk('103² = 10609', 103 ** 2, D[0].frags[1].ans); chk('(a − 5)² (a = 8)', (8 - 5) ** 2, 64 - 80 + 25);
chk('mot de passe porte 2 = 25', num(D[1].key.o[D[1].key.a]), 25);
chk('√50 = 5√2', Math.sqrt(50), 5 * Math.sqrt(2), 1e-12); chk('√50 ≈ 7,07', Math.round(Math.sqrt(50) * 100) / 100, 7.07); chk('25² = 625', 25 ** 2, 625);
chk('√72 = 6√2', Math.sqrt(72), D[1].frags[1].ans * Math.sqrt(2), 1e-12); chk('√(16 + 9) = 5', Math.sqrt(16 + 9), num(D[1].frags[2].o[D[1].frags[2].a]));
chk('mot de passe porte 3 = 6', num(D[2].key.o[D[2].key.a]), 6);
chk('MN = 10 × 3/5 = 6', 10 * 3 / 5, D[2].frags[1].ans); chk('AN = 12 × 2/8 = 3', 12 * 2 / 8, num(D[2].frags[2].o[D[2].frags[2].a]));
const A = [160, 18], B = [50, 138], k = 3 / 5; chk('dessin : M sur [AB] à 3/5', (A[0] + k * (B[0] - A[0])) * 1000 + (A[1] + k * (B[1] - A[1])), 94090);
chk('mot de passe coffre = 6 m', num(D[3].key.o[D[3].key.a]), 6);
chk('défi : (x + 3)² (x = 2)', (2 + 3) ** 2, 4 + 12 + 9); chk('défi : √48 = 4√3', Math.sqrt(48), 4 * Math.sqrt(3), 1e-12); chk('défi : MN = 15 × 2/5 = 6', 15 * 2 / 5, 6);
['maths-3ac-identites-remarquables', 'maths-3ac-racine-carree', 'maths-3ac-thales'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
