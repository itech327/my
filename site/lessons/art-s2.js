/* pc2ac · art for semester 2 lessons (see art.js for the conventions) */
(() => {
const PC = window.PC2AC, A = PC.art = PC.art || {};
let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const arrow = (x1, x2, y) => `<path d="M${x1} ${y} H${x2 - 6}" class="scn-arrow"/><path d="M${x2 - 10} ${y - 7} L${x2} ${y} L${x2 - 10} ${y + 7}" class="scn-ln"/>`;
const ray = (d, cls = 'scn-ray', delay = 0) => `<path d="${d}" class="${cls}" style="animation-delay:${delay}s"/>`;
const eye = (x, y, flip) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}"><path d="M-14 0 C-6 -10 6 -10 14 0 C6 10 -6 10 -14 0 Z" class="scn-pot"/><circle cx="4" cy="0" r="4.5" class="scn-hole"/></g>`;
const stars = n => { seed = 3; return Array.from({ length: n }, (_, i) => `<circle cx="${(rnd() * 360).toFixed(1)}" cy="${(rnd() * 90).toFixed(1)}" r="${(0.8 + rnd()).toFixed(1)}" class="scn-star" style="animation-delay:${(i % 5) * .6}s"/>`).join(''); };

/* 9 · sources et récepteurs de lumière */
A.sources = {
  hook: `<svg class="scn scn-night" viewBox="0 0 360 220" role="img" aria-label="La pleine Lune au-dessus des toits de la médina">
  <rect width="360" height="220" class="scn-nsky"/>${stars(26)}
  <circle cx="290" cy="50" r="26" class="scn-moon"/><circle cx="282" cy="44" r="5" class="scn-crater"/><circle cx="298" cy="58" r="3.5" class="scn-crater"/>
  <g class="scn-roofs">
    <path d="M0 220 V150 H40 V130 H86 V160 H120 V140 H150 V220 Z" class="scn-wall"/>
    <path d="M150 220 V70 H176 V220 Z" class="scn-wall"/><path d="M146 70 H180 V62 H146 Z M156 62 V48 H170 V62 M163 48 V38" class="scn-wall"/><circle cx="163" cy="36" r="3" class="scn-wall"/>
    <path d="M176 220 V146 H230 V126 H262 V160 H310 V138 H360 V220 Z" class="scn-wall"/>
    ${[[20, 170], [64, 150], [100, 176], [196, 166], [244, 146], [330, 158]].map(([x, y]) => `<path d="M${x} ${y + 14} V${y + 6} a5 5 0 0 1 10 0 V${y + 14} Z" class="scn-win"/>`).join('')}
  </g>
  <path d="M120 220 L150 196 H176 L200 220 Z" class="scn-alley"/>
  <g class="scn-rev">
    <g transform="translate(14 14)"><rect width="128" height="44" rx="8" class="scn-inset"/>
      <circle cx="20" cy="22" r="11" class="scn-sun"/><circle cx="72" cy="22" r="8" class="scn-earth"/><circle cx="112" cy="22" r="5" class="scn-moon"/>
      ${ray('M31 18 C60 8 90 10 106 20', 'scn-ray scn-rayy')}</g>
    ${ray('M276 72 L190 200', 'scn-ray scn-rayy', .6)}${ray('M180 204 L236 214', 'scn-ray scn-rayy', 1.2)}
  </g>
</svg>`,
  rev: { fr: 'Le Soleil éclaire la Lune (petit schéma : Soleil, Terre, Lune presque alignés à la pleine Lune). La Lune diffuse une partie de cette lumière vers la médina : c’est une source secondaire.', ar: 'تضيء الشمس القمر (الرسم الصغير: الشمس والأرض والقمر شبه مصطفة عند البدر). وينشر القمر جزءاً من هذا الضوء نحو المدينة: إنه منبع ثانوي.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="La lumière va de la source à l’objet, puis de l’objet à l’œil">
  <circle cx="44" cy="48" r="16" class="scn-sun"/><path d="M38 66 H50 V80 H38 Z" class="scn-box"/>
  <rect x="160" y="40" width="40" height="40" rx="4" class="scn-obj"/>${eye(318, 60, true)}
  ${ray('M62 52 L158 58')}${ray('M202 62 L302 60', 'scn-ray', .8)}
  <circle r="5" class="scn-photon" style="offset-path:path('M62 52 L158 58 L202 62 L302 60')"/>
</svg>`,
};

/* 10 · la lumière et les couleurs */
A.couleurs = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Une boutique éclairée en lumière rouge : un caftan paraît presque noir">
  <rect width="360" height="220" class="scn-shop"/>
  <path d="M180 0 V30" class="scn-ln scn-w"/><g class="scn-swing"><path d="M164 30 H196 L188 46 H172 Z" class="scn-wt"/><circle cx="180" cy="50" r="8" class="scn-redl"/></g>
  <ellipse cx="180" cy="120" rx="150" ry="100" class="scn-redglow"/>
  <path d="M146 66 C146 56 162 54 162 62 M180 60 V68 M150 70 H210" class="scn-ln scn-w"/>
  <path d="M152 70 L208 70 L222 96 L212 100 L208 88 L214 200 L146 200 L152 88 L148 100 L138 96 Z" class="scn-kaftan"/>
  <path d="M180 70 V200" class="scn-trim"/>${[96, 120, 144, 168].map(y => `<circle cx="180" cy="${y}" r="2.5" class="scn-trim2"/>`).join('')}
  <rect x="268" y="40" width="70" height="90" rx="4" class="scn-box"/><rect x="274" y="46" width="58" height="78" class="scn-day"/>
  <line x1="0" y1="200" x2="360" y2="200" class="scn-ln"/>
  <g class="scn-rev">
    ${[150, 180, 210].map((x, i) => ray(`M180 58 L${x} 130`, 'scn-ray scn-rayr', i * .3)).join('')}
    <g transform="translate(276 52)"><rect x="18" y="30" width="22" height="34" rx="3" class="scn-kgreen"/>${ray('M2 2 L22 32', 'scn-ray scn-rayw')}${ray('M36 32 L54 6', 'scn-ray scn-rayg', .6)}</g>
  </g>
</svg>`,
  rev: { fr: 'Le tissu vert ne diffuse que le vert. La lumière rouge n’en contient pas : elle est absorbée, rien ne revient vers l’œil, le caftan paraît noir. Au soleil (fenêtre), la lumière blanche contient du vert, qu’il renvoie.', ar: 'القماش الأخضر لا ينشر إلا الأخضر. والضوء الأحمر لا يحتوي عليه: فيُمتص ولا يعود شيء إلى العين، فيبدو القفطان أسود. وتحت الشمس (النافذة) يحتوي الضوء الأبيض على الأخضر فيرسله القماش.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 150" role="img" aria-label="Synthèse additive : rouge, vert et bleu superposés donnent du blanc">
  <rect x="80" y="4" width="200" height="142" rx="12" class="scn-black"/>
  <g class="scn-add"><circle cx="160" cy="62" r="40" class="scn-cR scn-mvR"/><circle cx="200" cy="62" r="40" class="scn-cG scn-mvG"/><circle cx="180" cy="96" r="40" class="scn-cB scn-mvB"/></g>
</svg>`,
};

/* 11 · propagation de la lumière */
A.propagation = {
  hook: `<svg class="scn scn-night" viewBox="0 0 360 220" role="img" aria-label="Un orage sur l’Atlas : l’éclair, puis le tonnerre">
  <rect width="360" height="220" class="scn-storm"/>
  <rect width="360" height="220" class="scn-flash"/>
  <g class="scn-drift"><ellipse cx="96" cy="40" rx="70" ry="22" class="scn-scloud"/><ellipse cx="150" cy="30" rx="50" ry="20" class="scn-scloud"/></g>
  <path d="M110 54 L96 92 L112 92 L94 140 L132 86 L114 86 L128 54 Z" class="scn-bolt"/>
  <path d="M0 196 L60 140 L100 160 L150 120 L210 170 L250 150 L300 176 L360 160 V220 H0 Z" class="scn-mntd"/>
  <path d="M296 200 V176 H336 V200 Z M292 176 L316 160 L340 176 Z" class="scn-house"/><rect x="304" y="184" width="8" height="8" class="scn-win"/>
  ${[0, 1, 2].map(i => `<circle cx="112" cy="140" r="20" class="scn-sound" style="animation-delay:${i * .25}s"/>`).join('')}
  <g class="scn-rev">
    <circle r="5" class="scn-photon scn-fast" style="offset-path:path('M112 140 L310 186')"/>
    <circle r="5" class="scn-snd scn-slow" style="offset-path:path('M112 140 L310 186')"/>
  </g>
</svg>`,
  rev: { fr: 'La lumière (point jaune) va à environ 300 000 km/s : elle arrive presque instantanément. Le son (point gris) ne va qu’à environ 340 m/s : il met environ 3 s pour parcourir 1 km.', ar: 'الضوء (النقطة الصفراء) ينتشر بحوالي 300000 km/s: يصل تقريباً في الحين. أما الصوت (النقطة الرمادية) فلا تتجاوز سرعته حوالي 340 m/s: يستغرق حوالي 3 s لقطع 1 km.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="La lumière passe par les trois trous alignés : elle se propage en ligne droite">
  <circle cx="30" cy="60" r="12" class="scn-sun"/>
  ${[110, 190, 270].map(x => `<path d="M${x} 10 V54 M${x} 66 V110" class="scn-card"/>`).join('')}
  ${ray('M44 60 H326')}${eye(334, 60, true)}
  <circle r="5" class="scn-photon" style="offset-path:path('M44 60 H322')"/>
</svg>`,
};

/* 12 · applications (ombres, chambre noire, éclipses) */
A.applications = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Un poteau au soleil : son ombre change de longueur au fil de la journée">
  <path d="M20 170 A160 140 0 0 1 340 170" class="scn-ln" style="stroke-dasharray:3 6;opacity:.5"/>
  <circle cx="180" cy="40" r="14" class="scn-sun scn-sunpath"/>
  <path d="M40 180 C34 140 50 116 46 96 M46 96 C30 92 22 100 16 110 M46 96 C60 88 72 92 80 102 M46 96 C40 84 44 74 52 68" class="scn-palm"/>
  <rect x="300" y="120" width="40" height="60" class="scn-box"/><path d="M296 120 H344" class="scn-ln scn-w"/>
  <line x1="0" y1="180" x2="360" y2="180" class="scn-ln"/>
  <rect x="180" y="177" width="1" height="6" class="scn-shadow scn-shadowmove"/>
  <rect x="176" y="120" width="8" height="60" rx="2" class="scn-wt"/>
  <g class="scn-rev"><path d="M300 70 L180 120 L36 180" class="scn-ray scn-rayy" style="animation:none;stroke-dasharray:6 5"/><rect x="36" y="177" width="144" height="6" class="scn-shadow"/><circle cx="300" cy="70" r="14" class="scn-sun"/></g>
</svg>`,
  rev: { fr: 'La lumière va en ligne droite : le rayon qui frôle le haut du poteau fixe le bout de l’ombre. Soleil bas (le soir) : rayon rasant, ombre longue. Soleil haut (à midi) : ombre courte.', ar: 'ينتشر الضوء في خط مستقيم: الشعاع الذي يمر بقمة العمود يحدد طرف الظل. شمس منخفضة (المساء): شعاع مائل، ظل طويل. شمس مرتفعة (الزوال): ظل قصير.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 130" role="img" aria-label="Chambre noire : les rayons se croisent au trou, l’image est renversée">
  <rect x="170" y="20" width="160" height="90" class="scn-box"/><path d="M170 20 V58 M170 72 V110" class="scn-card"/>
  <rect x="48" y="66" width="12" height="40" class="scn-wt"/><g class="scn-flk"><path d="M54 66 C46 56 54 48 54 38 C62 48 62 58 54 66 Z" class="scn-fy"/></g>
  <rect x="318" y="34" width="10" height="34" class="scn-wt" style="opacity:.8"/><g class="scn-flk"><path d="M323 68 C315 76 323 84 323 92 C331 84 331 76 323 68 Z" class="scn-fy" style="opacity:.75"/></g>
  ${ray('M54 40 L170 65 L320 94')}${ray('M54 106 L170 65 L320 36', 'scn-ray', .5)}
</svg>`,
};

/* 13 · les lentilles minces */
const grid = (x0, y0, w, h, s, cls) => { let o = ''; for (let y = y0; y < y0 + h; y += s) for (let x = x0; x < x0 + w; x += s) o += `<rect x="${x}" y="${y}" width="${s * .8}" height="${s * .8}" class="${cls[((x / s | 0) + (y / s | 0)) % cls.length]}"/>`; return o; };
A.lentilles = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Une goutte d’eau sur l’écran d’un téléphone agrandit les pixels">
  <defs><clipPath id="scn-le-scr"><rect x="112" y="26" width="136" height="180" rx="6"/></clipPath><clipPath id="scn-le-drop"><circle cx="180" cy="118" r="28"/></clipPath></defs>
  <rect x="104" y="14" width="152" height="204" rx="20" class="scn-phone"/>
  <g clip-path="url(#scn-le-scr)">${grid(112, 26, 136, 180, 6, ['scn-px1', 'scn-px2', 'scn-px3'])}</g>
  <g class="scn-dropin">
    <g clip-path="url(#scn-le-drop)"><rect x="150" y="88" width="60" height="60" class="scn-black"/><g transform="translate(180 118) scale(2.2) translate(-180 -118)">${grid(150, 88, 60, 60, 6, ['scn-px1', 'scn-px2', 'scn-px3'])}</g></g>
    <circle cx="180" cy="118" r="28" class="scn-drop"/><path d="M164 104 C170 96 180 94 186 96" class="scn-glint"/>
  </g>
  <g class="scn-rev"><g transform="translate(266 54)"><rect width="88" height="112" rx="8" class="scn-inset"/>
    <path d="M14 84 C30 62 58 62 74 84 Z" class="scn-dropside"/><path d="M8 84 H80" class="scn-ln scn-w"/>
    ${ray('M30 100 L32 84 L44 34', 'scn-ray scn-rayy')}${ray('M58 100 L56 84 L44 34', 'scn-ray scn-rayy', .4)}</g></g>
</svg>`,
  rev: { fr: 'La goutte est bombée, plus épaisse au centre qu’au bord : c’est une petite lentille convergente. Les pixels sont plus près d’elle que son foyer : elle donne une image droite et agrandie, comme une loupe.', ar: 'القطرة محدّبة، أسمك في الوسط منها في الحافة: إنها عدسة مجمّعة صغيرة. والبكسلات أقرب إليها من بؤرتها: فتعطي صورة مستقيمة ومكبرة، مثل المكبرة.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 140" role="img" aria-label="Lentille convergente : les rayons parallèles à l’axe convergent au foyer F">
  <path d="M20 70 H340" class="scn-ln" style="stroke-dasharray:4 6"/>
  <path d="M180 14 C196 40 196 100 180 126 C164 100 164 40 180 14 Z" class="scn-glass"/>
  ${[34, 52, 88, 106].map((y, i) => ray(`M24 ${y} H180 L270 70 L330 ${70 + (70 - y) * 60 / 90}`, 'scn-ray scn-rayy', i * .2)).join('')}
  <circle cx="270" cy="70" r="5" class="scn-focus"/><text x="270" y="96" class="scn-lab" style="text-anchor:middle">F</text>
</svg>`,
};

/* 14 · courant alternatif */
const sine = (x0, y0, w, a, per) => { let d = `M${x0} ${y0}`; for (let x = 0; x <= w; x += 2) d += ` L${x0 + x} ${(y0 - a * Math.sin(x / per * 2 * Math.PI)).toFixed(1)}`; return d; };
A.alternatif = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Une prise murale et une pile">
  <rect x="40" y="40" width="110" height="110" rx="16" class="scn-box"/><circle cx="95" cy="95" r="36" class="scn-pot"/>
  <circle cx="81" cy="95" r="6" class="scn-hole"/><circle cx="109" cy="95" r="6" class="scn-hole"/><path d="M95 62 V70" class="scn-ln scn-w"/>
  <g transform="translate(220 64)"><rect width="40" height="90" rx="6" class="scn-batt"/><rect x="12" y="-8" width="16" height="10" rx="2" class="scn-wt"/><rect y="62" width="40" height="28" rx="6" class="scn-wt"/></g>
  <path d="M0 200 H360" class="scn-ln"/>
  <g class="scn-spark"><path d="M162 50 l6 -10 M168 58 l11 -3 M160 40 l0 -12" class="scn-ln" style="stroke:var(--rx)"/></g>
  <g class="scn-rev">
    <defs><clipPath id="scn-ac-s1"><rect x="30" y="160" width="130" height="50" rx="6"/></clipPath><clipPath id="scn-ac-s2"><rect x="190" y="160" width="100" height="50" rx="6"/></clipPath></defs>
    <rect x="30" y="160" width="130" height="50" rx="6" class="scn-scope"/><path d="M30 185 H160" class="scn-grid"/>
    <g clip-path="url(#scn-ac-s1)"><path d="${sine(30, 185, 260, 18, 52)}" class="scn-trace scn-scroll"/></g>
    <rect x="190" y="160" width="100" height="50" rx="6" class="scn-scope"/><path d="M190 185 H290" class="scn-grid"/>
    <path d="M190 172 H290" class="scn-trace"/>
  </g>
</svg>`,
  rev: { fr: 'La prise donne une tension alternative : elle change de signe, 50 fois par seconde elle refait le même motif (50 Hz). La pile donne une tension continue : toujours la même valeur, le même signe.', ar: 'المأخذ يعطي توتراً متناوباً: يتغير إشارته ويعيد نفس الشكل 50 مرة في الثانية (50 Hz). والعمود يعطي توتراً مستمراً: دائماً نفس القيمة ونفس الإشارة.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 150" role="img" aria-label="Tension sinusoïdale : période T et tension maximale Umax">
  <path d="M20 75 H340" class="scn-ln"/><path d="M24 10 V140" class="scn-ln"/>
  <path d="${sine(24, 75, 312, 52, 156)}" class="scn-trace" style="stroke-width:3"/>
  <path d="M24 23 H340" class="scn-ln" style="stroke-dasharray:4 5"/><text x="300" y="18" class="scn-lab">Umax</text>
  <path d="M24 132 H180 M24 126 V138 M180 126 V138" class="scn-ln scn-w"/><text x="96" y="128" class="scn-lab">T</text>
  <circle r="6" class="scn-photon" style="offset-path:path('${sine(24, 75, 312, 52, 156)}')"/>
</svg>`,
};

