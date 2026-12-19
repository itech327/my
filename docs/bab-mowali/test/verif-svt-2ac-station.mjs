// Recalcul indépendant des nombres de la carte svt-2ac-station (node test/verif-svt-2ac-station.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/svt-2ac-station.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));

const km = (v, ma) => 10 * v * ma;
chk('1 cm/an × 3 Ma = 30 km', km(1, 3), 30); chk('2 cm/an × 5 Ma = 100 km', km(2, 5), D[0].frags[1].ans);
chk('mot de passe porte 2 = 30 km', num(D[1].key.o[D[1].key.a]), 30);
chk('magnitude 5 → 7 : × 100', 10 ** (7 - 5), 100); chk('Δt 20 s ⇒ 168 km', 8.4 * 20, D[1].frags[1].ans, 1e-9); chk('magnitude 4 → 6 : × 100', 10 ** 2, num(D[1].frags[2].o[D[1].frags[2].a]));
chk('mot de passe porte 3 = 100', num(D[2].key.o[D[2].key.a]), 100);
chk('30 − 24 = 6 km', 30 - 24, D[2].frags[1].ans); chk('mot de passe coffre = 6 km', num(D[3].key.o[D[3].key.a]), 6);
chk('défi : 1 cm/an × 5 Ma = 50 km', km(1, 5), 50); chk('défi : Δt 10 s ⇒ 84 km', 8.4 * 10, 84, 1e-9);
const ids=['svt-2ac-tectonique','svt-2ac-seismes','svt-2ac-deformations'];
ids.forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
