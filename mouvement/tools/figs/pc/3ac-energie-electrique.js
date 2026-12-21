({
      prep: [P.gauge(1000, 0, 2000, 'W', { lab: 'puissance' }), K.bars([[10, 2, '200 W'], [10, 10, '1 000 W', 'heat']], { labelText: 'Deux appareils, même durée' }), G.svg(320, 80, G.text(160, 46, '1 kW = ? W', { size: 18, bold: true }), { label: '' })],
      seul: [P.gauge(60, 0, 120, '?'), P.loop([['R', { lab: 'P ?' }]], { extra: G.text(20, 100, '12 V', { size: 12, bold: true, anchor: 'start' }) + G.text(160, 172, 'I = 2 A', { size: 12, bold: true }) }), K.bars([[3, 3, '500 W × 3 h']], { labelText: 'E en kWh ?' }), K.bars([[10, 10, '10 W × 100 s']], { labelText: 'E en J ?' })]
    })
