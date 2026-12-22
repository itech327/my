/* LESSON:BEGIN · PC 1AC · Le circuit électrique simple */
const LESSON = {
  meta: {
    kicker: 'Physique-chimie · 1re année collège · Le concept en main',
    title: 'Le circuit électrique simple',
    titleAr: 'الدارة الكهربائية البسيطة',
    short: 'Circuit simple',
    classes: ['1APIC'],
    footer: 'Circuit à une pile, une lampe et un interrupteur. Schéma simplifié, sens conventionnel du courant. Non relu par un professeur.'
  },

  misconceptions: {
    courant_sort_seul: { fr: "La pile ne fait rien passer si le circuit n'est pas fermé : le courant doit pouvoir faire le tour complet.", ar: 'البطارية لا تُمرّر تيارا إذا لم تكن الدارة مغلقة: يجب أن يدور التيار دورة كاملة.' },
    faible_quand_meme: { fr: "Un circuit ouvert ne laisse passer aucun courant, même faible : la lampe est éteinte.", ar: 'الدارة المفتوحة لا يمر فيها أي تيار، ولو ضعيفا: المصباح مطفأ.' },
    isolant_conduit: { fr: "Seuls les conducteurs laissent passer le courant. Le plastique, la gomme, le verre et le bois sec sont des isolants.", ar: 'الموصلات وحدها تُمرّر التيار. البلاستيك والممحاة والزجاج والخشب الجاف عوازل.' },
    oublie_graphite: { fr: "La mine de crayon (graphite) conduit le courant, même si ce n'est pas un métal.", ar: 'سنّ القلم (الغرافيت) موصل للتيار وإن لم يكن معدنا.' },
    ouvert_brille: { fr: "Un interrupteur ouvert coupe le circuit : la lampe ne peut pas briller.", ar: 'المفتاح المفتوح يقطع الدارة: لا يمكن للمصباح أن يضيء.' },
    interrupteur_inutile: { fr: "L'interrupteur sert à ouvrir ou fermer le circuit : sans lui fermé, rien ne passe.", ar: 'المفتاح يفتح الدارة أو يغلقها: ما لم يكن مغلقا لا يمر شيء.' },
    sens_inverse: { fr: "Hors de la pile, le courant sort par la borne positive (+) et revient par la borne négative (−) : c'est le sens conventionnel.", ar: 'خارج البطارية يخرج التيار من القطب الموجب (+) ويعود إلى القطب السالب (−): هذا هو الاتجاه الاصطلاحي.' },
    deux_bornes: { fr: "Le courant ne sort pas par les deux bornes : il fait un tour dans une seule direction.", ar: 'لا يخرج التيار من القطبين معا: يدور دورة في اتجاه واحد.' },
    coupure_oubliee: { fr: "Un fil coupé ouvre le circuit comme un interrupteur ouvert : la lampe est éteinte.", ar: 'السلك المقطوع يفتح الدارة مثل المفتاح المفتوح: المصباح مطفأ.' },
    interrupteur_oublie: { fr: "Un interrupteur ouvert coupe le circuit : sa lampe ne brille pas.", ar: 'المفتاح المفتوح يقطع الدارة: مصباحه لا يضيء.' }
  },

  hook: {
    title: 'Une pile, une lampe, et pourtant…',
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Une pile, une lampe éteinte et un fil coupé">
      <path class="ink" d="M60 40 H310 V70 M310 110 V130 H60 V100 M60 80 V40" style="fill:none"/>
      <path class="ink" d="M44 80 H76 M52 94 H68" style="stroke-width:3.4"/><text x="86" y="78" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">+</text>
      <circle class="ink" cx="310" cy="90" r="20" style="fill:var(--card)"/><path class="ink" d="M296 76 L324 104 M324 76 L296 104" style="stroke-width:1.8"/>
      <path class="ink" d="M160 40 H190 M230 40 H250" style="stroke-width:2.4"/>
      <text x="210" y="46" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="34" fill="var(--heat-text)">?</text>
      <text x="310" y="150" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">lampe éteinte</text></svg>`,
    text: 'Une pile, une lampe, des fils : tout est branché, et pourtant la lampe reste éteinte.\nQu\'est-ce qui manque ?',
    ar: 'بطارية ومصباح وأسلاك، كل شيء موصول، ومع ذلك المصباح مطفأ.\nماذا ينقص؟',
    audio: 'audio/pc-1ac-circuit-simple-question.mp3',
    audioText: "عندنا بطارية ومصباح وأسلاك، وكلشي موصول، ومع هادشي المصباح مطفي. شنو لي ناقص؟ دير التوقع ديالك."
  },

  predict: [
    { q: 'Un fil n\'est pas relié à la pile : le circuit a un trou.\nLa lampe :', ar: 'سلك غير موصول بالبطارية: في الدارة ثغرة.\nالمصباح:',
      options: [['reste éteinte', ''], ['brille quand même', 'courant_sort_seul'], ['brille faiblement', 'faible_quand_meme']] },
    { q: 'Une règle en plastique est placée dans la boucle, interrupteur fermé.\nLa lampe :', ar: 'مسطرة بلاستيكية في الحلقة والمفتاح مغلق.\nالمصباح:',
      options: [['reste éteinte', ''], ['brille', 'isolant_conduit'], ['brille faiblement', 'faible_quand_meme']] }
  ],

  experiment: {
    title: 'Teste le circuit',
    intro: 'Ouvre ou ferme l\'interrupteur, puis place un objet dans la boucle. La lampe brille seulement si le courant peut faire le tour complet.',
    html: `<svg class="fig" id="cc" viewBox="0 0 400 230" role="img" aria-label="Circuit avec pile, interrupteur, lampe et objet testé" aria-live="polite">
      <g id="wires"></g><g id="dyn"></g>
      <text id="gl" x="200" y="214" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)"></text></svg>
    <div class="readout" id="rd"></div>
    <div class="ctl" style="margin-top:6px">
      <div><label>Interrupteur <span class="ar" style="font-size:14px">المفتاح</span></label><div class="seg" data-k="sw"><button data-v="0" class="on">ouvert</button><button data-v="1">fermé</button></div></div>
      <div><label>Objet dans la boucle <span class="ar" style="font-size:14px">الجسم المختبَر</span></label><div class="seg" data-k="ob"><button data-v="0" class="on">clou</button><button data-v="1">règle</button><button data-v="2">pièce</button><button data-v="3">gomme</button><button data-v="4">mine</button><button data-v="5">verre</button></div></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Interrupteur</th><th>Objet</th><th>Lampe</th></tr></thead><tbody id="log"><tr><td colspan="3" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'allume', text: "Fais briller la lampe : ferme l'interrupteur avec un objet qui conduit.\nQuel objet as-tu choisi ?" },
      { id: 'isolant', text: "Ferme l'interrupteur et place la règle en plastique.\nLa lampe brille-t-elle ?" },
      { id: 'coupe', text: "Garde le clou dans la boucle et ouvre l'interrupteur.\nQue devient la lampe ?" },
      { id: 'tous', text: "Teste les six objets, interrupteur fermé.\nCombien font briller la lampe ?" }
    ],
    required: ['allume', 'isolant'],
    note: "La lampe brille quand la boucle est fermée ET que tous ses éléments laissent passer le courant. Clou, pièce et mine de crayon sont conducteurs ; règle, gomme et verre sont isolants. Schéma simplifié.",
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const OBJ = [
        { fr: 'clou en fer', ar: 'مسمار حديد', c: 1 }, { fr: 'règle en plastique', ar: 'مسطرة بلاستيك', c: 0 },
        { fr: 'pièce de monnaie', ar: 'قطعة نقدية', c: 1 }, { fr: 'gomme', ar: 'ممحاة', c: 0 },
        { fr: 'mine de crayon', ar: 'سنّ قلم', c: 1 }, { fr: 'morceau de verre', ar: 'قطعة زجاج', c: 0 }
      ];
      const S = { sw: 0, ob: 0 }, tested = new Set();
      const ink = 'fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round';
      const card = ink.replace('fill:none', 'fill:var(--card)');
      const arrow = (x, y, dir) => { const r = { r: 0, d: 90, l: 180, u: 270 }[dir]; return `<path transform="translate(${x} ${y}) rotate(${r})" d="M-7 -6 L5 0 L-7 6 Z" style="fill:var(--glow-text);stroke:var(--ink);stroke-width:1"/>`; };
      /* fixed wires: loop from (50,50) to (350,180), pile on the left, lampe on the right */
      $('#wires').innerHTML = `<path d="M60 52 H150 M210 52 H350 V100 M350 140 V182 H250 M150 182 H60 V132 M60 100 V52" style="${ink}"/>
        <path d="M42 100 H78" style="${ink};stroke-width:3.4"/><path d="M50 114 H70" style="${ink};stroke-width:7"/>
        <text x="90" y="98" font-family="Kalam" font-weight="700" font-size="17" fill="var(--ink)">+</text><text x="90" y="124" font-family="Kalam" font-weight="700" font-size="17" fill="var(--ink)">−</text>
        <text x="28" y="112" text-anchor="end" font-family="Kalam" font-weight="700" font-size="14" fill="var(--soft)">pile</text>
        <text x="372" y="124" font-family="Kalam" font-weight="700" font-size="14" fill="var(--soft)" text-anchor="end" dx="26"></text>`;
      const lit = () => S.sw === 1 && OBJ[S.ob].c === 1;
      const draw = () => {
        const on = lit(), o = OBJ[S.ob]; let g = '';
        /* switch */
        g += `<circle cx="150" cy="52" r="4" style="fill:var(--ink)"/><circle cx="210" cy="52" r="4" style="fill:var(--ink)"/>`;
        g += S.sw ? `<path d="M150 52 H210" style="${ink};stroke-width:3.4"/>` : `<path d="M150 52 L196 24" style="${ink};stroke-width:3.4"/>`;
        g += `<text x="180" y="82" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="14" fill="var(--soft)">${S.sw ? 'fermé' : 'ouvert'}</text>`;
        /* tested object */
        const col = o.c ? 'var(--blue)' : 'var(--card)';
        g += `<circle cx="150" cy="182" r="4" style="fill:var(--ink)"/><circle cx="250" cy="182" r="4" style="fill:var(--ink)"/>`;
        g += `<rect x="146" y="171" width="108" height="22" rx="${o.c ? 3 : 9}" style="fill:${col};opacity:${o.c ? .9 : 1};stroke:var(--ink);stroke-width:2.2;stroke-dasharray:${o.c ? 'none' : '6 4'}"/>`;
        g += `<text x="200" y="164" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="15" fill="var(--ink)">${o.fr}</text>`;
        /* lamp */
        g += `<circle cx="350" cy="120" r="24" style="fill:${on ? 'var(--glow)' : 'var(--card)'};stroke:var(--ink);stroke-width:2.6"/><path d="M334 104 L366 136 M366 104 L334 136" style="${ink};stroke-width:2"/>`;
        if (on) { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + .3; g += `<path d="M${(350 + 31 * Math.cos(a)).toFixed(1)} ${(120 + 31 * Math.sin(a)).toFixed(1)} L${(350 + 42 * Math.cos(a)).toFixed(1)} ${(120 + 42 * Math.sin(a)).toFixed(1)}" style="${ink};stroke:var(--glow-text);stroke-width:2.6"/>`; } }
        /* current arrows, conventional direction: + terminal, switch, lamp, object, − terminal */
        if (on) g += arrow(104, 52, 'r') + arrow(280, 52, 'r') + arrow(350, 78, 'd') + arrow(350, 160, 'd') + arrow(300, 182, 'l') + arrow(104, 182, 'l') + arrow(60, 156, 'u') + arrow(60, 76, 'u');
        $('#dyn').innerHTML = g;
        $('#gl').textContent = on ? 'le courant fait le tour : la lampe brille' : 'la boucle est coupée : lampe éteinte';
      };
      const update = () => {
        draw();
        const on = lit(), o = OBJ[S.ob];
        const why = on ? ['Boucle fermée, objet conducteur.', 'الحلقة مغلقة والجسم موصل.']
          : S.sw === 0 ? ['Interrupteur ouvert : le circuit est coupé.', 'المفتاح مفتوح: الدارة مقطوعة.']
          : ['Objet isolant : le circuit est coupé.', 'الجسم عازل: الدارة مقطوعة.'];
        $('#rd').innerHTML = `<div class="card"><small>Lampe</small><small class="ar" dir="rtl">المصباح</small><b>${on ? 'brille' : 'éteinte'}</b></div><div class="card"><small>${o.fr}</small><small class="ar" dir="rtl">${o.ar}</small><b>${o.c ? 'conducteur' : 'isolant'}</b></div><div class="card" style="grid-column:1/-1"><small>${why[0]}</small><small class="ar" dir="rtl">${why[1]}</small></div>`;
        $$('.seg[data-k]').forEach(g => $$('.seg[data-k="' + g.dataset.k + '"] button').forEach(b => { const v = +b.dataset.v === S[g.dataset.k]; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }));
      };
      const check = () => {
        if (lit()) api.done('allume');
        if (S.sw === 1 && S.ob === 1) api.done('isolant');
        if (S.sw === 0 && S.ob === 0) api.done('coupe');
        if (S.sw === 1) { tested.add(S.ob); if (tested.size === 6) api.done('tous'); }
      };
      $$('.seg[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = +b.dataset.v; update(); check(); });
      const runs = [];
      $('#note').onclick = () => { runs.push([S.sw ? 'fermé' : 'ouvert', OBJ[S.ob].fr, lit() ? 'brille' : 'éteinte']); $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join(''); };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: 'circuit fermé = courant · circuit ouvert = pas de courant', text: 'Le courant ne circule que si la boucle est complète : pile, fils, lampe, interrupteur fermé. Une seule coupure suffit à tout arrêter.', ar: 'لا يمر التيار إلا إذا كانت الحلقة كاملة. قطع واحد يوقف كل شيء.' },
      { formula: 'conducteur : laisse passer · isolant : bloque', text: 'Les métaux et la mine de crayon sont conducteurs. Le plastique, la gomme, le verre et le bois sec sont isolants.', ar: 'المعادن وسنّ القلم موصلة. البلاستيك والممحاة والزجاج والخشب الجاف عازلة.' },
      { formula: 'sens conventionnel : de la borne + vers la borne −', text: 'Hors de la pile, le courant sort par la borne positive, traverse la lampe et revient par la borne négative.', ar: 'خارج البطارية يخرج التيار من القطب الموجب ويعود إلى القطب السالب.' }
    ],
    seen: 'Avec le clou et l\'interrupteur fermé, la lampe brille ; avec la règle, ou avec l\'interrupteur ouvert, elle reste éteinte : dans les deux cas la boucle est coupée.',
    audio: 'audio/pc-1ac-circuit-simple-regle.mp3',
    audioText: "القاعدة هي هادي. التيار الكهربائي كيدور غير فدايرة مسدودة، من القطب الموجب ديال البطارية حتى للقطب السالب. إيلا تقطعات الدايرة فأي بلاصة، ولا كان المفتاح مفتوح، المصباح كيطفى. الأجسام لي كتخلي التيار يدوز كنسميوها موصلات، والعوازل كتمنعو."
  },

  proof: {
    title: 'Pourquoi une seule coupure éteint toute la lampe ?',
    html: `<p>Le courant n'a qu'un chemin : la boucle. Si le chemin est coupé, par un interrupteur ouvert, un fil détaché ou un isolant, rien ne passe nulle part dans la boucle, même près de la pile.</p>
      <p>Dans « Teste le circuit », le clou et la règle occupent la même place, et un seul des deux laisse passer le courant : c'est ce qui décide.</p>`,
    ar: 'ليس للتيار إلا طريق واحد هو الحلقة. إذا قُطع الطريق، بمفتاح مفتوح أو سلك منفصل أو جسم عازل، لا يمر شيء في أي مكان من الحلقة.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const C = ['un clou en fer', 'une pièce de monnaie', 'un fil de cuivre'], I = ['une règle en plastique', 'une gomme', 'un morceau de verre', 'un bout de bois sec', 'un bouchon en liège'];
        const nc = R.pick([2, 3]), ni = R.pick([4, 5]);
        const cs = ['une mine de crayon'].concat(C.map(s => [R.int(0, 9999), s]).sort((a, b) => a[0] - b[0]).map(p => p[1]).slice(0, nc - 1));
        const is = I.map(s => [R.int(0, 9999), s]).sort((a, b) => a[0] - b[0]).map(p => p[1]).slice(0, ni);
        const L = cs.concat(is).map(s => [R.int(0, 9999), s]).sort((a, b) => a[0] - b[0]).map((p, i) => `${i + 1}. ${p[1]}`);
        return { q: "Circuit fermé. On teste ces objets l'un après l'autre :\n" + L.join('\n') + '\nCombien font briller la lampe ?\nكم جسما يجعل المصباح يضيء؟', unit: 'objets', ans: nc, digits: 0,
          traps: [[ni, 'isolant_conduit'], [nc - 1, 'oublie_graphite']] }; } },
      { label: 'Niveau 2', make(R) {
        const n = R.pick([5, 7]), k = R.pick([2, 3, 4]);
        return { q: `On teste ${n} objets, dont ${k} sont conducteurs. Chaque objet est testé deux fois : interrupteur ouvert, puis interrupteur fermé.\nCombien d'essais font briller la lampe ?\nكم محاولة تجعل المصباح يضيء؟`, unit: 'essais', ans: k, digits: 0,
          traps: [[2 * k, 'ouvert_brille'], [n, 'isolant_conduit']] }; } },
      { label: 'Niveau 3', make(R) {
        const k = R.pick([8, 10, 12]), o = R.pick([2, 3]), c = R.pick([1, 4]);
        return { q: `Sur un panneau, ${k} circuits identiques ont chacun une pile, une lampe et un interrupteur. Dans ${o} circuits l'interrupteur est ouvert. Dans ${c} autres circuits un fil est coupé. Les autres sont fermés et complets.\nCombien de lampes brillent ?\nكم مصباحا يضيء؟`, unit: 'lampes', ans: k - o - c, digits: 0,
          traps: [[k - o, 'coupure_oubliee'], [k - c, 'interrupteur_oublie']] }; } }
    ]
  },

  check: [
    { q: 'Dans un circuit simple fermé, le courant sort de la pile par la borne :', ar: 'في دارة بسيطة مغلقة يخرج التيار من البطارية عبر القطب:',
      options: [['positive (+)', ''], ['négative (−)', 'sens_inverse'], ['les deux à la fois', 'deux_bornes']] },
    { q: 'Quel objet fait briller la lampe quand il est placé dans un circuit fermé ?', ar: 'أي جسم يجعل المصباح يضيء حين يوضع في دارة مغلقة؟',
      options: [['une pièce de monnaie', ''], ['une gomme', 'isolant_conduit'], ['un morceau de verre', 'isolant_conduit']] },
    { q: 'La pile et la lampe sont bien branchées, mais l\'interrupteur est ouvert.\nLa lampe :', ar: 'البطارية والمصباح موصولان لكن المفتاح مفتوح.\nالمصباح:',
      options: [['reste éteinte', ''], ['brille faiblement', 'faible_quand_meme'], ['brille car la pile est branchée', 'interrupteur_inutile']] }
  ]
};
/* LESSON:END */
