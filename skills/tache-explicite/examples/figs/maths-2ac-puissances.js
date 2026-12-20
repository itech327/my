/* figures · puissances 2AC: factors as blocks, growth, the ladder of powers of ten */
{
  const T = TASK, t = T.meta.tache, n = K.n, SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = k => (k < 0 ? '⁻' : '') + String(Math.abs(k)).split('').map(c => SUP[c]).join('');
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* aⁿ as n factors, with the sign of each */
  const factors = (a, k, o = {}) => { const parts = []; for (let i = 0; i < Math.min(k, 8); i++) { if (i) parts.push('×'); parts.push({ t: a < 0 ? '(' + n(a) + ')' : n(a), c: a < 0 ? 'heat' : 'blue' }); } if (k > 8) parts.push('…');
    if (k === 0) parts.push({ t: 'aucun facteur : 1', c: 'ok' }); parts.push('='); parts.push({ t: o.res ?? '?', c: 'glow' }); return K.chips(parts, { size: 16, label: o.label || 'Une puissance comme un produit' }); };
  /* exponents as blocks: groups [count, colour, label] ; negative counts are drawn crossed (dividing) */
  const blocks = (groups, o = {}) => { let x = 10, y = 16, s = '';
    groups.forEach(([k, c, lab]) => { if (lab) { s += G.text(x, y + 6, lab, { size: 12, bold: true, anchor: 'start' }); } const yy = y + 14; for (let i = 0; i < Math.abs(k); i++) { if (x > 296) { x = 10; y += 50; } s += G.rect(x, yy, 18, 18, { rx: 3, fill: k < 0 ? 'card' : c, op: k < 0 ? 1 : 0.6, c: k < 0 ? 'bad' : 'ink', w: 1.4 }) + (k < 0 ? G.line(x + 2, yy + 2, x + 16, yy + 16, { c: 'bad', w: 1.6 }) : ''); x += 22; } x += 18; });
    return G.svg(320, y + 44, s + (o.res ? G.text(310, y + 40, o.res, { size: 14, bold: true, anchor: 'end' }) : ''), { label: o.label || 'Les exposants comme des briques' }); };
  /* ladder of powers of ten with a mark at p */
  const ladder = (p, lab, o = {}) => K.line(-6, 9, { step: 1, every: 3, ticks: true, marks: [{ v: p, label: lab, c: 'heat' }], label: o.label || 'L’échelle des puissances de 10', h: 110 }).replace(/>(−?\d+)<\/text>/g, (m, d) => '>10' + sup(+d.replace('−', '-')) + '</text>');
  if (t === 1) {
    T.keywords[0].fig = factors(2, 3, { res: '8' }); T.keywords[1].fig = factors(-2, 3, { res: '−8' });
    T.target.fig = factors(-2, 5);
    T.retiens[0].explore = { title: 'Change l’exposant', ar: 'غيّر الأس', inputs: [{ id: 'k', label: 'n', min: 0, max: 8, value: 3 }],
      draw: v => factors(-2, v.k, { res: n((-2) ** v.k) }), say: v => `(−2)${sup(v.k)} = ${n((-2) ** v.k)} : ${v.k % 2 ? 'exposant impair, résultat négatif' : 'exposant pair, résultat positif'}.` };
    T.retiens[1].fig = K.chips([{ t: '−3²', c: 'heat' }, '=', { t: '−(3 × 3) = −9', c: 'heat' }, { t: '(−3)²', c: 'blue' }, '=', { t: '(−3) × (−3) = 9', c: 'blue' }]);
    T.example.fig = k => factors(-2, 5, { res: k >= 3 ? '−32' : '?' }); T.ensemble.fig = K.chips([{ t: '(−3)⁴', c: 'blue' }, '−', { t: '3²', c: 'heat' }, '=', { t: '?', c: 'glow' }]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.match(/^\(?([−-]?\d+)\)?([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/); if (!m) return ''; const k = +[...m[2]].map(c => SUP.indexOf(c)).join(''); return factors(+m[1].replace('−', '-'), k); }));
    T.life.fig = K.chart([['1 h', 3], ['2 h', 9], ['3 h', 27], ['4 h', 81]], { hl: 3, label: 'La rumeur : 3, 9, 27, 81' }).replace('>81<', '>?<');
  }
  if (t === 2) {
    T.keywords[0].fig = blocks([[3, 'blue', '2³'], [4, 'heat', '× 2⁴']], { res: '= 2⁷' });
    T.target.fig = blocks([[3, 'blue', '2³'], [4, 'heat', '× 2⁴']], { res: '= 2⁷' });
    T.retiens[0].explore = { title: 'Ajoute ou retire des facteurs', ar: 'أضف أو احذف عوامل', inputs: [{ id: 'b', label: 'deuxième exposant', min: -5, max: 5, value: 4 }],
      draw: v => blocks([[3, 'blue', '2³'], [v.b, 'heat', (v.b < 0 ? '× 2' + sup(v.b) : '× 2' + sup(v.b))]], { res: '= 2' + sup(3 + v.b) }), say: v => `2³ × 2${sup(v.b)} = 2${sup(3 + v.b)} : on additionne les exposants.` };
    T.retiens[1].fig = blocks([[2, 'blue', '(2²)'], [2, 'blue', ''], [2, 'blue', '× 3 fois']], { res: '= 2⁶' });
    T.example.fig = k => blocks([[12, 'blue', '(2³)⁴'], [-5, 'heat', '× 2⁻⁵'], [-2, 'heat', '÷ 2²']], { res: k >= 4 ? '= 2⁵' : '= 2ᵏ ?' });
    T.ensemble.fig = blocks([[4, 'blue', '3⁴'], [-7, 'heat', '× 3⁻⁷'], [-6, 'heat', '÷ (3²)³']], { res: '= 3ᵏ ?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const ex = (e.split('=')[0].match(/[⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g) || []).map(s => (s[0] === '⁻' ? -1 : 1) * +[...s.replace('⁻', '')].map(c => SUP.indexOf(c)).join('')), z = e.split('=')[0];
      if (/\)/.test(z) && ex.length >= 3) return blocks([[ex[0] * ex[1], 'blue', ''], [ex[2], 'heat', '']]); if (ex.length === 2) return blocks([[ex[0], 'blue', ''], [/÷/.test(z) ? -ex[1] : ex[1], 'heat', /÷/.test(z) ? '÷' : '×']]); return ''; }));
    T.life.fig = blocks([[10, 'blue', '2¹⁰ dossiers'], [6, 'heat', '× 2⁶ fichiers']], { res: '= 2ᵏ ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = ladder(8, '1,5 × 10⁸'); T.target.fig = ladder(-4, '5,07 × 10⁻⁴ ?');
    T.retiens[0].explore = { title: 'Choisis l’exposant', ar: 'اختر الأس', inputs: [{ id: 'p', label: 'p', min: -6, max: 9, value: 3 }],
      draw: v => ladder(v.p, '3 × 10' + sup(v.p)), say: v => `3 × 10${sup(v.p)} = ${n(Math.round(3 * 10 ** v.p * 1e8) / 1e8)}.` };
    T.retiens[1].fig = K.chips([{ t: '(3 × 10⁴)', c: 'blue' }, '×', { t: '(5 × 10²)', c: 'heat' }, '=', { t: '15 × 10⁶', c: 'glow' }, '=', { t: '1,5 × 10⁷', c: 'ok' }]);
    T.example.fig = k => ladder(-4, k >= 3 ? '5,07 × 10⁻⁴' : '?'); T.ensemble.fig = T.retiens[1].fig.replace('>1,5 × 10⁷<', '>?<');
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.match(/^([\d\s,]+)\s*=/); if (!m) return ''; const x = +m[1].replace(/\s/g, '').replace(',', '.'); return ladder(Math.floor(Math.log10(x)), '?'); }));
    T.life.fig = ladder(8, '150 000 000 km ?', { label: 'La distance Terre-Soleil' });
  }
}
