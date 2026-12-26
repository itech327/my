/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La digestion et l’absorption', tache: 3, total: 3, app: 'svt',
    title: 'Une immense surface d’absorption', titleAr: 'سطح امتصاص هائل',
    objective: 'Calculer la surface d’absorption de l’intestin grêle, multipliée par les plis, les villosités et les microvillosités.', objectiveAr: 'حساب سطح الامتصاص في المعي الدقيق، المضاعَف بالثنيات والزغابات والزغيبات.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Facteurs moyens arrondis : plis × 3, villosités × 10, microvillosités × 20 ; les surfaces réelles varient selon les sources.' },
  misconceptions: {
    facteur: { fr: 'Les agrandissements se multiplient : × 3 puis × 10 puis × 20 = × 600, pas 3 + 10 + 20.', ar: 'التكبيرات تُضرب: × 3 ثم × 10 ثم × 20 = × 600، وليس 3 + 10 + 20.' },
    surface: { fr: 'Surface réelle = surface d’un tube lisse × facteur d’agrandissement.', ar: 'السطح الحقيقي = سطح أنبوب أملس × معامل التكبير.' },
    fois: { fr: '« Combien de salles » : on divise la grande surface par la petite.', ar: '« كم قاعة »: نقسم السطح الكبير على الصغير.' },
    fibres: { fr: 'Les fibres ne sont pas digérées : elles ne passent pas dans le sang.', ar: 'الألياف لا تُهضم: ولا تمر إلى الدم.' },
    sang: { fr: 'Les nutriments traversent la paroi des villosités et passent dans le sang (et la lymphe).', ar: 'المغذيات تعبر جدار الزغابات وتمر إلى الدم (واللمف).' },
  },
  keywords: [
    { fr: 'Absorption intestinale', ar: 'الامتصاص المعوي', def: 'Passage des nutriments de l’intestin vers le sang.', ex: '' },
    { fr: 'Plis', ar: 'الثنيات', def: 'Replis de la paroi : surface × 3.', ex: '' },
    { fr: 'Villosités', ar: 'الزغابات', def: 'Petits doigts de 1 mm, riches en capillaires : × 10.', ex: '' },
    { fr: 'Microvillosités', ar: 'الزغيبات', def: 'Minuscules replis des cellules : × 20.', ex: '' },
    { fr: 'Capillaires sanguins', ar: 'الشعيرات الدموية', def: 'Ils emportent glucose et acides aminés.', ex: '' },
    { fr: 'Fibres', ar: 'الألياف', def: 'Non digérées, non absorbées ; utiles au transit.', ex: '' },
  ],
  prepare: [
    { q: '3 × 10 × 20 = ?', ar: '3 × 10 × 20 = ؟', options: [['600', ''], ['33', 'facteur']] },
    { q: '0,4 × 600 = ?', ar: '0,4 × 600 = ؟', options: [['240', ''], ['600,4', 'surface']] },
    { q: '240 ÷ 60 = ?', ar: '240 ÷ 60 = ؟', options: [['4', ''], ['180', 'fois']] },
  ],
  target: {
    task: 'Calculer la vraie surface de ton intestin grêle et la comparer à une salle de classe.',
    ar: 'حساب السطح الحقيقي لمعيك الدقيق ومقارنته بقاعة الدرس.',
    criteria: ['Facteur = produit des agrandissements.', 'Surface = surface lisse × facteur.', 'Combien de salles = surface ÷ surface d’une salle.'],
    method: ['Multiplier les agrandissements.', 'Multiplier la surface lisse par ce facteur.', 'Diviser par la surface de la salle.', 'Expliquer pourquoi c’est utile.'],
  },
  retiens: [
    { title: 'Agrandir la surface', ar: 'تكبير السطح', lines: ['Plis × 3, villosités × 10, microvillosités × 20.', '3 × 10 × 20 = 600.', 'Tube lisse de 0,4 m² → 0,4 × 600 = 240 m².'],
      check: { q: 'Plis × 2, villosités × 10, microvillosités × 20. Facteur ?', ar: 'الثنيات × 2، الزغابات × 10، الزغيبات × 20. المعامل؟', options: [['400', ''], ['32', 'facteur']] } },
    { title: 'Ce qui passe dans le sang', ar: 'ما يمر إلى الدم', lines: ['Glucose, acides aminés, acides gras, eau, sels minéraux.', 'Ils traversent la paroi fine des villosités.', 'Les fibres restent dans l’intestin.'],
      check: { q: 'Les fibres du pain complet…', ar: 'ألياف الخبز الكامل…', options: [['restent dans l’intestin', ''], ['passent dans le sang', 'fibres']] },
      blanks: [
        { text: 'Les agrandissements se {0}.', answers: [0], code: 'facteur' },
        { text: 'Les nutriments passent dans {0}.', answers: [2], code: 'sang' },
        { text: 'Les {0} ne sont pas absorbées.', answers: [4], code: 'fibres' },
      ],
      bank: ['multiplient', 'additionnent', 'le sang', 'l’estomac', 'fibres', 'vitamines'] },
  ],
  example: {
    intro: 'L’intestin grêle de Reda, s’il était lisse, aurait 0,4 m² de surface intérieure. Calculer :', expr: 'sa vraie surface d’absorption, comparée à une classe de 60 m²',
    methods: [
      { name: 'Facteur, surface, comparaison', ar: 'المعامل والسطح والمقارنة', steps: [
        { predict: { q: 'Facteur total ?', options: [['600', ''], ['33', 'facteur']] }, op: '3 × 10 × 20', lines: ['3 × 10 × 20 = 600'], why: 'Chaque niveau agrandit le précédent.' },
        { predict: { q: 'Vraie surface ?', options: [['240 m²', ''], ['600,4 m²', 'surface']] }, op: '0,4 × 600', lines: ['0,4 × 600 = 240 m²'], why: '' },
        { op: '240 ÷ 60', lines: ['240 ÷ 60 = 4 salles de classe'], why: '' },
        { lines: ['Une grande surface et une paroi fine : les nutriments passent vite dans le sang.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Les villosités augmentent la surface d’absorption.', ar: 'الزغابات تزيد سطح الامتصاص.', truth: true, code: 'facteur', why: 'Elles la multiplient environ par 10.' },
    { claim: 'Plis, villosités et microvillosités agrandissent la surface de 3 + 10 + 20 = 33 fois.', ar: 'الثنيات والزغابات والزغيبات تكبر السطح 3 + 10 + 20 = 33 مرة.', truth: false, code: 'facteur', why: 'On multiplie : 600 fois.' },
    { claim: 'Les fibres passent dans le sang comme le glucose.', ar: 'الألياف تمر إلى الدم مثل الغلوكوز.', truth: false, code: 'fibres', why: 'Elles ne sont pas digérées et restent dans l’intestin.' },
  ],
  ensemble: {
    intro: 'Intestin lisse : 0,5 m². Plis × 3, villosités × 10, microvillosités × 20. Une salle de classe : 60 m².', expr: '0,5 m² · × 3 · × 10 · × 20',
    steps: [
      { type: 'num', q: 'A. Facteur total = …', ans: 600, traps: [[33, 'facteur']], hint: '3 × 10 × 20.' },
      { type: 'num', q: 'B. Vraie surface = … m²', ans: 300, traps: [[600.5, 'surface'], [16.5, 'facteur']], hint: '0,5 × 600.' },
      { type: 'num', q: 'C. Nombre de salles de classe = …', ans: 5, traps: [[18000, 'fois'], [240, 'fois']], hint: '300 ÷ 60.' },
      { type: 'num', q: 'D. Villosités abîmées (plus de × 10). Surface = … m²', ans: 30, traps: [[290, 'facteur'], [300, 'facteur']], hint: '0,5 × 3 × 20.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvel intestin',
    levels: [
      { label: 'Niveau 1 · Le facteur', make(R) { const a = R.int(2, 4), b = R.int(8, 12), c = R.pick([15, 20, 25]);
        return numQ({ text: `Plis × ${a}, villosités × ${b}, microvillosités × ${c}. Par combien la surface est-elle multipliée ?`, label: 'k', unit: 'fois', ans: a * b * c,
          traps: [[a + b + c, 'facteur'], [a * b + c, 'facteur']], hint: `${a} × ${b} × ${c}.` }); } },
      { label: 'Niveau 2 · La vraie surface', make(R) { const S = R.pick([0.3, 0.4, 0.5, 0.6]), k = R.pick([400, 500, 600]);
        return numQ({ text: `Un intestin lisse aurait ${N(S)} m². Les replis multiplient la surface par ${k}. Vraie surface ?`, label: 'S', unit: 'm²', ans: r2(S * k),
          traps: [[r2(S + k), 'surface'], [r2(k / S), 'surface']], hint: `${N(S)} × ${k}.` }); } },
      { label: 'Niveau 3 · En salles de classe', make(R) { const [S, c] = R.pick([[240, 60], [300, 60], [200, 50], [360, 72], [300, 75], [250, 50], [280, 70]]);
        return numQ({ text: `Surface d’absorption : ${S} m². Une salle de classe : ${c} m². Combien de salles de classe ?`, label: 'n', unit: 'salles', ans: r2(S / c),
          traps: [[S * c, 'fois'], [S - c, 'fois']], hint: `${S} ÷ ${c}.` }); } },
    ],
  },
  life: {
    q: 'Un repas apporte 60 g de glucides digestibles et 8 g de fibres. Après digestion, quelle masse de ces deux apports passe dans le sang ?',
    ar: 'وجبة تمنح 60 g من السكريات القابلة للهضم و8 g من الألياف. بعد الهضم، ما الكتلة التي تمر إلى الدم من هذين المدخولين؟',
    label: 'm', unit: 'g', ans: 60, traps: [[68, 'fibres'], [52, 'fibres']],
    hint: 'Seuls les glucides, devenus glucose, passent dans le sang.',
  },
  check: [
    { type: 'mcq', q: 'Où les nutriments passent-ils dans le sang ?', ar: 'أين تمر المغذيات إلى الدم؟', options: [['dans les villosités de l’intestin grêle', ''], ['dans l’estomac', 'sang']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Trois agrandissements × 3, × 10, × 20 donnent…', ar: 'ثلاثة تكبيرات × 3 و× 10 و× 20 تعطي…', options: [['× 600', ''], ['× 33', 'facteur']] },
  ],
  pass: 4,
  challenge: { text: 'Intestin lisse : 0,5 m². Sans les microvillosités (× 20), la surface ne serait multipliée que par 30. Combien de m² perdrait-on par rapport à 300 m² ?', label: 'S', unit: 'm²', ans: 285,
    hint: '0,5 × 30 = 15 m² ; 300 − 15.' },
  summary: [
    { text: 'Je calcule un facteur d’agrandissement.', from: ['p0', 'c1', 'c4'] },
    { text: 'Je calcule la vraie surface.', from: ['p1', 'c2'] },
    { text: 'Je compare à une salle de classe.', from: ['p2', 'c3'] },
    { text: 'Je sais ce qui passe dans le sang.', from: ['c0', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 1000) / 1000).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  const BLUE = '#3a7fc2', DARK = '#1f2f6b', BRICK = '#b0612a';
  /* the tube unrolled: one segment per part, length to scale, next to a person */
  const tube = (parts, h, o = {}) => { const tot = parts.reduce((s, p) => s + (p[1] ?? 6), 0) || 8.5, sc = 250 / Math.max(tot, 9); let x = 40, b = '';
    const cols = ['soft', 'heat', 'glow', 'ok'];
    parts.forEach(([nm, v], i) => { const w = Math.max(6, (v ?? 6) * sc); b += G.rect(x, 70, w, 22, { fill: cols[i % 4], op: v === null ? 0.12 : 0.55, c: cols[i % 4], w: 1.4, dash: v === null ? 1 : 0, rx: 4 });
      if (w > 40) b += G.text(x + w / 2, 86, v === null ? '?' : `${n(v)} m`, { size: 11 }); b += G.text(x + w / 2, i % 2 ? 112 : 60, nm, { size: 10, c: 'soft' }); x += w; });
    const hh = h ? h * sc : 0;
    return G.svg(320, 170, b + (h ? G.rect(40, 135, hh, 14, { fill: BLUE, op: 0.45, c: BLUE, rx: 4 }) + G.text(44 + hh, 146, `taille ${n(h)} m`, { size: 11, anchor: 'start' }) : '') +
      G.text(160, 28, o.t || 'le tube déroulé', { size: 13, bold: true, fx: pulse(o.t) }), { label: 'Le tube digestif déroulé, à l’échelle' }); };
  const TUBE = (a, b, c, d) => [['œsophage', a], ['estomac', b], ['intestin grêle', c], ['gros intestin', d]];
  /* the trip as a time line */
  const trip = (parts, o = {}) => { const tot = parts.reduce((s, p) => s + p[1], 0), sc = 260 / tot; let x = 30, b = '';
    parts.forEach(([nm, h, lab], i) => { const w = h * sc; b += G.rect(x, 64, w, 26, { fill: ['heat', 'glow', 'ok'][i % 3], op: 0.5, c: 'line', w: 1 }) + (w > 34 ? G.text(x + w / 2, 82, lab || `${n(h)} h`, { size: 11 }) : '') + G.text(x + w / 2, i % 2 ? 110 : 54, nm, { size: 10, c: 'soft' }); x += w; });
    return G.svg(320, 150, b + G.text(160, 140, o.t || 'durée totale : ? h', { size: 13, bold: true, fx: pulse(o.t || '?') }), { label: 'La durée du trajet, partie par partie' }); };
  /* test tubes: starch left (g) and iodine colour */
  const tubes = (list, o = {}) => { const w = 260 / list.length; let b = '';
    list.forEach(([lab, i, r], k) => { const x = 30 + k * w + w / 2 - 16, h = 90, f = r === null ? 0.5 : (i ? r / i : 0);
      b += G.poly([[x, 40], [x, 40 + h], [x + 32, 40 + h], [x + 32, 40]], { open: 1, c: 'ink' }) + G.rect(x + 2, 40 + h - 60, 28, 58, { fill: '#f2d98a', op: 0.35, c: 'none' }) +
        G.rect(x + 2, 40 + h - 2 - 58 * f, 28, 58 * f, { fill: r === null ? 'line' : DARK, op: r === null ? 0.3 : 0.55, c: 'none' }) +
        G.text(x + 16, 158, lab, { size: 11, bold: true }) + G.text(x + 16, 30, r === null ? '? g' : `${n(r)} g`, { size: 12, fx: r === null ? 'pulse' : null }); });
    return G.svg(320, 175, b + G.text(160, 174, o.t || 'bleu-noir : amidon qui reste', { size: 11, c: 'soft' }), { label: 'Tubes d’amidon et de salive, avec eau iodée' }); };
  /* starch digested over time: a bar shrinking */
  const prog = (i, d, tt, o = {}) => { const W = 240, wd = d === null ? 0 : d / i * W;
    return G.svg(320, 150, G.rect(40, 50, W, 30, { fill: DARK, op: 0.45, c: DARK, rx: 4 }) + G.rect(40, 50, wd, 30, { fill: 'ok', op: 0.55, c: 'ok', rx: 4 }) +
      G.text(40 + W / 2, 40, o.top || `départ ${n(i)} g d’amidon`, { size: 12, bold: true }) + (wd > 50 ? G.text(40 + wd / 2, 70, `digéré ${n(d)} g`, { size: 11 }) : '') +
      G.text(160, 110, tt ? `en ${tt} min` : '', { size: 12, c: 'soft' }) + G.text(160, 138, o.q ?? '? ', { size: 14, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Amidon digéré et amidon restant' }); };
  /* surface grows: three nested squares, area proportional */
  const grow = (fs, o = {}) => { let b = '', acc = 1, x = 20; const labs = ['lisse', 'plis', 'villosités', 'microvillosités'];
    [1, ...fs].forEach((f, i) => { acc *= (f ?? 20); const s = Math.min(70, 8 * Math.sqrt(acc) ** 0.6); b += G.rect(x, 110 - s, s, s, { fill: ['line', 'heat', 'glow', 'ok'][i], op: f === null ? 0.15 : 0.55, c: 'ink', w: 1, dash: f === null ? 1 : 0 }) +
      G.text(x + s / 2, 128, labs[i], { size: 10, c: 'soft' }) + (i ? G.text(x - 8, 80, `× ${f === null ? '?' : f}`, { size: 11, bold: true }) : ''); x += s + 22; });
    return G.svg(320, 160, b + G.text(160, 152, o.t || 'facteur : ?', { size: 13, bold: true, fx: pulse(o.t || '?') }) + G.text(160, 20, 'chaque niveau agrandit le précédent', { size: 11, c: 'soft' }), { label: 'Plis, villosités et microvillosités agrandissent la surface' }); };
  /* the surface versus classrooms */
  const rooms = (S, c, o = {}) => { const k = Math.min(8, Math.round(S / c)); let b = '';
    for (let i = 0; i < k; i++) b += G.rect(30 + (i % 4) * 66, 40 + Math.floor(i / 4) * 46, 58, 38, { fill: 'glow', op: 0.35, c: 'glow', rx: 4 });
    return G.svg(320, 150, (o.hide ? G.rect(30, 40, 256, 84, { fill: 'line', op: 0.2, c: 'line', dash: 1, rx: 6 }) : b) + G.text(160, 26, `${S3(S)} m² d’intestin`, { size: 13, bold: true }) +
      G.text(160, 144, o.q ?? `salles de ${c} m² : ?`, { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Surface d’absorption comparée à des salles de classe' }); };
  /* a villus with its capillaries */
  const villus = (o = {}) => G.svg(320, 170, G.poly([[120, 150], [120, 60], [140, 30], [160, 60], [160, 150]], { fill: 'heat', op: 0.25, c: 'heat', w: 2 }) +
    G.poly([[128, 140], [128, 64], [140, 44], [152, 64], [152, 140]], { open: 1, c: BLUE, w: 1.6 }) + G.line(60, 150, 260, 150, { c: 'ink', w: 2 }) +
    G.arrow(210, 50, 162, 80, { c: 'ok', w: 2.2, fx: 'drift' }) + G.text(250, 44, o.a || 'glucose, acides aminés', { size: 11 }) +
    G.arrow(70, 60, 110, 80, { c: 'soft', w: 1.6, dash: 1 }) + G.text(60, 50, o.f || 'fibres : non', { size: 11, c: 'soft' }) + G.text(140, 168, 'une villosité (1 mm)', { size: 11, c: 'soft' }), { label: 'Une villosité : les nutriments passent dans le sang' });
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = tube(TUBE(0.25, 0.25, 6.5, 1.5), 1.7, { t: '8,5 m' }); T.keywords[1].fig = tube(TUBE(0.25, 0.25, 6.5, 1.5)); T.keywords[2].fig = trip([['estomac', 3], ['intestin grêle', 5], ['gros intestin', 24]], { t: 'environ 32 h' });
    T.keywords[3].fig = tube(TUBE(0.25, 0.25, 6.5, 1.5)); T.keywords[4].fig = tube(TUBE(0.25, 0.25, 6.5, 1.5)); T.keywords[5].fig = villus({ a: 'sucs digestifs', f: '' });
    T.target.fig = tube(TUBE(0.25, 0.25, null, 1.5), 1.7, { t: '? m' });
    T.retiens[0].fig = tube(TUBE(0.25, 0.25, 6.5, 1.5), 1.7, { t: '8,5 ÷ 1,7 = 5' }); T.retiens[1].fig = trip([['estomac', 3], ['intestin grêle', 5], ['gros intestin', 24]], { t: '32 h' });
    T.example.fig = k => tube(TUBE(0.25, 0.25, 6.5, 1.5), 1.7, { t: k >= 3 ? '5 fois la taille' : k >= 2 ? '8,5 m' : '? m' });
    T.attention[0].fig = tube(TUBE(0.25, 0.25, 6.5, 1.5));
    T.ensemble.fig = tube(TUBE(0.24, 0.26, 6, 1.5), 1.6, { t: '? m' });
    wrap(P[0], v => tube(TUBE(v[0] / 100, v[1] / 100, v[2], v[3]), 0, { t: '? m' }));
    wrap(P[1], v => tube([['tube', v[0]]], v[1], { t: '? fois' }));
    wrap(P[2], v => trip([['estomac', v[0] / 60, `${v[0]} min`], ['intestin grêle', v[1]], ['gros intestin', v[2]]]));
    T.life.fig = trip([['vendredi', 11, '13 h → 24 h'], ['samedi', 21, '? h']], { t: '13 h + 32 h' });
    T.challenge.fig = tube([['tube', null]], 1.4, { t: '× 5 ?' });
  }
  if (t === 2) {
    T.keywords[0].fig = tubes([['amidon', 4, 4]], { t: 'eau iodée : bleu-noir' }); T.keywords[1].fig = tubes([['37 °C', 4, 1]]); T.keywords[2].fig = tubes([['avec salive', 4, 1], ['sans salive', 4, 4]]);
    T.keywords[3].fig = prog(4, 4, 0, { q: 'amidon → maltose' }); T.keywords[4].fig = tubes([['amidon', 4, 4], ['plus d’amidon', 4, 0]]); T.keywords[5].fig = prog(4, 3, 20, { q: 'maltose' });
    T.target.fig = tubes([['0 °C', 4, 4], ['37 °C', 4, null], ['bouillie', 4, 4]]);
    T.retiens[0].fig = tubes([['0 °C', 4, 3.8], ['37 °C', 4, 1], ['bouillie', 4, 4]]); T.retiens[1].fig = prog(4, 3, 20, { q: '0,15 g/min' });
    T.example.fig = k => prog(4, k >= 1 ? 3 : null, 20, { q: k >= 3 ? '0,15 g/min' : k >= 2 ? '75 %' : k >= 1 ? '3 g' : '? g' });
    T.attention[0].fig = tubes([['bouillie', 4, 4]]); T.attention[1].fig = tubes([['37 °C, 1 h', 4, 0]], { t: 'plus de bleu-noir' }); T.attention[2].fig = prog(4, 2, 10, { q: '? g/min' });
    T.ensemble.fig = tubes([['Nour, 30 min', 5, 2]]);
    wrap(P[0], v => tubes([['départ', v[0], v[0]], ['30 min après', v[0], v[2]]]));
    wrap(P[1], v => prog(v[0], v[1], 0, { q: '? %' }));
    wrap(P[2], v => prog(v[1], v[1], v[0], { q: '? g/min', top: `${n(v[1])} g d’amidon digérés` }));
    T.life.fig = tubes([['0 °C', 4, 4], ['37 °C', 4, 1], ['90 °C', 4, 4]]);
    T.challenge.fig = prog(6, null, 0, { q: '0,12 g/min : ? min' });
    T.check[0].fig = tubes([['amidon', 4, 4]], { t: 'quel réactif ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = villus(); T.keywords[1].fig = grow([3, 10, 20], { t: '× 600' }); T.keywords[2].fig = villus(); T.keywords[3].fig = grow([3, 10, 20], { t: '× 600' });
    T.keywords[4].fig = villus(); T.keywords[5].fig = villus({ a: 'glucose : oui' });
    T.target.fig = rooms(240, 60, { hide: 1 });
    T.retiens[0].fig = grow([3, 10, 20], { t: '0,4 m² × 600 = 240 m²' }); T.retiens[1].fig = villus();
    T.example.fig = k => k >= 3 ? rooms(240, 60, { q: '4 salles' }) : grow([3, 10, 20], { t: k >= 2 ? '0,4 × 600 = 240 m²' : k >= 1 ? '× 600' : 'facteur : ?' });
    T.attention[0].fig = grow([3, 10, 20], { t: 'villosités : × 10' }); T.attention[1].fig = grow([3, 10, 20], { t: '3 + 10 + 20 ?' }); T.attention[2].fig = villus();
    T.ensemble.fig = grow([3, 10, 20]);
    wrap(P[0], v => grow([v[0], v[1], v[2]]));
    wrap(P[1], v => grow([v[1]], { t: `${n(v[0])} m² × ${v[1]} = ?` }));
    wrap(P[2], v => rooms(v[0], v[1], { hide: 1 }));
    T.life.fig = villus({ a: 'glucose', f: 'fibres ?' }); T.challenge.fig = grow([3, 10, null], { t: '? m² perdus' });
    T.check[0].fig = villus();
  }
}

/* TASK:END */
