/* Carte de chapitre « الباب الموالي » · Maths 3AC · Les nombres (identités remarquables, racine carrée, ordre et opérations, fonction linéaire).
   Les trois portes et le coffre : leçons Pro (identités remarquables et ordre et opérations depuis le 12 décembre, racine carrée, fonction linéaire), sans « url ».
   Fil rouge : 101² de tête, puis le côté d’une terrasse de 50 m², puis comparer 5√2 et 7, puis le prix du carrelage.
   Valeurs vérifiées par test/verif-maths-3ac-nombres.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-3ac-nombres',
  storageKey: 'bab_mowali_maths3ac_nombres_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 3AC · Les nombres',
  kickerAr: 'الرياضيات · الثالثة إعدادي · الأعداد',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'La fonction linéaire',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [79, 50, 24], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 carre101:'<svg class="illu" '+W+'>'+
  '<rect x="60" y="24" width="100" height="100" fill="#9b92dc" fill-opacity=".5" stroke="#9b92dc" stroke-width="2"/>'+T(110,80,'100²','#f2eff9',16,1)+
  '<rect x="160" y="24" width="10" height="100" fill="#6ccdb6" fill-opacity=".6"/><rect x="60" y="124" width="100" height="10" fill="#6ccdb6" fill-opacity=".6"/><rect x="160" y="124" width="10" height="10" fill="#ffcf5c"/>'+
  T(110,150,'100','#f2eff9',11,1)+T(166,150,'1','#f2eff9',11,1)+'<g class="scn-pre a-pulse">'+T(250,60,'101² = ?','#f27b60',18,1)+'</g>'+T(250,86,'de tête, en 5 s','#aaa3bf',12)+'<g class="scn-rev">'+T(250,60,'10 000 + 200 + 1','#ffcf5c',12,1)+'</g>'+'</svg>',
 terrasse:'<svg class="illu" '+W+'>'+
  '<rect x="100" y="16" width="110" height="110" fill="#e371cb" fill-opacity=".18" stroke="#e371cb" stroke-width="2"/>'+
  [0,1,2,3,4].map(function(i){return '<line x1="'+(100+i*22)+'" y1="16" x2="'+(100+i*22)+'" y2="126" stroke="#e371cb" stroke-opacity=".35"/><line x1="100" y1="'+(16+i*22)+'" x2="210" y2="'+(16+i*22)+'" stroke="#e371cb" stroke-opacity=".35"/>'}).join('')+
  T(155,76,'50 m²','#f2eff9',18,1)+'<g class="scn-pre a-pulse">'+T(155,146,'côté = ?','#f27b60',13,1)+'</g>'+T(268,60,'« 7 m »','#ffcf5c',14,1)+T(268,80,'dit le carreleur','#aaa3bf',11)+'<g class="scn-rev">'+T(155,146,'5√2 ≈ 7,07 m','#ffcf5c',12,1)+T(268,104,'7² = 49, pas 50','#f27b60',10,1)+'</g>'+'</svg>',
 balance:'<svg class="illu" '+W+'><rect x="0" y="140" width="320" height="20" fill="#1e1a2b"/><polygon points="160,56 146,140 174,140" fill="#2f2942"/>'+
  '<line x1="66" y1="56" x2="254" y2="56" stroke="#f2eff9" stroke-width="4" stroke-linecap="round"/>'+
  '<line x1="80" y1="56" x2="80" y2="90" stroke="#aaa3bf"/><line x1="240" y1="56" x2="240" y2="90" stroke="#aaa3bf"/>'+
  '<rect x="52" y="90" width="56" height="6" rx="3" fill="#9b92dc"/><rect x="212" y="90" width="56" height="6" rx="3" fill="#9b92dc"/>'+
  T(80,82,'5√2','#ffcf5c',18,1)+T(240,82,'7','#6ccdb6',20,1)+'<g class="scn-pre">'+T(160,30,'sans calculatrice : lequel est plus grand ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(160,30,'50 > 49 : 5√2 > 7','#ffcf5c',12,1)+'</g>'+'</svg>',
 prix:'<svg class="illu" '+W+'>'+
  '<line x1="40" y1="130" x2="290" y2="130" stroke="#aaa3bf" stroke-width="1.5"/><line x1="40" y1="130" x2="40" y2="16" stroke="#aaa3bf" stroke-width="1.5"/>'+
  [[10,1200],[25,3000],[50,6000]].map(function(p){var x=40+p[0]*4.6,y=130-p[1]/60;return '<circle cx="'+x+'" cy="'+y+'" r="5" fill="#ffcf5c"/>'+T(x,y-10,p[1]+' DH','#f2eff9',10,1)}).join('')+
  T(270,148,'m²','#aaa3bf',11)+T(160,24,'120 DH le m²','#6ccdb6',13,1)+T(240,90,'prix = f(aire) ?','#f27b60',13,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Pour calculer 101² de tête, ton ami :", "qAr": "لحساب 101² ذهنيا، صديقك:", "o": [["l’a appris par cœur", "حفظه"], ["utilise (100 + 1)²", "يستعمل (100 + 1)²"]], "cap": "(100 + 1)² = 10 000 + 200 + 1 = 10 201.", "capAr": "(100 + 1)² = 10 000 + 200 + 1 = 10 201."},id:'maths-3ac-identites-remarquables',title:'Les identités remarquables',ar:'المتطابقات الهامة',ill:'carre101',
 hook:'Ton ami calcule 101 × 101 de tête en cinq secondes, sans poser l’opération. Il dit : 10 201. Est-ce un hasard ? Quel est son truc ?',
 hookAr:'صديقك يحسب 101 × 101 ذهنيا في خمس ثوان، دون وضع العملية. يقول: 10 201. هل هي صدفة؟ ما هي حيلته؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'(a + b)² = a² + b².',v:false,h:'Il manque le double produit : (a + b)² = a² + 2ab + b².'},
   {s:'(a − b)(a + b) = a² − b².',v:true,h:'C’est la troisième identité remarquable.'},
   {s:'(x + 3)² = x² + 6x + 9.',v:true,h:'2 × x × 3 = 6x et 3² = 9.'}]},
  {t:'num',title:'Exercice',q:'Calcule 99² en écrivant 99 = 100 − 1.',
   ans:9801,tol:0.01,unit:'',ph:'99² = …',h:'(100 − 1)² = 10 000 − 200 + 1.'},
  {t:'qcm',title:'Je fais seul',q:'Développe (2x + 1)² :',
   o:['4x² + 4x + 1','4x² + 1','2x² + 4x + 1'],a:0,h:'(2x)² = 4x², et le double produit 2 × 2x × 1 = 4x.'}],
 reveal:'Son truc : 101 = 100 + 1, donc 101² = (100 + 1)² = 100² + 2 × 100 × 1 + 1² = 10 000 + 200 + 1 = 10 201. Sur le dessin, ce sont le grand carré, les deux bandes et le petit carré.',
 revealAr:'حيلته: 101 = 100 + 1، إذن 101² = (100 + 1)² = 100² + 2 × 100 × 1 + 1² = 10 000 + 200 + 1 = 10 201. في الرسم: المربع الكبير، والشريطان، والمربع الصغير.',
 cliff:'Une terrasse carrée a une aire de 50 m². Le carreleur dit : « son côté fait 7 m ». A-t-il raison ?',
 cliffAr:'شرفة مربعة مساحتها 50 m². يقول البلاط: «ضلعها 7 m». هل هو محق؟'},
{bet:{"q": "Le côté de la terrasse de 50 m² :", "qAr": "ضلع السطح ذي 50 m²:", "o": [["fait exactement 7 m", "7 m بالضبط"], ["fait un peu plus de 7 m", "أكبر قليلا من 7 m"]], "cap": "√50 = 5√2 ≈ 7,07 m, car 7² = 49.", "capAr": "√50 = 5√2 ≈ 7,07 m، لأن 7² = 49."},id:'maths-3ac-racine-carree',title:'La racine carrée',ar:'الجذر المربع',ill:'terrasse',
 key:{q:'101² est égal à :',o:['10 201','1 021','10 001'],a:0,h:'(100 + 1)² = 10 000 + 200 + 1.'},
 hook:'Une terrasse carrée a une aire de 50 m². Le carreleur dit : « son côté fait 7 m ». A-t-il raison ? Sinon, quelle est la longueur exacte du côté ?',
 hookAr:'شرفة مربعة مساحتها 50 m². يقول البلاط: «ضلعها 7 m». هل هو محق؟ وإلا، فما الطول المضبوط للضلع؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'√16 = 4.',v:true,h:'4 est positif et 4² = 16.'},
   {s:'√(a + b) = √a + √b.',v:false,h:'Contre-exemple : √(9 + 16) = 5, mais √9 + √16 = 7.'},
   {s:'Pour a et b positifs, √(a × b) = √a × √b.',v:true,h:'La racine d’un produit est le produit des racines.'}]},
  {t:'num',title:'Exercice',q:'Un carré a une aire de 144 m². Quelle est la longueur de son côté, en m ?',
   ans:12,tol:0.01,unit:'m',ph:'en m',h:'Cherche le nombre positif dont le carré vaut 144.'},
  {t:'qcm',title:'Je fais seul',q:'√50 s’écrit aussi :',
   o:['5√2','25√2','10√5'],a:0,h:'50 = 25 × 2, et √25 = 5.'}],
 reveal:'Le côté exact est √50 = √(25 × 2) = 5√2 m, environ 7,07 m. Le carreleur n’a pas tout à fait raison : 7² = 49, pas 50. Il lui manque 1 m² de carrelage.',
 revealAr:'الضلع المضبوط هو √50 = √(25 × 2) = 5√2 m، أي حوالي 7,07 m. البلاط ليس محقا تماما: 7² = 49 وليس 50. ينقصه 1 m² من البلاط.',
 cliff:'Sans calculatrice, qui est le plus grand : 5√2 ou 7 ?',
 cliffAr:'دون آلة حاسبة، أيهما أكبر: 5√2 أم 7؟'},
{bet:{"q": "Le plus grand est :", "qAr": "الأكبر هو:", "o": [["5√2", "5√2"], ["7", "7"]], "cap": "On compare les carrés : 50 > 49, donc 5√2 > 7.", "capAr": "نقارن المربعات: 50 > 49، إذن 5√2 > 7."},id:'maths-3ac-ordre',title:'Ordre et opérations',ar:'الترتيب والعمليات',ill:'balance',
 key:{q:'La racine carrée de 144 est :',o:['12','72','14'],a:0,h:'12 × 12 = 144.'},
 hook:'Sans calculatrice, qui est le plus grand : 5√2 ou 7 ? Les deux sont proches. Comment le prouver, et pas seulement le deviner ?',
 hookAr:'دون آلة حاسبة، أيهما أكبر: 5√2 أم 7؟ العددان متقاربان. كيف نبرهن على ذلك، لا أن نخمّن فقط؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Si a < b, alors a + c < b + c.',v:true,h:'Ajouter le même nombre ne change pas l’ordre.'},
   {s:'Si a < b et c < 0, alors a × c < b × c.',v:false,h:'Multiplier par un négatif inverse l’ordre : a × c > b × c.'},
   {s:'Pour deux nombres positifs, a < b équivaut à a² < b².',v:true,h:'Les carrés de nombres positifs sont rangés dans le même ordre.'}]},
  {t:'num',title:'Exercice',q:'√30 est compris entre 5 et un autre entier. Lequel ?',
   ans:6,tol:0.001,unit:'',ph:'entier',h:'5² = 25 et ? ² doit dépasser 30.'},
  {t:'qcm',title:'Je fais seul',q:'Le plus grand de ces trois nombres est :',
   o:['3√5','6','√35'],a:0,h:'Compare les carrés : 45, 36 et 35.'}],
 reveal:'Les deux nombres sont positifs : on compare leurs carrés. (5√2)² = 25 × 2 = 50 et 7² = 49. Comme 50 > 49, 5√2 > 7. Le côté de la terrasse dépasse 7 m de peu.',
 revealAr:'العددان موجبان: نقارن مربعيهما. (5√2)² = 25 × 2 = 50 و 7² = 49. بما أن 50 > 49، فإن 5√2 > 7. ضلع الشرفة يتجاوز 7 m بقليل.',
 cliff:'Le carrelage coûte 120 DH le m². 50 m² coûtent 6 000 DH. Le prix est-il proportionnel à l’aire ? Comment l’écrire comme une fonction ?',
 cliffAr:'البلاط ثمنه 120 DH للمتر المربع. 50 m² تكلف 6 000 DH. هل الثمن متناسب مع المساحة؟ كيف نكتبه على شكل دالة؟'},
{id:'maths-3ac-fonction-lineaire',chest:true,title:'Chapitre suivant : la fonction linéaire',ar:'الفصل الموالي: الدالة الخطية',ill:'prix',
 key:{q:'Sans calculatrice, le plus grand est :',o:['5√2','7','ils sont égaux'],a:0,h:'Compare les carrés : 50 et 49.'},
 hook:'Le carrelage coûte 120 DH le m². 10 m² coûtent 1 200 DH, 50 m² coûtent 6 000 DH. Le prix est-il proportionnel à l’aire ? Peut-on écrire une seule formule qui donne le prix pour n’importe quelle aire ?',
 hookAr:'البلاط ثمنه 120 DH للمتر المربع. 10 m² تكلف 1 200 DH، و 50 m² تكلف 6 000 DH. هل الثمن متناسب مع المساحة؟ هل يمكن كتابة صيغة واحدة تعطي الثمن لأي مساحة؟'}
  ],
  audio: ['audio/n3ac-bab1.mp3','audio/n3ac-bab2.mp3','audio/n3ac-bab3.mp3','audio/n3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Il manque le double produit : (a + b)² = a² + 2ab + b².": "ينقص الجداء المضاعف: (a + b)² = a² + 2ab + b².",
"C’est la troisième identité remarquable.": "إنها المتطابقة الهامة الثالثة.",
"2 × x × 3 = 6x et 3² = 9.": "2 × x × 3 = 6x و 3² = 9.",
"Calcule 99² en écrivant 99 = 100 − 1.": "احسب 99² بكتابة 99 = 100 − 1.",
"Développe (2x + 1)² :": "انشر (2x + 1)²:",
"(2x)² = 4x², et le double produit 2 × 2x × 1 = 4x.": "(2x)² = 4x²، والجداء المضاعف 2 × 2x × 1 = 4x.",
"101² est égal à :": "101² يساوي:",
"4 est positif et 4² = 16.": "4 موجب و 4² = 16.",
"Contre-exemple : √(9 + 16) = 5, mais √9 + √16 = 7.": "مثال مضاد: √(9 + 16) = 5، لكن √9 + √16 = 7.",
"Pour a et b positifs, √(a × b) = √a × √b.": "لعددين موجبين a و b، √(a × b) = √a × √b.",
"La racine d’un produit est le produit des racines.": "جذر جداء هو جداء الجذرين.",
"Un carré a une aire de 144 m². Quelle est la longueur de son côté, en m ?": "مربع مساحته 144 m². ما طول ضلعه بالمتر؟",
"Cherche le nombre positif dont le carré vaut 144.": "ابحث عن العدد الموجب الذي مربعه 144.",
"√50 s’écrit aussi :": "√50 تُكتب أيضا:",
"50 = 25 × 2, et √25 = 5.": "50 = 25 × 2، و √25 = 5.",
"La racine carrée de 144 est :": "الجذر المربع لـ 144 هو:",
"Si a < b, alors a + c < b + c.": "إذا كان a < b فإن a + c < b + c.",
"Ajouter le même nombre ne change pas l’ordre.": "إضافة نفس العدد لا تغيّر الترتيب.",
"Si a < b et c < 0, alors a × c < b × c.": "إذا كان a < b و c < 0 فإن a × c < b × c.",
"Multiplier par un négatif inverse l’ordre : a × c > b × c.": "الضرب في عدد سالب يعكس الترتيب: a × c > b × c.",
"Pour deux nombres positifs, a < b équivaut à a² < b².": "لعددين موجبين، a < b يكافئ a² < b².",
"Les carrés de nombres positifs sont rangés dans le même ordre.": "مربعات الأعداد الموجبة مرتبة بنفس الترتيب.",
"√30 est compris entre 5 et un autre entier. Lequel ?": "√30 محصور بين 5 وعدد صحيح آخر. ما هو؟",
"5² = 25 et ? ² doit dépasser 30.": "5² = 25 و ? ² يجب أن يتجاوز 30.",
"Le plus grand de ces trois nombres est :": "أكبر هذه الأعداد الثلاثة هو:",
"Compare les carrés : 45, 36 et 35.": "قارن المربعات: 45 و 36 و 35.",
"Sans calculatrice, le plus grand est :": "بدون آلة حاسبة، الأكبر هو:",
"Compare les carrés : 50 et 49.": "قارن المربعات: 50 و 49.",
"ils sont égaux": "متساويان"
});
