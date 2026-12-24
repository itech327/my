"""Accroches et défis, 3AC triangles isométriques et semblables."""
LECON = 'maths-3ac-semblables'
T = {}
T[1] = dict(aria="Deux équerres dont les trois côtés ont les mêmes longueurs, l'une retournée",
 svg='<path class="l" d="M50 190H170L50 70Z"/><path class="ladder" d="M310 190H190L310 70Z"/><text x="110" y="210" text-anchor="middle">12</text><text x="30" y="135">12</text><text x="250" y="210" text-anchor="middle">12</text><text x="318" y="135">12</text><text class="q" x="180" y="60" text-anchor="middle">superposables ?</text><g class="scn-rev"><text class="m3" x="180" y="120" text-anchor="middle">3 côtés égaux → oui</text></g>',
 tease="Deux équerres aux mêmes côtés, l’une retournée. On peut les superposer ?", teaseAr="مثلثان قائمان بنفس الأضلاع، أحدهما مقلوب. هل ينطبقان؟",
 q="elles sont superposables…", opts=['toujours', 'jamais', 'seulement si on ne les retourne pas'], rev="Deux triangles dont les trois côtés sont égaux deux à deux sont isométriques : ils se superposent, quitte à en retourner un.", revAr="ثلاثة أضلاع متقايسة: المثلثان متقايسان.",
 voix=["جوج دلائل بنفس الجناب، وحدة مقلوبة. واش يجيو فوق بعضياتهم؟"], qui=['إلياس'])
T[2] = dict(aria="Une photo de 4 centimètres agrandie à 10 centimètres",
 svg='<rect class="l" x="40" y="120" width="60" height="45"/><rect class="ladder" x="150" y="50" width="150" height="112"/><text x="70" y="185" text-anchor="middle">4 cm</text><text x="225" y="185" text-anchor="middle">10 cm</text><text class="q" x="120" y="60">k ?</text><g class="scn-rev"><text class="m1" x="225" y="110" text-anchor="middle">10 ÷ 4</text><text class="m3" x="225" y="135" text-anchor="middle">k = 2,5</text></g>',
 tease="La photo passe de 4 cm à 10 cm de large. Par combien a-t-on multiplié ?", teaseAr="الصورة صار عرضها 10 بدل 4. في كم ضربنا؟",
 q="le rapport est…", opts=['2,5', '6', '0,4'], rev="k = 10 ÷ 4 = 2,5 : toutes les longueurs sont multipliées par 2,5 (et non augmentées de 6).", revAr="نسبة التكبير قسمة وليست فرقًا.",
 voix=["تصويرة عرضها ربعة سونتيم ولات عشرة، فشحال ضربناها؟"], qui=['سلمى'])
T[3] = dict(aria="Un plan de maison agrandi deux fois et la surface du sol",
 svg='<rect class="l" x="40" y="120" width="60" height="60"/><rect class="ladder" x="160" y="60" width="120" height="120"/><path class="l thin" d="M220 60V180M160 120H280"/><text x="70" y="200" text-anchor="middle">×1</text><text x="220" y="200" text-anchor="middle">×2</text><text class="q" x="120" y="60">aire ?</text><g class="scn-rev"><text class="m3" x="310" y="125" text-anchor="middle">×4</text></g>',
 tease="Côtés doublés. Le carrelage aussi doublé ?", teaseAr="الأضلاع مضاعفة. هل الزليج مضاعف أيضًا؟",
 q="l’aire est multipliée par…", opts=['2', '4', '8'], rev="Les aires sont multipliées par k² : 2² = 4. On voit quatre petits carrés dans le grand.", revAr="المساحات تُضرب في مربع النسبة.",
 voix=["الجناب ولاو جوج مرات. واش الزليج حتى هو جوج مرات؟"], qui=['إلياس'])
