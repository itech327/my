({
      prep: [K.chart([['', 10], ['', 14]], { mean: 12, values: true }), K.chart([['', 6], ['', 9], ['', 12]], { mean: 9 }), K.chart([['2', 1], ['5', 3], ['7', 1]], { hl: 1 })],
      seul: [K.chart([['', 6], ['', 9], ['', 12]], { values: true }), K.chart([['10', 2], ['16', 1]], { label: '10 deux fois, 16 une fois' }), K.chart([['2', 1], ['5', 3], ['7', 1], ['9', 1]]), K.chart([['v1', 4], ['v1+v2', 10], ['v1+v2+v3', 15]], { label: 'Effectifs cumulés' }).replace('>10<', '>?<')]
    })
