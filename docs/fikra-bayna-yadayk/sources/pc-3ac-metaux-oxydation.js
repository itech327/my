/* LESSON:BEGIN · PC 3AC · Les métaux et l'air : la rouille */
const LESSON = {
  meta: {
    kicker: 'Physique-chimie · 3e année collège · Les matériaux · Le concept en main',
    title: 'Le fer, l’aluminium et l’air : pourquoi la rouille ?',
    titleAr: 'الحديد والألومنيوم والهواء: لماذا الصدأ؟',
    short: 'Oxydation des métaux',
    classes: ['3APIC'],
    footer: 'Prototype « Le concept en main » pour taalim.men, hors production. Textes et valeurs originaux. Les vitesses de rouille de l’expérience sont un modèle simplifié, pas des mesures. Non relu par un professeur de physique-chimie.'
  },

  misconceptions: {
    masse_perdue: { fr: "Le fer qui rouille ne perd pas de masse : il fixe le dioxygène de l'air, donc la rouille pèse plus que le fer de départ.", ar: 'الحديد الذي يصدأ لا يفقد كتلة: يثبت أكسجين الهواء، فالصدأ أثقل من الحديد البدئي.' },
    oxygene_oublie: { fr: "La masse ne reste pas la même pour le clou : il gagne la masse du dioxygène fixé (la masse totale fer + dioxygène, elle, se conserve).", ar: 'كتلة المسمار لا تبقى نفسها: يكسب كتلة الأكسجين المثبت، أما الكتلة الكلية فمحفوظة.' },
    eau_seule: { fr: "L'eau seule, sans dioxygène dissous, ne fait pas rouiller le fer : il faut l'eau ET le dioxygène.", ar: 'الماء وحده دون أكسجين لا يصدئ الحديد: يجب الماء والأكسجين معا.' },
    air_seul: { fr: "L'air sec ne fait presque pas rouiller le fer : il faut aussi de l'eau (ou de l'humidité).", ar: 'الهواء الجاف لا يكاد يصدئ الحديد: يجب الماء أو الرطوبة أيضا.' },
    alu_rouille: { fr: "L'aluminium réagit avec l'air, mais il se couvre d'une couche d'oxyde très fine et compacte qui le protège : il ne s'effrite pas comme le fer.", ar: 'الألومنيوم يتفاعل مع الهواء لكنه يتغطى بطبقة أكسيد رقيقة ومتماسكة تحميه.' },
    sel: { fr: "Le sel ne protège pas : il accélère la rouille. C'est pour cela que le fer rouille vite au bord de la mer.", ar: 'الملح لا يحمي بل يسرّع الصدأ، ولهذا يصدأ الحديد بسرعة قرب البحر.' },
    somme_masse: { fr: "La masse de dioxygène fixé est la différence : masse de l'oxyde − masse du métal.", ar: 'كتلة الأكسجين المثبت هي الفرق: كتلة الأكسيد − كتلة الفلز.' },
    conservation: { fr: "Rien ne se perd : masse de l'oxyde = masse du métal + masse du dioxygène consommé.", ar: 'لا شيء يضيع: كتلة الأكسيد = كتلة الفلز + كتلة الأكسجين المستهلك.' },
    proportion: { fr: "Les masses qui réagissent sont proportionnelles : si 7 g de fer fixent 3 g de dioxygène, il faut 7 g de fer pour chaque 3 g de dioxygène.", ar: 'الكتل المتفاعلة متناسبة: إذا ثبتت 7 g من الحديد 3 g من الأكسجين، نحتاج 7 g حديد لكل 3 g أكسجين.' }
  },

  hook: {
    title: 'Essaouira ou Errachidia ?',
    audio: 'audio/pc-3ac-metaux-oxydation-question.mp3',
    audioText: 'باب ديال الحديد فالصويرة حدا البحر كيصدى فشي شهور، ونفس الباب فالرشيدية كيبقى سنين، علاش؟ والصدأ، واش كيوزن كتر من الحديد ولا قل؟ دير التوقع ديالك.',
    svg: `<svg class="fig" viewBox="0 0 640 210" role="img" aria-label="Deux portails en fer, l'un rouillé au bord de la mer, l'autre intact dans le désert">
      <path d="M20 170 q60 -18 120 0 t120 0" fill="none" stroke="var(--blue)" stroke-width="3"/>
      <g stroke="var(--ink)" stroke-width="3" fill="none"><rect x="60" y="40" width="160" height="120"/><line x1="100" y1="40" x2="100" y2="160"/><line x1="140" y1="40" x2="140" y2="160"/><line x1="180" y1="40" x2="180" y2="160"/></g>
      <g fill="#a0522d" opacity=".8"><circle cx="90" cy="70" r="9"/><circle cx="150" cy="120" r="12"/><circle cx="200" cy="60" r="7"/><circle cx="120" cy="145" r="8"/></g>
      <text x="140" y="196" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="18" fill="var(--ink)">Essaouira, au bord de la mer</text>
      <g stroke="var(--ink)" stroke-width="3" fill="none"><rect x="420" y="40" width="160" height="120"/><line x1="460" y1="40" x2="460" y2="160"/><line x1="500" y1="40" x2="500" y2="160"/><line x1="540" y1="40" x2="540" y2="160"/></g>
      <circle cx="600" cy="30" r="16" fill="var(--glow)" opacity=".7"/>
      <text x="500" y="196" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="18" fill="var(--ink)">Errachidia, climat sec</text></svg>`,
    text: "Un portail en fer installé au bord de la mer, à Essaouira, est rouillé au bout de quelques mois. Le même portail à Errachidia, où l'air est sec, reste presque intact pendant des années.\nPourquoi ? Et la rouille pèse-t-elle plus ou moins que le fer ?",
    ar: 'باب من حديد قرب البحر في الصويرة يصدأ بعد أشهر، ونفس الباب في الرشيدية حيث الهواء جاف يبقى سليما سنوات.\nلماذا؟ وهل الصدأ أثقل أم أخف من الحديد؟'
  },

  predict: [
    { q: "Un clou en fer rouille. Sa masse :", ar: 'مسمار من حديد يصدأ. كتلته:',
      options: [['augmente', ''], ['diminue, car le fer est rongé', 'masse_perdue'], ['ne change pas, rien ne se perd', 'oxygene_oublie']] },
    { q: "Pour rouiller, le fer a besoin :", ar: 'لكي يصدأ الحديد يحتاج إلى:',
      options: [['de dioxygène et d’eau, ensemble', ''], ['d’eau seulement', 'eau_seule'], ['d’air seulement', 'air_seul']] }
  ],

  experiment: {
    title: 'Le tube à essai',
    intro: "Choisis le métal et ce qu'il y a dans le tube, puis laisse passer les jours. La balance indique la masse gagnée par le clou ou la lame.",
    introAr: 'اختر الفلز وما يوجد في الأنبوب، ثم دع الأيام تمر. يشير الميزان إلى الكتلة التي اكتسبها المسمار أو الصفيحة.',
    html: `<svg class="fig" viewBox="0 0 640 280" role="img" aria-label="Tube à essai contenant un clou">
      <rect x="250" y="20" width="140" height="230" rx="60" fill="none" stroke="var(--ink)" stroke-width="3"/>
      <rect id="water" x="253" y="150" width="134" height="97" rx="0" fill="var(--blue)" opacity=".25"/>
      <rect id="cap" x="244" y="10" width="152" height="26" rx="6" fill="var(--ink)"/>
      <g id="nail"></g>
      <g id="salt"></g>
      <text id="lbl" x="320" y="275" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="18" fill="var(--ink)"></text></svg>
    <div class="readout">
      <div class="card"><small>Masse gagnée</small><b id="xm"></b></div>
      <div class="card"><small>État</small><b id="xs"></b></div></div>
    <div class="row" role="group" aria-label="Métal">
      <button class="b" data-metal="fe" aria-pressed="true">Fer</button><button class="b" data-metal="al" aria-pressed="false">Aluminium</button></div>
    <div class="row" role="group" aria-label="Contenu du tube">
      <button class="b" data-k="air" aria-pressed="true">Air (dioxygène)</button><button class="b" data-k="eau" aria-pressed="true">Eau</button>
      <button class="b" data-k="sel" aria-pressed="false">Sel</button><button class="b" data-k="peint" aria-pressed="false">Peinture</button></div>
    <div class="ctl"><div><label for="J">Durée <span id="Jo"></span></label><input id="J" type="range" min="0" max="20" step="1" value="0"></div></div>`,
    missions: [
      { id: 'rouille', text: 'Fer, air et eau : laisse passer au moins 10 jours. Que devient la masse ?', ar: 'حديد وهواء وماء: دع 10 أيام على الأقل تمر. ماذا يحدث للكتلة؟' },
      { id: 'sec', text: 'Fer avec de l’air mais sans eau, puis avec de l’eau mais sans air, au moins 10 jours chacun.', ar: 'حديد مع الهواء وبدون ماء، ثم مع الماء وبدون هواء، 10 أيام على الأقل لكل منهما.' },
      { id: 'alu', text: 'Mets l’aluminium dans l’air et l’eau pendant 20 jours. Compare avec le fer.', ar: 'ضع الألومنيوم في الهواء والماء لمدة 20 يوماً. قارن مع الحديد.' }
    ],
    required: ['rouille', 'sec'],
    note: "Modèle simplifié, recalculé à chaque changement. Fer : il gagne de la masse seulement avec le dioxygène ET l'eau, sans peinture ; le sel triple la vitesse ; la rouille poreuse laisse l'air atteindre le fer, donc la masse continue d'augmenter. Aluminium : une couche d'oxyde compacte se forme en un jour ou deux, puis plus rien.",
    mount(root, api) {
      const $ = s => root.querySelector(s), nf = api.nf;
      const S = { metal: 'fe', air: true, eau: true, sel: false, peint: false };
      let noAir = false, noWater = false;
      const gain = (d) => { // mg gagnés au bout de d jours
        if (S.metal === 'al') return S.air ? 4 * (1 - Math.exp(-d)) : 0;
        if (!S.air || !S.eau || S.peint) return 0;
        return 6 * (S.sel ? 3 : 1) * d;
      };
      const show = () => {
        const d = +$('#J').value, g = gain(d);
        root.querySelectorAll('[data-metal]').forEach(b => b.setAttribute('aria-pressed', b.dataset.metal === S.metal));
        root.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', S[b.dataset.k]));
        $('#water').setAttribute('opacity', S.eau ? '.25' : '0');
        $('#cap').setAttribute('fill', S.air ? 'none' : 'var(--ink)');
        $('#cap').setAttribute('stroke', 'var(--ink)');
        $('#salt').innerHTML = S.sel && S.eau ? Array.from({ length: 14 }, (_, i) => `<rect x="${262 + (i * 37) % 118}" y="${160 + (i * 23) % 80}" width="5" height="5" fill="var(--ink)" opacity=".5"/>`).join('') : '';
        const rust = S.metal === 'fe' ? Math.min(1, g / 200) : 0;
        const base = S.metal === 'fe' ? (S.peint ? '#4a7a5c' : '#7d848a') : '#c9cfd4';
        let n = `<rect x="312" y="60" width="16" height="170" rx="3" fill="${base}" stroke="var(--ink)" stroke-width="1.5"/>`;
        if (S.metal === 'fe') n += `<rect x="298" y="50" width="44" height="12" rx="3" fill="${base}" stroke="var(--ink)" stroke-width="1.5"/>`;
        for (let i = 0; i < Math.round(rust * 26); i++) n += `<circle cx="${314 + (i * 7) % 14}" cy="${70 + (i * 41) % 160}" r="${3 + (i % 3)}" fill="#a0522d"/>`;
        if (S.metal === 'al' && g > 0.5) n += `<rect x="309" y="57" width="22" height="176" rx="5" fill="none" stroke="var(--glow-text)" stroke-width="2" stroke-dasharray="3 3"/>`;
        $('#nail').innerHTML = n;
        $('#lbl').textContent = (S.metal === 'fe' ? 'clou en fer' : 'lame d’aluminium') + (S.peint && S.metal === 'fe' ? ' peint' : '');
        $('#xm').textContent = nf(g, 0) + ' mg';
        $('#xs').textContent = S.metal === 'al' ? (g > 0.5 ? 'couche d’oxyde protectrice' : 'brillant') : g === 0 ? 'intact' : rust < .4 ? 'taches de rouille' : 'très rouillé';
        $('#Jo').textContent = '= ' + d + ' jour' + (d > 1 ? 's' : '');
        if (S.metal === 'fe' && S.air && S.eau && !S.peint && d >= 10) api.done('rouille');
        if (S.metal === 'fe' && d >= 10 && !S.peint) { if (S.air && !S.eau) noWater = true; if (!S.air && S.eau) noAir = true; }
        if (noAir && noWater) api.done('sec');
        if (S.metal === 'al' && S.air && S.eau && d >= 20) api.done('alu');
      };
      root.querySelectorAll('[data-metal]').forEach(b => b.addEventListener('click', () => { S.metal = b.dataset.metal; show(); }));
      root.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { S[b.dataset.k] = !S[b.dataset.k]; show(); }));
      $('#J').addEventListener('input', show);
      show();
    }
  },

  rule: {
    audio: 'audio/pc-3ac-metaux-oxydation-regle.mp3',
    audioText: 'القاعدة هي: الحديد كيصدى إلا كان عندو الهوا والما بجوج. الملحة كتزرب الصدأ. والصدأ كيوزن كتر من الحديد، حيت الحديد كيشد الأوكسجين ديال الهوا. والألومنيوم كيدير طبقة رقيقة كتحميه، ولهذا ما كيتاكلش بحال الحديد. وباش نحميو الحديد، كنصبغوه ولا كندهنوه.',
    blocks: [
      { formula: '4 Fe + 3 O₂ → 2 Fe₂O₃', text: "Le fer réagit lentement avec le dioxygène de l'air en présence d'eau : c'est la rouille (un oxyde de fer). Le sel accélère la réaction. La rouille est poreuse : elle laisse l'air atteindre le fer, qui continue de rouiller.", ar: 'يتفاعل الحديد ببطء مع أكسجين الهواء بوجود الماء فيتكون الصدأ، وهو مسامي فيستمر التآكل.' },
      { formula: '4 Al + 3 O₂ → 2 Al₂O₃', text: "L'aluminium s'oxyde aussi, mais la couche d'alumine est fine et compacte : elle protège le métal en dessous.", ar: 'الألومنيوم يتأكسد أيضا، لكن طبقة الألومين رقيقة ومتماسكة فتحميه.' },
      { formula: 'm(métal) + m(O₂) = m(oxyde)', text: "La masse se conserve : l'oxyde pèse la masse du métal plus celle du dioxygène fixé. Pour protéger le fer : peinture, huile, graisse ou couche de zinc.", ar: 'الكتلة محفوظة: كتلة الأكسيد = كتلة الفلز + كتلة الأكسجين المثبت.' }
    ],
    seen: "le clou en fer ne gagne de la masse qu'avec l'air ET l'eau ; avec du sel, trois fois plus vite ; peint, il reste intact. L'aluminium gagne quelques milligrammes le premier jour, puis plus rien."
  },

  proof: {
    title: 'Pourquoi la rouille pèse-t-elle plus que le fer ?',
    html: `<p>La rouille n'est pas du fer « abîmé » : c'est un nouveau corps, formé d'atomes de fer <b>et</b> d'atomes d'oxygène venus de l'air. Les atomes de fer sont toujours là, et des atomes d'oxygène s'y sont ajoutés.</p>
      <p>Dans une réaction chimique, les atomes ne disparaissent pas et n'apparaissent pas : la masse totale se conserve (Lavoisier). Pour le clou seul, la masse augmente donc exactement de la masse de dioxygène qu'il a fixée.</p>
      <p>L'aluminium fixe lui aussi de l'oxygène, mais sa couche d'oxyde bouche le passage : l'air n'atteint plus le métal, la réaction s'arrête.</p>`,
    ar: 'الصدأ جسم جديد من ذرات الحديد وذرات الأكسجين القادمة من الهواء. الذرات لا تختفي في التفاعل، فالكتلة الكلية محفوظة، وكتلة المسمار تزداد بكتلة الأكسجين المثبت. طبقة أكسيد الألومنيوم تسد الطريق على الهواء فيتوقف التفاعل.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) { const k = R.pick([1, 2, 4]), mf = 5.6 * k, mr = 8 * k;
        return { q: `Un objet contenant ${R.nf(mf, 1)} g de fer rouille complètement et donne ${R.nf(mr, 1)} g de rouille.\nQuelle masse de dioxygène a-t-il fixée ?`, ar: `جسم يحتوي على ${R.nf(mf, 1)} g من الحديد صدئ كلياً وأعطى ${R.nf(mr, 1)} g من الصدأ.\nما كتلة ثنائي الأكسجين التي ثبّتها؟`, unit: 'g', ans: mr - mf, digits: 1,
          traps: [[mr + mf, 'somme_masse'], [mf, 'conservation']] }; } },
      { label: 'Niveau 2', make(R) { const k = R.pick([1, 2, 3]), ma = 2.7 * k, mo = 2.4 * k;
        return { q: `${R.nf(ma, 1)} g d'aluminium réagissent avec ${R.nf(mo, 1)} g de dioxygène : 4 Al + 3 O₂ → 2 Al₂O₃.\nQuelle masse d'oxyde d'aluminium obtient-on ?`, ar: `${R.nf(ma, 1)} g من الألومنيوم تتفاعل مع ${R.nf(mo, 1)} g من ثنائي الأكسجين: 4 Al + 3 O₂ → 2 Al₂O₃.\nما كتلة أكسيد الألومنيوم المحصل عليها؟`, unit: 'g', ans: ma + mo, digits: 1,
          traps: [[ma, 'conservation'], [ma - mo, 'somme_masse']] }; } },
      { label: 'Niveau 3', make(R) { const g = R.pick([3, 6, 9, 12]);
        return { q: `Quand le fer rouille, 7 g de fer fixent 3 g de dioxygène.\nUne grille a fixé ${g} g de dioxygène. Quelle masse de fer a rouillé ?`, ar: `حين يصدأ الحديد، تثبّت 7 g من الحديد 3 g من ثنائي الأكسجين.\nشبكة ثبّتت ${g} g من ثنائي الأكسجين. ما كتلة الحديد التي صدئت؟`, unit: 'g', ans: g * 7 / 3, digits: 1,
          traps: [[g * 3 / 7, 'proportion'], [g * 7, 'proportion']] }; } }
    ]
  },

  check: [
    { q: "Un clou est placé dans de l'eau bouillie (sans air) sous une couche d'huile. Au bout de deux semaines :", ar: 'مسمار في ماء مغلي (بدون هواء) تحت طبقة زيت. بعد أسبوعين:',
      options: [['il n’a presque pas rouillé', ''], ['il a rouillé, puisqu’il est dans l’eau', 'eau_seule'], ['il a rouillé plus vite que dans l’air', 'eau_seule']] },
    { q: "Les fenêtres en aluminium d'une maison au bord de la mer :", ar: 'نوافذ الألومنيوم في بيت قرب البحر:',
      options: [['se couvrent d’une fine couche qui les protège', ''], ['rouillent et s’effritent comme le fer', 'alu_rouille'], ['sont protégées par le sel de la mer', 'sel']] },
    { q: "11,2 g de fer donnent 16 g de rouille. La masse de dioxygène fixé est :", ar: '11,2 g من الحديد تعطي 16 g من الصدأ. كتلة الأكسجين المثبت:',
      options: [['4,8 g', ''], ['27,2 g', 'somme_masse'], ['0 g : la masse se conserve', 'oxygene_oublie']] }
  ]
};
/* LESSON:END */
