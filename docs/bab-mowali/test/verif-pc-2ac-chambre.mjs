// Recalcul indépendant des nombres de la carte pc-2ac-chambre (node test/verif-pc-2ac-chambre.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-2ac-chambre.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  °]/g, '').replace(',', '.'));
const ombre = (a, d, L) => a * L / d;
chk('ombre 5 × 75 ÷ 25 = 15', ombre(5, 25, 75), D[0].frags[1].ans); chk('balle plus près ⇒ ombre plus grande', ombre(5, 15, 75) > ombre(5, 25, 75) ? 1 : 0, 1);
chk('qcm : balle à 50 cm ⇒ 7,5', ombre(5, 50, 75), num(D[0].frags[2].o[D[0].frags[2].a]));
chk('mot de passe porte 2 = 15', num(D[1].key.o[D[1].key.a]), 15); chk('piège inverse 5 × 25 ÷ 75 ≈ 1,7', Math.round(5 * 25 / 75 * 10) / 10, num(D[1].key.o[2]));
chk('incidence 90 − 30 = 60', 90 - 30, D[1].frags[1].ans); chk('réflexion = incidence ⇒ 30° avec le miroir', 90 - 60, 30);
chk('image à 2 + 2 = 4 m', 2 + 2, num(D[1].frags[2].o[D[1].frags[2].a]));
chk('mot de passe porte 3 = 60°', num(D[2].key.o[D[2].key.a]), 60);
chk('deux lampes ⇒ deux ombres', 2, D[2].frags[1].ans); chk('mot de passe coffre : pénombre', D[3].key.a, 0);
const svg = C.ill.miroir.match(/x1="74" y1="80" x2="160" y2="130"/); chk('dessin : rayon à 30° du miroir', svg ? Math.round(Math.atan2(50, 86) * 180 / Math.PI) : 0, 30);
['pc-2ac-propagation-lumiere', 'pc-2ac-reflexion-miroir-3d', 'pc-2ac-ombre-penombre-3d', 'pc-2ac-lentilles'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
