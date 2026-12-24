/* svt2ac · art for lessons 4 to 10, drawn in code. Nothing before the answer gives it away. */
(() => {
const PC = window.PC2AC, ART = PC.ART, { sky, stars, svg, arrow } = PC.sc;
const memo = (label, h, body) => `<svg class="scn scn-m" viewBox="0 0 360 ${h}" role="img" aria-label="${label}">${body}</svg>`;
const t = (x, y, s, a = 'middle', col = 'var(--ink)', size = 12) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="${a}" fill="${col}">${s}</text>`;
const chip = (x, y, w, s) => `<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="#fff"/>${t(x + w / 2, y + 16, s, 'middle', '#13203F')}`;
const grains = (cx, cy, r, n, size, cols) => Array.from({ length: n }, (_, i) => { const a = i * 2.4, d = r * Math.sqrt((i + .5) / n); return `<circle cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" r="${size}" fill="${cols[i % cols.length]}"/>`; }).join('');
const lens = (x, y, body) => `<circle cx="${x}" cy="${y}" r="42" fill="#fff" stroke="#FFD166" stroke-width="5"/>${body}<path d="M${x + 30} ${y + 30} l22 22" stroke="#FFD166" stroke-width="9" stroke-linecap="round"/>`;

ART.roches = { rev: { fr: 'À la loupe : gros cristaux pour le refroidissement lent, verre et microlites pour le rapide.', ar: 'بالمكبرة: بلورات كبيرة في التبرد البطيء، وزجاج وبلورات دقيقة في السريع.' },
  hook: svg('Un rocher rose à Tafraout et une pierre noire près d’Azrou', `${sky('sk4', '#2B4A86', '#E9A86A')}
    <circle cx="180" cy="40" r="18" fill="#FFE3A3" class="scn-pulse"/><rect y="170" width="360" height="50" fill="#8C5A3C"/>
    <ellipse cx="84" cy="150" rx="66" ry="44" fill="#D98A86"/><ellipse cx="104" cy="112" rx="34" ry="24" fill="#E39E95"/>${grains(84, 150, 36, 26, 4, ['#F3C6BD', '#8F8A90', '#2B2430'])}
    <path d="M222 186 L244 128 L296 114 L338 152 L322 188Z" fill="#2E2C36"/>
    ${t(84, 212, 'Tafraout', 'middle', '#fff')}${t(280, 212, 'Azrou', 'middle', '#fff')}
    <g class="scn-rev">${lens(90, 66, grains(90, 66, 34, 14, 11, ['#F0AFA5', '#B9B6BE', '#F4F1EC', '#2B2430']))}${lens(270, 66, `<circle cx="270" cy="66" r="39" fill="#3A3844"/>${grains(270, 66, 34, 46, 1.8, ['#D8D5DE', '#9C98A8'])}`)}</g>`),
  memo: memo('Refroidissement lent en profondeur et rapide en surface', 130, `<rect y="34" width="360" height="96" fill="var(--rx)" opacity=".3"/><path d="M0 34 H360" stroke="var(--ink)" stroke-width="2"/>
    <ellipse cx="90" cy="96" rx="62" ry="26" fill="#E2533A" class="scn-pulse"/>${grains(90, 96, 20, 9, 7, ['#F4F1EC', '#B9B6BE', '#2B2430'])}<path d="M218 34 q50 -26 122 0Z" fill="#2E2C36"/>
    ${t(90, 62, 'lent : granite')}${t(280, 58, 'rapide : basalte')}`) };

const fold = (y, c, a) => `<path d="M0 ${y} Q45 ${y - a} 90 ${y} T180 ${y} T270 ${y} T360 ${y} V220 H0Z" fill="${c}"/>`;
ART.deformations = { rev: { fr: 'La compression pousse des deux côtés et plisse les couches.', ar: 'الانضغاط يدفع من الجانبين فيطوي الطبقات.' },
  hook: svg('Des couches de roche en vagues dans une gorge', `${sky('sk5', '#3A68B8', '#BFE0F2')}<circle cx="300" cy="38" r="17" fill="#FFE3A3"/>
    ${fold(86, '#B46A4A', 56)}${fold(112, '#E9C27A', 56)}${fold(138, '#8C5A3C', 56)}${fold(164, '#D9A35F', 56)}${fold(190, '#6F4632', 56)}
    <path d="M150 220 L166 150 L176 66 L196 66 L206 150 L222 220Z" fill="#2B2430" opacity=".35"/>
    <path d="M168 220 q18 -20 4 -44 t10 -40" fill="none" stroke="#7FD3F0" stroke-width="5" class="scn-lava"/>
    <g class="scn-rev"><g class="scn-push">${arrow('M10 150 h58 m-11 -9 l11 9 l-11 9')}</g><g class="scn-push2">${arrow('M350 150 h-58 m11 -9 l-11 9 l11 9')}</g>${chip(62, 8, 100, 'anticlinal')}${chip(202, 190, 96, 'synclinal')}</g>`),
  memo: memo('Pli, faille inverse et faille normale', 110, `<path d="M6 62 Q35 18 62 62 T114 62" fill="none" stroke="var(--env)" stroke-width="12"/>
    <path d="M136 70 h44 l14 -22 h-58Z" fill="var(--rx)"/><path d="M186 52 h50 v-20 h-37Z" fill="var(--rx)"/><path d="M178 78 l34 -54" stroke="var(--ink)" stroke-width="2.5"/>
    <path d="M258 44 h44 l10 16 h-54Z" fill="var(--lum)"/><path d="M320 72 h34 V54 h-46Z" fill="var(--lum)"/><path d="M296 24 l36 58" stroke="var(--ink)" stroke-width="2.5"/>
    ${t(60, 100, 'pli')}${t(186, 100, 'faille inverse')}${t(306, 100, 'faille normale')}`) };

const peak = (x, y, w, c) => `<path d="M${x - w} 170 L${x} ${y} L${x + w} 170Z" fill="${c}"/><path d="M${x - w * .18} ${y + (170 - y) * .18} L${x} ${y} L${x + w * .18} ${y + (170 - y) * .18}Z" fill="#fff"/>`;
ART.montagnes = { rev: { fr: 'Andes : océan sous continent, avec volcans. Himalaya : continent contre continent.', ar: 'الأنديز: محيط تحت قارة، مع براكين. الهيمالايا: قارة ضد قارة.' },
  hook: svg('Deux chaînes de montagnes, l’une avec des volcans', `${sky('sk6', '#171433', '#8C5A8A')}${stars}
    ${peak(56, 92, 62, '#6B4A55')}${peak(122, 72, 66, '#7C5662')}${peak(244, 58, 74, '#5A6190')}${peak(312, 80, 56, '#6C74A6')}
    <g class="scn-puff"><circle cx="122" cy="58" r="11" fill="#C9C4CE"/><circle cx="134" cy="46" r="9" fill="#C9C4CE"/></g><ellipse cx="122" cy="73" rx="8" ry="3" fill="#FF8A3D" class="scn-pulse"/>
    <rect y="170" width="360" height="50" fill="#3B2A33"/>${t(90, 194, 'Andes', 'middle', '#fff', 14)}${t(272, 194, 'Himalaya', 'middle', '#fff', 14)}
    <g class="scn-rev">${chip(34, 14, 112, 'subduction')}${chip(216, 14, 112, 'collision')}</g>`),
  memo: memo('Subduction et collision', 120, `<path d="M10 56 h84 l30 46 h-24 l-24 -28 H10Z" fill="var(--env)"/><path d="M96 56 h70 v22 h-52Z" fill="var(--rx)"/><path d="M128 56 l10 -24 l12 24Z" fill="#E2533A"/>
    <path d="M194 62 h58 l20 -36 l20 36 h58 v24 H194Z" fill="var(--rx)"/><path d="M272 62 v24" stroke="var(--ink)" stroke-width="2"/>${t(88, 116, 'subduction')}${t(272, 116, 'collision')}`) };

const tadpole = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="scn-swim" style="animation-delay:${d}s"><ellipse rx="13" ry="9" fill="#1E2A22"/><path d="M11 0 q12 -10 22 0 t18 0" fill="none" stroke="#1E2A22" stroke-width="5" stroke-linecap="round" class="scn-wag"/><circle cx="-5" cy="-3" r="2" fill="#fff"/></g></g>`;
const frog = (x, y) => `<g transform="translate(${x} ${y})" fill="#3DAE7C"><ellipse rx="34" ry="22"/><circle cx="-18" cy="-20" r="10"/><circle cx="18" cy="-20" r="10"/><circle cx="-18" cy="-22" r="4" fill="#13203F"/><circle cx="18" cy="-22" r="4" fill="#13203F"/><path d="M-30 12 q-24 6 -16 20 M30 12 q24 6 16 20" fill="none" stroke="#2E8C63" stroke-width="9" stroke-linecap="round"/></g>`;
ART.animaux = { rev: { fr: 'Le têtard change de forme : pattes, puis disparition de la queue.', ar: 'يتغير شكل الشرغوف: أرجل ثم يختفي الذيل.' },
  hook: svg('Des têtards nagent dans une mare', `${sky('sk7', '#7FB8E8', '#D8EEF8')}<path d="M0 70 q90 -30 180 0 t180 0 V220 H0Z" fill="#1F6F7A"/>
    <ellipse cx="300" cy="78" rx="42" ry="11" fill="#3DAE7C"/><ellipse cx="58" cy="82" rx="30" ry="8" fill="#56BE8C"/>
    <path d="M30 220 q-6 -50 8 -86 M50 220 q10 -40 2 -64 M332 220 q8 -46 -6 -78" fill="none" stroke="#56BE8C" stroke-width="5" stroke-linecap="round" class="scn-sway"/>
    ${tadpole(96, 128, 1, 0)}${tadpole(214, 164, .8, .8)}${tadpole(150, 196, .65, 1.6)}
    <g class="scn-rev">${frog(280, 140)}${arrow('M190 110 q34 -22 56 6 m-16 -2 l16 2 l3 -16')}</g>`),
  memo: memo('Œuf, têtard, grenouille', 100, `<circle cx="34" cy="44" r="16" fill="none" stroke="var(--env)" stroke-width="3"/><circle cx="34" cy="44" r="5" fill="var(--ink)"/>${tadpole(140, 44, 1, 0).replace(/#1E2A22/g, 'var(--ink)')}<g transform="translate(294 46) scale(.75)">${frog(0, 0)}</g>
    ${arrow('M60 44 h40 m-8 -7 l8 7 l-8 7 M202 44 h40 m-8 -7 l8 7 l-8 7', 'var(--env-t)')}${t(34, 92, 'œuf')}${t(150, 92, 'têtard')}${t(294, 92, 'grenouille')}`) };

const bloom = (x, y, r) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cy="${-r}" rx="${r * .62}" ry="${r}" fill="#FBE4EC" transform="rotate(${a})"/>`).join('')}<circle r="${r * .55}" fill="#E86A8F"/><circle r="${r * .22}" fill="#FFD166"/></g>`;
const almond = (x, y) => `<g transform="translate(${x} ${y}) rotate(20)"><ellipse rx="11" ry="17" fill="#8FBF6A" stroke="#4E7A3A" stroke-width="2"/></g>`;
const bee = `<g class="scn-fly"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#FFD166"/><path d="M-3 -7 v14 M4 -7 v14" stroke="#2B2430" stroke-width="3"/><ellipse cx="0" cy="-10" rx="7" ry="5" fill="#fff" opacity=".85" class="scn-tw"/></g>`;
ART.plantes = { rev: { fr: 'Le pollen arrive sur le pistil ; après la fécondation, le fruit se forme.', ar: 'يصل اللقاح إلى المدقة، وبعد الإخصاب تتكون الثمرة.' },
  hook: svg('Une branche d’amandier en fleurs et une abeille', `${sky('sk8', '#6FA8E0', '#FCE9D8')}<path d="M-6 196 Q110 130 190 140 T366 70" fill="none" stroke="#6F4632" stroke-width="11" stroke-linecap="round"/><path d="M110 152 q-6 -44 -38 -62 M232 127 q28 20 42 58" fill="none" stroke="#6F4632" stroke-width="6" stroke-linecap="round"/>
    ${bloom(72, 86, 17)}<g class="scn-pulse">${bloom(160, 132, 20)}</g>${bloom(264, 94, 16)}${bloom(322, 76, 13)}${bloom(44, 162, 12)}
    <g class="scn-rev"><g transform="translate(210 70)">${bee}</g>${almond(276, 188)}${almond(116, 166)}${almond(232, 140)}${chip(14, 16, 150, 'fleur → amande')}</g>`),
  memo: memo('Coupe d’une fleur', 140, `<path d="M180 96 C140 92 96 60 112 30 C146 34 170 64 180 96 C190 64 214 34 248 30 C264 60 220 92 180 96Z" fill="#F3B9CC"/><path d="M152 100 q-20 -30 -18 -54 M208 100 q20 -30 18 -54" fill="none" stroke="var(--ink)" stroke-width="2"/><ellipse cx="134" cy="42" rx="7" ry="10" fill="#E9A23B"/><ellipse cx="226" cy="42" rx="7" ry="10" fill="#E9A23B"/>
    <path d="M180 108 V36" stroke="#2E8C63" stroke-width="6"/><circle cx="180" cy="34" r="7" fill="#2E8C63"/><ellipse cx="180" cy="112" rx="17" ry="20" fill="#3DAE7C"/><circle cx="180" cy="112" r="6" fill="#fff"/>
    ${t(112, 22, 'étamine', 'end')}${t(194, 22, 'pistil', 'start')}${t(206, 120, 'ovaire et ovule', 'start')}`) };

const cell = (x, y, r, c = '#F4C7B8') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#A8335A" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r * .34}" fill="#A8335A"/>`;
ART.homme = { rev: { fr: 'Un spermatozoïde et un ovule s’unissent, puis la cellule-œuf se divise.', ar: 'يتحد حيوان منوي ببويضة ثم تنقسم البيضة.' },
  hook: svg('Une seule cellule, schéma', `${sky('sk9', '#14183A', '#4A2F5E')}${stars}<g class="scn-pulse">${cell(180, 112, 46)}</g><circle cx="180" cy="112" r="66" fill="none" stroke="#F4C7B8" stroke-dasharray="3 7" opacity=".6"/>
    <g class="scn-rev"><g class="scn-push"><ellipse cx="66" cy="112" rx="9" ry="6" fill="#fff"/><path d="M57 112 q-12 -9 -22 0 t-20 0" fill="none" stroke="#fff" stroke-width="2.5" class="scn-wag"/></g>${arrow('M84 112 h34 m-8 -7 l8 7 l-8 7')}
      ${cell(280, 92, 17)}${cell(310, 92, 17)}${cell(280, 126, 17)}${cell(310, 126, 17)}${arrow('M234 112 h20 m-8 -7 l8 7 l-8 7')}</g>`),
  memo: memo('De la trompe à l’utérus, schéma', 110, `<path d="M30 46 Q120 8 210 46" fill="none" stroke="var(--elec)" stroke-width="14" stroke-linecap="round" opacity=".45"/><ellipse cx="30" cy="66" rx="20" ry="14" fill="var(--elec)"/><path d="M204 30 h120 q0 50 -60 62 q-60 -12 -60 -62Z" fill="var(--elec)" opacity=".45"/>
    ${cell(78, 30, 9)}${cell(264, 60, 9)}${t(30, 100, 'ovaire')}${t(116, 66, 'trompe')}${t(264, 108, 'utérus')}`) };

const chromo = (x, y, l, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-width="7" stroke-linecap="round" fill="none"><path d="${l === 'Y' ? 'M-9 -16 L0 -2 L9 -16 M0 -2 V16' : 'M-10 -18 L10 18 M10 -18 L-10 18'}"/></g>`;
ART.heredite = { rev: { fr: 'L’ovule porte X ; le spermatozoïde porte X ou Y.', ar: 'تحمل البويضة X والحيوان المنوي X أو Y.' },
  hook: svg('Des chromosomes en forme de X et de Y', `${sky('sk10', '#101838', '#2F4C7A')}${stars}<g class="scn-pulse">${chromo(108, 110, 'X', '#E86A8F', 2.3)}</g><g class="scn-pulse">${chromo(252, 110, 'X', '#8C7BF0', 2.3)}</g>${t(180, 130, '?', 'middle', '#FFD166', 64)}
    <g class="scn-rev">${chip(24, 180, 100, 'ovule : X')}${chip(146, 180, 196, 'spermatozoïde : X ou Y')}${chromo(318, 74, 'Y', '#6AD6EF', 1.7)}</g>`),
  memo: memo('XX fille, XY garçon', 110, `${chromo(60, 46, 'X', '#E86A8F')}${chromo(94, 46, 'X', '#8C7BF0')}${chromo(248, 46, 'X', '#E86A8F')}${chromo(286, 46, 'Y', '#2B9FC4')}${t(78, 98, 'XX : fille')}${t(268, 98, 'XY : garçon')}`) };
})();
