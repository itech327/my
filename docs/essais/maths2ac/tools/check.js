// Recomputes every generated exercise numerically. Run: node tools/check.js
const g = require('../site/assets/gen.js');
let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
let bad = 0; const N = 3000;
const val = (q, x) => Function('x', 'return ' + q.replace(/.*: /, '').replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '**2').replace(/(\d)x/g, '$1*x').replace(/(\d|\))\(/g, '$1*(').replace(/\)\(/g, ')*(').replace(/x\*\*2/g, '(x**2)').replace(/\(\(-(\d+)\)\)/g, '(-$1)'))(x);
const ans = (e, v, x) => e.ans.length === 1 ? v[0] : e.ans.length === 3 ? v[0] * (v[1] * x + v[2]) : /x² \+ /.test(e.parts[0]) ? x * x + v[0] * x + v[1] : v[0] * x + v[1];
for (const k in g.G) for (let i = 0; i < N; i++) {
  const e = g.G[k](r);
  for (const x of [-3, 2, 11]) if (val(e.q, x) !== ans(e, e.ans, x)) { if (bad++ < 5) console.log('WRONG', k, e.q, e.ans, x); }
  if (!g.check(e, e.ans).ok) bad++;
  if (e.ans.length > 1 && e.ans.includes(0)) { if (bad++ < 5) console.log('ZERO', k, e.q, e.ans); }
  if (/[+−] 0(?![\d])/.test(e.q)) { if (bad++ < 5) console.log('ZEROQ', k, e.q); }
  for (const [w] of e.traps) if (!w.every((a, j) => a === e.ans[j]) && g.check(e, w).ok) bad++;
}
console.log(bad ? 'FAIL ' + bad : `OK ${Object.keys(g.G).length * N} exercises`);

