// Recalcul indépendant des nombres de la carte maths-2ac-kermesse (node test/verif-maths-2ac-kermesse.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-2ac-kermesse.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(/^x=/, '').replace(',', '.'));
chk('4e tour : 3⁴ = 81', 3 ** 4, 81); chk('tours 3, 9, 27, 81', [1, 2, 3, 4].map(k => 3 ** k).join() === '3,9,27,81' ? 1 : 0, 1);
chk('3² × 3³ = 243', 3 ** 2 * 3 ** 3, D[0].frags[1].ans); chk('2³ × 2⁴ = 2⁷', 2 ** 3 * 2 ** 4, 2 ** 7);
chk('mot de passe porte 2 = 81', num(D[1].key.o[D[1].key.a]), 81); chk('piège 3 × 4 = 12', num(D[1].key.o[1]), 12);
const aire = x => 4 * (x + 3); chk('aire x = 5 : 32', aire(5), D[1].frags[1].ans); chk('développé 4x + 12', 4 * 5 + 12, aire(5)); chk('erreur de Rim 4x + 3 = 23', 4 * 5 + 3, num(D[2].key.o[1]));
chk('2(3x − 5) = 6x − 10 (x = 7)', 2 * (3 * 7 - 5), 6 * 7 - 10);
chk('mot de passe porte 3 = 32', num(D[2].key.o[D[2].key.a]), 32);
chk('3x + 7 = 31 ⇒ 8', (31 - 7) / 3, D[2].frags[1].ans); chk('5x + 120 = 400 ⇒ 56', (400 - 120) / 5, num(D[2].frags[2].o[D[2].frags[2].a]));
chk('mot de passe coffre = 56', num(D[3].key.o[D[3].key.a]), 56); chk('vérif 5 × 56 + 120', 5 * 56 + 120, 400);
chk('défi : 2⁵ = 32', 2 ** 5, 32); chk('défi : 4(x + 3) = 32 ⇒ x = 5 (entier)', (2 ** 5 - 12) / 4, 5);
['maths-2ac-puissances', 'maths-2ac-calcul-litteral', 'maths-2ac-equations'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
