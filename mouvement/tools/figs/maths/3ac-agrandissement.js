(function () {
      var sq = function (k, lab) { var u = 30, s = G.rect(20, 120 - u, u, u, { fill: 'blue', op: 0.4, w: 2 }); for (var i = 0; i < k; i++) for (var j = 0; j < k; j++) s += G.rect(100 + i * u, 120 - (j + 1) * u, u, u, { fill: 'heat', op: 0.35, w: 1.2 }); return G.svg(320, 140, s + G.text(200, 136, lab, { size: 13, bold: true }), { label: 'Agrandissement' }); };
      return { prep: [K.box(3, 3, 3, { ll: 'a', lw: 'a', lh: 'a', label: 'Un cube d’arête a' }), sq(2, 'côté doublé : combien de carrés ?'), K.line(0, 2, { step: 0.25, every: 1, marks: [{ v: 0.5, label: 'k = 0,5' }, { v: 1.5, label: 'k = 1,5', c: 'heat', up: false }] })],
        seul: [G.svg(320, 90, G.line(20, 30, 100, 30, { c: 'blue', w: 4 }) + G.text(60, 20, '4 cm', { size: 13, bold: true }) + G.line(20, 70, 260, 70, { c: 'heat', w: 4 }) + G.text(140, 60, '× 3 : ?', { size: 13, bold: true }), { label: 'Une longueur × 3' }), sq(3, 'k = 3 : aire × ?'),
          K.box(2, 2, 2, { label: 'k = 2 : volume × ?' }), K.box(4, 2, 2, { label: 'k = 1/2 : volume × ?' })] };
    })()
