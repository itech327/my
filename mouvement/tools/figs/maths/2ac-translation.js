(function () {
      var tri = [[30, 150], [90, 150], [50, 100]], sl = function (dx, dy, o) { o = o || {}; var im = tri.map(function (p) { return [p[0] + dx, p[1] + dy]; }); return G.svg(320, 180, G.poly(tri, { fill: 'blue', op: 0.3, w: 2 }) + G.poly(im, { fill: 'heat', op: 0.3, w: 2 }) + tri.map(function (p, i) { return G.arrow(p[0], p[1], im[i][0], im[i][1], { c: 'soft', w: 1.4, head: 6, dash: 1 }); }).join('') + (o.extra || ''), { label: o.label || 'Une translation' }); };
      var pg = G.svg(320, 170, G.poly([[50, 140], [220, 140], [270, 50], [100, 50]], { fill: 'card', w: 2 }) + G.arrow(50, 140, 220, 140, { c: 'blue', w: 3 }) + G.arrow(100, 50, 270, 50, { c: 'blue', w: 3 }), { label: 'Des côtés opposés égaux et parallèles' });
      return { prep: [sl(160, -30), pg, sl(160, -30, { extra: G.text(60, 170, 'a', { size: 13, bold: true }) + G.text(220, 140, 'a', { size: 13, bold: true }) })],
        seul: [sl(160, -30), G.svg(320, 120, G.arrow(30, 40, 200, 40, { c: 'blue', w: 3 }) + G.arrow(90, 90, 260, 90, { c: 'blue', w: 3 }), { label: 'Deux vecteurs égaux' }),
          G.svg(320, 120, G.seg([30, 80], [130, 40], { w: 3 }) + G.seg([180, 80], [280, 40], { w: 3, c: 'heat' }) + G.text(70, 76, '7 cm', { size: 13, bold: true, anchor: 'end' }) + G.text(240, 76, '?', { size: 14, bold: true, anchor: 'start' }), { label: 'Un segment et son image' }),
          K.plane(0, 5, 0, 5, { arrows: [[[0, 0], [3, 0], { c: 'blue' }], [[3, 0], [3, 4], { c: 'blue' }], [[0, 0], [3, 4], { c: 'heat', dash: 1 }]], unit: false })] };
    })()
