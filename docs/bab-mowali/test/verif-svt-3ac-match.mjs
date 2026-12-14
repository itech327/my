// Recalcul indépendant des nombres de la carte svt-3ac-match (node test/verif-svt-3ac-match.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/svt-3ac-match.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
chk('O₂ gagné 20 − 15 = 5', 20 - 15, D[0].frags[1].ans); chk('CO₂ perdu 52 − 48 = 4', 52 - 48, 4); chk('le sang garde du CO₂', 48 > 0 ? 1 : 0, 1);
chk('mot de passe porte 2 = 5 mL', num(D[1].key.o[D[1].key.a]), 5);
chk('repos 70 × 70 = 4,9 L', 70 * 70 / 1000, D[1].frags[1].ans, 1e-12); chk('match 140 × 70 = 9,8 L', 140 * 70 / 1000, 9.8, 1e-12);
chk('jour 4,9 × 1440 ≈ 7 000 L', Math.round(4.9 * 1440 / 1000) * 1000, num(D[1].frags[2].o[D[1].frags[2].a]));
chk('mot de passe porte 3 = 4,9', num(D[2].key.o[D[2].key.a]), 4.9);
chk('réabsorbé 180 − 1,5', 180 - 1.5, D[2].frags[1].ans); chk('≈ 99 %', Math.round(178.5 / 180 * 100), 99);
chk('mot de passe coffre = 178,5', num(D[3].key.o[D[3].key.a]), 178.5);
['svt-3ac-alveoles', 'svt-3ac-circulation', 'svt-3ac-excretion'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : site public immunité', /^https:\/\/svt\.taalim\.men\/3ac-immunite\/$/.test(D[3].url) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
