"""Accroches, 3AC chimie, pc-3ac-reactions-air."""
LECON = 'pc-3ac-reactions-air'
T = {}
T[1] = dict(aria='Un clou neuf et un clou rouillé sur une balance',
 svg='<path class="l" d="M60 60V170M50 60H70"/><path class="c1" opacity=".55" d="M250 60V170"/><path class="l" d="M250 60V170M240 60H260"/><text x="60" y="200" text-anchor="middle">neuf</text><text x="250" y="200" text-anchor="middle">rouillé</text><text class="q" x="155" y="120" text-anchor="middle">?</text><g class="scn-rev"><text class="m3" x="155" y="120" text-anchor="middle">plus lourd</text></g>',
 tease='Un clou rouille. Devient-il plus lourd ou plus léger ?', teaseAr='مسمار يصدأ. هل يصبح أثقل أم أخف؟',
 q='le clou rouillé est…', opts=['plus léger', 'plus lourd', 'pareil'], rev='Plus lourd : le fer a fixé du dioxygène de l’air (et un peu d’eau). Rien ne disparaît, quelque chose s’ajoute.', revAr='الحديد ثبّت ثنائي الأكسجين من الهواء.',
 voix=['واحد المسمار تصدا، واش غادي يولي تقيل، ولا خفيف، ولا بحال بحال؟'], qui=['إلياس'])
T[2] = dict(aria='Trois molécules de dioxyde de carbone',
 svg='<text x="180" y="90" text-anchor="middle" style="font-size:30px">3 CO₂</text><text class="q" x="180" y="150" text-anchor="middle">? atomes</text><g class="scn-rev"><text class="m3" x="180" y="150" text-anchor="middle">3 C + 6 O = 9</text></g>',
 tease='3 CO₂ : combien d’atomes en tout ?', teaseAr='<bdi dir="ltr">3 CO₂</bdi>: كم ذرة في المجموع؟',
 q='en tout…', opts=['3', '6', '9'], rev='Une molécule CO₂ : 1 C et 2 O, soit 3 atomes. Trois molécules : 9 atomes (3 C et 6 O).', revAr='المعامل يضرب الجزيئة كلها.',
 voix=['تلاتة ديال الجزيئات ديال ثنائي أكسيد الكربون، شحال من ذرة كاينة فيهم فالمجموع؟'], qui=['سلمى'])
T[3] = dict(aria='Une bougie qui brûle et diminue',
 svg='<rect class="l" x="150" y="80" width="60" height="110" rx="4"/><path class="c1" opacity=".7" d="M180 40Q165 62 180 78Q195 62 180 40Z"/><path class="l thin" d="M180 78V82"/><text class="q" x="290" y="120" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="290" y="90" text-anchor="middle">CO₂</text><text class="m3" x="290" y="130" text-anchor="middle">vapeur d’eau</text></g>',
 tease='Une bougie brûle et rapetisse. Sa matière disparaît-elle ?', teaseAr='شمعة تحترق وتصغر. هل تختفي مادتها؟',
 q='la matière de la bougie…', opts=['disparaît', 'part en gaz', 'devient seulement de l’eau'], rev='Elle réagit avec le dioxygène et part surtout en dioxyde de carbone et en vapeur d’eau. Les atomes sont conservés, la masse aussi.', revAr='الذرات تنحفظ والكتلة كذلك.',
 voix=['الشمعة كتشعل وكتصغار. واش المادة ديالها كتمشي وتختفي؟'], qui=['إلياس'])
