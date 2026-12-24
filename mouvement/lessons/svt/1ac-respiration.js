/* @meta {"id":"1ac-respiration","level":"1","order":2,"theme":"Les êtres vivants","title":"La respiration chez les êtres vivants","ar":"التنفس عند الكائنات الحية","lead":"Un poisson sorti de l'eau s'asphyxie alors que l'air contient du dioxygène : chaque animal respire avec l'organe adapté à son milieu."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  var O2 = 'var(--acc)', CO2 = '#e9e9ea';

  /* le gaz qui entre (O2, sur une courbe venue de la gauche) et celui qui sort (CO2), en continu */
  function flux(svg, x, y) {
    var g = S('g', {}, svg), dots = [];
    for (var i = 0; i < 10; i++) dots.push(S('circle', { r: i % 2 ? 4.5 : 5, fill: i % 2 ? CO2 : O2, opacity: 0.9 }, g));
    var t0 = null;
    function bz(a, c, b, t) { return (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b; }
    function tick(ts) {
      if (!t0) t0 = ts; var p = ((ts - t0) / 3200) % 1;
      dots.forEach(function (d, i) {
        var q = (p + Math.floor(i / 2) / 5) % 1, inn = i % 2 === 0, e = 0.5 - Math.cos(q * Math.PI) / 2;
        if (inn) { d.setAttribute('cx', bz(24, 120, x, e)); d.setAttribute('cy', bz(62, 52, y - 8, e)); }
        else { d.setAttribute('cx', bz(x, 120, 24, e)); d.setAttribute('cy', bz(y + 12, 200, 176, e)); }
        d.setAttribute('opacity', (q < 0.12 ? q / 0.12 : q > 0.88 ? (1 - q) / 0.12 : 1) * 0.9);
      });
      if (CALM) return;
      if (svg.isConnected) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    return g;
  }
  var CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* petites silhouettes, en bas à gauche : qui respire ainsi */
  function mini(g, kind) {
    var m = S('g', { fill: '#9aa0a8', opacity: 0.75 }, g);
    if (kind === 'homme') { S('circle', { cx: 52, cy: 214, r: 9 }, m); S('path', { d: 'M34 252 q0 -26 18 -28 q18 2 18 28 z' }, m); S('path', { d: 'M92 236 q4 -14 18 -14 q16 0 22 10 l10 -8 v10 l-8 12 q-6 10 -24 10 q-18 0 -18 -20 z M104 216 l4 -8 4 8 M120 216 l4 -8 4 8' }, m); }
    if (kind === 'poisson') { S('path', { d: 'M30 232 q34 -26 70 0 q-36 26 -70 0 z M100 232 l16 -12 v24 z' }, m); S('circle', { cx: 46, cy: 228, r: 2.5, fill: '#141517' }, m); }
    if (kind === 'criquet') { S('ellipse', { cx: 70, cy: 232, rx: 34, ry: 9 }, m); S('circle', { cx: 34, cy: 228, r: 7 }, m); S('path', { d: 'M30 222 q-10 -16 -20 -18 M34 221 q-4 -18 -12 -22 M78 226 l18 -16 l14 26 M60 240 l-8 12 M84 240 l6 12', stroke: '#9aa0a8', 'stroke-width': 2, fill: 'none' }, m); }
    return m;
  }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K) { return (function () {
      /* a living thing as a box: what goes in, what comes out */
      var ech = function (who, inn, out, o) { o = o || {}; return G.svg(320, 150, G.rect(110, 40, 100, 70, { rx: 16, fill: 'card', w: 2.2 }) + G.text(160, 80, who, { size: 14, bold: true }) +
        G.arrow(20, 60, 106, 60, { c: 'blue', w: 2.8 }) + G.text(20, 50, inn, { size: 13, bold: true, anchor: 'start' }) + G.arrow(214, 90, 300, 90, { c: 'heat', w: 2.8, fx: o.fx }) + G.text(300, 116, out, { size: 13, bold: true, anchor: 'end', fx: out === '?' ? 'pulse' : null }), { label: o.label || who + ' : échanges respiratoires' }); };
      var river = G.svg(320, 160, G.rect(10, 50, 300, 100, { fill: 'blue', op: 0.25, c: 'none' }) + G.line(10, 50, 310, 50, { c: 'blue', w: 2 }) + [[60, 120], [100, 90], [220, 110], [250, 75], [150, 130]].map(function (p) { return G.circle(p[0], p[1], 5, { c: 'ink', w: 1.4, fx: 'float' }); }).join('') +
        G.poly([[150, 95], [190, 80], [205, 95], [190, 110]], { fill: 'heat', op: 0.6, w: 1.6 }) + G.poly([[205, 95], [220, 85], [220, 105]], { fill: 'heat', op: 0.6, w: 1.6 }) + G.text(160, 30, 'O₂ dissous dans l’eau', { size: 13, bold: true }), { label: 'Une rivière et un poisson' });
      var jar = G.svg(320, 190, G.rect(90, 30, 140, 150, { rx: 10, fill: 'none', w: 2.2 }) + G.rect(80, 22, 160, 12, { rx: 3, fill: 'line', w: 1.6 }) + G.line(130, 170, 130, 90, { c: 'ok', w: 3 }) + G.poly([[130, 110], [110, 95], [130, 100]], { fill: 'ok', op: 0.6, w: 1.2 }) + G.poly([[130, 130], [152, 118], [130, 122]], { fill: 'ok', op: 0.6, w: 1.2 }) +
        G.rect(170, 140, 44, 34, { rx: 4, fill: 'heat', op: 0.35, w: 1.4 }) + G.text(192, 132, 'eau de chaux', { size: 11, bold: true }) + G.rect(0, 0, 320, 190, { fill: 'ink', op: 0.06, c: 'none' }) + G.text(160, 16, 'à l’obscurité', { size: 12, c: 'soft' }), { label: 'Une plante dans un bocal fermé' });
      return {
        prep: [ech('animal', 'O₂', 'CO₂'), river, ech('plante', 'O₂', 'CO₂', { label: 'La plante respire jour et nuit' })],
        seul: [ech('être vivant', 'O₂', '?'), G.svg(320, 150, G.poly([[60, 75], [200, 40], [250, 75], [200, 110]], { fill: 'card', w: 2.2 }) + G.poly([[250, 75], [290, 50], [290, 100]], { fill: 'card', w: 2 }) + [0, 1, 2].map(function (i) { return G.arc(120 + i * 8, 75, 18, 60, 300, { open: 1, c: 'heat', w: 2.4 }); }).join('') + G.arrow(30, 75, 90, 75, { c: 'blue', w: 2.4 }) + G.text(40, 64, 'eau', { size: 12, bold: true }) + G.text(132, 130, 'organe ?', { size: 13, bold: true, fx: 'pulse' }), { label: 'Un poisson et ses organes respiratoires' }),
          jar, G.svg(320, 150, '<ellipse cx="70" cy="90" rx="18" ry="13" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>' + G.poly([[87, 90], [98, 84], [110, 94], [122, 86]], { open: 1, w: 2.2 }) + G.arc(68, 92, 8, 200, 340, { open: 1, c: 'heat', w: 2 }) + G.text(80, 130, 'têtard : dans l’eau', { size: 12, bold: true }) + G.arrow(140, 80, 180, 80, { c: 'soft', w: 2 }) +
            G.circle(240, 80, 28, { fill: 'card', w: 2 }) + G.circle(228, 60, 6, { fill: 'card', w: 1.6 }) + G.circle(252, 60, 6, { fill: 'card', w: 1.6 }) + G.text(240, 130, 'grenouille : dans l’air', { size: 12, bold: true }), { label: 'Du têtard à la grenouille' })]
      };
    })(); })(window.MVFIG.G, window.MVFIG.K), /* FIGS:END */
    id: '1ac-respiration',
    objectif: {
      fr: 'Savoir que les êtres vivants respirent en prenant du dioxygène et en rejetant du dioxyde de carbone, avec des organes adaptés à leur milieu.',
      ar: 'معرفة أن الكائنات الحية تتنفس بأخذ ثنائي الأوكسجين وطرح ثنائي أوكسيد الكربون، بأعضاء ملائمة لوسط عيشها.'
    },

    ouverture: {
      audio: '../audio/1ac-respiration.mp3', cues: [2.83, 7.45],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 220', label: 'Un poisson hors de l\'eau',
      hud: [['m', 'milieu'], ['o', 'dioxygène'], ['q', 'question']],
      draw: function (svg) {
        // un oued au printemps : berge, roseaux, eau claire, galets ; le poisson y respire, puis se retrouve sur la berge
        var e = {}, keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var df = S('defs', {}, svg);
        var g1 = S('linearGradient', { id: 'rsky', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#22324a' }, g1); S('stop', { offset: 1, 'stop-color': '#5d6f6a' }, g1);
        var g2 = S('linearGradient', { id: 'rwat', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#2b6a86' }, g2); S('stop', { offset: 1, 'stop-color': '#12324a' }, g2);
        var g3 = S('linearGradient', { id: 'rfish', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#f2b56b' }, g3); S('stop', { offset: 1, 'stop-color': '#c9783a' }, g3);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 220, fill: 'url(#rsky)' }, svg));
        keep(S('path', { d: 'M0 96 Q60 78 120 92 T240 88 T360 94 L360 130 L0 130 Z', fill: '#4a5a3a' }, svg));
        [[20, 0], [34, 6], [300, 2], [316, -4], [330, 4]].forEach(function (r) {           // roseaux
          var g = keep(S('g', { 'class': 'amb-sway' }, svg));
          S('path', { d: 'M' + r[0] + ' 104 Q' + (r[0] + r[1]) + ' 70 ' + (r[0] + r[1] * 2) + ' 46', stroke: '#6f8a4a', 'stroke-width': 2.5, fill: 'none' }, g);
          S('ellipse', { cx: r[0] + r[1] * 2, cy: 52, rx: 3, ry: 9, fill: '#7a5a38' }, g);
        });
        keep(S('path', { d: 'M0 150 Q90 138 180 146 T360 142 L360 220 L0 220 Z', fill: '#8a7a5c' }, svg));             // berge mouillée
        [[40, 196, 14], [96, 206, 9], [262, 200, 12], [318, 190, 8], [150, 210, 7]].forEach(function (p) { keep(S('ellipse', { cx: p[0], cy: p[1], rx: p[2], ry: p[2] * 0.55, fill: '#6d6352' }, svg)); });
        e.eau = S('g', {}, svg); e.eau.style.transition = 'opacity .8s';
        S('rect', { x: 0, y: 110, width: 360, height: 110, fill: 'url(#rwat)' }, e.eau);
        S('path', { d: 'M0 112 Q30 106 60 112 T120 112 T180 112 T240 112 T300 112 T360 112', stroke: '#8fc3d8', 'stroke-width': 1.5, fill: 'none', opacity: 0.7 }, e.eau);
        [[60, 200, 12], [130, 212, 8], [250, 206, 11], [320, 214, 9]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: p[2], ry: p[2] * 0.5, fill: '#24445a' }, e.eau); });
        [[150, 0], [158, 1.1], [205, 2.2]].forEach(function (b) {                       // bulles de la respiration
          S('circle', { cx: b[0], cy: 168, r: 2.6, fill: 'none', stroke: '#bfe3f2', 'stroke-width': 1.2, 'class': 'amb-rise', style: 'animation-delay:' + b[1] + 's' }, e.eau);
        });
        e.fish = S('g', {}, svg); var f = S('g', { 'class': 'amb-swim' }, e.fish);
        S('path', { d: 'M28 0 L50 -14 L46 0 L50 14 Z', fill: '#c9783a' }, f);
        S('path', { d: 'M-36 0 Q-30 -20 0 -18 Q24 -16 32 0 Q24 16 0 18 Q-30 20 -36 0 Z', fill: 'url(#rfish)' }, f);
        S('path', { d: 'M-6 -17 Q4 -28 16 -15', fill: '#d98a45' }, f);
        S('path', { d: 'M-16 -10 Q-10 0 -16 10', stroke: '#9a5a2a', 'stroke-width': 1.6, fill: 'none' }, f);   // ouïes
        S('circle', { cx: -25, cy: -4, r: 3.4, fill: '#141517' }, f); S('circle', { cx: -24, cy: -5, r: 1, fill: '#fff' }, f);
        e.fish.style.transition = 'transform 1.2s'; e.fish.setAttribute('data-keep', 1);
        e.q = T(svg, 180, 60, 'pourquoi ?', 'lbl big acc');
        return e;
      },
      steps: [
        { cap: 'Dans l\'eau de l\'oued, un poisson **respire** sans problème.', on: ['eau'], hud: { m: ['eau'], o: 'dissous', q: '–' }, run: function (e) { e.fish.style.transform = 'translate(180px,165px)'; } },
        { cap: 'Hors de l\'eau, il **s\'asphyxie**, alors que l\'air contient beaucoup de dioxygène.', hud: { m: ['air'], o: ['21 %'], q: '–' }, run: function (e) { e.fish.style.transform = 'translate(180px,158px) rotate(-14deg)'; } },
        { cap: 'Pourquoi ? On le saura à la fin.', on: ['q'], hud: { m: 'air', o: '21 %', q: ['?'] }, run: function (e) { e.fish.style.transform = 'translate(180px,158px) rotate(-14deg)'; } }
      ]
    },

    predire: {
      q: "Hors de l'eau, un poisson s'asphyxie alors que l'air contient beaucoup de dioxygène. Pourquoi ?",
      ar: "خارج الماء يختنق السمك مع أن الهواء غني بثنائي الأكسجين. لماذا؟",
      o: ["Il n'a pas besoin de dioxygène", "Ses branchies sont adaptées à l'eau et ne fonctionnent pas dans l'air", "L'air est toxique pour tous les animaux"],
      a: 1,
      e: "Tous les êtres vivants respirent, mais l'organe respiratoire est adapté au milieu : des branchies dans l'eau, des poumons dans l'air.",
      ear: "كل الكائنات الحية تتنفس، لكن العضو التنفسي يناسب الوسط: خياشيم في الماء ورئتان في الهواء."
    },

    prepare: [
      ['Les animaux ont besoin de dioxygène pour vivre.', true, 'Ils le prennent dans l\'air ou dans l\'eau.'],
      ['L\'eau d\'une rivière ne contient pas de dioxygène.', false, 'Le dioxygène y est dissous : les poissons l\'utilisent.'],
      ['Les plantes respirent aussi.', true, 'Comme tous les êtres vivants, jour et nuit.']
    ],

    regarde: {
      vb: '0 0 360 260', label: 'Échanges gazeux respiratoires',
      hud: [['a', 'être vivant'], ['o', 'organe'], ['m', 'milieu']],
      draw: function (svg) {
        var e = {};
        e.flux = flux(svg, 262, 112);
        T(svg, 120, 40, 'entrée : dioxygène', 'tag').style.fill = 'var(--acc)';
        T(svg, 120, 190, 'sortie : dioxyde de carbone', 'tag');
        e.org = S('g', {}, svg);
        // poumons : arbre bronchique et deux poumons qui gonflent doucement
        e.poumon = S('g', {}, svg);
        var df = S('defs', {}, svg), lg = S('linearGradient', { id: 'rlung', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
        S('stop', { offset: 0, 'stop-color': '#f0a49a' }, lg); S('stop', { offset: 1, 'stop-color': '#b9564c' }, lg);
        var lu = S('g', { 'class': 'amb-breathe' }, e.poumon);
        S('path', { d: 'M252 70 C226 74 216 118 218 152 C220 170 240 174 254 164 C260 140 260 100 258 76 Z', fill: 'url(#rlung)' }, lu);
        S('path', { d: 'M318 70 C344 74 354 118 352 152 C350 170 330 174 316 164 C310 140 310 100 312 76 Z', fill: 'url(#rlung)' }, lu);
        S('path', { d: 'M285 34 V80 M285 80 Q270 90 258 102 M285 80 Q300 90 312 102 M262 98 l-10 14 M262 98 l0 20 M308 98 l10 14 M308 98 l0 20', stroke: '#f6dcd6', 'stroke-width': 3.2, fill: 'none', 'stroke-linecap': 'round' }, e.poumon);
        mini(e.poumon, 'homme');
        // branchies : un arc et ses filaments rouges, dans l'eau
        e.branchie = S('g', {}, svg);
        S('path', { d: 'M200 64 Q250 54 300 64 T360 64 V200 H200 Z', fill: '#3a7bd5', opacity: 0.14 }, e.branchie);
        S('path', { d: 'M238 70 Q216 120 238 172', stroke: '#d9d2c8', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, e.branchie);
        for (var i = 0; i < 15; i++) { var yy = 74 + i * 6.7, xx = 238 - 22 * Math.sin(Math.PI * (yy - 70) / 102); S('path', { d: 'M' + xx + ' ' + yy + ' q30 -3 ' + (52 - Math.abs(7 - i) * 2) + ' 1', stroke: i % 2 ? '#c93c42' : '#e5484d', 'stroke-width': 2.4, fill: 'none', 'stroke-linecap': 'round' }, e.branchie); }
        [0, 0.9, 1.7].forEach(function (d, j) { var bb = S('circle', { cx: 318 + j * 12, cy: 180, r: 3 + j, fill: 'none', stroke: '#9fc3f5', 'stroke-width': 1.2, 'class': 'amb-bub' }, e.branchie); bb.style.animationDelay = d + 's'; });
        mini(e.branchie, 'poisson');
        // trachées : un segment du corps, ses stigmates et des tubes où l'air circule
        e.trachee = S('g', {}, svg);
        S('rect', { x: 222, y: 64, width: 126, height: 112, rx: 22, fill: '#7d8a3e', opacity: 0.3, stroke: '#a8b45e', 'stroke-width': 1.5 }, e.trachee);
        var tub = 'M245 176 V140 Q245 120 262 112 M245 140 Q232 126 236 104 M285 176 V120 Q285 96 300 86 M285 120 Q270 104 272 82 M325 176 V140 Q325 118 310 108 M325 140 Q338 124 336 100';
        S('path', { d: tub, stroke: '#cfd3d8', 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' }, e.trachee);
        S('path', { d: tub, stroke: O2, 'stroke-width': 1.8, fill: 'none', 'class': 'amb-flow' }, e.trachee);
        [245, 285, 325].forEach(function (x) { S('ellipse', { cx: x, cy: 176, rx: 6, ry: 3.5, fill: '#141517', stroke: '#cfd3d8', 'stroke-width': 1.5 }, e.trachee); });
        T(e.trachee, 285, 194, 'stigmates', 'tag');
        mini(e.trachee, 'criquet');
        // grenouille : poumons petits, peau humide qui laisse passer le dioxygène
        e.gren = S('g', {}, svg);
        S('path', { d: 'M236 168 q-20 4 -26 18 M334 168 q20 4 26 18', stroke: '#4f8a3c', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }, e.gren);
        S('path', { d: 'M230 146 C228 108 256 86 285 86 C314 86 342 108 340 146 C338 170 318 180 285 180 C252 180 232 170 230 146 Z', fill: '#5f9e4a', stroke: '#3f7330', 'stroke-width': 1.5 }, e.gren);
        [[262, 86], [308, 86]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: 10, fill: '#5f9e4a', stroke: '#3f7330', 'stroke-width': 1.5 }, e.gren); S('circle', { cx: q[0], cy: q[1], r: 4, fill: '#141517' }, e.gren); });
        [[256, 120], [312, 118], [270, 160], [300, 156], [244, 146], [326, 146]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: 3.5, fill: '#3f7330', opacity: 0.6 }, e.gren); });
        S('ellipse', { cx: 272, cy: 138, rx: 9, ry: 14, fill: '#e08a80', opacity: 0.85, 'class': 'amb-breathe' }, e.gren);
        S('ellipse', { cx: 298, cy: 138, rx: 9, ry: 14, fill: '#e08a80', opacity: 0.85, 'class': 'amb-breathe' }, e.gren);
        [[222, 110, 236, 118], [348, 110, 334, 118], [250, 198, 256, 182], [320, 198, 314, 182]].forEach(function (q) { S('path', { d: 'M' + q[0] + ' ' + q[1] + ' L' + q[2] + ' ' + q[3], stroke: O2, 'stroke-width': 2.2, 'stroke-linecap': 'round', 'class': 'amb-flow' }, e.gren); });
        T(e.gren, 272, 214, 'O₂ aussi par la peau', 'tag');
        // eau de chaux : on souffle dans la paille, des bulles montent
        e.chaux = S('g', {}, svg);
        S('rect', { x: 253, y: 96, width: 64, height: 81, fill: '#cfe3f0', opacity: 0.25 }, e.chaux);
        S('path', { d: 'M296 30 V160', stroke: '#e9e9ea', 'stroke-width': 4, 'stroke-linecap': 'round' }, e.chaux);
        [0, 0.7, 1.4, 2.0].forEach(function (d, j) { var bb = S('circle', { cx: 290 + (j % 2) * 10, cy: 160, r: 3, fill: 'none', stroke: '#ffffff', 'stroke-width': 1.2, 'class': 'amb-bub' }, e.chaux); bb.style.animationDelay = d + 's'; });
        S('rect', { x: 250, y: 70, width: 70, height: 110, rx: 6, fill: 'none', stroke: '#cfd3d8', 'stroke-width': 3 }, e.chaux);
        e.trouble = S('rect', { x: 253, y: 96, width: 64, height: 81, fill: '#e9e9ea' }, e.chaux); e.trouble.style.transition = 'opacity 1.5s';
        T(e.chaux, 285, 200, 'eau de chaux', 'tag');
        return e;
      },
      steps: [
        { cap: 'Respirer, c\'est **prendre du dioxygène** et **rejeter du dioxyde de carbone**.', ar: 'التنفس هو أخذ ثنائي الأوكسجين وطرح ثنائي أوكسيد الكربون.', on: ['flux'], hud: { a: 'tous', o: '–', m: '–' } },
        { cap: 'L\'**eau de chaux** se trouble en présence de dioxyde de carbone.', ar: 'ماء الجير يتعكر بوجود ثنائي أوكسيد الكربون.', on: ['chaux'], hud: { a: 'test', o: ['eau de chaux'], m: ['se trouble'] }, run: function (e) { e.trouble.style.opacity = 0; setTimeout(function () { e.trouble.style.opacity = 0.75; }, 1800); } },
        { cap: 'L\'Homme et le chat respirent avec des **poumons**, dans l\'air.', ar: 'الإنسان والقط يتنفسان برئتين في الهواء.', on: ['flux', 'poumon'], hud: { a: ['Homme, chat'], o: ['poumons'], m: ['air'] } },
        { cap: 'Le poisson respire avec des **branchies**, le dioxygène dissous dans l\'eau.', ar: 'السمك يتنفس بالغلاصم الأوكسجين المذاب في الماء.', on: ['flux', 'branchie'], hud: { a: ['poisson'], o: ['branchies'], m: ['eau'] } },
        { cap: 'Le criquet respire par des **trachées** : de petits tubes qui apportent l\'air.', ar: 'الجراد يتنفس بالقصيبات الهوائية.', on: ['flux', 'trachee'], hud: { a: ['criquet'], o: ['trachées'], m: ['air'] } },
        { cap: 'La grenouille respire aussi par sa **peau** humide, en plus de ses poumons.', ar: 'الضفدع يتنفس أيضا عبر جلده الرطب إضافة إلى رئتيه.', on: ['flux', 'gren'], hud: { a: ['grenouille'], o: ['poumons + peau'], m: 'air et eau' } }
      ]
    },

    faisons: [
      { title: 'Qui respire comment ?', intro: 'Touche un être vivant pour voir son organe respiratoire et son milieu.',
        build: function (c, MV, done) {
          var set = MV.hud(c, [['a', 'être vivant'], ['o', 'organe', 1], ['m', 'milieu', 1]]), row = MV.H('div', 'row', '', c), seen = 0;
          [['Homme', 'poumons', 'air'], ['poisson', 'branchies', 'eau'], ['criquet', 'trachées', 'air'], ['grenouille', 'poumons et peau', 'air et eau'], ['têtard', 'branchies', 'eau']].forEach(function (a) {
            var b = MV.H('button', 'btn', a[0], row);
            b.onclick = function () { set('a', a[0]); set('o', a[1]); set('m', a[2]); if (!b.dataset.s) { b.dataset.s = 1; if (++seen >= 4) done(); } };
          });
          MV.H('p', 'small', 'Touche au moins quatre êtres vivants.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'On place une souris dans un bocal avec de l\'eau de chaux. Après un moment, l\'eau de chaux se trouble.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. L\'eau de chaux se trouble à cause :', o: ['du dioxygène', 'du dioxyde de carbone', 'de la vapeur d\'eau'], a: 1, e: 'C\'est le test du dioxyde de carbone.' },
            { type: 'opt', q: 'Étape 2. D\'où vient ce gaz ?', o: ['de la respiration de la souris', 'de l\'eau de chaux elle-même'], a: 0, e: 'La souris rejette du dioxyde de carbone.' },
            { type: 'opt', q: 'Étape 3. Conclusion : la souris…', o: ['rejette du dioxyde de carbone en respirant', 'ne respire pas'], a: 0 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'En respirant, un être vivant rejette :', o: ['du dioxygène', 'du dioxyde de carbone', 'de l\'azote'], a: 1 },
      { lvl: 'Niveau 2', q: 'L\'organe respiratoire du poisson est :', o: ['les poumons', 'les branchies', 'les trachées'], a: 1 },
      { lvl: 'Niveau 3', q: 'Un bocal fermé avec une plante, à l\'obscurité : l\'eau de chaux se trouble. Pourquoi ?', o: ['La plante respire et rejette du dioxyde de carbone.', 'La plante ne respire pas.', 'L\'obscurité trouble l\'eau de chaux.'], a: 0, e: 'Les plantes respirent aussi.' },
      { lvl: 'Niveau 4', q: 'Le têtard vit dans l\'eau, la grenouille adulte surtout dans l\'air. Leurs organes respiratoires :', o: ['sont les mêmes', 'changent : branchies puis poumons', 'n\'existent pas'], a: 1, e: 'L\'organe respiratoire est adapté au milieu de vie.' }
    ],

    bilan: {
      vb: '0 0 360 220', label: 'Le poisson et ses branchies',
      hud: [['o', 'organe'], ['m', 'milieu'], ['r', 'réponse']],
      draw: function (svg) {
        var e = {};
        e.ok = S('g', {}, svg); for (var i = 0; i < 6; i++) S('path', { d: 'M80 ' + (60 + i * 18) + ' q50 -10 100 0', stroke: '#e5484d', 'stroke-width': 7, fill: 'none' }, e.ok);
        T(e.ok, 130, 190, 'dans l\'eau : lamelles écartées', 'tag');
        e.ko = S('g', {}, svg); for (i = 0; i < 6; i++) S('path', { d: 'M240 ' + (110 + i * 4) + ' q40 -4 80 0', stroke: '#a8584f', 'stroke-width': 7, fill: 'none' }, e.ko);
        T(e.ko, 280, 190, 'dans l\'air : collées', 'tag');
        return e;
      },
      steps: [
        { cap: 'Le poisson respire avec des **branchies**, faites pour l\'eau.', on: ['ok'], hud: { o: ['branchies'], m: ['eau'], r: '–' } },
        { cap: 'Hors de l\'eau, les lamelles des branchies **se collent** : les échanges gazeux deviennent presque impossibles.', ar: 'خارج الماء تلتصق صفائح الغلاصم فيتعذر تبادل الغازات.', on: ['ok', 'ko'], hud: { o: 'branchies', m: ['air'], r: ['asphyxie'] } },
        { cap: 'Chaque organe respiratoire est **adapté** au milieu de vie.', ar: 'كل عضو تنفسي ملائم لوسط عيش الكائن.', on: ['ok', 'ko'], hud: { o: 'branchies', m: 'eau', r: ['adaptation'] } }
      ]
    },

    retenir: [
      'Tous les êtres vivants <b>respirent</b> : ils absorbent du <b>dioxygène</b> et rejettent du <b>dioxyde de carbone</b>, qui trouble l\'eau de chaux.',
      'L\'organe respiratoire est adapté au milieu : <b>poumons</b> (air), <b>branchies</b> (eau), <b>trachées</b> (insectes), <b>peau</b> (grenouille, en plus des poumons).'
    ],
    retenirAr: 'تتنفس جميع الكائنات الحية: تمتص ثنائي الأوكسجين وتطرح ثنائي أوكسيد الكربون الذي يعكر ماء الجير. العضو التنفسي ملائم لوسط العيش: الرئتان في الهواء، والغلاصم في الماء، والقصيبات الهوائية عند الحشرات.',
    voc: [['la respiration', 'التنفس'], ['les poumons', 'الرئتان'], ['les branchies', 'الغلاصم'], ['les trachées', 'القصيبات الهوائية'], ['l\'eau de chaux', 'ماء الجير']]
  });
})();
