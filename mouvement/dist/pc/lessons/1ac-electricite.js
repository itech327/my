/* @meta {"id":"1ac-electricite","level":"1","order":8,"theme":"Électricité","title":"L'électricité autour de nous","ar":"الكهرباء من حولنا","lead":"Coupure de courant un soir : la télévision s'éteint, mais la lampe de poche fonctionne encore. Chaque appareil a besoin d'une source, et toutes ne se valent pas."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  // appareil -> [source, ce qu'il produit, branché au secteur ?]
  var APP = {
    'télévision': ['secteur 220 V', 'lumière et son', 1], 'lampe de poche': ['piles', 'lumière', 0],
    'téléphone': ['batterie', 'lumière et son', 0], 'ventilateur': ['secteur 220 V', 'mouvement', 1], 'radiateur': ['secteur 220 V', 'chaleur', 1]
  };

  /* source → appareil → effet, et un éclair si le secteur est coupé */
  function chaine(svg) {
    var g = S('g', { 'data-keep': 1 }, svg), boxes = [];
    ['source', 'récepteur', 'effet'].forEach(function (n, i) {
      var x = 12 + i * 118, r = S('rect', { x: x, y: 70, width: 108, height: 64, rx: 10, fill: '#1d1f23', stroke: '#5b6068', 'stroke-width': 2 }, g);
      T(g, x + 54, 60, n, 'tag'); var t = T(g, x + 54, 128, '', 'lbl'); t.style.fontSize = '10px'; var ic = S('g', { transform: 'translate(' + (x + 54) + ' 96)' }, g); boxes.push({ r: r, t: t, ic: ic });
      if (i < 2) S('path', { d: 'M' + (x + 109) + ' 102 h8 l-4 -4 m4 4 l-4 4', stroke: '#9aa0a8', fill: 'none', 'stroke-width': 2 }, g);
    });
    var cut = S('path', { d: 'M60 150 l10 18 h-8 l8 18', stroke: '#e5484d', 'stroke-width': 3, fill: 'none' }, g), tc = T(g, 76, 190, 'coupure', 'tag', 'start');
    var fil = S('path', { d: 'M120 150 H248', stroke: '#5b6068', 'stroke-width': 2 }, g), cur = S('path', { d: 'M120 150 H248', 'class': 'amb-cur' }, g);
    T(g, 184, 166, 'courant', 'tag');
    /* petites icônes : source, appareil, effet (centrées sur 0, 0) */
    function ico(gr, k, on) {
      while (gr.firstChild) gr.removeChild(gr.firstChild);
      var st = { fill: 'none', stroke: '#e9e9ea', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      function P(d, o) { var a = {}, q; for (q in st) a[q] = st[q]; for (q in (o || {})) a[q] = o[q]; a.d = d; return S('path', a, gr); }
      if (k === 'piles' || k === 'batterie') { P('M-16 -8 h28 v16 h-28 z M12 -3 h4 v6 h-4'); P('M-10 -2 v4 M-4 0 h-12', { stroke: '#56d07f' }); }
      else if (k === 'secteur 220 V') { P('M-14 -14 h28 v28 h-28 z'); S('circle', { cx: -5, cy: 0, r: 2.5, fill: '#e9e9ea' }, gr); S('circle', { cx: 5, cy: 0, r: 2.5, fill: '#e9e9ea' }, gr); P('M-2 -20 l-4 6 h5 l-3 6', { stroke: '#f2c14e' }); }
      else if (k === 'lampe de poche') { P('M-18 -6 h20 l10 -6 v24 l-10 -6 h-20 z'); }
      else if (k === 'radiateur') { P('M-16 -12 v24 M-8 -12 v24 M0 -12 v24 M8 -12 v24 M16 -12 v24 M-18 12 h36'); }
      else if (k === 'ventilateur') { var f = S('g', { 'class': on ? 'amb-spin' : '' }, gr); ['M0 0 q-6 -14 4 -16 q4 8 -4 16', 'M0 0 q14 -4 14 6 q-8 2 -14 -6', 'M0 0 q-8 12 -14 4 q6 -6 14 -4'].forEach(function (d) { var a = {}, q; for (q in st) a[q] = st[q]; a.d = d; a.fill = 'rgba(233,233,234,.25)'; S('path', a, f); }); }
      else if (k === 'télévision' || k === 'téléphone') { P(k === 'téléphone' ? 'M-8 -15 h16 v30 h-16 z' : 'M-18 -12 h36 v22 h-36 z M-6 14 h12'); }
      else if (k === 'lumière' || k === 'lumière et son') { var l = S('g', { 'class': on ? 'amb-glow' : '' }, gr); S('circle', { r: 7, fill: on ? '#f2c14e' : '#3a3d42' }, l); for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; S('line', { x1: Math.cos(a) * 11, y1: Math.sin(a) * 11, x2: Math.cos(a) * 16, y2: Math.sin(a) * 16, stroke: on ? '#f2c14e' : '#3a3d42', 'stroke-width': 2, 'stroke-linecap': 'round' }, l); }
        if (k === 'lumière et son') P('M22 -8 q6 8 0 16 M28 -12 q9 12 0 24', { stroke: on ? '#7fb2ff' : '#3a3d42' }); }
      else if (k === 'chaleur') { [-10, 0, 10].forEach(function (x, i) { var w = S('g', { 'class': on ? 'amb-rise' : '' }, gr); w.style.animationDelay = i * 0.4 + 's'; var a = {}, q; for (q in st) a[q] = st[q]; a.d = 'M' + x + ' 12 q-5 -6 0 -12 t0 -12'; a.stroke = on ? '#ff8a3d' : '#3a3d42'; S('path', a, w); }); }
      else if (k === 'mouvement') { P('M-14 0 a14 14 0 1 1 6 11', { stroke: on ? '#56d07f' : '#3a3d42' }); P('M-8 11 l-1 -7 m1 7 l-7 -1', { stroke: on ? '#56d07f' : '#3a3d42' }); }
      else if (k === 'rien') { P('M-10 -10 l20 20 M10 -10 l-20 20', { stroke: '#e5484d' }); }
    }
    g.set = function (app, coupure) {
      var a = APP[app], marche = !(coupure && a[2]);
      boxes[0].t.textContent = a[0]; boxes[1].t.textContent = app; boxes[2].t.textContent = marche ? a[1] : 'rien';
      ico(boxes[0].ic, a[0], marche); ico(boxes[1].ic, app, marche); ico(boxes[2].ic, marche ? a[1] : 'rien', marche); cur.style.opacity = marche ? 1 : 0;
      boxes.forEach(function (b, i) { b.r.setAttribute('stroke', marche ? 'var(--acc)' : (i === 0 ? '#e5484d' : '#5b6068')); });
      cut.style.opacity = tc.style.opacity = coupure ? 1 : 0;
      return marche;
    };
    return g;
  }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var pile = function (lab) { return G.svg(320, 120, P.comp('pile', 160, 60) + G.line(100, 60, 147, 60, { w: 2.4 }) + G.line(173, 60, 220, 60, { w: 2.4 }) + (lab ? G.text(160, 104, lab, { size: 13, bold: true }) : ''), { label: 'Une pile' }); };
      return { prep: [pile('1,5 V'), P.loop([['lampe', { on: true }]]), G.svg(320, 150, G.rect(110, 30, 100, 100, { rx: 14, fill: 'card', w: 2.4 }) + G.circle(140, 80, 9, { fill: 'ink' }) + G.circle(180, 80, 9, { fill: 'ink' }) + G.text(160, 146, '220 V', { size: 13, bold: true, c: 'heat-text' }), { label: 'Une prise du secteur' })],
        seul: [G.svg(320, 140, G.rect(120, 20, 80, 110, { rx: 12, fill: 'card', w: 2.2 }) + G.rect(135, 35, 50, 70, { fill: 'ok', op: 0.4, c: 'none' }) + G.text(160, 76, 'pile ?', { size: 12, bold: true }), { label: 'Une batterie de téléphone' }),
          G.svg(320, 140, G.poly([[60, 110], [250, 110], [270, 80], [150, 50], [80, 70]], { fill: 'card', w: 2.2 }) + [0, 1, 2].map(function (i) { return G.arc(120 + i * 40, 40, 10, 0, 180, { open: 1, c: 'heat', w: 2, fx: 'float' }); }).join(''), { label: 'Un fer à repasser' }),
          G.svg(320, 150, G.rect(110, 30, 100, 100, { rx: 14, fill: 'card', w: 2.4 }) + G.circle(140, 80, 9, { fill: 'ink' }) + G.circle(180, 80, 9, { fill: 'ink' }) + G.text(160, 146, '? V', { size: 13, bold: true }), { label: 'Une prise du secteur' }),
          G.svg(320, 120, [0, 1, 2].map(function (i) { return P.comp('pile', 90 + i * 70, 60); }).join('') + G.line(40, 60, 77, 60, { w: 2.4 }) + G.line(103, 60, 147, 60, { w: 2.4 }) + G.line(173, 60, 217, 60, { w: 2.4 }) + G.line(243, 60, 280, 60, { w: 2.4 }) + G.text(160, 106, '3 × 1,5 V = ?', { size: 13, bold: true }), { label: '3 piles en série' })] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '1ac-electricite',
    objectif: {
      fr: 'Distinguer les sources d\'électricité (piles, batteries, secteur) et les récepteurs, connaître leurs effets et le danger du secteur.',
      ar: 'التمييز بين منابع الكهرباء (الأعمدة، البطاريات، الشبكة الكهربائية) والمستقبلات، ومعرفة مفعولاتها وخطر التيار القطاعي.'
    },

    ouverture: {
      vb: '0 0 360 200', label: 'Une coupure de courant',
      hud: [['t', 'télévision'], ['l', 'lampe de poche'], ['q', 'pourquoi ?']],
      draw: function (svg) { var e = {}; e.c = chaine(svg); return e; },
      steps: [
        { cap: 'Le soir, on regarde la **télévision**.', hud: { t: ['allumée'], l: '–', q: '–' }, run: function (e) { e.c.set('télévision', 0); } },
        { cap: '**Coupure** de courant : la télévision s\'éteint.', hud: { t: ['éteinte'], l: '–', q: '–' }, run: function (e) { e.c.set('télévision', 1); } },
        { cap: 'Mais la **lampe de poche** marche encore. Pourquoi ? On le saura à la fin.', hud: { t: 'éteinte', l: ['allumée'], q: ['?'] }, run: function (e) { e.c.set('lampe de poche', 1); } }
      ]
    },

    predire: {
      q: "Pendant une coupure de courant, la télévision s'éteint mais la lampe de poche marche encore. Pourquoi ?",
      ar: "أثناء انقطاع الكهرباء ينطفئ التلفاز لكن المصباح اليدوي يشتغل. لماذا؟",
      o: ["La lampe de poche n'a pas besoin d'électricité", "La lampe de poche a sa propre source, une pile", "La télévision consomme trop"],
      a: 1,
      e: "Un récepteur a besoin d'une source. La télévision utilise le secteur, qui est coupé. La lampe de poche utilise sa propre pile.",
      ear: "كل جهاز يحتاج مصدراً: التلفاز يعتمد على القطاع المنقطع، أما المصباح اليدوي ففيه عموده الخاص."
    },

    prepare: [
      ['Une pile fournit de l\'électricité.', true, 'C\'est une source portable.'],
      ['Une lampe produit de l\'électricité.', false, 'Elle en consomme : c\'est un récepteur.'],
      ['Il est dangereux de toucher les fils d\'une prise.', true, 'La tension du secteur est de 220 V.']
    ],

    regarde: {
      vb: '0 0 360 200', label: 'Sources et récepteurs',
      hud: [['s', 'source'], ['r', 'récepteur'], ['e', 'effet']],
      draw: function (svg) { var e = {}; e.c = chaine(svg); return e; },
      steps: [
        { cap: 'Une **source** fournit l\'électricité : pile, batterie, ou **secteur** (la prise).', ar: 'المنبع يزود بالكهرباء: عمود، بطارية، أو الشبكة الكهربائية.', hud: { s: ['pile, batterie, secteur'], r: '–', e: '–' }, run: function (e) { e.c.set('lampe de poche', 0); } },
        { cap: 'Un **récepteur** utilise l\'électricité pour produire un effet.', ar: 'المستقبل يستعمل الكهرباء لإحداث مفعول.', hud: { s: 'piles', r: ['lampe de poche'], e: ['lumière'] }, run: function (e) { e.c.set('lampe de poche', 0); } },
        { cap: 'Effets : **lumière**, **chaleur**, **mouvement**, **son**.', ar: 'المفعولات: ضوئي، حراري، حركي، صوتي.', hud: { s: 'secteur', r: 'radiateur', e: ['chaleur'] }, run: function (e) { e.c.set('radiateur', 0); } },
        { cap: 'Un ventilateur transforme l\'électricité en **mouvement** grâce à son moteur.', ar: 'المروحة تحول الكهرباء إلى حركة بواسطة محركها.', hud: { s: 'secteur', r: 'ventilateur', e: ['mouvement'] }, run: function (e) { e.c.set('ventilateur', 0); } },
        { cap: 'Une pile : **1,5 V** ou 4,5 V, sans danger. Le secteur : **220 V**, **dangereux**.', ar: 'العمود: [[1,5 V]] أو [[4,5 V]] بلا خطر. الشبكة: [[220 V]]، خطيرة.', hud: { s: ['220 V'], r: '–', e: ['danger'] }, run: function (e) { e.c.set('télévision', 0); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Coupe le courant et teste chaque appareil. Lesquels marchent encore ?',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 200', role: 'img', 'aria-label': 'Source, récepteur, effet' }, st);
          var ch = chaine(svg), app = 'télévision', cp = 0, vu = {}, set = MV.hud(c, [['a', 'appareil'], ['c', 'courant'], ['m', 'fonctionne ?', 1]]);
          function upd() { var m = ch.set(app, cp); set('a', app); set('c', cp ? 'coupé' : 'normal'); set('m', m ? 'oui' : 'non'); if (cp) vu[app] = 1; if (Object.keys(vu).length >= 3) done(); }
          var r1 = MV.H('div', 'row', '', c); Object.keys(APP).forEach(function (k) { var b = MV.H('button', 'btn', k, r1); b.onclick = function () { app = k; upd(); }; });
          var r2 = MV.H('div', 'row', '', c), bc = MV.H('button', 'btn', 'Couper / rétablir le courant', r2); bc.onclick = function () { cp = 1 - cp; upd(); };
          upd();
          MV.H('p', 'small', 'Teste au moins trois appareils pendant la coupure.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'Classe les éléments d\'une lampe de chevet.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. La prise murale est :', o: ['une source', 'un récepteur'], a: 0 },
            { type: 'opt', q: 'Étape 2. L\'ampoule est :', o: ['un récepteur', 'une source'], a: 0 },
            { type: 'opt', q: 'Étape 3. On change l\'ampoule :', o: ['après avoir débranché', 'lampe branchée'], a: 0 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Une batterie de téléphone est :', o: ['une source', 'un récepteur'], a: 0 },
      { lvl: 'Niveau 2', q: 'Un fer à repasser transforme l\'électricité surtout en :', o: ['chaleur', 'mouvement'], a: 0 },
      { lvl: 'Niveau 3', q: 'La tension du secteur au Maroc est de :', o: ['220 V', '4,5 V'], a: 0 },
      { lvl: 'Niveau 4', q: 'Une lampe de poche utilise 3 piles de 1,5 V en série. Tension totale (V) ?', a: 4.5, unit: 'V' }
    ],

    bilan: {
      vb: '0 0 360 200', label: 'La coupure',
      hud: [['t', 'télévision'], ['l', 'lampe de poche'], ['r', 'raison']],
      draw: function (svg) { var e = {}; e.c = chaine(svg); return e; },
      steps: [
        { cap: 'La télévision dépend du **secteur** : coupé, elle s\'arrête.', hud: { t: ['secteur'], l: '–', r: '–' }, run: function (e) { e.c.set('télévision', 1); } },
        { cap: 'La lampe de poche a sa propre source : des **piles**.', ar: 'التلفاز يعمل بالشبكة الكهربائية، أما المصباح اليدوي فله منبعه الخاص: الأعمدة.', hud: { t: 'secteur', l: ['piles'], r: ['sources différentes'] }, run: function (e) { e.c.set('lampe de poche', 1); } }
      ]
    },

    retenir: [
      'Une <b>source</b> fournit l\'électricité (pile, batterie, secteur) ; un <b>récepteur</b> l\'utilise pour produire lumière, chaleur, mouvement ou son.',
      'Une pile délivre une faible tension (1,5 V, 4,5 V). Le <b>secteur</b> (220 V) est <b>dangereux</b> : on ne touche jamais une prise ou un fil dénudé.'
    ],
    retenirAr: 'المنبع يزود بالكهرباء (عمود، بطارية، الشبكة) والمستقبل يستعملها لإنتاج الضوء أو الحرارة أو الحركة أو الصوت. التيار القطاعي [[220 V]] خطير.',
    voc: [['une source', 'منبع'], ['un récepteur', 'مستقبل'], ['une pile', 'عمود'], ['le secteur', 'الشبكة الكهربائية'], ['la tension', 'التوتر']]
  });
})();
