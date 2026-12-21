({
      prep: [P.signal('const', { label: 'Tension d’une pile' }), P.signal('sin', { extra: G.text(300, 24, '220 V ?', { size: 13, bold: true, anchor: 'end' }) }), P.signal('sin', { label: 'Positive puis négative' })],
      seul: [P.signal('sin', { T: 56, period: '1 période', label: 'Fréquence ? Hz' }), P.signal('sin', { T: 140, period: 'T = 0,05 s' }), P.signal('sin', { T: 100, period: 'T = ?', extra: G.text(300, 24, 'f = 25 Hz', { size: 13, bold: true, anchor: 'end' }) }), P.signal('sin', { extra: G.line(20, 30, 300, 30, { c: 'heat', dash: 1, w: 1.4 }) + G.text(300, 24, 'Umax = 14,1 V', { size: 12, bold: true, anchor: 'end' }) })]
    })
