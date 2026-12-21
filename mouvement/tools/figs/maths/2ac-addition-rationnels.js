({
      prep: [K.bars([[4, 3, '3/4'], [8, 6, '6/8', 'heat']]), K.line(-6, 2, { jumps: [{ from: 0, to: -5, label: '−5', c: 'heat' }, { from: -5, to: -2, label: '+3' }], marks: [{ v: -2, label: '?', c: 'glow', up: false }] }), K.bars([[6, 3, '1/2'], [6, 2, '1/3', 'heat'], [5, 2, '2/5', 'ok']])],
      seul: [K.bars([[7, 2, '2/7'], [7, 3, '3/7', 'heat'], [7, 0, '?/7', 'ok']]), K.line(-1, 0.4, { step: 1 / 9, every: 1, ticks: true, marks: [{ v: -4 / 9, label: '−4/9' }, { v: -3 / 9, label: '?', c: 'glow', up: false }] }),
        K.line(-1, 1, { step: 0.25, every: 1, jumps: [{ from: 0, to: 0.5, label: '1/2' }, { from: 0.5, to: -0.25, label: '−3/4', c: 'heat' }], marks: [{ v: -0.25, label: '?', c: 'glow', up: false }] }), K.bars([[6, 5, 'plein'], [6, 2, 'utilisé', 'heat']])]
    })
