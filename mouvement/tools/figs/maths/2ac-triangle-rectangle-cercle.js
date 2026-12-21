(function () {
      var ins = function (th, o) { o = o || {}; var cx = 160, cy = 110, R = 86, B = [cx - R, cy], C = [cx + R, cy], A = G.at(cx, cy, th, R), s = (o.circle === false ? '' : G.circle(cx, cy, R, { c: 'soft', w: 1.6 })) + G.poly([A, B, C], { fill: 'card', op: 0.6, w: 2.4 }) + G.seg(B, C, { c: 'blue', w: 3 }) + G.right(A, B, C, 10);
        if (o.med) s += G.seg(A, [cx, cy], { c: 'heat', w: 2.6 }); if (o.lm) s += G.text((A[0] + cx) / 2 + 10, (A[1] + cy) / 2, o.lm, { size: 13, bold: true, anchor: 'start' }); if (o.lh) s += G.text(cx, cy + 22, o.lh, { size: 13, bold: true });
        if (o.ang) s += G.text(A[0], A[1] + 30, o.ang, { size: 13, bold: true });
        return G.svg(320, 206, s + G.dot([cx, cy]) + G.label([A[0], A[1] - 10], o.n ? o.n[0] : 'A') + G.label([B[0] - 12, B[1] + 5], o.n ? o.n[1] : 'B') + G.label([C[0] + 12, C[1] + 5], o.n ? o.n[2] : 'C'), { label: o.label || 'Triangle rectangle et cercle' }); };
      return { prep: [ins(65, { circle: false }), K.circle({ diam: true, diamAt: -15 }), K.circle({ pts: [{ a: 30, t: '' }, { a: 150, t: '' }, { a: 260, t: '' }], extra: [30, 150, 260].map(function (a) { return G.seg([160, 100], G.at(160, 100, a, 78), { c: 'blue', w: 2 }); }).join('') })],
        seul: [ins(60), ins(60, { med: 1, lh: '13 cm', lm: '?', circle: false }), ins(115, { n: ['M', 'R', 'S'], ang: '?' }), ins(60, { med: 1, lm: '4,5 cm', lh: '?', circle: false })] };
    })()
