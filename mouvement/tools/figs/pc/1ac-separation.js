({
      prep: [P.beaker(0.6, { c: 'heat', lab: 'thé sucré' }), P.beaker(0.6, { grains: 18, lab: 'trop de sel ?' }), G.svg(320, 196, P.beaker(0.15, { body: 1, grains: 14, lab: 'l’eau s’évapore' }) + [0, 1, 2].map(function (i) { return G.arc(140 + i * 20, 28, 8, 0, 180, { open: 1, c: 'soft', w: 2, fx: 'float' }); }).join(''), { label: 'Évaporation' })],
      seul: [P.beaker(0.6, { lab: 'eau sucrée' }), G.svg(320, 196, P.beaker(0.2, { body: 1, lab: '?' }) + G.rect(120, 176, 80, 10, { fill: 'heat', op: 0.7, c: 'none' }), { label: 'Chauffer une solution' }), P.beaker(0.6, { grains: 16, lab: '?' }), K.bars([[4, 1, '1 L : 35 g'], [4, 4, '4 L : ?', 'heat']])]
    })
