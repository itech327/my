({
      prep: [P.loop([['A', {}], ['lampe', { on: true }]]), P.loop([['lampe', { on: true }], ['R', {}]]), G.svg(320, 100, P.comp('R', 160, 50) + G.line(100, 50, 142, 50, { w: 2.4 }) + G.line(178, 50, 220, 50, { w: 2.4 }) + G.text(160, 86, '220 Ω', { size: 14, bold: true }), { label: 'Une résistance' })],
      seul: [G.svg(320, 100, P.comp('R', 160, 50) + G.line(100, 50, 142, 50, { w: 2.4 }) + G.line(178, 50, 220, 50, { w: 2.4 }) + G.text(160, 86, '470 ?', { size: 14, bold: true }), { label: 'Une résistance' }), P.loop([['A', { lab: 'I ?' }], ['R', { lab: 'plus grande' }]]), P.loop([['diode', {}], ['R', { lab: '?' }]]), P.gauge(100, 0, 400, 'mA', { lab: '300 mA → 100 mA' })]
    })
