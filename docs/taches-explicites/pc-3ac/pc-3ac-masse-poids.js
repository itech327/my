/* figures · masse et poids 3AC */
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text)); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;

  /* a spring scale with a hanging mass */
  const dyn = (m, p, o = {}) => { const L = 30 + Math.min(70, (o.len ?? 40));
    return G.svg(320, 190, G.line(110, 14, 210, 14, { w: 3 }) + G.rect(146, 14, 28, L + 12, { rx: 6, w: 2 }) + G.line(160, 22, 160, 18 + L, { c: 'blue', w: 2, dash: 1 }) +
      G.line(160, 26 + L, 160, 40 + L, { w: 2 }) + G.rect(100, 40 + L, 120, 44, { rx: 6, fill: 'card', w: 2.2 }) + G.text(160, 68 + L, m, { size: 14, bold: true }) +
      G.arrow(234, 50 + L, 234, 100 + L, { c: 'heat', w: 2.6 }) + G.text(244, 80 + L, p, { size: 14, bold: true, anchor: 'start', fx: pulse(p) }), { label: o.label || 'Un dynamomètre : la masse, et le poids vers le bas' }); };
  /* the same object on two worlds */
  const worlds = (m, a, b, o = {}) => G.svg(320, 190, G.text(160, 18, m, { size: 13, bold: true }) + G.circle(80, 160, 52, { fill: 'glow', op: 0.35, c: 'blue' }) + G.circle(240, 168, 30, { fill: 'card', c: 'soft' }) +
    G.rect(66, 86, 28, 22, { rx: 4, fill: 'heat', op: 0.6, c: 'heat' }) + G.rect(226, 116, 28, 22, { rx: 4, fill: 'heat', op: 0.6, c: 'heat' }) +
    G.text(80, 56, a, { size: 13, bold: true, fx: pulse(a) }) + G.text(240, 86, b, { size: 13, bold: true, fx: pulse(b) }), { label: o.label || 'Le même objet sur deux astres' });
  if (t === 1) {
    T.keywords[0].fig = dyn('m = 2 kg', ''); T.keywords[1].fig = dyn('2 kg', 'P = 20 N'); T.keywords[3].fig = dyn('2 kg', '20 N');
    T.keywords[4].fig = dyn('?', 'en N');
    T.target.fig = dyn('m (kg)', 'P = m × g');
    T.retiens[0].explore = { title: 'Change la masse', ar: 'غيّر الكتلة', inputs: [{ id: 'm', label: 'm', min: 0.5, max: 10, step: 0.5, value: 2, unit: 'kg' }],
      draw: v => dyn(`${n(v.m)} kg`, `${n(v.m * 10)} N`, { len: v.m * 7 }), say: v => `P = ${n(v.m)} × 10 = ${n(v.m * 10)} N.`,
      goal: { text: 'Défi : obtiens un poids de 65 N.', test: v => v.m === 6.5 } };
    T.retiens[1].fig = dyn('250 g = 0,25 kg', '2,5 N', { len: 6 });
    T.example.fig = k => dyn(k >= 1 ? '6,5 kg' : '6 500 g', k >= 2 ? '65 N' : 'P = ?', { len: 45 });
    T.ensemble.fig = dyn('2 kg + 750 g', 'P = ?', { len: 20 });
    T.practice.levels.forEach((L, i) => wrap(L, d => dyn(`${S3(d[0])} ${i === 1 ? 'g' : 'kg'}`, 'P = ?', { len: 30 })));
    T.life.fig = dyn('12 kg', 'P = ?', { len: 60, label: 'Une bonbonne de gaz' });
    T.challenge.fig = dyn('75 kg × ?', '≤ 6 000 N', { len: 50 });
  }
  if (t === 2) {
    T.keywords[0].fig = dyn('m = ?', '30 N'); T.keywords[1].fig = dyn('2 kg', '19,6 N');
    T.keywords[4].fig = dyn('m = ?', '24 N');
    T.target.fig = dyn('m = P ÷ g', 'P (N)');
    T.retiens[0].explore = { title: 'Change la lecture du dynamomètre', ar: 'غيّر قراءة الدينامومتر', inputs: [{ id: 'p', label: 'P', min: 5, max: 100, step: 5, value: 35, unit: 'N' }],
      draw: v => dyn(`m = ${n(v.p / 10)} kg`, `${v.p} N`, { len: v.p * 0.7 }), say: v => `m = ${v.p} ÷ 10 = ${n(v.p / 10)} kg.`,
      goal: { text: 'Défi : quelle lecture pour une masse de 4,5 kg ?', test: v => v.p === 45 } };
    T.retiens[1].fig = dyn('0,5 kg', '4,9 N', { len: 10 });
    T.example.fig = k => dyn(k >= 1 ? 'm = 2,4 kg' : 'm = ?', '24 N', { len: 40, label: 'Un sac de farine' });
    T.ensemble.fig = dyn('1 kg', '9,8 N', { len: 20 });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 1 ? dyn(`${n(d[0])} kg`, `${n(d[1])} N`) : dyn('m = ?', `${n(d[0])} N`)));
    T.life.fig = dyn('m = ?', '230 N', { len: 60, label: 'Un pèse-bagage' });
    T.challenge.fig = dyn('m = ?', '1 600 N', { len: 70 });
  }
  if (t === 3) {
    T.keywords[0].fig = worlds('Terre', 'g ≈ 10 N/kg', ''); T.keywords[1].fig = worlds('Terre · Lune', '10 N/kg', '1,6 N/kg');
    T.keywords[4].fig = worlds('même masse partout', '5 kg', '5 kg'); T.keywords[5].fig = worlds('poids différent', '50 N', '8 N');
    T.target.fig = worlds('m inchangée, g change', 'P = m × 10', 'P = m × 1,6');
    T.retiens[0].explore = { title: 'Change la masse', ar: 'غيّر الكتلة', inputs: [{ id: 'm', label: 'm', min: 10, max: 150, step: 10, value: 120, unit: 'kg' }],
      draw: v => worlds(`m = ${v.m} kg sur les deux`, `Terre : ${S3(v.m * 10)} N`, `Lune : ${S3(v.m * 1.6)} N`), say: v => `Terre : ${S3(v.m * 10)} N ; Lune : ${S3(v.m * 1.6)} N.`,
      goal: { text: 'Défi : trouve la masse qui pèse 160 N sur la Lune.', test: v => v.m === 100 } };
    T.retiens[1].fig = worlds('Terre · Mars', '600 N', '≈ 222 N');
    T.example.fig = k => worlds('robot de 900 kg', k >= 1 ? 'Terre : 9 000 N' : 'Terre : ?', k >= 3 ? 'Mars : 3 330 N' : 'Mars : ?');
    T.ensemble.fig = worlds('sac de 5 kg', 'Terre : ?', 'Lune : ?');
    T.practice.levels.forEach((L, i) => wrap(L, d => worlds(i === 2 ? `${S3(d[0])} N sur Terre` : `${d[0]} kg`, 'Terre', '? N')));
    T.life.fig = worlds('astronaute : 1 500 N sur Terre', '1 500 N', '? N');
    T.challenge.fig = worlds('même force : 200 N', '20 kg', '? kg');
  }
}
