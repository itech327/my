// Recalcul indépendant des nombres de la carte svt-1ac-oued (node test/verif-svt-1ac-oued.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/svt-1ac-oued.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
chk('10 L × 7 mL = 70 mL', 7 * 10, D[0].frags[1].ans); chk('air / eau ≈ 30', Math.round(210 / 7), 30);
chk('mot de passe porte 2 = 70 mL', num(D[1].key.o[D[1].key.a]), 70); chk('piège air 210 × 10', 210 * 10, num(D[1].key.o[1]));
const chaine = ['algues', 'têtard', 'grenouille', 'héron'], prod = ['algues'];
chk('3 consommateurs', chaine.filter(x => !prod.includes(x)).length, D[1].frags[1].ans);
chk('mot de passe porte 3 = 3', num(D[2].key.o[D[2].key.a]), 3);
const vert = { grenouille: 1, 'héron': 1, poisson: 1, couleuvre: 1, escargot: 0 };
chk('4 vertébrés', Object.values(vert).reduce((a, b) => a + b, 0), D[2].frags[1].ans);
chk('mot de passe coffre = 4', num(D[3].key.o[D[3].key.a]), 4);
['svt-1ac-respiration-milieu', 'svt-1ac-relations-alimentaires', 'svt-1ac-classification'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
