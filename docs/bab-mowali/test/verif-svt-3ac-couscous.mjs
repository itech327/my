// Recalcul indépendant des nombres de la carte svt-3ac-couscous (node test/verif-svt-3ac-couscous.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/svt-3ac-couscous.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));

chk('50 % de 200 g = 100 g', 0.5 * 200, D[0].frags[1].ans); chk('mot de passe porte 2 = 100 g', num(D[1].key.o[D[1].key.a]), 100);
chk('optimum 37 °C', 37, D[1].frags[1].ans); chk('mot de passe porte 3 = 37', num(D[2].key.o[D[2].key.a]), 37);
chk('O₂ gardé : 5 % de 500 = 25 mL', (21 - 16) / 100 * 500, D[2].frags[1].ans, 1e-9); chk('CO₂ × 100', 4 / 0.04, num(D[2].frags[2].o[D[2].frags[2].a]), 1e-9);
chk('mot de passe coffre = 25 mL', num(D[3].key.o[D[3].key.a]), 25); chk('défi : 10 L ⇒ 0,5 L', 0.05 * 10, 0.5, 1e-12);
const ids=['svt-3ac-digestion','svt-3ac-amylase','svt-3ac-echanges-gazeux'];
ids.forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
