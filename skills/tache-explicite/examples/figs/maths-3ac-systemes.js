/* figures · systèmes 3AC: two lines and their common point */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* lines ax + by = c (or { lin }) around the solution (x, y) */
  const two = (eqs, sol, o = {}) => { const L = eqs.map(e => e.lin || e), [x, y] = sol, w = o.w || 5, f = ([a, b, c]) => b ? (z => (c - a * z) / b) : null;
    const fns = L.map(([a, b, c], i) => b ? { f: f([a, b, c]), c: i ? 'heat' : 'blue', label: o.names ? o.names[i] : ['①', '②'][i] } : null).filter(Boolean);
    const ys = [y - w * 2, y + w * 2, 0]; return K.graph(Math.min(x - w, -1), Math.max(x + w, 1), Math.min(...ys.slice(0, 1), 0) , Math.max(...ys.slice(1)), { fns, pts: [{ x, y, t: o.t ?? '?', c: 'glow', guide: 1 }], label: o.label || 'Deux droites et leur point commun',
      over: (X, Y) => L.filter(e => !e[1]).map(([a, b, c]) => G.line(X(c / a), Y(-50), X(c / a), Y(50), { c: 'heat', w: 2.8 })).join('') }); };
  const yl = (m, p) => [-m, 1, p]; /* y = mx + p as −mx + y = p */
  if (t === 1) {
    T.keywords[0].fig = two([[1, 2, 7], [3, -4, 1]], [3, 2], { t: '(3 ; 2)' }); T.keywords[2].fig = T.keywords[0].fig; T.keywords[5].fig = T.keywords[0].fig;
    T.target.fig = two([[1, 2, 7], [3, -4, 1]], [3, 2]);
    T.retiens[0].fig = two([[1, 2, 7], [3, -4, 1]], [3, 2], { t: '(3 ; 2)' });
    T.retiens[1].explore = { title: 'Change la pente de ②', ar: 'غيّر ميل ②', inputs: [{ id: 'm', label: 'pente de ②', min: -3, max: 3, step: 0.5, value: 1 }],
      draw: v => { const m1 = -0.5, p1 = 3.5, p2 = 2 - 3 * v.m; if (v.m === m1) return K.graph(-3, 8, -4, 8, { fns: [{ f: x => m1 * x + p1, c: 'blue', label: '①' }, { f: x => v.m * x + p2, c: 'heat', label: '②' }] }); const x = (p2 - p1) / (m1 - v.m); return two([yl(m1, p1), yl(v.m, p2)], [x, m1 * x + p1], { t: `(${n(Math.round(x * 100) / 100)} ; ${n(Math.round((m1 * x + p1) * 100) / 100)})` }); },
      say: v => v.m === -0.5 ? 'Même pente, droites parallèles : pas de solution.' : 'Pentes différentes : les droites se coupent en un seul point, une seule solution.' };
    T.example.fig = k => two([[1, 2, 7], [3, -4, 1]], [3, 2], { t: k >= 6 ? '(3 ; 2)' : '?' }); T.ensemble.fig = two([[2, 1, 11], [3, -1, 4]], [3, 5]);
    T.practice.levels.forEach(L => wrap(L, q => q.sys && q.ans ? two(q.sys, q.ans) : ''));
    T.life.fig = two([[2, 1, 17], [1, 3, 21]], [6, 5], { names: ['2t + o = 17', 't + 3o = 21'], label: 'Tomates et oignons' });
  }
  if (t === 2) {
    T.keywords[1].fig = two([[1, 1, 40], [30, 15, 900]], [20, 20], { w: 20 });
    T.target.fig = two([[1, 1, 40], [30, 15, 900]], [20, 20], { w: 20, names: ['a + e = 40', '30a + 15e = 900'], label: 'Adultes et enfants' });
    T.retiens[0].fig = K.chips([{ t: 'x : prix d’un kg de A', c: 'blue' }, { t: 'y : prix d’un kg de B', c: 'heat' }, '→', { t: 'deux phrases = deux équations', c: 'ok' }]);
    T.retiens[1].explore = { title: 'Somme et différence', ar: 'المجموع والفرق', inputs: [{ id: 'd', label: 'différence', min: 0, max: 20, step: 2, value: 8 }],
      draw: v => two([[1, 1, 30], [1, -1, v.d]], [(30 + v.d) / 2, (30 - v.d) / 2], { w: 10, t: `(${n((30 + v.d) / 2)} ; ${n((30 - v.d) / 2)})` }), say: v => `x + y = 30 et x − y = ${v.d} : x = (30 + ${v.d}) ÷ 2 = ${n((30 + v.d) / 2)}, y = ${n((30 - v.d) / 2)}.` };
    T.example.fig = k => two([[1, 1, 40], [30, 15, 900]], [20, 20], { w: 20, t: k >= 4 ? '(20 ; 20)' : '?' }); T.ensemble.fig = two([[1, 1, 15], [2, 4, 44]], [8, 7], { w: 8 });
    T.practice.levels.forEach(L => wrap(L, q => q.sys && q.ans ? two(q.sys, q.ans, { w: Math.max(5, Math.abs(q.ans[0]) / 2) }) : ''));
    T.life.fig = two([[1, 1, 30], [5, 10, 210]], [18, 12], { w: 12, names: ['c + d = 30', '5c + 10d = 210'] }); T.challenge.fig = two([[2, 2, 64], [1, -1, 8]], [20, 12], { w: 12 });
  }
  if (t === 3) {
    T.keywords[0].fig = K.graph(-1, 6, -2, 12, { fns: [{ f: x => 3 * x - 5, label: 'y = 3x − 5' }], pts: [{ x: 2, y: 1, t: 'A' }, { x: 5, y: 10, t: 'B' }] });
    T.keywords[1].fig = two([yl(3, -4), yl(-2, 6)], [2, 2]);
    T.target.fig = K.graph(-1, 6, -2, 12, { fns: [{ f: x => 3 * x - 5, label: 'y = ?x + ?' }], pts: [{ x: 2, y: 1, t: 'A(2 ; 1)' }, { x: 5, y: 10, t: 'B(5 ; 10)' }] });
    T.retiens[0].explore = { title: 'Déplace B', ar: 'حرّك B', inputs: [{ id: 'y', label: 'ordonnée de B', min: -4, max: 12, value: 10 }],
      draw: v => { const m = (v.y - 1) / 3, p = 1 - 2 * m; return K.graph(-1, 6, -6, 14, { fns: [{ f: x => m * x + p, label: `y = ${n(Math.round(m * 100) / 100)}x ${p < 0 ? '−' : '+'} ${n(Math.abs(Math.round(p * 100) / 100))}` }], pts: [{ x: 2, y: 1, t: 'A' }, { x: 5, y: v.y, t: 'B' }] }); },
      say: v => `Le système { 2m + p = 1 ; 5m + p = ${v.y} } donne m = ${n(Math.round((v.y - 1) / 3 * 100) / 100)}.` };
    T.retiens[1].fig = two([yl(3, -4), yl(-2, 6)], [2, 2], { t: '(2 ; 2)', names: ['y = 3x − 4', 'y = −2x + 6'] });
    T.example.fig = k => K.graph(-1, 6, -2, 12, { fns: k >= 4 ? [{ f: x => 3 * x - 5, label: 'y = 3x − 5' }] : [], pts: [{ x: 2, y: 1, t: 'A' }, { x: 5, y: 10, t: 'B' }] }); T.ensemble.fig = two([yl(3, -4), yl(-2, 6)], [2, 2]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = [...String(e).matchAll(/y = ([−-]?\d*)x ([+−-]) (\d+)/g)]; if (m.length === 2 && q.ans) { const c = z => z === '' ? 1 : z === '−' || z === '-' ? -1 : +z; return two(m.map(r => yl(c(r[1]), (r[2] === '+' ? 1 : -1) * +r[3])), q.ans); }
      const P = [...String(e).matchAll(/\(([−-]?\d+) ; ([−-]?\d+)\)/g)].map(r => [+r[1].replace('−', '-'), +r[2].replace('−', '-')]); if (P.length === 2 && q.ans) return K.graph(Math.min(P[0][0], P[1][0]) - 2, Math.max(P[0][0], P[1][0]) + 2, Math.min(P[0][1], P[1][1]) - 3, Math.max(P[0][1], P[1][1]) + 3, { fns: [{ f: x => q.ans[0] * x + q.ans[1] }], pts: P.map((p, i) => ({ x: p[0], y: p[1], t: 'AB'[i] })) });
      return q.sys && q.ans ? two(q.sys, q.ans) : ''; }));
    T.life.fig = two([yl(2, 40), yl(4, 10)], [15, 70], { w: 10, names: ['A', 'B'], label: 'Forfaits A et B' }); T.challenge.fig = two([yl(1, 1), yl(-1, 5)], [2, 3]);
  }
}
