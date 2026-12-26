/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const r3 = x => Math.round(x * 1000) / 1000;
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La digestion et l’absorption', tache: 2, total: 3, app: 'svt',
    title: 'La salive digère l’amidon', titleAr: 'اللعاب يهضم النشا',
    objective: 'Exploiter une expérience sur l’amylase : masse digérée, pourcentage et vitesse de digestion.', objectiveAr: 'استثمار تجربة حول الأميلاز: الكتلة المهضومة والنسبة المئوية وسرعة الهضم.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Résultats d’expérience simplifiés ; la vitesse est supposée constante.' },
  misconceptions: {
    reste: { fr: 'Masse digérée = masse de départ − masse qui reste.', ar: 'الكتلة المهضومة = الكتلة البدئية − الكتلة المتبقية.' },
    pct: { fr: 'Pourcentage digéré = digéré ÷ départ × 100.', ar: 'النسبة المهضومة = المهضوم ÷ البدئي × 100.' },
    vitesse: { fr: 'Vitesse de digestion = masse digérée ÷ durée (g/min).', ar: 'سرعة الهضم = الكتلة المهضومة ÷ المدة (g/min).' },
    temp: { fr: 'L’amylase agit le mieux vers 37 °C ; elle est très lente au froid et détruite par l’ébullition.', ar: 'الأميلاز يعمل بشكل أفضل قرب 37 °C؛ وهو بطيء جدا في البرد ويُتلف بالغليان.' },
    iode: { fr: 'L’eau iodée devient bleu-noir avec l’amidon ; la liqueur de Fehling chauffée donne un précipité rouge brique avec le maltose.', ar: 'الماء اليودي يصير أزرق قاتما مع النشا؛ ومحلول فهلينغ المسخن يعطي راسبا أحمر آجوريا مع المالتوز.' },
  },
  keywords: [
    { fr: 'Amidon', ar: 'النشا', def: 'Grosse molécule du pain, du riz, de la pomme de terre.', ex: '' },
    { fr: 'Enzyme', ar: 'الأنزيم', def: 'Molécule qui accélère la transformation d’un aliment.', ex: '' },
    { fr: 'Amylase', ar: 'الأميلاز', def: 'Enzyme de la salive qui découpe l’amidon.', ex: '' },
    { fr: 'Maltose', ar: 'المالتوز', def: 'Sucre produit à partir de l’amidon.', ex: '' },
    { fr: 'Eau iodée', ar: 'الماء اليودي', def: 'Bleu-noir en présence d’amidon.', ex: '' },
    { fr: 'Nutriment', ar: 'المغذي', def: 'Petite molécule issue de la digestion, absorbable.', ex: '' },
  ],
  prepare: [
    { q: '4 − 1 = ?', ar: '4 − 1 = ؟', options: [['3', ''], ['5', 'reste']] },
    { q: '3 ÷ 4 × 100 = ?', ar: '3 ÷ 4 × 100 = ؟', options: [['75', ''], ['133', 'pct']] },
    { q: 'À quelle température l’amylase agit-elle le mieux ?', ar: 'في أي درجة حرارة يعمل الأميلاز بشكل أفضل؟', options: [['vers 37 °C', ''], ['vers 100 °C', 'temp']] },
  ],
  target: {
    task: 'Lire une expérience de digestion de l’amidon et calculer ce que la salive a transformé.',
    ar: 'قراءة تجربة هضم النشا وحساب ما حوّله اللعاب.',
    criteria: ['Digéré = départ − reste.', '% = digéré ÷ départ × 100.', 'Vitesse = digéré ÷ durée.'],
    method: ['Lire la masse de départ et la masse restante.', 'Soustraire.', 'Calculer le pourcentage.', 'Diviser par la durée.'],
  },
  retiens: [
    { title: 'L’expérience', ar: 'التجربة', lines: ['Amidon + salive à 37 °C : l’amidon disparaît, du maltose apparaît.', 'À 0 °C : presque rien. Salive bouillie : rien.', 'Eau iodée : bleu-noir tant qu’il reste de l’amidon.'],
      check: { q: 'Salive bouillie + amidon, 30 min. L’eau iodée…', ar: 'لعاب مغلي + نشا، 30 دقيقة. الماء اليودي…', options: [['reste bleu-noir', ''], ['ne bleuit plus', 'temp']] } },
    { title: 'Mesurer la digestion', ar: 'قياس الهضم', lines: ['Digéré = départ − reste.', '% digéré = digéré ÷ départ × 100.', 'Vitesse = digéré ÷ durée : 3 g en 20 min → 0,15 g/min.'],
      check: { q: '5 g au départ, 2 g restent. Digéré ?', ar: '5 g في البداية، يبقى 2 g. المهضوم؟', options: [['3 g', ''], ['7 g', 'reste']] },
      blanks: [
        { text: 'Digéré = départ {0} reste.', answers: [0], code: 'reste' },
        { text: 'L’amylase agit le mieux vers {0} °C.', answers: [2], code: 'temp' },
        { text: 'L’eau iodée bleuit avec {0}.', answers: [4], code: 'iode' },
      ],
      bank: ['−', '+', '37', '100', 'l’amidon', 'le maltose'] },
  ],
  example: {
    intro: 'Un tube contient 4 g d’amidon et de la salive, à 37 °C. Après 20 min, il reste 1 g d’amidon. Calculer :', expr: 'la masse digérée, le pourcentage et la vitesse',
    methods: [
      { name: 'Reste, pourcentage, vitesse', ar: 'المتبقي والنسبة والسرعة', steps: [
        { predict: { q: 'Masse digérée ?', options: [['3 g', ''], ['1 g', 'reste']] }, op: '4 − 1', lines: ['4 − 1 = 3 g digérés'], why: '' },
        { predict: { q: 'Pourcentage digéré ?', options: [['75 %', ''], ['25 %', 'pct']] }, op: '3 ÷ 4 × 100', lines: ['3 ÷ 4 × 100 = 75 %'], why: '' },
        { op: '3 ÷ 20', lines: ['3 ÷ 20 = 0,15 g par minute'], why: 'Masse ÷ durée.' },
        { lines: ['En 20 min, la salive a transformé les trois quarts de l’amidon en maltose.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'L’amylase bouillie digère encore l’amidon.', ar: 'الأميلاز المغلي ما زال يهضم النشا.', truth: false, code: 'temp', why: 'L’ébullition la détruit.' },
    { claim: 'Si l’eau iodée ne bleuit plus, tout l’amidon a été digéré.', ar: 'إذا لم يعد الماء اليودي يزرق، فقد هُضم كل النشا.', truth: true, code: 'iode', why: 'Plus d’amidon, plus de couleur bleu-noir.' },
    { claim: '2 g digérés en 10 min font 20 g par minute.', ar: '2 g مهضومة في 10 دقائق تعطي 20 g في الدقيقة.', truth: false, code: 'vitesse', why: '2 ÷ 10 = 0,2 g/min.' },
  ],
  ensemble: {
    intro: 'Tube de Nour : 5 g d’amidon et de la salive à 37 °C. Après 30 min, il reste 2 g.', expr: 'départ 5 g · reste 2 g · 30 min',
    steps: [
      { type: 'num', q: 'A. Masse digérée = … g', ans: 3, traps: [[7, 'reste'], [2, 'reste']], hint: '5 − 2.' },
      { type: 'num', q: 'B. Pourcentage digéré = … %', ans: 60, traps: [[40, 'pct'], [0.6, 'pct']], hint: '3 ÷ 5 × 100.' },
      { type: 'num', q: 'C. Vitesse = … g/min', ans: 0.1, traps: [[90, 'vitesse'], [10, 'vitesse']], hint: '3 ÷ 30.' },
      { type: 'num', q: 'D. À cette vitesse, temps pour digérer les 5 g = … min', ans: 50, traps: [[0.5, 'vitesse'], [150, 'vitesse']], hint: '5 ÷ 0,1.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau tube',
    levels: [
      { label: 'Niveau 1 · Masse digérée', make(R) { const i = R.int(4, 20) / 2, r = R.int(0, i * 2 - 1) / 2;
        return numQ({ text: `Un tube contient ${N(i)} g d’amidon et de la salive. Après 30 min, il en reste ${N(r)} g. Masse digérée ?`, label: 'm', unit: 'g', ans: r2(i - r),
          traps: [[r2(i + r), 'reste'], [r === 0 ? NaN : r, 'reste']], hint: `${N(i)} − ${N(r)}.` }); } },
      { label: 'Niveau 2 · Pourcentage digéré', make(R) { const [i, d] = R.pick([[4, 3], [5, 2], [8, 6], [10, 4], [2, 1.5], [5, 4], [8, 2], [10, 7], [4, 1]]);
        return numQ({ text: `Départ : ${N(i)} g d’amidon. Digéré : ${N(d)} g. Quel pourcentage a été digéré ?`, label: 'p', unit: '%', ans: r2(d / i * 100),
          traps: [[r2(i / d * 100), 'pct'], [r2(d / i), 'pct'], [r2((i - d) / i * 100), 'reste']], hint: `${N(d)} ÷ ${N(i)} × 100.` }); } },
      { label: 'Niveau 3 · Vitesse de digestion', make(R) { const d = R.pick([1, 1.5, 2, 3, 4, 6]), t = R.pick([10, 20, 30, 40, 60]);
        return numQ({ text: `En ${t} min, la salive digère ${N(d)} g d’amidon. Vitesse de digestion en g/min ?`, label: 'v', unit: 'g/min', ans: r3(d / t),
          traps: [[r3(d * t), 'vitesse'], [r3(t / d), 'vitesse']], hint: `${N(d)} ÷ ${t}.` }); } },
    ],
  },
  life: {
    q: 'Hamid prépare trois tubes avec 4 g d’amidon et de la salive : à 0 °C, à 37 °C et à 90 °C. Après 30 min, il reste 4 g, 1 g et 4 g. Combien de grammes ont été digérés dans le tube à 37 °C ?',
    ar: 'يحضّر حميد ثلاثة أنابيب فيها 4 g من النشا واللعاب: في 0 °C و37 °C و90 °C. بعد 30 دقيقة يبقى 4 g و1 g و4 g. كم غراما هُضم في أنبوب 37 °C؟',
    label: 'm', unit: 'g', ans: 3, traps: [[0, 'temp'], [1, 'reste']],
    hint: '4 − 1. Les deux autres tubes n’ont rien digéré : trop froid, ou enzyme détruite.',
  },
  check: [
    { type: 'mcq', q: 'Quel réactif met l’amidon en évidence ?', ar: 'أي كاشف يكشف النشا؟', options: [['l’eau iodée', ''], ['l’eau de chaux', 'iode']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pourquoi la salive bouillie ne digère-t-elle plus l’amidon ?', ar: 'لماذا لم يعد اللعاب المغلي يهضم النشا؟', options: [['l’amylase est détruite', ''], ['il fait trop froid', 'temp']] },
  ],
  pass: 4,
  challenge: { text: 'À la vitesse de 0,12 g/min, combien de minutes faut-il pour digérer 6 g d’amidon ?', label: 't', unit: 'min', ans: 50,
    hint: '6 ÷ 0,12.' },
  summary: [
    { text: 'Je calcule une masse digérée.', from: ['p0', 'c1'] },
    { text: 'Je calcule un pourcentage digéré.', from: ['p1', 'c2'] },
    { text: 'Je calcule une vitesse de digestion.', from: ['p2', 'c3'] },
    { text: 'J’interprète l’expérience et ses témoins.', from: ['c0', 'c4', 'blanks'] } ],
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
