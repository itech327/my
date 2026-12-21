(function () {
      var tri = function (k1, k2, lab) { lab = lab || {}; var A = [150, 18], B = [40, 180], C = [290, 180], M = [A[0] + (B[0] - A[0]) * k1, A[1] + (B[1] - A[1]) * k1], N = [A[0] + (C[0] - A[0]) * k2, A[1] + (C[1] - A[1]) * k2];
        var s = G.poly([A, B, C], { fill: 'card', w: 2.2 }) + G.seg(M, N, { c: k1 === k2 ? 'blue' : 'bad', w: 3 }) + G.seg(B, C, { c: 'blue', w: 3 });
        Object.keys(lab).forEach(function (k) { var P = { AM: [(A[0] + M[0]) / 2 - 10, (A[1] + M[1]) / 2, 'end'], AB: [(A[0] + B[0]) / 2 - 26, (A[1] + B[1]) / 2 + 30, 'end'], AN: [(A[0] + N[0]) / 2 + 10, (A[1] + N[1]) / 2, 'start'], AC: [(A[0] + C[0]) / 2 + 28, (A[1] + C[1]) / 2 + 30, 'start'], MN: [(M[0] + N[0]) / 2, M[1] - 8, 'middle'], BC: [165, 198, 'middle'] }[k]; s += G.text(P[0], P[1], lab[k], { size: 12, bold: true, anchor: P[2] }); });
        return G.svg(320, 206, s + G.label([A[0], A[1] - 6], 'A') + G.label([B[0] - 10, B[1] + 6], 'B') + G.label([C[0] + 10, C[1] + 6], 'C') + G.label([M[0] - 12, M[1]], 'M') + G.label([N[0] + 12, N[1]], 'N'), { label: 'Thalès' }); };
      return { prep: [G.svg(320, 170, [0, 1, 2, 3].map(function (i) { return G.arrow(40 + i * 60, 20, 100 + i * 60, 150, { c: 'glow', w: 2.2 }); }).join(''), { label: 'Des rayons de soleil' }), K.chips([{ t: '2/3', c: 'blue' }, '=', { t: 'x/12', c: 'heat' }]), tri(0.5, 0.5)],
        seul: [tri(0.5, 0.5), tri(0.5, 0.5, { MN: '?', BC: '18' }), tri(1 / 3, 1 / 3, { AM: '3', AB: '9', AN: '4', AC: '12' }), tri(0.75, 0.75, { AN: '6', AC: '8', BC: '20', MN: '?' })] };
    })()
