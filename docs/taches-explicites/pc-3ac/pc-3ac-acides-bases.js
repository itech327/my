{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text)); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;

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
  if (t === 1) {
    T.keywords[0].fig = scale([]); T.keywords[1].fig = scale([[2, 'citron'], [3, 'vinaigre']]); T.keywords[2].fig = scale([[7, 'eau']]);
    T.keywords[3].fig = scale([[10, 'savon'], [12, 'javel']]); T.keywords[4].fig = beaker('papier pH', { c: 'heat' });
    T.target.fig = scale([[2, 'citron'], [7, 'eau'], [12, 'javel']], { t: 'comparer à 7' });
    T.retiens[0].explore = { title: 'Déplace le pH', ar: 'حرّك pH', inputs: [{ id: 'p', label: 'pH', min: 0, max: 14, step: 0.5, value: 3 }],
      draw: v => scale([[v.p, n(v.p)]], { t: v.p < 7 ? 'acide' : v.p > 7 ? 'basique' : 'neutre' }), say: v => `pH = ${n(v.p)} : solution ${v.p < 7 ? 'acide' : v.p > 7 ? 'basique' : 'neutre'}.`,
      goal: { text: 'Défi : place le pH d’une solution neutre.', test: v => v.p === 7 } };
    T.retiens[1].fig = scale([[2, '2'], [4, '4'], [9, '9'], [12, '12']]);
    T.example.fig = k => scale([[2.4, 'citron'], [3, 'vinaigre'], [7, 'eau'], [12, 'javel']], { t: k >= 2 ? 'citron · vinaigre · eau · javel' : 'ranger ?' });
    T.ensemble.fig = scale([[2, 'A'], [7, 'B'], [9, 'C'], [13, 'D']]);
    T.practice.levels.forEach(L => wrap(L, d => scale(d.slice(0, 5).map(p => [p, n(p)]), { t: '?' })));
    T.life.fig = scale([[2, 'citron'], [4.5, 'lben'], [7.5, 'robinet'], [8.5, 'bicarbonate'], [12, 'javel']]);
    T.challenge.fig = scale([[1.5, ''], [3, ''], [6.8, ''], [7, '7'], [8.2, ''], [11, ''], [13.5, '']], { t: 'neutres ?' });
  }
  if (t === 2) {
    T.keywords[0].fig = beaker('+ eau', { h: 100 }); T.keywords[1].fig = beaker('10 mL → 100 mL', { h: 100 }); T.keywords[2].fig = scale([[2, 'avant'], [4, 'après']], { t: 'vers 7' });
    T.keywords[4].fig = beaker('acide → dans l’eau', { h: 90 }); T.keywords[5].fig = beaker('gants · lunettes', { c: 'heat', h: 50 });
    T.target.fig = beaker('V final = facteur × V₀', { h: 100 });
    T.retiens[0].explore = { title: 'Dilue un acide', ar: 'خفّف حمضا', inputs: [{ id: 'k', label: 'dilution', min: 0, max: 5, step: 1, value: 0, unit: 'fois ×10' }],
      draw: v => scale([[Math.min(6.9, 2 + v.k), n(Math.min(6.9, 2 + v.k))]], { t: v.k ? `dilué ${10 ** v.k} fois` : 'acide de départ' }), say: v => `pH ≈ ${n(Math.min(6.9, 2 + v.k))} : toujours acide, de plus en plus près de 7.`,
      goal: { text: 'Défi : peux-tu dépasser 7 ?', test: v => v.k === 5 } };
    T.retiens[1].fig = beaker('20 mL + 180 mL', { h: 100 });
    T.example.fig = k => beaker(k >= 1 ? '25 mL + 225 mL' : '25 mL → 250 mL ?', { h: k >= 1 ? 100 : 20, t: k >= 2 ? 'pH : 2 → vers 7' : '' });
    T.ensemble.fig = beaker('40 mL → 400 mL', { h: 100, c: 'blue' });
    T.practice.levels.forEach((L, i) => wrap(L, d => beaker(i === 2 ? `${d[1]} mL + ${d[0]} mL d’eau` : `${d[1]} mL × ${d[0]}`, { h: 80, t: i === 0 ? 'V final ?' : i === 1 ? 'eau ?' : 'facteur ?' })));
    T.life.fig = beaker('seau de 5 L, dilué 20 fois', { h: 110, t: 'javel ?' });
    T.challenge.fig = beaker('10 mL → ×10 → ×10', { h: 110, t: 'V final ?' });
  }
  if (t === 3) {
    const ions = (h, oh, o = {}) => G.svg(320, 160, Array.from({ length: h }, (_, i) => G.text(40 + (i % 6) * 22, 50 + Math.floor(i / 6) * 26, 'H⁺', { size: 13, bold: true, c: 'heat-text' })).join('') +
      Array.from({ length: oh }, (_, i) => G.text(190 + (i % 5) * 26, 50 + Math.floor(i / 5) * 26, 'OH⁻', { size: 12, bold: true })).join('') + (o.t ? G.text(160, 150, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: 'Ions H⁺ et OH⁻' });
    T.keywords[0].fig = ions(8, 2, { t: 'acide' }); T.keywords[1].fig = ions(2, 8, { t: 'basique' }); T.keywords[2].fig = ions(5, 5, { t: 'neutre' });
    T.keywords[3].fig = beaker('gants · lunettes', { c: 'heat', h: 50 }); T.keywords[4].fig = beaker('V ÷ facteur + eau', { h: 100 }); T.keywords[5].fig = beaker('javel + acide : NON', { c: 'heat', h: 60 });
    T.target.fig = ions(6, 3, { t: 'plus de H⁺ : acide' });
    T.retiens[0].fig = ions(8, 2, { t: 'acide : H⁺ majoritaires' }); T.retiens[1].fig = beaker('50 mL + 950 mL', { h: 110 });
    T.example.fig = k => beaker(k >= 2 ? '50 mL + 1 950 mL' : k >= 1 ? '2 000 mL ÷ 40 ?' : '2 L ?', { h: 110 });
    T.ensemble.fig = beaker('3 L, dilué 30 fois', { h: 110, c: 'blue' });
    T.practice.levels.forEach((L, i) => wrap(L, d => beaker(`${d[0]} ${i === 2 ? 'L' : 'mL'} · ÷ ${d[1]}`, { h: 90, t: i === 1 ? 'eau ?' : 'produit ?' })));
    T.life.fig = beaker('10 L, dilué 50 fois', { h: 110, t: 'savon ?' });
    T.challenge.fig = beaker('250 mL × 40', { h: 40, t: 'combien de litres ?' });
  }
}
