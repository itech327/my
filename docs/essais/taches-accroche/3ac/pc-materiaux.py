"""Accroches, 3AC chimie, pc-3ac-materiaux."""
LECON = 'pc-3ac-materiaux'
T = {}
T[1] = dict(aria='Deux cubes de même taille, l’un en aluminium de 27 grammes, l’autre en cuivre',
 svg='<rect class="l" x="50" y="80" width="90" height="90" rx="6"/><rect fill="#c8743a" opacity=".55" x="220" y="80" width="90" height="90" rx="6"/><rect class="l" x="220" y="80" width="90" height="90" rx="6"/><text x="95" y="130" text-anchor="middle">27 g</text><text x="95" y="200" text-anchor="middle">aluminium</text><text x="265" y="200" text-anchor="middle">cuivre</text><text class="q" x="265" y="130" text-anchor="middle">? g</text><text x="180" y="50" text-anchor="middle">même volume : 10 cm³</text><g class="scn-rev"><text class="m3" x="265" y="130" text-anchor="middle">89 g</text></g>',
 tease='Deux cubes de 10 cm³. L’aluminium pèse 27 g. Et le cuivre ?', teaseAr='مكعبان من <bdi dir="ltr">10 cm³</bdi>. الألومنيوم يزن <bdi dir="ltr">27 g</bdi>. والنحاس؟',
 q='le cube de cuivre pèse…', opts=['27 g', '89 g', '10 g'], rev='Même volume, mais pas la même matière : 8,9 g par cm³ pour le cuivre, 2,7 pour l’aluminium. 8,9 × 10 = 89 g.', revAr='نفس الحجم لكن ليس نفس المادة: الكتلة الحجمية تميز المادة.',
 voix=['جوج مكعبات بنفس الحجم. ديال الألومينيوم وزنو سبعة وعشرين غرام. واللي ديال النحاس، شحال غادي يوزن؟'], qui=['سلمى'])
T[2] = dict(aria='Une bague présentée comme de l’argent, 21 grammes pour 2 centimètres cubes',
 svg='<circle class="l" cx="120" cy="120" r="50"/><circle class="l" cx="120" cy="120" r="34"/><text x="120" y="200" text-anchor="middle">21 g · 2 cm³</text><text x="270" y="90" text-anchor="middle">argent :</text><text x="270" y="115" text-anchor="middle">10,5 g/cm³</text><text class="q" x="270" y="160" text-anchor="middle">vraie ?</text><g class="scn-rev"><text class="m1" x="270" y="160" text-anchor="middle">21 ÷ 2 = 10,5</text><text class="m3" x="270" y="190" text-anchor="middle">oui</text></g>',
 tease='Une bague « en argent » : 21 g pour 2 cm³. L’argent fait 10,5 g/cm³. Vraie ou fausse ?', teaseAr='خاتم « من الفضة »: <bdi dir="ltr">21 g</bdi> لـ <bdi dir="ltr">2 cm³</bdi>. الفضة <bdi dir="ltr">10,5 g/cm³</bdi>. حقيقي أم مزيف؟',
 q='la bague est…', opts=['vraie', 'fausse', 'impossible à dire'], rev='ρ = 21 ÷ 2 = 10,5 g/cm³ : exactement la valeur de l’argent. La masse volumique est une carte d’identité de la matière.', revAr='الكتلة الحجمية بطاقة تعريف المادة.',
 voix=['خاتم قالو عليه ديال الفضة، وزنو واحد وعشرين غرام، والحجم ديالو جوج سنتيمتر مكعب. واش بصح فضة، ولا مزور؟'], qui=['إلياس'])
T[3] = dict(aria='Une famille qui boit deux canettes par jour pendant un an',
 svg='<rect class="l" x="60" y="70" width="40" height="80" rx="8"/><rect class="l" x="110" y="70" width="40" height="80" rx="8"/><text x="105" y="180" text-anchor="middle">2 par jour · 365 jours</text><text x="270" y="100" text-anchor="middle">13,5 g</text><text x="270" y="124" text-anchor="middle">chacune</text><text class="q" x="270" y="170" text-anchor="middle">? kg</text><g class="scn-rev"><text class="m3" x="270" y="170" text-anchor="middle">≈ 10 kg</text></g>',
 tease='Deux canettes par jour, toute l’année : combien de kg d’aluminium à la poubelle ?', teaseAr='علبتان يوميا طوال السنة: كم كيلوغراما من الألومنيوم في القمامة؟',
 q='en un an, environ…', opts=['1 kg', '10 kg', '100 kg'], rev='2 × 365 × 13,5 = 9 855 g, presque 10 kg d’aluminium : de quoi refaire environ 730 canettes en le recyclant.', revAr='حوالي عشرة كيلوغرامات يمكن تدويرها.',
 voix=['جوج كانيطات فالنهار، العام كامل. شحال من كيلو ديال الألومينيوم كيمشي للزبل؟'], qui=['سلمى'])
