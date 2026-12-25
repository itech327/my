  /* graduated cylinder with water and an object */
  const cyl = (v0, v1, o = {}) => { const Y = v => 160 - Math.min(140, v * 1.1);
    return G.svg(320, 190, G.rect(130, 20, 60, 142, { rx: 4, w: 2.4 }) + G.rect(132, Y(v1), 56, 160 - Y(v1), { fill: 'glow', op: 0.45, c: 'none' }) +
      [20, 40, 60, 80, 100, 120].map(v => G.line(130, Y(v), 142, Y(v), { c: 'soft' })).join('') + (o.obj !== false ? G.rect(148, 130, 24, 22, { rx: 3, fill: 'heat', op: 0.6, c: 'heat' }) : '') +
      G.text(112, Y(v0) + 4, o.a ?? `${n(v0)} mL`, { size: 12, anchor: 'end', c: 'soft' }) + G.line(116, Y(v0), 130, Y(v0), { c: 'soft', dash: 1 }) +
      G.text(210, Y(v1) + 4, o.b ?? `${n(v1)} mL`, { size: 13, bold: true, anchor: 'start' }) + (o.t ? G.text(160, 184, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: o.label || 'Éprouvette graduée : l’eau monte' }); };
  /* balance */
  const bal = (m, o = {}) => G.svg(320, 160, G.rect(60, 100, 200, 40, { rx: 8, w: 2.4, fill: 'card' }) + G.rect(72, 108, 176, 24, { rx: 4, c: 'blue', w: 1.6 }) + G.text(160, 126, m, { size: 14, bold: true, fx: pulse(m) }) +
    G.line(100, 96, 220, 96, { w: 3 }) + (o.obj ?? G.rect(140, 70, 40, 26, { rx: 4, fill: 'heat', op: 0.55, c: 'heat' })) + (o.t ? G.text(160, 30, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: o.label || 'Une balance' });
  /* a big formula or equation */
  const eq = (s, o = {}) => G.svg(320, 120, G.text(160, 66, s, { size: o.size || 20, bold: true }) + (o.t ? G.text(160, 104, o.t, { size: 13, c: 'soft', fx: pulse(o.t) }) : ''), { label: o.label || 'Écriture chimique' });
  /* molecules as balls: list of [element, count] */
  const balls = (parts, o = {}) => { let x = 40, s = ''; const col = { O: 'heat', H: 'card', C: 'ink', Fe: 'soft', Al: 'blue', Cu: 'heat' };
    parts.forEach(([e, k]) => { for (let i = 0; i < k; i++) { s += G.circle(x, 70, 13, { fill: col[e] || 'glow', op: 0.6, c: 'ink', w: 1.4 }) + G.text(x, 75, e, { size: 11, bold: true }); x += 30; } x += 10; });
    return G.svg(Math.max(320, x + 10), 130, s + (o.t ? G.text(Math.max(320, x + 10) / 2, 118, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: o.label || 'Les atomes' }); };
  /* pH scale with markers */
  const scale = (marks, o = {}) => { const X = p => 20 + p * 20;
    let s = ''; for (let p = 0; p < 14; p++) s += G.rect(X(p), 60, 20, 24, { fill: p < 7 ? 'heat' : p === 7 ? 'card' : 'blue', op: 0.25 + Math.abs(p - 7) / 14, c: 'none' });
    s += G.text(X(0), 100, '0', { size: 11 }) + G.text(X(7) + 10, 100, '7', { size: 11 }) + G.text(X(14), 100, '14', { size: 11 }) + G.text(80, 50, 'acide', { size: 12, c: 'soft' }) + G.text(240, 50, 'basique', { size: 12, c: 'soft' });
    marks.forEach(([p, l], i) => { s += G.line(X(p), 86, X(p), 108 + (i % 2) * 18, { c: 'ink', w: 1.6 }) + G.text(X(p), 120 + (i % 2) * 18, l, { size: 11, bold: true }); });
    return G.svg(320, 150, s + (o.t ? G.text(160, 24, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: o.label || 'Échelle de pH' }); };
  /* beaker with a label */
  const beaker = (lab, o = {}) => G.svg(320, 170, G.poly([[110, 30], [110, 150], [210, 150], [210, 30]], { open: 1, w: 2.4 }) + G.rect(112, 150 - (o.h ?? 70), 96, (o.h ?? 70), { fill: o.c || 'glow', op: 0.45, c: 'none' }) +
    (o.bub ? [0, 1, 2, 3, 4].map(i => G.circle(140 + i * 10, 120 - i * 12, 3, { c: 'ink', w: 1, fx: 'drift' })).join('') : '') + (o.obj ? G.rect(150, 130, 22, 18, { fill: 'soft', op: 0.8, c: 'ink' }) : '') +
    G.text(160, 166, lab, { size: 13, bold: true, fx: pulse(lab) }) + (o.t ? G.text(160, 20, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: o.label || 'Un bécher' });
