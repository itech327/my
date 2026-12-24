/* @meta {"id":"3ac-reactions-air","level":"3","order":3,"theme":"Les matériaux","title":"Réactions de quelques matériaux avec l'air","ar":"تفاعل بعض المواد مع الهواء","lead":"Les balcons en fer d'une ville au bord de la mer rouillent vite, les fenêtres en aluminium non : l'air n'attaque pas tous les métaux de la même façon."} */
(function () {
  'use strict';
  var S = MV.S, T = MV.T;

  /* trois tubes avec un clou : air sec / eau sans air / eau + air */
  function tubes(svg) {
    var g = S('g', { 'data-keep': 1 }, svg), clous = [], rou = [];
    g.style.transition = 'opacity .6s';
    [['air sec', false, false], ['eau bouillie + huile', true, false], ['eau + air', true, true]].forEach(function (t, i) {
      var x = 60 + i * 120;
      if (t[1]) S('rect', { x: x - 20, y: 100, width: 40, height: 88, rx: 16, fill: 'rgba(76,155,242,.35)' }, g);
      if (i === 1) S('rect', { x: x - 20, y: 90, width: 40, height: 12, fill: '#e9c46a', opacity: 0.9 }, g);
      if (i === 0) for (var k = 0; k < 6; k++) S('circle', { cx: x - 12 + k * 5, cy: 180 - (k % 2) * 4, r: 3, fill: '#e9e9ea' }, g);   // grains desséchants
      if (i === 2) [0, 0.9, 1.8].forEach(function (d, j) { var bb = S('circle', { cx: x - 10 + j * 10, cy: 180, r: 2.5, fill: 'none', stroke: '#cfe3f0', 'stroke-width': 1, 'class': 'amb-bub' }, g); bb.style.animationDelay = d + 's'; });
      // clou : tige, tête, pointe
      var c = S('path', { d: 'M' + (x - 3) + ' 72 H' + (x + 3) + ' V164 L' + x + ' 174 L' + (x - 3) + ' 164 Z', fill: '#9aa0a8', stroke: '#6b6f76', 'stroke-width': 1 }, g); c.style.transition = 'fill 1.5s'; clous.push(c);
      S('rect', { x: x - 9, y: 66, width: 18, height: 6, rx: 2, fill: '#b5bac2' }, g);
      var r = S('g', { opacity: 0 }, g); r.style.transition = 'opacity 1.8s'; rou.push(r);
      [[0, 96, 4], [-1, 120, 3.5], [1, 140, 4.5], [0, 156, 3]].forEach(function (q) { S('ellipse', { cx: x + q[0], cy: q[1], rx: q[2], ry: q[2] * 1.6, fill: '#a0522d' }, r); });
      S('rect', { x: x - 22, y: 40, width: 44, height: 150, rx: 18, fill: 'none', stroke: '#cfd3d8', 'stroke-width': 2.5 }, g);
      S('path', { d: 'M' + (x - 14) + ' 52 V176', stroke: '#fff', 'stroke-width': 2, opacity: 0.2, 'stroke-linecap': 'round' }, g);
      T(g, x, 214, t[0], 'tag');
    });
    g.set = function (r) { clous.forEach(function (c, i) { c.setAttribute('fill', r && i === 2 ? '#8a4a2a' : '#9aa0a8'); rou[i].setAttribute('opacity', r && i === 2 ? 1 : 0); }); };
    return g;
  }
  /* une plaque de métal vue en coupe : métal, couche qui se forme en surface */
  function plaque(svg, metal, couche, txt, pores) {
    var g = S('g', {}, svg);
    S('rect', { x: 40, y: 120, width: 280, height: 50, rx: 4, fill: metal }, g);
    S('path', { d: 'M52 132 H300', stroke: '#fff', 'stroke-width': 2, opacity: 0.25 }, g);
    var c = S('g', {}, g); c.style.transition = 'transform 1.6s cubic-bezier(.2,0,0,1)'; c.style.transformOrigin = '180px 120px'; c.style.transform = 'scaleY(0)';
    S('rect', { x: 40, y: pores ? 96 : 112, width: 280, height: pores ? 24 : 8, fill: couche, opacity: 0.95 }, c);
    if (pores) for (var i = 0; i < 9; i++) S('path', { d: 'M' + (60 + i * 30) + ' 96 l4 24', stroke: '#141517', 'stroke-width': 3 }, c);
    for (i = 0; i < 6; i++) { var o = S('g', { 'class': 'amb-drift' }, g); o.style.animationDelay = i * 0.5 + 's'; S('circle', { cx: 60 + i * 48, cy: 70 + (i % 2) * 12, r: 5, fill: '#e5484d' }, o); S('circle', { cx: 70 + i * 48, cy: 70 + (i % 2) * 12, r: 5, fill: '#e5484d' }, o); }
    T(g, 180, 60, 'O₂ de l\'air', 'tag'); T(g, 180, 196, txt, 'tag');
    g.go = function () { c.style.transition = 'none'; c.style.transform = 'scaleY(0)'; void c.getBoundingClientRect(); c.style.transition = 'transform 1.6s cubic-bezier(.2,0,0,1) .3s'; c.style.transform = 'none'; };
    return g;
  }


  MV.lesson({
    /* FIGS:BEGIN */ figs: (function (G, K, P) { return (function () {
      var nail = function (rust, lab) { return G.svg(320, 120, G.rect(60, 50, 200, 16, { rx: 4, fill: rust ? '#a0602a' : 'soft', op: rust ? 0.9 : 0.8, w: 1.6 }) + G.poly([[260, 50], [290, 58], [260, 66]], { fill: rust ? '#a0602a' : 'soft', w: 1.6 }) + G.rect(50, 40, 12, 36, { fill: 'soft', w: 1.6 }) + G.text(160, 100, lab, { size: 13, bold: true }), { label: 'Un clou' }); };
      return { prep: [K.pie(5, 4, { w: 320, cx: 160, cy: 70, r: 60, label: 'L’air : diazote, dioxygène, vapeur d’eau' }), nail(true, 'la rouille protège ?'), K.chips([{ t: 'fer', c: 'blue' }, { t: 'aluminium', c: 'blue' }, { t: 'cuivre', c: 'blue' }])],
        seul: [nail(true, 'en présence de ?'), nail(false, 'aluminium : couche protectrice ?'), K.chips(['2 Fe₂O₃', '→', { t: '? atomes O', c: 'glow' }]), K.chips(['2 Cu', '+', 'O₂', '→', { t: '? CuO', c: 'glow' }])] };
    })(); })(window.MVFIG.G, window.MVFIG.K, window.MVFIG.P), /* FIGS:END */
    id: '3ac-reactions-air',
    objectif: {
      fr: 'Expliquer la corrosion du fer par l\'air humide, comparer avec l\'aluminium et le cuivre, et connaître des moyens de protection.',
      ar: 'تفسير تأكسد الحديد في الهواء الرطب، ومقارنته بالألومنيوم والنحاس، ومعرفة طرق الحماية.'
    },

    ouverture: {
      audio: '../audio/3ac-reactions-air.mp3', cues: [4.24, 8.57],   // récit en darija (Sada, voix akram), écouté et validé par le propriétaire
      vb: '0 0 360 230', label: 'Balcon en fer et fenêtre en aluminium',
      hud: [['f', 'fer'], ['a', 'aluminium'], ['q', 'pourquoi ?']],
      draw: function (svg) {
        // une façade face à la mer (Essaouira) : air humide et salé, balcon en fer forgé, fenêtre en aluminium
        var keep = function (el) { el.setAttribute('data-keep', 1); return el; };
        var e = {}, df = S('defs', {}, svg), sk = S('linearGradient', { id: 'fsky', x1: 0, y1: 0, x2: 0, y2: 1 }, df);
        S('stop', { offset: 0, 'stop-color': '#2b4560' }, sk); S('stop', { offset: 1, 'stop-color': '#6a8aa0' }, sk);
        keep(S('rect', { x: 0, y: 0, width: 360, height: 230, fill: 'url(#fsky)' }, svg));
        keep(S('rect', { x: 0, y: 26, width: 360, height: 14, fill: '#2f6a8a' }, svg));                         // la mer au loin
        [40, 120, 200, 280].forEach(function (x, k) { keep(S('path', { d: 'M' + x + ' 32 q6 -3 12 0', stroke: '#cfe6f2', 'stroke-width': 1.2, fill: 'none', 'class': 'amb-glow', style: 'animation-delay:' + k * 0.4 + 's' }, svg)); });
        keep(S('path', { d: 'M300 16 q5 -5 10 0 q5 -5 10 0', stroke: '#e9e9ea', 'stroke-width': 1.6, fill: 'none' }, svg));   // goéland
        keep(S('rect', { x: 30, y: 40, width: 300, height: 190, fill: '#d9d2c3' }, svg));                         // mur blanchi à la chaux
        keep(S('rect', { x: 30, y: 40, width: 300, height: 190, fill: '#2b2e33', opacity: 0.55 }, svg));
        keep(S('rect', { x: 58, y: 60, width: 100, height: 120, rx: 50, fill: '#1e2a36' }, svg));                  // porte-fenêtre du balcon
        e.balc = S('g', {}, svg); for (var i = 0; i < 8; i++) S('rect', { x: 50 + i * 16, y: 120, width: 5, height: 70, rx: 2, fill: '#9aa0a8' }, e.balc);
        S('rect', { x: 45, y: 115, width: 130, height: 6, rx: 3, fill: '#9aa0a8' }, e.balc); S('rect', { x: 42, y: 188, width: 136, height: 8, fill: '#6b6f76' }, e.balc);
        for (i = 0; i < 7; i++) S('circle', { cx: 60 + i * 16, cy: 140, r: 4, fill: 'none', stroke: '#9aa0a8', 'stroke-width': 2 }, e.balc);   // volutes
        e.rouille = S('g', {}, svg); for (i = 0; i < 8; i++) S('rect', { x: 50 + i * 16, y: 150 + (i % 3) * 8, width: 5, height: 18, fill: '#a0522d' }, e.rouille);
        [[70, 118, 10], [120, 190, 14], [150, 118, 8], [90, 172, 7]].forEach(function (b) { S('ellipse', { cx: b[0], cy: b[1], rx: b[2], ry: 3, fill: '#8a4423', opacity: 0.85 }, e.rouille); });
        S('path', { d: 'M74 196 v14 M122 196 v22 M138 196 v10', stroke: '#8a4423', 'stroke-width': 2, opacity: 0.6 }, e.rouille);          // coulures sur le mur
        keep(S('rect', { x: 223, y: 73, width: 74, height: 84, fill: '#3c5a72' }, svg));
        keep(S('path', { d: 'M230 80 L258 80 L232 120 Z', fill: '#e9f2f8', opacity: 0.18 }, svg));                 // reflet de la vitre
        keep(S('line', { x1: 260, y1: 73, x2: 260, y2: 157, stroke: '#d8dce2', 'stroke-width': 3 }, svg));
        e.fen = S('rect', { x: 220, y: 70, width: 80, height: 90, fill: 'none', stroke: '#d8dce2', 'stroke-width': 6 }, svg);
        e.fen.setAttribute('data-keep', 1);
        return e;
      },
      steps: [
        { cap: 'Dans une ville au bord de la mer, un **balcon en fer** et une **fenêtre en aluminium**.', on: ['balc'], hud: { f: 'neuf', a: 'neuve', q: '–' } },
        { cap: 'Quelques années plus tard : le fer est **rouillé**, l\'aluminium semble intact.', on: ['balc', 'rouille'], hud: { f: ['rouillé'], a: ['intacte'], q: '–' } },
        { cap: 'Pourquoi cette **différence** ? On le saura à la fin.', on: ['balc', 'rouille'], hud: { f: 'rouillé', a: 'intacte', q: ['?'] } }
      ]
    },

    predire: {
      q: "Au bord de la mer, un balcon en fer rouille alors qu'une fenêtre en aluminium semble intacte. Pourquoi cette différence ?",
      ar: "قرب البحر يصدأ شرفة حديدية بينما تبدو نافذة الألومنيوم سليمة. لماذا هذا الفرق؟",
      o: ["L'aluminium ne réagit jamais avec l'air", "L'aluminium se couvre d'une couche d'alumine qui le protège, alors que la rouille du fer est poreuse", "Le fer est plus lourd, donc il rouille plus"],
      a: 1,
      e: "L'aluminium réagit avec l'air et forme une fine couche d'alumine qui le protège. La rouille du fer est poreuse : la corrosion continue en profondeur, et le sel l'accélère.",
      ear: "الألومنيوم يتفاعل مع الهواء ويتغطى بطبقة أمين رقيقة تحميه، أما صدأ الحديد فمسامي فيتواصل التآكل."
    },

    prepare: [
      ['L\'air contient du dioxygène et de la vapeur d\'eau.', true, 'Ce sont les deux acteurs de la rouille.'],
      ['La rouille protège le fer.', false, 'La rouille est poreuse : elle laisse l\'air atteindre le fer en dessous.'],
      ['Le fer, l\'aluminium et le cuivre sont des métaux.', true, 'Ils réagissent différemment avec l\'air.']
    ],

    regarde: {
      vb: '0 0 360 230', label: 'L\'expérience des trois tubes',
      hud: [['c', 'conditions'], ['r', 'résultat'], ['e', 'équation']],
      draw: function (svg) {
        var e = {}; e.t = tubes(svg); e.fe = plaque(svg, '#8a8f96', '#a0522d', 'rouille poreuse : l\'air passe', true); e.al = plaque(svg, '#c9ced6', '#eef1f5', 'alumine : couche fine et étanche'); e.cu = plaque(svg, '#c87533', '#2f2a28', 'oxyde de cuivre, puis vert-de-gris');
        e.eqs = S('g', {}, svg); S('rect', { x: 10, y: 10, width: 340, height: 34, rx: 8, fill: '#17181a', stroke: 'var(--acc)' }, e.eqs);
        e.eq = T(e.eqs, 180, 32, '', 'lbl');
        return e;
      },
      steps: [
        { cap: 'Trois clous en fer : dans l\'air **sec**, dans de l\'eau **sans air**, dans l\'eau **avec air**.', ar: 'ثلاثة مسامير: في هواء جاف، في ماء بدون هواء، في ماء مع هواء.', hud: { c: '3 tubes', r: '–', e: '–' }, run: function (e) { e.t.style.opacity = 1; e.t.set(false); } },
        { cap: 'Une semaine plus tard : **seul** le clou dans l\'eau avec de l\'air a rouillé.', ar: 'بعد أسبوع: صدئ فقط المسمار الموجود في الماء مع الهواء.', hud: { c: 'eau + air', r: ['rouille'], e: '–' }, run: function (e) { e.t.style.opacity = 1; e.t.set(true); } },
        { cap: 'La rouille se forme avec **le dioxygène et l\'eau**. Le sel de la mer l\'accélère.', ar: 'يتكون الصدأ بوجود ثنائي الأوكسجين والماء، والملح يسرعه.', hud: { c: ['O₂ + eau'], r: 'rouille', e: '–' }, run: function (e) { e.t.style.opacity = 1; e.t.set(true); } },
        { cap: 'La rouille est **poreuse** : le fer continue à rouiller en profondeur.', ar: 'الصدأ مسامي فيستمر تآكل الحديد في العمق.', on: ['eqs', 'eq', 'fe'], hud: { c: 'O₂ + eau', r: ['poreuse'], e: '–' }, run: function (e) { e.t.style.opacity = 0; e.fe.go(); e.eq.textContent = '4 Fe + 3 O₂ → 2 Fe₂O₃ (rouille, simplifiée)'; } },
        { cap: 'L\'aluminium se couvre d\'une fine couche d\'**alumine** imperméable qui le protège.', ar: 'يتغطى الألومنيوم بطبقة رقيقة من الألومين غير منفذة تحميه.', on: ['eqs', 'eq', 'al'], hud: { c: 'aluminium', r: ['couche protectrice'], e: ['4 Al + 3 O₂ → 2 Al₂O₃'] }, run: function (e) { e.t.style.opacity = 0; e.al.go(); e.eq.textContent = '4 Al + 3 O₂ → 2 Al₂O₃ (alumine)'; } },
        { cap: 'Le cuivre noircit en surface (oxyde de cuivre), puis verdit avec le temps.', ar: 'يسود سطح النحاس بأوكسيد النحاس ثم يخضر مع الزمن.', on: ['eqs', 'eq', 'cu'], hud: { c: 'cuivre', r: ['couche en surface'], e: ['2 Cu + O₂ → 2 CuO'] }, run: function (e) { e.t.style.opacity = 0; e.cu.go(); e.eq.textContent = '2 Cu + O₂ → 2 CuO'; } }
      ]
    },

    faisons: [
      { title: 'Le laboratoire de la rouille', intro: 'Choisis les conditions et fais passer les jours.',
        build: function (c, MV, done) {
          var st = MV.H('div', 'stage', '', c), svg = S('svg', { viewBox: '0 0 360 120', role: 'img', 'aria-label': 'Clou en fer' }, st);
          var clou = S('rect', { x: 60, y: 50, width: 240, height: 20, rx: 4, fill: '#9aa0a8' }, svg);
          var cond = { air: true, eau: false, sel: false, peint: false }, j = 0, set = MV.hud(c, [['c', 'conditions'], ['r', 'rouille', 1]]), row = MV.H('div', 'row', '', c), seen = false;
          function upd() {
            var v = cond.peint ? 0 : (cond.air && cond.eau ? 1 : 0) * (cond.sel ? 2 : 1) * j / 30;
            clou.setAttribute('fill', v > 0.66 ? '#8b3a1a' : v > 0.2 ? '#a0522d' : '#9aa0a8');
            set('c', Object.keys(cond).filter(function (k) { return cond[k]; }).join(', ') || 'aucune'); set('r', v > 0.66 ? 'forte' : v > 0.2 ? 'visible' : 'aucune');
            if (v > 0.66) seen = true; if (seen && cond.peint) done();
          }
          ['air', 'eau', 'sel', 'peint'].forEach(function (k) { var b = MV.H('button', 'btn', k === 'peint' ? 'peinture' : k, row); b.onclick = function () { cond[k] = !cond[k]; b.classList.toggle('pri', cond[k]); upd(); }; if (cond[k]) b.classList.add('pri'); });
          MV.slider(c, { label: 'jours', min: 0, max: 30, value: 0 }, function (v) { j = v; upd(); });
          MV.H('p', 'small', 'Obtiens une forte rouille, puis protège le clou avec la peinture.', c);
          upd();
        } },
      { title: 'Résolvons ensemble', intro: 'Pourquoi peint-on les bateaux de pêche et les grilles en fer ?',
        build: function (c, MV, done) {
          MV.guide(c, [
            { type: 'opt', q: 'Étape 1. La rouille a besoin de :', o: ['dioxygène et eau', 'lumière seulement'], a: 0 },
            { type: 'opt', q: 'Étape 2. La peinture :', o: ['empêche l\'air et l\'eau d\'atteindre le fer', 'ajoute du dioxygène'], a: 0 },
            { type: 'opt', q: 'Étape 3. Un autre moyen de protéger le fer :', o: ['le couvrir d\'une couche de zinc (galvanisation)', 'le laisser au bord de la mer'], a: 0 }
          ], done);
        } }
    ],

    seul: [
      { lvl: 'Niveau 1', q: 'Le fer rouille en présence de :', o: ['dioxygène et eau', 'diazote seul'], a: 0 },
      { lvl: 'Niveau 2', q: 'Pourquoi l\'aluminium ne se détruit-il pas comme le fer ?', o: ['Sa couche d\'alumine est imperméable et le protège.', 'Il ne réagit jamais avec l\'air.'], a: 0 },
      { lvl: 'Niveau 3', q: 'Dans 2 Fe₂O₃, combien d\'atomes d\'oxygène ?', a: 6 },
      { lvl: 'Niveau 4', q: 'Équilibre : 2 Cu + O₂ → … CuO. Quel nombre devant CuO ?', a: 2 }
    ],

    bilan: {
      vb: '0 0 360 230', label: 'Fer et aluminium',
      hud: [['f', 'fer'], ['a', 'aluminium'], ['r', 'réponse']],
      draw: function (svg) {
        var e = {};
        S('rect', { x: 40, y: 80, width: 120, height: 60, fill: '#9aa0a8' }, svg); e.rf = S('g', {}, svg); for (var i = 0; i < 9; i++) S('rect', { x: 40 + i * 13, y: 70 + (i % 3) * 4, width: 11, height: 26, fill: '#a0522d' }, e.rf);
        T(svg, 100, 170, 'fer : rouille poreuse', 'tag');
        S('rect', { x: 200, y: 80, width: 120, height: 60, fill: '#d8dce2' }, svg); e.al = S('rect', { x: 200, y: 76, width: 120, height: 5, fill: 'var(--acc)' }, svg);
        T(svg, 260, 170, 'aluminium : couche fine et étanche', 'tag');
        return e;
      },
      steps: [
        { cap: 'Le fer : sa rouille est **poreuse**, l\'air humide et salé continue de l\'attaquer.', on: ['rf'], hud: { f: ['rouille'], a: '–', r: '–' } },
        { cap: 'L\'aluminium : sa couche d\'**alumine** est étanche et le protège.', ar: 'طبقة الألومين تحمي الألومنيوم، أما صدأ الحديد فمسامي.', on: ['rf', 'al'], hud: { f: 'rouille', a: ['alumine'], r: ['couche protectrice'] } }
      ]
    },

    retenir: [
      'Le <b>fer</b> rouille en présence de <b>dioxygène et d\'eau</b> ; le sel accélère la corrosion. La rouille est poreuse : la corrosion continue en profondeur.',
      'L\'<b>aluminium</b> se couvre d\'une couche d\'<b>alumine</b> qui le protège ; le <b>cuivre</b> se couvre d\'oxyde. On protège le fer par la peinture, la graisse ou une couche de zinc.'
    ],
    retenirAr: 'يصدأ الحديد بوجود ثنائي الأوكسجين والماء، والملح يسرع ذلك، والصدأ مسامي. يتغطى الألومنيوم بطبقة واقية من الألومين. نحمي الحديد بالطلاء أو الشحم أو بطبقة من الزنك.',
    voc: [['la rouille', 'الصدأ'], ['la corrosion', 'التآكل'], ['l\'alumine', 'الألومين'], ['l\'oxyde de cuivre', 'أوكسيد النحاس'], ['protéger', 'يحمي']]
  });
})();
