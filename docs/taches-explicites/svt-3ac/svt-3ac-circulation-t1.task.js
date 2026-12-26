/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · La circulation sanguine', tache: 1, total: 3, app: 'svt',
    title: 'Le cœur, une pompe', titleAr: 'القلب مضخة',
    objective: 'Calculer le débit cardiaque à partir de la fréquence cardiaque et du volume envoyé à chaque battement.', objectiveAr: 'حساب الصبيب القلبي انطلاقا من تردد القلب والحجم المدفوع في كل نبضة.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Valeurs moyennes arrondies : au repos, environ 70 battements par minute et 70 mL par battement.' },
  misconceptions: {
    mult: { fr: 'Débit = fréquence × volume d’un battement : on multiplie.', ar: 'الصبيب = التردد × حجم النبضة الواحدة: نضرب.' },
    ml: { fr: '1 L = 1 000 mL : pour passer des mL aux L, on divise par 1 000.', ar: '1 L = 1 000 mL: للانتقال من mL إلى L نقسم على 1 000.' },
    temps: { fr: '1 h = 60 min et 1 jour = 1 440 min : on multiplie le débit par minute.', ar: '1 h = 60 min و1 يوم = 1 440 min: نضرب الصبيب في الدقيقة.' },
    sens: { fr: 'Les artères emmènent le sang du cœur vers les organes ; les veines le ramènent au cœur.', ar: 'الشرايين تنقل الدم من القلب إلى الأعضاء، والأوردة تعيده إلى القلب.' },
    effort: { fr: 'À l’effort, le cœur bat plus vite et plus fort : le débit augmente.', ar: 'أثناء الجهد ينبض القلب أسرع وأقوى: يرتفع الصبيب.' },
  },
  keywords: [
    { fr: 'Cœur', ar: 'القلب', def: 'Muscle creux qui pompe le sang sans s’arrêter.', ex: '' },
    { fr: 'Ventricule', ar: 'البطين', def: 'Cavité du cœur qui chasse le sang dans les artères.', ex: '' },
    { fr: 'Artère', ar: 'الشريان', def: 'Vaisseau qui part du cœur vers les organes.', ex: '' },
    { fr: 'Veine', ar: 'الوريد', def: 'Vaisseau qui ramène le sang au cœur.', ex: '' },
    { fr: 'Fréquence cardiaque', ar: 'تردد القلب', def: 'Nombre de battements par minute.', ex: '' },
    { fr: 'Débit cardiaque', ar: 'الصبيب القلبي', def: 'Volume de sang envoyé en une minute (L/min).', ex: '' },
  ],
  prepare: [
    { q: '70 × 70 = ?', ar: '70 × 70 = ؟', options: [['4 900', ''], ['140', 'mult']] },
    { q: '4 900 mL = ? L', ar: '4 900 mL = ؟ L', options: [['4,9 L', ''], ['49 L', 'ml']] },
    { q: '1 heure = ? min', ar: 'ساعة واحدة = ؟ دقيقة', options: [['60 min', ''], ['100 min', 'temps']] },
  ],
  target: {
    task: 'Calculer le volume de sang que ton cœur pompe en une minute, une heure, une journée.',
    ar: 'حساب حجم الدم الذي يضخه قلبك في دقيقة وفي ساعة وفي يوم.',
    criteria: ['Débit = fréquence × volume d’un battement.', 'Je passe des mL aux L (÷ 1 000).', 'Je passe à l’heure (× 60) ou au jour (× 1 440).'],
    method: ['Lire la fréquence et le volume d’un battement.', 'Les multiplier : mL par minute.', 'Diviser par 1 000 : L par minute.', 'Multiplier par la durée en minutes.'],
  },
  retiens: [
    { title: 'Le débit cardiaque', ar: 'الصبيب القلبي', lines: ['Chaque battement envoie un volume de sang (environ 70 mL au repos).', 'Débit = fréquence × volume d’un battement.', '70 × 70 = 4 900 mL/min = 4,9 L/min.'],
      check: { q: '60 battements par minute, 80 mL chacun. Débit ?', ar: '60 نبضة في الدقيقة، 80 mL لكل نبضة. الصبيب؟', options: [['4 800 mL/min', ''], ['140 mL/min', 'mult']] } },
    { title: 'Changer d’unité', ar: 'تغيير الوحدة', lines: ['mL → L : ÷ 1 000.', 'par minute → par heure : × 60.', 'par minute → par jour : × 1 440.'],
      check: { q: '5 L/min. En une heure ?', ar: '5 L/min. في ساعة؟', options: [['300 L', ''], ['65 L', 'temps']] },
      blanks: [
        { text: 'Débit = fréquence {0} volume d’un battement.', answers: [0], code: 'mult' },
        { text: '1 L = {0} mL.', answers: [2], code: 'ml' },
        { text: 'Les {0} partent du cœur vers les organes.', answers: [4], code: 'sens' },
      ],
      bank: ['×', '+', '1 000', '100', 'artères', 'veines'] },
  ],
  example: {
    intro: 'Au repos, le cœur d’Adam bat 72 fois par minute et envoie 70 mL à chaque battement. Calculer :', expr: 'son débit cardiaque, par minute puis par heure',
    methods: [
      { name: 'Du battement à l’heure', ar: 'من النبضة إلى الساعة', steps: [
        { predict: { q: 'Débit en mL/min ?', options: [['5 040 mL/min', ''], ['142 mL/min', 'mult']] }, op: '72 × 70', lines: ['72 × 70 = 5 040 mL/min'], why: 'On multiplie.' },
        { predict: { q: 'En L/min ?', options: [['5,04 L/min', ''], ['50,4 L/min', 'ml']] }, op: '÷ 1 000', lines: ['5 040 ÷ 1 000 = 5,04 L/min'], why: '' },
        { op: '× 60', lines: ['5,04 × 60 = 302,4 L par heure'], why: 'Une heure = 60 minutes.' },
        { lines: ['Le cœur d’Adam pompe environ 300 L de sang par heure, au repos.'], why: '', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'Les veines emmènent le sang du cœur vers les organes.', ar: 'الأوردة تنقل الدم من القلب إلى الأعضاء.', truth: false, code: 'sens', why: 'Ce sont les artères ; les veines ramènent le sang au cœur.' },
    { claim: 'Pendant un effort, le débit cardiaque augmente.', ar: 'أثناء الجهد يرتفع الصبيب القلبي.', truth: true, code: 'effort', why: 'Le cœur bat plus vite et envoie plus de sang à chaque battement.' },
    { claim: '5 040 mL = 50,4 L.', ar: '5 040 mL = 50,4 L.', truth: false, code: 'ml', why: '5 040 ÷ 1 000 = 5,04 L.' },
  ],
  ensemble: {
    intro: 'Le cœur de Hiba bat 75 fois par minute et envoie 80 mL à chaque battement.', expr: '75 battements/min · 80 mL',
    steps: [
      { type: 'num', q: 'A. Débit = … mL/min', ans: 6000, traps: [[155, 'mult']], hint: '75 × 80.' },
      { type: 'num', q: 'B. Débit = … L/min', ans: 6, traps: [[60, 'ml'], [600, 'ml']], hint: '6 000 ÷ 1 000.' },
      { type: 'num', q: 'C. En une heure = … L', ans: 360, traps: [[66, 'temps'], [600, 'temps']], hint: '6 × 60.' },
      { type: 'num', q: 'D. En une journée = … L', ans: 8640, traps: [[144, 'temps'], [360, 'temps']], hint: '360 × 24, ou 6 × 1 440.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouveau cœur',
    levels: [
      { label: 'Niveau 1 · Débit en mL/min', make(R) { const f = R.pick([60, 64, 68, 70, 72, 75, 80, 90]), v = R.pick([60, 65, 70, 75, 80]);
        return numQ({ text: `Un cœur bat ${f} fois par minute et envoie ${v} mL à chaque battement. Quel est son débit ?`, label: 'D', unit: 'mL/min', ans: f * v,
          traps: [[f + v, 'mult'], [r2(f * v / 1000), 'ml']], hint: `${f} × ${v}.` }); } },
      { label: 'Niveau 2 · En litres', make(R) { const f = R.pick([60, 64, 70, 72, 75, 80]), v = R.pick([60, 65, 70, 75, 80]);
        return numQ({ text: `Fréquence : ${f} battements par minute ; ${v} mL par battement. Débit en L/min ?`, label: 'D', unit: 'L/min', ans: r2(f * v / 1000),
          traps: [[f * v, 'ml'], [r2(f * v / 100), 'ml'], [f + v, 'mult']], hint: `${f} × ${v} mL, puis ÷ 1 000.` }); } },
      { label: 'Niveau 3 · Sur une durée', make(R) { const D = R.pick([4, 4.5, 5, 5.5, 6]), [d, m] = R.pick([['30 min', 30], ['1 heure', 60], ['2 heures', 120], ['une journée', 1440]]);
        return numQ({ text: `Le cœur pompe ${N(D)} L de sang par minute. Combien de litres en ${d} ?`, label: 'V', unit: 'L', ans: r2(D * m),
          traps: [[r2(D + m), 'mult'], [m === 1440 ? r2(D * 24) : r2(D * m / 60 * 100), 'temps']], hint: `${d} = ${SP(m)} min ; ${N(D)} × ${SP(m)}.` }); } },
    ],
  },
  life: {
    q: 'Pendant un match, le cœur de Karim bat 160 fois par minute et envoie 110 mL à chaque battement. Quel est son débit en L/min ?',
    ar: 'أثناء مباراة ينبض قلب كريم 160 مرة في الدقيقة ويدفع 110 mL في كل نبضة. ما صبيبه بـ L/min؟',
    label: 'D', unit: 'L/min', ans: 17.6, traps: [[17600, 'ml'], [270, 'mult']],
    hint: '160 × 110 mL, puis ÷ 1 000. Plus de trois fois le débit de repos.',
  },
  check: [
    { type: 'mcq', q: 'Le sang qui sort du ventricule part dans…', ar: 'الدم الخارج من البطين يذهب في…', options: [['une artère', ''], ['une veine', 'sens']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Pendant la course, le débit cardiaque…', ar: 'أثناء الجري، الصبيب القلبي…', options: [['augmente', ''], ['ne change pas', 'effort']] },
  ],
  pass: 4,
  challenge: { text: 'Au repos, ton cœur pompe 5 L par minute. Combien de minutes lui faut-il pour pomper l’équivalent d’une citerne de 1 000 L ?', label: 't', unit: 'min', ans: 200,
    hint: '1 000 ÷ 5.' },
  summary: [
    { text: 'Je calcule un débit en mL/min.', from: ['p0', 'c0', 'c1'] },
    { text: 'Je le convertis en L/min.', from: ['p1', 'c2'] },
    { text: 'Je calcule sur une heure ou une journée.', from: ['p2', 'c3'] },
    { text: 'Je sais où vont artères et veines.', from: ['c4', 'blanks'] } ],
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
