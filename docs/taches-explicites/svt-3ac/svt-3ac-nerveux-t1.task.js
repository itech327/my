/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La communication nerveuse', tache: 1, total: 3, app: 'svt',
    title: 'Mon temps de réaction', titleAr: 'زمن ردة فعلي',
    objective: 'Mesurer un temps de réaction, convertir les ms en s et calculer une moyenne.', objectiveAr: 'قياس زمن ردة الفعل وتحويل ms إلى s وحساب معدل.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Un temps de réaction visuel courant chez un adolescent : environ 0,2 s.' },
  misconceptions: {
    ms: { fr: '1 s = 1 000 ms : des ms aux s, on divise par 1 000.', ar: '1 s = 1 000 ms: من ms إلى s نقسم على 1 000.' },
    moyenne: { fr: 'Moyenne = somme des essais ÷ nombre d’essais.', ar: 'المعدل = مجموع المحاولات ÷ عدد المحاولات.' },
    pct: { fr: 'Baisse en % = (avant − après) ÷ avant × 100.', ar: 'نسبة الانخفاض = (قبل − بعد) ÷ قبل × 100.' },
    centre: { fr: 'L’œil ne commande pas la main : le message passe par le cerveau, qui envoie l’ordre au muscle.', ar: 'العين لا تأمر اليد: الرسالة تمر بالدماغ، وهو يرسل الأمر إلى العضلة.' },
    chemin: { fr: 'Récepteur → nerf sensitif → centre nerveux → nerf moteur → muscle.', ar: 'المستقبِل ← العصب الحسي ← المركز العصبي ← العصب الحركي ← العضلة.' },
  },
  keywords: [
    { fr: 'Récepteur', ar: 'المستقبِل', def: 'Organe des sens qui capte un stimulus : œil, peau, oreille.', ex: '' },
    { fr: 'Nerf sensitif', ar: 'العصب الحسي', def: 'Conduit le message du récepteur vers le centre nerveux.', ex: '' },
    { fr: 'Centre nerveux', ar: 'المركز العصبي', def: 'Cerveau ou moelle épinière : il traite et décide.', ex: '' },
    { fr: 'Nerf moteur', ar: 'العصب الحركي', def: 'Conduit l’ordre vers le muscle.', ex: '' },
    { fr: 'Effecteur', ar: 'المنفِّذ', def: 'Muscle qui répond.', ex: '' },
    { fr: 'Temps de réaction', ar: 'زمن ردة الفعل', def: 'Durée entre le stimulus et la réponse, environ 0,2 s.', ex: '' },
  ],
  prepare: [
    { q: '200 ms = ? s', ar: '200 ms = ؟ s', options: [['0,2 s', ''], ['2 s', 'ms']] },
    { q: 'Moyenne de 180 et 220 ?', ar: 'معدل 180 و220؟', options: [['200', ''], ['400', 'moyenne']] },
    { q: 'Qui ordonne à la main de se fermer ?', ar: 'من يأمر اليد بالانغلاق؟', options: [['le cerveau', ''], ['l’œil', 'centre']] },
  ],
  target: {
    task: 'Mesurer ton temps de réaction avec une règle qui tombe et calculer ta moyenne.',
    ar: 'قياس زمن ردة فعلك بمسطرة تسقط وحساب معدلك.',
    criteria: ['ms → s : ÷ 1 000.', 'Moyenne = somme ÷ nombre.', 'Baisse en % = écart ÷ avant × 100.'],
    method: ['Faire plusieurs essais.', 'Additionner les temps.', 'Diviser par le nombre d’essais.', 'Convertir en secondes.'],
  },
  retiens: [
    { title: 'Le chemin du message', ar: 'طريق الرسالة', lines: ['L’œil voit la règle tomber (récepteur).', 'Le nerf optique porte le message au cerveau, qui décide.', 'Un nerf moteur commande les muscles de la main.'],
      check: { q: 'Quel organe traite le message et décide ?', ar: 'أي عضو يعالج الرسالة ويقرر؟', options: [['le cerveau', ''], ['le muscle', 'chemin']] } },
    { title: 'Mesurer et calculer', ar: 'القياس والحساب', lines: ['Plusieurs essais, car un seul essai peut tromper.', 'Moyenne = somme ÷ nombre d’essais.', '220 + 180 + 200 + 190 + 210 = 1 000 ; 1 000 ÷ 5 = 200 ms = 0,2 s.'],
      check: { q: '250 ms = ? s', ar: '250 ms = ؟ s', options: [['0,25 s', ''], ['2,5 s', 'ms']] },
      blanks: [
        { text: '1 s = {0} ms.', answers: [0], code: 'ms' },
        { text: 'Moyenne = somme {0} nombre d’essais.', answers: [2], code: 'moyenne' },
        { text: 'Le message passe par {0} avant d’aller au muscle.', answers: [4], code: 'centre' },
      ],
      bank: ['1 000', '100', '÷', '×', 'le cerveau', 'l’œil'] },
  ],
  example: {
    intro: 'Reda rattrape une règle qui tombe cinq fois : 220, 180, 200, 190 et 210 ms. Calculer :', expr: 'son temps de réaction moyen, en ms puis en s',
    methods: [
      { name: 'Somme, moyenne, conversion', ar: 'المجموع والمعدل والتحويل', steps: [
        { predict: { q: 'Somme des essais ?', options: [['1 000 ms', ''], ['220 ms', 'moyenne']] }, op: '+', lines: ['220 + 180 + 200 + 190 + 210 = 1 000 ms'], why: '' },
        { predict: { q: 'Moyenne ?', options: [['200 ms', ''], ['1 000 ms', 'moyenne']] }, op: '÷ 5', lines: ['1 000 ÷ 5 = 200 ms'], why: 'Cinq essais.' },
        { op: '÷ 1 000', lines: ['200 ms = 0,2 s'], why: '' },
        { lines: ['En 0,2 s, le message va de l’œil au cerveau, puis du cerveau aux muscles de la main.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'C’est l’œil qui commande directement à la main de se fermer.', ar: 'العين هي التي تأمر اليد مباشرة بالانغلاق.', truth: false, code: 'centre', why: 'Le message passe d’abord par le cerveau.' },
    { claim: '0,25 s = 250 ms.', ar: '0,25 s = 250 ms.', truth: true, code: 'ms', why: '0,25 × 1 000 = 250.' },
    { claim: 'Un seul essai suffit pour connaître son temps de réaction.', ar: 'محاولة واحدة تكفي لمعرفة زمن ردة الفعل.', truth: false, code: 'moyenne', why: 'Les essais varient : on fait une moyenne.' },
  ],
  ensemble: {
    intro: 'Nour fait quatre essais : 230, 210, 250 et 190 ms. Amine a une moyenne de 0,18 s.', expr: '230 · 210 · 250 · 190 ms',
    steps: [
      { type: 'num', q: 'A. Somme = … ms', ans: 880, traps: [[250, 'moyenne']], hint: '230 + 210 + 250 + 190.' },
      { type: 'num', q: 'B. Moyenne de Nour = … ms', ans: 220, traps: [[176, 'moyenne'], [880, 'moyenne']], hint: '880 ÷ 4.' },
      { type: 'num', q: 'C. Moyenne de Nour = … s', ans: 0.22, traps: [[2.2, 'ms'], [22, 'ms']], hint: '220 ÷ 1 000.' },
      { type: 'num', q: 'D. Amine réagit plus vite de … ms', ans: 40, traps: [[0.04, 'ms'], [202, 'ms']], hint: '0,18 s = 180 ms ; 220 − 180.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle mesure',
    levels: [
      { label: 'Niveau 1 · Des ms aux s', make(R) { const m = R.int(15, 40) * 10;
        return numQ({ text: `Ton temps de réaction est de ${m} ms. Combien de secondes ?`, label: 't', unit: 's', ans: m / 1000,
          traps: [[m / 100, 'ms'], [m / 10, 'ms'], [m * 1000, 'ms']], hint: `${m} ÷ 1 000.` }); } },
      { label: 'Niveau 2 · La moyenne', make(R) { const k = R.pick([4, 5]), a = Array.from({ length: k }, () => R.int(16, 28) * 10), s = a.reduce((x, y) => x + y, 0);
        return numQ({ text: `Essais : ${a.join(' ; ')} ms. Temps de réaction moyen en ms ?`, label: 't', unit: 'ms', ans: r2(s / k),
          traps: [[s, 'moyenne'], [r2(s / (k + 1)), 'moyenne'], [Math.max(...a), 'moyenne']], hint: `Somme ${s}, puis ÷ ${k}.` }); } },
      { label: 'Niveau 3 · Progrès en %', make(R) { const [b, a] = R.pick([[250, 200], [300, 240], [240, 180], [200, 150], [320, 240], [250, 225], [300, 270], [280, 210]]);
        return numQ({ text: `Avant l’entraînement : ${b} ms. Après : ${a} ms. De quel pourcentage le temps a-t-il baissé ?`, label: 'p', unit: '%', ans: r2((b - a) / b * 100),
          traps: [[b - a, 'pct'], [r2((b - a) / a * 100), 'pct'], [r2(a / b * 100), 'pct']], hint: `(${b} − ${a}) ÷ ${b} × 100.` }); } },
    ],
  },
  life: {
    q: 'Un penalty part à 25 m/s et parcourt 11 m jusqu’au but, soit 0,44 s. Le gardien réagit en 0,25 s. Combien de secondes lui restent pour plonger ?',
    ar: 'تنطلق ضربة جزاء بسرعة 25 m/s وتقطع 11 m إلى المرمى، أي 0,44 s. يتفاعل الحارس في 0,25 s. كم ثانية تبقى له ليرتمي؟',
    label: 't', unit: 's', ans: 0.19, traps: [[0.69, 'moyenne'], [190, 'ms']],
    hint: '0,44 − 0,25. Voilà pourquoi les gardiens partent souvent avant le tir.',
  },
  check: [
    { type: 'mcq', q: 'Dans l’ordre, le message va…', ar: 'بالترتيب، تذهب الرسالة…', options: [['œil → nerf → cerveau → nerf → muscle', ''], ['œil → muscle → cerveau', 'chemin']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pourquoi fait-on plusieurs essais ?', ar: 'لماذا نقوم بعدة محاولات؟', options: [['pour une moyenne plus fiable', ''], ['pour fatiguer le cerveau', 'moyenne']] },
  ],
  pass: 4,
  challenge: { text: 'En athlétisme, un départ est jugé faux si la réaction dure moins de 100 ms. Un coureur réagit en 0,092 s. Combien de ms ? Le départ est-il valable ? Donne les ms.', label: 't', unit: 'ms', ans: 92,
    hint: '0,092 × 1 000 = 92 ms, moins de 100 : faux départ.' },
  summary: [
    { text: 'Je convertis des ms en s.', from: ['p0', 'c1'] },
    { text: 'Je calcule une moyenne d’essais.', from: ['p1', 'c2'] },
    { text: 'Je calcule un progrès en %.', from: ['p2', 'c3'] },
    { text: 'Je connais le chemin du message nerveux.', from: ['c0', 'c4', 'blanks'] } ],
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
