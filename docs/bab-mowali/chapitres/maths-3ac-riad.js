/* Carte de chapitre « الباب الموالي » · Maths 3AC · Le riad (révision de fin de semestre : identités remarquables, racines carrées, Thalès, puis défi).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 19 décembre).
   Fil rouge : Lina aide son oncle à rénover un riad : la cour carrée, le bassin de 50 m², la charpente du toit.
   Valeurs vérifiées par test/verif-maths-3ac-riad.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-3ac-riad',
  storageKey: 'bab_mowali_maths3ac_riad_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 3AC · Le riad (révision du semestre)',
  kickerAr: 'الرياضيات · الثالثة إعدادي · الرياض (مراجعة الدورة)',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [73, 46, 20], stuck: [1, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 cour:'<svg class="illu" '+W+'>'+
  '<rect x="70" y="20" width="84" height="84" fill="#9b92dc" fill-opacity=".55"/><rect class="a-pulse" x="154" y="20" width="28" height="84" fill="#6ccdb6" fill-opacity=".55"/>'+
  '<rect class="a-pulse" x="70" y="104" width="84" height="28" fill="#6ccdb6" fill-opacity=".55"/><rect x="154" y="104" width="28" height="28" fill="#ffcf5c" fill-opacity=".7"/>'+
  '<rect x="70" y="20" width="112" height="112" fill="none" stroke="#f2eff9" stroke-width="2"/>'+
  T(112,66,'x²','#f2eff9',14,1)+T(168,66,'2x','#1e1a2b',11,1)+T(112,122,'2x','#1e1a2b',11,1)+T(168,122,'4','#1e1a2b',11,1)+
  T(126,150,'côté : x + 2','#aaa3bf',11,1)+'<g class="scn-pre">'+T(250,60,'(x + 2)² = ?','#f27b60',13,1)+'</g>'+'<g class="scn-pre">'+T(250,86,'x² + 4 ?','#aaa3bf',11)+'</g>'+'<g class="scn-rev">'+T(250,60,'x² + 4x + 4','#ffcf5c',13,1)+T(250,86,'x = 3 : 25 m²','#ffcf5c',12,1)+'</g>'+'</svg>',
 bassin:'<svg class="illu" '+W+'>'+
  '<rect x="90" y="24" width="100" height="100" rx="4" fill="#6ccdb6" fill-opacity=".45" stroke="#6ccdb6" stroke-width="2"/>'+
  '<path class="a-float" d="M104 60 q10 -6 20 0 t20 0 t20 0 M104 84 q10 -6 20 0 t20 0 t20 0" fill="none" stroke="#f2eff9" stroke-opacity=".6"/>'+
  T(140,76,'50 m²','#f2eff9',14,1)+'<g class="scn-pre">'+T(140,146,'côté = ?','#f27b60',12,1)+'</g>'+'<g class="scn-pre">'+T(260,60,'25 m ?','#aaa3bf',12)+'</g>'+'<g class="scn-pre">'+T(260,86,'√50 ?','#ffcf5c',13,1)+'</g>'+'<g class="scn-rev">'+T(140,146,'côté = 5√2 ≈ 7,07 m','#ffcf5c',12,1)+T(260,72,'pas 25 m','#f27b60',12,1)+'</g>'+'</svg>',
 toit:'<svg class="illu" '+W+'>'+
  '<polygon points="160,18 50,138 270,138" fill="#f27b60" fill-opacity=".18" stroke="#f27b60" stroke-width="2"/>'+
  '<line class="a-flow" x1="94" y1="90" x2="226" y2="90" stroke="#ffcf5c" stroke-width="3"/>'+
  T(160,12,'A','#f2eff9',11,1)+T(86,92,'M','#f2eff9',11,1)+T(236,92,'N','#f2eff9',11,1)+T(42,148,'B','#f2eff9',11,1)+T(278,148,'C','#f2eff9',11,1)+
  T(100,50,'AM = 3 m','#aaa3bf',10,1)+T(44,106,'AB = 5 m','#aaa3bf',10,1)+T(160,154,'BC = 10 m','#aaa3bf',10,1)+'<g class="scn-pre">'+T(160,82,'MN = ?','#ffcf5c',12,1)+'</g>'+'<g class="scn-rev">'+T(160,82,'MN = 10 × 3/5 = 6 m','#ffcf5c',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="56" y="14" width="208" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+
  T(160,66,'1) (x + 3)² = ?','#f2eff9',13,1)+T(160,92,'2) √48 = ?√3','#f2eff9',13,1)+T(160,118,'3) MN = ? (Thalès)','#f27b60',13,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Avec x = 3, la nouvelle cour mesure :", "qAr": "مع x = 3، الفناء الجديد مساحته:", "o": [["13 m² (x² + 4)", "13 m² (x² + 4)"], ["25 m² (5²)", "25 m² (5²)"]], "cap": "Il manque le double produit 4x : les deux bandes vertes.", "capAr": "ينقص ضعف الجداء 4x: الشريطان الأخضران."},id:'maths-3ac-identites-remarquables',title:'Les identités remarquables',ar:'المتطابقات الهامة',ill:'cour',
 hook:'Dans le riad, la cour carrée mesure x mètres de côté. L’oncle de Lina l’agrandit de 2 m de chaque côté : le nouveau côté est x + 2. Lina écrit la nouvelle aire : (x + 2)² = x² + 4. Avec x = 3, la cour fait-elle vraiment 13 m² ?',
 hookAr:'في الرياض، الفناء المربع طول ضلعه x متر. يوسعه عم لينا بمترين: يصير الضلع x + 2. تكتب لينا المساحة الجديدة: (x + 2)² = x² + 4. مع x = 3، هل مساحة الفناء فعلا 13 m²؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'(a + b)² = a² + 2ab + b².',v:true,h:'Le carré d’une somme a trois termes.'},
   {s:'(a + b)² = a² + b².',v:false,h:'On oublie le double produit 2ab.'},
   {s:'(a − b)(a + b) = a² − b².',v:true,h:'Les doubles produits s’annulent.'}]},
  {t:'num',title:'Exercice',q:'Calcule 103² de tête avec (100 + 3)².',
   ans:10609,tol:0.001,unit:'',ph:'résultat',h:'10 000 + 2 × 100 × 3 + 9.'},
  {t:'qcm',title:'Je fais seul',q:'(a − 5)² est égal à :',
   o:['a² − 10a + 25','a² − 25','a² + 25'],a:0,h:'a² − 2 × a × 5 + 5².'}],
 reveal:'Non. (x + 2)² = x² + 4x + 4 : il manque le double produit 4x, les deux bandes de 2 m le long des côtés. Avec x = 3 : 9 + 12 + 4 = 25 m², comme 5² = 25. La formule de Lina donne 13 m², c’est faux.',
 revealAr:'لا. (x + 2)² = x² + 4x + 4: ينقص ضعف الجداء 4x، أي الشريطان اللذان عرضهما 2 m على طول الضلعين. مع x = 3: 9 + 12 + 4 = 25 m²، مثل 5² = 25. صيغة لينا تعطي 13 m²، وهذا خطأ.',
 cliff:'Au milieu de la cour, l’oncle veut un bassin carré de 50 m². Lina dit : « Le côté fait 50 ÷ 2 = 25 m. » Combien mesure vraiment le côté ?',
 cliffAr:'في وسط الفناء يريد العم حوضا مربعا مساحته 50 m². تقول لينا: «الضلع 50 ÷ 2 = 25 m». كم يقيس الضلع فعلا؟'},
{bet:{"q": "Le côté du bassin de 50 m² mesure :", "qAr": "ضلع الحوض ذي 50 m² يقيس:", "o": [["25 m (50 ÷ 2)", "25 m (50 ÷ 2)"], ["environ 7 m", "حوالي 7 m"]], "cap": "√50 = 5√2 ≈ 7,07 m ; un carré de 25 m ferait 625 m².", "capAr": "√50 = 5√2 ≈ 7,07 m؛ ومربع ضلعه 25 m مساحته 625 m²."},id:'maths-3ac-racine-carree',title:'Les racines carrées',ar:'الجذور المربعة',ill:'bassin',
 key:{q:'Pour x = 3, (x + 2)² vaut :',o:['25','13','10'],a:0,h:'5².'},
 hook:'Au milieu de la cour, l’oncle veut un bassin carré de 50 m². Lina dit : « Le côté fait 50 ÷ 2 = 25 m. » Combien mesure vraiment le côté, en valeur exacte puis au centimètre près ?',
 hookAr:'في وسط الفناء يريد العم حوضا مربعا مساحته 50 m². تقول لينا: «الضلع 50 ÷ 2 = 25 m». كم يقيس الضلع فعلا، بالقيمة المضبوطة ثم بتقريب إلى السنتيمتر؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le côté d’un carré d’aire A est √A.',v:true,h:'Car côté × côté = A.'},
   {s:'√50 = 25.',v:false,h:'25 × 25 = 625, pas 50.'},
   {s:'√50 = √25 × √2 = 5√2.',v:true,h:'√(ab) = √a × √b.'}]},
  {t:'num',title:'Exercice',q:'Écris √72 sous la forme a√2. Que vaut a ?',
   ans:6,tol:0.001,unit:'',ph:'a = …',h:'72 = 36 × 2.'},
  {t:'qcm',title:'Je fais seul',q:'√(16 + 9) est égal à :',
   o:['5','7','25'],a:0,h:'On calcule d’abord 16 + 9 = 25.'}],
 reveal:'Le côté vaut √50 = √(25 × 2) = 5√2 m, environ 7,07 m. Pas 25 m : un carré de 25 m de côté ferait 625 m².',
 revealAr:'الضلع يساوي √50 = √(25 × 2) = 5√2 m، أي حوالي 7,07 m. وليس 25 m: مربع ضلعه 25 m مساحته 625 m².',
 cliff:'Sur le toit, une poutre MN est posée parallèlement à la base BC de la charpente. AM = 3 m, AB = 5 m et BC = 10 m. Quelle longueur de poutre faut-il couper ?',
 cliffAr:'فوق السطح توضع عارضة MN موازية لقاعدة الهيكل BC. AM = 3 m و AB = 5 m و BC = 10 m. ما طول العارضة الذي يجب قطعه؟'},
{bet:{"q": "La poutre MN mesure :", "qAr": "العارضة MN تقيس:", "o": [["2 m", "2 m"], ["6 m", "6 m"], ["15 m", "15 m"]], "cap": "AM/AB = MN/BC : MN = 10 × 3/5 = 6 m.", "capAr": "AM/AB = MN/BC: MN = 10 × 3/5 = 6 m."},id:'maths-3ac-thales',title:'Le théorème de Thalès',ar:'مبرهنة طاليس',ill:'toit',
 key:{q:'√72 = a√2, avec a égal à :',o:['6','36','8'],a:0,h:'√36 = 6.'},
 hook:'La charpente du toit est un triangle ABC. Une poutre MN est posée parallèlement à la base BC, avec M sur [AB] et N sur [AC]. AM = 3 m, AB = 5 m et BC = 10 m. Quelle longueur de poutre faut-il couper ?',
 hookAr:'هيكل السطح مثلث ABC. توضع عارضة MN موازية للقاعدة BC، حيث M على [AB] و N على [AC]. AM = 3 m و AB = 5 m و BC = 10 m. ما طول العارضة الذي يجب قطعه؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Si (MN) // (BC), alors AM/AB = AN/AC = MN/BC.',v:true,h:'Avec (MN) // (BC), le petit triangle AMN et le grand ABC ont des côtés proportionnels.'},
   {s:'On peut écrire AM/MB = MN/BC.',v:false,h:'Il faut AM/AB : les longueurs depuis le sommet A.'},
   {s:'Le triangle AMN est une réduction du triangle ABC.',v:true,h:'Rapport AM/AB.'}]},
  {t:'num',title:'Exercice',q:'AM = 3 m, AB = 5 m, BC = 10 m : combien mesure MN ?',
   ans:6,tol:0.001,unit:'m',ph:'en m',h:'MN = BC × AM/AB = 10 × 3/5.'},
  {t:'qcm',title:'Je fais seul',q:'Avec AM = 2, AB = 8 et AC = 12, la longueur AN vaut :',
   o:['3','4','6'],a:0,h:'AN = AC × AM/AB = 12 × 2/8.'}],
 reveal:'Comme (MN) // (BC), Thalès donne AM/AB = MN/BC, donc MN = 10 × 3/5 = 6 m. Le triangle AMN est une réduction de ABC de rapport 3/5.',
 revealAr:'بما أن (MN) // (BC)، تعطي مبرهنة طاليس AM/AB = MN/BC، إذن MN = 10 × 3/5 = 6 m. المثلث AMN تصغير للمثلث ABC بنسبة 3/5.',
 cliff:'Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?',
 cliffAr:'آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟'},
{id:'defi-semestre-3ac',chest:true,course:false,title:'Coffre : le défi du semestre',ar:'الصندوق: تحدي الدورة',ill:'defi',
 key:{q:'AM = 3, AB = 5, BC = 10 et (MN) // (BC) : MN vaut',o:['6 m','2 m','15 m'],a:0,h:'10 × 3/5.'},
 hook:'Le défi du semestre, en trois étapes : 1) Développe (x + 3)². 2) Écris √48 sous la forme a√3. 3) Dans un triangle ABC, (MN) // (BC), AM/AB = 2/5 et BC = 15 cm : calcule MN.',
 hookAr:'تحدي الدورة في ثلاث مراحل: 1) انشر (x + 3)². 2) اكتب √48 على شكل a√3. 3) في مثلث ABC، (MN) // (BC) و AM/AB = 2/5 و BC = 15 cm: احسب MN.'}
  ],
  audio: ['audio/rv3ac-bab1.mp3','audio/rv3ac-bab2.mp3','audio/rv3ac-bab3.mp3','audio/rv3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Le carré d’une somme a trois termes.": "مربع مجموع له ثلاثة حدود.",
"On oublie le double produit 2ab.": "ننسى الجداء المضاعف 2ab.",
"Les doubles produits s’annulent.": "الجداءان المضاعفان يحذف أحدهما الآخر.",
"Calcule 103² de tête avec (100 + 3)².": "احسب 103² ذهنيا باستعمال (100 + 3)².",
"(a − 5)² est égal à :": "(a − 5)² يساوي:",
"Pour x = 3, (x + 2)² vaut :": "من أجل x = 3، (x + 2)² يساوي:",
"Le côté d’un carré d’aire A est √A.": "ضلع مربع مساحته A هو √A.",
"Car côté × côté = A.": "لأن الضلع × الضلع = A.",
"25 × 25 = 625, pas 50.": "25 × 25 = 625، وليس 50.",
"Écris √72 sous la forme a√2. Que vaut a ?": "اكتب √72 على شكل a√2. كم يساوي a؟",
"√(16 + 9) est égal à :": "√(16 + 9) يساوي:",
"On calcule d’abord 16 + 9 = 25.": "نحسب أولا 16 + 9 = 25.",
"√72 = a√2, avec a égal à :": "√72 = a√2، حيث a يساوي:",
"Si (MN) // (BC), alors AM/AB = AN/AC = MN/BC.": "إذا كان (MN) // (BC) فإن AM/AB = AN/AC = MN/BC.",
"Avec (MN) // (BC), le petit triangle AMN et le grand ABC ont des côtés proportionnels.": "مع (MN) // (BC)، أضلاع المثلث الصغير AMN والكبير ABC متناسبة.",
"On peut écrire AM/MB = MN/BC.": "يمكن كتابة AM/MB = MN/BC.",
"Il faut AM/AB : les longueurs depuis le sommet A.": "يلزم AM/AB: الأطوال انطلاقا من الرأس A.",
"Le triangle AMN est une réduction du triangle ABC.": "المثلث AMN تصغير للمثلث ABC.",
"Rapport AM/AB.": "النسبة AM/AB.",
"AM = 3 m, AB = 5 m, BC = 10 m : combien mesure MN ?": "AM = 3 m و AB = 5 m و BC = 10 m: كم طول MN؟",
"Avec AM = 2, AB = 8 et AC = 12, la longueur AN vaut :": "مع AM = 2 و AB = 8 و AC = 12، الطول AN يساوي:",
"AM = 3, AB = 5, BC = 10 et (MN) // (BC) : MN vaut": "AM = 3 و AB = 5 و BC = 10 و (MN) // (BC): MN يساوي"
});
