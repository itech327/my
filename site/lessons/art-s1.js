/* pc2ac · art for semester 1 lessons (see art.js for the conventions) */
(() => {
const PC = window.PC2AC, A = PC.art = PC.art || {};
/* deterministic pseudo-random, so every drawing is identical on every visit */
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
/* atoms: C dark, O red, H white, N blue, Cl green */
const R = { C: 15, O: 13, H: 8, N: 13, Cl: 15 };
const at = (x, y, k, r) => `<circle cx="${x}" cy="${y}" r="${r || R[k]}" class="scn-at${k}"/>`;
const bond = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="scn-bond"/>`;
/* water is bent: H–O–H about 104,5° */
const water = (x, y, s = 1, cls = '') => { const dx = 16 * s, dy = 12 * s;
  return `<g class="${cls}">${bond(x, y, x - dx, y + dy)}${bond(x, y, x + dx, y + dy)}${at(x - dx, y + dy, 'H', 8 * s)}${at(x + dx, y + dy, 'H', 8 * s)}${at(x, y, 'O', 13 * s)}</g>`; };
const arrow = (x1, x2, y) => `<path d="M${x1} ${y} H${x2 - 6}" class="scn-arrow"/><path d="M${x2 - 10} ${y - 7} L${x2} ${y} L${x2 - 10} ${y + 7}" class="scn-ln"/>`;
const plus = (x, y) => `<path d="M${x - 6} ${y} H${x + 6} M${x} ${y - 6} V${y + 6}" class="scn-ln" style="stroke-width:2.6"/>`;
const thermo = (x, y, h, lvl, cls) => `<rect x="${x - 4}" y="${y}" width="8" height="${h}" rx="4" class="scn-box"/><circle cx="${x}" cy="${y + h + 4}" r="7" class="${cls}"/><rect x="${x - 2}" y="${y + h - lvl}" width="4" height="${lvl + 2}" class="${cls} scn-tlvl"/>`;

/* 1 · l'air qui nous entoure */
seed = 11;
const airDots = [];
for (let i = 0; i < 46; i++) { const t = Math.pow(rnd(), 1.8); airDots.push([10 + rnd() * 340, 210 - t * 190]); }
A.air = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Le Toubkal enneigé au-dessus du village d’Imlil">
  <g class="scn-drift"><ellipse cx="70" cy="44" rx="34" ry="9" class="scn-cloud"/><ellipse cx="96" cy="38" rx="22" ry="9" class="scn-cloud"/><ellipse cx="290" cy="62" rx="30" ry="8" class="scn-cloud"/></g>
  <path d="M0 210 L70 136 L104 156 L182 46 L196 60 L206 50 L262 118 L296 98 L360 168 V220 H0 Z" class="scn-mnt"/>
  <path d="M164 72 L182 46 L196 60 L206 50 L222 70 L212 66 L204 74 L194 66 L184 76 L174 68 Z" class="scn-snow"/>
  <path d="M176 46 L184 36 L192 46 Z" class="scn-box"/>
  <path d="M184 34 c-4 -6 4 -10 0 -16" class="scn-steam"/>
  <g class="scn-wind"><path d="M214 30 h26 M224 40 h22 M206 20 h18" class="scn-ln"/></g>
  ${[[18, 192], [34, 188], [50, 194], [68, 190]].map(([x, y]) => `<rect x="${x}" y="${y}" width="14" height="12" class="scn-box"/><path d="M${x - 2} ${y} h18" class="scn-ln scn-w"/>`).join('')}
  <line x1="0" y1="210" x2="360" y2="210" class="scn-ln"/>
  <g class="scn-rev">
    ${airDots.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.4" class="scn-o scn-jig" style="animation-delay:${(i % 7) * .2}s"/>`).join('')}
    ${thermo(100, 150, 36, 28, 'scn-hot')}${thermo(236, 30, 36, 8, 'scn-cold')}
  </g>
