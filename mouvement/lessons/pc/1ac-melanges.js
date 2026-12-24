/* @meta {"id":"1ac-melanges","level":"1","order":5,"theme":"La matière","title":"Les mélanges","ar":"الخلائط","lead":"Une eau boueuse après l'orage : comment la rendre limpide ? Décantation, filtration, puis distillation pour l'eau pure."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;

  /* un bécher : eau, boue en suspension, dépôt au fond */
  function becher(svg, X) {
    var g = S('g', { 'data-keep': 1 }, svg);
    var eau = S('rect', { x: X + 4, y: 70, width: 92, height: 106, fill: 'rgba(127,178,255,.35)' }, g);
    var boue = S('g', {}, g), dep = S('rect', { x: X + 4, y: 176, width: 92, height: 0, fill: '#8a6a45' }, g), gr = [];
    for (var i = 0; i < 26; i++) {
      var cy = 80 + (i * 53) % 90, w = S('g', {}, boue), d = S('g', { 'class': 'amb-drift' }, w);
      d.style.animationDelay = (i % 7) * 0.5 + 's';
      S('circle', { cx: X + 10 + (i * 37) % 80, cy: cy, r: 2 + (i % 3), fill: i % 4 ? '#8a6a45' : '#6f5233' }, d);
      w.dy = 172 - cy - (i % 4) * 3; w.style.transition = 'transform ' + (1 + (i % 5) * 0.25) + 's cubic-bezier(.4,0,1,1)'; gr.push(w);
    }
    S('path', { d: 'M' + X + ' 50 V172 Q' + X + ' 180 ' + (X + 8) + ' 180 H' + (X + 92) + ' Q' + (X + 100) + ' 180 ' + (X + 100) + ' 172 V50', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 3 }, g);
    S('path', { d: 'M' + (X - 4) + ' 50 H' + (X + 4) + ' M' + (X + 96) + ' 50 H' + (X + 104), stroke: '#e9e9ea', 'stroke-width': 3 }, g);
    S('path', { d: 'M' + (X + 10) + ' 60 V168', stroke: '#ffffff', 'stroke-width': 2, opacity: 0.25, 'stroke-linecap': 'round' }, g);   // reflet du verre
    [90, 110, 130, 150].forEach(function (y) { S('path', { d: 'M' + (X + 82) + ' ' + y + ' H' + (X + 96), stroke: '#e9e9ea', 'stroke-width': 1, opacity: 0.5 }, g); });
    eau.style.transition = boue.style.transition = dep.style.transition = 'all 1.2s';
    g.set = function (k) { // 0 trouble, 1 décanté, 2 limpide (filtré)
      boue.style.opacity = k === 2 ? 0 : 1;
      gr.forEach(function (w) { w.style.transform = k >= 1 ? 'translateY(' + w.dy + 'px)' : 'none'; });
      dep.setAttribute('y', k === 1 ? 166 : 176); dep.setAttribute('height', k === 1 ? 10 : 0);
      eau.setAttribute('fill', k === 0 ? 'rgba(160,130,90,.55)' : k === 1 ? 'rgba(150,170,200,.4)' : 'rgba(127,178,255,.35)');
    };
    return g;
  }
  /* entonnoir, papier filtre plié, gouttes qui tombent dans un second bécher qui se remplit d'eau limpide */
  function filtre(svg) {
    var g = S('g', {}, svg);
    S('path', { d: 'M214 56 L326 56 L280 112 L260 112 Z', fill: 'rgba(233,233,234,.12)', stroke: '#e9e9ea', 'stroke-width': 2 }, g);
    S('path', { d: 'M222 60 L318 60 L270 108 Z', fill: '#f4efe4' }, g);   // papier filtre
    S('path', { d: 'M270 60 L270 108 M246 60 L270 108 M294 60 L270 108', stroke: '#d8cfbd', 'stroke-width': 1 }, g);
    S('path', { d: 'M232 62 Q270 76 308 62 L298 70 Q270 82 242 70 Z', fill: '#8a6a45', opacity: 0.85 }, g);   // résidu retenu
    S('rect', { x: 265, y: 112, width: 10, height: 24, fill: 'rgba(233,233,234,.2)', stroke: '#e9e9ea', 'stroke-width': 1.5 }, g);
    [0, 0.6, 1.2].forEach(function (d) { var dr = S('path', { d: 'M270 138 q-3 5 0 8 q3 -3 0 -8', fill: '#9fc3f5', 'class': 'amb-drop' }, g); dr.style.animationDelay = d + 's'; dr.setAttribute('data-nodraw', 1); });
    var lv = S('rect', { x: 234, y: 198, width: 72, height: 0, fill: 'rgba(127,178,255,.45)' }, g); lv.style.transition = 'all 2.4s ease-out';
    S('path', { d: 'M230 150 V196 Q230 202 236 202 H304 Q310 202 310 196 V150', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 2.5 }, g);
    T(g, 270, 46, 'filtre', 'tag'); T(g, 352, 144, 'filtrat', 'tag', 'end');
    g.fill = function () { lv.style.transition = 'none'; lv.setAttribute('y', 198); lv.setAttribute('height', 0); void lv.getBoundingClientRect(); lv.style.transition = 'all 2.4s ease-out'; lv.setAttribute('y', 174); lv.setAttribute('height', 24); };
    g.full = function () { lv.style.transition = 'none'; lv.setAttribute('y', 174); lv.setAttribute('height', 24); };
    return g;
  }
  /* loupe sur l'eau limpide : des sels dissous, invisibles à l'œil */
  function loupe(svg) {
    var g = S('g', {}, svg);
    S('path', { d: 'M250 186 L214 136', stroke: '#e9e9ea', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, g);
    S('circle', { cx: 192, cy: 112, r: 30, fill: 'rgba(127,178,255,.22)', stroke: '#e9e9ea', 'stroke-width': 2 }, g);
    for (var i = 0; i < 12; i++) { var d = S('g', { 'class': 'amb-drift' }, g); d.style.animationDelay = (i % 5) * 0.4 + 's'; S('circle', { cx: 176 + (i * 13) % 34, cy: 96 + (i * 17) % 34, r: i % 2 ? 2.4 : 3.2, fill: i % 2 ? '#f2c14e' : '#e9e9ea' }, d); }
    T(g, 192, 158, 'sels dissous', 'tag');
    return g;
  }
  /* distillation : ballon chauffé, vapeur dans le tube refroidi, gouttes d'eau pure */
  function distil(svg) {
    var g = S('g', {}, svg);
    var fl = S('g', { 'class': 'amb-flick' }, g); fl.setAttribute('data-nodraw', 1);
    S('path', { d: 'M232 200 q-12 -14 0 -30 q12 16 0 30', fill: '#4c7bf2' }, fl);
    S('circle', { cx: 232, cy: 146, r: 24, fill: 'rgba(160,130,90,.45)', stroke: '#e9e9ea', 'stroke-width': 2 }, g);
    S('path', { d: 'M232 122 V96 L318 72', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 3 }, g);
    S('path', { d: 'M262 80 L314 66 L320 84 L268 98 Z', fill: 'rgba(127,178,255,.25)', stroke: '#7fb2ff', 'stroke-width': 1.5 }, g);   // réfrigérant
    T(g, 290, 60, 'eau froide', 'tag');
    [0, 1.1, 2.2].forEach(function (d) { var v = S('circle', { cx: 232, cy: 116, r: 4, fill: '#e9e9ea', opacity: 0.6, 'class': 'amb-smoke' }, g); v.style.animationDelay = d + 's'; });
    S('path', { d: 'M318 72 V108', stroke: '#e9e9ea', 'stroke-width': 2.5 }, g);
    [0, 0.9].forEach(function (d) { var dr = S('path', { d: 'M318 112 q-3 5 0 8 q3 -3 0 -8', fill: '#9fc3f5', 'class': 'amb-drop' }, g); dr.style.animationDelay = d + 's'; dr.setAttribute('data-nodraw', 1); });
    S('path', { d: 'M302 160 V196 Q302 202 308 202 H328 Q334 202 334 196 V160', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 2.5 }, g);
    S('rect', { x: 305, y: 184, width: 26, height: 15, fill: 'rgba(127,178,255,.5)' }, g);
    T(g, 214, 198, 'chauffage', 'tag', 'end'); T(g, 318, 150, 'eau pure', 'tag');
    return g;
  }


  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return ({
      prep: [P.beaker(0.6, { lab: 'eau salée' }), P.beaker(0.6, { lab: 'eau sucrée' }), G.svg(320, 196, G.poly([[110, 30], [210, 30], [170, 100], [150, 100]], { fill: 'card', w: 2.2 }) + G.poly([[120, 36], [200, 36], [165, 92], [155, 92]], { fill: 'heat', op: 0.35, c: 'none' }) + G.line(160, 100, 160, 130, { w: 2.2 }) + P.beaker(0.3, { x: 120, w: 80, body: 1 }).replace(/40|170/g, function (m) { return m; }), { label: 'Une filtration' })],
      seul: [P.beaker(0.7, { layers: [[0.4, 'blue', 'eau'], [0.3, 'glow', 'huile']] }), P.beaker(0.6, { c: 'ok', lab: 'sirop de menthe' }), P.beaker(0.6, { lab: 'après filtration ?' }), G.svg(320, 120, G.rect(30, 40, 80, 60, { fill: 'blue', op: 0.35, w: 2 }) + G.text(70, 116, '250 mL', { size: 13, bold: true }) + G.arrow(120, 70, 180, 70, { c: 'soft' }) + G.rect(190, 46, 80, 54, { fill: 'blue', op: 0.35, w: 2 }) + G.text(230, 116, '240 mL', { size: 13, bold: true }), { label: 'Une distillation' })]
    }); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '1ac-melanges',
    objectif: {
      fr: 'Distinguer mélange homogène et hétérogène, et séparer les constituants par décantation, filtration et distillation.',
      ar: 'التمييز بين الخليط المتجانس وغير المتجانس، وفصل المكونات بالتصفيق والترشيح والتقطير.'
    },

    ouverture: {
      audio: '../audio/1ac-melanges.mp3', cues: [2.79, 6.33],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 210', label: 'Une eau boueuse',
      hud: [['a', 'aspect'], ['t', 'type'], ['q', 'la rendre limpide ?']],
      draw: function (svg) {
        // au bord d'un oued après l'orage : eau brune qui coule, on en prélève un bécher
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {};
        keep(S('rect', { x: 0, y: 0, width: 360, height: 210, fill: '#1f2833' }, svg));
        keep(S('path', { d: 'M0 150 Q90 136 180 148 T360 144 L360 210 L0 210 Z', fill: '#7a5a3a' }, svg));
        keep(S('path', { d: 'M0 170 Q90 160 180 170 T360 166 L360 210 L0 210 Z', fill: '#8a6a45', opacity: 0.85 }, svg));
        [[30, 160], [300, 168], [340, 176]].forEach(function (p, k) { keep(S('path', { d: 'M' + p[0] + ' 166 q8 -4 16 0', stroke: '#b08a5e', 'stroke-width': 1.4, fill: 'none', 'class': 'amb-glow', style: 'animation-delay:' + k * 0.5 + 's' }, svg)); });
        keep(S('path', { d: 'M0 90 Q60 70 120 86 L120 150 L0 150 Z', fill: '#2c3a2a' }, svg));                         // berge
        keep(S('path', { d: 'M260 80 Q310 66 360 78 L360 150 L260 150 Z', fill: '#2c3a2a' }, svg));
        [[40, 1], [70, -1], [300, 1]].forEach(function (r) { var g = keep(S('g', { 'class': 'amb-sway' }, svg)); S('path', { d: 'M' + r[0] + ' 120 q' + r[1] * 4 + ' -30 ' + r[1] * 8 + ' -56', stroke: '#6f8a4a', 'stroke-width': 2.5, fill: 'none' }, g); });
        e.b = becher(svg, 130);
        return e;
      },
      steps: [
        { cap: 'Après l\'orage, on recueille l\'eau d\'une **flaque**.', hud: { a: ['trouble'], t: '–', q: '–' }, run: function (e) { e.b.set(0); } },
        { cap: 'On voit des **grains de terre** dans l\'eau : c\'est un mélange.', hud: { a: 'trouble', t: ['mélange'], q: '–' }, run: function (e) { e.b.set(0); } },
        { cap: 'Comment la rendre **limpide**, puis pure ? On le saura à la fin.', hud: { a: 'trouble', t: 'mélange', q: ['?'] }, run: function (e) { e.b.set(0); } }
      ]
    },

    predire: {
      q: "On recueille l'eau d'une flaque contenant des grains de terre. Comment la rendre limpide, puis pure ?",
      ar: "نجمع ماء بركة فيه حبيبات تراب. كيف نجعله رائقاً ثم نقياً؟",
      o: ["On la chauffe jusqu'à ébullition", "On la filtre, puis on la distille", "On ajoute du sable et on remue"],
      a: 1,
      e: "La décantation et la filtration éliminent les grains de terre et rendent l'eau limpide. La distillation sépare ensuite l'eau pure des substances dissoutes.",
      ear: "الترشيح والتصفية يزيلان التراب فيصير الماء رائقاً، ثم يفصل التقطير الماء النقي عن المواد المنحلة."
    },

    prepare: [
      ['L\'eau salée est un mélange.', true, 'Elle contient de l\'eau et du sel.'],
      ['Dans l\'eau sucrée, on voit les grains de sucre.', false, 'Le sucre est dissous : on ne le voit plus.'],
      ['Un filtre retient les grosses particules.', true, 'Comme le filtre à café.']
    ],

    regarde: {
      vb: '0 0 360 210', label: 'Séparer les constituants',
      hud: [['m', 'mélange'], ['t', 'technique'], ['r', 'résultat']],
      draw: function (svg) {
        var e = {}; e.b = becher(svg, 40);
        e.f = filtre(svg); e.zoom = loupe(svg); e.dist = distil(svg);
        return e;
      },
      steps: [
        { cap: 'On distingue les grains à l\'œil nu : mélange **hétérogène**.', ar: 'نميز المكونات بالعين المجردة: خليط غير متجانس.', hud: { m: ['hétérogène'], t: '–', r: 'trouble' }, run: function (e) { e.b.set(0); } },
        { cap: 'On attend : la terre tombe au fond. C\'est la **décantation**.', ar: 'ننتظر فتترسب الأتربة في القعر: هذا هو التصفيق.', hud: { m: 'hétérogène', t: ['décantation'], r: 'dépôt au fond' }, run: function (e) { e.b.set(1); } },
        { cap: 'On verse l\'eau sur un **filtre** : il retient les fines particules. C\'est la **filtration**.', ar: 'نصب الماء على ورق الترشيح فيحتجز الدقائق: هذا هو الترشيح.', on: ['f'], hud: { m: 'hétérogène', t: ['filtration'], r: ['limpide'] }, run: function (e) { e.b.set(2); e.f.fill(); } },
        { cap: 'L\'eau limpide contient encore des sels dissous : mélange **homogène**.', ar: 'الماء الرائق ما زال يحتوي على أملاح ذائبة: خليط متجانس.', on: ['f', 'zoom'], hud: { m: ['homogène'], t: 'filtration', r: 'limpide, pas pure' }, run: function (e) { e.b.set(2); e.f.full(); } },
        { cap: 'On chauffe : la vapeur se condense en **eau pure**. C\'est la **distillation**.', ar: 'نسخن فيتكثف البخار ماء خالصا: هذا هو التقطير.', on: ['dist'], hud: { m: 'homogène', t: ['distillation'], r: ['eau pure'] }, run: function (e) { e.b.set(2); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Applique les techniques dans l\'ordre et regarde l\'eau changer.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 210', role: 'img', 'aria-label': 'Bécher' }, st);
          var b = becher(svg, 130), set = MV.hud(c, [['t', 'technique'], ['a', 'aspect', 1]]), row = MV.H('div', 'row', '', c);
          b.set(0); set('t', '–'); set('a', 'trouble');
          var bt = [['Décanter', 1, 'dépôt au fond'], ['Filtrer', 2, 'limpide']];
          bt.forEach(function (x) { var k = MV.H('button', 'btn', x[0], row); k.onclick = function () { b.set(x[1]); set('t', x[0].toLowerCase()); set('a', x[2]); if (x[1] === 2) done(); }; });
        } },
      { title: 'Résolvons ensemble', intro: 'Choisis la technique adaptée à chaque mélange.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Eau et sable : sable au fond. On sépare par :', o: ['décantation', 'distillation'], a: 0 },
            { type: 'opt', q: 'Étape 2. Thé et feuilles : on utilise :', o: ['un filtre', 'un aimant'], a: 0 },
            { type: 'opt', q: 'Étape 3. Récupérer l\'eau pure de l\'eau salée :', o: ['filtration', 'distillation'], a: 1, e: 'Le sel dissous traverse le filtre.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'L\'huile et l\'eau forment un mélange :', o: ['hétérogène', 'homogène'], a: 0 },
      { lvl: 'Niveau 2', q: 'Le sirop de menthe dans l\'eau est un mélange :', o: ['homogène', 'hétérogène'], a: 0 },
      { lvl: 'Niveau 3', q: 'Après filtration, l\'eau boueuse est :', o: ['limpide mais pas pure', 'pure'], a: 0 },
      { lvl: 'Niveau 4', q: 'On distille 250 mL d\'eau salée et on récupère 240 mL d\'eau. Volume perdu (mL) ?', a: 10, unit: 'mL' }
    ],

    bilan: {
      vb: '0 0 360 210', label: 'Rendre l\'eau limpide',
      hud: [['1', 'étape 1'], ['2', 'étape 2'], ['3', 'étape 3']],
      draw: function (svg) { var e = {}; e.b = becher(svg, 130); return e; },
      steps: [
        { cap: '**Décantation** puis **filtration** : l\'eau devient limpide.', hud: { 1: ['décantation'], 2: ['filtration'], 3: '–' }, run: function (e) { e.b.set(1); setTimeout(function () { e.b.set(2); }, 1300); } },
        { cap: 'Pour l\'eau **pure**, il faut la **distillation**. L\'eau du robinet, elle, est traitée en usine.', ar: 'الماء الرائق ليس خالصا؛ للحصول على ماء خالص نلجأ إلى التقطير.', hud: { 1: 'décantation', 2: 'filtration', 3: ['distillation'] }, run: function (e) { e.b.set(2); } }
      ]
    },

    retenir: [
      'Mélange <b>hétérogène</b> : on distingue au moins deux constituants à l\'œil nu. Mélange <b>homogène</b> : on n\'en distingue qu\'un.',
      'On sépare par <b>décantation</b> et <b>filtration</b> (mélanges hétérogènes), puis par <b>distillation</b> pour obtenir une eau pure.'
    ],
    retenirAr: 'الخليط غير المتجانس نميز فيه مكونين على الأقل بالعين المجردة، والخليط المتجانس لا نميز فيه إلا مكونا واحدا. نفصل المكونات بالتصفيق والترشيح، ونحصل على الماء الخالص بالتقطير.',
    voc: [['un mélange homogène', 'خليط متجانس'], ['un mélange hétérogène', 'خليط غير متجانس'], ['la décantation', 'التصفيق'], ['la filtration', 'الترشيح'], ['la distillation', 'التقطير']]
  });
})();
