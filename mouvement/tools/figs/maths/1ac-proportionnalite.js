({
      prep: [K.bars([[1, 1, '6 DH'], [3, 3, '?', 'heat']], { labelText: '1 cahier, puis 3 cahiers' }), K.chart([['2 ans', 86], ['4 ans', 102], ['8 ans', 128]], { label: 'Taille (cm) selon l’âge' }), K.bars([[100, 25, '25 %']], { labelText: '25 sur 100' })],
      seul: [K.chart([['1 kg', 0], ['4 kg', 20]], { label: '4 kg → 20 DH' }).replace('>0<', '>?<'), K.chart([['5 L', 70], ['8 L', 0]], { label: '5 L → 70 DH' }).replace('>0<', '>?<'), K.bars([[10, 1, '10 %']], { labelText: '10 % de 240' }), K.chart([['2', 9], ['4', 18], ['6', 28]], { label: 'Tableau 2 → 9 ; 4 → 18 ; 6 → 28' })]
    })