</svg>`,
  rev: { fr: 'Plus on monte, moins il y a d’air au-dessus de nous : l’air est moins dense (points bleus) et, dans la troposphère, la température baisse d’environ 6,5 °C par kilomètre.', ar: 'كلما صعدنا قلّ الهواء فوقنا: الهواء أقل كثافة (النقط الزرقاء)، وفي التروبوسفير تنخفض درجة الحرارة بحوالي 6,5 °C لكل كيلومتر.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 150" role="img" aria-label="Cent particules d’air : 78 de diazote, 21 de dioxygène, 1 d’autres gaz">
  ${Array.from({ length: 100 }, (_, i) => { const x = 40 + (i % 20) * 14, y = 16 + Math.floor(i / 20) * 14, k = i < 78 ? 'scn-o' : i < 99 ? 'scn-atO' : 'scn-hot';
    return `<circle cx="${x}" cy="${y}" r="5.4" class="${k} scn-in1" style="animation-delay:${(i * .012).toFixed(3)}s"/>`; }).join('')}
  <circle cx="60" cy="112" r="6" class="scn-o"/><circle cx="160" cy="112" r="6" class="scn-atO"/><circle cx="262" cy="112" r="6" class="scn-hot"/>
  <text x="72" y="117" class="scn-lab">N₂ 78 %</text><text x="172" y="117" class="scn-lab">O₂ 21 %</text><text x="274" y="117" class="scn-lab">1 %</text>
</svg>`,
};

/* 2 · propriétés de l'air */
seed = 23;
const inBall = Array.from({ length: 14 }, () => { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 19; return [Math.cos(a) * r, Math.sin(a) * r]; });
A['proprietes-air'] = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Un ballon sur une balance, une pompe à côté">
  <line x1="0" y1="200" x2="360" y2="200" class="scn-ln"/>
  <path d="M150 200 L180 108 L210 200 Z" class="scn-box"/>
  <g class="scn-beam">
    <rect x="84" y="102" width="192" height="8" rx="4" class="scn-box"/>
    <path d="M110 110 L96 148 M110 110 L124 148 M250 110 L236 148 M250 110 L264 148" class="scn-ln"/>
    <path d="M84 148 H136 L130 156 H90 Z" class="scn-box"/><path d="M224 148 H276 L270 156 H230 Z" class="scn-box"/>
    <rect x="236" y="130" width="12" height="18" class="scn-wt"/><rect x="250" y="136" width="10" height="12" class="scn-wt"/>
    <g class="scn-ball"><ellipse cx="110" cy="138" rx="22" ry="10" class="scn-balli"/></g>
    <g class="scn-rev">${inBall.map(([x, y], i) => `<circle cx="${(110 + x * .9).toFixed(1)}" cy="${(124 + y * .9).toFixed(1)}" r="2.2" class="scn-o scn-jig" style="animation-delay:${i * .13}s"/>`).join('')}</g>
  </g>
  <circle cx="180" cy="106" r="5" class="scn-pot"/>
  <rect x="300" y="128" width="22" height="72" rx="4" class="scn-box"/>
  <g class="scn-pump"><path d="M311 128 V100 M296 100 H326" class="scn-ln scn-w" style="stroke-width:4"/></g>
  <path d="M311 196 C300 214 140 214 128 150" class="scn-hose"/>
</svg>`,
  rev: { fr: 'En regonflant, on fait entrer de l’air dans le ballon : l’air a une masse (environ 1,3 g par litre), la balance penche donc un peu du côté du ballon.', ar: 'عند النفخ يدخل الهواء إلى الكرة: للهواء كتلة (حوالي 1,3 g في اللتر)، فتميل الميزان قليلاً جهة الكرة.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Seringue bouchée : l’air se comprime quand on pousse le piston">
  <rect x="40" y="34" width="240" height="52" rx="6" class="scn-box"/>
  <path d="M40 46 H24 V74 H40" class="scn-box"/>
  <g class="scn-piston"><rect x="0" y="36" width="10" height="48" class="scn-wt" transform="translate(200 0)"/><path d="M210 60 H330 M330 40 V80" class="scn-ln scn-w" style="stroke-width:5"/></g>
  <g class="scn-gas">${Array.from({ length: 18 }, (_, i) => `<circle cx="${50 + (i % 6) * 26}" cy="${44 + Math.floor(i / 6) * 16}" r="4" class="scn-o"/>`).join('')}</g>
</svg>`,
};

