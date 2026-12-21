(function () {
      var tube = function (pc, lab) { var s = G.rect(130, 20, 60, 140, { rx: 28, fill: 'none', w: 2.2 }) + G.rect(132, 70, 56, 88, { rx: 26, fill: 'blue', op: 0.2, c: 'none' }); if (pc) for (var i = 0; i < 14; i++) s += G.circle(140 + (i * 13) % 40, 150 - (i * 7) % 24, 4, { fill: pc, c: 'none', op: 0.9 }); return G.svg(320, 180, s + G.text(160, 176, lab, { size: 12, bold: true }), { label: 'Un test d’ion' }); };
      return { prep: [K.chips([{ t: 'Na⁺', c: 'blue' }, { t: 'Cl⁻', c: 'heat' }, { t: 'Cu²⁺', c: 'blue' }]), tube(null, 'eau salée : colorée ?'), tube('#9aa0a8', 'un précipité')],
        seul: [tube('#0090ff', 'précipité bleu : ?'), tube('#46a758', 'précipité vert : ?'), tube('#e9e9ea', 'ion chlorure : réactif ?'), K.chips(['Fe', '→', 'Fe³⁺', '+', { t: '? e⁻', c: 'glow' }])] };
    })()
