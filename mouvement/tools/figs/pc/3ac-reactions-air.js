(function () {
      var nail = function (rust, lab) { return G.svg(320, 120, G.rect(60, 50, 200, 16, { rx: 4, fill: rust ? '#a0602a' : 'soft', op: rust ? 0.9 : 0.8, w: 1.6 }) + G.poly([[260, 50], [290, 58], [260, 66]], { fill: rust ? '#a0602a' : 'soft', w: 1.6 }) + G.rect(50, 40, 12, 36, { fill: 'soft', w: 1.6 }) + G.text(160, 100, lab, { size: 13, bold: true }), { label: 'Un clou' }); };
      return { prep: [K.pie(5, 4, { w: 320, cx: 160, cy: 70, r: 60, label: 'L’air : diazote, dioxygène, vapeur d’eau' }), nail(true, 'la rouille protège ?'), K.chips([{ t: 'fer', c: 'blue' }, { t: 'aluminium', c: 'blue' }, { t: 'cuivre', c: 'blue' }])],
        seul: [nail(true, 'en présence de ?'), nail(false, 'aluminium : couche protectrice ?'), K.chips(['2 Fe₂O₃', '→', { t: '? atomes O', c: 'glow' }]), K.chips(['2 Cu', '+', 'O₂', '→', { t: '? CuO', c: 'glow' }])] };
    })()
