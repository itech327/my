/* figures · repère 3AC: vectors and midpoints by coordinates, distance, equations of lines */
{
  const T = TASK, t = T.meta.tache, n = K.n, P = s => [...String(s).matchAll(/\(\s*([−-]?\d+(?:,\d+)?)\s*;\s*([−-]?\d+(?:,\d+)?)\s*\)/g)].map(m => [m[1], m[2]].map(x => +x.replace('−', '-').replace(',', '.')));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  const box = pts => { const xs = pts.map(p => p[0]).concat([0]), ys = pts.map(p => p[1]).concat([0]); return [Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1]; };
  const vec = (A, B, o = {}) => { const I = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], pts = [{ x: A[0], y: A[1], t: o.na || 'A' }, { x: B[0], y: B[1], t: o.nb || 'B' }]; if (o.mid) pts.push({ x: I[0], y: I[1], t: o.mid === true ? 'I ?' : o.mid, c: 'glow' });
    const segs = o.steps ? [[A, [B[0], A[1]], { c: 'blue', w: 2.4, dash: 1 }], [[B[0], A[1]], B, { c: 'heat', w: 2.4, dash: 1 }]] : [];
    const over = o.steps ? Q => { const a = Q((A[0] + B[0]) / 2, A[1]), b = Q(B[0], (A[1] + B[1]) / 2); return G.text(a[0], a[1] + (B[1] > A[1] ? 16 : -8), o.dx ?? 'Δx = ' + n(B[0] - A[0]), { size: 12, bold: true }) + G.text(b[0] + (B[0] > A[0] ? -6 : 6), b[1], o.dy ?? 'Δy = ' + n(B[1] - A[1]), { size: 12, bold: true, anchor: B[0] > A[0] ? 'end' : 'start' }); } : null;
    const [a, b, c, d] = box([A, B]); return K.plane(a, b, c, d, { pts, segs, arrows: o.arrow === false ? [] : [[A, B, { c: 'ok' }]], over, maxh: 220, label: o.label || 'Deux points et le vecteur AB' }); };
  const line = (m, p, pts = [], o = {}) => { const xs = pts.map(q => q[0]).concat([0]), x0 = Math.min(...xs) - 2, x1 = Math.max(...xs) + 2, ys = [m * x0 + p, m * x1 + p, 0, ...pts.map(q => q[1])];
    return K.graph(x0, x1, Math.min(...ys) - 1, Math.max(...ys) + 1, { fns: [{ f: x => m * x + p, label: o.fl }], pts: pts.map((q, i) => ({ x: q[0], y: q[1], t: (o.names || 'AB')[i] })), label: o.label || 'Droite y = mx + p' }); };
  if (t === 1) {
    T.keywords[2].fig = vec([-2, 1], [3, 3]); T.keywords[3].fig = vec([-2, 1], [4, 3], { mid: 'I', arrow: false });
    T.target.fig = vec([-3, 4], [5, -2], { mid: true, steps: 1, dx: '?', dy: '?' });
    T.retiens[0].explore = { title: 'Déplace B', ar: 'حرّك B', inputs: [{ id: 'x', label: 'x_B', min: -5, max: 6, value: 5 }, { id: 'y', label: 'y_B', min: -4, max: 5, value: -2 }],
      draw: v => vec([-3, 4], [v.x, v.y], { steps: 1, mid: `I(${n((v.x - 3) / 2)} ; ${n((v.y + 4) / 2)})` }), say: v => `Vecteur AB (${n(v.x + 3)} ; ${n(v.y - 4)}) : arrivée moins départ. Milieu I(${n((v.x - 3) / 2)} ; ${n((v.y + 4) / 2)}).` };
    T.retiens[1].fig = vec([-2, 1], [4, 3], { mid: 'I(1 ; 2)', arrow: false });
    T.example.fig = k => vec([-3, 4], [5, -2], { steps: 1, dx: k >= 1 ? 'Δx = 8' : '?', dy: k >= 1 ? 'Δy = −6' : '?', mid: k >= 3 ? 'I(1 ; 1)' : true }); T.ensemble.fig = vec([4, -1], [-2, 5], { na: 'E', nb: 'F', mid: true, steps: 1, dx: '?', dy: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const p = P(e); return p.length >= 2 ? vec(p[0], p[1], i === 2 ? { mid: true, arrow: false } : { steps: 1, dx: i === 0 ? '?' : undefined, dy: i === 1 ? '?' : undefined }) : ''; }));
    T.life.fig = vec([-3, 2], [5, 6], { na: 'école', nb: 'mosquée', mid: 'arrêt ?', arrow: false }); T.challenge.fig = K.plane(-2, 6, -3, 5, { pts: [{ x: -1, y: 4, t: 'A' }, { x: 2, y: 1, t: 'I', c: 'glow' }, { x: 5, y: -2, t: 'B ?', c: 'heat' }], segs: [[[-1, 4], [5, -2], { c: 'soft', dash: 1 }]] });
  }
  if (t === 2) {
    T.keywords[1].fig = vec([-1, 3], [5, -5], { steps: 1, arrow: false }); T.keywords[4].fig = T.keywords[1].fig;
    T.target.fig = vec([-1, 3], [5, -5], { steps: 1, arrow: false, na: 'C', nb: 'D', label: 'CD² = Δx² + Δy²' });
    T.retiens[0].explore = { title: 'Déplace D', ar: 'حرّك D', inputs: [{ id: 'x', label: 'x_D', min: -4, max: 7, value: 5 }, { id: 'y', label: 'y_D', min: -5, max: 6, value: -5 }],
      draw: v => vec([-1, 3], [v.x, v.y], { steps: 1, arrow: false, na: 'C', nb: 'D' }), say: v => { const a = v.x + 1, b = v.y - 3, d2 = a * a + b * b; return `CD² = ${n(a)}² + ${n(b)}² = ${d2}, CD = ${Number.isInteger(Math.sqrt(d2)) ? Math.sqrt(d2) : '√' + d2}.`; } };
    T.retiens[1].fig = K.rtri(6, 8, { la: 'Δx', lb: 'Δy', lc: 'AB' });
    T.example.fig = k => vec([-1, 3], [5, -5], { steps: 1, arrow: false, na: 'C', nb: 'D', dx: k >= 1 ? 'Δx = 6' : '?', dy: k >= 1 ? 'Δy = −8' : '?' }); T.ensemble.fig = vec([2, -3], [7, 9], { steps: 1, arrow: false, na: 'M', nb: 'N', dx: '?', dy: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = P(e); if (p.length >= 2) return vec(p[0], p[1], { steps: 1, arrow: false }); const d = (e.match(/Δx = ([−-]?\d+) et Δy = ([−-]?\d+)/) || []).slice(1).map(x => +x.replace('−', '-')); return d.length ? K.rtri(Math.abs(d[0]), Math.abs(d[1]), { la: 'Δx = ' + n(d[0]), lb: 'Δy = ' + n(d[1]), lc: '?' }) : ''; }));
    T.life.fig = vec([1, 2], [7, 10], { steps: 1, arrow: false, na: 'maison', nb: 'souk' }); T.challenge.fig = K.plane(0, 9, 0, 6, { pts: [{ x: 1, y: 1, t: 'A' }, { x: 4, y: 5, t: 'B' }, { x: 8, y: 2, t: 'C' }], segs: [[[1, 1], [4, 5]], [[4, 5], [8, 2]], [[1, 1], [8, 2], { c: 'heat' }]] });
  }
  if (t === 3) {
    T.keywords[0].fig = line(2, 1, [], { fl: 'y = 2x + 1' }); T.keywords[3].fig = K.graph(-3, 3, -5, 7, { fns: [{ f: x => 2 * x + 1, label: 'y = 2x + 1' }, { f: x => 2 * x - 3, c: 'heat', label: 'y = 2x − 3', dy: 16 }] });
    T.target.fig = line(-2, 3, [[-2, 7], [3, -3]], { fl: 'y = ?x + ?' });
    T.retiens[0].explore = { title: 'Change m et p', ar: 'غيّر m و p', inputs: [{ id: 'm', label: 'm', min: -3, max: 3, step: 0.5, value: -2 }, { id: 'p', label: 'p', min: -4, max: 4, value: 3 }],
      draw: v => K.graph(-4, 4, -10, 10, { fns: [{ f: x => v.m * x + v.p, label: `y = ${n(v.m)}x ${v.p < 0 ? '−' : '+'} ${Math.abs(v.p)}` }], pts: [{ x: 0, y: v.p, t: 'p' }, { x: 1, y: v.m + v.p, t: '+1 → +m' }] }), say: v => `Quand x augmente de 1, y change de m = ${n(v.m)} ; la droite coupe l’axe des ordonnées en p = ${v.p}.` };
    T.retiens[1].fig = K.graph(-3, 3, -6, 6, { fns: [{ f: x => 2 * x, label: 'm = 2' }, { f: x => -x / 2, c: 'heat', label: 'm′ = −1/2', dy: 16 }], label: 'Perpendiculaires : m × m′ = −1' });
    T.example.fig = k => line(-2, 3, [[-2, 7], [3, -3]], { fl: k >= 3 ? 'y = −2x + 3' : k >= 1 ? 'm = −2' : 'y = mx + p' }); T.ensemble.fig = line(0.5, 0, [[2, 1], [6, 3]], { fl: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = P(e); if (p.length >= 2) { const m = (p[1][1] - p[0][1]) / (p[1][0] - p[0][0]); return line(m, p[0][1] - m * p[0][0], p); } const r = e.match(/y = ([−-]?\d*)x \+ p passe par A\(([−-]?\d+) ; ([−-]?\d+)\)/); if (r) { const m = +(r[1] || 1), a = [+r[2].replace('−', '-'), +r[3].replace('−', '-')]; return line(m, a[1] - m * a[0], [a], { fl: 'p = ?' }); } return ''; }));
    T.life.fig = K.graph(0, 400, 0, 140, { fns: [{ f: x => 120 - 0.2 * x, label: 'piste' }], pts: [{ x: 0, y: 120, t: 'A' }, { x: 400, y: 40, t: 'B' }] }); T.challenge.fig = K.graph(-1, 5, -6, 10, { fns: [{ f: x => 2 * x + 7, c: 'line', label: 'y = 2x + 7' }, { f: x => 2 * x - 5, label: '(D)' }], pts: [{ x: 3, y: 1, t: 'A' }] });
  }
}
