/* figures · cercle 1AC (K and G come from the FIG block) */
{
  const T = TASK, t = T.meta.tache, n = K.n, num = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(q, num(q.text || q.expr)); return q; }; };
  /* unrolled circumference: a circle and the straight segment of the same length */
  const unroll = (lab, o = {}) => { const r = 34, P = 2 * Math.PI * r; return G.svg(320, 120, G.circle(50, 52, r, { w: 2.6, c: 'blue' }) + G.seg([50, 52], [50 + r, 52], { c: 'heat', w: 2.4 }) + G.text(66, 46, o.r || 'r', { size: 12, bold: true }) +
    G.line(16, 104, 16 + Math.min(P, 296), 104, { c: 'blue', w: 4, fx: 'draw' }) + G.text(160, 96, lab, { size: 14, bold: true }) + (o.half ? '' : ''), { label: 'Le périmètre déroulé' }); };
  const ring = (r1, r2, o = {}) => G.svg(320, 200, G.circle(160, 100, 84, { fill: 'blue', op: 0.3, w: 2.4 }) + G.circle(160, 100, 84 * r1 / r2, { fill: 'card', w: 2.4 }) + G.dot([160, 100]) +
    G.seg([160, 100], G.at(160, 100, 30, 84 * r1 / r2), { c: 'heat', w: 2.6 }) + G.seg([160, 100], G.at(160, 100, -20, 84), { c: 'blue', w: 2.6 }) +
    G.text(...G.at(160, 100, 40, 84 * r1 / r2 / 2 + 6), o.l1 || n(r1), { size: 13, bold: true }) + G.text(...G.at(160, 100, -28, 60), o.l2 || n(r2), { size: 13, bold: true }) + (o.q ? G.text(...G.at(160, 100, 200, 84 * (1 + r1 / r2) / 2), o.q, { size: 15, bold: true, fx: 'pulse' }) : ''), { label: 'Une couronne' });
  if (t === 1) {
    const kf = [{}, {}, { rad: true }, { diam: true }, { chord: [130, 220] }, { disk: 1 }];
    T.keywords.forEach((k, i) => k.fig = K.circle({ small: 1, h: 190, ...kf[i], extra: i === 1 ? G.circle(160, 95, 9, { c: 'heat', w: 3, fx: 'pulse' }) : '' }));
    T.target.fig = K.circle({ rad: 'r', diam: 'D = 2 × r', diamAt: -25, radAt: 70 });
    T.retiens[0].explore = { title: 'Change le rayon', ar: 'غيّر الشعاع', inputs: [{ id: 'r', label: 'r', min: 1, max: 9, step: 0.5, value: 4, unit: 'cm' }],
      handles: [{ at: v => G.at(160, 100, 40, v.r * 9.5), move: (v, x, y) => ({ r: Math.hypot(x - 160, y - 100) / 9.5 }) }],
      draw: v => G.svg(320, 200, G.circle(160, 100, v.r * 9.5, { fill: 'blue', op: 0.12, w: 2.4 }) + G.seg(G.at(160, 100, 200, v.r * 9.5), G.at(160, 100, 20, v.r * 9.5), { c: 'heat', w: 3 }) +
        G.seg([160, 100], G.at(160, 100, 40, v.r * 9.5), { c: 'blue', w: 3 }) + G.dot([160, 100]) + G.text(160, 196, `D = ${n(2 * v.r)} cm`, { size: 14, bold: true }), { label: 'Cercle dont on change le rayon' }),
      say: v => `r = ${n(v.r)} cm : D = 2 × ${n(v.r)} = ${n(2 * v.r)} cm.`, goal: { text: 'Défi : obtiens un diamètre de 15 cm.', test: v => v.r === 7.5 } };
    T.retiens[1].explore = { title: 'Déplace le point M', ar: 'حرّك النقطة M', inputs: [{ id: 'd', label: 'OM', min: 1, max: 8, step: 0.5, value: 3, unit: 'cm' }],
      handles: [{ at: v => [160 + v.d * 14, 100], move: (v, x) => ({ d: (x - 160) / 14 }) }],
      draw: v => G.svg(320, 200, G.circle(160, 100, 70, { w: 2.4 }) + G.dot([160, 100]) + G.text(150, 118, 'O', { size: 13, bold: true }) + G.seg([160, 100], [160 + v.d * 14, 100], { c: 'blue', w: 2.4, dash: 1 }) +
        G.circle(160 + v.d * 14, 100, 6, { fill: v.d < 5 ? 'blue' : v.d > 5 ? 'heat' : 'ok', c: 'ink' }) + G.text(160 + v.d * 14, 86, 'M', { size: 13, bold: true }) + G.text(160, 194, 'rayon 5 cm', { size: 12, c: 'soft' }), { label: 'Un point et le cercle' }),
      say: v => `OM = ${n(v.d)} cm : M est ${v.d < 5 ? 'à l’intérieur du disque' : v.d > 5 ? 'à l’extérieur' : 'sur le cercle'}.`, goal: { text: 'Défi : place M sur le cercle.', test: v => v.d === 5 } };
    T.example.fig = k => K.circle({ diam: '66 cm', diamAt: -10, rad: k >= 1 ? '33 cm' : '?', radAt: 80, label: 'Une roue de 66 cm de diamètre' });
    T.ensemble.fig = K.circle({ diam: '24 m', rad: '?', radAt: 70, pts: [{ a: 140, t: 'M', k: 1 }], label: 'Un rond-point' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d) => i === 0 ? K.circle({ rad: n(d[0]) + ' cm', diam: '?', diamAt: -20 }) : i === 1 ? K.circle({ diam: n(d[0]) + ' cm', rad: '?', radAt: 70, diamAt: -10 })
      : K.circle({ rad: n(d[0]) + ' cm', chord: [150, 230], diam: '?', diamAt: -25 })));
    T.life.fig = G.svg(320, 200, G.circle(160, 100, 84, { fill: 'glow', op: 0.5, w: 2.4 }) + [0, 60, 120].map(a => G.seg(G.at(160, 100, a, 84), G.at(160, 100, a + 180, 84), { w: 1.2, c: 'soft' })).join('') +
      [[120, 60], [200, 70], [130, 140], [195, 135], [160, 40]].map(p => G.circle(p[0], p[1], 7, { fill: 'heat', op: 0.7, c: 'none' })).join('') + G.seg(G.at(160, 100, 0, 84), [160, 100], { c: 'blue', w: 3 }) + G.text(200, 94, '16 cm', { size: 13, bold: true }) +
      G.seg(G.at(160, 100, 120, 84), G.at(160, 100, 300, 84), { c: 'heat', w: 3.4, fx: 'pulse' }), { label: 'Une pizza et sa plus grande découpe' });
    T.challenge.fig = ring(3, 8, { l1: '3', l2: '8', q: '?' });
  }
  if (t === 2) {
    T.keywords[0].fig = unroll('P', {}); T.keywords[2].fig = K.circle({ rad: 'r', small: 1 }); T.keywords[3].fig = K.circle({ diam: 'D', small: 1 });
    T.keywords[5].fig = G.svg(320, 120, G.arc(160, 100, 80, 0, 180, { open: 1, c: 'blue', w: 3 }) + G.line(80, 100, 240, 100, { c: 'heat', w: 2.4, dash: 1 }), { small: 1, label: 'Un demi-cercle' });
    T.target.fig = unroll('P = 2 × π × r');
    T.retiens[0].explore = { title: 'Déroule le cercle', ar: 'افرد الدائرة', inputs: [{ id: 'r', label: 'r', min: 1, max: 6, step: 0.5, value: 3, unit: 'cm' }],
      draw: v => { const R = v.r * 10, P = 2 * Math.PI * R; return G.svg(320, 170, G.circle(16 + R, 20 + R, R, { c: 'blue', w: 2.6 }) + G.seg([16 + R, 20 + R], [16 + 2 * R, 20 + R], { c: 'heat', w: 2.4 }) +
        G.line(10, 150, 10 + Math.min(P, 300), 150, { c: 'blue', w: 4 }) + (P > 300 ? G.text(300, 142, '…', { size: 14 }) : '') + G.text(200, 40, `P ≈ ${n(Math.round(2 * 3.14 * v.r * 100) / 100)} cm`, { size: 15, bold: true }), { label: 'Cercle déroulé' }); },
      say: v => `P = 2 × 3,14 × ${n(v.r)} = ${n(Math.round(2 * 3.14 * v.r * 100) / 100)} cm : un peu plus de 3 diamètres.`, goal: { text: 'Défi : trouve le rayon qui donne P = 18,84 cm.', test: v => v.r === 3 } };
    T.retiens[1].fig = G.svg(320, 130, G.arc(160, 110, 90, 0, 180, { open: 1, c: 'blue', w: 3.4 }) + G.line(70, 110, 250, 110, { c: 'heat', w: 3 }) + G.text(160, 126, 'D = 8 cm', { size: 13, bold: true }) + G.text(160, 12, 'arc : 12,56 cm', { size: 13, bold: true }), { label: 'Un demi-cercle' });
    T.example.fig = k => G.svg(320, 200, G.circle(160, 100, 86, { c: 'ok', w: 12, op: 0.45 }) + K.circle({ rad: '35 m', body: 1 }).replace(/^<svg[^>]*>|<\/svg>$/g, '') + (k >= 3 ? G.text(160, 196, '≈ 219,8 m', { size: 15, bold: true, fx: 'appear' }) : ''), { label: 'Une piste de rayon 35 m' });
    T.ensemble.fig = K.circle({ diam: '12 cm', label: 'Un couvercle' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d) => i === 0 ? K.circle({ rad: n(d[0]) + ' cm', extra: G.text(160, 16, 'P = ?', { size: 14, bold: true }) }) : i === 1 ? K.circle({ diam: n(d[0]) + ' cm', extra: G.text(160, 16, 'P = ?', { size: 14, bold: true }) })
      : G.svg(320, 130, G.arc(160, 110, 90, 0, 180, { open: 1, c: 'blue', w: 3.4, fx: 'pulse' }) + G.line(70, 110, 250, 110, { c: 'heat', w: 2.4, dash: 1 }) + G.text(160, 126, 'D = ' + n(d[0]) + ' cm', { size: 13, bold: true }), { label: 'Demi-cercle' })));
    T.life.fig = G.svg(320, 160, G.circle(70, 90, 40, { w: 3 }) + G.seg([70, 90], [110, 90], { c: 'heat', w: 2.4 }) + G.text(90, 84, '30 cm', { size: 12, bold: true }) + G.line(20, 130, 300, 130, { c: 'soft', w: 2 }) +
      G.arrow(70, 146, 300, 146, { c: 'blue', w: 2.6, fx: 'drift' }) + G.text(200, 120, '1 tour = ?', { size: 14, bold: true }), { label: 'Une roue qui fait un tour' });
    T.challenge.fig = unroll('47,1 cm', { r: '?' });
  }
  if (t === 3) {
    T.keywords[0].fig = K.circle({ disk: 1, small: 1 }); T.keywords[1].fig = K.circle({ disk: 1, rad: 'r', small: 1 });
    T.keywords[4].fig = G.svg(320, 120, G.arc(160, 100, 80, 0, 180, { fill: 'blue', op: 0.35 }) + G.arc(160, 100, 80, 0, 180, { open: 1, w: 2.4 }) + G.line(80, 100, 240, 100, { w: 2.4 }), { small: 1, label: 'Demi-disque' });
    T.keywords[5].fig = ring(3, 5, { l1: '', l2: '' }).replace('class="fig"', 'class="fig small"');
    /* r × r squares: a disc holds a bit more than 3 of them */
    const sq = (R, lab) => G.svg(320, 200, [0, 1, 2, 3].map(i => G.rect(160, 100 - R, R, R, { fill: 'heat', op: 0.18, c: 'heat', w: 1 }).replace(/x="[^"]*" y="[^"]*"/, `x="${[160, 160 - R, 160 - R, 160][i]}" y="${[100 - R, 100 - R, 100, 100][i]}"`)).join('') +
      G.circle(160, 100, R, { fill: 'blue', op: 0.35, w: 2.4 }) + G.seg([160, 100], [160 + R, 100], { c: 'ink', w: 2.4 }) + G.text(160 + R / 2, 94, 'r', { size: 14, bold: true }) + (lab ? G.text(160, 196, lab, { size: 14, bold: true }) : ''), { label: 'Le disque et le carré r × r' });
    T.target.fig = sq(80, 'A = π × r × r ≈ 3,14 carrés r × r');
    T.retiens[0].explore = { title: 'Change le rayon', ar: 'غيّر الشعاع', inputs: [{ id: 'r', label: 'r', min: 1, max: 9, value: 5, unit: 'cm' }],
      handles: [{ at: v => [160 + v.r * 9, 100], move: (v, x) => ({ r: (x - 160) / 9 }) }],
      draw: v => sq(v.r * 9, `A ≈ ${n(Math.round(3.14 * v.r * v.r * 100) / 100)} cm²`), say: v => `r = ${v.r} : r² = ${v.r * v.r}, A = 3,14 × ${v.r * v.r} = ${n(Math.round(3.14 * v.r * v.r * 100) / 100)} cm².`,
      goal: { text: 'Défi : double le rayon de 3 cm. L’aire est-elle doublée ?', test: v => v.r === 6 } };
    T.retiens[1].fig = K.circle({ disk: 1, diam: 'D = 10 cm', rad: 'r = 5 cm', radAt: 70, label: 'Disque de diamètre 10 cm' });
    T.example.fig = k => K.circle({ disk: 1, diam: '6 m', rad: k >= 1 ? '3 m' : null, radAt: 75, extra: k >= 3 ? G.text(160, 16, 'A ≈ 28,26 m²', { size: 14, bold: true, fx: 'appear' }) : '', label: 'Un bassin de 6 m de diamètre' });
    T.ensemble.fig = K.circle({ disk: 1, rad: '70 cm', label: 'Une nappe ronde' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d) => i === 0 ? K.circle({ disk: 1, rad: n(d[0]) + ' cm' }) : i === 1 ? K.circle({ disk: 1, diam: n(d[0]) + ' cm' })
      : G.svg(320, 130, G.arc(160, 110, 90, 0, 180, { fill: 'blue', op: 0.35 }) + G.arc(160, 110, 90, 0, 180, { open: 1, w: 2.4 }) + G.line(70, 110, 250, 110, { w: 2.4 }) + G.seg([160, 110], [250, 110], { c: 'heat', w: 3 }) + G.text(205, 126, n(d[0]) + ' cm', { size: 13, bold: true }), { label: 'Demi-disque' })));
    T.life.fig = G.svg(320, 200, G.circle(160, 100, 84, { fill: 'ok', op: 0.3, w: 2 }) + G.seg([160, 100], G.at(160, 100, 0, 84), { c: 'blue', w: 3, fx: 'pulse' }) + G.rect(152, 92, 16, 16, { fill: 'ink' }) + G.text(205, 94, '5 m', { size: 13, bold: true }), { label: 'Un arroseur qui tourne' });
    T.challenge.fig = ring(3, 5, { l1: '3', l2: '5', q: '?' });
  }
}