/* 3 · molécules et atomes */
A.molecules = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Un pain de sucre qu’on casse en morceaux puis en grains">
  <line x1="0" y1="196" x2="360" y2="196" class="scn-ln"/>
  <path d="M60 196 L94 56 L128 196 Z" class="scn-sugar"/>
  <path d="M68 164 L120 164 L128 196 L60 196 Z" class="scn-paper"/>
  <g class="scn-hammer"><rect x="112" y="68" width="72" height="6" rx="3" class="scn-wood"/><rect x="98" y="56" width="16" height="30" rx="3" class="scn-wt"/></g>
  ${[[170, 186, 14], [196, 190, 10], [214, 188, 8], [236, 192, 6], [254, 192, 5]].map(([x, y, s]) => `<path d="M${x} ${y + 6} l${s} ${-s * 1.2} l${s} ${s * 1.2} Z" class="scn-sugar"/>`).join('')}
  ${Array.from({ length: 12 }, (_, i) => `<rect x="${272 + (i % 6) * 9}" y="${192 - Math.floor(i / 6) * 5}" width="3" height="3" class="scn-sugar"/>`).join('')}
  <g class="scn-rev">
    <circle cx="300" cy="96" r="52" class="scn-lens"/><path d="M300 148 L290 186" class="scn-ln scn-w" style="stroke-width:4"/>
    <g class="scn-jig">${[[278, 80], [314, 74], [296, 108], [328, 104], [272, 116]].map(([x, y]) => `<g>${bond(x, y, x + 10, y + 8)}${at(x, y, 'C', 7)}${at(x + 10, y + 8, 'O', 6)}${at(x - 7, y + 5, 'H', 4)}</g>`).join('')}</g>
  </g>
</svg>`,
  rev: { fr: 'On peut couper le sucre en grains de plus en plus fins, mais il reste du sucre. À la fin, on arrive aux molécules : de toutes petites particules, invisibles même au microscope ordinaire.', ar: 'يمكن تقسيم السكر إلى حبيبات أدق فأدق، لكنه يبقى سكراً. وفي النهاية نصل إلى الجزيئات: دقائق صغيرة جداً لا تُرى حتى بالمجهر العادي.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Trois molécules d’eau donnent six atomes d’hydrogène et trois atomes d’oxygène">
  ${[40, 90, 140].map(x => water(x, 52, 1)).join('')}
  ${arrow(176, 212, 60)}
  <g class="scn-split">${[240, 280, 320].map(x => `<g>${at(x, 44, 'O')}${at(x - 12, 82, 'H')}${at(x + 12, 82, 'H')}</g>`).join('')}</g>
</svg>`,
};

