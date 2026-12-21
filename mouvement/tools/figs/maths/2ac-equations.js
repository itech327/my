({
      prep: [K.balance([{ t: 'x', c: 'heat' }, { t: '7' }], [{ t: '10' }]), K.balance([{ t: 'x', c: 'heat' }, { t: '+ 2', c: 'glow' }], [{ t: '5' }, { t: '+ 2', c: 'glow' }]), K.balance([{ t: '4x', c: 'heat', w: 44 }], [{ t: 'x', c: 'heat' }, { t: '15' }])],
      seul: [K.balance([{ t: '3x', c: 'heat', w: 44 }, { t: '2' }], [{ t: '17' }]), K.balance([{ t: '6x', c: 'heat', w: 44 }, { t: '− 1', c: 'glow' }], [{ t: '4x', c: 'heat', w: 44 }, { t: '9' }]), K.balance([{ t: 'x + 3', c: 'heat', w: 50 }, { t: 'x + 3', c: 'heat', w: 50 }], [{ t: '20' }]),
        K.bars([[4, 1, 'sœur'], [4, 3, 'Karim', 'heat']], { labelText: 'Ensemble : 48 ans' })]
    })
