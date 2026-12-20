/* figures · fonctions linéaires et affines 3AC: graphs, image and antecedent read on the line */
{
  const T = TASK, t = T.meta.tache, n = K.n, num = s => +String(s).replace(/\s/g, '').replace('−', '-').replace(',', '.');
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* line y = ax + b on a window around the given points */
  const line = (a, b, pts = [], o = {}) => { const xs = pts.map(p => p.x).concat([0, o.xmin ?? -1, o.xmax ?? 1]), x0 = Math.min(...xs) - 1, x1 = Math.max(...xs) + 1, f = x => a * x + b;
    const ys = [f(x0), f(x1), 0, ...pts.map(p => p.y)], y0 = Math.min(...ys), y1 = Math.max(...ys), pad = (y1 - y0) * 0.1 || 1;
    return K.graph(x0, x1, y0 - pad, y1 + pad, { fns: [{ f, c: 'blue', label: o.fl }], pts: pts.map(p => ({ ...p, guide: 1 })), label: o.label || 'Droite représentative', over: o.over }); };
  const f1 = e => { const m = String(e).match(/f\(x\) = ([−-]?[\d,]*)x(?: ([+−-]) ([\d,]+))?/); if (!m) return null; const a = m[1] === '' ? 1 : m[1] === '−' || m[1] === '-' ? -1 : num(m[1]); return [a, m[2] ? (m[2] === '+' ? 1 : -1) * num(m[3]) : 0]; };
  if (t === 1) {
    T.keywords[0].fig = line(2, 0, [], { fl: 'f(x) = 2x', xmin: -3, xmax: 3 }); T.keywords[5].fig = T.keywords[0].fig;
    T.target.fig = line(-3.5, 0, [{ x: -2, y: 7, t: 'f(−2) = 7' }, { x: 6, y: -21, t: '?' }]);
    T.retiens[0].explore = { title: 'Change le coefficient a', ar: 'غيّر المعامل a', inputs: [{ id: 'a', label: 'a', min: -4, max: 4, step: 0.5, value: 2 }],
      draw: v => K.graph(-4, 4, -16, 16, { fns: [{ f: x => v.a * x, c: 'blue', label: 'f(x) = ' + n(v.a) + 'x' }], pts: [{ x: 3, y: 3 * v.a, t: 'f(3) = ' + n(3 * v.a), guide: 1 }] }),
      say: v => v.a > 0 ? `a = ${n(v.a)} > 0 : la droite monte et passe par l’origine.` : v.a < 0 ? `a = ${n(v.a)} < 0 : la droite descend et passe par l’origine.` : 'a = 0 : la droite est l’axe des abscisses.' };
    T.retiens[1].fig = line(4, 0, [{ x: 5, y: 20, t: 'antécédent 5 → image 20' }]);
    T.example.fig = k => line(-3.5, 0, [{ x: -2, y: 7, t: '(−2 ; 7)' }, ...(k >= 2 ? [{ x: 6, y: -21, t: k >= 4 ? '(6 ; −21)' : 'f(6) = ?' }] : [])]); T.ensemble.fig = line(1.2, 0, [{ x: 10, y: 12, t: '?' }], { label: 'Prix des crayons' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const p = f1(e); if (p) { const m = e.match(/f\(([−-]?[\d,]+)\)/), x = m ? num(m[1]) : null; if (x != null) return line(p[0], 0, [{ x, y: p[0] * x, t: '?' }]); const y = num((e.match(/antécédent de ([−-]?[\d,]+)/) || [])[1]); return line(p[0], 0, [{ x: y / p[0], y, t: '?' }]); }
      const m = e.match(/f\(([−-]?[\d,]+)\) = ([−-]?[\d,]+)/); return m ? line(num(m[2]) / num(m[1]), 0, [{ x: num(m[1]), y: num(m[2]), t: 'a = ?' }]) : ''; }));
    T.life.fig = line(4, 0, [{ x: 9.5, y: 38, t: '38 DH' }], { label: 'Taxi : 4 DH par km' }); T.challenge.fig = line(2.5, 0, [{ x: 3, y: 7.5, t: 'f(3) = 7,5' }, { x: 8, y: 20, t: 'f(8) = ?' }]);
  }
  if (t === 2) {
    T.keywords[0].fig = line(2, 1, [], { fl: '2x + 1', xmin: -3, xmax: 3 }); T.keywords[2].fig = line(2, 3, [{ x: 0, y: 3, t: 'b = 3' }]);
    T.target.fig = line(0.5, 30, [{ x: 50, y: 55, t: '55 DH' }], { label: 'Abonnement : f(x) = 0,5x + 30' });
    T.retiens[0].explore = { title: 'Change a et b', ar: 'غيّر a و b', inputs: [{ id: 'a', label: 'a', min: -3, max: 3, step: 0.5, value: 1 }, { id: 'b', label: 'b', min: -5, max: 5, value: 2 }],
      draw: v => K.graph(-5, 5, -15, 15, { fns: [{ f: x => v.a * x + v.b, c: 'blue' }, { f: x => v.a * x, c: 'line' }], pts: [{ x: 0, y: v.b, t: 'b = ' + n(v.b) }] }),
      say: v => `f(x) = ${n(v.a)}x ${v.b < 0 ? '−' : '+'} ${Math.abs(v.b)} : parallèle à la droite de ${n(v.a)}x, décalée de ${n(v.b)}.` + (v.b === 0 ? ' b = 0 : f est linéaire.' : '') };
    T.retiens[1].fig = line(-3, 2, [{ x: 0, y: 2, t: 'b = 2' }]);
    T.example.fig = k => line(0.5, 30, [{ x: 0, y: 30, t: '30 DH' }, ...(k >= 2 ? [{ x: 40, y: 50, t: 'f(40)' }] : []), ...(k >= 4 ? [{ x: 50, y: 55, t: '55 DH' }] : [])]);
    T.ensemble.fig = line(-3, 2, [{ x: 4, y: -10, t: '?' }]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const p = f1(e); if (!p) return ''; const m = e.match(/f\(([−-]?[\d,]+)\)/); if (m) return line(p[0], p[1], [{ x: num(m[1]), y: p[0] * num(m[1]) + p[1], t: '?' }]);
      const y = (e.match(/antécédent de ([−-]?[\d,]+)/) || [])[1]; if (y) return line(p[0], p[1], [{ x: (num(y) - p[1]) / p[0], y: num(y), t: '?' }]); const s = (e.match(/pour (\d+)/) || [])[1]; return s ? line(p[0], p[1], [{ x: +s, y: p[0] * s + p[1], t: '?' }]) : line(p[0], p[1]); }));
    T.life.fig = line(-0.25, 1.5, [{ x: 6, y: 0, t: '?' }], { label: 'La bouteille se vide' }); T.challenge.fig = K.graph(-1, 8, -6, 16, { fns: [{ f: x => 3 * x - 4, c: 'blue', label: 'f' }, { f: x => x + 6, c: 'heat', label: 'g' }], pts: [{ x: 5, y: 11, t: '?' }] });
  }
  if (t === 3) {
    const two = (A, B, o = {}) => { const a = (B[1] - A[1]) / (B[0] - A[0]), b = A[1] - a * A[0]; return line(a, b, [{ x: A[0], y: A[1], t: o.la ?? `(${n(A[0])} ; ${n(A[1])})` }, { x: B[0], y: B[1], t: o.lb ?? `(${n(B[0])} ; ${n(B[1])})` }], o); };
    T.keywords[0].fig = two([1, 1], [3, 5]); T.keywords[2].fig = T.keywords[0].fig;
    T.target.fig = two([-1, 7], [3, -1], { label: 'a = ?, b = ?' });
    T.retiens[0].explore = { title: 'Déplace le point B', ar: 'حرّك النقطة B', inputs: [{ id: 'y', label: 'f(4)', min: -6, max: 10, value: 7 }],
      draw: v => two([1, 1], [4, v.y]), say: v => `a = (${n(v.y)} − 1) ÷ (4 − 1) = ${n(Math.round((v.y - 1) / 3 * 100) / 100)} : variation des images ÷ variation des x.` };
    T.retiens[1].fig = two([0, 5], [2, 1], { la: 'b = 5' });
    T.example.fig = k => two([-1, 7], [3, -1], { label: k >= 2 ? 'a = −2' : 'a = ?' }); T.ensemble.fig = two([2, 1], [5, 10]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = [...String(e).matchAll(/f\(([−-]?[\d,]+)\) = ([−-]?[\d,]+)/g)].map(x => [num(x[1]), num(x[2])]); if (m.length >= 2) return two(m[0], m[1]);
      const p = f1(e); return p && m.length === 1 ? line(p[0], m[0][1] - p[0] * m[0][0], [{ x: m[0][0], y: m[0][1], t: 'b = ?' }]) : ''; }));
    T.life.fig = two([2, 260], [5, 440], { label: 'Le tarif du plombier' }); T.challenge.fig = two([0, 7], [6, 31], { lb: '6 km : 31 DH', label: 'Taxi : combien pour 15 km ?' });
  }
}
