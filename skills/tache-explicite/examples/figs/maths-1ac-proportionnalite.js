/* figures · proportionnalité 1AC: table with its coefficient, points on a line through O, percentage bar */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:[,.]\d+)?|\?/g) || []).map(x => x === '?' ? '?' : +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* two-row table; top and bot are arrays (numbers or '?'); k = coefficient label on the arrow */
  const table = (top, bot, k, o = {}) => { const W = 320, c = top.length, x0 = o.r1 ? 112 : 24, w = Math.min(64, (W - x0 - 84) / c); let s = '';
    [[o.r1 || '', top, 14], [o.r2 || '', bot, 58]].forEach(([lab, row, y]) => { s += G.rect(8, y, x0 - 8, 40, { fill: 'line', op: 0.6, c: 'line' }) + G.text(14, y + 26, lab, { size: 13, bold: true, anchor: 'start' });
      row.forEach((v, i) => s += G.rect(x0 + i * w, y, w, 40, { fill: v === '?' ? 'glow' : 'card', op: v === '?' ? 0.5 : 1, c: 'ink', w: 1.2, fx: v === '?' ? 'pulse' : null }) + G.text(x0 + i * w + w / 2, y + 26, v === '?' ? '?' : n(v), { size: 16, bold: true })); });
    const xe = x0 + c * w + 8; if (k != null) s += `<path d="M${xe} 34 C ${xe + 34} 40, ${xe + 34} 72, ${xe} 78" fill="none" stroke="var(--heat)" stroke-width="2.6"/>` + G.arrow(xe + 6, 74, xe, 78, { c: 'heat', head: 7 }) + G.text(xe + 34, 62, k, { size: 15, bold: true, anchor: 'start' });
    return G.svg(W, 106, s, { label: o.label || 'Tableau de proportionnalité' }); };
  /* the pairs of a proportional table as points on a line through the origin */
  const graph = (xs, ys, o = {}) => { const xm = Math.max(...xs) * 1.2, a = o.k ?? (ys.find(y => y !== '?') / xs[ys.findIndex(y => y !== '?')]), ym = Math.max(...xs.map((x, i) => ys[i] === '?' ? a * x : ys[i])) * 1.2 || 1;
    const W = 320, H = 190, X = x => 34 + x / xm * 270, Y = y => H - 26 - y / ym * (H - 40); let s = G.arrow(34, H - 26, 310, H - 26, { c: 'soft' }) + G.arrow(34, H - 26, 34, 8, { c: 'soft' }) + G.text(28, H - 12, '0', { size: 11, c: 'soft' });
    if (!o.noLine) s += G.line(X(0), Y(0), X(xm), Y(a * xm), { c: 'blue', w: 2.4, op: 0.8 });
    xs.forEach((x, i) => { const y = ys[i] === '?' ? a * x : ys[i]; s += G.line(X(x), Y(0), X(x), Y(y), { c: 'line', w: 1, dash: 1 }) + G.line(X(0), Y(y), X(x), Y(y), { c: 'line', w: 1, dash: 1 }) +
      G.circle(X(x), Y(y), 6, { fill: ys[i] === '?' ? 'glow' : 'heat', c: 'ink', w: 1.4, fx: ys[i] === '?' ? 'pulse' : null }) + G.text(X(x), H - 10, n(x), { size: 12 }) + G.text(30, Y(y) + 4, ys[i] === '?' ? '?' : n(y), { size: 12, anchor: 'end', bold: ys[i] === '?' }); });
    return G.svg(W, H, s + (o.over || ''), { label: o.label || 'Points alignés avec l’origine' }); };
  const pct = (p, N, o = {}) => { const W = 280, x0 = 20; let s = G.rect(x0, 40, W, 40, { fill: 'card', w: 1.6 });
    for (let i = 1; i < 10; i++) s += G.line(x0 + i * W / 10, 40, x0 + i * W / 10, 80, { c: 'line', w: 1 });
    s += G.rect(x0, 40, W * Math.min(p, 100) / 100, 40, { fill: o.c || 'blue', op: 0.7, w: 1.6, fx: 'appear' }) + G.text(x0, 30, o.top || '100 % = ' + n(N), { size: 13, bold: true, anchor: 'start' }) +
      G.text(x0 + W * Math.min(p, 100) / 200, 66, n(p) + ' %', { size: 14, bold: true }) + G.text(160, 104, o.res ?? '?', { size: 15, bold: true, fx: (o.res ?? '?') === '?' ? 'pulse' : null });
    if (p > 100) s += G.rect(x0 + W, 40, W * (p - 100) / 100, 40, { fill: 'heat', op: 0.7, w: 1.6 });
    return G.svg(320, 116, s, { label: o.label || `${p} % de ${N}` }); };
  if (t === 1) {
    T.keywords[0].fig = graph([2, 5, 8], [24, 60, 96], { label: 'Proportionnel : alignés avec O' }).replace('class="fig"', 'class="fig small"'); T.keywords[1].fig = table([2, 5], [24, 60], '× 12').replace('class="fig"', 'class="fig small"');
    T.keywords[5].fig = graph([2, 4], [86, 102], { noLine: 1, label: 'Pas proportionnel' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = table([2, 5, 8], [24, 60, 96], '× 12', { r1: 'Masse (kg)', r2: 'Prix (DH)' });
    T.retiens[0].explore = { title: 'Change le prix de 5 kg', ar: 'غيّر ثمن 5 كلغ', inputs: [{ id: 'y', label: 'prix de 5 kg', min: 40, max: 80, step: 2, value: 52, unit: 'DH' }],
      draw: v => graph([2, 5, 8], [24, v.y, 96]), say: v => v.y === 60 ? '24 ÷ 2 = 60 ÷ 5 = 96 ÷ 8 = 12 : les points sont alignés avec O.' : `60 ÷ 5 ≠ ${n(v.y)} ÷ 5 : ${n(v.y / 5)} n’est pas 12, le point sort de la droite.`,
      goal: { text: 'Défi : rends le tableau proportionnel.', test: v => v.y === 60 } };
    T.retiens[1].fig = graph([2, 4], [86, 102], { noLine: 1, over: G.line(34, 164, 310, 164 - 0.6 * 276, { c: 'line', w: 1, dash: 1 }) });
    T.example.fig = k => table([3, 7, k >= 4 ? 10 : '?'], [13.5, k >= 2 ? 31.5 : '?', 45], k >= 1 ? '× 4,5' : '× ?', { r1: 'Cahiers', r2: 'Prix (DH)' });
    T.ensemble.fig = table([5, 12, '?'], [62, '?', 186], '× ?', { r1: 'Litres', r2: 'Prix (DH)' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e.split(':')[1] || e); return table([d[0], d[1]], [d[2], d[3]], i === 0 ? '× ?' : null); }));
    T.life.fig = graph([2, 5], [9, '?'], { label: 'Prix des tomates' }); T.challenge.fig = table([4, 10], [250, '?'], null, { r1: 'Personnes', r2: 'Farine (g)' });
  }
  if (t === 2) {
    T.keywords[1].fig = table([4, 1, 9], [6, 1.5, '?'], null).replace('class="fig"', 'class="fig small"'); T.keywords[2].fig = table([6, 15], [10, '?'], null).replace('class="fig"', 'class="fig small"');
    T.target.fig = table([4, 1, 9], [6, 1.5, '?'], '× 1,5', { r1: 'Baguettes', r2: 'Prix (DH)' });
    T.retiens[0].explore = { title: 'Combien de baguettes ?', ar: 'كم خبزة؟', inputs: [{ id: 'x', label: 'baguettes', min: 1, max: 12, value: 9 }],
      draw: v => graph([4, 1, v.x], [6, 1.5, 1.5 * v.x], { label: 'Prix des baguettes' }), say: v => `1 baguette : 6 ÷ 4 = 1,5 DH. ${v.x} baguette${v.x > 1 ? 's' : ''} : ${v.x} × 1,5 = ${n(1.5 * v.x)} DH.` };
    T.retiens[1].fig = table([6, 15], [10, 'x'].map(v => v === 'x' ? '?' : v), null, { label: '6 × x = 15 × 10' }) ;
    T.example.fig = k => graph([2, 5], [150, k >= 3 ? 375 : '?'], { label: 'Distance et durée' });
    T.ensemble.fig = table([7, '?'], [42, 60], null, { r1: 'Litres', r2: 'Surface (m²)' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e); if (i === 1) return table([d[0], d[1]], [d[2], '?'], null);
      return i === 0 ? table([d[0], 1, d[2]], [d[1], '?', '?'], null, { r1: 'Paquets', r2: 'Prix (DH)' }) : table([d[0], d[2]], [d[1], '?'], null, { r1: 'Personnes', r2: 'Semoule (g)' }); }));
    T.life.fig = table([3, 8], [15, '?'], '× 5', { r1: 'Carte (cm)', r2: 'Réel (km)' }); T.challenge.fig = graph([12, 20], [30, '?'], { label: 'Ouvriers et mètres de mur' });
  }
  if (t === 3) {
    T.keywords[0].fig = pct(30, 100, { res: '30 sur 100' }).replace('class="fig"', 'class="fig small"'); T.keywords[2].fig = pct(85, 200, { c: 'ok', res: '− 15 %', top: '200 DH' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = pct(30, 240);
    T.retiens[0].explore = { title: 'Choisis le pourcentage', ar: 'اختر النسبة', inputs: [{ id: 'p', label: 'p', min: 0, max: 100, step: 5, value: 30, unit: '%' }],
      draw: v => pct(v.p, 240, { res: n(240 * v.p / 100) }), say: v => `${v.p} % de 240 = 240 × ${v.p} ÷ 100 = ${n(240 * v.p / 100)}.`, goal: { text: 'Défi : trouve le pourcentage qui donne 60.', test: v => v.p === 25 } };
    T.retiens[1].fig = pct(85, 200, { c: 'ok', top: '200 DH', res: 'on paie 85 % : 170 DH' });
    T.example.fig = k => pct(108, 1500, { top: '1 500 DH = 100 %', res: k >= 3 ? '1 620 DH' : '+ 8 % : ?' });
    T.ensemble.fig = pct(70, 350, { top: '350 DH', c: 'ok', res: 'on paie 70 % : ?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e); if (/sur/.test(e)) return pct(d[0] / d[1] * 100, d[1], { res: n(d[0]) + ' sur ' + n(d[1]) + ' : ? %' });
      if (/remise/.test(e)) return pct(100 - d[1], d[0], { c: 'ok', top: n(d[0]) + ' DH', res: '?' }); if (/augmente/.test(e)) return pct(100 + d[1], d[0], { top: n(d[0]) + ' DH', res: '?' }); return pct(d[0], d[1]); }));
    T.life.fig = pct(15, 4000, { top: '4 000 DH' }); T.challenge.fig = pct(110, 200, { top: '200 DH', res: '+ 10 %, puis − 10 % : ?' });
  }
}
