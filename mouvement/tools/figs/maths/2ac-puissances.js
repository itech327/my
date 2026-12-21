(function () {
      var f = function (a, k) { var p = []; for (var i = 0; i < k; i++) { if (i) p.push('×'); p.push({ t: a, c: a.indexOf('−') >= 0 ? 'heat' : 'blue' }); } return K.chips(p); };
      var bl = function (a, b) { var s = '', x = 10; for (var i = 0; i < a + b; i++) { s += G.rect(x, 20, 22, 22, { rx: 3, fill: i < a ? 'blue' : 'heat', op: 0.6, w: 1.2 }); x += 26; } return G.svg(320, 64, s + G.text(160, 60, '7² × 7⁵', { size: 13, bold: true }), { label: 'Les exposants s’additionnent' }); };
      return { prep: [f('2', 3), f('10', 3), f('(−3)', 2)], seul: [f('5', 3), bl(2, 5), f('(−2)', 3), K.line(-5, 0, { marks: [{ v: -4, label: '0,0001 = 10^?' }] })] };
    })()
