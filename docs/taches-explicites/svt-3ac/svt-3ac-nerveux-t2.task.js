/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La communication nerveuse', tache: 2, total: 3, app: 'svt',
    title: 'La vitesse du message nerveux', titleAr: 'سرعة الرسالة العصبية',
    objective: 'Calculer la vitesse du message nerveux, ou la durée de son trajet, avec v = d ÷ t.', objectiveAr: 'حساب سرعة الرسالة العصبية أو مدة مسارها بالعلاقة v = d ÷ t.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Vitesses arrondies : de 1 m/s (fibres de la douleur) à environ 100 m/s (fibres motrices rapides).' },
  misconceptions: {
    vitesse: { fr: 'Vitesse = distance ÷ durée : v = d ÷ t (m/s).', ar: 'السرعة = المسافة ÷ المدة: v = d ÷ t (m/s).' },
    unite: { fr: 'On calcule en mètres et en secondes : 1 m = 100 cm et 1 s = 1 000 ms.', ar: 'نحسب بالمتر والثانية: 1 m = 100 cm و1 s = 1 000 ms.' },
    duree: { fr: 'Durée = distance ÷ vitesse : t = d ÷ v.', ar: 'المدة = المسافة ÷ السرعة: t = d ÷ v.' },
    instant: { fr: 'Le message nerveux est rapide mais pas instantané : il met un temps mesurable.', ar: 'الرسالة العصبية سريعة لكنها ليست فورية: تستغرق وقتا قابلا للقياس.' },
    nerf: { fr: 'Un nerf est un faisceau de fibres nerveuses ; chaque fibre conduit le message dans un seul sens.', ar: 'العصب حزمة من الألياف العصبية؛ وكل ليف ينقل الرسالة في اتجاه واحد.' },
  },
  keywords: [
    { fr: 'Neurone', ar: 'العصبون', def: 'Cellule nerveuse : corps cellulaire et longue fibre.', ex: '' },
    { fr: 'Fibre nerveuse', ar: 'الليف العصبي', def: 'Prolongement du neurone qui conduit le message.', ex: '' },
    { fr: 'Nerf', ar: 'العصب', def: 'Faisceau de milliers de fibres nerveuses.', ex: '' },
    { fr: 'Message nerveux', ar: 'الرسالة العصبية', def: 'Signal électrique qui circule le long des fibres.', ex: '' },
    { fr: 'Vitesse de conduction', ar: 'سرعة النقل', def: 'De 1 à environ 100 m/s selon la fibre.', ex: '' },
    { fr: 'Moelle épinière', ar: 'النخاع الشوكي', def: 'Centre nerveux dans la colonne vertébrale.', ex: '' },
  ],
  prepare: [
    { q: '1,2 ÷ 0,02 = ?', ar: '1,2 ÷ 0,02 = ؟', options: [['60', ''], ['0,024', 'vitesse']] },
    { q: '20 ms = ? s', ar: '20 ms = ؟ s', options: [['0,02 s', ''], ['0,2 s', 'unite']] },
    { q: '90 cm = ? m', ar: '90 cm = ؟ m', options: [['0,9 m', ''], ['9 m', 'unite']] },
  ],
  target: {
    task: 'Calculer à quelle vitesse un message nerveux traverse ton corps.',
    ar: 'حساب السرعة التي تعبر بها رسالة عصبية جسمك.',
    criteria: ['Distances en m, durées en s.', 'v = d ÷ t.', 't = d ÷ v, puis en ms si besoin.'],
    method: ['Convertir cm → m et ms → s.', 'Choisir la bonne relation.', 'Calculer.', 'Vérifier l’ordre de grandeur (1 à 100 m/s).'],
  },
  retiens: [
    { title: 'Calculer une vitesse', ar: 'حساب سرعة', lines: ['v = d ÷ t, avec d en m et t en s.', '1,2 m en 20 ms = 0,02 s : 1,2 ÷ 0,02 = 60 m/s.', 'De 1 m/s (douleur) à 100 m/s (muscles).'],
      check: { q: '1 m en 0,01 s. Vitesse ?', ar: '1 m في 0,01 s. السرعة؟', options: [['100 m/s', ''], ['0,01 m/s', 'vitesse']] } },
    { title: 'Calculer une durée', ar: 'حساب مدة', lines: ['t = d ÷ v.', '1,5 m à 50 m/s : 1,5 ÷ 50 = 0,03 s = 30 ms.', 'Rapide, mais pas instantané.'],
      check: { q: '2 m à 100 m/s. Durée ?', ar: '2 m بسرعة 100 m/s. المدة؟', options: [['0,02 s', ''], ['200 s', 'duree']] },
      blanks: [
        { text: 'v = d {0} t.', answers: [0], code: 'vitesse' },
        { text: '1 s = {0} ms.', answers: [2], code: 'unite' },
        { text: 'Le message nerveux est rapide mais pas {0}.', answers: [4], code: 'instant' },
      ],
      bank: ['÷', '×', '1 000', '100', 'instantané', 'électrique'] },
  ],
  example: {
    intro: 'Le message nerveux va du doigt de Reda à sa moelle épinière : 90 cm en 15 ms. Calculer :', expr: 'la vitesse du message',
    methods: [
      { name: 'Convertir puis diviser', ar: 'التحويل ثم القسمة', steps: [
        { predict: { q: '90 cm = ?', options: [['0,9 m', ''], ['9 m', 'unite']] }, op: '÷ 100', lines: ['90 cm = 0,9 m'], why: '' },
        { predict: { q: '15 ms = ?', options: [['0,015 s', ''], ['0,15 s', 'unite']] }, op: '÷ 1 000', lines: ['15 ms = 0,015 s'], why: '' },
        { op: '0,9 ÷ 0,015', lines: ['v = 0,9 ÷ 0,015 = 60 m/s'], why: 'v = d ÷ t.' },
        { lines: ['60 m/s, soit 216 km/h : plus vite qu’une voiture sur l’autoroute.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Le message nerveux arrive instantanément au cerveau.', ar: 'تصل الرسالة العصبية إلى الدماغ فورا.', truth: false, code: 'instant', why: 'Il met quelques ms à quelques dixièmes de s.' },
    { claim: '0,6 m en 0,01 s font 60 m/s.', ar: '0,6 m في 0,01 s تعطي 60 m/s.', truth: true, code: 'vitesse', why: '0,6 ÷ 0,01 = 60.' },
    { claim: 'Un nerf est une seule cellule.', ar: 'العصب خلية واحدة.', truth: false, code: 'nerf', why: 'C’est un faisceau de milliers de fibres.' },
  ],
  ensemble: {
    intro: 'Chez une girafe, le message va du pied au cerveau sur 5 m, à 50 m/s. Chez Hiba : 1,5 m à la même vitesse.', expr: 'girafe 5 m · Hiba 1,5 m · 50 m/s',
    steps: [
      { type: 'num', q: 'A. Durée chez la girafe = … s', ans: 0.1, traps: [[250, 'duree'], [10, 'duree']], hint: '5 ÷ 50.' },
      { type: 'num', q: 'B. Durée chez la girafe = … ms', ans: 100, traps: [[0.1, 'unite'], [10, 'unite']], hint: '0,1 × 1 000.' },
      { type: 'num', q: 'C. Durée chez Hiba = … ms', ans: 30, traps: [[75, 'duree'], [0.03, 'unite']], hint: '1,5 ÷ 50 = 0,03 s.' },
      { type: 'num', q: 'D. Le message de la girafe met … ms de plus', ans: 70, traps: [[130, 'duree']], hint: '100 − 30.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau message',
    levels: [
      { label: 'Niveau 1 · Une vitesse', make(R) { const [d, t] = R.pick([[1, 0.02], [1.2, 0.02], [0.9, 0.01], [1.5, 0.025], [0.8, 0.02], [1, 0.0125], [2, 0.04], [0.6, 0.01]]);
        return numQ({ text: `Un message nerveux parcourt ${N(d)} m en ${N(t)} s. Quelle est sa vitesse ?`, label: 'v', unit: 'm/s', ans: r2(d / t),
          traps: [[d * t, 'vitesse'], [r2(t / d), 'vitesse']], hint: `${N(d)} ÷ ${N(t)}.` }); } },
      { label: 'Niveau 2 · Avec des cm et des ms', make(R) { const [d, t] = R.pick([[60, 10], [80, 10], [90, 15], [100, 20], [120, 20], [60, 15], [80, 20], [120, 15]]);
        return numQ({ text: `Un message parcourt ${d} cm en ${t} ms. Vitesse en m/s ?`, label: 'v', unit: 'm/s', ans: r2(d / 100 / (t / 1000)),
          traps: [[r2(d / t), 'unite'], [r2(d / 100 / t), 'unite'], [r2(d / (t / 1000)), 'unite']], hint: `${d} cm = ${N(d / 100)} m ; ${t} ms = ${N(t / 1000)} s.` }); } },
      { label: 'Niveau 3 · Une durée', make(R) { const [d, v] = R.pick([[1, 50], [1.2, 60], [1.5, 50], [2, 100], [1.5, 60], [1.2, 50], [2, 50], [0.9, 30]]);
        return numQ({ text: `Le message parcourt ${N(d)} m à ${v} m/s. Durée du trajet en ms ?`, label: 't', unit: 'ms', ans: r2(d / v * 1000),
          traps: [[r2(d / v), 'unite'], [r2(d * v), 'duree'], [r2(v / d), 'duree']], hint: `${N(d)} ÷ ${v} s, puis × 1 000.` }); } },
    ],
  },
  life: {
    q: 'Tu touches une casserole brûlante. Le message de douleur parcourt 0,8 m à 1 m/s seulement. Combien de secondes avant de sentir la brûlure ?',
    ar: 'تلمس قدرا ساخنا جدا. رسالة الألم تقطع 0,8 m بسرعة 1 m/s فقط. كم ثانية قبل أن تحس بالحرق؟',
    label: 't', unit: 's', ans: 0.8, traps: [[800, 'unite'], [1.25, 'duree']],
    hint: '0,8 ÷ 1. Ta main s’est déjà retirée : le réflexe passe par des fibres rapides et la moelle épinière.',
  },
  check: [
    { type: 'mcq', q: 'Un nerf est…', ar: 'العصب هو…', options: [['un faisceau de fibres nerveuses', ''], ['un seul neurone', 'nerf']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Le message nerveux est…', ar: 'الرسالة العصبية…', options: [['rapide mais pas instantané', ''], ['instantané', 'instant']] },
  ],
  pass: 4,
  challenge: { text: 'Le message va de ton orteil à ton cerveau sur 1,8 m, à 100 m/s. Combien de ms ?', label: 't', unit: 'ms', ans: 18,
    hint: '1,8 ÷ 100 = 0,018 s.' },
  summary: [
    { text: 'Je calcule une vitesse v = d ÷ t.', from: ['p0', 'c1'] },
    { text: 'Je convertis cm et ms avant de calculer.', from: ['p1', 'c2'] },
    { text: 'Je calcule une durée t = d ÷ v.', from: ['p2', 'c3'] },
    { text: 'Je sais ce qu’est un nerf.', from: ['c0', 'c4', 'blanks'] } ],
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
