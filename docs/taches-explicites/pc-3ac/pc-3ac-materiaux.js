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
    T.keywords[0].fig = bal('71 g'); T.keywords[2].fig = cyl(50, 60); T.keywords[3].fig = cyl(50, 60, { t: 'ρ = m ÷ V' });
    T.target.fig = cyl(50, 60, { t: 'V = 60 − 50 = 10 cm³' });
    T.retiens[0].explore = { title: 'Change la masse et le volume', ar: 'غيّر الكتلة والحجم',
      inputs: [{ id: 'm', label: 'm', min: 10, max: 200, step: 1, value: 54, unit: 'g' }, { id: 'v', label: 'V', min: 5, max: 40, step: 1, value: 20, unit: 'cm³' }],
      draw: v => cyl(50, 50 + v.v, { t: `ρ = ${v.m} ÷ ${v.v} = ${n(v.m / v.v)} g/cm³` }), say: v => `ρ = ${v.m} ÷ ${v.v} = ${n(v.m / v.v)} g/cm³.`,
      goal: { text: 'Défi : obtiens la masse volumique du cuivre, 8,9 g/cm³.', test: v => Math.abs(v.m / v.v - 8.9) < 0.05 } };
    T.retiens[1].fig = cyl(60, 68);
    T.example.fig = k => k >= 1 ? cyl(50, 60, { t: k >= 2 ? 'ρ = 7,1 g/cm³' : 'V = 10 cm³' }) : bal('71 g', { t: 'm = 71 g' });
    T.ensemble.fig = cyl(100, 120, { t: 'm = 178 g' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 1 ? cyl(d[0], d[1], { t: 'V = ?' }) : i === 2 ? cyl(d[1], d[2], { t: `m = ${n(d[0])} g · ρ = ?` }) : bal(`${n(d[0])} g`, { t: `V = ${d[1]} cm³ · ρ = ?` })));
    T.life.fig = bal('13,5 g', { t: 'canette écrasée : V = 5 cm³' });
    T.challenge.fig = G.svg(320, 150, G.poly([[60, 100], [200, 100], [240, 70], [100, 70]], { fill: 'soft', op: 0.4, c: 'ink' }) + G.poly([[60, 100], [60, 116], [200, 116], [200, 100]], { fill: 'soft', op: 0.6, c: 'ink' }) +
      G.text(130, 136, '10 cm', { size: 12 }) + G.text(240, 96, '5 cm', { size: 12, anchor: 'start' }) + G.text(40, 112, '2 cm', { size: 12, anchor: 'end' }) + G.text(160, 30, 'm = ?', { size: 14, bold: true, fx: 'pulse' }), { label: 'Une plaque d’aluminium' });
  }
  if (t === 2) {
    const tab = (hi, o = {}) => G.svg(320, 170, [['aluminium', 2.7], ['zinc', 7.1], ['fer', 7.9], ['cuivre', 8.9]].map(([nm, r], i) => G.rect(40, 20 + i * 34, r * 25, 24, { fill: nm === hi ? 'heat' : 'glow', op: 0.5, c: 'none' }) + G.text(46, 37 + i * 34, `${nm} ${n(r)}`, { size: 12, bold: nm === hi, anchor: 'start' })).join('') + (o.t ? G.text(160, 164, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: 'Masses volumiques (g/cm³)' });
    T.keywords[0].fig = tab('aluminium'); T.keywords[1].fig = tab('fer'); T.keywords[2].fig = tab('cuivre'); T.keywords[3].fig = tab('zinc'); T.keywords[5].fig = tab('');
    T.target.fig = tab('', { t: 'ρ mesurée → la plus proche' });
    T.retiens[0].fig = tab('fer', { t: 'mesure 7,8 → fer' }); T.retiens[1].fig = tab('zinc', { t: 'gris, pas d’aimant, 7,1 → zinc' });
    T.example.fig = k => tab(k >= 1 ? 'fer' : '', { t: k >= 1 ? 'ρ = 7,9 : fer' : 'ρ = 79 ÷ 10 = ?' });
    T.ensemble.fig = cyl(30, 35, { t: 'm = 35,5 g · aimant : non' });
    T.practice.levels.forEach((L, i) => wrap(L, d => tab('', { t: i === 0 ? `${n(d[0])} g pour ${d[1]} cm³ : ρ = ?` : i === 1 ? `${d[0]} cm³ : m = ?` : `${n(d[0])} g : V = ?` })));
    T.life.fig = tab('cuivre', { t: '1 335 g pour 150 cm³ ?' });
    T.challenge.fig = tab('', { t: '2 cubes de 10 cm³ : Δm = ?' });
  }
  if (t === 3) {
    const bins = (o = {}) => G.svg(320, 170, [['métal', 'blue'], ['plastique', 'heat'], ['verre', 'glow'], ['papier', 'soft']].map(([nm, c], i) => G.rect(14 + i * 76, 60, 66, 80, { rx: 6, fill: c, op: 0.35, c }) + G.text(47 + i * 76, 156, nm, { size: 12, bold: true })).join('') + (o.t ? G.text(160, 34, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: 'Les bacs de tri' });
    T.keywords.forEach(k => k.fig = bins());
    T.target.fig = bins({ t: 'trier, peser, économiser' });
    T.retiens[0].fig = bins({ t: 'canette · bouteille · bocal · carton' });
    T.retiens[1].fig = bal('2,7 kg', { t: '200 canettes de 13,5 g' });
    T.example.fig = k => bal(k >= 1 ? '5,4 kg' : '400 × 13,5 g', { t: k >= 3 ? '307,8 unités économisées' : k >= 2 ? '324 unités pour du neuf' : 'masse ?' });
    T.ensemble.fig = bal('12 × 30 g', { t: 'par semaine' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 2 ? bins({ t: `${d[0]} % de ${d[1]} = ?` }) : bal(`${S3(d[0])} × ${n(d[1])} g`, { t: i ? 'en kg ?' : 'en g ?' })));
    T.life.fig = bal('30 × 13,5 g × 30', { t: 'un café, un mois' });
    T.challenge.fig = bal('1 kg = ? canettes', { t: '13,5 g chacune' });
  }
}
