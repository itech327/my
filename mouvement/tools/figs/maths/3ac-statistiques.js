({
      prep: [K.chart([['', 2], ['', 4], ['', 9]], { mean: 5 }), K.chart([['', 4], ['', 5], ['', 6], ['', 25]], { mean: 10, hl: 3 }), K.chart([['3', 3], ['8', 8], ['5', 5], ['1', 1], ['9', 9]], { values: false, label: 'Valeurs dans le désordre' })],
      seul: [K.chart([['1', 1], ['3', 3], ['5', 5], ['8', 8], ['9', 9]], { hl: 2, label: 'Valeurs rangées' }), K.chart([['4', 4], ['6', 6], ['8', 8], ['20', 20]], { label: 'Médiane : entre 6 et 8' }), K.chart([['4', 4], ['6', 6], ['8', 8], ['20', 20]], { label: 'Moyenne ?' }), K.chart([['4', 4], ['6', 6], ['8', 8], ['200', 30]], { hl: 3, values: false, label: 'Une valeur extrême' })]
    })