/* 15 · installation électrique domestique */
A.installation = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Un tournevis testeur dans une prise : il s’allume dans un seul trou">
  <rect x="0" y="0" width="360" height="220" class="scn-tilewall"/>
  <g class="scn-rev"><path d="M150 112 V220 M210 112 V220" class="scn-cut"/>
    <path d="M168 120 C168 160 160 190 160 220" class="scn-wP"/><path d="M192 120 C192 160 200 190 200 220" class="scn-wN"/><path d="M180 88 C180 70 186 50 186 0" class="scn-wT"/><path d="M180 88 C180 70 186 50 186 0" class="scn-wT2"/></g>
  <rect x="120" y="60" width="120" height="120" rx="18" class="scn-box"/><circle cx="180" cy="120" r="40" class="scn-pot"/>
  <circle cx="166" cy="120" r="6.5" class="scn-hole"/><circle cx="194" cy="120" r="6.5" class="scn-hole"/><path d="M180 84 V92" class="scn-ln scn-w" style="stroke-width:4"/>
  <g class="scn-tester">
    <path d="M0 0 L66 -66" class="scn-tshaft"/><path d="M48 -48 L104 -104" class="scn-thandle"/>
    <circle cx="66" cy="-66" r="7" class="scn-tlamp"/>
  </g>
