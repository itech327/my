/* Carte de chapitre « الباب الموالي » · Maths 1AC · Le souk (révision de fin de semestre : décimaux, fractions égales, angles, puis défi).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 18 décembre).
   Fil rouge : Yassir accompagne sa mère au souk : deux sacs d’oranges, le marchand de pastèques, le parasol du stand.
   Valeurs vérifiées par test/verif-maths-1ac-souk.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-1ac-souk',
  storageKey: 'bab_mowali_maths1ac_souk_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 1AC · Le souk (révision du semestre)',
  kickerAr: 'الرياضيات · الأولى إعدادي · السوق (مراجعة الدورة)',
  levelLabel: 'Les 1APIC ensemble', levelLabelAr: 'تلاميذ الأولى إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=1APIC */
  sim: { donePct: [82, 54, 26], stuck: [0, 3, 1] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'},
    bag=function(x,w,h,c){return '<path d="M'+x+' '+(130-h)+' h'+w+' l8 '+h+' h-'+(w+16)+' z" fill="'+c+'" fill-opacity=".55" stroke="'+c+'"/>'};
    return {
 oranges:'<svg class="illu" '+W+'>'+bag(70,60,65,'#ffcf5c')+bag(190,60,65,'#f27b60')+
  [[86,77],[104,73],[120,81]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="#ffcf5c"/>'}).join('')+
  [[206,77],[224,73],[240,81]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="8" fill="#f27b60"/>'}).join('')+
  T(100,150,'2,5 kg','#ffcf5c',13,1)+T(220,150,'2,15 kg','#f27b60',13,1)+'<g class="scn-pre a-pulse">'+T(160,30,'le plus lourd ?','#aaa3bf',12,1)+'</g>'+'<g class="scn-rev">'+T(160,30,'2,50 > 2,15 : de 0,35 kg','#ffcf5c',12,1)+'</g>'+'</svg>',
 pasteque:'<svg class="illu" '+W+'>'+(function(){var o='',cx=100,cy=80,r=56;for(var i=0;i<12;i++){var a0=i*Math.PI/6-Math.PI/2,a1=a0+Math.PI/6;
   o+='<path d="M'+cx+' '+cy+' L'+(cx+r*Math.cos(a0)).toFixed(1)+' '+(cy+r*Math.sin(a0)).toFixed(1)+' A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(a1)).toFixed(1)+' '+(cy+r*Math.sin(a1)).toFixed(1)+' Z" fill="'+(i<9?'#f27b60':'#2f2942')+'" stroke="#6ccdb6" stroke-width="2"/>'}return o})()+
  T(100,152,'9 parts vendues sur 12','#f27b60',11,1)+
  [0,1,2,3].map(function(i){return '<rect x="'+(196+i*24)+'" y="60" width="20" height="40" rx="3" fill="'+(i<3?'#e371cb':'#2f2942')+'" stroke="#e371cb"/>'}).join('')+
  T(240,124,'dattes : 3 boîtes','#e371cb',11,1)+T(240,140,'vendues sur 4','#e371cb',11,1)+'<g class="scn-pre a-pulse">'+T(240,40,'qui a vendu plus ?','#aaa3bf',11,1)+'</g>'+'<g class="scn-rev">'+T(240,40,'9/12 = 3/4 : pareil !','#ffcf5c',12,1)+'</g>'+'</svg>',
 parasol:'<svg class="illu" '+W+'>'+(function(){var o='',cx=120,cy=80,r=62;for(var i=0;i<6;i++){var a0=i*Math.PI/3-Math.PI/2,a1=a0+Math.PI/3;
   o+='<path class="'+(i===0?'a-pulse':'')+'" d="M'+cx+' '+cy+' L'+(cx+r*Math.cos(a0)).toFixed(1)+' '+(cy+r*Math.sin(a0)).toFixed(1)+' A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(a1)).toFixed(1)+' '+(cy+r*Math.sin(a1)).toFixed(1)+' Z" fill="'+(i%2?'#ffcf5c':'#9b92dc')+'" fill-opacity=".7" stroke="#1e1a2b" stroke-width="2"/>'}return o})()+
  '<circle cx="120" cy="80" r="4" fill="#1e1a2b"/>'+T(250,60,'6 parts égales','#aaa3bf',12,1)+'<g class="scn-pre">'+T(250,90,'angle d’une part ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(250,90,'360 ÷ 6 = 60° : aigu','#ffcf5c',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="60" y="14" width="200" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+
  T(160,66,'1) 0,8 ou 0,75 ?','#f2eff9',13,1)+T(160,92,'2) 3/5 = ?/20','#f2eff9',13,1)+T(160,118,'3) 3 parts sur 10 : ?°','#f27b60',13,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Le sac le plus lourd est :", "qAr": "الكيس الأثقل هو:", "o": [["celui de 2,15 kg", "كيس 2,15 kg"], ["celui de 2,5 kg", "كيس 2,5 kg"]], "cap": "2,5 = 2,50 : 5 dixièmes contre 1 dixième.", "capAr": "2,5 = 2,50: 5 أعشار مقابل عشر واحد."},id:'maths-1ac-nombres-decimaux',title:'Les nombres décimaux',ar:'الأعداد العشرية',ill:'oranges',
 hook:'Au souk, la mère de Yassir achète deux sacs d’oranges : l’un pèse 2,5 kg, l’autre 2,15 kg. Yassir dit : « Le deuxième est plus lourd, parce que 15 est plus grand que 5. » A-t-il raison ?',
 hookAr:'في السوق تشتري أم ياسر كيسين من البرتقال: الأول يزن 2,5 kg والثاني 2,15 kg. يقول ياسر: «الثاني أثقل، لأن 15 أكبر من 5». هل هو محق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'2,5 = 2,50.',v:true,h:'On peut ajouter un zéro à la fin de la partie décimale.'},
   {s:'2,15 > 2,5 parce que 15 > 5.',v:false,h:'On compare chiffre par chiffre : 1 dixième contre 5 dixièmes.'},
   {s:'On compare d’abord les parties entières.',v:true,h:'Ici 2 et 2 : égales, on passe aux dixièmes.'}]},
  {t:'num',title:'Exercice',q:'Quelle est la différence de masse entre les deux sacs : 2,5 kg − 2,15 kg ?',
   ans:0.35,tol:0.001,unit:'kg',ph:'en kg',h:'2,50 − 2,15.'},
  {t:'qcm',title:'Je fais seul',q:'Le plus petit des nombres 2,5 ; 2,05 ; 2,15 est :',
   o:['2,05','2,5','2,15'],a:0,h:'2,50 ; 2,05 ; 2,15 : regarde les dixièmes.'}],
 reveal:'Non. 2,5 = 2,50. Les parties entières sont égales (2), alors on compare les dixièmes : 5 dixièmes contre 1 dixième. Le sac de 2,5 kg est le plus lourd, de 0,35 kg.',
 revealAr:'لا. 2,5 = 2,50. الجزآن الصحيحان متساويان (2)، فنقارن الأعشار: 5 أعشار مقابل عُشر واحد. كيس 2,5 kg هو الأثقل، بفارق 0,35 kg.',
 cliff:'Plus loin, le marchand de pastèques a vendu 9 tranches sur 12. Le marchand de dattes a vendu 3 boîtes sur 4. Lequel a vendu la plus grande part de son stock ?',
 cliffAr:'أبعد قليلا، باع بائع الدلاح 9 شرائح من 12. وباع بائع التمر 3 علب من 4. أيهما باع الجزء الأكبر من سلعته؟'},
{bet:{"q": "La plus grande part de son stock a été vendue par :", "qAr": "الجزء الأكبر من السلعة باعه:", "o": [["le marchand de pastèques", "بائع الدلاح"], ["le marchand de dattes", "بائع التمر"], ["les deux, pareil", "الاثنان بالتساوي"]], "cap": "9/12 = 3/4 : les deux ont vendu les trois quarts.", "capAr": "9/12 = 3/4: كل واحد باع ثلاثة أرباع."},id:'maths-1ac-fractions-egales',title:'Les fractions égales',ar:'الكسور المتساوية',ill:'pasteque',
 key:{q:'2,5 kg − 2,15 kg =',o:['0,35 kg','0,1 kg','0,65 kg'],a:0,h:'2,50 − 2,15.'},
 hook:'Le marchand de pastèques a coupé une pastèque en 12 tranches égales et en a vendu 9. Le marchand de dattes a vendu 3 boîtes sur 4. Chacun dit avoir vendu la plus grande part de son stock. Qui a raison ?',
 hookAr:'قطع بائع الدلاح دلاحة إلى 12 شريحة متساوية وباع منها 9. وباع بائع التمر 3 علب من 4. كل واحد يقول إنه باع الجزء الأكبر من سلعته. من المحق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'On ne change pas une fraction en multipliant le numérateur et le dénominateur par le même nombre.',v:true,h:'n/d = (n × k)/(d × k).'},
   {s:'2/3 = 3/4, car on a ajouté 1 en haut et en bas.',v:false,h:'Ajouter change la fraction : 2/3 ≈ 0,67 et 3/4 = 0,75.'},
   {s:'Simplifier 9/12 par 3 donne 3/4.',v:true,h:'9 ÷ 3 = 3 et 12 ÷ 3 = 4.'}]},
  {t:'num',title:'Exercice',q:'Complète : 2/5 = ?/20.',
   ans:8,tol:0.001,unit:'',ph:'numérateur',h:'5 × 4 = 20, donc 2 × 4.'},
  {t:'qcm',title:'Je fais seul',q:'La fraction 8/12, simplifiée au maximum, est :',
   o:['2/3','3/4','1/2'],a:0,h:'On divise 8 et 12 par 4.'}],
 reveal:'Aucun des deux : ils ont vendu la même part. 9/12 = (3 × 3)/(4 × 3) = 3/4. Les deux marchands ont vendu les trois quarts de leur stock.',
 revealAr:'لا أحد منهما: باعا الجزء نفسه. 9/12 = (3 × 3)/(4 × 3) = 3/4. كل بائع باع ثلاثة أرباع سلعته.',
 cliff:'Le parasol du stand est partagé en 6 parts égales depuis le centre. Quel angle fait chaque part ? Et 5 parts d’un parasol de 12, est-ce un angle aigu ou obtus ?',
 cliffAr:'مظلة المحل مقسمة إلى 6 أجزاء متساوية من المركز. ما زاوية كل جزء؟ و 5 أجزاء من مظلة بـ 12 جزءا، هل هي زاوية حادة أم منفرجة؟'},
{bet:{"q": "Chaque part du parasol de 6 parts fait :", "qAr": "كل جزء من المظلة ذات 6 أجزاء زاويته:", "o": [["6°", "6°"], ["36°", "36°"], ["60°", "60°"]], "cap": "360 ÷ 6 = 60°, un angle aigu.", "capAr": "360 ÷ 6 = 60°، زاوية حادة."},id:'maths-1ac-angles',title:'Les angles',ar:'الزوايا',ill:'parasol',
 key:{q:'9/12 est égal à :',o:['3/4','2/3','9/4'],a:0,h:'On simplifie par 3.'},
 hook:'Le parasol du stand est partagé en 6 parts égales depuis le centre. Le tour complet fait 360°. Quel angle fait chaque part ? Et un autre parasol, partagé en 12 : 5 de ses parts forment-elles un angle aigu ou obtus ?',
 hookAr:'مظلة المحل مقسمة إلى 6 أجزاء متساوية من المركز. الدورة الكاملة 360°. ما زاوية كل جزء؟ ومظلة أخرى مقسمة إلى 12 جزءا: هل تكوّن 5 من أجزائها زاوية حادة أم منفرجة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Un tour complet mesure 360°.',v:true,h:'Partagé en n parts égales : 360 ÷ n.'},
   {s:'Un angle de 120° est aigu.',v:false,h:'Entre 90° et 180°, il est obtus.'},
   {s:'Un angle droit mesure 90°.',v:true,h:'Le coin d’une feuille.'}]},
  {t:'num',title:'Exercice',q:'Parasol de 12 parts égales : combien de degrés font 5 parts ?',
   ans:150,tol:0.001,unit:'°',ph:'en degrés',h:'360 ÷ 12 = 30°, puis 5 × 30.'},
  {t:'qcm',title:'Je fais seul',q:'Un angle de 150° est :',
   o:['obtus','aigu','droit'],a:0,h:'Entre 90° et 180°.'}],
 reveal:'360 ÷ 6 = 60° : chaque part du parasol fait 60°, un angle aigu. Pour le parasol de 12 : une part fait 30°, donc 5 parts font 150°, entre 90° et 180° : un angle obtus.',
 revealAr:'360 ÷ 6 = 60°: كل جزء من المظلة زاويته 60°، وهي زاوية حادة. وفي المظلة ذات 12 جزءا: الجزء 30°، إذن 5 أجزاء تعطي 150°، بين 90° و 180°: زاوية منفرجة.',
 cliff:'Dernier défi avant les vacances : une seule épreuve qui réunit les trois portes. Prêt ?',
 cliffAr:'آخر تحد قبل العطلة: اختبار واحد يجمع الأبواب الثلاثة. مستعد؟'},
{id:'defi-semestre-1ac',chest:true,course:false,title:'Coffre : le défi du semestre',ar:'الصندوق: تحدي الدورة',ill:'defi',
 key:{q:'Un parasol de 6 parts égales : chaque part fait',o:['60°','6°','36°'],a:0,h:'360 ÷ 6.'},
 hook:'Le défi du semestre, en trois étapes : 1) Lequel est le plus grand : 0,8 ou 0,75 ? 2) Complète 3/5 = ?/20. 3) Un parasol est partagé en 10 parts égales : quel angle font 3 parts, et est-il aigu ou obtus ?',
 hookAr:'تحدي الدورة في ثلاث مراحل: 1) أيهما أكبر: 0,8 أم 0,75؟ 2) أتمم 3/5 = ?/20. 3) مظلة مقسمة إلى 10 أجزاء متساوية: ما الزاوية التي تكوّنها 3 أجزاء، وهل هي حادة أم منفرجة؟'}
  ],
  audio: ['audio/rv1ac-bab1.mp3','audio/rv1ac-bab2.mp3','audio/rv1ac-bab3.mp3','audio/rv1ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"On peut ajouter un zéro à la fin de la partie décimale.": "يمكن إضافة صفر في آخر الجزء العشري.",
"2,15 > 2,5 parce que 15 > 5.": "2,15 > 2,5 لأن 15 > 5.",
"On compare chiffre par chiffre : 1 dixième contre 5 dixièmes.": "نقارن رقما برقم: جزء واحد من عشرة مقابل 5 أجزاء من عشرة.",
"On compare d’abord les parties entières.": "نقارن أولا الأجزاء الصحيحة.",
"Ici 2 et 2 : égales, on passe aux dixièmes.": "هنا 2 و 2: متساويان، فننتقل إلى الأجزاء من عشرة.",
"Quelle est la différence de masse entre les deux sacs : 2,5 kg − 2,15 kg ?": "ما الفرق في الكتلة بين الكيسين: 2,5 kg − 2,15 kg؟",
"Le plus petit des nombres 2,5 ; 2,05 ; 2,15 est :": "أصغر الأعداد 2,5 ؛ 2,05 ؛ 2,15 هو:",
"2,50 ; 2,05 ; 2,15 : regarde les dixièmes.": "2,50 ؛ 2,05 ؛ 2,15: انظر إلى الأجزاء من عشرة.",
"On ne change pas une fraction en multipliant le numérateur et le dénominateur par le même nombre.": "لا يتغير الكسر إذا ضربنا بسطه ومقامه في نفس العدد.",
"2/3 = 3/4, car on a ajouté 1 en haut et en bas.": "2/3 = 3/4، لأننا أضفنا 1 في الأعلى والأسفل.",
"Ajouter change la fraction : 2/3 ≈ 0,67 et 3/4 = 0,75.": "الإضافة تغيّر الكسر: 2/3 ≈ 0,67 و 3/4 = 0,75.",
"Simplifier 9/12 par 3 donne 3/4.": "اختزال 9/12 على 3 يعطي 3/4.",
"9 ÷ 3 = 3 et 12 ÷ 3 = 4.": "9 ÷ 3 = 3 و 12 ÷ 3 = 4.",
"Complète : 2/5 = ?/20.": "أكمل: 2/5 = ?/20.",
"5 × 4 = 20, donc 2 × 4.": "5 × 4 = 20، إذن 2 × 4.",
"La fraction 8/12, simplifiée au maximum, est :": "الكسر 8/12 بعد اختزاله إلى أقصى حد هو:",
"On divise 8 et 12 par 4.": "نقسم 8 و 12 على 4.",
"9/12 est égal à :": "9/12 يساوي:",
"On simplifie par 3.": "نختزل على 3.",
"Un tour complet mesure 360°.": "قياس الدورة الكاملة 360°.",
"Partagé en n parts égales : 360 ÷ n.": "إذا قسمناها إلى n أجزاء متساوية: 360 ÷ n.",
"Un angle de 120° est aigu.": "زاوية قياسها 120° حادة.",
"Entre 90° et 180°, il est obtus.": "بين 90° و 180° تكون منفرجة.",
"Un angle droit mesure 90°.": "قياس الزاوية القائمة 90°.",
"Le coin d’une feuille.": "ركن الورقة.",
"Parasol de 12 parts égales : combien de degrés font 5 parts ?": "مظلة من 12 جزءا متساويا: كم درجة تساوي 5 أجزاء؟",
"360 ÷ 12 = 30°, puis 5 × 30.": "360 ÷ 12 = 30°، ثم 5 × 30.",
"Un angle de 150° est :": "زاوية قياسها 150° هي:",
"Entre 90° et 180°.": "بين 90° و 180°.",
"obtus": "منفرجة",
"aigu": "حادة",
"droit": "قائمة",
"Un parasol de 6 parts égales : chaque part fait": "مظلة من 6 أجزاء متساوية: كل جزء قياسه"
});
