// Recalcul indépendant des nombres de la carte maths-2ac-triangle (node test/verif-maths-2ac-triangle.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-2ac-triangle.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// Porte 1 : symétrique d'un point par rapport à l'axe x = 0 ; médiatrice.
chk('AA′ = 2 × 3,5', 2 * 3.5, D[0].frags[1].ans); chk('mot de passe porte 2 = 7 cm', parseFloat(D[1].key.o[D[1].key.a]), 7);
const A = [-4, 1], B = [4, 1]; for (const y of [-3, 0, 5]) chk('point de la médiatrice (0,' + y + ') équidistant', dist([0, y], A), dist([0, y], B));
// Porte 2 : centre du cercle circonscrit = intersection des médiatrices.
function circ(a, b, c) { const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = p => p[0] * p[0] + p[1] * p[1];
  return [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d]; }
const T1 = [[0, 0], [6, 0], [2, 5]], O1 = circ(...T1); chk('OA = OB', dist(O1, T1[0]), dist(O1, T1[1]), 1e-9); chk('OB = OC', dist(O1, T1[1]), dist(O1, T1[2]), 1e-9);
const inside = (p, [a, b, c]) => { const s = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]); const d1 = s(a, b, p), d2 = s(b, c, p), d3 = s(c, a, p); return (d1 > 0 && d2 > 0 && d3 > 0) || (d1 < 0 && d2 < 0 && d3 < 0); };
const T2 = [[0, 0], [10, 0], [2, 1]]; chk('triangle obtus : centre à l’extérieur', inside(circ(...T2), T2) ? 0 : 1, 1); chk('triangle aigu : centre à l’intérieur', inside(O1, T1) ? 1 : 0, 1);
chk('porte 2 : 4 étapes', D[1].frags[1].items.length, 4); chk('mot de passe porte 3 = médiatrices', D[2].key.o[D[2].key.a] === 'médiatrices' ? 1 : 0, 1);
// Porte 3 : triangle rectangle, hypoténuse 10 → centre au milieu, 5 km.
const R1 = [[0, 0], [6, 0], [0, 8]], O3 = circ(...R1); chk('hypoténuse 10', dist(R1[1], R1[2]), 10); chk('centre = milieu de l’hypoténuse x', O3[0], 3); chk('centre = milieu y', O3[1], 4);
for (const p of R1) chk('distance 5 km', dist(O3, p), 5, 1e-9);
chk('rayon hypoténuse 13 = 6,5', 13 / 2, D[2].frags[1].ans); chk('AM = 8 / 2 = 4', 8 / 2, parseFloat(D[2].frags[2].o[D[2].frags[2].a]));
chk('mot de passe coffre = 5 km', parseFloat(D[3].key.o[D[3].key.a]), 5);
// Coffre : planche 2,5 m, 2 m au sol → cos = 0,8, angle ≈ 36,9°.
const ang = Math.acos(2 / 2.5) * 180 / Math.PI; chk('cos = 2/2,5 = 0,8', 2 / 2.5, 0.8); chk('angle ≈ 36,9°', Math.round(ang * 10) / 10, 36.9);
chk('hauteur du camion = 1,5 m', Math.sqrt(2.5 ** 2 - 2 ** 2), 1.5, 1e-12);
chk('texte coffre : 2,5 m et 2 m', (D[3].hook.includes('2,5 m') && D[3].hook.includes('2 m')) ? 1 : 0, 1);
// Dessin porte 3 : le sommet de l’angle droit est sur le cercle (centre 160,98, rayon 76).
chk('sommet sur le cercle', Math.round(Math.hypot(128 - 160, 29 - 98)), 76);
{ const u = [84 - 128, 98 - 29], v = [236 - 128, 98 - 29]; chk('angle droit au sommet (≈ 90°)', Math.round(Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI), 90); }
// Liens et structure.
chk('porte 1 : leçon Pro symétrie', (!D[0].url && D[0].id === 'maths-2ac-symetrie-axiale-3d') ? 1 : 0, 1);
chk('coffre : leçon Pro cosinus', (!D[3].url && D[3].id === 'maths-2ac-cosinus') ? 1 : 0, 1);
chk('portes 2 et 3 : leçons Pro', (!D[1].url && D[1].id === 'maths-2ac-droites-remarquables' && !D[2].url && D[2].id === 'maths-2ac-triangle-rectangle-cercle') ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n, g, p, q] of R) if (!g) { bad++; console.log('ECHEC', n, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
