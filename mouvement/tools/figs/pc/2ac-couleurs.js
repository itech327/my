(function () {
      var cols = ['#e5484d', '#f76b15', '#ffc53d', '#46a758', '#0090ff', '#3e63dd', '#8e4ec6'];
      var prism = function (o) { o = o || {}; var s = G.poly([[130, 150], [190, 150], [160, 50]], { fill: 'card', w: 2.2 }) + G.line(10, 110, 150, 100, { c: 'ink', w: 3 }); if (o.split !== false) cols.forEach(function (c, i) { s += G.line(175, 105, 310, 80 + i * 12, { c: c, w: 2.4 }); }); return G.svg(320, 170, s, { label: 'Un prisme décompose la lumière' }); };
      var obj = function (light, body, lab) { return G.svg(320, 150, G.arrow(20, 40, 120, 80, { c: light, w: 3 }) + G.circle(170, 90, 40, { fill: body, w: 2 }) + G.text(170, 146, lab, { size: 13, bold: true }), { label: 'Un objet éclairé' }); };
      return { prep: [prism({ split: false }), G.svg(320, 150, G.rect(130, 30, 60, 110, { fill: '#e5484d', op: 0.5, w: 2 }) + G.line(10, 85, 130, 85, { c: 'ink', w: 3 }) + G.line(190, 85, 310, 85, { c: '#e5484d', w: 3 }), { label: 'Un filtre rouge' }), obj('soft', 'card', 'dans le noir : couleur ?')],
        seul: [prism(), obj('ink', '#e5484d', 'lumière blanche : ?'), obj('#0090ff', 'card', 'lumière bleue : ?'), G.svg(320, 140, cols.map(function (c, i) { return G.arc(160, 130, 120 - i * 10, 0, 180, { open: 1, c: c, w: 9 }); }).join(''), { label: 'Un arc-en-ciel : combien de couleurs ?' })] };
    })()
