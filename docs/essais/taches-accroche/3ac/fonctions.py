"""Accroches et défis, 3AC fonctions linéaires et affines."""
LECON = 'maths-3ac-fonctions'
T = {}
T[1] = dict(aria="Des oranges : 3 kilos pour 18 dirhams, combien pour 7 kilos",
 svg='<g class="c2"><circle cx="80" cy="120" r="22"/><circle cx="125" cy="120" r="22"/><circle cx="102" cy="85" r="22"/></g><text x="102" y="170" text-anchor="middle">3 kg → 18 DH</text><text class="q" x="260" y="120" text-anchor="middle">7 kg → ?</text><g class="scn-rev"><text class="m1" x="260" y="160" text-anchor="middle">1 kg → 6 DH</text><text class="m3" x="260" y="190" text-anchor="middle">7 kg → 42 DH</text></g>',
 tease="Au souk, le prix des oranges suit une règle simple. Laquelle ?", teaseAr="في السوق، ثمن البرتقال يتبع قاعدة بسيطة. ما هي؟",
 q="7 kg coûtent…", opts=['42 DH', '36 DH', '21 DH'], rev="Le prix est proportionnel : f(x) = 6x, donc f(7) = 42 DH.", revAr="دالة خطية معاملها 6.",
 voix=["تلاتة كيلو ديال الليمون بتمنطاش درهم. سبعة كيلو بشحال؟"], qui=['إلياس'])
T[2] = dict(aria="Un forfait téléphone : 50 dirhams par mois plus 0,5 dirham par minute",
 svg='<rect class="l" x="130" y="30" width="100" height="170" rx="14"/><text x="180" y="90" text-anchor="middle">50 DH</text><text x="180" y="115" text-anchor="middle">+ 0,5 DH/min</text><text class="q" x="300" y="170" text-anchor="middle">100 min ?</text><g class="scn-rev"><text class="m1" x="300" y="90" text-anchor="middle">50 + 0,5 × 100</text><text class="m3" x="300" y="120" text-anchor="middle">= 100 DH</text></g>',
 tease="Un forfait à 50 DH, puis 0,5 DH la minute. 100 minutes, ça coûte combien en tout ?", teaseAr="اشتراك بـ50 درهمًا ثم نصف درهم للدقيقة. كم تكلف 100 دقيقة؟",
 q="la facture est…", opts=['50 DH', '100 DH', '150 DH'], rev="f(x) = 0,5x + 50 : f(100) = 50 + 50 = 100 DH. Ce n’est pas proportionnel à cause des 50 DH fixes.", revAr="دالة تآلفية: جزء ثابت زائد جزء متغير.",
 voix=["الفورفي بخمسين درهم، وزايد نص درهم فكل دقيقة. مية دقيقة بشحال؟"], qui=['سلمى'])
T[3] = dict(aria="Deux trajets en car : 10 kilomètres pour 20 dirhams et 30 kilomètres pour 40 dirhams",
 svg='<path class="l thin" d="M40 200H330M60 220V20"/><circle class="c1" cx="110" cy="150" r="6"/><circle class="c1" cx="210" cy="100" r="6"/><path class="ladder" d="M60 175L320 45"/><text x="118" y="170">(10 ; 20)</text><text x="218" y="120">(30 ; 40)</text><text class="q" x="255" y="30" text-anchor="middle">50 km ?</text><g class="scn-rev"><text class="m1" x="150" y="50" text-anchor="middle">f(x) = x + 10</text><text class="m3" x="150" y="75" text-anchor="middle">f(50) = 60 DH</text></g>',
 tease="Deux billets de car, deux prix. Combien pour 50 km ?", teaseAr="تذكرتا حافلة وثمنان. كم ثمن 50 كيلومترًا؟",
 q="50 km coûtent…", opts=['60 DH', '100 DH', '50 DH'], rev="a = (40 − 20) / (30 − 10) = 1 et b = 20 − 10 = 10 : f(x) = x + 10, donc f(50) = 60 DH.", revAr="نحسب المعامل ثم الأرتوب عند الأصل.",
 voix=["عشرة كيلومترات بعشرين درهم، وتلاتين بربعين. خمسين كيلومتر بشحال؟"], qui=['إلياس'])
