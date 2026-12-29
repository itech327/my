/* Carte de chapitre « الباب الموالي » · PC 3AC · L’électricité à la maison (loi d’Ohm, puissance, énergie, puis la vitesse moyenne).
   Les trois portes et le coffre : leçons Pro (créée le 13 décembre), sans « url ».
   Les portes 2 et 3 ouvrent les mêmes leçons que la carte « L’énergie », avec d’autres énigmes (le petit radiateur de Hamid).
   Fil rouge : le petit radiateur de la chambre : sa résistance, sa puissance, la facture de l’hiver, puis le trajet à vélo vers le collège.
   Valeurs vérifiées par test/verif-pc-3ac-electricite.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'pc-3ac-electricite',
  storageKey: 'bab_mowali_pc3ac_electricite_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'PC · 3AC · L’électricité à la maison',
  kickerAr: 'الفيزياء والكيمياء · الثالثة إعدادي · الكهرباء في المنزل',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'La vitesse moyenne',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [74, 49, 23], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    var RAD='<rect x="40" y="40" width="110" height="80" rx="10" fill="#2f2942" stroke="#aaa3bf" stroke-width="2"/>'+
      [0,1,2,3,4].map(function(i){return '<rect x="'+(52+i*19)+'" y="52" width="10" height="56" rx="4" fill="#f27b60" fill-opacity=".55"/>'}).join('')+
      '<path d="M150 80 h30 q10 0 10 10 v30 h20" fill="none" stroke="#f2eff9" stroke-width="2"/><rect x="210" y="112" width="14" height="16" rx="2" fill="#f2eff9"/>';
    return {
 radiateur:'<svg class="illu" '+W+'>'+RAD+T(268,50,'220 V','#ffcf5c',15,1)+T(268,74,'I = 2 A','#6ccdb6',15,1)+'<g class="scn-pre a-pulse">'+T(268,100,'R = ?','#f27b60',15,1)+'</g>'+T(95,140,'« 440 Ω », dit Hamid','#aaa3bf',11)+'<g class="scn-rev">'+T(268,100,'R = 220 ÷ 2 = 110 Ω','#ffcf5c',10,1)+'</g>'+'</svg>',
 etiquette:'<svg class="illu" '+W+'>'+RAD+
  '<rect x="226" y="30" width="80" height="58" rx="4" fill="#f2eff9"/>'+T(266,50,'220 V','#1e1a2b',12,1)+T(266,66,'2 A','#1e1a2b',12,1)+'<g class="scn-pre a-pulse">'+T(266,82,'… W ?','#f27b60',12,1)+'</g>'+
  T(266,112,'étiquette effacée','#aaa3bf',11)+'<g class="scn-rev">'+T(266,82,'440 W','#1e1a2b',12,1)+'</g>'+'</svg>',
 facture:'<svg class="illu" '+W+'>'+
  '<rect x="30" y="20" width="120" height="120" rx="6" fill="#f2eff9"/>'+T(90,42,'Facture','#1e1a2b',13,1)+
  '<line x1="44" y1="56" x2="136" y2="56" stroke="#aaa3bf"/>'+T(90,76,'1,20 DH / kWh','#1e1a2b',11)+'<g class="scn-pre a-pulse">'+T(90,104,'? DH','#f27b60',18,1)+'</g>'+
  T(236,52,'440 W','#ffcf5c',15,1)+T(236,76,'5 h par jour','#f2eff9',12)+T(236,96,'pendant 30 jours','#f2eff9',12)+'<g class="scn-pre">'+T(236,124,'combien en plus ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(90,104,'79,20 DH','#1e1a2b',13,1)+T(236,124,'66 kWh','#ffcf5c',12,1)+'</g>'+'</svg>',
 velo:'<svg class="illu" '+W+'><rect x="0" y="128" width="320" height="32" fill="#1e1a2b"/>'+
  '<circle cx="70" cy="110" r="18" fill="none" stroke="#f2eff9" stroke-width="3"/><circle cx="130" cy="110" r="18" fill="none" stroke="#f2eff9" stroke-width="3"/>'+
  '<path d="M70 110 l24 -30 h30 l6 30 M94 80 l12 30 h-36" fill="none" stroke="#9b92dc" stroke-width="3"/>'+
  '<line x1="40" y1="142" x2="290" y2="142" stroke="#ffcf5c" stroke-dasharray="6 6"/>'+T(165,156,'12 km en 40 min','#ffcf5c',11,1)+
  T(240,60,'« 30 km/h »,','#aaa3bf',12)+T(240,80,'dit Ahmed','#aaa3bf',12)+T(240,104,'vraiment ?','#f27b60',13,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "La résistance du radiateur vaut :", "qAr": "مقاومة المدفأة:", "o": [["440 Ω (220 × 2)", "440 Ω (220 × 2)"], ["110 Ω (220 ÷ 2)", "110 Ω (220 ÷ 2)"]], "cap": "R = U ÷ I = 110 Ω. 220 × 2 = 440, ce sont des watts.", "capAr": "R = U ÷ I = 110 Ω. و 220 × 2 = 440 هي واط."},id:'pc-3ac-loi-ohm',title:'La loi d’Ohm',ar:'قانون أوم',ill:'radiateur',
 hook:'Hamid branche le petit radiateur de sa chambre sur la prise de 220 V. L’ampèremètre indique 2 A. Hamid annonce : « Sa résistance fait 440 Ω, il suffit de multiplier ». A-t-il raison ?',
 hookAr:'يصل حميد المدفأة الصغيرة لغرفته بمأخذ 220 V. يشير الأمبيرمتر إلى 2 A. يعلن حميد: «مقاومتها 440 Ω، يكفي أن نضرب». هل هو محق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Pour un conducteur ohmique, U = R × I.',v:true,h:'U en volts, R en ohms, I en ampères.'},
   {s:'Deux résistances en série équivalent à leur somme : R = R₁ + R₂.',v:true,h:'Le même courant les traverse, les tensions s’additionnent.'},
   {s:'Brancher une résistance en dérivation augmente la résistance du circuit.',v:false,h:'En dérivation, le courant a deux chemins : la résistance équivalente diminue.'}]},
  {t:'num',title:'Exercice',q:'Une résistance de 100 Ω est branchée sur 12 V. Calcule l’intensité qui la traverse, en A.',
   ans:0.12,tol:0.001,unit:'A',ph:'en A',h:'I = U ÷ R = 12 ÷ 100.'},
  {t:'qcm',title:'Je fais seul',q:'Deux résistances de 10 Ω en série équivalent à :',
   o:['20 Ω','5 Ω','10 Ω'],a:0,h:'En série, R = R₁ + R₂.'}],
 reveal:'Hamid se trompe : il faut diviser. U = R × I donne R = U ÷ I = 220 ÷ 2 = 110 Ω. Multiplier 220 par 2 donne 440, mais ce n’est pas une résistance : c’est une puissance, en watts.',
 revealAr:'حميد مخطئ: يجب أن نقسم. U = R × I تعطي R = U ÷ I = 220 ÷ 2 = 110 Ω. ضرب 220 في 2 يعطي 440، لكنه ليس مقاومة: إنه قدرة بالواط.',
 cliff:'L’étiquette du radiateur est effacée : on lit seulement 220 V et 2 A. Quelle est sa puissance ?',
 cliffAr:'ملصق المدفأة ممسوح: نقرأ فقط 220 V و 2 A. ما قدرتها؟'},
{bet:{"q": "Avec 220 V et 2 A, le radiateur fait :", "qAr": "بـ 220 V و 2 A، المدفأة قدرتها:", "o": [["2 000 W", "2 000 W"], ["440 W", "440 W"]], "cap": "P = U × I = 440 W ; 2 000 W demanderaient environ 9 A.", "capAr": "P = U × I = 440 W؛ و 2 000 W تحتاج حوالي 9 A."},id:'pc-3ac-puissance-electrique',title:'La puissance électrique',ar:'القدرة الكهربائية',ill:'etiquette',
 key:{q:'Un radiateur traversé par 2 A sous 220 V a une résistance de :',o:['110 Ω','440 Ω','222 Ω'],a:0,h:'R = U ÷ I.'},
 hook:'L’étiquette du radiateur est effacée : on lit seulement 220 V et 2 A. Le vendeur dit qu’il fait 2 000 W, comme les gros radiateurs. Quelle est sa vraie puissance ?',
 hookAr:'ملصق المدفأة ممسوح: نقرأ فقط 220 V و 2 A. يقول البائع إن قدرتها 2 000 W مثل المدافئ الكبيرة. ما قدرتها الحقيقية؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Pour un appareil chauffant, P = U × I.',v:true,h:'P en watts, U en volts, I en ampères.'},
   {s:'1 kW = 100 W.',v:false,h:'1 kW = 1 000 W.'},
   {s:'Sous la même tension, l’appareil le plus puissant appelle le plus de courant.',v:true,h:'I = P ÷ U : si P augmente, I augmente.'}]},
  {t:'num',title:'Exercice',q:'Une bouilloire de 2 200 W est branchée sur 220 V. Quelle intensité la traverse, en A ?',
   ans:10,tol:0.01,unit:'A',ph:'en A',h:'I = P ÷ U = 2 200 ÷ 220.'},
  {t:'qcm',title:'Je fais seul',q:'Sous 220 V, lequel appelle le plus de courant ?',
   o:['un four de 2 000 W','une télévision de 100 W','une lampe de 60 W'],a:0,h:'Le plus puissant appelle le plus de courant.'}],
 reveal:'P = U × I = 220 × 2 = 440 W. C’est un petit radiateur, pas un 2 000 W : il faudrait 2 000 ÷ 220 ≈ 9 A pour 2 000 W. Les 440 du calcul de Hamid étaient donc des watts.',
 revealAr:'P = U × I = 220 × 2 = 440 W. إنها مدفأة صغيرة، لا مدفأة 2 000 W: كانت 2 000 W تحتاج إلى 2 000 ÷ 220 ≈ 9 A. إذن الـ 440 في حساب حميد كانت واطات.',
 cliff:'Cet hiver, Hamid laisse son radiateur de 440 W allumé 5 h par jour, pendant 30 jours. Le kWh coûte 1,20 DH. Combien ajoute-t-il à la facture ?',
 cliffAr:'هذا الشتاء يترك حميد مدفأته ذات 440 W مشتعلة 5 h في اليوم، طيلة 30 يوما. ثمن الكيلوواط ساعة 1,20 DH. كم يضيف إلى الفاتورة؟'},
{bet:{"q": "Ce radiateur coûte en un mois :", "qAr": "هذه المدفأة تكلف في شهر:", "o": [["environ 2,60 DH", "حوالي 2,60 DH"], ["environ 80 DH", "حوالي 80 DH"]], "cap": "0,44 kW × 150 h = 66 kWh, × 1,20 = 79,20 DH.", "capAr": "0,44 kW × 150 h = 66 kWh، × 1,20 = 79,20 DH."},id:'pc-3ac-energie-electrique',title:'L’énergie électrique',ar:'الطاقة الكهربائية',ill:'facture',
 key:{q:'Un radiateur de 220 V traversé par 2 A a une puissance de :',o:['440 W','110 W','2 000 W'],a:0,h:'P = U × I.'},
 hook:'Cet hiver, Hamid laisse son radiateur de 440 W allumé 5 h par jour, pendant 30 jours. Le kWh coûte 1,20 DH. Combien ce radiateur ajoute-t-il à la facture ? Plus ou moins que le prix d’un sandwich ?',
 hookAr:'هذا الشتاء يترك حميد مدفأته ذات 440 W مشتعلة 5 h في اليوم، طيلة 30 يوما. ثمن الكيلوواط ساعة 1,20 DH. كم تضيف هذه المدفأة إلى الفاتورة؟ أكثر أم أقل من ثمن شطيرة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'L’énergie consommée est E = P × t.',v:true,h:'Avec P en kW et t en h, E est en kWh.'},
   {s:'Le kWh est une unité d’énergie, pas de puissance.',v:true,h:'C’est la puissance d’un kW pendant une heure.'},
   {s:'Un appareil de 2 000 W allumé 30 min consomme 2 kWh.',v:false,h:'2 kW × 0,5 h = 1 kWh.'}]},
  {t:'num',title:'Exercice',q:'Un appareil de 1 000 W fonctionne 3 h. Quelle énergie consomme-t-il, en kWh ?',
   ans:3,tol:0.01,unit:'kWh',ph:'en kWh',h:'1 000 W = 1 kW, et E = 1 × 3.'},
  {t:'qcm',title:'Je fais seul',q:'Lequel consomme le plus d’énergie ?',
   o:['une lampe de 100 W pendant 10 h','un fer de 2 000 W pendant 15 min','une télévision de 60 W pendant 5 h'],a:0,h:'Calcule P × t : 1 kWh, 0,5 kWh et 0,3 kWh.'}],
 reveal:'Durée totale : 5 × 30 = 150 h. Énergie : E = 0,44 kW × 150 h = 66 kWh. Coût : 66 × 1,20 = 79,20 DH. Bien plus qu’un sandwich !',
 revealAr:'المدة الإجمالية: 5 × 30 = 150 h. الطاقة: E = 0,44 kW × 150 h = 66 kWh. الكلفة: 66 × 1,20 = 79,20 DH. أكثر بكثير من ثمن شطيرة!',
 cliff:'Pour économiser, Ahmed va au collège à vélo : 12 km en 40 minutes. Il dit qu’il roule à 30 km/h. Est-ce possible ?',
 cliffAr:'للاقتصاد يذهب أحمد إلى الإعدادية بالدراجة: 12 km في 40 دقيقة. يقول إنه يسير بسرعة 30 km/h. هل هذا ممكن؟'},
{id:'pc-3ac-vitesse-moyenne',chest:true,title:'Chapitre suivant : la vitesse moyenne',ar:'الفصل الموالي: السرعة المتوسطة',ill:'velo',
 key:{q:'Un radiateur de 440 W allumé 150 h consomme :',o:['66 kWh','66 000 kWh','6,6 kWh'],a:0,h:'0,44 kW × 150 h.'},
 hook:'Pour économiser, Ahmed va au collège à vélo : 12 km en 40 minutes. Il dit fièrement qu’il roule à 30 km/h. A-t-il bien calculé ? Attention aux minutes : une heure n’en a pas 100.',
 hookAr:'للاقتصاد يذهب أحمد إلى الإعدادية بالدراجة: 12 km في 40 دقيقة. يقول بفخر إنه يسير بسرعة 30 km/h. هل أحسن الحساب؟ انتبه إلى الدقائق: الساعة ليست 100 دقيقة.'}
  ],
  audio: ['audio/el3ac-bab1.mp3','audio/el3ac-bab2.mp3','audio/el3ac-bab3.mp3','audio/el3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Pour un conducteur ohmique, U = R × I.": "بالنسبة لموصل أومي، U = R × I.",
"U en volts, R en ohms, I en ampères.": "U بالفولط، R بالأوم، I بالأمبير.",
"Deux résistances en série équivalent à leur somme : R = R₁ + R₂.": "مقاومتان على التوالي تكافئان مجموعهما: R = R₁ + R₂.",
"Le même courant les traverse, les tensions s’additionnent.": "نفس التيار يمر فيهما، والتوترات تُجمع.",
"Brancher une résistance en dérivation augmente la résistance du circuit.": "تركيب مقاومة على التوازي يزيد مقاومة الدارة.",
"En dérivation, le courant a deux chemins : la résistance équivalente diminue.": "على التوازي يكون للتيار مساران: المقاومة المكافئة تنقص.",
"Une résistance de 100 Ω est branchée sur 12 V. Calcule l’intensité qui la traverse, en A.": "مقاومة 100 Ω مركبة على 12 V. احسب شدة التيار الذي يمر فيها بالأمبير.",
"Deux résistances de 10 Ω en série équivalent à :": "مقاومتان من 10 Ω على التوالي تكافئان:",
"En série, R = R₁ + R₂.": "على التوالي، R = R₁ + R₂.",
"Un radiateur traversé par 2 A sous 220 V a une résistance de :": "مدفأة يمر فيها 2 A تحت 220 V مقاومتها:",
"Pour un appareil chauffant, P = U × I.": "بالنسبة لجهاز تسخين، P = U × I.",
"P en watts, U en volts, I en ampères.": "P بالواط، U بالفولط، I بالأمبير.",
"1 kW = 100 W.": "1 kW = 100 W.",
"1 kW = 1 000 W.": "1 kW = 1 000 W.",
"Sous la même tension, l’appareil le plus puissant appelle le plus de courant.": "تحت نفس التوتر، الجهاز الأقوى يستهلك تيارا أكبر.",
"I = P ÷ U : si P augmente, I augmente.": "I = P ÷ U: إذا زادت P زادت I.",
"Une bouilloire de 2 200 W est branchée sur 220 V. Quelle intensité la traverse, en A ?": "غلّاية 2 200 W مركبة على 220 V. ما شدة التيار الذي يمر فيها بالأمبير؟",
"Sous 220 V, lequel appelle le plus de courant ?": "تحت 220 V، أيها يستهلك أكبر تيار؟",
"Le plus puissant appelle le plus de courant.": "الأقوى يستهلك أكبر تيار.",
"un four de 2 000 W": "فرن 2 000 W",
"une télévision de 100 W": "تلفاز 100 W",
"une lampe de 60 W": "مصباح 60 W",
"Un radiateur de 220 V traversé par 2 A a une puissance de :": "مدفأة 220 V يمر فيها 2 A قدرتها:",
"L’énergie consommée est E = P × t.": "الطاقة المستهلكة هي E = P × t.",
"Avec P en kW et t en h, E est en kWh.": "مع P بـ kW و t بالساعة، تكون E بـ kWh.",
"Le kWh est une unité d’énergie, pas de puissance.": "الكيلوواط ساعة وحدة للطاقة، وليس للقدرة.",
"C’est la puissance d’un kW pendant une heure.": "إنها قدرة kW واحد خلال ساعة.",
"Un appareil de 2 000 W allumé 30 min consomme 2 kWh.": "جهاز 2 000 W مشغّل 30 min يستهلك 2 kWh.",
"2 kW × 0,5 h = 1 kWh.": "2 kW × 0,5 h = 1 kWh.",
"Un appareil de 1 000 W fonctionne 3 h. Quelle énergie consomme-t-il, en kWh ?": "جهاز 1 000 W يشتغل 3 h. ما الطاقة التي يستهلكها بـ kWh؟",
"1 000 W = 1 kW, et E = 1 × 3.": "1 000 W = 1 kW، و E = 1 × 3.",
"Lequel consomme le plus d’énergie ?": "أيها يستهلك أكبر طاقة؟",
"Calcule P × t : 1 kWh, 0,5 kWh et 0,3 kWh.": "احسب P × t: 1 kWh و 0,5 kWh و 0,3 kWh.",
"une lampe de 100 W pendant 10 h": "مصباح 100 W خلال 10 h",
"un fer de 2 000 W pendant 15 min": "مكواة 2 000 W خلال 15 min",
"une télévision de 60 W pendant 5 h": "تلفاز 60 W خلال 5 h",
"Un radiateur de 440 W allumé 150 h consomme :": "مدفأة 440 W مشغلة 150 h تستهلك:",
"0,44 kW × 150 h.": "0,44 kW × 150 h."
});
