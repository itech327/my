/* Carte de chapitre « الباب الموالي » · Maths 3AC · Le drone de Sara (le repère : milieu et distance, vecteurs et translation, fonction affine, puis le défi).
   Les trois portes : leçons Pro (créées le 14 décembre pour le repère), sans « url ». Coffre : défi sans leçon propre (course:false).
   Fil rouge : le drone de Sara dans la cour du lycée (1 unité du repère = 1 m) : A(4 ; 5), B(12 ; 11), milieu M(8 ; 8), AB = 10 m, vecteur AB(8 ; 6), droite y = 0,75x + 2.
   Valeurs vérifiées par test/verif-maths-3ac-repere.mjs. Réponses numériques positives (clavier décimal du téléphone sans signe moins). */
window.BAB_CHAPTER = {
  id: 'maths-3ac-repere',
  storageKey: 'bab_mowali_maths3ac_repere_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 3AC · Le repère et les vecteurs',
  kickerAr: 'الرياضيات · الثالثة إعدادي · المعلم والمتجهات',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: '',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [82, 54, 28], stuck: [0, 3, 1] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'},
    ax='<line x1="30" y1="140" x2="300" y2="140" stroke="#aaa3bf" stroke-width="1.5"/><line x1="30" y1="140" x2="30" y2="12" stroke="#aaa3bf" stroke-width="1.5"/>',
    P=function(x,y){return [30+x*16,140-y*10]},
    dot=function(p,c,l,dx,dy){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="'+c+'"/>'+T(p[0]+dx,p[1]+dy,l,c,13,1)},
    arrow=function(a,b,c){var ang=Math.atan2(b[1]-a[1],b[0]-a[0]),h=function(t){return (b[0]-9*Math.cos(ang+t)).toFixed(1)+','+(b[1]-9*Math.sin(ang+t)).toFixed(1)};
      return '<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="3"/><polygon points="'+b[0]+','+b[1]+' '+h(.4)+' '+h(-.4)+'" fill="'+c+'"/>'};
    var A=P(4,5),B=P(12,11),M=P(8,8),C=P(2,3),C2=P(10,9);
    return {
 cour:'<svg class="illu" '+W+'>'+ax+'<line class="a-flow" x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="#ffcf5c" stroke-width="2.5"/>'+
  '<line x1="'+A[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+A[1]+'" stroke="#6ccdb6" stroke-width="1.5"/><line x1="'+B[0]+'" y1="'+A[1]+'" x2="'+B[0]+'" y2="'+B[1]+'" stroke="#6ccdb6" stroke-width="1.5"/>'+
  dot(A,'#ffcf5c','A',-12,4)+dot(B,'#f27b60','B',12,4)+'<circle cx="'+M[0]+'" cy="'+M[1]+'" r="5" fill="none" stroke="#f2eff9" stroke-width="2"/>'+'<g class="scn-pre a-pulse">'+T(M[0]-14,M[1]-8,'?','#f2eff9',15,1)+'</g>'+
  T(290,132,'1 unité = 1 m')+'<g class="scn-rev">'+T(M[0]-22,M[1]-10,'M(8 ; 8)','#f2eff9',11,1)+T(268,66,'AB = 10 m','#ffcf5c',13,1)+'</g>'+'</svg>',
 translation:'<svg class="illu" '+W+'>'+ax+'<line class="a-flow" x1="'+A[0]+'" y1="'+A[1]+'" x2="'+C[0]+'" y2="'+C[1]+'" stroke="#aaa3bf" stroke-width="1.5"/><line x1="'+B[0]+'" y1="'+B[1]+'" x2="'+C2[0]+'" y2="'+C2[1]+'" stroke="#aaa3bf" stroke-width="1.5" stroke-dasharray="4 3"/>'+arrow(A,B,'#ffcf5c')+arrow(C,C2,'#6ccdb6')+dot(A,'#ffcf5c','A',-12,4)+dot(B,'#ffcf5c','B',12,4)+dot(C,'#6ccdb6','C',-12,4)+
  '<circle cx="'+C2[0]+'" cy="'+C2[1]+'" r="5" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+'<g class="scn-pre a-pulse">'+T(C2[0]+14,C2[1]+4,'C′ ?','#6ccdb6',13,1)+'</g>'+T(200,156,'même déplacement','#aaa3bf',11)+'<g class="scn-rev">'+T(270,112,'C′(10 ; 9)','#6ccdb6',12,1)+'</g>'+'</svg>',
 droite:'<svg class="illu" '+W+'>'+ax+'<line x1="'+P(0,2)[0]+'" y1="'+P(0,2)[1]+'" x2="'+P(14,12.5)[0]+'" y2="'+P(14,12.5)[1]+'" stroke="#ffcf5c" stroke-width="3"/>'+
  dot(A,'#ffcf5c','A',-12,4)+dot(B,'#ffcf5c','B',12,4)+'<circle cx="30" cy="'+P(0,2)[1]+'" r="5" fill="#6ccdb6"/>'+'<g class="scn-pre">'+T(60,P(0,2)[1]+14,'b = ?','#6ccdb6',12,1)+'</g>'+'<g class="scn-pre a-pulse">'+T(236,70,'a = ?','#f27b60',14,1)+'</g>'+'<g class="scn-rev">'+T(236,70,'y = 0,75x + 2','#ffcf5c',13,1)+T(60,P(0,2)[1]+14,'b = 2','#6ccdb6',12,1)+'</g>'+'</svg>',
 drones:'<svg class="illu" '+W+'>'+ax+'<line x1="'+P(0,2)[0]+'" y1="'+P(0,2)[1]+'" x2="'+P(14,12.5)[0]+'" y2="'+P(14,12.5)[1]+'" stroke="#ffcf5c" stroke-width="3"/>'+
  '<line x1="'+P(0,6)[0]+'" y1="'+P(0,6)[1]+'" x2="'+P(14,9.5)[0]+'" y2="'+P(14,9.5)[1]+'" stroke="#6ccdb6" stroke-width="3"/>'+
  '<circle cx="'+M[0]+'" cy="'+M[1]+'" r="8" fill="none" stroke="#f27b60" stroke-width="2.5"/>'+T(M[0],M[1]-16,'?','#f27b60',18,1)+T(250,34,'drone 1','#ffcf5c',12,1)+T(250,84,'drone 2','#6ccdb6',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Du drone au ballon, la distance est :", "qAr": "بين الطائرة والكرة المسافة:", "o": [["14 m (8 + 6)", "14 m (8 + 6)"], ["10 m", "10 m"]], "cap": "AB² = 8² + 6² = 100 : AB = 10 m, milieu M(8 ; 8).", "capAr": "AB² = 8² + 6² = 100: AB = 10 m، والمنتصف M(8 ; 8)."},id:'maths-3ac-repere',title:'Le repère : milieu et distance',ar:'المعلم: المنتصف والمسافة',ill:'cour',
 hook:'Dans la cour du lycée, Sara fait décoller son drone au point A(4 ; 5). Le ballon est au point B(12 ; 11). Une unité du repère vaut 1 m. Quelle distance sépare le drone du ballon ? Et où est le milieu de [AB] ?',
 hookAr:'في ساحة الثانوية، تُقلع سارة طائرتها المسيّرة من النقطة A(4 ; 5). والكرة في النقطة B(12 ; 11). وحدة المعلم تساوي 1 m. ما المسافة بين الطائرة والكرة؟ وأين منتصف [AB]؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le milieu de [AB] a pour abscisse la moitié de la somme des abscisses de A et de B.',v:true,h:'xM = (xA + xB) ÷ 2, et de même pour l’ordonnée.'},
   {s:'La distance AB est égale à la somme des deux écarts, horizontal et vertical.',v:false,h:'On utilise Pythagore : AB est la racine carrée de la somme des carrés des écarts.'},
   {s:'Dans un repère orthonormé, AB² = (xB − xA)² + (yB − yA)².',v:true,h:'C’est le théorème de Pythagore dans le triangle rectangle formé par les écarts.'}]},
  {t:'num',title:'Exercice',q:'Dans un repère orthonormé, E(2 ; 1) et F(5 ; 5). Calcule la distance EF.',
   ans:5,tol:0.001,unit:'',ph:'EF = …',h:'Écarts 3 et 4 : EF² = 9 + 16 = 25.'},
  {t:'qcm',title:'Je fais seul',q:'C(2 ; 6) et D(8 ; 10). Le milieu de [CD] est :',
   o:['(5 ; 8)','(10 ; 16)','(6 ; 4)'],a:0,h:'On divise par 2 la somme des abscisses, puis celle des ordonnées.'}],
 reveal:'AB² = 8² + 6² = 64 + 36 = 100, donc AB = 10 m. Le milieu M de [AB] a pour coordonnées ((4 + 12) ÷ 2 ; (5 + 11) ÷ 2) = (8 ; 8).',
 revealAr:'AB² = 8² + 6² = 64 + 36 = 100، إذن AB = 10 m. ومنتصف [AB] هو M بإحداثيات ((4 + 12) ÷ 2 ; (5 + 11) ÷ 2) = (8 ; 8).',
 cliff:'Sara programme son drone pour aller de A à B d’un seul déplacement : comme si toute la cour glissait de 8 unités vers la droite et de 6 vers le haut. Comment décrire ce déplacement avec deux nombres ?',
 cliffAr:'تبرمج سارة طائرتها لتنتقل من A إلى B في حركة واحدة: كأن الساحة كلها انزلقت 8 وحدات نحو اليمين و6 نحو الأعلى. كيف نصف هذه الحركة بعددين؟'},
{bet:{"q": "Par la même translation, C(2 ; 3) va en :", "qAr": "بنفس الإزاحة تذهب C(2 ; 3) إلى:", "o": [["(10 ; 9)", "(10 ; 9)"], ["(8 ; 6)", "(8 ; 6)"]], "cap": "On ajoute le vecteur (8 ; 6) : C′(10 ; 9).", "capAr": "نضيف المتجهة (8 ; 6): C′(10 ; 9)."},id:'maths-3ac-vecteurs-translation',title:'Vecteurs et translation',ar:'المتجهات والإزاحة',ill:'translation',
 key:{q:'Dans un repère orthonormé, la distance AB se calcule avec :',o:['le théorème de Pythagore','la somme des deux écarts','la moitié de la somme'],a:0,h:'AB² = écart horizontal² + écart vertical² : on a trouvé 10 m.'},
 hook:'Le drone doit aller de A à B d’un seul déplacement : 8 unités vers la droite, 6 vers le haut. Si toute la cour glisse de cette façon, où arrive le point C(2 ; 3) ? Deux nombres suffisent-ils pour décrire ce glissement ?',
 hookAr:'يجب أن تنتقل الطائرة من A إلى B في حركة واحدة: 8 وحدات نحو اليمين و6 نحو الأعلى. إذا انزلقت الساحة كلها بهذه الطريقة، أين تصل النقطة C(2 ; 3)؟ هل يكفي عددان لوصف هذا الانزلاق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le vecteur AB a pour coordonnées (xB − xA ; yB − yA).',v:true,h:'On retire les coordonnées de A à celles de B.'},
   {s:'Une translation déplace tous les points du plan du même vecteur.',v:true,h:'C’est un glissement : rien ne tourne, rien ne s’agrandit.'},
   {s:'Deux vecteurs égaux peuvent avoir des sens opposés.',v:false,h:'Des vecteurs égaux ont même direction, même sens et même longueur.'}]},
  {t:'num',title:'Exercice',q:'La translation de vecteur u(8 ; 6) envoie C(2 ; 3) en C′. Calcule l’abscisse de C′.',
   ans:10,tol:0.001,unit:'',ph:'x = …',h:'On ajoute 8 à l’abscisse de C : 2 + 8.'},
  {t:'qcm',title:'Je fais seul',q:'Si les vecteurs AB et CD sont égaux, alors ABDC est :',
   o:['un parallélogramme','un rectangle','un losange'],a:0,h:'AB = CD signifie que AB et CD sont parallèles, de même longueur et de même sens.'}],
 reveal:'Le vecteur AB a pour coordonnées (12 − 4 ; 11 − 5) = (8 ; 6). La translation de vecteur AB envoie C(2 ; 3) en C′(2 + 8 ; 3 + 6) = (10 ; 9). Deux nombres suffisent : l’écart horizontal et l’écart vertical.',
 revealAr:'إحداثيات المتجه AB هي (12 − 4 ; 11 − 5) = (8 ; 6). والإزاحة ذات المتجه AB تحوّل C(2 ; 3) إلى C′(2 + 8 ; 3 + 6) = (10 ; 9). يكفي عددان: الفرق الأفقي والفرق العمودي.',
 cliff:'Le drone suit la ligne droite de A à B : chaque fois qu’il avance de 8 unités, il monte de 6. Une droite, c’est une fonction. Laquelle ? Quelle est l’équation de son trajet ?',
 cliffAr:'تتبع الطائرة الخط المستقيم من A إلى B: كلما تقدمت 8 وحدات صعدت 6. المستقيم دالة. أي دالة؟ ما معادلة مسارها؟'},
{bet:{"q": "Le coefficient a de la droite du drone vaut :", "qAr": "المعامل a لمستقيم الطائرة:", "o": [["8 ÷ 6", "8 ÷ 6"], ["6 ÷ 8 = 0,75", "6 ÷ 8 = 0,75"]], "cap": "Il monte de 6 quand il avance de 8 : a = 0,75, b = 2.", "capAr": "يصعد 6 حين يتقدم 8: a = 0,75، b = 2."},id:'maths-3ac-fonction-affine',title:'La fonction affine',ar:'الدالة التآلفية',ill:'droite',
 key:{q:'Pour A(4 ; 5) et B(12 ; 11), le vecteur AB est :',o:['(8 ; 6)','(16 ; 16)','(6 ; 8)'],a:0,h:'(12 − 4 ; 11 − 5) : abscisse d’abord, ordonnée ensuite.'},
 hook:'Le drone de Sara vole en ligne droite de A(4 ; 5) à B(12 ; 11). Chaque fois qu’il avance de 8 unités, il monte de 6. Quelle est l’équation de son trajet, sous la forme y = ax + b ?',
 hookAr:'تطير طائرة سارة في خط مستقيم من A(4 ; 5) إلى B(12 ; 11). كلما تقدمت 8 وحدات صعدت 6. ما معادلة مسارها على شكل y = ax + b؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Une fonction affine s’écrit f(x) = ax + b.',v:true,h:'a multiplie x, puis on ajoute b.'},
   {s:'Le coefficient a se calcule par (y2 − y1) ÷ (x2 − x1).',v:true,h:'C’est l’écart vertical divisé par l’écart horizontal.'},
   {s:'Le nombre b est le coefficient directeur de la droite.',v:false,h:'b est l’ordonnée à l’origine, c’est f(0). Le coefficient directeur est a.'}]},
  {t:'num',title:'Exercice',q:'f est une fonction affine, f(2) = 7 et f(6) = 19. Calcule son coefficient a.',
   ans:3,tol:0.001,unit:'',ph:'a = …',h:'a = (19 − 7) ÷ (6 − 2).'},
  {t:'qcm',title:'Je fais seul',q:'Pour f(x) = 0,75x + 2, l’image de 4 est :',
   o:['5','3','2,75'],a:0,h:'0,75 × 4 = 3, puis on ajoute 2.'}],
 reveal:'a = (11 − 5) ÷ (12 − 4) = 6 ÷ 8 = 0,75. Puis b = 5 − 0,75 × 4 = 2. Le trajet du drone est la droite y = 0,75x + 2.',
 revealAr:'a = (11 − 5) ÷ (12 − 4) = 6 ÷ 8 = 0,75. ثم b = 5 − 0,75 × 4 = 2. مسار الطائرة هو المستقيم y = 0,75x + 2.',
 cliff:'Un deuxième drone vole sur la droite y = 0,25x + 6. Les deux trajets se croisent-ils ? En quel point ?',
 cliffAr:'طائرة ثانية تطير على المستقيم y = 0,25x + 6. هل يتقاطع المساران؟ وفي أي نقطة؟'},
{id:'defi-reperage',chest:true,course:false,title:'Coffre : le défi du drone',ar:'الصندوق: تحدي الطائرة',ill:'drones',
 key:{q:'Pour f(x) = 0,75x + 2, le nombre 2 est :',o:['l’ordonnée à l’origine','le coefficient directeur','l’abscisse de A'],a:0,h:'C’est f(0) : l’ordonnée du point où la droite coupe l’axe vertical.'},
 hook:'Deux drones : le premier suit y = 0,75x + 2, le second y = 0,25x + 6. Ils se croisent en un point. Quelles sont ses coordonnées ? Indice : résous 0,75x + 2 = 0,25x + 6. Compare ensuite avec le milieu M de [AB].',
 hookAr:'طائرتان: الأولى على y = 0,75x + 2، والثانية على y = 0,25x + 6. تتقاطعان في نقطة. ما إحداثياتها؟ تلميح: حل 0,75x + 2 = 0,25x + 6. ثم قارنها بمنتصف M للقطعة [AB].'}
  ],
  audio: ['audio/m3rep-bab1.mp3','audio/m3rep-bab2.mp3','audio/m3rep-bab3.mp3','audio/m3rep-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le milieu de [AB] a pour abscisse la moitié de la somme des abscisses de A et de B.": "أفصول منتصف [AB] هو نصف مجموع أفصولي A و B.",
"xM = (xA + xB) ÷ 2, et de même pour l’ordonnée.": "xM = (xA + xB) ÷ 2، ونفس الشيء بالنسبة للأرتوب.",
"La distance AB est égale à la somme des deux écarts, horizontal et vertical.": "المسافة AB تساوي مجموع الفرقين الأفقي والعمودي.",
"On utilise Pythagore : AB est la racine carrée de la somme des carrés des écarts.": "نستعمل فيثاغورس: AB هي الجذر المربع لمجموع مربعي الفرقين.",
"Dans un repère orthonormé, AB² = (xB − xA)² + (yB − yA)².": "في معلم متعامد ممنظم، AB² = (xB − xA)² + (yB − yA)².",
"C’est le théorème de Pythagore dans le triangle rectangle formé par les écarts.": "إنها مبرهنة فيثاغورس في المثلث القائم الذي يكوّنه الفرقان.",
"Dans un repère orthonormé, E(2 ; 1) et F(5 ; 5). Calcule la distance EF.": "في معلم متعامد ممنظم، E(2 ; 1) و F(5 ; 5). احسب المسافة EF.",
"Écarts 3 et 4 : EF² = 9 + 16 = 25.": "الفرقان 3 و 4: EF² = 9 + 16 = 25.",
"C(2 ; 6) et D(8 ; 10). Le milieu de [CD] est :": "C(2 ; 6) و D(8 ; 10). منتصف [CD] هو:",
"On divise par 2 la somme des abscisses, puis celle des ordonnées.": "نقسم على 2 مجموع الأفصولين، ثم مجموع الأرتوبين.",
"Dans un repère orthonormé, la distance AB se calcule avec :": "في معلم متعامد ممنظم، تُحسب المسافة AB بـ:",
"AB² = écart horizontal² + écart vertical² : on a trouvé 10 m.": "AB² = مربع الفرق الأفقي + مربع الفرق العمودي: وجدنا 10 m.",
"le théorème de Pythagore": "مبرهنة فيثاغورس",
"la somme des deux écarts": "مجموع الفرقين",
"la moitié de la somme": "نصف المجموع",
"Le vecteur AB a pour coordonnées (xB − xA ; yB − yA).": "إحداثيتا المتجهة AB هما (xB − xA ; yB − yA).",
"On retire les coordonnées de A à celles de B.": "نطرح إحداثيتي A من إحداثيتي B.",
"Une translation déplace tous les points du plan du même vecteur.": "الإزاحة تنقل كل نقط المستوى بنفس المتجهة.",
"C’est un glissement : rien ne tourne, rien ne s’agrandit.": "إنها انزلاق: لا شيء يدور ولا شيء يكبر.",
"Deux vecteurs égaux peuvent avoir des sens opposés.": "متجهتان متساويتان قد يكون لهما منحيان متعاكسان.",
"Des vecteurs égaux ont même direction, même sens et même longueur.": "المتجهتان المتساويتان لهما نفس الاتجاه ونفس المنحى ونفس الطول.",
"La translation de vecteur u(8 ; 6) envoie C(2 ; 3) en C′. Calcule l’abscisse de C′.": "الإزاحة ذات المتجهة u(8 ; 6) تحوّل C(2 ; 3) إلى C′. احسب أفصول C′.",
"On ajoute 8 à l’abscisse de C : 2 + 8.": "نضيف 8 إلى أفصول C: 2 + 8.",
"Si les vecteurs AB et CD sont égaux, alors ABDC est :": "إذا كانت المتجهتان AB و CD متساويتين فإن ABDC هو:",
"AB = CD signifie que AB et CD sont parallèles, de même longueur et de même sens.": "AB = CD تعني أن AB و CD متوازيتان ولهما نفس الطول ونفس المنحى.",
"un parallélogramme": "متوازي أضلاع",
"un rectangle": "مستطيل",
"un losange": "معين",
"Pour A(4 ; 5) et B(12 ; 11), le vecteur AB est :": "بالنسبة لـ A(4 ; 5) و B(12 ; 11)، المتجهة AB هي:",
"(12 − 4 ; 11 − 5) : abscisse d’abord, ordonnée ensuite.": "(12 − 4 ; 11 − 5): الأفصول أولا ثم الأرتوب.",
"Une fonction affine s’écrit f(x) = ax + b.": "الدالة التآلفية تُكتب f(x) = ax + b.",
"a multiplie x, puis on ajoute b.": "a يضرب x، ثم نضيف b.",
"Le coefficient a se calcule par (y2 − y1) ÷ (x2 − x1).": "المعامل a يُحسب بـ (y2 − y1) ÷ (x2 − x1).",
"C’est l’écart vertical divisé par l’écart horizontal.": "إنه الفرق العمودي مقسوما على الفرق الأفقي.",
"Le nombre b est le coefficient directeur de la droite.": "العدد b هو المعامل الموجه للمستقيم.",
"b est l’ordonnée à l’origine, c’est f(0). Le coefficient directeur est a.": "b هو الأرتوب عند الأصل، أي f(0). المعامل الموجه هو a.",
"f est une fonction affine, f(2) = 7 et f(6) = 19. Calcule son coefficient a.": "f دالة تآلفية، f(2) = 7 و f(6) = 19. احسب معاملها a.",
"Pour f(x) = 0,75x + 2, l’image de 4 est :": "من أجل f(x) = 0,75x + 2، صورة 4 هي:",
"0,75 × 4 = 3, puis on ajoute 2.": "0,75 × 4 = 3، ثم نضيف 2.",
"Pour f(x) = 0,75x + 2, le nombre 2 est :": "من أجل f(x) = 0,75x + 2، العدد 2 هو:",
"C’est f(0) : l’ordonnée du point où la droite coupe l’axe vertical.": "إنه f(0): أرتوب النقطة التي يقطع فيها المستقيم المحور العمودي.",
"l’ordonnée à l’origine": "الأرتوب عند الأصل",
"le coefficient directeur": "المعامل الموجه",
"l’abscisse de A": "أفصول A"
});
