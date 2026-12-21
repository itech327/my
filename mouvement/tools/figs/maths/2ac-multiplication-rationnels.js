(function () {
      var grid = function (a, b, c, d) { var W = 200, H = 130, x0 = 60, s = ''; for (var i = 0; i < b; i++) for (var j = 0; j < d; j++) s += G.rect(x0 + i * W / b, 10 + j * H / d, W / b, H / d, { fill: i < a && j < c ? 'blue' : i < a || j < c ? 'heat' : 'card', op: i < a && j < c ? 0.8 : 0.25, c: 'ink', w: 1 });
        return G.svg(320, H + 36, s + G.text(x0 + W * a / b / 2, H + 30, a + '/' + b, { size: 13, bold: true }) + G.text(x0 - 8, 10 + H * c / d / 2 + 5, c + '/' + d, { size: 13, bold: true, anchor: 'end' }), { label: 'Produit de deux fractions' }); };
      return { prep: [K.chips([{ t: '(−2)', c: 'heat' }, '×', { t: '(−5)', c: 'heat' }]), K.bars([[3, 2, '2/3 de 12']]), K.chips([{ t: '4/5', c: 'blue' }, '×', { t: '?', c: 'glow' }, '=', '1'])],
        seul: [grid(3, 5, 2, 7), K.chips([{ t: '(−3/4)', c: 'heat' }, '×', { t: '(−8/9)', c: 'heat' }]), K.chips([{ t: '2/3', c: 'blue' }, '÷', { t: '4/9', c: 'heat' }, '=', { t: '2/3 × 9/4', c: 'blue' }]), K.bars([[4, 3, '600 L'], [5, 2, 'les 2/5', 'heat']])] };
    })()
