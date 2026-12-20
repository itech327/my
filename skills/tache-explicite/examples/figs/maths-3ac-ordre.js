/* figures · ordre et racines 3AC: roots on a line, intervals carried, bounds */
{
  const T = TASK, t = T.meta.tache, n = K.n, num = s => +String(s).replace(/\s/g, '').replace('−', '-').replace(',', '.');
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  const r2 = x => Math.round(x * 100) / 100;
  const roots = (list, o = {}) => { const v = list.map(z => z[0]), lo = Math.floor(Math.min(...v)) - 1, hi = Math.ceil(Math.max(...v)) + 1;
    return K.line(lo, hi, { step: hi - lo > 14 ? 2 : 1, marks: list.map(([x, l], i) => ({ v: x, label: l, c: ['blue', 'heat', 'ok'][i % 3], up: i % 2 === 0 })), h: 130, label: o.label || 'Racines sur une droite graduée' }); };
  /* interval a < x < b carried by x → kx + c (two parallel axes) */
  const carry = (a, b, k, c, o = {}) => { const fa = k * a + c, fb = k * b + c, lo = Math.min(a, b, fa, fb), hi = Math.max(a, b, fa, fb), pad = (hi - lo) * 0.1 || 1, X = v => 30 + (v - lo + pad) / (hi - lo + 2 * pad) * 270;
    let s = ''; [[40, a, b, 'x', 'blue'], [140, Math.min(fa, fb), Math.max(fa, fb), o.ly || '', 'heat']].forEach(([y, p, q, lab, col]) => { s += G.line(14, y, 306, y, { w: 1.8, c: 'soft' }) + G.line(X(p), y, X(q), y, { c: col, w: 8, op: 0.7 }) + G.text(X(p), y + 22, o.hide && col === 'heat' ? '?' : n(r2(p)), { size: 12, bold: true }) + G.text(X(q), y + 22, o.hide && col === 'heat' ? '?' : n(r2(q)), { size: 12, bold: true }) + G.text(10, y - 8, lab, { size: 13, bold: true, anchor: 'start' }); });
    s += G.line(X(a), 46, X(fa), 134, { c: 'soft', dash: 1, w: 1.2 }) + G.line(X(b), 46, X(fb), 134, { c: 'soft', dash: 1, w: 1.2 }) + (k < 0 ? G.text(160, 96, 'k < 0 : les bornes se croisent', { size: 12, bold: true, c: 'heat-text' }) : '');
    return G.svg(320, 172, s, { label: o.label || 'Un encadrement transformé' }); };
  const bounds = (rows) => { const mx = Math.max(...rows.map(r => r[2] - r[1])); let s = ''; rows.forEach(([lab, a, b, c], i) => { const y = 24 + i * 40, w = 40 + 170 * (b - a) / mx, x0 = 110; s += G.text(54, y + 5, lab, { size: 14, bold: true, anchor: 'end' }) + G.line(x0, y, x0 + w, y, { c: c || 'blue', w: 9, op: 0.75 }) +
      G.text(x0 - 8, y + 5, typeof a === 'string' ? a : n(r2(a)), { size: 13, bold: true, anchor: 'end' }) + G.text(x0 + w + 8, y + 5, typeof b === 'string' ? b : n(r2(b)), { size: 13, bold: true, anchor: 'start' }); }); return G.svg(320, 24 + rows.length * 40, s, { label: 'Encadrements' }); };
  if (t === 1) {
    T.keywords[1].fig = K.chips([{ t: '4√5', c: 'blue' }, '=', { t: '√(16 × 5)', c: 'heat' }, '=', { t: '√80', c: 'ok' }]);
    T.target.fig = roots([[4 * Math.sqrt(5), '4√5 = √80'], [6 * Math.sqrt(2), '6√2 = √72']]);
    T.retiens[0].explore = { title: 'Choisis n', ar: 'اختر n', inputs: [{ id: 'n', label: 'n', min: 2, max: 100, value: 20 }],
      draw: v => roots([[Math.floor(Math.sqrt(v.n)), String(Math.floor(Math.sqrt(v.n)))], [Math.sqrt(v.n), '√' + v.n], [Math.floor(Math.sqrt(v.n)) + 1, String(Math.floor(Math.sqrt(v.n)) + 1)]]),
      say: v => `${Math.floor(Math.sqrt(v.n)) ** 2} ≤ ${v.n} < ${(Math.floor(Math.sqrt(v.n)) + 1) ** 2}, donc ${Math.floor(Math.sqrt(v.n))} ≤ √${v.n} < ${Math.floor(Math.sqrt(v.n)) + 1}.` };
    T.retiens[1].fig = roots([[3, '3 = √9'], [Math.sqrt(10), '√10'], [4, '4 = √16']]);
    T.example.fig = k => roots([[4 * Math.sqrt(5), k >= 1 ? '√80' : '4√5'], [6 * Math.sqrt(2), k >= 2 ? '√72' : '6√2']]); T.ensemble.fig = roots([[3 * Math.sqrt(7), '3√7 = √63'], [8, '8 = √64']]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.replace(/\s/g, ''); let m = z.match(/(\d+)√(\d+);(\d+)√(\d+)/); if (m) return roots([[m[1] * Math.sqrt(m[2]), m[1] + '√' + m[2]], [m[3] * Math.sqrt(m[4]), m[3] + '√' + m[4]]]);
      m = z.match(/√(\d+)<k\+1/); if (m) return roots([[Math.sqrt(+m[1]), '√' + m[1]], [Math.floor(Math.sqrt(+m[1])), '?']]); m = z.match(/^(\d+)√(\d+)=√n/); return m ? roots([[m[1] * Math.sqrt(m[2]), m[1] + '√' + m[2] + ' = √?']]) : ''; }));
    T.life.fig = roots([[Math.sqrt(20), '√20 m'], [4, '?'], [5, '?']]); T.challenge.fig = roots([[3, '√9'], [5, '√25']]);
  }
  if (t === 2) {
    T.keywords[3].fig = carry(-1, 3, -2, 5, { ly: '−2x + 5' }); T.keywords[0].fig = carry(-1, 3, 1, 2, { ly: 'x + 2' });
    T.target.fig = carry(-1, 3, -2, 5, { ly: '−2x + 5', hide: 1 });
    T.retiens[0].explore = { title: 'Choisis k', ar: 'اختر k', inputs: [{ id: 'k', label: 'k', min: -3, max: 3, value: 2 }],
      draw: v => v.k ? carry(-1, 3, v.k, 0, { ly: v.k + 'x' }) : K.chips([{ t: 'k = 0 : tout vaut 0', c: 'glow' }]), say: v => v.k > 0 ? `${v.k} > 0 : ${-v.k} < ${v.k}x < ${3 * v.k}, même ordre.` : v.k < 0 ? `${v.k} < 0 : ${3 * v.k} < ${v.k}x < ${-v.k}, l’ordre s’inverse.` : '' };
    T.retiens[1].fig = carry(2, 5, 1, -3, { ly: 'x − 3' });
    T.example.fig = k => carry(-1, 3, -2, 5, { ly: '−2x + 5', hide: k < 3 }); T.ensemble.fig = carry(2, 6, -3, 4, { ly: '−3x + 4', hide: 1 });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.replace(/\s/g, ''), m = z.match(/^([−-]?\d+)<x<([−-]?\d+)donc.*<([−-]?\d*)x([+−-]\d+)?</); if (!m) return ''; const k = m[3] === '' ? 1 : m[3] === '−' || m[3] === '-' ? -1 : num(m[3]), c = m[4] ? num(m[4]) : 0;
      return carry(num(m[1]), num(m[2]), k, c, { ly: (m[3] || '') + 'x' + (m[4] ? ' ' + m[4][0] + ' ' + m[4].slice(1) : ''), hide: 1 }); }));
    T.life.fig = carry(13, 15, 20, 10, { ly: '20x + 10', hide: 1 });
  }
  if (t === 3) {
    T.keywords[2].fig = bounds([['x', 3.2, 3.3]]); T.keywords[4].fig = bounds([['y', 1.4, 1.5], ['−y', -1.5, -1.4, 'heat']]);
    T.target.fig = bounds([['x', 3.2, 3.3], ['y', 1.4, 1.5, 'heat'], ['x − y', '?', '?', 'ok']]);
    T.retiens[0].fig = bounds([['x', 3.2, 3.3], ['y', 1.4, 1.5, 'heat'], ['x + y', 4.6, 4.8, 'ok']]);
    T.retiens[1].explore = { title: 'Soustrais avec l’opposé', ar: 'اطرح بواسطة المقابل', inputs: [{ id: 'k', label: 'étape', min: 0, max: 2, value: 0 }],
      draw: v => bounds([['x', 3.2, 3.3], ...(v.k >= 0 ? [['y', 1.4, 1.5, 'heat']] : []), ...(v.k >= 1 ? [['−y', -1.5, -1.4, 'heat']] : []), ...(v.k >= 2 ? [['x − y', 1.7, 1.9, 'ok']] : [])]),
      say: v => ['On ne soustrait pas les bornes directement.', 'On encadre −y : −1,5 < −y < −1,4.', 'On ajoute : 3,2 − 1,5 < x − y < 3,3 − 1,4.'][v.k] };
    T.example.fig = k => bounds([['x', 3.2, 3.3], ['−y', -1.5, -1.4, 'heat'], ['x − y', k >= 3 ? 1.7 : '?', k >= 3 ? 1.9 : '?', 'ok']]); T.ensemble.fig = bounds([['√5', 2.2, 2.3], ['−√3', -1.8, -1.7, 'heat']]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const d = (String(e).match(/[−-]?\d+(?:,\d+)?/g) || []).map(num); return d.length >= 4 ? bounds([['x', d[0], d[1]], ['y', d[2], d[3], 'heat'], [(e.match(/m < ([^<]+) </) || ['', '?'])[1].trim(), '?', '?', 'ok']]) : ''; }));
    T.life.fig = bounds([['L', 24, 25], ['l', 15, 16, 'heat'], ['aire', '?', '?', 'ok']]); T.challenge.fig = bounds([['√2', 1.4, 1.5], ['−2√2', -3, -2.8, 'heat']]);
  }
}
