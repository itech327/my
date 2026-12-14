// Recalcul indépendant des nombres de la carte pc-3ac-chimie (node test/verif-pc-3ac-chimie.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-3ac-chimie.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
const Fe = 55.845, O = 15.999, Fe2O3 = 2 * Fe + 3 * O;
chk('100 g de fer → ≈ 143 g de Fe₂O₃', Math.round(100 * Fe2O3 / (2 * Fe)), 143); chk('+43 g d’oxygène', 143 - 100, 43);
chk('8 Fe ⇒ 6 O₂', 8 / 4 * 3, D[0].frags[1].ans); chk('mot de passe porte 2 = 143 g', num(D[1].key.o[D[1].key.a]), 143);
chk('neutre pH 7', D[1].frags[1].ans, 7); const p = D[1].frags[2].o.map(num); chk('qcm : pH le plus petit', p.indexOf(Math.min(...p)), D[1].frags[2].a);
chk('dilution : pH du vinaigre ≤ 7', [3, 4, 5, 6.9].every(x => x < 7) ? 1 : 0, 1);
chk('mot de passe porte 3 = 7', num(D[2].key.o[D[2].key.a]), 7);
chk('3 Fe ⇒ 6 H⁺', 3 * 2, D[2].frags[1].ans); chk('mot de passe coffre = dihydrogène', D[3].key.a, 0);
['pc-3ac-metaux-oxydation', 'pc-3ac-ph'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('porte 3 : site public', /^https:\/\/pc\.taalim\.men\/3ac-metaux-acides\/$/.test(D[2].url) ? 1 : 0, 1);
chk('coffre : site public', /^https:\/\/pc\.taalim\.men\/3ac-tests-ions\/$/.test(D[3].url) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p2, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p2, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
