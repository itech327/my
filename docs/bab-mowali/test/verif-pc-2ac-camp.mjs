// Recalcul indépendant des nombres de la carte pc-2ac-camp (node test/verif-pc-2ac-camp.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-2ac-camp.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));

chk('O₂ dans 10 L = 2,1', 0.21 * 10, D[0].frags[1].ans, 1e-12); chk('≈ un cinquième', Math.round(1 / 0.21), 5);
chk('mot de passe porte 2 = 2,1', num(D[1].key.o[D[1].key.a]), 2.1);
chk('2 H₂O : 6 atomes', 2 * 3, D[1].frags[1].ans); chk('3 CO₂ : 9 atomes', 3 * 3, 9); chk('mot de passe porte 3 = 9', num(D[2].key.o[D[2].key.a]), 9);
chk('12 + 32 = 44 g', 12 + 32, D[2].frags[1].ans); chk('mot de passe coffre = 44 g', num(D[3].key.o[D[3].key.a]), 44);
chk('défi : O₂ dans 50 L = 10,5', 0.21 * 50, 10.5, 1e-12); chk('défi : 4 H₂O = 12 atomes', 4 * 3, 12);
const ids=['pc-2ac-air-composition','pc-2ac-molecules-atomes','pc-2ac-combustions'];
ids.forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
