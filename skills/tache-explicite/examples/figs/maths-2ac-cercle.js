/* figures · cercle et triangle rectangle 2AC: the hypotenuse is a diameter */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  /* circle of centre I, diameter [BC] horizontal, A on the circle at angle th (degrees from IC) */
  const ins = (th, o = {}) => { const cx = 160, cy = 110, R = 88, B = [cx - R, cy], C = [cx + R, cy], A = G.at(cx, cy, th, R), I = [cx, cy], nm = o.names || ['A', 'B', 'C', 'I'];
    let s = (o.circle === false ? '' : G.circle(cx, cy, R, { c: 'soft', w: 1.8, dash: o.dashC })) + G.poly([A, B, C], { fill: 'card', op: 0.6, w: 2.4 }) + G.seg(B, C, { c: 'blue', w: 3 }) + G.right(A, B, C, 11);
    if (o.med !== false) s += G.seg(A, I, { c: 'heat', w: 2.6, fx: o.medFx }) + G.seg(I, B, { c: 'heat', w: 2.6, op: 0.6 }) + G.seg(I, C, { c: 'heat', w: 2.6, op: 0.6 });
    if (o.angB) s += G.angle(B, C, A, { label: o.angB, r: 30, fill: 'blue' }); if (o.angC) s += G.angle(C, A, B, { label: o.angC, r: 30, fill: 'glow' });
    const lab = (P, Q, txt, d = 12) => txt ? G.text((P[0] + Q[0]) / 2 + (o.flip ? -d : d) * 0, (P[1] + Q[1]) / 2 - 8, txt, { size: 13, bold: true }) : '';
    s += lab(B, C, o.lBC, 0).replace(/y="[^"]*"/, `y="${cy + 40}"`) + lab(A, I, o.lAI) + (o.lAB ? G.text((A[0] + B[0]) / 2 - 10, (A[1] + B[1]) / 2 - 4, o.lAB, { size: 13, bold: true, anchor: 'end' }) : '') + (o.lAC ? G.text((A[0] + C[0]) / 2 + 10, (A[1] + C[1]) / 2 - 4, o.lAC, { size: 13, bold: true, anchor: 'start' }) : '');
    s += G.dot(I) + G.label([A[0], A[1] - 10], nm[0]) + G.label([B[0] - 12, B[1] + 5], nm[1]) + G.label([C[0] + 12, C[1] + 5], nm[2]) + G.label([cx, cy + 18], nm[3]);
    return G.svg(320, 210, s + (o.extra || ''), { label: o.label || 'Triangle rectangle dans son cercle', small: o.small }); };
  const thFor = (ab, ac) => 180 - 2 * Math.atan2(ab, ac) * 180 / Math.PI; /* A on the circle for legs AB, AC */
  if (t === 1) {
    T.keywords[0].fig = ins(70, { small: 1, circle: false }); T.keywords[1].fig = ins(70, { small: 1, med: false, circle: false });
    T.target.fig = ins(65, { lBC: 'BC = 12', lAI: '?', circle: false });
    T.retiens[0].explore = { title: 'Déplace le sommet A', ar: 'حرّك الرأس A', inputs: [{ id: 'a', label: 'position de A', min: 20, max: 160, step: 5, value: 65, unit: '°' }],
      handles: [{ at: v => G.at(160, 110, v.a, 88), move: (v, x, y) => ({ a: Math.max(20, Math.min(160, Math.atan2(110 - y, x - 160) * 180 / Math.PI)) }) }],
      draw: v => ins(v.a, { lBC: 'BC = 12', lAI: 'AI = 6', dashC: 1 }), say: v => 'Où que soit A, l’angle en A reste droit et AI = IB = IC = 6.' };
    T.retiens[1].fig = ins(100, { lBC: 'BC = 8', lAI: 'IA = 4' });
    T.example.fig = k => ins(thFor(6, 8), { lAB: '6', lAC: '8', lBC: k >= 1 ? 'BC = 10' : '', lAI: k >= 3 ? '5' : '?', circle: false });
    T.ensemble.fig = ins(60, { names: ['M', 'N', 'P', 'K'], lAI: '7,5', lBC: '?', circle: false });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d) => i === 0 ? ins(70, { lBC: 'BC = ' + n(d[0]), lAI: '?', circle: false }) : i === 1 ? ins(70, { lAI: n(d[0]), lBC: '?', circle: false }) : ins(thFor(d[0], d[1]), { lAB: n(d[0]), lAC: n(d[1]), lAI: '?', circle: false })));
    T.life.fig = ins(thFor(3, 4), { lBC: '1,3 m', lAI: '?', circle: false, label: 'Une équerre de charpentier' });
    T.challenge.fig = ins(thFor(5, 12), { lAB: '5', lAC: '?', lAI: '6,5', circle: false });
  }
  if (t === 2) {
    T.keywords[0].fig = ins(70, { small: 1, med: false }); T.keywords[2].fig = ins(70, { small: 1, med: false });
    T.target.fig = ins(60, { lBC: 'BC = 13', med: false, extra: G.text(160, 14, 'centre I, rayon ?', { size: 13, bold: true }) });
    T.retiens[0].explore = { title: 'Fais tourner A sur le cercle', ar: 'أدر A على الدائرة', inputs: [{ id: 'a', label: 'position de A', min: 15, max: 165, step: 5, value: 60, unit: '°' }],
      handles: [{ at: v => G.at(160, 110, v.a, 88), move: (v, x, y) => ({ a: Math.max(15, Math.min(165, Math.atan2(110 - y, x - 160) * 180 / Math.PI)) }) }],
      draw: v => ins(v.a, { lBC: 'BC = 13', lAI: '6,5' }), say: v => 'Le cercle circonscrit a pour diamètre l’hypoténuse : centre I, rayon 6,5.' };
    T.retiens[1].fig = ins(thFor(9, 12), { lAB: '9', lAC: '12', lBC: '15', lAI: '7,5' });
    T.example.fig = k => ins(thFor(8, 15), { names: ['E', 'F', 'G', 'O'], lAB: '8', lAC: '15', lBC: k >= 1 ? '17' : '', lAI: k >= 3 ? '8,5' : '?' });
    T.ensemble.fig = ins(thFor(12, 16), { lAB: '12', lAC: '16', lAI: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d) => i === 0 ? ins(70, { lBC: 'BC = ' + n(d[0]), lAI: '?' }) : ins(thFor(d[0], d[1]), { lAB: n(d[0]), lAC: n(d[1]), lAI: i === 1 ? '?' : '', extra: i === 2 ? G.text(160, 14, 'périmètre du cercle ?', { size: 13, bold: true }) : '' })));
    T.life.fig = ins(thFor(0.9, 1.2), { lAB: '0,9 m', lAC: '1,2 m', lAI: '?', label: 'Une table et sa nappe ronde' }); T.challenge.fig = ins(thFor(7, 24), { lAB: '7', lAC: '?', lAI: '12,5' });
  }
  if (t === 3) {
    const tri3 = (b, lab = {}, o = {}) => ins(180 - 2 * b, { names: o.names || ['M', 'A', 'B', 'O'], med: false, angB: lab.a ?? n(b) + '°', angC: lab.b ?? n(90 - b) + '°', ...o });
    T.keywords[0].fig = ins(70, { small: 1, med: false, names: ['M', 'A', 'B', 'O'] }); T.keywords[3].fig = G.svg(320, 120, G.arc(160, 110, 90, 0, 180, { open: 1, c: 'blue', w: 3 }) + G.line(70, 110, 250, 110, { c: 'heat', w: 2.6 }), { small: 1, label: 'Demi-cercle' });
    T.target.fig = tri3(30, { a: '30°', b: '?' });
    T.retiens[0].explore = { title: 'Déplace M sur le cercle', ar: 'حرّك M على الدائرة', inputs: [{ id: 'b', label: 'MAB', min: 10, max: 80, value: 30, unit: '°' }],
      handles: [{ at: v => G.at(160, 110, 180 - 2 * v.b, 88), move: (v, x, y) => { const a = Math.atan2(110 - y, x - 160) * 180 / Math.PI; return { b: Math.round((180 - a) / 2) }; } }],
      draw: v => tri3(v.b), say: v => `AMB = 90°, MAB = ${v.b}°, MBA = ${90 - v.b}° : ${v.b} + ${90 - v.b} = 90.`, goal: { text: 'Défi : rends le triangle isocèle.', test: v => v.b === 45 } };
    T.retiens[1].fig = tri3(35, { a: '', b: '' });
    T.example.fig = k => tri3(63, { a: k >= 3 ? '63°' : '?', b: '27°' }, { names: ['T', 'R', 'S', 'O'] });
    T.ensemble.fig = tri3(41.5, { a: '41,5°', b: '?' }, { names: ['E', 'C', 'D', 'O'] });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /^MAB/.test(e) ? tri3(d[0], { a: n(d[0]) + '°', b: '?' }) : tri3(90 - d[0], { a: '?', b: n(d[0]) + '°' })));
    T.life.fig = tri3(34, { a: '?', b: '56°'.replace('56', '56') }, { label: 'Un pont en arc' }); T.challenge.fig = tri3(60, { a: '2 × MBA', b: 'MBA' });
  }
}
