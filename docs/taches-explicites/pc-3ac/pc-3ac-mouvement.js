/* figures · mouvement 3AC */
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text)); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;

  /* a road with a car, a distance and a time */
  const road = (d, tt, o = {}) => G.svg(320, 170, G.line(20, 120, 300, 120, { w: 3 }) + G.line(20, 150, 300, 150, { c: 'soft' }) +
    G.rect(30, 92, 46, 22, { rx: 6, fill: 'glow', op: 0.6, c: 'blue' }) + G.circle(42, 116, 5, { fill: 'ink', c: 'none' }) + G.circle(66, 116, 5, { fill: 'ink', c: 'none' }) +
    G.arrow(80, 103, 290, 103, { c: 'heat', w: 2, dash: 1, fx: 'drift' }) + G.text(160, 142, d, { size: 14, bold: true }) + G.text(160, 72, tt, { size: 14, bold: true }) +
    (o.v ? G.text(160, 30, o.v, { size: 15, bold: true, fx: pulse(o.v) }) : ''), { label: o.label || 'Un trajet : distance et durée' });
  /* speedometer with two units */
  const speedo = (a, b, o = {}) => G.svg(320, 170, G.arc(160, 120, 90, 0, 180, { open: 1, w: 3 }) + G.seg(G.at(160, 120, 180 - Math.min(180, (o.deg ?? 60)), 0), G.at(160, 120, 180 - Math.min(180, (o.deg ?? 60)), 78), { c: 'heat', w: 3, fx: 'pulse' }) + G.dot([160, 120]) +
    G.text(160, 150, a, { size: 15, bold: true }) + G.text(160, 168, b, { size: 14, bold: true, fx: pulse(b) }), { label: o.label || 'Une vitesse dans deux unités' });
  /* stopping distance: reaction then braking */
  const stop = (dr, df, o = {}) => { const k = 240 / Math.max(1, dr + df), a = dr * k, b = df * k;
    return G.svg(320, 160, G.line(30, 100, 290, 100, { c: 'soft' }) + G.rect(30, 70, a, 26, { fill: 'glow', op: 0.6, c: 'blue' }) + G.rect(30 + a, 70, b, 26, { fill: 'heat', op: 0.45, c: 'heat' }) +
      G.text(30 + a / 2, 62, o.a ?? `DR ${n(dr)} m`, { size: 12, bold: true }) + G.text(30 + a + b / 2, 120, o.b ?? `DF ${n(df)} m`, { size: 12, bold: true }) +
      G.text(160, 150, o.t ?? `DA = ${n(dr + df)} m`, { size: 14, bold: true, fx: pulse(o.t) }) + G.text(30, 40, '⚠', { size: 18, anchor: 'start' }), { label: o.label || 'Distance de réaction puis de freinage' }); };
  if (t === 1) {
    T.keywords[1].fig = road('d = 100 m', ''); T.keywords[3].fig = road('100 m', '20 s', { v: 'v = 5 m/s' });
    T.target.fig = road('d', 't', { v: 'v = d ÷ t' });
    T.retiens[0].explore = { title: 'Change la distance et la durée', ar: 'غيّر المسافة والمدة',
      inputs: [{ id: 'd', label: 'd', min: 50, max: 1000, step: 50, value: 200, unit: 'm' }, { id: 's', label: 't', min: 10, max: 200, step: 10, value: 40, unit: 's' }],
      draw: v => road(`${S3(v.d)} m`, `${v.s} s`, { v: `v = ${n(v.d / v.s)} m/s` }), say: v => `v = ${S3(v.d)} ÷ ${v.s} = ${n(v.d / v.s)} m/s.`,
      goal: { text: 'Défi : obtiens 10 m/s de deux façons.', test: v => Math.abs(v.d / v.s - 10) < 1e-9 } };
    T.retiens[1].fig = road('40 km', '30 min = 0,5 h', { v: 'v = 80 km/h' });
    T.example.fig = k => road('210 km', k >= 1 ? '3,5 h' : '8 h → 11 h 30', { v: k >= 2 ? 'v = 60 km/h' : 'v = ?', label: 'Fès → Rabat' });
    T.ensemble.fig = road('2,4 km', '12 min', { v: 'v = ?' });
    T.practice.levels.forEach((L, i) => wrap(L, d => road(`${S3(d[0])} ${i ? 'km' : 'm'}`, `${n(d[1])} ${i === 0 ? 's' : i === 1 ? 'h' : 'min'}`, { v: 'v = ?' })));
    T.life.fig = road('≈ 200 km', '50 min', { v: 'v = ?', label: 'Tanger → Kénitra' });
    T.challenge.fig = road('2 × 400 m', '80 s + 100 s', { v: 'v = ?' });
  }
  if (t === 2) {
    T.keywords[2].fig = speedo('10 m/s', '36 km/h'); T.keywords[3].fig = speedo('72 km/h', '20 m/s', { deg: 100 });
    T.target.fig = speedo('m/s  × 3,6 →', '← ÷ 3,6  km/h');
    T.retiens[0].explore = { title: 'Change la vitesse', ar: 'غيّر السرعة', inputs: [{ id: 'v', label: 'v', min: 1, max: 50, step: 1, value: 10, unit: 'm/s' }],
      draw: v => speedo(`${v.v} m/s`, `${n(v.v * 3.6)} km/h`, { deg: v.v * 3.6 }), say: v => `${v.v} × 3,6 = ${n(v.v * 3.6)} km/h.`,
      goal: { text: 'Défi : trouve la vitesse en m/s qui fait 90 km/h.', test: v => v.v === 25 } };
    T.retiens[1].fig = speedo('guépard 30 m/s', '= 108 km/h', { deg: 108 });
    T.example.fig = k => speedo('35 m/s', k >= 1 ? '= 126 km/h > 120' : '= ? km/h', { deg: 126, label: 'Le radar' });
    T.ensemble.fig = speedo('9 m/s', '30 km/h : qui va plus vite ?', { deg: 32 });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 1 ? speedo(`${d[0]} km/h`, '? m/s', { deg: d[0] }) : speedo(`${d[0]} m/s`, '? km/h', { deg: d[0] * 3.6 })));
    T.life.fig = speedo('30 m/s', '? km/h', { deg: 108, label: 'Le guépard' });
    T.challenge.fig = speedo('340 m/s', '? km/h', { deg: 180, label: 'Le son' });
  }
  if (t === 3) {
    T.keywords[0].fig = stop(20, 0.01, { b: '', t: '1 s de réaction' }); T.keywords[1].fig = stop(20, 25, { b: '', t: 'DR = v × t' });
    T.keywords[2].fig = stop(20, 25, { a: '', t: 'DF' }); T.keywords[3].fig = stop(20, 25);
    T.keywords[4].fig = stop(40, 25, { a: 'DR 40 m', t: '2 s de réaction : DA = 65 m' }); T.keywords[5].fig = stop(20, 40, { t: 'route mouillée : DF plus longue' });
    T.target.fig = stop(20, 25, { t: 'DA = DR + DF' });
    T.retiens[1].explore = { title: 'Change la vitesse et la réaction', ar: 'غيّر السرعة ورد الفعل',
      inputs: [{ id: 'v', label: 'v', min: 18, max: 126, step: 18, value: 72, unit: 'km/h' }, { id: 'r', label: 't', min: 0.5, max: 3, step: 0.5, value: 1, unit: 's' }],
      draw: v => stop(v.v / 3.6 * v.r, 25 * (v.v / 72) ** 2), say: v => `DR = ${n(v.v / 3.6)} × ${n(v.r)} = ${n(v.v / 3.6 * v.r)} m ; DF ≈ ${n(25 * (v.v / 72) ** 2)} m.`,
      goal: { text: 'Défi : trouve une situation où DA dépasse 100 m.', test: v => v.v / 3.6 * v.r + 25 * (v.v / 72) ** 2 > 100 } };
    T.retiens[0].fig = stop(25, 40);
    T.example.fig = k => stop(20, 25, { a: k >= 1 ? 'DR 20 m' : 'DR ?', t: k >= 2 ? 'DA = 45 m' : 'DA = ?' });
    T.ensemble.fig = stop(30, 14, { a: 'DR ?', t: 'DA = ?' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? stop(d[0] / 3.6 * d[1], 0.01, { a: 'DR ?', b: '', t: `${d[0]} km/h · ${d[1]} s` }) : i === 1 ? stop(d[0], d[2], { a: 'DR ?', t: 'DA = ?' }) : stop(d[0] / 3.6, d[2], { a: 'DR ?', t: 'DA = ?' })));
    T.life.fig = stop(10, 6, { a: 'DR ?', b: 'DF 6 m', t: 'ballon à 20 m', label: 'Devant une école' });
    T.challenge.fig = stop(0.01, 14, { a: '', t: '50 km/h → 100 km/h : DF ?' });
  }
}