/* 5 · la réaction chimique */
A.reaction = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Du pain grillé, une grille de balcon qui rouille, de l’eau qui bout">
  <path d="M120 16 V204 M240 16 V204" class="scn-ln" style="opacity:.4"/>
  <line x1="12" y1="176" x2="108" y2="176" class="scn-ln"/>
  <rect x="22" y="152" width="76" height="24" rx="3" class="scn-box"/>${[30, 44, 58, 72, 86].map(x => `<line x1="${x}" y1="152" x2="${x}" y2="146" class="scn-ln scn-w"/>`).join('')}
  <path d="M30 146 C26 110 34 92 60 92 C86 92 94 110 90 146 Z" class="scn-bread"/>
  <path d="M40 140 C38 116 44 104 60 104 C76 104 82 116 80 140 Z" class="scn-crumb"/>
  ${[150, 176, 202, 228].map(x => `<line x1="${x - 10}" y1="40" x2="${x - 10}" y2="176" class="scn-bar"/>`).join('')}
  <path d="M126 40 H234 M126 176 H234" class="scn-bar"/>
  ${[[140, 70, 0], [166, 120, 1.2], [192, 90, .6], [218, 150, 1.8], [140, 160, 2.4], [192, 58, 3]].map(([x, y, d]) => `<circle cx="${x}" cy="${y}" r="6" class="scn-rust" style="animation-delay:${d}s"/>`).join('')}
  <line x1="252" y1="176" x2="348" y2="176" class="scn-ln"/>
  <path d="M276 176 C266 168 266 130 282 118 L318 118 C334 130 334 168 324 176 Z" class="scn-pot"/>
  <path d="M286 118 C286 108 314 108 314 118" class="scn-pot"/><path d="M326 140 C340 134 342 122 346 112" class="scn-spout" style="stroke-width:5"/>
  ${[0, 1, 2].map(i => `<path d="M${344 - i * 6} 104 c-6 -8 6 -14 0 -22 c-6 -8 6 -12 0 -20" class="scn-steam" style="animation-delay:${i * .9}s"/>`).join('')}
  <g class="scn-rev">
    <g transform="translate(60 30)"><path d="M0 -14 L12 -7 V7 L0 14 L-12 7 V-7 Z" class="scn-new"/></g>
    <g transform="translate(180 24)"><path d="M0 -14 L12 -7 V7 L0 14 L-12 7 V-7 Z" class="scn-new"/></g>
    <g transform="translate(300 40)"><path d="M-11 -2 A12 12 0 1 1 -4 10" class="scn-cyc"/><path d="M-15 -8 L-11 -2 L-5 -6" class="scn-cyc"/></g>
  </g>
</svg>`,
  rev: { fr: 'Pain grillé et rouille : de nouvelles substances apparaissent (hexagones) ; ce sont des réactions chimiques. L’eau qui bout reste de l’eau, en vapeur : c’est un changement d’état physique.', ar: 'الخبز المحمّص والصدأ: تظهر مواد جديدة (السداسيات)، إنها تفاعلات كيميائية. أما الماء الذي يغلي فيبقى ماءً على شكل بخار: إنه تحول فيزيائي.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Dihydrogène et dichlore donnent deux molécules de chlorure d’hydrogène : les atomes se réarrangent">
  <g>${bond(34, 60, 54, 60)}${at(34, 60, 'H')}${at(54, 60, 'H')}</g>${plus(78, 60)}
  <g>${bond(104, 60, 132, 60)}${at(104, 60, 'Cl')}${at(132, 60, 'Cl')}</g>
  ${arrow(160, 202, 60)}
  <g class="scn-out">${bond(232, 44, 256, 44)}${at(232, 44, 'H')}${at(256, 44, 'Cl')}${bond(292, 78, 316, 78)}${at(292, 78, 'H')}${at(316, 78, 'Cl')}</g>
</svg>`,
};

/* 6 · lois de la réaction (conservation de la masse) */
A.lois = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Le four d’un hammam : une bûche brûle et laisse des cendres">
  <rect x="60" y="70" width="200" height="134" class="scn-brick"/>
  ${Array.from({ length: 5 }, (_, r) => `<path d="M60 ${92 + r * 22} H260" class="scn-ln" style="opacity:.35"/>`).join('')}
  <path d="M100 204 V140 A60 60 0 0 1 220 140 V204 Z" class="scn-dark"/>
  <rect x="226" y="30" width="26" height="40" class="scn-brick"/>
  ${[0, 1, 2].map(i => `<circle cx="239" cy="24" r="${9 + i * 2}" class="scn-smoke" style="animation-delay:${i * 1.1}s"/>`).join('')}
  <g class="scn-log"><rect x="122" y="178" width="76" height="20" rx="10" class="scn-wood"/><circle cx="198" cy="188" r="10" class="scn-woodend"/></g>
  <g class="scn-flk"><path d="M128 180 C120 160 136 150 132 130 C146 142 150 160 146 180 Z" class="scn-fy"/><path d="M146 180 C140 156 158 140 156 116 C172 136 174 160 168 180 Z" class="scn-fy"/><path d="M168 180 C166 162 178 154 178 140 C188 154 188 168 184 180 Z" class="scn-fy"/></g>
  <path d="M140 204 C146 192 174 192 180 204 Z" class="scn-ash"/>
  <line x1="0" y1="204" x2="360" y2="204" class="scn-ln"/>
  <g class="scn-rev">${[0, 1, 2, 3].map(i => `<g class="scn-up" style="animation-delay:${i * .7}s">${i % 2 ? water(239, 22, .45) : `${bond(231, 22, 247, 22)}${at(231, 22, 'O', 6)}${at(247, 22, 'O', 6)}${at(239, 22, 'C', 7)}`}</g>`).join('')}</g>
