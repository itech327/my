(function () {
      var sq3 = function (a, b, c, lab) { var k = 70 / Math.max(a, b, c), A = [140, 140], B = [140 + a * k, 140], C = G.at(A[0], A[1], 90, b * k);
        var sq = function (P, Q, col, t) { var dx = Q[0] - P[0], dy = Q[1] - P[1], R = [Q[0] + dy, Q[1] - dx], S = [P[0] + dy, P[1] - dx]; return G.poly([P, Q, R, S], { fill: col, op: 0.3, c: col, w: 1.4 }) + G.text((P[0] + R[0]) / 2, (P[1] + R[1]) / 2 + 5, t, { size: 13, bold: true }); };
        return G.svg(320, 250, sq(B, A, 'heat', lab[0]) + sq(A, C, 'heat', lab[1]) + sq(C, B, 'blue', lab[2]) + G.poly([A, B, C], { fill: 'card', w: 2.4 }) + G.right(A, B, C, 9), { label: 'Carrés sur les côtés' }).replace('viewBox="0 0 320 250"', 'viewBox="20 -10 300 260"'); };
      var grid = function (k, lab) { var u = 22, x0 = 160 - k * u / 2, s = ''; for (var i = 0; i < k; i++) for (var j = 0; j < k; j++) s += G.rect(x0 + i * u, 12 + j * u, u, u, { fill: 'blue', op: 0.35, c: 'ink', w: 1 }); return G.svg(320, 12 + k * u + 30, s + G.text(160, 12 + k * u + 22, lab, { size: 14, bold: true }), { label: lab }); };
      return {
        prep: [grid(3, '3² = 3 × 3 cases'), K.rtri(4, 3, { la: '', lb: '', lc: 'hypoténuse', hc: 'blue', names: ['', '', ''] }), grid(5, 'un carré de 25 cases a un côté de 5')],
        seul: [K.rtri(8, 6, { la: '8 cm', lb: '6 cm', lc: '?', names: ['S', 'T', 'R'] }), K.rtri(12, 9, { la: '12 cm', lb: '9 cm', lc: '?', names: ['L', 'M', 'K'] }),
          K.rtri(8, 6, { la: '?', lb: '6 cm', lc: '10 cm', names: ['V', 'W', 'U'] }), K.rtri(3, 4, { la: '3 m', lb: '?', lc: '5 m', names: ['', '', ''], label: 'Une échelle contre un mur' })]
      };
    })()
