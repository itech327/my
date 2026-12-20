/* figures · statistiques 2AC: bar charts, cumulative steps, the mean as a balance line */
{
  const T = TASK, t = T.meta.tache, n = K.n;
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* "Notes : 6 | 12 | 14 ; effectifs : 9 | 8 | 2" */
  const series = e => { const m = String(e).match(/:\s*([^;]+?)\s*;\s*effectifs\s*:\s*([^.]+)/); if (!m) return null; const f = s => s.split('|').map(x => +x.trim().replace(',', '.')); return [f(m[1]), f(m[2])]; };
  const chart = (v, e, o = {}) => K.chart(v.map((x, i) => [n(x), e[i]]), o);
  const cum = (v, e, o = {}) => { let c = 0; const cs = e.map(x => c += x); return K.chart(v.map((x, i) => [n(x), cs[i]]), { ...o, label: o.label || 'Effectifs cumulés croissants' }); };
  if (t === 1) {
    T.keywords[3].fig = chart([0, 1, 2, 3], [5, 9, 7, 4], { hl: 1, small: 1 }); T.keywords[4].fig = chart([0, 1, 2, 3], [5, 9, 7, 4], { small: 1 });
    T.target.fig = chart([0, 1, 2, 3], [5, 9, 7, 4], { label: 'Frères et sœurs' });
    T.retiens[0].explore = { title: 'Change un effectif', ar: 'غيّر تكرارًا', inputs: [{ id: 'k', label: 'effectif de 1', min: 0, max: 15, value: 9 }],
      draw: v => chart([0, 1, 2, 3], [5, v.k, 7, 4], { hl: 1 }), say: v => `Effectif total : ${16 + v.k}. Fréquence de la valeur 1 : ${v.k} ÷ ${16 + v.k} ≈ ${n(Math.round(v.k / (16 + v.k) * 100) / 100)}.` };
    T.retiens[1].fig = K.pie(25, 8, { w: 320, cx: 160, cy: 66, r: 56, label: '8 sur 25 = 0,32 = 32 %' });
    T.example.fig = k => chart([0, 1, 2, 3], [4, 8, 9, 4], { hl: k >= 1 ? 1 : null });
    T.ensemble.fig = chart([5, 10, 15, 20], [8, 12, 14, 6]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const s = series(e); if (s) return chart(s[0], s[1], { hl: /pointure (\d+)/.test(e) ? s[0].indexOf(+e.match(/pointure (\d+)/)[1]) : null }); const m = e.match(/(\d+) élèves, (\d+)/); return m ? K.pie(+m[1], +m[2], { w: 320, cx: 160, cy: 66, r: 56 }) : ''; }));
    T.life.fig = K.pie(10, 3.4, { w: 320, cx: 160, cy: 66, r: 56, label: '85 sur 250' }).replace(/<path[^>]*fill="var\(--blue\)"[^>]*\/>/g, m => m); T.challenge.fig = K.bars([[10, 4, 'filles'], [10, 6, 'garçons', 'heat']]);
  }
  if (t === 2) {
    T.keywords[0].fig = cum([0, 1, 2, 3, 4], [6, 8, 6, 3, 2]); T.target.fig = cum([0, 1, 2, 3, 4], [6, 8, 6, 3, 2]);
    T.retiens[0].explore = { title: 'Lis un cumul', ar: 'اقرأ تكرارًا متجمعًا', inputs: [{ id: 'i', label: 'valeur', min: 0, max: 4, value: 2 }],
      draw: v => cum([0, 1, 2, 3, 4], [6, 8, 6, 3, 2], { hl: v.i }), say: v => { const c = [6, 14, 20, 23, 25][v.i]; return `Au plus ${v.i} livre${v.i > 1 ? 's' : ''} : ${c} élèves. Au moins ${v.i + 1} : ${25 - c}.`; } };
    T.retiens[1].fig = cum([0, 1, 2, 3, 4], [6, 8, 6, 3, 2], { hl: 2 });
    T.example.fig = k => cum([0, 1, 2, 3, 4], [6, 8, 6, 3, 2].map((x, i) => i <= k + 1 ? x : 0), { hl: k >= 3 ? 2 : null });
    T.ensemble.fig = chart([12, 13, 14, 15], [3, 7, 10, 5]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const s = series(e); return s ? cum(s[0], s[1]) : ''; }));
    T.life.fig = cum([10, 20, 30, 40], [12, 15, 9, 4]); T.challenge.fig = K.chart([['1', 4], ['2', 11], ['3', 19], ['4', 25]], { hl: 2, label: 'Cumuls 4, 11, 19, 25' });
  }
  if (t === 3) {
    const mean = (v, e) => v.reduce((a, x, i) => a + x * e[i], 0) / e.reduce((a, b) => a + b, 0);
    T.keywords[0].fig = K.chart([['A', 12], ['B', 8], ['C', 16]], { mean: 12, small: 1 }); T.keywords[1].fig = chart([39, 40, 41, 42], [2, 4, 5, 1], { mean: 40.4, small: 1 });
    T.target.fig = chart([39, 40, 41, 42], [2, 4, 5, 1], { label: 'Pointures de l’équipe' });
    T.retiens[0].explore = { title: 'Change une note', ar: 'غيّر نقطة', inputs: [{ id: 'x', label: 'note C', min: 0, max: 20, value: 16 }],
      draw: v => K.chart([['A', 12], ['B', 8], ['C', v.x]], { mean: (20 + v.x) / 3, max: 22 }), say: v => `Moyenne = (12 + 8 + ${v.x}) ÷ 3 = ${n(Math.round((20 + v.x) / 3 * 100) / 100)}.`, goal: { text: 'Défi : une moyenne de 14.', test: v => v.x === 22 - 0 || (20 + v.x) / 3 === 14 } };
    T.retiens[1].fig = K.chart([['Maths ×4', 14], ['Fr ×1', 8], ['SVT ×3', 16]], { mean: 14, label: 'Moyenne pondérée' });
    T.example.fig = k => chart([39, 40, 41, 42], [2, 4, 5, 1], k >= 3 ? { mean: 40.33 } : {});
    T.ensemble.fig = chart([7, 8, 9], [4, 10, 6]);
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const s = series(e); if (s) return chart(s[0], s[1]); const nt = (e.match(/Notes : ([\d ;]+)/) || [])[1]; if (nt) return K.chart(nt.split(';').map((x, i) => [String.fromCharCode(65 + i), +x]));
      const c = [...e.matchAll(/(\w+) (\d+) \(coef (\d+)\)/g)]; return c.length ? K.chart(c.map(m => [m[1] + ' ×' + m[3], +m[2]])) : ''; }));
    T.life.fig = K.chart([['j1', 120], ['j2', 120], ['j3', 120], ['j4', 150], ['j5', 150], ['j6', 95], ['j7', 95]], { values: false, label: 'Œufs vendus par jour' });
    T.challenge.fig = K.chart([['n1', 12], ['n2', 12], ['n3', 12], ['n4', 12], ['n5', 0]], { mean: 13, values: false }).replace(/>n5</, '>?<');
  }
}
