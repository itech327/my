/* figures · shared drawing for the angle tasks (G comes from the FIG block) */
const AF = {
  /* triangle body: angles a at P0 and b at P1 on a horizontal base; o.right = index of a right angle, o.iso = equal-side ticks to P2 */
  body(a, b, o = {}) {
    const W = o.w || 320, A = [o.ax ?? 40, o.by ?? 160], B = [W - (o.bx ?? 40), o.by ?? 160], top = o.top ?? 24;
    let C = G.apex(A, B, a, b), Bs = B;
    if (C[1] < top) { const s = (A[1] - top) / (A[1] - C[1]); Bs = [A[0] + (B[0] - A[0]) * s, B[1]]; C = [A[0] + (C[0] - A[0]) * s, A[1] - (A[1] - C[1]) * s]; }
    const dx = ((A[0] + (W - (o.bx ?? 40))) - (Math.min(A[0], C[0]) + Math.max(Bs[0], C[0]))) / 2;   // centre the drawing
    const P = [A, Bs, C].map(p => [p[0] + dx, p[1]]), n = o.names || ['A', 'B', 'C'];
    const lab = [('la' in o) ? o.la : a + '°', ('lb' in o) ? o.lb : b + '°', ('lc' in o) ? o.lc : '?'], fill = [o.fa || 'blue', o.fb || 'heat', o.fc || 'glow'];
    let s = (o.under || '') + G.poly(P, { fill: 'card', c: 'ink', w: 2.2, fx: o.draw ? 'draw' : null });
    for (let i = 0; i < 3; i++) {
      const V = P[i], X = P[(i + 1) % 3], Y = P[(i + 2) % 3];
      if (o.right === i) s += G.right(V, X, Y, 13) + (lab[i] && lab[i] !== '90°' ? '' : '');
      else if (lab[i] !== null) s += G.angle(V, X, Y, { label: lab[i] || null, fill: fill[i], r: i === 2 ? 20 : 26, fx: lab[i] === '?' ? 'pulse' : (o.fx && o.fx[i]) || null });
    }
    if (o.iso) [[P[0], P[2]], [P[1], P[2]]].forEach(([U, V]) => { const m = [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2], d = Math.atan2(V[1] - U[1], V[0] - U[0]) + Math.PI / 2;
      s += G.line(m[0] - 6 * Math.cos(d), m[1] - 6 * Math.sin(d), m[0] + 6 * Math.cos(d), m[1] + 6 * Math.sin(d), { w: 2.2 }); });
    if (o.equi) [[P[0], P[1]]].forEach(([U, V]) => { const m = [(U[0] + V[0]) / 2, (U[1] + V[1]) / 2]; s += G.line(m[0], m[1] - 6, m[0], m[1] + 6, { w: 2.2 }); });
    s += G.label([P[0][0] - 14, P[0][1] + 6], n[0]) + G.label([P[1][0] + 14, P[1][1] + 6], n[1]) + G.label([P[2][0], P[2][1] - 9], n[2]);
    return s + (o.over || '');
  },
  /* two angles that leave no room for a third: the sides never meet */
  open(a, b, o = {}) { const W = 320, A = [50, 160], B = [270, 160], ea = G.at(A[0], A[1], a, 150), eb = G.at(B[0], B[1], 180 - b, 150);
    return G.svg(W, 190, G.line(30, 160, 290, 160, { w: 2.2 }) + G.seg(A, ea, { dash: 1 }) + G.seg(B, eb, { dash: 1 }) + G.angle(A, B, ea, { label: a + '°' }) + G.angle(B, eb, A, { label: b + '°', fill: 'heat' }) +
      G.text(W / 2, 30, 'Les côtés ne se rejoignent pas', { c: 'heat-text', size: 14, bold: true, fx: 'blink' }), { label: o.label || `Angles de ${a}° et ${b}° : pas de triangle` }); },
  tri(a, b, o = {}) { if (a + b >= 180) return AF.open(a, b, o); return G.svg(o.w || 320, o.h || 190, AF.body(a, b, o), { label: o.label || `Triangle avec des angles de ${a}° et ${b}°`, small: o.small }); },
  /* the three angles of a triangle put side by side on a straight line */
  strip(a, b, c, cx, cy, r) { return G.line(cx - r - 18, cy, cx + r + 18, cy, { c: 'soft' }) +
    G.arc(cx, cy, r, 0, a, { fill: 'blue', op: 0.5 }) + G.arc(cx, cy, r, a, a + b, { fill: 'heat', op: 0.5 }) + G.arc(cx, cy, r, a + b, 180, { fill: 'glow', op: 0.55 }); },
  /* a sector at O from a1 to a2 (degrees) with a label on its bisector */
  sec(O, a1, a2, r, fill, label, o = {}) { const m = (a1 + a2) / 2, L = G.at(O[0], O[1], m, r + (o.lr || 18));
    return `<g${label === '?' ? ' class="fx-pulse"' : ''}>${G.arc(O[0], O[1], r, a1, a2, { fill, op: 0.38 })}${G.arc(O[0], O[1], r, a1, a2, { open: 1, c: fill === 'glow' ? 'heat' : fill, w: 2 })}</g>` +
      (label ? G.text(L[0], L[1] + 5, label, { size: o.size || 14, bold: true }) : ''); },
  ray(O, a, len, o = {}) { const E = G.at(O[0], O[1], a, len); return G.seg(O, E, { w: 2.4, ...o }); },
  /* a ray at angle a on a straight line: two adjacent supplementary angles */
  adj(a, o = {}) { const O = [160, 140], R = 120; return G.svg(320, o.h || 160, G.line(30, 140, 290, 140, { w: 2.4 }) + AF.ray(O, a, R) +
    AF.sec(O, 0, a, o.r1 || 34, 'blue', o.l1 ?? a + '°') + AF.sec(O, a, 180, o.r2 || 28, 'heat', o.l2 ?? (180 - a) + '°') + G.dot(O) + (o.over || ''), { label: o.label || 'Deux angles adjacents sur une droite', small: o.small }); },
  /* a right angle split by a ray at angle a: two complementary angles */
  compl(a, o = {}) { const O = [110, 150], R = 125; return G.svg(320, 170, AF.ray(O, 0, 190) + AF.ray(O, 90, 135) + AF.ray(O, a, R, { c: 'ink' }) + G.right(O, [200, 150], [110, 60], 12) +
    AF.sec(O, 0, a, 44, 'blue', o.l1 ?? a + '°') + AF.sec(O, a, 90, 34, 'heat', o.l2 ?? (90 - a) + '°') + (o.over || ''), { label: o.label || 'Deux angles complémentaires', small: o.small }); },
  /* two crossing lines: the four angles a, 180 − a, a, 180 − a */
  cross(a, L = [], o = {}) { const O = [160, 95], R = 120, d = a; const lab = (i, v) => L[i] === undefined ? v + '°' : L[i];
    return G.svg(320, 190, AF.ray(O, 0, R) + AF.ray(O, 180, R) + AF.ray(O, d, 92) + AF.ray(O, 180 + d, 92) +
      AF.sec(O, 0, d, 30, 'blue', lab(0, a)) + AF.sec(O, d, 180, 24, 'heat', lab(1, 180 - a)) + AF.sec(O, 180, 180 + d, 30, 'blue', lab(2, a)) + AF.sec(O, 180 + d, 360, 24, 'heat', lab(3, 180 - a)) +
      G.dot(O) + G.label([O[0] + 2, O[1] + 26], 'O', { size: 13 }), { label: o.label || 'Deux droites sécantes en O', small: o.small }); },
  degs: t => (String(t).match(/\d+(?:[.,]\d+)?(?=\s*°)/g) || []).map(x => +x.replace(',', '.')),
  n: v => String(v).replace('.', ',') + '°',
};
