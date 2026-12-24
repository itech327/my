"""Accroches et défis, 3AC identités remarquables."""
LECON = 'maths-3ac-identites'
T = {}
T[1] = dict(aria="Un jardin carré de 10 mètres agrandi de 3 mètres de chaque côté",
 svg='<rect class="l" x="60" y="40" width="150" height="150"/><path class="l thin" d="M210 40h45v195M60 190h195"/><rect class="c2" x="210" y="40" width="45" height="150" opacity=".35"/><rect class="c1" x="60" y="190" width="150" height="45" opacity=".35"/><text x="135" y="120" text-anchor="middle">10²</text><text x="232" y="214" text-anchor="middle">3²</text><text class="q" x="300" y="120">?</text><g class="scn-rev"><text class="m1" x="300" y="60" text-anchor="middle">100</text><text class="m2" x="300" y="85" text-anchor="middle">+ 2 × 30</text><text class="m3" x="300" y="110" text-anchor="middle">+ 9 = 169</text></g>',
 tease="Le carré de 10 m devient un carré de 13 m. On ajoute juste 3² ?", teaseAr="المربع ذو 10 أمتار يصير 13 مترًا. هل نضيف 9 فقط؟",
 q="la nouvelle aire est…", opts=['109 m²', '169 m²', '139 m²'], rev="(10 + 3)² = 10² + 2 × 10 × 3 + 3² = 169 m² : il ne faut pas oublier les deux bandes 2 × 30.", revAr="لا ننسى الشريطين: مرتين حاصل الضرب.",
 voix=["جردة مربعة ديال عشرة ميترو، زدنا ليها تلاتة من كل جيهة. شحال ولات المساحة؟"], qui=['سلمى'])
T[2] = dict(aria="Le calcul 52 fois 48 sans calculatrice",
 svg='<text x="180" y="80" text-anchor="middle" style="font-size:34px">52 × 48</text><text class="q" x="180" y="130" text-anchor="middle">= ?</text><g class="scn-rev"><text class="m1" x="180" y="165" text-anchor="middle">(50 + 2)(50 − 2)</text><text class="m2" x="180" y="190" text-anchor="middle">= 2500 − 4</text><text class="m3" x="180" y="215" text-anchor="middle">= 2496</text></g>',
 tease="Sans calculatrice, en trois secondes : 52 × 48.", teaseAr="بلا آلة حاسبة وفي ثلاث ثوان: 52 في 48.",
 q="52 × 48 vaut…", opts=['2496', '2500', '2504'], rev="52 × 48 = (50 + 2)(50 − 2) = 50² − 2² = 2500 − 4 = 2496.", revAr="الفرق بين مربعين: 2500 ناقص 4.",
 voix=["تنين وخمسين فتمنية وربعين. بلا كالكيلاتريس، فتلاتة ثواني."], qui=['إلياس'])
T[3] = dict(aria="Le calcul 101 au carré moins 99 au carré",
 svg='<text x="180" y="80" text-anchor="middle" style="font-size:30px">101² − 99²</text><text class="q" x="180" y="130" text-anchor="middle">= ?</text><g class="scn-rev"><text class="m1" x="180" y="165" text-anchor="middle">(101 − 99)(101 + 99)</text><text class="m2" x="180" y="190" text-anchor="middle">= 2 × 200</text><text class="m3" x="180" y="215" text-anchor="middle">= 400</text></g>',
 tease="Deux carrés énormes, et pourtant la différence se calcule de tête.", teaseAr="مربعان كبيران، ومع ذلك يُحسب الفرق ذهنيًا.",
 q="101² − 99² vaut…", opts=['4', '400', '2'], rev="On factorise : a² − b² = (a − b)(a + b) = 2 × 200 = 400.", revAr="نحلل: الفرق في المجموع.",
 voix=["مية وواحد أس جوج، ناقص تسعة وتسعين أس جوج، حسبها فراسك."], qui=['سلمى'])
