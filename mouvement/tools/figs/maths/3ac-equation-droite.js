({
      prep: [K.plane(-3, 3, -1, 5, { pts: [{ x: 0, y: 3, t: '(0 ; 3)' }] }), K.graph(-1, 4, -1, 9, { fns: [{ f: function (x) { return 2 * x + 1; }, label: 'y = 2x + 1' }], pts: [{ x: 3, y: 7, t: '(3 ; ?)', guide: 1 }] }), K.graph(-3, 3, -5, 7, { fns: [{ f: function (x) { return 2 * x + 1; } }, { f: function (x) { return 2 * x - 3; }, c: 'heat' }] })],
      seul: [K.graph(-2, 2, -6, 10, { fns: [{ f: function (x) { return -4 * x + 2; }, label: 'y = −4x + 2' }] }), K.graph(-2, 3, -8, 12, { fns: [{ f: function (x) { return 5 * x - 3; }, label: 'y = 5x − 3' }], pts: [{ x: 0, y: -3, t: '?' }] }), K.graph(-3, 3, -8, 10, { fns: [{ f: function (x) { return 3 * x + 1; }, label: 'y = 3x + 1' }, { f: function (x) { return 3 * x - 4; }, c: 'heat', label: '?' }] }),
        K.graph(-1, 5, 0, 12, { fns: [{ f: function (x) { return 2 * x + 2; } }], pts: [{ x: 0, y: 2, t: '(0 ; 2)' }, { x: 4, y: 10, t: '(4 ; 10)' }] })]
    })
