/* Carte de chapitre « الباب الموالي » · Maths 3AC · Le plan de la médina (translation, repère, fonction affine, puis systèmes).
   Toutes les portes et le coffre : leçons Pro (créée le 14 décembre ; donne une porte à maths-3ac-vecteurs-translation et maths-3ac-repere).
   Fil rouge : Hiba dessine le plan de la médina sur une grille : la boutique qui glisse, l’école et la mosquée, puis deux taxis.
   Valeurs vérifiées par test/verif-maths-3ac-plan.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-3ac-plan',
  storageKey: 'bab_mowali_maths3ac_plan_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 3AC · Le plan de la médina',
  kickerAr: 'الرياضيات · الثالثة إعدادي · تصميم المدينة القديمة',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Les systèmes de deux équations',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [74, 47, 21], stuck: [0, 3, 1] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'},
    G=function(x0,y0,n,m,s){var g='';for(var i=0;i<=n;i++)g+='<line x1="'+(x0+i*s)+'" y1="'+y0+'" x2="'+(x0+i*s)+'" y2="'+(y0+m*s)+'" stroke="#aaa3bf" stroke-opacity=".18"/>';for(var j=0;j<=m;j++)g+='<line x1="'+x0+'" y1="'+(y0+j*s)+'" x2="'+(x0+n*s)+'" y2="'+(y0+j*s)+'" stroke="#aaa3bf" stroke-opacity=".18"/>';return g};
    return {
 glisse:'<svg class="illu" '+W+'>'+G(40,10,14,7,20)+
  '<polygon points="60,130 120,130 60,90" fill="#9b92dc" fill-opacity=".7"/>'+
  '<polygon points="120,90 180,90 120,50" fill="none" stroke="#9b92dc" stroke-width="2" stroke-dasharray="5 4"/>'+
  '<path class="a-flow" d="M80 118 L138 78" stroke="#f27b60" stroke-width="2.5"/><path d="M128 78 L138 78 L134 87" fill="none" stroke="#f27b60" stroke-width="2.5"/>'+
  T(100,90,'u','#f27b60',13,1)+T(250,60,'3 → , 2 ↑','#f27b60',12,1)+'<g class="scn-pre">'+T(250,90,'tourne ? rétrécit ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+T(250,90,'même forme, même taille','#ffcf5c',10,1)+'</g>'+'</svg>',
 carte:'<svg class="illu" '+W+'>'+G(60,10,8,7,20)+
  '<circle cx="80" cy="130" r="5" fill="#6ccdb6"/><circle cx="200" cy="10" r="0"/>'+
  '<line class="a-flow" x1="80" y1="130" x2="200" y2="10" stroke="#aaa3bf" stroke-width="1.5"/>'+
  '<circle cx="200" cy="10" r="5" fill="#ffcf5c"/><circle cx="140" cy="70" r="5" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  T(70,150,'école A(1 ; 2)','#6ccdb6',10,1)+T(250,24,'mosquée B(7 ; 10)','#ffcf5c',10,1)+'<g class="scn-pre a-pulse">'+T(118,70,'M ?','#f27b60',12,1)+'</g>'+'<g class="scn-pre">'+T(270,110,'AB ?','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(112,70,'M(4 ; 6)','#ffcf5c',11,1)+T(270,110,'AB = 10','#ffcf5c',12,1)+'</g>'+'</svg>',
 taxi:'<svg class="illu" '+W+'>'+
  '<line x1="40" y1="140" x2="300" y2="140" stroke="#aaa3bf"/><line x1="40" y1="140" x2="40" y2="10" stroke="#aaa3bf"/>'+
  '<line x1="40" y1="120" x2="280" y2="24" stroke="#ffcf5c" stroke-width="2.5"/>'+
  '<circle cx="40" cy="120" r="4" fill="#ffcf5c"/>'+T(78,124,'5 DH','#ffcf5c',10,1)+
  T(170,154,'distance (km)','#aaa3bf',10)+T(120,36,'+3 DH par km','#ffcf5c',12,1)+'<g class="scn-pre a-pulse">'+T(250,100,'8 km : ?','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(250,100,'8 km : 29 DH','#ffcf5c',12,1)+'</g>'+'</svg>',
 deux:'<svg class="illu" '+W+'>'+
  '<line x1="40" y1="140" x2="300" y2="140" stroke="#aaa3bf"/><line x1="40" y1="140" x2="40" y2="10" stroke="#aaa3bf"/>'+
  '<line x1="40" y1="120" x2="280" y2="24" stroke="#ffcf5c" stroke-width="2.5"/><line x1="40" y1="104" x2="280" y2="40" stroke="#6ccdb6" stroke-width="2.5"/>'+
  '<circle cx="160" cy="72" r="5" fill="none" stroke="#f27b60" stroke-width="2"/>'+
  T(120,22,'taxi 1 : 3x + 5','#ffcf5c',11,1)+T(250,82,'taxi 2 : 2x + 9','#6ccdb6',11,1)+T(160,60,'?','#f27b60',14,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "En glissant, la boutique :", "qAr": "بالانزلاق، الدكان:", "o": [["tourne et rétrécit", "يدور ويصغر"], ["garde sa forme et sa taille", "يحتفظ بشكله وقياسه"]], "cap": "Tous les points glissent du même vecteur : rien ne tourne.", "capAr": "كل النقط تنزلق بالمتجهة نفسها: لا شيء يدور."},id:'maths-3ac-vecteurs-translation',title:'Vecteurs et translation',ar:'المتجهات والإزاحة',ill:'glisse',
 hook:'Sur le plan de la médina, Hiba fait glisser le dessin d’une boutique en triangle : 3 carreaux vers la droite et 2 vers le haut. Son frère affirme : « En glissant, la boutique va tourner et rétrécir. » A-t-il raison ?',
 hookAr:'على تصميم المدينة القديمة تزلق هبة رسم دكان مثلث الشكل: 3 مربعات إلى اليمين و 2 إلى الأعلى. يقول أخوها: «بالانزلاق سيدور الدكان ويصغر». هل هو محق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Dans une translation, tous les points glissent selon le même vecteur.',v:true,h:'Même direction, même sens, même longueur.'},
   {s:'Une translation fait tourner la figure.',v:false,h:'L’image garde la même orientation.'},
   {s:'L’image d’un segment par une translation a la même longueur.',v:true,h:'La translation conserve les distances.'}]},
  {t:'num',title:'Exercice',q:'Le triangle de la boutique a un périmètre de 12 cm. Quel est le périmètre de son image par la translation ?',
   ans:12,tol:0.01,unit:'cm',ph:'en cm',h:'Chaque côté garde sa longueur.'},
  {t:'qcm',title:'Je fais seul',q:'Hiba va de A à B, puis de B à C. Le vecteur AB + le vecteur BC est égal au vecteur :',
   o:['AC','CA','BA'],a:0,h:'Relation de Chasles : on « enchaîne » les flèches.'}],
 reveal:'Non. Dans une translation, chaque point glisse selon le même vecteur : 3 carreaux à droite, 2 vers le haut. La boutique garde sa forme, sa taille et son orientation : elle ne tourne pas et ne rétrécit pas.',
 revealAr:'لا. في الإزاحة تنزلق كل نقطة وفق المتجهة نفسها: 3 مربعات إلى اليمين و 2 إلى الأعلى. يحتفظ الدكان بشكله وقياسه واتجاهه: لا يدور ولا يصغر.',
 cliff:'Hiba place l’école en A(1 ; 2) et la mosquée en B(7 ; 10). Une fontaine doit être juste au milieu. Où la mettre, et quelle est la distance de l’école à la mosquée ?',
 cliffAr:'تضع هبة المدرسة في A(1 ; 2) والمسجد في B(7 ; 10). يجب أن تكون نافورة في الوسط تماما. أين تضعها، وما المسافة بين المدرسة والمسجد؟'},
{bet:{"q": "De l’école à la mosquée, il y a :", "qAr": "بين المدرسة والمسجد:", "o": [["14 carreaux (6 + 8)", "14 مربعا (6 + 8)"], ["10 carreaux", "10 مربعات"]], "cap": "AB = √(6² + 8²) = 10 ; le milieu est M(4 ; 6).", "capAr": "AB = √(6² + 8²) = 10؛ والمنتصف M(4 ; 6)."},id:'maths-3ac-repere',title:'Le repère : milieu et distance',ar:'المعلم: المنتصف والمسافة',ill:'carte',
 key:{q:'Un triangle de périmètre 12 cm, après une translation, a un périmètre de :',o:['12 cm','24 cm','6 cm'],a:0,h:'La translation conserve les longueurs.'},
 hook:'Dans un repère orthonormé dessiné sur le plan, l’école est en A(1 ; 2) et la mosquée en B(7 ; 10), en carreaux. Une fontaine doit être exactement au milieu. Où la placer ? Et combien de carreaux séparent l’école de la mosquée à vol d’oiseau ?',
 hookAr:'في معلم متعامد ممنظم مرسوم على التصميم، المدرسة في A(1 ; 2) والمسجد في B(7 ; 10)، بالمربعات. يجب أن تكون نافورة في الوسط تماما. أين نضعها؟ وكم مربعا بين المدرسة والمسجد في خط مستقيم؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'L’abscisse du milieu est la moitié de la somme des abscisses.',v:true,h:'(xA + xB) ÷ 2.'},
   {s:'Pour le milieu, on fait la différence des coordonnées.',v:false,h:'La différence sert pour la distance, pas pour le milieu.'},
   {s:'La distance AB vient du théorème de Pythagore.',v:true,h:'AB = √((xB − xA)² + (yB − yA)²).'}]},
  {t:'num',title:'Exercice',q:'A(1 ; 2) et B(7 ; 10) : quelle est la distance AB, en carreaux ?',
   ans:10,tol:0.01,unit:'carreaux',ph:'distance AB',h:'√(6² + 8²) = √100.'},
  {t:'qcm',title:'Je fais seul',q:'Le milieu M de [AB], avec A(1 ; 2) et B(7 ; 10), est :',
   o:['M(4 ; 6)','M(8 ; 12)','M(3 ; 4)'],a:0,h:'((1 + 7) ÷ 2 ; (2 + 10) ÷ 2).'}],
 reveal:'Le milieu : ((1 + 7) ÷ 2 ; (2 + 10) ÷ 2) = (4 ; 6) : la fontaine va en M(4 ; 6). La distance : AB = √(6² + 8²) = √100 = 10 carreaux.',
 revealAr:'المنتصف: ((1 + 7) ÷ 2 ; (2 + 10) ÷ 2) = (4 ; 6): النافورة في M(4 ; 6). والمسافة: AB = √(6² + 8²) = √100 = 10 مربعات.',
 cliff:'Pour rentrer, Hiba prend un taxi : 5 DH au départ, puis 3 DH par kilomètre. Combien paiera-t-elle pour 8 km ?',
 cliffAr:'لتعود، تركب هبة سيارة أجرة: 5 DH عند الانطلاق، ثم 3 DH لكل كيلومتر. كم ستدفع مقابل 8 km؟'},
{bet:{"q": "Pour 8 km, Hiba paie :", "qAr": "مقابل 8 km تدفع هبة:", "o": [["24 DH", "24 DH"], ["29 DH", "29 DH"]], "cap": "p(x) = 3x + 5 : les 5 DH fixes s’ajoutent.", "capAr": "p(x) = 3x + 5: تضاف 5 DH الثابتة."},id:'maths-3ac-fonction-affine',title:'La fonction affine',ar:'الدالة التآلفية',ill:'taxi',
 key:{q:'A(1 ; 2) et B(7 ; 10) : la distance AB vaut',o:['10','14','100'],a:0,h:'√(6² + 8²).'},
 hook:'Le taxi coûte 5 DH au départ, puis 3 DH par kilomètre. Hiba dit : « Pour 8 km, je paie 8 × 3 = 24 DH. » Son amie dit : « Non, et le prix n’est même pas proportionnel à la distance. » Qui a raison ?',
 hookAr:'سيارة الأجرة تكلف 5 DH عند الانطلاق، ثم 3 DH لكل كيلومتر. تقول هبة: «مقابل 8 km أدفع 8 × 3 = 24 DH». وتقول صديقتها: «لا، والثمن ليس حتى متناسبا مع المسافة». من المحقة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le prix du taxi s’écrit p(x) = 3x + 5.',v:true,h:'3 DH par km, plus 5 DH fixes.'},
   {s:'Le prix est proportionnel à la distance.',v:false,h:'Avec 5 DH fixes, 0 km ne coûte pas 0 DH : fonction affine, pas linéaire.'},
   {s:'Le coefficient 3 est le prix d’un kilomètre de plus.',v:true,h:'Chaque km ajoute 3 DH.'}]},
  {t:'num',title:'Exercice',q:'Avec p(x) = 3x + 5, combien coûtent 8 km, en DH ?',
   ans:29,tol:0.01,unit:'DH',ph:'en DH',h:'3 × 8 + 5.'},
  {t:'qcm',title:'Je fais seul',q:'Hiba a payé 20 DH. Combien de kilomètres a-t-elle faits ?',
   o:['5 km','6 km','15 km'],a:0,h:'3x + 5 = 20, donc 3x = 15.'}],
 reveal:'L’amie a raison. Le prix est p(x) = 3x + 5 : pour 8 km, 3 × 8 + 5 = 29 DH. À cause des 5 DH fixes, le prix n’est pas proportionnel à la distance : c’est une fonction affine.',
 revealAr:'الصديقة محقة. الثمن p(x) = 3x + 5: مقابل 8 km، 3 × 8 + 5 = 29 DH. وبسبب الـ 5 DH الثابتة لا يتناسب الثمن مع المسافة: إنها دالة تآلفية.',
 cliff:'Un deuxième taxi propose 9 DH au départ et 2 DH par kilomètre. Pour quelle distance les deux taxis coûtent-ils exactement le même prix ?',
 cliffAr:'سيارة أجرة ثانية تقترح 9 DH عند الانطلاق و 2 DH لكل كيلومتر. لأي مسافة تكلف سيارتا الأجرة الثمن نفسه تماما؟'},
{id:'maths-3ac-systemes',chest:true,title:'Chapitre suivant : les systèmes',ar:'الفصل الموالي: النظمات',ill:'deux',
 key:{q:'Avec p(x) = 3x + 5, 8 km coûtent :',o:['29 DH','24 DH','40 DH'],a:0,h:'3 × 8 + 5.'},
 hook:'Taxi 1 : 5 DH au départ et 3 DH par km. Taxi 2 : 9 DH au départ et 2 DH par km. Pour une petite course, le taxi 1 est moins cher ; pour une longue, c’est le taxi 2. À quelle distance les deux prix sont-ils égaux, et comment le trouver sans essayer toutes les distances ?',
 hookAr:'سيارة الأجرة 1: 5 DH عند الانطلاق و 3 DH لكل km. سيارة الأجرة 2: 9 DH عند الانطلاق و 2 DH لكل km. في المسافة القصيرة الأولى أرخص، وفي الطويلة الثانية. عند أي مسافة يتساوى الثمنان، وكيف نجدها دون تجربة كل المسافات؟'}
  ],
  audio: ['audio/pl3ac-bab1.mp3','audio/pl3ac-bab2.mp3','audio/pl3ac-bab3.mp3','audio/pl3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Dans une translation, tous les points glissent selon le même vecteur.": "في الإزاحة، تنزلق كل النقط وفق نفس المتجهة.",
"Même direction, même sens, même longueur.": "نفس الاتجاه، نفس المنحى، نفس الطول.",
"Une translation fait tourner la figure.": "الإزاحة تُدير الشكل.",
"L’image garde la même orientation.": "الصورة تحافظ على نفس الوضعية.",
"L’image d’un segment par une translation a la même longueur.": "صورة قطعة بإزاحة لها نفس الطول.",
"La translation conserve les distances.": "الإزاحة تحافظ على المسافات.",
"Le triangle de la boutique a un périmètre de 12 cm. Quel est le périmètre de son image par la translation ?": "محيط مثلث الدكان 12 cm. ما محيط صورته بالإزاحة؟",
"Chaque côté garde sa longueur.": "كل ضلع يحافظ على طوله.",
"Hiba va de A à B, puis de B à C. Le vecteur AB + le vecteur BC est égal au vecteur :": "تذهب هبة من A إلى B، ثم من B إلى C. المتجهة AB + المتجهة BC تساوي المتجهة:",
"Relation de Chasles : on « enchaîne » les flèches.": "علاقة شال: « نسلسل » الأسهم.",
"Un triangle de périmètre 12 cm, après une translation, a un périmètre de :": "مثلث محيطه 12 cm، بعد إزاحة يصبح محيطه:",
"La translation conserve les longueurs.": "الإزاحة تحافظ على الأطوال.",
"L’abscisse du milieu est la moitié de la somme des abscisses.": "أفصول المنتصف هو نصف مجموع الأفصولين.",
"Pour le milieu, on fait la différence des coordonnées.": "لإيجاد المنتصف نحسب فرق الإحداثيات.",
"La différence sert pour la distance, pas pour le milieu.": "الفرق يستعمل للمسافة لا للمنتصف.",
"La distance AB vient du théorème de Pythagore.": "المسافة AB تأتي من مبرهنة فيثاغورس.",
"A(1 ; 2) et B(7 ; 10) : quelle est la distance AB, en carreaux ?": "A(1 ; 2) و B(7 ; 10): ما المسافة AB بالمربعات؟",
"Le milieu M de [AB], avec A(1 ; 2) et B(7 ; 10), est :": "منتصف [AB] حيث A(1 ; 2) و B(7 ; 10) هو:",
"A(1 ; 2) et B(7 ; 10) : la distance AB vaut": "A(1 ; 2) و B(7 ; 10): المسافة AB تساوي",
"Le prix du taxi s’écrit p(x) = 3x + 5.": "ثمن الطاكسي يُكتب p(x) = 3x + 5.",
"3 DH par km, plus 5 DH fixes.": "3 DH لكل كيلومتر، زائد 5 DH ثابتة.",
"Le prix est proportionnel à la distance.": "الثمن متناسب مع المسافة.",
"Avec 5 DH fixes, 0 km ne coûte pas 0 DH : fonction affine, pas linéaire.": "مع 5 DH ثابتة، 0 km لا تكلف 0 DH: دالة تآلفية لا خطية.",
"Le coefficient 3 est le prix d’un kilomètre de plus.": "المعامل 3 هو ثمن كل كيلومتر إضافي.",
"Chaque km ajoute 3 DH.": "كل كيلومتر يضيف 3 DH.",
"Avec p(x) = 3x + 5, combien coûtent 8 km, en DH ?": "مع p(x) = 3x + 5، كم ثمن 8 km بالدرهم؟",
"Hiba a payé 20 DH. Combien de kilomètres a-t-elle faits ?": "دفعت هبة 20 DH. كم كيلومترا قطعت؟",
"3x + 5 = 20, donc 3x = 15.": "3x + 5 = 20، إذن 3x = 15.",
"Avec p(x) = 3x + 5, 8 km coûtent :": "مع p(x) = 3x + 5، ثمن 8 km هو:"
});
