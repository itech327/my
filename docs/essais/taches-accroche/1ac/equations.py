"""Accroches et défis, 1AC équations."""
LECON = 'maths-1ac-equations'
T = {}
T[1] = dict(aria='Une balance : à gauche un porte-monnaie inconnu et 15 DH, à droite 42 DH',
 svg='<path class="l" d="M180 160L160 195H200Z"/><path class="l" d="M60 160H300"/><path class="l thin" d="M60 160V130H130V160M230 160V130H300V160"/><text x="95" y="150" text-anchor="middle">? + 15</text><text x="265" y="150" text-anchor="middle">42 DH</text><text class="q" x="95" y="110" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="180" y="50" text-anchor="middle">x + 15 = 42</text><text class="m3" x="180" y="80" text-anchor="middle">x = 42 − 15 = 27 DH</text></g>',
 tease='On t’a donné 15 DH, tu as maintenant 42 DH. Et avant ?', teaseAr='أعطيت 15 درهمًا فصار معك 42. وقبل ذلك؟',
 q='au départ, tu avais…', opts=['57 DH', '27 DH', '42 DH'], rev='x + 15 = 42 : on enlève 15 des deux côtés, x = 27 DH.', revAr='نطرح 15 من الطرفين.',
 voix=['زادتك ماما خمستاش درهم، وولا عندك تنين وربعين. شحال كان عندك؟'], qui=['إلياس'])
T[2] = dict(aria='Six pots de yaourt sur un plateau de la balance, 21 DH sur l’autre',
 svg='<path class="l" d="M180 160L160 195H200Z"/><path class="l" d="M60 160H300"/><path class="l thin" d="M60 160V130H130V160M230 160V130H300V160"/><text x="95" y="150" text-anchor="middle">6 × ?</text><text x="265" y="150" text-anchor="middle">21 DH</text><text class="q" x="95" y="110" text-anchor="middle">?</text><g class="scn-rev"><text class="m1" x="180" y="50" text-anchor="middle">6x = 21</text><text class="m3" x="180" y="80" text-anchor="middle">x = 21 ÷ 6 = 3,5 DH</text></g>',
 tease='Le paquet de six yaourts coûte 21 DH. Et un seul ?', teaseAr='علبة ستة ياغورت بـ 21 درهمًا. وكم الواحد؟',
 q='un yaourt coûte…', opts=['4 DH', '15 DH', '3,5 DH'], rev='6x = 21 : on divise les deux côtés par 6, x = 3,5 DH.', revAr='نقسم الطرفين على 6.',
 voix=['باكية فيها ستة ديال الدانون بواحد وعشرين درهم، الواحد بشحال؟'], qui=['سلمى'])
T[3] = dict(aria='Un compteur de taxi : 5 DH au départ et 2 DH par kilomètre, total 19 DH',
 svg='<rect class="l" x="110" y="40" width="140" height="70" rx="10"/><text x="180" y="72" text-anchor="middle">5 + 2 × ? km</text><text x="180" y="98" text-anchor="middle">= 19 DH</text><path class="l thin" d="M40 170H320"/><path class="ladder" d="M60 160H280"/><text class="q" x="300" y="150">?</text><g class="scn-rev"><text class="m1" x="180" y="140" text-anchor="middle">2x = 19 − 5 = 14</text><text class="m3" x="180" y="200" text-anchor="middle">x = 7 km</text></g>',
 tease='Tu as payé 19 DH au taxi. Combien de kilomètres ?', teaseAr='دفعت 19 درهمًا للطاكسي. كم كيلومترًا؟',
 q='le trajet fait…', opts=['7 km', '9,5 km', '12 km'], rev='5 + 2x = 19 : on enlève 5, 2x = 14, puis on divise par 2 : x = 7 km.', revAr='خطوتان: نطرح ثم نقسم.',
 voix=['الطاكسي: خمسة دراهم فاللول وجوج دراهم فكل كيلومتر. خلصتي تسعتاش. شحال من كيلومتر؟'], qui=['إلياس'])
