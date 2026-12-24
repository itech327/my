/* @meta {"id":"1ac-separation","level":"1","order":6,"theme":"Matière et environnement","title":"Dissoudre et récupérer : séparer un mélange","ar":"فصل مكونات خليط","lead":"Dans les salines de la côte atlantique, on récupère le sel de l'eau de mer. Le sel dissous traverse le filtre : comment le retrouver ?"} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T, SOL = 36; // g de sel dans 100 mL d'eau, environ, à 20 °C

  /* bécher de 100 mL d'eau, sel ajouté, dépôt si saturation, évaporation */
  function becher(svg, X) {
    var g = S('g', { 'data-keep': 1 }, svg);
    var eau = S('rect', { x: X + 4, y: 70, width: 92, height: 106, fill: 'rgba(127,178,255,.35)' }, g);
    var grains = S('g', {}, g), dep = S('rect', { x: X + 4, y: 176, width: 92, height: 0, fill: '#f2f2f2' }, g), cris = S('g', {}, g);
    S('path', { d: 'M' + X + ' 50 V172 Q' + X + ' 180 ' + (X + 8) + ' 180 H' + (X + 92) + ' Q' + (X + 100) + ' 180 ' + (X + 100) + ' 172 V50', fill: 'none', stroke: '#e9e9ea', 'stroke-width': 3 }, g);
    S('path', { d: 'M' + (X + 10) + ' 60 V168', stroke: '#ffffff', 'stroke-width': 2, opacity: 0.25, 'stroke-linecap': 'round' }, g);
    [90, 110, 130, 150].forEach(function (y) { S('path', { d: 'M' + (X + 82) + ' ' + y + ' H' + (X + 96), stroke: '#e9e9ea', 'stroke-width': 1, opacity: 0.5 }, g); });
    // cuillère et grains qui tombent puis disparaissent dans l'eau
    var cu = S('g', {}, g); S('path', { d: 'M' + (X + 150) + ' 14 L' + (X + 92) + ' 40', stroke: '#cfd3d8', 'stroke-width': 4, 'stroke-linecap': 'round' }, cu);
    S('ellipse', { cx: X + 84, cy: 42, rx: 14, ry: 6, fill: '#cfd3d8', transform: 'rotate(-20 ' + (X + 84) + ' 42)' }, cu);
    var chute = []; for (var i = 0; i < 8; i++) { var c = S('rect', { x: X + 70 + (i * 7) % 20, y: 46, width: 3, height: 3, fill: '#ffffff', opacity: 0 }, g); chute.push(c); }
    // chauffage pour l'évaporation : flamme et vapeur
    var feu = S('g', { opacity: 0 }, g); feu.style.transition = 'opacity .6s';
    var fl = S('g', { 'class': 'amb-flick' }, feu); S('path', { d: 'M' + (X + 50) + ' 206 q-10 -12 0 -24 q10 12 0 24', fill: '#4c7bf2' }, fl);
    var vap = []; for (i = 0; i < 3; i++) { var v = S('circle', { cx: X + 30 + i * 20, cy: 60, r: 5, fill: '#e9e9ea', opacity: 0.5, 'class': 'amb-smoke' }, feu); v.style.animationDelay = i * 1.2 + 's'; vap.push(v); }
    eau.style.transition = dep.style.transition = 'all 1s';
    g.pour = function () {
      if (CALM) return;
      chute.forEach(function (c, i) {
        c.style.transition = 'none'; c.style.transform = 'none'; c.setAttribute('opacity', 1); void c.getBoundingClientRect();
        c.style.transition = 'transform 1s cubic-bezier(.4,0,1,1) ' + i * 0.08 + 's, opacity .5s ' + (0.8 + i * 0.08) + 's';
        c.style.transform = 'translateY(' + (60 + (i * 11) % 40) + 'px)'; c.setAttribute('opacity', 0);
      });
    };
    g.set = function (m, ev) { // m grammes de sel ajoutés ; ev fraction d'eau évaporée (0 à 1)
      while (grains.firstChild) grains.removeChild(grains.firstChild);
      while (cris.firstChild) cris.removeChild(cris.firstChild);
      var h = 106 * (1 - (ev || 0)), cap = SOL * (1 - (ev || 0)), trop = Math.max(0, m - cap);
      eau.setAttribute('y', 176 - h); eau.setAttribute('height', h);
      var d = Math.min(30, trop * 0.6); dep.setAttribute('y', 176 - d); dep.setAttribute('height', d > 0 ? Math.min(d, 4) : 0);
      for (var i = 0; i < Math.min(30, m - trop) / 1.5; i++) { var w = S('g', { 'class': 'amb-drift' }, grains); w.style.animationDelay = (i % 6) * 0.5 + 's'; S('circle', { cx: X + 12 + (i * 37) % 76, cy: 176 - h * ((i * 53 % 90) / 100), r: 1.6, fill: 'rgba(255,255,255,.55)' }, w); }
      // dépôt en petits cristaux cubiques
      for (i = 0; i < Math.min(18, Math.round(trop * 1.3)); i++) { var cx = X + 8 + (i * 29) % 80, cy = 170 - (i % 3) * 6; S('rect', { x: cx, y: cy, width: 7, height: 7, fill: '#f8f8f8', stroke: '#c9ced6', 'stroke-width': 0.8, transform: 'rotate(' + (i * 23 % 40 - 20) + ' ' + (cx + 3) + ' ' + (cy + 3) + ')' }, cris); }
      feu.setAttribute('opacity', ev ? 1 : 0);
      vap.forEach(function (v) { v.setAttribute('cy', 176 - h - 8); });
    };
    return g;
  }
  var CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* étiquettes solvant / soluté */
  function noms(svg, X) {
    var g = S('g', {}, svg);
    S('path', { d: 'M' + (X + 100) + ' 140 H' + (X + 130), stroke: '#7fb2ff', 'stroke-width': 1.5 }, g); T(g, X + 134, 144, 'eau : solvant', 'tag', 'start');
    S('path', { d: 'M' + (X + 72) + ' 110 L' + (X + 130) + ' 104', stroke: '#e9e9ea', 'stroke-width': 1.5 }, g); T(g, X + 134, 108, 'sel : soluté', 'tag', 'start');
    return g;
  }
  /* jauge de solubilité : 36 g au plus pour 100 mL */
  function jauge(svg) {
    var g = S('g', {}, svg);
    S('rect', { x: 300, y: 50, width: 22, height: 130, rx: 6, fill: 'none', stroke: '#9aa0a8', 'stroke-width': 1.5 }, g);
    var f = S('rect', { x: 302, y: 180, width: 18, height: 0, rx: 4, fill: 'var(--acc)' }, g); f.style.transition = 'all 1.4s cubic-bezier(.2,0,0,1)';
    S('path', { d: 'M294 76 H328', stroke: '#ff5c5c', 'stroke-width': 2 }, g); T(g, 290, 80, '36 g', 'tag', 'end');
    T(g, 311, 198, 'au plus', 'tag');
    g.go = function () { f.style.transition = 'none'; f.setAttribute('y', 180); f.setAttribute('height', 0); void f.getBoundingClientRect(); f.style.transition = 'all 1.4s cubic-bezier(.2,0,0,1)'; f.setAttribute('y', 78); f.setAttribute('height', 102); };
    return g;
  }


  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return ({
      prep: [P.beaker(0.6, { c: 'heat', lab: 'thé sucré' }), P.beaker(0.6, { grains: 18, lab: 'trop de sel ?' }), G.svg(320, 196, P.beaker(0.15, { body: 1, grains: 14, lab: 'l’eau s’évapore' }) + [0, 1, 2].map(function (i) { return G.arc(140 + i * 20, 28, 8, 0, 180, { open: 1, c: 'soft', w: 2, fx: 'float' }); }).join(''), { label: 'Évaporation' })],
      seul: [P.beaker(0.6, { lab: 'eau sucrée' }), G.svg(320, 196, P.beaker(0.2, { body: 1, lab: '?' }) + G.rect(120, 176, 80, 10, { fill: 'heat', op: 0.7, c: 'none' }), { label: 'Chauffer une solution' }), P.beaker(0.6, { grains: 16, lab: '?' }), K.bars([[4, 1, '1 L : 35 g'], [4, 4, '4 L : ?', 'heat']])]
    }); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '1ac-separation',
    objectif: {
      fr: 'Comprendre la dissolution, la solubilité et la saturation, et récupérer un solide dissous par évaporation.',
      ar: 'فهم الذوبان والذوبانية والإشباع، واسترجاع جسم صلب ذائب بالتبخير.'
    },

    ouverture: {
      audio: '../audio/1ac-separation.mp3', cues: [3.02, 7.2],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 210', label: 'Le sel de la mer',
      hud: [['m', 'eau de mer'], ['f', 'après filtre'], ['q', 'le sel ?']],
      draw: function (svg) {
        // les marais salants près de la mer : bassins blancs, petits tas de sel, la mer au fond ; un bécher d'eau de mer
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {}, df = S('defs', {}, svg), sk = S('linearGradient', { id: 'ssky', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
        S('stop', { offset: 0, 'stop-color': '#2b4a66' }, sk); S('stop', { offset: 1, 'stop-color': '#9ab8c8' }, sk);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 210, fill: 'url(#ssky)' }, svg));
        keep(S('rect', { x: 0, y: 70, width: 360, height: 24, fill: '#2f6a8a' }, svg));                                  // la mer
        keep(S('circle', { cx: 300, cy: 34, r: 14, fill: '#fff2c4', opacity: 0.85, 'class': 'amb-glow' }, svg));
        keep(S('rect', { x: 0, y: 94, width: 360, height: 116, fill: '#b8a88a' }, svg));
        [[10, 104, 100, 36], [250, 104, 100, 36], [10, 150, 100, 50], [250, 150, 100, 50]].forEach(function (r) { keep(S('rect', { x: r[0], y: r[1], width: r[2], height: r[3], fill: '#d8e2e6', stroke: '#9a8a6a', 'stroke-width': 2 }, svg)); });   // bassins
        [[40, 140], [70, 186], [300, 140], [330, 190]].forEach(function (p) { keep(S('path', { d: 'M' + (p[0] - 12) + ' ' + p[1] + ' L' + p[0] + ' ' + (p[1] - 14) + ' L' + (p[0] + 12) + ' ' + p[1] + ' Z', fill: '#ffffff' }, svg)); });   // tas de sel
        e.b = becher(svg, 130);
        return e;
      },
      steps: [
        { cap: 'L\'eau de mer est **limpide**, et pourtant elle est salée.', hud: { m: ['limpide, salée'], f: '–', q: '–' }, run: function (e) { e.b.set(4); } },
        { cap: 'On la **filtre** : elle reste salée. Le sel passe à travers le filtre.', hud: { m: 'limpide, salée', f: ['toujours salée'], q: '–' }, run: function (e) { e.b.set(4); } },
        { cap: 'Comment les salines **récupèrent** le sel ? On le saura à la fin.', hud: { m: 'limpide, salée', f: 'toujours salée', q: ['?'] }, run: function (e) { e.b.set(4); } }
      ]
    },

    predire: {
      q: "L'eau de mer est limpide mais salée, et le sel traverse le filtre. Comment les salines récupèrent-elles le sel ?",
      ar: "ماء البحر رائق لكنه مالح، والملح يعبر المرشح. كيف تستخرج الملاحات الملح؟",
      o: ["En filtrant l'eau plusieurs fois", "En laissant l'eau s'évaporer au Soleil", "En congelant l'eau"],
      a: 1,
      e: "Le sel est dissous : il traverse le filtre. Dans les salines, le Soleil fait évaporer l'eau et le sel reste. On récupère donc le soluté par évaporation.",
      ear: "الملح منحلّ فيعبر المرشح. في الملاحات تبخّر الشمس الماء فيبقى الملح."
    },

    prepare: [
      ['Le sucre disparaît dans le thé chaud.', true, 'Il se dissout : il est toujours là, mais invisible.'],
      ['On peut dissoudre une quantité illimitée de sel dans un verre d\'eau.', false, 'Au-delà d\'une certaine masse, le sel ne se dissout plus.'],
      ['Quand l\'eau s\'évapore, le sel dissous reste.', true, 'C\'est le principe des salines.']
    ],

    regarde: {
      vb: '0 0 360 210', label: 'Dissoudre, saturer, évaporer',
      hud: [['s', 'sel ajouté'], ['e', 'état'], ['m', 'mot clé']],
      draw: function (svg) { var e = {}; e.b = becher(svg, 100); e.noms = noms(svg, 100); e.jauge = jauge(svg); return e; },
      steps: [
        { cap: 'On verse 10 g de sel dans 100 mL d\'eau : il **se dissout**. On obtient une **solution**.', ar: 'نضيف 10 g من الملح إلى 100 mL من الماء فيذوب، ونحصل على محلول.', hud: { s: ['10 g'], e: 'tout dissous', m: ['dissolution'] }, run: function (e) { e.b.set(0); e.b.pour(); setTimeout(function () { e.b.set(10); }, CALM ? 0 : 1300); } },
        { cap: 'L\'eau est le **solvant**, le sel est le **soluté**.', ar: 'الماء هو المذيب، والملح هو المذاب.', on: ['noms'], hud: { s: '10 g', e: 'solution', m: ['solvant, soluté'] }, run: function (e) { e.b.set(10); } },
        { cap: 'À 36 g environ, plus rien ne se dissout : la solution est **saturée**, un dépôt apparaît.', ar: 'عند حوالي 36 g لا يذوب المزيد: المحلول مشبع ويظهر راسب.', hud: { s: ['45 g'], e: ['dépôt au fond'], m: ['saturée'] }, run: function (e) { e.b.pour(); e.b.set(45); } },
        { cap: 'La masse maximale qu\'on peut dissoudre est la **solubilité** : environ 36 g pour 100 mL à 20 °C.', ar: 'أكبر كتلة يمكن إذابتها هي الذوبانية: حوالي 36 g في 100 mL عند 20 °C.', on: ['jauge'], hud: { s: '45 g', e: 'saturée', m: ['solubilité'] }, run: function (e) { e.b.set(45); e.jauge.go(); } },
        { cap: 'On **évapore** l\'eau : le sel réapparaît, en cristaux. C\'est l\'**évaporation**.', ar: 'نبخر الماء فيظهر الملح من جديد على شكل بلورات: هذا هو التبخير.', hud: { s: '10 g', e: ['cristaux'], m: ['évaporation'] }, run: function (e) { e.b.set(10, 0.6); setTimeout(function () { e.b.set(10, 0.95); }, 1000); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Ajoute du sel dans 100 mL d\'eau. À partir de quelle masse la solution est-elle saturée ?',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 210', role: 'img', 'aria-label': 'Bécher de sel' }, st);
          var b = becher(svg, 130), set = MV.hud(c, [['m', 'sel ajouté'], ['d', 'dissous'], ['e', 'état', 1]]);
          MV.slider(c, { label: 'sel (g)', min: 0, max: 50, value: 0, step: 2 }, function (m) { b.set(m); set('m', m + ' g'); set('d', Math.min(m, SOL) + ' g'); set('e', m > SOL ? 'saturée, dépôt' : 'non saturée'); if (m > SOL) done(); });
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
        } },
      { title: 'Résolvons ensemble', intro: 'On dissout du sel dans 200 mL d\'eau, à 20 °C.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { q: 'Étape 1. Deux fois plus d\'eau : on peut dissoudre au plus ? g', a: 72 },
            { type: 'opt', q: 'Étape 2. On ajoute 80 g de sel. La solution est :', o: ['saturée', 'tout se dissout'], a: 0 },
            { q: 'Étape 3. Masse du dépôt (g) ?', a: 8 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Dans l\'eau sucrée, le sucre est :', o: ['le soluté', 'le solvant'], a: 0 },
      { lvl: 'Niveau 2', q: 'Pour récupérer le sel dissous, on utilise :', o: ['l\'évaporation', 'la filtration', 'la décantation'], a: 0 },
      { lvl: 'Niveau 3', q: 'Une solution qui ne peut plus dissoudre de soluté est :', o: ['saturée', 'diluée'], a: 0 },
      { lvl: 'Niveau 4', q: '1 L d\'eau de mer contient environ 35 g de sel. Combien de grammes dans 4 L ?', a: 140, unit: 'g' }
    ],

    bilan: {
      vb: '0 0 360 210', label: 'Les salines',
      hud: [['e', 'étape'], ['p', 'phénomène'], ['r', 'résultat']],
      draw: function (svg) { var e = {}; e.b = becher(svg, 100); e.noms = noms(svg, 100); e.jauge = jauge(svg); return e; },
      steps: [
        { cap: 'Le sel est **dissous** : le filtre ne peut pas le retenir.', hud: { e: ['filtrer'], p: 'dissolution', r: ['échec'] }, run: function (e) { e.b.set(10); } },
        { cap: 'Dans les bassins, le soleil et le vent **évaporent** l\'eau : le sel se dépose.', ar: 'في الملاحات تبخر الشمس والرياح الماء فيترسب الملح.', hud: { e: ['évaporer'], p: ['évaporation'], r: ['sel récupéré'] }, run: function (e) { e.b.set(10, 0.95); } }
      ]
    },

    retenir: [
      'Un solide qui se <b>dissout</b> dans un liquide forme une <b>solution</b> : le liquide est le <b>solvant</b>, le solide le <b>soluté</b>. Au-delà de la <b>solubilité</b>, la solution est <b>saturée</b>.',
      'Un soluté traverse le filtre. On le récupère par <b>évaporation</b> du solvant.'
    ],
    retenirAr: 'عندما يذوب جسم صلب في سائل نحصل على محلول: السائل مذيب والصلب مذاب. فوق الذوبانية يصبح المحلول مشبعا. نسترجع المذاب بتبخير المذيب.',
    voc: [['la dissolution', 'الذوبان'], ['le solvant', 'المذيب'], ['le soluté', 'المذاب'], ['saturée', 'مشبع'], ['l\'évaporation', 'التبخير']]
  });
})();
