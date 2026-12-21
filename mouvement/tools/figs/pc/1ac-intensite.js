({
      prep: [P.gauge(0.3, 0, 1, 'A'), G.svg(320, 90, G.text(160, 50, '1 A = ? mA', { size: 18, bold: true }), { label: '' }), P.loop([['lampe', { on: true }], ['A', {}]], { Vover: [0, 'V'] })],
      seul: [P.loop([['A', { lab: '?' }], ['lampe', { on: true }]]), P.gauge(250, 0, 1000, 'mA', { lab: '250 mA = ? A' }), P.loop([['A', { lab: '0,2 A' }], ['lampe', { on: true }], ['A', { lab: '?' }]]), P.gauge(1.2, 0, 2, 'A', { lab: '1,2 A = ? mA' })]
    })
