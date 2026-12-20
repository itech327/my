/* figures · ordre 2AC: a − b on a number line, inequalities carried from one axis to another, bounds */
{
  const T = TASK, t = T.meta.tache, n = K.n, fv = s => { s = String(s).replace('−', '-'); if (/\//.test(s)) { const [a, b] = s.split('/'); return +a / +b; } return +s.replace(',', '.'); };
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* a and b on a zoomed line, with the gap a − b */
  const cmp = (a, b, la, lb, o = {}) => { const lo = Math.min(a, b), hi = Math.max(a, b), pad = (hi - lo) * 0.6 || 0.5, A = lo - pad, B = hi + pad, X = v => 30 + (v - A) / (B - A) * 260;
    let s = G.arrow(14, 80, 310, 80, { w: 2 }) + G.circle(X(a), 80, 7, { fill: 'blue', c: 'ink' }) + G.circle(X(b), 80, 7, { fill: 'heat', c: 'ink' }) + G.text(X(a), 62, 'a = ' + la, { size: 14, bold: true }) + G.text(X(b), 108, 'b = ' + lb, { size: 14, bold: true });
    s += G.arrow(X(b), 128, X(a), 128, { c: a > b ? 'ok' : 'bad', w: 2.6 }) + G.text((X(a) + X(b)) / 2, 150, o.d ?? 'a − b ' + (a > b ? '> 0' : '< 0'), { size: 14, bold: true });
    return G.svg(320, 160, s, { label: o.label || 'Comparer a et b' }); };
  /* interval on axis "x" carried to axis "kx + c" */
  const carry = (bound, dir, strict, k, c, o = {}) => { const W = 320, f = x => k * x + c, nb = f(bound), dir2 = k < 0 ? -dir : dir;
    const axis = (y, val, d, lab, col) => { const X = 160; let s = G.line(20, y, 300, y, { w: 2 }) + G.text(20, y - 12, lab, { size: 13, bold: true, anchor: 'start' });
      s += G.line(X, y, d > 0 ? 300 : 20, y, { c: col, w: 7, op: 0.7 }) + G.circle(X, y, 7, { fill: strict ? 'card' : col, c: col, w: 2.6 }) + G.text(X, y > 100 ? y + 26 : y - 14, val, { size: 14, bold: true }); return s; };
    let s = axis(50, n(bound), dir, o.lx || 'x', 'blue') + axis(140, o.res ?? n(nb), dir2, o.ly || '', 'heat');
    s += G.arrow(160, 62, 160, 120, { c: 'soft', w: 1.6 }) + G.text(170, 98, (k < 0 ? '× ' + n(k) + ' : le sens change' : '× ' + n(k)) + (c ? ', ' + (c > 0 ? '+ ' : '− ') + n(Math.abs(c)) : ''), { size: 12, anchor: 'start', bold: k < 0 });
    return G.svg(W, 176, s, { label: o.label || 'Une inégalité transformée' }); };
  /* bounds: intervals [a, b] stacked, the last one is the result */
  const bounds = (rows, o = {}) => { const mx = Math.max(...rows.map(r => r[2] - r[1])); let s = '';
    rows.forEach(([lab, a, b, c], i) => { const y = 24 + i * 40, w = 40 + 170 * (b - a) / mx, x0 = 110; s += G.text(50, y + 5, lab, { size: 14, bold: true, anchor: 'end' }) + G.line(x0, y, x0 + w, y, { c: c || 'blue', w: 9, op: 0.75 }) +
      G.text(x0 - 8, y + 5, n(a), { size: 13, bold: true, anchor: 'end' }) + G.text(x0 + w + 8, y + 5, n(b), { size: 13, bold: true, anchor: 'start' }) + G.text(x0 + w / 2, y + 22, 'amplitude ' + n(Math.round((b - a) * 1000) / 1000), { size: 11, c: 'soft' }); });
    return G.svg(320, 24 + rows.length * 40, s, { label: o.label || 'Encadrements' }); };
  if (t === 1) {
    T.keywords[1].fig = cmp(5 / 6, 7 / 9, '5/6', '7/9'); T.keywords[2].fig = T.keywords[1].fig;
    T.target.fig = cmp(5 / 6, 7 / 9, '5/6', '7/9', { d: 'a − b = 1/18 > 0' });
    T.retiens[0].explore = { title: 'Déplace b', ar: 'حرّك b', inputs: [{ id: 'b', label: 'b', min: -3, max: 3, step: 0.5, value: 1 }], draw: v => cmp(1, v.b === 1 ? 1.0001 : v.b, '1', n(v.b), { d: `a − b = ${n(1 - v.b)} ${1 - v.b > 0 ? '> 0' : 1 - v.b < 0 ? '< 0' : '= 0'}` }),
      say: v => 1 - v.b > 0 ? 'a − b > 0, donc a > b.' : 1 - v.b < 0 ? 'a − b < 0, donc a < b.' : 'a − b = 0, donc a = b.' };
    T.retiens[1].fig = T.target.fig;
    T.example.fig = k => cmp(7 / 12, 5 / 8, '7/12', '5/8', { d: k >= 2 ? 'a − b = −1/24 < 0' : 'a − b = ?' }); T.ensemble.fig = cmp(3 / 5, 5 / 8, '3/5', '5/8', { d: 'a − b = ?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.match(/a = ([−-]?\d+\/\d+)\s+et\s+b = ([−-]?\d+\/\d+)/); return m ? cmp(fv(m[1]), fv(m[2]), m[1], m[2], { d: 'a − b = ?' }) : ''; }));
    T.life.fig = cmp(0.75, 0.7, '3/4 L', '7/10 L', { d: 'A − B = ?' }); T.challenge.fig = cmp(3, 7, 'x + 3', 'x + 7', { d: '(x + 3) − (x + 7) = ?' });
  }
  if (t === 2) {
    T.keywords[4].fig = carry(4, -1, 1, 3, 0, { ly: '3x' }); T.keywords[5].fig = carry(4, -1, 1, -3, 0, { ly: '−3x' });
    T.target.fig = carry(4, -1, 1, 3, -2, { ly: '3x − 2' });
    T.retiens[0].fig = carry(4, -1, 1, 3, -2, { ly: '3x − 2' });
    T.retiens[1].explore = { title: 'Choisis le multiplicateur', ar: 'اختر المضاعف', inputs: [{ id: 'k', label: 'k', min: -4, max: 4, value: -3 }],
      draw: v => v.k === 0 ? K.chips([{ t: 'k = 0 : tout devient 0', c: 'glow' }]) : carry(4, -1, 1, v.k, 0, { ly: v.k + 'x' }),
      say: v => v.k > 0 ? `x < 4 ⇒ ${v.k}x < ${4 * v.k} : même sens.` : v.k < 0 ? `x < 4 ⇒ ${v.k}x > ${4 * v.k} : le sens change.` : 'Multiplier par 0 ne garde pas l’inégalité.' };
    T.example.fig = k => carry(-2, 1, 0, -4, 3, { ly: '−4x + 3', res: k >= 3 ? '11' : '?' }); T.ensemble.fig = carry(7, -1, 1, -2, 1, { ly: '−2x + 1', res: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.replace(/\s+/g, ' ').match(/x ([<>]|≤|≥) ([−-]?\d+(?:,\d+)?) donc ([−-]?\d*)x ?([+−-] ?\d+)?/); if (!m) return '';
      const k = m[3] === '' ? 1 : m[3] === '−' || m[3] === '-' ? -1 : fv(m[3]), c = m[4] ? fv(m[4].replace(/\s/g, '')) : 0; return carry(fv(m[2]), /[>≥]/.test(m[1]) ? 1 : -1, /[<>]/.test(m[1]), k, c, { ly: e.split('donc')[1].split(/[<>≤≥]/)[0].trim(), res: '?' }); }));
    T.life.fig = carry(12, 1, 0, 15, -30, { ly: '15x − 30', res: '?' });
  }
  if (t === 3) {
    T.keywords[0].fig = bounds([['x', 3.1, 3.2]]); T.keywords[2].fig = bounds([['x', 3.1, 3.2], ['y', 1.4, 1.5, 'heat'], ['x+y', 4.5, 4.7, 'ok']]);
    T.target.fig = bounds([['x', 3.1, 3.2], ['y', 1.4, 1.5, 'heat'], ['x+y', 4.5, 4.7, 'ok']]);
    T.retiens[0].explore = { title: 'Resserre l’encadrement de y', ar: 'ضيّق تأطير y', inputs: [{ id: 'w', label: 'largeur', min: 0.05, max: 0.5, step: 0.05, value: 0.1 }],
      draw: v => bounds([['x', 3.1, 3.2], ['y', 1.4, Math.round((1.4 + v.w) * 100) / 100, 'heat'], ['x+y', 4.5, Math.round((4.6 + v.w) * 100) / 100, 'ok']]), say: v => `L’amplitude de x + y = 0,1 + ${n(v.w)} = ${n(Math.round((0.1 + v.w) * 100) / 100)}.` };
    T.retiens[1].fig = bounds([['L', 4.2, 4.3], ['l', 2.5, 2.6, 'heat'], ['L+l', 6.7, 6.9, 'ok'], ['P', 13.4, 13.8, 'glow']]);
    T.example.fig = k => bounds([['x', 5.3, 5.4], ['2x', 10.6, 10.8, 'blue'], ['y', 2.1, 2.2, 'heat'], ...(k >= 3 ? [['2x+y', 12.7, 13, 'ok']] : [])]);
    T.ensemble.fig = bounds([['L', 7.5, 7.6], ['l', 4.2, 4.3, 'heat']]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const d = (e.match(/\d+(?:,\d+)?/g) || []).map(fv); return d.length >= 4 ? bounds([['x', d[0], d[1]], ['y', d[2], d[3], 'heat']]) : ''; }));
    T.life.fig = bounds([['L', 1.8, 1.9], ['l', 0.8, 0.9, 'heat']]); T.challenge.fig = bounds([['π', 3.1, 3.2], ['2πr', 31, 32, 'ok']]);
  }
}
