/* figures · énergie électrique 3AC (G and K come from the FIG block) */
{
  const S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ','), T = TASK, n = v => String(Math.round(v * 100) / 100).replace('.', ','), num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text)); return q; }; };
  /* energy as an area: width = duration, height = power */
  const area = (P, t, o = {}) => { const W = Math.max(8, Math.min(220, t * 27)), H = Math.max(8, Math.min(110, P / 2500 * 110)), x0 = 80, top = 150 - H;
    return G.svg(320, 180, G.line(x0, 150, 310, 150, { c: 'soft' }) + G.line(x0, 150, x0, 24, { c: 'soft' }) + G.rect(x0, top, W, H, { fill: 'glow', op: 0.55, c: 'blue', w: 2.4, fx: o.fx }) +
      G.text(x0 + W / 2, 170, o.tl ?? `t = ${n(t)} h`, { size: 13, bold: true }) + G.text(x0 - 6, top + Math.min(H / 2, 30) + 5, o.pl ?? `${S3(P)} W`, { size: 13, bold: true, anchor: 'end' }) +
      G.text(x0 + Math.max(W / 2, 60), top - 8, o.el ?? `E = ${S3(P * t)} Wh`, { size: 14, bold: true, fx: o.el === '?' || /^\?/.test(o.el || '') ? 'pulse' : null }), { label: o.label || 'L’énergie, aire du rectangle puissance × durée' }); };
  /* a clock face with a sector for the minutes */
  const clock = (m, o = {}) => G.svg(320, 180, G.circle(160, 88, 70, { w: 2.4 }) + G.arc(160, 88, 66, 90 - m * 6, 90, { fill: 'glow', op: 0.6 }) + G.dot([160, 88]) +
    [0, 90, 180, 270].map(a => G.seg(G.at(160, 88, a, 62), G.at(160, 88, a, 70), { w: 2 })).join('') + G.text(160, 174, o.t || `${m} min = ${n(m / 60)} h`, { size: 14, bold: true }), { label: 'Une horloge : une part d’heure' });
  /* the house meter */
  const meter = (v, o = {}) => G.svg(320, 160, G.rect(70, 20, 180, 120, { rx: 12, w: 2.4, fill: 'card' }) + G.rect(90, 46, 140, 36, { rx: 4, c: 'blue', w: 2 }) +
    G.text(160, 71, v, { size: 20, bold: true }) + G.text(160, 108, o.u ?? 'kWh', { size: 14, c: 'soft' }) + G.circle(160, 124, 5, { fill: 'heat', c: 'none', fx: 'blink' }), { label: o.label || 'Le compteur de la maison' });
  T.keywords[0].fig = area(2000, 1, { el: '', tl: '', label: 'La puissance : la hauteur' });
  T.keywords[1].fig = clock(45);
  T.keywords[2].fig = area(100, 3);
  T.keywords[4].fig = meter('0 2 7 4 8');
  T.target.fig = area(1500, 6, { el: 'E = P × t', pl: 'P', tl: 't' });
  T.retiens[0].explore = { title: 'Change la puissance et la durée', ar: 'غيّر القدرة والمدة',
    inputs: [{ id: 'P', label: 'P', min: 100, max: 2500, step: 100, value: 1000, unit: 'W' }, { id: 't', label: 't', min: 0.5, max: 8, step: 0.5, value: 2, unit: 'h' }],
    draw: v => area(v.P, v.t), say: v => `E = ${n(v.P)} × ${n(v.t)} = ${n(v.P * v.t)} Wh = ${n(v.P * v.t / 1000)} kWh.`,
    goal: { text: 'Défi : obtiens 3 kWh de deux façons différentes.', test: v => v.P * v.t === 3000 } };
  T.retiens[1].fig = clock(45);
  T.example.fig = k => k >= 3 ? meter('324 DH', { u: '270 kWh × 1,20 DH', label: 'Le coût du mois' }) : area(1500, 6, { el: k >= 2 ? '30 jours : 270 kWh' : k >= 1 ? 'E = 9 000 Wh' : '?', label: 'Un climatiseur de 1 500 W pendant 6 h' });
  T.ensemble.fig = clock(45, { t: '45 min = ? h' });
  T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? area(d[0], d[1], { el: '?' }) : i === 1 ? clock(d[1], { t: `${d[1]} min = ? h` }) : area(d[0], d[1], { el: '? kWh', tl: `${n(d[1])} h × ${d[2]} jours` })));
  T.life.fig = area(20, 2, { el: '?', label: 'Un chargeur de 20 W pendant 2 h' });
  T.challenge.fig = G.svg(320, 160, G.rect(40, 30, 60, 110, { fill: 'heat', op: 0.4, c: 'heat' }) + G.rect(200, 129, 60, 11, { fill: 'glow', op: 0.6, c: 'blue' }) +
    G.text(70, 24, '60 W', { size: 14, bold: true }) + G.text(230, 122, '10 W', { size: 14, bold: true }) + G.arrow(110, 85, 190, 125, { c: 'ok', w: 2.4, fx: 'drift' }) + G.text(150, 80, '?', { size: 18, bold: true, fx: 'pulse' }), { label: 'Deux lampes' });
}
