// Recalcul indépendant des nombres de la carte maths-1ac-tournoi (node test/verif-maths-1ac-tournoi.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-1ac-tournoi.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[a-z%\s]/gi, '').replace('−', '-').replace(',', '.'));
const mode = o => Object.entries(o).sort((a, b) => b[1] - a[1])[0][0];
const M = { S: 3, M: 11, L: 6, XL: 2 }; chk('mode maillots = M', mode(M) === 'M' ? 1 : 0, 1); chk('total maillots', Object.values(M).reduce((a, b) => a + b), D[0].frags[1].ans);
chk('mode buts = 1', +mode({ 0: 4, 1: 7, 2: 5, 3: 1 }), num(D[0].frags[2].o[D[0].frags[2].a]));
chk('mot de passe porte 2 = M', D[1].key.o[D[1].key.a] === 'M' ? 1 : 0, 1);
chk('A = 60 %', 6 / 10 * 100, 60); chk('B = 50 %', 8 / 16 * 100, D[1].frags[1].ans); chk('A > B', 6 / 10 > 8 / 16 ? 1 : 0, 1); chk('15/30', 15 / 30 * 100, num(D[1].frags[2].o[D[1].frags[2].a]));
chk('mot de passe porte 3', 60, num(D[2].key.o[D[2].key.a]));
chk('(4;2) ≠ (2;4)', 4 !== 2 ? 1 : 0, 1); chk('distance (−2;3)-(5;3)', Math.abs(5 - (-2)), D[2].frags[1].ans); chk('ordonnée (3;−1)', -1, num(D[2].frags[2].o[D[2].frags[2].a]));
const buts = [2, 0, 1, 1, 3, 1], cnt = {}; buts.forEach(b => cnt[b] = (cnt[b] || 0) + 1); chk('défi 1 : mode 1', +mode(cnt), 1); chk('défi 1 : total 6', buts.length, 6); chk('défi 2 : 60 %', 12 / 20 * 100, 60);
['maths-1ac-mode', 'maths-1ac-frequence', 'maths-1ac-repere'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', D[i].id === id && !D[i].url ? 1 : 0, 1));
chk('coffre défi', D[3].chest && D[3].course === false ? 1 : 0, 1);
for (const d of D) { if (!d.chest) { chk(d.id + ' pari', d.bet && d.bet.o.length >= 2 ? 1 : 0, 1); for (const f of d.frags) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options distinctes', new Set(f.o).size, 3); } } }
chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
