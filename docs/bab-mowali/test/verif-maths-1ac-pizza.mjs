// Recalcul indépendant des nombres de la carte maths-1ac-pizza (node test/verif-maths-1ac-pizza.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-1ac-pizza.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
// Porte 1 : décimaux.
chk('1,8 > 1,75', 1.8 > 1.75 ? 1 : 0, 1); chk('mot de passe porte 2 = 1,8', num(D[1].key.o[D[1].key.a]), 1.8);
chk('0,7 > 0,65', 0.7 > 0.65 ? 1 : 0, 1); chk('3,09 < 3,1', 3.09 < 3.1 ? 1 : 0, 1);
chk('milieu de 2,4 et 2,5', (2.4 + 2.5) / 2, D[0].frags[1].ans, 1e-12);
const q1 = D[0].frags[2].o.map(num); chk('qcm : 0,9 le plus grand', q1.indexOf(Math.max(...q1)), D[0].frags[2].a);
// Porte 2 : fractions.
chk('3/6 = 1/2', 3 / 6, 1 / 2); chk('3/4 = 9/12', 3 / 4, D[1].frags[1].ans / 12); chk('mot de passe porte 3 = 9', num(D[2].key.o[D[2].key.a]), 9);
chk('8/12 = 2/3', 8 / 12, 2 / 3); chk('2/3 ≠ 3/4', 2 / 3 === 3 / 4 ? 1 : 0, 0); chk('3/5 = 6/10', 3 / 5, 6 / 10);
// Porte 3 : angles.
chk('360/8 = 45', 360 / 8, 45); chk('360/6 = 60', 360 / 6, D[2].frags[1].ans); chk('mot de passe coffre = 45°', num(D[3].key.o[D[3].key.a]), 45);
chk('120° obtus', (120 > 90 && 120 < 180) ? 1 : 0, 1);
chk('porte 3 : site public', /^https:\/\/maths\.taalim\.men\/1ac-angles\/$/.test(D[2].url) ? 1 : 0, 1);
// Coffre : (180 − 45) ÷ 2.
chk('angles du bord = 67,5°', (180 - 45) / 2, 67.5);
// Liens Pro.
chk('porte 1 : leçon Pro', (!D[0].url && D[0].id === 'maths-1ac-nombres-decimaux') ? 1 : 0, 1);
chk('porte 2 : leçon Pro', (!D[1].url && D[1].id === 'maths-1ac-fractions-egales') ? 1 : 0, 1);
chk('coffre : leçon Pro', (!D[3].url && D[3].id === 'maths-1ac-somme-angles') ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
