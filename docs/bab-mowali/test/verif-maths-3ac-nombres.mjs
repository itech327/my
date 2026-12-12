// Recalcul indépendant des nombres de la carte maths-3ac-nombres (node test/verif-maths-3ac-nombres.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-3ac-nombres.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
// Porte 1 : identités.
chk('101² = 10 201', 101 ** 2, 10201); chk('(100+1)² développé', 10000 + 200 + 1, 10201); chk('mot de passe porte 2', num(D[1].key.o[D[1].key.a]), 10201);
chk('99² = 9 801', 99 ** 2, D[0].frags[1].ans); for (const x of [-2, 0, 3.5]) { chk('(2x+1)² pour x=' + x, (2 * x + 1) ** 2, 4 * x * x + 4 * x + 1); chk('(x+3)² pour x=' + x, (x + 3) ** 2, x * x + 6 * x + 9); }
chk('(a+b)² ≠ a²+b² (a=b=1)', (1 + 1) ** 2 === 1 + 1 ? 1 : 0, 0);
// Porte 2 : racine carrée.
chk('√50 = 5√2', Math.sqrt(50), 5 * Math.SQRT2, 1e-12); chk('√50 ≈ 7,07', Math.round(Math.sqrt(50) * 100) / 100, 7.07); chk('7² = 49', 49, 7 ** 2); chk('manque 1 m²', 50 - 49, 1);
chk('√144 = 12', Math.sqrt(144), D[1].frags[1].ans); chk('mot de passe porte 3', num(D[2].key.o[D[2].key.a]), 12);
chk('√(9+16) = 5 ≠ 7', Math.sqrt(9 + 16), 5);
// Porte 3 : ordre.
chk('(5√2)² = 50 > 49', (5 * Math.SQRT2) ** 2 > 49 ? 1 : 0, 1); chk('mot de passe coffre = 5√2', D[3].key.a, 0);
chk('5 < √30 < 6', (5 < Math.sqrt(30) && Math.sqrt(30) < 6) ? 1 : 0, 1); chk('réponse 6', D[2].frags[1].ans, 6);
const v = [3 * Math.sqrt(5), 6, Math.sqrt(35)]; chk('3√5 le plus grand', v.indexOf(Math.max(...v)), D[2].frags[2].a);
chk('ordre inversé par c < 0', (2 * -3 > 5 * -3) ? 1 : 0, 1);
// Coffre : prix proportionnel.
for (const a of [10, 25, 50]) chk('prix ' + a + ' m²', 120 * a, { 10: 1200, 25: 3000, 50: 6000 }[a]);
// Liens et structure.
chk('porte 2 : leçon Pro racine carrée', (!D[1].url && D[1].id === 'maths-3ac-racine-carree') ? 1 : 0, 1);
chk('coffre : leçon Pro fonction linéaire', (!D[3].url && D[3].id === 'maths-3ac-fonction-lineaire') ? 1 : 0, 1);
chk('porte 1 : leçon Pro identités remarquables', (!D[0].url && D[0].id === 'maths-3ac-identites-remarquables') ? 1 : 0, 1);
chk('porte 3 : leçon Pro ordre et opérations', (!D[2].url && D[2].id === 'maths-3ac-ordre') ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
