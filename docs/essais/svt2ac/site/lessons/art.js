/* svt2ac · art: hook scenes (class rev after the answer) and mémo models, drawn in code */
(() => {
const PC = window.PC2AC, ART = PC.ART = {};
const amm = (x, y, r = 13) => `<g transform="translate(${x} ${y}) scale(${r / 13})" class="scn-amm"><circle r="13"/><path d="M-8 0 a8 8 0 1 1 8 8 a4.5 4.5 0 1 1 -4.5 -4.5 a2 2 0 1 1 2 2"/></g>`;
const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="360" height="220" fill="url(#${id})"/>`;
const stars = [[20, 24], [58, 50], [96, 18], [142, 38], [214, 16], [252, 44], [300, 22], [338, 58], [176, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" class="scn-tw" style="animation-delay:${i * .37}s"/>`).join('');
const svg = (label, body) => `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="${label}">${body}</svg>`;
const arrow = (d, c = '#FFD166') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;

PC.sc = { sky, stars, svg, arrow };

/* tectonique: the High Atlas and a sea shell held high in its rock */
const band = (d, c) => `<path d="${d}" fill="${c}"/>`;
ART.tectonique = {
  rev: { fr: 'La poussée des deux plaques a plissé les couches et les a soulevées, coquille comprise.', ar: 'دفعُ الصفيحتين طوى الطبقات ورفعها، ومعها القوقعة.' },
  hook: svg('Une montagne de l’Atlas et, dans sa roche, une coquille', `${sky('sk1', '#2B4A86', '#F2A65A')}
    <circle cx="300" cy="62" r="22" fill="#FFE3A3"/>
    <g class="scn-drift" fill="#fff" opacity=".8"><ellipse cx="66" cy="44" rx="34" ry="9"/><ellipse cx="94" cy="37" rx="22" ry="10"/></g>
    <path d="M0 170 L50 112 L92 140 L130 100 L170 150 L300 96 L360 130 V220 H0Z" fill="#6C5A86" opacity=".65"/>
    <path d="M0 220 L0 182 L80 118 L120 138 L186 46 L232 106 L268 88 L360 168 V220 Z" fill="#8C5A3C"/>
    <path d="M166 74 L186 46 L206 74 L196 70 L188 80 L179 69 Z" fill="#fff"/>
    <g class="scn-pulse">${amm(186, 108)}</g>
    <g class="scn-rev">${band('M70 168 Q186 76 300 160 L310 170 Q186 96 60 178Z', '#E9A23B')}${band('M52 186 Q186 104 318 180 L328 190 Q186 124 40 196Z', '#D9CBB2')}${band('M36 204 Q186 134 334 200 L344 212 Q186 152 24 216Z', '#B46A4A')}<g class="scn-push">${arrow('M12 204 h52 m-10 -8 l10 8 l-10 8')}</g><g class="scn-push2">${arrow('M348 204 h-52 m10 -8 l-10 8 l10 8')}</g><g class="scn-rise">${arrow('M186 180 V140 m-9 11 l9 -11 l9 11')}</g></g>`),
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Deux plaques : écartement à gauche, rapprochement à droite">
    <g class="scn-apart"><rect x="14" y="52" width="70" height="26" fill="#3DAE7C" stroke="var(--ink)"/></g><g class="scn-apart2"><rect x="106" y="52" width="70" height="26" fill="#3DAE7C" stroke="var(--ink)"/></g><path d="M95 96 V56" stroke="#FF6B3D" stroke-width="10" stroke-linecap="round" class="scn-pulse"/>
    ${arrow('M60 36 H22 m9 -7 l-9 7 l9 7 M130 36 h38 m-9 -7 l9 7 l-9 7', 'var(--env-t)')}
    <path d="M200 78 L240 72 L268 28 L290 62 L304 46 L350 78 Z" fill="#8C5A3C" stroke="var(--ink)"/><path d="M260 41 L268 28 L277 42 L269 39Z" fill="#fff"/>
    ${arrow('M208 100 h44 m-9 -7 l9 7 l-9 7 M342 100 h-44 m9 -7 l-9 7 l9 7', 'var(--env-t)')}</svg>`,
};

/* séismes: a calm night in the High Atlas; after the answer, the ground is cut open */
const house = (x, y, w) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${w * .72}" fill="#C98A5A"/><path d="M-3 0 h${w + 6} v-5 h${-w - 6}Z" fill="#8C5A3C"/><rect x="${w * .2}" y="${w * .22}" width="${w * .22}" height="${w * .24}" fill="#FFD166" class="scn-tw"/><rect x="${w * .6}" y="${w * .4}" width="${w * .2}" height="${w * .32}" fill="#5A3A28"/></g>`;
ART.seismes = {
  rev: { fr: 'En profondeur, des roches ont cassé le long d’une faille. Les ondes sont parties de là.', ar: 'في العمق تكسرت صخور على طول صدع، ومنه انطلقت الموجات.' },
  hook: svg('Un village de montagne la nuit et le tracé d’un sismographe', `${sky('sk2', '#0B1533', '#3B4F8C')}${stars}
    <circle cx="310" cy="42" r="15" fill="#F6EFD2"/><circle cx="317" cy="37" r="14" fill="#2A3A6E"/>
    <path d="M0 140 L64 66 L104 100 L168 40 L232 108 L282 78 L360 134 V150 H0Z" fill="#4A4270"/>
    <rect y="132" width="360" height="88" fill="#6B4A36"/>
    ${house(64, 106, 34)}${house(104, 112, 26)}${house(228, 108, 30)}
    <g class="scn-dim">
      <rect x="16" y="156" width="328" height="50" rx="8" fill="#F6F3E8"/>
      <path class="scn-trace" pathLength="100" d="M26 181 h60 l5 -4 l5 7 l6 -20 l7 36 l7 -30 l7 22 l6 -16 l6 10 l6 -7 l6 4 h88 l4 -2 l4 3 h67" fill="none" stroke="#B3261E" stroke-width="2"/>
    </g>
    <g class="scn-rev">
      <rect y="132" width="360" height="88" fill="#5A3E2E"/><path d="M0 160 H360 M0 190 H360" stroke="#8C6A4A" stroke-width="2"/>
      <path d="M140 132 L226 220" stroke="#141517" stroke-width="3" stroke-dasharray="7 4"/>
      ${[0, 1, 2].map(i => `<circle cx="188" cy="183" r="12" fill="none" stroke="#FF7A5C" stroke-width="3" class="scn-ring" style="animation-delay:${i * .7}s"/>`).join('')}
      <circle cx="188" cy="183" r="7" fill="#FFD166"/><path d="M188 176 V132" stroke="#FFD166" stroke-width="2" stroke-dasharray="3 4"/><circle cx="188" cy="132" r="5" fill="#FFD166"/>
      <text x="198" y="187" font-size="14" font-weight="700" fill="#fff">foyer</text><text x="198" y="150" font-size="14" font-weight="700" fill="#fff">épicentre</text>
    </g>`),
  memo: `<svg class="scn scn-m" viewBox="0 0 360 130" role="img" aria-label="Foyer, épicentre et ondes">
    <rect y="40" width="360" height="90" fill="var(--rx)" opacity=".3"/><path d="M0 40 H360" stroke="var(--ink)" stroke-width="2"/>
    ${[0, 1, 2].map(i => `<circle cx="180" cy="98" r="11" fill="none" stroke="#E2533A" stroke-width="2.5" class="scn-ring" style="animation-delay:${i * .7}s"/>`).join('')}
    <circle cx="180" cy="98" r="6" fill="#E2533A"/><circle cx="180" cy="40" r="5" fill="var(--ink)"/><path d="M180 92 V45" stroke="var(--ink)" stroke-dasharray="3 4"/>
    <text x="194" y="103" font-size="14" font-weight="700" fill="var(--ink)">foyer</text><text x="194" y="32" font-size="14" font-weight="700" fill="var(--ink)">épicentre</text></svg>`,
};

/* volcans: two mountains, two behaviours */
const puff = (x, y, r, d) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#B9B4BE" class="scn-puff" style="animation-delay:${d}s"/>`;
ART.volcans = {
  rev: { fr: 'Lave fluide : les gaz s’échappent et elle coule. Lave visqueuse : les gaz restent piégés et ça explose.', ar: 'لابة مائعة: تنفلت الغازات فتسيل. لابة لزجة: تبقى الغازات محبوسة فيقع الانفجار.' },
  hook: svg('Deux volcans : l’un laisse couler sa lave, l’autre projette un nuage', `${sky('sk3', '#1E1B3F', '#C8573C')}
    <path d="M0 220 V196 L62 130 L88 130 L170 200 V220Z" fill="#3B2A33"/>
    <path d="M150 220 L252 92 L282 92 L360 200 V220Z" fill="#4A3540"/>
    <g fill="none" stroke="#FF8A3D" stroke-width="6" stroke-linecap="round"><path class="scn-lava" d="M70 130 q-6 22 -22 34 t-22 34"/><path class="scn-lava" d="M80 130 q10 20 26 32 t30 32" style="animation-delay:.6s"/></g>
    <ellipse cx="75" cy="130" rx="13" ry="4" fill="#FFD166" class="scn-pulse"/>
    ${puff(268, 82, 14, 0)}${puff(256, 66, 18, .5)}${puff(284, 56, 22, 1)}${puff(264, 38, 24, 1.5)}
    ${[[268, 90, -46, 0], [268, 90, 52, .4], [268, 90, -22, .9], [268, 90, 28, 1.3]].map(([x, y, dx, d]) => `<circle cx="${x}" cy="${y}" r="4" fill="#FFD166" class="scn-bomb" style="--dx:${dx}px;animation-delay:${d}s"/>`).join('')}
    <g class="scn-rev"><rect x="16" y="14" width="126" height="26" rx="13" fill="#fff"/><text x="79" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#13203F">effusif : coule</text>
      <rect x="196" y="14" width="148" height="26" rx="13" fill="#fff"/><text x="270" y="31" font-size="14" font-weight="700" text-anchor="middle" fill="#13203F">explosif : éclate</text></g>`),
  memo: `<svg class="scn scn-m" viewBox="0 0 360 150" role="img" aria-label="Coupe d’un volcan">
    <path d="M70 118 L160 36 L200 36 L290 118Z" fill="#6B5560" stroke="var(--ink)"/><ellipse cx="180" cy="134" rx="66" ry="13" fill="#E2533A" class="scn-pulse"/><rect x="174" y="36" width="12" height="96" fill="#FF8A3D"/>
    <g font-size="14" font-weight="600" fill="var(--ink)" stroke="var(--surface)" stroke-width="4" paint-order="stroke"><text x="208" y="34">cratère</text><text x="166" y="82" text-anchor="end">cheminée</text><text x="254" y="132">chambre</text><text x="254" y="146">magmatique</text></g></svg>`,
};

PC.attachArt = () => {
  (PC.stubs || []).filter(([, id]) => !PC.lessons.some(l => l.id === id)).forEach(([n, id, sym, fr, ar, sem]) => PC.lessons.push({ id, n, sym, sem, fam: sem === 1 ? 'env' : 'elec', soon: true, title: { fr, ar } }));
  PC.lessons.forEach(l => { const a = ART[l.id]; if (!a) return; l.hook.svg = a.hook; l.hook.rev = a.rev; l.memo.svg = a.memo; });
};
})();
