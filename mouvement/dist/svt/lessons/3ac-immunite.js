/* @meta {"id":"3ac-immunite","level":"3","order":5,"theme":"Santé","title":"L'immunité","ar":"المناعة","lead":"Une écharde dans le doigt : la peau rougit et gonfle, puis guérit. On suit les défenses du corps, jusqu'à la vaccination."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;

  /* une bactérie en bâtonnet, avec son flagelle ; elle dérive doucement */
  function bact(g, x, y, r, d) {
    var b = S('g', { transform: 'translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')' }, g);
    var w = S('g', { 'class': 'amb-drift' }, b); w.style.animationDelay = (d || 0) + 's';
    S('path', { d: 'M-9 0 q-6 -4 -11 0 t-9 0', stroke: '#8fd18a', 'stroke-width': 1, fill: 'none', opacity: 0.7 }, w);
    S('rect', { x: -9, y: -4.5, width: 18, height: 9, rx: 4.5, fill: '#5fae5a', stroke: '#2f6b2c', 'stroke-width': 1 }, w);
    S('ellipse', { cx: 1, cy: -1, rx: 4, ry: 1.6, fill: '#9fdc9a', opacity: 0.6 }, w);
    return b;
  }
  /* coupe de peau : deux couches de cellules, le derme et un capillaire */
  function peau(g, y, gap) {
    for (var row = 0; row < 2; row++) for (var i = 0; i < 13; i++) {
      var x = 12 + i * 26 + (row ? 13 : 0); if (x > 336) continue;
      if (gap && x > gap[0] && x < gap[1]) continue;
      S('rect', { x: x, y: y + row * 13, width: 24, height: 12, rx: 5, fill: row ? '#d9a585' : '#ecc3a5', stroke: '#b4836a', 'stroke-width': 1 }, g);
    }
    S('rect', { x: 0, y: y + 27, width: 360, height: 220 - y - 27, fill: '#b9785f', opacity: 0.55 }, g);
    S('path', { d: 'M0 ' + (y + 46) + ' C 90 ' + (y + 36) + ' 160 ' + (y + 58) + ' 360 ' + (y + 44), stroke: '#e5484d', 'stroke-width': 5, fill: 'none', opacity: 0.55, 'stroke-linecap': 'round' }, g);
  }
  /* phagocytose : un globule blanc à pseudopodes qui va vers les microbes, les englobe puis les digère */
  function phago(svg) {
    var g = S('g', { 'data-keep': 1 }, svg);
    S('rect', { x: 0, y: 0, width: 360, height: 220, fill: '#7a3b3b', opacity: 0.22 }, g);   // tissu sous la peau
    peau(g, 6, [150, 205]);
    T(g, 178, 50, 'plaie', 'tag');
    var mic = S('g', {}, g); mic.style.transition = 'transform 1.2s cubic-bezier(.2,0,0,1), opacity .9s';
    mic.style.transformOrigin = '255px 135px';
    [[236, 120, 20], [262, 128, -15], [246, 148, 40], [274, 150, 5]].forEach(function (q, i) { bact(mic, q[0], q[1], q[2], i * 0.7); });
    var deb = S('g', { opacity: 0 }, g); deb.style.transition = 'opacity .8s';
    [[244, 128], [256, 140], [266, 132], [250, 150], [262, 152]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: 2, fill: '#9fdc9a', opacity: 0.8 }, deb); });
    var cell = S('g', {}, g); cell.style.transition = 'transform 1.4s cubic-bezier(.2,0,0,1)';
    var body = S('g', { 'class': 'amb-breathe' }, cell);
    S('path', { d: 'M-34 2 C-40 -18 -22 -34 0 -32 C 14 -40 34 -26 36 -8 C 46 4 34 26 14 30 C 0 40 -24 34 -30 20 C -42 16 -40 8 -34 2 Z', fill: 'rgba(236,236,244,.82)', stroke: '#ffffff', 'stroke-width': 1.6 }, body);
    [[-12, -6, 9, 6], [2, -12, 8, 6], [10, 2, 8, 6]].forEach(function (n) { S('ellipse', { cx: n[0], cy: n[1], rx: n[2], ry: n[3], fill: '#7f6fd1', stroke: '#5a4ab0', 'stroke-width': 1 }, body); });
    [[-22, 12], [-4, 18], [20, -20], [24, 14], [-24, -14]].forEach(function (q) { S('circle', { cx: q[0], cy: q[1], r: 1.6, fill: '#b9b3e8' }, body); });
    var arms = S('g', { opacity: 0 }, cell); arms.style.transition = 'opacity .6s';
    S('path', { d: 'M24 -26 C 54 -44 92 -40 98 -10', stroke: '#fff', 'stroke-width': 1.6, fill: 'rgba(236,236,244,.4)' }, arms);
    S('path', { d: 'M24 26 C 54 46 92 40 98 10', stroke: '#fff', 'stroke-width': 1.6, fill: 'rgba(236,236,244,.4)' }, arms);
    function place(k) {
      cell.style.transform = k >= 1 ? 'translate(186px,138px)' : 'translate(70px,150px)';
      arms.setAttribute('opacity', k >= 2 ? 1 : 0);
      mic.style.transform = k >= 2 ? 'translate(-10px,0) scale(.55)' : 'none';
      mic.style.opacity = k >= 3 ? 0 : 1; deb.setAttribute('opacity', k >= 3 ? 1 : 0);
    }
    g.set = place; place(0);
    return g;
  }
  /* anticorps : un lymphocyte libère des Y qui vont se fixer sur les microbes */
  function anticorps(svg) {
    var g = S('g', {}, svg), ys = [];
    var ly = S('g', { transform: 'translate(62 112)' }, g);
    S('circle', { r: 26, fill: 'rgba(127,178,255,.25)', stroke: '#7fb2ff', 'stroke-width': 1.6, 'class': 'amb-breathe' }, ly);
    S('circle', { r: 17, fill: '#4f7fd6' }, ly);
    T(g, 62, 158, 'lymphocyte', 'tag');
    var tg = [[220, 70], [292, 92], [236, 150], [306, 160]];
    tg.forEach(function (q, i) { bact(g, q[0], q[1], i * 30 - 20, i * 0.5); });
    tg.forEach(function (q, i) {
      [-1, 1].forEach(function (sd) {
        var y = S('g', {}, g);
        S('path', { d: 'M0 9 V0 M0 0 L-6 -7 M0 0 L6 -7', stroke: 'var(--acc)', 'stroke-width': 2.6, 'stroke-linecap': 'round', fill: 'none' }, y);
        y.to = [q[0] + sd * 12, q[1] - 12]; ys.push(y);
      });
    });
    T(g, 196, 205, 'anticorps (Y) fixés sur les microbes', 'tag');
    g.go = function () {
      ys.forEach(function (y, i) {
        y.style.transition = 'none'; y.style.transform = 'translate(84px,112px) scale(.4)'; y.style.opacity = 0;
        void y.getBoundingClientRect();
        y.style.transition = 'transform 1.3s cubic-bezier(.2,0,0,1) ' + (i * 0.06) + 's, opacity .3s ' + (i * 0.06) + 's';
        y.style.transform = 'translate(' + y.to[0] + 'px,' + y.to[1] + 'px) rotate(' + ((i % 2) ? 25 : -25) + 'deg)'; y.style.opacity = 1;
      });
    };
    return g;
  }
  /* seringue du vaccin */
  function seringue(svg) {
    var g = S('g', { transform: 'translate(96 96) rotate(-30)' }, svg);
    S('rect', { x: 0, y: -6, width: 46, height: 12, rx: 2, fill: 'rgba(127,178,255,.35)', stroke: '#cfd8e8', 'stroke-width': 1.4 }, g);
    S('rect', { x: 4, y: -4, width: 22, height: 8, fill: '#7fb2ff', opacity: 0.7 }, g);
    S('path', { d: 'M46 0 H66 M-10 0 H0 M-10 -8 V8', stroke: '#cfd8e8', 'stroke-width': 1.6 }, g);
    return g;
  }
  /* courbes : quantité d'anticorps après 1er et 2e contact */
  function courbes(svg) {
    var g = S('g', {}, svg);
    S('path', { d: 'M30 190 H340 M30 190 V30', stroke: '#9aa0a8', 'stroke-width': 2, fill: 'none' }, g);
    T(g, 335, 208, 'temps', 'tag', 'end'); T(g, 34, 26, 'anticorps', 'tag', 'start');
    g.p1 = S('path', { d: 'M40 188 C 80 188, 100 150, 120 150 C 140 150, 150 175, 170 182', fill: 'none', stroke: '#7fb2ff', 'stroke-width': 3 }, g);
    g.p2 = S('path', { d: 'M200 182 C 215 182, 225 50, 250 50 C 275 50, 300 90, 330 110', fill: 'none', stroke: 'var(--acc)', 'stroke-width': 3 }, g);
    T(g, 110, 140, '1er contact (ou vaccin)', 'tag'); g.t2 = T(g, 340, 40, '2e contact : rapide et fort', 'tag', 'end');
    return g;
  }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var bact = function (x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="6" fill="var(--heat)" fill-opacity=".7" stroke="var(--ink)" stroke-width="1.2"/>'; };
      var skin = function (lab) { return G.svg(320, 140, G.rect(0, 70, 320, 20, { fill: 'glow', op: 0.5, c: 'none' }) + [40, 100, 170, 240].map(function (x) { return bact(x, 50); }).join('') + G.text(160, 120, lab, { size: 12, bold: true }), { label: 'La peau et les microbes' }); };
      var phago = function (lab) { return G.svg(320, 150, '<path d="M120 40 Q200 30 220 80 Q210 130 140 120 Q160 80 120 40Z" fill="var(--blue)" fill-opacity=".3" stroke="var(--ink)" stroke-width="2"/>' + bact(175, 80) + G.text(160, 146, lab, { size: 12, bold: true }), { label: 'Un globule blanc et un microbe' }); };
      return { prep: [G.svg(320, 100, [40, 90, 140, 190, 240].map(function (x) { return bact(x, 50); }).join(''), { label: 'Des bactéries' }), skin('la peau laisse-t-elle passer ?'), G.svg(320, 120, [0, 1, 2, 3, 4].map(function (i) { return G.circle(50 + i * 55, 60, 18, { fill: i === 2 ? 'blue' : 'heat', op: 0.5, w: 1.4 }); }).join('') + G.text(160, 110, 'globule blanc', { size: 12, bold: true }), { label: 'Des cellules du sang' })],
        seul: [skin('première barrière : ?'), phago('phagocytose : par qui ?'), G.svg(320, 140, G.circle(90, 70, 24, { fill: 'blue', op: 0.4, w: 2 }) + [0, 1, 2, 3].map(function (i) { return G.text(160 + i * 30, 70 + (i % 2) * 14, 'Y', { size: 18, bold: true }); }).join('') + G.text(160, 130, 'anticorps produits par : ?', { size: 12, bold: true }), { label: 'Les anticorps' }), K.graph(0, 40, 0, 10, { fns: [{ f: function (x) { return x < 5 ? 0 : x < 20 ? 3 * Math.exp(-Math.pow(x - 12, 2) / 20) : 8 * Math.exp(-Math.pow(x - 27, 2) / 10); }, label: 'anticorps' }], vl: [5, 20], label: 'Vaccin puis rappel' })] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '3ac-immunite',
    objectif: {
      fr: 'Décrire les défenses de l\'organisme (barrières, phagocytose, anticorps) et expliquer le principe de la vaccination.',
      ar: 'وصف دفاعات الجسم (الحواجز، البلعمة، مضادات الأجسام) وتفسير مبدأ التلقيح.'
    },

    ouverture: {
      audio: '../audio/3ac-immunite.mp3', cues: [3.35, 6.95],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 220', label: 'Une écharde dans le doigt',
      hud: [['j', 'jour'], ['o', 'on observe'], ['q', 'qui défend ?']],
      draw: function (svg) {
        // un doigt dessiné de près : ongle, plis, écharde de bois ; puis l'inflammation autour (rougeur, chaleur, gonflement)
        var e = {}, keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var df = S('defs', {}, svg);
        var sk = S('linearGradient', { id: 'iskin', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#f0c9a8' }, sk); S('stop', { offset: 1, 'stop-color': '#c98f6b' }, sk);
        var rd = S('radialGradient', { id: 'ired' }, df); S('stop', { offset: 0, 'stop-color': '#e5484d', 'stop-opacity': 0.7 }, rd); S('stop', { offset: 1, 'stop-color': '#e5484d', 'stop-opacity': 0 }, rd);
        keep(S('path', { d: 'M20 70 H250 Q312 70 314 110 Q312 150 250 150 H20 Z', fill: 'url(#iskin)' }, svg));
        keep(S('path', { d: 'M248 80 Q296 80 300 110 Q296 140 248 140 Q262 110 248 80 Z', fill: '#f4ddd0', stroke: '#c9a08a', 'stroke-width': 1.5 }, svg));   // ongle
        [100, 112, 170, 182].forEach(function (x) { keep(S('path', { d: 'M' + x + ' 78 Q' + (x - 6) + ' 110 ' + x + ' 142', stroke: '#b9805e', 'stroke-width': 1.3, fill: 'none', opacity: 0.6 }, svg)); });
        e.rouge = S('g', {}, svg);
        S('ellipse', { cx: 222, cy: 104, rx: 46, ry: 36, fill: 'url(#ired)', 'class': 'amb-glow' }, e.rouge);
        S('path', { d: 'M184 72 Q222 58 262 74', stroke: '#e5484d', 'stroke-width': 2, fill: 'none', opacity: 0.5 }, e.rouge);   // gonflement
        [[206, 96], [214, 112], [232, 100], [226, 118]].forEach(function (p) { S('ellipse', { cx: p[0], cy: p[1], rx: 3.2, ry: 1.8, fill: '#7d4a9e' }, e.rouge); });   // microbes
        e.ech = S('g', {}, svg); e.ech.setAttribute('data-keep', 1);
        S('path', { d: 'M196 74 L236 106 L232 110 L192 78 Z', fill: '#8a6a48', stroke: '#5a4430', 'stroke-width': 1 }, e.ech);
        S('path', { d: 'M200 77 L228 100', stroke: '#b08a5e', 'stroke-width': 0.8 }, e.ech);
        return e;
      },
      steps: [
        { cap: 'Une **écharde** traverse la peau du doigt.', hud: { j: ['jour 1'], o: 'piqûre', q: '–' } },
        { cap: 'Le lendemain, la zone est **rouge, chaude et gonflée**.', on: ['rouge'], hud: { j: ['jour 2'], o: ['rougeur, gonflement'], q: '–' } },
        { cap: 'Puis tout guérit. **Qui** a combattu les microbes ? On le saura à la fin.', on: ['rouge'], hud: { j: 'jour 5', o: 'guérison', q: ['?'] } }
      ]
    },

    predire: {
      q: "Une écharde traverse la peau du doigt. Le lendemain, la zone est rouge, chaude et gonflée, puis tout guérit. Qui a combattu les microbes ?",
      ar: "شظية تخترق جلد الإصبع. في اليوم التالي تصبح المنطقة حمراء ساخنة منتفخة ثم تشفى. من الذي حارب الجراثيم؟",
      o: ["Les microbes ont disparu seuls", "Les globules blancs, des cellules de défense de l'organisme", "La peau, en cicatrisant seulement"],
      a: 1,
      e: "Les phagocytes, des globules blancs, arrivent vite et détruisent les microbes : c'est la phagocytose. La zone rouge, chaude et gonflée est le signe de cette réaction.",
      ear: "البلعميات، وهي كريات بيضاء، تصل بسرعة وتلتهم الجراثيم: إنها البلعمة، والاحمرار والسخونة علامة على هذا التفاعل."
    },

    prepare: [
      ['Les microbes sont des êtres vivants très petits, comme les bactéries.', true, 'Certains provoquent des maladies.'],
      ['La peau laisse entrer facilement tous les microbes.', false, 'La peau intacte est une barrière efficace.'],
      ['Les globules blancs font partie du sang.', true, 'Ils participent à la défense de l\'organisme.']
    ],

    regarde: {
      vb: '0 0 360 220', label: 'Les défenses du corps',
      hud: [['l', 'ligne de défense'], ['a', 'acteur'], ['r', 'rôle']],
      draw: function (svg) {
        var e = {}; e.ph = phago(svg); e.ph.removeAttribute('data-keep');
        e.bar = S('g', {}, svg); peau(e.bar, 132);
        [[60, 104, 10], [120, 96, -20], [190, 110, 30], [250, 100, -5], [310, 108, 15]].forEach(function (q, i) { bact(e.bar, q[0], q[1], q[2], i * 0.6); });
        T(e.bar, 180, 210, 'peau : les microbes restent dehors', 'tag');
        e.ac = anticorps(svg);
        e.cb = courbes(svg); e.vac = seringue(svg);
        return e;
      },
      steps: [
        { cap: 'Première défense : la **peau** et les muqueuses empêchent les microbes d\'entrer.', ar: 'خط الدفاع الأول: الجلد والأغشية المخاطية تمنع دخول الميكروبات.', on: ['bar'], hud: { l: ['barrières'], a: 'peau', r: 'bloquer' } },
        { cap: 'Si les microbes entrent, des **globules blancs** arrivent sur place : c\'est l\'inflammation.', ar: 'إذا دخلت الميكروبات تتجه إليها الكريات البيضاء: هذا هو الالتهاب.', on: ['ph'], hud: { l: ['réaction rapide'], a: 'phagocyte', r: 'arriver' }, run: function (e) { e.ph.set(0); setTimeout(function () { e.ph.set(1); }, 300); } },
        { cap: 'Le phagocyte **englobe** les microbes et les digère : c\'est la **phagocytose**.', ar: 'تبتلع البلعمية الميكروبات وتهضمها: هذه هي البلعمة.', on: ['ph'], hud: { l: 'réaction rapide', a: ['phagocyte'], r: ['phagocytose'] }, run: function (e) { e.ph.set(2); setTimeout(function () { e.ph.set(3); }, 1300); } },
        { cap: 'Puis des **lymphocytes** fabriquent des **anticorps**, spécifiques de chaque microbe.', ar: 'ثم تنتج اللمفاويات مضادات أجسام خاصة بكل ميكروب.', on: ['ac'], hud: { l: ['réaction spécifique'], a: ['lymphocytes'], r: ['anticorps'] }, run: function (e) { e.ac.go(); } },
        { cap: 'Le corps garde une **mémoire** : au 2e contact, la réponse est plus rapide et plus forte.', ar: 'يحتفظ الجسم بذاكرة: عند الاتصال الثاني تكون الاستجابة أسرع وأقوى.', on: ['cb'], hud: { l: 'mémoire', a: 'lymphocytes', r: ['réponse rapide'] } },
        { cap: 'Le **vaccin** crée ce premier contact sans danger, avec un microbe affaibli ou tué.', ar: 'يحدث اللقاح هذا الاتصال الأول دون خطر بميكروب مضعف أو ميت.', on: ['cb', 'vac'], hud: { l: ['vaccination'], a: 'vaccin', r: ['prévenir'] } }
      ]
    },

    faisons: [
      { title: 'Phagocytose', intro: 'Fais avancer le phagocyte vers les microbes.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 220', role: 'img', 'aria-label': 'Phagocytose' }, st);
          var p = phago(svg), set = MV.hud(c, [['e', 'étape'], ['m', 'microbes', 1]]), N = ['repos', 'approche', 'englobement', 'digestion'];
          MV.slider(c, { label: 'étape', min: 0, max: 3, value: 0, fmt: function (v) { return N[v]; } }, function (v) { p.set(v); set('e', N[v]); set('m', v >= 3 ? 'détruits' : 'vivants'); if (v === 3) done(); });
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
        } },
      { title: 'Résolvons ensemble', intro: 'Un enfant vacciné contre la rougeole rencontre le virus de la rougeole.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Le vaccin lui a permis de :', o: ['fabriquer une mémoire contre ce virus', 'tuer tous les microbes du monde'], a: 0 },
            { type: 'opt', q: 'Étape 2. Au contact du virus, ses anticorps sont produits :', o: ['lentement et faiblement', 'vite et en grande quantité'], a: 1 },
            { type: 'opt', q: 'Étape 3. Ce vaccin protège-t-il aussi contre la grippe ?', o: ['oui', 'non, la réponse est spécifique'], a: 1 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'La première barrière contre les microbes est :', o: ['la peau', 'le cœur'], a: 0 },
      { lvl: 'Niveau 2', q: 'La phagocytose est réalisée par :', o: ['des globules blancs', 'des globules rouges'], a: 0 },
      { lvl: 'Niveau 3', q: 'Les anticorps sont produits par :', o: ['les lymphocytes', 'les plaquettes'], a: 0 },
      { lvl: 'Niveau 4', q: 'Pourquoi fait-on souvent un rappel de vaccin ?', o: ['pour entretenir la mémoire immunitaire', 'pour soigner une fracture'], a: 0 }
    ],

    bilan: {
      vb: '0 0 360 220', label: 'L\'écharde expliquée',
      hud: [['r', 'rougeur'], ['d', 'défenseurs'], ['g', 'guérison']],
      draw: function (svg) { var e = {}; e.ph = phago(svg); return e; },
      steps: [
        { cap: 'Rougeur et gonflement : les **globules blancs** arrivent dans la zone blessée.', hud: { r: ['inflammation'], d: 'globules blancs', g: '–' }, run: function (e) { e.ph.set(1); } },
        { cap: 'Ils **phagocytent** les microbes : le doigt guérit.', ar: 'تبتلع الكريات البيضاء الميكروبات فيشفى الأصبع.', hud: { r: 'inflammation', d: ['phagocytes'], g: ['oui'] }, run: function (e) { e.ph.set(3); } }
      ]
    },

    retenir: [
      'L\'organisme se défend : <b>barrières</b> (peau, muqueuses), réaction rapide des <b>phagocytes</b> (phagocytose), puis réaction spécifique des <b>lymphocytes</b> qui produisent des <b>anticorps</b>.',
      'Le corps garde une <b>mémoire</b> immunitaire. La <b>vaccination</b> provoque un premier contact sans danger ; au vrai contact, la réponse est rapide et forte.'
    ],
    retenirAr: 'يدافع الجسم عن نفسه بالحواجز (الجلد والأغشية المخاطية)، ثم بالبلعمة، ثم باللمفاويات التي تنتج مضادات الأجسام. ويحتفظ بذاكرة مناعية، والتلقيح يحدث اتصالا أول دون خطر.',
    voc: [['l\'immunité', 'المناعة'], ['la phagocytose', 'البلعمة'], ['un anticorps', 'مضاد الأجسام'], ['un lymphocyte', 'خلية لمفاوية'], ['le vaccin', 'اللقاح'], ['un microbe', 'ميكروب']]
  });
})();
