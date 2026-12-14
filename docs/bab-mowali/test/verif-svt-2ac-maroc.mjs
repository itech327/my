// Recalcul indépendant des nombres de la carte svt-2ac-maroc (node test/verif-svt-2ac-maroc.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/svt-2ac-maroc.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
const km = (cmAn, ans) => cmAn * ans / 100000, racc = (v, ma) => 10 * v * ma, dist = dt => 8.4 * dt;
chk('2 cm/an × 1 Ma = 20 km', km(2, 1e6), D[0].frags[1].ans); chk('mot de passe porte 2 = 20 km', num(D[1].key.o[D[1].key.a]), 20);
chk('Δt 10 s ⇒ 84 km', dist(10), D[1].frags[1].ans, 1e-9); chk('Δt 15 s ⇒ 126 km', dist(15), 126, 1e-9);
chk('P à 120 km : 20 s', 120 / 6, num(D[1].frags[2].o[D[1].frags[2].a])); chk('piège 120 ÷ 3,5 ≈ 34', Math.round(120 / 3.5), num(D[1].frags[2].o[2]));
chk('mot de passe porte 3 = 126 km', num(D[2].key.o[D[2].key.a]), 126);
chk('2 cm/an × 10 Ma = 200 km', racc(2, 10), D[2].frags[1].ans); chk('0,5 cm/an × 20 Ma = 100 km', racc(0.5, 20), 100);
chk('règle 1 cm/an = 10 km/Ma', km(1, 1e6), 10); chk('mot de passe coffre = 100 km', num(D[3].key.o[D[3].key.a]), 100);
chk('coffre 250 − 150 = 100 km (cohérent)', 250 - 150, 100);
['svt-2ac-tectonique-3d', 'svt-2ac-seismes', 'svt-2ac-chaines-montagnes', 'svt-2ac-deformations'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
