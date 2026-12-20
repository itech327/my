/* figures · droites parallèles 1AC: two lines and a secant */
{
  const T = TASK, t = T.meta.tache, n = K.n, deg = s => (String(s).match(/\d+(?:,\d+)?(?=\s*°)/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* (d) at y=60, (d′) at y=150, secant at angle th through A on (d); marks: { A: { ru: '55°' }, B: { ld: '?' } }; ru = right-up, lu, ld, rd */
  const par = (th, marks = {}, o = {}) => { const yA = 62, yB = 150, dx = (yB - yA) / Math.tan(th * Math.PI / 180), A = [o.ax || Math.min(290, 160 + dx / 2), yA], B = [A[0] - dx, yB], tilt = o.tilt || 0;
    let s = G.line(14, yA, 306, yA, { w: 2.4 }) + G.line(14, yB - tilt * 1.5, 306, yB + tilt * 1.5, { w: 2.4, c: o.dc || 'ink' }) + G.text(300, yA - 8, '(d)', { size: 13, bold: true, anchor: 'end' }) + G.text(300, yB - 8 + tilt * 1.5, '(d′)', { size: 13, bold: true, anchor: 'end' });
    const E1 = G.at(A[0], A[1], th, 52), E2 = G.at(B[0], B[1], th + 180, 40); s += G.seg(E1, E2, { w: 2.4, c: 'soft' }) + G.text(E1[0] + 6, E1[1] - 2, '(Δ)', { size: 13, bold: true, anchor: 'start' });
    const sector = { ru: [0, th], lu: [th, 180], ld: [180, 180 + th], rd: [180 + th, 360] }, cols = { ru: 'blue', lu: 'heat', ld: 'blue', rd: 'heat' };
    [['A', A], ['B', B]].forEach(([k, P]) => Object.entries(marks[k] || {}).forEach(([pos, lab]) => { const [a1, a2] = sector[pos], m = (a1 + a2) / 2, L = G.at(P[0], P[1], m, 40);
      s += `<g${lab === '?' ? ' class="fx-pulse"' : ''}>${G.arc(P[0], P[1], 22, a1, a2, { fill: o.col?.[k + pos] || cols[pos], op: 0.45 })}</g>` + (lab ? G.text(L[0], L[1] + 5, lab, { size: 13, bold: true }) : ''); }));
    s += G.dot(A) + G.dot(B) + G.text(A[0] + 8, A[1] + 18, 'A', { size: 13, bold: true }) + G.text(B[0] - 10, B[1] + 18, 'B', { size: 13, bold: true });
    return G.svg(320, 190, s, { label: o.label || 'Deux droites coupées par une sécante', small: o.small }); };
  if (t === 1) {
    T.keywords[0].fig = par(60, {}, { small: 1 }); T.keywords[1].fig = par(60, { A: { ld: '' }, B: { ru: '' } }, { small: 1 }); T.keywords[2].fig = par(60, { A: { ru: '' }, B: { ru: '' } }, { small: 1 });
    T.keywords[3].fig = par(60, { A: { lu: '' }, B: { rd: '' } }, { small: 1 }); T.keywords[4].fig = par(60, { A: { ru: '', ld: '' } }, { small: 1 }); T.keywords[5].fig = par(60, { A: { ru: '', lu: '' } }, { small: 1 });
    T.target.fig = par(55, { A: { ru: '55°' }, B: { ru: '?', lu: '?' } });
    T.retiens[0].explore = { title: 'Choisis un couple', ar: 'اختر زوجًا', inputs: [{ id: 'c', label: 'couple', min: 0, max: 2, value: 0 }],
      draw: v => par(55, [{ A: { ld: '' }, B: { ru: '' } }, { A: { ru: '' }, B: { ru: '' } }, { A: { lu: '' }, B: { rd: '' } }][v.c]),
      say: v => ['Alternes-internes : entre (d) et (d′), de part et d’autre de (Δ).', 'Correspondants : même position, en A et en B.', 'Alternes-externes : hors des deux droites, de part et d’autre.'][v.c] };
    T.retiens[1].explore = { title: 'Tourne la droite (d′)', ar: 'أدر المستقيم (d′)', inputs: [{ id: 'p', label: 'écart', min: -10, max: 10, value: 6 }],
      draw: v => par(55, { A: { ru: '55°' }, B: { ru: n(55 + v.p) + '°' } }, { tilt: v.p, dc: v.p ? 'heat' : 'ink' }), say: v => v.p ? `(d′) n’est pas parallèle : les correspondants valent 55° et ${55 + v.p}°.` : '(d) // (d′) : les correspondants sont égaux.',
      goal: { text: 'Défi : rends (d′) parallèle à (d).', test: v => v.p === 0 } };
    T.example.fig = k => par(55, { A: { ru: '55°' }, B: { lu: k >= 3 ? '125°' : '?' } });
    T.ensemble.fig = par(52, { A: { lu: '128°' }, B: { ru: '?', lu: '?' } });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const a = deg(e)[0], th = a > 90 ? 180 - a : a, big = a > 90; const pos = big ? 'lu' : 'ru';
      return i === 0 ? par(th, { A: { [pos]: n(a) + '°' }, B: { [pos]: '?' } }) : i === 1 ? par(th, { A: { [big ? 'rd' : 'ld']: n(a) + '°' }, B: { [big ? 'lu' : 'ru']: '?' } }) : par(th, { A: { [pos]: n(a) + '°', [big ? 'ru' : 'lu']: '?' } }); }));
    T.life.fig = par(63, { A: { ru: '63°' }, B: { ru: '?' } }, { label: 'Une route coupe deux rails' }).replace(/\(d′\)/, 'rail 2').replace(/\(d\)/, 'rail 1').replace(/\(Δ\)/, 'route');
    T.challenge.fig = par(60, { A: { ld: '3x + 10' }, B: { ru: '5x − 30' } });
  }
  if (t === 2) {
    T.keywords[0].fig = par(60, { A: { ld: '' }, B: { ru: '' } }, { small: 1 }); T.keywords[2].fig = par(60, { A: { ld: '' }, B: { lu: '' } }, { small: 1 });
    T.target.fig = par(72, { A: { ld: '72°' }, B: { ru: '72°' } });
    T.retiens[0].explore = { title: 'Ajuste l’angle en B', ar: 'عدّل الزاوية في B', inputs: [{ id: 'b', label: 'angle en B', min: 60, max: 84, value: 75, unit: '°' }],
      draw: v => par(72, { A: { ld: '72°' }, B: { ru: v.b + '°' } }, { tilt: v.b - 72, dc: v.b === 72 ? 'ok' : 'heat' }), say: v => v.b === 72 ? 'Alternes-internes égaux : (d) // (d′).' : `${v.b}° ≠ 72° : les droites ne sont pas parallèles.`,
      goal: { text: 'Défi : rends les droites parallèles.', test: v => v.b === 72 } };
    T.retiens[1].fig = par(65, { A: { ld: '115°'.replace('115', '65') }, B: { lu: '115°' } });
    T.example.fig = k => par(46, { A: { ld: '134°'.replace('134', '46') }, B: { lu: '134°' } }, { dc: k >= 3 ? 'ok' : 'ink' });
    T.ensemble.fig = par(87, { A: { ld: '3x°' }, B: { ru: '87°' } });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const a = deg(e)[0] || 60, th = a > 90 ? 180 - a : a;
      const big = a > 90; return i === 0 ? par(th, { A: { [big ? 'rd' : 'ld']: n(a) + '°' }, B: { [big ? 'lu' : 'ru']: '?' } }) : i === 1 ? par(th, big ? { A: { rd: n(a) + '°' }, B: { ru: '?' } } : { A: { ld: n(a) + '°' }, B: { lu: '?' } }) : par(70, { A: { ru: '?' }, B: { ru: e.match(/\(([^)]*)\)°/)?.[1] || '?' } }); }));
    T.life.fig = par(68, { A: { lu: '?' }, B: { ru: '68°' } }, { label: 'Deux étagères et un montant' }).replace(/\(d′\)/, 'étagère du bas').replace(/\(d\)/, 'étagère du haut').replace(/\(Δ\)/, 'montant');
    T.challenge.fig = par(70, { A: { ld: '2x + 10' }, B: { lu: '3x − 30' } });
  }
  if (t === 3) {
    /* triangle ABC with the parallel to (BC) through A; angles b at B and c at C */
    const tp = (b, c, lab = {}, o = {}) => { let B = [40, 170], C = [280, 170], A = G.apex(B, C, b, c); if (A[1] < 44) { const k = (170 - 44) / (170 - A[1]), m = (B[0] + C[0]) / 2; B = [m - 120 * k, 170]; C = [m + 120 * k, 170]; A = G.apex(B, C, b, c); } let s = G.line(14, A[1], 306, A[1], { w: 2.2, c: 'blue', dash: 1 }) + G.text(300, A[1] - 8, '(d)', { size: 13, bold: true, anchor: 'end' }) + G.poly([A, B, C], { fill: 'card', w: 2.4 });
      s += G.arc(B[0], B[1], 26, 0, b, { fill: 'blue', op: 0.45 }) + G.arc(C[0], C[1], 26, 180 - c, 180, { fill: 'heat', op: 0.45 }) + G.arc(A[0], A[1], 24, 180 + b, 360 - c, { fill: 'glow', op: 0.6 });
      if (o.report) s += G.arc(A[0], A[1], 30, 180, 180 + b, { fill: 'blue', op: 0.45, fx: 'appear' }) + G.arc(A[0], A[1], 30, 360 - c, 360, { fill: 'heat', op: 0.45, fx: 'appear' });
      const t2 = (P, a, txt) => txt ? G.text(...G.at(P[0], P[1], a, 44).map((v, i) => v + (i ? 5 : 0)), txt, { size: 13, bold: true }) : '';
      s += t2(B, b / 2, lab.b ?? b + '°') + t2(C, 180 - c / 2, lab.c ?? c + '°') + t2(A, 270 + (b - c) / 2, lab.a ?? '?') + (o.report ? t2(A, 180 + b / 2, lab.rb ?? '') + t2(A, 360 - c / 2, lab.rc ?? '') : '');
      s += G.label([A[0], A[1] - 10], 'A') + G.label([B[0] - 12, B[1] + 6], 'B') + G.label([C[0] + 12, C[1] + 6], 'C');
      return G.svg(320, 200, s, { label: o.label || 'Triangle et parallèle à (BC) par A' }); };
    const trap = (a, d, lab = {}) => { const h = 100, off = Math.max(0, -h / Math.tan(d * Math.PI / 180)), D = [30 + off, 160], Cc = [290, 160], A = [D[0] + h / Math.tan(d * Math.PI / 180), 60], B = [Cc[0] - h / Math.tan((lab.cAng || 70) * Math.PI / 180), 60];
      let s = G.poly([A, B, Cc, D], { fill: 'card', w: 2.4 }) + G.seg(A, B, { c: 'blue', w: 3 }) + G.seg(D, Cc, { c: 'blue', w: 3 });
      s += G.angle(A, D, B, { label: lab.A ?? n(a) + '°' }) + G.angle(D, Cc, A, { label: lab.D ?? '?', fill: 'heat' }) + G.label([A[0] - 6, A[1] - 10], 'A') + G.label([B[0] + 6, B[1] - 10], 'B') + G.label([Cc[0] + 10, Cc[1] + 8], 'C') + G.label([D[0] - 10, D[1] + 8], 'D');
      return G.svg(320, 190, s, { label: 'Trapèze ABCD, (AB) // (DC)' }); };
    T.keywords[0].fig = tp(60, 50, { a: '', b: '', c: '' }).replace('class="fig"', 'class="fig small"'); T.keywords[2].fig = tp(60, 50, { a: '', b: '', c: '' }, { report: 1 }).replace('class="fig"', 'class="fig small"');
    T.keywords[5].fig = trap(110, 70, { A: '', D: '' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = tp(48, 67, {}, { report: 1 });
    T.retiens[0].explore = { title: 'Déforme le triangle', ar: 'شوّه المثلث', inputs: [{ id: 'b', label: 'B̂', min: 20, max: 100, value: 55, unit: '°' }, { id: 'c', label: 'Ĉ', min: 20, max: 70, value: 50, unit: '°' }],
      draw: v => tp(v.b, v.c, { a: 180 - v.b - v.c + '°', rb: v.b + '°', rc: v.c + '°' }, { report: 1 }), say: v => `En A : ${v.b}° + ${180 - v.b - v.c}° + ${v.c}° = 180°, un angle plat.` };
    T.retiens[1].fig = trap(70, 110, { A: '70°', D: '110°' });
    T.example.fig = k => tp(48, 67, { a: k >= 4 ? '65°' : '?', rb: k >= 1 ? '48°' : '', rc: k >= 2 ? '67°' : '' }, { report: k >= 1 });
    T.ensemble.fig = trap(104, 76, { A: '104°', D: '?' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, e) => { const d = deg(e); return i === 0 ? trap(d[0], 180 - d[0]) : i === 1 ? tp(d[0], d[1], { rb: n(d[0]) + '°', rc: n(d[1]) + '°', b: '', c: '' }, { report: 1 }) : tp(d[1], 180 - d[0] - d[1], { a: n(d[0]) + '°', b: '', c: '?', rb: n(d[1]) + '°' }, { report: 1 }); }));
    T.life.fig = trap(148, 32, { A: '?', D: '32°' });
    T.challenge.fig = trap(120, 60, { A: '2 × D̂', D: 'D̂' });
  }
}
