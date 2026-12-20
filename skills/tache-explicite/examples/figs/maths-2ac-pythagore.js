/* figures · Pythagore et cosinus 2AC: squares on the sides, the angle and its sides */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  /* triangle with three given sides (a = AB, b = AC, c = BC), squares shown, right angle when exact */
  const sq3 = (a, b, c, o = {}) => { const k = 70 / Math.max(a, b, c), A = [140, 140], B = [140 + a * k, 140], cosA = (a * a + b * b - c * c) / (2 * a * b), C = G.at(A[0], A[1], Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI, b * k);
    const sq = (P, Q, col, lab) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], R = [Q[0] + dy, Q[1] - dx], S = [P[0] + dy, P[1] - dx]; return G.poly([P, Q, R, S], { fill: col, op: 0.28, c: col, w: 1.4 }) + G.text((P[0] + R[0]) / 2, (P[1] + R[1]) / 2 + 5, lab, { size: 12, bold: true }); };
    let s = sq(B, A, 'blue', o.la ?? n(a * a)) + sq(A, C, 'heat', o.lb ?? n(b * b)) + sq(C, B, 'ok', o.lc ?? n(c * c)) + G.poly([A, B, C], { fill: 'card', w: 2.4 });
    if (Math.abs(a * a + b * b - c * c) < 1e-6) s += G.right(A, B, C, 9);
    const vb = [A, B, C].flatMap(P => [P]); return G.svg(320, 250, s, { label: o.label || 'Les carrés construits sur les côtés' }).replace('viewBox="0 0 320 250"', 'viewBox="20 -10 300 260"'); };
  const tr = (a, b, o = {}) => K.rtri(a, b, o);
  if (t === 1) {
    T.keywords[1].fig = tr(4, 3, { la: '', lb: '', lc: 'hypoténuse', small: 1 }); T.keywords[0].fig = sq3(4, 3, 5, { la: '16', lb: '9', lc: '25' });
    T.target.fig = sq3(4, 3, 5, { la: 'AB²', lb: 'AC²', lc: 'BC²' });
    T.retiens[0].explore = { title: 'Change les côtés de l’angle droit', ar: 'غيّر ضلعي الزاوية القائمة', inputs: [{ id: 'a', label: 'AB', min: 1, max: 8, value: 4 }, { id: 'b', label: 'AC', min: 1, max: 8, value: 3 }],
      draw: v => sq3(v.a, v.b, Math.hypot(v.a, v.b), { lc: n(v.a * v.a + v.b * v.b) }), say: v => `${v.a}² + ${v.b}² = ${v.a * v.a} + ${v.b * v.b} = ${v.a * v.a + v.b * v.b} = BC², BC ≈ ${n(Math.round(Math.hypot(v.a, v.b) * 100) / 100)}.` };
    T.retiens[1].fig = tr(7, 24, { la: '7', lb: '?', lc: '25' });
    T.example.fig = k => tr(4.5, 6, { la: '4,5 cm', lb: '6 cm', lc: k >= 4 ? '7,5 cm' : '?' }); T.ensemble.fig = tr(7, 24, { la: '7', lb: '?', lc: '25' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => i === 1 ? tr(d[1], Math.sqrt(Math.max(1, d[0] * d[0] - d[1] * d[1])), { la: n(d[1]), lb: '?', lc: n(d[0]) }) : tr(d[0], d[1], { la: n(d[0]), lb: n(d[1]), lc: '?' })));
    T.life.fig = tr(3, 4, { la: '3 m', lb: '?', lc: '5 m', names: ['', '', ''], label: 'Une échelle contre un mur' }); T.challenge.fig = tr(5, 5, { la: 'c', lb: 'c', lc: '10 cm' });
  }
  if (t === 2) {
    T.keywords[0].fig = sq3(4, 3, 5, { la: '16', lb: '9', lc: '25' });
    T.target.fig = sq3(2.4, 3.2, 4, { la: '5,76', lb: '10,24', lc: '16' });
    T.retiens[0].explore = { title: 'Change le grand côté', ar: 'غيّر الضلع الأكبر', inputs: [{ id: 'c', label: 'grand côté', min: 4, max: 9, step: 0.5, value: 6 }],
      draw: v => sq3(4, 3, v.c, { lc: n(v.c * v.c) }), say: v => v.c * v.c === 25 ? '16 + 9 = 25 : le triangle est rectangle.' : `16 + 9 = 25 ≠ ${n(v.c * v.c)} : pas rectangle.`, goal: { text: 'Défi : rends le triangle rectangle.', test: v => v.c === 5 } };
    T.retiens[1].fig = sq3(4, 3, 6, { lc: '36' });
    T.example.fig = k => sq3(2.4, 3.2, 4, k >= 3 ? { la: '5,76', lb: '10,24', lc: '16' } : { la: '?', lb: '?', lc: '?' }); T.ensemble.fig = sq3(20, 21, 29, { la: '?', lb: '?', lc: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, d) => { const s = d.slice(-3).sort((x, y) => x - y); return s[0] + s[1] > s[2] ? sq3(s[0], s[1], s[2], { la: '?', lb: '?', lc: '?' }) : ''; }));
    T.life.fig = sq3(60, 80, 100, { la: '?', lb: '?', lc: '10 000' }); T.challenge.fig = tr(9, 40, { la: '9', lb: '40', lc: 'x' });
  }
  if (t === 3) {
    const cb = (a, b, o = {}) => { const f = K.rtri(a, b, o), sh = o.lb && String(o.lb).length > 4 ? String(o.lb).length * 7.5 - 22 : 0, B = 50 + sh + a * Math.min((230 - sh) / a, (190 - 50) / b); return f.replace('</svg>', G.arc(B, 164, 30, 180 - Math.atan2(b, a) * 180 / Math.PI, 180, { fill: 'glow', op: 0.7 }) + G.text(B - 40, 156, 'B', { size: 12, bold: true }) + '</svg>'); };
    T.keywords[0].fig = cb(4, 3, { la: 'adjacent', lc: 'hypoténuse', small: 1 });
    T.target.fig = cb(4, 3, { la: 'AB (adjacent)', lc: 'BC (hypoténuse)', label: 'cos B = AB ÷ BC' });
    T.retiens[0].explore = { title: 'Ouvre l’angle B', ar: 'افتح الزاوية B', inputs: [{ id: 'b', label: 'B', min: 15, max: 75, step: 5, value: 35, unit: '°' }],
      draw: v => cb(10 * Math.cos(v.b * Math.PI / 180), 10 * Math.sin(v.b * Math.PI / 180), { la: 'AB = ' + n(Math.round(10 * Math.cos(v.b * Math.PI / 180) * 100) / 100), lc: 'BC = 10' }),
      say: v => `cos ${v.b}° ≈ ${n(Math.round(Math.cos(v.b * Math.PI / 180) * 100) / 100)} : plus B s’ouvre, plus AB raccourcit.` };
    T.retiens[1].fig = cb(7, 19, { la: 'AB = 7', lc: 'BC = 20' });
    T.example.fig = k => cb(7, 18.7, { la: k >= 3 ? 'AB = 7' : 'AB = ?', lc: 'BC = 20', label: 'cos B = 0,35' }); T.ensemble.fig = cb(9, 7.9, { la: 'AB = 9', lc: '?', label: 'cos B = 0,75' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => /Calcule cos/.test(e) ? cb(d[0], d[1], { la: n(d[0]), lb: n(d[1]), lc: n(d[2]) }) : /AB = \d/.test(e) ? cb(d[0], d[0] * Math.tan(Math.acos(d[1])), { la: n(d[0]), lc: '?' }) : cb(d[0] * d[1], d[0] * Math.sin(Math.acos(d[1])), { la: '?', lc: n(d[0]) })));
    T.life.fig = cb(1, 3.87, { la: '?', lc: '4 m', names: ['', '', ''], label: 'Une échelle' }); T.challenge.fig = cb(6, 8, { la: 'AB', lb: 'AC = ?', lc: '10' });
  }
}
