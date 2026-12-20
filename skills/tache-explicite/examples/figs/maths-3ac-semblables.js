/* figures · triangles isométriques et semblables 3AC */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* triangle from two angles (a at P0, b at P1), base length L, placed at x; labels for sides and angles */
  const tri = (a, b, L, x, nm, lab = {}, o = {}) => { const P0 = [x, 170], P1 = [x + L, 170], P2 = G.apex(P0, P1, a, b), P = o.flip ? [P0, P1, P2].map(p => [2 * x + L - p[0], p[1]]) : [P0, P1, P2];
    let s = G.poly(P, { fill: o.c || 'blue', op: 0.25, w: 2.2, fx: o.fx });
    if (lab.a) s += G.angle(P[0], P[1], P[2], { label: lab.a, r: 18, fill: 'heat' }); if (lab.b) s += G.angle(P[1], P[2], P[0], { label: lab.b, r: 18, fill: 'glow' }); if (lab.c) s += G.angle(P[2], P[0], P[1], { label: lab.c, r: 16, fill: 'ok' });
    if (lab.s01) s += G.text((P[0][0] + P[1][0]) / 2, 188, lab.s01, { size: 12, bold: true }); if (lab.s12) s += G.text((P[1][0] + P[2][0]) / 2 + (o.flip ? -8 : 8), (P[1][1] + P[2][1]) / 2, lab.s12, { size: 12, bold: true, anchor: o.flip ? 'end' : 'start' });
    if (lab.s02) s += G.text((P[0][0] + P[2][0]) / 2 + (o.flip ? 8 : -8), (P[0][1] + P[2][1]) / 2, lab.s02, { size: 12, bold: true, anchor: o.flip ? 'start' : 'end' });
    s += G.label([P[0][0] + (o.flip ? 10 : -10), P[0][1] + 6], nm[0]) + G.label([P[1][0] + (o.flip ? -10 : 10), P[1][1] + 6], nm[1]) + G.label([P[2][0], P[2][1] - 8], nm[2]); return s; };
  const pair = (a, b, L1, L2, n1, n2, l1 = {}, l2 = {}, o = {}) => G.svg(320, 200, tri(a, b, L1, 14, n1, l1) + tri(a, b, L2, 300 - L2, n2, l2, { c: 'heat', flip: o.flip }), { label: o.label || 'Deux triangles' });
  if (t === 1) {
    T.keywords[0].fig = pair(60, 50, 120, 120, 'ABC', 'DEF'); T.keywords[1].fig = pair(60, 50, 120, 120, 'ABC', 'DEF', { a: '', s01: '' }, { a: '', s01: '' });
    T.target.fig = pair(72, 46, 120, 120, 'RST', 'UVW', { a: '72°', b: '46°', s01: '5', s12: '8' }, { c: '?', s01: '?', s12: '?' });
    T.retiens[0].explore = { title: 'Retourne la copie', ar: 'اقلب النسخة', inputs: [{ id: 'f', label: 'retourner', min: 0, max: 1, value: 0 }],
      draw: v => pair(72, 46, 120, 120, 'RST', 'UVW', { a: '72°', s01: '5' }, { a: '72°', s01: '5' }, { flip: v.f }), say: v => v.f ? 'Retourné, il reste isométrique : mêmes longueurs, mêmes angles.' : 'Deux triangles superposables : côtés homologues égaux, angles homologues égaux.' };
    T.retiens[1].fig = pair(60, 50, 120, 120, 'ABC', 'DEF', { s01: '4', s12: '5', s02: '6' }, { s01: '4', s12: '5', s02: '6' }, { label: 'Cas CCC' });
    T.example.fig = k => pair(72, 46, 120, 120, 'RST', 'UVW', { a: '72°', b: '46°', s01: '5', s12: '8' }, { a: k >= 2 ? '72°' : '', b: k >= 2 ? '46°' : '', c: k >= 4 ? '62°' : '?', s01: k >= 1 ? '5' : '?', s12: k >= 1 ? '8' : '?' });
    T.ensemble.fig = pair(80, 55, 110, 110, 'KLM', 'PQR', { a: '80°', b: '55°', s01: '9', s12: '12' }, { s01: '?', c: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const d = nums(e); if (/°/.test(e)) return pair(d[0], d[1], 110, 110, 'ABC', 'DEF', { a: d[0] + '°', b: d[1] + '°' }, { a: '', b: '', c: '?' }); return pair(60, 50, 110, 110, 'ABC', 'DEF', { s01: n(d[0]) }, { s01: '?' }); }));
    T.life.fig = pair(90, 37, 110, 110, 'ABC', 'DEF', { s12: '25 cm' }, { s12: '?' }, { label: 'Deux équerres identiques' }); T.challenge.fig = pair(70, 45, 110, 110, 'ABC', 'DEF', { s02: '?' }, { s01: '10', s12: '15' });
  }
  if (t === 2) {
    T.keywords[0].fig = pair(60, 50, 80, 150, 'ABC', 'DEF'); T.keywords[1].fig = T.keywords[0].fig;
    T.target.fig = pair(60, 50, 90, 135, 'ABC', 'DEF', { s01: '6' }, { s01: '9' }, { label: 'k = 9 ÷ 6' });
    T.retiens[0].explore = { title: 'Change le rapport k', ar: 'غيّر النسبة k', inputs: [{ id: 'k', label: 'k', min: 0.5, max: 2, step: 0.25, value: 1.5 }],
      draw: v => pair(60, 50, 90, Math.min(160, 90 * v.k), 'ABC', 'DEF', { s01: '6', s12: '8' }, { s01: n(6 * v.k), s12: n(8 * v.k) }), say: v => `k = ${n(v.k)} : chaque côté est multiplié par ${n(v.k)}, les angles ne changent pas.` + (v.k < 1 ? ' C’est une réduction.' : v.k > 1 ? ' C’est un agrandissement.' : '') };
    T.retiens[1].fig = pair(65, 45, 90, 135, 'ABC', 'DEF', { a: '65°', b: '45°' }, { a: '65°', b: '45°' }, { label: 'Deux angles égaux suffisent' });
    T.example.fig = k => pair(60, 50, 135, 90, 'ABC', 'MNP', { s01: '6', s12: '9', s02: '7,5' }, { s01: '4', s12: k >= 2 ? '6' : '?', s02: k >= 3 ? '5' : '?' }); T.ensemble.fig = pair(60, 50, 90, 150, 'ABC', 'DEF', { s01: '4,5', s12: '6' }, { s01: '7,5', s12: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = nums(e); if (/k = /.test(e)) return pair(60, 50, 60, 150, 'ABC', 'DEF', { s02: '?' }, { s02: n(d[1]) }); return d.length >= 3 ? pair(60, 50, 80, 150, 'ABC', 'DEF', { s01: n(d[0]), s12: n(d[1]) }, { s01: n(d[2]), s12: '?' }) : pair(60, 50, 80, 150, 'ABC', 'DEF', { s01: n(d[0]) }, { s01: n(d[1]) }); }));
    T.life.fig = pair(90, 37, 60, 160, 'ABC', 'DEF', { s01: '12 cm' }, { s01: '3 m' }, { label: 'Maquette et vrai toit' }); T.challenge.fig = pair(60, 50, 90, 135, 'ABC', 'DEF', { s01: '6' }, { s01: '9' }, { label: 'Périmètre 20 → ?' });
  }
  if (t === 3) {
    const grid = k => { const u = 40 / 1, s0 = G.rect(20, 120, u, u, { fill: 'blue', op: 0.4, w: 2 }); let s = s0; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) s += G.rect(110 + i * u, 160 - (j + 1) * u + 0 * 0, u, u, { fill: 'heat', op: 0.35, w: 1.2 }); return G.svg(320, 170, s + G.text(40, 112, '1', { size: 12, bold: true }) + G.text(110 + k * u / 2, 160 - k * u - 6, `k = ${k} : ${k * k} fois l’aire`, { size: 13, bold: true }), { label: 'Les aires sont multipliées par k²' }); };
    T.keywords[2].fig = grid(2); T.keywords[3].fig = grid(3);
    T.target.fig = pair(60, 50, 90, 135, 'ABC', 'DEF', {}, {}, { label: 'k = 1,5 : périmètre × 1,5, aire × 2,25' });
    T.retiens[0].explore = { title: 'Change k', ar: 'غيّر k', inputs: [{ id: 'k', label: 'k', min: 1, max: 3, value: 2 }], draw: v => grid(v.k), say: v => `k = ${v.k} : longueurs × ${v.k}, périmètre × ${v.k}, aire × ${v.k * v.k}.` };
    T.retiens[1].fig = grid(2);
    T.example.fig = k => pair(60, 50, 90, 135, 'ABC', 'DEF', { s01: 'P = 18', s12: 'A = 14' }, { s01: k >= 1 ? 'P = 27' : '?', s12: k >= 3 ? 'A = 31,5' : '?' }); T.ensemble.fig = pair(60, 50, 80, 120, 'ABC', 'DEF', { s01: '5', s12: 'A = 20' }, { s01: '7,5', s12: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const k = (e.match(/k = (\d+)/) || [])[1]; return k ? grid(Math.min(+k, 4)) : pair(60, 50, 120, 60, 'ABC', 'DEF', { s01: n(nums(e)[0]) }, { s01: n(nums(e)[1]), s12: '?' }); }));
    T.life.fig = grid(3); T.challenge.fig = pair(60, 50, 60, 150, 'ABC', 'DEF', { s12: '12 cm²' }, { s12: '75 cm²' }, { label: 'k = ?' });
  }
}
