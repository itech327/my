/* figures · équations et inéquations 3AC: roots on a graph, solution sets on a number line */
{
  const T = TASK, t = T.meta.tache, n = K.n, fv = s => { s = String(s).replace('−', '-'); if (/\//.test(s)) { const [a, b] = s.split('/'); return +a / +b; } return +s.replace(',', '.'); };
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* (ax + b)(cx + d): the curve crosses zero at the two roots */
  const prod = (a, b, c, d, o = {}) => { const r1 = -b / a, r2 = -d / c, lo = Math.min(r1, r2), hi = Math.max(r1, r2), pad = Math.max(1.5, (hi - lo) * 0.4), f = x => (a * x + b) * (c * x + d);
    const xs = [lo - pad, hi + pad], ys = [...Array(41)].map((_, k) => f(xs[0] + (xs[1] - xs[0]) * k / 40)), y0 = Math.min(...ys), y1 = Math.max(...ys);
    return K.graph(xs[0], xs[1], y0 - (y1 - y0) * 0.1, y1, { fns: [{ f, c: 'blue' }], pts: [{ x: r1, y: 0, t: o.l1 ?? '?', c: 'heat' }, { x: r2, y: 0, t: o.l2 ?? '?', c: 'heat' }], label: o.label || 'Le produit s’annule deux fois' }); };
  /* solution set x < v (dir −1) or x > v (dir 1) */
  const ray = (v, dir, strict, o = {}) => { const lo = Math.floor(v) - 5, hi = Math.floor(v) + 5, X = z => 22 + (z - lo) / (hi - lo) * 276; let s = G.arrow(10, 70, 312, 70, { w: 2 });
    for (let z = lo; z <= hi; z++) s += G.line(X(z), 64, X(z), 76, { c: 'soft', w: 1.4 }) + G.text(X(z), 96, n(z), { size: 12, c: 'soft' });
    s += G.line(X(v), 70, dir > 0 ? 306 : 16, 70, { c: 'ok', w: 8, op: 0.6 }) + `<path d="M${X(v) + 6 * dir * (strict ? -1 : 1)} 58 L${X(v)} 58 L${X(v)} 82 L${X(v) + 6 * dir * (strict ? -1 : 1)} 82" fill="none" stroke="var(--ink)" stroke-width="2.6"/>`;
    s += G.text(X(v), 46, o.lab ?? n(Math.round(v * 100) / 100), { size: 14, bold: true }) + (o.int != null ? G.circle(X(o.int), 70, 6, { fill: 'heat', c: 'ink', fx: 'pulse' }) : '');
    return G.svg(320, 106, s, { label: o.label || 'Ensemble des solutions' }); };
  const parse1 = e => { const m = String(e).replace(/\s/g, '').match(/^\(([−-]?\d*)x([+−-]\d+)\)\(([−-]?\d*)x([+−-]\d+)\)=0$/); if (!m) return null; const k = s => s === '' ? 1 : s === '−' || s === '-' ? -1 : fv(s); return [k(m[1]), fv(m[2]), k(m[3]), fv(m[4])]; };
  const ineq = e => { const m = String(e).replace(/\s/g, '').match(/^([−-]?\d*)x([+−-]\d+)?([<>]|≤|≥)([−-]?\d+)$/); if (!m) return null; const a = m[1] === '' ? 1 : m[1] === '−' || m[1] === '-' ? -1 : fv(m[1]), b = m[2] ? fv(m[2]) : 0, c = fv(m[4]);
    let dir = /[>≥]/.test(m[3]) ? 1 : -1; if (a < 0) dir = -dir; return [(c - b) / a, dir, /[<>]/.test(m[3])]; };
  if (t === 1) {
    T.keywords[0].fig = prod(1, -2, 1, 3, { l1: '2', l2: '−3' }); T.keywords[3].fig = T.keywords[0].fig;
    T.target.fig = prod(3, 6, 2, -7);
    T.retiens[0].explore = { title: 'Déplace la deuxième racine', ar: 'حرّك الجذر الثاني', inputs: [{ id: 'r', label: 'racine', min: -5, max: 5, step: 0.5, value: 3 }],
      draw: v => prod(1, 2, 1, -v.r, { l1: '−2', l2: n(v.r) }), say: v => `(x + 2)(x − ${n(v.r)}) = 0 : x = −2 ou x = ${n(v.r)}. Un facteur nul suffit.` };
    T.retiens[1].fig = prod(1, 0, 1, -4, { l1: '0', l2: '4', label: 'x(x − 4) = 0' });
    T.example.fig = k => prod(3, 6, 2, -7, { l1: k >= 2 ? '−2' : '?', l2: k >= 3 ? '7/2' : '?' }); T.ensemble.fig = prod(4, -2, 1, 8);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = parse1(e); return p ? prod(...p) : ''; }));
    T.life.fig = prod(1, -5, 1, 5, { label: '(x − 5)(x + 5) = 0' }); T.challenge.fig = prod(1, 0, 1, -6, { label: 'x² − 6x = x(x − 6)' });
  }
  if (t === 2) {
    T.keywords[0].fig = ray(2, 1, true); T.keywords[5].fig = ray(-1, -1, false);
    T.target.fig = ray(-3, -1, true, { lab: '−3' });
    T.retiens[0].explore = { title: 'Choisis le coefficient', ar: 'اختر المعامل', inputs: [{ id: 'a', label: 'a dans ax > 6', min: -3, max: 3, value: -2 }],
      draw: v => v.a ? ray(6 / v.a, v.a > 0 ? 1 : -1, true) : K.chips([{ t: 'a = 0 : 0 > 6 est faux', c: 'bad' }]), say: v => v.a > 0 ? `x > ${n(6 / v.a)} : on divise par ${v.a} > 0, le sens reste.` : v.a < 0 ? `x < ${n(6 / v.a)} : on divise par ${v.a} < 0, le sens change.` : 'Aucune solution.' };
    T.retiens[1].fig = ray(-5, 1, false, { lab: '−5' });
    T.example.fig = k => ray(-3, -1, true, { lab: k >= 2 ? '−3' : '?', int: k >= 3 ? -4 : null }); T.ensemble.fig = ray(-5, 1, false, { lab: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = ineq(e); return p ? ray(p[0], p[1], p[2], { lab: '?' }) : ''; }));
    T.life.fig = ray(50, -1, false, { lab: '50 invités', label: '500 + 40x ≤ 2 500' });
    T.challenge.fig = G.svg(320, 106, ray(-3, 1, true).replace(/^<svg[^>]*>|<\/svg>$/g, '') + G.line(22, 78, 22 + 7 / 10 * 276 + 27.6, 78, { c: 'heat', w: 6, op: 0.5 }), { label: 'Deux conditions à la fois' });
  }
  if (t === 3) {
    const sq = (f, c, o = {}) => { const r = o.r || [], lo = Math.min(...r, 0) - 3, hi = Math.max(...r, 0) + 3, ys = [...Array(41)].map((_, k) => f(lo + (hi - lo) * k / 40)), y1 = Math.max(c * 1.4, ...ys.filter(y => y < c * 3 + 10));
      return K.graph(lo, hi, Math.min(0, ...ys) - 2, Math.max(y1, c + 4), { fns: [{ f, c: 'blue', label: o.fl }], hl: [c], pts: r.map((x, i) => ({ x, y: c, t: (o.l || [])[i] ?? '?', guide: 1 })), label: o.label || 'Où la courbe atteint la valeur' }); };
    T.keywords[3].fig = sq(x => x * x, 9, { r: [-3, 3], l: ['−3', '3'] }); T.keywords[5].fig = K.graph(-3, 3, -6, 10, { fns: [{ f: x => x * x }], hl: [-4], label: 'x² = −4 : la courbe ne descend jamais si bas' });
    T.target.fig = sq(x => (x - 2) ** 2, 25, { r: [-3, 7] });
    T.retiens[0].explore = { title: 'Change la valeur a', ar: 'غيّر القيمة a', inputs: [{ id: 'a', label: 'a', min: -4, max: 25, value: 16 }],
      draw: v => sq(x => x * x, v.a, v.a > 0 ? { r: [-Math.sqrt(v.a), Math.sqrt(v.a)], l: [n(-Math.round(Math.sqrt(v.a) * 100) / 100), n(Math.round(Math.sqrt(v.a) * 100) / 100)] } : v.a === 0 ? { r: [0], l: ['0'] } : {}),
      say: v => v.a > 0 ? `x² = ${v.a} : deux solutions, ±${n(Math.round(Math.sqrt(v.a) * 100) / 100)}.` : v.a === 0 ? 'x² = 0 : une seule solution, 0.' : `x² = ${v.a} : aucune solution, un carré n’est jamais négatif.` };
    T.retiens[1].fig = sq(x => x * x - 5 * x, 0, { r: [0, 5], l: ['0', '5'], label: 'x² = 5x' });
    T.example.fig = k => sq(x => (x - 2) ** 2, 25, { r: [-3, 7], l: k >= 3 ? ['−3', '7'] : ['?', '?'] }); T.ensemble.fig = sq(x => x * x - 3 * x, 0, { r: [0, 3] });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.replace(/\s/g, ''); let m = z.match(/^x²=(\d+)$/); if (m) { const r = Math.sqrt(+m[1]); return sq(x => x * x, +m[1], { r: [-r, r] }); }
      m = z.match(/^\(x([+−-]\d+)\)²=(\d+)$/); if (m) { const b = fv(m[1]), c = +m[2], r = Math.sqrt(c); return sq(x => (x + b) ** 2, c, { r: [-b - r, -b + r] }); }
      m = z.match(/^x²=(\d*)x$/); if (m) { const a = m[1] === '' ? 1 : +m[1]; return sq(x => x * x - a * x, 0, { r: [0, a] }); } return ''; }));
    T.life.fig = sq(x => x * x, 144, { r: [12], l: ['12 cm'], label: 'Côté du carré d’aire 144 cm²' }); T.challenge.fig = sq(x => (2 * x - 1) ** 2 - (x + 4) ** 2, 0, { r: [-1, 5] });
  }
}
