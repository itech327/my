/* @meta {"id":"2ac-volcans","level":"2","order":3,"theme":"Géologie","title":"Les volcans","ar":"البراكين","lead":"Près d'Azrou, des collines rondes et des pierres noires : d'anciens volcans du Moyen Atlas. Pourquoi certains coulent et d'autres explosent ?"} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;

  /* coupe d'un volcan. v = viscosité 0 (fluide) à 1 (très visqueuse) ; a = activité 0 à 1 */
  function volcan(svg) {
    var e = {};
    S('rect', { x: 0, y: 0, width: 360, height: 300, fill: '#1b2430' }, svg);
    var df = S('defs', {}, svg), sk = S('linearGradient', { id: 'vsky', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
    S('stop', { offset: 0, 'stop-color': '#0f1520' }, sk); S('stop', { offset: 1, 'stop-color': '#2a3346' }, sk);
    S('rect', { x: 0, y: 0, width: 360, height: 210, fill: 'url(#vsky)' }, svg);
    S('rect', { x: 0, y: 210, width: 360, height: 90, fill: '#4a3822' }, svg);
    [228, 246, 288].forEach(function (y, i) { S('path', { d: 'M0 ' + y + ' Q90 ' + (y - 6 + i * 3) + ' 180 ' + y + ' T360 ' + y, stroke: '#5e4a2e', 'stroke-width': 3, fill: 'none' }, svg); });   // couches du sous-sol
    e.cone = S('path', { fill: '#3a3d42' }, svg);
    S('ellipse', { cx: 180, cy: 270, rx: 84, ry: 28, fill: '#ff8a3d', opacity: 0.3, 'class': 'amb-glow' }, e.chambre = S('g', {}, svg));
    S('ellipse', { cx: 180, cy: 270, rx: 70, ry: 20, fill: '#c8452f' }, e.chambre);
    e.chem = S('g', {}, svg); var ch = S('rect', { x: 174, y: 110, width: 12, height: 160, fill: '#e2672f' }, e.chem);
    var mt = S('path', { d: 'M180 268 V112', stroke: '#ffd08a', 'stroke-width': 3, fill: 'none', 'class': 'amb-flow', opacity: 0.8 }, e.chem); mt.style.animationDirection = 'reverse';
    e.fum = S('g', {}, svg); e.fum.style.opacity = 0; [0, 1.4, 2.8].forEach(function (d, i) { var f = S('circle', { cx: 176 + i * 6, cy: 96, r: 7, fill: '#9aa0a8', opacity: 0.5, 'class': 'amb-smoke' }, e.fum); f.style.animationDelay = d + 's'; });
    e.coulee = S('path', { fill: 'none', stroke: '#ff8a3d', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    e.panache = S('g', {}, svg);
    [[180, 70, 22], [160, 45, 26], [200, 35, 28], [175, 15, 30]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: p[2], fill: '#8a8d92', opacity: 0.85 }, e.panache); });
    e.bombes = S('g', {}, svg);
    [[120, 60], [245, 50], [95, 95], [270, 85]].forEach(function (p, i) { var w = S('g', { 'class': 'amb-drift' }, e.bombes); w.style.animationDelay = i * 0.4 + 's'; S('circle', { cx: p[0], cy: p[1], r: 5, fill: '#141517', stroke: '#ff8a3d', 'stroke-width': 2 }, w); });
    [[150, 30], [210, 22], [190, 60]].forEach(function (p) { S('circle', { cx: p[0], cy: p[1], r: 2, fill: '#c9ccd1', opacity: 0.8 }, e.panache); });   // cendres
    // limites des plaques : deux plaques qui s'écartent sous le volcan
    e.plaques = S('g', {}, svg); e.plaques.style.opacity = 0;
    S('path', { d: 'M168 296 H60 M60 296 l12 -7 M60 296 l12 7 M192 296 H300 M300 296 l-12 -7 M300 296 l-12 7', stroke: 'var(--acc)', 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, e.plaques);
    S('path', { d: 'M180 212 V300', stroke: 'var(--acc)', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, e.plaques);
    T(e.plaques, 100, 288, 'plaque', 'tag'); T(e.plaques, 260, 288, 'plaque', 'tag');
    e.lch = T(svg, 180, 274, 'chambre magmatique', 'tag');
    e.lchem = T(svg, 166, 190, 'cheminée', 'tag', 'end');
    e.crat = T(svg, 180, 92, 'cratère', 'tag');
    e.set = function (v, a) {
      var h = 110 - v * 30, w = 150 - v * 60;   // fluide : cône large et plat ; visqueuse : cône raide
      e.cone.setAttribute('d', 'M' + (180 - w) + ' 210 L172 ' + h + ' L188 ' + h + ' L' + (180 + w) + ' 210 Z');
      ch.setAttribute('y', h); ch.setAttribute('height', 270 - h); mt.setAttribute('d', 'M180 268 V' + (h + 2)); e.fum.style.transform = 'translateY(' + (h - 110) + 'px)';
      e.crat.setAttribute('y', h - 8);
      // la coulée descend le flanc droit puis s'étale au sol ; on n'en montre qu'une fraction p
      var p = a * (1 - v), fx = 180 + w, sol = 340 - fx;
      var l1 = Math.hypot(fx - 188, 210 - h), tot = l1 + sol;
      e.coulee.setAttribute('d', 'M188 ' + (h + 3) + ' L' + fx + ' 207 L340 207');
      e.coulee.setAttribute('stroke-dasharray', tot.toFixed(1) + ' ' + tot.toFixed(1));
      e.coulee.setAttribute('stroke-dashoffset', (tot * (1 - p)).toFixed(1));
      e.coulee.style.opacity = p > 0.03 ? 1 : 0;
      e.panache.style.opacity = (a * v).toFixed(2);
      e.bombes.style.opacity = a * v > 0.5 ? 1 : 0;
    };
    e.set(0.2, 0);
    return e;
  }

  function type(v) { return v < 0.35 ? 'effusive' : v < 0.65 ? 'mixte' : 'explosive'; }

  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var volc = function (lab, o) { o = o || {}; var s = G.poly([[30, 160], [140, 50], [180, 50], [290, 160]], { fill: 'soft', op: 0.4, w: 2 }) + G.rect(152, 50, 16, 110, { fill: 'heat', op: 0.75, c: 'none' }) + G.rect(110, 150, 100, 20, { rx: 10, fill: 'heat', op: 0.6, c: 'none' });
        if (o.explo) s += [0, 1, 2, 3].map(function (i) { return G.circle(130 + i * 20, 30 - (i % 2) * 10, 12, { fill: 'soft', op: 0.6, c: 'none', fx: 'float' }); }).join(''); if (o.flow) s += '<path d="M168 52 Q210 80 230 120" fill="none" stroke="var(--heat)" stroke-width="7" stroke-opacity=".8"/>'; return G.svg(320, 180, s + G.text(240, 30, lab, { size: 12, bold: true }), { label: 'Un volcan' }); };
      return { prep: [G.svg(320, 150, P.beaker(0.5, { body: 1, x: 40, w: 90, c: 'glow', lab: 'miel' }) + P.beaker(0.5, { body: 1, x: 190, w: 90, lab: 'eau' }), { label: 'Miel et eau' }).replace('viewBox="0 0 320 150"', 'viewBox="0 0 320 196"'), G.svg(320, 180, G.rect(130, 40, 60, 130, { rx: 14, fill: 'blue', op: 0.25, w: 2 }) + [0, 1, 2, 3, 4].map(function (i) { return G.circle(150 + (i * 9) % 22, 150 - i * 20, 4, { c: 'ink', w: 1.2, fx: 'float' }); }).join(''), { label: 'Une boisson gazeuse' }), volc('tous actifs au Maroc ?')],
        seul: [volc('conduit : ?'), volc('lave fluide : éruption ?', { flow: 1 }), P.thermo(700, { lo: 0, hi: 1200, step: 300, lab: '1 150 → 700 °C' }), volc('lave visqueuse : danger ?', { explo: 1 })] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '2ac-volcans',
    objectif: {
      fr: 'Décrire un volcan, et relier le type d\'éruption, effusive ou explosive, à la viscosité de la lave et à ses gaz.',
      ar: 'وصف البركان، وربط نوع الثوران، انسيابي أو انفجاري، بلزوجة اللابة وغازاتها.'
    },

    prerequis: {
      fr: 'La surface de la Terre est formée de plaques ; sous la croûte, les roches sont très chaudes.',
      ar: 'سطح الأرض مكون من صفائح، وتحت القشرة تكون الصخور شديدة الحرارة.'
    },

    ouverture: {
      audio: '../audio/2ac-volcans.mp3', cues: [5.93, 9.76, 14.68],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 300', label: 'Des volcans dans le Moyen Atlas',
      hud: [['l', 'lieu'], ['r', 'roche'], ['a', 'activité']],
      draw: function (svg) {
        var e = {};
        // paysage du Moyen Atlas au soir : ciel, crêtes lointaines, deux cônes à cratère, cèdres, coulée figée
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var df = S('defs', {}, svg);
        var sky = S('linearGradient', { id: 'vsky', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
        S('stop', { offset: 0, 'stop-color': '#1b2436' }, sky); S('stop', { offset: 1, 'stop-color': '#6b4f44' }, sky);
        var cone = S('linearGradient', { id: 'vcone', x1: 0, y1: 0, x2: 1, y2: 0 }, df);
        S('stop', { offset: 0, 'stop-color': '#6a4b3c' }, cone); S('stop', { offset: 0.55, 'stop-color': '#4a342b' }, cone); S('stop', { offset: 1, 'stop-color': '#2e221d' }, cone);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 210, fill: 'url(#vsky)' }, svg));
        keep(S('path', { d: 'M0 175 L40 150 L85 165 L130 140 L180 160 L230 138 L280 158 L320 145 L360 160 L360 210 L0 210 Z', fill: '#3a3f4f', opacity: 0.7 }, svg));
        keep(S('rect', { x: 0, y: 200, width: 360, height: 100, fill: '#55602f' }, svg));
        keep(S('path', { d: 'M0 214 Q90 206 180 216 T360 212 L360 300 L0 300 Z', fill: '#4b552a' }, svg));
        e.c1 = S('path', { d: 'M28 204 Q62 176 76 150 L104 150 Q118 176 152 204 Z', fill: 'url(#vcone)' }, svg);
        S('ellipse', { cx: 90, cy: 151, rx: 14, ry: 3.5, fill: '#1f1714' }, e.c1);
        e.c2 = S('path', { d: 'M170 206 Q214 168 228 124 L256 124 Q270 168 314 206 Z', fill: 'url(#vcone)' }, svg);
        S('ellipse', { cx: 242, cy: 125, rx: 15, ry: 4, fill: '#1f1714' }, e.c2);
        [[22, 212], [158, 214], [330, 210], [345, 222]].forEach(function (p) {   // cèdres
          var g = keep(S('g', {}, svg));
          S('rect', { x: p[0] - 1.5, y: p[1] - 4, width: 3, height: 8, fill: '#2a1f17' }, g);
          S('path', { d: 'M' + (p[0] - 10) + ' ' + (p[1] - 3) + ' L' + p[0] + ' ' + (p[1] - 26) + ' L' + (p[0] + 10) + ' ' + (p[1] - 3) + ' Z', fill: '#25402c' }, g);
        });
        e.roche = S('g', {}, svg);
        S('path', { d: 'M232 206 Q250 232 296 240 Q330 246 352 262', stroke: '#26211f', 'stroke-width': 9, fill: 'none', 'stroke-linecap': 'round' }, e.roche);
        [[60, 250], [120, 262], [200, 255], [280, 248], [320, 266]].forEach(function (p) {
          S('ellipse', { cx: p[0], cy: p[1], rx: 14, ry: 8, fill: '#1c1d20' }, e.roche);
          [[-5, -2], [3, 1], [6, -3]].forEach(function (h) { S('circle', { cx: p[0] + h[0], cy: p[1] + h[1], r: 1.4, fill: '#3a3b40' }, e.roche); });   // pierres poreuses
        });
        T(svg, 180, 290, 'Azrou, Moyen Atlas', 'tag');
        e.q = T(svg, 180, 50, 'coulée ou explosion ?', 'lbl big acc');
        return e;
      },
      steps: [
        { cap: 'Près d\'**Azrou**, dans le Moyen Atlas, on voit des collines rondes avec un creux au sommet.', on: ['c1', 'c2'], hud: { l: ['Moyen Atlas'], r: '–', a: '–' } },
        { cap: 'Autour, des **pierres noires** et légères, pleines de petits trous.', on: ['c1', 'c2', 'roche'], hud: { l: 'Moyen Atlas', r: ['noire'], a: '–' } },
        { cap: 'Ce sont d\'anciens **volcans**, éteints aujourd\'hui. Les pierres sont de la lave refroidie.', on: ['c1', 'c2', 'roche'], hud: { l: 'Moyen Atlas', r: ['lave figée'], a: ['éteints'] } },
        { cap: 'Certains volcans laissent **couler** leur lave, d\'autres **explosent**. Pourquoi ?', on: ['c1', 'c2', 'roche', 'q'], hud: { l: 'Moyen Atlas', r: 'lave figée', a: ['?'] } }
      ]
    },

    predire: {
      q: 'Une lave est très épaisse, comme du miel froid, et pleine de gaz. Quel type d\'éruption attends-tu ?',
      ar: 'لابة كثيفة جدا مثل العسل البارد ومليئة بالغازات. ما نوع الثوران الذي تتوقعه؟',
      o: ['Une lave qui coule calmement sur des kilomètres', 'Une explosion avec des cendres et des blocs projetés', 'Aucune éruption'],
      a: 1,
      e: 'Dans une lave visqueuse, les gaz restent piégés. La pression monte, puis tout est projeté d\'un coup : l\'éruption est explosive.',
      ear: 'في اللابة اللزجة تبقى الغازات محبوسة فيرتفع الضغط ثم تنفجر دفعة واحدة، فيكون الثوران انفجاريا.'
    },

    prepare: [
      ['Le miel froid coule plus lentement que l\'eau.', true, 'On dit qu\'il est plus visqueux.'],
      ['Une bouteille de boisson gazeuse secouée peut jaillir à l\'ouverture.', true, 'Les gaz s\'échappent brutalement : c\'est la même idée dans un volcan explosif.'],
      ['Tous les volcans du Maroc sont en activité.', false, 'Les volcans du Moyen Atlas et du Siroua sont éteints.']
    ],

    regarde: {
      vb: '0 0 360 300', label: 'Coupe d\'un volcan',
      hud: [['p', 'partie'], ['l', 'lave'], ['t', 'éruption']],
      draw: function (svg) { var e = volcan(svg); return { chambre: e.chambre, lch: e.lch, chem: e.chem, lchem: e.lchem, crat: e.crat, fum: e.fum, plaques: e.plaques, ctl: e }; },
      steps: [
        { cap: 'En profondeur, des roches fondent : c\'est le **magma**. Il s\'accumule dans une **chambre magmatique**.', ar: 'في العمق تنصهر الصخور فتتكون الصهارة وتتجمع في الخزان الصهاري.', on: ['chambre', 'lch'], hud: { p: ['chambre'], l: 'magma', t: '–' }, run: function (e) { e.ctl.set(0.2, 0); } },
        { cap: 'Le magma monte par la **cheminée** et sort par le **cratère**.', ar: 'تصعد الصهارة عبر المدخنة وتخرج من الفوهة.', on: ['chambre', 'chem', 'lchem', 'crat'], hud: { p: ['cheminée', 'cratère'], l: 'magma', t: '–' }, run: function (e) { e.ctl.set(0.2, 0.3); } },
        { cap: 'En surface, le magma qui a perdu une partie de ses gaz s\'appelle la **lave**.', ar: 'عندما تصل الصهارة إلى السطح وتفقد جزءا من غازاتها تسمى اللابة.', on: ['chem', 'crat', 'fum'], hud: { p: 'cratère', l: ['lave'], t: '–' }, run: function (e) { e.ctl.set(0.2, 0.6); } },
        { cap: 'Lave **fluide**, gaz qui s\'échappent facilement : elle coule en longues **coulées**. Éruption **effusive**.', ar: 'لابة مائعة وغازات تخرج بسهولة: تسيل في شكل سيول طويلة. ثوران انسيابي.', on: ['chem', 'crat', 'fum'], hud: { p: 'coulée', l: ['fluide'], t: ['effusive'] }, run: function (e) { e.ctl.set(0.1, 1); } },
        { cap: 'Lave **visqueuse**, gaz piégés : la pression monte puis tout explose. **Cendres** et **bombes** volcaniques. Éruption **explosive**.', ar: 'لابة لزجة وغازات محبوسة: يرتفع الضغط ثم يحدث انفجار مع رماد وقذائف. ثوران انفجاري.', on: ['chem', 'crat'], hud: { p: 'panache', l: ['visqueuse'], t: ['explosive'] }, run: function (e) { e.ctl.set(0.95, 1); } },
        { cap: 'Les volcans se trouvent surtout aux **limites des plaques** : là où elles s\'écartent et là où l\'une plonge sous l\'autre.', ar: 'توجد البراكين غالبا عند حدود الصفائح، حيث تتباعد أو حيث تنغرز إحداها تحت الأخرى.', on: ['chambre', 'chem', 'plaques'], hud: { p: 'limites', l: '–', t: '–' }, run: function (e) { e.ctl.set(0.5, 0.5); } }
      ]
    },

    faisons: [
      { title: 'Explore', intro: 'Change la viscosité de la lave et observe l\'éruption.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 300', role: 'img', 'aria-label': 'Volcan dont l\'éruption dépend de la viscosité' }, st);
          var e = volcan(svg);
          var set = MV.hud(c, [['v', 'viscosité'], ['g', 'gaz', 1], ['t', 'éruption', 1]]), vu = {};
          MV.slider(c, { label: 'viscosité de la lave', min: 0, max: 10, value: 1, fmt: function (v) { return v + ' / 10'; } }, function (v) {
            var x = v / 10, t = type(x); e.set(x, 1); vu[t] = 1;
            set('v', v); set('g', x < 0.35 ? 'libres' : x < 0.65 ? 'en partie' : 'piégés'); set('t', t);
            if (vu.effusive && vu.explosive) done();
          });
          c.querySelector('input[type=range]').dispatchEvent(new Event('input'));
          MV.H('p', 'small', 'Viscosité de 0 à 10. Essaie une lave fluide, puis une lave très visqueuse. Remarque aussi la forme du cône : large et plat, ou raide. Schéma simplifié.', c);
        } },
      { title: 'Résolvons ensemble', intro: 'Une coulée de lave et le vocabulaire du volcan.',
        build: function (c, MV, done) {
          MV.guide(c, [
            { q: 'Étape 1. Une coulée de lave fluide avance de 3 km par heure. Quelle distance parcourt-elle en 4 heures ?', a: 12, unit: 'km', hint: '3 × 4.' },
            { type: 'opt', q: 'Étape 2. Le magma qui arrive en surface s\'appelle :', o: ['la cendre', 'la lave', 'la chambre magmatique'], a: 1, e: 'Magma en profondeur, lave en surface.' },
            { type: 'opt', q: 'Étape 3. Une lave très visqueuse et riche en gaz donne une éruption :', o: ['effusive, avec de longues coulées', 'explosive, avec des cendres et des bombes'], a: 1, e: 'Les gaz piégés s\'échappent brutalement.' }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Le conduit par lequel monte le magma s\'appelle :', o: ['la cheminée', 'la coulée', 'la cendre'], a: 0, e: 'Il relie la chambre magmatique au cratère.' },
      { lvl: 'Niveau 2', q: 'Une lave fluide donne une éruption :', o: ['effusive', 'explosive'], a: 0, e: 'Les gaz s\'échappent facilement, la lave coule.' },
      { lvl: 'Niveau 3', q: 'Une lave sort à 1 150 °C et se solidifie vers 700 °C. De combien de degrés a-t-elle refroidi ?', a: 450, unit: '°C', hint: '1 150 − 700.' },
      { lvl: 'Niveau 4', q: 'Pourquoi une lave visqueuse rend-elle l\'éruption dangereuse ?', o: ['Elle coule plus vite que l\'eau.', 'Ses gaz restent piégés puis s\'échappent d\'un coup.', 'Elle ne contient aucun gaz.'], a: 1, e: 'La pression des gaz monte jusqu\'à l\'explosion.' }
    ],

    bilan: {
      vb: '0 0 360 300', label: 'Deux types d\'éruption',
      hud: [['l', 'lave'], ['g', 'gaz'], ['t', 'éruption']],
      draw: function (svg) { var e = volcan(svg); return { chambre: e.chambre, chem: e.chem, crat: e.crat, ctl: e }; },
      steps: [
        { cap: 'Le **magma** monte de la chambre par la cheminée.', on: ['chambre', 'chem'], hud: { l: 'magma', g: 'dissous', t: '–' }, run: function (e) { e.ctl.set(0.5, 0); } },
        { cap: 'Lave **fluide** : les gaz s\'échappent, la lave coule. Éruption **effusive**.', on: ['chambre', 'chem', 'crat'], hud: { l: ['fluide'], g: 's\'échappent', t: ['effusive'] }, run: function (e) { e.ctl.set(0.1, 1); } },
        { cap: 'Lave **visqueuse** : les gaz sont piégés et tout explose. Éruption **explosive**.', ar: 'اللابة المائعة تعطي ثورانا انسيابيا، واللابة اللزجة تعطي ثورانا انفجاريا.', on: ['chambre', 'chem', 'crat'], hud: { l: ['visqueuse'], g: 'piégés', t: ['explosive'] }, run: function (e) { e.ctl.set(0.95, 1); } }
      ]
    },

    retenir: [
      'Un <b>volcan</b> est formé d\'une <b>chambre magmatique</b>, d\'une <b>cheminée</b> et d\'un <b>cratère</b>. Le <b>magma</b> qui sort en surface s\'appelle la <b>lave</b>.',
      'Une lave <b>fluide</b> laisse échapper ses gaz et coule : éruption <b>effusive</b>. Une lave <b>visqueuse</b> piège ses gaz et explose : éruption <b>explosive</b>. Les volcans se trouvent surtout aux <b>limites des plaques</b>.'
    ],
    retenirAr: 'يتكون البركان من خزان صهاري ومدخنة وفوهة، والصهارة التي تخرج إلى السطح تسمى اللابة. اللابة المائعة تعطي ثورانا انسيابيا، واللابة اللزجة الغنية بالغازات تعطي ثورانا انفجاريا. توجد البراكين غالبا عند حدود الصفائح.',
    voc: [['un volcan', 'بركان'], ['le magma', 'الصهارة'], ['la lave', 'اللابة'], ['la cheminée', 'المدخنة'], ['le cratère', 'الفوهة'], ['une éruption effusive', 'ثوران انسيابي'], ['une éruption explosive', 'ثوران انفجاري'], ['visqueux', 'لزج']]
  });
})();
