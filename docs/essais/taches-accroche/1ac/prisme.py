"""Accroches et défis, 1AC volumes."""
LECON = 'maths-1ac-prisme'
T = {}
T[1] = dict(aria='Un aquarium de 50 cm sur 30 cm sur 40 cm',
 svg='<path class="l" d="M70 90H250V200H70Z"/><path class="l" d="M70 90L110 60H290L250 90M290 60V170L250 200"/><path class="c2" d="M72 120H248V198H72Z" opacity=".35"/><text x="160" y="218" text-anchor="middle">50 cm</text><text x="285" y="200">30</text><text x="45" y="150">40</text><text class="q" x="330" y="120">?</text><g class="scn-rev"><text class="m1" x="160" y="40" text-anchor="middle">50 × 30 × 40 = 60 000 cm³</text><text class="m3" x="160" y="160" text-anchor="middle">= 60 L</text></g>',
 tease='Combien de litres d’eau dans l’aquarium plein ?', teaseAr='كم لترًا في الحوض ممتلئًا؟',
 q='il contient…', opts=['6 L', '60 L', '120 L'], rev='V = 50 × 30 × 40 = 60 000 cm³, et 1 L = 1 000 cm³ : 60 L.', revAr='اللتر هو 1000 سم³.',
 voix=['حوض ديال الحوت، خمسين على تلاتين على ربعين سونتيم. شحال من لتر كيدّي؟'], qui=['سلمى'])
T[2] = dict(aria='Une tente en prisme : triangle de base 2 m et de hauteur 1,5 m, longueur 3 m',
 svg='<path class="l" d="M60 190L140 80L220 190Z"/><path class="l" d="M140 80L270 50L350 160L220 190M270 50"/><path class="l thin" d="M140 80V190"/><text x="140" y="210" text-anchor="middle">2 m</text><text x="100" y="168">1,5 m</text><text x="300" y="190">3 m</text><text class="q" x="300" y="100">?</text><g class="scn-rev"><text class="m1" x="80" y="50" text-anchor="middle">base : 2 × 1,5 ÷ 2 = 1,5</text><text class="m3" x="80" y="75" text-anchor="middle">V = 1,5 × 3 = 4,5 m³</text></g>',
 tease='Quel volume d’air dans la tente ?', teaseAr='كم حجم الهواء داخل الخيمة؟',
 q='le volume est…', opts=['9 m³', '4,5 m³', '6,5 m³'], rev='Aire du triangle : 2 × 1,5 ÷ 2 = 1,5 m². Volume : 1,5 × 3 = 4,5 m³.', revAr='الحجم = مساحة القاعدة × الارتفاع.',
 voix=['خيمة على شكل مثلث، القاعدة جوج ميترو والعلو ميترو ونص، والطول تلاتة، شحال الحجم؟'], qui=['إلياس'])
T[3] = dict(aria='Une canette en cylindre : rayon 3 cm, hauteur 12 cm',
 svg='<ellipse class="l" cx="180" cy="50" rx="45" ry="12"/><path class="l" d="M135 50V190M225 50V190"/><path class="l" d="M135 190A45 12 0 0 0 225 190"/><path class="l thin" d="M180 50H225"/><text x="202" y="44" text-anchor="middle">3</text><text x="240" y="125">12 cm</text><text class="q" x="300" y="80">?</text><g class="scn-rev"><text class="m1" x="70" y="100" text-anchor="middle">3,14 × 3 × 3 × 12</text><text class="m3" x="70" y="125" text-anchor="middle">≈ 339 cm³</text></g>',
 tease='Combien de boisson dans la canette ?', teaseAr='كم من المشروب في العلبة؟',
 q='la canette contient environ…', opts=['339 mL', '113 mL', '1 L'], rev='V = π × r² × h ≈ 3,14 × 9 × 12 ≈ 339 cm³, soit environ 339 mL.', revAr='حجم الأسطوانة: π × r² × h.',
 voix=['كانيط، الشعاع تلاتة سونتيم والعلو اتناش، شحال فيها؟'], qui=['سلمى'])
