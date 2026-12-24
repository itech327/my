"""Accroches et défis, 3AC équations et inéquations."""
LECON = 'maths-3ac-equations'
T = {}
T[1] = dict(aria="Un produit de deux facteurs égal à zéro",
 svg='<text x="180" y="90" text-anchor="middle" style="font-size:30px">(x − 2)(x + 5) = 0</text><text class="q" x="180" y="135" text-anchor="middle">x = ?</text><g class="scn-rev"><text class="m1" x="110" y="180" text-anchor="middle">x − 2 = 0</text><text class="m2" x="250" y="180" text-anchor="middle">x + 5 = 0</text><text class="m3" x="180" y="215" text-anchor="middle">x = 2 ou x = −5</text></g>',
 tease="Un produit vaut zéro. Un seul facteur suffit… mais lequel ?", teaseAr="جداء يساوي صفرًا. يكفي عامل واحد… لكن أيّهما؟",
 q="les solutions sont…", opts=['x = 2 seulement', 'x = 2 ou x = −5', 'x = −2 ou x = 5'], rev="Un produit est nul si l’un des facteurs est nul : x − 2 = 0 ou x + 5 = 0, donc x = 2 ou x = −5.", revAr="الجداء منعدم إذا انعدم أحد عامليه.",
 voix=["جوج حوايج مضروبين فبعضياتهم كيعطيو صفر. شكون فيهم اللي صفر؟"], qui=['سلمى'])
T[2] = dict(aria="Un taxi : 7 dirhams de départ et 2 dirhams par kilomètre, avec 25 dirhams en poche",
 svg='<rect class="l" x="70" y="80" width="170" height="60" rx="14"/><circle class="l" cx="110" cy="148" r="14"/><circle class="l" cx="205" cy="148" r="14"/><text x="155" y="116" text-anchor="middle">7 DH + 2 DH/km</text><text x="290" y="70" text-anchor="middle">25 DH</text><text class="q" x="290" y="120" text-anchor="middle">km ?</text><g class="scn-rev"><text class="m1" x="180" y="190" text-anchor="middle">7 + 2x ≤ 25</text><text class="m3" x="180" y="218" text-anchor="middle">x ≤ 9</text></g>',
 tease="25 DH en poche. Jusqu’où le taxi peut-il t’emmener ?", teaseAr="معك 25 درهمًا. إلى أين يمكن أن يوصلك الطاكسي؟",
 q="on peut faire…", opts=['au plus 9 km', 'au plus 12 km', 'au plus 16 km'], rev="7 + 2x ≤ 25 donne 2x ≤ 18, donc x ≤ 9 : au plus 9 km.", revAr="نحل المتراجحة: المسافة لا تتجاوز 9 كيلومترات.",
 voix=["فجيبك خمسة وعشرين درهم. الطاكسي كياخد سبعة فالبداية وجوج دراهم فكل كيلومتر. حتى لفين توصل؟"], qui=['إلياس'])
T[3] = dict(aria="L'équation x au carré égale 5 x",
 svg='<text x="180" y="90" text-anchor="middle" style="font-size:32px">x² = 5x</text><text class="q" x="180" y="135" text-anchor="middle">x = ?</text><g class="scn-rev"><text class="m1" x="180" y="170" text-anchor="middle">x² − 5x = 0</text><text class="m2" x="180" y="195" text-anchor="middle">x(x − 5) = 0</text><text class="m3" x="180" y="220" text-anchor="middle">x = 0 ou x = 5</text></g>',
 tease="On divise les deux côtés par x et c’est fini ? Une solution risque de disparaître.", teaseAr="نقسم الطرفين على x وننتهي؟ قد يضيع حل.",
 q="les solutions sont…", opts=['x = 5', 'x = 0 ou x = 5', 'x = 0'], rev="On ne divise pas par x (il peut valoir 0) : x² − 5x = x(x − 5) = 0, donc x = 0 ou x = 5.", revAr="لا نقسم على x لأنه قد يكون صفرًا.",
 voix=["إكس أس جوج كيساوي خمسة إكس. قسمنا على إكس وصافي؟ حضي، ضاع ليك حل."], qui=['سلمى'])
