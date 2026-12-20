/* figures · solides 2AC: prism, box, net, cone */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  const cm = x => n(x) + ' cm';
  const prism = (base, o = {}) => { const d = [150, -50]; const pts = base === 'tri' ? [[30, 170], [100, 170], [65, 110]] : base === 'rt' ? [[30, 170], [100, 170], [30, 110]] : [[30, 170], [110, 170], [110, 120], [30, 120]]; let s = '';
    const back = pts.map(p => [p[0] + d[0], p[1] + d[1]]); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; s += G.poly([p, q, back[(i + 1) % pts.length], back[i]], { fill: 'blue', op: 0.12, c: 'ink', w: 1.4 }); });
    s += G.poly(back, { fill: 'heat', op: 0.25, w: 2 }) + G.poly(pts, { fill: 'heat', op: 0.45, w: 2.2 }) + G.seg(pts[1], back[1], { c: 'ok', w: 3 }) + G.text((pts[1][0] + back[1][0]) / 2 + 8, (pts[1][1] + back[1][1]) / 2 + 18, o.lh || 'h', { size: 14, bold: true, anchor: 'start' });
    if (o.lb) s += G.text(65, 192, o.lb, { size: 13, bold: true }); return G.svg(320, 200, s + (o.extra || ''), { label: o.label || 'Prisme droit' }); };
  /* the lateral faces of a prism unfolded into one rectangle P × h, with the two bases */
  const net = (sides, h, o = {}) => { const tot = sides.reduce((a, b) => a + b, 0), u = 280 / tot, hh = Math.min(110, h * u), y = 40; let s = '', x = 20;
    sides.forEach((a, i) => { s += G.rect(x, y, a * u, hh, { fill: i % 2 ? 'heat' : 'blue', op: 0.3, w: 1.6 }) + G.text(x + a * u / 2, y - 6, n(a), { size: 12, bold: true }); x += a * u; });
    if (o.bases) s += G.rect(20, y - 4 - sides[1] * u, sides[0] * u, sides[1] * u, { fill: 'ok', op: 0.3, w: 1.4, dash: 1 }).replace(/y="[^"]*"/, `y="${y + hh}"`) ;
    s += G.text(14, y + hh / 2 + 5, n(h), { size: 12, bold: true, anchor: 'end' }).replace(/x="14"/, 'x="16"') + G.text(160, y + hh + 22, o.lab || 'périmètre × hauteur', { size: 13, bold: true });
    return G.svg(320, y + hh + 30, s, { label: o.label || 'Faces latérales dépliées' }); };
  const cone = (lr, lh, o = {}) => { const cx = 160, by = 170, rx = Math.min(90, 60 * (o.k || 1)), top = [cx, 30]; let s = `<ellipse cx="${cx}" cy="${by}" rx="${rx}" ry="16" fill="var(--blue)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2.2"/>`;
    s += G.seg([cx - rx, by], top, { w: 2.4 }) + G.seg([cx + rx, by], top, { w: 2.4, c: o.g ? 'heat' : 'ink' }) + G.seg(top, [cx, by], { c: 'ok', w: 2.4, dash: 1 }) + G.seg([cx, by], [cx + rx, by], { c: 'heat', w: 2.6 }) + G.right([cx, by], [cx + rx, by], top, 9);
    s += (lr ? G.text(cx + rx / 2, by + 30, lr, { size: 13, bold: true }) : '') + (lh ? G.text(cx - 8, 110, lh, { size: 13, bold: true, anchor: 'end' }) : '') + (o.g ? G.text(cx + rx / 2 + 14, 96, o.g, { size: 13, bold: true, anchor: 'start' }) : '');
    return G.svg(320, 210, s + (o.extra || ''), { label: o.label || 'Cône de révolution' }); };
  if (t === 1) {
    T.keywords[0].fig = prism('tri'); T.keywords[1].fig = prism('tri', { lb: 'base' }); T.keywords[4].fig = K.box(5, 3, 2, { small: 1 });
    T.target.fig = prism('tri', { lb: 'aire de la base', lh: 'h', label: 'V = aire de la base × h' });
    T.retiens[0].explore = { title: 'Allonge le prisme', ar: 'أطِل الموشور', inputs: [{ id: 'h', label: 'h', min: 2, max: 12, value: 5, unit: 'cm' }],
      draw: v => prism('rt', { lb: 'base 6 cm²', lh: v.h + ' cm', extra: G.text(220, 192, 'V = ' + 6 * v.h + ' cm³', { size: 14, bold: true }) }), say: v => `V = 6 × ${v.h} = ${6 * v.h} cm³ : la hauteur double, le volume double.` };
    T.retiens[1].fig = K.box(10, 10, 10, { ll: '1 dm', lw: '1 dm', lh: '1 dm', label: '1 dm³ = 1 L' });
    T.example.fig = k => prism('tri', { lb: '2,4 m × 1,5 m', lh: '3 m', label: 'Une tente', extra: k >= 3 ? G.text(220, 192, '5,4 m³', { size: 14, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = K.box(60, 30, 40, { ll: '60 cm', lw: '30 cm', lh: '40 cm', label: 'Un aquarium' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /Pavé/.test(e) ? K.box(d[0], d[1], d[2], { ll: cm(d[0]), lw: cm(d[1]), lh: cm(d[2]) }) : /triangle/.test(e) ? prism('tri', { lb: `b = ${n(d[0])}, h = ${n(d[1])}`, lh: cm(d[2]) }) : prism('rect', { lb: `${n(d[0])} cm²`, lh: cm(d[1]) })));
    T.life.fig = K.box(9, 6, 20, { ll: '9 cm', lw: '6 cm', lh: '20 cm', label: 'Une brique de lait' }); T.challenge.fig = prism('rect', { lb: '24 cm²', lh: '?' });
  }
  if (t === 2) {
    T.keywords[1].fig = net([8, 5, 8, 5], 12); T.keywords[2].fig = net([8, 5, 8, 5], 12);
    T.target.fig = net([8, 5, 8, 5], 12, { lab: '26 × 12 = 312 cm²' });
    T.retiens[0].explore = { title: 'Change la hauteur', ar: 'غيّر الارتفاع', inputs: [{ id: 'h', label: 'h', min: 2, max: 14, value: 6, unit: 'cm' }],
      draw: v => net([8, 5, 8, 5], v.h, { lab: `26 × ${v.h} = ${26 * v.h} cm²` }), say: v => `Aire latérale = 26 × ${v.h} = ${26 * v.h} cm² ; aire totale = ${26 * v.h} + 2 × 40 = ${26 * v.h + 80} cm².` };
    T.retiens[1].fig = net([5, 12, 13], 20, { lab: '30 × 20 = 600 cm²' });
    T.example.fig = k => k < 1 ? K.box(8, 5, 12, { ll: '8 cm', lw: '5 cm', lh: '12 cm' }) : net([8, 5, 8, 5], 12, { lab: k >= 3 ? '312 + 2 × 40 = 392 cm²' : '26 × 12 = 312 cm²' });
    T.ensemble.fig = net([5, 12, 13], 20, { lab: '? × 20' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /Périmètre/.test(e) ? net([d[0]], d[1], { lab: `${n(d[0])} × ${n(d[1])} = ?` }) : net([d[0], d[1], d[0], d[1]], d[2], { lab: '?' })));
    T.life.fig = net([5, 4, 5, 4], 2.5, { lab: '18 m × 2,5 m = ?', label: 'Les 4 murs dépliés' }); T.challenge.fig = K.box(5, 5, 5, { ll: '?', label: 'Cube : 6 faces' });
  }
  if (t === 3) {
    T.keywords[0].fig = cone('r', 'h'); T.keywords[3].fig = cone('', '', { g: 'génératrice' });
    T.target.fig = cone('r', 'h', { label: 'V = π × r² × h ÷ 3' });
    T.retiens[0].explore = { title: 'Cône et cylindre', ar: 'المخروط والأسطوانة', inputs: [{ id: 'k', label: 'cônes versés', min: 1, max: 3, value: 1 }],
      draw: v => G.svg(320, 210, `<ellipse cx="160" cy="170" rx="70" ry="16" fill="var(--blue)" fill-opacity=".2" stroke="var(--ink)" stroke-width="2"/>` + G.line(90, 40, 90, 170, { w: 2 }) + G.line(230, 40, 230, 170, { w: 2 }) +
        `<ellipse cx="160" cy="40" rx="70" ry="16" fill="none" stroke="var(--ink)" stroke-width="2"/>` + G.rect(90, 170 - 130 * v.k / 3, 140, 130 * v.k / 3, { fill: 'heat', op: 0.4, c: 'none' }) + G.text(160, 200, v.k + ' cône' + (v.k > 1 ? 's' : '') + ' : ' + v.k + '/3 du cylindre', { size: 13, bold: true }), { label: 'Trois cônes remplissent un cylindre' }),
      say: v => v.k === 3 ? 'Trois cônes remplissent le cylindre : V(cône) = V(cylindre) ÷ 3.' : `${v.k} cône${v.k > 1 ? 's' : ''} : ${v.k}/3 du cylindre.`, goal: { text: 'Défi : remplis le cylindre.', test: v => v.k === 3 } };
    T.retiens[1].fig = cone('r = 3', 'h = 4', { g: 'g = 5' });
    T.example.fig = k => cone(k >= 1 ? 'r = 3 cm' : 'D = 6 cm', '12 cm', { g: '12,4 cm', extra: k >= 4 ? G.text(160, 16, 'V ≈ 113,04 cm³', { size: 14, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = cone('r = 6 cm', 'h = 5 cm', { k: 1.4 });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /Cône/.test(e) ? cone((/diamètre/.test(e) ? 'D = ' : 'r = ') + cm(d[0]), cm(d[1]), { k: Math.min(1.5, Math.max(0.4, 3 * d[0] / d[1])) }) : cone('base ' + n(d[0]) + ' cm²', cm(d[1]))));
    T.life.fig = cone('2 m', '1,5 m', { k: 1.5, label: 'Un tas de sable' }); T.challenge.fig = cone('5 cm', '?', { extra: G.text(160, 16, 'V = 314 cm³', { size: 13, bold: true }) });
  }
}
