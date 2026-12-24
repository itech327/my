/* @meta {"id":"1ac-chaines-alimentaires","level":"1","order":4,"theme":"Écologie","title":"Chaînes et réseaux alimentaires","ar":"السلاسل والشبكات الغذائية","lead":"On capture presque tous les lézards d'une plaine : l'année suivante, les criquets ravagent les champs. Les êtres vivants sont liés par ce qu'ils mangent."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  var N = { herbe: [50, 200, '#5fae5a'], criquet: [140, 150, '#c9b45a'], lezard: [230, 100, '#8fa36b'], faucon: [310, 45, '#9a7b5a'], souris: [140, 230, '#9aa0a8'], couleuvre: [240, 200, '#6b8f6b'] };
  var NOMS = { herbe: 'herbe', criquet: 'criquet', lezard: 'lézard', faucon: 'faucon', souris: 'souris', couleuvre: 'couleuvre' };

  /* petites icônes dessinées, centrées sur (0, 0) */
  function icone(g, k, c) {
    var st = { stroke: c, 'stroke-width': 2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    function P(d, o) { var a = {}; for (var q in st) a[q] = st[q]; for (q in (o || {})) a[q] = o[q]; a.d = d; return S('path', a, g); }
    if (k === 'herbe') { P('M-10 12 Q-12 -2 -6 -12 M-3 12 Q-2 -6 2 -15 M4 12 Q6 0 12 -9 M-14 12 H14'); }
    if (k === 'criquet') { P('M-12 2 Q0 -6 13 1 Q2 6 -12 2 Z', { fill: c, opacity: 0.85 }); P('M-12 0 q-6 -8 -4 -14 M2 3 l8 8 M6 1 l-2 -10 l10 8'); }
    if (k === 'lezard') { P('M-15 4 Q-6 -6 4 0 T16 -6', { 'stroke-width': 4 }); P('M-6 -2 l-4 8 M6 0 l4 8 M-3 -4 l-3 -7 M8 -3 l4 -7'); }
    if (k === 'faucon') { P('M-16 -4 Q-8 -10 0 2 Q8 -10 16 -4 M-6 -2 Q0 8 6 -2', { 'stroke-width': 2.4 }); P('M0 2 l-3 8 h6 z', { fill: c }); }
    if (k === 'souris') { P('M-11 4 Q-10 -8 4 -6 Q12 -4 12 4 Z', { fill: c, opacity: 0.85 }); P('M-11 4 q-6 2 -6 -6', {}); S('circle', { cx: 6, cy: -7, r: 4, fill: c }, g); S('circle', { cx: 9, cy: 0, r: 1.3, fill: '#141517' }, g); }
    if (k === 'couleuvre') { P('M-15 8 Q-10 -4 -2 4 T12 0 Q16 -6 12 -10', { 'stroke-width': 4 }); S('circle', { cx: 12, cy: -10, r: 2.5, fill: c }, g); }
  }
  function reseau(svg) {
    var e = { g: S('g', { 'data-keep': 1 }, svg), node: {}, arr: {} };
    function fl(a, b) {
      var A = N[a], B = N[b], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var x1 = A[0] + ux * 24, y1 = A[1] + uy * 24, x2 = B[0] - ux * 26, y2 = B[1] - uy * 26;
      var g = S('g', {}, e.g); S('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: 'var(--acc)', 'stroke-width': 3, opacity: 0.55 }, g);
      S('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: '#ffffff', 'stroke-width': 2, 'class': 'amb-flow', opacity: 0.8 }, g);   // la matière passe de l'un à l'autre
      S('path', { d: 'M' + x2 + ' ' + y2 + ' l' + (-ux * 10 - uy * 6) + ' ' + (-uy * 10 + ux * 6) + ' l' + (uy * 12) + ' ' + (-ux * 12) + ' z', fill: 'var(--acc)' }, g);
      g.style.transition = 'opacity .6s'; e.arr[a + '-' + b] = g;
    }
    [['herbe', 'criquet'], ['criquet', 'lezard'], ['lezard', 'faucon'], ['herbe', 'souris'], ['souris', 'couleuvre'], ['couleuvre', 'faucon'], ['criquet', 'couleuvre']].forEach(function (p) { fl(p[0], p[1]); });
    Object.keys(N).forEach(function (k) {
      var g = S('g', {}, e.g); S('circle', { cx: N[k][0], cy: N[k][1], r: 22, fill: '#1d2023', stroke: N[k][2], 'stroke-width': 2.5 }, g);
      var ic = S('g', { transform: 'translate(' + N[k][0] + ' ' + N[k][1] + ')', 'class': k === 'herbe' ? 'amb-sway' : 'amb-drift' }, g); icone(ic, k, N[k][2]);
      var lb = T(g, N[k][0], N[k][1] + (k === 'souris' ? -28 : 36), NOMS[k], 'tag'); lb.style.fill = '#e9e9ea'; g.style.transition = 'opacity .6s'; e.node[k] = g;
    });
    var sol = S('g', { 'class': 'amb-glow' }, e.g); S('circle', { cx: 34, cy: 40, r: 14, fill: '#f2c14e' }, sol);
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; S('line', { x1: 34 + Math.cos(a) * 19, y1: 40 + Math.sin(a) * 19, x2: 34 + Math.cos(a) * 25, y2: 40 + Math.sin(a) * 25, stroke: '#f2c14e', 'stroke-width': 2, 'stroke-linecap': 'round' }, sol); }
    S('line', { x1: 44, y1: 56, x2: 50, y2: 172, stroke: '#f2c14e', 'stroke-width': 1.5, 'class': 'amb-flow', opacity: 0.7 }, sol);
    e.show = function (nodes, arrows) {
      Object.keys(e.node).forEach(function (k) { e.node[k].style.opacity = nodes.indexOf(k) >= 0 ? 1 : 0.08; });
      Object.keys(e.arr).forEach(function (k) { e.arr[k].style.opacity = arrows.indexOf(k) >= 0 ? 1 : 0; });
    };
    return e;
  }
  var CH = ['herbe', 'criquet', 'lezard', 'faucon'], CHA = ['herbe-criquet', 'criquet-lezard', 'lezard-faucon'];
  var ALL = Object.keys(N), ALLA = ['herbe-criquet', 'criquet-lezard', 'lezard-faucon', 'herbe-souris', 'souris-couleuvre', 'couleuvre-faucon', 'criquet-couleuvre'];

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var chain = function (items, o) { o = o || {}; var n = items.length, w = (300 - (n - 1) * 18) / n, s = ''; items.forEach(function (t, i) { var x = 10 + i * (w + 18); s += G.rect(x, 50, w, 40, { rx: 8, fill: i === o.hl ? 'blue' : i === 0 ? 'ok' : 'card', op: i === o.hl || i === 0 ? 0.4 : 1, w: 2, fx: o.cross === i ? 'blink' : null }) + G.text(x + w / 2, 75, t, { size: 12, bold: true }); if (i < n - 1) s += G.arrow(x + w + 2, 70, x + w + 16, 70, { c: 'heat', w: 2.2, head: 6 }); if (o.cross === i) s += G.line(x + 6, 54, x + w - 6, 86, { c: 'bad', w: 3 }); }); return G.svg(320, 130, s + (o.lab ? G.text(160, 116, o.lab, { size: 12, bold: true }) : ''), { label: 'Une chaîne alimentaire' }); };
      return { prep: [chain(['plante', '?'], { lab: 'la plante fabrique sa matière' }), chain(['herbe', 'lézard ?']), chain(['criquet', 'lézard', 'faucon'])],
        seul: [chain(['?', 'criquet', 'lézard']), chain(['herbe', 'criquet'], { lab: 'la flèche : « est mangé par »' }), chain(['herbe', 'criquet', 'lézard', 'faucon'], { lab: 'consommateurs ?' }), chain(['herbe', 'criquet', 'lézard', 'faucon'], { cross: 1, lab: 'lézards : ?' })] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '1ac-chaines-alimentaires',
    objectif: {
      fr: 'Construire une chaîne et un réseau alimentaires, et comprendre l\'équilibre naturel entre les êtres vivants.',
      ar: 'إنشاء سلسلة وشبكة غذائيتين، وفهم التوازن الطبيعي بين الكائنات الحية.'
    },

    ouverture: {
      audio: '../audio/1ac-chaines-alimentaires.mp3', cues: [2.87, 7.97],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 260', label: 'Lézards et criquets',
      hud: [['f', 'lézards'], ['c', 'criquets'], ['q', 'lien ?']],
      draw: function (svg) {
        // une plaine du Saïs en fin d'après-midi : ciel, collines, chaume, buissons ; le réseau se pose dessus
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var df = S('defs', {}, svg), sk = S('linearGradient', { id: 'csky', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
        S('stop', { offset: 0, 'stop-color': '#1e2a3c' }, sk); S('stop', { offset: 1, 'stop-color': '#4e4a36' }, sk);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 260, fill: 'url(#csky)' }, svg));
        keep(S('circle', { cx: 60, cy: 40, r: 16, fill: '#f2c14e', opacity: 0.5 }, svg));
        keep(S('path', { d: 'M0 120 Q80 96 160 114 T320 104 L360 110 L360 260 L0 260 Z', fill: '#3d4a2c' }, svg));
        keep(S('path', { d: 'M0 170 Q120 152 240 168 T360 160 L360 260 L0 260 Z', fill: '#4a5530' }, svg));
        for (var i = 0; i < 26; i++) { var x = 6 + i * 14, h = 14 + (i * 7) % 12, g = keep(S('g', { 'class': 'amb-sway', style: 'animation-delay:' + (i % 5) * 0.4 + 's' }, svg));
          S('path', { d: 'M' + x + ' 260 Q' + (x + 2) + ' ' + (260 - h / 2) + ' ' + (x + 4) + ' ' + (260 - h), stroke: '#a39a5a', 'stroke-width': 1.6, fill: 'none', opacity: 0.55 }, g); }
        [[20, 150], [330, 140], [190, 132]].forEach(function (p) { keep(S('ellipse', { cx: p[0], cy: p[1], rx: 18, ry: 10, fill: '#2f3d24' }, svg)); });
        var e = reseau(svg); return { ctl: e };
      },
      steps: [
        { cap: 'Dans une plaine vivent des **lézards** et des criquets.', hud: { f: ['nombreux'], c: 'limités', q: '–' }, run: function (e) { e.ctl.show(['criquet', 'lezard'], []); } },
        { cap: 'On capture presque tous les lézards. L\'année suivante, les **criquets** envahissent les champs.', hud: { f: ['capturés'], c: ['très nombreux'], q: '–' }, run: function (e) { e.ctl.show(['criquet', 'herbe'], []); } },
        { cap: 'Quel **lien** entre les lézards et les criquets ? On le saura à la fin.', hud: { f: 'capturés', c: 'très nombreux', q: ['?'] }, run: function (e) { e.ctl.show(['criquet', 'herbe', 'lezard'], []); } }
      ]
    },

    predire: {
      q: "Dans une plaine, on capture presque tous les lézards. Que va-t-il arriver aux criquets ?",
      ar: "في سهل نصطاد معظم السحالي. ماذا سيحدث للجنادب؟",
      o: ["Rien ne changera", "Leur nombre augmentera", "Leur nombre diminuera"],
      a: 1,
      e: "Les lézards mangent les criquets. Sans eux, les criquets se multiplient et envahissent les champs. La disparition d'un maillon perturbe toute la chaîne alimentaire.",
      ear: "السحالي تأكل الجنادب، وبغيابها تتكاثر الجنادب وتغزو الحقول. اختفاء حلقة واحدة يُخلّ بالسلسلة كلها."
    },

    prepare: [
      ['Les plantes vertes fabriquent leur propre matière.', true, 'Ce sont des producteurs.'],
      ['Le lézard mange de l\'herbe.', false, 'Le lézard est carnivore : il mange des insectes.'],
      ['Un animal peut être mangé par un autre animal.', true, 'C\'est une relation alimentaire.']
    ],

    regarde: {
      vb: '0 0 360 260', label: 'De la chaîne au réseau',
      hud: [['r', 'rôle'], ['f', 'flèche'], ['n', 'niveau']],
      draw: function (svg) { var e = reseau(svg); return { ctl: e }; },
      steps: [
        { cap: 'L\'**herbe** fabrique sa matière avec la lumière : c\'est un **producteur**.', ar: 'العشب ينتج مادته بالضوء: إنه منتج.', hud: { r: ['producteur'], f: '–', n: '1' }, run: function (e) { e.ctl.show(['herbe'], []); } },
        { cap: 'Le criquet mange l\'herbe. La flèche veut dire « **est mangé par** ».', ar: 'السهم يعني «يؤكل من طرف».', hud: { r: 'consommateur', f: ['est mangé par'], n: '2' }, run: function (e) { e.ctl.show(['herbe', 'criquet'], ['herbe-criquet']); } },
        { cap: 'Herbe → criquet → lézard → faucon : une **chaîne alimentaire**.', ar: 'عشب ← جراد ← سحلية ← صقر: سلسلة غذائية.', hud: { r: 'consommateurs', f: 'est mangé par', n: ['4 maillons'] }, run: function (e) { e.ctl.show(CH, CHA); } },
        { cap: 'Le criquet est un consommateur **primaire**, le lézard **secondaire**, le faucon **tertiaire**.', ar: 'الجراد مستهلك أول، والسحلية مستهلك ثان، والصقر مستهلك ثالث.', hud: { r: ['I, II, III'], f: '–', n: '2, 3, 4' }, run: function (e) { e.ctl.show(CH, CHA); } },
        { cap: 'Plusieurs chaînes reliées forment un **réseau alimentaire**.', ar: 'عدة سلاسل مترابطة تكون شبكة غذائية.', hud: { r: '–', f: '–', n: ['réseau'] }, run: function (e) { e.ctl.show(ALL, ALLA); } },
        { cap: 'Chaque être vivant limite le nombre d\'un autre : c\'est l\'**équilibre naturel**.', ar: 'كل كائن يحد من عدد كائن آخر: هذا هو التوازن الطبيعي.', hud: { r: '–', f: '–', n: ['équilibre'] }, run: function (e) { e.ctl.show(ALL, ALLA); } }
      ]
    },

    faisons: [
      { title: 'Construis la chaîne', intro: 'Touche les êtres vivants dans l\'ordre de la chaîne, en commençant par le producteur.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 260', role: 'img', 'aria-label': 'Êtres vivants à relier' }, st);
          var e = reseau(svg), k = 0, fb = MV.H('div', 'fb', '', c); e.show(CH, []);
          CH.forEach(function (n) {
            var g = e.node[n]; g.style.cursor = 'pointer'; g.setAttribute('role', 'button'); g.setAttribute('tabindex', 0); g.setAttribute('aria-label', NOMS[n]);
            function pick() {
              if (k >= CH.length) return;
              if (n === CH[k]) { k++; e.show(CH, CHA.slice(0, k - 1)); fb.className = 'fb ok'; fb.textContent = k === 1 ? 'Juste : on commence par le producteur.' : 'Juste.'; if (k === CH.length) { fb.textContent = 'Bravo : herbe → criquet → lézard → faucon.'; done(); } }
              else { fb.className = 'fb ko'; fb.textContent = k === 0 ? 'Commence par celui qui fabrique sa matière.' : 'Qui mange ' + NOMS[CH[k - 1]] + ' ?'; }
            }
            g.addEventListener('click', pick); g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(); } });
          });
        } },
      { title: 'Résolvons ensemble', intro: 'Dans le réseau, la couleuvre disparaît à cause d\'une maladie.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. La couleuvre mange :', o: ['des souris et des criquets', 'de l\'herbe'], a: 0 },
            { type: 'opt', q: 'Étape 2. Sans couleuvre, le nombre de souris :', o: ['augmente', 'diminue'], a: 0 },
            { type: 'opt', q: 'Étape 3. Plus de souris, donc l\'herbe :', o: ['est plus consommée', 'pousse mieux'], a: 0, e: 'Une disparition dérègle tout le réseau.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Dans une chaîne alimentaire, le premier maillon est toujours :', o: ['un producteur (plante verte)', 'un carnivore'], a: 0 },
      { lvl: 'Niveau 2', q: 'La flèche « herbe → criquet » signifie :', o: ['l\'herbe mange le criquet', 'l\'herbe est mangée par le criquet'], a: 1 },
      { lvl: 'Niveau 3', q: 'Dans « herbe → criquet → lézard → faucon », combien de consommateurs ?', a: 3 },
      { lvl: 'Niveau 4', q: 'Si on utilise un insecticide qui tue les criquets, les lézards risquent de :', o: ['diminuer', 'augmenter'], a: 0 }
    ],

    bilan: {
      vb: '0 0 360 260', label: 'Le lien lézard et criquet',
      hud: [['l', 'lézards'], ['c', 'criquets'], ['h', 'herbe']],
      draw: function (svg) { var e = reseau(svg); return { ctl: e }; },
      steps: [
        { cap: 'Les **lézards** mangeaient beaucoup de criquets.', hud: { l: ['nombreux'], c: 'limités', h: 'intacte' }, run: function (e) { e.ctl.show(['herbe', 'criquet', 'lezard'], ['herbe-criquet', 'criquet-lezard']); } },
        { cap: 'Sans lézards, les criquets ne sont plus limités : ils **pullulent** et ravagent les champs. L\'équilibre est rompu.', ar: 'بدون سحالي تكاثر الجراد وأتلف الحقول: اختل التوازن الطبيعي.', hud: { l: ['presque 0'], c: ['pullulent'], h: ['ravagée'] }, run: function (e) { e.ctl.show(['herbe', 'criquet'], ['herbe-criquet']); } }
      ]
    },

    retenir: [
      'Une <b>chaîne alimentaire</b> commence par un <b>producteur</b> (plante verte), suivi de <b>consommateurs</b>. La flèche signifie « est mangé par ».',
      'Plusieurs chaînes reliées forment un <b>réseau alimentaire</b>. La disparition d\'un maillon perturbe l\'<b>équilibre naturel</b>.'
    ],
    retenirAr: 'تبدأ السلسلة الغذائية بمنتج ثم مستهلكين، والسهم يعني «يؤكل من طرف». عدة سلاسل مترابطة تكون شبكة غذائية، واختفاء حلقة يخل بالتوازن الطبيعي.',
    voc: [['une chaîne alimentaire', 'سلسلة غذائية'], ['un réseau alimentaire', 'شبكة غذائية'], ['un producteur', 'منتج'], ['un consommateur', 'مستهلك'], ['l\'équilibre naturel', 'التوازن الطبيعي']]
  });
})();
