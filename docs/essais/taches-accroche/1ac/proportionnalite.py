"""Accroches et défis, 1AC proportionnalité."""
LECON = 'maths-1ac-proportionnalite'
T = {}
T[1] = dict(aria='L’étiquette d’un marchand : 3 kg à 15 DH, 5 kg à 25 DH, 10 kg à 45 DH',
 svg='<rect class="l" x="60" y="50" width="240" height="110" rx="8"/><path class="l thin" d="M60 105H300M140 50V160M220 50V160"/><text x="100" y="85" text-anchor="middle">3 kg</text><text x="180" y="85" text-anchor="middle">5 kg</text><text x="260" y="85" text-anchor="middle">10 kg</text><text x="100" y="138" text-anchor="middle">15 DH</text><text x="180" y="138" text-anchor="middle">25 DH</text><text x="260" y="138" text-anchor="middle">45 DH</text><text class="q" x="180" y="195" text-anchor="middle">proportionnel ?</text><g class="scn-rev"><text class="m1" x="100" y="215" text-anchor="middle">÷ 5</text><text class="m2" x="180" y="215" text-anchor="middle">÷ 5</text><text class="m3" x="260" y="215" text-anchor="middle">÷ 4,5</text></g>',
 tease='Ce tableau est-il proportionnel ?', teaseAr='هل هذا الجدول تناسبي؟',
 q='le tableau est…', opts=['proportionnel', 'pas proportionnel', 'proportionnel au début seulement'], rev='15 ÷ 3 = 5 et 25 ÷ 5 = 5, mais 45 ÷ 10 = 4,5 : le coefficient change, ce n’est pas proportionnel.', revAr='المعامل يجب أن يبقى نفسه.',
 voix=['تلاتة كيلو ديال الليمون بخمستاش، خمسة بخمسة وعشرين، وعشرة بخمسة وربعين. واش هادشي متناسب؟'], qui=['إلياس'])
T[2] = dict(aria='Quatre pains à 6 DH, et dix pains à combien ?',
 svg='<ellipse class="c3" cx="70" cy="80" rx="22" ry="12" opacity=".75"/><ellipse class="c3" cx="120" cy="80" rx="22" ry="12" opacity=".75"/><ellipse class="c3" cx="170" cy="80" rx="22" ry="12" opacity=".75"/><ellipse class="c3" cx="220" cy="80" rx="22" ry="12" opacity=".75"/><text x="145" y="115" text-anchor="middle">4 pains : 6 DH</text><text x="145" y="160" text-anchor="middle">10 pains : ?</text><text class="q" x="300" y="160">?</text><g class="scn-rev"><text class="m1" x="290" y="60" text-anchor="middle">1 pain : 1,5</text><text class="m3" x="290" y="90" text-anchor="middle">10 × 1,5 = 15</text></g>',
 tease='Quatre pains coûtent 6 DH. Combien pour dix ?', teaseAr='أربعة أرغفة بـ 6 دراهم. كم ثمن عشرة؟',
 q='dix pains coûtent…', opts=['12 DH', '15 DH', '24 DH'], rev='Un pain coûte 6 ÷ 4 = 1,5 DH, donc dix coûtent 10 × 1,5 = 15 DH.', revAr='نمر بثمن الوحدة.',
 voix=['ربعة ديال الخبزات بستة دراهم، عشرة بشحال؟'], qui=['سلمى'])
T[3] = dict(aria='Un téléphone à 1 500 DH avec une remise de 20 %',
 svg='<rect class="l" x="140" y="30" width="80" height="150" rx="12"/><rect class="c2" x="150" y="45" width="60" height="110" opacity=".35"/><text x="180" y="205" text-anchor="middle">1 500 DH</text><text x="290" y="70" text-anchor="middle">− 20 %</text><text class="q" x="290" y="140" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="70" y="80" text-anchor="middle">20 % : 300</text><text class="m3" x="70" y="110" text-anchor="middle">1 200 DH</text></g>',
 tease='Soldes : −20 % sur un téléphone à 1 500 DH. Tu paies combien ?', teaseAr='تخفيض 20 % على هاتف بـ 1500 درهم. كم تدفع؟',
 q='tu paies…', opts=['1 480 DH', '300 DH', '1 200 DH'], rev='20 % de 1 500, c’est 1 500 × 20 ÷ 100 = 300 DH. On paie 1 500 − 300 = 1 200 DH.', revAr='20 في المئة من الثمن تُطرح.',
 voix=['تيليفون بألف وخمسمية درهم، وفيه صولد ديال عشرين فالمية. شحال غادي تخلص؟'], qui=['إلياس'])
