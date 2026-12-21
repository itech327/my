({
      prep: [K.line(-5, 1, { marks: [{ v: -3, label: '−3' }, { v: -1, label: '−1', c: 'heat' }] }), K.line(0, 8, { marks: [{ v: 4, label: '4 exclu ?' }], jumps: [{ from: 4, to: 8, label: 'x > 4' }] }), K.line(0, 4, { marks: [{ v: 2, label: '2 ≤ 2 ?' }] })],
      seul: [K.line(-2, 12, { marks: [{ v: 1, label: 'a' }, { v: 3, label: 'b', c: 'heat' }, { v: 8, label: 'a + 7', up: false }, { v: 10, label: 'b + 7', c: 'heat', up: false }] }), K.line(-10, 4, { marks: [{ v: 1, label: 'a' }, { v: 3, label: 'b', c: 'heat' }, { v: -3, label: '−3a', up: false }, { v: -9, label: '−3b', c: 'heat', up: false }] }),
        K.chips([{ t: '1 ≤ x ≤ 4', c: 'blue' }, '→', { t: '2 ≤ 2x ≤ 8', c: 'blue' }, '→', { t: '5 ≤ 2x + 3 ≤ ?', c: 'heat' }]), K.line(-5, 5, { marks: [{ v: 1, label: '1' }, { v: 4, label: '4' }, { v: -4, label: '?', c: 'heat', up: false }, { v: -1, label: '−1', c: 'heat', up: false }] })]
    })
