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
    const nails = (o = {}) => G.svg(320, 170, [['air sec', false, 0], ['eau sans air', false, 1], ['eau + air', true, 2]].map(([l, r, i]) => G.poly([[40 + i * 100, 40], [40 + i * 100, 140], [100 + i * 100, 140], [100 + i * 100, 40]], { open: 1, w: 2 }) +
      (i ? G.rect(42 + i * 100, 90, 56, 50, { fill: 'glow', op: 0.4, c: 'none' }) : '') + G.line(70 + i * 100, 60, 70 + i * 100, 130, { c: r ? 'heat' : 'soft', w: 5 }) + G.text(70 + i * 100, 160, l, { size: 11 })).join('') +
      (o.t ? G.text(160, 22, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: 'Trois clous en fer' });
    T.keywords[0].fig = nails(); T.keywords[1].fig = nails({ t: 'seul le 3e rouille' }); T.keywords[5].fig = bal('5,0 g → 6,2 g');
    T.target.fig = bal('m après − m avant', { t: 'dioxygène fixé' });
    T.retiens[0].fig = nails({ t: 'eau + air : rouille' });
    T.retiens[1].fig = bal('6,2 g', { t: 'avant 5,0 g : +1,2 g' });
    T.example.fig = k => bal(k >= 1 ? '2,15 kg' : '2 kg', { t: k >= 2 ? '+ 150 g de dioxygène' : 'un an au bord de la mer' });
    T.ensemble.fig = bal('4,6 g', { t: 'avant : 4,0 g · fixé ?' });
    T.practice.levels.forEach((L, i) => wrap(L, d => bal(i === 1 ? `${d[0]} g + ${d[1]} g` : `${n(d[1])} ${i === 2 ? 'kg' : 'g'}`, { t: i === 1 ? 'après ?' : `avant ${n(d[0])} ${i === 2 ? 'kg' : 'g'} · fixé ?` })));
    T.life.fig = bal('25,4 kg', { t: 'ancre : 25 kg avant' });
    T.challenge.fig = bal('3 g + 0,9 g', { t: 'hausse en % ?' });
  }
  if (t === 2) {
    T.keywords[0].fig = balls([['Fe', 1], ['O', 1], ['C', 1], ['H', 1]]); T.keywords[1].fig = balls([['O', 2]], { t: 'O₂' }); T.keywords[2].fig = balls([['Fe', 2], ['O', 3]], { t: 'Fe₂O₃' });
    T.keywords[3].fig = balls([['H', 2], ['O', 1]], { t: 'H₂O : indice 2 pour H' }); T.keywords[4].fig = eq('3 H₂O', { t: 'coefficient 3' }); T.keywords[5].fig = balls([['Al', 2], ['O', 3]], { t: 'Al₂O₃' });
    T.target.fig = eq('3 O₂', { t: '3 × 2 = 6 atomes O' });
    T.retiens[0].fig = balls([['Fe', 2], ['O', 3]], { t: 'Fe₂O₃ : 2 Fe et 3 O' }); T.retiens[1].fig = balls([['O', 2], ['O', 2], ['O', 2]], { t: '3 O₂ : 6 atomes O' });
    T.example.fig = k => eq('4 Fe₂O₃', { t: k >= 2 ? '12 O et 8 Fe' : k >= 1 ? '3 O par molécule' : 'O = ?' });
    T.ensemble.fig = eq('CH₄ + 2 O₂ → CO₂ + 2 H₂O', { size: 16, t: 'compter H et O' });
    T.practice.levels.forEach(L => wrap(L, () => eq('?', { t: 'indice × coefficient' })));
    T.life.fig = balls([['C', 4]], { t: 'C₄H₁₀ : 4 C + 10 H' });
    T.challenge.fig = eq('2 Fe₂O₃ + 3 CO₂', { t: 'O = ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = eq('Cu + O₂ → CuO', { t: 'réactifs → produits' }); T.keywords[2].fig = eq('2 Cu + O₂ → 2 CuO'); T.keywords[3].fig = eq('2 CuO', { t: 'on change le 2 devant' });
    T.keywords[4].fig = balls([['Cu', 2], ['O', 2]], { t: '2 Cu et 2 O de chaque côté' }); T.keywords[5].fig = bal('5,4 g + 4,8 g = 10,2 g');
    T.target.fig = eq('… Fe + … O₂ → … Fe₂O₃', { size: 17 });
    T.retiens[0].fig = eq('2 Cu + O₂ → 2 CuO'); T.retiens[1].fig = bal('10,2 g', { t: '5,4 g + 4,8 g' });
    T.example.fig = k => eq(k >= 2 ? '4 Al + 3 O₂ → 2 Al₂O₃' : k >= 1 ? '… Al + 3 O₂ → 2 Al₂O₃' : '… Al + … O₂ → … Al₂O₃', { size: 17 });
    T.ensemble.fig = eq('… Fe + … O₂ → … Fe₂O₃', { size: 17 });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? eq('? : même nombre d’atomes', { size: 16 }) : bal(i === 1 ? `${n(d[0])} g + ${n(d[1])} g` : `${d[1]} g de CO₂`, { t: i === 1 ? 'oxyde ?' : `${d[0]} g de C · O₂ ?` })));
    T.life.fig = bal('12 kg + 43 kg', { t: 'butane + dioxygène' });
    T.challenge.fig = eq('C₃H₈ + 5 O₂ → 3 CO₂ + ? H₂O', { size: 15 });
  }
}
