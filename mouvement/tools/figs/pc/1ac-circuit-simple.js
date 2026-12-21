({
      prep: [G.svg(320, 120, P.comp('pile', 160, 60) + G.line(100, 60, 147, 60, { w: 2.4 }) + G.line(173, 60, 220, 60, { w: 2.4 }) + G.text(130, 100, 'borne +', { size: 12, bold: true }) + G.text(200, 100, 'borne −', { size: 12, bold: true }), { label: 'Une pile et ses bornes' }),
        P.loop([['lampe', { on: false }]], { right: ['R', { lab: 'plastique ?' }] }), P.loop([['lampe', { on: false }], ['inter', { closed: false }]])],
      seul: [P.loop([['lampe', { on: true }], ['inter', { closed: true }]]), P.loop([['lampe', { on: true }]], { right: ['R', { lab: 'cuivre' }] }), P.loop([['lampe', { on: false }]], { right: ['R', { lab: 'verre' }] }),
        G.svg(320, 140, P.comp('lampe', 160, 60) + G.line(150, 74, 140, 120, { w: 2.2 }) + G.line(170, 74, 180, 120, { w: 2.2 }) + G.dot([140, 120]) + G.dot([180, 120]) + G.text(160, 136, 'bornes ?', { size: 13, bold: true }), { label: 'Une lampe' })]
    })
