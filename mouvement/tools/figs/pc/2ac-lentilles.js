({
      prep: [P.lens('conv'), P.lens('conv', { label: 'Bords minces ou épais ?' }), G.svg(320, 160, G.circle(270, 40, 22, { fill: 'glow', op: 0.8, c: 'none' }) + G.line(30, 120, 160, 120, { w: 2 }) + G.text(100, 150, 'Jamais vers le Soleil', { size: 13, bold: true, c: 'heat-text' }), { label: 'Danger' })],
      seul: [P.lens('conv', { label: 'Bords minces : ?' }), P.lens('conv', { f: '?' }), P.lens('conv', { extra: G.text(200, 190, 'f = 0,5 m', { size: 13, bold: true }) }), P.lens('conv', { extra: G.text(200, 190, 'C = 5 δ : f ?', { size: 13, bold: true }) })]
    })
