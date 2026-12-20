/* figures · repère 2AC: points, symmetric points, midpoints */
{
  const T = TASK, t = T.meta.tache, n = K.n, P = s => (String(s).match(/\(\s*[−-]?\d+(?:,\d+)?\s*;\s*[−-]?\d+(?:,\d+)?\s*\)/g) || []).map(z => z.replace(/[()\s]/g, '').replace(/−/g, '-').split(';').map(x => +x.replace(',', '.')));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  const box = (pts, m = 1) => { const xs = pts.map(p => p[0]).concat([0]), ys = pts.map(p => p[1]).concat([0]); return [Math.min(...xs) - m, Math.max(...xs) + m, Math.min(...ys) - m, Math.max(...ys) + m]; };
  const plot = (pts, o = {}) => { const [a, b, c, d] = box(pts.map(p => [p.x, p.y])); return K.plane(a, b, c, d, { pts, segs: o.segs, arrows: o.arrows, maxh: 220, label: o.label }); };
  const sym = (x, y, which, o = {}) => { const S = { O: [-x, -y], x: [x, -y], y: [-x, y] }, pts = [{ x, y, t: o.name || 'A' }]; const segs = [];
    which.forEach(w => { const [u, v] = S[w]; pts.push({ x: u, y: v, t: o.hide ? '?' : (w === 'O' ? 'O' : w === 'x' ? '(Ox)' : '(Oy)') + ' : (' + n(u) + ' ; ' + n(v) + ')', c: 'heat' }); segs.push([[x, y], [u, v], { c: 'soft', dash: 1, w: 1.4 }]); });
    return plot(pts, { segs, label: o.label || 'Symétriques d’un point' }); };
  const mid = (A, B, o = {}) => { const I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; return plot([{ x: A[0], y: A[1], t: 'A' }, { x: B[0], y: B[1], t: 'B' }, { x: I[0], y: I[1], t: o.it ?? 'I ?', c: 'glow' }], { segs: [[A, B, { c: 'blue', w: 2.4 }]], label: o.label || 'Milieu d’un segment' }); };
  if (t === 1) {
    T.keywords[0].fig = plot([{ x: 2, y: 3, t: 'M(2 ; 3)' }]); T.target.fig = plot([{ x: -3, y: 2, t: '?' }], { arrows: [[[0, 0], [-3, 0]], [[-3, 0], [-3, 2]]] });
    T.retiens[0].explore = { title: 'Déplace le point M', ar: 'حرّك النقطة M', inputs: [{ id: 'x', label: 'abscisse', min: -5, max: 5, value: 3 }, { id: 'y', label: 'ordonnée', min: -4, max: 4, value: -2 }],
      draw: v => K.plane(-6, 6, -5, 5, { pts: [{ x: v.x, y: v.y, t: `M(${n(v.x)} ; ${n(v.y)})` }], arrows: [[[0, 0], [v.x, 0], { c: 'blue' }], [[v.x, 0], [v.x, v.y]]] }),
      say: v => `${Math.abs(v.x)} unité${Math.abs(v.x) > 1 ? 's' : ''} ${v.x >= 0 ? 'à droite' : 'à gauche'}, ${Math.abs(v.y)} ${v.y >= 0 ? 'vers le haut' : 'vers le bas'} : M(${n(v.x)} ; ${n(v.y)}).`, goal: { text: 'Défi : place M en (−4 ; 3).', test: v => v.x === -4 && v.y === 3 } };
    T.retiens[1].fig = plot([{ x: -2, y: 3, t: 'A(−2 ; 3)' }, { x: 4, y: -1, t: 'B(4 ; −1)', c: 'heat' }]);
    T.example.fig = k => plot([{ x: 0, y: 0, t: 'mairie', c: 'ok' }, { x: -3, y: 2, t: k >= 3 ? 'poste (−3 ; 2)' : 'poste ?', c: 'heat' }], { arrows: k >= 1 ? [[[0, 0], [-3, 0]], [[-3, 0], [-3, 2]]] : [] });
    T.ensemble.fig = plot([{ x: -6, y: -4, t: 'K ?' }], { arrows: [[[0, 0], [-6, 0]], [[-6, 0], [-6, -4]]] });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = P(e); if (p.length) return plot([{ x: p[0][0], y: p[0][1], t: 'P' }], { segs: [[[0, p[0][1]], p[0], { c: 'heat', w: 2.4, dash: 1 }]] });
      const d = (e.match(/\d+/g) || []).map(Number), x = /gauche/.test(e) ? -d[0] : d[0], y = /au-dessous|sous/.test(e) ? -d[1] : d[1]; return plot([{ x, y, t: '?' }], { arrows: [[[0, 0], [x, 0]], [[x, 0], [x, y]]] }); }));
    T.life.fig = plot([{ x: -4, y: 7, t: 'bateau', c: 'heat' }], { segs: [[[-4, 0], [-4, 7], { c: 'blue', w: 2.4 }]] }); T.challenge.fig = plot([{ x: -3, y: 2, t: 'A' }, { x: 5, y: 2, t: 'B', c: 'heat' }], { segs: [[[-3, 2], [5, 2], { c: 'blue', w: 2.4 }]] });
  }
  if (t === 2) {
    T.keywords[0].fig = sym(3, 2, ['O']); T.target.fig = sym(-3, 2, ['O', 'x', 'y'], { hide: 1, name: 'E' });
    T.retiens[0].explore = { title: 'Déplace le point A', ar: 'حرّك النقطة A', inputs: [{ id: 'x', label: 'x', min: -4, max: 4, value: 3 }, { id: 'y', label: 'y', min: -4, max: 4, value: 2 }],
      draw: v => sym(v.x, v.y, ['O', 'x', 'y']), say: v => `A(${n(v.x)} ; ${n(v.y)}) : par O (${n(-v.x)} ; ${n(-v.y)}), par (Ox) (${n(v.x)} ; ${n(-v.y)}), par (Oy) (${n(-v.x)} ; ${n(v.y)}).` };
    T.retiens[1].fig = sym(4, 1, ['x', 'y']);
    T.example.fig = k => sym(-3, 2, ['O', 'x', 'y'].slice(0, k), { name: 'E' }); T.ensemble.fig = sym(-4, -6, ['O', 'x', 'y'], { hide: 1, name: 'F' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = P(e)[0]; if (!p) return ''; return sym(p[0], p[1], [/rapport à O/.test(e) ? 'O' : /abscisses/.test(e) ? 'x' : 'y'], { hide: 1 }); }));
    T.life.fig = sym(5, 3, ['y'], { hide: 1, name: 'aile' }); T.challenge.fig = plot([{ x: 2, y: -5, t: 'A' }, { x: 2, y: 5, t: 'B', c: 'heat' }, { x: -2, y: 5, t: 'C ?', c: 'glow' }], { segs: [[[2, -5], [2, 5], { dash: 1, c: 'soft' }], [[2, 5], [-2, 5], { dash: 1, c: 'soft' }]] });
  }
  if (t === 3) {
    T.keywords[0].fig = mid([-2, 1], [4, 3], { it: 'I' }); T.target.fig = mid([-5, 4], [3, -2]);
    T.retiens[0].explore = { title: 'Déplace B', ar: 'حرّك B', inputs: [{ id: 'x', label: 'x_B', min: -5, max: 5, value: 3 }, { id: 'y', label: 'y_B', min: -4, max: 4, value: -2 }],
      draw: v => mid([-3, 2], [v.x, v.y], { it: `I(${n((v.x - 3) / 2)} ; ${n((v.y + 2) / 2)})` }), say: v => `x_I = (−3 + ${n(v.x)}) ÷ 2 = ${n((v.x - 3) / 2)} ; y_I = (2 + ${n(v.y)}) ÷ 2 = ${n((v.y + 2) / 2)}.` };
    T.retiens[1].fig = plot([{ x: 1, y: 2, t: 'A' }, { x: 5, y: 3, t: 'B' }, { x: 6, y: 7, t: 'C' }, { x: 2, y: 6, t: 'D', c: 'heat' }, { x: 3.5, y: 4.5, t: 'I', c: 'glow' }], { segs: [[[1, 2], [6, 7], { c: 'blue' }], [[5, 3], [2, 6], { c: 'heat' }], [[1, 2], [5, 3], { c: 'soft', w: 1.4 }], [[5, 3], [6, 7], { c: 'soft', w: 1.4 }], [[6, 7], [2, 6], { c: 'soft', w: 1.4 }], [[2, 6], [1, 2], { c: 'soft', w: 1.4 }]] });
    T.example.fig = k => mid([-5, 4], [3, -2], { it: k >= 3 ? 'I(−1 ; 1)' : 'I ?' }); T.ensemble.fig = mid([7, -1], [-3, 9]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = P(e); if (p.length >= 2) return mid(p[0], p[1]); const d = (e.match(/[−-]?\d+/g) || []).map(x => +x.replace('−', '-')); return d.length >= 2 ? K.line(Math.min(d[0], d[1], 2 * d[1] - d[0]) - 2, Math.max(d[0], d[1], 2 * d[1] - d[0]) + 2, { step: 2, every: 4, marks: [{ v: d[0], label: 'x_A' }, { v: d[1], label: 'x_I', c: 'heat', up: false }, { v: 2 * d[1] - d[0], label: '?', c: 'glow' }] }) : ''; }));
    T.life.fig = mid([-6, 2], [10, 8], { it: 'puits ?' }); T.challenge.fig = plot([{ x: 1, y: 2, t: 'A' }, { x: 5, y: 3, t: 'B' }, { x: 6, y: 7, t: 'C' }, { x: 2, y: 6, t: 'D ?', c: 'glow' }], { segs: [[[1, 2], [5, 3]], [[5, 3], [6, 7]]] });
  }
}
