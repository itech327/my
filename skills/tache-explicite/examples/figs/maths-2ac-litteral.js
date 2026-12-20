/* figures · calcul littéral 2AC: area models, like terms in colour, common factor */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* colour each term by its kind: x² blue, x heat, number ok */
  const kind = z => /x²/.test(z) ? 'blue' : /x/.test(z) ? 'heat' : 'ok';
  const like = (e, o = {}) => { const s = String(e).split('=')[0]; const parts = s.match(/[+−-]?\s*\(?[^+−-]+|[()]/g) || [s];
    return K.chips(parts.map(p => p.trim()).filter(Boolean).map(p => /[()]/.test(p) ? p : { t: p, c: kind(p) }), { size: 17, label: o.label || 'Termes semblables de même couleur' }); };
  /* (a + b)(c + d) as a rectangle */
  const dbl = (c1, c2, r1, r2, cells, o = {}) => K.area([{ w: 3, t: c1 }, { w: 1.6, t: c2 }], [{ h: 3, t: r1 }, { h: 1.6, t: r2 }], cells, { label: o.label || 'Double distributivité' });
  const simple = (k, a, b, cells, o = {}) => K.area([{ w: 3, t: a }, { w: 1.8, t: b }], [{ h: 2, t: k }], [cells], { label: o.label || 'Distributivité' });
  if (t === 1) {
    T.keywords[1].fig = simple('4', '2x', '+ 3', ['8x', '12']); T.keywords[2].fig = dbl('x', '+ 5', 'x', '+ 2', [['x²', '5x'], ['2x', '10']]);
    T.target.fig = dbl('x', '+ 5', 'x', '+ 2', [['?', '?'], ['?', '?']]);
    T.retiens[0].fig = simple('4', '2x', '+ 3', ['8x', '+ 12']);
    T.retiens[1].explore = { title: 'Change le deuxième facteur', ar: 'غيّر العامل الثاني', inputs: [{ id: 'b', label: 'b', min: 1, max: 6, value: 5 }],
      draw: v => dbl('x', '+ ' + v.b, 'x', '+ 2', [['x²', v.b + 'x'], ['2x', String(2 * v.b)]]), say: v => `(x + 2)(x + ${v.b}) = x² + ${v.b}x + 2x + ${2 * v.b} = x² + ${v.b + 2}x + ${2 * v.b}.` };
    T.example.fig = k => dbl('x', '+ 5', 'x', '− 3', [[k >= 1 ? 'x²' : '?', k >= 1 ? '5x' : '?'], [k >= 2 ? '−3x' : '?', k >= 2 ? '−15' : '?']]);
    T.ensemble.fig = simple('−2', '3x', '− 7', ['?', '?']);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.replace(/\s/g, ''); let m = z.match(/^([−-]?\d+)\(([−-]?\d*x)([+−-]\d+)\)/); if (m) return simple(m[1], m[2], m[3].replace(/^([+−-])/, '$1 '), ['?', '?']);
      m = z.match(/^\(x([+−-]\d+)\)\(x([+−-]\d+)\)/); if (m) return dbl('x', m[2].replace(/^([+−-])/, '$1 '), 'x', m[1].replace(/^([+−-])/, '$1 '), [['x²', '?'], ['?', '?']]); return ''; }));
    T.life.fig = simple('3 m', 'x', '+ 4', ['3x', '?'], { label: 'Un jardin de (x + 4) m sur 3 m' });
    T.challenge.fig = like('3x + 6 − 2x + 10');
  }
  if (t === 2) {
    T.keywords[1].fig = like('3x + 5 + 5x − 2'); T.keywords[2].fig = like('4x² + 7x');
    T.target.fig = like('4x² − 3x + 7 − x² + 5x − 9');
    T.retiens[0].explore = { title: 'Regroupe par couleur', ar: 'اجمع حسب اللون', inputs: [{ id: 'k', label: 'étape', min: 0, max: 1, value: 0 }],
      draw: v => like(['3x + 5x + x² + 4x² + 3', '8x + 5x² + 3'][v.k]), say: v => ['Les x ensemble, les x² ensemble, les nombres ensemble.', '3x + 5x = 8x ; x² + 4x² = 5x² ; 3 reste seul.'][v.k] };
    T.retiens[1].fig = K.chips(['5x', { t: '− (2x − 4)', c: 'heat' }, '=', '5x', { t: '− 2x', c: 'heat' }, { t: '+ 4', c: 'ok' }]);
    T.example.fig = k => like(['4x² − 3x + 7 − x² + 5x − 9', '4x² − x² − 3x + 5x + 7 − 9', '3x² + 2x − 2', '3x² + 2x − 2', '3x² + 2x − 2'][k]);
    T.ensemble.fig = K.chips(['2x − 5', { t: '− (3x − 8)', c: 'heat' }]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => like(e)));
    T.life.fig = K.area([{ w: 3, t: '2x + 3' }], [{ h: 1.6, t: 'x − 1' }], [['']], { label: 'Rectangle de côtés 2x + 3 et x − 1' });
    T.challenge.fig = like('2x² − 3(x² − 2x) + x(x − 6)');
  }
  if (t === 3) {
    T.keywords[0].fig = simple('6', '2x', '+ 3', ['12x', '18']); T.keywords[1].fig = T.keywords[0].fig;
    T.target.fig = simple('?', '?', '?', ['12x', '+ 18']);
    T.retiens[0].explore = { title: 'Choisis le facteur', ar: 'اختر العامل', inputs: [{ id: 'k', label: 'facteur', min: 1, max: 6, value: 2 }],
      draw: v => 12 % v.k || 18 % v.k ? K.chips([{ t: v.k + ' ne divise pas 12 et 18', c: 'bad' }]) : simple(String(v.k), (12 / v.k === 1 ? '' : 12 / v.k) + 'x', '+ ' + 18 / v.k, ['12x', '18']),
      say: v => 12 % v.k || 18 % v.k ? 'Impossible.' : `12x + 18 = ${v.k}(${12 / v.k === 1 ? '' : 12 / v.k}x + ${18 / v.k}).`, goal: { text: 'Défi : le plus grand facteur commun.', test: v => v.k === 6 } };
    T.retiens[1].fig = simple('x', 'x', '+ 7', ['x²', '7x']);
    T.example.fig = k => simple(k >= 2 ? '6x' : '?', k >= 3 ? '3x' : '?', k >= 3 ? '− 4' : '?', ['18x²', '− 24x']);
    T.ensemble.fig = simple('?', '?', '?', ['−8x', '+ 20']);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const z = e.split('=')[0].trim(), m = z.match(/^([−-]?[\d]*x²?)\s*([+−-])\s*([\d]*x?)$/); return m ? simple('?', '?', '?', [m[1], m[2] + ' ' + m[3]]) : ''; }));
    T.life.fig = K.area([{ w: 3.5, t: '35 m' }, { w: 2.5, t: '25 m' }], [{ h: 1.5, t: 'x' }], [['35x', '25x']], { label: 'Deux terrains de même largeur' });
    T.challenge.fig = simple('(x + 2)', '(x − 1)', '+ 3', ['', '']);
  }
}
