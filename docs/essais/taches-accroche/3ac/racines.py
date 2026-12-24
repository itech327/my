"""Accroches et défis, 3AC racines carrées."""
LECON = 'maths-3ac-racines'
T = {}
T[1] = dict(aria="Un terrain carré de 144 mètres carrés dont on cherche le côté",
 svg='<rect class="l" x="110" y="40" width="140" height="140"/><text x="180" y="116" text-anchor="middle">144 m²</text><text class="q" x="180" y="204" text-anchor="middle">côté ?</text><g class="scn-rev"><text class="m1" x="300" y="80" text-anchor="middle">12 × 12</text><text class="m2" x="300" y="105" text-anchor="middle">= 144</text><text class="m3" x="180" y="224" text-anchor="middle">√144 = 12 m</text></g>',
 tease="Un terrain carré de 144 m². Combien de mètres de clôture pour un seul côté ?", teaseAr="أرض مربعة مساحتها 144 م². كم طول ضلع واحد؟",
 q="le côté mesure…", opts=['72 m', '12 m', '36 m'], rev="Le côté c vérifie c² = 144, donc c = √144 = 12 m (et non 144 ÷ 2).", revAr="الضلع هو الجذر المربع للمساحة: 12 مترًا.",
 voix=["أرض مربعة فيها مية وربعة وربعين ميترو مربع. شحال طول الجنب ديالها؟"], qui=['إلياس'])
T[2] = dict(aria="Un carré de 5 centimètres de côté et sa diagonale",
 svg='<rect class="l" x="110" y="45" width="130" height="130"/><path class="ladder" d="M110 175L240 45"/><text x="175" y="198" text-anchor="middle">5 cm</text><text x="80" y="114">5 cm</text><text class="q" x="190" y="100">?</text><g class="scn-rev"><text class="m1" x="300" y="70" text-anchor="middle">d² = 50</text><text class="m2" x="300" y="95" text-anchor="middle">√50 = 5√2</text><text class="m3" x="300" y="120" text-anchor="middle">≈ 7,1 cm</text></g>',
 tease="Ni 5, ni 10 : la diagonale d’un carré de 5 cm a une valeur qui surprend.", teaseAr="ليس 5 ولا 10: قطر مربع ضلعه 5 سنتمترات له قيمة مفاجئة.",
 q="la diagonale mesure…", opts=['10 cm', '≈ 7,1 cm', '25 cm'], rev="d² = 5² + 5² = 50, donc d = √50 = √25 × √2 = 5√2 ≈ 7,1 cm.", revAr="الجذر يتجزأ: جذر 50 يساوي 5 جذر 2.",
 voix=["مربع جنبو خمسة سونتيم، واش القطر ديالو عشرة؟ فكر مزيان قبل ما تجاوب."], qui=['سلمى'])
T[3] = dict(aria="Deux segments de longueurs racine de 8 et racine de 18 mis bout à bout",
 svg='<path class="ladder" d="M40 110H140"/><path class="l" d="M140 110H290"/><text x="90" y="96" text-anchor="middle">√8</text><text x="215" y="96" text-anchor="middle">√18</text><text class="q" x="165" y="150" text-anchor="middle">total ?</text><g class="scn-rev"><text class="m1" x="90" y="180" text-anchor="middle">2√2</text><text class="m2" x="215" y="180" text-anchor="middle">3√2</text><text class="m3" x="165" y="215" text-anchor="middle">5√2 ≈ 7,07</text></g>',
 tease="On colle deux bandes de √8 et √18. Ajouter sous la racine, ça marche ?", teaseAr="نلصق شريطين طولهما جذر 8 وجذر 18. هل نجمع تحت الجذر؟",
 q="√8 + √18 est égal à…", opts=['√26', '5√2', '√144'], rev="√8 = 2√2 et √18 = 3√2, donc la somme vaut 5√2 ≈ 7,07, alors que √26 ≈ 5,1.", revAr="نبسّط كل جذر ثم نجمع: 2 جذر 2 زائد 3 جذر 2.",
 voix=["جذر تمنية زايد جذر تمنطاش. واش نجمعو اللي تحت الجذر وصافي؟"], qui=['إلياس'])
