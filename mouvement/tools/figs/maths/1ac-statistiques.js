({
      prep: [K.chart([['10', 1], ['12', 3], ['15', 1]], { hl: 1, label: 'Effectif de chaque note' }), K.chart([['A', 4], ['B', 7], ['C', 5]], { label: '4 + 7 + 5 = effectif total' }), K.pie(4, 1, { w: 320, cx: 160, label: 'Une fréquence : une part du tout' })],
      seul: [K.chart([['10', 1], ['12', 0], ['15', 1]], { label: 'Notes : 12, 15, 12, 10, 12' }).replace(/>0</, '>?<'), K.chart([['10', 1], ['12', 3], ['15', 1]], { label: 'La valeur la plus fréquente' }), K.pie(24, 6, { w: 320, cx: 160, label: '6 sur 24' }), K.pie(4, 1, { w: 320, cx: 160, label: '0,25 du disque : ? °' })]
    })
