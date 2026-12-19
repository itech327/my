// Recalcul indépendant des nombres de la carte pc-3ac-piscine (node test/verif-pc-3ac-piscine.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-3ac-piscine.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));

chk('6 O₂ ⇒ 8 Fe', 6 / 3 * 4, D[0].frags[1].ans); chk('mot de passe porte 2 = 8 Fe', num(D[1].key.o[D[1].key.a]), 8);
chk('8,1 basique', 8.1 > 7 ? 1 : 0, 1); chk('baisse 8,1 − 7,6 = 0,5', 8.1 - 7.6, D[1].frags[1].ans, 1e-9); chk('mot de passe porte 3 = 0,5', num(D[2].key.o[D[2].key.a]), 0.5);
chk('3 Fe³⁺ ⇒ 9 OH⁻', 3 * 3, D[2].frags[1].ans); chk('mot de passe coffre = 9', num(D[3].key.o[D[3].key.a]), 9);
const ids=['pc-3ac-metaux-oxydation','pc-3ac-ph','pc-3ac-tests-ions'];
ids.forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
