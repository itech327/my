(function () {
      var key = function (hl) { var g = ['poissons', 'amphibiens', 'reptiles', 'oiseaux', 'mammifères'], c = ['écailles', 'peau nue', 'écailles sèches', 'plumes', 'poils'], s = G.rect(110, 10, 100, 30, { rx: 8, fill: 'card', w: 2 }) + G.text(160, 30, 'vertébrés', { size: 12, bold: true });
        g.forEach(function (t, i) { var x = 4 + i * 63; s += G.line(160, 40, x + 29, 70, { c: 'soft', w: 1.4 }) + G.rect(x, 70, 58, 46, { rx: 6, fill: i === hl ? 'blue' : 'card', op: i === hl ? 0.45 : 1, w: 1.6 }) + G.text(x + 29, 88, hl === -2 ? '?' : t, { size: 9, bold: true }) + G.text(x + 29, 106, c[i], { size: 9, c: 'soft' }); }); return G.svg(320, 126, s, { label: 'Clé des vertébrés' }); };
      return { prep: [key(-1), key(3), key(2)], seul: [key(3).replace('>oiseaux<', '>?<'), key(1).replace('>amphibiens<', '>?<'), key(4).replace('>mammifères<', '>?<'), key(-2)] };
    })()
