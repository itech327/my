/* figures · respiration 3AC (G and K come from the FIG block) */
{
  const SP3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ','), T = TASK, n = v => String(Math.round(v * 100) / 100).replace('.', ','), num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text)); return q; }; };
  /* one minute of breathing: f breaths, each a column whose height is the tidal volume */
  const minute = (f, V, o = {}) => { const w = Math.min(14, 240 / f), H = Math.min(110, V / 2.5 * 110);
    let b = ''; for (let i = 0; i < f; i++) b += G.rect(40 + i * (240 / f), 140 - H, w, H, { fill: 'blue', op: 0.5, c: 'blue', w: 1 });
    return G.svg(320, 180, G.line(36, 140, 290, 140, { c: 'soft' }) + b + G.text(165, 162, o.fl || `${f} cycles en 1 min`, { size: 13, bold: true }) +
      G.text(165, 26, o.dl || `${n(f)} × ${n(V)} = ${n(f * V)} L/min`, { size: 14, bold: true, fx: o.dl === '?' ? 'pulse' : null }), { label: o.label || 'Une minute de respiration : un rectangle par cycle' }); };
  /* inspired and expired air: oxygen share as bars */
  const gas = (o = {}) => { const bar = (x, p, lab, col) => G.rect(x, 140 - p * 5, 70, p * 5, { fill: col, op: 0.55, c: col, w: 2 }) + G.text(x + 35, 140 - p * 5 + 34, `${p} %`, { size: 15, bold: true }) + G.text(x + 35, 160, lab, { size: 12, c: 'soft' });
    return G.svg(320, 175, G.line(30, 140, 290, 140, { c: 'soft' }) + bar(60, 21, 'air inspiré', 'blue') + bar(190, 16, 'air expiré', 'blue') +
      G.rect(190, 35, 70, 25, { fill: 'heat', op: 0.35, c: 'heat', dash: 1, fx: 'pulse' }) + G.text(225, 22, o.t || 'retenu : 5 %', { size: 13, bold: true, c: 'heat-text' }) + G.text(160, 16, 'O₂', { size: 14, bold: true }), { label: 'Part du dioxygène dans l’air inspiré et expiré' }); };
  /* lungs, drawn simply */
  const lungs = (o = {}) => G.svg(320, 180, G.line(160, 20, 160, 70, { w: 5, c: 'soft' }) + G.line(160, 70, 128, 90, { w: 4, c: 'soft' }) + G.line(160, 70, 192, 90, { w: 4, c: 'soft' }) +
    G.poly([[150, 76], [118, 66], [92, 96], [86, 150], [110, 166], [146, 150]], { fill: 'heat', op: o.in ? 0.5 : 0.3, c: 'heat', fx: 'pulse' }) +
    G.poly([[170, 76], [202, 66], [228, 96], [234, 150], [210, 166], [174, 150]], { fill: 'heat', op: o.in ? 0.5 : 0.3, c: 'heat', fx: 'pulse' }) +
    (o.arrow ? G.arrow(250, o.in ? 40 : 90, 250, o.in ? 90 : 40, { c: 'blue', w: 2.6, fx: 'drift' }) : '') + (o.t ? G.text(160, 176, o.t, { size: 13, bold: true }) : ''), { label: o.label || 'Les poumons' });
  const t = T.meta.tache;
  /* three gases in inspired and expired air */
  const air3 = (o = {}) => { const row = (y, lab, a, b, col) => G.text(70, y + 14, lab, { size: 13, bold: true, anchor: 'end' }) + G.rect(80, y, a * 2.6, 18, { fill: col, op: 0.55, c: 'none' }) + G.text(86 + a * 2.6, y + 14, `${N2(a)} %`, { size: 12, anchor: 'start' }) +
      G.rect(80, y + 22, Math.max(2, b * 2.6), 18, { fill: col, op: 0.25, c: col, dash: 1 }) + G.text(86 + Math.max(2, b * 2.6), y + 36, `${N2(b)} %`, { size: 12, anchor: 'start' });
    return G.svg(320, 200, row(14, 'N₂', 78, 78, 'soft') + row(72, 'O₂', 21, 16, 'blue') + row(130, 'CO₂', 0.03, 4, 'heat') + G.text(160, 196, o.t || 'plein : inspiré · pointillé : expiré', { size: 12, c: 'soft' }), { label: 'Composition de l’air inspiré et expiré' }); };
  const N2 = v => String(v).replace('.', ',');
  /* an alveolus with its capillary */
  const alv = (o = {}) => G.svg(320, 190, G.circle(120, 95, 62, { fill: 'glow', op: 0.35, c: 'blue', w: 2.4 }) + G.text(120, 100, 'air', { size: 14, c: 'soft' }) +
    G.poly([[200, 20], [240, 60], [250, 130], [215, 175]], { open: 1, c: 'heat', w: 12, op: 0.5 }) + G.text(282, 100, 'sang', { size: 14, c: 'soft' }) +
    G.arrow(160, 70, 222, 70, { c: 'blue', w: 2.6, fx: 'drift' }) + G.text(190, 60, 'O₂', { size: 13, bold: true }) + G.arrow(226, 125, 164, 125, { c: 'heat', w: 2.6, fx: 'drift' }) + G.text(196, 145, 'CO₂', { size: 13, bold: true }) +
    (o.t ? G.text(160, 186, o.t, { size: 12, bold: true }) : ''), { label: 'Une alvéole et un capillaire : les échanges' });
  /* oxygen carried by 100 mL of blood, artery vs vein */
  const blood = (a, b, o = {}) => G.svg(320, 180, G.line(40, 140, 290, 140, { c: 'soft' }) + G.rect(70, 140 - a * 5, 70, a * 5, { fill: 'heat', op: 0.6, c: 'heat' }) + G.rect(190, 140 - b * 5, 70, b * 5, { fill: 'blue', op: 0.45, c: 'blue' }) +
    G.text(105, 132 - a * 5, `${a} mL`, { size: 13, bold: true }) + G.text(225, 140 - b * 5 + 20, o.bq || `${b} mL`, { size: 13, bold: true }) + G.text(105, 160, 'artériel', { size: 12, c: 'soft' }) + G.text(225, 160, 'veineux', { size: 12, c: 'soft' }) +
    G.rect(190, 140 - a * 5, 70, (a - b) * 5, { fill: 'none', c: 'ok', dash: 1, w: 2, fx: 'pulse' }) + G.text(160, 176, o.t || `laissé : ${a - b} mL pour 100 mL`, { size: 13, bold: true }), { label: 'Dioxygène dans 100 mL de sang' });
  /* a heart that beats */
  const heart = (lab, o = {}) => G.svg(320, 170, G.poly([[160, 140], [100, 85], [100, 55], [130, 38], [160, 60], [190, 38], [220, 55], [220, 85]], { fill: 'heat', op: 0.55, c: 'heat', w: 2.4, fx: 'pulse' }) +
    G.text(160, 165, lab, { size: 14, bold: true }), { label: o.label || 'Le cœur' });
  if (t === 1) {
    T.keywords[0].fig = lungs({ in: 1, arrow: 1, t: 'l’air entre' });
    T.keywords[1].fig = lungs({ arrow: 1, t: 'l’air sort' });
    T.keywords[2].fig = minute(15, 0.5, { dl: '15 cycles' });
    T.keywords[4].fig = minute(15, 0.5);
    T.keywords[5].fig = gas();
    T.target.fig = minute(15, 0.5, { dl: 'débit = f × V' });
    T.retiens[0].explore = { title: 'Change la fréquence et le volume', ar: 'غيّر التردد والحجم',
    inputs: [{ id: 'f', label: 'f', min: 10, max: 40, step: 1, value: 15, unit: '/min' }, { id: 'V', label: 'V', min: 0.3, max: 2.5, step: 0.1, value: 0.5, unit: 'L' }],
    draw: v => minute(v.f, v.V), say: v => `Débit = ${v.f} × ${n(v.V)} = ${n(v.f * v.V)} L/min${v.f * v.V > 30 ? ' : c’est un effort.' : '.'}`,
    goal: { text: 'Défi : obtiens un débit de 12 L/min.', test: v => Math.abs(v.f * v.V - 12) < 1e-9 } };
    T.retiens[1].fig = gas();
    T.example.fig = k => k >= 3 ? gas({ t: '≈ 360 L retenus' }) : minute(40, 2, { dl: k >= 1 ? '80 L/min' : '?', label: 'Une minute de match' });
    T.ensemble.fig = minute(16, 0.5, { dl: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? minute(d[0], d[1], { dl: '?' }) : i === 1 ? minute(d[0], d[1] / 1000, { dl: `${d[0]} × ${d[1]} mL · ${d[2]} min` }) : gas({ t: '5 % de ? ' })));
    T.life.fig = G.svg(320, 160, G.rect(40, 30, 240, 110, { rx: 8, w: 2.4 }) + G.rect(60, 44, 40, 30, { c: 'blue', w: 2 }) + G.line(60, 59, 100, 59, { c: 'blue' }) +
    Array.from({ length: 30 }, (_, i) => G.circle(120 + (i % 10) * 15, 70 + Math.floor(i / 10) * 22, 5, { fill: 'heat', op: 0.6, c: 'none' })).join('') + G.text(160, 156, '30 élèves · 1 h', { size: 13, bold: true }), { label: 'Une classe fermée' });
    T.challenge.fig = minute(15, 0.5, { dl: '× 60 × 24 = ?' });
  }
  if (t === 2) {
    T.keywords[0].fig = alv(); T.keywords[1].fig = air3(); T.keywords[2].fig = air3(); T.keywords[3].fig = air3();
    T.keywords[5].fig = alv({ t: 'O₂ vers le sang, CO₂ vers l’air' });
    T.target.fig = air3();
    T.retiens[0].fig = air3(); T.retiens[1].fig = alv();
    T.example.fig = k => k >= 2 ? gas({ t: '≈ 24 L retenus' }) : air3({ t: '480 L respirés' });
    T.ensemble.fig = air3({ t: '1 000 L d’air' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 2 ? minute(15, d[0] / 15, { dl: `${N2(d[0])} L/min · ${d[1]} min` }) : air3({ t: `${SP3(d[i === 0 ? 1 : 0])} L d’air` })));
    T.life.fig = G.svg(320, 150, G.rect(20, 30, 280, 90, { rx: 16, w: 2.4 }) + G.circle(70, 128, 14, { w: 2.4 }) + G.circle(250, 128, 14, { w: 2.4 }) +
      Array.from({ length: 40 }, (_, k) => G.circle(44 + (k % 20) * 12.5, 58 + Math.floor(k / 20) * 26, 4.5, { fill: 'heat', op: 0.6, c: 'none' })).join('') + G.text(160, 22, '40 voyageurs · 30 min', { size: 13, bold: true }), { label: 'Un bus fermé' });
    T.challenge.fig = air3({ t: '10 800 L en un jour' });
  }
  if (t === 3) {
    T.keywords[0].fig = blood(20, 15); T.keywords[1].fig = blood(20, 15);
    T.keywords[2].fig = heart('70 battements / min'); T.keywords[3].fig = heart('70 × 70 mL ≈ 5 L/min');
    T.keywords[5].fig = G.svg(320, 110, G.text(160, 50, 'nutriments + O₂', { size: 15, bold: true }) + G.arrow(160, 60, 160, 82, { c: 'ok', w: 2.4 }) + G.text(160, 102, 'CO₂ + eau + énergie', { size: 15, bold: true, fx: 'appear' }), { label: 'Respiration cellulaire' });
    T.target.fig = blood(20, 15, { t: '× nombre de paquets de 100 mL' });
    T.retiens[0].explore = { title: 'Change le rythme du cœur', ar: 'غيّر إيقاع القلب', inputs: [{ id: 'f', label: 'f', min: 50, max: 190, step: 5, value: 70, unit: '/min' }, { id: 'v', label: 'v', min: 50, max: 120, step: 10, value: 70, unit: 'mL' }],
      draw: v => heart(`${v.f} × ${v.v} mL = ${n(v.f * v.v / 1000)} L/min`), say: v => `Débit = ${v.f} × ${v.v} = ${SP3(v.f * v.v)} mL ≈ ${n(v.f * v.v / 1000)} L par minute.`,
      goal: { text: 'Défi : atteins 15 L/min, comme pendant une course.', test: v => v.f * v.v >= 15000 } };
    T.retiens[1].fig = blood(20, 15);
    T.example.fig = k => k >= 3 ? heart('250 mL d’O₂ par minute') : blood(20, 15, { t: k >= 2 ? '5 mL × 50 paquets' : k >= 1 ? 'laissé : 5 mL pour 100 mL' : 'laissé : ?' });
    T.ensemble.fig = blood(20, 10, { t: 'laissé : ?' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? heart(`${d[0]} × ${d[1]} mL = ?`) : i === 1 ? blood(d[1], d[2], { t: `${d[3]} L de sang : ?` }) : blood(20, d[3], { t: `${d[0]} L par minute : ?` })));
    T.life.fig = heart('70 × 70 mL, pendant 1 h = ?');
    T.challenge.fig = heart('15 L/min × 60 min = ?');
  }
}
