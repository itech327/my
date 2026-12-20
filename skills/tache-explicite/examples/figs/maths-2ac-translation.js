/* figures · translation et vecteurs 2AC: a figure slid along a vector, equal vectors, vectors on a grid */
{
  const T = TASK, t = T.meta.tache, n = K.n, V = s => (String(s).match(/\(\s*[−-]?\d+\s*;\s*[−-]?\d+\s*\)/g) || []).map(z => z.replace(/[()\s]/g, '').replace(/−/g, '-').split(';').map(Number));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, q.text || q.expr || ''); } catch (e) { } return q; }; };
  /* a polygon and its image by the vector (dx, dy) in figure units */
  const slide = (pts, dx, dy, o = {}) => { const img = pts.map(p => [p[0] + dx, p[1] + dy]); let s = G.poly(pts, { fill: 'blue', op: 0.3, w: 2.2 }) + G.poly(img, { fill: 'heat', op: 0.3, w: 2.2, fx: 'appear' });
    pts.forEach((p, i) => s += G.arrow(p[0], p[1], img[i][0], img[i][1], { c: 'soft', w: 1.4, head: 7, dash: 1 }));
    s += G.arrow(pts[0][0], pts[0][1], img[0][0], img[0][1], { c: 'heat', w: 2.8 }) + (o.lv ? G.text((pts[0][0] + img[0][0]) / 2, (pts[0][1] + img[0][1]) / 2 - 8, o.lv, { size: 13, bold: true }) : '');
    (o.names || []).forEach((nm, i) => { s += G.text(pts[i][0] - 10, pts[i][1] + 16, nm, { size: 12, bold: true }) + G.text(img[i][0] + 10, img[i][1] + 16, nm + '′', { size: 12, bold: true }); });
    return G.svg(320, o.h || 200, s + (o.extra || ''), { label: o.label || 'Une figure et son image par translation' }); };
  const pg = (ab, ad, o = {}) => { const A = [40, 160], B = [40 + ab, 160], D = [40 + 50, 160 - ad], C = [D[0] + ab, D[1]]; let s = G.poly([A, B, C, D], { fill: 'card', w: 2 }) + G.arrow(...A, ...B, { c: 'blue', w: 3 }) + G.arrow(...D, ...C, { c: 'blue', w: 3 });
    s += G.label([A[0] - 10, A[1] + 14], o.n?.[0] || 'A') + G.label([B[0] + 10, B[1] + 14], o.n?.[1] || 'B') + G.label([C[0] + 10, C[1] - 6], o.n?.[2] || 'C') + G.label([D[0] - 10, D[1] - 6], o.n?.[3] || 'D');
    s += (o.lab ? G.text((A[0] + B[0]) / 2, 182, o.lab, { size: 13, bold: true }) : '') + (o.lad ? G.text((A[0] + D[0]) / 2 - 10, (A[1] + D[1]) / 2, o.lad, { size: 13, bold: true, anchor: 'end' }) : '') + (o.ldc ? G.text((D[0] + C[0]) / 2, D[1] - 10, o.ldc, { size: 13, bold: true }) : '');
    return G.svg(320, 196, s, { label: o.label || 'Vecteurs égaux : parallélogramme' }); };
  const chain = (vs, o = {}) => { const ps = [[0, 0]]; vs.forEach(v => ps.push([ps[ps.length - 1][0] + v[0], ps[ps.length - 1][1] + v[1]])); const xs = ps.map(p => p[0]), ys = ps.map(p => p[1]);
    const arrows = vs.map((v, i) => [ps[i], ps[i + 1], { c: ['blue', 'heat', 'ok'][i % 3] }]); if (o.sum) arrows.push([ps[0], ps[ps.length - 1], { c: 'glow', w: 3.4, dash: 1 }]);
    return K.plane(Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1, { arrows, unit: false, pts: (o.names || []).map((t, i) => ({ x: ps[i][0], y: ps[i][1], t })), label: o.label || 'Vecteurs bout à bout', maxh: 200 }); };
  if (t === 1) {
    const tri = [[30, 150], [90, 150], [50, 100]];
    T.keywords[0].fig = G.svg(320, 80, G.arrow(40, 50, 260, 30, { c: 'heat', w: 3 }) + G.text(150, 24, 'u', { size: 15, bold: true }), { small: 1, label: 'Un vecteur' }); T.keywords[1].fig = slide(tri, 150, -40, { h: 170 });
    T.target.fig = slide(tri, 150, -40, { names: ['A', 'B', 'C'], lv: 'u' });
    T.retiens[0].explore = { title: 'Fais glisser le triangle', ar: 'زحلق المثلث', inputs: [{ id: 'x', label: '→', min: 0, max: 180, step: 10, value: 120 }, { id: 'y', label: '↑', min: -60, max: 40, step: 10, value: -40 }],
      handles: [{ at: v => [30 + v.x, 150 + v.y], move: (v, x, y) => ({ x: x - 30, y: y - 150 }) }],
      draw: v => slide(tri, v.x, v.y, { names: ['A', 'B', 'C'] }), say: v => 'AA′ = BB′ = CC′ : tous les points glissent de la même façon. Longueurs et angles ne changent pas.' };
    T.retiens[1].fig = slide([[30, 150], [100, 150], [100, 110], [30, 110]], 150, -30, { names: ['A', 'B', 'C', 'D'] });
    T.example.fig = k => slide([[20, 170], [110, 170], [110, 110], [20, 110]], 150, -60, { names: ['A', 'B', 'C', 'D'], lv: k >= 3 ? 'AA′ = 9 cm' : '9 cm', extra: G.text(65, 196, '6 cm × 4 cm', { size: 12, bold: true }) });
    T.ensemble.fig = G.svg(320, 190, G.circle(80, 100, 45, { fill: 'blue', op: 0.3, w: 2 }) + G.circle(240, 100, 45, { fill: 'heat', op: 0.3, w: 2, fx: 'appear' }) + G.arrow(80, 100, 240, 100, { c: 'heat', w: 2.8 }) + G.text(160, 92, '10 cm', { size: 13, bold: true }) + G.text(80, 160, 'r = 3,5', { size: 12, bold: true }) + G.text(240, 160, 'r = ?', { size: 12, bold: true }), { label: 'Un cercle translaté' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => slide(tri, 150, -40, { names: ['A', 'B', 'C'], lv: (e.match(/vecteur[^.;]*?(\d+(?:,\d+)?) cm/) || e.match(/AA′ = ([\d,]+)/) || [])[1] ? n((e.match(/vecteur[^.;]*?(\d+(?:,\d+)?) cm/) || e.match(/AA′ = ([\d,]+)/))[1].replace(',', '.') * 1) + ' cm' : '' })));
    T.life.fig = slide([[20, 130], [90, 130], [90, 90], [20, 90]], 190, 0, { lv: '3 m', extra: G.text(55, 150, '70 cm', { size: 12, bold: true }) + G.text(245, 150, '?', { size: 13, bold: true }) + G.line(10, 132, 310, 132, { c: 'soft', w: 3 }), label: 'Une valise sur un tapis roulant' });
  }
  if (t === 2) {
    T.keywords[0].fig = pg(170, 90); T.keywords[1].fig = pg(170, 90);
    T.target.fig = pg(170, 90, { lab: 'AB', ldc: 'DC' });
    T.retiens[0].explore = { title: 'Déplace D', ar: 'حرّك D', inputs: [{ id: 'h', label: 'hauteur', min: 40, max: 130, step: 10, value: 90 }], draw: v => pg(170, v.h, { lab: '9 cm', ldc: '9 cm' }), say: v => 'Vecteur AB = vecteur DC : même direction, même sens, même longueur. ABCD est un parallélogramme.' };
    T.retiens[1].fig = G.svg(320, 120, G.arrow(40, 40, 200, 40, { c: 'blue', w: 3 }) + G.arrow(200, 90, 40, 90, { c: 'heat', w: 3 }) + G.text(120, 30, 'AB', { size: 13, bold: true }) + G.text(120, 112, 'BA = opposé', { size: 13, bold: true }), { label: 'Vecteur opposé' });
    T.example.fig = k => pg(200, 100, { n: ['M', 'N', 'P', 'Q'], lab: '9 cm', lad: '4,5 cm', ldc: k >= 1 ? '9 cm' : '?' }); T.ensemble.fig = pg(200, 110, { n: ['R', 'S', 'T', 'U'], lab: '12', lad: '7', ldc: '?' });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const m = e.match(/AB = ([\d,]+) cm et (AD|BC) = ([\d,]+)/); return m ? pg(Math.min(220, +m[1].replace(',', '.') * 9), Math.min(120, +m[3].replace(',', '.') * 9), { lab: m[1] + ' cm', lad: m[2] === 'AD' ? m[3] + ' cm' : '', ldc: '?' }) : ''; }));
    T.life.fig = pg(200, 90, { lab: '45 cm', lad: '30 cm', label: 'Un cadre' }); T.challenge.fig = pg(180, 80, { lab: '16 cm', lad: '?' });
  }
  if (t === 3) {
    T.keywords[0].fig = chain([[3, -2], [-1, 5]], { sum: 1 }); T.keywords[1].fig = T.keywords[0].fig;
    T.target.fig = chain([[3, -2], [-1, 5]], { sum: 1, names: ['A', 'B', 'C'] });
    T.retiens[0].explore = { title: 'Change le deuxième déplacement', ar: 'غيّر الانتقال الثاني', inputs: [{ id: 'x', label: '→', min: -5, max: 5, value: -1 }, { id: 'y', label: '↑', min: -5, max: 5, value: 5 }],
      draw: v => chain([[3, -2], [v.x, v.y]], { sum: 1, names: ['A', 'B', 'C'] }), say: v => `(3 ; −2) + (${n(v.x)} ; ${n(v.y)}) = (${n(3 + v.x)} ; ${n(v.y - 2)}).`, goal: { text: 'Défi : reviens au départ (vecteur nul).', test: v => v.x === -3 && v.y === 2 } };
    T.retiens[1].fig = chain([[4, 1], [-4, -1]], { names: ['A', 'B'] });
    T.example.fig = k => chain([[3, -2], [-1, 5]], { sum: k >= 2, names: ['A', 'B', 'C'] }); T.ensemble.fig = chain([[6, -4], [-9, 1]], { sum: 0 });
    T.practice.levels.forEach(L => wrap(L, (q, e) => { const v = V(e); if (v.length >= 2 && /AB/.test(e)) return chain(v, { names: ['A', 'B', 'C'] }); if (v.length >= 2) { const M = v[0], E = [M[0] + v[1][0], M[1] + v[1][1]]; return K.plane(Math.min(M[0], E[0], 0) - 1, Math.max(M[0], E[0], 0) + 1, Math.min(M[1], E[1], 0) - 1, Math.max(M[1], E[1], 0) + 1, { pts: [{ x: M[0], y: M[1], t: 'M' }, { x: E[0], y: E[1], t: '?', c: 'glow' }], arrows: [[M, E]], maxh: 200 }); }
      const ab = (e.match(/AB ([−-]?\d+), BC ([−-]?\d+), CD ([−-]?\d+)/) || []).slice(1).map(x => +x.replace('−', '-')); if (!ab.length) return ''; const ps = [0]; ab.forEach(x => ps.push(ps[ps.length - 1] + x)); return K.line(Math.min(...ps) - 1, Math.max(...ps) + 1, { step: 1, every: 2, stack: true, jumps: ab.map((x, i) => ({ from: ps[i], to: ps[i + 1], label: ['AB', 'BC', 'CD'][i], c: ['blue', 'heat', 'ok'][i] })), marks: [{ v: ps[0], label: 'A' }, { v: ps[3], label: 'D ?', c: 'glow', up: false }] }); }));
    T.life.fig = chain([[5, 2], [-3, -6]], { sum: 1 }); T.challenge.fig = chain([[3, -2], [4, 7]], { names: ['A', 'B', 'C'] });
  }
}
