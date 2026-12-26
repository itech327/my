/* TASK:BEGIN · the only block that changes from one task to another */
const r2 = x => Math.round(x * 100) / 100;
const N = v => String(v).replace('.', ',');
const SP = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
const TASK = {
  meta: { kicker: 'SVT · 3e année collège · L’éducation nutritionnelle', tache: 2, total: 3, app: 'svt',
    title: 'Ce que dépense le corps en une journée', titleAr: 'ما ينفقه الجسم في يوم واحد',
    objective: 'Calculer la dépense énergétique d’une journée à partir des activités, puis comparer avec l’apport.', objectiveAr: 'حساب الإنفاق الطاقي ليوم انطلاقا من الأنشطة، ثم مقارنته بالمدخول.',
    footer: 'Tâche explicite originale de taalim.men : je me prépare, je regarde, nous faisons, je fais seul. Dépenses horaires arrondies pour un adolescent : sommeil 250, assis 400, classe 450, marche 900, vélo 1 500, football 2 000, natation 2 400 kJ/h.' },
  misconceptions: {
    duree: { fr: 'Les dépenses sont en kJ par heure : on convertit les minutes en heures (30 min = 0,5 h ; 45 min = 0,75 h).', ar: 'الإنفاق بالكيلوجول في الساعة: نحول الدقائق إلى ساعات (30 min = 0,5 h ؛ 45 min = 0,75 h).' },
    mult: { fr: 'Énergie dépensée = dépense par heure × durée en heures : on multiplie.', ar: 'الطاقة المنفقة = الإنفاق في الساعة × المدة بالساعات: نضرب.' },
    repos: { fr: 'Même en dormant, le corps dépense de l’énergie : le cœur bat, on respire, on garde 37 °C.', ar: 'حتى أثناء النوم ينفق الجسم طاقة: القلب ينبض، ونتنفس، ونحافظ على 37 °C.' },
    somme: { fr: 'La dépense du jour est la somme des dépenses de toutes les activités.', ar: 'إنفاق اليوم هو مجموع إنفاق كل الأنشطة.' },
    bilan: { fr: 'Bilan = apport − dépense. Un excès ne disparaît pas : il est mis en réserve, surtout en graisse.', ar: 'الحصيلة = المدخول − الإنفاق. الفائض لا يختفي: يُخزَّن، خاصة على شكل دهون.' },
  },
  keywords: [
    { fr: 'Dépense énergétique', ar: 'الإنفاق الطاقي', def: 'Énergie utilisée par le corps, en kJ.', ex: '' },
    { fr: 'Dépense de repos', ar: 'إنفاق الراحة', def: 'Énergie pour le cœur, la respiration et la chaleur, même en dormant.', ex: '' },
    { fr: 'Activité physique', ar: 'النشاط البدني', def: 'Plus elle est intense, plus elle dépense par heure.', ex: '' },
    { fr: 'kJ par heure', ar: 'كيلوجول في الساعة', def: 'Énergie dépensée en une heure d’une activité.', ex: '' },
    { fr: 'Apport énergétique', ar: 'المدخول الطاقي', def: 'Énergie apportée par les aliments de la journée.', ex: '' },
    { fr: 'Bilan énergétique', ar: 'الحصيلة الطاقية', def: 'Apport − dépense : équilibré, en excès ou en déficit.', ex: '' },
  ],
  prepare: [
    { q: '250 × 8 = ?', ar: '250 × 8 = ؟', options: [['2 000', ''], ['258', 'mult']] },
    { q: '30 min = ? h', ar: '30 min = ؟ h', options: [['0,5 h', ''], ['0,3 h', 'duree']] },
    { q: 'En dormant, le corps dépense-t-il de l’énergie ?', ar: 'أثناء النوم، هل ينفق الجسم طاقة؟', options: [['oui', ''], ['non', 'repos']] },
  ],
  target: {
    task: 'Calculer ce que ton corps dépense en une journée et le comparer à ce que tu manges.',
    ar: 'حساب ما ينفقه جسمك في يوم ومقارنته بما تأكله.',
    criteria: ['E = dépense par heure × durée en h.', 'J’additionne toutes les activités, sommeil compris.', 'Bilan = apport − dépense.'],
    method: ['Écrire chaque activité avec sa durée en heures.', 'Multiplier par sa dépense par heure.', 'Additionner toutes les activités.', 'Comparer avec l’apport des repas.'],
  },
  retiens: [
    { title: 'Une activité', ar: 'نشاط واحد', lines: ['Chaque activité dépense un nombre de kJ par heure.', 'E = dépense par heure × durée en heures.', 'Marche, 900 kJ/h, pendant 2 h : 900 × 2 = 1 800 kJ.'],
      check: { q: 'Football, 2 000 kJ/h, pendant 30 min = ?', ar: 'كرة القدم، 2 000 kJ/h، لمدة 30 min = ؟', options: [['1 000 kJ', ''], ['60 000 kJ', 'duree']] } },
    { title: 'La journée et le bilan', ar: 'اليوم والحصيلة', lines: ['Dépense du jour = somme de toutes les activités.', 'Le sommeil compte : le cœur et la respiration ne s’arrêtent pas.', 'Bilan = apport − dépense ; un excès est stocké en graisse.'],
      check: { q: 'Apport 11 000 kJ, dépense 10 000 kJ. Excès ?', ar: 'المدخول 11 000 kJ والإنفاق 10 000 kJ. الفائض؟', options: [['1 000 kJ', ''], ['21 000 kJ', 'bilan']] },
      blanks: [
        { text: '45 min = {0} h.', answers: [0], code: 'duree' },
        { text: 'En dormant, le corps dépense {0} énergie.', answers: [2], code: 'repos' },
        { text: 'Un excès d’énergie est stocké surtout sous forme de {0}.', answers: [4], code: 'bilan' },
      ],
      bank: ['0,75', '0,45', 'de l’', 'aucune', 'graisse', 'eau'] },
  ],
  example: {
    intro: 'La journée de Youssef : sommeil 9 h, classe 7 h, marche 1 h, football 1 h 30, assis le reste de la journée. Calculer :', expr: 'sa dépense énergétique de la journée',
    methods: [
      { name: 'Activité par activité', ar: 'نشاطا بعد نشاط', steps: [
        { predict: { q: 'Sommeil, 9 h à 250 kJ/h ?', options: [['2 250 kJ', ''], ['0 kJ', 'repos']] }, op: '9 × 250', lines: ['Sommeil : 9 × 250 = 2 250 kJ'], why: 'Le corps dépense même en dormant.' },
        { op: '× 450 · × 900', lines: ['Classe : 7 × 450 = 3 150 kJ', 'Marche : 1 × 900 = 900 kJ'], why: '' },
        { predict: { q: 'Football, 1 h 30 à 2 000 kJ/h ?', options: [['3 000 kJ', ''], ['2 600 kJ', 'duree']] }, op: '1,5 × 2 000', lines: ['Football : 1,5 × 2 000 = 3 000 kJ'], why: '1 h 30 = 1,5 h, pas 1,3 h.' },
        { op: '24 − 18,5', lines: ['Assis : 24 − (9 + 7 + 1 + 1,5) = 5,5 h', '5,5 × 400 = 2 200 kJ'], why: 'Les durées doivent faire 24 h.' },
        { op: '+', lines: ['Total : 2 250 + 3 150 + 900 + 3 000 + 2 200 = 11 500 kJ'], why: 'On additionne toutes les activités.', final: true },
      ] },
    ],
  },
  attention: [
    { claim: 'En dormant, on ne dépense pas d’énergie.', ar: 'أثناء النوم لا ننفق أي طاقة.', truth: false, code: 'repos', why: 'Environ 250 kJ par heure pour le cœur, la respiration et la chaleur.' },
    { claim: '45 min de marche à 900 kJ/h dépensent 675 kJ.', ar: '45 دقيقة من المشي بـ 900 kJ/h تنفق 675 kJ.', truth: true, code: 'duree', why: '900 × 0,75 = 675.' },
    { claim: 'Si l’on mange plus que l’on ne dépense, l’excès disparaît.', ar: 'إذا أكلنا أكثر مما ننفق يختفي الفائض.', truth: false, code: 'bilan', why: 'Il est stocké, surtout en graisse.' },
  ],
  ensemble: {
    intro: 'Salma : sommeil 8 h (250 kJ/h), classe 6 h (450 kJ/h), vélo 30 min (1 500 kJ/h).', expr: 'sommeil 8 h · classe 6 h · vélo 30 min',
    steps: [
      { type: 'num', q: 'A. Sommeil = … kJ', ans: 2000, traps: [[0, 'repos'], [258, 'mult']], hint: '8 × 250.' },
      { type: 'num', q: 'B. Classe = … kJ', ans: 2700, traps: [[456, 'mult']], hint: '6 × 450.' },
      { type: 'num', q: 'C. Vélo = … kJ', ans: 750, traps: [[45000, 'duree'], [450, 'duree']], hint: '30 min = 0,5 h ; 1 500 × 0,5.' },
      { type: 'num', q: 'D. Total de ces trois activités = … kJ', ans: 5450, traps: [[3450, 'repos'], [2200, 'somme']], hint: '2 000 + 2 700 + 750.' },
    ],
  },
  practice: {
    prompt: 'Calcule.', newLabel: 'Nouvelle activité',
    levels: [
      { label: 'Niveau 1 · Des heures', make(R) { const [a, P] = R.pick([['dormir', 250], ['être assis', 400], ['être en classe', 450], ['marcher', 900], ['faire du vélo', 1500], ['jouer au football', 2000], ['nager', 2400]]), h = R.int(1, 9);
        return numQ({ text: `${a[0].toUpperCase() + a.slice(1)} dépense ${SP(P)} kJ par heure. Combien de kJ pour ${h} h ?`, label: 'E', unit: 'kJ', ans: P * h,
          traps: [[P + h, 'mult']], hint: `${SP(P)} × ${h}.` }); } },
      { label: 'Niveau 2 · Des minutes', make(R) { const [a, P] = R.pick([['la marche', 900], ['le vélo', 1500], ['le football', 2000], ['la natation', 2400], ['la classe', 450]]), m = R.pick([15, 20, 30, 45, 90]);
        return numQ({ text: `${a[0].toUpperCase() + a.slice(1)} dépense ${SP(P)} kJ par heure. Combien de kJ pour ${m} min ?`, label: 'E', unit: 'kJ', ans: r2(P * m / 60),
          traps: [[P * m, 'duree'], [r2(P * m / 100), 'duree']], hint: `${m} min = ${N(r2(m / 60))} h.` }); } },
      { label: 'Niveau 3 · Une demi-journée', make(R) { const s = R.int(7, 10), c = R.int(3, 7), [a, P] = R.pick([['marche', 900], ['vélo', 1500], ['football', 2000], ['natation', 2400]]), h = R.int(1, 2);
        return numQ({ text: `Sommeil ${s} h (250 kJ/h), classe ${c} h (450 kJ/h), ${a} ${h} h (${SP(P)} kJ/h). Dépense totale de ces activités ?`, label: 'E', unit: 'kJ', ans: 250 * s + 450 * c + P * h,
          traps: [[450 * c + P * h, 'repos'], [250 + 450 + P, 'mult'], [P * h, 'somme']], hint: `${s} × 250 + ${c} × 450 + ${h} × ${SP(P)}.` }); } },
    ],
  },
  life: {
    q: 'Un dimanche, Amine reçoit 12 500 kJ de ses repas et en dépense 10 600 kJ. Quel est l’excès d’énergie de la journée ?',
    ar: 'يوم أحد، حصل أمين على 12 500 kJ من وجباته وأنفق 10 600 kJ. ما فائض الطاقة في هذا اليوم؟',
    label: 'excès', unit: 'kJ', ans: 1900, traps: [[23100, 'bilan'], [-1900, 'bilan']],
    hint: 'Excès = apport − dépense.',
  },
  check: [
    { type: 'mcq', q: 'Pourquoi le corps dépense-t-il de l’énergie en dormant ?', ar: 'لماذا ينفق الجسم طاقة أثناء النوم؟', options: [['le cœur et la respiration continuent', ''], ['il n’en dépense pas', 'repos']] },
    { type: 'gen', level: 0 },
    { type: 'gen', level: 1 },
    { type: 'gen', level: 2 },
    { type: 'mcq', q: 'Chaque jour, l’apport dépasse la dépense. Que se passe-t-il ?', ar: 'كل يوم يتجاوز المدخول الإنفاق. ماذا يحدث؟', options: [['le corps stocke de la graisse', ''], ['l’excès disparaît', 'bilan']] },
  ],
  pass: 4,
  challenge: { text: 'L’excès d’Amine (1 900 kJ) est stocké en graisse. Un gramme de graisse contient 38 kJ. Combien de grammes de graisse stocke-t-il ce jour-là ?', label: 'm', unit: 'g', ans: 50,
    hint: '1 900 ÷ 38.' },
  summary: [
    { text: 'Je calcule la dépense d’une activité.', from: ['p0', 'c1'] },
    { text: 'Je convertis les minutes en heures.', from: ['p1', 'c2'] },
    { text: 'J’additionne la journée, sommeil compris.', from: ['p2', 'c3'] },
    { text: 'Je fais le bilan apport − dépense.', from: ['c0', 'c4', 'blanks'] } ],
};
{
  const T = TASK, t = T.meta.tache, n = v => String(Math.round(v * 100) / 100).replace('.', ','), S3 = v => String(Math.round(v * 100) / 100).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('.', ',');
  const num = s => (String(s).match(/\d[\d ]*(?:,\d+)?/g) || []).map(x => +x.replace(/ /g, '').replace(',', '.'));
  const wrap = (L, fn) => { const mk = L.make; L.make = function (R) { const q = mk.call(this, R); q.fig = fn(num(q.text), q); return q; }; };
  const pulse = s => /\?/.test(s || '') ? 'pulse' : null;
  /* nutrient colours: glucides glow, protides ok, lipides heat */
  const NUT = { g: ['glucides', 'glow', 17], p: ['protides', 'ok', 17], l: ['lipides', 'heat', 38] };
  /* composition of 100 g of a food: one bar per nutrient, length = grams, with the energy label or ? */
  const comp = (g, p, l, o = {}) => { const rows = [['g', g], ['p', p], ['l', l]], sc = 170 / Math.max(60, g, p, l);
    const body = rows.map(([k, m], i) => { const y = 22 + i * 44, [nom, col, e] = NUT[k], lab = o.kj && m ? (o.kj === '?' ? '? kJ' : `${S3(m * e)} kJ`) : '';
      return G.text(78, y + 17, nom, { size: 13, anchor: 'end', bold: true }) + G.rect(86, y, Math.max(2, m * sc), 24, { fill: col, op: 0.55, c: col, w: 1.5 }) +
        G.text(92 + Math.max(2, m * sc), y + 17, `${n(m)} g` + (lab ? ` → ${lab}` : ''), { size: 12, anchor: 'start', fx: lab === '? kJ' ? 'pulse' : null }); }).join('');
    return G.svg(320, 170, body + G.text(160, 162, o.t || 'pour 100 g', { size: 12, c: 'soft' }), { label: o.label || 'Composition pour 100 g : glucides, protides, lipides' }); };
  /* energy of one gram: three columns 17, 17, 38 */
  const perg = (o = {}) => { const col = (x, k) => { const [nom, c, e] = NUT[k], h = e * 2.6; return G.rect(x, 130 - h, 60, h, { fill: c, op: o.hi && o.hi !== k ? 0.2 : 0.6, c, w: 1.5, fx: o.hi === k ? 'pulse' : null }) +
      G.text(x + 30, 122 - h, `${e} kJ`, { size: 14, bold: true }) + G.text(x + 30, 150, nom, { size: 12, c: 'soft' }); };
    return G.svg(320, 170, G.line(30, 130, 290, 130, { c: 'soft' }) + col(50, 'g') + col(130, 'p') + col(210, 'l') + G.text(160, 166, 'énergie d’un gramme', { size: 12, c: 'soft' }), { label: 'Énergie d’un gramme de chaque nutriment' }); };
  /* portion: 100 g bar and m g bar, energies proportional */
  const portion = (E, m, o = {}) => { const W = 220, mx = Math.max(100, m), w1 = 100 / mx * W, w2 = m / mx * W;
    return G.svg(320, 150, G.text(54, 44, '100 g', { size: 13, anchor: 'end', bold: true }) + G.rect(62, 26, w1, 26, { fill: 'glow', op: 0.5, c: 'glow' }) + G.text(62 + w1 / 2, 44, `${S3(E)} kJ`, { size: 13, bold: true }) +
      G.text(54, 98, o.m || `${n(m)} g`, { size: 13, anchor: 'end', bold: true, fx: pulse(o.m) }) + G.rect(62, 80, w2, 26, { fill: 'glow', op: 0.5, c: 'glow', dash: 1 }) + G.text(62 + Math.max(w2, 40) / 2, 98, o.q || '? kJ', { size: 13, bold: true, fx: pulse(o.q || '?') }) +
      G.text(160, 140, o.b || `même aliment : × ${n(m)} ÷ 100`, { size: 12, c: 'soft' }), { label: 'Énergie de 100 g et d’une portion' }); };
  /* stacked energy bar of a food, revealed nutrient by nutrient */
  const stack = (parts, o = {}) => { const tot = parts.reduce((s, p) => s + p[1], 0), sc = 250 / (o.max || tot); let x = 35;
    const body = parts.map(([k, e, show]) => { const w = e * sc, c = NUT[k][1], r = G.rect(x, 50, w, 34, { fill: c, op: show ? 0.6 : 0.12, c, w: 1.5 }) + (show && w > 34 ? G.text(x + w / 2, 72, S3(e), { size: 12, bold: true }) : ''); x += w; return r; }).join('');
    return G.svg(320, 150, body + G.text(160, 34, o.t || '', { size: 14, bold: true, fx: pulse(o.t) }) + G.text(160, 112, 'glucides · protides · lipides (kJ)', { size: 12, c: 'soft' }), { label: 'Énergie apportée, nutriment par nutriment' }); };
  /* a day of 24 h: one block per activity, width = hours, height = kJ per hour */
  const day = (acts, o = {}) => { const sc = 270 / 24; let x = 25;
    const body = acts.map(([lab, h, P, show]) => { const w = h * sc, H = P / 2400 * 90, r = G.rect(x, 120 - H, w, H, { fill: P >= 1500 ? 'heat' : P >= 900 ? 'glow' : 'blue', op: show === false ? 0.15 : 0.55, c: 'line', w: 1 }) +
      (w > 26 ? G.text(x + w / 2, 136, `${n(h)} h`, { size: 11 }) : '') + (w > 30 ? G.text(x + w / 2, 150, lab, { size: 10, c: 'soft' }) : ''); x += w; return r; }).join('');
    return G.svg(320, 175, G.line(25, 120, 295, 120, { c: 'soft' }) + body + G.text(160, 22, o.t || 'hauteur : kJ par heure · largeur : durée', { size: 12, bold: !!o.t, fx: pulse(o.t) }) +
      G.text(160, 170, o.b || '24 h', { size: 12, c: 'soft' }), { label: 'Une journée : activités, durées et dépenses par heure' }); };
  /* one activity: a clock sector for the duration and the kJ/h */
  const act = (P, min, o = {}) => { const a = Math.min(min, 60) / 60 * 360, extra = min > 60 ? G.circle(95, 85, 48, { fill: 'glow', op: 0.25, c: 'glow' }) : '';
    return G.svg(320, 170, extra + G.circle(95, 85, 52, { c: 'soft', w: 2 }) + (min >= 60 && min % 60 === 0 ? G.circle(95, 85, 52, { fill: 'glow', op: 0.45, c: 'glow' }) : G.arc(95, 85, 52, 90 - a, 90, { fill: 'glow', op: 0.55 })) +
      G.text(95, 160, o.d || `${min} min`, { size: 14, bold: true }) + G.text(230, 70, `${S3(P)} kJ`, { size: 16, bold: true }) + G.text(230, 92, 'par heure', { size: 12, c: 'soft' }) +
      G.text(230, 130, o.q ?? '? kJ', { size: 15, bold: true, fx: pulse(o.q ?? '?') }), { label: 'Durée de l’activité sur une horloge' }); };
  /* intake versus spending: two bars and the gap */
  const bilan = (A, D, o = {}) => { const mx = Math.max(A, D), h1 = A / mx * 100, h2 = D / mx * 100;
    return G.svg(320, 175, G.line(40, 135, 280, 135, { c: 'soft' }) + G.rect(70, 135 - h1, 70, h1, { fill: 'ok', op: 0.5, c: 'ok' }) + G.rect(180, 135 - h2, 70, h2, { fill: 'heat', op: 0.5, c: 'heat' }) +
      G.text(105, 130 - h1, S3(A), { size: 13, bold: true }) + G.text(215, 135 - h2 + 20, S3(D), { size: 13, bold: true }) + G.text(105, 152, 'apport', { size: 12, c: 'soft' }) + G.text(215, 152, 'dépense', { size: 12, c: 'soft' }) +
      (A > D ? G.rect(180, 135 - h1, 70, h1 - h2, { fill: 'none', c: 'glow', dash: 1, w: 2, fx: 'pulse' }) : '') + G.text(160, 172, o.t || 'excès = ? kJ', { size: 13, bold: true, fx: pulse(o.t || '?') }), { label: 'Apport et dépense de la journée' }); };
  /* donut: the share of each nutrient or meal */
  const donut = (parts, o = {}) => { let a = 90, body = '';
    parts.forEach(([p, col, lab, show]) => { const d = p * 3.6, mid = a - d / 2, L = G.at(110, 88, mid, 84);
      body += G.arc(110, 88, 66, a - d, a, { fill: col, op: show === false ? 0.15 : 0.6 }) + G.text(L[0], L[1] + 5, /\?$/.test(lab) ? '?' : `${p} %`, { size: 12, bold: true, fx: /\?$/.test(lab) ? 'pulse' : null }); a -= d; });
    body += G.circle(110, 88, 34, { fill: 'card', c: 'none' }) + G.text(110, 93, o.c || '', { size: 12, bold: true, fx: pulse(o.c) });
    const leg = parts.map(([p, col, lab], i) => G.rect(212, 40 + i * 26, 14, 14, { fill: col, op: 0.6, c: 'none' }) + G.text(232, 52 + i * 26, lab, { size: 12, anchor: 'start' })).join('');
    return G.svg(320, 180, body + leg, { label: o.label || 'Partage en pourcentages' }); };
  const NUTD = [[55, 'glow', 'glucides'], [30, 'heat', 'lipides'], [15, 'ok', 'protides']];
  const MEALS = [[25, 'blue', 'petit-déjeuner'], [35, 'glow', 'déjeuner'], [15, 'ok', 'goûter'], [25, 'heat', 'dîner']];
  /* energy to mass: a kJ bar divided into grams */
  const toMass = (E, k, o = {}) => { const c = k === 38 ? 'heat' : 'glow', cells = Math.min(12, Math.max(4, Math.round(E / k / 10)));
    let body = G.rect(30, 40, 260, 30, { fill: c, op: 0.45, c }) + G.text(160, 61, `${S3(E)} kJ`, { size: 14, bold: true });
    for (let i = 0; i < cells; i++) body += G.rect(30 + i * 260 / cells + 2, 100, 260 / cells - 4, 22, { fill: c, op: 0.3, c, w: 1, rx: 3 });
    return G.svg(320, 165, body + G.arrow(160, 74, 160, 96, { c: 'soft', w: 2 }) + G.text(200, 89, `÷ ${k}`, { size: 13, bold: true, anchor: 'start' }) +
      G.text(160, 148, o.q || '? g', { size: 15, bold: true, fx: pulse(o.q || '?') }), { label: 'De l’énergie en kJ à la masse en grammes' }); };
  const P = T.practice.levels;
  if (t === 1) {
    T.keywords[0].fig = comp(55, 9, 1, { t: '100 g de pain' }); T.keywords[1].fig = comp(0, 20, 10, { t: '100 g de sardines' });
    T.keywords[2].fig = perg({ hi: 'g' }); T.keywords[3].fig = perg({ hi: 'l' }); T.keywords[4].fig = perg({ hi: 'p' }); T.keywords[5].fig = stack([['g', 935, 1], ['p', 153, 1], ['l', 38, 1]], { t: '1 126 kJ pour 100 g de pain' });
    T.target.fig = comp(48, 8, 14, { kj: '?', t: 'msemen, pour 100 g' });
    T.retiens[0].fig = perg(); T.retiens[1].fig = portion(1000, 50);
    T.prepare[2].fig = perg();
    T.example.fig = k => stack([['g', 935, k >= 1], ['p', 153, k >= 2], ['l', 38, k >= 3]], { t: k >= 4 ? '1 126 kJ' : '? kJ' });
    T.attention[0].fig = perg({ hi: 'l' }); T.attention[2].fig = portion(720, 200, { q: '× 2' });
    T.ensemble.fig = comp(0, 20, 10, { kj: '?', t: 'sardines, pour 100 g · portion 150 g' });
    wrap(P[0], (v, q) => { const nom = /lipides/.test(q.text) ? 'l' : /protides/.test(q.text) ? 'p' : 'g'; return comp(nom === 'g' ? v[0] : 0, nom === 'p' ? v[0] : 0, nom === 'l' ? v[0] : 0, { kj: '?', t: 'un seul nutriment ici' }); });
    wrap(P[1], v => comp(v[1], v[2], v[3], { kj: '?' }));
    wrap(P[2], v => portion(v[0], v[2]));
    T.life.fig = comp(48, 8, 14, { t: 'msemen, pour 100 g · il pèse 80 g' });
    T.challenge.fig = portion(1250, 80, { q: '1 000 kJ', m: '? g', b: 'même aliment : énergie et masse proportionnelles' });
    T.check[0].fig = perg();
  }
  if (t === 2) {
    const yous = (k) => day([['sommeil', 9, 250, k >= 1], ['classe', 7, 450, k >= 2], ['marche', 1, 900, k >= 2], ['foot', 1.5, 2000, k >= 3], ['assis', 5.5, 400, k >= 4]], { t: k >= 5 ? '11 500 kJ' : '? kJ' });
    T.keywords[0].fig = yous(5); T.keywords[1].fig = day([['sommeil', 9, 250], ['éveil', 15, 400, false]], { t: 'même en dormant : 250 kJ/h' });
    T.keywords[2].fig = act(2000, 60, { q: '' }); T.keywords[3].fig = act(900, 60, { q: '' });
    T.keywords[4].fig = bilan(11500, 11500, { t: 'équilibre' }); T.keywords[5].fig = bilan(12500, 10600);
    T.target.fig = yous(0);
    T.retiens[0].fig = act(900, 120, { d: '2 h', q: '1 800 kJ' }); T.retiens[1].fig = bilan(11000, 10000);
    T.example.fig = k => yous(k);
    T.attention[0].fig = day([['sommeil', 9, 250], ['éveil', 15, 400, false]]); T.attention[1].fig = act(900, 45, { q: '675 kJ ?' }); T.attention[2].fig = bilan(12500, 10600, { t: 'excès stocké' });
    T.ensemble.fig = day([['sommeil', 8, 250], ['classe', 6, 450], ['vélo', 0.5, 1500], ['', 9.5, 0, false]], { t: '? kJ' });
    wrap(P[0], v => act(v[0], v[1] * 60, { d: `${v[1]} h` }));
    wrap(P[1], v => act(v[0], v[1]));
    wrap(P[2], (v, q) => day([['sommeil', v[0], 250], ['classe', v[2], 450], ['sport', v[4], v[5]], ['', 24 - v[0] - v[2] - v[4], 0, false]], { t: '? kJ', b: 'le reste n’est pas compté ici' }));
    T.life.fig = bilan(12500, 10600); T.challenge.fig = toMass(1900, 38, { q: '? g de graisse' });
  }
  if (t === 3) {
    T.keywords[0].fig = donut(NUTD, { c: 'ration' }); T.keywords[1].fig = donut(NUTD, { c: '100 %' }); T.keywords[2].fig = donut(NUTD);
    T.keywords[3].fig = donut(MEALS, { c: 'repas' });
    T.target.fig = donut(NUTD, { c: '? g' });
    T.retiens[0].fig = donut(MEALS, { c: '100 %' }); T.retiens[1].fig = toMass(3420, 38, { q: '90 g de lipides' });
    T.prepare[1].fig = toMass(760, 38); T.prepare[2].fig = donut([[25, 'blue', 'petit-déjeuner'], [35, 'glow', 'déjeuner'], [15, 'ok', 'goûter'], [25, 'heat', 'dîner ?', false]], { c: '?' });
    T.example.fig = k => donut([[55, 'glow', 'glucides', k >= 3], [30, 'heat', 'lipides', k >= 1], [15, 'ok', 'protides', k >= 4]], { c: k >= 5 ? '12 920 kJ' : '?' });
    T.attention[0].fig = donut(MEALS); T.attention[1].fig = toMass(3420, 38, { q: '÷ 38' }); T.attention[2].fig = toMass(3040, 38);
    T.ensemble.fig = donut(NUTD, { c: '10 200 kJ' });
    wrap(P[0], (v, q) => { const p = v[1]; return donut(MEALS.map(m => [m[0], m[1], m[2], m[0] === p ? true : false]), { c: '? kJ' }); });
    wrap(P[1], (v, q) => toMass(v[0], /lipides/.test(q.text) ? 38 : 17));
    wrap(P[2], (v, q) => donut(NUTD.map(d => [d[0], d[1], d[2], q.text.includes(d[2])]), { c: '? g' }));
    T.life.fig = donut(MEALS.map(m => [m[0], m[1], m[2], m[2] === 'goûter']), { c: '? kJ' });
    T.challenge.fig = donut(MEALS.map(m => [m[0], m[1], m[2], m[2] === 'petit-déjeuner']), { c: '? g' });
  }
}

/* TASK:END */