</svg>`,
  rev: { fr: 'Derrière la prise : la phase (marron) à environ 220 V, le neutre (bleu) presque à 0 V, la terre (vert et jaune) reliée au sol. Le testeur ne s’allume que sur la phase.', ar: 'خلف المأخذ: الطور (بني) بحوالي 220 V، والمحايد (أزرق) تقريباً في 0 V، والأرض (أخضر وأصفر) متصلة بالتربة. لا يضيء المفك إلا على الطور.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 150" role="img" aria-label="Compteur, disjoncteur, puis appareils en dérivation entre phase et neutre">
  <rect x="10" y="40" width="50" height="50" rx="6" class="scn-box"/><circle cx="35" cy="65" r="12" class="scn-pot"/><path d="M35 65 l7 -6" class="scn-ln scn-w"/>
  <rect x="78" y="44" width="30" height="42" rx="4" class="scn-brk"/><path d="M93 52 v14" style="stroke:#fff;stroke-width:4;stroke-linecap:round"/>
  <path d="M60 52 H78 M108 52 H340" class="scn-wP"/><path d="M60 78 H78 M108 78 H340" class="scn-wN"/>
  ${[150, 220, 290].map((x, i) => `<path d="M${x} 52 V108 M${x + 14} 78 V108" class="scn-ln scn-w"/><rect x="${x - 8}" y="108" width="30" height="26" rx="5" class="scn-app"/>
    <circle r="3.4" class="scn-photon" style="offset-path:path('M108 52 H${x} V108');animation-delay:${i * .4}s"/>`).join('')}
</svg>`,
};
})();
