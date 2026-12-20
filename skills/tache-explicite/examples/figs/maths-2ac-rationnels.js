/* figures · rationnels 2AC: fractions on a number line, sums as jumps, products on a grid */
{
  const T = TASK, t = T.meta.tache, n = K.n, fv = s => { s = String(s).replace(/\s/g, '').replace('−', '-').replace(/[()]/g, ''); if (/\//.test(s)) { const [a, b] = s.split('/'); return +a / +b; } return +s; };
  const frs = e => (String(e).match(/\(?[−-]?\d+\/\d+\)?|\(?[−-]\d+\)?/g) || []).map(x => x.replace(/[()]/g, ''));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  const line = (list, o = {}) => { const v = list.map(fv), lo = Math.floor(Math.min(...v, 0) - 0.5), hi = Math.ceil(Math.max(...v, 0) + 0.5);
    return K.line(lo, hi, { step: hi - lo > 8 ? 1 : 0.5, every: 1, marks: list.map((x, i) => ({ v: v[i], label: o.labels ? o.labels[i] : x.replace('-', '−'), c: ['blue', 'heat', 'ok', 'glow'][i % 4], up: i % 2 === 0 })), h: 130, label: o.label || 'Fractions sur une droite graduée' }); };
  const jumps = (a, b, o = {}) => { const x = fv(a), y = o.sub ? -fv(b) : fv(b), lo = Math.floor(Math.min(0, x, x + y) - 0.5), hi = Math.ceil(Math.max(0, x, x + y) + 0.5);
    return K.line(lo, hi, { step: 0.5, every: 1, jumps: [{ from: 0, to: x, label: a.replace('-', '−'), c: x > 0 ? 'blue' : 'heat' }, { from: x, to: x + y, label: o.sub ? '− (' + b.replace('-', '−') + ')' : b.replace('-', '−'), c: y > 0 ? 'blue' : 'heat' }], marks: [{ v: x + y, label: o.end ?? '?', c: 'glow', up: false }], h: 124, label: o.label || 'Somme de deux rationnels' }); };
  const grid = (a, b, c, d, o = {}) => { const W = 200, H = 140, x0 = 60, y0 = 14; let s = ''; for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) s += G.rect(x0 + i * W / b, y0 + j * H / d, W / b, H / d, { fill: i < a && j < c ? 'heat' : i < a ? 'blue' : j < c ? 'glow' : 'card', op: i < a && j < c ? 0.8 : 0.3, c: 'ink', w: 1 });
    return G.svg(320, H + 40, s + G.text(x0 + W * a / b / 2, H + 34, a + '/' + b, { size: 13, bold: true }) + G.text(x0 - 8, y0 + H * c / d / 2 + 5, c + '/' + d, { size: 13, bold: true, anchor: 'end' }) + G.text(310, 90, o.sign || '', { size: 15, bold: true, anchor: 'end' }), { label: o.label || 'Le produit des valeurs absolues' }); };
  if (t === 1) {
    T.keywords[0].fig = line(['-3/4', '1/2']); T.target.fig = line(['-5/6', '-3/4']);
    T.retiens[0].explore = { title: 'Place la fraction', ar: 'ضع الكسر', inputs: [{ id: 'a', label: 'numérateur', min: -9, max: 9, value: -3 }], draw: v => line([v.a + '/4', '-1/2']), say: v => v.a / 4 > -0.5 ? `${n(v.a)}/4 > −1/2 : à droite.` : v.a / 4 < -0.5 ? `${n(v.a)}/4 < −1/2 : à gauche.` : `${n(v.a)}/4 = −1/2.` };
    T.retiens[1].fig = line(['-5/6', '-3/4'], { labels: ['−10/12', '−9/12'] });
    T.example.fig = k => line(['-5/6', '-3/4'], { labels: k >= 2 ? ['−10/12', '−9/12'] : ['−5/6', '−3/4'] }); T.ensemble.fig = line(['2/3', '-1/2', '-5/6']);
    T.practice.levels.forEach(L => wrap(L, (q, e) => line(frs(e))));
    T.life.fig = line(['-5/2', '-7/4', '-3'], { label: 'Trois températures' }); T.challenge.fig = line(['-1/3', '1/2']);
  }
  if (t === 2) {
    T.keywords[0].fig = jumps('3/4', '1/6'); T.target.fig = jumps('5/6', '-3/4', { sub: 1 });
    T.retiens[0].explore = { title: 'Choisis le deuxième nombre', ar: 'اختر العدد الثاني', inputs: [{ id: 'b', label: 'numérateur /4', min: -8, max: 8, value: -3 }], draw: v => jumps('1/2', v.b + '/4', { end: n(Math.round((0.5 + v.b / 4) * 100) / 100) }), say: v => `1/2 + (${v.b}/4) = 2/4 + (${v.b}/4) = ${2 + v.b}/4.` };
    T.retiens[1].fig = jumps('-1/3', '-1/6', { sub: 1, end: '−1/6' });
    T.example.fig = k => jumps('5/6', '-3/4', { sub: 1, end: k >= 4 ? '19/12' : '?' }); T.ensemble.fig = jumps('-2/3', '5/9');
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const f = frs(e); return f.length >= 2 ? jumps(f[0], f[1], { sub: /−\s*\(/.test(e) || /\d\s*−\s*\d/.test(e) }) : ''; }));
    T.life.fig = K.bars([[12, 3, '1/4'], [12, 2, '1/6', 'heat'], [12, 5, '?', 'ok']]);
  }
  if (t === 3) {
    T.keywords[0].fig = grid(2, 3, 3, 5, { sign: '(+)' }); T.target.fig = grid(4, 9, 2, 3, { sign: '(−) ÷ (−) = (+)' });
    T.retiens[0].fig = grid(1, 2, 3, 5, { sign: '(−) × (−) = (+)' });
    T.retiens[1].explore = { title: 'Diviser, c’est multiplier par l’inverse', ar: 'القسمة ضرب في المقلوب', inputs: [{ id: 'd', label: 'diviseur 1/d', min: 1, max: 6, value: 2 }],
      draw: v => K.bars([[6, 3, '1/2'], [6, Math.min(6, 3), '÷ 1/' + v.d, 'heat']]).replace('</svg>', '') + '</svg>', say: v => `1/2 ÷ 1/${v.d} = 1/2 × ${v.d} = ${n(v.d / 2)} : il y a ${n(v.d / 2)} fois 1/${v.d} dans 1/2.` };
    T.example.fig = k => grid(4, 9, 2, 3, { sign: k >= 1 ? '(+)' : '?' }); T.ensemble.fig = grid(5, 6, 9, 10, { sign: '(−)' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const f = frs(e).map(x => x.replace('−', '-')); const neg = f.filter(x => /^-/.test(x)).length; const ab = f.map(x => x.replace('-', '').split('/').map(Number)).filter(x => x.length === 2);
      return ab.length === 2 && ab[0][1] <= 12 && ab[1][1] <= 12 && !/÷/.test(e) ? grid(ab[0][0], ab[0][1], ab[1][0], ab[1][1], { sign: neg % 2 ? '(−)' : '(+)' }) : K.chips(f.map(x => ({ t: x.replace('-', '−'), c: /^-/.test(x) ? 'heat' : 'blue' })).concat([{ t: neg % 2 ? 'signe −' : 'signe +', c: 'glow' }])); }));
    T.life.fig = K.bars([[6, 1, '3/4 ÷ 6', 'heat'], [24, 3, '?', 'ok']]);
  }
}
