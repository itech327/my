// Recalcul indépendant des nombres de la carte maths-3ac-terrain (node test/verif-maths-3ac-terrain.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-3ac-terrain.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
// Porte 1 : Thalès.
chk('h = 12 × 1,5 ÷ 2 = 9', 12 * 1.5 / 2, 9); chk('mot de passe porte 2', num(D[1].key.o[D[1].key.a]), 9);
chk('MN = 10 × 3/5 = 6', 10 * 3 / 5, D[0].frags[1].ans); chk('AC = 4,8 × 5/3 = 8', 4.8 * 5 / 3, num(D[0].frags[2].o[D[0].frags[2].a]), 1e-9);
// Porte 2 : réciproque.
chk('30² + 40² = 50²', 30 ** 2 + 40 ** 2, 50 ** 2); chk('6² + 8² = 100', 36 + 64, D[1].frags[1].ans); chk('= 10²', 100, 10 ** 2);
chk('4,5,6 non rectangle', 4 ** 2 + 5 ** 2 === 6 ** 2 ? 1 : 0, 0);
const tri = D[1].frags[2].o.map(o => o.match(/\d+(?:,\d+)?/g).map(num)).map(([a, b, c]) => a * a + b * b === c * c ? 1 : 0);
chk('qcm : seul le premier est rectangle', tri.join('') === '100' ? 1 : 0, 1);
chk('mot de passe porte 3 = rectangle', D[2].key.a, 0);
// Porte 3 : inéquation.
chk('600 + 350x ≤ 2000 ⇒ x ≤ 4', Math.floor((2000 - 600) / 350), D[2].frags[1].ans); chk('4 filets = 2000 DH', 600 + 4 * 350, 2000); chk('5 filets dépassent', 600 + 5 * 350 > 2000 ? 1 : 0, 1);
chk('−3x > 12 ⇒ x < −4 (x = −5 vérifie)', -3 * -5 > 12 ? 1 : 0, 1); chk('x = −3 ne vérifie pas', -3 * -3 > 12 ? 1 : 0, 0);
chk('−2x < 6 : x = −4 ne vérifie pas', -2 * -4 < 6 ? 1 : 0, 0);
chk('mot de passe coffre = 4', num(D[3].key.o[D[3].key.a]), 4);
// Coffre : moyenne pondérée.
const v = [0, 1, 2, 5], n = [2, 3, 4, 1]; chk('10 matchs', n.reduce((a, b) => a + b), 10);
chk('moyenne vraie = 1,6', v.reduce((s, x, i) => s + x * n[i], 0) / 10, 1.6, 1e-12); chk('moyenne fausse = 2', v.reduce((a, b) => a + b) / 4, 2);
// Liens et structure.
const ids = ['maths-3ac-thales', 'maths-3ac-pythagore-reciproque', 'maths-3ac-inequations', 'maths-3ac-moyenne'];
D.forEach((d, i) => chk('porte ' + (i + 1) + ' : leçon Pro ' + ids[i], (!d.url && d.id === ids[i]) ? 1 : 0, 1));
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
