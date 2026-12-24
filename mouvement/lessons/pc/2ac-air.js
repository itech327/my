/* @meta {"id":"2ac-air","level":"2","order":1,"theme":"Matière et environnement","title":"L'air qui nous entoure","ar":"الهواء من حولنا","lead":"On peut encore gonfler un ballon déjà rond : l'air est un mélange de gaz, compressible et expansible."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;

  /* seringue bouchée avec des particules qui s'agitent ; v = volume en mL (20 à 60) */
  function seringue(svg, y0, opts) {
    opts = opts || {};
    var g = S('g', {}, svg), X0 = 40, K = 4.5, N = opts.n || 24; // 1 mL = 4,5 px
    S('rect', { x: X0 - 8, y: y0 - 2, width: 8, height: 64, fill: '#9aa0a8' }, g);                 // bouchon
    S('rect', { x: X0, y: y0, width: 60 * K + 10, height: 60, fill: 'none', stroke: '#9aa0a8', 'stroke-width': 3 }, g);
    var air = S('rect', { x: X0, y: y0 + 2, width: 0, height: 56, fill: 'var(--acc-bg)' }, g);
    var pist = S('g', {}, g);
    S('rect', { x: 0, y: y0 + 2, width: 8, height: 56, fill: '#cfd3d8' }, pist);
    S('rect', { x: 8, y: y0 + 26, width: 70, height: 8, fill: '#6b6f76' }, pist);
    var ps = [];
    for (var i = 0; i < N; i++) ps.push({ u: Math.random(), w: Math.random(), du: (Math.random() - .5) * .02, dw: (Math.random() - .5) * .02, c: S('circle', { r: 4, fill: opts.mix && i % 5 === 0 ? '#e9e9ea' : 'var(--acc)' }, g) });
    var v = 40, run = true;
    g.vol = function (nv) { v = nv; air.setAttribute('width', v * K); pist.setAttribute('transform', 'translate(' + (X0 + v * K) + ',0)'); };
    function tick() {
      ps.forEach(function (p) {
        p.u += p.du; p.w += p.dw;
        if (p.u < 0 || p.u > 1) { p.du = -p.du; p.u = Math.max(0, Math.min(1, p.u)); }
        if (p.w < 0 || p.w > 1) { p.dw = -p.dw; p.w = Math.max(0, Math.min(1, p.w)); }
        p.c.setAttribute('cx', X0 + 6 + p.u * (v * K - 12)); p.c.setAttribute('cy', y0 + 8 + p.w * 44);
      });
      if (run) requestAnimationFrame(tick);
    }
    g.vol(40); requestAnimationFrame(tick);
    return g;
  }
  /* manomètre : aiguille selon la pression (en bar, 0 à 3) */
  function mano(svg, cx, cy) {
    var g = S('g', {}, svg);
    S('circle', { cx: cx, cy: cy, r: 34, fill: '#17181a', stroke: '#5b6068', 'stroke-width': 2 }, g);
    for (var k = 0; k <= 3; k++) { var a = (-120 + k * 80) * Math.PI / 180; T(g, cx + 24 * Math.sin(a), cy - 24 * Math.cos(a) + 4, k, 'tag'); }
    var h = S('line', { x1: cx, y1: cy, x2: cx, y2: cy - 26, stroke: 'var(--acc)', 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
    h.style.cssText = 'transition:transform .6s;transform-box:view-box;transform-origin:' + cx + 'px ' + cy + 'px';
    T(g, cx, cy + 50, 'pression (bar)', 'tag');
    g.p = function (p) { h.style.transform = 'rotate(' + (-120 + Math.min(3, p) * 80) + 'deg)'; };
    g.p(1);
    return g;
  }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return ({
      prep: [G.svg(320, 180, G.circle(160, 85, 70, { fill: 'card', w: 2.2 }) + P.particles('gaz', { x: 105, w: 110, body: 1, lab: false, nobox: 1 }), { label: 'Un ballon d’air' }), K.pie(5, 4, { w: 320, cx: 160, cy: 70, r: 60, label: 'Composition de l’air' }), G.svg(320, 196, P.particles('gaz', { x: 30, w: 110, body: 1, lab: 'petit volume' }) + P.particles('gaz', { x: 180, w: 120, body: 1, lab: 'grand volume' }), { label: 'Un gaz occupe tout l’espace' })],
      seul: [K.pie(5, 4, { w: 320, cx: 160, cy: 70, r: 60, label: 'Le gaz le plus abondant : ?' }), G.svg(320, 120, G.rect(40, 40, 200, 40, { fill: 'card', w: 2.2 }) + G.rect(60, 44, 10, 32, { fill: 'ink', c: 'none' }) + G.line(70, 60, 290, 60, { w: 3 }) + G.arrow(250, 96, 300, 96, { c: 'heat', w: 2.4 }) + G.text(160, 30, 'pression ?', { size: 13, bold: true }), { label: 'On tire le piston' }), K.pie(5, 1, { w: 320, cx: 160, cy: 70, r: 60, label: '200 m³ : dioxygène ?' }), G.svg(320, 196, P.particles('gaz', { x: 30, w: 110, body: 1, lab: 'avant' }) + P.particles('gaz', { x: 200, w: 70, body: 1, lab: 'comprimé' }), { label: 'Comprimer l’air' })]
    }); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '2ac-air',
    objectif: {
      fr: 'Connaître la composition de l\'air et expliquer qu\'il est compressible et expansible.',
      ar: 'معرفة مكونات الهواء وتفسير قابليته للانضغاط والتمدد.'
    },

    prerequis: {
      fr: 'Les trois états de la matière ; notion de mélange vue en 1AC.',
      ar: 'الحالات الفيزيائية الثلاث للمادة ومفهوم الخليط.'
    },

    ouverture: {
      audio: '../audio/2ac-air.mp3', cues: [2.38, 5.9],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 240', label: 'Un ballon qu\'on gonfle',
      hud: [['b', 'ballon'], ['a', 'air'], ['q', 'question']],
      draw: function (svg) {
        // un ballon de foot sur un terrain de quartier, une pompe à main reliée à la valve
        var e = {}, keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var df = S('defs', {}, svg);
        var gr = S('linearGradient', { id: 'agr', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#2f5a33' }, gr); S('stop', { offset: 1, 'stop-color': '#1d3a22' }, gr);
        var bl = S('radialGradient', { id: 'abal', cx: 0.38, cy: 0.32, r: 0.75 }, df); S('stop', { offset: 0, 'stop-color': '#ffffff' }, bl); S('stop', { offset: 1, 'stop-color': '#b8bcc4' }, bl);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 240, fill: '#1b2230' }, svg));
        keep(S('rect', { x: 0, y: 160, width: 360, height: 80, fill: 'url(#agr)' }, svg));
        keep(S('path', { d: 'M0 196 Q180 180 360 196', stroke: '#e9e9ea', 'stroke-width': 2, fill: 'none', opacity: 0.35 }, svg));
        keep(S('ellipse', { cx: 180, cy: 186, rx: 62, ry: 9, fill: '#0e1a10', opacity: 0.6 }, svg));    // ombre
        e.ballon = S('circle', { cx: 180, cy: 110, r: 70, fill: 'url(#abal)', stroke: '#8a8f98', 'stroke-width': 2 }, svg);
        e.ballon.setAttribute('data-keep', 1); e.ballon.style.transition = 'r .8s, fill .8s';
        var pat = keep(S('g', {}, svg));                                   // pentagones du ballon
        S('path', { d: 'M180 86 L203 103 L194 130 L166 130 L157 103 Z', fill: '#25272c' }, pat);
        [[180, 86, 180, 52], [203, 103, 236, 92], [194 , 130, 214, 158], [166, 130, 146, 158], [157, 103, 124, 92]].forEach(function (l) { S('line', { x1: l[0], y1: l[1], x2: l[2], y2: l[3], stroke: '#3a3d44', 'stroke-width': 2 }, pat); });
        S('path', { d: 'M164 46 L196 46 L206 60 L180 52 L154 60 Z', fill: '#25272c' }, pat);
        S('path', { d: 'M236 92 L248 110 L244 136 L228 118 Z', fill: '#25272c' }, pat);
        S('path', { d: 'M124 92 L112 110 L116 136 L132 118 Z', fill: '#25272c' }, pat);
        e.pompe = S('g', {}, svg);
        S('rect', { x: 296, y: 120, width: 22, height: 80, rx: 5, fill: '#4f6fa8' }, e.pompe);
        S('rect', { x: 304, y: 96, width: 6, height: 26, fill: '#9aa0a8' }, e.pompe);
        S('rect', { x: 288, y: 90, width: 38, height: 8, rx: 4, fill: '#2b2d33' }, e.pompe);
        S('rect', { x: 290, y: 198, width: 34, height: 6, rx: 2, fill: '#2b2d33' }, e.pompe);
        S('path', { d: 'M300 186 C 270 200, 252 150, 248 128', fill: 'none', stroke: '#2b2d33', 'stroke-width': 4 }, e.pompe);
        [0, 1, 2].forEach(function (k) { S('circle', { cx: 252, cy: 140, r: 2.2, fill: '#bfe3f2', 'class': 'amb-rise', style: 'animation-delay:' + k * 1 + 's' }, e.pompe); });
        e.q = T(svg, 180, 225, 'Où se met l\'air en plus ?', 'lbl big acc');
        return e;
      },
      steps: [
        { cap: 'Un ballon de foot est déjà bien **rond**.', hud: { b: ['rond'], a: '–', q: '–' }, run: function (e) { e.ballon.setAttribute('r', 70); } },
        { cap: 'Pourtant, avec la pompe, on fait **entrer encore de l\'air**.', on: ['pompe'], hud: { b: 'rond', a: ['+ air'], q: '–' }, run: function (e) { e.ballon.setAttribute('r', 72); } },
        { cap: 'Il devient plus **dur**, mais garde presque la même taille. **Où** va cet air ?', on: ['pompe', 'q'], hud: { b: ['dur'], a: '+ air', q: ['?'] }, run: function (e) { e.ballon.setAttribute('r', 72); } }
      ]
    },

    predire: {
      q: 'On pompe de l\'air dans un ballon déjà plein. Que deviennent les particules d\'air à l\'intérieur ?',
      ar: 'نضخّ هواء في كرة ممتلئة أصلا. ماذا يحدث لدقائق الهواء داخلها؟',
      o: ['Elles rapetissent pour tenir', 'Elles gardent leur taille et se rapprochent', 'Elles se transforment en liquide'], a: 1,
      e: 'Les particules ne changent pas de taille : c\'est l\'espace entre elles qui diminue. C\'est pour cela que l\'air est compressible.',
      ear: 'دقائق الهواء لا يتغير حجمها، بل تتقارب فيما بينها، ولهذا الهواء قابل للانضغاط.'
    },

    prepare: [
      ['L\'air est de la matière.', true, 'Il a une masse et il occupe un volume, même s\'il est invisible.'],
      ['L\'air est un seul gaz : l\'oxygène.', false, 'L\'air est un mélange de plusieurs gaz.'],
      ['Un gaz occupe tout l\'espace qui lui est offert.', true, 'Il n\'a ni forme propre ni volume propre.']
    ],

    regarde: {
      vb: '0 0 360 300', label: 'L\'air dans une seringue bouchée',
      hud: [['v', 'volume'], ['n', 'particules'], ['p', 'pression']],
      draw: function (svg) {
        var e = {};
        // 100 particules d'air : d'abord mêlées et en mouvement, puis rangées par sorte (78, 21, 1)
        e.compo = S('g', {}, svg);
        var cols = [['diazote', 78, 'var(--acc)'], ['dioxygène', 21, '#e9e9ea'], ['autres gaz', 1, '#f2c14e']], n = 0, pts = [], leg = S('g', { opacity: 0 }, e.compo);
        leg.style.transition = 'opacity .8s .6s';
        cols.forEach(function (c, j) {
          for (var i = 0; i < c[1]; i++, n++) {
            var a = (n * 137.5) * Math.PI / 180, r = 12 + 92 * Math.sqrt(((n * 61) % 100) / 100), mx = 180 + r * Math.cos(a) * 1.5, my = 70 + r * Math.sin(a) * 0.55;
            var w = S('g', {}, e.compo), d = S('g', { 'class': 'amb-drift' }, w); d.style.animationDelay = (n % 9) * 0.4 + 's';
            S('circle', { cx: mx, cy: my, r: 5, fill: c[2] }, d);
            w.sorted = [30 + (n % 20) * 15 - mx, 30 + Math.floor(n / 20) * 15 - my]; w.style.transition = 'transform 1.4s cubic-bezier(.2,0,0,1) ' + (n % 20) * 0.02 + 's'; pts.push(w);
          }
          T(leg, [30, 128, 250][j], 120, (j === 2 ? 'autres' : c[0]) + ' ' + c[1] + ' %', 'tag', 'start');
        });
        e.compo.sort = function (on) { pts.forEach(function (w) { w.style.transform = on ? 'translate(' + w.sorted[0] + 'px,' + w.sorted[1] + 'px)' : 'none'; }); leg.setAttribute('opacity', on ? 1 : 0); };
        e.ser = seringue(svg, 160); e.mano = mano(svg, 300, 70);
        return e;
      },
      steps: [
        { cap: 'L\'air est un **mélange** de gaz. Sur 100 particules :', ar: 'الهواء خليط من عدة غازات.', on: ['compo'], hud: { v: '–', n: '100', p: '–' }, run: function (e) { e.compo.sort(false); } },
        { cap: 'environ **78** de diazote, **21** de dioxygène et 1 d\'autres gaz.', ar: 'حوالي 78% ثنائي الأزوت و 21% ثنائي الأوكسجين و 1% غازات أخرى.', on: ['compo'], hud: { v: '–', n: ['78 + 21 + 1'], p: '–' }, run: function (e) { e.compo.sort(true); } },
        { cap: 'Dans une seringue **bouchée**, les particules d\'air bougent sans arrêt.', ar: 'في محقنة مسدودة تتحرك دقائق الهواء باستمرار.', on: ['ser', 'mano'], hud: { v: ['40 mL'], n: '24', p: '1 bar' }, run: function (e) { e.ser.vol(40); e.mano.p(1); } },
        { cap: 'On pousse le piston : le volume diminue. L\'air est **compressible**.', ar: 'ندفع المكبس فيصغر الحجم: الهواء قابل للانضغاط.', on: ['ser', 'mano'], hud: { v: ['20 mL'], n: '24', p: ['2 bar'] }, run: function (e) { e.ser.vol(20); e.mano.p(2); } },
        { cap: 'Même nombre de particules, mais **plus serrées** : la pression augmente.', ar: 'نفس عدد الدقائق لكنها تتقارب، فيرتفع الضغط.', on: ['ser', 'mano'], hud: { v: '20 mL', n: ['24'], p: ['2 bar'] }, run: function (e) { e.ser.vol(20); e.mano.p(2); } },
        { cap: 'On tire le piston : l\'air occupe plus de place. Il est **expansible**.', ar: 'نسحب المكبس فيشغل الهواء حجما أكبر: الهواء قابل للتمدد.', on: ['ser', 'mano'], hud: { v: ['60 mL'], n: '24', p: ['0,7 bar'] }, run: function (e) { e.ser.vol(60); e.mano.p(0.67); } },
        { cap: 'Les particules ne grossissent pas : c\'est l\'**espace entre elles** qui change.', ar: 'الدقائق لا يتغير حجمها، بل المسافة بينها هي التي تتغير.', on: ['ser', 'mano'], hud: { v: '60 mL', n: '24', p: '0,7 bar' }, run: function (e) { e.ser.vol(60); e.mano.p(0.67); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Déplace le piston de la seringue bouchée. Observe la pression et les particules.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 200', role: 'img', 'aria-label': 'Seringue bouchée et manomètre' }, st);
          var s = seringue(svg, 110), m = mano(svg, 300, 50), set;
          MV.slider(c, { label: 'volume', min: 20, max: 60, step: 5, value: 40, fmt: function (v) { return v + ' mL'; } }, function (v) {
            var p = 40 / v; s.vol(v); m.p(p);
            if (set) { set('v', v + ' mL'); set('p', MV.fmt(p, 1) + ' bar'); set('n', '24'); }
          });
          set = MV.hud(c, [['v', 'volume'], ['n', 'particules'], ['p', 'pression', 1]]);
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
          MV.H('p', 'small', 'Valeurs de pression indicatives, à température constante.', c);
          done();
        } },
      { title: 'Résolvons ensemble', intro: 'Explique ce qui se passe quand on comprime l\'air.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Quand on pousse le piston, le nombre de particules d\'air :', o: ['augmente', 'reste le même', 'diminue'], a: 1, e: 'La seringue est bouchée : aucune particule n\'entre ni ne sort.' },
            { type: 'opt', q: 'Étape 2. Ce qui change, c\'est :', o: ['la taille des particules', 'la distance entre les particules', 'la couleur de l\'air'], a: 1, e: 'Les particules se rapprochent.' },
            { q: 'Étape 3. Dans 100 L d\'air, combien de litres de dioxygène environ ?', a: 21, unit: 'L', hint: 'Le dioxygène représente environ 21 % de l\'air.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Le gaz le plus abondant dans l\'air est :', o: ['le dioxygène', 'le diazote', 'le dioxyde de carbone'], a: 1, e: 'Environ 78 % de l\'air.' },
      { lvl: 'Niveau 2', q: 'On tire le piston d\'une seringue bouchée. La pression de l\'air :', o: ['augmente', 'diminue', 'ne change pas'], a: 1, e: 'Les particules s\'écartent : la pression diminue.' },
      { lvl: 'Niveau 3', q: 'Une salle contient 200 m³ d\'air. Quel volume de dioxygène environ ?', a: 42, unit: 'm³', hint: '21 % de 200 = 0,21 × 200.' },
      { lvl: 'Niveau 4', q: 'Pourquoi peut-on comprimer l\'air ?', o: ['Les particules d\'air rétrécissent.', 'Il y a beaucoup d\'espace vide entre les particules d\'air.', 'L\'air disparaît quand on le comprime.'], a: 1, e: 'Le modèle particulaire explique la compressibilité.' }
    ],

    bilan: {
      vb: '0 0 360 240', label: 'Le ballon s\'explique',
      hud: [['n', 'particules'], ['v', 'volume'], ['p', 'pression']],
      draw: function (svg) {
        var e = {};
        S('circle', { cx: 180, cy: 110, r: 80, fill: 'none', stroke: '#9aa0a8', 'stroke-width': 3 }, svg);
        e.peu = S('g', {}, svg); e.bcp = S('g', {}, svg);
        for (var i = 0; i < 40; i++) {
          var a = i * 2.39996, r = 68 * Math.sqrt((i + 0.5) / 40);
          S('circle', { cx: 180 + r * Math.cos(a), cy: 110 + r * Math.sin(a), r: 4, fill: 'var(--acc)' }, (i * 7) % 40 < 18 ? e.peu : e.bcp);
        }
        return e;
      },
      steps: [
        { cap: 'Avant : des particules d\'air dans le ballon, assez **écartées**.', on: ['peu'], hud: { n: ['18'], v: 'même', p: '–' } },
        { cap: 'La pompe ajoute des particules dans **le même volume**.', on: ['peu', 'bcp'], hud: { n: ['40'], v: ['même'], p: '–' } },
        { cap: 'Elles sont plus **serrées** : la pression augmente, le ballon devient dur.', ar: 'الدقائق تتقارب فيرتفع الضغط وتصبح الكرة صلبة.', on: ['peu', 'bcp'], hud: { n: '40', v: 'même', p: ['augmente'] } }
      ]
    },

    retenir: [
      'L\'air est un <b>mélange</b> de gaz : environ 78 % de diazote, 21 % de dioxygène et 1 % d\'autres gaz.',
      'L\'air est <b>compressible</b> et <b>expansible</b> : le nombre de particules ne change pas, c\'est la distance entre elles qui change, et donc la pression.'
    ],
    retenirAr: 'الهواء خليط من الغازات: حوالي 78% ثنائي الأزوت و 21% ثنائي الأوكسجين و 1% غازات أخرى. الهواء قابل للانضغاط والتمدد: عدد الدقائق ثابت وتتغير المسافة بينها فيتغير الضغط.',
    voc: [['le diazote', 'ثنائي الأزوت'], ['le dioxygène', 'ثنائي الأوكسجين'], ['compressible', 'قابل للانضغاط'], ['expansible', 'قابل للتمدد'], ['la pression', 'الضغط'], ['la particule', 'الدقيقة']]
  });
})();
