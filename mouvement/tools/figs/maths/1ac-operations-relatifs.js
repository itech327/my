({
      prep: [K.line(-6, 6, { marks: [{ v: -4, label: '−4' }, { v: 4, label: '?', c: 'heat', up: false }] }), K.line(-4, 6, { marks: [{ v: -1, label: 'départ' }], jumps: [{ from: -1, to: 3, label: '+4' }] }), K.line(-8, 2, { marks: [{ v: -6, label: '−6' }, { v: -2, label: '−2', c: 'heat' }] })],
      seul: [K.line(-11, 1, { jumps: [{ from: 0, to: -4, label: '−4', c: 'heat' }, { from: -4, to: -9, label: '−5', c: 'heat' }], marks: [{ v: -9, label: '?', c: 'glow', up: false }] }),
        K.line(-5, 10, { jumps: [{ from: 0, to: 8, label: '+8' }, { from: 8, to: -3, label: '−11', c: 'heat' }], marks: [{ v: -3, label: '?', c: 'glow', up: false }] }),
        K.line(-8, 5, { jumps: [{ from: 0, to: -6, label: '−6', c: 'heat' }, { from: -6, to: 3, label: '+9' }], marks: [{ v: 3, label: '?', c: 'glow', up: false }] }),
        K.line(-14, 2, { step: 2, jumps: [{ from: -12, to: -5, label: '+7' }], marks: [{ v: -12, label: '−12 m' }, { v: -5, label: '?', c: 'glow', up: false }] })]
    })
