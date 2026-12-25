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
  const clock = (m, o = {}) => G.svg(320, 180, G.circle(160, 88, 70, { w: 2.4 }) + (m >= 60 ? G.circle(160, 88, 66, { fill: 'glow', op: 0.6, c: 'none' }) : G.arc(160, 88, 66, 90 - m * 6, 90, { fill: 'glow', op: 0.6 })) + G.dot([160, 88]) +
    [0, 90, 180, 270].map(a => G.seg(G.at(160, 88, a, 62), G.at(160, 88, a, 70), { w: 2 })).join('') + G.text(160, 174, o.t || `${m} min = ${n(m / 60)} h`, { size: 14, bold: true }), { label: 'Une horloge : une part d’heure' });
  /* the house meter */
  const meter = (v, o = {}) => G.svg(320, 160, G.rect(70, 20, 180, 120, { rx: 12, w: 2.4, fill: 'card' }) + G.rect(90, 46, 140, 36, { rx: 4, c: 'blue', w: 2 }) +
    G.text(160, 71, v, { size: 20, bold: true }) + G.text(160, 108, o.u ?? 'kWh', { size: 14, c: 'soft' }) + G.circle(160, 124, 5, { fill: 'heat', c: 'none', fx: 'blink' }), { label: o.label || 'Le compteur de la maison' });
  const t = T.meta.tache;
  /* an appliance with its rating plate and the current through it */
  const plate = (lab, I, o = {}) => G.svg(320, 180, G.rect(80, 30, 170, 90, { rx: 12, w: 2.4, fill: 'card' }) + G.rect(92, 46, 146, 30, { rx: 4, c: 'blue', w: 1.6 }) + G.text(165, 66, lab, { size: 13, bold: true }) +
    G.line(20, 150, 300, 150, { c: 'soft', w: 2 }) + G.line(140, 120, 140, 150, { w: 2 }) + G.line(190, 120, 190, 150, { w: 2 }) + G.arrow(40, 162, 120, 162, { c: 'heat', w: 2.4, fx: 'drift' }) +
    G.text(80, 178, I, { size: 14, bold: true, fx: /\?/.test(I) ? 'pulse' : null }) + (o.v ? G.text(260, 140, o.v, { size: 13, c: 'soft' }) : ''), { label: o.label || 'Un appareil et sa plaque' });
  /* a multi-socket with several appliances */
  const multi = (ps, I, o = {}) => G.svg(320, 180, G.rect(30, 120, 260, 30, { rx: 8, w: 2.4, fill: 'card' }) + ps.map((p, k) => { const x = 160 + (k - (ps.length - 1) / 2) * 104;
      return G.rect(x - 48, 40, 96, 44, { rx: 8, fill: 'glow', op: 0.5, c: 'blue' }) + G.text(x, 67, p, { size: 11, bold: true }) + G.line(x, 84, x, 120, { w: 2 }); }).join('') +
    G.text(160, 172, I, { size: 14, bold: true, fx: /\?/.test(I) ? 'pulse' : null }), { label: o.label || 'Une multiprise' });
  /* a fuse with its rating */
  const fuse = (cal, o = {}) => G.svg(320, 140, G.rect(80, 50, 160, 40, { rx: 20, w: 2.4, fill: 'card' }) + G.line(80, 70, 240, 70, { c: 'heat', w: 3, fx: 'pulse' }) + G.text(160, 40, cal, { size: 16, bold: true }) + (o.t ? G.text(160, 124, o.t, { size: 13, bold: true }) : ''), { label: 'Un fusible' });
  if (t === 1) {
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
  if (t === 2) {
    T.keywords[0].fig = plate('220 V', 'I', { label: 'La tension du secteur' });
    T.keywords[1].fig = plate('…', 'I = 10 A');
    T.keywords[2].fig = plate('220 V – 2 200 W', '');
    T.keywords[3].fig = plate('220 V – 2 200 W', 'I = 10 A');
    T.keywords[4].fig = multi(['1 100 W', '1 100 W'], 'P = 2 200 W');
    T.keywords[5].fig = fuse('16 A');
    T.target.fig = multi(['P₁', 'P₂', 'P₃'], 'I = (P₁ + P₂ + P₃) ÷ U');
    T.retiens[0].explore = { title: 'Change l’intensité', ar: 'غيّر الشدة', inputs: [{ id: 'I', label: 'I', min: 0.5, max: 16, step: 0.5, value: 5, unit: 'A' }],
      draw: v => plate(`P = ${S3(220 * v.I)} W`, `I = ${n(v.I)} A`, { v: 'U = 220 V' }), say: v => `P = 220 × ${n(v.I)} = ${S3(220 * v.I)} W.`,
      goal: { text: 'Défi : trouve l’intensité d’une bouilloire de 2 200 W.', test: v => v.I === 10 } };
    T.retiens[1].fig = multi(['1 100 W', '1 100 W'], 'I = 2 200 ÷ 220 = 10 A');
    T.example.fig = k => plate('220 V – 2 200 W', k >= 2 ? 'I = 10 A' : 'I = ?', { label: 'Une bouilloire' });
    T.ensemble.fig = multi(['1 650 W', '1 100 W'], 'I = ?');
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? plate(`${d[0]} V`, `${n(d[1])} A`, { v: 'P = ?' }) : i === 1 ? plate(`220 V – ${S3(d[1])} W`, 'I = ?') : multi([`${S3(d[1])} W`, `${S3(d[2])} W`], 'I = ?')));
    T.life.fig = multi(['four 2 200 W', 'micro 1 100 W'], 'I = ?');
    T.challenge.fig = fuse('10 A', { t: 'combien de lampes de 100 W ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = area(60, 1, { el: 'E = P × t (s)', tl: 't en secondes', label: 'L’énergie en joules' });
    T.keywords[1].fig = clock(60, { t: '1 h = 3 600 s' });
    T.keywords[4].fig = meter('2 4 6 1 5');
    T.keywords[5].fig = G.svg(320, 160, meter('24 615').replace(/^<svg[^>]*>|<\/svg>$/g, ''), { label: 'Index' });
    T.target.fig = meter('? kWh', { u: 'nouvel − ancien' });
    T.retiens[0].fig = clock(5, { t: '5 min = 300 s' });
    T.retiens[1].fig = G.svg(320, 150, G.rect(10, 30, 140, 70, { rx: 10, w: 2, fill: 'card' }) + G.text(80, 72, '31 240', { size: 20, bold: true }) + G.text(80, 120, '1er mars', { size: 12, c: 'soft' }) +
      G.rect(170, 30, 140, 70, { rx: 10, w: 2, fill: 'card' }) + G.text(240, 72, '31 420', { size: 20, bold: true }) + G.text(240, 120, '1er avril', { size: 12, c: 'soft' }) + G.text(160, 146, '180 kWh consommés', { size: 13, bold: true }), { label: 'Deux index du compteur' });
    T.example.fig = k => G.svg(320, 150, G.rect(10, 30, 140, 70, { rx: 10, w: 2, fill: 'card' }) + G.text(80, 72, '24 615', { size: 20, bold: true }) + G.text(80, 120, '1er novembre', { size: 12, c: 'soft' }) +
      G.rect(170, 30, 140, 70, { rx: 10, w: 2, fill: 'card' }) + G.text(240, 72, '24 853', { size: 20, bold: true }) + G.text(240, 120, '1er décembre', { size: 12, c: 'soft' }) +
      G.text(160, 146, k >= 2 ? '238 kWh · 285,60 DH' : k >= 1 ? '238 kWh' : '? kWh', { size: 13, bold: true, fx: k ? 'appear' : 'pulse' }), { label: 'Deux index du compteur' });
    T.ensemble.fig = clock(10, { t: '10 min = ? s' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? clock(d[1], { t: `${d[1]} min = ? s` }) : i === 1 ? area(100, d[0], { el: '? J', pl: '', tl: `${d[0]} Wh` }) : meter(S3(d[1]), { u: `avant : ${S3(d[0])}` })));
    T.life.fig = area(150, 3, { el: '?', tl: '3 h × 15 jours', label: 'Une console de 150 W' });
    T.challenge.fig = clock(60, { t: '1 h 30 min = ? s' });
  }
}
