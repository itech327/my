(function () {
      var wires = function (hl) { var c = ['#a0602a', '#0090ff', '#46a758'], n = ['phase', 'neutre', 'terre']; return G.svg(320, 150, c.map(function (col, i) { return G.line(30, 40 + i * 40, 290, 40 + i * 40, { c: col, w: 7 }) + G.text(30, 30 + i * 40, n[i] === hl ? '?' : n[i], { size: 12, bold: true, anchor: 'start' }); }).join(''), { label: 'Les fils d’une installation' }); };
      return { prep: [P.par([['lampe', { on: true }]], [['M', {}]]), G.svg(320, 150, G.rect(110, 30, 100, 100, { rx: 14, fill: 'card', w: 2.4 }) + G.circle(140, 80, 9, { fill: 'ink' }) + G.circle(180, 80, 9, { fill: 'ink' }) + G.text(160, 146, '4,5 V ?', { size: 13, bold: true }), { label: 'Une prise du secteur' }), P.gauge(150, 0, 400, 'kWh', { lab: 'compteur' })],
        seul: [wires('phase'), wires('terre'), P.par([['lampe', { on: true }]], [['lampe', { on: true }]]), K.bars([[10, 10, '150 kWh']], { labelText: '1 DH le kWh' })] };
    })()
