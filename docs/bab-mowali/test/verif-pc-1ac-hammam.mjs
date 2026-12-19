// Recalcul indépendant des nombres de la carte pc-1ac-hammam (node test/verif-pc-1ac-hammam.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-1ac-hammam.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));

chk('ébullition 100 °C', 100, D[0].frags[1].ans); chk('mot de passe porte 2 = 100', num(D[1].key.o[D[1].key.a]), 100);
chk('ρ savon = 1,2', 120 / 100, D[1].frags[1].ans); chk('savon coule (1,2 > 1)', 1.2 > 1 ? 1 : 0, 1); chk('huile flotte (0,9 < 1)', 0.9 < 1 ? 1 : 0, 1);
chk('piège 100 ÷ 120 ≈ 0,83', Math.round(100 / 120 * 100) / 100, num(D[2].key.o[1])); chk('mot de passe porte 3 = 1,2', num(D[2].key.o[D[2].key.a]), 1.2);
chk('mélange 500 + 20 = 520', 500 + 20, D[2].frags[1].ans); chk('mot de passe coffre = 520', num(D[3].key.o[D[3].key.a]), 520);
chk('défi : 50 ÷ 40 = 1,25 > 1 (coule)', 50 / 40 > 1 ? 50 / 40 : 0, 1.25); chk('défi : 200 + 15 = 215', 200 + 15, 215);
const ids=['pc-1ac-changements-etat','pc-1ac-masse-volumique','pc-1ac-melanges'];
ids.forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
