// Recalcul indépendant des nombres de la carte pc-1ac-etats (node test/verif-pc-1ac-etats.mjs)
import fs from 'fs'; global.window = {};
eval(fs.readFileSync(new URL('../chapitres/pc-1ac-etats.js', import.meta.url), 'utf8'));
const C = window.BAB_CHAPTER, D = C.doors, R = []; const chk = (n, a, b, t = 1e-9) => R.push([n, Math.abs(a - b) <= t, a, b]);
const num = s => parseFloat(String(s).replace(/[\s  ]/g, '').replace(',', '.'));
// Porte 1 : ébullition.
chk('ébullition 100 °C', D[0].frags[1].ans, 100); chk('mot de passe porte 2 = palier', D[1].key.a, 0);
// Porte 2 : masse volumique.
chk('ρ glace = 1000/1090 ≈ 0,92', Math.round(1000 / 1090 * 100) / 100, 0.92); chk('ρ glace < 1', 1000 / 1090 < 1 ? 1 : 0, 1);
chk('glace réelle 0,917 g/cm³ ⇒ ≈ 1 090 cm³', Math.abs(1000 / 0.917 - 1090) < 2 ? 1 : 0, 1);
chk('caillou 60/20 = 3', 60 / 20, D[1].frags[1].ans); chk('mot de passe porte 3', num(D[2].key.o[D[2].key.a]), 3);
const mats = D[1].frags[2].o.map(o => num(o.match(/\d+(?:,\d+)?/)[0])); chk('qcm : seul le liège flotte', mats.map(r => r < 1 ? 1 : 0).join('') === '100' ? 1 : 0, 1);
// Porte 3 : mélanges.
chk('20 g + 200 g = 220 g', 20 + 200, D[2].frags[1].ans); chk('huile 0,92 < eau 1', 0.92 < 1 ? 1 : 0, 1); chk('qcm : huile en haut', D[2].frags[2].a, 0);
chk('porte 3 : site public', /^https:\/\/pc\.taalim\.men\/1ac-melanges\/$/.test(D[2].url) ? 1 : 0, 1);
chk('mot de passe coffre = huile', D[3].key.a, 0);
// Liens Pro.
chk('porte 1 : leçon Pro', (!D[0].url && D[0].id === 'pc-1ac-changements-etat') ? 1 : 0, 1);
chk('porte 2 : leçon Pro', (!D[1].url && D[1].id === 'pc-1ac-masse-volumique') ? 1 : 0, 1);
chk('coffre : leçon Pro', (!D[3].url && D[3].id === 'pc-1ac-serie-derivation') ? 1 : 0, 1);
for (const d of D) for (const f of d.frags || []) { if (f.t === 'num') chk(d.id + ' réponse positive', f.ans > 0 ? 1 : 0, 1); if (f.t === 'qcm') chk(d.id + ' qcm 3 options', f.o.length, 3); }
chk('4 portes', D.length, 4); chk('4 audios', C.audio.length, 4);
let bad = 0; for (const [n2, ok, p, q] of R) if (!ok) { bad++; console.log('ECHEC', n2, p, q); }
console.log(R.length + ' vérifications, ' + (bad ? bad + ' échecs' : 'toutes justes')); process.exit(bad ? 1 : 0);
