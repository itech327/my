({
      prep: [K.circle({ label: 'Un cercle', extra: G.seg([160, 100], [235, 70], { c: 'soft', w: 2, dash: 1 }) }), K.circle({ pts: [{ a: 20, t: '' }, { a: 130, t: '' }, { a: 250, t: '' }], extra: [20, 130, 250].map(function (a) { return G.seg([160, 100], G.at(160, 100, a, 78), { c: 'blue', w: 2 }); }).join('') }), K.circle({ rad: 'r', diam: 'D', diamAt: -20 })],
      seul: [K.circle({ rad: '6 cm', diam: '?', diamAt: -20 }), K.circle({ diam: '9 cm', rad: '?', radAt: 70, diamAt: -10 }), K.circle({ rad: '4 cm', radAt: 60, pts: [{ a: 200, k: 0.75, t: 'M' }] }), K.circle({ rad: '8 cm', radAt: 60, chord: [160, 220], extra: G.text(160, 196, 'la plus longue corde ?', { size: 13, bold: true }) })]
    })
