/* figures · calcul littéral 1AC: number machine, area model, algebra tiles */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  /* a machine: x goes in, the expression works, the result comes out */
  const machine = (expr, x, out, o = {}) => G.svg(320, 120, G.circle(34, 60, 24, { fill: 'heat', op: 0.5, w: 2 }) + G.text(34, 66, o.xname ? o.xname + ' = ' + n(x) : 'x = ' + n(x), { size: 12, bold: true }) +
    G.arrow(60, 60, 92, 60, { w: 2.4, fx: 'drift' }) + G.rect(96, 30, 140, 60, { rx: 10, fill: 'blue', op: 0.25, w: 2 }) + G.text(166, 66, expr, { size: expr.length > 14 ? 12 : 15, bold: true }) +
    G.arrow(238, 60, 270, 60, { w: 2.4, fx: 'drift' }) + G.circle(294, 60, 22, { fill: out === '?' ? 'glow' : 'ok', op: 0.5, w: 2, fx: out === '?' ? 'pulse' : null }) + G.text(294, 66, n(out), { size: 14, bold: true }), { label: o.label || 'Une machine à calculer' });
  /* k(ax ± b): a rectangle k high, cut into ax and b */
  const rect = (k, a, b, o = {}) => { const xw = 3, W = 240, tot = a * xw + Math.abs(b), u = W / tot, h = Math.min(90, k * 14 + 20), x0 = 50, y0 = 30; let s = '';
    s += G.rect(x0, y0, a * xw * u, h, { fill: 'blue', op: 0.3, w: 2 }) + G.rect(x0 + a * xw * u, y0, Math.abs(b) * u, h, { fill: b < 0 ? 'bad' : 'heat', op: b < 0 ? 0.15 : 0.3, w: 2, dash: b < 0 }) +
      G.text(x0 + a * xw * u / 2, 22, (a === 1 ? '' : n(a)) + 'x', { size: 14, bold: true }) + G.text(x0 + a * xw * u + Math.abs(b) * u / 2, 22, (b < 0 ? '− ' : '') + n(Math.abs(b)), { size: 14, bold: true }) +
      G.text(40, y0 + h / 2 + 5, n(k), { size: 15, bold: true, anchor: 'end' }) + G.text(x0 + a * xw * u / 2, y0 + h / 2 + 5, o.l1 ?? n(k * a) + 'x', { size: 14, bold: true }) +
      G.text(x0 + a * xw * u + Math.abs(b) * u / 2, y0 + h / 2 + 5, o.l2 ?? n(k * Math.abs(b)), { size: 14, bold: true, fx: o.l2 === '?' ? 'pulse' : null });
    return G.svg(320, y0 + h + 10, s, { label: o.label || 'Aire d’un rectangle découpé' }); };
  /* algebra tiles: a rods "x" and b unit squares, coloured by group */
  const tiles = (groups, o = {}) => { let s = '', x = 10, y = 14;
    groups.forEach(([a, b, c]) => { for (let i = 0; i < a; i++) { if (x > 300) { x = 10; y += 66; } s += G.rect(x, y, 12, 54, { rx: 2, fill: c || 'blue', op: 0.6, w: 1.4 }) + G.text(x + 6, y + 32, 'x', { size: 10, bold: true }); x += 15; }
      for (let i = 0; i < b; i++) { if (x > 304) { x = 10; y += 66; } s += G.rect(x, y + 42, 12, 12, { rx: 2, fill: 'heat', op: 0.6, w: 1.2 }); x += 15; } x += 14; });
    return G.svg(320, y + 64, s + (o.over || ''), { label: o.label || 'Des barres x et des carrés unités' }); };
  if (t === 1) {
    T.target.fig = machine('3x + 2', 4, '?');
    T.retiens[0].explore = { title: 'Choisis x', ar: 'اختر x', inputs: [{ id: 'x', label: 'x', min: 0, max: 10, value: 4 }],
      draw: v => machine('3 × x + 2', v.x, 3 * v.x + 2), say: v => `3x + 2 = 3 × ${v.x} + 2 = ${3 * v.x + 2}, pas ${10 * v.x ? '3' + v.x + ' + 2' : ''}.`, goal: { text: 'Défi : trouve x pour que le résultat soit 20.', test: v => v.x === 6 } };
    T.retiens[1].fig = machine('10 − 2x', 3, 4);
    T.example.fig = k => machine('2x² − 5x + 4', 3, k >= 4 ? 7 : '?');
    T.ensemble.fig = machine('3(a + 2) − a²', 4, '?', { xname: 'a' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.match(/^(.*?)\s+pour\s+x\s*=\s*([\d,]+)/); return m ? machine(m[1], +m[2].replace(',', '.'), '?') : ''; }));
    T.life.fig = G.svg(320, 120, G.rect(20, 50, 90, 36, { rx: 10, fill: 'glow', w: 2 }) + G.circle(40, 90, 9, { fill: 'ink' }) + G.circle(92, 90, 9, { fill: 'ink' }) + G.text(65, 74, 'TAXI', { size: 13, bold: true }) +
      G.arrow(120, 70, 300, 70, { w: 2.4, c: 'blue' }) + G.text(210, 60, 'd = 6 km', { size: 14, bold: true }) + G.text(210, 104, 'P = 7 + 4d = ?', { size: 15, bold: true }), { label: 'Un trajet en taxi' });
    T.challenge.fig = machine('x² − 3x + 2', 1, '?');
  }
  if (t === 2) {
    T.keywords[1].fig = rect(3, 1, 2, { label: '3(x + 2)' }).replace('class="fig"', 'class="fig small"'); T.keywords[4].fig = T.keywords[1].fig;
    T.target.fig = rect(3, 1, 2);
    T.retiens[0].explore = { title: 'Change la largeur', ar: 'غيّر العرض', inputs: [{ id: 'k', label: 'k', min: 1, max: 6, value: 3 }],
      draw: v => rect(v.k, 1, 2), say: v => `${v.k}(x + 2) = ${v.k}x + ${2 * v.k} : chaque morceau est multiplié par ${v.k}.`, goal: { text: 'Défi : obtiens 5x + 10.', test: v => v.k === 5 } };
    T.retiens[1].fig = rect(7, 1, -3);
    T.example.fig = k => rect(8, 2, -5, { l1: k >= 1 ? '16x' : '?', l2: k >= 2 ? '40' : '?' });
    T.ensemble.fig = rect(9, 3, 4, { l1: '?', l2: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.replace(/\s/g, '').match(/^(\d+)\((\d*)x([+−-])(\d+)\)/); if (m) return rect(+m[1], +(m[2] || 1), (m[3] === '+' ? 1 : -1) * +m[4], { l1: '?', l2: '?' });
      const p = e.match(/^(\d+)\s*×\s*(\d+)/); if (p) { const b = +p[2], r = b > 90 ? 100 : Math.round(b / 10) * 10, d = b - r; return d ? K.area([{ w: 8, t: n(r) }, { w: 2, t: (d < 0 ? '− ' : '+ ') + n(Math.abs(d)) }], [{ h: 3, t: p[1] }], [['?', '?']], { label: p[1] + ' × ' + b }) : ''; } return ''; }));
    T.life.fig = rect(4, 1, 15, { l1: '4x', l2: '?' });
    T.challenge.fig = G.svg(320, 210, rect(3, 1, 4, { l1: '3x', l2: '12' }).replace(/^<svg[^>]*>|<\/svg>$/g, '') + `<g transform="translate(0 110)">${rect(2, 1, -1, { l1: '2x', l2: '2' }).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, { label: '3(x + 4) + 2(x − 1)' });
  }
  if (t === 3) {
    T.keywords[0].fig = tiles([[5, 0], [3, 0, 'heat']], { label: '5x + 3x' }).replace('class="fig"', 'class="fig small"'); T.keywords[1].fig = T.keywords[0].fig;
    T.keywords[3].fig = tiles([[1, 3], [1, 3], [1, 3]], { label: '3 groupes de x + 3' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = tiles([[1, 3], [1, 3], [1, 3], [1, 3], [1, 3], [1, 3]], { label: '6x + 18 = 6(x + 3)' });
    T.retiens[0].fig = tiles([[5, 0], [3, 0, 'heat']]);
    T.retiens[1].explore = { title: 'Fais des groupes égaux', ar: 'كوّن مجموعات متساوية', inputs: [{ id: 'g', label: 'groupes', min: 1, max: 6, value: 2 }],
      draw: v => tiles(Array.from({ length: v.g }, () => [6 / v.g, 18 / v.g]).map(([a, b]) => [Number.isInteger(a) && Number.isInteger(b) ? a : 0, Number.isInteger(a) && Number.isInteger(b) ? b : 0])) + (6 % v.g || 18 % v.g ? G.svg(320, 30, G.text(160, 20, 'Impossible : les groupes ne sont pas égaux', { size: 13, bold: true, c: 'heat-text' }), { small: 1 }) : ''),
      say: v => 6 % v.g || 18 % v.g ? `${v.g} groupes : 6x et 18 ne se partagent pas en ${v.g}.` : `6x + 18 = ${v.g}(${6 / v.g === 1 ? '' : 6 / v.g}x + ${18 / v.g}).`, goal: { text: 'Défi : le plus grand nombre de groupes.', test: v => v.g === 6 } };
    T.example.fig = k => tiles(k >= 2 ? Array.from({ length: 12 }, () => [2, 3]) : [[24, 36]], { label: '24x + 36' });
    T.ensemble.fig = tiles([[7, 10], [2, 8, 'heat']]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const s = e.split('=')[0].replace(/\s/g, ''); const terms = s.match(/[+−-]?\d*x|[+−-]?\d+/g) || []; const g = terms.map(z => /x/.test(z) ? [+(z.replace(/[+x]/g, '') || 1), 0] : [0, +z.replace('+', '')]);
      return g.reduce((s, [a, b]) => s + a + b, 0) <= 40 ? tiles(g.map(([a, b], i) => [a, b, i > 1 ? 'heat' : 'blue'])) : ''; }));
    T.life.fig = tiles([[5, 0], [3, 0, 'heat'], [0, 20]], { label: '5x + 3x + 20' });
    T.challenge.fig = tiles([[9, 14], [3, 22, 'heat']]);
  }
}
