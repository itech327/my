/* LESSON:BEGIN · PC 3AC · Équilibre d'un solide soumis à deux forces */
const LESSON = {
  meta: {
    kicker: 'Physique-chimie · 3e année collège · La mécanique · Le concept en main',
    title: 'L’équilibre d’un solide soumis à deux forces',
    titleAr: 'توازن جسم صلب خاضع لقوتين',
    short: 'Équilibre sous deux forces',
    classes: ['3APIC'],
    footer: 'Prototype « Le concept en main » pour taalim.men, hors production. Textes, valeurs et dessins originaux. Plaque très légère : son poids est négligé devant les forces des fils. Non relu par un professeur de physique-chimie.'
  },

  misconceptions: {
    plus_fort: { fr: "Pour retenir la lampe, le fil n'a pas besoin de tirer plus fort que le poids : à l'équilibre, les deux forces ont exactement la même intensité.", ar: 'لا يحتاج الخيط إلى قوة أكبر من الوزن: في التوازن للقوتين نفس الشدة بالضبط.' },
    moins: { fr: "Si le fil tirait moins fort que le poids, la lampe descendrait. À l'équilibre, les intensités sont égales.", ar: 'لو كانت قوة الخيط أصغر من الوزن لنزل المصباح. في التوازن الشدتان متساويتان.' },
    intensite_seule: { fr: "La même intensité ne suffit pas : il faut aussi la même droite d'action et des sens opposés.", ar: 'تساوي الشدة لا يكفي: يجب أيضا نفس خط التأثير ومنحيان متعاكسان.' },
    meme_sens: { fr: "Deux forces de même sens s'ajoutent au lieu de se compenser : à l'équilibre, elles sont de sens opposés.", ar: 'قوتان لهما نفس المنحى تتجمعان ولا تتعادلان: في التوازن يكون المنحيان متعاكسين.' },
    decalage: { fr: "Deux forces égales et opposées mais sur deux droites parallèles différentes font tourner le solide : il n'est pas en équilibre.", ar: 'قوتان متساويتان ومتعاكستان على مستقيمين متوازيين مختلفين تجعلان الجسم يدور: ليس في توازن.' },
    table_passive: { fr: "Une table n'est pas passive : elle exerce sur l'objet une force verticale vers le haut, la réaction R, qui compense le poids.", ar: 'الطاولة ليست سلبية: تطبق على الجسم قوة رأسية نحو الأعلى، هي تأثير السطح R، تعادل الوزن.' },
    aucune: { fr: "Immobile ne veut pas dire « sans force » : les forces qui s'exercent sur l'objet se compensent.", ar: 'السكون لا يعني غياب القوى: القوى المطبقة على الجسم تتعادل.' },
    echelle: { fr: "Avec l'échelle « 1 cm pour e newtons », la longueur du vecteur est l'intensité divisée par e.", ar: 'مع السلم «1 cm لكل e نيوتن»، طول المتجهة هو الشدة مقسومة على e.' },
    masse_g: { fr: "La masse doit être en kilogrammes avant de multiplier par g : 300 g = 0,3 kg.", ar: 'يجب تحويل الكتلة إلى kg قبل الضرب في g.' },
    poids_masse: { fr: "Tu as donné la masse en kilogrammes. Le poids, en newtons, vaut P = m × g.", ar: 'أعطيت الكتلة بالكيلوغرام. الوزن بالنيوتن هو P = m × g.' }
  },

  hook: {
    title: 'La lampe qui ne tombe pas',
    audio: 'audio/pc-3ac-equilibre-deux-forces-question.mp3',
    audioText: 'واحد اللامبة معلقة فالسقف بخيط. الأرض كتجبدها لتحت، وبقات واقفة ما طاحتش. شكون اللي شادها؟ وإلا كان الوزن ديالها ستة نيوتن، شحال هي القوة ديال الخيط؟ كتر من ستة، قل من ستة، ولا ستة بالضبط؟ دير التوقع ديالك.',
    svg: `<svg class="fig" viewBox="0 0 640 230" role="img" aria-label="Une lampe suspendue au plafond par un fil">
      <line x1="200" y1="14" x2="440" y2="14" stroke="var(--ink)" stroke-width="3"/>
      <line x1="320" y1="14" x2="320" y2="110" stroke="var(--ink)" stroke-width="2"/>
      <path d="M290 110 h60 l-10 34 h-40 Z" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
      <line x1="320" y1="150" x2="320" y2="210" stroke="var(--heat-text)" stroke-width="4"/><path d="M312 200 L320 216 L328 200 Z" fill="var(--heat-text)"/>
      <text x="334" y="206" font-family="Kalam" font-weight="700" font-size="18" fill="var(--heat-text)">poids 6 N</text>
      <text x="334" y="70" font-family="Kalam" font-weight="700" font-size="20" fill="var(--glow-text)">fil : ? N</text></svg>`,
    text: "Une lampe pend au plafond, au bout d'un fil. La Terre l'attire vers le bas avec une force de 6 N, et pourtant elle reste immobile.\nQui la retient ? Avec quelle force : plus de 6 N, moins, ou exactement 6 N ?",
    ar: 'مصباح معلق في السقف بخيط. الأرض تجذبه نحو الأسفل بقوة 6 N، ومع ذلك يبقى ساكنا.\nمن يمسكه؟ وبأي قوة: أكثر من 6 N، أقل، أم 6 N بالضبط؟'
  },

  predict: [
    { q: "La force exercée par le fil sur la lampe a une intensité de :", ar: 'شدة القوة التي يطبقها الخيط على المصباح:',
      options: [['exactement 6 N', ''], ['plus de 6 N, sinon la lampe tomberait', 'plus_fort'], ['moins de 6 N, le fil aide seulement un peu', 'moins']] },
    { q: "Deux fils tirent une plaque très légère, chacun avec une force de 4 N.\nLa plaque reste-t-elle forcément immobile ?", ar: 'خيطان يسحبان صفيحة خفيفة جدا، كل منهما بقوة 4 N.\nهل تبقى الصفيحة ساكنة بالضرورة؟',
      options: [['non, cela dépend aussi de la direction et de la position des fils', ''], ['oui, puisque les deux forces sont égales', 'intensite_seule'], ['oui, surtout si les deux fils tirent du même côté', 'meme_sens']] }
  ],

  experiment: {
    title: 'Une plaque tirée par deux fils',
    intro: "Le fil de gauche tire la plaque avec une force F₁ de 4 N vers la gauche. Règle le fil de droite : l'intensité de F₂, sa direction et l'endroit où il est accroché. Échelle : 1 cm pour 1 N.",
    introAr: 'الخيط الأيسر يجر الصفيحة بقوة F₁ شدتها 4 N نحو اليسار. اضبط الخيط الأيمن: شدة F₂ واتجاهها والموضع الذي ثُبت فيه. السلم: 1 cm لكل 1 N.',
    html: `<svg class="fig" viewBox="0 0 640 300" role="img" aria-label="Plaque tirée par deux forces F1 et F2">
      <g id="lines"></g>
      <g id="plate"><rect x="240" y="100" width="160" height="100" rx="10" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>
        <circle cx="320" cy="150" r="3" fill="var(--soft)"/></g><g id="tend"></g>
      <g id="arrows"></g>
      <text id="verdict" x="320" y="290" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="var(--ink)"></text></svg>
    <div class="readout">
      <div class="card"><small>F₁ (gauche)</small><b>4 N</b></div>
      <div class="card"><small>F₂ (droite)</small><b id="xf"></b></div>
      <div class="card"><small>Somme des forces</small><b id="xr"></b></div>
      <div class="card"><small>Même droite d'action ?</small><b id="xd"></b></div></div>
    <div class="ctl">
      <div><label for="F">Intensité de F₂ <span id="Fo"></span></label><input id="F" type="range" min="0" max="6" step="0.5" value="3"></div>
      <div><label for="A">Direction de F₂ (angle avec l'horizontale) <span id="Ao"></span></label><input id="A" type="range" min="-60" max="60" step="10" value="20"></div>
      <div><label for="D">Point d'attache de F₂ (décalage vertical) <span id="Do"></span></label><input id="D" type="range" min="-2" max="2" step="0.5" value="0"></div></div>`,
    missions: [
      { id: 'equilibre', text: 'Trouve les réglages de F₂ pour que la plaque reste immobile.', ar: 'جد ضبط F₂ لتبقى الصفيحة ساكنة.' },
      { id: 'angle', text: 'Garde F₂ = 4 N et le point d’attache au centre, mais incline F₂.\nQue se passe-t-il ?', ar: 'احتفظ بـ F₂ = 4 N ونقطة التثبيت في المركز، لكن أمِل F₂.\nماذا يحدث؟' },
      { id: 'decale', text: 'Garde F₂ = 4 N et horizontale, mais décale le point d’attache vers le haut ou le bas.\nQue se passe-t-il ?', ar: 'احتفظ بـ F₂ = 4 N أفقية، لكن أزح نقطة التثبيت نحو الأعلى أو الأسفل.\nماذا يحدث؟' }
    ],
    required: ['equilibre', 'angle', 'decale'],
    note: "Calculé à chaque mouvement : somme des forces F₁ + F₂ (comme des flèches mises bout à bout) et effet de rotation de F₂ autour du centre de la plaque. La plaque n'est en équilibre que si les deux sont nuls. La flèche verte au centre montre la somme des forces, l'arc vert le sens dans lequel la plaque tournerait.",
    mount(root, api) {
      const $ = s => root.querySelector(s), nf = api.nf, K = 28; // 28 px pour 1 N et pour 1 cm
      const arrow = (x, y, dx, dy, col, label) => {
        const L = Math.hypot(dx, dy); if (L < 1) return '';
        const ux = dx / L, uy = dy / L, ex = x + dx, ey = y + dy;
        const h = `${ex},${ey} ${ex - 14 * ux + 7 * uy},${ey - 14 * uy - 7 * ux} ${ex - 14 * ux - 7 * uy},${ey - 14 * uy + 7 * ux}`;
        return `<line x1="${x}" y1="${y}" x2="${ex - 10 * ux}" y2="${ey - 10 * uy}" stroke="${col}" stroke-width="5"/><polygon points="${h}" fill="${col}"/>` +
          `<text x="${ex + 16 * ux}" y="${ey + 16 * uy + 6}" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="20" fill="${col}">${label}</text>`;
      };
      const show = () => {
        const F = +$('#F').value, a = +$('#A').value, d = +$('#D').value, t = a * Math.PI / 180;
        const f2x = F * Math.cos(t), f2y = F * Math.sin(t); // repère math : y vers le haut
        const rx = f2x - 4, ry = f2y, R = Math.hypot(rx, ry);
        const tau = 3 * f2y - d * f2x; // moment de F₂ autour du centre (F₁ passe par le centre)
        const eq = R < 0.01 && Math.abs(tau) < 0.01, same = Math.abs(Math.sin(t)) < 1e-9 && Math.abs(d) < 1e-9;
        // plaque déplacée et tournée un peu, dans le sens où elle partirait
        // tendance : flèche de la somme des forces depuis le centre, arc si la plaque tourne
        let tend = '';
        if (R >= 0.01) tend += `<g opacity=".85">${arrow(320, 150, rx * K * .9, -ry * K * .9, 'var(--glow-text)', '')}</g>`;
        if (Math.abs(tau) >= 0.01) { const ex = tau > 0 ? 354 : 286; // tau > 0 : sens inverse des aiguilles d'une montre
          tend += `<path d="M 320 116 A 34 34 0 1 ${tau > 0 ? 0 : 1} ${ex} 150" fill="none" stroke="var(--glow-text)" stroke-width="3"/>` +
            `<polygon points="${ex},138 ${ex - 7},152 ${ex + 7},152" fill="var(--glow-text)"/>`; }
        $('#tend').innerHTML = tend;
        const bx = 400, by = 150 - d * K;
        $('#lines').innerHTML = `<line x1="20" y1="150" x2="620" y2="150" stroke="var(--blue)" stroke-dasharray="6 6" opacity=".5"/>` +
          (F > 0 ? `<line x1="${bx - 300 * Math.cos(t)}" y1="${by + 300 * Math.sin(t)}" x2="${bx + 300 * Math.cos(t)}" y2="${by - 300 * Math.sin(t)}" stroke="var(--heat-text)" stroke-dasharray="6 6" opacity=".5"/>` : '');
        $('#arrows').innerHTML = arrow(240, 150, -4 * K, 0, 'var(--blue)', 'F₁') + arrow(bx, by, f2x * K, -f2y * K, 'var(--heat-text)', 'F₂') +
          `<circle cx="240" cy="150" r="5" fill="var(--ink)"/><circle cx="${bx}" cy="${by}" r="5" fill="var(--ink)"/>`;
        const v = $('#verdict');
        if (eq) { v.textContent = 'La plaque reste immobile : équilibre.'; v.setAttribute('fill', 'var(--glow-text)'); }
        else if (R >= 0.01) { v.textContent = 'La plaque se déplace' + (Math.abs(tau) >= 0.01 ? ' et tourne.' : '.'); v.setAttribute('fill', 'var(--ink)'); }
        else { v.textContent = 'La plaque tourne sur elle-même.'; v.setAttribute('fill', 'var(--ink)'); }
        $('#xf').textContent = nf(F, 1) + ' N'; $('#xr').textContent = nf(R, 1) + ' N';
        $('#xd').textContent = same ? 'oui' : 'non';
        $('#Fo').textContent = '= ' + nf(F, 1) + ' N'; $('#Ao').textContent = '= ' + a + '°'; $('#Do').textContent = '= ' + nf(d, 1) + ' cm';
        if (eq) api.done('equilibre');
        if (F === 4 && a !== 0 && d === 0) api.done('angle');
        if (F === 4 && a === 0 && d !== 0) api.done('decale');
      };
      ['#F', '#A', '#D'].forEach(s => $(s).addEventListener('input', show));
      show();
    }
  },

  rule: {
    audio: 'audio/pc-3ac-equilibre-deux-forces-regle.mp3',
    audioText: 'القاعدة هي: الجسم اللي خاضع لجوج قوات كيبقى فتوازن إلا تحققو تلت شروط. القوتين عندهم نفس خط التأثير، وفمنحيين متعاكسين، وعندهم نفس الشدة. يعني مجموع المتجهتين كيساوي صفر. نفس الشدة بوحدها ما كتكفيش: إلا كانو القوتين على جوج خطوط مختلفة، الجسم كيدور. وإلا ما كانتش نفس الشدة، الجسم كيتحرك جهة القوة الكبيرة.',
    blocks: [
      { formula: 'même droite d’action', text: "Les deux forces sont portées par la même droite. Sinon, même égales et opposées, elles font tourner le solide.", ar: 'للقوتين نفس خط التأثير، وإلا جعلتا الجسم يدور.' },
      { formula: 'sens opposés et F₁ = F₂', text: "Elles tirent en sens contraires, avec la même intensité. Pour la lampe : la tension du fil vaut 6 N, verticale, vers le haut.", ar: 'منحياهما متعاكسان ولهما نفس الشدة.' },
      { formula: 'F⃗₁ + F⃗₂ = 0⃗', text: "Les deux conditions se résument ainsi : la somme des deux vecteurs force est le vecteur nul.", ar: 'مجموع متجهتي القوتين هو المتجهة المنعدمة.' }
    ],
    seen: "la plaque ne reste immobile qu'avec F₂ = 4 N, horizontale, accrochée au centre. Avec F₂ = 4 N inclinée, la somme des forces n'est plus nulle : elle se déplace. Avec F₂ = 4 N horizontale mais décalée, la somme est nulle et pourtant elle tourne."
  },

  proof: {
    title: 'Pourquoi trois conditions et pas une seule ?',
    html: `<p>Une force peut faire deux choses à un solide : le <b>déplacer</b> et le <b>faire tourner</b>. Pour qu'il reste immobile, il faut annuler les deux effets.</p>
      <p>Pour ne pas le déplacer, les deux forces doivent se compenser exactement : mêmes intensités, sens opposés. Mises bout à bout, les deux flèches reviennent au point de départ : leur somme est nulle.</p>
      <p>Pour ne pas le faire tourner, elles doivent tirer sur la même droite. Pense à un volant tenu à deux mains : si chaque main pousse avec la même force mais en sens contraires, sur deux côtés différents, le volant tourne.</p>`,
    ar: 'للقوة أثران: تحريك الجسم وإدارته. لكي لا يتحرك يجب أن تتعادل القوتان شدة ومنحى، ولكي لا يدور يجب أن تكونا على نفس خط التأثير، كالمقود الذي يدور إذا دفعته يدان متعاكستان من جهتين مختلفتين.'
  },

  exercises: {
    levels: [
      { label: 'Niveau 1', make(R) { const P = R.int(3, 25);
        return { q: `Un carton de poids ${P} N est posé sur une table horizontale. Il est immobile.\nQuelle est l'intensité de la réaction R de la table sur le carton ?`, ar: `صندوق وزنه ${P} N موضوع على طاولة أفقية. وهو ساكن.\nما شدة تأثير الطاولة R على الصندوق؟`, unit: 'N', ans: P, digits: 0,
          traps: [[0, 'table_passive'], [2 * P, 'plus_fort']] }; } },
      { label: 'Niveau 2', make(R) { const m = R.pick([200, 300, 400, 500, 600, 800]);
        return { q: `Une lampe de masse ${m} g est suspendue à un fil. Elle est immobile. On prend g = 10 N/kg.\nQuelle est l'intensité de la tension du fil ?`, ar: `مصباح كتلته ${m} g معلق بخيط. وهو ساكن. نأخذ g = 10 N/kg.\nما شدة توتر الخيط؟`, unit: 'N', ans: m / 100, digits: 1,
          traps: [[m * 10, 'masse_g'], [m / 1000, 'poids_masse']] }; } },
      { label: 'Niveau 3', make(R) { const e = R.pick([2, 5, 10]), k = R.int(2, 6), P = e * k;
        return { q: `Un sac de poids ${P} N est suspendu à un crochet, immobile. On représente la force du crochet avec l'échelle : 1 cm pour ${e} N.\nQuelle est la longueur du vecteur qui représente cette force ?`, ar: `كيس وزنه ${P} N معلق بخطاف، وهو ساكن. نمثل قوة الخطاف بالسلم: 1 cm لكل ${e} N.\nما طول المتجهة التي تمثل هذه القوة؟`, unit: 'cm', ans: k, digits: 1,
          traps: [[P * e, 'echelle'], [P, 'echelle']] }; } }
    ]
  },

  check: [
    { q: "Un livre est posé sur une table, immobile. Quelles forces s'exercent sur lui ?", ar: 'كتاب موضوع فوق طاولة وساكن. ما القوى المطبقة عليه؟',
      options: [['son poids et la réaction de la table, égales et opposées', ''], ['seulement son poids : la table ne fait rien', 'table_passive'], ['aucune, puisqu’il ne bouge pas', 'aucune']] },
    { q: "Une plaque légère est tirée par deux fils de 5 N, de sens opposés, sur deux droites parallèles différentes.\nLa plaque :", ar: 'صفيحة خفيفة يسحبها خيطان بقوة 5 N في منحيين متعاكسين، على مستقيمين متوازيين مختلفين.\nالصفيحة:',
      options: [['tourne sur elle-même', ''], ['reste immobile, car les forces sont égales et opposées', 'decalage'], ['reste immobile, car elles ont la même intensité', 'intensite_seule']] },
    { q: "Une lampe de poids 6 N pend au bout d'un fil, immobile.\nLa tension du fil est :", ar: 'مصباح وزنه 6 N معلق بخيط وساكن.\nتوتر الخيط:',
      options: [['verticale, vers le haut, 6 N', ''], ['verticale, vers le bas, 6 N', 'meme_sens'], ['verticale, vers le haut, plus de 6 N', 'plus_fort']] }
  ]
};
/* LESSON:END */
