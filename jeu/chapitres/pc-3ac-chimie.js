/* Carte de chapitre « الباب الموالي » · PC 3AC · La maison d’Essaouira (oxydation des métaux, pH, métaux et acides, puis les tests d’ions).
   Les trois portes et le coffre : leçons Pro (créées le 14 décembre ; porte 3 et coffre depuis le 14 décembre), sans « url ».$
   Fil rouge : la maison au bord de la mer : le portail qui rouille, le vinaigre pour le nettoyer, les bulles sur le clou, puis la solution qui verdit.
   Valeurs vérifiées par test/verif-pc-3ac-chimie.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'pc-3ac-chimie',
  storageKey: 'bab_mowali_pc3ac_chimie_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'PC · 3AC · La maison d’Essaouira',
  kickerAr: 'الفيزياء والكيمياء · الثالثة إعدادي · دار الصويرة',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Les tests d’identification des ions',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [73, 45, 20], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 portail:'<svg class="illu" '+W+'>'+
  '<path d="M0 140 q40 -12 80 0 t80 0 t80 0 t80 0" fill="none" stroke="#9b92dc" stroke-width="3"/>'+
  [0,1,2,3,4,5].map(function(i){return '<line x1="'+(70+i*18)+'" y1="40" x2="'+(70+i*18)+'" y2="124" stroke="'+(i%2?'#f27b60':'#aaa3bf')+'" stroke-width="5"/>'}).join('')+
  '<line x1="62" y1="48" x2="168" y2="48" stroke="#aaa3bf" stroke-width="4"/><line x1="62" y1="116" x2="168" y2="116" stroke="#aaa3bf" stroke-width="4"/>'+
  [[80,70],[116,94],[150,60],[96,104]].map(function(p){return '<circle class="a-pulse" cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="#f27b60" fill-opacity=".7"/>'}).join('')+
  T(250,56,'100 g de fer','#aaa3bf',12,1)+T(250,80,'→ rouille :','#aaa3bf',12)+'<g class="scn-pre">'+T(250,104,'plus ou moins lourd ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(250,104,'143 g : + l’oxygène','#ffcf5c',12,1)+'</g>'+'</svg>',
 ph:'<svg class="illu" '+W+'>'+
  '<defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#f27b60"/><stop offset=".5" stop-color="#6ccdb6"/><stop offset="1" stop-color="#9b92dc"/></linearGradient></defs>'+
  '<rect x="30" y="90" width="260" height="16" rx="8" fill="url(#phg)"/>'+
  [[0,'0'],[7,'7'],[14,'14']].map(function(p){var x=30+p[0]*260/14;return T(x,124,p[1],'#f2eff9',11,1)}).join('')+
  [[3,'vinaigre','#f27b60'],[7,'eau pure','#6ccdb6'],[12,'javel','#9b92dc']].map(function(p){var x=30+p[0]*260/14;return '<line x1="'+x+'" y1="84" x2="'+x+'" y2="62" stroke="'+p[2]+'" stroke-width="2"/>'+T(x,56,p[1],p[2],11,1)}).join('')+
  T(160,30,'pH','#ffcf5c',16,1)+'<g class="scn-pre">'+T(160,148,'et si on dilue le vinaigre ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+'<path d="M'+(30+3*260/14)+' 78 Q'+(30+5*260/14)+' 66 '+(30+6.8*260/14)+' 78" fill="none" stroke="#ffcf5c" stroke-width="2"/>'+T(160,148,'il monte vers 7, sans le dépasser','#ffcf5c',11,1)+'</g>'+'</svg>',
 bulles:'<svg class="illu" '+W+'>'+
  '<path d="M110 30 v96 a14 14 0 0 0 28 0 v-96" fill="#6ccdb6" fill-opacity=".2" stroke="#f2eff9" stroke-width="2"/>'+
  '<line x1="124" y1="56" x2="124" y2="128" stroke="#aaa3bf" stroke-width="4"/>'+
  [[118,110],[130,96],[120,82],[129,70],[122,60]].map(function(p,i){return '<circle class="a-rise'+(i%3?' d'+(i%3):'')+'" cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="none" stroke="#f2eff9"/>'}).join('')+
  T(124,22,'acide chlorhydrique','#6ccdb6',11,1)+T(240,64,'des bulles !','#ffcf5c',14,1)+'<g class="scn-pre">'+T(240,90,'quel gaz ?','#f27b60',13,1)+'</g>'+T(240,116,'(une flamme fait « pop »)','#aaa3bf',10)+'<g class="scn-rev">'+T(240,90,'H₂ : dihydrogène','#ffcf5c',12,1)+'</g>'+'</svg>',
 ions:'<svg class="illu" '+W+'>'+
  '<path d="M70 30 v90 a14 14 0 0 0 28 0 v-90" fill="#6ccdb6" fill-opacity=".35" stroke="#f2eff9" stroke-width="2"/>'+
  '<path d="M190 30 v90 a14 14 0 0 0 28 0 v-90" fill="#6ccdb6" fill-opacity=".35" stroke="#f2eff9" stroke-width="2"/>'+
  '<ellipse cx="204" cy="118" rx="10" ry="8" fill="#6ccdb6"/>'+
  T(84,150,'solution du clou','#aaa3bf',10)+T(204,150,'+ soude','#aaa3bf',10)+T(148,80,'→','#f2eff9',20,1)+
  T(270,60,'précipité','#6ccdb6',12,1)+T(270,78,'vert','#6ccdb6',12,1)+T(270,104,'quel ion ?','#f27b60',13,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "100 g de fer complètement rouillé pèsent :", "qAr": "100 g من الحديد الصدئ كليا تزن:", "o": [["moins de 100 g", "أقل من 100 g"], ["plus de 100 g", "أكثر من 100 g"]], "cap": "Le fer a fixé l’oxygène de l’air : environ 143 g.", "capAr": "ثبت الحديد أكسجين الهواء: حوالي 143 g."},id:'pc-3ac-metaux-oxydation',title:'L’oxydation des métaux',ar:'أكسدة الفلزات',ill:'portail',
 hook:'Le portail en fer de la maison d’Essaouira, au bord de la mer, rouille en quelques mois. Le voisin pèse un vieux morceau de fer de 100 g complètement rouillé : il trouve environ 143 g. D’où viennent les 43 g en plus ?',
 hookAr:'باب الحديد في دار الصويرة، قرب البحر، يصدأ في بضعة أشهر. وزن الجار قطعة حديد قديمة كتلتها 100 g صدئت كلها: وجد تقريبا 143 g. من أين جاءت الـ 43 g الزائدة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le fer rouille en présence de l’air et de l’eau.',v:true,h:'Il faut les deux ; le sel de la mer accélère la rouille.'},
   {s:'L’aluminium rouille et se ronge comme le fer.',v:false,h:'Il se couvre d’une fine couche d’oxyde qui le protège.'},
   {s:'La rouille est un oxyde de fer.',v:true,h:'Formule principale : Fe₂O₃.'}]},
  {t:'num',title:'Exercice',q:'Dans 4 Fe + 3 O₂ → 2 Fe₂O₃, combien de molécules de dioxygène faut-il pour 8 atomes de fer ?',
   ans:6,tol:0.001,unit:'',ph:'molécules de O₂',h:'8 atomes de fer, c’est deux fois 4 : il faut deux fois 3 molécules.'},
  {t:'qcm',title:'Je fais seul',q:'Pour protéger le portail de la rouille, on peut :',
   o:['le peindre','le mouiller souvent','le laver à l’eau salée'],a:0,h:'La peinture l’isole de l’air et de l’eau.'}],
 reveal:'Le fer s’est combiné au dioxygène de l’air : 4 Fe + 3 O₂ → 2 Fe₂O₃. Les 43 g en plus, c’est l’oxygène fixé par le fer. Rien n’a disparu : la masse se conserve, la rouille contient le fer et l’oxygène.',
 revealAr:'اتحد الحديد بثنائي الأكسجين الموجود في الهواء: 4 Fe + 3 O₂ → 2 Fe₂O₃. الـ 43 g الزائدة هي الأكسجين الذي ثبته الحديد. لم يختف شيء: الكتلة محفوظة، والصدأ يضم الحديد والأكسجين.',
 cliff:'Pour nettoyer la rouille, la voisine utilise du vinaigre. Son pH vaut 3. Si on ajoute beaucoup d’eau, peut-il devenir basique ?',
 cliffAr:'لتنظيف الصدأ تستعمل الجارة الخل. قيمة pH له 3. إذا أضفنا إليه ماء كثيرا، هل يمكن أن يصير قاعديا؟'},
{bet:{"q": "Si on ajoute beaucoup d’eau au vinaigre, il devient :", "qAr": "إذا أضفنا ماء كثيرا إلى الخل يصير:", "o": [["basique", "قاعديا"], ["de moins en moins acide", "أقل حمضية شيئا فشيئا"]], "cap": "Son pH monte vers 7 sans jamais le dépasser.", "capAr": "pH يرتفع نحو 7 دون أن يتجاوزه أبدا."},id:'pc-3ac-ph',title:'Le pH',ar:'pH المحاليل',ill:'ph',
 key:{q:'100 g de fer complètement rouillé pèsent environ :',o:['143 g','100 g','57 g'],a:0,h:'Le fer a fixé de l’oxygène.'},
 hook:'Dans la cuisine : du vinaigre (pH 3), de l’eau pure (pH 7) et de l’eau de Javel (pH 12). La voisine dit : « Si j’ajoute assez d’eau au vinaigre, il finira par devenir basique ». A-t-elle raison ?',
 hookAr:'في المطبخ: خل (pH 3)، وماء خالص (pH 7)، وماء جافيل (pH 12). تقول الجارة: «إذا أضفت إلى الخل ماء كافيا، سيصير في النهاية قاعديا». هل هي محقة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Une solution de pH inférieur à 7 est acide.',v:true,h:'pH < 7 acide, pH = 7 neutre, pH > 7 basique.'},
   {s:'Diluer un acide fait baisser son pH.',v:false,h:'Diluer rapproche le pH de 7 : le pH d’un acide augmente.'},
   {s:'Pour diluer un acide, on verse l’acide dans l’eau, et pas l’inverse.',v:true,h:'Règle de sécurité : jamais l’eau dans l’acide.'}]},
  {t:'num',title:'Exercice',q:'Quelle est la valeur du pH d’une solution neutre, comme l’eau pure ?',
   ans:7,tol:0.001,unit:'',ph:'pH = …',h:'C’est la frontière entre acide et basique.'},
  {t:'qcm',title:'Je fais seul',q:'La solution la plus acide est celle de pH :',
   o:['2','5','9'],a:0,h:'Plus le pH est petit, plus la solution est acide.'}],
 reveal:'Non. En ajoutant de l’eau, le pH du vinaigre monte : 3, puis 4, puis 5… Il se rapproche de 7, mais ne le dépasse jamais. Un acide dilué reste acide, il ne devient jamais basique.',
 revealAr:'لا. بإضافة الماء يرتفع pH الخل: 3 ثم 4 ثم 5… يقترب من 7 لكنه لا يتجاوزه أبدا. الحمض المخفف يبقى حمضيا ولا يصير قاعديا أبدا.',
 cliff:'Le voisin plonge un clou de fer dans de l’acide chlorhydrique. Des bulles apparaissent, et une flamme approchée fait « pop ». Quel est ce gaz ?',
 cliffAr:'يغمر الجار مسمارا من الحديد في حمض الكلوريدريك. تظهر فقاعات، وعند تقريب لهب يُسمع «بوب». ما هذا الغاز؟'},
{bet:{"q": "Le gaz qui fait « pop » est :", "qAr": "الغاز الذي يحدث «بوب» هو:", "o": [["le dioxygène", "ثنائي الأكسجين"], ["le dihydrogène", "ثنائي الهيدروجين"]], "cap": "Fe + 2 H⁺ → Fe²⁺ + H₂ : le gaz vient de l’acide.", "capAr": "Fe + 2 H⁺ → Fe²⁺ + H₂: الغاز مصدره الحمض."},id:'pc-3ac-metaux-acides',title:'Les métaux et les acides',ar:'تأثير المحاليل الحمضية على الفلزات',ill:'bulles',
 key:{q:'La valeur du pH d’une solution neutre est :',o:['7','0','14'],a:0,h:'pH = 7 : neutre.'},
 hook:'Le voisin plonge un clou de fer dans de l’acide chlorhydrique. Des bulles apparaissent autour du clou. Quand il approche une flamme du tube, on entend un petit « pop ». Quel est ce gaz, et d’où vient-il ?',
 hookAr:'يغمر الجار مسمارا من الحديد في حمض الكلوريدريك. تظهر فقاعات حول المسمار. وحين يقرب لهبا من الأنبوب نسمع «بوب» صغيرا. ما هذا الغاز، ومن أين جاء؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le fer réagit avec l’acide chlorhydrique.',v:true,h:'Le fer est attaqué et des bulles se forment.'},
   {s:'Le gaz qui fait « pop » à la flamme est le dioxygène.',v:false,h:'C’est le dihydrogène, H₂ ; le dioxygène ravive une braise.'},
   {s:'Le cuivre ne réagit pas avec l’acide chlorhydrique dilué.',v:true,h:'C’est pour cela qu’on fait des tuyaux en cuivre.'}]},
  {t:'num',title:'Exercice',q:'Fe + 2 H⁺ → Fe²⁺ + H₂. Combien d’ions H⁺ réagissent avec 3 atomes de fer ?',
   ans:6,tol:0.001,unit:'',ph:'ions H⁺',h:'2 ions H⁺ pour chaque atome de fer.'},
  {t:'qcm',title:'Je fais seul',q:'Pendant la réaction, le pH de la solution acide :',
   o:['augmente','diminue','ne change pas'],a:0,h:'Les ions H⁺ sont consommés : la solution devient moins acide.'}],
 reveal:'C’est du dihydrogène, H₂ : il fait « pop » à la flamme. Il vient des ions H⁺ de l’acide : Fe + 2 H⁺ → Fe²⁺ + H₂. Le fer est attaqué et passe en solution sous forme d’ions Fe²⁺.',
 revealAr:'إنه ثنائي الهيدروجين H₂: يحدث «بوب» عند اللهب. مصدره أيونات H⁺ في الحمض: Fe + 2 H⁺ → Fe²⁺ + H₂. يتآكل الحديد ويدخل المحلول على شكل أيونات Fe²⁺.',
 cliff:'Après la réaction, la solution est légèrement verte. Le voisin y ajoute quelques gouttes de soude : un précipité vert apparaît. Quel ion vient-il de mettre en évidence ?',
 cliffAr:'بعد التفاعل يصير المحلول مخضرا قليلا. يضيف إليه الجار قطرات من الصودا: يظهر راسب أخضر. أي أيون كشف عنه؟'},
{id:'pc-3ac-tests-ions',chest:true,title:'Chapitre suivant : les tests d’ions',ar:'الفصل الموالي: الكشف عن الأيونات',ill:'ions',
 key:{q:'Le gaz qui fait « pop » à la flamme est :',o:['le dihydrogène','le dioxygène','le dioxyde de carbone'],a:0,h:'H₂.'},
 hook:'Après la réaction du clou, la solution est légèrement verte. Le voisin y ajoute quelques gouttes de soude : un précipité vert apparaît. Avec une autre solution, le précipité serait rouille, ou bleu. Comment reconnaît-on un ion par sa couleur ?',
 hookAr:'بعد تفاعل المسمار يصير المحلول مخضرا قليلا. يضيف إليه الجار قطرات من الصودا: يظهر راسب أخضر. ومع محلول آخر قد يكون الراسب بلون الصدأ أو أزرق. كيف نتعرف على أيون من لونه؟'}
  ],
  audio: ['audio/ch3ac-bab1.mp3','audio/ch3ac-bab2.mp3','audio/ch3ac-bab3.mp3','audio/ch3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le fer rouille en présence de l’air et de l’eau.": "يصدأ الحديد بوجود الهواء والماء.",
"Il faut les deux ; le sel de la mer accélère la rouille.": "يلزم الاثنان معا؛ وملح البحر يسرّع الصدأ.",
"L’aluminium rouille et se ronge comme le fer.": "الألومنيوم يصدأ ويتآكل مثل الحديد.",
"Il se couvre d’une fine couche d’oxyde qui le protège.": "يتغطى بطبقة رقيقة من الأكسيد تحميه.",
"La rouille est un oxyde de fer.": "الصدأ أكسيد للحديد.",
"Formule principale : Fe₂O₃.": "الصيغة الرئيسية: Fe₂O₃.",
"Dans 4 Fe + 3 O₂ → 2 Fe₂O₃, combien de molécules de dioxygène faut-il pour 8 atomes de fer ?": "في 4 Fe + 3 O₂ → 2 Fe₂O₃، كم جزيئة ثنائي أكسجين تلزم لـ 8 ذرات حديد؟",
"8 atomes de fer, c’est deux fois 4 : il faut deux fois 3 molécules.": "8 ذرات حديد هي مرتين 4: تلزم مرتين 3 جزيئات.",
"Pour protéger le portail de la rouille, on peut :": "لحماية البوابة من الصدأ يمكن:",
"La peinture l’isole de l’air et de l’eau.": "الصباغة تعزله عن الهواء والماء.",
"le peindre": "صباغتها",
"le mouiller souvent": "ترطيبها باستمرار",
"le laver à l’eau salée": "غسلها بالماء المملح",
"100 g de fer complètement rouillé pèsent environ :": "100 g من الحديد الصدئ كليا تزن حوالي:",
"Le fer a fixé de l’oxygène.": "الحديد ثبّت الأكسجين.",
"Une solution de pH inférieur à 7 est acide.": "محلول pH أصغر من 7 حمضي.",
"pH < 7 acide, pH = 7 neutre, pH > 7 basique.": "pH < 7 حمضي، pH = 7 محايد، pH > 7 قاعدي.",
"Diluer un acide fait baisser son pH.": "تخفيف حمض يُنقص pH.",
"Diluer rapproche le pH de 7 : le pH d’un acide augmente.": "التخفيف يقرّب pH من 7: يرتفع pH الحمض.",
"Pour diluer un acide, on verse l’acide dans l’eau, et pas l’inverse.": "لتخفيف حمض نصب الحمض في الماء، وليس العكس.",
"Règle de sécurité : jamais l’eau dans l’acide.": "قاعدة سلامة: لا نصب الماء في الحمض أبدا.",
"Quelle est la valeur du pH d’une solution neutre, comme l’eau pure ?": "ما قيمة pH لمحلول محايد، مثل الماء الخالص؟",
"C’est la frontière entre acide et basique.": "إنها الحد بين الحمضي والقاعدي.",
"La solution la plus acide est celle de pH :": "المحلول الأكثر حمضية هو الذي pH له:",
"Plus le pH est petit, plus la solution est acide.": "كلما صغر pH كان المحلول أكثر حمضية.",
"La valeur du pH d’une solution neutre est :": "قيمة pH لمحلول محايد هي:",
"pH = 7 : neutre.": "pH = 7: محايد.",
"Le fer réagit avec l’acide chlorhydrique.": "الحديد يتفاعل مع حمض الكلوريدريك.",
"Le fer est attaqué et des bulles se forment.": "يُهاجَم الحديد وتتكون فقاعات.",
"Le gaz qui fait « pop » à la flamme est le dioxygène.": "الغاز الذي يحدث « فرقعة » عند الشعلة هو ثنائي الأكسجين.",
"C’est le dihydrogène, H₂ ; le dioxygène ravive une braise.": "إنه ثنائي الهيدروجين H₂؛ ثنائي الأكسجين يُنعش الجمرة.",
"Le cuivre ne réagit pas avec l’acide chlorhydrique dilué.": "النحاس لا يتفاعل مع حمض الكلوريدريك المخفف.",
"C’est pour cela qu’on fait des tuyaux en cuivre.": "لهذا تُصنع الأنابيب من النحاس.",
"Fe + 2 H⁺ → Fe²⁺ + H₂. Combien d’ions H⁺ réagissent avec 3 atomes de fer ?": "Fe + 2 H⁺ → Fe²⁺ + H₂. كم أيون H⁺ يتفاعل مع 3 ذرات حديد؟",
"2 ions H⁺ pour chaque atome de fer.": "2 أيون H⁺ لكل ذرة حديد.",
"Pendant la réaction, le pH de la solution acide :": "أثناء التفاعل، pH المحلول الحمضي:",
"Les ions H⁺ sont consommés : la solution devient moins acide.": "أيونات H⁺ تُستهلك: يصبح المحلول أقل حمضية.",
"augmente": "يرتفع",
"diminue": "ينخفض",
"ne change pas": "لا يتغير",
"Le gaz qui fait « pop » à la flamme est :": "الغاز الذي يحدث « فرقعة » عند الشعلة هو:",
"le dihydrogène": "ثنائي الهيدروجين",
"le dioxygène": "ثنائي الأكسجين",
"le dioxyde de carbone": "ثنائي أكسيد الكربون"
});
