/* @meta {"id":"1ac-cercle","level":"1","order":13,"theme":"Géométrie","title":"Le cercle","ar":"الدائرة","lead":"Une chèvre attachée à un piquet par une corde de 5 m broute l'herbe autour d'elle. La limite de son pré a une forme bien précise : un cercle."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T, O = [180, 105], K = 16; // 1 m = 16 px ; rayon 5 m

  function scene(svg) {
    var g = S('g', { 'data-keep': 1 }, svg), dyn = S('g', {}, g);
    g.set = function (o) { // o.disque, o.cercle, o.rayon, o.diam, o.corde, o.p : [distance, angle]
      while (dyn.firstChild) dyn.removeChild(dyn.firstChild);
      var R = 5 * K;
      if (o.disque) S('circle', { cx: O[0], cy: O[1], r: R, fill: 'rgba(86,208,127,.18)' }, dyn);
      var calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), anim = !calm && dyn.animate;
      if (o.cercle) {
        var cc = S('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: 'var(--acc)', 'stroke-width': 3, transform: 'rotate(-90 ' + O[0] + ' ' + O[1] + ')', 'data-nodraw': 1 }, dyn);
        if (o.trace && anim) {
          // le compas tourne autour de O et trace le cercle
          var L = 2 * Math.PI * R; cc.style.strokeDasharray = L; cc.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 2400, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
          var cp = S('g', {}, dyn);
          S('path', { d: 'M' + O[0] + ' ' + O[1] + ' L' + (O[0] + R / 2) + ' ' + (O[1] - 70) + ' L' + (O[0] + R) + ' ' + O[1], stroke: '#cfd3d8', 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round' }, cp);
          S('circle', { cx: O[0] + R / 2, cy: O[1] - 70, r: 5, fill: '#9aa0a8' }, cp); S('circle', { cx: O[0] + R, cy: O[1], r: 3, fill: '#f2c14e' }, cp);
          cp.style.transformOrigin = O[0] + 'px ' + O[1] + 'px';
          cp.animate([{ transform: 'rotate(-90deg)', opacity: 1 }, { transform: 'rotate(270deg)', opacity: 1, offset: 0.9 }, { transform: 'rotate(270deg)', opacity: 0 }], { duration: 2700, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' });
        }
      }
      S('circle', { cx: O[0], cy: O[1], r: 4, fill: '#e9e9ea' }, dyn); T(dyn, O[0] - 8, O[1] + 16, 'O', 'lbl', 'end');
      if (o.rayon) {
        var ry = S('g', {}, dyn); S('line', { x1: O[0], y1: O[1], x2: O[0] + R * 0.8, y2: O[1] - R * 0.6, stroke: '#f2c14e', 'stroke-width': 3 }, ry); S('circle', { cx: O[0] + R * 0.8, cy: O[1] - R * 0.6, r: 4, fill: '#f2c14e' }, ry);
        T(dyn, O[0] + 40, O[1] - 36, 'r = 5', 'tag');
        // le rayon balaie le cercle : partout la même longueur
        if (anim) { ry.style.transformOrigin = O[0] + 'px ' + O[1] + 'px'; ry.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-360deg)' }], { duration: 9000, iterations: Infinity, easing: 'linear', delay: 900 }); }
      }
      if (o.diam) { S('line', { x1: O[0] - R, y1: O[1], x2: O[0] + R, y2: O[1], stroke: '#7fb2ff', 'stroke-width': 3 }, dyn); T(dyn, O[0] - R - 6, O[1] + 4, 'A', 'lbl', 'end'); T(dyn, O[0] + R + 6, O[1] + 4, 'B', 'lbl', 'start'); T(dyn, O[0] + 40, O[1] + 18, 'AB = 10', 'tag'); }
      if (o.corde) [[150, 230], [110, 20], [250, 330]].forEach(function (q) { var b1 = q[0] * Math.PI / 180, b2 = q[1] * Math.PI / 180; S('line', { x1: O[0] + R * Math.cos(b1), y1: O[1] - R * Math.sin(b1), x2: O[0] + R * Math.cos(b2), y2: O[1] - R * Math.sin(b2), stroke: '#e5484d', 'stroke-width': 1.5, opacity: 0.35 }, dyn); });
      if (o.corde) { var a1 = 200 * Math.PI / 180, a2 = 300 * Math.PI / 180; S('line', { x1: O[0] + R * Math.cos(a1), y1: O[1] - R * Math.sin(a1), x2: O[0] + R * Math.cos(a2), y2: O[1] - R * Math.sin(a2), stroke: '#e5484d', 'stroke-width': 3 }, dyn); T(dyn, O[0] + 6, O[1] + R - 14, 'corde [CD]', 'tag'); }
      if (o.p) { var d = o.p[0] * K, an = o.p[1] * Math.PI / 180, P = [O[0] + d * Math.cos(an), O[1] - d * Math.sin(an)];
        S('line', { x1: O[0], y1: O[1], x2: P[0], y2: P[1], stroke: '#e9e9ea', 'stroke-dasharray': '4 4' }, dyn);
        var pm = S('g', {}, dyn); S('circle', { cx: P[0], cy: P[1], r: 6, fill: '#e9e9ea' }, pm); T(pm, P[0] + 10, P[1] - 6, 'M', 'lbl', 'start');
        // M glisse : dedans, sur le cercle, dehors ; le disque s'allume quand M est dedans
        if (o.va && anim) {
          var dx = Math.cos(an) * K, dy = -Math.sin(an) * K, f = function (dd) { return 'translate(' + ((dd - o.p[0]) * dx) + 'px,' + ((dd - o.p[0]) * dy) + 'px)'; };
          pm.animate([{ transform: f(2) }, { transform: f(2), offset: 0.15 }, { transform: f(5), offset: 0.45 }, { transform: f(5), offset: 0.55 }, { transform: f(7), offset: 0.85 }, { transform: f(7) }], { duration: 6000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
        } }
    };
    return g;
  }
  function position(d) { return d < 5 ? 'à l\'intérieur' : d === 5 ? 'sur le cercle' : 'à l\'extérieur'; }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K) { return ({
      prep: [K.circle({ label: 'Un cercle', extra: G.seg([160, 100], [235, 70], { c: 'soft', w: 2, dash: 1 }) }), K.circle({ pts: [{ a: 20, t: '' }, { a: 130, t: '' }, { a: 250, t: '' }], extra: [20, 130, 250].map(function (a) { return G.seg([160, 100], G.at(160, 100, a, 78), { c: 'blue', w: 2 }); }).join('') }), K.circle({ rad: 'r', diam: 'D', diamAt: -20 })],
      seul: [K.circle({ rad: '6 cm', diam: '?', diamAt: -20 }), K.circle({ diam: '9 cm', rad: '?', radAt: 70, diamAt: -10 }), K.circle({ rad: '4 cm', radAt: 60, pts: [{ a: 200, k: 0.75, t: 'M' }] }), K.circle({ rad: '8 cm', radAt: 60, chord: [160, 220], extra: G.text(160, 196, 'la plus longue corde ?', { size: 13, bold: true }) })]
    }); })(window.MVFIG.G, window.MVFIG.K), /* FIGS:END */
    id: '1ac-cercle',
    objectif: {
      fr: 'Connaître le vocabulaire du cercle (centre, rayon, diamètre, corde), la relation d = 2r, et situer un point par rapport à un cercle.',
      ar: 'معرفة مفردات الدائرة (المركز، الشعاع، القطر، الوتر)، والعلاقة [[d = 2r]]، وتحديد موضع نقطة بالنسبة لدائرة.'
    },

    ouverture: {
      audio: '../audio/1ac-cercle.mp3', cues: [3.42, 5.55],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 210', label: 'La chèvre et le piquet',
      hud: [['c', 'corde'], ['z', 'zone broutée'], ['q', 'forme de la limite ?']],
      draw: function (svg) {
        // un pré : herbe haute autour, une barrière au fond, la chèvre au bout de sa corde
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {}, R = 5 * K, df = S('defs', {}, svg), gr = S('linearGradient', { id: 'cgr', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
        S('stop', { offset: 0, 'stop-color': '#2c4a2c' }, gr); S('stop', { offset: 1, 'stop-color': '#1d331f' }, gr);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 210, fill: 'url(#gr)'.replace('gr', 'cgr') }, svg));
        var fn = keep(S('g', { opacity: 0.55 }, svg));                                                   // barrière
        S('line', { x1: 0, y1: 14, x2: 360, y2: 14, stroke: '#8a6a48', 'stroke-width': 3 }, fn); S('line', { x1: 0, y1: 24, x2: 360, y2: 24, stroke: '#8a6a48', 'stroke-width': 3 }, fn);
        for (var x = 10; x < 360; x += 40) S('rect', { x: x, y: 6, width: 5, height: 26, fill: '#7a5a3a' }, fn);
        for (var i = 0; i < 60; i++) { var gx = (i * 61) % 360, gy = 34 + (i * 37) % 172, dd = Math.hypot(gx - O[0], gy - O[1]);
          if (dd < R + 6) continue;                                                                       // l'herbe haute seulement hors d'atteinte
          var g = keep(S('g', { 'class': 'amb-sway', style: 'animation-delay:' + (i % 6) * 0.3 + 's' }, svg));
          S('path', { d: 'M' + gx + ' ' + gy + ' l-3 -9 M' + gx + ' ' + gy + ' l1 -11 M' + gx + ' ' + gy + ' l4 -8', stroke: '#6f9a4a', 'stroke-width': 1.5 }, g); }
        e.s = scene(svg);
        var gx0 = O[0] + R * 0.8 + 10, gy0 = O[1] - R * 0.6, goat = keep(S('g', {}, svg));                 // la chèvre au bout de la corde
        S('ellipse', { cx: gx0 + 14, cy: gy0, rx: 16, ry: 9, fill: '#e9e3d6' }, goat);
        S('path', { d: 'M' + (gx0 + 4) + ' ' + (gy0 + 6) + ' v10 M' + (gx0 + 10) + ' ' + (gy0 + 7) + ' v10 M' + (gx0 + 20) + ' ' + (gy0 + 7) + ' v10 M' + (gx0 + 26) + ' ' + (gy0 + 6) + ' v10', stroke: '#c9c2b2', 'stroke-width': 2.5 }, goat);
        S('ellipse', { cx: gx0 - 2, cy: gy0 - 6, rx: 7, ry: 5, fill: '#e9e3d6' }, goat);
        S('path', { d: 'M' + (gx0 - 2) + ' ' + (gy0 - 10) + ' q-2 -8 3 -10 M' + (gx0 + 2) + ' ' + (gy0 - 10) + ' q2 -8 7 -8', stroke: '#8a7a5a', 'stroke-width': 1.6, fill: 'none' }, goat);
        S('circle', { cx: gx0 - 5, cy: gy0 - 7, r: 1.2, fill: '#141517' }, goat);
        keep(S('rect', { x: O[0] - 2, y: O[1] - 12, width: 4, height: 14, fill: '#7a5a3a' }, svg));         // le piquet
        return e;
      },
      steps: [
        { cap: 'Une chèvre est attachée au **piquet O** par une corde de **5 m**.', hud: { c: ['5 m'], z: '–', q: '–' }, run: function (e) { e.s.set({ rayon: 1 }); } },
        { cap: 'Elle broute tout ce qu\'elle peut atteindre.', hud: { c: '5 m', z: ['un disque'], q: '–' }, run: function (e) { e.s.set({ rayon: 1, disque: 1 }); } },
        { cap: 'Quelle est la forme exacte de la **limite** de son pré ? On le saura à la fin.', hud: { c: '5 m', z: 'un disque', q: ['?'] }, run: function (e) { e.s.set({ disque: 1 }); } }
      ]
    },

    predire: {
      q: "Une chèvre est attachée à un piquet par une corde de 5 m. Quelle est la plus grande largeur du pré qu'elle peut brouter ?",
      ar: "عنزة مربوطة بوتد بحبل طوله [[5 m]]. ما أكبر عرض للمرعى الذي تستطيع رعيه؟",
      o: ["5 m", "10 m", "25 m"],
      a: 1,
      e: "Le pré est un disque de centre le piquet et de rayon 5 m. Sa plus grande largeur est le diamètre : d = 2 × r = 2 × 5 = 10 m.",
      ear: "المرعى قرص مركزه الوتد وشعاعه [[5 m]]، وأكبر عرض هو القطر: [[d = 2 × r = 10 m]]."
    },

    prepare: [
      ['On trace un cercle avec un compas.', true, 'La pointe sur le centre, l\'écartement égal au rayon.'],
      ['Tous les points d\'un cercle sont à la même distance du centre.', true, 'Cette distance est le rayon.'],
      ['Le diamètre est la moitié du rayon.', false, 'Le diamètre est le double du rayon.']
    ],

    regarde: {
      vb: '0 0 360 210', label: 'Le vocabulaire du cercle',
      hud: [['m', 'mot'], ['d', 'définition'], ['v', 'valeur']],
      draw: function (svg) { var e = {}; e.s = scene(svg); return e; },
      steps: [
        { cap: 'Le **cercle** de centre O et de rayon 5 : tous les points situés **à 5 de O**.', ar: 'الدائرة التي مركزها O وشعاعها 5: جميع النقط التي تبعد عن O بالمسافة 5.', hud: { m: ['cercle'], d: 'points à distance r de O', v: 'r = 5' }, run: function (e) { e.s.set({ cercle: 1, trace: 1 }); } },
        { cap: 'Un **rayon** relie le centre à un point du cercle.', ar: 'الشعاع قطعة تصل المركز بنقطة من الدائرة.', hud: { m: ['rayon'], d: 'centre → cercle', v: '5' }, run: function (e) { e.s.set({ cercle: 1, rayon: 1 }); } },
        { cap: 'Un **diamètre** passe par le centre : **d = 2 × r**.', ar: 'القطر يمر من المركز: [[d = 2 × r]].', hud: { m: ['diamètre'], d: 'corde passant par O', v: ['10'] }, run: function (e) { e.s.set({ cercle: 1, diam: 1 }); } },
        { cap: 'Une **corde** relie deux points du cercle. Le diamètre est la plus longue des cordes.', ar: 'الوتر قطعة تصل نقطتين من الدائرة، والقطر أطول الأوتار.', hud: { m: ['corde'], d: 'deux points du cercle', v: '≤ 10' }, run: function (e) { e.s.set({ cercle: 1, diam: 1, corde: 1 }); } },
        { cap: 'Un point M est **à l\'intérieur** si OM < r, **sur** le cercle si OM = r, **à l\'extérieur** si OM > r.', ar: 'تكون النقطة داخل الدائرة إذا كان [[OM < r]]، وعليها إذا كان [[OM = r]]، وخارجها إذا كان [[OM > r]].', hud: { m: ['position'], d: 'comparer OM et r', v: 'OM < r, = r, > r' }, run: function (e) { e.s.set({ cercle: 1, p: [7, 30], va: 1 }); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Éloigne le point M du centre. Place-le exactement sur le cercle.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 210', role: 'img', 'aria-label': 'Cercle et point M' }, st);
          var s = scene(svg), set = MV.hud(c, [['d', 'OM'], ['p', 'position', 1]]);
          MV.slider(c, { label: 'OM', min: 1, max: 6, value: 2 }, function (d) { s.set({ cercle: 1, disque: 1, p: [d, 40] }); set('d', d); set('p', position(d)); if (d === 5) done(); });
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
          MV.H('p', 'small', 'Le rayon du cercle vaut 5.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'Un cercle a un diamètre de 14 cm.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { q: 'Étape 1. Son rayon (cm) ?', a: 7 },
            { type: 'opt', q: 'Étape 2. Un point M avec OM = 9 cm est :', o: ['à l\'extérieur', 'à l\'intérieur'], a: 0 },
            { type: 'opt', q: 'Étape 3. Une corde de ce cercle peut-elle mesurer 16 cm ?', o: ['non', 'oui'], a: 0, e: 'La plus longue corde est le diamètre : 14 cm.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Rayon 6 cm. Diamètre (cm) ?', a: 12 },
      { lvl: 'Niveau 2', q: 'Diamètre 9 cm. Rayon (cm) ?', a: 4.5 },
      { lvl: 'Niveau 3', q: 'r = 4 cm et OM = 3 cm. M est :', o: ['à l\'intérieur', 'sur le cercle', 'à l\'extérieur'], a: 0 },
      { lvl: 'Niveau 4', q: 'La plus longue corde d\'un cercle de rayon 8 cm mesure ? cm', a: 16 }
    ],

    bilan: {
      vb: '0 0 360 210', label: 'Le pré de la chèvre',
      hud: [['c', 'centre'], ['r', 'rayon'], ['l', 'limite']],
      draw: function (svg) { var e = {}; e.s = scene(svg); return e; },
      steps: [
        { cap: 'Les points les plus loin qu\'elle atteint sont tous **à 5 m du piquet**.', hud: { c: ['piquet O'], r: ['5 m'], l: '–' }, run: function (e) { e.s.set({ disque: 1, rayon: 1 }); } },
        { cap: 'La limite est le **cercle de centre O et de rayon 5 m** ; le pré est le **disque**.', ar: 'حدود المرعى دائرة مركزها الوتد وشعاعها 5 أمتار، والمرعى هو القرص.', hud: { c: 'piquet O', r: '5 m', l: ['cercle'] }, run: function (e) { e.s.set({ disque: 1, cercle: 1, rayon: 1 }); } }
      ]
    },

    retenir: [
      'Le <b>cercle</b> de centre O et de rayon r est l\'ensemble des points situés à la distance r de O. Le <b>diamètre</b> mesure <b class="mono">d = 2r</b> ; c\'est la plus longue <b>corde</b>.',
      'Un point M est à l\'intérieur si <b class="mono">OM &lt; r</b>, sur le cercle si <b class="mono">OM = r</b>, à l\'extérieur si <b class="mono">OM &gt; r</b>.'
    ],
    retenirAr: 'الدائرة التي مركزها O وشعاعها r هي مجموعة النقط التي تبعد عن O بالمسافة r. القطر [[d = 2r]] وهو أطول وتر.',
    voc: [['un cercle', 'دائرة'], ['le centre', 'المركز'], ['le rayon', 'الشعاع'], ['le diamètre', 'القطر'], ['une corde', 'وتر']]
  });
})();
