/* LESSON:BEGIN · SVT 2AC · La reproduction des plantes à fleurs */
const LESSON = {
  meta: {
    kicker: 'SVT · 2e année collège · Le concept en main',
    title: 'La reproduction des plantes à fleurs',
    titleAr: 'التوالد عند النباتات الزهرية',
    short: 'Plantes à fleurs',
    classes: ['2APIC'],
    footer: 'Fleur hermaphrodite simplifiée à une loge ovarienne. Les modes de dispersion des graines et la germination ne sont pas traités. Non relu par un professeur.'
  },

  misconceptions: {
    etamine_femelle: { fr: "L'étamine est l'organe mâle : elle porte les anthères qui produisent le pollen. Le pistil est l'organe femelle.", ar: 'السداة هي العضو الذكري: تحمل المآبر التي تنتج حبوب اللقاح. المدقة هي العضو الأنثوي.' },
    petale_role: { fr: "Les pétales attirent les insectes mais ne produisent ni pollen ni graines : ce ne sont pas des organes reproducteurs.", ar: 'التويجات تجذب الحشرات لكنها لا تنتج لقاحا ولا بذورا: ليست أعضاء تكاثر.' },
    fruit_sans_pollen: { fr: "Sans pollen sur le stigmate il n'y a pas de fécondation, donc pas de fruit : la fleur se dessèche.", ar: 'دون لقاح على الميسم لا إخصاب ولا ثمرة: تذبل الزهرة.' },
    pollinisation_fecondation: { fr: "La pollinisation est le transport du pollen sur le stigmate. La fécondation est l'union des gamètes : elle demande du pollen de la même espèce.", ar: 'التأبير هو نقل اللقاح إلى الميسم. الإخصاب هو اتحاد المشيجين: يتطلب لقاحا من النوع نفسه.' },
    graine_ovaire: { fr: "L'ovule fécondé devient la graine ; c'est l'ovaire qui devient le fruit. Chaque graine vient d'un ovule fécondé.", ar: 'البويضة الملقحة تصير بذرة، والمبيض هو الذي يصير ثمرة. لكل بذرة بويضة ملقحة.' },
    ovule_non_feconde: { fr: "Un ovule non fécondé ne devient pas une graine : seul le nombre d'ovules fécondés compte.", ar: 'البويضة غير الملقحة لا تصير بذرة: المهم عدد البويضات الملقحة.' },
    sachet_fruit: { fr: "Une fleur sous sachet ne reçoit pas de pollen : elle ne donne pas de fruit. On retire ces fleurs du compte.", ar: 'الزهرة تحت الكيس لا تتلقى لقاحا فلا تعطي ثمرة. نستبعدها من العد.' },
    compte_sachet: { fr: "On demande les fleurs qui donnent un fruit, pas celles sous sachet : on retire les fleurs protégées du total.", ar: 'المطلوب الأزهار التي تعطي ثمرة لا التي تحت الكيس: نطرح المحمية من المجموع.' }
  },

  hook: {
    title: 'D\'une fleur à une amande',
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Une fleur en février, une amande en été">
      <path class="ink" d="M90 130 V84" style="fill:none"/>
      <ellipse class="ink" cx="90" cy="64" rx="22" ry="12" style="fill:var(--card)" transform="rotate(-30 90 64)"/><ellipse class="ink" cx="90" cy="64" rx="22" ry="12" style="fill:var(--card)" transform="rotate(30 90 64)"/><circle cx="90" cy="64" r="6" style="fill:var(--glow);stroke:var(--ink);stroke-width:2"/>
      <text x="90" y="146" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">février</text>
      <text x="200" y="82" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="40" fill="var(--heat-text)">?</text>
      <path class="ink" d="M310 130 V92" style="fill:none"/><path class="ink" d="M310 52 Q338 76 310 112 Q282 76 310 52 Z" style="fill:var(--card)"/><path class="ink" d="M310 66 Q322 78 310 100" style="stroke-width:1.6;opacity:.6"/>
      <text x="310" y="146" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">été</text></svg>`,
    text: "En février l'amandier est couvert de fleurs. En été, on récolte des amandes.\nComment une fleur devient-elle un fruit ?",
    ar: 'في فبراير تكتسي شجرة اللوز بالأزهار. في الصيف نجني اللوز.\nكيف تصير الزهرة ثمرة؟',
    audio: 'audio/svt-2ac-reproduction-plantes-question.mp3',
    audioText: "فبراير، شجرة اللوز كلها زهر. وفالصيف كنلقاو اللوز. كيفاش الزهرة كتولي ثمرة؟ دير التوقع ديالك."
  },

  predict: [
    { q: "Dans une fleur, l'organe mâle qui produit le pollen est :", ar: 'في الزهرة، العضو الذكري المنتج للقاح هو:',
      options: [["l'étamine", ''], ['le pistil', 'etamine_femelle'], ['le pétale', 'petale_role']] },
    { q: "Une fleur est couverte d'un sachet fermé avant son ouverture : aucun insecte ne peut venir.\nElle donnera :", ar: 'زهرة مغطاة بكيس مغلق قبل تفتحها: لا تستطيع أي حشرة الاقتراب.\nستعطي:',
      options: [['pas de fruit', ''], ['un fruit normal', 'fruit_sans_pollen'], ['un fruit sans graine', 'fruit_sans_pollen']] }
  ],

  experiment: {
    title: 'Suis la fleur jusqu\'au fruit',
    intro: "Choisis si la fleur est sous un sachet, d'où vient le pollen, puis avance étape par étape. Le dessin montre jusqu'où la fleur peut aller.",
    html: `<svg class="fig" id="cc" viewBox="0 0 400 230" role="img" aria-label="Fleur en coupe de la floraison au fruit" aria-live="polite">
      <g id="dyn"></g></svg>
    <div class="readout" id="rd"></div>
    <div class="ctl" style="margin-top:6px">
      <div><label>Sachet autour de la fleur <span class="ar" style="font-size:14px">كيس حول الزهرة</span></label><div class="seg" data-k="sa"><button data-v="0" class="on">non</button><button data-v="1">oui</button></div></div>
      <div><label>Pollen déposé <span class="ar" style="font-size:14px">اللقاح المودع</span></label><div class="seg" data-k="po"><button data-v="0" class="on">même espèce</button><button data-v="1">autre espèce</button></div></div>
      <div><label>Étape <span class="ar" style="font-size:14px">المرحلة</span></label><div class="seg" data-k="et"><button data-v="1" class="on">1 fleur</button><button data-v="2">2 pollinisation</button><button data-v="3">3 fécondation</button><button data-v="4">4 fruit</button></div></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Sachet</th><th>Pollen</th><th>Résultat</th></tr></thead><tbody id="log"><tr><td colspan="3" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'fruit', text: "Sans sachet, avec du pollen de la même espèce, va jusqu'à l'étape 4.\nQue devient l'ovaire ?" },
      { id: 'sachet', text: "Mets un sachet et demande l'étape 4.\nJusqu'où va la fleur ?" },
      { id: 'autre', text: "Sans sachet, dépose du pollen d'une autre espèce et demande l'étape 3.\nY a-t-il fécondation ?" }
    ],
    required: ['fruit', 'sachet'],
    note: "Le fruit se forme seulement si du pollen de la même espèce arrive sur le stigmate (pollinisation) puis féconde l'ovule (fécondation). L'ovule fécondé devient la graine, l'ovaire devient le fruit. Dessin simplifié.",
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const S = { sa: 0, po: 0, et: 1 };
      const ink = 'fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round';
      const NAMES = ['', 'fleur', 'pollinisation', 'fécondation', 'fruit'];
      const maxStage = () => S.sa ? 1 : S.po ? 2 : 4;
      const eff = () => Math.min(S.et, maxStage());
      const draw = () => {
        const st = eff(), same = !S.po; let g = '';
        g += `<path d="M200 226 V168" style="${ink};stroke:var(--ok, #2f8f4e);stroke-width:4"/>`;
        if (st < 4) {
          g += `<path d="M196 168 C150 170 112 150 108 96 C150 100 188 120 196 168 Z M204 168 C250 170 288 150 292 96 C250 100 212 120 204 168 Z" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/>`;
          g += `<path d="M196 164 L160 100 M204 164 L240 100" style="${ink};stroke-width:2"/><ellipse cx="160" cy="96" rx="9" ry="6" style="fill:var(--glow);stroke:var(--ink);stroke-width:2"/><ellipse cx="240" cy="96" rx="9" ry="6" style="fill:var(--glow);stroke:var(--ink);stroke-width:2"/>`;
          g += `<path d="M200 140 V86" style="${ink};stroke-width:3.2"/><circle cx="200" cy="80" r="7" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/>`;
          g += `<ellipse cx="200" cy="158" rx="22" ry="24" style="fill:var(--card);stroke:var(--ink);stroke-width:2.6"/><circle cx="200" cy="160" r="6" style="fill:var(--card);stroke:var(--ink);stroke-width:2"/>`;
          if (st === 1) g += `<g style="fill:var(--glow);stroke:var(--ink);stroke-width:1"><circle cx="156" cy="86" r="3"/><circle cx="165" cy="84" r="3"/><circle cx="236" cy="86" r="3"/><circle cx="245" cy="84" r="3"/></g>`;
          if (st >= 2) g += `<g style="fill:${same ? 'var(--glow)' : 'var(--soft)'};stroke:var(--ink);stroke-width:1"><circle cx="196" cy="72" r="3.4"/><circle cx="204" cy="71" r="3.4"/><circle cx="200" cy="66" r="3.4"/></g>`;
          if (st >= 3) g += `<path d="M200 80 V152" style="${ink};stroke:var(--heat-text);stroke-width:2.6;stroke-dasharray:6 4"/><circle cx="200" cy="160" r="6" style="fill:var(--heat);stroke:var(--ink);stroke-width:2"/>`;
        } else {
          g += `<path d="M200 168 L200 150" style="${ink}"/><ellipse cx="200" cy="140" rx="54" ry="44" style="fill:var(--card);stroke:var(--ink);stroke-width:2.8"/><ellipse cx="200" cy="140" rx="16" ry="22" style="fill:var(--heat);opacity:.8;stroke:var(--ink);stroke-width:2.2"/>`;
          g += `<text x="200" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">ovaire → fruit</text><text x="262" y="146" font-size="13" font-weight="700" fill="var(--ink)">graine</text><path d="M258 142 L218 140" style="${ink};stroke-width:1.6"/>`;
        }
        if (S.sa) g += `<path d="M96 60 H304 V176 Q200 196 96 176 Z" style="fill:none;stroke:var(--heat-text);stroke-width:2.4;stroke-dasharray:7 5"/><text x="330" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heat-text)">sachet</text>`;
        const lab = st === 1 ? 'fleur ouverte' : st === 2 ? (same ? 'pollinisation' : 'pollen d\'une autre espèce') : st === 3 ? 'fécondation' : 'fruit et graine';
        g += `<text x="200" y="20" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)">${lab}</text>`;
        if (st === 2 && !same && S.et >= 3) g += `<text x="200" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heat-text)">pas de fécondation : la fleur se dessèche</text>`;
        if (S.sa && S.et >= 2) g += `<text x="200" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heat-text)">aucun pollen n'arrive : pas de fruit</text>`;
        $('#dyn').innerHTML = g;
      };
      const update = () => {
        draw();
        const st = eff(), mx = maxStage();
        const stuck = S.et > mx;
        const why = S.sa ? ['Le sachet empêche le pollen d\'arriver : pas de pollinisation.', 'الكيس يمنع وصول اللقاح: لا تأبير.'] : S.po ? ['Le pollen d\'une autre espèce ne féconde pas l\'ovule.', 'لقاح نوع آخر لا يخصب البويضة.'] : ['Pollen de la même espèce : la fécondation est possible.', 'لقاح من النوع نفسه: الإخصاب ممكن.'];
        $('#rd').innerHTML = `<div class="card"><small>Étape atteinte</small><small class="ar" dir="rtl">المرحلة المبلغة</small><b>${NAMES[st]}</b></div><div class="card"><small>Fruit</small><small class="ar" dir="rtl">الثمرة</small><b>${st === 4 ? 'oui' : 'non'}</b></div><div class="card" style="grid-column:1/-1"><small>${why[0]}${stuck ? ' La fleur ne va pas plus loin.' : ''}</small><small class="ar" dir="rtl">${why[1]}</small></div>`;
        $$('.seg[data-k]').forEach(g => $$('.seg[data-k="' + g.dataset.k + '"] button').forEach(b => { const v = +b.dataset.v === S[g.dataset.k]; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }));
      };
      const check = () => {
        if (!S.sa && !S.po && S.et === 4) api.done('fruit');
        if (S.sa && S.et === 4) api.done('sachet');
        if (!S.sa && S.po && S.et === 3) api.done('autre');
      };
      $$('.seg[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = +b.dataset.v; update(); check(); });
      const runs = [];
      $('#note').onclick = () => { runs.push([S.sa ? 'oui' : 'non', S.po ? 'autre espèce' : 'même espèce', NAMES[eff()]]); $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join(''); };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: "étamine : organe mâle (pollen) · pistil : organe femelle (ovules)", text: "La fleur porte des étamines, qui produisent le pollen, et un pistil, dont l'ovaire contient les ovules. Les pétales attirent les insectes.", ar: 'تحمل الزهرة سداة تنتج اللقاح ومدقة يضم مبيضها البويضات. تجذب التويجات الحشرات.' },
      { formula: "pollinisation : le pollen arrive sur le stigmate", text: "Les insectes ou le vent transportent le pollen jusqu'au stigmate. C'est la pollinisation.", ar: 'تنقل الحشرات أو الرياح اللقاح إلى الميسم. هذا هو التأبير.' },
      { formula: "fécondation : ovule → graine · ovaire → fruit", text: "Le pollen de la même espèce forme un tube jusqu'à l'ovule : les gamètes s'unissent. L'ovule fécondé devient la graine, l'ovaire devient le fruit.", ar: 'يكوّن لقاح النوع نفسه أنبوبا نحو البويضة فيتحد المشيجان. البويضة الملقحة تصير بذرة والمبيض يصير ثمرة.' }
    ],
    seen: "Sans sachet et avec du pollen de la même espèce, la fleur va jusqu'au fruit. Sous un sachet, ou avec le pollen d'une autre espèce, elle s'arrête et se dessèche.",
    audio: 'audio/svt-2ac-reproduction-plantes-regle.mp3',
    audioText: "القاعدة هي هادي. الزهرة فيها عضو ذكري هو السداة، كتنتج حبوب اللقاح، وعضو أنثوي هو المدقة، المبيض ديالها فيه البويضات. نقل حبوب اللقاح للميسم كيسمى التأبير، والنحل والريح هوما لي كيديرو هادشي. من بعد، حبة اللقاح ديال نفس النوع كتوصل للبويضة وكيتحد المشيجان، وهادي هي الإخصاب. البويضة كتولي بذرة، والمبيض كيولي ثمرة."
  },

  proof: {
    title: 'Pourquoi le pollen d\'une autre espèce ne donne-t-il pas de fruit ?',
    html: `<p>Pour féconder, le pollen doit former un tube qui descend dans le style jusqu'à l'ovule. Le stigmate reconnaît le pollen de sa propre espèce ; celui d'une autre espèce ne forme pas de tube.</p>
      <p>Le pollen est bien arrivé (pollinisation), mais les gamètes ne s'unissent pas : il n'y a pas de fécondation, donc pas de graine ni de fruit.</p>`,
    ar: 'لكي يخصب، يكوّن اللقاح أنبوبا ينزل في القلم إلى البويضة. الميسم يتعرف على لقاح نوعه، ولقاح نوع آخر لا يكوّن أنبوبا. لا إخصاب إذن، فلا بذرة ولا ثمرة.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const n = R.pick([40, 60, 80]), k = R.pick([10, 15]);
        return { q: `Un amandier a ${n} fleurs. Avant leur ouverture, ${k} fleurs sont couvertes d'un sachet fermé. Toutes les autres reçoivent du pollen de la même espèce et sont fécondées.\nCombien de fruits obtient-on ?\nكم ثمرة نحصل عليها؟`, unit: 'fruits', ans: n - k, digits: 0,
          traps: [[n, 'sachet_fruit'], [k, 'compte_sachet']] }; } },
      { label: 'Niveau 2', make(R) {
        const a = R.pick([20, 25, 30]), b = R.pick([10, 15]);
        return { q: `Sur 50 fleurs, ${a} reçoivent du pollen de la même espèce, ${b} reçoivent du pollen d'une autre espèce, les autres ne reçoivent aucun pollen.\nCombien de fleurs donneront un fruit ?\nكم زهرة ستعطي ثمرة؟`, unit: 'fruits', ans: a, digits: 0,
          traps: [[a + b, 'pollinisation_fecondation'], [50, 'fruit_sans_pollen']] }; } },
      { label: 'Niveau 3', make(R) {
        const o = R.pick([7, 9, 11]), p = R.pick([3, 4, 5]);
        return { q: `L'ovaire d'une fleur contient ${o} ovules. ${p} grains de pollen de la même espèce forment un tube et fécondent chacun un ovule différent.\nCombien de graines dans le fruit ?\nكم بذرة في الثمرة؟`, unit: 'graines', ans: p, digits: 0,
          traps: [[o, 'graine_ovaire'], [o - p, 'ovule_non_feconde']] }; } }
    ]
  },

  check: [
    { q: "Après la fécondation, l'ovaire de la fleur devient :", ar: 'بعد الإخصاب يصير مبيض الزهرة:',
      options: [['le fruit', ''], ['la graine', 'graine_ovaire'], ['les pétales', 'petale_role']] },
    { q: "Le transport du pollen jusqu'au stigmate s'appelle :", ar: 'نقل اللقاح إلى الميسم يسمى:',
      options: [['la pollinisation', ''], ['la fécondation', 'pollinisation_fecondation'], ['la formation du fruit', 'pollinisation_fecondation']] },
    { q: 'Pour qu\'une fleur donne un fruit, il faut :', ar: 'لكي تعطي الزهرة ثمرة يجب:',
      options: [['du pollen de la même espèce sur le stigmate, puis la fécondation', ''], ['seulement de l\'eau et du soleil', 'fruit_sans_pollen'], ['que les pétales tombent', 'petale_role']] }
  ]
};
/* LESSON:END */
