/* figures · angles inscrits 3AC: centre angle and inscribed angle on the same arc, regular polygons */
{
  const T = TASK, t = T.meta.tache, n = K.n, deg = s => (String(s).match(/\d+(?:,\d+)?(?=\s*°)/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  const cx = 160, cy = 104, R = 86;
  /* A and B placed so that the central angle AOB = c; inscribed points on the big arc at positions ms (degrees) */
  const ins = (c, ms = [90], o = {}) => { const a0 = -90 - c / 2, A = G.at(cx, cy, a0, R), B = G.at(cx, cy, a0 + c, R), O = [cx, cy]; let s = G.circle(cx, cy, R, { c: 'soft', w: 1.8 });
    s += G.arc(cx, cy, R, a0, a0 + c, { open: 1, c: 'heat', w: 5, op: 0.8 });
    if (o.centre !== false) s += G.seg(O, A, { c: 'blue', w: 2.2 }) + G.seg(O, B, { c: 'blue', w: 2.2 }) + G.angle(O, A, B, { label: o.lc ?? n(c) + '°', r: 22, fill: 'blue', lc: 'ink' });
    ms.forEach((m, i) => { const M = G.at(cx, cy, m, R); s += G.seg(M, A, { c: 'ok', w: 2.2 }) + G.seg(M, B, { c: 'ok', w: 2.2 }) + G.angle(M, A, B, { label: (o.lm || [])[i] ?? n(c / 2) + '°', r: 26, fill: 'glow', op: 0.6 }) + G.label([M[0], M[1] - 10], (o.names || ['M', 'N', 'P'])[i]); });
    s += G.dot(O) + G.text(cx + 12, cy - 4, 'O', { size: 13, bold: true }) + G.label([A[0] - 10, A[1] + 14], o.A || 'A') + G.label([B[0] + 10, B[1] + 14], o.B || 'B');
    return G.svg(320, 206, s + (o.extra || ''), { label: o.label || 'Angle au centre et angle inscrit', small: o.small }); };
  const poly = (k, o = {}) => { const P = [...Array(k)].map((_, i) => G.at(cx, cy, 90 + i * 360 / k, R)); let s = G.circle(cx, cy, R, { c: 'soft', w: 1.4 }) + G.poly(P, { fill: 'blue', op: 0.18, w: 2.4 });
    s += G.seg([cx, cy], P[0], { c: 'heat', w: 2 }) + G.seg([cx, cy], P[1], { c: 'heat', w: 2 }) + G.angle([cx, cy], P[0], P[1], { label: o.lc ?? n(Math.round(36000 / k) / 100) + '°', r: 20, fill: 'heat' }) + (o.la ? G.angle(P[1], P[0], P[2], { label: o.la, r: 18, fill: 'glow' }) : '') + G.dot([cx, cy]);
    return G.svg(320, 206, s, { label: o.label || 'Polygone régulier à ' + k + ' côtés', small: o.small }); };
  if (t === 1) {
    T.keywords[0].fig = ins(100, [], { small: 1 }); T.keywords[1].fig = ins(100, [100], { centre: false, small: 1 }); T.keywords[2].fig = ins(100, [], { centre: false, lc: '', small: 1 });
    T.target.fig = ins(136, [70], { lm: ['?'] });
    T.retiens[0].explore = { title: 'Déplace M sur le grand arc', ar: 'حرّك M على القوس الكبير', inputs: [{ id: 'm', label: 'position de M', min: 0, max: 180, step: 5, value: 90 }, { id: 'c', label: 'AOB', min: 40, max: 170, step: 2, value: 100, unit: '°' }],
      handles: [{ at: v => G.at(cx, cy, v.m, R), move: (v, x, y) => { const a = Math.atan2(cy - y, x - cx) * 180 / Math.PI; return { m: Math.max(0, Math.min(180, a)) }; } }],
      draw: v => ins(v.c, [v.m]), say: v => `AOB = ${v.c}° : où que soit M sur le grand arc, AMB = ${n(v.c / 2)}°.` };
    T.retiens[1].fig = ins(180, [60], { lm: ['90°'] });
    T.example.fig = k => ins(136, [70], { lm: [k >= 3 ? '68°' : '?'] }); T.ensemble.fig = ins(77, [60], { lc: '?', lm: ['38,5°'], names: ['E'], A: 'C', B: 'D' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = deg(e); return i === 0 ? ins(d[0], [80], { lm: ['?'] }) : i === 1 ? ins(2 * d[0], [80], { lc: '?', lm: [n(d[0]) + '°'] }) : ins(2 * d[0], [80], { lm: [n(d[0]) + '°'], extra: G.text(160, 202, 'OAB = ?', { size: 13, bold: true }) }); }));
    T.life.fig = ins(48, [90], { lc: '?', lm: ['24°'], A: 'poteau', B: 'poteau', names: ['spectateur'], label: 'Le but vu depuis la piste' }); T.challenge.fig = ins(60, [90], { lc: '3x − 20', lm: ['x'] });
  }
  if (t === 2) {
    T.keywords[0].fig = ins(100, [50, 130], { centre: false, small: 1 }); T.keywords[1].fig = T.keywords[0].fig;
    T.target.fig = ins(70, [40, 140], { centre: false, lm: ['35°', '?'], names: ['C', 'D'] });
    T.retiens[0].explore = { title: 'Déplace N', ar: 'حرّك N', inputs: [{ id: 'm', label: 'position de N', min: 0, max: 180, step: 5, value: 140 }],
      handles: [{ at: v => G.at(cx, cy, v.m, R), move: (v, x, y) => ({ m: Math.max(0, Math.min(180, Math.atan2(cy - y, x - cx) * 180 / Math.PI)) }) }],
      draw: v => ins(110, [40, v.m], { centre: false, names: ['M', 'N'] }), say: v => 'AMB = ANB = 55° : même arc AB, mêmes angles inscrits.' };
    T.retiens[1].fig = ins(110, [40, 140], { names: ['M', 'N'] });
    T.example.fig = k => ins(70, [40, 140], { centre: false, lm: ['35°', k >= 1 ? '35°' : '?'], names: ['C', 'D'] }); T.ensemble.fig = ins(56, [40, 140], { centre: false, lm: ['28°', '?'], names: ['B', 'C'], A: 'A', B: 'D' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = deg(e); return i === 2 ? ins(d[0], [40, 140], { lm: ['?', '?'], names: ['M', 'N'] }) : ins(2 * d[0], [40, 140], { centre: false, lm: [n(d[0]) + '°', '?'], names: i ? ['C', 'D'] : ['M', 'N'] }); }));
    T.life.fig = ins(36, [40, 140], { centre: false, lm: ['18°', '?'], names: ['photo 1', 'photo 2'], A: 'statue', B: '', label: 'Deux photographes' }); T.challenge.fig = ins(100, [40, 140], { lm: ['x', 'x'], lc: '2x', names: ['M', 'N'] });
  }
  if (t === 3) {
    T.keywords[0].fig = poly(6, { small: 1 }); T.keywords[2].fig = poly(6, { small: 1 }); T.keywords[4].fig = poly(6, { la: '120°', small: 1 });
    T.target.fig = poly(10, { lc: '?', la: '?' });
    T.retiens[0].explore = { title: 'Change le nombre de côtés', ar: 'غيّر عدد الأضلاع', inputs: [{ id: 'k', label: 'n', min: 3, max: 12, value: 5 }],
      draw: v => poly(v.k, { la: n(180 - 360 / v.k) + '°' }), say: v => `n = ${v.k} : angle au centre 360 ÷ ${v.k} = ${n(Math.round(36000 / v.k) / 100)}°, angle du polygone ${n(Math.round((180 - 360 / v.k) * 100) / 100)}°.` };
    T.retiens[1].fig = poly(5, { la: '108°' });
    T.example.fig = k => poly(10, { lc: k >= 1 ? '36°' : '?', la: k >= 3 ? '144°' : '?' }); T.ensemble.fig = poly(12, { lc: '?', la: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const k = +(e.match(/(\d+) côtés/) || [])[1]; return k ? poly(k, { lc: i === 0 ? '?' : null, la: i === 2 ? '?' : null }) : ''; }));
    T.life.fig = poly(6, { la: '?', label: 'Un écrou hexagonal' }); T.challenge.fig = poly(15, { lc: '24°' });
  }
}