</svg>`,
  rev: { fr: 'La matière ne disparaît pas : le bois réagit avec le dioxygène de l’air et devient surtout des gaz, dioxyde de carbone et vapeur d’eau, qui partent par la cheminée. Les cendres ne sont qu’une petite partie des produits.', ar: 'المادة لا تختفي: يتفاعل الخشب مع ثنائي أكسجين الهواء ويتحول أساساً إلى غازات، ثنائي أكسيد الكربون وبخار الماء، تخرج من المدخنة. والرماد جزء صغير فقط من النواتج.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Deux molécules de dihydrogène et une de dioxygène donnent deux molécules d’eau : quatre H et deux O de chaque côté">
  <g>${bond(24, 42, 44, 42)}${at(24, 42, 'H')}${at(44, 42, 'H')}${bond(24, 80, 44, 80)}${at(24, 80, 'H')}${at(44, 80, 'H')}</g>${plus(70, 60)}
  <g>${bond(96, 60, 122, 60)}${at(96, 60, 'O')}${at(122, 60, 'O')}</g>
  ${arrow(150, 196, 60)}
  <g class="scn-out">${water(240, 48)}${water(306, 48)}</g>
</svg>`,
};

/* 7 · matières naturelles et synthétiques */
const pipe = 'M74 150 C110 150 120 170 150 170 H190 C214 170 214 150 236 150 H262 C280 150 284 120 300 104';
A.matieres = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Un puits de pétrole et un sac en plastique au souk">
  <line x1="0" y1="190" x2="360" y2="190" class="scn-ln"/>
  <path d="M22 190 L46 120 L70 190" class="scn-ln scn-w" style="stroke-width:3"/>
  <g class="scn-nod"><path d="M8 120 H86" class="scn-ln scn-w" style="stroke-width:6"/><path d="M8 112 C2 120 2 130 8 136" class="scn-ln scn-w" style="stroke-width:5"/></g>
  <path d="M10 190 V204 M10 204 H60" class="scn-ln" style="opacity:.5"/>
  <rect x="150" y="120" width="34" height="70" class="scn-box"/>${[134, 148, 162, 176].map(y => `<path d="M150 ${y} H184" class="scn-ln"/>`).join('')}
  <rect x="200" y="150" width="56" height="40" class="scn-box"/><path d="M212 150 V128 H222 V150 M232 150 V136 H242 V150" class="scn-box"/>
  <path d="M276 60 L360 60 L360 76 L276 76 Z" class="scn-awn"/>${[284, 300, 316, 332, 348].map(x => `<rect x="${x}" y="60" width="8" height="16" class="scn-awn2"/>`).join('')}
  <path d="M282 76 V190 M354 76 V190" class="scn-ln scn-w"/>
  <g class="scn-sway"><path d="M300 92 C300 84 310 84 310 92 M318 92 C318 84 328 84 328 92" class="scn-ln scn-w"/>
    <path d="M294 92 H334 L330 140 H298 Z" class="scn-bag"/></g>
  <g class="scn-rev"><path d="${pipe}" class="scn-pipe" style="stroke-width:4;opacity:.6"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle r="4.5" class="scn-hot scn-flow" style="offset-path:path('${pipe}');animation-delay:${i * .7}s"/>`).join('')}</g>
</svg>`,
  rev: { fr: 'Le pétrole est naturel, mais le plastique ne l’est pas : on distille le pétrole (colonne), puis une usine transforme une fraction par des réactions chimiques. Le sac est une matière synthétique.', ar: 'البترول طبيعي، لكن البلاستيك ليس كذلك: يُقطّر البترول (العمود)، ثم يحوّل مصنع أحد أجزائه بتفاعلات كيميائية. فالكيس مادة اصطناعية.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 150" role="img" aria-label="Colonne de distillation : les fractions légères montent en haut, les lourdes restent en bas">
  <rect x="150" y="10" width="60" height="130" rx="8" class="scn-box"/>
  ${[36, 62, 88, 114].map(y => `<path d="M150 ${y} H210" class="scn-ln"/>`).join('')}
  ${[[23, 'scn-fr1'], [49, 'scn-fr2'], [75, 'scn-fr3'], [101, 'scn-fr4'], [127, 'scn-fr5']].map(([y, c]) => `<path d="M210 ${y} H250" class="${c}" style="stroke-width:7;stroke-linecap:round;fill:none"/>`).join('')}
  ${Array.from({ length: 6 }, (_, i) => `<circle cx="${164 + (i % 3) * 16}" cy="130" r="3.5" class="scn-o scn-bub" style="animation-delay:${i * .5}s"/>`).join('')}
  <path d="M100 126 C120 126 130 126 150 126" class="scn-pipe" style="stroke-width:5"/>
  <g class="scn-flk"><path d="M168 150 c-4 -6 2 -10 0 -14 c6 4 8 10 4 14 Z M182 150 c-4 -6 2 -10 0 -14 c6 4 8 10 4 14 Z" class="scn-fy"/></g>
</svg>`,
};

/* 8 · pollution de l'air */
seed = 41;
const fumes = Array.from({ length: 34 }, () => [20 + rnd() * 320, 34 + rnd() * 70]);
A.pollution = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Une ville sans vent : les fumées restent au-dessus des toits">
  <rect x="0" y="0" width="360" height="120" class="scn-haze"/>
  ${[[10, 120, 40], [54, 100, 30], [88, 132, 36], [130, 90, 28], [166, 112, 44], [216, 96, 30], [252, 126, 40], [298, 104, 52]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" class="scn-box"/>`).join('')}
  <rect x="140" y="58" width="12" height="32" class="scn-box"/><rect x="230" y="64" width="12" height="32" class="scn-box"/>
  ${[146, 236].map((x, k) => [0, 1, 2].map(i => `<circle cx="${x}" cy="52" r="${8 + i * 2}" class="scn-smoke" style="animation-delay:${k * .5 + i * 1.1}s"/>`).join('')).join('')}
  <line x1="0" y1="200" x2="360" y2="200" class="scn-ln"/>
  <g class="scn-car"><rect x="0" y="184" width="34" height="12" rx="4" class="scn-wt"/><circle cx="8" cy="198" r="4" class="scn-hole"/><circle cx="26" cy="198" r="4" class="scn-hole"/></g>
  <g class="scn-rev">
    <path d="M0 26 C90 20 270 20 360 26" class="scn-inv"/>
    ${fumes.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" class="scn-c scn-jig" style="animation-delay:${(i % 6) * .25}s"/>`).join('')}
  </g>
</svg>`,
  rev: { fr: 'Sans vent, et parfois sous une couche d’air plus chaud qui fait couvercle, les fumées ne se dispersent pas : la même masse de polluants reste dans un petit volume d’air, la concentration augmente.', ar: 'بلا رياح، وأحياناً تحت طبقة هواء أدفأ تعمل كغطاء، لا تتشتت الأدخنة: تبقى نفس الكتلة من الملوثات في حجم صغير من الهواء، فيرتفع التركيز.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 130" role="img" aria-label="Même masse de polluant dans un petit volume (forte concentration) et dans un grand volume (faible concentration)">
  <rect x="30" y="50" width="80" height="60" class="scn-box"/>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${42 + (i % 4) * 18}" cy="${62 + Math.floor(i / 4) * 18}" r="4" class="scn-c scn-jig" style="animation-delay:${i * .1}s"/>`).join('')}
  <rect x="170" y="10" width="160" height="100" class="scn-box"/>
  ${Array.from({ length: 12 }, (_, i) => `<circle cx="${190 + (i % 4) * 40}" cy="${28 + Math.floor(i / 4) * 32}" r="4" class="scn-c scn-jig" style="animation-delay:${i * .1}s"/>`).join('')}
</svg>`,
};
})();
