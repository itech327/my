/* Accroches en tête de leçon : une scène qui bouge et un défi lu à voix haute.
   La scène pose la question ; la réponse (classe .rv) ne paraît qu'après la bonne estimation. */
window.HOOKS = (() => {
  const scene = (label, body) => `<svg class="scene" viewBox="0 0 360 180" role="img" aria-label="${label}" direction="ltr">${body}</svg>`;
  const t = (x, y, s, c = '', size = 18) => `<text x="${x}" y="${y}" class="${c}" style="font-size:${size}px">${s}</text>`;
  const frac = (x, y, n, d, c = '') => `<g class="${c}">${t(x, y - 7, n)}<path d="M${x - 12} ${y}h24" class="bar2"/>${t(x, y + 19, d)}</g>`;
  const card = (x, s, k) => `<g class="float f${k}"><rect x="${x}" y="50" width="104" height="58" rx="10" class="card2"/>${t(x + 52, 85, s)}</g>`;
  const box = (x, y) => `<rect x="${x}" y="${y}" width="24" height="24" rx="3" fill="var(--x2)"/>${t(x + 12, y + 17, 'x', 'w', 15)}`;

  return {
    rat: { voix: 'voix/intrus.mp3?v=1', say: 'واحد فيهم دخيل… شكون هو؟', own: false, fig: scene('Trois écritures d’un quotient, dont une intruse',
      card(12, '(−3) ÷ 4', 1) + card(128, '3 ÷ (−4)', 2) + card(244, '(−3) ÷ (−4)', 3) + `<circle class="spot" cx="64" cy="79" r="56"/>` +
      `<g class="hide0">${t(180, 166, '?', 'q', 30)}</g><g class="rv"><path d="M40 140H320M180 132v16" class="axis"/><circle cx="120" cy="140" r="8" fill="var(--x2)"/><circle cx="240" cy="140" r="8" fill="var(--bad)"/>${t(180, 170, '0', '', 15)}${t(120, 170, '−0,75', '', 15)}${t(240, 170, '+0,75', '', 15)}</g>`) },

    add: { voix: 'voix/yassine.mp3?v=1', say: 'ياسين كيقول: ½ + ⅓ = ⅖. واش معقول؟', fig: scene('Une barre d’un demi et une barre d’un tiers qui se rejoignent',
      `<rect x="30" y="34" width="300" height="30" class="card2"/><rect x="30" y="34" width="150" height="30" fill="var(--x2)"/><rect class="slide" x="180" y="34" width="100" height="30" fill="var(--x1)"/>${frac(105, 92, 1, 2)}${frac(230, 92, 1, 3)}` +
      `<rect x="30" y="126" width="300" height="30" class="card2"/><g class="hide0">${t(180, 148, '?', 'q', 26)}</g><g class="rv"><path d="M180 28V166" class="mark"/><rect x="30" y="126" width="250" height="30" fill="var(--x1)"/>${t(155, 147, '5 / 6', 'w')}</g>`) },

    mult: { voix: 'voix/douze.mp3?v=1', say: '\u206612 × ¾\u2069… غادي يكبر ولا يصغر؟', fig: scene('Une tablette de douze carrés',
      Array.from({ length: 12 }, (_, i) => `<rect class="choc${i % 4 === 3 ? ' out' : ''}" style="animation-delay:${i * .12}s" x="${80 + i % 4 * 52}" y="${14 + Math.floor(i / 4) * 40}" width="44" height="32" rx="5"/>`).join('') +
      `<g class="hide0">${t(180, 164, '12 × 3/4  = ?', '', 22)}</g><g class="rv">${t(180, 164, '12 × 3/4 = 9  &lt;  12', '', 22)}</g>`) },

    qop: { voix: 'voix/demis.mp3?v=1', say: 'تلاتة ديال الأجوبة… وواحد بوحدو صحيح!', fig: scene('Le calcul un demi plus un demi fois un demi',
      `${frac(70, 66, 1, 2)}${t(120, 73, '+', 'op o1', 30)}${frac(170, 66, 1, 2)}${t(220, 73, '×', 'op o2', 30)}${frac(270, 66, 1, 2)}` +
      `<g class="hide0">${t(180, 144, 'ابدأ بـ + أم بـ × ؟', 'rtl', 22)}</g><g class="rv"><rect x="142" y="30" width="156" height="78" rx="12" class="ring"/>${frac(150, 138, 1, 2)}${t(185, 145, '+')}${frac(220, 138, 1, 4)}${t(255, 145, '=')}${frac(290, 138, 3, 4)}</g>`) },

    eq: { voix: 'voix/boites.mp3?v=1', own: true, go: 'وزن الصندوق', say: 'تلاتة ديال الصناديق… شنو مخبي فيهم؟', fig: scene('Une balance avec trois boîtes et des poids',
      `<path d="M180 66L158 170h44Z" fill="var(--line)"/><g class="rock"><path d="M55 66H305" class="axis" style="stroke-width:6"/><path d="M55 66L20 128M55 66L90 128M305 66L270 128M305 66L340 128" class="wire"/><path d="M12 130h86M262 130h86" class="pan"/>${box(16, 104)}${box(43, 104)}${box(70, 104)}<circle cx="42" cy="94" r="10" fill="var(--u)"/>${t(42, 99, '1', '', 13)}<circle cx="68" cy="94" r="10" fill="var(--u)"/>${t(68, 99, '1', '', 13)}<circle cx="305" cy="108" r="21" fill="var(--u)"/>${t(305, 115, '11 kg', '', 14)}</g><circle cx="180" cy="66" r="8" fill="var(--x2)"/>`) },

    pw: { voix: 'voix/pli.mp3?v=1', own: true, go: 'طوي الورقة', say: 'ورقة… طويها 42 مرة. فين غتوصل؟', fig: scene('Une pile de papier qui monte vers la Lune',
      `<circle cx="300" cy="38" r="24" fill="var(--u)" class="float f1"/><circle cx="292" cy="32" r="5" fill="var(--card)" opacity=".5"/>` +
      Array.from({ length: 11 }, (_, i) => `<rect class="leaf" style="animation-delay:${i * .25}s" x="56" y="${158 - i * 12}" width="92" height="8" rx="2"/>`).join('') +
      `<path d="M168 150C210 130 236 98 268 58" class="way"/>${t(216, 96, '?', 'q', 34)}<path d="M0 170h360" class="floor"/>`) },

    py: { voix: 'voix/sellom.mp3?v=1', own: true, go: 'قيس السلم', say: 'الشرجم فـ 4 m… شحال خاص فالسلوم؟', fig: scene('Une échelle posée contre un mur sous une fenêtre',
      `<path d="M0 160h360" class="floor"/><rect x="100" y="8" width="34" height="152" class="wall2"/><rect x="108" y="32" width="18" height="24" fill="var(--u)" class="glow"/><g class="lean"><path d="M134 40L224 160M148 34L238 154M150 62l14-6M168 86l14-6M186 110l14-6M204 134l14-6" class="ladder"/></g>${t(76, 106, '4 m')}${t(180, 176, '3 m', '', 14)}${t(226, 84, '? m', 'q', 24)}`) },

    cl: { voix: 'voix/magie.mp3?v=2', own: true, go: 'جرب الخدعة', say: 'فكّر فعدد… وأنا غادي نعرف الجواب!', fig: scene('Une bulle de pensée et des opérations qui tournent',
      `<circle cx="180" cy="90" r="52" fill="var(--x2)" class="pulse"/>${t(180, 108, '?', 'w', 52)}<g class="orbit">${[['+5', 180, 22], ['× 2', 262, 96], ['− 4', 180, 172], ['÷ 2', 98, 96]].map(([s, x, y]) => `<g class="upright" style="transform-origin:${x}px ${y - 6}px">${t(x, y, s, '', 20)}</g>`).join('')}</g>`) },
  };
})();
