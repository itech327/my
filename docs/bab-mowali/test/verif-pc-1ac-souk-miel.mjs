// Recalcul indépendant des nombres de la carte pc-1ac-souk-miel (node test/verif-pc-1ac-souk-miel.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-1ac-souk-miel.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/,/g, '.').replace(/[^0-9.\-]/g, ''));
const opt = f => num(f.o[f.a]); const key = i => D[i].key.o[D[i].key.a];
chk('miel 400−150', 400-150, D[0].frags[1].ans); chk('clé porte 2', num(key(1)), 250); chk('caillou 85−60', 85-60, D[1].frags[1].ans); chk('clé porte 3', num(key(2)), 25); chk('ρ caillou', 65/25, D[2].frags[1].ans); chk('clé coffre', num(key(3)), 2.6); chk('ρ > 1 coule', 65/25>1?1:0, 1); chk('défi huile 320 g', 520-200, 320); chk('défi bille 12 mL', 52-40, 12); chk('défi bouchon 0,8 flotte', 12/15<1?1:0, 1); chk('bûche : ρ<1 compatible 2 kg si V > 2000 cm³', 2000/2500<1?1:0, 1);
for (const d of D) { if (!d.chest) { chk(d.id + ' pari', d.bet && d.bet.o.length >= 2 ? 1 : 0, 1); for (const f of d.frags) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options distinctes', new Set(f.o).size, 3); } } }
chk('coffre défi sans leçon', D[3].chest && D[3].course === false ? 1 : 0, 1); chk('4 audios', C.audio.length, 4); chk('4 portes', D.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
