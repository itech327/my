// Recalcul indépendant des nombres de la carte pc-3ac-mecanique (node test/verif-pc-3ac-mecanique.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-3ac-mecanique.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/\s/g, '').replace(',', '.'));
// Porte 1 : vitesse moyenne.
chk('240 km / 3 h = 80 km/h', 240 / 3, 80); chk('mot de passe porte 2 = 80', num(D[1].key.o[D[1].key.a]), 80);
chk('1 m/s = 3,6 km/h', 3600 / 1000, 3.6); chk('9 km en 0,5 h = 18', 9 / 0.5, D[0].frags[1].ans);
chk('72 km/h = 20 m/s', 72 / 3.6, num(D[0].frags[2].o[D[0].frags[2].a]), 1e-12);
chk('pas de vitesse 80 forcée : 120 > 80 > 0', (120 > 80 && 80 > 0) ? 1 : 0, 1);
// Porte 2 : équilibre.
chk('tension = poids = 6 N', 6, D[1].frags[1].ans); chk('mot de passe porte 3 = 6 N', num(D[2].key.o[D[2].key.a]), 6);
chk('somme des forces nulle', 6 + (-6), 0);
// Porte 3 : masse et poids, g = 9,8 N/kg.
const g = 9.8; chk('25 × 9,8 = 245 N', 25 * g, 245, 1e-9); chk('2 × 9,8 = 19,6 N', 2 * g, D[2].frags[1].ans, 1e-9);
chk('Lune : 25 × 1,6 = 40 N', 25 * 1.6, 40, 1e-9); chk('masse inchangée sur la Lune', num(D[2].frags[2].o[D[2].frags[2].a]), 25);
chk('mot de passe coffre g = 245 / 25 = 9,8', 245 / 25, num(D[3].key.o[D[3].key.a]), 1e-9);
// Coffre : énergie cinétique, vitesse × 2 → énergie × 4 (réponse gardée pour la leçon).
const Ec = (m, kmh) => 0.5 * m * (kmh / 3.6) ** 2; chk('Ec(100) / Ec(50) = 4', Ec(1000, 100) / Ec(1000, 50), 4, 1e-9);
chk('Ec à 50 km/h ≈ 96,5 kJ', Math.round(Ec(1000, 50) / 100) / 10, 96.5);
// Liens et structure.
chk('porte 3 : leçon Pro masse et poids', (!D[2].url && D[2].id === 'pc-3ac-poids-masse') ? 1 : 0, 1);
chk('coffre : leçon Pro énergie cinétique', (!D[3].url && D[3].id === 'pc-3ac-energie-cinetique') ? 1 : 0, 1);
chk('porte 1 : leçon Pro vitesse moyenne', (!D[0].url && D[0].id === 'pc-3ac-vitesse-moyenne') ? 1 : 0, 1);
chk('porte 2 : leçon Pro équilibre sous deux forces', (!D[1].url && D[1].id === 'pc-3ac-equilibre-deux-forces') ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
