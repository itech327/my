/* figures · Pythagore et trigonométrie 3AC */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  const sq3 = (a, b, c, o = {}) => { const k = 70 / Math.max(a, b, c), A = [140, 140], B = [140 + a * k, 140], cosA = (a * a + b * b - c * c) / (2 * a * b), C = G.at(A[0], A[1], Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI, b * k);
    const sq = (P, Q, col, lab) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], R = [Q[0] + dy, Q[1] - dx], S = [P[0] + dy, P[1] - dx]; return G.poly([P, Q, R, S], { fill: col, op: 0.28, c: col, w: 1.4 }) + G.text((P[0] + R[0]) / 2, (P[1] + R[1]) / 2 + 5, lab, { size: 12, bold: true }); };
    let s = sq(B, A, 'blue', o.la ?? n(a * a)) + sq(A, C, 'heat', o.lb ?? n(b * b)) + sq(C, B, 'ok', o.lc ?? n(Math.round(c * c * 100) / 100)) + G.poly([A, B, C], { fill: 'card', w: 2.4 }); if (Math.abs(a * a + b * b - c * c) < 1e-6) s += G.right(A, B, C, 9);
    return G.svg(320, 250, s, { label: o.label || 'Les carrés construits sur les côtés' }).replace('viewBox="0 0 320 250"', 'viewBox="20 -10 300 260"'); };
  /* right triangle at A, angle at B marked, sides named relative to B */
  const trig = (ab, ac, o = {}) => { const f = K.rtri(ab, ac, { la: o.la, lb: o.lb, lc: o.lc }), sh = o.lb && String(o.lb).length > 4 ? String(o.lb).length * 7.5 - 22 : 0, sc = Math.min((230 - sh) / ab, 140 / ac), B = [50 + sh + ab * sc, 164];
    return f.replace('</svg>', G.arc(B[0], B[1], 30, 180 - Math.atan2(ac, ab) * 180 / Math.PI, 180, { fill: 'glow', op: 0.7 }) + (o.ang ? G.text(B[0] - 46, 150, o.ang, { size: 12, bold: true }) : '') + '</svg>'); };
  if (t === 1) {
    T.keywords[1].fig = K.rtri(4, 3, { la: '', lb: '', lc: 'hypoténuse' }); T.keywords[2].fig = sq3(4, 3, 5);
    T.target.fig = K.rtri(4.5, 6, { la: '4,5 cm', lb: '6 cm', lc: '?' });
    T.retiens[0].explore = { title: 'Change les côtés', ar: 'غيّر الأضلاع', inputs: [{ id: 'a', label: 'AB', min: 1, max: 9, value: 4 }, { id: 'b', label: 'AC', min: 1, max: 9, value: 3 }],
      draw: v => sq3(v.a, v.b, Math.hypot(v.a, v.b)), say: v => `BC² = ${v.a}² + ${v.b}² = ${v.a * v.a + v.b * v.b}, BC = √${v.a * v.a + v.b * v.b} ≈ ${n(Math.round(Math.hypot(v.a, v.b) * 100) / 100)}.` };
    T.retiens[1].fig = K.rtri(7, 24, { la: '7', lb: '?', lc: '25' });
    T.example.fig = k => K.rtri(4.5, 6, { la: '4,5 cm', lb: '6 cm', lc: k >= 4 ? '7,5 cm' : '?' }); T.ensemble.fig = K.rtri(7, 24, { la: '7', lb: '?', lc: '25' });
    T.practice.levels.forEach(L => wrap(L, (q, d, e) => /BC = /.test(e) ? K.rtri(d[1], Math.sqrt(Math.max(1, d[0] * d[0] - d[1] * d[1])), { la: n(d[1]), lb: '?', lc: n(d[0]) }) : K.rtri(d[0], d[1], { la: n(d[0]), lb: n(d[1]), lc: /√n/.test(e) ? '√n' : '?' })));
    T.life.fig = K.rtri(3, 4, { la: '3 m', lb: '?', lc: '5 m', names: ['', '', ''], label: 'Une échelle contre un mur' }); T.challenge.fig = K.rtri(5, 5, { la: 'c', lb: 'c', lc: '10 cm' });
  }
  if (t === 2) {
    T.keywords[1].fig = sq3(4, 3, 5); T.keywords[0].fig = sq3(4, 3, 5);
    T.target.fig = sq3(2.4, 3.2, 4, { la: '?', lb: '?', lc: '?' });
    T.retiens[0].explore = { title: 'Change le plus grand côté', ar: 'غيّر الضلع الأكبر', inputs: [{ id: 'c', label: 'RT', min: 3.4, max: 5.4, step: 0.2, value: 4.4 }],
      draw: v => sq3(2.4, 3.2, v.c, { la: '5,76', lb: '10,24', lc: n(Math.round(v.c * v.c * 100) / 100) }), say: v => Math.abs(v.c - 4) < 1e-9 ? '5,76 + 10,24 = 16 = RT² : rectangle.' : `5,76 + 10,24 = 16 ≠ ${n(Math.round(v.c * v.c * 100) / 100)} : pas rectangle.`, goal: { text: 'Défi : rends le triangle rectangle.', test: v => Math.abs(v.c - 4) < 1e-9 } };
    T.retiens[1].fig = sq3(4, 3, 6, { lc: '36' });
    T.example.fig = k => sq3(2.4, 3.2, 4, k >= 3 ? { la: '5,76', lb: '10,24', lc: '16' } : { la: '?', lb: '?', lc: '?' }); T.ensemble.fig = sq3(20, 21, 29, { la: '?', lb: '?', lc: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, d) => { const s = d.slice(0, 3).sort((x, y) => x - y); return s[0] + s[1] > s[2] ? sq3(s[0], s[1], s[2], { la: '?', lb: '?', lc: '?' }) : G.svg(320, 60, G.text(160, 34, 'Ces longueurs ne forment pas de triangle', { size: 13, bold: true, c: 'heat-text' }), { label: 'Pas de triangle' }); }));
    T.life.fig = sq3(60, 80, 100, { la: '?', lb: '?', lc: '10 000' }); T.challenge.fig = K.rtri(9, 40, { la: '9', lb: '40', lc: 'x' });
  }
  if (t === 3) {
    T.keywords[0].fig = trig(4, 3, { lc: 'hypoténuse' }); T.keywords[1].fig = trig(4, 3, { la: 'adjacent' }); T.keywords[2].fig = trig(4, 3, { lb: 'opposé' });
    T.target.fig = trig(4, 3, { la: 'adjacent', lb: 'opposé', lc: 'hypoténuse' });
    T.retiens[0].explore = { title: 'Ouvre l’angle B', ar: 'افتح الزاوية B', inputs: [{ id: 'b', label: 'B', min: 10, max: 80, step: 5, value: 35, unit: '°' }],
      draw: v => { const r = v.b * Math.PI / 180; return trig(10 * Math.cos(r), 10 * Math.sin(r), { la: n(Math.round(10 * Math.cos(r) * 100) / 100), lb: n(Math.round(10 * Math.sin(r) * 100) / 100), lc: '10', ang: v.b + '°' }); },
      say: v => { const r = v.b * Math.PI / 180, f = x => n(Math.round(x * 100) / 100); return `cos ${v.b}° ≈ ${f(Math.cos(r))}, sin ${v.b}° ≈ ${f(Math.sin(r))}, tan ${v.b}° ≈ ${f(Math.tan(r))}.`; } };
    T.retiens[1].fig = trig(4, 3, { la: 'AB', lb: 'AC', lc: 'BC' });
    T.example.fig = k => trig(15, 20, { la: '15 cm', lb: k >= 4 ? '20 cm' : '?', lc: '25 cm' }); T.ensemble.fig = trig(9 * Math.cos(35 * Math.PI / 180), 9 * Math.sin(35 * Math.PI / 180), { lb: '?', lc: '9 cm', ang: '35°' });
    T.practice.levels.forEach(L => wrap(L, (q, d, e) => { const ang = (e.match(/angle B = (\d+)/) || [])[1]; if (ang) { const r = ang * Math.PI / 180, bc = d[0]; return trig(bc * Math.cos(r), bc * Math.sin(r), { lc: n(bc) + ' cm', lb: /AC/.test(e.split('Calcule')[1] || '') ? '?' : null, la: /AB/.test(e.split('Calcule')[1] || '') ? '?' : null, ang: ang + '°' }); }
      return d.length >= 3 ? trig(d[0], d[1], { la: n(d[0]), lb: n(d[1]), lc: n(d[2]) }) : ''; }));
    T.life.fig = trig(6 * Math.cos(10 * Math.PI / 180), 6 * Math.sin(10 * Math.PI / 180) * 3, { lb: '?', lc: '6 m', ang: '10°', names: ['', '', ''] }).replace('Triangle rectangle', 'Une rampe (hauteur agrandie pour la lisibilité)');
    T.challenge.fig = trig(8, 6, { la: '8', lc: '?', ang: 'tan B = 0,75' });
  }
}
