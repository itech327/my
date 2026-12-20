/* LESSON:BEGIN · SVT 1AC · La classification des êtres vivants */
const LESSON = {
  meta: {
    kicker: 'SVT · 1re année collège · Le concept en main',
    title: 'La classification des êtres vivants',
    titleAr: 'تصنيف الكائنات الحية',
    short: 'Classification',
    classes: ['1APIC'],
    footer: 'Groupes simplifiés : vertébrés (poissons, oiseaux, mammifères) et arthropodes (insectes à 6 pattes, arachnides à 8 pattes). Dessins et critères simplifiés. Non relu par un professeur.'
  },

  misconceptions: {
    classe_milieu: { fr: "On ne classe pas selon le milieu de vie : la baleine vit dans l'eau, mais c'est un mammifère.", ar: 'لا نصنف حسب مكان العيش: الحوت يعيش في الماء وهو من الثدييات.' },
    classe_apparence: { fr: 'La forme du corps ne suffit pas à classer : on cherche des caractères communs, comme la colonne vertébrale, les poils ou les plumes.', ar: 'الشكل لا يكفي للتصنيف، نبحث عن صفات مشتركة.' },
    araignee_insecte: { fr: 'Une araignée a 8 pattes : ce n\'est pas un insecte (6 pattes) mais un arachnide.', ar: 'العنكبوت له 8 أرجل: ليس حشرة (6 أرجل) بل عنكبوتي.' },
    colonne_vertebrale: { fr: 'Ce qui distingue les vertébrés des invertébrés, c\'est la colonne vertébrale, pas la taille ni le nombre de pattes.', ar: 'الفقريات تتميز بالعمود الفقري لا بالحجم ولا بعدد الأرجل.' },
    confond_couverture: { fr: 'Les oiseaux ont des plumes, les poissons des écailles, les mammifères des poils.', ar: 'الطيور لها ريش والأسماك قشور والثدييات شعر.' },
    insecte_pattes: { fr: 'Un insecte n\'a pas de colonne vertébrale et a 6 pattes.', ar: 'الحشرة بلا عمود فقري ولها 6 أرجل.' },
    oublie_arachnide: { fr: 'Les araignées sont aussi des arthropodes : sans colonne vertébrale, avec des pattes articulées. On compte insectes et araignées ensemble.', ar: 'العناكب أيضا مفصليات: بلا عمود فقري. نعدّ الحشرات والعناكب معا.' },
    compte_vertebres: { fr: 'Les arthropodes n\'ont pas de colonne vertébrale : on ne compte pas les animaux qui en ont une, même s\'ils ont des pattes.', ar: 'المفصليات بلا عمود فقري: لا نعدّ الحيوانات ذات العمود الفقري ولو كانت لها أرجل.' },
    exclut_baleine: { fr: 'La baleine est un mammifère même sans pattes : elle a des poils et allaite ses petits. On ne classe pas selon les pattes ni le milieu de vie.', ar: 'الحوت من الثدييات رغم غياب الأرجل: له شعر ويرضع صغاره.' },
    inclut_poisson: { fr: 'Sans pattes ne veut pas dire mammifère : le poisson a des écailles et n\'allaite pas.', ar: 'غياب الأرجل لا يعني أنه من الثدييات: السمكة لها قشور ولا ترضع.' }
  },

  hook: {
    title: "La baleine n'est pas un poisson",
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Un poisson et une baleine, deux animaux qui nagent">
      <path class="ink" style="fill:var(--card)" d="M30 78 Q70 40 126 78 Q70 116 30 78 Z"/><path class="ink" style="fill:var(--card)" d="M122 78 L156 52 L148 78 L156 104 Z"/><circle cx="52" cy="72" r="3.5" fill="var(--ink)"/>
      <path class="ink" d="M44 84 q8 -10 16 0 M62 84 q8 -10 16 0 M80 84 q8 -10 16 0" style="stroke-width:1.4;opacity:.6"/>
      <text x="90" y="136" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)">poisson</text>
      <text x="200" y="86" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="40" fill="var(--heat-text)">?</text>
      <path class="ink" style="fill:var(--card)" d="M250 84 Q282 36 346 70 Q372 84 340 100 Q290 124 250 84 Z"/><path class="ink" style="fill:var(--card)" d="M344 74 L384 52 L376 78 L386 100 L344 90"/><circle cx="276" cy="78" r="3.5" fill="var(--ink)"/>
      <path class="ink" d="M262 100 q30 12 66 0" style="stroke-width:1.4;opacity:.6"/>
      <text x="310" y="136" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)">baleine</text></svg>`,
    text: 'La baleine nage comme un poisson. Pourtant les scientifiques la rangent avec les chiens et les chevaux.\nPourquoi ?',
    ar: 'الحوت يسبح مثل السمكة، ومع ذلك يضعه العلماء مع الكلاب والخيل.\nلماذا؟',
    audio: 'audio/svt-1ac-classification-question.mp3',
    audioText: "الحوت كيعوم بحال السمك، ولكن العلماء كيصنفوه مع الكلاب والخيل. علاش صنفوه هاكا؟ دير التوقع ديالك."
  },

  predict: [
    { q: 'La baleine vit dans l\'eau et nage.\nElle est classée parmi :', ar: 'الحوت يعيش في الماء ويسبح.\nيُصنف ضمن:',
      options: [['les mammifères', ''], ['les poissons', 'classe_milieu'], ['les reptiles', 'classe_apparence']] },
    { q: 'Une araignée a 8 pattes.\nC\'est :', ar: 'للعنكبوت 8 أرجل.\nهو:',
      options: [['un arachnide', ''], ['un insecte', 'araignee_insecte'], ['un vertébré, car elle a beaucoup de pattes', 'colonne_vertebrale']] }
  ],

  experiment: {
    title: 'Fabrique un animal',
    intro: 'Choisis les quatre critères et regarde l\'animal se dessiner. Le tableau compte les critères communs avec cinq animaux types, sur 4.',
    html: `<svg class="fig" id="ani" viewBox="0 0 400 230" role="img" aria-label="Animal dessiné avec les critères choisis" aria-live="polite">
      <defs>
        <pattern id="pS" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M0 12 Q8 0 16 12" style="fill:none;stroke:var(--ink);stroke-width:1.4;opacity:.55"/></pattern>
        <pattern id="pF" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M3 13 L7 3 L11 13 M7 3 L7 13" style="fill:none;stroke:var(--ink);stroke-width:1.2;opacity:.55"/></pattern>
        <pattern id="pH" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M2 9 L4 3 M7 9 L9 3" style="fill:none;stroke:var(--ink);stroke-width:1.3;opacity:.6"/></pattern>
        <clipPath id="cb"><ellipse cx="190" cy="110" rx="90" ry="42"/><circle cx="292" cy="98" r="26"/></clipPath>
      </defs>
      <line class="ink" x1="20" y1="194" x2="380" y2="194" style="stroke-width:1.4;opacity:.35"/>
      <g id="cr"></g>
      <text id="gn" x="200" y="26" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="21" fill="var(--ink)"></text>
      <text id="ga" x="200" y="50" text-anchor="middle" direction="rtl" font-family="Noto Naskh Arabic, serif" font-size="16" fill="var(--soft)"></text></svg>
    <div class="ctl" style="margin-top:6px">
      <div><label>Colonne vertébrale <span class="ar" style="font-size:14px">العمود الفقري</span></label><div class="seg" data-k="v"><button data-v="0">non</button><button data-v="1" class="on">oui</button></div></div>
      <div><label>Pattes <span class="ar" style="font-size:14px">الأرجل</span></label><div class="seg" data-k="pat"><button data-v="0">0</button><button data-v="2">2</button><button data-v="4" class="on">4</button><button data-v="6">6</button><button data-v="8">8</button></div></div>
      <div><label>Couverture du corps <span class="ar" style="font-size:14px">غطاء الجسم</span></label><div class="seg" data-k="cov"><button data-v="0">aucune</button><button data-v="1">écailles</button><button data-v="2">plumes</button><button data-v="3" class="on">poils</button></div></div>
      <div><label>Allaite ses petits <span class="ar" style="font-size:14px">يرضع صغاره</span></label><div class="seg" data-k="all"><button data-v="0">non</button><button data-v="1" class="on">oui</button></div></div></div>
    <h3 style="margin:12px 0 4px">Critères communs avec un animal type</h3>
    <div id="sc" style="display:grid;gap:6px"></div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Vertèbres</th><th>Pattes</th><th>Couverture</th><th>Allaite</th><th>Plus proche</th></tr></thead><tbody id="log"><tr><td colspan="5" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'oiseau', text: "Compose un oiseau : colonne vertébrale, 2 pattes, des plumes, il n'allaite pas.\nQuel score obtiens-tu avec l'oiseau ?" },
      { id: 'baleine', text: "Compose la baleine : colonne vertébrale, aucune patte, des poils, elle allaite.\nAvec quel animal type a-t-elle le plus de critères communs ?" },
      { id: 'insecte', text: 'Compose un insecte : pas de colonne vertébrale, 6 pattes, aucune couverture.\nQuel score obtiens-tu avec l\'araignée ?' },
      { id: 'defi', text: 'Défi : un animal sans colonne vertébrale et à 8 pattes.\nEst-ce un insecte ?' }
    ],
    required: ['oiseau', 'baleine'],
    note: 'Chaque groupe se reconnaît à des critères : colonne vertébrale, pattes, couverture du corps, allaitement. Score = nombre de critères communs sur 4. Modèle simplifié : un vrai animal peut avoir des critères en plus.',
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const S = { v: 1, pat: 4, cov: 3, all: 1 };
      const T = [
        { fr: 'poisson', ar: 'سمكة', v: 1, pat: 0, cov: 1, all: 0 },
        { fr: 'oiseau', ar: 'طائر', v: 1, pat: 2, cov: 2, all: 0 },
        { fr: 'mammifère', ar: 'ثدييات', v: 1, pat: 4, cov: 3, all: 1 },
        { fr: 'insecte', ar: 'حشرة', v: 0, pat: 6, cov: 0, all: 0 },
        { fr: 'araignée', ar: 'عنكبوت', v: 0, pat: 8, cov: 0, all: 0 }
      ];
      const COV = ['aucune', 'écailles', 'plumes', 'poils'];
      const score = t => (S.v === t.v) + (S.pat === t.pat) + (S.cov === t.cov) + (S.all === t.all);
      const ink = 'fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round';
      const card = ink.replace('fill:none', 'fill:var(--card)');
      const MIS = {
        oiseau: s => s.v === 1 && s.pat === 2 && s.cov === 2 && s.all === 0,
        baleine: s => s.v === 1 && s.pat === 0 && s.cov === 3 && s.all === 1,
        insecte: s => s.v === 0 && s.pat === 6 && s.cov === 0 && s.all === 0,
        defi: s => s.v === 0 && s.pat === 8
      };
      const best = () => { const sc = T.map(score), m = Math.max(...sc); return { m, win: T.filter((_, i) => sc[i] === m) }; };
      const draw = () => {
        const { v, pat, cov, all } = S; let g = '';
        if (v === 1 && pat === 0) g += `<path d="M104 110 L50 72 L62 110 L50 148 Z" style="${card}"/>`;
        else if (v === 1 && cov === 2) g += `<path d="M104 104 Q70 78 42 82 M104 112 Q66 104 38 112 M104 120 Q70 132 44 146" style="${ink};stroke-width:3.2"/>`;
        else if (v === 1) g += `<path d="M102 112 Q64 108 44 130" style="${ink}"/>`;
        for (let i = 0; i < pat; i++) {
          const x = 130 + i * (120 / (pat - 1)), d = (x - 190) * .18;
          g += v === 1
            ? `<path d="M${x} 146 L${x + (i % 2 ? 5 : -5)} 190 l${i % 2 ? 10 : -10} 0" style="${ink};stroke-width:3.4"/>`
            : `<path d="M${x} 146 L${x + d} 172 L${x + d * 2.2} 192" style="${ink};stroke-width:2.2"/>`;
        }
        if (v === 0 && pat === 6) g += `<path d="M310 80 Q330 50 346 52 M304 76 Q316 46 334 40" style="${ink};stroke-width:1.8"/>`;
        g += `<ellipse cx="190" cy="110" rx="90" ry="42" style="${card}"/><circle cx="292" cy="98" r="26" style="${card}"/>`;
        const fill = ['', 'url(#pS)', 'url(#pF)', 'url(#pH)'][cov];
        if (fill) g += `<g clip-path="url(#cb)"><rect x="90" y="56" width="240" height="110" fill="${fill}"/></g>`;
        if (cov === 3) for (let t = 0; t <= 14; t++) { const a = Math.PI * (.1 + t * .8 / 14), x = 190 + 90 * Math.cos(a), y = 110 - 42 * Math.sin(a); g += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} l${(4 * Math.cos(a)).toFixed(1)} ${(-9 * Math.sin(a)).toFixed(1)}" style="${ink};stroke-width:1.7"/>`; }
        if (cov === 2) g += `<path d="M150 106 Q190 78 232 108 Q190 136 150 106 Z" style="${ink};stroke-width:1.6"/>`;
        if (v === 1) for (let i = 0; i < 9; i++) g += `<rect x="${122 + i * 16}" y="${72 + (i - 4) ** 2 * .9}" width="11" height="9" rx="3" style="fill:var(--blue);opacity:.85;stroke:var(--ink);stroke-width:1.2"/>`;
        if (v === 1) g += `<text x="190" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">colonne vertébrale</text>`;
        if (all === 1) g += `<path d="M330 132 Q320 148 330 158 Q340 148 330 132 Z" style="${card};stroke-width:1.8"/><text x="330" y="178" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">lait</text>`;
        g += `<circle cx="302" cy="92" r="3.6" fill="var(--ink)"/>`;
        $('#cr').innerHTML = g;
      };
      const update = () => {
        draw();
        const { m, win } = best(), names = win.map(t => t.fr).join(' ou '), namesAr = win.map(t => t.ar).join(' أو ');
        $('#gn').textContent = m === 4 ? `${names} · 4/4` : win.length > 1 ? `égalité : ${names} · ${m}/4` : `proche du ${names} · ${m}/4`;
        $('#ga').textContent = m === 4 ? namesAr : 'الأقرب: ' + namesAr;
        $('#sc').innerHTML = T.map(t => { const s = score(t), w = s === m; return `<div style="display:grid;grid-template-columns:7.2em 1fr 2.6em;gap:8px;align-items:center"><span style="font-weight:${w ? 700 : 400}">${t.fr} <span class="ar" style="font-size:14px">${t.ar}</span></span><div class="bar"><i style="width:${s * 25}%;background:${w ? 'var(--ok)' : 'var(--blue)'}"></i></div><b>${s}/4</b></div>`; }).join('');
        $$('.seg[data-k]').forEach(g => $$('.seg[data-k="' + g.dataset.k + '"] button').forEach(b => { const on = +b.dataset.v === S[g.dataset.k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }));
      };
      const checkMissions = () => Object.entries(MIS).forEach(([id, f]) => { if (f(S)) api.done(id); });
      $$('.seg[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = +b.dataset.v; update(); checkMissions(); });
      const runs = [];
      $('#note').onclick = () => {
        const { m, win } = best(); runs.push([S.v ? 'oui' : 'non', S.pat, COV[S.cov], S.all ? 'oui' : 'non', win.map(t => t.fr).join(' ou ') + ' ' + m + '/4']);
        $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('');
      };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: 'classer = regrouper selon des caractères communs', text: 'On range les êtres vivants dans des groupes qui partagent des caractères communs. On ne se fie ni à la taille ni au milieu de vie.', ar: 'نجمع الكائنات الحية في مجموعات تتشارك صفات، لا حسب الحجم أو مكان العيش.' },
      { formula: 'vertébrés : colonne vertébrale · poils, plumes ou écailles', text: 'Les vertébrés ont une colonne vertébrale : les poissons ont des écailles, les oiseaux des plumes, les mammifères des poils. Seuls les mammifères allaitent leurs petits.', ar: 'الفقريات لها عمود فقري: الأسماك قشور، الطيور ريش، الثدييات شعر، والثدييات وحدها ترضع صغارها.' },
      { formula: 'insectes : 6 pattes · arachnides : 8 pattes', text: 'Parmi les invertébrés, les arthropodes ont des pattes articulées : 6 pour un insecte, 8 pour une araignée.', ar: 'من اللافقريات المفصليات: الحشرة 6 أرجل والعنكبوت 8.' },
      { formula: 'clé de détermination = suite de questions oui ou non', text: 'Une clé de détermination pose des questions à réponse oui ou non (colonne vertébrale ? plumes ? combien de pattes ?) jusqu\'à trouver le groupe.', ar: 'مفتاح التحديد سلسلة أسئلة جوابها نعم أو لا حتى نصل إلى المجموعة.' }
    ],
    seen: 'La baleine a une colonne vertébrale, des poils et allaite : 3 critères sur 4 avec le mammifère, seulement 2 avec le poisson.',
    audio: 'audio/svt-1ac-classification-regle.mp3',
    audioText: "القاعدة هي هادي. كنصنفو الكائنات الحية بالمعايير المشتركة بيناتهم، ماشي بالشكل ولا بمكان العيش. أول معيار هو العمود الفقري: فقريات ولا لا فقريات. من بعد كنشوفو الغطاء: قشور، ريش، ولا شعر. وكنعدو الرجلين: الحشرة عندها ست رجلين، والعنكبوت تمانية. الحوت عندو شعر وكيرضع صغارو، يعني هو من الثدييات."
  },

  proof: {
    title: 'Pourquoi la baleine est-elle un mammifère ?',
    html: `<p>La baleine a quelques poils, respire avec des poumons et allaite ses petits : ce sont des caractères de mammifère. Elle ressemble à un poisson parce qu'elle vit dans l'eau, mais le milieu de vie n'est pas un critère de classification. Un poisson a des écailles et respire avec des branchies.</p>
      <p>Dans « Fabrique un animal », ta baleine avait 3 critères communs avec le mammifère et 2 avec le poisson : le mammifère gagne.</p>`,
    ar: 'للحوت شعر قليل ويتنفس بالرئتين ويرضع صغاره، وهذه صفات الثدييات. يشبه السمكة لأنه يعيش في الماء لكن مكان العيش ليس معيارا.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const D = { ins: 'sans colonne vertébrale, 6 pattes', ara: 'sans colonne vertébrale, 8 pattes', cha: 'colonne vertébrale, 4 pattes, poils' };
        const ni = R.pick([2, 3, 4]), na = R.pick([1, 2]), nm = R.pick([3, 4]);
        const L = [].concat(Array(ni).fill(D.ins), Array(na).fill(D.ara), Array(nm).fill(D.cha)).map(s => [R.int(0, 9999), s]).sort((a, b) => a[0] - b[0]).map((p, i) => `Animal ${i + 1} : ${p[1]}`);
        return { q: L.join('\n') + '\nCombien de ces animaux sont des insectes ?\nكم حشرة بين هذه الحيوانات؟', unit: 'insectes', ans: ni, digits: 0,
          traps: [[ni + na, 'araignee_insecte'], [ni + nm, 'colonne_vertebrale']] }; } },
      { label: 'Niveau 2', make(R) {
        const D = { ois: 'colonne vertébrale, 2 pattes, plumes', cha: 'colonne vertébrale, 4 pattes, poils', bal: 'colonne vertébrale, aucune patte, poils, allaite ses petits', poi: 'colonne vertébrale, aucune patte, écailles' };
        const nc = R.pick([2, 3]), nw = R.pick([1, 2]), nf = R.pick([2, 3]), nb = R.pick([1, 2]);
        const L = [].concat(Array(nc).fill(D.cha), Array(nw).fill(D.bal), Array(nf).fill(D.poi), Array(nb).fill(D.ois)).map(s => [R.int(0, 9999), s]).sort((a, b) => a[0] - b[0]).map((p, i) => `Animal ${i + 1} : ${p[1]}`);
        return { q: L.join('\n') + '\nCombien de ces animaux sont des mammifères ?\nكم من هذه الحيوانات ثدييات؟', unit: 'mammifères', ans: nc + nw, digits: 0,
          traps: [[nc, 'exclut_baleine'], [nc + nw + nf, 'inclut_poisson']] }; } },
      { label: 'Niveau 3', make(R) {
        const D = { ins: 'sans colonne vertébrale, 6 pattes', ara: 'sans colonne vertébrale, 8 pattes', ois: 'colonne vertébrale, 2 pattes, plumes', cha: 'colonne vertébrale, 4 pattes, poils' };
        const ni = R.pick([1, 2, 3]), na = R.pick([1, 2]), nb = R.pick([2, 3]), nc = R.pick([2, 3]);
        const L = [].concat(Array(ni).fill(D.ins), Array(na).fill(D.ara), Array(nb).fill(D.ois), Array(nc).fill(D.cha)).map(s => [R.int(0, 9999), s]).sort((a, b) => a[0] - b[0]).map((p, i) => `Animal ${i + 1} : ${p[1]}`);
        return { q: L.join('\n') + '\nCombien de ces animaux sont des arthropodes (insectes ou araignées) ?\nكم من هذه الحيوانات مفصليات (حشرات أو عناكب)؟', unit: 'arthropodes', ans: ni + na, digits: 0,
          traps: [[ni, 'oublie_arachnide'], [ni + na + nb + nc, 'compte_vertebres']] }; } }
    ]
  },

  check: [
    { q: 'Un animal a des plumes, 2 pattes et une colonne vertébrale.\nC\'est :', ar: 'حيوان له ريش ورجلان وعمود فقري.\nهو:',
      options: [['un oiseau', ''], ['un mammifère', 'confond_couverture'], ['un insecte', 'insecte_pattes']] },
    { q: 'Un insecte a :', ar: 'للحشرة:',
      options: [['6 pattes', ''], ['8 pattes', 'araignee_insecte'], ['4 pattes et des poils', 'confond_couverture']] },
    { q: 'Un chat et un oiseau sont tous deux vertébrés.\nUn critère qui les distingue est :', ar: 'القط والطائر كلاهما فقري.\nمعيار يميز بينهما:',
      options: [['la couverture du corps (poils ou plumes)', ''], ['leur milieu de vie', 'classe_milieu'], ['leur taille', 'classe_apparence']] }
  ]
};
/* LESSON:END */
