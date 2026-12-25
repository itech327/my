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
    const four = (o = {}) => G.svg(320, 170, [['fer', 1], ['zinc', 1], ['alu', 1], ['cuivre', 0]].map(([m, r], i) => G.poly([[20 + i * 76, 40], [20 + i * 76, 130], [80 + i * 76, 130], [80 + i * 76, 40]], { open: 1, w: 2 }) + G.rect(22 + i * 76, 80, 56, 50, { fill: 'glow', op: 0.4, c: 'none' }) +
      G.rect(40 + i * 76, 112, 20, 14, { fill: 'soft', op: 0.8, c: 'ink' }) + (r ? [0, 1, 2].map(j => G.circle(46 + i * 76 + j * 6, 100 - j * 10, 3, { c: 'ink', w: 1, fx: 'drift' })).join('') : '') + G.text(50 + i * 76, 150, m, { size: 12, bold: true })).join('') +
      (o.t ? G.text(160, 24, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: 'Quatre métaux dans l’acide chlorhydrique' });
    T.keywords[0].fig = beaker('H⁺ + Cl⁻', { c: 'heat' }); T.keywords[1].fig = beaker('bulles', { bub: 1, obj: 1 }); T.keywords[2].fig = beaker('flamme : détonation', { bub: 1, obj: 1 });
    T.keywords[3].fig = four(); T.keywords[4].fig = four({ t: 'cuivre : rien' }); T.keywords[5].fig = bal('2,0 g → 1,4 g');
    T.target.fig = four({ t: 'qui réagit ?' });
    T.retiens[0].fig = four({ t: 'Fe, Zn, Al : bulles · Cu : rien' }); T.retiens[1].fig = bal('1,4 g', { t: 'avant 2,0 g : 0,6 g consommés' });
    T.example.fig = k => bal(k >= 1 ? '4,2 g' : '5,6 g', { t: k >= 2 ? '1,4 g · 25 %' : k >= 1 ? 'consommé ?' : 'plaque de fer' });
    T.ensemble.fig = bal('5,2 g', { t: 'avant 6,5 g' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? bal(`${n(d[1])} g`, { t: `avant ${n(d[0])} g · consommé ?` }) : i === 1 ? bal(`${n(d[1])} g sur ${d[0]} g`, { t: '% ?' }) : bal(`${d[0]} g`, { t: `${d[1]} % réagissent · reste ?` })));
    T.life.fig = bal('900 g', { t: '− 4 %' });
    T.challenge.fig = bal('2,8 g', { t: '75 % réagissent' });
  }
  if (t === 2) {
    const tubes = (o = {}) => G.svg(320, 170, [['Fe²⁺', '#4f9a5c', 'vert'], ['Fe³⁺', '#b0612a', 'rouille'], ['Cu²⁺', '#3a7fc2', 'bleu'], ['Zn²⁺', '#ece9f2', 'blanc']].map(([ion, c, l], i) => G.rect(34 + i * 72, 30, 40, 100, { rx: 18, w: 2 }) +
      G.rect(36 + i * 72, 90, 36, 38, { rx: 14, fill: c, op: 0.8, c: 'soft', w: 1 }) + G.text(54 + i * 72, 150, ion, { size: 13, bold: true }) + G.text(54 + i * 72, 166, l, { size: 11, c: 'soft' })).join('') +
      (o.t ? G.text(160, 20, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: 'Tests à la soude' });
    T.keywords.forEach(k => k.fig = tubes()); T.keywords[0].fig = eq('Fe²⁺   Cl⁻'); T.keywords[1].fig = eq('Zn²⁺', { t: 'positif' }); T.keywords[2].fig = eq('Cl⁻   OH⁻', { t: 'négatifs' });
    T.target.fig = tubes({ t: 'couleur → ion' });
    T.retiens[0].fig = tubes(); T.retiens[1].fig = eq('2 Al³⁺', { t: '2 × 3 = 6 charges +' });
    T.example.fig = k => k >= 1 ? eq('2 Fe²⁺', { t: k >= 2 ? '4 charges +' : 'charges ?' }) : tubes({ t: 'vert : ?' });
    T.ensemble.fig = eq('2 Al³⁺ + 6 Cl⁻', { t: 'charge totale ?' });
    T.practice.levels.forEach(L => wrap(L, () => eq('?', { t: 'coefficient × charge' })));
    T.life.fig = tubes({ t: 'précipité bleu' });
    T.challenge.fig = eq('4 Fe³⁺ + ? Cl⁻', { t: 'neutralité' });
  }
  if (t === 3) {
    T.keywords[0].fig = eq('Fe + 2 H⁺'); T.keywords[1].fig = eq('Fe²⁺ + H₂'); T.keywords[2].fig = eq('Cl⁻', { t: 'ne réagit pas' });
    T.keywords[3].fig = eq('Fe + 2 H⁺ → Fe²⁺ + H₂', { size: 17, t: '1 Fe, 2 H de chaque côté' }); T.keywords[4].fig = eq('+2 = +2'); T.keywords[5].fig = eq('Zn + 2 H⁺ → Zn²⁺ + H₂', { size: 17 });
    T.target.fig = eq('… M + … H⁺ → … Mⁿ⁺ + … H₂', { size: 17 });
    T.retiens[0].fig = eq('Fe + 2 H⁺ → Fe²⁺ + H₂', { size: 17, t: '+2 = +2' }); T.retiens[1].fig = eq('2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂', { size: 15, t: '+6 = +6' });
    T.example.fig = k => eq(k >= 3 ? '2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂' : k >= 2 ? '… Al + 6 H⁺ → 2 Al³⁺ + 3 H₂' : k >= 1 ? '… Al + 6 H⁺ → 2 Al³⁺ + … H₂' : '… Al + … H⁺ → … Al³⁺ + … H₂', { size: 15 });
    T.ensemble.fig = eq('… Zn + … H⁺ → … Zn²⁺ + … H₂', { size: 16 });
    T.practice.levels.forEach(L => wrap(L, () => eq('?', { t: 'atomes et charges conservés' })));
    T.life.fig = eq('2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂', { size: 15, t: 'H dans 3 H₂ ?' });
    T.challenge.fig = eq('4 Al → ? H₂');
  }
}
