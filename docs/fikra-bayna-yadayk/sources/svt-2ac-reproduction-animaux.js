/* LESSON:BEGIN · SVT 2AC · La reproduction chez les animaux */
const LESSON = {
  meta: {
    kicker: 'SVT · 2e année collège · Le concept en main',
    title: 'La reproduction chez les animaux',
    titleAr: 'التوالد عند الحيوانات',
    short: 'Reproduction animale',
    classes: ['2APIC'],
    footer: 'Trois exemples : grenouille (fécondation externe, métamorphose), poule (interne, ovipare), chat (interne, vivipare). Nombres simplifiés. Non relu par un professeur.'
  },

  misconceptions: {
    tetard_poisson: { fr: "Un têtard n'est pas un poisson : c'est le jeune de la grenouille. Il se transforme (métamorphose) en adulte à pattes.", ar: 'الشرغوف ليس سمكة: هو صغير الضفدعة ويتحول (تحوّل) إلى بالغ بأرجل.' },
    oeuf_sans_coq: { fr: "Une poule peut pondre sans coq, mais l'œuf n'est pas fécondé : il ne donnera jamais de poussin.", ar: 'تبيض الدجاجة دون ديك لكن البيضة غير ملقحة: لن تعطي كتكوتا أبدا.' },
    non_feconde_compte: { fr: "On demande les œufs fécondés, pas ceux qui ne le sont pas : seuls les œufs fécondés donnent un poussin.", ar: 'المطلوب البيض الملقح لا غير الملقح: فقط البيض الملقح يعطي كتكوتا.' },
    oublie_non_feconde: { fr: "Un œuf non fécondé ne donne pas de têtard : il faut retirer les œufs non fécondés avant de compter.", ar: 'البيضة غير الملقحة لا تعطي شرغوفا: نطرحها قبل العد.' },
    oublie_predation: { fr: "Les têtards mangés par les poissons ne deviennent pas des grenouilles : il faut aussi les retirer.", ar: 'الشراغيف التي تلتهمها الأسماك لا تصير ضفادع: نطرحها أيضا.' },
    poule_vivipare: { fr: "Les oiseaux sont ovipares : leurs petits se développent dans un œuf pondu, pas dans le corps de la mère.", ar: 'الطيور بيوضة: ينمو صغارها داخل بيضة مبيضة لا داخل جسم الأم.' },
    compte_portees: { fr: "On compte les petits, pas les portées : chaque portée a plusieurs chatons.", ar: 'نعد الصغار لا البطون: لكل بطن عدة قطط صغيرة.' },
    vivipare_oeuf: { fr: "Chez les mammifères vivipares comme le chat, le petit se développe dans le corps de la mère et naît déjà formé.", ar: 'عند الثدييات الولودة كالقط ينمو الصغير داخل جسم الأم ويولد مكتمل التكوين.' },
    fecondation_externe_interne: { fr: "Chez la grenouille la fécondation est externe : les gamètes se rencontrent dans l'eau. Chez la poule et le chat elle est interne.", ar: 'عند الضفدعة الإخصاب خارجي: يلتقي المشيجان في الماء. عند الدجاجة والقط هو داخلي.' },
    beaucoup_oeufs: { fr: "La grenouille pond beaucoup d'œufs parce que dans l'eau beaucoup ne sont pas fécondés ou sont mangés. Elle ne protège pas chaque œuf.", ar: 'تبيض الضفدعة بيضا كثيرا لأن كثيرا منه في الماء لا يلقح أو يؤكل. لا تحمي كل بيضة.' }
  },

  hook: {
    title: 'Des petits poissons dans la mare ?',
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Des têtards dans l'eau et une grenouille adulte">
      <rect x="10" y="40" width="190" height="90" rx="12" style="fill:var(--blue);opacity:.25;stroke:var(--ink);stroke-width:2"/>
      <g style="fill:var(--card);stroke:var(--ink);stroke-width:2.2"><ellipse cx="60" cy="80" rx="16" ry="10"/><path d="M76 80 L98 70 L98 90 Z"/><ellipse cx="120" cy="106" rx="16" ry="10"/><path d="M136 106 L158 96 L158 116 Z"/></g>
      <text x="105" y="30" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">têtards</text>
      <text x="236" y="86" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="38" fill="var(--heat-text)">?</text>
      <ellipse cx="320" cy="96" rx="40" ry="26" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/><circle cx="296" cy="74" r="6" style="fill:var(--ink)"/><path d="M290 118 L276 134 M350 118 L370 134" style="fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round"/>
      <text x="320" y="30" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">plus tard</text></svg>`,
    text: "Au printemps, des têtards nagent dans une mare, avec une queue comme les poissons.\nQue vont-ils devenir ?",
    ar: 'في الربيع تسبح شراغيف في بركة بذيل مثل الأسماك.\nماذا ستصير؟',
    audio: 'audio/svt-2ac-reproduction-animaux-question.mp3',
    audioText: "فالربيع كاين الشراغيف كيعوموا فالبركة، عندهم ذيل بحال السمك. شنو غادي يوليو من بعد؟ دير التوقع ديالك."
  },

  predict: [
    { q: 'Un têtard est :', ar: 'الشرغوف هو:',
      options: [['le jeune de la grenouille', ''], ['un petit poisson', 'tetard_poisson'], ['un animal sans lien avec la grenouille', 'tetard_poisson']] },
    { q: "Une poule pond un œuf sans avoir jamais vu de coq.\nCet œuf donnera :", ar: 'دجاجة تبيض دون أن ترى ديكا قط.\nستعطي هذه البيضة:',
      options: [["rien : l'œuf n'est pas fécondé", ''], ['un poussin', 'oeuf_sans_coq'], ['un poussin plus petit', 'oeuf_sans_coq']] }
  ],

  experiment: {
    title: 'De la fécondation à l\'adulte',
    intro: "Choisis un animal, dis si le mâle est présent, puis avance de stade en stade. Compare où se fait la fécondation et où grandit le petit.",
    html: `<svg class="fig" id="cc" viewBox="0 0 400 230" role="img" aria-label="Développement d'un animal de la fécondation à l'adulte" aria-live="polite">
      <g id="dyn"></g></svg>
    <div class="readout" id="rd"></div>
    <div class="ctl" style="margin-top:6px">
      <div><label>Animal <span class="ar" style="font-size:14px">الحيوان</span></label><div class="seg" data-k="an"><button data-v="0" class="on">grenouille</button><button data-v="1">poule</button><button data-v="2">chat</button></div></div>
      <div><label>Mâle présent <span class="ar" style="font-size:14px">الذكر حاضر</span></label><div class="seg" data-k="ma"><button data-v="1" class="on">oui</button><button data-v="0">non</button></div></div>
      <div><label>Stade <span class="ar" style="font-size:14px">المرحلة</span></label><div class="seg" data-k="st"><button data-v="1" class="on">1</button><button data-v="2">2</button><button data-v="3">3</button><button data-v="4">4</button></div></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Animal</th><th>Fécondation</th><th>Petit</th></tr></thead><tbody id="log"><tr><td colspan="3" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'grenouille', text: "Choisis la grenouille avec un mâle et va au stade 3.\nCe que tu vois est-il un poisson ?" },
      { id: 'poule', text: "Choisis la poule sans mâle et demande le stade 3.\nUn poussin apparaît-il ?" },
      { id: 'chat', text: "Choisis le chat avec un mâle et va au stade 2.\nOù grandit le petit ?" }
    ],
    required: ['grenouille', 'poule'],
    note: "Grenouille : fécondation externe dans l'eau, beaucoup d'œufs, métamorphose. Poule : fécondation interne, œuf pondu (ovipare), le poussin ressemble déjà à l'adulte. Chat : fécondation interne, le petit grandit dans la mère (vivipare). Sans mâle il n'y a pas de fécondation. Dessin simplifié.",
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const S = { an: 0, ma: 1, st: 1 };
      const AN = ['grenouille', 'poule', 'chat'], FEC = ['externe', 'interne', 'interne'], DEV = ['ovipare', 'ovipare', 'vivipare'];
      const ink = 'stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round';
      const maxSt = () => S.ma ? 4 : (S.an === 2 ? 1 : 2);
      const eff = () => Math.min(S.st, maxSt());
      const LAB = [
        ['gamètes dans l\'eau', 'œufs dans l\'eau', 'têtard', 'grenouille adulte'],
        ['fécondation dans la poule', 'œuf pondu', 'poussin', 'poule adulte'],
        ['fécondation dans la chatte', 'embryon dans la mère', 'chaton né', 'chat adulte']
      ];
      const egg = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--card);${ink}"/><circle cx="${x}" cy="${y}" r="${r / 3}" style="fill:var(--ink)"/>`;
      const draw = () => {
        const a = S.an, st = eff(), m = S.ma; let g = '';
        if (a === 0) g += `<rect x="10" y="70" width="380" height="150" rx="14" style="fill:var(--blue);opacity:.22;stroke:var(--ink);stroke-width:2"/>`;
        if (st === 1) {
          if (!m) { g += a < 2 ? '' : ''; g += `<text x="200" y="130" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--heat-text)">pas de mâle : pas de fécondation</text>`; }
          else if (a === 0) g += `<circle cx="150" cy="140" r="22" style="fill:var(--card);${ink}"/><circle cx="238" cy="140" r="9" style="fill:var(--card);${ink}"/><path d="M247 140 H290" style="fill:none;${ink}"/><path d="M168 140 H226" style="fill:none;${ink};stroke-dasharray:5 5"/>`;
          else g += `<ellipse cx="200" cy="140" rx="120" ry="60" style="fill:var(--card);${ink}"/><circle cx="170" cy="140" r="20" style="fill:var(--card);${ink}"/><circle cx="222" cy="140" r="8" style="fill:var(--card);${ink}"/><path d="M230 140 H260" style="fill:none;${ink}"/>`;
        } else if (st === 2) {
          if (a === 0) { [[130, 130], [170, 150], [210, 128], [250, 152], [150, 180], [200, 184], [260, 120]].forEach(p => g += egg(p[0], p[1], 14)); if (!m) g += `<text x="200" y="104" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heat-text)">œufs non fécondés</text>`; }
          else if (a === 1) { g += `<path d="M120 190 Q200 210 280 190" style="fill:none;${ink};stroke-width:5;stroke:var(--heat-text)"/>` + `<ellipse cx="200" cy="150" rx="44" ry="56" style="fill:var(--card);${ink}"/>` + (m ? `<circle cx="200" cy="158" r="14" style="fill:var(--heat);opacity:.7;${ink}"/>` : '') + (!m ? `<text x="200" y="64" text-anchor="middle" font-size="13" font-weight="700" fill="var(--heat-text)">œuf non fécondé</text>` : ''); }
          else g += `<ellipse cx="200" cy="140" rx="130" ry="64" style="fill:var(--card);${ink}"/><path d="M170 150 Q190 112 220 130 Q236 148 214 166 Q188 176 170 150 Z" style="fill:var(--heat);opacity:.65;${ink}"/><text x="200" y="224" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">utérus</text>`;
        } else if (st === 3) {
          if (a === 0) g += `<ellipse cx="190" cy="150" rx="30" ry="18" style="fill:var(--card);${ink}"/><path d="M220 150 L260 132 L260 168 Z" style="fill:var(--card);${ink}"/><circle cx="170" cy="144" r="4" style="fill:var(--ink)"/><path d="M180 166 L172 182 M200 166 L210 182" style="fill:none;${ink}"/>`;
          else if (a === 1) g += `<circle cx="200" cy="160" r="28" style="fill:var(--glow);${ink}"/><circle cx="222" cy="130" r="16" style="fill:var(--glow);${ink}"/><path d="M236 128 L252 134 L236 138 Z" style="fill:var(--heat);${ink}"/><circle cx="226" cy="126" r="3" style="fill:var(--ink)"/><path d="M190 188 V204 M210 188 V204" style="fill:none;${ink}"/>`;
          else g += `<ellipse cx="200" cy="168" rx="36" ry="22" style="fill:var(--card);${ink}"/><circle cx="244" cy="148" r="18" style="fill:var(--card);${ink}"/><path d="M232 134 L236 116 L248 130 M250 130 L262 116 L262 138" style="fill:var(--card);${ink}"/><path d="M164 168 Q140 160 142 146" style="fill:none;${ink}"/><circle cx="240" cy="146" r="2.6" style="fill:var(--ink)"/>`;
        } else {
          if (a === 0) g += `<ellipse cx="200" cy="150" rx="64" ry="38" style="fill:var(--card);${ink}"/><circle cx="160" cy="124" r="7" style="fill:var(--ink)"/><path d="M160 180 L130 212 L110 208 M240 180 L270 212 L292 208" style="fill:none;${ink};stroke-width:4"/>`;
          else if (a === 1) g += `<ellipse cx="190" cy="156" rx="64" ry="48" style="fill:var(--card);${ink}"/><circle cx="256" cy="104" r="24" style="fill:var(--card);${ink}"/><path d="M270 98 L292 106 L270 114 Z" style="fill:var(--heat);${ink}"/><path d="M244 80 Q250 66 256 78 Q262 66 268 80" style="fill:var(--heat);${ink}"/><circle cx="260" cy="98" r="3" style="fill:var(--ink)"/><path d="M180 204 V222 M204 204 V222" style="fill:none;${ink}"/>`;
          else g += `<ellipse cx="190" cy="154" rx="70" ry="40" style="fill:var(--card);${ink}"/><circle cx="268" cy="124" r="26" style="fill:var(--card);${ink}"/><path d="M250 106 L254 78 L272 98 M278 98 L296 78 L294 112" style="fill:var(--card);${ink}"/><path d="M120 150 Q86 140 94 106" style="fill:none;${ink};stroke-width:4"/><circle cx="262" cy="120" r="3" style="fill:var(--ink)"/><path d="M160 190 V214 M220 190 V214" style="fill:none;${ink}"/>`;
        }
        g += `<text x="200" y="28" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)">${LAB[a][st - 1]}</text>`;
        $('#dyn').innerHTML = g;
      };
      const update = () => {
        draw();
        const a = S.an, st = eff(), stuck = S.st > maxSt();
        const why = !S.ma ? ["Sans mâle il n'y a pas de fécondation : aucun petit ne se développe.", 'دون ذكر لا إخصاب: لا ينمو أي صغير.'] : a === 0 ? ["Fécondation externe, métamorphose : le têtard devient grenouille.", 'إخصاب خارجي وتحوّل: الشرغوف يصير ضفدعة.'] : a === 1 ? ["Fécondation interne, puis un œuf pondu : le poussin ressemble déjà à la poule.", 'إخصاب داخلي ثم بيضة مبيضة: الكتكوت يشبه الدجاجة.'] : ["Fécondation interne, le petit grandit dans la mère et naît formé.", 'إخصاب داخلي وينمو الصغير في الأم ويولد مكتملا.'];
        $('#rd').innerHTML = `<div class="card"><small>Fécondation</small><small class="ar" dir="rtl">الإخصاب</small><b>${S.ma ? FEC[a] : 'aucune'}</b></div><div class="card"><small>Mode</small><small class="ar" dir="rtl">النمط</small><b>${DEV[a]}</b></div><div class="card" style="grid-column:1/-1"><small>${why[0]}${stuck ? ' Le développement ne va pas plus loin.' : ''}</small><small class="ar" dir="rtl">${why[1]}</small></div>`;
        $$('.seg[data-k]').forEach(g => $$('.seg[data-k="' + g.dataset.k + '"] button').forEach(b => { const v = +b.dataset.v === S[g.dataset.k]; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }));
      };
      const check = () => {
        if (S.an === 0 && S.ma === 1 && S.st === 3) api.done('grenouille');
        if (S.an === 1 && S.ma === 0 && S.st === 3) api.done('poule');
        if (S.an === 2 && S.ma === 1 && S.st === 2) api.done('chat');
      };
      $$('.seg[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = +b.dataset.v; update(); check(); });
      const runs = [];
      $('#note').onclick = () => { runs.push([AN[S.an], S.ma ? FEC[S.an] : 'aucune', LAB[S.an][eff() - 1]]); $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(x => `<td>${x}</td>`).join('') + '</tr>').join(''); };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: "fécondation = gamète mâle + gamète femelle", text: "Il faut un mâle et une femelle : les gamètes s'unissent. Chez la grenouille la fécondation est externe (dans l'eau), chez la poule et le chat elle est interne.", ar: 'يلزم ذكر وأنثى: يتحد المشيجان. عند الضفدعة الإخصاب خارجي (في الماء) وعند الدجاجة والقط داخلي.' },
      { formula: "ovipares : œuf pondu · vivipares : petit dans la mère", text: "Les animaux ovipares pondent des œufs où se développe le petit. Les vivipares (comme le chat) développent le petit dans le corps de la mère.", ar: 'الحيوانات البيوضة تبيض بيضا ينمو فيه الصغير. الولودة (كالقط) ينمو الصغير في جسم الأم.' },
      { formula: "métamorphose : le jeune ne ressemble pas à l'adulte", text: "Chez la grenouille le jeune est un têtard : il se transforme en adulte. Chez la poule et le chat, le petit ressemble déjà à l'adulte.", ar: 'عند الضفدعة الصغير شرغوف يتحول إلى بالغ. عند الدجاجة والقط يشبه الصغير البالغ منذ البداية.' }
    ],
    seen: "Grenouille avec mâle : œufs, têtard, grenouille. Poule sans mâle : un œuf, mais pas de poussin. Chat : le petit grandit dans la mère avant de naître.",
    audio: 'audio/svt-2ac-reproduction-animaux-regle.mp3',
    audioText: "القاعدة هي هادي. باش يتولد حيوان خاصنا ذكر وأنثى، والأمشاج ديالهم كيتحدو، وهادي هي الإخصاب. عند الضفدعة الإخصاب كيوقع فالماء، برا الجسم. عند الدجاجة والقط كيوقع فالجسم. الحيوانات لي كتبيض كنسميوها بيوضة، والقط ولود، الصغير كيكبر فجسم الأم. والضفدعة فيها تحول: الشرغوف كيولي ضفدعة."
  },

  proof: {
    title: 'Pourquoi la grenouille pond-elle des milliers d\'œufs ?',
    html: `<p>Dans l'eau, les gamètes se rencontrent au hasard : beaucoup d'œufs ne sont pas fécondés. Les têtards n'ont pas de protection : beaucoup sont mangés.</p>
      <p>Pour que quelques-uns arrivent à l'âge adulte, la grenouille pond beaucoup d'œufs. La poule et le chat protègent leurs petits : ils en ont peu.</p>`,
    ar: 'في الماء يلتقي المشيجان بالصدفة فكثير من البيض لا يلقح، والشراغيف بلا حماية فكثير منها يؤكل. لذلك تبيض الضفدعة بيضا كثيرا. الدجاجة والقطة تحميان صغارهما فيلدان القليل.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const n = R.pick([12, 15, 20]), f = R.pick([7, 8]);
        return { q: `Une poule pond ${n} œufs. Un coq était présent, mais seulement ${f} œufs sont fécondés.\nCombien de poussins peut-on espérer au maximum ?\nكم كتكوتا نأمل على الأكثر؟`, unit: 'poussins', ans: f, digits: 0,
          traps: [[n, 'oeuf_sans_coq'], [n - f, 'non_feconde_compte']] }; } },
      { label: 'Niveau 2', make(R) {
        const n = R.pick([200, 300]), s = R.pick([40, 50]), m = R.pick([60, 80]);
        return { q: `Une grenouille pond ${n} œufs dans la mare. ${s} œufs ne sont pas fécondés. Parmi les têtards, ${m} sont mangés par des poissons. Les autres deviennent des grenouilles.\nCombien de grenouilles obtient-on ?\nكم ضفدعة نحصل عليها؟`, unit: 'grenouilles', ans: n - s - m, digits: 0,
          traps: [[n - m, 'oublie_non_feconde'], [n - s, 'oublie_predation']] }; } },
      { label: 'Niveau 3', make(R) {
        const k = R.pick([2, 3]), c = R.pick([3, 4]), p = R.pick([5, 6]);
        return { q: `Une chatte a eu ${k} portées de ${c} chatons. Une poule a couvé ${p} œufs fécondés qui ont éclos.\nCombien de petits se sont développés dans le corps de leur mère ?\nكم صغيرا نما داخل جسم أمه؟`, unit: 'petits', ans: k * c, digits: 0,
          traps: [[k * c + p, 'poule_vivipare'], [k, 'compte_portees']] }; } }
    ]
  },

  check: [
    { q: 'Chez le chat, le petit se développe :', ar: 'عند القط ينمو الصغير:',
      options: [['dans le corps de la mère', ''], ['dans un œuf pondu', 'vivipare_oeuf'], ['dans l\'eau', 'vivipare_oeuf']] },
    { q: 'Chez la grenouille la fécondation a lieu :', ar: 'عند الضفدعة يحدث الإخصاب:',
      options: [["dans l'eau, hors du corps", ''], ['dans le corps de la femelle', 'fecondation_externe_interne'], ['dans le corps du mâle', 'fecondation_externe_interne']] },
    { q: 'Pourquoi la grenouille pond-elle autant d\'œufs ?', ar: 'لماذا تبيض الضفدعة هذا العدد من البيض؟',
      options: [["parce que beaucoup ne seront pas fécondés ou seront mangés", ''], ['parce qu\'elle protège chaque œuf dans son corps', 'beaucoup_oeufs'], ['parce qu\'elle couve tous ses œufs', 'beaucoup_oeufs']] }
  ]
};
/* LESSON:END */
