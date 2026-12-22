/* LESSON:BEGIN · PC 1AC · L'intensité du courant */
const LESSON = {
  meta: {
    kicker: 'Physique-chimie · 1re année collège · Le concept en main',
    title: "L'intensité du courant électrique",
    titleAr: 'شدة التيار الكهربائي',
    short: 'Intensité',
    classes: ['1APIC'],
    footer: "Circuit en série, deux lampes identiques, valeurs simplifiées (150 mA et 300 mA). Ampèremètre idéal. Non relu par un professeur."
  },

  misconceptions: {
    courant_use: { fr: "Le courant ne s'use pas dans une lampe : dans un circuit en série, l'intensité est la même en tout point de la boucle.", ar: 'التيار لا يُستهلك في المصباح: في الدارة على التسلسل شدة التيار نفسها في كل نقطة من الحلقة.' },
    courant_additionne: { fr: "On n'additionne pas les intensités le long d'une boucle en série : l'ampèremètre indique la même valeur à chaque endroit.", ar: 'لا نجمع الشدات على طول حلقة على التسلسل: الأمبيرمتر يشير إلى القيمة نفسها في كل مكان.' },
    ampermetre_derivation: { fr: "L'ampèremètre se place dans la boucle, en série : le courant doit le traverser.", ar: 'يوضع الأمبيرمتر داخل الحلقة على التسلسل: يجب أن يعبره التيار.' },
    ampermetre_hors: { fr: "Un ampèremètre hors du circuit ne mesure rien : le courant doit passer à travers lui.", ar: 'أمبيرمتر خارج الدارة لا يقيس شيئا: يجب أن يمر التيار عبره.' },
    unite_confondue: { fr: "L'intensité se mesure en ampères (A). Le volt (V) mesure la tension, l'ohm (Ω) la résistance.", ar: 'تقاس الشدة بالأمبير (A). الفولت (V) للتوتر والأوم (Ω) للمقاومة.' },
    virgule_decalee: { fr: "1 A = 1000 mA. Pour passer des mA aux A on divise par 1000 : 250 mA = 0,25 A.", ar: '1 A = 1000 mA. للانتقال من mA إلى A نقسم على 1000: 250 mA = 0,25 A.' },
    sens_conversion: { fr: "Un ampère est plus grand qu'un milliampère : en ampères le nombre est plus petit. On divise par 1000, on ne multiplie pas.", ar: 'الأمبير أكبر من الميلي أمبير: بالأمبير يصغر العدد. نقسم على 1000 ولا نضرب.' },
    calibre_trop_petit: { fr: "Un calibre plus petit que l'intensité est dépassé : l'aiguille sort de l'échelle et l'appareil peut être abîmé.", ar: 'معيار أصغر من الشدة يُتجاوز: يخرج المؤشر من السلم وقد يتلف الجهاز.' },
    calibre_max: { fr: "Le plus grand calibre est sûr mais peu précis. On prend le plus petit calibre qui ne dépasse pas l'intensité.", ar: 'المعيار الأكبر آمن لكنه قليل الدقة. نختار أصغر معيار لا يقل عن الشدة.' }
  },

  hook: {
    title: 'Le courant se fatigue-t-il ?',
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Deux ampèremètres, avant et après une lampe">
      <path class="ink" d="M20 75 H70 M130 75 H190 M250 75 H300 M360 75 H385" style="fill:none"/>
      <circle class="ink" cx="100" cy="75" r="30" style="fill:var(--card)"/><text x="100" y="86" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="30" fill="var(--ink)">A</text>
      <circle class="ink" cx="220" cy="75" r="30" style="fill:var(--card)"/><path class="ink" d="M199 54 L241 96 M241 54 L199 96" style="stroke-width:1.8"/>
      <circle class="ink" cx="330" cy="75" r="30" style="fill:var(--card)"/><text x="330" y="86" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="30" fill="var(--ink)">A</text>
      <text x="100" y="132" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="18" fill="var(--ink)">150 mA</text>
      <text x="220" y="132" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="18" fill="var(--soft)">lampe</text>
      <text x="330" y="132" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="34" fill="var(--heat-text)">?</text></svg>`,
    text: "Un ampèremètre avant la lampe indique 150 mA. La lampe brille, elle « consomme » du courant.\nQue lit-on après la lampe ?",
    ar: 'أمبيرمتر قبل المصباح يشير إلى 150 mA. المصباح يضيء ويبدو أنه «يستهلك» التيار.\nماذا نقرأ بعد المصباح؟',
    audio: 'audio/pc-1ac-intensite-question.mp3',
    audioText: "الأمبيرمتر قبل المصباح كيقرا مية وخمسين ميلي أمبير. المصباح كيضوي، يعني كيستهلك شي حاجة من التيار. شنو غادي نقراو من بعد المصباح؟ دير التوقع ديالك."
  },

  predict: [
    { q: "Où place-t-on l'ampèremètre pour mesurer l'intensité du courant dans une lampe ?", ar: 'أين نضع الأمبيرمتر لقياس شدة التيار في مصباح؟',
      options: [['dans la boucle, en série avec la lampe', ''], ['aux bornes de la lampe, en parallèle', 'ampermetre_derivation'], ['à côté du circuit, sans le brancher', 'ampermetre_hors']] },
    { q: "L'ampèremètre avant la lampe indique 150 mA.\nAprès la lampe, il indique :", ar: 'الأمبيرمتر قبل المصباح يشير إلى 150 mA.\nبعد المصباح يشير إلى:',
      options: [['150 mA', ''], ['moins de 150 mA', 'courant_use'], ['plus de 150 mA', 'courant_additionne']] }
  ],

  experiment: {
    title: 'Mesure avec l\'ampèremètre',
    intro: "Place l'ampèremètre à trois endroits de la boucle et choisis son calibre. L'aiguille indique l'intensité sur l'échelle du calibre.",
    html: `<svg class="fig" id="cc" viewBox="0 0 400 250" role="img" aria-label="Circuit en série avec deux lampes, un ampèremètre et un cadran" aria-live="polite">
      <g id="wires"></g><g id="dyn"></g></svg>
    <div class="readout" id="rd"></div>
    <div class="ctl" style="margin-top:6px">
      <div><label>Place de l'ampèremètre <span class="ar" style="font-size:14px">موضع الأمبيرمتر</span></label><div class="seg" data-k="pos"><button data-v="0" class="on">avant L1</button><button data-v="1">entre L1 et L2</button><button data-v="2">après L2</button></div></div>
      <div><label>Calibre <span class="ar" style="font-size:14px">المعيار</span></label><div class="seg" data-k="cal"><button data-v="0">50 mA</button><button data-v="1" class="on">500 mA</button><button data-v="2">5000 mA</button></div></div>
      <div><label>Pile <span class="ar" style="font-size:14px">البطارية</span></label><div class="seg" data-k="pile"><button data-v="0" class="on">faible</button><button data-v="1">forte</button></div></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Place</th><th>Calibre</th><th>Lecture</th></tr></thead><tbody id="log"><tr><td colspan="3" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'trois', text: "Pile faible, calibre 500 mA : lis l'ampèremètre aux trois places.\nLa lecture change-t-elle ?" },
      { id: 'depasse', text: "Garde la pile faible et choisis le calibre 50 mA.\nQue fait l'aiguille ?" },
      { id: 'bon', text: "Avec la pile forte, trouve le plus petit calibre qui ne dépasse pas.\nQuel calibre garde l'aiguille dans l'échelle ?" }
    ],
    required: ['trois', 'bon'],
    note: "Dans une boucle en série, l'intensité est la même en tout point : 150 mA avec la pile faible, 300 mA avec la forte. Le calibre ne change pas l'intensité, seulement l'échelle de lecture. Valeurs simplifiées.",
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const S = { pos: 0, cal: 1, pile: 0 }, seen = new Set();
      const CAL = [50, 500, 5000], I = [150, 300], PN = ['avant L1', 'entre L1 et L2', 'après L2'];
      const ink = 'fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round';
      const arrow = (x, y, dir) => { const r = { r: 0, d: 90, l: 180, u: 270 }[dir]; return `<path transform="translate(${x} ${y}) rotate(${r})" d="M-7 -6 L5 0 L-7 6 Z" style="fill:var(--glow-text);stroke:var(--ink);stroke-width:1"/>`; };
      $('#wires').innerHTML = `<path d="M185 210 H60 V60 H350 V210 H215" style="${ink}"/>
        <path d="M185 196 V224" style="${ink};stroke-width:3.4"/><path d="M200 202 V218" style="${ink};stroke-width:7"/>
        <text x="172" y="196" text-anchor="end" font-family="Kalam" font-weight="700" font-size="17" fill="var(--ink)">+</text><text x="226" y="196" font-family="Kalam" font-weight="700" font-size="17" fill="var(--ink)">−</text>
        <text x="200" y="244" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="14" fill="var(--soft)">pile</text>`;
      const lamp = (x, on, nm) => `<circle cx="${x}" cy="60" r="20" style="fill:${on ? 'var(--glow)' : 'var(--card)'};stroke:var(--ink);stroke-width:2.6"/><path d="M${x - 14} 46 L${x + 14} 74 M${x + 14} 46 L${x - 14} 74" style="${ink};stroke-width:1.8"/><text x="${x}" y="30" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="15" fill="var(--soft)">${nm}</text>`;
      const draw = () => {
        const i = I[S.pile], c = CAL[S.cal], f = i / c, over = f > 1;
        let g = lamp(140, 1, 'L1') + lamp(260, 1, 'L2');
        const ax = [90, 200, 320][S.pos];
        g += `<circle cx="${ax}" cy="60" r="17" style="fill:var(--card);stroke:var(--ink);stroke-width:2.8"/><text x="${ax}" y="68" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="22" fill="var(--ink)">A</text>`;
        g += arrow(110, 60, 'r').replace('translate(110', 'translate(' + (S.pos === 0 ? 118 : 112)) ;
        g += arrow(300, 60, 'r') + arrow(350, 135, 'd') + arrow(270, 210, 'l') + arrow(60, 135, 'u');
        /* dial */
        const cx = 200, cy = 140, R = 50, fr = Math.min(f, 1.08), th = Math.PI * (1 - fr);
        g += `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}" style="${ink};stroke-width:2"/>`;
        for (let k = 0; k <= 5; k++) { const a = Math.PI * (1 - k / 5), x1 = cx + (R - 8) * Math.cos(a), y1 = cy - (R - 8) * Math.sin(a), x2 = cx + R * Math.cos(a), y2 = cy - R * Math.sin(a); g += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" style="${ink};stroke-width:1.6"/>`; }
        g += `<path d="M${cx} ${cy} L${(cx + (R - 6) * Math.cos(th)).toFixed(1)} ${(cy - (R - 6) * Math.sin(th)).toFixed(1)}" style="fill:none;stroke:${over ? 'var(--heat-text)' : 'var(--blue)'};stroke-width:3.6;stroke-linecap:round"/><circle cx="${cx}" cy="${cy}" r="4.5" style="fill:var(--ink)"/>`;
        g += `<text x="${cx - R}" y="${cy + 17}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">0</text><text x="${cx + R}" y="${cy + 17}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${c}</text>`;
        g += `<text x="${cx}" y="${cy + 34}" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="${over ? 'var(--heat-text)' : 'var(--ink)'}">${over ? 'dépassement !' : 'calibre ' + c + ' mA'}</text>`;
        $('#dyn').innerHTML = g;
      };
      const update = () => {
        draw();
        const i = I[S.pile], c = CAL[S.cal], over = i > c;
        $('#rd').innerHTML = `<div class="card"><small>Intensité</small><small class="ar" dir="rtl">الشدة</small><b>${over ? 'hors échelle' : i + ' mA'}</b></div><div class="card"><small>en ampères</small><small class="ar" dir="rtl">بالأمبير</small><b>${over ? '—' : api.nf(i / 1000, 2) + ' A'}</b></div><div class="card" style="grid-column:1/-1"><small>${over ? "Calibre trop petit : l'aiguille sort de l'échelle." : 'Lecture à ' + PN[S.pos] + ' : ' + i + ' mA.'}</small><small class="ar" dir="rtl">${api.iso(over ? 'المعيار صغير جدا: المؤشر يخرج من السلم.' : 'القراءة ' + ['قبل المصباح الأول', 'بين المصباحين', 'بعد المصباح الثاني'][S.pos] + ': ' + i + ' mA.')}</small></div>`;
        $$('.seg[data-k]').forEach(g => $$('.seg[data-k="' + g.dataset.k + '"] button').forEach(b => { const v = +b.dataset.v === S[g.dataset.k]; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }));
      };
      const check = () => {
        const i = I[S.pile], c = CAL[S.cal];
        if (S.pile === 0 && S.cal === 1) { seen.add(S.pos); if (seen.size === 3) api.done('trois'); }
        if (S.pile === 0 && S.cal === 0) api.done('depasse');
        if (S.pile === 1 && S.cal === 1) api.done('bon');
      };
      $$('.seg[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = +b.dataset.v; update(); check(); });
      const runs = [];
      $('#note').onclick = () => { const i = I[S.pile], c = CAL[S.cal]; runs.push([PN[S.pos], c + ' mA', i > c ? 'hors échelle' : i + ' mA']); $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(x => `<td>${x}</td>`).join('') + '</tr>').join(''); };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: "intensité I : en ampères (A) · 1 A = 1000 mA", text: "L'intensité du courant se mesure en ampères. Pour passer des mA aux A, on divise par 1000 : 250 mA = 0,25 A.", ar: 'تقاس شدة التيار بالأمبير. للانتقال من mA إلى A نقسم على 1000: 250 mA = 0,25 A.' },
      { formula: "ampèremètre : en série dans la boucle", text: "On ouvre la boucle et on y place l'ampèremètre : le courant le traverse. On choisit le plus petit calibre qui ne dépasse pas l'intensité attendue.", ar: 'نفتح الحلقة ونضع فيها الأمبيرمتر ليعبره التيار. نختار أصغر معيار لا يقل عن الشدة المنتظرة.' },
      { formula: "en série : même intensité partout", text: "Dans une boucle en série, l'intensité est la même avant et après une lampe : le courant ne s'use pas, il tourne.", ar: 'في حلقة على التسلسل الشدة نفسها قبل المصباح وبعده: التيار لا يُستهلك بل يدور.' }
    ],
    seen: "À trois places différentes de la boucle, l'ampèremètre a toujours indiqué 150 mA avec la pile faible.",
    audio: 'audio/pc-1ac-intensite-regle.mp3',
    audioText: "القاعدة هي هادي. شدة التيار كنقيسوها بالأمبير، وألف ميلي أمبير كيساوي أمبير واحد. الأمبيرمتر كنحطوه فالدايرة نيت، على التسلسل، باش التيار يدوز منو. وفدايرة على التسلسل، الشدة هي هي فكل بلاصة، قبل المصباح وبعدو. التيار ما كيتقاصش، كيدور."
  },

  proof: {
    title: 'Pourquoi la lampe ne garde-t-elle pas du courant ?',
    html: `<p>Il n'y a qu'un chemin. Chaque seconde, autant de charges entrent dans la lampe que de charges en sortent : sinon elles s'accumuleraient dans la lampe. La lampe transforme de l'énergie, pas du courant.</p>
      <p>C'est pourquoi, dans « Mesure avec l'ampèremètre », les trois lectures sont égales.</p>`,
    ar: 'هناك طريق واحد. في كل ثانية يدخل المصباح قدر ما يخرج منه، وإلا تراكمت الشحنات فيه. المصباح يحوّل الطاقة ولا يستهلك التيار.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const x = R.pick([80, 150, 250, 400, 600]);
        return { q: `Un ampèremètre indique ${x} mA.\nQuelle est l'intensité en ampères ?\nكم الشدة بالأمبير؟`, unit: 'A', ans: x / 1000, digits: 3,
          traps: [[x / 100, 'virgule_decalee'], [x * 1000, 'sens_conversion']] }; } },
      { label: 'Niveau 2', make(R) {
        const a = R.pick([12, 18, 24, 30]), n = R.pick([2, 3]);
        return { q: `Circuit en série : pile, ${n} lampes identiques, interrupteur fermé.\nL'ampèremètre placé avant la première lampe indique ${R.nf(a / 100, 2)} A. On le déplace après la dernière lampe.\nQue lit-on, en mA ?\nماذا نقرأ بـ mA؟`, unit: 'mA', ans: a * 10, digits: 0,
          traps: [[a / 100, 'virgule_decalee'], [a * 10 / n, 'courant_use'], [a * 10 * n, 'courant_additionne']] }; } },
      { label: 'Niveau 3', make(R) {
        const C = [50, 100, 500, 5000], i = R.pick([60, 80, 150, 400]), k = C.findIndex(c => c >= i);
        return { q: `Un appareil a un ampèremètre à quatre calibres : 0,05 A, 0,1 A, 0,5 A, 5 A. On attend une intensité d'environ ${i} mA.\nQuel calibre choisir, en mA ?\nأي معيار نختار بـ mA؟`, unit: 'mA', ans: C[k], digits: 0,
          traps: [[C[k - 1], 'calibre_trop_petit'], [5000, 'calibre_max']] }; } }
    ]
  },

  check: [
    { q: "L'intensité du courant se mesure en :", ar: 'تقاس شدة التيار بـ:',
      options: [['ampères (A)', ''], ['volts (V)', 'unite_confondue'], ['ohms (Ω)', 'unite_confondue']] },
    { q: '0,25 A est égal à :', ar: '0,25 A يساوي:',
      options: [['250 mA', ''], ['25 mA', 'virgule_decalee'], ['2 500 mA', 'virgule_decalee']] },
    { q: "Pour mesurer environ 120 mA avec la meilleure précision, on choisit le calibre :", ar: 'لقياس حوالي 120 mA بأفضل دقة نختار المعيار:',
      options: [['500 mA', ''], ['50 mA', 'calibre_trop_petit'], ['5000 mA', 'calibre_max']] }
  ]
};
/* LESSON:END */
