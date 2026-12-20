/* figures · quadrilatères 1AC: parallelograms with angles, diagonals and heights */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  /* parallelogram ABCD with angle a at A (bottom left), sides b (base) and c (slanted) in figure units */
  const pg = (a, lab = {}, o = {}) => { const b = o.b || 170, c = o.c || 100, A = [(o.lc ? 66 : 40) + Math.max(0, -c * Math.cos(a * Math.PI / 180)), 160], B = [A[0] + b, 160], D = G.at(A[0], A[1], a, c), C = [D[0] + b, D[1]], nm = o.names || ['A', 'B', 'C', 'D'];
    let s = G.poly([A, B, C, D], { fill: o.fill || 'card', op: o.fill ? 0.3 : 1, w: 2.4 });
    if (o.diag) s += G.seg(A, C, { c: 'blue', w: 2.2 }) + G.seg(B, D, { c: 'heat', w: 2.2 }) + G.dot([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]) + G.text((A[0] + C[0]) / 2, (A[1] + C[1]) / 2 + 20, 'O', { size: 13, bold: true });
    if (o.h) { const H = [D[0], 160]; s += G.seg(D, H, { c: 'ok', w: 2.4, dash: 1 }) + G.right(H, B, D, 10) + G.text(D[0] + 8, (D[1] + 160) / 2, o.h, { size: 13, bold: true, anchor: 'start' }); }
    const V = [A, B, C, D]; ['A', 'B', 'C', 'D'].forEach((k, i) => { if (lab[k] !== undefined) s += G.angle(V[i], V[(i + 1) % 4], V[(i + 3) % 4], { label: lab[k], fill: i % 2 ? 'heat' : 'blue', r: 22 }); });
    if (o.lb) s += G.text((A[0] + B[0]) / 2, 182, o.lb, { size: 13, bold: true }); if (o.lc) s += G.text((A[0] + D[0]) / 2 - 14, (A[1] + D[1]) / 2, o.lc, { size: 13, bold: true, anchor: 'end' });
    s += G.label([A[0] - 10, A[1] + 12], nm[0]) + G.label([B[0] + 10, B[1] + 12], nm[1]) + G.label([C[0] + 10, C[1] - 6], nm[2]) + G.label([D[0] - 10, D[1] - 6], nm[3]);
    return G.svg(320, 196, s + (o.extra || ''), { label: o.label || 'Parallélogramme', small: o.small }); };
  const rh = (D, d, o = {}) => { const k = Math.min(260 / D, 160 / d), cx = 160, cy = 96, P = [[cx - D * k / 2, cy], [cx, cy - d * k / 2], [cx + D * k / 2, cy], [cx, cy + d * k / 2]];
    let s = (o.box ? G.rect(P[0][0], P[1][1], D * k, d * k, { fill: 'line', op: 0.5, c: 'soft', dash: 1, w: 1.4 }) : '') + G.poly(P, { fill: 'blue', op: 0.3, w: 2.4 }) + G.seg(P[0], P[2], { c: 'heat', w: 2.2 }) + G.seg(P[1], P[3], { c: 'ok', w: 2.2 }) + G.right([cx, cy], P[2], P[1], 9);
    s += G.text(cx + D * k / 4, cy - 6, o.lD ?? '', { size: 13, bold: true }) + G.text(cx + 8, cy + d * k / 4 + 4, o.ld ?? '', { size: 13, bold: true, anchor: 'start' });
    return G.svg(320, 196, s, { label: o.label || 'Losange', small: o.small }); };
  if (t === 1) {
    T.keywords[0].fig = pg(65, {}, { small: 1 }); T.keywords[1].fig = pg(65, { A: '', C: '' }, { small: 1 }); T.keywords[2].fig = pg(65, { A: '', B: '' }, { small: 1 });
    T.keywords[4].fig = pg(90, { A: '' }, { small: 1 }); T.keywords[5].fig = pg(60, {}, { small: 1, c: 170 });
    T.target.fig = pg(65, { A: '65°', B: '?', C: '?', D: '?' });
    T.retiens[0].explore = { title: 'Penche le parallélogramme', ar: 'أمِل متوازي الأضلاع', inputs: [{ id: 'a', label: 'Â', min: 40, max: 140, step: 5, value: 65, unit: '°' }],
      draw: v => pg(v.a, { A: v.a + '°', B: 180 - v.a + '°', C: v.a + '°', D: 180 - v.a + '°' }), say: v => `Â = Ĉ = ${v.a}°, B̂ = D̂ = ${180 - v.a}° ; total ${2 * v.a + 2 * (180 - v.a)}°.`, goal: { text: 'Défi : fais-en un rectangle.', test: v => v.a === 90 } };
    T.retiens[1].fig = pg(80, { A: '80°', B: '100°' });
    T.example.fig = k => pg(47, { A: '47°', B: k >= 2 ? '133°' : '?', C: k >= 1 ? '47°' : '?', D: k >= 3 ? '133°' : '?' }, { names: ['E', 'F', 'G', 'H'] });
    T.ensemble.fig = pg(118, { A: '118°', B: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => { const a = d[0]; return i === 0 ? pg(a, { A: n(a) + '°', C: '?' }) : i === 1 ? pg(a, { A: n(a) + '°', B: '?' }) : pg(45, { A: 'Â', B: d[0] + ' × Â' }); }));
    T.life.fig = pg(72, { A: '72°', B: '?' }, { label: 'Une étagère pliante' }); T.challenge.fig = pg(110, { A: 'Â', B: 'Â − 40°' });
  }
  if (t === 2) {
    T.keywords[0].fig = pg(65, {}, { diag: 1, small: 1 }); T.keywords[3].fig = pg(90, {}, { diag: 1, small: 1 }); T.keywords[4].fig = rh(8, 5, { small: 1 });
    T.target.fig = pg(65, {}, { diag: 1 });
    T.retiens[0].explore = { title: 'Penche la figure', ar: 'أمِل الشكل', inputs: [{ id: 'a', label: 'Â', min: 50, max: 130, step: 5, value: 65, unit: '°' }],
      draw: v => pg(v.a, {}, { diag: 1 }), say: v => v.a === 90 ? 'Rectangle : les diagonales ont la même longueur et se coupent en leur milieu.' : 'Les diagonales se coupent en leur milieu O : OA = OC et OB = OD.',
      goal: { text: 'Défi : obtiens des diagonales de même longueur.', test: v => v.a === 90 } };
    T.retiens[1].fig = pg(70, {}, { lb: '7', lc: '4', b: 175, c: 100 });
    T.example.fig = k => pg(90, {}, { diag: 1, lb: 'AB = 8', extra: G.text(160, 14, k >= 1 ? 'OA = 5, AC = 10' : 'OA = 5', { size: 13, bold: true }), c: 120 });
    T.ensemble.fig = rh(12, 7.5, { lD: 'EG = 12', ld: '', label: 'Losange EFGH' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /losange/i.test(e) ? rh(8, 5) : pg(/rectangle/.test(e) ? 90 : 65, {}, { diag: 1, extra: G.text(160, 14, (e.match(/O[AB] = [\d,]+|AC = [\d,]+/) || [''])[0], { size: 13, bold: true }) })));
    T.life.fig = rh(6, 9, { label: 'Un cerf-volant en losange' }); T.challenge.fig = pg(90, {}, { lb: '12 cm', lc: '?', c: 90 });
  }
  if (t === 3) {
    T.keywords[0].fig = pg(90, {}, { fill: 'blue', small: 1 }); T.keywords[2].fig = pg(60, {}, { fill: 'blue', h: 'h', small: 1 }); T.keywords[3].fig = pg(60, {}, { h: 'h', small: 1 }); T.keywords[4].fig = rh(8, 5, { box: 1, small: 1 });
    T.target.fig = pg(60, {}, { fill: 'blue', h: 'h', lb: 'base' });
    T.retiens[0].explore = { title: 'Découpe et déplace le triangle', ar: 'اقطع المثلث وحرّكه', inputs: [{ id: 'a', label: 'inclinaison', min: 50, max: 90, step: 5, value: 60, unit: '°' }],
      draw: v => pg(v.a, {}, { fill: 'blue', h: '4 cm', lb: '9 cm', c: 4 / Math.sin(v.a * Math.PI / 180) * 25 }), say: v => `Quelle que soit l’inclinaison : A = 9 × 4 = 36 cm². Le côté oblique ne compte pas.` };
    T.retiens[1].explore = { title: 'Le losange dans son rectangle', ar: 'المعين داخل المستطيل', inputs: [{ id: 'D', label: 'D', min: 4, max: 12, value: 8, unit: 'cm' }], draw: v => rh(v.D, 5, { box: 1, lD: 'D = ' + v.D, ld: 'd = 5' }),
      say: v => `Rectangle ${v.D} × 5 = ${5 * v.D} cm², losange = la moitié : ${n(2.5 * v.D)} cm².` };
    T.example.fig = k => pg(58, {}, { fill: 'blue', h: '4 cm', lb: '7,5 cm', lc: '5 cm', extra: k >= 3 ? G.text(160, 14, 'A = 30 cm²', { size: 14, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = rh(18, 11, { box: 1, lD: '18 m', ld: '11 m', label: 'Un jardin en losange' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => i === 0 ? pg(90, {}, { fill: 'blue', lb: n(d[0]) + ' cm', lc: n(d[1]) + ' cm', b: Math.min(220, d[0] * 12), c: Math.min(120, d[1] * 12) })
      : i === 1 ? pg(Math.asin(Math.min(0.99, d[2] / d[1])) * 180 / Math.PI, {}, { fill: 'blue', h: n(d[2]) + ' cm', lb: n(d[0]) + ' cm', lc: n(d[1]) + ' cm' }) : rh(d[0], d[1], { box: 1, lD: n(d[0]), ld: n(d[1]) })));
    T.life.fig = pg(55, {}, { fill: 'ok', h: '45 m', lb: '120 m', label: 'Un champ' }); T.challenge.fig = pg(60, {}, { fill: 'blue', h: '?', lb: '12 cm', extra: G.text(160, 14, 'A = 54 cm²', { size: 13, bold: true }) });
  }
}
