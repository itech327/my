/* figures · loi d'Ohm 3AC */
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text)); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;

  /* a resistor with its voltmeter (parallel) and ammeter (series) */
  const circ = (r, u, i, o = {}) => G.svg(320, 190, G.rect(40, 40, 240, 110, { rx: 4, w: 2 }) + G.rect(130, 28, 60, 24, { rx: 3, fill: 'card', w: 2.4 }) + G.text(160, 22, r, { size: 13, bold: true, fx: pulse(r) }) +
    G.circle(60, 95, 18, { fill: 'card', w: 2 }) + G.text(60, 100, 'A', { size: 14, bold: true }) + G.text(60, 134, i, { size: 13, bold: true, fx: pulse(i) }) +
    G.line(130, 40, 130, 80, { c: 'soft' }) + G.line(190, 40, 190, 80, { c: 'soft' }) + G.line(130, 80, 190, 80, { c: 'soft' }) + G.circle(160, 80, 16, { fill: 'card', w: 2 }) + G.text(160, 85, 'V', { size: 14, bold: true }) +
    G.text(160, 118, u, { size: 14, bold: true, fx: pulse(u) }) + G.line(240, 150, 280, 150, { w: 6 }) + G.text(260, 175, 'générateur', { size: 11, c: 'soft' }), { label: o.label || 'Un conducteur ohmique, un voltmètre en dérivation, un ampèremètre en série' });
  /* U(I) characteristic */
  const carac = (R, pts, o = {}) => { const X = i => 40 + i / (o.imax || 0.1) * 250, Y = u => 160 - u / (o.umax || 20) * 140;
    return G.svg(320, 190, G.line(40, 160, 300, 160, { c: 'soft' }) + G.line(40, 160, 40, 14, { c: 'soft' }) + G.text(300, 178, 'I (A)', { size: 11, anchor: 'end' }) + G.text(46, 18, 'U (V)', { size: 11, anchor: 'start' }) +
      (R ? G.line(40, 160, X(o.imax || 0.1), Y(R * (o.imax || 0.1)), { c: 'blue', w: 2.4 }) : '') + pts.map(([i, u]) => G.dot([X(i), Y(u)], { c: 'heat' }) + G.text(X(i) + 6, Y(u) - 6, `(${n(i)} ; ${n(u)})`, { size: 11, anchor: 'start' })).join('') +
      (o.t ? G.text(180, 186, o.t, { size: 13, bold: true, fx: pulse(o.t) }) : ''), { label: o.label || 'Caractéristique U = f(I)' }); };
  if (t === 1) {
    T.keywords[0].fig = circ('R', '', ''); T.keywords[1].fig = circ('1 kΩ', '', ''); T.keywords[2].fig = circ('R', 'U (V)', '');
    T.keywords[3].fig = circ('R', '', 'I (A)'); T.keywords[4].fig = circ('100 Ω', '5 V', '0,05 A');
    T.target.fig = circ('R', 'U = R × I', 'I');
    T.retiens[0].explore = { title: 'Change R et I', ar: 'غيّر R و I', inputs: [{ id: 'r', label: 'R', min: 10, max: 500, step: 10, value: 200, unit: 'Ω' }, { id: 'i', label: 'I', min: 0.01, max: 0.1, step: 0.01, value: 0.03, unit: 'A' }],
      draw: v => circ(`${v.r} Ω`, `U = ${n(v.r * v.i)} V`, `${n(v.i)} A`), say: v => `U = ${v.r} × ${n(v.i)} = ${n(v.r * v.i)} V.`,
      goal: { text: 'Défi : obtiens 12 V de deux façons.', test: v => Math.abs(v.r * v.i - 12) < 1e-9 } };
    T.retiens[1].fig = circ('1,5 kΩ', '6 V', '4 mA');
    T.example.fig = k => circ('470 Ω', k >= 2 ? '9,4 V' : 'U = ?', k >= 1 ? '0,02 A' : '20 mA');
    T.ensemble.fig = circ('3,3 kΩ', 'U = ?', '2 mA');
    T.practice.levels.forEach((L, i) => wrap(L, d => circ(`${S3(d[0])} ${i === 2 ? 'kΩ' : 'Ω'}`, 'U = ?', `${n(d[1])} ${i ? 'mA' : 'A'}`)));
    T.life.fig = circ('150 Ω', 'U = ?', '20 mA', { label: 'Dans une manette' });
    T.challenge.fig = circ('100 Ω + 220 Ω', 'U = ?', '25 mA');
  }
  if (t === 2) {
    T.keywords[0].fig = circ('R = ?', '6 V', '0,02 A'); T.keywords[1].fig = circ('450 Ω', '9 V', 'I = ?');
    T.target.fig = circ('R = U ÷ I', 'U', 'I = U ÷ R');
    T.retiens[1].explore = { title: 'Change la résistance', ar: 'غيّر المقاومة', inputs: [{ id: 'r', label: 'R', min: 100, max: 1200, step: 100, value: 600, unit: 'Ω' }],
      draw: v => circ(`${S3(v.r)} Ω`, '12 V', `${n(12 / v.r * 1000)} mA`), say: v => `I = 12 ÷ ${S3(v.r)} = ${n(12 / v.r * 1000)} mA.`,
      goal: { text: 'Défi : quelle résistance donne 30 mA sous 12 V ?', test: v => v.r === 400 } };
    T.retiens[0].fig = circ('R = ?', '4,5 V', '0,015 A');
    T.example.fig = k => circ(k >= 2 ? '500 Ω' : 'R = ?', '7 V', k >= 1 ? '0,014 A' : '14 mA');
    T.ensemble.fig = circ('300 Ω ou 1,5 kΩ', '9 V', 'I = ?');
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? circ('R = ?', `${n(d[0])} V`, `${n(d[1])} A`) : circ(`${S3(d[1])} Ω`, `${d[0]} V`, 'I = ?')));
    T.life.fig = circ('R = ?', '7 V', '20 mA max', { label: 'Protéger une LED' });
    T.challenge.fig = circ('R = ?', '12 V → 4,5 V', '40 mA → ?');
  }
  if (t === 3) {
    T.keywords[0].fig = carac(200, [[0.05, 10]]); T.keywords[1].fig = carac(200, []); T.keywords[2].fig = carac(200, [[0.02, 4], [0.04, 8], [0.08, 16]]);
    T.keywords[4].fig = carac(0, [[0.02, 4]]);
    T.keywords[5].fig = G.svg(320, 190, G.line(40, 160, 300, 160, { c: 'soft' }) + G.line(40, 160, 40, 14, { c: 'soft' }) + G.poly([[40, 160], [100, 140], [160, 110], [220, 60], [280, 20]], { open: 1, c: 'heat', w: 2.4 }) + G.text(200, 140, 'lampe : pas une droite', { size: 12 }), { label: 'Caractéristique d’une lampe' });
    T.target.fig = carac(200, [[0.05, 10]], { t: 'R = U ÷ I' });
    T.retiens[0].fig = carac(220, [[0.01, 2.2], [0.02, 4.4], [0.04, 8.8]], { imax: 0.05, umax: 12 });
    T.retiens[1].explore = { title: 'Déplace le point', ar: 'حرّك النقطة', inputs: [{ id: 'i', label: 'I', min: 0.01, max: 0.08, step: 0.01, value: 0.05, unit: 'A' }],
      draw: v => carac(220, [[v.i, r2(220 * v.i)]], { imax: 0.08, umax: 18, t: `U = 220 × ${n(v.i)} = ${n(220 * v.i)} V` }), say: v => `U = 220 × ${n(v.i)} = ${n(220 * v.i)} V.`,
      goal: { text: 'Défi : quel I donne 11 V ?', test: v => Math.abs(v.i - 0.05) < 1e-9 } };
    T.example.fig = k => carac(k >= 2 ? 470 : 0, [[0.01, 4.7], [0.03, 14.1]], { imax: 0.035, umax: 18, t: k >= 3 ? '25 mA → 11,75 V' : k >= 2 ? 'R = 470 Ω' : 'R = ?' });
    T.ensemble.fig = carac(0, [[0.02, 2], [0.05, 5], [0.08, 8]], { imax: 0.12, umax: 14, t: 'R = ?' });
    T.practice.levels.forEach((L, i) => wrap(L, d => i === 0 ? carac(0, [[d[0], d[1]]], { imax: d[0] * 1.6, umax: d[1] * 1.6, t: 'R = ?' }) : i === 1 ? carac(0, [[d[0] / 1000, d[1]]], { imax: d[0] / 600, umax: d[1] * 1.6, t: 'R = ?' }) : carac(0, [[d[1] / 1000, d[0]]], { imax: d[2] / 900, umax: d[0] * d[2] / d[1] * 1.3, t: `${d[2]} mA → ?` })));
    T.life.fig = carac(0, [[0.012, 6]], { imax: 0.035, umax: 18, t: '30 mA → ?' });
    T.challenge.fig = carac(0, [[0.02, 6], [0.05, 6]], { imax: 0.06, umax: 10, t: 'R(A) − R(B) = ?' });
  }
}
