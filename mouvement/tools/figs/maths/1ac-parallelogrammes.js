(function () {
      var pg = function (a, o) { o = o || {}; var A = [50, 160], B = [220, 160], D = G.at(50, 160, a, o.c || 100), C = [D[0] + 170, D[1]], s = G.poly([A, B, C, D], { fill: 'card', w: 2.4 });
        if (o.diag) s += G.seg(A, C, { c: 'blue', w: 2.2 }) + G.seg(B, D, { c: o.dc || 'heat', w: 2.2 }); if (o.ab) s += G.text(135, 180, o.ab, { size: 13, bold: true }); if (o.cd) s += G.text((C[0] + D[0]) / 2, D[1] - 8, o.cd, { size: 13, bold: true }); if (o.right) s += G.right(A, B, D, 12);
        return G.svg(320, 190, s + G.label([A[0] - 10, A[1] + 12], 'A') + G.label([B[0] + 10, B[1] + 12], 'B') + G.label([C[0] + 10, C[1] - 6], 'C') + G.label([D[0] - 10, D[1] - 6], 'D'), { label: o.label || 'Un quadrilatère' }); };
      var rh = function (lab) { var P = [[60, 95], [160, 40], [260, 95], [160, 150]]; return G.svg(320, 190, G.poly(P, { fill: 'blue', op: 0.25, w: 2.4 }) + G.seg(P[0], P[2], { c: 'heat', w: 2 }) + G.seg(P[1], P[3], { c: 'heat', w: 2 }) + G.right([160, 95], P[2], P[1], 9) + (lab ? G.text(100, 58, lab, { size: 13, bold: true }) : ''), { label: 'Un losange' }); };
      return { prep: [pg(70), pg(70, { diag: 1 }), pg(90, { right: 1, c: 170 / 1.0 > 120 ? 120 : 170, label: 'Un carré' })],
        seul: [pg(65, { diag: 1 }), rh(''), pg(65, { ab: 'AB = 7 cm', cd: 'CD = ?' }), rh('6 cm')] };
    })()
