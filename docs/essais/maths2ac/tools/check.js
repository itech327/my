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
