(function () {
      var th = function (t, lab) { var y = 150 - (t + 10) * 6; return G.svg(320, 170, G.rect(150, 20, 20, 130, { rx: 10, fill: 'card', w: 2 }) + G.circle(160, 155, 14, { fill: 'heat', op: 0.7, w: 2 }) + G.rect(155, y, 10, 150 - y, { fill: 'heat', op: 0.7, c: 'none' }) +
        [-10, -5, 0, 5, 10].map(function (v) { var yy = 150 - (v + 10) * 6; return G.line(172, yy, 182, yy, { c: 'soft', w: 1.2 }) + G.text(186, yy + 4, (v < 0 ? '−' : '') + Math.abs(v), { size: 11, anchor: 'start', c: 'soft' }); }).join('') + (lab ? G.text(110, y + 4, lab, { size: 13, bold: true, anchor: 'end' }) : ''), { label: 'Un thermomètre' }); };
      return { prep: [th(0, '0 °C'), K.line(-5, 5, { marks: [{ v: -3, label: '−3' }] }), K.line(-7, 1, { marks: [{ v: -5, label: '−5' }, { v: -2, label: '−2', c: 'heat' }] })],
        seul: [K.line(-10, 10, { step: 1, every: 2, marks: [{ v: -8, label: '−8' }, { v: 8, label: '?', c: 'heat', up: false }] }), K.line(-10, 1, { marks: [{ v: -4, label: '−4' }, { v: -9, label: '−9', c: 'heat' }] }),
          K.line(-14, 2, { step: 2, marks: [{ v: -12, label: '−12' }], jumps: [{ from: 0, to: -12, label: '?' }] }), K.line(-7, 1, { marks: [{ v: -3, label: 'Midelt' }, { v: -5, label: 'Azrou', c: 'heat', up: false }] })] };
    })()