// équations
{
  const E = require('../site/assets/eq.js');
  let count = 0;
  for (const k of Object.keys(E.G)) for (let i = 0; i < 4000; i++) {
    const ex = E.G[k](Math.random);
    const fail = m => { throw new Error(k + ' ' + ex.q + ' sol=' + ex.sol + ' : ' + m); };
    if (ex.fL(ex.sol) !== ex.fR(ex.sol)) fail('solution');
    for (let x = -60; x <= 60; x++) if (x !== ex.sol && ex.fL(x) === ex.fR(x)) fail('not unique');
    // recompute both sides from the printed text
    const [L, R] = ex.q.split(' = ').map(s => Function('x', 'return ' + s.replace(/−/g, '-').replace(/(\d)\(/g, '$1*(').replace(/(\d)x/g, '$1*x')));
    for (const x of [-3, 0, 2, 7]) if (L(x) !== ex.fL(x) || R(x) !== ex.fR(x)) fail('text');
    for (const [v] of ex.traps) if (ex.fL(v) === ex.fR(v)) fail('trap ' + v);
    count++;
  }
  console.log('OK', count, 'équations');
}

// puissances
{
  const P = require('../site/assets/pw.js');
  let count = 0;
  for (const k of Object.keys(P.G)) for (let i = 0; i < 3000; i++) {
    const ex = P.G[k](Math.random);
    const fail = m => { throw new Error(k + ' ' + ex.q + ' sol=' + ex.sol + ' : ' + m); };
    if (!P.close(ex.lhs, ex.rhs(ex.sol))) fail('solution ' + ex.lhs);
    for (const v of ex.traps) if (P.close(ex.lhs, ex.rhs(v))) fail('trap ' + v);
    count++;
  }
  console.log('OK', count, 'puissances');
}

// Pythagore : chaque exercice doit vérifier a² + b² = c², et aucun piège ne doit valoir la réponse.
{
  const PYG = require('../site/assets/py.js'); let n = 0;
  for (const k in PYG.G) for (let i = 0; i < 4000; i++) {
    const e = PYG.G[k](Math.random), [a, b, c] = e.sides;
    if (Math.abs(a * a + b * b - c * c) > 1e-9) throw new Error('triplet ' + e.q);
    if (e.sol !== (k === 'hyp' ? c : b) || !PYG.check(e, e.sol).ok) throw new Error('réponse ' + e.q);
    for (const [v] of e.traps) if (PYG.check(e, v).ok) throw new Error('piège ' + e.q);
    n++;
  }
  console.log('OK', n, 'Pythagore');
}

// Rationnels : réponse réduite, dénominateur positif, aucun piège égal à la réponse.
{
  const N = require('../site/assets/nb.js'), Z = require('../site/assets/q.js'); let c = 0;
  for (const k in N.G) for (const g of N.G[k]) for (let i = 0; i < 1500; i++) {
    const e = g(Math.random), [a] = e.ans;
    if (!(a[1] > 0) || !Number.isInteger(a[0]) || !Z.check(e, [a]).ok) throw new Error('réponse ' + e.q);
    for (const [v, fr] of e.traps) if (Z.check(e, v).ok || Z.check(e, v).msg !== fr || !v[0][1]) throw new Error('piège ' + e.q);
    c++;
  }
  console.log('OK', c, 'rationnels');
}

// Géométrie : réponses et pièges, puis le diagnostic de la symétrie sur toute la grille.
{
  const N = require('../site/assets/geo.js'), Z = require('../site/assets/q.js'); let c = 0;
  for (const k in N.G) for (const g of N.G[k]) for (let i = 0; i < 1500; i++) {
    const e = g(Math.random);
    if (!(e.v > 0) || !Z.check(e, e.ans).ok || !Number.isInteger(e.v * 4)) throw new Error('réponse ' + e.q);
    for (const [v, fr] of e.traps) if (Z.check(e, v).ok || Z.check(e, v).msg !== fr) throw new Error('piège ' + e.q);
    c++;
  }
  // vérification indépendante : p est l'image de a si et seulement si tout point de l'axe est à égale distance de a et p (et p ≠ a hors axe)
  const d2 = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
  for (const [axis, { d }] of Object.entries(N.AXES)) for (let ax = -5; ax <= 5; ax++) for (let ay = -5; ay <= 5; ay++) for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) {
    const a = [ax, ay], p = [x, y], equi = [-3, 0, 4].every(t => d2([t * d[0], t * d[1]], a) === d2([t * d[0], t * d[1]], p));
    const onAxis = ax * d[1] === ay * d[0], good = equi && (onAxis ? x === ax && y === ay : x !== ax || y !== ay);
    if ((N.diagnose(axis, a, p) === '') !== good) throw new Error('symétrie ' + axis + ' ' + a + ' ' + p); c++;
  }
  // points remarquables : équidistances et perpendicularités vérifiées sur toutes les positions du labo
  const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), near = (u, v) => Math.abs(u - v) < 1e-9;
  for (let x = 0; x <= 8; x++) for (let y = 2; y <= 6; y++) {
    const A = [x, y], B = [0, 0], C = [8, 0], P = f => N.center(f, A, B, C).P;
    const O = P('med'), I = P('bis'), G = P('mdn'), H = P('hau');
    const side = (p, q, s) => Math.abs((s[0] - q[0]) * (p[1] - q[1]) - (s[1] - q[1]) * (p[0] - q[0])) / D(q, s);
    const perp = (p, q, s) => near((H[0] - p[0]) * (s[0] - q[0]) + (H[1] - p[1]) * (s[1] - q[1]), 0);
    if (!(near(D(O, A), D(O, B)) && near(D(O, B), D(O, C)) && near(side(I, A, B), side(I, B, C)) && near(side(I, B, C), side(I, C, A)) && perp(A, B, C) && perp(B, C, A) && perp(C, A, B) && near(H[0] - G[0], 2 * (G[0] - O[0])) && near(H[1] - G[1], 2 * (G[1] - O[1])))) throw new Error('points ' + A);
    c++;
  }
  // équerre : angle droit exactement sur le cercle, obtus dedans, aigu dehors
  for (let t = 10; t <= 170; t += 1) for (let r = 2; r <= 8; r += 0.5) {
    const v = Math.round(N.angle(r, t));
    if (!(r === 5 ? v === 90 : r < 5 ? v > 90 : v < 90)) throw new Error('angle ' + r + ' ' + t + ' ' + v);
    c++;
  }
  console.log('OK', c, 'géométrie');
}
