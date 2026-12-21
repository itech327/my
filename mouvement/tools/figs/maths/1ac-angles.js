(function () {
      var O = [160, 140], sec = function (a1, a2, r, col, lab) { var m = (a1 + a2) / 2, L = G.at(O[0], O[1], m, r + 18); return G.arc(O[0], O[1], r, a1, a2, { fill: col, op: 0.4 }) + (lab ? G.text(L[0], L[1] + 5, lab, { size: 13, bold: true }) : ''); };
      var ray = function (a, len) { return G.seg(O, G.at(O[0], O[1], a, len || 120), { w: 2.4 }); };
      var line = G.line(30, 140, 290, 140, { w: 2.4 });
      var cross = function (a, lab) { var P = [160, 95]; return G.svg(320, 190, G.seg(G.at(160, 95, a, 110), G.at(160, 95, a + 180, 110), { w: 2.4 }) + G.line(40, 95, 280, 95, { w: 2.4 }) + G.arc(160, 95, 28, 0, a, { fill: 'blue', op: 0.45 }) + G.arc(160, 95, 28, 180, 180 + a, { fill: 'blue', op: 0.45 }) + (lab || ''), { label: 'Deux droites sécantes' }); };
      var par = function (b) { return G.svg(320, 190, G.line(20, 60, 300, 60, { w: 2.4 }) + G.line(20, 150, 300, 150, { w: 2.4 }) + G.line(110, 180, 230, 20, { w: 2.4, c: 'soft' }) + G.arc(185, 60, 24, 0, 53, { fill: 'blue', op: 0.45 }) + G.text(222, 50, '72°', { size: 13, bold: true }) + G.arc(118, 150, 24, 0, 53, { fill: 'blue', op: 0.45 }) + G.text(156, 140, b, { size: 13, bold: true }), { label: 'Deux droites et une sécante' }); };
      return {
        prep: [G.svg(320, 160, line + ray(70) + sec(0, 70, 34, 'blue', '') + sec(70, 180, 28, 'heat', ''), { label: 'Deux angles qui se suivent sur une droite' }),
          G.svg(320, 160, G.seg(O, [300, 140], { w: 2.4 }) + G.seg(O, [160, 20], { w: 2.4 }) + ray(35) + sec(0, 35, 40, 'blue', '') + sec(35, 90, 32, 'heat', '') + G.right(O, [300, 140], [160, 20], 12), { label: 'Un angle droit partagé en deux' }),
          G.svg(320, 160, line + sec(0, 180, 40, 'blue', '') + G.dot(O), { label: 'Un angle plat' })],
        seul: [cross(40), G.svg(320, 160, line + ray(125) + sec(0, 125, 32, 'blue', '125°') + sec(125, 180, 26, 'heat', '?'), { label: 'Supplémentaire de 125°' }),
          G.svg(320, 160, G.seg(O, [300, 140], { w: 2.4 }) + G.seg(O, [160, 20], { w: 2.4 }) + ray(35) + sec(0, 35, 44, 'blue', '35°') + sec(35, 90, 34, 'heat', '?') + G.right(O, [300, 140], [160, 20], 12), { label: 'Complémentaire de 35°' }), par('75°')]
      };
    })()
