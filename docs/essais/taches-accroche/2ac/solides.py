"""Accroches et défis, 2AC prisme droit et cône."""
LECON = 'maths-2ac-solides'
T = {}
T[1] = dict(
 aria="Une tente en forme de prisme : triangle de base 2 m et de hauteur 1,5 m, longueur 3 m",
 svg='<path class="l" d="M50 165L110 75L170 165Z"/><path class="l" d="M110 75L260 45L320 135L170 165"/><path class="l thin" d="M110 75V165"/><text x="110" y="188" text-anchor="middle">2 m</text><text x="114" y="156">1,5 m</text><text x="262" y="175" text-anchor="middle">3 m</text><text class="q" x="225" y="112" text-anchor="middle">V ?</text><g class="scn-rev"><text class="m1" x="180" y="22" text-anchor="middle">B = 2 × 1,5 ÷ 2 = 1,5 m²</text><text class="m2" x="180" y="218" text-anchor="middle">V = 1,5 × 3 = 4,5 m³</text></g>',
 tease="Une tente triangulaire : combien d’air y a-t-il à l’intérieur ?",
 teaseAr="خيمة على شكل موشور: كم من الهواء بداخلها؟",
 q="le volume est…", opts=['9 m³', '6,5 m³', '4,5 m³'],
 rev="La base est un triangle : B = 1,5 m². Puis V = B × 3 = 4,5 m³. 9 m³ serait la boîte rectangulaire entière.",
 revAr="القاعدة مثلث، فلا ننسى القسمة على 2.",
 voix=["خيمة على شكل مثلث. مترين فالقاعدة، متر ونص فالعلو، وتلاتة متر فالطول. شحال فيها ديال الهوا؟"], qui=['سلمى'])

T[2] = dict(
 aria="Une boîte de base 4 cm sur 3 cm et de hauteur 10 cm, à habiller sur les côtés seulement",
 svg='<path class="l" d="M110 60H190V200H110ZM190 60L230 40V180L190 200M110 60L150 40H230"/><text x="150" y="220" text-anchor="middle">4 cm</text><text x="232" y="205">3 cm</text><text x="52" y="135">10 cm</text><text class="q" x="290" y="120" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="296" y="70" text-anchor="middle">P = 14 cm</text><text class="m2" x="296" y="105" text-anchor="middle">14 × 10</text><text class="m3" x="296" y="140" text-anchor="middle">= 140 cm²</text></g>',
 tease="Une étiquette fait tout le tour de la boîte, sans le dessus ni le dessous. Quelle surface ?",
 teaseAr="ملصق يحيط بجوانب العلبة فقط. ما مساحته؟",
 q="l’aire latérale est…", opts=['140 cm²', '120 cm²', '70 cm²'],
 rev="On déroule les quatre côtés : un grand rectangle de 14 cm sur 10 cm. 120 serait le volume.",
 revAr="المساحة الجانبية = محيط القاعدة × الارتفاع.",
 voix=["بغيتي تلصق الكاغيط غير على الجناب ديال العلبة. شحال خاصك؟ وما تخلطش مع الحجم!"], qui=['إلياس'])

T[3] = dict(
 aria="Un cylindre et un cône de même base et de même hauteur ; le cylindre contient 300 centimètres cubes",
 svg='<ellipse class="l" cx="90" cy="60" rx="55" ry="14"/><path class="l" d="M35 60V170M145 60V170M35 170A55 14 0 0 0 145 170"/><ellipse class="l" cx="260" cy="60" rx="55" ry="14"/><path class="l" d="M205 60L260 182L315 60"/><text x="90" y="125" text-anchor="middle">300 cm³</text><text class="q" x="260" y="105" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="260" y="105" text-anchor="middle">300 ÷ 3</text><text class="m2" x="180" y="215" text-anchor="middle">cône = 100 cm³</text></g>',
 tease="Même ouverture, même hauteur. Le cône contient-il la moitié du cylindre ?",
 teaseAr="الفوهة نفسها والعلو نفسه. هل يسع المخروط نصف الأسطوانة؟",
 q="le cône contient…", opts=['150 cm³', '100 cm³', '300 cm³'],
 rev="Il faut trois cônes pleins pour remplir le cylindre : 300 ÷ 3 = 100 cm³.",
 revAr="حجم المخروط ثلث حجم الأسطوانة.",
 voix=["نفس الفم ونفس العلو. الأسطوانة هازة تلاتمية. والمخروط؟ النص؟ واش متأكد؟"], qui=['سلمى'])
