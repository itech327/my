"""Accroches, 3AC chimie, pc-3ac-metaux-acides."""
LECON = 'pc-3ac-metaux-acides'
T = {}
T[1] = dict(aria='Une casserole en cuivre et une casserole en aluminium avec du vinaigre fort',
 svg='<path class="l" d="M40 90H150V170H40Z M150 110H190"/><path class="l" d="M210 90H320V170H210Z M320 110H350"/><text x="95" y="200" text-anchor="middle">cuivre</text><text x="265" y="200" text-anchor="middle">aluminium</text><text class="q" x="180" y="60" text-anchor="middle">attaquée ?</text><g class="scn-rev"><text class="m3" x="265" y="60" text-anchor="middle">celle-ci</text></g>',
 tease='Un acide fort dans une casserole en cuivre et une en aluminium. Laquelle est attaquée ?', teaseAr='حمض قوي في قدر من النحاس وآخر من الألومنيوم. أيهما يتآكل؟',
 q='est attaquée…', opts=['le cuivre', 'l’aluminium', 'aucune'], rev='L’aluminium réagit avec les ions H⁺ et dégage du dihydrogène ; le cuivre ne réagit pas avec l’acide chlorhydrique dilué.', revAr='الألومنيوم يتفاعل مع الأيونات H⁺، والنحاس لا يتفاعل.',
 voix=['حمض قوي فطاوة ديال النحاس، وطاوة ديال الألومينيوم. شكون فيهم غادي يتاكل؟'], qui=['إلياس'])
T[2] = dict(aria='Un tube dans lequel la soude forme un précipité bleu',
 svg='<rect class="l" x="150" y="40" width="60" height="150" rx="28"/><path fill="#3a7fc2" opacity=".85" d="M152 140H208V170Q180 192 152 170Z"/><text x="180" y="30" text-anchor="middle">+ soude</text><text class="q" x="290" y="120" text-anchor="middle">métal ?</text><g class="scn-rev"><text class="m3" x="290" y="120" text-anchor="middle">Cu²⁺</text></g>',
 tease='Quelques gouttes de soude : un précipité bleu apparaît. Quel métal était dissous ?', teaseAr='بضع قطرات من الصودا: يظهر راسب أزرق. أي فلز كان مذابا؟',
 q='le métal est…', opts=['le fer', 'le cuivre', 'le zinc'], rev='Précipité bleu : ions cuivre II, Cu²⁺. Le fer II donnerait du vert, le zinc du blanc.', revAr='الراسب الأزرق يدل على أيونات النحاس Cu²⁺.',
 voix=['زدنا شي نقيطات ديال الصودا، وبان راسب زرق. أشمن معدن كان دايب فالمحلول؟'], qui=['سلمى'])
T[3] = dict(aria='Deux atomes d’aluminium qui réagissent avec un acide',
 svg='<circle class="l" cx="70" cy="110" r="22"/><circle class="l" cx="125" cy="110" r="22"/><text x="70" y="116" text-anchor="middle">Al</text><text x="125" y="116" text-anchor="middle">Al</text><path class="l thin" d="M160 110H220M210 103L222 110L210 117"/><text class="q" x="285" y="118" text-anchor="middle">? H₂</text><g class="scn-rev"><text class="m3" x="285" y="118" text-anchor="middle">3 H₂</text></g>',
 tease='2 atomes d’aluminium réagissent avec l’acide. Combien de molécules H₂ ?', teaseAr='ذرتا ألومنيوم تتفاعلان مع الحمض. كم جزيئة H₂؟',
 q='il se forme…', opts=['1 H₂', '2 H₂', '3 H₂'], rev='2 Al + 6 H⁺ → 2 Al³⁺ + 3 H₂ : chaque Al³⁺ porte 3 charges, il faut 6 H⁺, qui donnent 3 H₂.', revAr='انحفاظ الذرات والشحن: 3 جزيئات H₂.',
 voix=['جوج ذرات ديال الألومينيوم تفاعلو مع الحمض. شحال من جزيئة ديال الهيدروجين غادي تخرج؟'], qui=['إلياس'])
