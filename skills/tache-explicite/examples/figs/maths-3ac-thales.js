/* figures · Thalès 3AC: triangle with a parallel, its converse, the butterfly */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* A on top, B and C at the base, M on [AB] and N on [AC] at ratios k1, k2 (parallel when k1 = k2); lab = { AM, AB, AN, AC, MN, BC } */
  const tri = (k1, k2 = k1, lab = {}, o = {}) => { const A = [150, 18], B = [40, 180], C = [290, 180], M = [A[0] + (B[0] - A[0]) * k1, A[1] + (B[1] - A[1]) * k1], N = [A[0] + (C[0] - A[0]) * k2, A[1] + (C[1] - A[1]) * k2];
    let s = G.poly([A, B, C], { fill: 'blue', op: 0.08, w: 2.2 }) + G.poly([A, M, N], { fill: 'heat', op: 0.2, c: 'none' }) + G.seg(M, N, { c: Math.abs(k1 - k2) < 1e-9 ? 'ok' : 'bad', w: 3, fx: o.fx }) + G.seg(B, C, { c: 'ok', w: 3 });
    const at = (P, Q, txt, side) => txt == null ? '' : G.text((P[0] + Q[0]) / 2 + side, (P[1] + Q[1]) / 2 + 4, txt, { size: 12, bold: true, anchor: side < 0 ? 'end' : 'start' });
    s += at(A, M, lab.AM, -8) + at(M, B, lab.MB, -8) + at(A, N, lab.AN, 8) + at(N, C, lab.NC, 8) + (lab.MN != null ? G.text((M[0] + N[0]) / 2, M[1] - 6, lab.MN, { size: 12, bold: true }) : '') + (lab.BC != null ? G.text(165, 198, lab.BC, { size: 12, bold: true }) : '');
    s += G.label([A[0], A[1] - 6], 'A') + G.label([B[0] - 10, B[1] + 6], 'B') + G.label([C[0] + 10, C[1] + 6], 'C') + G.label([M[0] - 12, M[1]], 'M') + G.label([N[0] + 12, N[1]], 'N');
    return G.svg(320, 206, s, { label: o.label || 'Thalès dans un triangle' }); };
  /* butterfly: A in the middle, M N on one side, B C on the other, scale k = AM/AB */
  const fly = (k, lab = {}, o = {}) => { const A = [160, 100], B = [260, 170], C = [270, 40], M = [A[0] - (B[0] - A[0]) * k, A[1] - (B[1] - A[1]) * k], N = [A[0] - (C[0] - A[0]) * k, A[1] - (C[1] - A[1]) * k];
    let s = G.seg(M, B, { w: 2.2 }) + G.seg(N, C, { w: 2.2 }) + G.seg(M, N, { c: 'ok', w: 3 }) + G.seg(B, C, { c: 'ok', w: 3 }) + G.poly([A, M, N], { fill: 'heat', op: 0.2, c: 'none' }) + G.poly([A, B, C], { fill: 'blue', op: 0.15, c: 'none' });
    const at = (P, Q, txt, dy) => txt == null ? '' : G.text((P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 + dy, txt, { size: 12, bold: true });
    s += at(A, M, lab.AM, 18) + at(A, B, lab.AB, 18) + at(A, N, lab.AN, -8) + at(A, C, lab.AC, -8) + at(M, N, lab.MN, 0).replace(/x="([\d.]+)"/, (m, x) => `x="${+x - 20}"`) + at(B, C, lab.BC, 0).replace(/x="([\d.]+)"/, (m, x) => `x="${+x + 22}"`);
    s += G.label([A[0], A[1] - 10], 'A') + G.label([B[0] + 10, B[1] + 6], 'B') + G.label([C[0] + 10, C[1]], 'C') + G.label([M[0] - 10, M[1] - 4], 'M') + G.label([N[0] - 10, N[1] + 10], 'N');
    return G.svg(320, 200, s, { label: o.label || 'Configuration papillon' }); };
  if (t === 1) {
    T.keywords[0].fig = tri(0.45); T.keywords[1].fig = tri(0.45, 0.45, { AM: 'AM', AB: null, MN: 'MN', BC: 'BC' }); T.keywords[3].fig = T.keywords[1].fig;
    T.target.fig = tri(0.6, 0.6, { AM: '4,5', MB: '3', AN: '3', MN: '?', BC: '10' });
    T.retiens[0].explore = { title: 'Fais glisser (MN)', ar: 'زحلق (MN)', inputs: [{ id: 'k', label: 'AM ÷ AB', min: 0.2, max: 0.9, step: 0.05, value: 0.6 }],
      draw: v => tri(v.k, v.k, { MN: 'MN = ' + n(Math.round(10 * v.k * 100) / 100), BC: 'BC = 10' }), say: v => `AM/AB = AN/AC = MN/BC = ${n(v.k)} : MN = ${n(v.k)} × 10 = ${n(Math.round(10 * v.k * 100) / 100)}.` };
    T.retiens[1].fig = tri(0.6, 0.6, { AM: 'AM', MB: 'MB', AN: 'AN', NC: 'NC' });
    T.example.fig = k => tri(0.6, 0.6, { AM: '4,5', MB: '3', AN: '3', NC: k >= 2 ? '2' : '?', MN: k >= 4 ? '6' : '?', BC: '10' }); T.ensemble.fig = tri(0.6, 0.6, { AM: '6', MB: '4', AN: '7,2', NC: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e); if (/MB/.test(e)) return tri(d[0] / (d[0] + d[1]), d[0] / (d[0] + d[1]), { AM: n(d[0]), MB: n(d[1]), BC: n(d[2]), MN: '?' }); const k = d[0] / d[1];
      return /BC/.test(e) ? tri(k, k, { AM: n(d[0]), BC: n(d[2]), MN: '?' }) : tri(k, k, { AM: n(d[0]), AN: n(d[2]), NC: '?' }); }));
    T.life.fig = G.svg(320, 200, G.line(10, 180, 310, 180, { c: 'soft', w: 2 }) + G.line(260, 180, 260, 30, { w: 5, c: 'ok' }) + G.line(110, 180, 110, 125, { w: 4, c: 'heat' }) + G.line(20, 180, 260, 30, { c: 'glow', w: 2, dash: 1 }) +
      G.text(100, 150, '1,5 m', { size: 12, bold: true, anchor: 'end' }) + G.text(270, 100, '?', { size: 15, bold: true, anchor: 'start' }) + G.text(185, 196, '4 m', { size: 12, bold: true }), { label: 'Mesurer un arbre avec son ombre' });
    T.challenge.fig = tri(0.6, 0.6, { AM: '3', MB: '2', NC: '?', AN: null });
  }
  if (t === 2) {
    T.keywords[0].fig = tri(0.6, 0.6, { AM: '0,6', AN: '0,6' }); T.keywords[4].fig = tri(0.6, 0.5, { AM: '0,6', AN: '0,5' });
    T.target.fig = tri(0.6, 0.6, { AM: '4,2', MB: '2,8', AN: '5,4', NC: '3,6' });
    T.retiens[0].explore = { title: 'Déplace N', ar: 'حرّك N', inputs: [{ id: 'k', label: 'AN ÷ AC', min: 0.3, max: 0.9, step: 0.05, value: 0.5 }],
      draw: v => tri(0.6, v.k, { AM: 'AM/AB = 0,6', AN: 'AN/AC = ' + n(v.k) }), say: v => Math.abs(v.k - 0.6) < 1e-9 ? 'Rapports égaux et même ordre : (MN) // (BC).' : `0,6 ≠ ${n(v.k)} : (MN) n’est pas parallèle à (BC).`, goal: { text: 'Défi : rends (MN) parallèle à (BC).', test: v => Math.abs(v.k - 0.6) < 1e-9 } };
    T.retiens[1].fig = tri(0.5, 0.48, { AM: '0,5', AN: '0,48' });
    T.example.fig = k => tri(0.6, 0.6, { AM: '4,2', AN: '5,4', MN: k >= 2 ? '0,6 = 0,6' : '?' }); T.ensemble.fig = tri(0.625, 0.625, { AM: '5', MB: '3', AN: '7,5', NC: '4,5' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e); if (/NC/.test(e)) return tri(0.6, d[0] / (d[0] + d[1]), { AN: n(d[0]), NC: n(d[1]) }); if (/AC = /.test(e)) return tri(d[0] / d[1], d[0] / d[1], { AM: n(d[0]), AN: '?' }); return tri(d[0] / d[1], 0.5, { AM: n(d[0]) }); }));
    T.life.fig = tri(0.4, 0.4, { AM: '36 cm', AN: '30 cm', MN: 'traverse' }); T.challenge.fig = tri(0.75, 0.75, { AM: '9', NC: '?' });
  }
  if (t === 3) {
    T.keywords[0].fig = fly(0.6); T.keywords[2].fig = fly(0.6);
    T.target.fig = fly(0.4, { AM: '2,4', AN: '3', AB: '6', MN: '?', BC: '8' });
    T.retiens[0].explore = { title: 'Change le rapport', ar: 'غيّر النسبة', inputs: [{ id: 'k', label: 'AM ÷ AB', min: 0.2, max: 1.2, step: 0.1, value: 0.4 }], draw: v => fly(v.k, { MN: n(Math.round(8 * v.k * 100) / 100), BC: '8' }),
      say: v => `AM/AB = AN/AC = MN/BC = ${n(v.k)} : MN = ${n(Math.round(8 * v.k * 100) / 100)}.` };
    T.retiens[1].fig = fly(0.5, { AM: 'AM', AB: 'AB', AN: 'AN', AC: 'AC' });
    T.example.fig = k => fly(0.4, { AM: '2,4', AN: '3', AB: '6', AC: k >= 2 ? '7,5' : '?', MN: k >= 4 ? '3,2' : '?', BC: '8' }); T.ensemble.fig = fly(0.4, { AN: '4', AC: '10', MN: '3,2', BC: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e), k = Math.min(1.2, d[0] / d[1]); return /BC/.test(e.split('Calcule')[1] || '') ? fly(k, { AM: n(d[0]), AB: n(d[1]), MN: n(d[2]), BC: '?' }) : /AC/.test(e.split('Calcule')[1] || '') ? fly(k, { AM: n(d[0]), AB: n(d[1]), AN: n(d[2]), AC: '?' }) : fly(k, { AM: n(d[0]), AB: n(d[1]), BC: n(d[2]), MN: '?' }); }));
    T.life.fig = G.svg(320, 200, G.line(10, 180, 310, 180, { c: 'soft', w: 2 }) + G.line(60, 180, 60, 140, { w: 4, c: 'heat' }) + G.line(250, 180, 250, 30, { w: 6, c: 'ok' }) + G.text(50, 165, '1,2 m', { size: 12, bold: true, anchor: 'end' }) + G.text(260, 110, '?', { size: 15, bold: true, anchor: 'start' }) +
      G.line(60, 182, 80, 182, { c: 'ink', w: 4 }) + G.text(70, 198, '0,8 m', { size: 11, bold: true }) + G.line(250, 182, 310, 182, { c: 'ink', w: 4 }) + G.text(280, 198, '18 m', { size: 11, bold: true }), { label: 'Bâton et minaret au même moment' });
    T.challenge.fig = fly(0.25, { AM: '3', AB: '12', BC: '18', MN: '?' });
  }
}
