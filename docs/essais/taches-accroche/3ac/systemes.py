"""Accroches et défis, 3AC systèmes."""
LECON = 'maths-3ac-systemes'
T = {}
T[1] = dict(aria="Deux additions au café : deux cafés et un jus 26 dirhams, un café et un jus 16 dirhams",
 svg='<text x="40" y="70">2 cafés + 1 jus = 26 DH</text><text x="40" y="110">1 café + 1 jus = 16 DH</text><text class="q" x="40" y="150">1 café = ?</text><g class="scn-rev"><text class="m1" x="40" y="185">différence : 1 café = 10 DH</text><text class="m3" x="40" y="215">jus = 6 DH</text></g>',
 tease="Deux tickets de café, deux totaux. Le prix d’un café est caché dedans.", teaseAr="تذكرتان من المقهى ومجموعان. ثمن القهوة مخبأ فيهما.",
 q="un café coûte…", opts=['8 DH', '10 DH', '13 DH'], rev="En retranchant la 2e ligne de la 1re, il reste 1 café = 10 DH ; puis jus = 16 − 10 = 6 DH.", revAr="نطرح السطر الثاني من الأول فيبقى ثمن قهوة واحدة.",
 voix=["جوج قهاوي وعصير بستة وعشرين درهم، وقهوة وعصير بستاش، شحال ثمن القهوة؟"], qui=['إلياس'])
T[2] = dict(aria="Une ferme avec des poules et des lapins : 20 têtes et 56 pattes",
 svg='<text x="180" y="70" text-anchor="middle" style="font-size:22px">20 têtes · 56 pattes</text><text x="110" y="120" text-anchor="middle">poules : 2 pattes</text><text x="260" y="120" text-anchor="middle">lapins : 4 pattes</text><text class="q" x="180" y="155" text-anchor="middle">lapins ?</text><g class="scn-rev"><text class="m1" x="180" y="185" text-anchor="middle">x + y = 20 ; 2x + 4y = 56</text><text class="m3" x="180" y="215" text-anchor="middle">8 lapins, 12 poules</text></g>',
 tease="Le fermier a compté 20 têtes et 56 pattes. Combien de lapins ?", teaseAr="عدّ الفلاح 20 رأسًا و56 رجلًا. كم أرنبًا؟",
 q="il y a…", opts=['8 lapins', '10 lapins', '14 lapins'], rev="x + y = 20 et 2x + 4y = 56 : en soustrayant 2 × (x + y) = 40, on trouve 2y = 16, donc y = 8 lapins.", revAr="نضع نظمة: عدد الرؤوس وعدد الأرجل.",
 voix=["الفلاح حسب عشرين راس وستة وخمسين رجل، بين الدجاج والقنية. شحال من قنية؟"], qui=['سلمى'])
T[3] = dict(aria="Deux droites qui se coupent dans un repère",
 svg='<path class="l thin" d="M40 200H330M60 220V20"/><path class="ladder" d="M60 190L230 40"/><path class="l" d="M60 60L300 200"/><text x="236" y="38">y = 2x + 1</text><text x="250" y="190">y = −x + 7</text><text class="q" x="160" y="96">?</text><g class="scn-rev"><circle class="c2 m1" cx="149" cy="112" r="7"/><text class="m3" x="160" y="140">(2 ; 5)</text></g>',
 tease="Deux routes droites se croisent. Le carrefour est la solution d’un système.", teaseAr="طريقان مستقيمان يتقاطعان. ملتقاهما هو حل نظمة.",
 q="le point commun est…", opts=['(2 ; 5)', '(3 ; 7)', '(1 ; 3)'], rev="2x + 1 = −x + 7 donne 3x = 6, x = 2, puis y = 5 : les droites se coupent en (2 ; 5).", revAr="نقطة التقاطع تحقق المعادلتين معًا.",
 voix=["جوج طرقان مستقيمين كيتلاقاو فبلاصة وحدة، فين هي هاد البلاصة؟"], qui=['إلياس'])
