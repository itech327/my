(function () {
      /* graduated cylinder holding v mL out of max */
      var eprouvette = function (v, max, o) { o = o || {}; var x = 190, w = 60, top = 20, bot = 180, h = (bot - top) * v / max, s = '';
        s += G.rect(x, bot - h, w, h, { fill: 'blue', op: 0.35, c: 'none' }) + G.line(x, top, x, bot, { w: 2.2 }) + G.line(x + w, top, x + w, bot, { w: 2.2 }) + G.line(x - 10, bot, x + w + 10, bot, { w: 2.6 });
        for (var i = 0; i <= 10; i++) { var y = bot - (bot - top) * i / 10; s += G.line(x + w - (i % 5 ? 8 : 16), y, x + w, y, { c: 'soft', w: 1.2 }) + (i % 5 ? '' : G.text(x + w + 6, y + 4, String(max * i / 10), { size: 11, c: 'soft', anchor: 'start' })); }
        s += G.line(x - 4, bot - h, x - 24, bot - h, { c: 'soft', w: 1.2 }) + G.text(x - 28, bot - h + 5, o.lab || v + ' mL', { size: 14, bold: true, anchor: 'end' }) + (o.extra || '');
        return G.svg(320, 196, s, { label: o.label || 'Une éprouvette graduée' }); };
      var balance = function (obj, mass, o) { o = o || {}; return G.svg(320, 170, G.rect(70, 110, 180, 40, { rx: 8, fill: 'card', w: 2 }) + G.rect(110, 120, 100, 22, { rx: 4, fill: 'line', w: 1.2 }) + G.text(160, 137, mass, { size: 15, bold: true, c: 'glow-text' }) +
        G.rect(90, 98, 140, 10, { rx: 4, fill: 'heat', op: 0.5, w: 1.4 }) + obj, { label: o.label || 'Une balance électronique' }); };
      var water = function (inner, lab) { return G.svg(320, 180, G.rect(60, 50, 200, 120, { fill: 'none', w: 2.2 }) + G.rect(62, 80, 196, 88, { fill: 'blue', op: 0.3, c: 'none' }) + G.line(62, 80, 258, 80, { c: 'blue', w: 2 }) + inner + (lab ? G.text(160, 30, lab, { size: 14, bold: true }) : ''), { label: 'Un objet dans l’eau' }); };
      return {
        prep: [eprouvette(60, 100, { lab: '60 mL = 60 cm³' }), balance(G.circle(160, 84, 13, { fill: 'heat', w: 1.6 }), '125 g'),
          G.svg(320, 170, G.rect(60, 120, 80, 10, { fill: 'line', w: 1.2 }) + G.circle(100, 112, 8, { fill: 'ink' }) + G.text(100, 150, 'bille de fer : 33 g', { size: 12, bold: true }) +
            G.rect(180, 120, 110, 10, { fill: 'line', w: 1.2 }) + G.rect(205, 60, 60, 60, { rx: 10, fill: 'heat', op: 0.6, w: 1.6 }) + G.text(235, 150, 'gros bouchon : 6 g', { size: 12, bold: true }), { label: 'Petit et lourd, gros et léger' })],
        seul: [eprouvette(250, 500, { lab: '250 mL = ? cm³' }), balance(G.rect(144, 70, 32, 28, { fill: 'heat', op: 0.7, w: 1.6 }) + G.text(160, 62, 'V = 10 cm³', { size: 12, bold: true }), '79 g'),
          G.svg(320, 190, G.rect(120, 40, 80, 140, { rx: 14, fill: 'blue', op: 0.3, w: 2.2 }) + G.rect(145, 20, 30, 20, { rx: 3, fill: 'line', w: 1.6 }) + G.text(160, 116, '2 L', { size: 18, bold: true }) + G.text(250, 110, 'm = ? g', { size: 14, bold: true }), { label: 'Une bouteille de 2 L d’eau' }),
          water(G.rect(130, 62, 60, 28, { rx: 8, fill: 'heat', op: 0.7, w: 1.6, fx: 'float' }), 'liège : 0,24 g/cm³ ; eau : 1 g/cm³')]
      };
    })()
