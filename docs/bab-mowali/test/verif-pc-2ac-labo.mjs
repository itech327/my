// Recalcul indépendant des nombres de la carte pc-2ac-labo (node test/verif-pc-2ac-labo.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-2ac-labo.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[^0-9,.\-]/g, '').replace(',', '.'));
const o = (f) => f.o[f.a];
// Porte 1 : réfraction, modèle des leçons r = i ÷ n
const refr = (i, n) => i / n;
chk('r = 39 ÷ 1,3 = 30', refr(39, 1.3), D[0].frags[1].ans, 1e-9); chk('qcm verre 30 ÷ 1,5 = 20', refr(30, 1.5), num(o(D[0].frags[2])), 1e-9);
chk('déviation 39 − 30 = 9', 39 - refr(39, 1.3), 9, 1e-9); chk('r plus petit que i', refr(39, 1.3) < 39 ? 1 : 0, 1);
chk('mot de passe porte 2 = 30°', num(o(D[1].key)), 30); chk('piège 39 × 1,3 = 50,7', Math.round(39 * 1.3 * 10) / 10, num(D[1].key.o[1]));
chk('i ≤ 45° (modèle simplifié)', 39 <= 45 ? 1 : 0, 1);
// Porte 2 : air
const o2 = (v) => 0.21 * v;
chk('0,21 × 300 = 63', o2(300), D[1].frags[1].ans, 1e-9); chk('qcm 0,21 × 500 = 105', o2(500), num(o(D[1].frags[2])), 1e-9);
chk('piège diazote 0,78 × 500 = 390', 0.78 * 500, num(D[1].frags[2].o[1]), 1e-9); chk('piège reste 500 − 105 = 395', 500 - 105, num(D[1].frags[2].o[2]));
chk('mot de passe porte 3 = 63', num(o(D[2].key)), 63); chk('piège diazote 0,78 × 300 = 234', 0.78 * 300, num(D[2].key.o[1]), 1e-9);
chk('un cinquième de 300 ≈ 63', Math.round(300 / 5 / 10) * 10, Math.round(63 / 10) * 10);
// Porte 3 : tension
const T = 4 * 5, f = 1000 / T;
chk('T = 4 × 5 = 20 ms', T, 20); chk('f = 1 ÷ 0,02 = 50', f, D[2].frags[1].ans, 1e-9);
chk('qcm 150 ÷ √2 ≈ 106', Math.round(150 / Math.SQRT2), num(o(D[2].frags[2]))); chk('piège 150 × √2 ≈ 212', Math.round(150 * Math.SQRT2), num(D[2].frags[2].o[1]));
chk('325 ÷ √2 ≈ 230', Math.round(325 / Math.SQRT2), 230);
chk('mot de passe coffre = 50 Hz', num(o(D[3].key)), 50); chk('piège 1 ÷ 20 = 0,05', 1 / 20, num(D[3].key.o[2]), 1e-9);
// Dessin : oscilloscope, 2 périodes de 4 divisions
chk('dessin : 8 divisions de 25 px', 200 / 25, 8);
['pc-2ac-refraction', 'pc-2ac-air-composition', 'pc-2ac-tension-efficace', 'pc-2ac-couleurs-lumiere'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre = couleurs', D[3].chest ? 1 : 0, 1);
for (const d of D) { for (const fr of d.frags || []) { if (fr.t === 'num') chk(d.id + ' réponse positive', fr.ans > 0 ? 1 : 0, 1); if (fr.t === 'qcm') { chk(d.id + ' qcm 3 options', fr.o.length, 3); chk(d.id + ' qcm options distinctes', new Set(fr.o).size, 3); } }
  if (d.key) { chk(d.id + ' mot de passe : 3 options distinctes', new Set(d.key.o).size, 3); } }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
