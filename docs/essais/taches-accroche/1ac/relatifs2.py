"""Accroches et défis, 1AC relatifs : soustraction, produit, puissances de 10."""
LECON = 'maths-1ac-relatifs2'
T = {}
T[1] = dict(aria='Midi à +12 °C, la nuit à −5 °C',
 svg='<path class="l" d="M20 130H340"/><path class="l thin" d="M30 124V136"/><path class="l thin" d="M46 124V136"/><path class="l thin" d="M62 124V136"/><path class="l thin" d="M78 124V136"/><path class="l thin" d="M94 124V136"/><path class="l thin" d="M110 124V136"/><path class="l thin" d="M126 124V136"/><path class="l thin" d="M142 124V136"/><path class="l thin" d="M158 124V136"/><path class="l thin" d="M174 124V136"/><path class="l thin" d="M190 124V136"/><path class="l thin" d="M206 124V136"/><path class="l thin" d="M222 124V136"/><path class="l thin" d="M238 124V136"/><path class="l thin" d="M254 124V136"/><path class="l thin" d="M270 124V136"/><path class="l thin" d="M286 124V136"/><path class="l thin" d="M302 124V136"/><path class="l thin" d="M318 124V136"/><text x="30" y="155" text-anchor="middle">−6</text><text x="126" y="155" text-anchor="middle">0</text><text x="318" y="155" text-anchor="middle">12</text><circle class="c2" cx="46" cy="130" r="6"/><circle class="c1" cx="318" cy="130" r="6"/><path class="ladder" d="M46 110Q182 50 318 110"/><text class="q" x="182" y="70" text-anchor="middle">écart ?</text><g class="scn-rev"><text class="m3" x="182" y="200" text-anchor="middle">12 − (−5) = 12 + 5 = 17</text></g>',
 tease='Quel écart entre la nuit et midi ?', teaseAr='كم الفرق بين الليل والظهر؟',
 q='l’écart est de…', opts=['7 °C', '17 °C', '−7 °C'], rev='Soustraire −5, c’est ajouter 5 : 12 − (−5) = 17 °C.', revAr='طرح عدد هو جمع مقابله.',
 voix=['فالنهار اتناش، وفالليل ناقص خمسة، شحال الفرق؟'], qui=['سلمى'])
T[2] = dict(aria='Le produit (−2) × (−3) × (−1)',
 svg='<text x="180" y="90" text-anchor="middle">(−2) × (−3) × (−1)</text><text class="q" x="180" y="140" text-anchor="middle">signe ?</text><g class="scn-rev"><text class="m1" x="180" y="170" text-anchor="middle">trois signes − : impair</text><text class="m3" x="180" y="200" text-anchor="middle">= −6</text></g>',
 tease='Positif ou négatif ? Et combien ?', teaseAr='موجب أم سالب؟ وكم؟',
 q='le produit vaut…', opts=['+6', '−6', '−5'], rev='Trois facteurs négatifs : un nombre impair de signes −, donc le produit est négatif. 2 × 3 × 1 = 6 : on trouve −6.', revAr='عدد فردي من الإشارات السالبة يعطي جداء سالبًا.',
 voix=['ناقص جوج، في ناقص تلاتة، في ناقص واحد. موجب ولا ناقص؟'], qui=['إلياس'])
T[3] = dict(aria='Environ 37 millions d’habitants, écrit 3,7 × 10 puissance n',
 svg='<text x="180" y="80" text-anchor="middle">37 000 000</text><text x="180" y="120" text-anchor="middle">= 3,7 × 10ⁿ</text><text class="q" x="180" y="165" text-anchor="middle">n = ?</text><g class="scn-rev"><text class="m3" x="180" y="205" text-anchor="middle">virgule décalée de 7 rangs : 10⁷</text></g>',
 tease='Combien de zéros cache 10ⁿ ici ?', teaseAr='كم صفرًا يخفي 10ⁿ هنا؟',
 q='la puissance est…', opts=['10⁶', '10⁸', '10⁷'], rev='37 000 000 = 3,7 × 10 000 000 = 3,7 × 10⁷ : la virgule a sauté 7 rangs.', revAr='نعدّ الرتب التي قفزتها الفاصلة.',
 voix=['المغرب فيه تقريبا سبعة وتلاتين مليون نسمة. كتبناه تلاتة فاصلة سبعة في عشرة أس شحال؟'], qui=['سلمى'])
