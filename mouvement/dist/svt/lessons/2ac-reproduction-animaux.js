/* @meta {"id":"2ac-reproduction-animaux","level":"2","order":7,"theme":"Reproduction","title":"La reproduction chez les animaux","ar":"التوالد عند الحيوانات","lead":"Les têtards de la mare deviendront-ils des poissons ? On suit la fécondation puis le développement de la grenouille."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;

  /* stade de la grenouille selon la semaine (0 à 12) */
  function grenouille(svg, cx, cy) {
    var g = S('g', {}, svg);
    g.set = function (w) {
      while (g.firstChild) g.removeChild(g.firstChild);
      if (w < 1) { for (var i = 0; i < 9; i++) { var x = cx - 30 + (i % 3) * 30, y = cy - 20 + Math.floor(i / 3) * 20; S('circle', { cx: x, cy: y, r: 11, fill: 'rgba(233,233,234,.35)' }, g); S('circle', { cx: x, cy: y, r: 4, fill: '#141517' }, g); } return 'œufs'; }
      var legs = w >= 6, arms = w >= 9, tail = Math.max(0, 1 - Math.max(0, w - 9) / 3), adult = w >= 12;
      var body = S('ellipse', { cx: cx, cy: cy, rx: adult ? 34 : 22, ry: adult ? 22 : 16, fill: adult ? '#5fae5a' : '#4a4a3a' }, g);
      if (tail > 0) S('path', { d: 'M' + (cx + 18) + ' ' + cy + ' q' + 40 * tail + ' -14 ' + 70 * tail + ' 0 q' + (-30 * tail) + ' 14 ' + (-70 * tail) + ' 0', fill: '#4a4a3a' }, g);
      if (legs) S('path', { d: 'M' + (cx + 8) + ' ' + (cy + 12) + ' l18 18 l10 -2 M' + (cx - 8) + ' ' + (cy + 12) + ' l-18 18 l-10 -2', stroke: adult ? '#5fae5a' : '#6b6b55', 'stroke-width': 5, fill: 'none' }, g);
      if (arms) S('path', { d: 'M' + (cx - 14) + ' ' + (cy + 6) + ' l-12 14 M' + (cx - 4) + ' ' + (cy + 10) + ' l-4 16', stroke: adult ? '#5fae5a' : '#6b6b55', 'stroke-width': 4, fill: 'none' }, g);
      S('circle', { cx: cx - (adult ? 18 : 12), cy: cy - (adult ? 12 : 6), r: 4, fill: '#fff' }, g);
      if (!legs) S('path', { d: 'M' + (cx - 8) + ' ' + (cy - 14) + ' q-6 -8 -2 -14 M' + (cx) + ' ' + (cy - 15) + ' q0 -10 4 -14', stroke: '#9aa0a8', 'stroke-width': 2, fill: 'none' }, g); // branchies externes simplifiées
      return adult ? 'jeune grenouille' : arms ? 'têtard à 4 pattes' : legs ? 'têtard à pattes arrière' : 'têtard';
    };
    g.setAttribute('data-keep', 1);
    return g;
  }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var egg = function (lab, chick) { return G.svg(320, 150, '<ellipse cx="160" cy="75" rx="45" ry="58" fill="var(--card)" stroke="var(--ink)" stroke-width="2.2"/>' + (chick ? G.circle(160, 85, 22, { fill: 'glow', op: 0.6, w: 1.4 }) : '') + G.text(160, 146, lab, { size: 12, bold: true }), { label: 'Un œuf' }); };
      var gam = function (lab) { return G.svg(320, 140, G.circle(90, 70, 30, { fill: 'card', w: 2 }) + G.circle(230, 70, 12, { fill: 'card', w: 2 }) + G.line(242, 70, 290, 70, { w: 2 }) + G.arrow(212, 70, 128, 70, { c: 'heat', w: 2, dash: 1 }) + G.text(160, 130, lab, { size: 12, bold: true }), { label: 'Gamètes' }); };
      return { prep: [G.svg(320, 100, G.text(110, 60, '♂', { size: 40, bold: true }) + G.text(210, 60, '♀', { size: 40, bold: true }), { label: 'Mâle et femelle' }), egg('tous pondent-ils ?'), egg('un poussin', true)],
        seul: [gam('gamètes mâles : ?'), gam('fécondation : ?'), egg('pond des œufs : ?'), G.svg(320, 150, '<ellipse cx="70" cy="80" rx="22" ry="15" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>' + G.poly([[90, 80], [104, 72], [118, 86], [132, 76]], { open: 1, w: 2 }) + G.text(80, 130, 'branchies', { size: 12, bold: true }) + G.arrow(150, 80, 190, 80, { c: 'soft' }) + G.circle(250, 80, 30, { fill: 'card', w: 2 }) + G.text(250, 130, 'poumons', { size: 12, bold: true }), { label: 'Métamorphose' })] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '2ac-reproduction-animaux',
    objectif: {
      fr: 'Décrire la reproduction sexuée des animaux : gamètes, fécondation interne ou externe, développement direct ou avec métamorphose.',
      ar: 'وصف التوالد الجنسي عند الحيوانات: الأمشاج، الإخصاب الداخلي أو الخارجي، والنمو المباشر أو بالتحول.'
    },

    prerequis: {
      fr: 'Êtres vivants et leurs besoins ; notion d\'espèce.',
      ar: 'الكائنات الحية وحاجياتها ومفهوم النوع.'
    },

    ouverture: {
      audio: '../audio/2ac-reproduction-animaux.mp3', cues: [4.39, 8.02],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 220', label: 'Des têtards dans une mare',
      hud: [['v', 'on voit'], ['r', 'ressemble à'], ['q', 'deviendra']],
      draw: function (svg) {
        // une mare près d'Ifrane : cèdres, rochers, nénuphars, roseaux, d'autres têtards qui nagent
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {}, df = S('defs', {}, svg);
        var sk = S('linearGradient', { id: 'msky', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#27384e' }, sk); S('stop', { offset: 1, 'stop-color': '#4a6a5a' }, sk);
        var wt = S('linearGradient', { id: 'mwat', x1: 0, y1: 0, x2: 0, y2: 1 }, df); S('stop', { offset: 0, 'stop-color': '#2a5a5e' }, wt); S('stop', { offset: 1, 'stop-color': '#13303a' }, wt);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 70, fill: 'url(#msky)' }, svg));
        [[30, 64, 1], [70, 66, 0.8], [300, 62, 1.1], [336, 66, 0.8]].forEach(function (c) {      // cèdres
          var g = keep(S('g', {}, svg));
          [0, 1, 2].forEach(function (k) { S('path', { d: 'M' + (c[0] - (22 - k * 5) * c[2]) + ' ' + (c[1] - k * 12 * c[2]) + ' L' + c[0] + ' ' + (c[1] - (k * 12 + 16) * c[2]) + ' L' + (c[0] + (22 - k * 5) * c[2]) + ' ' + (c[1] - k * 12 * c[2]) + ' Z', fill: '#24402c' }, g); });
        });
        keep(S('rect', { x: 0, y: 60, width: 360, height: 160, fill: 'url(#mwat)' }, svg));
        keep(S('path', { d: 'M0 62 Q40 56 80 62 T160 62 T240 62 T320 62 T360 62', stroke: '#9fcfd2', 'stroke-width': 1.4, fill: 'none', opacity: 0.6 }, svg));
        [[60, 90, 16], [290, 100, 20], [250, 196, 14]].forEach(function (n) { keep(S('path', { d: 'M' + (n[0] + n[2]) + ' ' + n[1] + ' A' + n[2] + ' ' + (n[2] * 0.45) + ' 0 1 1 ' + (n[0] + n[2] * 0.7) + ' ' + (n[1] - n[2] * 0.3) + ' L' + n[0] + ' ' + n[1] + ' Z', fill: '#3f7a4a' }, svg)); });
        [[12, 0], [24, 4], [344, -4]].forEach(function (r) { var g = keep(S('g', { 'class': 'amb-sway' }, svg)); S('path', { d: 'M' + r[0] + ' 220 Q' + (r[0] + r[1]) + ' 150 ' + (r[0] + r[1] * 2) + ' 96', stroke: '#6f8a4a', 'stroke-width': 2.5, fill: 'none' }, g); });
        [[80, 170], [110, 120], [260, 150]].forEach(function (t, k) {                          // d'autres têtards
          var g = keep(S('g', {}, svg)), f = S('g', { 'class': 'amb-swim', style: 'animation-delay:' + k * 0.5 + 's' }, g);
          S('ellipse', { cx: t[0], cy: t[1], rx: 9, ry: 7, fill: '#3a3a30' }, f); S('path', { d: 'M' + (t[0] + 7) + ' ' + t[1] + ' q16 -6 26 0 q-12 6 -26 0', fill: '#3a3a30' }, f);
        });
        [0, 1.4].forEach(function (d) { keep(S('circle', { cx: 172, cy: 118, r: 2.4, fill: 'none', stroke: '#bfe3f2', 'stroke-width': 1.1, 'class': 'amb-rise', style: 'animation-delay:' + d + 's' }, svg)); });
        e.g = grenouille(svg, 180, 140);
        return e;
      },
      steps: [
        { cap: 'Au printemps, dans une mare près d\'Ifrane, des **têtards** nagent.', hud: { v: ['têtards'], r: '–', q: '–' }, run: function (e) { e.g.set(3); } },
        { cap: 'Avec leur queue, ils ressemblent à de **petits poissons**.', hud: { v: 'têtards', r: ['poissons ?'], q: '–' }, run: function (e) { e.g.set(3); } },
        { cap: 'Que vont-ils **devenir** ? On le saura à la fin.', hud: { v: 'têtards', r: 'poissons ?', q: ['?'] }, run: function (e) { e.g.set(3); } }
      ]
    },

    predire: {
      q: "Au printemps, des têtards nagent dans une mare. Que vont-ils devenir ?",
      ar: "في الربيع تسبح شراغيف في بركة. ماذا ستصير؟",
      o: ["De petits poissons adultes", "Des grenouilles, après une métamorphose", "Ils restent des têtards toute leur vie"],
      a: 1,
      e: "Le têtard est la larve de la grenouille. Il subit une métamorphose : ses pattes poussent, sa queue disparaît et il devient adulte. C'est un développement avec métamorphose.",
      ear: "الشرغوف يرقة الضفدع، يمرّ بتحوّل: تنبت أرجله ويختفي ذيله ثم يصير ضفدعاً بالغاً."
    },

    prepare: [
      ['Chez la plupart des animaux, il existe un mâle et une femelle.', true, 'La reproduction sexuée fait intervenir les deux.'],
      ['Tous les animaux pondent des œufs.', false, 'Les mammifères, par exemple, donnent naissance à des petits.'],
      ['Un poussin sort d\'un œuf.', true, 'La poule est ovipare.']
    ],

    regarde: {
      vb: '0 0 360 240', label: 'Gamètes, fécondation et développement',
      hud: [['g', 'gamètes'], ['f', 'fécondation'], ['d', 'développement']],
      draw: function (svg) {
        var e = {};
        e.ovule = S('g', {}, svg);
        S('circle', { cx: 210, cy: 110, r: 42, fill: 'none', stroke: '#e9c46a', 'stroke-width': 1, 'stroke-dasharray': '2 4', opacity: 0.7 }, e.ovule);
        S('circle', { cx: 210, cy: 110, r: 34, fill: '#e9c46a' }, e.ovule);
        S('circle', { cx: 200, cy: 102, r: 10, fill: '#c9a24a', 'class': 'amb-breathe' }, e.ovule);   // noyau
        S('circle', { cx: 222, cy: 96, r: 6, fill: '#fff', opacity: 0.25 }, e.ovule);
        e.sperm = S('g', {}, svg);
        for (var i = 0; i < 4; i++) { var y = 80 + i * 20, w = S('g', { 'class': 'amb-swim' }, e.sperm); w.style.animationDelay = i * 0.3 + 's'; S('ellipse', { cx: 60 + i * 6, cy: y, rx: 6, ry: 4, fill: '#e9e9ea' }, w); S('path', { d: 'M' + (54 + i * 6) + ' ' + y + ' q-7 -6 -13 0 t-13 0', stroke: '#e9e9ea', fill: 'none', 'stroke-width': 1.5 }, w); }
        e.sperm.style.transition = 'transform 1.4s ease-in';
        e.oeuf = S('g', {}, svg); S('circle', { cx: 210, cy: 110, r: 37, fill: 'none', stroke: 'var(--acc)', 'stroke-width': 4 }, e.oeuf); S('circle', { cx: 210, cy: 110, r: 12, fill: 'var(--acc)', opacity: 0.6, 'class': 'amb-glow' }, e.oeuf);
        e.lab = T(svg, 180, 200, '', 'lbl'); e.lab.setAttribute('data-keep', 1);
        e.cyc = grenouille(svg, 180, 110); e.cyc.removeAttribute('data-keep');
        e.int = S('g', {}, svg); T(e.int, 90, 90, 'externe', 'lbl acc'); T(e.int, 90, 115, 'dans l\'eau', 'tag'); T(e.int, 90, 135, 'grenouille, poissons', 'tag');
        T(e.int, 270, 90, 'interne', 'lbl'); T(e.int, 270, 115, 'dans le corps de la femelle', 'tag'); T(e.int, 270, 135, 'oiseaux, mammifères', 'tag');
        return e;
      },
      steps: [
        { cap: 'Le mâle produit des **spermatozoïdes**, la femelle des **ovules** : ce sont les gamètes.', ar: 'ينتج الذكر الحيوانات المنوية وتنتج الأنثى البويضات: إنها الأمشاج.', on: ['ovule', 'sperm'], hud: { g: ['spermatozoïde + ovule'], f: '–', d: '–' }, run: function (e) { clearTimeout(e.tm); e.sperm.style.transform = 'none'; e.lab.textContent = ''; } },
        { cap: 'Un spermatozoïde s\'unit à l\'ovule : c\'est la **fécondation**.', ar: 'يتحد حيوان منوي بالبويضة: هذا هو الإخصاب.', on: ['ovule', 'sperm'], hud: { g: 'spermatozoïde + ovule', f: ['union'], d: '–' }, run: function (e) { clearTimeout(e.tm); e.sperm.style.transform = 'translate(110px,10px)'; e.lab.textContent = ''; } },
        { cap: 'Il se forme une **cellule-œuf** : le point de départ d\'un nouvel individu.', ar: 'تتكون بيضة ملقحة هي بداية فرد جديد.', on: ['ovule', 'oeuf'], hud: { g: '–', f: 'union', d: ['cellule-œuf'] }, run: function (e) { clearTimeout(e.tm); e.lab.textContent = 'cellule-œuf'; } },
        { cap: 'Fécondation **externe** dans l\'eau, ou **interne** dans le corps de la femelle.', ar: 'الإخصاب خارجي في الماء أو داخلي داخل جسم الأنثى.', on: ['int'], hud: { g: '–', f: ['externe ou interne'], d: '–' }, run: function (e) { clearTimeout(e.tm); e.lab.textContent = ''; } },
        { cap: 'Chez la grenouille, l\'œuf devient un **têtard** qui respire avec des branchies.', ar: 'عند الضفدع تصبح البيضة شرغوفا يتنفس بالغلاصم.', on: ['cyc'], hud: { g: '–', f: 'externe', d: ['têtard'] }, run: function (e) { clearTimeout(e.tm); e.cyc.set(0); e.tm = setTimeout(function () { e.lab.textContent = e.cyc.set(3); }, 700); } },
        { cap: 'Les pattes poussent, la queue régresse : c\'est la **métamorphose**.', ar: 'تنمو الأرجل ويتراجع الذيل: هذا هو التحول.', on: ['cyc'], hud: { g: '–', f: 'externe', d: ['métamorphose'] }, run: function (e) { clearTimeout(e.tm); e.lab.textContent = e.cyc.set(7); e.tm = setTimeout(function () { e.lab.textContent = e.cyc.set(10); }, 900); } },
        { cap: 'Chez le chat ou le poussin, le jeune ressemble déjà à l\'adulte : **développement direct**.', ar: 'عند القط أو الكتكوت يشبه الصغير الحيوان البالغ: نمو مباشر.', hud: { g: '–', f: 'interne', d: ['direct'] }, run: function (e) { clearTimeout(e.tm); e.lab.textContent = ''; } }
      ]
    },

    faisons: [
      { title: 'De l\'œuf à la grenouille', intro: 'Fais avancer les semaines (durées approximatives, elles dépendent de la température de l\'eau).',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 200', role: 'img', 'aria-label': 'Développement de la grenouille' }, st);
          S('rect', { x: 0, y: 0, width: 360, height: 200, fill: '#1d3a52' }, svg);
          var g = grenouille(svg, 160, 100), set = MV.hud(c, [['w', 'semaine'], ['s', 'stade', 1], ['r', 'respiration', 1]]), max = 0;
          MV.slider(c, { label: 'semaine', min: 0, max: 12, value: 0 }, function (w) {
            var s = g.set(w); set('w', w); set('s', s); set('r', w < 1 ? '–' : w < 10 ? 'branchies' : 'poumons'); max = Math.max(max, w); if (max === 12) done();
          });
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
          MV.H('p', 'small', 'Va jusqu\'à la semaine 12.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'Comparons la grenouille et la poule.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Chez la grenouille, la fécondation est :', o: ['externe', 'interne'], a: 0, e: 'Elle se fait dans l\'eau, hors du corps de la femelle.' },
            { type: 'opt', q: 'Étape 2. Chez la poule, la fécondation est :', o: ['externe', 'interne'], a: 1, e: 'Elle a lieu dans le corps de la poule, avant la ponte.' },
            { type: 'opt', q: 'Étape 3. Le poussin ressemble à l\'adulte à la naissance. Son développement est :', o: ['direct', 'avec métamorphose'], a: 0 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Les gamètes mâles s\'appellent :', o: ['les ovules', 'les spermatozoïdes', 'les têtards'], a: 1 },
      { lvl: 'Niveau 2', q: 'La fécondation, c\'est :', o: ['la ponte des œufs', 'l\'union d\'un spermatozoïde et d\'un ovule', 'la sortie du têtard'], a: 1 },
      { lvl: 'Niveau 3', q: 'Un animal qui pond des œufs est dit :', o: ['ovipare', 'vivipare'], a: 0, e: 'Un animal dont les petits naissent vivants est vivipare.' },
      { lvl: 'Niveau 4', q: 'Le têtard respire avec des branchies, la grenouille adulte surtout avec des poumons. Cela montre :', o: ['un développement direct', 'une métamorphose', 'une fécondation interne'], a: 1 }
    ],

    bilan: {
      vb: '0 0 360 220', label: 'Le têtard devient grenouille',
      hud: [['s', 'stade'], ['r', 'respire avec'], ['q', 'réponse']],
      draw: function (svg) { var e = {}; S('rect', { x: 0, y: 0, width: 360, height: 220, fill: '#1d3a52' }, svg); e.g = grenouille(svg, 170, 110); return e; },
      steps: [
        { cap: 'Le têtard grandit, ses **pattes** apparaissent.', hud: { s: ['têtard'], r: 'branchies', q: '–' }, run: function (e) { e.g.set(8); } },
        { cap: 'Sa queue régresse : il devient une **grenouille**. Ce n\'est pas un poisson.', ar: 'الشرغوف لا يصبح سمكة بل ضفدعا، بعد تحول.', hud: { s: ['grenouille'], r: ['poumons'], q: ['grenouille'] }, run: function (e) { e.g.set(12); } }
      ]
    },

    retenir: [
      'Dans la reproduction sexuée, un <b>spermatozoïde</b> (gamète mâle) et un <b>ovule</b> (gamète femelle) s\'unissent : c\'est la <b>fécondation</b>, qui donne une cellule-œuf. Elle est <b>externe</b> (grenouille, poissons) ou <b>interne</b> (oiseaux, mammifères).',
      'Le développement est <b>direct</b> si le jeune ressemble à l\'adulte, ou avec <b>métamorphose</b> comme chez la grenouille. Les animaux sont <b>ovipares</b> ou <b>vivipares</b>.'
    ],
    retenirAr: 'في التوالد الجنسي يتحد حيوان منوي ببويضة: هذا هو الإخصاب الذي يعطي بيضة ملقحة. يكون الإخصاب خارجيا أو داخليا، ويكون النمو مباشرا أو بتحول كما عند الضفدع.',
    voc: [['un gamète', 'مشيج'], ['un spermatozoïde', 'حيوان منوي'], ['un ovule', 'بويضة'], ['la fécondation', 'الإخصاب'], ['la métamorphose', 'التحول'], ['ovipare / vivipare', 'بيوض / ولود']]
  });
})();
