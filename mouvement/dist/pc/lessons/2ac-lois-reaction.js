/* @meta {"id":"2ac-lois-reaction","level":"2","order":4,"theme":"Matière et environnement","title":"La réaction chimique et ses lois","ar":"التفاعل الكيميائي وقوانينه","lead":"Le charbon brûlé semble disparaître : en flacon fermé, la balance montre que la masse se conserve, car les atomes se conservent."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  var COL = { C: '#3a3a3a', O: '#e5484d', H: '#f2f2f2' };
  function at(g, x, y, el, r) { r = r || 9; S('circle', { cx: x, cy: y, r: r, fill: COL[el], stroke: '#141517', 'stroke-width': 1.2 }, g); S('circle', { cx: x - r * 0.35, cy: y - r * 0.35, r: r * 0.3, fill: '#fff', opacity: el === 'H' ? 0.5 : 0.25 }, g); }
  function draw(g, x, y, mol) { var M = { CH4: [['C', 0, 0, 11], ['H', -12, -10], ['H', 12, -10], ['H', -12, 10], ['H', 12, 10]], O2: [['O', -8, 0], ['O', 8, 0]], CO2: [['O', -17, 0], ['C', 0, 0, 11], ['O', 17, 0]], H2O: [['O', 0, 0], ['H', -12, 9, 7], ['H', 12, 9, 7]] }[mol]; M.forEach(function (a) { at(g, x + a[1], y + a[2], a[0], a[3] || (a[0] === 'H' ? 7 : 9)); }); }

  /* balance avec un flacon fermé */
  function balance(svg) {
    var g = S('g', { 'data-keep': 1 }, svg);
    S('path', { d: 'M96 222 L110 196 H250 L264 222 Z', fill: '#2b2e33', stroke: '#9aa0a8', 'stroke-width': 1.5 }, g);   // balance
    S('rect', { x: 120, y: 190, width: 120, height: 8, rx: 3, fill: '#4a4f57' }, g);
    S('rect', { x: 146, y: 202, width: 68, height: 16, rx: 3, fill: '#0f1a12', stroke: '#3a5a3a' }, g);
    var t = T(g, 180, 215, '', 'tag'); t.style.fill = '#7dff9a';
    S('path', { d: 'M150 80 h60 v20 l20 30 v60 h-100 v-60 l20 -30 z', fill: 'rgba(127,178,255,.12)', stroke: '#cfd3d8', 'stroke-width': 2.5 }, g);
    S('path', { d: 'M140 132 v52', stroke: '#fff', 'stroke-width': 2, opacity: 0.25, 'stroke-linecap': 'round' }, g);
    S('rect', { x: 165, y: 70, width: 30, height: 12, rx: 2, fill: '#6b6f76' }, g);
    var inn = S('g', {}, g);
    function mol(x, y, m, d) { var w = S('g', { 'class': 'amb-drift' }, inn); w.style.animationDelay = d + 's'; draw(w, x, y, m); }
    g.set = function (etat, m) {
      while (inn.firstChild) inn.removeChild(inn.firstChild);
      if (etat === 0) {
        S('ellipse', { cx: 180, cy: 182, rx: 22, ry: 6, fill: '#ff6a3d', opacity: 0.35, 'class': 'amb-glow' }, inn);
        at(inn, 180, 175, 'C', 14);
        var f = S('path', { d: 'M180 162 q-8 -10 0 -22 q8 12 0 22', fill: '#ff9a3d', opacity: 0.8, 'class': 'amb-flick' }, inn); f.setAttribute('data-nodraw', 1);
        mol(155, 135, 'O2', 0); mol(205, 140, 'O2', 0.8); mol(180, 112, 'O2', 1.6);
      } else { mol(160, 150, 'CO2', 0); mol(205, 135, 'O2', 0.8); mol(180, 112, 'O2', 1.6); }
      t.textContent = m;
    };
    return g;
  }


  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var at = function (x, y, e) { var col = { C: 'ink', O: 'heat', H: 'card' }[e] || 'blue'; return G.circle(x, y, e === 'H' ? 9 : 13, { fill: col, op: e === 'C' ? 0.8 : 0.6, w: 1.6 }) + G.text(x, y + 4, e, { size: 11, bold: true, c: e === 'C' ? 'soft' : 'ink' }); };
      var co2 = function (x, y) { return at(x - 22, y, 'O') + at(x, y, 'C') + at(x + 22, y, 'O'); }, h2o = function (x, y) { return at(x, y, 'O') + at(x - 16, y + 12, 'H') + at(x + 16, y + 12, 'H'); };
      return { prep: [G.svg(320, 100, at(60, 50, 'C') + G.text(100, 54, '+', { size: 16 }) + at(130, 50, 'O') + at(150, 50, 'O') + G.arrow(175, 50, 205, 50, { c: 'soft' }) + co2(260, 50), { label: 'C + O₂ → CO₂' }), G.svg(320, 100, at(100, 50, 'C') + G.arrow(130, 50, 190, 50, { c: 'soft' }) + G.text(230, 56, 'O ?', { size: 16, bold: true }), { label: 'Un atome peut-il changer ?' }), G.svg(320, 100, co2(160, 50), { label: 'CO₂' })],
        seul: [K.balance([{ t: 'réactifs', w: 70 }], [{ t: 'produits', w: 70 }]), G.svg(320, 100, h2o(120, 40) + h2o(200, 40), { label: '2 H₂O' }), K.chips(['2 H₂', '+', 'O₂', '→', { t: '? H₂O', c: 'glow' }]), K.balance([{ t: '6 g C', w: 50 }, { t: '16 g O₂', w: 60 }], [{ t: '? g CO₂', w: 60 }])] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '2ac-lois-reaction',
    objectif: {
      fr: 'Savoir qu\'au cours d\'une réaction chimique la masse et les atomes se conservent, et écrire une équation équilibrée.',
      ar: 'معرفة أن الكتلة والذرات تنحفظ خلال التفاعل الكيميائي، وكتابة معادلة متوازنة.'
    },

    prerequis: {
      fr: 'Transformation chimique ; atomes et molécules ; conservation de la masse.',
      ar: 'التحول الكيميائي والذرات والجزيئات وانحفاظ الكتلة.'
    },

    ouverture: {
      audio: '../audio/2ac-lois-reaction.mp3', cues: [2.65, 5.62],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 240', label: 'Le charbon disparaît-il ?',
      hud: [['a', 'avant'], ['p', 'après'], ['q', 'question']],
      draw: function (svg) {
        // un kanoun en terre cuite : braises qui rougeoient et fument, puis un petit tas de cendre
        var e = {}, keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var df = S('defs', {}, svg);
        var tc = S('linearGradient', { id: 'ktc', x1: 0, y1: 0, x2: 1, y2: 0 }, df); S('stop', { offset: 0, 'stop-color': '#c8794a' }, tc); S('stop', { offset: 0.6, 'stop-color': '#a85a34' }, tc); S('stop', { offset: 1, 'stop-color': '#7a3f24' }, tc);
        var hot = S('radialGradient', { id: 'khot' }, df); S('stop', { offset: 0, 'stop-color': '#ffd27a' }, hot); S('stop', { offset: 0.6, 'stop-color': '#f2a23c' }, hot); S('stop', { offset: 1, 'stop-color': '#8a3a1a' }, hot);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 240, fill: '#1c1a22' }, svg));
        keep(S('rect', { x: 0, y: 196, width: 360, height: 44, fill: '#3a2f2a' }, svg));
        [[70, 30], [110, 54], [250, 36], [292, 62]].forEach(function (p) { keep(S('path', { d: 'M' + p[0] + ' ' + p[1] + ' l6 0 l-3 6 Z', fill: '#d9a441', opacity: 0.25 }, svg)); });   // motifs de zellige au mur
        keep(S('path', { d: 'M110 156 Q180 150 250 156 L236 200 Q180 210 124 200 Z', fill: 'url(#ktc)' }, svg));          // corps du kanoun
        keep(S('path', { d: 'M132 200 L124 218 M228 200 L236 218 M180 206 L180 222', stroke: '#7a3f24', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg));
        [140, 160, 180, 200, 220].forEach(function (x) { keep(S('circle', { cx: x, cy: 178, r: 3, fill: '#5a2c18' }, svg)); });   // trous d'aération
        e.braise = S('g', {}, svg);
        for (var i = 0; i < 7; i++) S('ellipse', { cx: 132 + i * 16, cy: 152 - (i % 2) * 4, rx: 11, ry: 8, fill: i % 3 ? 'url(#khot)' : '#2f2b2a', 'class': i % 3 ? 'amb-glow' : '', style: 'animation-delay:' + (i * 0.3) + 's' }, e.braise);
        [0, 1.5, 3].forEach(function (d, k) { S('circle', { cx: 166 + k * 14, cy: 132, r: 10, fill: '#8a8f98', 'class': 'amb-smoke', style: 'animation-delay:' + d + 's' }, e.braise); });
        e.cendre = S('g', {}, svg);
        S('path', { d: 'M150 156 Q180 136 210 156 Z', fill: '#a3a7ae' }, e.cendre);
        S('circle', { cx: 176, cy: 150, r: 2.2, fill: '#f2a23c', 'class': 'amb-glow' }, e.cendre);
        T(svg, 180, 234, 'kanoun', 'tag');
        return e;
      },
      steps: [
        { cap: 'Dans le **kanoun**, on met 1 kg de charbon.', on: ['braise'], hud: { a: ['1 kg'], p: '–', q: '–' } },
        { cap: 'Après la cuisson, il ne reste qu\'un **peu de cendre**.', on: ['cendre'], hud: { a: '1 kg', p: ['presque rien'], q: '–' } },
        { cap: 'La matière a-t-elle **disparu** ? On le saura à la fin.', on: ['cendre'], hud: { a: '1 kg', p: 'presque rien', q: ['?'] } }
      ]
    },

    predire: {
      q: "Du charbon brûle dans un flacon fermé posé sur une balance. Que devient l'indication de la balance après la combustion ?",
      ar: "يحترق فحم داخل قارورة مغلقة موضوعة على ميزان. ماذا يحدث لقراءة الميزان بعد الاحتراق؟",
      o: ["Elle diminue", "Elle augmente", "Elle ne change pas"],
      a: 2,
      e: "Le flacon est fermé : rien ne s'échappe, la masse totale se conserve. Dans un kanoun ouvert, le charbon semble disparaître car le dioxyde de carbone formé part dans l'air.",
      ear: "القارورة مغلقة فلا يخرج شيء: الكتلة الكلية تُحفظ. وفي الكانون المفتوح يذهب ثاني أكسيد الكربون في الهواء."
    },

    prepare: [
      ['La combustion du carbone produit du dioxyde de carbone, un gaz.', true, 'Ce gaz s\'échappe dans l\'air.'],
      ['Un atome peut se transformer en un autre atome dans une combustion.', false, 'Les atomes se conservent : ils se réarrangent seulement.'],
      ['La formule CO₂ contient 3 atomes.', true, '1 carbone et 2 oxygènes.']
    ],

    regarde: {
      vb: '0 0 360 240', label: 'Conservation de la masse et des atomes',
      hud: [['m', 'masse'], ['a', 'atomes'], ['e', 'équation']],
      draw: function (svg) {
        var e = {}; e.bal = balance(svg);
        e.eq = S('g', {}, svg);
        draw(e.eq, 40, 60, 'CH4'); T(e.eq, 70, 64, '+', 'lbl'); draw(e.eq, 95, 60, 'O2'); draw(e.eq, 125, 60, 'O2');
        T(e.eq, 160, 64, '→', 'lbl big acc');
        var pr = S('g', {}, e.eq); draw(pr, 200, 60, 'CO2'); T(pr, 230, 64, '+', 'lbl'); draw(pr, 260, 60, 'H2O'); draw(pr, 300, 60, 'H2O');
        e.eq.fly = function () { pr.style.transition = 'none'; pr.style.transform = 'translateX(-150px)'; pr.style.opacity = 0; void pr.getBoundingClientRect(); pr.style.transition = 'transform 1.4s cubic-bezier(.2,0,0,1), opacity .8s'; pr.style.transform = 'none'; pr.style.opacity = 1; };
        e.ok = S('g', {}, svg); S('circle', { cx: 180, cy: 190, r: 22, fill: 'rgba(48,164,108,.18)', stroke: '#30a46c', 'stroke-width': 2 }, e.ok);
        S('path', { d: 'M169 190 l8 8 l15 -16', stroke: '#30a46c', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, e.ok);
        e.eqt = T(e.eq, 180, 110, 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', 'lbl big');
        e.cpt = T(e.eq, 180, 140, 'C : 1 = 1   H : 4 = 4   O : 4 = 4', 'tag');
        return e;
      },
      steps: [
        { cap: 'On brûle du charbon dans un **flacon fermé** posé sur une balance.', ar: 'نحرق الفحم داخل قارورة مغلقة فوق ميزان.', hud: { m: ['85,0 g'], a: '–', e: '–' }, run: function (e) { e.bal.style.opacity = 1; e.bal.set(0, '85,0 g'); } },
        { cap: 'Après la réaction, le carbone a disparu… mais la balance indique **la même masse**.', ar: 'بعد التفاعل اختفى الكربون، لكن الكتلة بقيت نفسها.', hud: { m: ['85,0 g'], a: '–', e: '–' }, run: function (e) { e.bal.style.opacity = 1; e.bal.set(1, '85,0 g'); } },
        { cap: 'C\'est la **loi de conservation de la masse** (Lavoisier).', ar: 'هذا هو قانون انحفاظ الكتلة (لافوازيي).', hud: { m: ['conservée'], a: '–', e: 'C + O₂ → CO₂' }, run: function (e) { e.bal.style.opacity = 1; e.bal.set(1, '85,0 g'); } },
        { cap: 'Pourquoi ? Les **atomes** ne disparaissent pas : ils changent seulement de partenaires.', ar: 'لأن الذرات لا تختفي، بل تتغير الروابط بينها فقط.', on: ['eq'], hud: { m: 'conservée', a: ['conservés'], e: '–' }, run: function (e) { e.bal.style.opacity = 0; e.eq.fly(); } },
        { cap: 'Le méthane brûle : il faut **2 O₂** pour avoir autant d\'atomes de chaque côté.', ar: 'يحترق الميثان: نحتاج [[2 O₂]] ليكون عدد الذرات متساويا في الطرفين.', on: ['eq', 'eqt', 'cpt'], hud: { m: '–', a: ['C 1 · H 4 · O 4'], e: ['CH₄ + 2 O₂ → CO₂ + 2 H₂O'] }, run: function (e) { e.bal.style.opacity = 0; } },
        { cap: 'Une équation est **équilibrée** quand chaque sorte d\'atome est en même nombre des deux côtés.', ar: 'تكون المعادلة متوازنة عندما يتساوى عدد كل نوع من الذرات في الطرفين.', on: ['eq', 'eqt', 'cpt', 'ok'], hud: { m: '–', a: 'autant de chaque côté', e: ['équilibrée'] }, run: function (e) { e.bal.style.opacity = 0; } }
      ]
    },

    faisons: [
      { title: 'Équilibre l\'équation', intro: 'Règle les nombres devant O₂, CO₂ et H₂O pour la combustion du méthane CH₄.',
        build: function (c, MV, done) {
          var co = { a: 1, b: 1, c: 1 }, set = MV.hud(c, [['e', 'équation'], ['g', 'à gauche'], ['d', 'à droite'], ['r', 'équilibrée ?', 1]]);
          function upd() {
            var gC = 1, gH = 4, gO = 2 * co.a, dC = co.b, dH = 2 * co.c, dO = 2 * co.b + co.c;
            set('e', 'CH₄ + ' + co.a + ' O₂ → ' + co.b + ' CO₂ + ' + co.c + ' H₂O');
            set('g', 'C' + gC + ' H' + gH + ' O' + gO); set('d', 'C' + dC + ' H' + dH + ' O' + dO);
            var ok = gC === dC && gH === dH && gO === dO; set('r', ok ? 'oui' : 'non'); if (ok) done();
          }
          MV.slider(c, { label: 'O₂', min: 1, max: 4, value: 1 }, function (v) { co.a = v; upd(); });
          MV.slider(c, { label: 'CO₂', min: 1, max: 4, value: 1 }, function (v) { co.b = v; upd(); });
          MV.slider(c, { label: 'H₂O', min: 1, max: 4, value: 1 }, function (v) { co.c = v; upd(); });
          upd();
        } },
      { title: 'Résolvons ensemble', intro: 'On brûle 12 g de carbone avec 32 g de dioxygène. Tout réagit.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Le produit formé est :', o: ['du dioxyde de carbone', 'du méthane'], a: 0 },
            { q: 'Étape 2. Masse de dioxyde de carbone formée, en g ?', a: 44, unit: 'g', hint: 'La masse se conserve : 12 + 32.' },
            { type: 'opt', q: 'Étape 3. L\'équation C + O₂ → CO₂ est-elle équilibrée ?', o: ['oui', 'non'], a: 0, e: '1 C et 2 O de chaque côté.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Au cours d\'une réaction chimique, la masse totale :', o: ['diminue', 'se conserve', 'augmente'], a: 1 },
      { lvl: 'Niveau 2', q: 'Dans 2 H₂O, combien d\'atomes d\'hydrogène ?', a: 4 },
      { lvl: 'Niveau 3', q: 'Équilibre : 2 H₂ + O₂ → … H₂O. Quel nombre devant H₂O ?', a: 2 },
      { lvl: 'Niveau 4', q: 'On brûle 6 g de carbone dans 16 g de dioxygène (réaction totale). Masse de CO₂ obtenue ?', a: 22, unit: 'g' }
    ],

    bilan: {
      vb: '0 0 360 240', label: 'Le charbon expliqué',
      hud: [['c', 'carbone'], ['g', 'gaz formé'], ['r', 'réponse']],
      draw: function (svg) { var e = {}; e.bal = balance(svg); return e; },
      steps: [
        { cap: 'Le carbone du charbon s\'unit au dioxygène de l\'air.', hud: { c: ['réactif'], g: '–', r: '–' }, run: function (e) { e.bal.set(0, ''); } },
        { cap: 'Il devient du **dioxyde de carbone**, un gaz qui part dans l\'air. La matière n\'a pas disparu.', ar: 'تحول الكربون إلى ثنائي أوكسيد الكربون، وهو غاز انتشر في الهواء. المادة لم تختف.', hud: { c: 'réactif', g: ['CO₂'], r: ['conservée'] }, run: function (e) { e.bal.set(1, ''); } }
      ]
    },

    retenir: [
      'Au cours d\'une réaction chimique, la <b>masse totale se conserve</b> : masse des réactifs consommés = masse des produits formés.',
      'Les <b>atomes se conservent</b> : ils se réarrangent. Une équation est <b>équilibrée</b> quand chaque sorte d\'atome est en même nombre des deux côtés : CH₄ + 2 O₂ → CO₂ + 2 H₂O.'
    ],
    retenirAr: 'خلال التفاعل الكيميائي تنحفظ الكتلة الكلية: كتلة المتفاعلات المستهلكة تساوي كتلة النواتج المتكونة. وتنحفظ الذرات أيضا، لذلك نوازن المعادلة.',
    voc: [['la conservation de la masse', 'انحفاظ الكتلة'], ['une équation chimique', 'معادلة كيميائية'], ['équilibrer', 'يوازن'], ['un coefficient', 'معامل']]
  });
})();
