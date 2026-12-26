/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La circulation sanguine', tache: 2, total: 3, app: 'svt',
    title: 'Le pouls et l’effort', titleAr: 'النبض والجهد',
    objective: 'Mesurer une fréquence cardiaque à partir du pouls et calculer des repères d’effort.', objectiveAr: 'قياس تردد القلب انطلاقا من النبض وحساب معالم للجهد.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. La formule 220 − âge est une estimation moyenne de la fréquence maximale, pas une mesure.' },
  misconceptions: {
    quart: { fr: 'Pour une minute à partir de t secondes : on multiplie par 60 ÷ t (15 s → × 4 ; 10 s → × 6).', ar: 'للحصول على دقيقة انطلاقا من t ثانية: نضرب في 60 ÷ t (15 s → × 4 ؛ 10 s → × 6).' },
    max: { fr: 'Fréquence maximale ≈ 220 − âge : elle baisse quand on vieillit.', ar: 'التردد الأقصى ≈ 220 − العمر: ينخفض مع التقدم في السن.' },
    pct: { fr: 'x % de la fréquence maximale = FCmax × x ÷ 100.', ar: 'x % من التردد الأقصى = التردد الأقصى × x ÷ 100.' },
    retour: { fr: 'Après l’effort, la fréquence redescend vers celle du repos : c’est la récupération.', ar: 'بعد الجهد ينخفض التردد نحو تردد الراحة: هذا هو الاسترجاع.' },
    pouls: { fr: 'Le pouls se sent sur une artère (poignet, cou) : chaque pulsation est un battement du cœur.', ar: 'يُحس النبض على شريان (المعصم، العنق): كل نبضة هي دقة من دقات القلب.' },
  },
  keywords: [
    { fr: 'Pouls', ar: 'النبض', def: 'Choc du sang dans une artère, à chaque battement du cœur.', ex: '' },
    { fr: 'Fréquence cardiaque', ar: 'تردد القلب', def: 'Battements par minute (bpm).', ex: '' },
    { fr: 'Fréquence de repos', ar: 'تردد الراحة', def: 'Environ 60 à 80 bpm chez un adolescent assis.', ex: '' },
    { fr: 'Fréquence maximale', ar: 'التردد الأقصى', def: 'Estimée par 220 − âge.', ex: '' },
    { fr: 'Effort', ar: 'الجهد', def: 'Les muscles demandent plus de dioxygène : le cœur accélère.', ex: '' },
    { fr: 'Récupération', ar: 'الاسترجاع', def: 'Retour progressif au rythme de repos.', ex: '' },
  ],
  prepare: [
    { q: '18 × 4 = ?', ar: '18 × 4 = ؟', options: [['72', ''], ['22', 'quart']] },
    { q: '220 − 14 = ?', ar: '220 − 14 = ؟', options: [['206', ''], ['234', 'max']] },
    { q: 'Où sent-on le pouls ?', ar: 'أين نحس بالنبض؟', options: [['au poignet, sur une artère', ''], ['dans un muscle de la jambe', 'pouls']] },
  ],
  target: {
    task: 'Prendre ton pouls, en déduire ta fréquence cardiaque, puis calculer ta zone d’effort.',
    ar: 'أخذ نبضك واستنتاج تردد قلبك، ثم حساب منطقة جهدك.',
    criteria: ['bpm = battements × 60 ÷ durée en s.', 'FCmax ≈ 220 − âge.', 'Zone : FCmax × % ÷ 100.'],
    method: ['Compter les battements pendant 15 s.', 'Multiplier pour avoir une minute.', 'Calculer 220 − âge.', 'Prendre le pourcentage demandé.'],
  },
  retiens: [
    { title: 'Du pouls à la fréquence', ar: 'من النبض إلى التردد', lines: ['Compter les battements pendant t secondes.', 'bpm = battements × 60 ÷ t.', '19 battements en 15 s → 19 × 4 = 76 bpm.'],
      check: { q: '12 battements en 10 s. Fréquence ?', ar: '12 نبضة في 10 s. التردد؟', options: [['72 bpm', ''], ['120 bpm', 'quart']] } },
    { title: 'Les repères d’effort', ar: 'معالم الجهد', lines: ['FCmax ≈ 220 − âge.', 'Effort modéré : environ 60 à 70 % de FCmax.', 'Effort intense : environ 80 % de FCmax.'],
      check: { q: 'À 15 ans, FCmax ≈ ?', ar: 'في 15 سنة، التردد الأقصى ≈ ؟', options: [['205 bpm', ''], ['235 bpm', 'max']] },
      blanks: [
        { text: 'Mesuré pendant 15 s, on multiplie par {0}.', answers: [0], code: 'quart' },
        { text: 'FCmax ≈ 220 {0} âge.', answers: [2], code: 'max' },
        { text: 'Après l’effort, la fréquence {0}.', answers: [4], code: 'retour' },
      ],
      bank: ['4', '15', '−', '+', 'redescend', 'reste haute'] },
  ],
  example: {
    intro: 'Yasmine, 14 ans, compte 19 battements en 15 s au repos. Calculer :', expr: 'sa fréquence de repos, sa FCmax et 70 % de sa FCmax',
    methods: [
      { name: 'Pouls puis repères', ar: 'النبض ثم المعالم', steps: [
        { predict: { q: 'Fréquence de repos ?', options: [['76 bpm', ''], ['285 bpm', 'quart']] }, op: '× 4', lines: ['19 × 4 = 76 bpm'], why: '15 s × 4 = 60 s.' },
        { predict: { q: 'FCmax ?', options: [['206 bpm', ''], ['234 bpm', 'max']] }, op: '220 − 14', lines: ['FCmax ≈ 220 − 14 = 206 bpm'], why: '' },
        { op: '× 70 ÷ 100', lines: ['206 × 70 ÷ 100 = 144,2 ≈ 144 bpm'], why: '' },
        { lines: ['En footing, Yasmine travaille bien autour de 144 battements par minute.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Un adulte de 40 ans a une FCmax plus élevée qu’un élève de 14 ans.', ar: 'راشد عمره 40 سنة له تردد أقصى أعلى من تلميذ عمره 14 سنة.', truth: false, code: 'max', why: '180 contre 206 : elle baisse avec l’âge.' },
    { claim: '20 battements en 15 s donnent 80 bpm.', ar: '20 نبضة في 15 s تعطي 80 نبضة في الدقيقة.', truth: true, code: 'quart', why: '20 × 4 = 80.' },
    { claim: 'Après la course, le cœur garde longtemps sa fréquence maximale.', ar: 'بعد الجري يحتفظ القلب طويلا بتردده الأقصى.', truth: false, code: 'retour', why: 'Il redescend en quelques minutes.' },
  ],
  ensemble: {
    intro: 'Omar, 15 ans, compte 18 battements en 15 s, puis court.', expr: '15 ans · 18 battements en 15 s',
    steps: [
      { type: 'num', q: 'A. Fréquence de repos = … bpm', ans: 72, traps: [[270, 'quart'], [22, 'quart']], hint: '18 × 4.' },
      { type: 'num', q: 'B. FCmax ≈ … bpm', ans: 205, traps: [[235, 'max']], hint: '220 − 15.' },
      { type: 'num', q: 'C. Effort intense, 80 % de FCmax = … bpm', ans: 164, traps: [[16400, 'pct'], [41, 'pct']], hint: '205 × 80 ÷ 100.' },
      { type: 'num', q: 'D. Une minute après l’arrêt, il mesure 130 bpm. Baisse depuis 164 = … bpm', ans: 34, traps: [[294, 'retour']], hint: '164 − 130.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle mesure',
    levels: [
      { label: 'Niveau 1 · Du pouls à la minute', make(R) { const t = R.pick([10, 15, 20, 30]), b = R.int(t, Math.round(t * 2.5)), f = b * 60 / t;
        return numQ({ text: `Tu comptes ${b} battements en ${t} s. Quelle est ta fréquence cardiaque ?`, label: 'FC', unit: 'bpm', ans: f,
          traps: [[b * t, 'quart'], [b, 'quart'], [r2(b * t / 60), 'quart']], hint: `60 ÷ ${t} = ${60 / t} ; ${b} × ${60 / t}.` }); } },
      { label: 'Niveau 2 · Fréquence maximale', make(R) { const [qui, a] = R.pick([['Une élève de 12 ans', 12], ['Un élève de 13 ans', 13], ['Une élève de 14 ans', 14], ['Un élève de 16 ans', 16], ['Un professeur de 35 ans', 35], ['Une mère de 42 ans', 42], ['Un grand-père de 65 ans', 65]]);
        return numQ({ text: `${qui}. Quelle est sa fréquence maximale estimée ?`, label: 'FCmax', unit: 'bpm', ans: 220 - a,
          traps: [[220 + a, 'max'], [a, 'max']], hint: `220 − ${a}.` }); } },
      { label: 'Niveau 3 · Zone d’effort', make(R) { const a = R.int(12, 17), p = R.pick([60, 70, 75, 80, 85]), M = 220 - a;
        return numQ({ text: `À ${a} ans, quelle fréquence correspond à ${p} % de ta fréquence maximale ?`, label: 'FC', unit: 'bpm', ans: r2(M * p / 100),
          traps: [[M * p, 'pct'], [r2((220 + a) * p / 100), 'max'], [r2(220 * p / 100), 'max']], hint: `FCmax = 220 − ${a} = ${M}, puis × ${p} ÷ 100.` }); } },
    ],
  },
  life: {
    q: 'Ton grand-père a 60 ans et marche chaque matin. Quelle est sa fréquence maximale estimée ?',
    ar: 'جدك عمره 60 سنة ويمشي كل صباح. ما تردده الأقصى التقديري؟',
    label: 'FCmax', unit: 'bpm', ans: 160, traps: [[280, 'max']],
    hint: '220 − 60. Son cœur ne doit pas monter aussi haut que le tien.',
  },
  check: [
    { type: 'mcq', q: 'Le pouls se prend sur…', ar: 'يُؤخذ النبض على…', options: [['une artère', ''], ['un os', 'pouls']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Après un effort, la fréquence cardiaque…', ar: 'بعد الجهد، تردد القلب…', options: [['redescend peu à peu', ''], ['reste au maximum', 'retour']] },
  ],
  pass: 4,
  challenge: { text: 'En moyenne, ton cœur bat 70 fois par minute. Combien de battements en une journée ?', label: 'n', unit: 'battements', ans: 100800,
    hint: '70 × 60 × 24.' },
  summary: [
    { text: 'Je calcule une fréquence à partir du pouls.', from: ['p0', 'c1'] },
    { text: 'J’estime la fréquence maximale.', from: ['p1', 'c2'] },
    { text: 'Je calcule une zone d’effort.', from: ['p2', 'c3'] },
    { text: 'Je connais le pouls et la récupération.', from: ['c0', 'c4', 'blanks'] } ],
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
