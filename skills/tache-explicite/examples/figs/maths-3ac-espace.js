/* figures · pyramides, cônes, agrandissement et section 3AC */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  /* pyramid on a square/rectangular base in cavalier view; cut = fraction of height from the apex for a parallel section */
  const pyr = (o = {}) => { const W = o.w || 130, D = o.d || 70, x0 = 160 - W / 2 - D * 0.25, y0 = 176, h = o.h || 140, dx = D * 0.5, dy = -D * 0.35;
    const A = [x0, y0], B = [x0 + W, y0], C = [x0 + W + dx, y0 + dy], Dd = [x0 + dx, y0 + dy], Ct = [x0 + W / 2 + dx / 2, y0 + dy / 2], S = [Ct[0], Ct[1] - h];
    let s = G.poly([A, B, C, Dd], { fill: 'blue', op: 0.18, c: 'none' }) + G.seg(A, B, { w: 2.2 }) + G.seg(B, C, { w: 2.2 }) + G.seg(C, Dd, { dash: 1, c: 'soft', w: 1.6 }) + G.seg(Dd, A, { dash: 1, c: 'soft', w: 1.6 });
    s += G.seg(S, A, { w: 2.2 }) + G.seg(S, B, { w: 2.2 }) + G.seg(S, C, { w: 2.2 }) + G.seg(S, Dd, { dash: 1, c: 'soft', w: 1.6 });
    if (o.cut) { const k = o.cut, P = [A, B, C, Dd].map(p => [S[0] + (p[0] - S[0]) * k, S[1] + (p[1] - S[1]) * k]); s += G.poly(P, { fill: 'heat', op: 0.5, w: 2, fx: 'appear' }) + (o.lk ? G.text(P[1][0] + 10, P[1][1], o.lk, { size: 13, bold: true, anchor: 'start' }) : ''); }
    if (o.lh !== null) s += G.seg(S, Ct, { c: 'ok', w: 2.4, dash: 1 }) + G.text(S[0] + 8, (S[1] + Ct[1]) / 2, o.lh ?? 'h', { size: 13, bold: true, anchor: 'start' });
    if (o.lb) s += G.text((A[0] + B[0]) / 2, y0 + 18, o.lb, { size: 13, bold: true }); if (o.ld) s += G.text((B[0] + C[0]) / 2 + 10, (B[1] + C[1]) / 2 + 10, o.ld, { size: 13, bold: true, anchor: 'start' });
    return G.svg(320, 200, s + (o.extra || ''), { label: o.label || 'Pyramide', small: o.small }); };
  const cone = (o = {}) => { const cx = 160, by = 172, rx = 80, top = [cx, 22]; let s = `<ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="16" fill="var(--blue)" fill-opacity=".2" stroke="var(--ink)" stroke-width="2.2"/>` + G.seg([cx - rx, by], top, { w: 2.4 }) + G.seg([cx + rx, by], top, { w: 2.4 }) + G.seg(top, [cx, by], { c: 'ok', w: 2, dash: 1 });
    if (o.cut) { const k = o.cut, y = top[1] + (by - top[1]) * k; s += `<ellipse cx="${cx}" cy="${y}" rx="${rx * k}" ry="${16 * k}" fill="var(--heat)" fill-opacity=".5" stroke="var(--ink)" stroke-width="2"/>` + (o.lk ? G.text(cx + rx * k + 10, y + 4, o.lk, { size: 13, bold: true, anchor: 'start' }) : ''); }
    return G.svg(320, 200, s + (o.extra || ''), { label: o.label || 'Cône coupé' }); };
  /* a k-fold enlargement shown with unit cubes */
  const scale = (k, o = {}) => { const u = 22, draw = (x0, m, col) => { let s = ''; for (let z = 0; z < m; z++) for (let j = m - 1; j >= 0; j--) for (let i = 0; i < m; i++) { const X = x0 + i * u + j * u * 0.45, Y = 176 - z * u - j * u * 0.45;
      s += G.poly([[X, Y], [X + u, Y], [X + u, Y - u], [X, Y - u]], { fill: col, op: 0.45, c: 'ink', w: 0.8 }) + G.poly([[X, Y - u], [X + u, Y - u], [X + u * 1.45, Y - u * 1.45], [X + u * 0.45, Y - u * 1.45]], { fill: 'glow', op: 0.5, c: 'ink', w: 0.8 }) + G.poly([[X + u, Y], [X + u * 1.45, Y - u * 0.45], [X + u * 1.45, Y - u * 1.45], [X + u, Y - u]], { fill: 'heat', op: 0.3, c: 'ink', w: 0.8 }); } return s; };
    return G.svg(320, 200, draw(20, 1, 'blue') + draw(110, k, 'heat') + G.text(40, 196, '1 cube', { size: 12, bold: true }) + G.text(200, 196, `k = ${k} : ${k ** 3} cubes`, { size: 13, bold: true }), { label: o.label || `Agrandissement de rapport ${k}` }); };
  if (t === 1) {
    T.keywords[0].fig = pyr({ small: 1, lh: null }); T.keywords[2].fig = pyr({ small: 1 }); T.keywords[3].fig = pyr({ small: 1, lh: null });
    T.target.fig = pyr({ lb: 'base', lh: 'h', label: 'V = aire de la base × h ÷ 3' });
    T.retiens[0].explore = { title: 'Change la hauteur', ar: 'غيّر الارتفاع', inputs: [{ id: 'h', label: 'h', min: 2, max: 12, value: 6, unit: 'cm' }],
      draw: v => pyr({ h: 10 + v.h * 11, lb: '5 cm', ld: '5 cm', lh: v.h + ' cm', extra: G.text(260, 20, 'V = ' + n(Math.round(25 * v.h / 3 * 100) / 100) + ' cm³', { size: 13, bold: true }) }), say: v => `V = 5 × 5 × ${v.h} ÷ 3 = ${n(Math.round(25 * v.h / 3 * 100) / 100)} cm³ : le tiers du pavé de même base.` };
    T.retiens[1].fig = pyr({ lh: 'hauteur ⊥ base', lb: 'base' });
    T.example.fig = k => pyr({ lb: '230 m', ld: '230 m', lh: '146 m', label: 'Khéops simplifiée', extra: k >= 3 ? G.text(250, 20, '≈ 2,6 millions de m³', { size: 12, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = pyr({ w: 150, d: 90, lb: '9 cm', ld: '6 cm', lh: '11 cm' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /carrée/.test(e) ? pyr({ lb: n(d[0]) + ' cm', ld: n(d[0]) + ' cm', lh: n(d[1]) + ' cm' }) : /×/.test(e) ? pyr({ w: 150, d: 80, lb: n(d[0]) + ' cm', ld: n(d[1]) + ' cm', lh: n(d[2]) + ' cm' }) : pyr({ lb: 'base ' + n(d[0]) + ' cm²', lh: n(d[1]) + ' cm' })));
    T.life.fig = pyr({ lb: '6 cm', ld: '6 cm', lh: '5 cm', label: 'Un presse-papier' }); T.challenge.fig = pyr({ lb: '?', ld: '?', lh: '9 cm', extra: G.text(250, 20, 'V = 192 cm³', { size: 13, bold: true }) });
  }
  if (t === 2) {
    T.keywords[0].fig = scale(2); T.keywords[3].fig = scale(2); T.keywords[4].fig = scale(3);
    T.target.fig = scale(2);
    T.retiens[0].explore = { title: 'Change le rapport k', ar: 'غيّر النسبة k', inputs: [{ id: 'k', label: 'k', min: 1, max: 4, value: 2 }], draw: v => scale(v.k),
      say: v => `k = ${v.k} : longueurs × ${v.k}, aires × ${v.k ** 2}, volumes × ${v.k ** 3}.`, goal: { text: 'Défi : un volume multiplié par 27.', test: v => v.k === 3 } };
    T.retiens[1].fig = K.chips([{ t: 'longueurs × k', c: 'blue' }, { t: 'aires × k²', c: 'heat' }, { t: 'volumes × k³', c: 'ok' }]);
    T.example.fig = k => K.chips([{ t: 'k = 0,1', c: 'blue' }, '→', { t: 'k³ = 0,001', c: 'heat' }, '→', { t: k >= 3 ? '6 000 × 0,001 = 6 L' : '6 000 × 0,001 = ?', c: 'ok' }]);
    T.ensemble.fig = scale(2, { label: 'Boîte agrandie, k = 2' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => { const k = d[0]; return Number.isInteger(k) && k <= 4 ? scale(k) : K.chips([{ t: 'k = ' + n(k), c: 'blue' }, '→', { t: (/aire/.test(e) ? 'k² = ' + n(k * k) : 'k³ = ' + n(Math.round(k ** 3 * 1000) / 1000)), c: 'heat' }]); }));
    T.life.fig = K.chips([{ t: '200 mL', c: 'blue' }, '×', { t: '0,5³ = 0,125', c: 'heat' }, '=', { t: '?', c: 'glow' }]);
  }
  if (t === 3) {
    T.keywords[0].fig = pyr({ cut: 0.45, small: 1, lh: null }); T.keywords[2].fig = pyr({ cut: 0.45, small: 1, lh: null }); T.keywords[3].fig = pyr({ cut: 0.45, small: 1, lh: null });
    T.target.fig = cone({ cut: 1 / 3, lk: 'k = 5 ÷ 15', extra: G.text(170, 50, '5 cm', { size: 12, bold: true, anchor: 'start' }) + G.text(40, 110, '15 cm', { size: 12, bold: true, anchor: 'start' }) });
    T.retiens[0].explore = { title: 'Déplace le plan de coupe', ar: 'حرّك مستوى القطع', inputs: [{ id: 'k', label: 'k', min: 0.1, max: 0.9, step: 0.1, value: 0.5 }],
      draw: v => pyr({ cut: v.k, lk: 'k = ' + n(v.k), lh: null }), say: v => `k = ${n(v.k)} : petite pyramide = ${n(Math.round(v.k ** 3 * 1000) / 1000)} × V ; tronc = ${n(Math.round((1 - v.k ** 3) * 1000) / 1000)} × V.` };
    T.retiens[1].fig = pyr({ cut: 0.5, lk: 'k = 1/2 : V′ = V/8', lh: null });
    T.example.fig = k => cone({ cut: 1 / 3, lk: k >= 1 ? 'k = 1/3' : 'k = ?', extra: k >= 3 ? G.text(160, 198, 'tronc ≈ 577,78 cm³', { size: 13, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = pyr({ cut: 0.5, lk: 'k = 8 ÷ 16', lh: null });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => { const k = /Rapport k = /.test(e) ? d[0] : /de la base/.test(e) ? 1 - d[1] / d[0] : d[1] / d[0]; return pyr({ cut: Math.min(0.9, Math.max(0.15, k)), lk: i === 0 ? 'k = ?' : 'k = ' + n(Math.round(k * 100) / 100), lh: null }); }));
    T.life.fig = cone({ cut: 1 / 3, lk: '10 ÷ 30', label: 'Un abat-jour' }); T.challenge.fig = pyr({ cut: 0.2, lk: 'k = ?', lh: null, extra: G.text(250, 20, '8 cm³ sur 1 000', { size: 12, bold: true }) });
  }
}
