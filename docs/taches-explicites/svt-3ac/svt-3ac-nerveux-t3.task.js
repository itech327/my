/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La communication nerveuse', tache: 3, total: 3, app: 'svt',
    title: 'Au volant, chaque dixième compte', titleAr: 'في القيادة، كل عُشر ثانية له ثمن',
    objective: 'Calculer la distance parcourue pendant le temps de réaction, et l’effet du téléphone ou de la fatigue.', objectiveAr: 'حساب المسافة المقطوعة خلال زمن ردة الفعل، وأثر الهاتف أو التعب.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Temps de réaction au volant arrondi : environ 1 s ; l’augmentation due au téléphone ou à la fatigue est une valeur d’exercice.' },
  misconceptions: {
    kmh: { fr: 'Pour passer des km/h aux m/s, on divise par 3,6.', ar: 'للانتقال من km/h إلى m/s نقسم على 3,6.' },
    dist: { fr: 'Distance = vitesse × durée : d = v × t (m/s × s = m).', ar: 'المسافة = السرعة × المدة: d = v × t (m/s × s = m).' },
    pct: { fr: 'Augmenter de p % : t × (1 + p ÷ 100) ; + 50 % → × 1,5.', ar: 'الزيادة بـ p %: t × (1 + p ÷ 100) ؛ + 50 % ← × 1,5.' },
    tel: { fr: 'Téléphone, fatigue, alcool et drogues ralentissent la réaction : le cerveau traite plus lentement.', ar: 'الهاتف والتعب والكحول والمخدرات تبطئ ردة الفعل: الدماغ يعالج ببطء.' },
    arret: { fr: 'Distance d’arrêt = distance pendant la réaction + distance de freinage.', ar: 'مسافة التوقف = المسافة خلال ردة الفعل + مسافة الكبح.' },
  },
  keywords: [
    { fr: 'Temps de réaction', ar: 'زمن ردة الفعل', def: 'Au volant, environ 1 s entre voir et freiner.', ex: '' },
    { fr: 'Distance de réaction', ar: 'مسافة ردة الفعل', def: 'Parcourue sans freiner pendant ce temps.', ex: '' },
    { fr: 'Distance de freinage', ar: 'مسافة الكبح', def: 'Parcourue pendant que les freins agissent.', ex: '' },
    { fr: 'Distance d’arrêt', ar: 'مسافة التوقف', def: 'Réaction + freinage.', ex: '' },
    { fr: 'Vigilance', ar: 'اليقظة', def: 'Attention du cerveau ; baisse avec la fatigue.', ex: '' },
    { fr: 'Distraction', ar: 'الشرود', def: 'Regard ou pensée ailleurs : téléphone, écouteurs.', ex: '' },
  ],
  prepare: [
    { q: '72 ÷ 3,6 = ?', ar: '72 ÷ 3,6 = ؟', options: [['20', ''], ['259,2', 'kmh']] },
    { q: '15 × 1,2 = ?', ar: '15 × 1,2 = ؟', options: [['18', ''], ['16,2', 'dist']] },
    { q: '1 s augmenté de 50 % = ?', ar: '1 s مزيدة بـ 50 % = ؟', options: [['1,5 s', ''], ['51 s', 'pct']] },
  ],
  target: {
    task: 'Calculer combien de mètres une voiture parcourt avant même que le conducteur freine.',
    ar: 'حساب كم مترا تقطع سيارة قبل أن يبدأ السائق في الكبح.',
    criteria: ['km/h ÷ 3,6 = m/s.', 'd = v × t.', 'Un temps plus long donne une distance plus longue.'],
    method: ['Convertir la vitesse en m/s.', 'Calculer le temps de réaction (avec l’augmentation).', 'Multiplier vitesse × temps.', 'Ajouter le freinage pour l’arrêt.'],
  },
  retiens: [
    { title: 'La distance de réaction', ar: 'مسافة ردة الفعل', lines: ['Vitesse en m/s = vitesse en km/h ÷ 3,6.', 'd = v × t.', '54 km/h = 15 m/s ; en 1 s : 15 m sans freiner.'],
      check: { q: '36 km/h, réaction 1 s. Distance ?', ar: '36 km/h، ردة الفعل 1 s. المسافة؟', options: [['10 m', ''], ['36 m', 'kmh']] } },
    { title: 'Téléphone et fatigue', ar: 'الهاتف والتعب', lines: ['Ils allongent le temps de réaction.', '+ 50 % : 1 s → 1,5 s.', 'À 15 m/s : 22,5 m au lieu de 15 m.'],
      check: { q: 'Réaction 1,2 s, augmentée de 50 %. Nouveau temps ?', ar: 'ردة فعل 1,2 s مزيدة بـ 50 %. الزمن الجديد؟', options: [['1,8 s', ''], ['51,2 s', 'pct']] },
      blanks: [
        { text: 'km/h → m/s : on divise par {0}.', answers: [0], code: 'kmh' },
        { text: 'Distance = vitesse {0} durée.', answers: [2], code: 'dist' },
        { text: 'Le téléphone {0} le temps de réaction.', answers: [4], code: 'tel' },
      ],
      bank: ['3,6', '60', '×', '÷', 'allonge', 'raccourcit'] },
  ],
  example: {
    intro: 'Une voiture roule à 54 km/h. Le conducteur réagit en 1 s ; en lisant un message, il réagit 50 % plus lentement. Calculer :', expr: 'la distance de réaction, avec et sans téléphone',
    methods: [
      { name: 'Convertir, multiplier, comparer', ar: 'التحويل والضرب والمقارنة', steps: [
        { predict: { q: '54 km/h en m/s ?', options: [['15 m/s', ''], ['194,4 m/s', 'kmh']] }, op: '÷ 3,6', lines: ['54 ÷ 3,6 = 15 m/s'], why: '' },
        { predict: { q: 'Distance en 1 s ?', options: [['15 m', ''], ['16 m', 'dist']] }, op: '15 × 1', lines: ['d = 15 × 1 = 15 m'], why: '' },
        { op: '× 1,5', lines: ['Avec le téléphone : 1 × 1,5 = 1,5 s ; 15 × 1,5 = 22,5 m'], why: '+ 50 %.' },
        { lines: ['7,5 m de plus sans freiner : la longueur d’un passage piéton.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Lire un message au volant ne change pas le temps de réaction.', ar: 'قراءة رسالة أثناء القيادة لا تغير زمن ردة الفعل.', truth: false, code: 'tel', why: 'Le cerveau est occupé ailleurs : il réagit plus tard.' },
    { claim: '90 km/h = 25 m/s.', ar: '90 km/h = 25 m/s.', truth: true, code: 'kmh', why: '90 ÷ 3,6 = 25.' },
    { claim: 'La distance d’arrêt est la seule distance de freinage.', ar: 'مسافة التوقف هي مسافة الكبح وحدها.', truth: false, code: 'arret', why: 'On ajoute la distance parcourue pendant la réaction.' },
  ],
  ensemble: {
    intro: 'Karim roule en scooter à 36 km/h. Il réagit en 0,8 s ; avec des écouteurs à fond, 50 % plus lentement.', expr: '36 km/h · 0,8 s · + 50 %',
    steps: [
      { type: 'num', q: 'A. Vitesse = … m/s', ans: 10, traps: [[129.6, 'kmh'], [36, 'kmh']], hint: '36 ÷ 3,6.' },
      { type: 'num', q: 'B. Distance de réaction = … m', ans: 8, traps: [[10.8, 'dist'], [28.8, 'kmh']], hint: '10 × 0,8.' },
      { type: 'num', q: 'C. Temps avec écouteurs = … s', ans: 1.2, traps: [[50.8, 'pct'], [0.4, 'pct']], hint: '0,8 × 1,5.' },
      { type: 'num', q: 'D. Distance avec écouteurs = … m', ans: 12, traps: [[8, 'tel'], [43.2, 'kmh']], hint: '10 × 1,2.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle route',
    levels: [
      { label: 'Niveau 1 · km/h en m/s', make(R) { const v = R.pick([18, 36, 45, 54, 72, 90, 108, 126]);
        return numQ({ text: `Une voiture roule à ${v} km/h. Quelle est sa vitesse en m/s ?`, label: 'v', unit: 'm/s', ans: r2(v / 3.6),
          traps: [[r2(v * 3.6), 'kmh'], [r2(v / 60), 'kmh'], [v, 'kmh']], hint: `${v} ÷ 3,6.` }); } },
      { label: 'Niveau 2 · Distance de réaction', make(R) { const v = R.pick([10, 15, 20, 25]), t = R.pick([0.8, 1, 1.2, 1.5, 2]);
        return numQ({ text: `Vitesse : ${v} m/s. Temps de réaction : ${N(t)} s. Distance parcourue avant de freiner ?`, label: 'd', unit: 'm', ans: r2(v * t),
          traps: [[r2(v + t), 'dist'], [r2(v / t), 'dist']], hint: `${v} × ${N(t)}.` }); } },
      { label: 'Niveau 3 · Avec le téléphone', make(R) { const k = R.pick([36, 54, 72, 90]), t = R.pick([0.8, 1, 1.2]), p = R.pick([50, 100]);
        const t2 = r2(t * (1 + p / 100)), v = k / 3.6;
        return numQ({ text: `${k} km/h, réaction ${N(t)} s. En regardant son téléphone, la réaction augmente de ${p} %. Distance parcourue avant de freiner ?`, label: 'd', unit: 'm', ans: r2(v * t2),
          traps: [[r2(v * t), 'tel'], [r2(k * t2), 'kmh'], [r2(v * (t + p / 100)), 'pct']], hint: `${k} ÷ 3,6 = ${N(r2(v))} m/s ; ${N(t)} × ${N(1 + p / 100)} = ${N(t2)} s.` }); } },
    ],
  },
  life: {
    q: 'Un taxi roule à 72 km/h. Le chauffeur regarde son téléphone pendant 2 s. Combien de mètres parcourt-il sans regarder la route ?',
    ar: 'سيارة أجرة تسير بسرعة 72 km/h. ينظر السائق إلى هاتفه مدة 2 s. كم مترا يقطع دون أن ينظر إلى الطريق؟',
    label: 'd', unit: 'm', ans: 40, traps: [[144, 'kmh'], [22, 'dist']],
    hint: '72 ÷ 3,6 = 20 m/s ; 20 × 2. Toute la longueur d’une rue devant l’école.',
  },
  check: [
    { type: 'mcq', q: 'La fatigue au volant…', ar: 'التعب أثناء القيادة…', options: [['allonge le temps de réaction', ''], ['ne change rien', 'tel']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Distance d’arrêt = …', ar: 'مسافة التوقف = …', options: [['réaction + freinage', ''], ['freinage seulement', 'arret']] },
  ],
  pass: 4,
  challenge: { text: 'À 90 km/h, réaction 1 s, puis 40 m de freinage. Quelle est la distance d’arrêt ?', label: 'd', unit: 'm', ans: 65,
    hint: '90 ÷ 3,6 = 25 m/s ; 25 × 1 = 25 m ; 25 + 40.' },
  summary: [
    { text: 'Je convertis des km/h en m/s.', from: ['p0', 'c1'] },
    { text: 'Je calcule une distance de réaction.', from: ['p1', 'c2'] },
    { text: 'J’ajoute l’effet du téléphone.', from: ['p2', 'c3'] },
    { text: 'Je sais ce qui ralentit la réaction.', from: ['c0', 'c4', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 1000) / 1000).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  const BLUE = '#3a7fc2';
  /* the path of the message: receptor, sensory nerve, centre, motor nerve, muscle; k highlights a step */
  const path = (o = {}) => { const box = (x, lab, i) => G.rect(x, 70, 52, 34, { fill: o.k === i ? 'glow' : 'card', op: o.k === i ? 0.5 : 1, c: 'line', rx: 6, fx: o.k === i ? 'pulse' : null }) + G.text(x + 26, 92, lab, { size: 10 });
    const labs = o.labs || ['œil', 'nerf', 'cerveau', 'nerf', 'muscle']; let b = '';
    labs.forEach((l, i) => { b += box(8 + i * 62, l, i); if (i < labs.length - 1) b += G.arrow(60 + i * 62, 87, 70 + i * 62, 87, { c: i < 2 ? BLUE : 'heat', w: 2 }); });
    return G.svg(320, 150, b + G.text(85, 125, 'message sensitif', { size: 10, c: 'soft' }) + G.text(240, 125, 'ordre moteur', { size: 10, c: 'soft' }) +
      G.text(160, 40, o.t || '', { size: 13, bold: true, fx: pulse(o.t) }), { label: 'Le chemin du message nerveux' }); };
  /* reaction trials as bars, with the mean line when known */
  const trials = (a, o = {}) => { const W = 260 / a.length, mx = Math.max(...a, 300); let b = '';
    a.forEach((v, i) => { const h = v / mx * 100; b += G.rect(30 + i * W + 6, 130 - h, W - 12, h, { fill: 'glow', op: 0.5, c: 'glow' }) + G.text(30 + i * W + W / 2, 124 - h, `${v}`, { size: 11 }); });
    const m = a.reduce((x, y) => x + y, 0) / a.length, y = 130 - m / mx * 100;
    return G.svg(320, 165, G.line(25, 130, 295, 130, { c: 'soft' }) + b + (o.mean ? G.line(25, y, 295, y, { c: 'heat', w: 2, dash: 1 }) : '') +
      G.text(160, 150, 'essais (ms)', { size: 11, c: 'soft' }) + G.text(160, 22, o.t || 'moyenne : ? ms', { size: 13, bold: true, fx: pulse(o.t || '?') }), { label: 'Temps de réaction de chaque essai' }); };
  /* the falling ruler */
  const ruler = (o = {}) => G.svg(320, 170, G.rect(140, 20, 26, 130, { fill: 'card', c: 'ink', w: 1.6 }) + Array.from({ length: 12 }, (_, i) => G.line(140, 30 + i * 10, i % 5 ? 148 : 154, 30 + i * 10, { c: 'soft', w: 1 })).join('') +
    G.arrow(185, 40, 185, 110, { c: 'heat', w: 2.4, fx: 'drift' }) + G.text(200, 80, 'elle tombe', { size: 11, anchor: 'start', c: 'soft' }) +
    G.poly([[100, 120], [138, 112], [138, 134], [100, 140]], { fill: 'heat', op: 0.3, c: 'heat' }) + G.text(110, 160, 'la main se ferme', { size: 11, c: 'soft' }) +
    G.text(250, 140, o.t || '? ms', { size: 14, bold: true, fx: pulse(o.t || '?') }), { label: 'Une règle qui tombe entre les doigts' });
  /* a nerve fibre with distance and time */
  const fibre = (d, tt, o = {}) => G.svg(320, 150, G.circle(40, 75, 16, { fill: 'glow', op: 0.5, c: 'glow' }) + G.line(56, 75, 270, 75, { c: 'ink', w: 3 }) +
    Array.from({ length: 6 }, (_, i) => G.rect(70 + i * 34, 69, 26, 12, { fill: 'ok', op: 0.35, c: 'none', rx: 6 })).join('') + G.line(270, 75, 290, 60, { c: 'ink', w: 2 }) + G.line(270, 75, 290, 90, { c: 'ink', w: 2 }) +
    G.circle(90, 75, 6, { fill: 'heat', c: 'none', fx: 'drift' }) + G.text(160, 50, d, { size: 13, bold: true, fx: pulse(d) }) + G.text(160, 110, tt, { size: 13, bold: true, fx: pulse(tt) }) +
    G.text(160, 140, o.q ?? 'vitesse : ? m/s', { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Une fibre nerveuse : distance et durée du message' });
  /* the road: a car, the distance travelled during the reaction, then braking */
  const road = (v, tt, o = {}) => { const d1 = o.d1 ?? 15, d2 = o.d2 || 0, sc = 250 / Math.max(40, d1 + d2);
    return G.svg(320, 160, G.rect(20, 70, 290, 40, { fill: 'line', op: 0.35, c: 'none' }) + G.line(20, 90, 310, 90, { c: 'card', w: 2, dash: 1 }) +
      G.rect(24, 76, 26, 14, { fill: BLUE, op: 0.7, c: 'none', rx: 4 }) + G.rect(50, 70, d1 * sc, 6, { fill: 'heat', op: 0.7, c: 'none' }) + (d2 ? G.rect(50 + d1 * sc, 70, d2 * sc, 6, { fill: 'ok', op: 0.7, c: 'none' }) : '') +
      G.text(50 + d1 * sc / 2, 62, o.l1 ?? 'réaction : ? m', { size: 11, bold: true, fx: pulse(o.l1 ?? '?') }) + (d2 ? G.text(50 + d1 * sc + d2 * sc / 2, 128, o.l2 || 'freinage', { size: 11 }) : '') +
      G.text(160, 28, `${v} · ${tt}`, { size: 13, bold: true }) + G.text(160, 150, o.b || '', { size: 11, c: 'soft' }), { label: 'Distance parcourue pendant la réaction' }); };
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = path({ k: 0 }); T.keywords[1].fig = path({ k: 1 }); T.keywords[2].fig = path({ k: 2 }); T.keywords[3].fig = path({ k: 3 }); T.keywords[4].fig = path({ k: 4 });
    T.keywords[5].fig = ruler({ t: '≈ 200 ms' });
    T.target.fig = ruler();
    T.retiens[0].fig = path({ t: 'œil → cerveau → main' }); T.retiens[1].fig = trials([220, 180, 200, 190, 210], { mean: 1, t: 'moyenne : 200 ms' });
    T.prepare[2].fig = path({ k: 2, labs: ['œil', 'nerf', '?', 'nerf', 'main'] });
    T.example.fig = k => trials([220, 180, 200, 190, 210], { mean: k >= 2, t: k >= 3 ? '200 ms = 0,2 s' : k >= 2 ? 'moyenne : 200 ms' : k >= 1 ? 'somme : 1 000 ms' : 'moyenne : ? ms' });
    T.attention[0].fig = path({ k: 2 }); T.attention[2].fig = trials([230, 170, 260, 190], { t: 'des essais différents' });
    T.ensemble.fig = trials([230, 210, 250, 190]);
    wrap(P[0], v => ruler({ t: `${v[0]} ms = ? s` }));
    wrap(P[1], v => trials(v));
    wrap(P[2], v => trials([v[0], v[1]], { t: 'baisse : ? %' }));
    T.life.fig = road('penalty 25 m/s', '0,44 s', { d1: 11, l1: '11 m', b: 'le gardien réagit en 0,25 s' });
    T.challenge.fig = ruler({ t: '0,092 s = ? ms' });
    T.check[0].fig = path();
  }
  if (t === 2) {
    T.keywords[0].fig = fibre('neurone', '', { q: '' }); T.keywords[1].fig = fibre('1 m', '0,01 s', { q: '100 m/s' }); T.keywords[2].fig = fibre('des milliers de fibres', '', { q: '' });
    T.keywords[3].fig = fibre('signal électrique', '', { q: '' }); T.keywords[4].fig = fibre('1,2 m', '20 ms', { q: '60 m/s' }); T.keywords[5].fig = path({ k: 2, labs: ['peau', 'nerf', 'moelle', 'nerf', 'muscle'] });
    T.target.fig = fibre('0,9 m', '15 ms');
    T.retiens[0].fig = fibre('1,2 m', '0,02 s', { q: '60 m/s' }); T.retiens[1].fig = fibre('1,5 m', '50 m/s', { q: 'durée : 30 ms' });
    T.example.fig = k => fibre(k >= 1 ? '90 cm = 0,9 m' : '90 cm', k >= 2 ? '15 ms = 0,015 s' : '15 ms', { q: k >= 3 ? '60 m/s' : 'vitesse : ? m/s' });
    T.attention[0].fig = fibre('1,5 m', 'quelques ms', { q: 'pas instantané' }); T.attention[1].fig = fibre('0,6 m', '0,01 s', { q: '60 m/s ?' });
    T.ensemble.fig = fibre('girafe : 5 m', '50 m/s', { q: 'durée : ? ms' });
    wrap(P[0], v => fibre(`${n(v[0])} m`, `${n(v[1])} s`));
    wrap(P[1], v => fibre(`${v[0]} cm`, `${v[1]} ms`));
    wrap(P[2], v => fibre(`${n(v[0])} m`, `${v[1]} m/s`, { q: 'durée : ? ms' }));
    T.life.fig = fibre('0,8 m', '1 m/s', { q: 'durée : ? s' }); T.challenge.fig = fibre('1,8 m', '100 m/s', { q: 'durée : ? ms' });
  }
  if (t === 3) {
    T.keywords[0].fig = road('54 km/h', '1 s', { l1: '15 m' }); T.keywords[1].fig = road('54 km/h', '1 s', { l1: '15 m' }); T.keywords[2].fig = road('54 km/h', '1 s', { l1: '15 m', d2: 14 });
    T.keywords[3].fig = road('54 km/h', '1 s', { l1: '15 m', d2: 14, b: 'arrêt = réaction + freinage' }); T.keywords[4].fig = road('54 km/h', 'fatigué : 1,5 s', { d1: 22.5, l1: '22,5 m' }); T.keywords[5].fig = road('54 km/h', 'téléphone', { d1: 22.5 });
    T.target.fig = road('54 km/h', '1 s');
    T.retiens[0].fig = road('54 km/h = 15 m/s', '1 s', { l1: '15 m' }); T.retiens[1].fig = road('15 m/s', '1,5 s', { d1: 22.5, l1: '22,5 m' });
    T.example.fig = k => road(k >= 1 ? '54 km/h = 15 m/s' : '54 km/h', k >= 3 ? '1,5 s' : '1 s', { d1: k >= 3 ? 22.5 : 15, l1: k >= 3 ? '22,5 m' : k >= 2 ? '15 m' : '? m' });
    T.attention[0].fig = road('54 km/h', 'téléphone', { d1: 22.5 }); T.attention[2].fig = road('90 km/h', '1 s', { d1: 25, l1: '25 m', d2: 40, b: 'arrêt = ?' });
    T.ensemble.fig = road('36 km/h', '0,8 s', { d1: 8 });
    wrap(P[0], v => road(`${v[0]} km/h`, '? m/s', { d1: 10, l1: '' }));
    wrap(P[1], v => road(`${v[0]} m/s`, `${n(v[1])} s`, { d1: v[0] * v[1] }));
    wrap(P[2], v => road(`${v[0]} km/h`, `${n(v[1])} s + ${v[2]} %`, { d1: v[0] / 3.6 * v[1] * (1 + v[2] / 100) }));
    T.life.fig = road('72 km/h', '2 s sans regarder', { d1: 40 }); T.challenge.fig = road('90 km/h', '1 s', { d1: 25, d2: 40, l2: 'freinage 40 m', b: 'arrêt = ? m' });
  }
}

/* TASK:END */
