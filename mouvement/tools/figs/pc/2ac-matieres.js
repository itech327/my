(function () {
      var cat = function (hl) { var n = ['animale', 'végétale', 'minérale', 'synthétique']; return G.svg(320, 120, n.map(function (t, i) { return G.rect(10 + i * 77, 40, 70, 44, { rx: 8, fill: i === hl ? 'blue' : 'card', op: i === hl ? 0.4 : 1, w: 2 }) + G.text(45 + i * 77, 67, t, { size: 11, bold: true }); }).join(''), { label: 'Origine des matières' }); };
      return { prep: [cat(0), cat(3), cat(1)], seul: [cat(-1), cat(-1), cat(-1), K.bars([[25, 1, '8 bouteilles'], [25, 25, '200 bouteilles', 'heat']])] };
    })()
