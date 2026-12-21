({
      prep: [K.balance([{ t: '3x', c: 'heat', w: 44 }], [{ t: '12' }]), K.balance([{ t: 'x', c: 'heat' }, { t: '+ 5', c: 'glow' }], [{ t: '9' }], { tilt: 8 }), K.line(-6, 6, { marks: [{ v: 2, label: 'a' }, { v: 4, label: 'b', c: 'heat' }, { v: -2, label: '−a', up: false }, { v: -4, label: '−b', c: 'heat', up: false }] })],
      seul: [K.balance([{ t: '4x', c: 'heat', w: 44 }], [{ t: '28' }]), K.balance([{ t: '2x', c: 'heat', w: 44 }, { t: '− 9', c: 'glow' }], [{ t: '5' }]), K.chips([{ t: '−3x > 12', c: 'blue' }, '→', { t: '÷ (−3) : le sens change', c: 'heat' }]), K.balance([{ t: '7' }, { t: '4x', c: 'heat', w: 44 }], [{ t: '39' }])]
    })
