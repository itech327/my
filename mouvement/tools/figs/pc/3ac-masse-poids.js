(function () {
      var planet = function (lab, r) { return G.svg(320, 170, G.circle(160, 260, 150 * (r || 1), { fill: 'blue', op: 0.3, w: 2 }) + G.rect(145, 70, 30, 30, { fill: 'heat', op: 0.6, w: 2 }) + G.arrow(160, 85, 160, 150, { c: 'ok', w: 3 }) + G.text(180, 130, lab, { size: 13, bold: true, anchor: 'start' }), { label: 'Un objet attiré vers le sol' }); };
      return { prep: [K.balance([{ t: 'objet', w: 50 }], [{ t: '500 g', w: 50 }]), K.chips([{ t: 'masse (kg)', c: 'blue' }, '?', { t: 'poids (N)', c: 'heat' }]), planet('il tombe')],
        seul: [planet('P en ?'), planet('sur la Lune : m ?', 0.5), planet('m = 2 kg : P ?'), planet('P = 147 N : m ?')] };
    })()
