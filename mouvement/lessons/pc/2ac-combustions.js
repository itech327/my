/* @meta {"id":"2ac-combustions","level":"2","order":3,"theme":"Matière et environnement","title":"Les combustions","ar":"الاحتراقات","lead":"Le chauffe-eau à butane d'une salle de bain fermée peut être dangereux : on suit les atomes pour comprendre la combustion."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  var COL = { C: '#3a3a3a', O: '#e5484d', H: '#f2f2f2' };

  function atome(g, x, y, el, r) { S('circle', { cx: x, cy: y, r: r || 10, fill: COL[el], stroke: '#141517', 'stroke-width': 1.2 }, g); }
  /* atome en relief (reflet), pour la scène « Je regarde » */
  function bille(g, x, y, el, r) {
    r = r || 10; var c = S('g', {}, g);
    S('circle', { cx: x, cy: y, r: r, fill: COL[el], stroke: '#141517', 'stroke-width': 1.2 }, c);
    S('circle', { cx: x - r * 0.35, cy: y - r * 0.35, r: r * 0.32, fill: '#ffffff', opacity: el === 'H' ? 0.5 : 0.28 }, c);
    return c;
  }
  /* braise de charbon : bloc sombre, fissures rouges qui pulsent, petite flamme */
  function braise(g, x, y) {
    S('path', { d: 'M' + (x - 34) + ' ' + (y + 18) + ' l8 -30 l22 -10 l26 6 l12 26 l-14 12 z', fill: '#2b2b2e', stroke: '#141517', 'stroke-width': 1.5 }, g);
    S('path', { d: 'M' + (x - 22) + ' ' + (y + 8) + ' l14 -8 l10 6 l14 -12 M' + (x - 4) + ' ' + (y + 14) + ' l8 -10 l14 4', stroke: '#ff6a3d', 'stroke-width': 2.2, fill: 'none', 'class': 'amb-glow' }, g);
    var f = S('path', { d: 'M' + x + ' ' + (y - 16) + ' q-12 -16 0 -34 q12 18 0 34', fill: '#ff9a3d', opacity: 0.85, 'class': 'amb-flick' }, g); f.setAttribute('data-nodraw', 1);
  }

  /* flamme : couleur selon l'apport d'air (0 à 1) */
  function flamme(svg, x, y) {
    var g = S('g', { 'data-keep': 1 }, svg);
    var f = S('path', { d: 'M' + x + ' ' + y + ' q-22 -30 0 -70 q22 40 0 70', fill: '#4c7bf2' }, g);
    var s = S('g', {}, g); for (var i = 0; i < 8; i++) S('circle', { cx: x - 12 + (i * 7 % 24), cy: y - 80 - (i * 11 % 30), r: 3, fill: '#2a2a2a' }, s);
    S('rect', { x: x - 20, y: y, width: 40, height: 40, rx: 6, fill: '#e5484d' }, g); T(g, x, y + 25, 'butane', 'tag').style.fill = '#fff';
    g.air = function (a) { f.setAttribute('fill', a > 0.6 ? '#4c7bf2' : a > 0.3 ? '#f2a23c' : '#f2c14e'); s.style.opacity = a > 0.6 ? 0 : 1 - a; };
    return g;
  }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var flame = function (c, lab) { return G.svg(320, 180, G.rect(140, 110, 40, 60, { fill: 'card', w: 2 }) + '<path d="M160 40 Q 185 80 170 108 L150 108 Q 135 80 160 40Z" fill="var(--' + (c || 'glow') + ')" fill-opacity=".7" stroke="var(--ink)" stroke-width="1.4"/>' + (lab ? G.text(160, 30, lab, { size: 13, bold: true }) : ''), { label: 'Une flamme' }); };
      var jar = function (lab) { return G.svg(320, 190, G.rect(100, 30, 120, 150, { rx: 12, fill: 'none', w: 2.2 }) + G.rect(102, 120, 116, 58, { fill: 'card', op: 1, c: 'none' }) + G.text(160, 154, lab, { size: 12, bold: true }), { label: 'Eau de chaux' }); };
      return { prep: [flame('glow', 'air ?'), jar('eau de chaux troublée'), K.balance([{ t: 'réactifs', w: 70 }], [{ t: 'produits', w: 70 }])],
        seul: [flame('glow', 'carbone + O₂ → ?'), K.chips([{ t: 'carbone', c: 'blue' }, '+', { t: 'dioxygène', c: 'blue' }, '→', { t: 'dioxyde de carbone', c: 'heat' }]), flame('heat', 'flamme jaune'), G.svg(320, 150, G.rect(80, 40, 160, 90, { fill: 'card', w: 2.2 }) + G.rect(110, 60, 40, 40, { fill: 'blue', op: 0.3, w: 1.6 }) + G.arrow(150, 80, 220, 80, { c: 'ok', w: 2.4 }) + G.text(160, 30, 'aérer ?', { size: 13, bold: true }), { label: 'Une pièce et une fenêtre' })] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '2ac-combustions',
    objectif: {
      fr: 'Identifier les réactifs et les produits d\'une combustion, et connaître le danger d\'une combustion incomplète.',
      ar: 'تحديد المتفاعلات والنواتج في احتراق، ومعرفة خطر الاحتراق غير الكامل.'
    },

    prerequis: {
      fr: 'L\'air et ses constituants ; notion de corps pur et de mélange.',
      ar: 'الهواء ومكوناته ومفهوم الجسم الخالص والخليط.'
    },

    ouverture: {
      audio: '../audio/2ac-combustions.mp3', cues: [2.54, 6.41],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 220', label: 'Un chauffe-eau dans une salle de bain',
      hud: [['l', 'lieu'], ['a', 'air'], ['q', 'danger ?']],
      draw: function (svg) {
        // une petite salle de bain carrelée, un chauffe-eau à gaz au mur, une petite fenêtre ; la bouteille de butane
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {};
        keep(S('rect', { x: 40, y: 20, width: 280, height: 180, fill: '#2e3640' }, svg));
        var tl = keep(S('g', { opacity: 0.5 }, svg));
        for (var y = 20; y <= 200; y += 20) S('line', { x1: 40, y1: y, x2: 320, y2: y, stroke: '#46525e', 'stroke-width': 1 }, tl);
        for (var x = 40; x <= 320; x += 20) S('line', { x1: x, y1: 20, x2: x, y2: 200, stroke: '#46525e', 'stroke-width': 1 }, tl);
        keep(S('rect', { x: 40, y: 182, width: 280, height: 18, fill: '#3a3a40' }, svg));
        keep(S('rect', { x: 150, y: 34, width: 56, height: 86, rx: 8, fill: '#e3e5e8' }, svg));                  // chauffe-eau
        keep(S('rect', { x: 166, y: 82, width: 24, height: 12, rx: 3, fill: '#1d2329' }, svg));
        keep(S('circle', { cx: 178, cy: 88, r: 3, fill: '#4c7bf2', 'class': 'amb-glow' }, svg));
        keep(S('path', { d: 'M178 34 V14 M166 120 V150 Q166 160 140 160 H130', stroke: '#9aa0a8', 'stroke-width': 4, fill: 'none' }, svg));
        keep(S('path', { d: 'M232 150 h50 v32 h-50 Z', fill: '#d9dde3' }, svg));                                   // lavabo
        keep(S('path', { d: 'M256 150 v-16 h14', stroke: '#9aa0a8', 'stroke-width': 3, fill: 'none' }, svg));
        [0, 1.6].forEach(function (d) { keep(S('circle', { cx: 196, cy: 30, r: 8, fill: '#9aa0a8', 'class': 'amb-smoke', style: 'animation-delay:' + d + 's' }, svg)); });   // fumées
        e.fen = S('rect', { x: 250, y: 40, width: 50, height: 40, fill: '#1d3a52', stroke: '#9aa0a8', 'stroke-width': 2 }, svg);
        e.fl = flamme(svg, 110, 150);
        e.q = T(svg, 220, 140, 'danger ?', 'lbl big acc');
        return e;
      },
      steps: [
        { cap: 'Un **chauffe-eau à butane** chauffe l\'eau de la douche.', on: ['fen'], hud: { l: ['salle de bain'], a: 'aérée', q: '–' }, run: function (e) { e.fl.air(1); } },
        { cap: 'On ferme la fenêtre en hiver : l\'air se **renouvelle mal**.', hud: { l: 'salle de bain', a: ['fermée'], q: '–' }, run: function (e) { e.fl.air(0.2); } },
        { cap: 'Pourquoi est-ce **dangereux** ? On le saura à la fin.', on: ['q'], hud: { l: 'salle de bain', a: 'fermée', q: ['?'] }, run: function (e) { e.fl.air(0.2); } }
      ]
    },

    predire: {
      q: "Un chauffe-eau à butane fonctionne fenêtre fermée en hiver. Pourquoi est-ce dangereux ?",
      ar: "سخّان غاز بوتان يشتغل والنافذة مغلقة في الشتاء. لماذا هذا خطير؟",
      o: ["Le butane devient plus explosif quand l'air est froid", "Faute de dioxygène, la combustion est incomplète et produit un gaz toxique", "Le chauffe-eau chauffe trop et brûle les mains"],
      a: 1,
      e: "Sans assez d'air, la combustion est incomplète : elle forme du monoxyde de carbone (CO), un gaz toxique, incolore et sans odeur. C'est pourquoi il faut toujours aérer la pièce.",
      ear: "عند نقص الهواء يكون الاحتراق غير تام فيتكوّن أحادي أكسيد الكربون [[CO]] السام عديم اللون والرائحة. لذلك يجب تهوية الغرفة."
    },

    prepare: [
      ['Un feu a besoin d\'air pour brûler.', true, 'Il consomme le dioxygène de l\'air.'],
      ['Le dioxyde de carbone trouble l\'eau de chaux.', true, 'C\'est son test d\'identification.'],
      ['Pendant une combustion, la matière disparaît.', false, 'Les atomes ne disparaissent pas : ils se réarrangent en de nouveaux corps.']
    ],

    regarde: {
      vb: '0 0 360 230', label: 'Combustion du carbone',
      hud: [['r', 'réactifs'], ['p', 'produits'], ['t', 'test']],
      draw: function (svg) {
        var e = {};
        // réactifs : la braise (carbone) et des molécules de dioxygène qui arrivent de l'air
        e.react = S('g', {}, svg); braise(e.react, 62, 112);
        [[130, 96, 0], [150, 128, 1.2]].forEach(function (q) { var m = S('g', { 'class': 'amb-drift' }, e.react); m.style.animationDelay = q[2] + 's'; bille(m, q[0], q[1], 'O'); bille(m, q[0] + 18, q[1], 'O'); });
        T(e.react, 62, 150, 'carbone', 'tag'); T(e.react, 148, 150, 'dioxygène', 'tag');
        e.fleche = T(svg, 205, 116, '→', 'lbl big acc');
        // produit : les mêmes atomes, réarrangés ; ils partent de la gauche pour former CO2
        e.prod = S('g', {}, svg); var pa = [[246, 110, 'O', 10, 130, 96], [270, 110, 'C', 14, 62, 104], [294, 110, 'O', 10, 168, 128]];
        var ats = pa.map(function (q) { var b = bille(e.prod, q[0], q[1], q[2], q[3]); b.from = [q[4] - q[0], q[5] - q[1]]; return b; });
        T(e.prod, 270, 145, 'dioxyde de carbone', 'tag');
        e.prod.fly = function () {
          ats.forEach(function (b, i) {
            b.style.transition = 'none'; b.style.transform = 'translate(' + b.from[0] + 'px,' + b.from[1] + 'px)'; void b.getBoundingClientRect();
            b.style.transition = 'transform 1.3s cubic-bezier(.2,0,0,1) ' + (0.15 + i * 0.08) + 's'; b.style.transform = 'none';
          });
        };
        // eau de chaux : le gaz barbote, l'eau se trouble
        e.chaux = S('g', {}, svg);
        S('path', { d: 'M296 132 Q300 150 280 168', stroke: '#cfd3d8', 'stroke-width': 3, fill: 'none' }, e.chaux);
        S('rect', { x: 250, y: 160, width: 50, height: 52, rx: 8, fill: 'none', stroke: '#cfd3d8', 'stroke-width': 2.5 }, e.chaux);
        var lait = S('rect', { x: 253, y: 172, width: 44, height: 37, rx: 6, fill: '#e9e9ea' }, e.chaux); lait.style.transition = 'opacity 1.6s'; e.chaux.lait = lait;
        [0, 0.8, 1.6].forEach(function (d, j) { var bb = S('circle', { cx: 272 + j * 5, cy: 204, r: 2.5, fill: 'none', stroke: '#fff', 'stroke-width': 1, 'class': 'amb-bub' }, e.chaux); bb.style.animationDelay = d + 's'; });
        T(e.chaux, 210, 222, 'eau de chaux troublée', 'tag');
        // réchaud à butane : flamme bleue, buée et CO2
        e.bu = S('g', {}, svg);
        T(e.bu, 180, 36, 'butane + dioxygène', 'lbl'); T(e.bu, 180, 58, '→ dioxyde de carbone + eau', 'lbl');
        S('rect', { x: 78, y: 176, width: 64, height: 40, rx: 8, fill: '#e5484d' }, e.bu); T(e.bu, 110, 201, 'butane', 'tag').style.fill = '#fff';
        S('path', { d: 'M90 176 V168 H130 V176 M84 168 H136', stroke: '#9aa0a8', 'stroke-width': 3, fill: 'none' }, e.bu);
        var bleu = S('g', { 'class': 'amb-flick' }, e.bu); bleu.setAttribute('data-nodraw', 1);
        S('path', { d: 'M110 166 q-20 -26 0 -64 q20 38 0 64', fill: '#4c7bf2', opacity: 0.9 }, bleu);
        S('path', { d: 'M110 166 q-9 -14 0 -32 q9 18 0 32', fill: '#bcd0ff' }, bleu);
        [[150, 96, 0], [162, 116, 0.9], [146, 132, 1.7]].forEach(function (q) { var d = S('g', { 'class': 'amb-rise' }, e.bu); d.style.animationDelay = q[2] + 's'; S('path', { d: 'M' + q[0] + ' ' + q[1] + ' q-4 6 0 9 q4 -3 0 -9', fill: '#9fc3f5' }, d); });
        T(e.bu, 190, 120, 'eau (buée)', 'tag', 'start');
        // combustion incomplète : flamme jaune, suie qui monte, CO invisible
        e.inc = S('g', {}, svg);
        var jf = S('g', { 'class': 'amb-flick' }, e.inc); jf.setAttribute('data-nodraw', 1);
        S('path', { d: 'M110 166 q-26 -34 0 -84 q26 50 0 84', fill: '#f2a23c' }, jf); S('path', { d: 'M110 166 q-12 -18 0 -42 q12 24 0 42', fill: '#f2c14e' }, jf);
        for (var i = 0; i < 6; i++) { var su = S('circle', { cx: 100 + (i * 7) % 22, cy: 84, r: 3 + (i % 2), fill: '#2a2a2a', 'class': 'amb-smoke' }, e.inc); su.style.animationDelay = (i * 0.6) + 's'; }
        S('rect', { x: 208, y: 150, width: 140, height: 52, rx: 10, fill: 'rgba(229,72,77,.14)', stroke: '#ff5c5c', 'stroke-width': 1.5 }, e.inc);
        T(e.inc, 278, 170, 'CO : gaz toxique', 'tag').style.fill = '#ff5c5c'; T(e.inc, 278, 190, 'suie : du carbone', 'tag').style.fill = '#ff5c5c';
        return e;
      },
      steps: [
        { cap: 'Le charbon brûle : le **carbone** réagit avec le **dioxygène** de l\'air.', ar: 'يحترق الفحم: يتفاعل الكربون مع ثنائي الأوكسجين.', on: ['react'], hud: { r: ['carbone + dioxygène'], p: '–', t: '–' } },
        { cap: 'Les atomes se **réarrangent** : il se forme du dioxyde de carbone.', ar: 'تترتب الذرات من جديد فيتكون ثنائي أوكسيد الكربون.', on: ['react', 'fleche', 'prod'], hud: { r: 'C + O₂', p: ['CO₂'], t: '–' }, run: function (e) { e.prod.fly(); } },
        { cap: 'Les corps qui disparaissent sont les **réactifs**, ceux qui apparaissent les **produits**.', ar: 'الأجسام التي تختفي هي المتفاعلات، والتي تظهر هي النواتج.', on: ['react', 'fleche', 'prod'], hud: { r: ['réactifs'], p: ['produits'], t: '–' } },
        { cap: 'Le produit trouble l\'**eau de chaux** : c\'est bien du dioxyde de carbone.', ar: 'الناتج يعكر ماء الجير: إنه ثنائي أوكسيد الكربون.', on: ['react', 'fleche', 'prod', 'chaux'], hud: { r: 'C + O₂', p: 'CO₂', t: ['eau de chaux'] }, run: function (e) { var l = e.chaux.lait; l.style.opacity = 0; setTimeout(function () { l.style.opacity = 0.85; }, 1400); } },
        { cap: 'Le butane brûle en donnant du **dioxyde de carbone** et de l\'**eau**.', ar: 'يحترق البوتان فينتج ثنائي أوكسيد الكربون والماء.', on: ['bu'], hud: { r: ['butane + O₂'], p: ['CO₂ + eau'], t: 'buée, eau de chaux' } },
        { cap: 'Sans assez d\'air, la combustion est **incomplète** : du monoxyde de carbone, toxique et sans odeur.', ar: 'عند نقص الهواء يكون الاحتراق غير كامل وينتج أحادي أوكسيد الكربون السام وعديم الرائحة.', on: ['bu', 'inc'], hud: { r: 'butane + peu d\'O₂', p: ['CO + suie'], t: ['danger'] } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Règle l\'arrivée d\'air du brûleur. Observe la flamme et les produits.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 200', role: 'img', 'aria-label': 'Flamme de butane' }, st);
          var f = flamme(svg, 180, 150), set = MV.hud(c, [['f', 'flamme', 1], ['p', 'produits', 1], ['d', 'danger', 1]]), low = false, high = false;
          MV.slider(c, { label: 'air', min: 0, max: 10, value: 10, fmt: function (v) { return v * 10 + ' %'; } }, function (v) {
            var a = v / 10; f.air(a); set('f', a > 0.6 ? 'bleue' : 'jaune'); set('p', a > 0.6 ? 'CO₂ + eau' : 'CO + suie + CO₂ + eau'); set('d', a > 0.6 ? 'faible' : 'élevé');
            if (a > 0.6) high = true; else low = true; if (low && high) done();
          });
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
          MV.H('p', 'small', 'Essaie peu d\'air puis beaucoup d\'air.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'On brûle du soufre dans un flacon de dioxygène. Il se forme du dioxyde de soufre.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Les réactifs sont :', o: ['soufre et dioxygène', 'dioxyde de soufre', 'soufre seul'], a: 0 },
            { type: 'opt', q: 'Étape 2. Le produit est :', o: ['le dioxygène', 'le dioxyde de soufre'], a: 1 },
            { type: 'opt', q: 'Étape 3. Le bilan s\'écrit :', o: ['soufre + dioxygène → dioxyde de soufre', 'dioxyde de soufre → soufre + dioxygène'], a: 0, e: 'Réactifs à gauche de la flèche, produits à droite.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'La combustion du carbone produit :', o: ['du dioxygène', 'du dioxyde de carbone', 'de l\'azote'], a: 1 },
      { lvl: 'Niveau 2', q: 'Dans « carbone + dioxygène → dioxyde de carbone », les réactifs sont :', o: ['carbone et dioxygène', 'dioxyde de carbone'], a: 0 },
      { lvl: 'Niveau 3', q: 'Une flamme jaune qui noircit la casserole indique :', o: ['une combustion complète', 'une combustion incomplète'], a: 1, e: 'La suie est du carbone non brûlé.' },
      { lvl: 'Niveau 4', q: 'Pour éviter l\'intoxication au monoxyde de carbone, il faut :', o: ['fermer les fenêtres', 'aérer et installer le chauffe-eau hors de la salle de bain', 'augmenter la flamme'], a: 1 }
    ],

    bilan: {
      vb: '0 0 360 220', label: 'Le danger expliqué',
      hud: [['a', 'air'], ['p', 'produit'], ['r', 'réponse']],
      draw: function (svg) { var e = {}; e.fl = flamme(svg, 110, 150); e.co = T(svg, 240, 100, 'CO', 'lbl big'); e.co.style.fill = '#ff5c5c'; return e; },
      steps: [
        { cap: 'Pièce fermée : peu de dioxygène, combustion **incomplète**.', hud: { a: ['peu'], p: '–', r: '–' }, run: function (e) { e.fl.air(0.2); } },
        { cap: 'Il se forme du **monoxyde de carbone** : invisible, sans odeur, mortel. Il faut aérer.', ar: 'يتكون أحادي أوكسيد الكربون: غاز سام لا لون له ولا رائحة. يجب التهوية.', on: ['co'], hud: { a: 'peu', p: ['CO'], r: ['aérer'] }, run: function (e) { e.fl.air(0.2); } }
      ]
    },

    retenir: [
      'Une <b>combustion</b> est une réaction chimique : des <b>réactifs</b> (le combustible et le dioxygène) disparaissent et des <b>produits</b> apparaissent. Carbone + dioxygène → dioxyde de carbone ; butane + dioxygène → dioxyde de carbone + eau.',
      'Sans assez d\'air, la combustion est <b>incomplète</b> et produit du <b>monoxyde de carbone</b>, gaz toxique. Il faut toujours aérer.'
    ],
    retenirAr: 'الاحتراق تفاعل كيميائي تختفي فيه المتفاعلات وتظهر النواتج. احتراق البوتان ينتج ثنائي أوكسيد الكربون والماء. عند نقص الهواء يكون الاحتراق غير كامل وينتج أحادي أوكسيد الكربون السام، لذلك يجب التهوية.',
    voc: [['une combustion', 'احتراق'], ['un réactif', 'متفاعل'], ['un produit', 'ناتج'], ['le monoxyde de carbone', 'أحادي أوكسيد الكربون'], ['aérer', 'يهوي']]
  });
})();
