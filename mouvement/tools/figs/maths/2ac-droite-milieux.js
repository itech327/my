(function () {
      var tri = function (lab, o) { o = o || {}; var A = [150, 20], B = [40, 180], C = [290, 180], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], N = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], s = G.poly([A, B, C], { fill: 'card', w: 2.2 });
        if (o.mid !== false) s += G.seg(M, N, { c: 'blue', w: 3 }) + G.dot(M) + G.dot(N) + G.label([M[0] - 12, M[1]], 'M') + G.label([N[0] + 12, N[1]], 'N');
        if (o.small) { var P = [(B[0] + C[0]) / 2, 180]; s += G.poly([M, N, P], { fill: 'blue', op: 0.3, w: 2 }); }
        return G.svg(320, 206, s + G.seg(B, C, { c: 'ok', w: 3 }) + (lab[0] ? G.text((M[0] + N[0]) / 2, M[1] - 8, lab[0], { size: 13, bold: true }) : '') + (lab[1] ? G.text(165, 200, lab[1], { size: 13, bold: true }) : '') + G.label([A[0], A[1] - 6], 'A') + G.label([B[0] - 10, B[1] + 6], 'B') + G.label([C[0] + 10, C[1] + 6], 'C'), { label: 'Droite des milieux' }); };
      return { prep: [G.svg(320, 80, G.line(30, 40, 290, 40, { w: 3 }) + G.dot([160, 40]) + G.text(95, 30, '?', { size: 13, bold: true }) + G.text(225, 30, '?', { size: 13, bold: true }) + G.text(160, 64, 'I', { size: 13, bold: true }), { label: 'Le milieu d’un segment' }),
          G.svg(320, 120, G.line(20, 40, 300, 40, { w: 2.4 }) + G.line(20, 90, 300, 90, { w: 2.4 }), { label: 'Deux droites parallèles' }), G.svg(320, 80, G.line(30, 40, 290, 40, { w: 3 }) + G.text(160, 28, '9 cm', { size: 13, bold: true }) + G.dot([160, 40]), { label: 'La moitié de 9 cm' })],
        seul: [tri(['', '']), tri(['?', 'BC = 10 cm']), tri(['MN = 3,5 cm', '?']), tri(['', ''], { small: 1 })] };
    })()
