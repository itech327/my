({
      prep: [P.loop([['R', {}]], { Vover: [0, 'U ?'] }), P.loop([['A', { lab: 'I en ?' }], ['R', {}]]), K.graph(0, 5, 0, 10, { fns: [{ f: function (x) { return 2 * x; } }], label: 'Une droite par l’origine' })],
      seul: [G.svg(320, 100, P.comp('R', 160, 50) + G.line(100, 50, 142, 50, { w: 2.4 }) + G.line(178, 50, 220, 50, { w: 2.4 }) + G.text(160, 86, 'R en ?', { size: 14, bold: true }), { label: 'Une résistance' }), P.loop([['A', { lab: '0,2 A' }], ['R', { lab: '50 Ω' }]], { Vover: [1, 'U ?'] }), P.loop([['A', { lab: 'I ?' }], ['R', { lab: '300 Ω' }]], { extra: G.text(20, 100, '9 V', { size: 12, bold: true, anchor: 'start' }) }), K.graph(0, 6, 0, 0.02, { fns: [{ f: function (x) { return x / 300; } }], pts: [{ x: 4.5, y: 0.015, t: 'R = ?', guide: 1 }] })]
    })
