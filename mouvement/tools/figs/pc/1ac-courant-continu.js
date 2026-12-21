({
      prep: [G.svg(320, 120, P.comp('pile', 160, 60) + G.line(100, 60, 147, 60, { w: 2.4 }) + G.line(173, 60, 220, 60, { w: 2.4 }), { label: 'Une pile' }), P.loop([['lampe', { on: true }]], { flip: 1 }), P.loop([['lampe', { on: false }], ['inter', { closed: false }]])],
      seul: [P.loop([['lampe', { on: true }]], { arrows: 0, extra: G.arrow(70, 36, 110, 36, { c: 'heat', w: 2, head: 6 }) + G.text(90, 28, '?', { size: 13, bold: true }) }), P.loop([['diode', {}], ['lampe', { on: true }]]), P.loop([['M', {}]], { flip: 1 }), P.loop([['diode', { flip: 1 }], ['lampe', { on: false }], ['A', {}]])]
    })
