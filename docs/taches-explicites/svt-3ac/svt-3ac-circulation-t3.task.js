/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La circulation sanguine', tache: 3, total: 3, app: 'svt',
    title: 'Le tour du corps en une minute', titleAr: 'دورة الجسم في دقيقة',
    objective: 'Estimer le volume de sang d’une personne et le temps que met le sang pour faire un tour complet.', objectiveAr: 'تقدير حجم دم شخص والمدة التي يستغرقها الدم لإنجاز دورة كاملة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Repère arrondi : environ 75 mL de sang par kilogramme de masse ; le temps d’un tour est une moyenne.' },
  misconceptions: {
    masse: { fr: 'Volume de sang ≈ 75 mL × masse en kg : on multiplie.', ar: 'حجم الدم ≈ 75 mL × الكتلة بالكيلوغرام: نضرب.' },
    ml: { fr: '1 L = 1 000 mL : pour passer des mL aux L, on divise par 1 000.', ar: '1 L = 1 000 mL: للانتقال من mL إلى L نقسم على 1 000.' },
    circuit: { fr: 'Temps d’un tour = volume de sang ÷ débit : plus le débit est grand, plus le tour est rapide.', ar: 'مدة الدورة = حجم الدم ÷ الصبيب: كلما كبر الصبيب صارت الدورة أسرع.' },
    double: { fr: 'Circulation double : cœur → poumons → cœur, puis cœur → organes → cœur.', ar: 'دوران مزدوج: القلب ← الرئتان ← القلب، ثم القلب ← الأعضاء ← القلب.' },
    sec: { fr: '1 min = 60 s : 0,9 min = 0,9 × 60 = 54 s, pas 90 s.', ar: '1 min = 60 s: 0,9 min = 0,9 × 60 = 54 s، وليس 90 s.' },
    sens: { fr: 'Une artère part du cœur ; l’artère pulmonaire transporte du sang pauvre en dioxygène vers les poumons.', ar: 'الشريان ينطلق من القلب؛ والشريان الرئوي ينقل دما فقيرا من ثنائي الأكسجين إلى الرئتين.' },
  },
  keywords: [
    { fr: 'Sang', ar: 'الدم', def: 'Liquide qui transporte dioxygène, nutriments et déchets.', ex: '' },
    { fr: 'Volume sanguin', ar: 'حجم الدم', def: 'Environ 75 mL par kilogramme de masse.', ex: '' },
    { fr: 'Circulation pulmonaire', ar: 'الدوران الرئوي', def: 'Cœur → poumons → cœur : le sang se charge en O₂.', ex: '' },
    { fr: 'Circulation générale', ar: 'الدوران العام', def: 'Cœur → organes → cœur : le sang livre O₂ et nutriments.', ex: '' },
    { fr: 'Circulation double', ar: 'الدوران المزدوج', def: 'Le sang passe deux fois par le cœur à chaque tour.', ex: '' },
    { fr: 'Temps d’un tour', ar: 'مدة الدورة', def: 'Volume de sang ÷ débit cardiaque.', ex: '' },
  ],
  prepare: [
    { q: '75 × 60 = ?', ar: '75 × 60 = ؟', options: [['4 500', ''], ['135', 'masse']] },
    { q: '4,5 ÷ 5 = ?', ar: '4,5 ÷ 5 = ؟', options: [['0,9', ''], ['22,5', 'circuit']] },
    { q: '0,9 min = ? s', ar: '0,9 min = ؟ s', options: [['54 s', ''], ['90 s', 'sec']] },
  ],
  target: {
    task: 'Calculer combien de sang tu as, et en combien de temps il fait le tour de ton corps.',
    ar: 'حساب كمية الدم التي لديك، والمدة التي يدور فيها حول جسمك.',
    criteria: ['V ≈ 75 mL × masse.', 'Temps = V ÷ débit.', 'Je convertis en L et en secondes.'],
    method: ['Multiplier la masse par 75 mL.', 'Convertir en litres.', 'Diviser par le débit (L/min).', 'Multiplier par 60 pour avoir des secondes.'],
  },
  retiens: [
    { title: 'Le volume de sang', ar: 'حجم الدم', lines: ['Environ 75 mL de sang par kilogramme.', 'V = 75 × masse (mL), puis ÷ 1 000 pour des litres.', '60 kg : 75 × 60 = 4 500 mL = 4,5 L.'],
      check: { q: '40 kg. Volume de sang ?', ar: '40 kg. حجم الدم؟', options: [['3 L', ''], ['115 mL', 'masse']] } },
    { title: 'Le temps d’un tour', ar: 'مدة الدورة', lines: ['Tout le sang passe par le cœur : temps = V ÷ débit.', '4,5 L ÷ 5 L/min = 0,9 min = 54 s.', 'À chaque tour, le sang passe deux fois par le cœur.'],
      check: { q: 'Le débit double. Le temps d’un tour…', ar: 'الصبيب يتضاعف. مدة الدورة…', options: [['est divisé par 2', ''], ['double aussi', 'circuit']] },
      blanks: [
        { text: 'Volume de sang ≈ 75 mL {0} masse.', answers: [0], code: 'masse' },
        { text: 'Temps d’un tour = volume {0} débit.', answers: [2], code: 'circuit' },
        { text: 'À chaque tour, le sang passe {0} fois par le cœur.', answers: [4], code: 'double' },
      ],
      bank: ['×', '+', '÷', '−', 'deux', 'une'] },
  ],
  example: {
    intro: 'Ilyas pèse 52 kg ; son cœur pompe 5,2 L par minute. Calculer :', expr: 'son volume de sang et le temps d’un tour',
    methods: [
      { name: 'Volume puis temps', ar: 'الحجم ثم المدة', steps: [
        { predict: { q: 'Volume de sang en mL ?', options: [['3 900 mL', ''], ['127 mL', 'masse']] }, op: '75 × 52', lines: ['75 × 52 = 3 900 mL = 3,9 L'], why: '' },
        { predict: { q: 'Temps d’un tour ?', options: [['0,75 min', ''], ['20,28 min', 'circuit']] }, op: '3,9 ÷ 5,2', lines: ['3,9 ÷ 5,2 = 0,75 min'], why: 'Volume ÷ débit.' },
        { op: '× 60', lines: ['0,75 × 60 = 45 s'], why: '' },
        { lines: ['Une goutte de sang d’Ilyas fait le tour de son corps en 45 secondes environ.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Toutes les artères transportent du sang riche en dioxygène.', ar: 'كل الشرايين تنقل دما غنيا بثنائي الأكسجين.', truth: false, code: 'sens', why: 'L’artère pulmonaire conduit du sang pauvre en O₂ vers les poumons.' },
    { claim: 'Un adolescent de 60 kg a environ 4,5 L de sang.', ar: 'مراهق كتلته 60 kg لديه حوالي 4,5 L من الدم.', truth: true, code: 'masse', why: '75 × 60 = 4 500 mL.' },
    { claim: 'Si le débit double, le tour du corps prend deux fois plus de temps.', ar: 'إذا تضاعف الصبيب تستغرق الدورة ضعف المدة.', truth: false, code: 'circuit', why: 'Il prend deux fois moins de temps.' },
  ],
  ensemble: {
    intro: 'Nour pèse 60 kg ; au repos, son cœur pompe 5 L par minute.', expr: '60 kg · 5 L/min',
    steps: [
      { type: 'num', q: 'A. Volume de sang = … mL', ans: 4500, traps: [[135, 'masse']], hint: '75 × 60.' },
      { type: 'num', q: 'B. Volume de sang = … L', ans: 4.5, traps: [[45, 'ml'], [450, 'ml']], hint: '4 500 ÷ 1 000.' },
      { type: 'num', q: 'C. Temps d’un tour = … min', ans: 0.9, traps: [[22.5, 'circuit'], [1.11, 'circuit']], hint: '4,5 ÷ 5.' },
      { type: 'num', q: 'D. Temps d’un tour = … s', ans: 54, traps: [[90, 'sec'], [9, 'sec']], hint: '0,9 × 60.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle personne',
    levels: [
      { label: 'Niveau 1 · Le volume de sang', make(R) { const m = R.int(20, 40) * 2;
        return numQ({ text: `Une personne pèse ${m} kg. Environ combien de litres de sang a-t-elle (75 mL par kg) ?`, label: 'V', unit: 'L', ans: r2(75 * m / 1000),
          traps: [[75 * m, 'ml'], [75 + m, 'masse'], [r2(75 * m / 100), 'ml']], hint: `75 × ${m} mL, puis ÷ 1 000.` }); } },
      { label: 'Niveau 2 · Le temps d’un tour', make(R) { const [V, D] = R.pick([[5, 5], [4.5, 6], [6, 4], [4, 5], [5.4, 6], [3, 4], [4.8, 6], [3.6, 4]]);
        return numQ({ text: `Volume de sang : ${N(V)} L ; débit cardiaque : ${N(D)} L/min. En combien de secondes le sang fait-il un tour ?`, label: 't', unit: 's', ans: r2(V / D * 60),
          traps: [[r2(V * D), 'circuit'], [r2(D / V * 60), 'circuit'], [r2(V / D), 'ml']], hint: `${N(V)} ÷ ${N(D)} min, puis × 60.` }); } },
      { label: 'Niveau 3 · Des tours par jour', make(R) { const [V, D] = R.pick([[5, 5], [5, 6], [5, 4], [4.5, 4.5], [4, 5], [6, 6], [4.8, 6]]);
        return numQ({ text: `Une personne a ${N(V)} L de sang ; son cœur pompe ${N(D)} L par minute. Combien de tours complets son sang fait-il en une journée (1 440 min) ?`, label: 'n', unit: 'tours', ans: r2(D * 1440 / V),
          traps: [[r2(D * 1440), 'circuit'], [r2(V * 1440 / D), 'circuit']], hint: `Tours par minute : ${N(D)} ÷ ${N(V)} ; puis × 1 440.` }); } },
    ],
  },
  life: {
    q: 'Saïd, 60 kg, donne 450 mL de sang. Quel pourcentage de son volume de sang a-t-il donné ?',
    ar: 'سعيد، 60 kg، تبرع بـ 450 mL من الدم. ما النسبة المئوية التي تبرع بها من حجم دمه؟',
    label: 'p', unit: '%', ans: 10, traps: [[0.1, 'masse'], [1, 'ml']],
    hint: 'Volume : 75 × 60 = 4 500 mL ; 450 ÷ 4 500 × 100. Le corps le reconstitue en quelques semaines.',
  },
  check: [
    { type: 'mcq', q: 'Le sang pauvre en O₂ va du cœur aux poumons par…', ar: 'الدم الفقير من ثنائي الأكسجين يذهب من القلب إلى الرئتين عبر…', options: [['l’artère pulmonaire', ''], ['l’aorte', 'sens']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'À chaque tour complet, le sang passe par le cœur…', ar: 'في كل دورة كاملة يمر الدم بالقلب…', options: [['deux fois', ''], ['une fois', 'double']] },
  ],
  pass: 4,
  challenge: { text: 'Pendant une course, le débit d’Ilyas monte à 15,6 L/min ; il a 3,9 L de sang. En combien de secondes le sang fait-il un tour ?', label: 't', unit: 's', ans: 15,
    hint: '3,9 ÷ 15,6 = 0,25 min.' },
  summary: [
    { text: 'J’estime un volume de sang.', from: ['p0', 'c1'] },
    { text: 'Je calcule le temps d’un tour.', from: ['p1', 'c2'] },
    { text: 'Je calcule des tours par jour.', from: ['p2', 'c3'] },
    { text: 'Je connais la circulation double.', from: ['c0', 'c4', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  const heartP = (x, y, s, o = {}) => G.poly([[x, y + 50 * s], [x - 40 * s, y + 12 * s], [x - 40 * s, y - 10 * s], [x - 20 * s, y - 24 * s], [x, y - 8 * s], [x + 20 * s, y - 24 * s], [x + 40 * s, y - 10 * s], [x + 40 * s, y + 12 * s]], { fill: 'heat', op: 0.55, c: 'heat', w: 2.2, fx: o.fx === undefined ? 'pulse' : o.fx });
  /* the heart as a pump: beats per minute × volume per beat */
  const pump = (f, v, o = {}) => G.svg(320, 170, heartP(70, 75, 1) + G.text(70, 158, `${f} battements/min`, { size: 13, bold: true }) +
    G.arrow(120, 75, 175, 75, { c: 'heat', w: 2.6, fx: 'drift' }) + G.text(148, 64, `${v} mL`, { size: 13 }) + G.text(148, 100, 'à chaque fois', { size: 11, c: 'soft' }) +
    G.rect(195, 40, 90, 90, { c: 'ink', w: 2, rx: 6 }) + G.rect(197, 82, 86, 46, { fill: 'heat', op: 0.4, c: 'none' }) + G.text(240, 155, 'en 1 minute', { size: 12, c: 'soft' }) +
    G.text(240, 70, o.q ?? '? ', { size: 14, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Le cœur, une pompe : battements par minute et volume par battement' });
  /* litres pumped over a duration, as a row of 5 L jerrycans */
  const cans = (D, m, o = {}) => { const tot = D * m, k = Math.min(10, Math.max(1, Math.round(tot / Math.max(5, tot / 10)))); let b = '';
    for (let i = 0; i < k; i++) b += G.rect(25 + i * 28, 60, 22, 40, { fill: 'heat', op: 0.35, c: 'heat', rx: 3 });
    return G.svg(320, 150, b + G.text(160, 36, `${n(D)} L par minute`, { size: 14, bold: true }) + G.text(160, 128, o.d || `pendant ${S3(m)} min`, { size: 13 }) +
      G.text(160, 146, o.q ?? '? L', { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Volume de sang pompé pendant une durée' }); };
  /* pulse strip: b beats during t seconds */
  const strip = (b, tt, o = {}) => { const W = 270, x0 = 25; let path = `M${x0} 80`;
    for (let i = 0; i < b; i++) { const x = x0 + (i + 0.5) * W / b; path += `L${x - 4} 80L${x - 1} 40L${x + 2} 100L${x + 5} 80`; }
    return G.svg(320, 150, `<path d="${path}L${x0 + W} 80" fill="none" stroke="var(--heat)" stroke-width="2" stroke-linejoin="round"/>` + G.line(x0, 120, x0 + W, 120, { c: 'soft' }) +
      G.text(x0, 138, '0 s', { size: 11, anchor: 'start', c: 'soft' }) + G.text(x0 + W, 138, `${tt} s`, { size: 11, anchor: 'end', c: 'soft' }) + G.text(160, 24, `${b} battements en ${tt} s`, { size: 13, bold: true }) +
      G.text(160, 140, o.q ?? '? bpm', { size: 13, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Battements comptés au pouls' }); };
  /* heart-rate scale 40 to 230 bpm with marks */
  const scale = (marks, o = {}) => { const X = v => 25 + (v - 40) / 190 * 270;
    let b = G.rect(25, 70, 270, 18, { fill: 'card', c: 'line', rx: 9 });
    if (o.zone) b += G.rect(X(o.zone[0]), 70, X(o.zone[1]) - X(o.zone[0]), 18, { fill: 'glow', op: 0.5, c: 'none', rx: 9 });
    marks.forEach(([v, lab, hi, pos], i) => { const x = X(v === null ? pos : v), up = i % 2 === 0; b += G.line(x, 62, x, 96, { c: hi ? 'heat' : 'ink', w: 2.4 }) +
      G.text(x, up ? 54 : 114, `${v === null ? '?' : v}`, { size: 13, bold: true, fx: v === null ? 'pulse' : null }) + G.text(x, up ? 38 : 130, lab, { size: 11, c: 'soft' }); });
    return G.svg(320, 150, b + G.text(160, 146, 'battements par minute', { size: 11, c: 'soft' }), { label: 'Fréquences cardiaques sur une échelle' }); };
  const S = (v, lab, hi, pos = 150) => [v, lab, hi, pos];
  /* a body silhouette and its blood volume */
  const body = (m, o = {}) => G.svg(320, 180, G.circle(80, 35, 16, { c: 'ink' }) + G.poly([[60, 55], [100, 55], [110, 120], [96, 120], [92, 170], [68, 170], [64, 120], [50, 120]], { c: 'ink', fill: 'card' }) +
    G.text(80, 100, `${m} kg`, { size: 13, bold: true }) + G.arrow(120, 95, 170, 95, { c: 'soft', w: 2 }) + G.text(145, 85, '× 75 mL', { size: 12 }) +
    G.rect(190, 40, 80, 110, { c: 'ink', w: 2, rx: 8 }) + G.rect(192, 80, 76, 68, { fill: 'heat', op: 0.45, c: 'none' }) + G.text(230, 172, 'sang', { size: 12, c: 'soft' }) +
    G.text(230, 70, o.q ?? '? L', { size: 14, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Masse du corps et volume de sang' });
  /* the double circulation: lungs above, organs below, the heart in the middle */
  const loop = (o = {}) => G.svg(320, 200, G.rect(110, 10, 100, 34, { fill: 'blue', op: 0.25, c: 'blue', rx: 10 }) + G.text(160, 32, 'poumons', { size: 12 }) +
    G.rect(110, 156, 100, 34, { fill: 'ok', op: 0.25, c: 'ok', rx: 10 }) + G.text(160, 178, 'organes', { size: 12 }) + heartP(160, 92, 0.6, { fx: null }) +
    G.poly([[130, 75], [80, 75], [80, 27]], { open: 1, c: '#3a7fc2', w: 2.4, fx: o.k === 1 ? 'pulse' : null }) + G.arrow(80, 27, 108, 27, { c: '#3a7fc2', w: 2.4 }) +
    G.poly([[212, 27], [240, 27], [240, 75]], { open: 1, c: 'heat', w: 2.4, fx: o.k === 1 ? 'pulse' : null }) + G.arrow(240, 75, 190, 75, { c: 'heat', w: 2.4 }) +
    G.poly([[190, 110], [255, 110], [255, 173]], { open: 1, c: 'heat', w: 2.4, fx: o.k === 2 ? 'pulse' : null }) + G.arrow(255, 173, 212, 173, { c: 'heat', w: 2.4 }) +
    G.poly([[108, 173], [65, 173], [65, 110]], { open: 1, c: '#3a7fc2', w: 2.4, fx: o.k === 2 ? 'pulse' : null }) + G.arrow(65, 110, 130, 110, { c: '#3a7fc2', w: 2.4 }) +
    G.text(10, 196, 'rouge : riche en O₂ · bleu : pauvre en O₂', { size: 10, c: 'soft', anchor: 'start' }) +
    G.text(290, 100, o.t || '', { size: 13, bold: true, fx: pulse(o.t) }), { label: 'Circulation double : poumons et organes' });
  /* blood volume divided by flow: one tour */
  const tour = (V, D, o = {}) => G.svg(320, 160, G.rect(30, 40, Math.min(260, V * 45), 34, { fill: 'heat', op: 0.45, c: 'heat', rx: 4 }) + G.text(30 + Math.min(260, V * 45) / 2, 62, `${n(V)} L de sang`, { size: 13, bold: true }) +
    G.rect(30, 92, Math.min(260, D * 45), 24, { fill: 'glow', op: 0.4, c: 'glow', dash: 1, rx: 4 }) + G.text(30 + Math.min(260, D * 45) / 2, 109, `${n(D)} L en 1 min`, { size: 12 }) +
    G.text(160, 148, o.q ?? 'un tour : ? s', { size: 14, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Volume de sang et débit : le temps d’un tour' });
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = pump(70, 70); T.keywords[1].fig = pump(70, 70, { q: '' }); T.keywords[2].fig = loop({ k: 2 }); T.keywords[3].fig = loop({ k: 2 });
    T.keywords[4].fig = strip(18, 15, { q: '72 bpm' }); T.keywords[5].fig = pump(70, 70, { q: '4,9 L' });
    T.target.fig = cans(5, 1440, { d: 'pendant une journée' });
    T.retiens[0].fig = pump(70, 70, { q: '4 900 mL' }); T.retiens[1].fig = cans(5, 60, { d: 'pendant 1 heure' });
    T.example.fig = k => k >= 3 ? cans(5.04, 60, { d: 'pendant 1 heure', q: k >= 4 ? '302,4 L' : '? L' }) : pump(72, 70, { q: k >= 2 ? '5,04 L' : k >= 1 ? '5 040 mL' : '?' });
    T.attention[0].fig = loop({ k: 2 }); T.attention[1].fig = pump(160, 110, { q: '× 3 !' });
    T.ensemble.fig = pump(75, 80);
    wrap(P[0], v => pump(v[0], v[1])); wrap(P[1], v => pump(v[0], v[1], { q: '? L' }));
    wrap(P[2], (v, q) => cans(v[0], /journée/.test(q.text) ? 1440 : v[1] === 30 ? 30 : v[1] * 60, { d: 'pendant ' + q.text.match(/litres en (.*) \?/)[1] }));
    T.life.fig = pump(160, 110, { q: '? L' }); T.challenge.fig = cans(5, 200, { d: 'une citerne de 1 000 L', q: '? min' });
    T.check[0].fig = loop({ k: 2 });
  }
  if (t === 2) {
    T.keywords[0].fig = strip(19, 15, { q: '' }); T.keywords[1].fig = strip(19, 15, { q: '76 bpm' });
    T.keywords[2].fig = scale([S(60, 'repos'), S(80, '')], { zone: [60, 80] }); T.keywords[3].fig = scale([S(76, 'repos'), S(206, 'max à 14 ans', 1)]);
    T.keywords[4].fig = scale([S(76, 'repos'), S(165, 'effort', 1)], { zone: [124, 165] }); T.keywords[5].fig = scale([S(164, 'fin de course', 1), S(130, '1 min après')]);
    T.target.fig = scale([S(null, 'repos', 0, 75), S(null, 'max', 1, 205)]);
    T.retiens[0].fig = strip(19, 15, { q: '× 4 = 76 bpm' }); T.retiens[1].fig = scale([S(205, 'max à 15 ans', 1), S(123, '60 %'), S(164, '80 %')], { zone: [123, 164] });
    T.example.fig = k => scale([S(k >= 1 ? 76 : null, 'repos', 0, 76), S(k >= 2 ? 206 : null, 'max', 1, 206), S(k >= 3 ? 144 : null, '70 %', 0, 144)], { zone: k >= 3 ? [124, 144] : null });
    T.attention[0].fig = scale([S(206, '14 ans', 1), S(180, '40 ans')]); T.attention[1].fig = strip(20, 15, { q: '80 bpm ?' }); T.attention[2].fig = scale([S(190, 'course', 1), S(100, 'quelques min après')]);
    T.ensemble.fig = strip(18, 15);
    wrap(P[0], v => strip(v[0], v[1])); wrap(P[1], (v, q) => { const a = v[v.length - 1]; return scale([S(220, 'repère'), S(null, `${a} ans`, 1, 140)]); });
    wrap(P[2], v => scale([S(220 - v[0], `max à ${v[0]} ans`, 1), S(null, `${v[1]} %`)], { zone: [Math.round((220 - v[0]) * 0.6), 220 - v[0]] }));
    T.life.fig = scale([S(205, 'toi, 15 ans'), S(null, 'grand-père', 1)]);
    T.challenge.fig = strip(17, 15, { q: '70 par minute · 1 jour ?' });
  }
  if (t === 3) {
    T.keywords[0].fig = loop(); T.keywords[1].fig = body(60, { q: '4,5 L' }); T.keywords[2].fig = loop({ k: 1 }); T.keywords[3].fig = loop({ k: 2 });
    T.keywords[4].fig = loop({ k: 1, t: '× 2' }); T.keywords[5].fig = tour(4.5, 5, { q: 'un tour : 54 s' });
    T.target.fig = body(52);
    T.retiens[0].fig = body(60, { q: '4,5 L' }); T.retiens[1].fig = tour(4.5, 5, { q: '0,9 min = 54 s' });
    T.example.fig = k => k >= 2 ? tour(3.9, 5.2, { q: k >= 3 ? 'un tour : 45 s' : 'un tour : 0,75 min' }) : body(52, { q: k >= 1 ? '3,9 L' : '? L' });
    T.attention[0].fig = loop({ k: 1 }); T.attention[1].fig = body(60, { q: '4,5 L ?' }); T.attention[2].fig = tour(4.5, 9, { q: 'débit plus grand : tour ?' });
    T.ensemble.fig = body(60);
    wrap(P[0], v => body(v[0])); wrap(P[1], v => tour(v[0], v[1])); wrap(P[2], v => tour(v[0], v[1], { q: '? tours par jour' }));
    T.life.fig = body(60, { q: '? %' }); T.challenge.fig = tour(3.9, 15.6, { q: '15,6 L/min : ? s' });
    T.check[0].fig = loop({ k: 1 }); T.check[4].fig = loop();
  }
}

/* TASK:END */
