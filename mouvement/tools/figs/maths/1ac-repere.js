({
      prep: [K.line(-5, 5, { marks: [{ v: -3, label: '−3' }, { v: 0, label: '0', c: 'heat' }] }), K.plane(-1, 6, -1, 6, { pts: [{ x: 2, y: 5, t: '(2 ; 5)' }, { x: 5, y: 2, t: '(5 ; 2)', c: 'heat' }] }), K.plane(-3, 3, -3, 3, { pts: [{ x: 0, y: 0, t: 'O', c: 'heat' }] })],
      seul: [K.plane(-1, 6, -3, 2, { pts: [{ x: 5, y: -2, t: 'R' }], segs: [[[5, 0], [5, -2], { dash: 1, c: 'soft' }]] }), K.line(-2, 7, { marks: [{ v: -1, label: 'A' }, { v: 6, label: 'B', c: 'heat' }], jumps: [{ from: -1, to: 6, label: '?' }] }),
        K.plane(-3, 3, -3, 3, { polys: [[[[-3, 0], [3, 0], [3, -3], [-3, -3]], { fill: 'blue', op: 0.2, c: 'none' }]] }), K.plane(-3, 4, -1, 3, { pts: [{ x: 2, y: 1, t: 'départ' }, { x: -2, y: 1, t: '?', c: 'glow' }], arrows: [[[2, 1], [-2, 1]]] })]
    })
