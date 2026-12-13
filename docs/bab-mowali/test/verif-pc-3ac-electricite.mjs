// Recalcul indépendant des nombres de la carte pc-3ac-electricite (node test/verif-pc-3ac-electricite.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-3ac-electricite.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
// Porte 1 : loi d'Ohm.
chk('R = 220/2 = 110', 220 / 2, 110); chk('mot de passe porte 2', num(D[1].key.o[D[1].key.a]), 110);
chk('I = 12/100', 12 / 100, D[0].frags[1].ans, 1e-12); chk('10 + 10 = 20 Ω', 20, num(D[0].frags[2].o[D[0].frags[2].a]));
chk('dérivation : 10//10 = 5 < 10', 1 / (1 / 10 + 1 / 10) < 10 ? 1 : 0, 1);
// Porte 2 : puissance.
chk('P = 220 × 2 = 440', 220 * 2, 440); chk('mot de passe porte 3', num(D[2].key.o[D[2].key.a]), 440);
chk('I bouilloire = 2200/220', 2200 / 220, D[1].frags[1].ans); chk('2000 W ⇒ ≈ 9 A', Math.round(2000 / 220), 9);
// Porte 3 : énergie.
chk('5 × 30 = 150 h', 5 * 30, 150); chk('0,44 × 150 = 66 kWh', 0.44 * 150, 66, 1e-9); chk('66 × 1,20 = 79,20 DH', 66 * 1.2, 79.2, 1e-9);
chk('mot de passe coffre = 66', num(D[3].key.o[D[3].key.a]), 66); chk('1 kW × 3 h', 1 * 3, D[2].frags[1].ans);
chk('2 kW × 0,5 h = 1 ≠ 2', 2 * 0.5, 1); const e = [0.1 * 10, 2 * 0.25, 0.06 * 5]; chk('qcm : lampe 1 kWh la plus grande', e.indexOf(Math.max(...e)), D[2].frags[2].a);
// Coffre : vitesse moyenne.
chk('12 km en 40 min = 18 km/h', 12 / (40 / 60), 18, 1e-9); chk('erreur « 100 minutes » = 30', 12 / 40 * 100, 30, 1e-9);
// Liens Pro.
const ids = ['pc-3ac-loi-ohm', 'pc-3ac-puissance-electrique', 'pc-3ac-energie-electrique', 'pc-3ac-vitesse-moyenne'];
D.forEach((d, i) => chk('porte ' + (i + 1) + ' : leçon Pro ' + ids[i], (!d.url && d.id === ids[i]) ? 1 : 0, 1));
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
