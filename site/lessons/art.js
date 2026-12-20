/* pc2ac · art: one animated scene per lesson hook (two states: before / after the answer) and one model for the mémo.
   Original line-art drawn in SVG, colours from CSS tokens only, no text inside the SVG. Class prefix: scn-. */
(() => {
const PC = window.PC2AC;
const A = PC.art = PC.art || {};

/* 4 · combustions */
A.combustions = {
  hook: `<svg class="scn" viewBox="0 0 360 220" role="img" aria-label="Une théière posée sur une gazinière, flamme jaune">
  <defs>
    <pattern id="scn-cb-zl" width="36" height="36" patternUnits="userSpaceOnUse">
      <rect x="9" y="9" width="18" height="18" class="scn-zl"/><rect x="9" y="9" width="18" height="18" class="scn-zl" transform="rotate(45 18 18)"/>
    </pattern>
    <radialGradient id="scn-cb-glow"><stop offset="0" class="scn-g0"/><stop offset="1" class="scn-g1"/></radialGradient>
  </defs>
  <rect width="360" height="176" fill="url(#scn-cb-zl)"/>
  <line x1="0" y1="176" x2="360" y2="176" class="scn-ln"/>
  <rect x="96" y="168" width="168" height="30" rx="6" class="scn-box"/>
  <circle cx="120" cy="183" r="6" class="scn-box"/><circle cx="240" cy="183" r="6" class="scn-box"/>
  <path d="M0 190 H96" class="scn-pipe"/>
  <rect x="52" y="183" width="16" height="14" rx="3" class="scn-box"/><circle cx="60" cy="190" r="3.5" class="scn-hole"/>
  <ellipse cx="180" cy="140" rx="46" ry="20" fill="url(#scn-cb-glow)" class="scn-flk"/>
  <rect x="158" y="160" width="44" height="8" rx="2" class="scn-box"/>
  <path d="M138 150 L158 162 M222 150 L202 162" class="scn-ln scn-w"/>
  <g class="scn-flk">
    <path d="M162 161 C156 151 163 143 161 131 C170 138 173 150 171 161 Z" class="scn-fy"/>
    <path d="M171 161 C166 148 176 138 175 126 C186 136 189 150 186 161 Z" class="scn-fy"/>
    <path d="M186 161 C184 151 191 143 192 133 C199 143 200 154 196 161 Z" class="scn-fy"/>
    <path d="M171 161 C171 152 177 146 180 140 C185 148 189 153 189 161 Z" class="scn-fo"/>
  </g>
  <g transform="translate(0 -14)">
  <path d="M222 112 C242 108 248 86 258 72 C262 66 268 62 276 60" class="scn-spout"/>
  <path d="M142 84 C116 78 112 122 140 122" class="scn-spout"/>
  <path d="M165 58 C165 74 150 82 140 98 C132 112 136 128 148 134 L212 134 C224 128 228 112 220 98 C210 82 195 74 195 58 Z" class="scn-pot"/>
  <path d="M140 106 C166 114 194 114 220 106" class="scn-ln scn-w" style="stroke-width:1.4"/>
  ${[150, 162, 174, 186, 198, 210].map(x => `<circle cx="${x}" cy="${110 + Math.abs(x - 180) / 30}" r="1.6" class="scn-hole"/>`).join('')}
  <rect x="150" y="134" width="60" height="5" rx="2" class="scn-pot"/>
  <ellipse cx="180" cy="137" rx="32" ry="5" class="scn-soot"/>
  <path d="M161 58 C161 44 171 34 180 34 C189 34 199 44 199 58 Z" class="scn-pot"/>
  <path d="M180 34 V24" class="scn-ln scn-w"/><circle cx="180" cy="21" r="3.5" class="scn-pot"/>
  ${[0, 1, 2].map(i => `<path d="M${274 + i * 6} 54 c-6 -8 6 -14 0 -22 c-6 -8 6 -12 0 -20" class="scn-steam" style="animation-delay:${i * .9}s"/>`).join('')}
  </g>
  <g class="scn-rev">
    ${[0, 1, 2].map(i => `<circle cx="10" cy="190" r="4.5" class="scn-o scn-air" style="animation-delay:${i * .8}s"/>`).join('')}
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${170 + i * 5}" cy="140" r="2.6" class="scn-c scn-rise" style="animation-delay:${i * .35}s"/>`).join('')}
  </g>
</svg>`,
  rev: { fr: 'Peu d’air (dioxygène, en bleu) arrive au brûleur : le carbone du gaz ne brûle pas entièrement. Il rougeoie (flamme jaune) puis se dépose en suie noire sous la théière.', ar: 'يصل هواء قليل (ثنائي الأكسجين، بالأزرق) إلى الموقد: لا يحترق كربون الغاز كلياً. يتوهج (لهب أصفر) ثم يترسب سخاماً أسود تحت البرّاد.' },
  memo: `<svg class="scn scn-m" viewBox="0 0 360 120" role="img" aria-label="Un atome de carbone et une molécule de dioxygène donnent une molécule de dioxyde de carbone">
  <g class="scn-in">
    <circle cx="44" cy="60" r="18" class="scn-atC"/><text x="44" y="66" class="scn-sym">C</text>
    <line x1="102" y1="60" x2="130" y2="60" class="scn-bond"/>
    <circle cx="100" cy="60" r="15" class="scn-atO"/><text x="100" y="65" class="scn-sym">O</text>
    <circle cx="132" cy="60" r="15" class="scn-atO"/><text x="132" y="65" class="scn-sym">O</text>
    <text x="72" y="66" class="scn-op">+</text>
  </g>
  <path d="M162 60 H204" class="scn-arrow"/><path d="M200 52 L210 60 L200 68" class="scn-ln"/>
  <g class="scn-out">
    <line x1="246" y1="60" x2="324" y2="60" class="scn-bond"/>
    <circle cx="246" cy="60" r="15" class="scn-atO"/><text x="246" y="65" class="scn-sym">O</text>
    <circle cx="285" cy="60" r="18" class="scn-atC"/><text x="285" y="66" class="scn-sym">C</text>
    <circle cx="324" cy="60" r="15" class="scn-atO"/><text x="324" y="65" class="scn-sym">O</text>
  </g>
</svg>`,
};

/* attach to the lessons */
PC.attachArt = () => PC.lessons.forEach(l => {
  const a = A[l.id]; if (!a) return;
  if (a.hook) { l.hook.svg = a.hook; l.hook.rev = a.rev; }
  if (a.memo) l.memo.svg = a.memo;
}) || PC.lessons.forEach(l => {
  const h = (PC.HOOKS || {})[l.id]; if (!h) return;
  if (h.tease) l.hook.tease = h.tease;
  if (h.q) l.hook.q = h.q;
});
})();
