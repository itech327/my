/* figures · équations 2AC: balances with terms on both sides, bar models for problems */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.expr || q.text || ''); } catch (e) { } return q; }; };
  const box = term => { const z = term.replace(/\s/g, ''); const isX = /x/.test(z), neg = /^[−-]/.test(z); return { t: z.replace(/^\+/, '').replace(/^-/, '−'), c: isX ? (neg ? 'bad' : 'heat') : neg ? 'glow' : null, w: Math.max(34, z.length * 10 + 8) }; };
  const side = s => (String(s).replace(/\s+/g, ' ').match(/[+−-]?\s*[^+−-]+/g) || []).map(x => x.trim()).filter(Boolean).map(box);
  const eq = (e, o = {}) => { const [l, r] = String(e).split('='); return K.balance(side(l), side(r), { label: o.label || e, over: o.over }); };
  /* bar model: rows of segments [label, value, colour] */
  const bars = (rows, o = {}) => { const tot = Math.max(...rows.map(r => r.segs.reduce((a, s) => a + s[1], 0))), u = 220 / tot; let s = '', y = 14;
    rows.forEach(r => { let x = 80; s += G.text(72, y + 22, r.name, { size: 13, bold: true, anchor: 'end' }); r.segs.forEach(([lab, w, c]) => { s += G.rect(x, y, w * u, 32, { rx: 4, fill: c || 'blue', op: 0.4, w: 1.6 }) + G.text(x + w * u / 2, y + 21, lab, { size: 13, bold: true }); x += w * u; });
      if (r.brace) s += G.line(80, y + 40, x, y + 40, { c: 'soft', w: 1.4 }) + G.text((80 + x) / 2, y + 56, r.brace, { size: 13, bold: true }); y += r.brace ? 66 : 42; });
    if (o.total) s += `<path d="M ${300} 14 Q 312 ${(14 + y) / 2} 300 ${y - 10}" fill="none" stroke="var(--heat)" stroke-width="2"/>` + G.text(316, (14 + y) / 2 + 5, o.total, { size: 13, bold: true, anchor: 'end' });
    return G.svg(320, y + 4, s, { label: o.label || 'Schéma en barres' }); };
  if (t === 1) {
    T.keywords[0].fig = eq('3x + 5 = 20'); T.keywords[4].fig = T.keywords[0].fig;
    T.target.fig = eq('3x + 5 = 20');
    T.retiens[0].explore = { title: 'Fais la même chose des deux côtés', ar: 'افعل نفس الشيء في الجهتين', inputs: [{ id: 'k', label: 'étape', min: 0, max: 2, value: 0 }],
      draw: v => eq(['3x + 5 = 20', '3x = 15', 'x = 5'][v.k]), say: v => ['3x + 5 = 20.', 'On enlève 5 des deux côtés : 3x = 15.', 'On divise par 3 des deux côtés : x = 5.'][v.k], goal: { text: 'Défi : isole x.', test: v => v.k === 2 } };
    T.retiens[1].fig = eq('−5x = 30');
    T.example.fig = k => eq(['−4x + 7 = 19', '−4x = 12', 'x = −3', 'x = −3'][Math.min(k, 3)]); T.ensemble.fig = eq('6x − 4 = 11');
    T.practice.levels.forEach(L => wrap(L, (q, e) => eq(e)));
    T.life.fig = eq('5 + 3x = 41', { label: 'Taxi : 5 + 3x = 41' }); T.challenge.fig = eq('x/3 + 2 = 7');
  }
  if (t === 2) {
    T.keywords[0].fig = eq('5x + 2 = 2x + 11');
    T.target.fig = eq('5x + 2 = 2x + 11');
    T.retiens[0].explore = { title: 'Regroupe les x', ar: 'اجمع حدود x', inputs: [{ id: 'k', label: 'étape', min: 0, max: 2, value: 0 }],
      draw: v => eq(['5x + 2 = 2x + 11', '3x + 2 = 11', '3x = 9'][v.k]), say: v => ['5x + 2 = 2x + 11.', 'On enlève 2x des deux côtés : 3x + 2 = 11.', 'On enlève 2 : 3x = 9, donc x = 3.'][v.k] };
    T.retiens[1].fig = eq('3x − 6 = x + 4');
    T.example.fig = k => eq(['2x − 5 = 7x + 10', '−5x − 5 = 10', '−5x = 15', 'x = −3', 'x = −3'][Math.min(k, 4)]); T.ensemble.fig = eq('9x + 4 = 3x − 8');
    T.practice.levels.forEach(L => wrap(L, (q, e) => eq(e)));
    { const X = g => 36 + g * 19, Y = p => 170 - p * 2.1; let s = G.arrow(36, 170, 310, 170, { c: 'soft' }) + G.arrow(36, 170, 36, 10, { c: 'soft' }) + G.text(300, 188, 'Go', { size: 12, c: 'soft' }) + G.text(30, 16, 'DH', { size: 12, c: 'soft', anchor: 'end' });
      s += G.line(X(0), Y(30), X(14), Y(58), { c: 'blue', w: 2.8 }) + G.line(X(0), Y(10), X(14), Y(66), { c: 'heat', w: 2.8 }) + G.text(X(14) - 4, Y(58) + 16, 'A', { size: 14, bold: true }) + G.text(X(14) - 4, Y(66) - 8, 'B', { size: 14, bold: true });
      s += G.circle(X(10), Y(50), 7, { fill: 'glow', c: 'ink', fx: 'pulse' }) + G.text(X(10), 190, '?', { size: 14, bold: true }) + G.line(X(10), Y(50), X(10), 170, { c: 'line', dash: 1 });
      T.life.fig = G.svg(320, 196, s, { label: 'Forfaits A et B : où les prix sont égaux' }); }
    T.challenge.fig = eq('3(2x − 1) − 2(x + 4) = x + 1');
  }
  if (t === 3) {
    T.keywords[1].fig = bars([{ name: 'père', segs: [['x', 1, 'blue'], ['+ 30', 2, 'heat']] }, { name: 'fils', segs: [['x', 1, 'blue']] }]);
    T.target.fig = bars([{ name: 'Youssef', segs: [['x', 2, 'blue']] }, { name: 'Hiba', segs: [['x', 2, 'blue'], ['+ 12', 1, 'heat']] }], { total: '70' });
    T.retiens[0].fig = K.chips([{ t: 'le double de x', c: 'blue' }, '→', { t: '2x', c: 'heat' }, { t: 'le triple de (x + 2)', c: 'blue' }, '→', { t: '3(x + 2)', c: 'heat' }]);
    T.retiens[1].explore = { title: 'Avance dans le temps', ar: 'تقدّم في الزمن', inputs: [{ id: 'y', label: 'dans … ans', min: 0, max: 10, value: 0 }],
      draw: v => bars([{ name: 'fils', segs: [['x + ' + v.y, 1 + v.y / 10, 'blue']] }, { name: 'père', segs: [['x + ' + (30 + v.y), 4 + v.y / 10, 'heat']] }]), say: v => `Dans ${v.y} an${v.y > 1 ? 's' : ''} : le fils a x + ${v.y}, le père x + ${30 + v.y}. L’écart reste 30.` };
    T.example.fig = k => bars([{ name: 'fils', segs: [['x', 1, 'blue'], ['+ 4', 0.4, 'ok']] }, { name: 'père', segs: [['x', 1, 'blue'], ['+ 28', 2.8, 'heat'], ['+ 4', 0.4, 'ok']], brace: k >= 2 ? '= 3 × (x + 4)' : '' }]);
    T.ensemble.fig = T.target.fig;
    const MUL = { double: 2, triple: 3, quadruple: 4, quintuple: 5 };
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const d = (e.match(/\d+/g) || []).map(Number), m = e.match(/(double|triple|quadruple|quintuple) d’un nombre, (augmenté|diminué) de (\d+), vaut (\d+)/);
      if (m) { const k = MUL[m[1]]; return bars([{ name: 'nombre', segs: [['x', 1, 'blue']] }, { name: k + ' fois', segs: [...Array(k)].map(() => ['x', 1, 'blue']).concat([[(m[2] === 'augmenté' ? '+ ' : '− ') + m[3], 0.6, m[2] === 'augmenté' ? 'heat' : 'glow']]), brace: '= ' + m[4] }]); }
      const h = e.match(/^(\D+?) a (\d+) DH de plus que (\D+?)\. Ensemble, ils ont (\d+)/); if (h) return bars([{ name: h[3], segs: [['x', 2, 'blue']] }, { name: h[1], segs: [['x', 2, 'blue'], ['+ ' + h[2], 1.2, 'heat']] }], { total: h[4] });
      const p = e.match(/père a (\d+) ans de plus/); if (p) return bars([{ name: 'fils', segs: [['x', 1, 'blue']] }, { name: 'père', segs: [['x', 1, 'blue'], ['+ ' + p[1], 2, 'heat']] }]);
      return ''; }));
    T.life.fig = bars([{ name: 'achat', segs: [['x', 1, 'blue'], ['x', 1, 'blue'], ['x', 1, 'blue'], ['6', 0.8, 'heat']], brace: '= 27 DH' }]);
    T.challenge.fig = bars([{ name: '', segs: [['n', 1, 'blue'], ['n + 1', 1.15, 'heat'], ['n + 2', 1.3, 'ok']], brace: '= 186' }]);
  }
}
