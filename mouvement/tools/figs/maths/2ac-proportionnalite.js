(function () {
      var map = function (lab, real) { return G.svg(320, 120, G.rect(20, 20, 120, 80, { fill: 'card', w: 2 }) + G.line(40, 60, 120, 60, { c: 'blue', w: 3 }) + G.text(80, 50, lab, { size: 13, bold: true }) + G.arrow(150, 60, 190, 60, { c: 'soft' }) + G.line(200, 60, 310, 60, { c: 'heat', w: 3 }) + G.text(255, 50, real, { size: 13, bold: true }), { label: 'Une carte et la réalité' }); };
      var trip = function (d, t) { return G.svg(320, 110, G.line(20, 60, 300, 60, { c: 'soft', w: 3 }) + G.dot([20, 60]) + G.dot([300, 60]) + G.text(160, 46, d, { size: 14, bold: true }) + G.text(160, 90, t, { size: 14, bold: true }), { label: 'Un trajet' }); };
      return { prep: [map('500 000 cm', '? km'), map('1 cm', '? (1/100)'), G.svg(320, 160, G.circle(160, 80, 64, { fill: 'card', w: 2 }) + G.arc(160, 80, 64, 180, 90 + 360, { fill: 'blue', op: 0.4 }) + G.text(160, 152, '45 min', { size: 13, bold: true }), { label: '45 minutes sur une horloge' })],
        seul: [map('3 cm', '? km'), map('4 cm', '? m (1/50)'), trip('150 km', '2 h : v = ?'), trip('45 km', 'v = 90 km/h : t = ?')] };
    })()
