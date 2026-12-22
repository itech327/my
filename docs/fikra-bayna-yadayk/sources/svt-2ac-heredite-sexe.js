/* LESSON:BEGIN · SVT 2AC · L'hérédité et le sexe de l'enfant */
const LESSON = {
  meta: {
    kicker: 'SVT · 2e année collège · Le concept en main',
    title: "L'hérédité : les chromosomes et le sexe de l'enfant",
    titleAr: 'الوراثة: الصبغيات وجنس الطفل',
    short: 'Hérédité',
    classes: ['2APIC'],
    footer: 'Chromosomes de l\'espèce humaine : 46 dans une cellule du corps, 23 dans un gamète. Dessins simplifiés ; les anomalies chromosomiques ne sont pas traitées. Non relu par un professeur.'
  },

  misconceptions: {
    gamete_46: { fr: "Un gamète a la moitié des chromosomes d'une cellule du corps : 23 chez l'Homme. Sinon la fécondation doublerait le nombre à chaque génération.", ar: 'للمشيج نصف صبغيات الخلية الجسدية: 23 عند الإنسان. وإلا تضاعف العدد في كل جيل.' },
    zygote_un_parent: { fr: "La cellule-œuf reçoit des chromosomes des deux parents : la moitié de chacun. On additionne les deux gamètes.", ar: 'البويضة الملقحة تتلقى صبغيات من الأبوين: النصف من كل منهما. نجمع المشيجين.' },
    double_chromosomes: { fr: "Le gamète a la moitié, pas le double : on divise par deux le nombre de la cellule du corps.", ar: 'للمشيج النصف لا الضعف: نقسم عدد الخلية الجسدية على اثنين.' },
    paires_pas_chromosomes: { fr: "Une paire contient deux chromosomes : 23 paires font 46 chromosomes.", ar: 'الزوج يضم صبغيين: 23 زوجا تعني 46 صبغيا.' },
    moitie_en_trop: { fr: "Le nombre de paires est égal au nombre de chromosomes d'un gamète, car chaque paire donne un chromosome au gamète.", ar: 'عدد الأزواج يساوي عدد صبغيات المشيج لأن كل زوج يعطي صبغيا واحدا.' },
    mere_decide: { fr: "Tous les ovules portent un chromosome X : la mère ne décide pas du sexe de l'enfant.", ar: 'كل البويضات تحمل الصبغي X: الأم لا تحدد جنس الطفل.' },
    alimentation_sexe: { fr: "Le sexe est fixé à la fécondation par le chromosome du spermatozoïde, ni par l'alimentation ni par la grossesse.", ar: 'يتحدد الجنس عند الإخصاب بصبغي الحيوان المنوي، لا بالتغذية ولا بالحمل.' },
    y_de_la_mere: { fr: "Seul le père possède un chromosome Y : un garçon reçoit son Y de son père.", ar: 'الأب وحده يملك الصبغي Y: الولد يتلقى Y من أبيه.' },
    tous_x_pere: { fr: "Seules les filles reçoivent un X de leur père. Un garçon reçoit un Y de son père, et son X vient de sa mère.", ar: 'البنات وحدهن يتلقين X من الأب. الولد يتلقى Y من أبيه وX من أمه.' },
    garcon_x_pere: { fr: "Un garçon reçoit Y de son père, pas X. Ce sont les filles qui reçoivent un X de leur père.", ar: 'الولد يتلقى Y من أبيه لا X. البنات هن من يتلقين X من الأب.' }
  },

  hook: {
    title: 'Fille ou garçon : qui décide ?',
    svg: `<svg class="fig" viewBox="0 0 400 150" role="img" aria-label="Un père et une mère, et un bébé dont le sexe est inconnu">
      <circle class="ink" cx="70" cy="70" r="40" style="fill:var(--card)"/><text x="70" y="82" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="34" fill="var(--ink)">♂</text><text x="70" y="136" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">père</text>
      <circle class="ink" cx="200" cy="70" r="40" style="fill:var(--card)"/><text x="200" y="82" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="34" fill="var(--ink)">♀</text><text x="200" y="136" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">mère</text>
      <path class="ink" d="M250 70 H290" style="stroke-width:2.4"/><path d="M286 62 L300 70 L286 78 Z" style="fill:var(--ink)"/>
      <circle class="ink" cx="345" cy="70" r="34" style="fill:var(--card)"/><text x="345" y="88" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="48" fill="var(--heat-text)">?</text><text x="345" y="136" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="16" fill="var(--ink)">bébé</text></svg>`,
    text: "Un bébé ressemble à son père et à sa mère. Mais fille ou garçon ?\nQui décide, et à quel moment ?",
    ar: 'الطفل يشبه أباه وأمه. لكن بنت أم ولد؟\nمن يقرر ومتى؟',
    audio: 'audio/svt-2ac-heredite-sexe-question.mp3',
    audioText: "الطفل كيشبه باباه وماماه. ولكن شكون لي كيحدد واش غادي يكون بنت ولا ولد؟ دير التوقع ديالك."
  },

  predict: [
    { q: "Un ovule humain porte toujours le chromosome sexuel :", ar: 'البويضة البشرية تحمل دائما الصبغي الجنسي:',
      options: [['X', ''], ['X ou Y, selon la mère', 'mere_decide'], ['Y', 'mere_decide']] },
    { q: "Une cellule de la peau humaine a 46 chromosomes.\nUn spermatozoïde en a :", ar: 'خلية من الجلد البشري لها 46 صبغيا.\nالحيوان المنوي له:',
      options: [['23', ''], ['46, comme toutes les cellules', 'gamete_46'], ['92', 'double_chromosomes']] }
  ],

  experiment: {
    title: 'Féconde un ovule',
    intro: "L'ovule porte toujours X. Choisis le chromosome du spermatozoïde et regarde la cellule-œuf. Puis simule vingt fécondations au hasard.",
    html: `<svg class="fig" id="cc" viewBox="0 0 400 230" role="img" aria-label="Spermatozoïde, ovule et cellule-œuf avec leurs chromosomes" aria-live="polite">
      <g id="dyn"></g></svg>
    <div class="readout" id="rd"></div>
    <div class="ctl" style="margin-top:6px">
      <div><label>Spermatozoïde porte <span class="ar" style="font-size:14px">الحيوان المنوي يحمل</span></label><div class="seg" data-k="sp"><button data-v="0" class="on">X</button><button data-v="1">Y</button></div></div>
      <div class="row" style="margin-top:8px"><button class="b" id="tir">20 fécondations au hasard</button></div>
    </div>
    <div class="row" style="margin-top:10px"><button class="b" id="note">Noter dans mon carnet</button></div>
    <div class="scroll"><table><thead><tr><th>Spermatozoïde</th><th>Cellule-œuf</th><th>Enfant</th></tr></thead><tbody id="log"><tr><td colspan="3" class="note">Aucune note pour l'instant.</td></tr></tbody></table></div>`,
    missions: [
      { id: 'fille', text: "Choisis le spermatozoïde X.\nQuel est le sexe de l'enfant ?" },
      { id: 'garcon', text: "Choisis le spermatozoïde Y.\nQuel est le sexe de l'enfant ?" },
      { id: 'hasard', text: "Lance les vingt fécondations au hasard.\nObtient-on exactement dix filles et dix garçons à chaque fois ?" }
    ],
    required: ['fille', 'garcon'],
    note: "L'ovule apporte toujours un X. Le spermatozoïde apporte X ou Y, avec la même chance : la cellule-œuf est XX (fille) ou XY (garçon). Sur vingt fécondations, les nombres varient autour de dix. Dessin simplifié : 23 chromosomes par gamète, 46 dans la cellule-œuf.",
    mount(root, api) {
      const $ = s => root.querySelector(s), $$ = s => [...root.querySelectorAll(s)];
      const S = { sp: 0 }; let last = null;
      const ink = 'fill:none;stroke:var(--ink);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round';
      const chr = (x, y, c) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="22" fill="${c}">`;
      const draw = () => {
        const Y = S.sp === 1, girl = !Y; let g = '';
        const colS = Y ? 'var(--heat-text)' : 'var(--blue)';
        /* sperm */
        g += `<g transform="translate(12 0)"><circle cx="60" cy="70" r="26" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/><path d="M34 70 Q14 70 8 86 M34 70 Q16 60 4 66" style="${ink};stroke-width:1.8"/>`;
        g += chr(60, 78, colS) + (Y ? 'Y' : 'X') + `</text><text x="60" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">23</text><text x="60" y="132" text-anchor="middle" font-size="12" fill="var(--soft)">spermatozoïde</text></g>`;
        /* ovule */
        g += `<g transform="translate(12 0)"><circle cx="60" cy="178" r="30" style="fill:var(--card);stroke:var(--ink);stroke-width:2.4"/>` + chr(60, 186, 'var(--blue)') + `X</text><text x="104" y="182" font-size="13" font-weight="700" fill="var(--ink)">23</text><text x="60" y="224" text-anchor="middle" font-size="12" fill="var(--soft)">ovule</text></g>`;
        /* arrows */
        g += `<path d="M124 82 L196 118" style="${ink}"/><path d="M124 168 L196 138" style="${ink}"/>`;
        /* zygote */
        g += `<circle cx="270" cy="128" r="62" style="fill:${girl ? 'var(--card)' : 'var(--card)'};stroke:var(--ink);stroke-width:2.8"/><circle cx="270" cy="128" r="26" style="fill:var(--blue);opacity:.25;stroke:var(--ink);stroke-width:2"/>`;
        g += chr(255, 138, 'var(--blue)') + `X</text>` + chr(285, 138, colS) + (Y ? 'Y' : 'X') + `</text>`;
        g += `<text x="270" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">46</text>`;
        g += `<text x="270" y="214" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="22" fill="${Y ? 'var(--heat-text)' : 'var(--blue)'}">${Y ? 'XY : garçon' : 'XX : fille'}</text>`;
        g += `<text x="290" y="50" text-anchor="middle" font-size="12" fill="var(--soft)">cellule-œuf</text>`;
        $('#dyn').innerHTML = g;
      };
      const update = () => {
        draw();
        const Y = S.sp === 1;
        let h = `<div class="card"><small>Cellule-œuf</small><small class="ar" dir="rtl">البويضة الملقحة</small><b>${Y ? 'XY' : 'XX'}</b></div><div class="card"><small>Enfant</small><small class="ar" dir="rtl">الطفل</small><b>${Y ? 'garçon' : 'fille'}</b></div>`;
        if (last) h += `<div class="card" style="grid-column:1/-1"><small>20 fécondations : ${last.f} filles, ${last.g} garçons.</small><small class="ar" dir="rtl">${api.iso('20 إخصابا: ' + last.f + ' بنتا و' + last.g + ' ولدا.')}</small></div>`;
        else h += `<div class="card" style="grid-column:1/-1"><small>Le spermatozoïde ${Y ? 'Y' : 'X'} + l'ovule X = ${Y ? 'XY' : 'XX'}.</small><small class="ar" dir="rtl">${api.iso('الحيوان المنوي ' + (Y ? 'Y' : 'X') + ' + البويضة X = ' + (Y ? 'XY' : 'XX') + '.')}</small></div>`;
        $$('.seg[data-k] button').forEach(b => { const v = +b.dataset.v === S[b.parentNode.dataset.k]; b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); });
      };
      $$('.seg[data-k] button').forEach(b => b.onclick = () => { S[b.parentNode.dataset.k] = +b.dataset.v; update(); api.done(S.sp === 1 ? 'garcon' : 'fille'); });
      $('#tir').onclick = () => { let g = 0; for (let i = 0; i < 20; i++) if (Math.random() < .5) g++; last = { g, f: 20 - g }; update(); api.done('hasard'); };
      const runs = [];
      $('#note').onclick = () => { const Y = S.sp === 1; runs.push([Y ? 'Y' : 'X', Y ? 'XY' : 'XX', Y ? 'garçon' : 'fille']); $('#log').innerHTML = runs.slice(-8).map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join(''); };
      update();
    }
  },

  rule: {
    blocks: [
      { formula: "cellule du corps : 46 chromosomes (23 paires) · gamète : 23", text: "Chaque cellule du corps humain contient 23 paires de chromosomes, soit 46. Un gamète (ovule ou spermatozoïde) en contient la moitié : 23.", ar: 'كل خلية جسدية بشرية فيها 23 زوجا من الصبغيات أي 46. المشيج (بويضة أو حيوان منوي) فيه النصف: 23.' },
      { formula: "fécondation : 23 + 23 = 46", text: "À la fécondation, le spermatozoïde et l'ovule s'unissent. La cellule-œuf retrouve 46 chromosomes : la moitié vient du père, la moitié de la mère.", ar: 'عند الإخصاب يلتحم الحيوان المنوي والبويضة. تستعيد البويضة الملقحة 46 صبغيا: نصف من الأب ونصف من الأم.' },
      { formula: "XX : fille · XY : garçon · c'est le spermatozoïde qui décide", text: "L'ovule porte toujours un X. Le spermatozoïde porte X ou Y. XX donne une fille, XY donne un garçon : le sexe est fixé à la fécondation par le père.", ar: 'البويضة تحمل X دائما. الحيوان المنوي يحمل X أو Y. XX تعني بنتا وXY تعني ولدا: يتحدد الجنس عند الإخصاب بصبغي الأب.' }
    ],
    seen: "Avec X, la cellule-œuf est XX (fille). Avec Y, elle est XY (garçon). Sur vingt fécondations on obtient à peu près autant de filles que de garçons, sans jamais être sûr du résultat exact.",
    audio: 'audio/svt-2ac-heredite-sexe-regle.mp3',
    audioText: "القاعدة هي هادي. كل خلية فجسم الإنسان فيها ستة وأربعين صبغي، يعني ثلاثة وعشرين زوج. الأمشاج، البويضة والحيوان المنوي، فيهم غير ثلاثة وعشرين. فالإخصاب كيتلاقاو وكيرجعو ستة وأربعين، النص من الأب والنص من الأم. البويضة دايما فيها إكس. الحيوان المنوي يا إما إكس، وكتكون بنت، ولا واي، وكيكون ولد. يعني الحيوان المنوي هو لي كيحدد الجنس."
  },

  proof: {
    title: 'Pourquoi la mère ne peut-elle pas donner un Y ?',
    html: `<p>Chez la femme, la paire sexuelle est XX : chaque ovule reçoit forcément un X. Chez l'homme, la paire sexuelle est XY : la moitié des spermatozoïdes reçoivent X, l'autre moitié Y.</p>
      <p>Le Y n'existe que chez le père. Un garçon l'a donc reçu de son père, jamais de sa mère.</p>`,
    ar: 'عند المرأة الزوج الجنسي XX فتتلقى كل بويضة X حتما. عند الرجل الزوج XY فنصف الحيوانات المنوية تتلقى X والنصف الآخر Y. الصبغي Y لا يوجد إلا عند الأب.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) {
        const n = R.pick([8, 14, 38, 78]);
        return { q: `Chez une espèce animale, une cellule du corps a ${n} chromosomes.\nCombien de chromosomes dans un gamète de cette espèce ?\nكم صبغيا في مشيج هذا النوع؟`, unit: 'chromosomes', ans: n / 2, digits: 0,
          traps: [[n, 'gamete_46'], [n * 2, 'double_chromosomes']] }; } },
      { label: 'Niveau 2', make(R) {
        const g = R.pick([4, 7, 19, 39]);
        return { q: `Chez une espèce, un gamète contient ${g} chromosomes.\nCombien de paires de chromosomes dans une cellule du corps ?\nكم زوجا من الصبغيات في خلية جسدية؟`, unit: 'paires', ans: g, digits: 0,
          traps: [[2 * g, 'paires_pas_chromosomes'], [g / 2, 'moitie_en_trop']] }; } },
      { label: 'Niveau 3', make(R) {
        const f = R.pick([1, 3]), g = R.pick([2, 4]);
        return { q: `Une famille a ${f} fille${f > 1 ? 's' : ''} et ${g} garçons.\nCombien de chromosomes X ces enfants ont-ils reçus de leur père en tout ?\nكم صبغيا X تلقاه هؤلاء الأطفال من أبيهم في المجموع؟`, unit: 'chromosomes X', ans: f, digits: 0,
          traps: [[f + g, 'tous_x_pere'], [g, 'garcon_x_pere']] }; } }
    ]
  },

  check: [
    { q: "Le sexe d'un enfant est décidé par :", ar: 'يتحدد جنس الطفل بـ:',
      options: [["le spermatozoïde qui féconde l'ovule", ''], ["l'ovule de la mère", 'mere_decide'], ["l'alimentation de la mère pendant la grossesse", 'alimentation_sexe']] },
    { q: 'Combien de chromosomes dans une cellule de la peau humaine ?', ar: 'كم صبغيا في خلية من الجلد البشري؟',
      options: [['46', ''], ['23, le nombre de paires', 'paires_pas_chromosomes'], ['92', 'double_chromosomes']] },
    { q: 'Un garçon a reçu son chromosome Y :', ar: 'تلقى الولد صبغيه Y من:',
      options: [['de son père', ''], ['de sa mère', 'y_de_la_mere'], ['moitié de chacun', 'zygote_un_parent']] }
  ]
};
/* LESSON:END */
