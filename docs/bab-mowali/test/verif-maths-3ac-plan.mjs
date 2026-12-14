// Recalcul indépendant des nombres de la carte maths-3ac-plan (node test/verif-maths-3ac-plan.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-3ac-plan.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
const A = [1, 2], B = [7, 10], p1 = x => 3 * x + 5, p2 = x => 2 * x + 9;
chk('translation : périmètre conservé', 12, D[0].frags[1].ans); chk('mot de passe porte 2 = 12', num(D[1].key.o[D[1].key.a]), 12);
chk('AB = 10', Math.hypot(B[0] - A[0], B[1] - A[1]), D[1].frags[1].ans);
const q = D[1].frags[2].o[D[1].frags[2].a].match(/-?\d+/g).map(Number); chk('milieu x = 4', (A[0] + B[0]) / 2, q[0]); chk('milieu y = 6', (A[1] + B[1]) / 2, q[1]);
chk('mot de passe porte 3 = 10', num(D[2].key.o[D[2].key.a]), 10);
chk('8 km : 29 DH', p1(8), D[2].frags[1].ans); chk('piège 8 × 3 = 24', 24, 8 * 3); chk('pas proportionnel : p(0) ≠ 0', p1(0) !== 0 ? 1 : 0, 1);
chk('20 DH ⇒ 5 km', (20 - 5) / 3, num(D[2].frags[2].o[D[2].frags[2].a]));
chk('mot de passe coffre = 29', num(D[3].key.o[D[3].key.a]), 29);
chk('prix égaux à 4 km', (9 - 5) / (3 - 2), 4); chk('… 17 DH chacun', p1(4), p2(4));
chk('court : taxi 1 moins cher', p1(1) < p2(1) ? 1 : 0, 1); chk('long : taxi 2 moins cher', p2(10) < p1(10) ? 1 : 0, 1);
const px = x => 40 + 30 * x, py = y => 140 - 4 * y; chk('dessin : croisement (160 ; 72)', px(4) * 1000 + py(p1(4)), 160072);
['maths-3ac-vecteurs-translation', 'maths-3ac-repere', 'maths-3ac-fonction-affine', 'maths-3ac-systemes'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q2] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q2); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
