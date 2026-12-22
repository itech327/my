/* LESSON:BEGIN · PC 1AC · Multiprise et fusible */
const LESSON = {
  meta: {
    kicker: 'Physique-chimie · 1re année collège · Le concept en main',
    title: 'Multiprise et fusible : la sécurité du circuit',
    titleAr: 'المقبس المتعدد والصهيرة: سلامة الدارة',
    short: 'Fusible',
    classes: ['1APIC'],
    footer: 'Intensités d\'appareils simplifiées, fusible de 16 A. Montre le principe : ne jamais manipuler une installation réelle sans un adulte. Non relu par un professeur.'
  },

  misconceptions: {
    oublie_somme: { fr: "Appareils sur la même prise : leurs intensités s'additionnent. Le fil de la prise porte la somme, pas la plus grande valeur.", ar: 'أجهزة في المقبس نفسه: شداتها تُجمع. السلك يحمل المجموع لا القيمة الأكبر.' },
    moyenne_courants: { fr: "On ne fait pas la moyenne : chaque appareil ajoute son courant, le total est la somme.", ar: 'لا نحسب المتوسط: كل جهاز يضيف تياره والمجموع هو الجمع.' },
    fusible_inutile: { fr: "Le fusible coupe le courant quand l'intensité dépasse son calibre. Il protège les fils contre l'échauffement.", ar: 'تقطع الصهيرة التيار حين تتجاوز الشدة معيارها. تحمي الأسلاك من السخونة.' },
    surcharge_ignore: { fr: "Au-dessus de 16 A le fusible de 16 A fond : on ne peut pas dépasser son calibre.", ar: 'فوق 16 A تنصهر صهيرة 16 A: لا يمكن تجاوز معيارها.' },
    remplace_fil: { fr: "Un fusible fondu se remplace par un fusible identique, après avoir débranché les appareils. Jamais par un fil de cuivre ni par un calibre plus grand.", ar: 'الصهيرة المنصهرة تُستبدل بصهيرة مماثلة بعد فصل الأجهزة. ليس بسلك نحاسي ولا بمعيار أكبر.' },
    depasse_calibre: { fr: "Si le total dépasse le calibre avec un appareil de plus, le fusible fond : on s'arrête avant, au dernier appareil permis.", ar: 'إذا تجاوز المجموع المعيار بجهاز إضافي تنصهر الصهيرة: نتوقف عند آخر جهاز مسموح.' },
    confond_nombre_total: { fr: "On demande un nombre d'appareils, pas des ampères : on divise le calibre par l'intensité d'un appareil.", ar: 'المطلوب عدد الأجهزة لا الأمبيرات: نقسم المعيار على شدة جهاز واحد.' },
    appareil_oublie: { fr: "Il faut retirer les deux appareils : ils prennent chacun du courant sur le même fil.", ar: 'يجب طرح الجهازين معا: كل منهما يأخذ تيارا من السلك نفسه.' },
    total_pas_reste: { fr: "On demande ce qu'il reste avant le calibre : calibre moins total, pas le total lui-même.", ar: 'المطلوب ما تبقى قبل المعيار: المعيار ناقص المجموع لا المجموع نفسه.' }
  },

  hook: {
    title: 'Tout s\'arrête d\'un coup',
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Trois appareils sur une multiprise et un fusible fondu">
      <rect class="ink" x="30" y="86" width="340" height="26" rx="8" style="fill:var(--card)"/>
      <circle cx="70" cy="99" r="5" fill="var(--ink)"/><circle cx="130" cy="99" r="5" fill="var(--ink)"/><circle cx="190" cy="99" r="5" fill="var(--ink)"/><circle cx="250" cy="99" r="5" fill="var(--ink)"/><circle cx="310" cy="99" r="5" fill="var(--ink)"/>
      <path class="ink" d="M70 99 V60 M130 99 V60 M190 99 V60" style="fill:none"/>
      <rect class="ink" x="50" y="26" width="40" height="34" rx="6" style="fill:var(--card)"/><rect class="ink" x="110" y="26" width="40" height="34" rx="6" style="fill:var(--card)"/><rect class="ink" x="170" y="26" width="40" height="34" rx="6" style="fill:var(--card)"/>
      <text x="70" y="48" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="14" fill="var(--ink)">9 A</text><text x="130" y="48" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="14" fill="var(--ink)">5 A</text><text x="190" y="48" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="14" fill="var(--ink)">8 A</text>
      <path class="ink" d="M310 99 H340 M370 99 H385" style="fill:none"/>
      <text x="290" y="64" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="38" fill="var(--heat-text)">?</text>
      <text x="200" y="138" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">plus de courant, plus rien</text></svg>`,
    text: "On branche un radiateur, un fer et une bouilloire sur la même prise. D'un coup, tout s'éteint.\nPourquoi ?",
    ar: 'نوصل مدفأة ومكواة وغلاية بالمقبس نفسه. فجأة ينطفئ كل شيء.\nلماذا؟',
    audio: 'audio/pc-1ac-protection-question.mp3',
    audioText: "كنوصلو مدفأة ومكواة وغلاية فمقبس واحد، وفجأة كلشي كيتقطع. علاش هادشي كيوقع؟ دير التوقع ديالك."
  },

  predict: [
    { q: "Sur la même prise, un radiateur (9 A) et un fer (5 A) fonctionnent ensemble.\nL'intensité dans le fil de la prise est :", ar: 'في المقبس نفسه تعمل مدفأة (9 A) ومكواة (5 A) معا.\nالشدة في سلك المقبس:',
      options: [['14 A', ''], ['9 A, la plus grande', 'oublie_somme'], ['7 A, la moyenne', 'moyenne_courants']] },
    { q: "Un fusible de 16 A est sur la prise. On branche des appareils qui demandent 22 A en tout.\nLe fusible :", ar: 'صهيرة 16 A في المقبس. نوصل أجهزة تحتاج 22 A في المجموع.\nالصهيرة:',
      options: [['fond et coupe le courant', ''], ['laisse passer, 22 A est proche de 16 A', 'surcharge_ignore'], ['ne change rien : seul l\'interrupteur coupe', 'fusible_inutile']] }
  ],

  experiment: {
    title: 'Charge la multiprise',
    intro: "Allume les appareils un à un. Le total des intensités s'affiche face au calibre du fusible : 16 A.",
    html: `<svg class="fig" id="cc" viewBox="0 0 400 230" role="img" aria-label="Fusible, barre du total des intensités et cinq appareils" aria-live="polite">
      <g id="dyn"></g></svg>
    <div class="readout" id="rd"></div>
    <div class="ctl" style="margin-top:6px">
      <div><label>Appareils allumés <span class="ar" style="font-size:14px">الأجهزة المشغلة</span></label><div class="seg" id="ap"></div></div>
      <div class="row" style="margin-top:8px"><button class="b" id="fz">Remplacer le fusible</button></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Appareils</th><th>Total</th><th>Fusible</th></tr></thead><tbody id="log"><tr><td colspan="3" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'somme', text: "Allume seulement le radiateur et le fer à repasser.\nQuel est le total des intensités ?" },
      { id: 'fond', text: "Allume en plus la bouilloire.\nQue devient le fusible ?" },
      { id: 'max', text: "Remplace le fusible, puis allume quatre appareils sans le faire fondre.\nQuels appareils as-tu choisis ?" }
    ],
    required: ['somme', 'fond'],
    note: "Les appareils d'une même prise sont en dérivation : leurs intensités s'additionnent. Le fusible fond dès que le total dépasse son calibre. Intensités simplifiées.",
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const AP = [
        { fr: 'radiateur', ar: 'مدفأة', t: 90 }, { fr: 'fer à repasser', ar: 'مكواة', t: 50 }, { fr: 'bouilloire', ar: 'غلاية', t: 80 },
        { fr: 'télévision', ar: 'تلفاز', t: 5 }, { fr: 'lampe', ar: 'مصباح', t: 3 }
      ];
      const CAL = 160, on = [0, 0, 0, 0, 0]; let blown = false;
      const ink = 'fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round';
      const total = () => on.reduce((s, v, i) => s + v * AP[i].t, 0);
      const fmt = t => api.nf(t / 10, 1);
      $('#ap').innerHTML = AP.map((a, i) => `<button data-i="${i}" aria-pressed="false">${a.fr} · ${fmt(a.t)} A</button>`).join('');
      const draw = () => {
        const t = total(); let g = '';
        /* fuse */
        g += `<path d="M20 36 H130 M270 36 H380" style="${ink}"/>`;
        g += `<rect x="130" y="22" width="140" height="28" rx="12" style="fill:var(--card);stroke:var(--ink);stroke-width:2.6"/>`;
        g += blown ? `<path d="M142 36 H180 M220 36 H258" style="${ink};stroke-width:2"/><path d="M190 24 L200 36 L190 48 M210 24 L200 36 L210 48" style="${ink};stroke:var(--heat-text);stroke-width:2.4"/>` : `<path d="M142 36 H258" style="${ink};stroke-width:2"/>`;
        g += `<text x="200" y="68" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="15" fill="${blown ? 'var(--heat-text)' : 'var(--ink)'}">${blown ? 'fusible fondu' : 'fusible 16 A'}</text>`;
        /* bar */
        const W = 320, x0 = 40, y0 = 90, f = Math.min(t / (CAL * 1.5), 1);
        g += `<rect x="${x0}" y="${y0}" width="${W}" height="24" rx="8" style="fill:var(--card);stroke:var(--ink);stroke-width:2.2"/>`;
        if (t > 0) g += `<rect x="${x0 + 2}" y="${y0 + 2}" width="${Math.max(6, (W - 4) * f).toFixed(1)}" height="20" rx="6" style="fill:${t > CAL ? 'var(--heat)' : 'var(--blue)'};opacity:.9"/>`;
        const lx = x0 + W / 1.5;
        g += `<path d="M${lx} ${y0 - 8} V${y0 + 32}" style="${ink};stroke-width:2.8;stroke:var(--heat-text)"/><text x="${lx}" y="${y0 + 48}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heat-text)">16 A</text>`;
        g += `<text x="${x0}" y="${y0 + 48}" font-size="13" font-weight="700" fill="var(--ink)">0</text>`;
        g += `<text x="${x0 + W}" y="${y0 + 48}" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">24 A</text>`;
        /* appliances */
        AP.forEach((a, i) => { const x = 22 + i * 74, lit = on[i] === 1; g += `<rect x="${x}" y="164" width="64" height="48" rx="8" style="fill:${lit ? 'var(--glow)' : 'var(--card)'};stroke:var(--ink);stroke-width:2.4;stroke-dasharray:${blown && !lit ? '5 4' : 'none'}"/><text x="${x + 32}" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${a.fr.split(' ')[0]}</text><text x="${x + 32}" y="203" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">${fmt(a.t)} A</text>`; });
        $('#dyn').innerHTML = g;
      };
      const update = () => {
        draw();
        const t = total();
        $('#rd').innerHTML = `<div class="card"><small>Total</small><small class="ar" dir="rtl">المجموع</small><b>${fmt(t)} A</b></div><div class="card"><small>Fusible 16 A</small><small class="ar" dir="rtl">الصهيرة</small><b>${blown ? 'fondu' : 'intact'}</b></div><div class="card" style="grid-column:1/-1"><small>${blown ? 'Le total a dépassé 16 A : le courant est coupé.' : t === 0 ? 'Aucun appareil allumé.' : 'Il reste ' + fmt(CAL - t) + ' A avant que le fusible fonde.'}</small><small class="ar" dir="rtl">${api.iso(blown ? 'تجاوز المجموع 16 A: قُطع التيار.' : t === 0 ? 'لا جهاز مشغل.' : 'يبقى ' + fmt(CAL - t) + ' A قبل أن تنصهر الصهيرة.')}</small></div>`;
        $$('#ap button').forEach((b, i) => { const v = on[i] === 1; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); b.disabled = blown; });
        $('#fz').disabled = !blown;
      };
      const check = () => {
        if (!blown && on[0] && on[1] && !on[2] && !on[3] && !on[4]) api.done('somme');
        if (blown) api.done('fond');
        if (!blown && on.reduce((s, v) => s + v, 0) === 4) api.done('max');
      };
      $$('#ap button').forEach((b, i) => b.onclick = () => {
        if (blown) return;
        on[i] = on[i] ? 0 : 1;
        if (total() > CAL) { on.fill(0); blown = true; api.done('fond'); }
        update(); check();
      });
      $('#fz').onclick = () => { blown = false; update(); };
      const runs = [];
      $('#note').onclick = () => { runs.push([on.map((v, i) => v ? AP[i].fr.split(' ')[0] : null).filter(Boolean).join(', ') || (blown ? 'trop de courant' : 'aucun'), blown ? '> 16 A' : fmt(total()) + ' A', blown ? 'fondu' : 'intact']); $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join(''); };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: "sur une même prise : I total = I1 + I2 + …", text: "Les appareils branchés sur la même multiprise prennent chacun du courant : l'intensité dans le fil d'arrivée est la somme de leurs intensités.", ar: 'كل جهاز في المقبس نفسه يأخذ تيارا: شدة سلك الوصول هي مجموع شداتها.' },
      { formula: "total > calibre : le fusible fond", text: "Un fusible de 16 A fond quand le total dépasse 16 A. Il coupe le courant avant que les fils chauffent trop.", ar: 'صهيرة 16 A تنصهر حين يتجاوز المجموع 16 A. تقطع التيار قبل أن تسخن الأسلاك كثيرا.' },
      { formula: "fusible fondu : même calibre, jamais un fil", text: "On débranche les appareils, puis on remplace le fusible par un fusible de même calibre. Jamais par un fil de cuivre.", ar: 'نفصل الأجهزة ثم نستبدل الصهيرة بأخرى من المعيار نفسه. ليس بسلك نحاسي أبدا.' }
    ],
    seen: "Radiateur 9 A plus fer 5 A : 14 A, le fusible tient. Avec la bouilloire de 8 A le total est 22 A : il fond.",
    audio: 'audio/pc-1ac-protection-regle.mp3',
    audioText: "القاعدة هي هادي. الأجهزة لي فنفس المقبس كتجمع الشدات ديالها، وهادشي كيدوز فسلك واحد. إيلا فات المجموع القيمة ديال الفيزيبل، مثلا ستاش أمبير، الفيزيبل كيذوب وكيقطع التيار قبل ما تسخن الأسلاك. وإيلا ذاب، كنفصلو الأجهزة وكنبدلوه بفيزيبل بحالو. عمرنا نبدلوه بسلك."
  },

  proof: {
    title: 'Pourquoi le fil chauffe-t-il quand on ajoute des appareils ?',
    html: `<p>Un fil laisse passer le courant en chauffant un peu. Plus l'intensité est grande, plus il chauffe. Chaque appareil ajouté fait monter l'intensité dans le fil d'arrivée.</p>
      <p>Au-delà d'une valeur, le fil pourrait devenir dangereux. Le fusible, calibré, fond avant : il sacrifie un petit fil pour protéger l'installation.</p>`,
    ar: 'السلك يسخن قليلا عند مرور التيار، وكلما زادت الشدة زادت السخونة. كل جهاز يزيد الشدة في سلك الوصول. الصهيرة تنصهر قبل أن يصير السلك خطرا.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const a = R.pick([5, 8, 9]), b = R.pick([3, 4, 6]);
        return { q: `Deux appareils sont sur la même prise : l'un demande ${a} A, l'autre ${b} A.\nQuelle intensité dans le fil d'arrivée ?\nكم الشدة في سلك الوصول؟`, unit: 'A', ans: a + b, digits: 0,
          traps: [[Math.max(a, b), 'oublie_somme'], [(a + b) / 2, 'moyenne_courants']] }; } },
      { label: 'Niveau 2', make(R) {
        const a = R.pick([6, 7]), b = R.pick([3, 5]);
        return { q: `Fusible de 16 A. Deux appareils sont allumés : ${a} A et ${b} A.\nCombien d'ampères reste-t-il avant que le fusible fonde ?\nكم أمبيرا يتبقى قبل انصهار الصهيرة؟`, unit: 'A', ans: 16 - a - b, digits: 0,
          traps: [[16 - a, 'appareil_oublie'], [a + b, 'total_pas_reste']] }; } },
      { label: 'Niveau 3', make(R) {
        const F = R.pick([10, 16, 20]), c = R.pick([3, 4, 6]), n = Math.floor(F / c);
        return { q: `Un fusible de ${F} A protège une prise. Chaque appareil identique demande ${c} A.\nCombien d'appareils au maximum peut-on allumer ensemble ?\nكم جهازا على الأكثر يمكن تشغيله معا؟`, unit: 'appareils', ans: n, digits: 0,
          traps: [[n + 1, 'depasse_calibre'], [n * c, 'confond_nombre_total']] }; } }
    ]
  },

  check: [
    { q: "Quel est le rôle d'un fusible ?", ar: 'ما دور الصهيرة؟',
      options: [["couper le courant quand l'intensité dépasse son calibre", ''], ['faire briller plus fort les lampes', 'fusible_inutile'], ['augmenter la tension de la prise', 'fusible_inutile']] },
    { q: 'Un fusible de 10 A a fondu. On le remplace par :', ar: 'انصهرت صهيرة 10 A. نستبدلها بـ:',
      options: [['un fusible de 10 A, après avoir débranché les appareils', ''], ['un fil de cuivre, plus solide', 'remplace_fil'], ['un fusible de 32 A, pour ne plus avoir de panne', 'remplace_fil']] },
    { q: 'Une télévision (0,5 A) et une lampe (0,3 A) sont sur la même prise.\nIntensité totale :', ar: 'تلفاز (0,5 A) ومصباح (0,3 A) في المقبس نفسه.\nالشدة الكلية:',
      options: [['0,8 A', ''], ['0,5 A, la plus grande', 'oublie_somme'], ['0,4 A, la moyenne', 'moyenne_courants']] }
  ]
};
/* LESSON:END */
