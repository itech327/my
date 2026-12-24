"""Accroches et défis, 3AC ordre et encadrement."""
LECON = 'maths-3ac-ordre'
T = {}
T[1] = dict(aria="Deux nombres à comparer : 3 racine de 2 et 2 racine de 3",
 svg='<text x="100" y="110" text-anchor="middle" style="font-size:32px">3√2</text><text x="260" y="110" text-anchor="middle" style="font-size:32px">2√3</text><text class="q" x="180" y="110" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="100" y="160" text-anchor="middle">(3√2)² = 18</text><text class="m2" x="260" y="160" text-anchor="middle">(2√3)² = 12</text><text class="m3" x="180" y="205" text-anchor="middle">3√2 > 2√3</text></g>',
 tease="Les mêmes chiffres, échangés. Lequel est le plus grand ?", teaseAr="نفس الأرقام مقلوبة. أيهما أكبر؟",
 q="le plus grand est…", opts=['3√2', '2√3', 'ils sont égaux'], rev="Deux nombres positifs se comparent comme leurs carrés : 18 > 12, donc 3√2 > 2√3.", revAr="نقارن المربعين: 18 أكبر من 12.",
 voix=["تلاتة جذر جوج، ولا جوج جذر تلاتة؟ شكون فيهم الكبير؟"], qui=['إلياس'])
T[2] = dict(aria="Deux températures négatives multipliées par moins deux",
 svg='<path class="l" d="M30 120H330"/><path class="l thin" d="M90 112v16M150 112v16M210 112v16M270 112v16"/><text x="90" y="150" text-anchor="middle">a</text><text x="150" y="150" text-anchor="middle">b</text><text x="180" y="70" text-anchor="middle">a &lt; b</text><text class="q" x="180" y="100" text-anchor="middle">−2a … −2b ?</text><g class="scn-rev"><text class="m1" x="180" y="185" text-anchor="middle">× (−2) retourne l’ordre</text><text class="m3" x="180" y="215" text-anchor="middle">−2a > −2b</text></g>',
 tease="On sait que a < b. On multiplie les deux par −2. L’ordre reste-t-il le même ?", teaseAr="نعلم أن a أصغر من b. نضرب الاثنين في ناقص 2. هل يبقى الترتيب؟",
 q="−2a est… −2b", opts=['plus petit que', 'plus grand que', 'égal à'], rev="Multiplier par un nombre négatif change le sens de l’inégalité : −2a > −2b.", revAr="الضرب في عدد سالب يقلب اتجاه المتفاوتة.",
 voix=["آ صغر من بي. ضربناهم بجوج فناقص جوج. واش باقي آ هو الصغير؟"], qui=['سلمى'])
T[3] = dict(aria="Un rectangle dont la longueur est entre 4,1 et 4,2 mètres et la largeur entre 2,9 et 3 mètres",
 svg='<rect class="l" x="60" y="60" width="200" height="120"/><text x="160" y="50" text-anchor="middle">4,1 à 4,2 m</text><text x="268" y="125">2,9 à 3 m</text><text class="q" x="160" y="125" text-anchor="middle">aire ?</text><g class="scn-rev"><text class="m1" x="160" y="200" text-anchor="middle">4,1 × 2,9 = 11,89</text><text class="m3" x="160" y="222" text-anchor="middle">4,2 × 3 = 12,6</text></g>',
 tease="Le mètre ruban est imprécis. Peut-on quand même dire combien de carrelage acheter ?", teaseAr="شريط القياس غير دقيق. هل نعرف مع ذلك كم نشتري من الزليج؟",
 q="l’aire est…", opts=['entre 11,89 et 12,6 m²', 'exactement 12 m²', 'entre 7 et 7,2 m²'], rev="On multiplie les bornes basses puis les bornes hautes : 11,89 ≤ aire ≤ 12,6 m².", revAr="نضرب الحدين الأدنيين ثم الحدين الأعليين.",
 voix=["بيت طولو بين ربعة وفاصلة واحد وربعة وفاصلة جوج. شحال نشريو ديال الزليج؟"], qui=['إلياس'])
