/* @meta {"id":"3ac-tests-ions","level":"3","order":6,"theme":"Les matériaux","title":"Tests d'identification de quelques ions","ar":"الكشف عن بعض الأيونات","lead":"Trois flacons sans étiquette, une seule goutte de réactif, et chaque solution trahit ses ions par la couleur de son précipité."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;
  // ion -> [réactif, couleur du précipité, nom de la couleur]
  var ION = {
    'Cu²⁺': ['soude', '#3d8fd6', 'bleu'], 'Fe²⁺': ['soude', '#5f8f4a', 'vert'], 'Fe³⁺': ['soude', '#b5622a', 'rouille'],
    'Zn²⁺': ['soude', '#f2f2f2', 'blanc'], 'Cl⁻': ['nitrate d\'argent', '#e9e9ea', 'blanc, noircit à la lumière']
  };

  function tube(svg, x) {
    var g = S('g', { 'data-keep': 1 }, svg);
    var liq = S('path', { d: 'M' + (x - 18) + ' 90 V170 a18 18 0 0 0 36 0 V90 Z', fill: 'rgba(127,178,255,.25)' }, g);
    liq.style.transition = 'fill 1s';
    var pr = S('g', {}, g);
    S('path', { d: 'M' + (x - 20) + ' 40 V170 a20 20 0 0 0 40 0 V40', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 2.5 }, g);
    S('path', { d: 'M' + (x - 12) + ' 50 V168', stroke: '#fff', 'stroke-width': 2, opacity: 0.2, 'stroke-linecap': 'round' }, g);
    // compte-gouttes au-dessus du tube, gouttes qui tombent
    var cg = S('g', {}, g); S('path', { d: 'M' + (x - 6) + ' 0 H' + (x + 6) + ' V22 L' + x + ' 32 L' + (x - 6) + ' 22 Z', fill: 'rgba(233,233,234,.2)', stroke: '#e9e9ea', 'stroke-width': 1.5 }, cg);
    S('rect', { x: x - 8, y: -6, width: 16, height: 10, rx: 4, fill: '#e5484d' }, cg);
    var dr = []; [0, 0.7].forEach(function (d) { var q = S('path', { d: 'M' + x + ' 36 q-4 7 0 10 q4 -3 0 -10 z', fill: '#e9e9ea', 'class': 'amb-drop' }, cg); q.style.animationDelay = d + 's'; q.setAttribute('data-nodraw', 1); dr.push(q); });
    var ti = T(g, x, 212, '', 'tag');
    g.set = function (ion, react) { // react : réactif ajouté ou null
      while (pr.firstChild) pr.removeChild(pr.firstChild);
      ti.textContent = ion || ''; cg.style.opacity = react ? 1 : 0;
      var ok = ion && react && ION[ion][0] === react;
      // flocons : ils naissent en haut, là où tombent les gouttes, puis descendent au fond
      if (ok) for (var i = 0; i < 26; i++) {
        var c = S('circle', { cx: x - 14 + (i * 13) % 28, cy: 140 + (i * 7) % 44, r: 2.4 + (i % 3) * 0.8, fill: ION[ion][1] }, pr);
        if (!CALM) { c.style.transform = 'translateY(' + (-40 - (i % 4) * 6) + 'px)'; c.style.opacity = 0; void c.getBoundingClientRect(); c.style.transition = 'transform ' + (1.4 + (i % 5) * 0.2) + 's cubic-bezier(.4,0,.6,1) ' + (0.2 + i * 0.04) + 's, opacity .4s ' + (0.2 + i * 0.04) + 's'; c.style.transform = 'none'; c.style.opacity = 1; }
      }
      liq.setAttribute('fill', ion === 'Cu²⁺' ? 'rgba(80,150,230,.35)' : ion === 'Fe³⁺' ? 'rgba(220,170,80,.35)' : ion === 'Fe²⁺' ? 'rgba(150,200,140,.3)' : 'rgba(127,178,255,.2)');
      return ok;
    };
    return g;
  }
  var CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* collection : un petit tube par test déjà vu, avec la couleur de son précipité */
  function collection(svg) {
    var g = S('g', { 'data-keep': 1 }, svg), mini = [];
    ['Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'Cl⁻'].forEach(function (ion, i) {
      var x = 234 + i * 26, m = S('g', { opacity: 0.18 }, g); m.style.transition = 'opacity .6s';
      S('path', { d: 'M' + (x - 7) + ' 120 V170 a7 7 0 0 0 14 0 V120', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 1.5 }, m);
      S('path', { d: 'M' + (x - 6) + ' 152 V170 a6 6 0 0 0 12 0 V152 Z', fill: ION[ion][1] }, m);
      T(m, x, i % 2 ? 206 : 192, ion, 'tag'); mini.push(m);
    });
    T(g, 286, 104, 'déjà vus', 'tag');
    g.upto = function (n) { mini.forEach(function (m, i) { m.setAttribute('opacity', i <= n ? 1 : 0.18); }); };
    return g;
  }


  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var tube = function (pc, lab) { var s = G.rect(130, 20, 60, 140, { rx: 28, fill: 'none', w: 2.2 }) + G.rect(132, 70, 56, 88, { rx: 26, fill: 'blue', op: 0.2, c: 'none' }); if (pc) for (var i = 0; i < 14; i++) s += G.circle(140 + (i * 13) % 40, 150 - (i * 7) % 24, 4, { fill: pc, c: 'none', op: 0.9 }); return G.svg(320, 180, s + G.text(160, 176, lab, { size: 12, bold: true }), { label: 'Un test d’ion' }); };
      return { prep: [K.chips([{ t: 'Na⁺', c: 'blue' }, { t: 'Cl⁻', c: 'heat' }, { t: 'Cu²⁺', c: 'blue' }]), tube(null, 'eau salée : colorée ?'), tube('#9aa0a8', 'un précipité')],
        seul: [tube('#0090ff', 'précipité bleu : ?'), tube('#46a758', 'précipité vert : ?'), tube('#e9e9ea', 'ion chlorure : réactif ?'), K.chips(['Fe', '→', 'Fe³⁺', '+', { t: '? e⁻', c: 'glow' }])] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '3ac-tests-ions',
    objectif: {
      fr: 'Identifier les ions Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺ avec la soude et l\'ion Cl⁻ avec le nitrate d\'argent, par la couleur du précipité.',
      ar: 'الكشف عن الأيونات [[Cu²⁺]] و [[Fe²⁺]] و [[Fe³⁺]] و [[Zn²⁺]] بمحلول الصودا، وعن الأيون [[Cl⁻]] بمحلول نترات الفضة، بواسطة لون الراسب.'
    },

    ouverture: {
      audio: '../audio/3ac-tests-ions.mp3', cues: [2.91, 6.86],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 220', label: 'Trois flacons sans étiquette',
      hud: [['f', 'flacons'], ['i', 'indice'], ['q', 'quels ions ?']],
      draw: function (svg) {
        // la paillasse du labo : carrelage, étagère de flacons, portoir en bois ; les trois tubes sans étiquette
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {};
        keep(S('rect', { x: 0, y: 0, width: 360, height: 220, fill: '#1f2329' }, svg));
        var tl = keep(S('g', { opacity: 0.35 }, svg));
        for (var y = 0; y < 190; y += 22) S('line', { x1: 0, y1: y, x2: 360, y2: y, stroke: '#3a4048', 'stroke-width': 1 }, tl);
        for (var x = 0; x < 360; x += 22) S('line', { x1: x, y1: 0, x2: x, y2: 190, stroke: '#3a4048', 'stroke-width': 1 }, tl);
        keep(S('rect', { x: 0, y: 190, width: 360, height: 30, fill: '#3b3a37' }, svg));                                 // paillasse
        keep(S('rect', { x: 0, y: 186, width: 360, height: 5, fill: '#56544f' }, svg));
        keep(S('rect', { x: 40, y: 150, width: 280, height: 10, rx: 2, fill: '#8a6a48' }, svg));                         // portoir
        [44, 312].forEach(function (x) { keep(S('rect', { x: x, y: 150, width: 6, height: 38, fill: '#7a5a3a' }, svg)); });
        e.a = tube(svg, 80); e.b = tube(svg, 180); e.c = tube(svg, 280);
        [80, 180, 280].forEach(function (x) { var g = keep(S('g', {}, svg)); S('rect', { x: x - 14, y: 96, width: 28, height: 22, rx: 3, fill: '#efe6cf', opacity: 0.85 }, g); T(g, x, 112, '?', 'lbl').style.fill = '#141517'; });
        return e;
      },
      steps: [
        { cap: 'Trois **flacons** ont perdu leur étiquette.', hud: { f: ['3'], i: '–', q: '–' }, run: function (e) { e.a.set(null); e.b.set(null); e.c.set(null); } },
        { cap: 'On sait qu\'ils contiennent des ions **cuivre**, **fer III** et **zinc**.', hud: { f: '3', i: ['Cu²⁺, Fe³⁺, Zn²⁺'], q: '–' }, run: function (e) { e.a.set(null); e.b.set(null); e.c.set(null); } },
        { cap: 'Comment savoir lequel est lequel ? On le saura à la fin.', hud: { f: '3', i: 'Cu²⁺, Fe³⁺, Zn²⁺', q: ['?'] }, run: function (e) { e.a.set(null); e.b.set(null); e.c.set(null); } }
      ]
    },

    predire: {
      q: "Trois flacons ont perdu leur étiquette : ions cuivre, fer III et zinc. On ajoute de la soude dans chacun. Quel flacon donne un précipité bleu ?",
      ar: "ثلاث قنينات فقدت ملصقاتها: أيونات النحاس والحديد III والزنك. نضيف الصودا إلى كل منها. أي قنينة تعطي راسباً أزرق؟",
      o: ["Le flacon à ions zinc", "Le flacon à ions fer III", "Le flacon à ions cuivre"],
      a: 2,
      e: "Avec la soude, Cu²⁺ donne un précipité bleu, Fe³⁺ un précipité rouille et Zn²⁺ un précipité blanc. La couleur du précipité identifie l'ion.",
      ear: "مع الصودا: [[Cu²⁺]] راسب أزرق، و[[Fe³⁺]] راسب صدئي، و[[Zn²⁺]] راسب أبيض."
    },

    prepare: [
      ['Un ion est un atome ou un groupe d\'atomes qui porte une charge.', true, 'Positive (cation) ou négative (anion).'],
      ['Une solution ionique est toujours colorée.', false, 'Beaucoup sont incolores, comme l\'eau salée.'],
      ['Un précipité est un solide qui se forme dans une solution.', true, 'Il trouble la solution.']
    ],

    regarde: {
      vb: '0 0 360 220', label: 'Les tests',
      hud: [['i', 'ion'], ['r', 'réactif'], ['p', 'précipité']],
      draw: function (svg) { var e = {}; e.t = tube(svg, 110); e.col = collection(svg); return e; },
      steps: [
        { cap: 'On ajoute quelques gouttes de **soude** à une solution d\'ions **Cu²⁺** : précipité **bleu**.', ar: 'نضيف قطرات من محلول الصودا إلى محلول أيونات النحاس فيتكون راسب أزرق.', hud: { i: ['Cu²⁺'], r: 'soude', p: ['bleu'] }, run: function (e) { e.t.set('Cu²⁺', 'soude'); e.col.upto(0); } },
        { cap: 'Avec les ions **Fe²⁺** : précipité **vert**.', ar: 'مع أيونات الحديد II: راسب أخضر.', hud: { i: ['Fe²⁺'], r: 'soude', p: ['vert'] }, run: function (e) { e.t.set('Fe²⁺', 'soude'); e.col.upto(1); } },
        { cap: 'Avec les ions **Fe³⁺** : précipité **rouille**.', ar: 'مع أيونات الحديد III: راسب بني.', hud: { i: ['Fe³⁺'], r: 'soude', p: ['rouille'] }, run: function (e) { e.t.set('Fe³⁺', 'soude'); e.col.upto(2); } },
        { cap: 'Avec les ions **Zn²⁺** : précipité **blanc**.', ar: 'مع أيونات الزنك: راسب أبيض.', hud: { i: ['Zn²⁺'], r: 'soude', p: ['blanc'] }, run: function (e) { e.t.set('Zn²⁺', 'soude'); e.col.upto(3); } },
        { cap: 'L\'ion **chlorure Cl⁻** se repère avec le **nitrate d\'argent** : précipité blanc qui **noircit** à la lumière.', ar: 'نكشف عن أيون الكلورور بنترات الفضة: راسب أبيض يسود في الضوء.', hud: { i: ['Cl⁻'], r: ['nitrate d\'argent'], p: 'blanc, noircit' }, run: function (e) { e.t.set('Cl⁻', 'nitrate d\'argent'); e.col.upto(4); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Choisis un ion, puis un réactif. Repère les couleurs.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 220', role: 'img', 'aria-label': 'Tube à essai' }, st);
          var t = tube(svg, 180), ion = 'Cu²⁺', vu = {}, set = MV.hud(c, [['i', 'ion'], ['r', 'réactif'], ['p', 'précipité', 1]]);
          var r1 = MV.H('div', 'row', '', c), r2 = MV.H('div', 'row', '', c);
          Object.keys(ION).forEach(function (k) { var b = MV.H('button', 'btn', k, r1); b.onclick = function () { ion = k; t.set(ion, null); set('i', ion); set('r', '–'); set('p', '–'); }; });
          ['soude', 'nitrate d\'argent'].forEach(function (r) { var b = MV.H('button', 'btn', 'Ajouter ' + r, r2); b.onclick = function () { var ok = t.set(ion, r); set('r', r); set('p', ok ? ION[ion][2] : 'rien'); if (ok) vu[ion] = 1; if (Object.keys(vu).length >= 3) done(); }; });
          t.set(ion, null); set('i', ion);
          MV.H('p', 'small', 'Obtiens au moins trois précipités différents.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'Une solution donne un précipité rouille avec la soude, et un précipité blanc qui noircit avec le nitrate d\'argent.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. Le précipité rouille révèle :', o: ['Fe³⁺', 'Cu²⁺', 'Zn²⁺'], a: 0 },
            { type: 'opt', q: 'Étape 2. Le second test révèle :', o: ['Cl⁻', 'Fe²⁺'], a: 0 },
            { type: 'opt', q: 'Étape 3. La solution contient donc :', o: ['du chlorure de fer III', 'du chlorure de cuivre'], a: 0 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Précipité bleu avec la soude :', o: ['Cu²⁺', 'Fe²⁺', 'Zn²⁺'], a: 0 },
      { lvl: 'Niveau 2', q: 'Précipité vert avec la soude :', o: ['Fe²⁺', 'Fe³⁺'], a: 0 },
      { lvl: 'Niveau 3', q: 'Pour détecter l\'ion chlorure, on utilise :', o: ['le nitrate d\'argent', 'la soude'], a: 0 },
      { lvl: 'Niveau 4', q: 'Un ion Fe³⁺ a perdu combien d\'électrons par rapport à l\'atome de fer ?', a: 3 }
    ],

    bilan: {
      vb: '0 0 360 220', label: 'Les trois flacons',
      hud: [['a', 'flacon 1'], ['b', 'flacon 2'], ['c', 'flacon 3']],
      draw: function (svg) { var e = {}; e.a = tube(svg, 80); e.b = tube(svg, 180); e.c = tube(svg, 280); return e; },
      steps: [
        { cap: 'Une goutte de **soude** dans chaque flacon.', hud: { a: '?', b: '?', c: '?' }, run: function (e) { e.a.set('Cu²⁺', 'soude'); e.b.set('Fe³⁺', 'soude'); e.c.set('Zn²⁺', 'soude'); } },
        { cap: 'Bleu : **Cu²⁺**. Rouille : **Fe³⁺**. Blanc : **Zn²⁺**. Les flacons sont identifiés.', ar: 'الأزرق للنحاس، والبني للحديد III، والأبيض للزنك.', hud: { a: ['Cu²⁺'], b: ['Fe³⁺'], c: ['Zn²⁺'] }, run: function (e) { e.a.set('Cu²⁺', 'soude'); e.b.set('Fe³⁺', 'soude'); e.c.set('Zn²⁺', 'soude'); } }
      ]
    },

    retenir: [
      'Avec la <b>soude</b> : Cu²⁺ donne un précipité <b>bleu</b>, Fe²⁺ <b>vert</b>, Fe³⁺ <b>rouille</b>, Zn²⁺ <b>blanc</b>.',
      'Avec le <b>nitrate d\'argent</b> : Cl⁻ donne un précipité <b>blanc qui noircit</b> à la lumière.'
    ],
    retenirAr: 'مع محلول الصودا: النحاس II يعطي راسبا أزرق، والحديد II أخضر، والحديد III بنيا، والزنك أبيض. مع نترات الفضة: الكلورور يعطي راسبا أبيض يسود في الضوء.',
    voc: [['un ion', 'أيون'], ['un précipité', 'راسب'], ['un réactif', 'كاشف'], ['le nitrate d\'argent', 'نترات الفضة']]
  });
})();
