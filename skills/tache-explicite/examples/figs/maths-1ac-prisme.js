/* figures · pavé, prisme et cylindre 1AC */
{
  const T = TASK, t = T.meta.tache, n = K.n, nums = s => (String(s).match(/\d+(?:,\d+)?/g) || []).map(x => +x.replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); try { q.fig = fn(q, nums(q.text || q.expr), q.text || ''); } catch (e) { } return q; }; };
  const cm = x => n(x) + ' cm';
  /* unit cubes filling a box: l × w on the floor, layers up to k */
  const cubes = (l, w, h, k, o = {}) => { const s0 = Math.min(150 / (l + w * 0.5), 130 / (h + w * 0.5)), u = Math.max(8, s0), dx = u * 0.5, dy = -u * 0.5, x0 = (320 - l * u - w * dx) / 2, y0 = 180; let s = '';
    for (let z = 0; z < Math.min(k, h); z++) for (let j = w - 1; j >= 0; j--) for (let i = 0; i < l; i++) { const X = x0 + i * u + j * dx, Y = y0 - z * u + j * dy;
      s += G.poly([[X, Y], [X + u, Y], [X + u, Y - u], [X, Y - u]], { fill: z === Math.min(k, h) - 1 ? 'heat' : 'blue', op: 0.45, c: 'ink', w: 0.8 }) + G.poly([[X, Y - u], [X + u, Y - u], [X + u + dx, Y - u + dy], [X + dx, Y - u + dy]], { fill: 'glow', op: 0.5, c: 'ink', w: 0.8 }) +
        G.poly([[X + u, Y], [X + u + dx, Y + dy], [X + u + dx, Y - u + dy], [X + u, Y - u]], { fill: 'heat', op: 0.3, c: 'ink', w: 0.8 }); }
    return G.svg(320, 200, s + (o.lab ? G.text(160, 196, o.lab, { size: 14, bold: true }) : ''), { label: o.label || 'Des cubes unités' }); };
  /* right prism with a triangle or a rectangle base */
  const prism = (base, L, o = {}) => { const W = 320, H = 200, d = [150, -50]; let pts = base === 'tri' ? [[30, 170], [100, 170], [30, 110]] : [[30, 170], [110, 170], [110, 120], [30, 120]], s = '';
    const back = pts.map(p => [p[0] + d[0], p[1] + d[1]]);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], bq = back[(i + 1) % pts.length], bp = back[i]; s += G.poly([p, q, bq, bp], { fill: 'blue', op: 0.12, c: 'ink', w: 1.4 }); });
    s += G.poly(back, { fill: 'heat', op: 0.25, w: 2 }) + G.poly(pts, { fill: 'heat', op: 0.45, w: 2.2 }) + G.seg(pts[0], back[0], { c: 'ok', w: 3 }) + G.text((pts[0][0] + back[0][0]) / 2 - 6, (pts[0][1] + back[0][1]) / 2 + 22, o.lh || 'h', { size: 14, bold: true });
    if (o.lb) s += G.text(70, 190, o.lb, { size: 13, bold: true }); return G.svg(W, H, s + (o.extra || ''), { label: o.label || 'Prisme droit' }); };
  /* cylinder of radius r and height h, and its unrolled side */
  const cyl = (lr, lh, o = {}) => { const cx = o.unroll ? 80 : 160, rx = o.k && o.k < 0.6 ? 70 : 50, ry = 14, bot = 166, top = o.k ? bot - Math.max(30, Math.min(140, rx * o.k)) : 40; let s = G.rect(cx - rx, top, 2 * rx, bot - top, { fill: 'blue', op: 0.25, c: 'none' }) + G.line(cx - rx, top, cx - rx, bot, { w: 2.2 }) + G.line(cx + rx, top, cx + rx, bot, { w: 2.2 });
    s += `<ellipse cx="${cx}" cy="${bot}" rx="${rx}" ry="${ry}" fill="var(--blue)" fill-opacity=".25" stroke="var(--ink)" stroke-width="2.2"/>` + `<ellipse cx="${cx}" cy="${top}" rx="${rx}" ry="${ry}" fill="var(--heat)" fill-opacity=".45" stroke="var(--ink)" stroke-width="2.2"/>`;
    s += G.seg([cx, top], [cx + rx, top], { c: 'heat', w: 2.6 }) + G.dot([cx, top], { r: 3 }) + (lr ? G.text(cx + rx / 2, top - 20, lr, { size: 13, bold: true }) : '') + G.seg([cx + rx + 12, top], [cx + rx + 12, bot], { c: 'ok', w: 2.4 }) + (lh ? G.text(cx + rx + 18, (top + bot) / 2, lh, { size: 13, bold: true, anchor: 'start' }) : '');
    if (o.unroll) s += G.rect(170, top, 140, bot - top, { fill: 'blue', op: 0.25, w: 2.2, fx: 'appear' }) + G.text(240, top - 6, o.unroll, { size: 13, bold: true }) + G.text(240, (top + bot) / 2 + 5, o.inside || '', { size: 13, bold: true });
    return G.svg(320, 190, s, { label: o.label || 'Cylindre' }); };
  if (t === 1) {
    T.keywords[0].fig = K.box(5, 3, 2, { small: 1 }); T.keywords[1].fig = K.box(3, 3, 3, { small: 1 }); T.keywords[2].fig = cubes(3, 2, 2, 2).replace('class="fig"', 'class="fig small"');
    T.target.fig = K.box(5, 3, 4, { ll: 'L', lw: 'l', lh: 'h', label: 'V = L × l × h' });
    T.retiens[0].explore = { title: 'Empile les couches', ar: 'كدّس الطبقات', inputs: [{ id: 'k', label: 'couches', min: 1, max: 4, value: 1 }], draw: v => cubes(4, 3, 4, v.k, { lab: `${v.k} × (4 × 3) = ${12 * v.k} cubes` }),
      say: v => `Une couche = 4 × 3 = 12 cubes. ${v.k} couche${v.k > 1 ? 's' : ''} : ${12 * v.k} cm³.`, goal: { text: 'Défi : remplis le pavé de 4 × 3 × 4.', test: v => v.k === 4 } };
    T.retiens[1].fig = K.box(10, 10, 10, { ll: '10 cm', lw: '10 cm', lh: '10 cm', label: '1 L = 1 dm³ = 1 000 cm³' });
    T.example.fig = k => K.box(50, 30, 40, { ll: '50 cm', lw: '30 cm', lh: '40 cm', extra: k >= 3 ? G.text(160, 16, '60 000 cm³ = 60 L', { size: 14, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = K.box(32, 20, 12, { ll: '32 cm', lw: '20 cm', lh: '12 cm' });
    T.practice.levels.forEach(L => wrap(L, (q, d, e) => /Cube/.test(e) ? K.box(d[0], d[0], d[0], { ll: cm(d[0]), lw: cm(d[0]), lh: cm(d[0]) }) : d.length >= 3 ? K.box(d[0], d[1], d[2], { ll: cm(d[0]), lw: cm(d[1]), lh: cm(d[2]) }) : ''));
    T.life.fig = K.box(6, 4, 10, { ll: '6 cm', lw: '4 cm', lh: '10 cm', label: 'Une brique de jus' });
    T.challenge.fig = K.box(10, 6, 5, { ll: '10 cm', lw: '6 cm', lh: '?', label: 'V = 360 cm³' });
  }
  if (t === 2) {
    T.keywords[0].fig = prism('tri', 0).replace('class="fig"', 'class="fig small"'); T.keywords[1].fig = prism('rect', 0, { lh: '' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = prism('rect', 9, { lh: 'h', lb: 'base' });
    T.retiens[0].explore = { title: 'Déplie les faces latérales', ar: 'افرد الأوجه الجانبية', inputs: [{ id: 'h', label: 'h', min: 2, max: 10, value: 5, unit: 'cm' }],
      draw: v => { const P = [6, 4, 6, 4], tot = 20, u = 280 / tot; let s = '', x = 20; P.forEach((a, i) => { s += G.rect(x, 20, a * u, v.h * 14, { fill: i % 2 ? 'heat' : 'blue', op: 0.35, w: 1.6 }) + G.text(x + a * u / 2, 16, a + ' cm', { size: 12, bold: true }); x += a * u; });
        return G.svg(320, 40 + v.h * 14, s + G.text(14, 26 + v.h * 7, 'h', { size: 13, bold: true, anchor: 'end' }), { label: 'Les faces latérales dépliées' }); },
      say: v => `Aire latérale = périmètre × h = 20 × ${v.h} = ${20 * v.h} cm².` };
    T.retiens[1].fig = prism('tri', 15, { lh: 'h', lb: 'aire de la base' });
    T.example.fig = k => prism('rect', 9, { lh: '9 cm', lb: '6 cm × 4 cm', extra: k >= 3 ? G.text(220, 190, 'V = 216 cm³', { size: 14, bold: true, fx: 'appear' }) : '' });
    T.ensemble.fig = prism('tri', 15, { lh: '15', lb: '6, 8, 10' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d) => prism(i === 2 ? 'tri' : 'rect', 0, { lh: cm(d[d.length - 1]), lb: i === 2 ? `b = ${d[0]}, h = ${d[1]}` : `P = ${d[0]} cm` })));
    T.life.fig = prism('tri', 12, { lh: '12 cm', lb: '8 cm × 6 cm', label: 'Un bloc de fromage' });
    T.challenge.fig = prism('rect', 12, { lh: '12 cm', lb: 'P = ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = cyl('', '').replace('class="fig"', 'class="fig small"'); T.keywords[1].fig = cyl('r', '').replace('class="fig"', 'class="fig small"'); T.keywords[2].fig = cyl('', 'h').replace('class="fig"', 'class="fig small"');
    T.keywords[3].fig = cyl('r', 'h', { unroll: '2πr' }).replace('class="fig"', 'class="fig small"');
    T.target.fig = cyl('r', 'h', { unroll: '2 × π × r', inside: '× h' });
    T.retiens[0].explore = { title: 'Déroule la paroi', ar: 'افرد الجدار', inputs: [{ id: 'r', label: 'r', min: 1, max: 6, value: 3, unit: 'cm' }],
      draw: v => cyl('r = ' + v.r, 'h = 9', { unroll: n(Math.round(2 * 3.14 * v.r * 100) / 100) + ' cm', inside: n(Math.round(2 * 3.14 * v.r * 9 * 100) / 100) + ' cm²' }),
      say: v => `Aire latérale = 2 × 3,14 × ${v.r} × 9 = ${n(Math.round(2 * 3.14 * v.r * 9 * 100) / 100)} cm².` };
    T.retiens[1].fig = cyl('r', 'h', { label: 'V = π × r² × h' });
    T.example.fig = k => cyl(k >= 1 ? 'r = 4' : 'D = 8', '11 cm', { k: 11 / 4 });
    T.ensemble.fig = cyl('3 cm', '10 cm', { k: 10 / 3, label: 'Un verre cylindrique' });
    T.practice.levels.forEach((L, i) => wrap(L, (q, d, e) => { const r = /diamètre/.test(e) ? d[0] / 2 : d[0]; return cyl(/diamètre/.test(e) ? 'D = ' + n(d[0]) : 'r = ' + n(d[0]), cm(d[1]), i === 0 ? { unroll: '?', k: d[1] / r } : { k: d[1] / r }); }));
    T.life.fig = cyl('10 cm', '30 cm', { k: 3, label: 'Un bidon' }); T.challenge.fig = cyl('5 cm', '?');
  }
}
