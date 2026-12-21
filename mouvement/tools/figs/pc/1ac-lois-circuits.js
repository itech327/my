({
      prep: [P.loop([['lampe', { on: true }]], { Vover: [0, 'en dérivation ?'] }), P.loop([['lampe', { on: false, lab: 'grillée' }], ['lampe', { on: false }]]), P.par([['lampe', { on: true }]], [['lampe', { on: true }]], { extra: G.circle(110, 100, 12, { c: 'heat', w: 2.4, fx: 'pulse' }) })],
      seul: [P.par([['lampe', { on: true }]], [['lampe', { on: true }]]), P.par([['A', { lab: '0,4 A' }]], [['A', { lab: '0,25 A' }]], { main: ['A', { lab: 'I = ?' }] }), P.loop([['lampe', { on: true, lab: '7 V' }], ['lampe', { on: true, lab: '?' }]], { extra: G.text(20, 100, '12 V', { size: 12, bold: true, anchor: 'start' }) }), P.par([['A', { lab: '0,5 A' }]], [['A', { lab: '?' }]], { main: ['A', { lab: '1,2 A' }] })]
    })
