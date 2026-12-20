/* figures · fractions 1AC: bars, pies and a grid for products */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const fr = s => (String(s).match(/\d+\/\d+/g) || []).map(x => x.split('/').map(Number));
  /* rows for a fraction, one bar per whole */
  const rows = (a, b, lab, c) => { const r = []; let k = a; do { r.push([b, Math.min(b, Math.max(0, k)), r.length ? '' : lab, c]); k -= b; } while (k > 0 && r.length < 4); return r; };
  const bars = (list, o = {}) => K.bars(list.flatMap(([a, b, lab, c]) => rows(a, b, lab ?? a + '/' + b, c)), o);
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, fr(q.expr || q.text), q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* a × grid: a/b of the width, c/d of the height */
  const grid = (a, b, c, d, o = {}) => { const W = 220, H = 160, x0 = 50, y0 = 14; let s = '';
    for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) { const inA = i < a, inC = j < c; s += G.rect(x0 + i * W / b, y0 + j * H / d, W / b, H / d, { fill: inA && inC ? 'heat' : inA ? 'blue' : inC ? 'glow' : 'card', op: inA && inC ? 0.85 : 0.35, c: 'ink', w: 1 }); }
    s += G.text(x0 + (a / b) * W / 2, y0 + H + 18, a + '/' + b, { size: 14, bold: true }) + G.text(x0 - 8, y0 + (c / d) * H / 2 + 5, c + '/' + d, { size: 14, bold: true, anchor: 'end' });
    return G.svg(320, H + 40, s + (o.q ? G.text(300, 100, o.q, { size: 15, bold: true, anchor: 'end' }) : ''), { label: o.label || 'Produit de deux fractions sur un carré' }); };
  /* a/b of a quantity Q: a bar of Q cut in b parts */
  const of = (a, b, Q, o = {}) => { const W = 280, x0 = 20; let s = '';
    for (let i = 0; i < b; i++) s += G.rect(x0 + i * W / b, 30, W / b, 40, { fill: i < a ? 'blue' : 'card', op: i < a ? 0.7 : 1, c: 'ink', w: 1.4 }) + (b <= 12 ? G.text(x0 + (i + 0.5) * W / b, 56, o.part ?? n(Q / b), { size: 12, bold: true }) : '');
    s += G.text(160, 20, (o.total ?? n(Q)) + (o.unit || ''), { size: 14, bold: true }) + G.line(x0, 80, x0 + W * a / b, 80, { c: 'heat', w: 3 }) + G.text(x0 + W * a / b / 2, 98, o.res ?? '?', { size: 15, bold: true, fx: (o.res ?? '?') === '?' ? 'pulse' : null });
    return G.svg(320, 110, s, { label: o.label || `Les ${a}/${b} de ${n(Q)}` }); };
  if (t === 1) {
    T.keywords[0].fig = K.pie(4, 3, { small: 1, w: 320, cx: 160 }); T.keywords[1].fig = K.bars([[5, 3, '3', 'heat']], { small: 1 }); T.keywords[2].fig = K.bars([[5, 3, '/5']], { small: 1 });
    T.keywords[3].fig = bars([[1, 2], [2, 4], [4, 8]], { small: 1 }); T.keywords[4].fig = bars([[6, 8], [3, 4]], { small: 1 });
    T.target.fig = bars([[12, 16], [3, 4, null, 'heat']]);
    T.retiens[0].explore = { title: 'Découpe la barre', ar: 'قطّع الشريط', inputs: [{ id: 'k', label: '× k', min: 1, max: 6, value: 1 }],
      draw: v => bars([[2, 5], [2 * v.k, 5 * v.k, null, 'heat']]), say: v => `2/5 = ${2 * v.k}/${5 * v.k} : la partie colorée ne change pas.`, goal: { text: 'Défi : écris 2/5 avec le dénominateur 15.', test: v => v.k === 3 } };
    T.retiens[1].fig = bars([[10, 15, '2/3'], [9, 15, '3/5', 'heat']]);
    T.example.fig = k => bars([[36, 48], ...(k >= 1 ? [[9, 12, null, 'heat']] : []), ...(k >= 3 ? [[3, 4, null, 'ok']] : [])]);
    T.ensemble.fig = bars([[15, 18, '5/6'], [14, 18, '7/9', 'heat']]);
    T.practice.levels.forEach((L, i) => wrap(L, (q, f, e) => i === 0 ? K.bars([...rows(f[0][0], f[0][1], f[0].join('/')), [+e.match(/\/(\d+)\s*$/)[1], 0, '?/' + e.match(/\/(\d+)\s*$/)[1], 'heat']]) : i === 1 ? bars([[f[0][0], f[0][1]]]) : bars(f.map(([a, b], j) => [a, b, null, j ? 'heat' : 'blue']))));
    T.life.fig = of(12, 30, 30, { part: '', total: '30 pages', res: '12 pages lues', label: '12 pages sur 30' });
    T.challenge.fig = bars([[84, 126]]);
  }
  if (t === 2) {
    T.keywords[0].fig = bars([[3, 10, '3/10'], [5, 10, '5/10', 'heat']], { small: 1 }); T.keywords[3].fig = bars([[3, 4], [1, 6, null, 'heat'], [0, 12, '12']], { small: 1 });
    T.target.fig = bars([[3, 4], [1, 6, null, 'heat']]);
    T.retiens[0].fig = K.bars([[10, 3, '3/10'], [10, 5, '5/10', 'heat'], [10, 8, '8/10', 'ok']]);
    T.retiens[1].explore = { title: 'Trouve un découpage commun', ar: 'ابحث عن تقطيع مشترك', inputs: [{ id: 'd', label: 'parts', min: 4, max: 24, step: 2, value: 4 }],
      draw: v => K.bars([[v.d, v.d % 4 ? 0 : 3 * v.d / 4, '3/4'], [v.d, v.d % 6 ? 0 : v.d / 6, '1/6', 'heat']]),
      say: v => v.d % 4 === 0 && v.d % 6 === 0 ? `${v.d} est un multiple de 4 et de 6 : 3/4 = ${3 * v.d / 4}/${v.d} et 1/6 = ${v.d / 6}/${v.d}.` : `${v.d} parts : on ne peut pas découper les deux fractions.`,
      goal: { text: 'Défi : trouve le plus petit multiple commun de 4 et 6.', test: v => v.d === 12 } };
    T.example.fig = k => K.bars([[12, 10, '5/6'], [12, 3, '1/4', 'heat'], ...(k >= 3 ? [[12, 7, '?', 'ok']] : [])]);
    T.ensemble.fig = K.bars([[6, 4, '2/3'], [6, 1, '1/6', 'heat'], [6, 5, '?', 'ok']]);
    T.practice.levels.forEach(L => wrap(L, (q, f) => bars(f.map(([a, b], j) => [a, b, null, j ? 'heat' : 'blue']))));
    T.life.fig = K.bars([[12, 3, '1/4 kg'], [12, 8, '2/3 kg', 'heat'], [12, 11, '?', 'ok']]);
  }
  if (t === 3) {
    T.keywords[0].fig = grid(2, 3, 1, 2).replace('class="fig"', 'class="fig small"'); T.keywords[1].fig = of(2, 5, 30).replace('class="fig"', 'class="fig small"');
    T.target.fig = grid(2, 3, 5, 7, { q: '10/21' });
    T.retiens[0].fig = grid(2, 3, 5, 7, { q: '10/21' });
    T.retiens[1].explore = { title: 'Choisis la fraction de 30', ar: 'اختر كسر 30', inputs: [{ id: 'a', label: 'numérateur', min: 1, max: 5, value: 2 }],
      draw: v => of(v.a, 5, 30, { res: n(6 * v.a) }), say: v => `Les ${v.a}/5 de 30 = (30 ÷ 5) × ${v.a} = ${6 * v.a}.`, goal: { text: 'Défi : prends les 4/5 de 30.', test: v => v.a === 4 } };
    T.example.fig = k => grid(4, 9, 3, 10, { q: k >= 3 ? '2/15' : '?' });
    T.ensemble.fig = of(5, 6, 42, { unit: ' DH' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, f, e) => { if (/de\s+\d+/.test(e)) { const Q = +e.match(/de\s+(\d+)/)[1]; return of(f[0][0], f[0][1], Q); }
      const whole = e.match(/^\s*(\d+)\s*×/); if (whole) { const w = +whole[1]; return K.bars(Array.from({ length: Math.min(w, 5) }, (_, j) => [f[0][1], f[0][0], j ? (j === 4 && w > 5 ? '…' : '') : w + ' ×'])); }
      return f.length > 1 ? grid(f[0][0], f[0][1], f[1][0], f[1][1], { q: '?' }) : ''; }));
    T.life.fig = of(3, 4, 480, { unit: ' DH' });
    T.challenge.fig = of(2, 5, 150, { res: '60, puis la moitié ?' });
  }
}
