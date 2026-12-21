(function () {
      var trip = function (d, t) { return G.svg(320, 110, G.line(20, 60, 300, 60, { c: 'soft', w: 3 }) + G.dot([20, 60]) + G.dot([300, 60]) + G.text(160, 46, d, { size: 14, bold: true }) + G.text(160, 90, t, { size: 14, bold: true }), { label: 'Un trajet' }); };
      return { prep: [G.svg(320, 160, G.circle(160, 80, 64, { fill: 'card', w: 2 }) + G.arc(160, 80, 64, 270, 450, { fill: 'blue', op: 0.4 }) + G.text(160, 152, '1 h 30 min = ? h', { size: 13, bold: true }), { label: 'Une heure et demie' }), G.svg(320, 80, G.line(20, 40, 300, 40, { w: 3 }) + G.text(160, 30, '1 km = ? m', { size: 14, bold: true }), { label: '1 km' }), K.bars([[10, 6, 'A : 6 min'], [10, 9, 'B : 9 min', 'heat']], { labelText: 'Même distance' })],
        seul: [trip('120 km', '2 h : v ?'), trip('100 m', '20 s : v ?'), trip('72 km/h', '? m/s'), trip('? km', '80 km/h pendant 45 min')] };
    })()
