(function () {
      var ph = function (marks) { var s = ''; for (var i = 0; i <= 14; i++) s += G.rect(20 + i * 19, 40, 19, 26, { fill: i < 7 ? 'heat' : i > 7 ? 'blue' : 'card', op: i === 7 ? 1 : 0.25 + Math.abs(7 - i) * 0.08, w: 1 }) + G.text(29.5 + i * 19, 84, String(i), { size: 10, c: 'soft' });
        s += G.text(60, 30, 'acide', { size: 12, bold: true }) + G.text(260, 30, 'basique', { size: 12, bold: true }); (marks || []).forEach(function (m) { s += G.arrow(29.5 + m[0] * 19, 112, 29.5 + m[0] * 19, 70, { c: 'ink', w: 2.4 }) + G.text(29.5 + m[0] * 19, 126, m[1], { size: 12, bold: true }); });
        return G.svg(320, 136, s, { label: 'L’échelle de pH' }); };
      return { prep: [ph([[7, 'eau pure ?']]), ph([[2.5, 'citron ?']]), P.beaker(0.5, { lab: 'on ne goûte jamais', label: 'Sécurité au laboratoire' })],
        seul: [ph([[12, 'pH 12']]), ph([[2, 'A'], [5, 'B'], [9, 'C']]), ph([[4, 'pH 4'], [6, '?']]), ph([[3, '3'], [6, '6']])] };
    })()
