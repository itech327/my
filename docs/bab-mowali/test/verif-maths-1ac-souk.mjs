// Recalcul indépendant des nombres de la carte maths-1ac-souk (node test/verif-maths-1ac-souk.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/maths-1ac-souk.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  °]/g, '').replace(',', '.'));
const frac = s => { const [n, d] = String(s).split('/').map(Number); return n / d; };
chk('2,5 > 2,15', 2.5 > 2.15 ? 1 : 0, 1); chk('écart 0,35', 2.5 - 2.15, D[0].frags[1].ans, 1e-9);
const o = D[0].frags[2].o.map(num); chk('qcm : plus petit 2,05', o.indexOf(Math.min(...o)), D[0].frags[2].a);
chk('mot de passe porte 2 = 0,35', num(D[1].key.o[D[1].key.a]), 0.35, 1e-9);
chk('9/12 = 3/4', 9 / 12, 3 / 4); chk('2/5 = 8/20', 2 / 5, D[1].frags[1].ans / 20); chk('8/12 = 2/3', 8 / 12, frac(D[1].frags[2].o[D[1].frags[2].a]));
chk('2/3 ≠ 3/4', 2 / 3 !== 3 / 4 ? 1 : 0, 1);
chk('mot de passe porte 3 : 3/4', frac(D[2].key.o[D[2].key.a]), 0.75);
chk('6 parts : 60°', 360 / 6, 60); chk('5 parts sur 12 : 150°', 5 * 360 / 12, D[2].frags[1].ans); chk('150° obtus', (150 > 90 && 150 < 180) ? 1 : 0, 1);
chk('mot de passe coffre = 60°', num(D[3].key.o[D[3].key.a]), 60);
chk('défi : 0,8 > 0,75', 0.8 > 0.75 ? 1 : 0, 1); chk('défi : 3/5 = 12/20', 3 / 5, 12 / 20); chk('défi : 3 parts sur 10 = 108°', 3 * 360 / 10, 108); chk('108° obtus', (108 > 90 && 108 < 180) ? 1 : 0, 1);
['maths-1ac-nombres-decimaux', 'maths-1ac-fractions-egales', 'maths-1ac-angles'].forEach((id, i) => chk('porte ' + (i + 1) + ' : leçon Pro', (!D[i].url && D[i].id === id) ? 1 : 0, 1));
chk('coffre : défi sans leçon', (D[3].chest && D[3].course === false) ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
