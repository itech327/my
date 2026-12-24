// Recalcul indépendant des nombres de la carte maths-1ac-ifrane (node test/verif-maths-1ac-ifrane.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-1ac-ifrane.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  °C]/g, '').replace('−', '-').replace(',', '.'));
chk('−5 < −2', -5 < -2 ? 1 : 0, 1); chk('écart −5 → −2 = 3', -2 - (-5), D[0].frags[1].ans);
const o = D[0].frags[2].o.map(num); chk('qcm : plus petit −4', o.indexOf(Math.min(...o)), D[0].frags[2].a);
chk('mot de passe porte 2 = −5', num(D[1].key.o[D[1].key.a]), -5);
chk('−4 + 7 = 3', -4 + 7, D[1].frags[1].ans); chk('piège −4 − 7 = −11', -4 - 7, num(D[2].key.o[1])); chk('−6 + 2 = −4', -6 + 2, num(D[1].frags[2].o[D[1].frags[2].a]));
chk('mot de passe porte 3 = 3', num(D[2].key.o[D[2].key.a]), 3);
chk('3 − 8 = −5', 3 - 8, -5); chk('3 − (−5) = 8', 3 - (-5), D[2].frags[1].ans); chk('−2 − 3 = −5', -2 - 3, num(D[2].frags[2].o[D[2].frags[2].a]));
chk('mot de passe coffre = 8', num(D[3].key.o[D[3].key.a]), 8); chk('coffre : (−3) × (−2) = 6', (-3) * (-2), 6);
['maths-1ac-relatifs', 'maths-1ac-addition-relatifs', 'maths-1ac-soustraction-relatifs', 'maths-1ac-multiplication-relatifs'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
for (const d of D) { if (!d.chest) chk(d.id + ' pari', d.bet && d.bet.o.length >= 2 ? 1 : 0, 1); for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); } }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
