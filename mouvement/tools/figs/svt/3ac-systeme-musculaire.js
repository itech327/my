(function () {
      var arm = function (bend, lab, hl) { var S = [70, 40], E = [70, 130], H = bend ? [150, 70] : [160, 140]; var s = G.seg(S, E, { w: 8, c: 'soft' }) + G.seg(E, H, { w: 8, c: 'soft' }) + G.circle(E[0], E[1], 8, { fill: 'card', w: 2 });
        s += '<path d="M80 50 Q' + (bend ? 110 : 95) + ' 90 ' + (bend ? 95 : 90) + ' 128" fill="none" stroke="var(--' + (hl === 'bic' ? 'blue' : 'heat') + ')" stroke-width="' + (bend ? 14 : 9) + '" stroke-opacity=".7" stroke-linecap="round"/>' + '<path d="M60 50 Q' + (bend ? 50 : 45) + ' 90 60 132" fill="none" stroke="var(--' + (hl === 'tri' ? 'blue' : 'heat') + ')" stroke-width="' + (bend ? 8 : 13) + '" stroke-opacity=".5" stroke-linecap="round"/>';
        return G.svg(320, 170, s + G.text(250, 40, lab, { size: 12, bold: true }), { label: 'Le bras : biceps et triceps' }); };
      return { prep: [arm(true, 'tendons'), arm(true, 'pousser un os ?'), arm(false, 'le coude')], seul: [arm(true, 'contracté : ?', 'bic'), arm(false, 'tend l’avant-bras : ?', 'tri'), arm(true, 'sens contraires : ?'), K.bars([[10, 4, '40 %']], { labelText: '600 muscles' })] };
    })()
