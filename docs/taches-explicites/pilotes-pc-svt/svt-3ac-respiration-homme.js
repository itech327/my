/* figures · respiration 3AC (G and K come from the FIG block) */
{
  const T = TASK, n = v => String(Math.round(v * 100) / 100).replace('.', ','), num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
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
