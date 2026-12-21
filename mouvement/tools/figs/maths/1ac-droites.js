(function () {
      var s = function (body, lab) { return G.svg(320, 170, body, { label: lab }); };
      var L = function (y, n, c) { return G.line(20, y, 300, y, { w: 2.4, c: c || 'ink' }) + G.text(304, y + 5, n, { size: 13, bold: true, anchor: 'end' }).replace('x="304"', 'x="316"'); };
      return {
        prep: [s(G.line(20, 120, 300, 120, { w: 2.4 }) + G.line(160, 20, 160, 160, { w: 2.4 }) + G.right([160, 120], [300, 120], [160, 20], 14), 'Deux droites perpendiculaires'), s(L(60, '') + L(120, ''), 'Deux droites parallèles'),
          s(G.line(20, 140, 300, 140, { w: 2.4 }) + G.line(120, 20, 120, 160, { w: 2.4 }) + G.poly([[120, 140], [220, 140], [120, 60]], { fill: 'blue', op: 0.3, w: 2 }), 'Une équerre posée sur un angle')],
        seul: [s(L(60, '(a)') + L(120, '(b)'), 'Deux droites'), s(L(50, '(a)') + L(120, '(b)') + G.line(160, 10, 160, 160, { w: 2.4, c: 'blue' }) + G.text(170, 20, '(c)', { size: 13, bold: true, anchor: 'start' }) + G.right([160, 50], [300, 50], [160, 160], 10) + G.right([160, 120], [300, 120], [160, 160], 10), '(a) ⊥ (c) et (b) ⊥ (c)'),
          s(L(40, '(a)') + L(90, '(c)', 'blue') + L(140, '(b)'), '(a) // (c) et (b) // (c)'),
          s([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return G.line(80, 20 + i * 19, 240, 20 + i * 19, { w: 2.2 }); }).join('') + G.line(160, 10, 160, 164, { w: 3, c: 'blue' }), 'Une échelle de 8 barreaux')]
      };
    })()
