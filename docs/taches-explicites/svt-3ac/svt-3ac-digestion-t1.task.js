/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La digestion et l’absorption', tache: 1, total: 3, app: 'svt',
    title: 'Le long voyage des aliments', titleAr: 'الرحلة الطويلة للأغذية',
    objective: 'Calculer la longueur du tube digestif et la durée du trajet des aliments.', objectiveAr: 'حساب طول الأنبوب الهضمي ومدة رحلة الأغذية.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Longueurs et durées moyennes arrondies ; elles varient selon les personnes et les repas.' },
  misconceptions: {
    unite: { fr: '1 m = 100 cm : avant d’additionner, on met toutes les longueurs dans la même unité.', ar: '1 m = 100 cm: قبل الجمع نضع كل الأطوال بنفس الوحدة.' },
    somme: { fr: 'La longueur du tube est la somme de toutes ses parties.', ar: 'طول الأنبوب هو مجموع كل أجزائه.' },
    fois: { fr: '« Combien de fois plus long » : on divise la grande longueur par la petite.', ar: '« كم مرة أطول »: نقسم الطول الكبير على الصغير.' },
    heures: { fr: '1 h = 60 min ; 1 jour = 24 h : on convertit avant d’additionner.', ar: '1 h = 60 min ؛ 1 يوم = 24 h: نحول قبل الجمع.' },
    glandes: { fr: 'Le foie et le pancréas versent leurs sucs dans l’intestin ; les aliments ne les traversent pas.', ar: 'الكبد والبنكرياس يصبان عصاراتهما في المعي؛ والأغذية لا تمر عبرهما.' },
    bouche: { fr: 'La digestion commence dans la bouche : on mâche et la salive agit déjà.', ar: 'الهضم يبدأ في الفم: نمضغ واللعاب يعمل منذ البداية.' },
  },
  keywords: [
    { fr: 'Tube digestif', ar: 'الأنبوب الهضمي', def: 'Bouche, œsophage, estomac, intestin grêle, gros intestin.', ex: '' },
    { fr: 'Œsophage', ar: 'المريء', def: 'Tube d’environ 25 cm entre la bouche et l’estomac.', ex: '' },
    { fr: 'Estomac', ar: 'المعدة', def: 'Poche où les aliments restent quelques heures.', ex: '' },
    { fr: 'Intestin grêle', ar: 'المعي الدقيق', def: 'Environ 6 à 7 m : la digestion s’y achève.', ex: '' },
    { fr: 'Gros intestin', ar: 'المعي الغليظ', def: 'Environ 1,5 m : l’eau y est récupérée.', ex: '' },
    { fr: 'Glandes digestives', ar: 'الغدد الهضمية', def: 'Glandes salivaires, foie, pancréas : elles versent des sucs.', ex: '' },
  ],
  prepare: [
    { q: '25 cm = ? m', ar: '25 cm = ؟ m', options: [['0,25 m', ''], ['25 m', 'unite']] },
    { q: '8,5 ÷ 1,7 = ?', ar: '8,5 ÷ 1,7 = ؟', options: [['5', ''], ['6,8', 'fois']] },
    { q: 'Où commence la digestion ?', ar: 'أين يبدأ الهضم؟', options: [['dans la bouche', ''], ['dans l’intestin seulement', 'bouche']] },
  ],
  target: {
    task: 'Mesurer le chemin d’un repas dans ton corps : sa longueur et sa durée.',
    ar: 'قياس طريق الوجبة في جسمك: طوله ومدته.',
    criteria: ['Toutes les longueurs dans la même unité.', 'Combien de fois : une division.', 'Durées converties en heures avant d’additionner.'],
    method: ['Convertir les cm en m.', 'Additionner les parties du tube.', 'Comparer à ta taille par une division.', 'Additionner les durées, en heures.'],
  },
  retiens: [
    { title: 'La longueur du tube', ar: 'طول الأنبوب', lines: ['Œsophage 25 cm, estomac 25 cm, intestin grêle 6,5 m, gros intestin 1,5 m.', '0,25 + 0,25 + 6,5 + 1,5 = 8,5 m.', '8,5 ÷ 1,7 = 5 : cinq fois la taille d’un adolescent de 1,70 m.'],
      check: { q: '30 cm + 6 m = ?', ar: '30 cm + 6 m = ؟', options: [['6,3 m', ''], ['36 m', 'unite']] } },
    { title: 'La durée du trajet', ar: 'مدة الرحلة', lines: ['Estomac : environ 3 h. Intestin grêle : environ 5 h.', 'Gros intestin : environ 24 h.', '3 + 5 + 24 = 32 h, plus d’un jour.'],
      check: { q: 'Estomac 180 min, intestin grêle 5 h. Total ?', ar: 'المعدة 180 min، المعي الدقيق 5 h. المجموع؟', options: [['8 h', ''], ['185 h', 'heures']] },
      blanks: [
        { text: '1 m = {0} cm.', answers: [0], code: 'unite' },
        { text: 'Combien de fois plus long : on {0}.', answers: [2], code: 'fois' },
        { text: 'La digestion commence dans {0}.', answers: [4], code: 'bouche' },
      ],
      bank: ['100', '10', 'divise', 'soustrait', 'la bouche', 'l’intestin'] },
  ],
  example: {
    intro: 'Reda mesure 1,70 m. Son tube : œsophage 25 cm, estomac 25 cm, intestin grêle 6,5 m, gros intestin 1,5 m. Calculer :', expr: 'la longueur du tube et le rapport avec sa taille',
    methods: [
      { name: 'Convertir, additionner, comparer', ar: 'التحويل والجمع والمقارنة', steps: [
        { predict: { q: '25 cm + 25 cm en m ?', options: [['0,5 m', ''], ['50 m', 'unite']] }, op: '÷ 100', lines: ['25 + 25 = 50 cm = 0,5 m'], why: '' },
        { predict: { q: 'Longueur totale ?', options: [['8,5 m', ''], ['8 m', 'somme']] }, op: '+', lines: ['0,5 + 6,5 + 1,5 = 8,5 m'], why: 'Toutes les parties.' },
        { op: '÷ 1,7', lines: ['8,5 ÷ 1,7 = 5'], why: '' },
        { lines: ['Le tube digestif de Reda est 5 fois plus long que lui : il est replié dans le ventre.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'L’intestin grêle est la partie la plus longue du tube digestif.', ar: 'المعي الدقيق هو أطول جزء في الأنبوب الهضمي.', truth: true, code: 'somme', why: 'Environ 6,5 m sur 8,5 m.' },
    { claim: '25 cm + 6,5 m = 31,5 m.', ar: '25 cm + 6,5 m = 31,5 m.', truth: false, code: 'unite', why: '0,25 + 6,5 = 6,75 m.' },
    { claim: 'La digestion ne commence que dans l’estomac.', ar: 'الهضم لا يبدأ إلا في المعدة.', truth: false, code: 'bouche', why: 'Mastication et salive : elle commence dans la bouche.' },
  ],
  ensemble: {
    intro: 'Hiba mesure 1,60 m. Œsophage 24 cm, estomac 26 cm, intestin grêle 6 m, gros intestin 1,5 m. Trajet : estomac 4 h, intestin grêle 6 h, gros intestin 30 h.', expr: '24 cm · 26 cm · 6 m · 1,5 m',
    steps: [
      { type: 'num', q: 'A. Œsophage + estomac = … m', ans: 0.5, traps: [[50, 'unite']], hint: '24 + 26 = 50 cm.' },
      { type: 'num', q: 'B. Longueur du tube = … m', ans: 8, traps: [[7.5, 'somme'], [57.5, 'unite']], hint: '0,5 + 6 + 1,5.' },
      { type: 'num', q: 'C. Le tube est … fois plus long que Hiba', ans: 5, traps: [[12.8, 'fois'], [6.4, 'fois']], hint: '8 ÷ 1,6.' },
      { type: 'num', q: 'D. Durée du trajet = … h', ans: 40, traps: [[36, 'somme']], hint: '4 + 6 + 30.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau tube',
    levels: [
      { label: 'Niveau 1 · La longueur du tube', make(R) { const a = R.int(22, 28), b = R.int(20, 30), c = R.int(10, 14) / 2, d = R.int(12, 18) / 10;
        return numQ({ text: `Œsophage ${a} cm, estomac ${b} cm, intestin grêle ${N(c)} m, gros intestin ${N(d)} m. Longueur du tube digestif ?`, label: 'L', unit: 'm', ans: r2((a + b) / 100 + c + d),
          traps: [[r2(a + b + c + d), 'unite'], [r2(c + d), 'somme']], hint: `${a + b} cm = ${N((a + b) / 100)} m ; puis + ${N(c)} + ${N(d)}.` }); } },
      { label: 'Niveau 2 · Combien de fois ta taille', make(R) { const [L, h] = R.pick([[8.5, 1.7], [8, 1.6], [9, 1.5], [7.2, 1.6], [7.5, 1.5], [8.4, 1.4], [9, 1.8], [7.8, 1.5]]);
        return numQ({ text: `Un tube digestif de ${N(L)} m chez une personne de ${N(h)} m. Combien de fois plus long que la personne ?`, label: 'k', unit: 'fois', ans: r2(L / h),
          traps: [[r2(L * h), 'fois'], [r2(L - h), 'fois']], hint: `${N(L)} ÷ ${N(h)}.` }); } },
      { label: 'Niveau 3 · La durée du trajet', make(R) { const m = R.pick([120, 150, 180, 210, 240]), g = R.int(4, 7), G = R.int(20, 40);
        return numQ({ text: `Estomac ${m} min, intestin grêle ${g} h, gros intestin ${G} h. Durée totale du trajet en heures ?`, label: 't', unit: 'h', ans: r2(m / 60 + g + G),
          traps: [[m + g + G, 'heures'], [g + G, 'somme']], hint: `${m} min = ${N(m / 60)} h.` }); } },
    ],
  },
  life: {
    q: 'Tu déjeunes à 13 h le vendredi. Les restes du repas quittent ton corps environ 32 h plus tard. À quelle heure, le samedi ?',
    ar: 'تتغدى على الساعة 13 يوم الجمعة. تغادر بقايا الوجبة جسمك بعد حوالي 32 ساعة. في أي ساعة يوم السبت؟',
    label: 'h', unit: 'h', ans: 21, traps: [[45, 'heures'], [19, 'heures']],
    hint: '13 + 32 = 45 h, et 45 − 24 = 21.',
  },
  check: [
    { type: 'mcq', q: 'Quelle est la partie la plus longue du tube digestif ?', ar: 'ما أطول جزء في الأنبوب الهضمي؟', options: [['l’intestin grêle', ''], ['l’estomac', 'somme']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le foie et le pancréas…', ar: 'الكبد والبنكرياس…', options: [['versent des sucs dans l’intestin', ''], ['sont traversés par les aliments', 'glandes']] },
  ],
  pass: 4,
  challenge: { text: 'Chez un adulte, le tube digestif mesure 5 fois sa taille. Un enfant mesure 1,40 m. Avec le même rapport, quelle longueur pour son tube ?', label: 'L', unit: 'm', ans: 7,
    hint: '1,4 × 5.' },
  summary: [
    { text: 'J’additionne des longueurs en m et en cm.', from: ['p0', 'c1'] },
    { text: 'Je compare le tube à la taille.', from: ['p1', 'c2'] },
    { text: 'J’additionne des durées.', from: ['p2', 'c3'] },
    { text: 'Je connais le trajet des aliments.', from: ['c0', 'c4', 'blanks'] } ],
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
