/* @meta {"id":"1ac-respiration","level":"1","order":2,"theme":"Les êtres vivants","title":"La respiration chez les êtres vivants","ar":"التنفس عند الكائنات الحية","lead":"Un poisson sorti de l'eau s'asphyxie alors que l'air contient du dioxygène : chaque animal respire avec l'organe adapté à son milieu."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  var O2 = 'var(--acc)', CO2 = '#e9e9ea';

  /* des points qui entrent (O2) et sortent (CO2) d'un organe en (x, y) */
  function flux(svg, x, y) {
    var g = S('g', {}, svg), dots = [];
    for (var i = 0; i < 6; i++) dots.push(S('circle', { r: 5, fill: i % 2 ? CO2 : O2 }, g));
    var t0 = null, run = true;
    function tick(ts) {
      if (!t0) t0 = ts; var p = ((ts - t0) / 2200) % 1;
      dots.forEach(function (d, i) {
        var q = (p + i / 6) % 1, inn = i % 2 === 0, k = inn ? q : 1 - q;
        d.setAttribute('cx', x - 120 + k * 110); d.setAttribute('cy', y + (i % 3 - 1) * 14);
      });
      if (run) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    return g;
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
        e.flux = flux(svg, 300, 110);
        T(svg, 120, 40, 'entrée : dioxygène', 'tag').style.fill = 'var(--acc)';
        T(svg, 120, 190, 'sortie : dioxyde de carbone', 'tag');
        e.org = S('g', {}, svg);
        e.poumon = S('path', { d: 'M270 70 q-30 0 -30 50 q0 40 25 40 q15 0 15 -30 z M300 70 q30 0 30 50 q0 40 -25 40 q-15 0 -15 -30 z', fill: '#d07a70' }, svg);
        e.branchie = S('g', {}, svg);
        for (var i = 0; i < 6; i++) S('path', { d: 'M260 ' + (70 + i * 16) + ' q40 -8 70 0', stroke: '#e5484d', 'stroke-width': 6, fill: 'none' }, e.branchie);
        e.trachee = S('g', {}, svg);
        S('path', { d: 'M285 60 v120 M285 90 h40 M285 120 h-40 M285 150 h40 M325 90 v30 M245 120 v30', stroke: '#cfd3d8', 'stroke-width': 4, fill: 'none' }, e.trachee);
        e.chaux = S('g', {}, svg);
        S('rect', { x: 250, y: 70, width: 70, height: 110, rx: 6, fill: 'none', stroke: '#cfd3d8', 'stroke-width': 3 }, e.chaux);
        e.trouble = S('rect', { x: 253, y: 110, width: 64, height: 67, fill: '#e9e9ea' }, e.chaux); e.trouble.style.transition = 'opacity 1.5s';
        T(e.chaux, 285, 200, 'eau de chaux', 'tag');
        return e;
      },
      steps: [
        { cap: 'Respirer, c\'est **prendre du dioxygène** et **rejeter du dioxyde de carbone**.', ar: 'التنفس هو أخذ ثنائي الأوكسجين وطرح ثنائي أوكسيد الكربون.', on: ['flux'], hud: { a: 'tous', o: '–', m: '–' } },
        { cap: 'L\'**eau de chaux** se trouble en présence de dioxyde de carbone.', ar: 'ماء الجير يتعكر بوجود ثنائي أوكسيد الكربون.', on: ['chaux'], hud: { a: 'test', o: ['eau de chaux'], m: ['se trouble'] }, run: function (e) { e.trouble.style.opacity = 0; setTimeout(function () { e.trouble.style.opacity = 0.75; }, 300); } },
        { cap: 'L\'Homme et le chat respirent avec des **poumons**, dans l\'air.', ar: 'الإنسان والقط يتنفسان برئتين في الهواء.', on: ['flux', 'poumon'], hud: { a: ['Homme, chat'], o: ['poumons'], m: ['air'] } },
        { cap: 'Le poisson respire avec des **branchies**, le dioxygène dissous dans l\'eau.', ar: 'السمك يتنفس بالغلاصم الأوكسجين المذاب في الماء.', on: ['flux', 'branchie'], hud: { a: ['poisson'], o: ['branchies'], m: ['eau'] } },
        { cap: 'Le criquet respire par des **trachées** : de petits tubes qui apportent l\'air.', ar: 'الجراد يتنفس بالقصيبات الهوائية.', on: ['flux', 'trachee'], hud: { a: ['criquet'], o: ['trachées'], m: ['air'] } },
        { cap: 'La grenouille respire aussi par sa **peau** humide, en plus de ses poumons.', ar: 'الضفدع يتنفس أيضا عبر جلده الرطب إضافة إلى رئتيه.', on: ['flux', 'poumon'], hud: { a: ['grenouille'], o: ['poumons + peau'], m: 'air et eau' } }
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
