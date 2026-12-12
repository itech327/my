// Recalcul indépendant des nombres de la carte maths-2ac-espace (node test/verif-maths-2ac-espace.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-2ac-espace.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
// Porte 1 : patron du pavé 10 × 6 × 4.
chk('aire du pavé = 248 cm²', 2 * (10 * 6 + 10 * 4 + 6 * 4), 248); chk('cube 3 cm : 54 cm²', 6 * 3 * 3, D[0].frags[1].ans);
chk('prisme triangulaire : 5 faces', 2 + 3, 5); chk('mot de passe porte 2 = 54', num(D[1].key.o[D[1].key.a]), 54);
// Porte 2 : volumes.
const Vcyl = (r, h) => Math.PI * r * r * h, Vcone = (r, h) => Vcyl(r, h) / 3;
chk('3 cornets remplissent le pot', Vcyl(4, 10) / Vcone(4, 10), 3, 1e-12); chk('mot de passe porte 3 = 3', num(D[2].key.o[D[2].key.a]), 3);
chk('pyramide 12 × 5 ÷ 3 = 20', 12 * 5 / 3, D[1].frags[1].ans); chk('cône r=3 h=4 : 12π', Vcone(3, 4) / Math.PI, 12, 1e-12);
chk('h × 2 → V × 2', (12 * 10 / 3) / (12 * 5 / 3), 2);
// Porte 3 : patron du cône.
chk('arc r=4 : 2π×4 ≈ 25,1', Math.round(2 * Math.PI * 4 * 10) / 10, D[2].frags[1].ans);
chk('arc r=5 : ≈ 31,4', Math.round(2 * Math.PI * 5 * 10) / 10, 31.4); chk('mot de passe coffre = 31,4', num(D[3].key.o[D[3].key.a]), 31.4);
chk('angle du secteur ≈ 138°', Math.round(360 * 5 / 13), 138);
// Coffre : hauteur = √(13² − 5²) = 12.
chk('hauteur du chapeau = 12 cm', Math.sqrt(13 ** 2 - 5 ** 2), 12);
// Liens et structure.
chk('portes 1 et 3 : leçon Pro patrons', (!D[0].url && !D[2].url && D[0].id === 'maths-2ac-patrons-3d' && D[2].id === 'maths-2ac-patrons-3d') ? 1 : 0, 1);
chk('porte 2 : leçon Pro pyramides et cônes', (!D[1].url && D[1].id === 'maths-2ac-pyramides-cones') ? 1 : 0, 1);
chk('coffre : leçon Pro Pythagore 3D', (!D[3].url && D[3].id === 'maths-3ac-pythagore-3d') ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.title + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.title + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
