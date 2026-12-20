/* figures · identités remarquables 3AC: squares cut into pieces, the L-shape for a² − b² */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* (a + b)²: a square of side a + b cut into a², ab, ab, b² */
  const sq = (a, b, la, lb, cells, o = {}) => K.area([{ w: a, t: la }, { w: b, t: lb }], [{ h: a, t: la }, { h: b, t: lb }], cells || [[la + '²', la + lb.replace(/^[+−]\s*/, '')], [la + lb.replace(/^[+−]\s*/, ''), lb.replace(/^[+−]\s*/, '') + '²']], { maxh: 190, label: o.label || 'Le carré d’une somme' });
  /* (a − b)²: big square a², the strip removed twice, b² added back */
  const diff2 = (a, b, la, lb, o = {}) => { const u = 170 / a, x0 = 70, y0 = 20; let s = G.rect(x0, y0, a * u, a * u, { fill: 'blue', op: 0.15, w: 2 }) + G.rect(x0, y0, (a - b) * u, (a - b) * u, { fill: 'ok', op: 0.4, w: 2.2, fx: o.fx });
    s += G.rect(x0 + (a - b) * u, y0, b * u, a * u, { fill: 'heat', op: 0.25, w: 1.4, dash: 1 }) + G.rect(x0, y0 + (a - b) * u, a * u, b * u, { fill: 'heat', op: 0.25, w: 1.4, dash: 1 }) + G.rect(x0 + (a - b) * u, y0 + (a - b) * u, b * u, b * u, { fill: 'glow', op: 0.6, w: 1.4 });
    s += G.text(x0 + (a - b) * u / 2, y0 + (a - b) * u / 2 + 5, o.res ?? '(' + la + ' − ' + lb + ')²', { size: 14, bold: true }) + G.text(x0 + a * u / 2, y0 + a * u + 18, la, { size: 14, bold: true }) + G.text(x0 + a * u + 6, y0 + (a - b / 2) * u + 5, lb, { size: 13, bold: true, anchor: 'start' });
    return G.svg(320, a * u + 46, s, { label: o.label || 'Le carré d’une différence' }); };
  /* a² − b²: an L shape that becomes a (a + b) × (a − b) rectangle */
  const lsh = (a, b, la, lb, k = 0, o = {}) => { const u = 150 / a, x0 = 30, y0 = 20; let s = '';
    if (k === 0) { s += G.poly([[x0, y0], [x0 + a * u, y0], [x0 + a * u, y0 + (a - b) * u], [x0 + (a - b) * u, y0 + (a - b) * u], [x0 + (a - b) * u, y0 + a * u], [x0, y0 + a * u]], { fill: 'blue', op: 0.35, w: 2.2 }) + G.rect(x0 + (a - b) * u, y0 + (a - b) * u, b * u, b * u, { fill: 'card', c: 'bad', w: 1.6, dash: 1 });
      s += G.text(x0 + a * u / 2, y0 + a * u + 18, la, { size: 14, bold: true }) + G.text(x0 + (a - b / 2) * u, y0 + (a - b / 2) * u + 5, lb + '²', { size: 13, bold: true }) + G.text(x0 + a * u + 20, y0 + 30, la + '² − ' + lb + '²', { size: 14, bold: true, anchor: 'start' }); }
    else { s += G.rect(x0, y0 + 30, (a + b) * u, (a - b) * u, { fill: 'blue', op: 0.35, w: 2.2, fx: 'appear' }) + G.line(x0 + a * u, y0 + 30, x0 + a * u, y0 + 30 + (a - b) * u, { c: 'soft', dash: 1 }) + G.text(x0 + (a + b) * u / 2, y0 + 20, la + ' + ' + lb, { size: 14, bold: true }) + G.text(x0 + (a + b) * u + 6, y0 + 30 + (a - b) * u / 2 + 5, la + ' − ' + lb, { size: 14, bold: true, anchor: 'start' }); }
    return G.svg(320, a * u + 46, s, { label: o.label || 'La différence de deux carrés' }); };
  if (t === 1) {
    T.keywords[1].fig = sq(3, 1.6, 'a', '+ b', [['a²', 'ab'], ['ab', 'b²']]); T.keywords[2].fig = diff2(3, 1, 'a', 'b'); T.keywords[3].fig = T.keywords[1].fig;
    T.target.fig = sq(3, 1.6, 'a', '+ b', [['a²', 'ab'], ['ab', 'b²']]);
    T.retiens[0].explore = { title: 'Change b', ar: 'غيّر b', inputs: [{ id: 'b', label: 'b', min: 1, max: 6, value: 3 }],
      draw: v => sq(5, v.b * 0.8, 'x', '+ ' + v.b, [['x²', v.b + 'x'], [v.b + 'x', String(v.b * v.b)]]), say: v => `(x + ${v.b})² = x² + ${2 * v.b}x + ${v.b * v.b} : les deux rectangles font le double produit.` };
    T.retiens[1].fig = diff2(3, 1, 'a', 'b');
    T.example.fig = k => diff2(3, 1, '3x', '4', { res: k >= 4 ? '9x² − 24x + 16' : '(3x − 4)²' }); T.ensemble.fig = diff2(5, 0.5, '100', '1', { res: '99² = ?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.replace(/\s/g, ''); let m = z.match(/^\((\d*x)\+(\d+)\)²/); if (m) return sq(3, 1.4, m[1], '+ ' + m[2], [['?', '?'], ['?', '?']]); m = z.match(/^\((\d*x)−(\d+)\)²/); if (m) return diff2(3, 1, m[1], m[2], { res: '?' });
      m = z.match(/^(\d+)²=\((\d+)([+−])(\d+)\)²/); return m ? (m[3] === '+' ? sq(3, 0.8, m[2], '+ ' + m[4], [['?', '?'], ['?', '?']]) : diff2(3, 0.6, m[2], m[4], { res: '?' })) : ''; }));
    T.life.fig = sq(3, 1, 'x', '+ 3', [['x²', '3x'], ['3x', '9']], { label: 'Le terrain agrandi de 3 m' }); T.challenge.fig = K.chips([{ t: '(x + 3)²', c: 'blue' }, '−', { t: '(x − 3)²', c: 'heat' }, '=', { t: 'kx', c: 'glow' }]);
  }
  if (t === 2) {
    T.keywords[0].fig = lsh(3, 1, 'a', 'b'); T.keywords[1].fig = lsh(3, 1, 'a', 'b', 1);
    T.target.fig = lsh(3, 1, 'a', 'b');
    T.retiens[0].explore = { title: 'Découpe et recolle', ar: 'اقطع وألصق', inputs: [{ id: 'k', label: 'étape', min: 0, max: 1, value: 0 }], draw: v => lsh(3, 1, 'a', 'b', v.k), say: v => v.k ? 'Le même morceau devient un rectangle (a + b) × (a − b).' : 'Un carré a² dont on enlève b² : une forme en L.' };
    T.retiens[1].fig = lsh(3, 0.4, '60', '3', 1, { label: '63 × 57 = 60² − 3²' });
    T.example.fig = k => k >= 3 ? lsh(3, 0.8, '5x', '2', 1) : lsh(3, 0.8, '5x', '2'); T.ensemble.fig = lsh(3, 0.4, '60', '3', 1);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.replace(/\s/g, ''); let m = z.match(/^\((\d*x)\+(\d+)\)\(\1−\2\)/); if (m) return lsh(3, 1, m[1], m[2], 1); m = z.match(/^(\d+)×(\d+)$/); if (m) { const a = (+m[1] + +m[2]) / 2, b = Math.abs(+m[1] - a); return lsh(3, Math.max(0.3, Math.min(1.2, b / 3)), String(a), String(b), 1); } return ''; }));
    T.life.fig = lsh(3, 0.4, '40', '3', 1, { label: 'La place devient un rectangle 43 × 37' }); T.challenge.fig = lsh(3, 0.3, '1 000', '5', 1);
  }
  if (t === 3) {
    T.keywords[1].fig = lsh(3, 1, 'a', 'b'); T.keywords[2].fig = sq(3, 1.6, 'a', '+ b', [['a²', 'ab'], ['ab', 'b²']]);
    T.target.fig = diff2(3, 1, '3x', '5', { res: '9x² − 30x + 25 = ?' });
    T.retiens[0].fig = lsh(3, 1, 'x', '3', 1, { label: 'x² − 9 = (x − 3)(x + 3)' });
    T.retiens[1].explore = { title: 'Reconnais le carré parfait', ar: 'تعرّف على المربع الكامل', inputs: [{ id: 'b', label: 'b', min: 1, max: 6, value: 4 }],
      draw: v => sq(5, v.b * 0.7, 'x', '+ ' + v.b, [['x²', v.b + 'x'], [v.b + 'x', String(v.b * v.b)]]), say: v => `x² + ${2 * v.b}x + ${v.b * v.b} = (x + ${v.b})² : le terme du milieu vaut 2 × x × ${v.b}.` };
    T.example.fig = k => diff2(3, 1, '3x', '5', { res: k >= 4 ? '(3x − 5)²' : '?' }); T.ensemble.fig = lsh(3, 1.1, '2x', '7', 0);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.split('=')[0].replace(/\s/g, ''); let m = z.match(/^(\d*)x²−(\d+)$/); if (m) return lsh(3, 1, (m[1] ? Math.sqrt(+m[1]) : '') + 'x', '?', 0);
      m = z.match(/^x²([+−])(\d+)x\+(\d+)$/); if (m) return m[1] === '+' ? sq(3, 1, 'x', '+ ?', [['x²', '?'], ['?', m[3]]]) : diff2(3, 1, 'x', '?', { res: '?' }); return ''; }));
    T.life.fig = lsh(3, 1, 'x', '3', 0, { label: 'Le carré moins un carré de 3 m' }); T.challenge.fig = lsh(3, 1.2, 'x + 1', '5', 0);
  }
}
