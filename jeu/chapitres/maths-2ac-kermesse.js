/* Carte de chapitre « الباب الموالي » · Maths 2AC · La kermesse (révision de fin de semestre : puissances, calcul littéral, équations, puis défi).
   Portes : leçons Pro. Coffre : défi de révision sans leçon propre (course:false), qui réunit les trois portes (créée le 18 décembre).
   Fil rouge : la classe organise une kermesse pour payer le bus de la sortie : le message qui circule, le stand, les tickets.
   Valeurs vérifiées par test/verif-maths-2ac-kermesse.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-2ac-kermesse',
  storageKey: 'bab_mowali_maths2ac_kermesse_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 2AC · La kermesse (révision du semestre)',
  kickerAr: 'الرياضيات · الثانية إعدادي · الحفل الخيري (مراجعة الدورة)',
  levelLabel: 'Les 2APIC ensemble', levelLabelAr: 'تلاميذ الثانية إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Défi de fin de semestre',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: { donePct: [78, 50, 23], stuck: [0, 3, 1] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 message:'<svg class="illu" '+W+'>'+(function(){var o='',lv=[[160]],cols=['#ffcf5c','#6ccdb6','#9b92dc','#e371cb'];
   for(var k=1;k<4;k++){var n=[];lv[k-1].forEach(function(x){var w=k===1?80:k===2?26:8.6;[-w,0,w].forEach(function(d){n.push(x+d)})});lv.push(n)}
   for(var k=1;k<4;k++)lv[k].forEach(function(x,i){var px=lv[k-1][Math.floor(i/3)];o+='<line x1="'+px+'" y1="'+(18+(k-1)*38)+'" x2="'+x+'" y2="'+(18+k*38)+'" stroke="#aaa3bf" stroke-opacity=".35"/>'});
   lv.forEach(function(r,k){r.forEach(function(x){o+='<circle cx="'+x+'" cy="'+(18+k*38)+'" r="'+(k<3?6:3.2)+'" fill="'+cols[k]+'"/>'})});return o})()+
  T(290,22,'1','#ffcf5c',11,1)+T(290,60,'3','#6ccdb6',11,1)+T(290,98,'9','#9b92dc',11,1)+T(290,136,'27','#e371cb',11,1)+'<g class="scn-pre a-pulse">'+T(160,156,'4e tour : ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(160,156,'4e tour : 3⁴ = 81','#ffcf5c',12,1)+'</g>'+'</svg>',
 stand:'<svg class="illu" '+W+'>'+
  '<rect x="60" y="40" width="200" height="70" fill="#6ccdb6" fill-opacity=".25" stroke="#6ccdb6" stroke-width="2"/>'+
  '<line class="a-flow" x1="200" y1="40" x2="200" y2="110" stroke="#6ccdb6"/>'+
  T(130,80,'x','#f2eff9',16,1)+T(230,80,'3','#f2eff9',16,1)+
  '<path d="M60 124 H260" stroke="#ffcf5c" stroke-width="1.5"/>'+T(160,140,'x + 3 (m)','#ffcf5c',12,1)+
  '<path d="M48 40 V110" stroke="#ffcf5c" stroke-width="1.5"/>'+T(34,80,'4 m','#ffcf5c',12,1)+'<g class="scn-pre">'+T(160,28,'aire du stand ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+'<rect x="200" y="40" width="60" height="70" fill="#ffcf5c" fill-opacity=".35"/>'+T(230,100,'4 × 3 = 12','#ffcf5c',10,1)+T(160,28,'4x + 12, pas 4x + 3','#ffcf5c',12,1)+'</g>'+'</svg>',
 tickets:'<svg class="illu" '+W+'>'+
  [0,1,2,3].map(function(i){return '<rect x="'+(24+i*14)+'" y="'+(44+i*10)+'" width="70" height="36" rx="5" fill="#ffcf5c" fill-opacity="'+(.35+i*.15)+'" stroke="#ffcf5c"/>'}).join('')+
  T(101,97,'5 DH','#1e1a2b',13,1)+
  '<rect x="200" y="56" width="96" height="50" rx="8" fill="#9b92dc" fill-opacity=".55"/><circle cx="222" cy="110" r="8" fill="#2f2942" stroke="#aaa3bf"/><circle cx="276" cy="110" r="8" fill="#2f2942" stroke="#aaa3bf"/>'+
  T(248,86,'bus : 400 DH','#f2eff9',12,1)+T(100,30,'caisse : 120 DH','#6ccdb6',12,1)+'<g class="scn-pre a-pulse">'+T(160,150,'combien de tickets ?','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(160,150,'5x + 120 = 400 : 56 tickets','#ffcf5c',12,1)+'</g>'+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="70" y="16" width="180" height="128" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,38,'Défi du semestre','#ffcf5c',13,1)+
  T(160,68,'1) 2⁵ = ?','#f2eff9',13,1)+T(160,94,'2) 4(x + 3) = ?','#f2eff9',13,1)+T(160,120,'3) 4(x + 3) = 2⁵','#f27b60',13,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Au 4e tour, le message touche :", "qAr": "في الدور الرابع تصل الرسالة إلى:", "o": [["12 personnes (3 × 4)", "12 شخصا (3 × 4)"], ["81 personnes (3⁴)", "81 شخصا (3⁴)"]], "cap": "À chaque tour, × 3 : 3, 9, 27, 81.", "capAr": "في كل دور × 3: 3، 9، 27، 81."},id:'maths-2ac-puissances',title:'Les puissances',ar:'القوى',ill:'message',
 hook:'Pour annoncer la kermesse, Rim envoie le message à 3 amis. Chacun l’envoie à 3 autres, et ainsi de suite. Au 4e tour, combien de nouvelles personnes reçoivent le message ? Rim dit : « 3 × 4 = 12. » A-t-elle raison ?',
 hookAr:'لتعلن عن الحفل الخيري ترسل ريم الرسالة إلى 3 أصدقاء. كل واحد يرسلها إلى 3 آخرين، وهكذا. في الدور الرابع، كم شخصا جديدا يتلقى الرسالة؟ تقول ريم: «3 × 4 = 12». هل هي محقة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'3⁴ = 3 × 3 × 3 × 3.',v:true,h:'4 facteurs égaux à 3.'},
   {s:'3⁴ = 3 × 4.',v:false,h:'Une puissance est un produit répété, pas un produit par l’exposant.'},
   {s:'Pour tout nombre a non nul, a⁰ = 1.',v:true,h:'Exemple : 3⁰ = 1 et 10⁰ = 1. Une puissance d’exposant 0 vaut toujours 1.'}]},
  {t:'num',title:'Exercice',q:'Combien vaut 3² × 3³ ?',
   ans:243,tol:0.001,unit:'',ph:'résultat',h:'3² × 3³ = 3⁵ = 3 × 3 × 3 × 3 × 3.'},
  {t:'qcm',title:'Je fais seul',q:'2³ × 2⁴ est égal à :',
   o:['2⁷','2¹²','4⁷'],a:0,h:'Même base : on additionne les exposants.'}],
 reveal:'Non. À chaque tour, le nombre est multiplié par 3 : 3, puis 9, puis 27, puis 81. Au 4e tour, 3⁴ = 3 × 3 × 3 × 3 = 81 personnes reçoivent le message, pas 12.',
 revealAr:'لا. في كل دور يُضرب العدد في 3: 3 ثم 9 ثم 27 ثم 81. في الدور الرابع يتلقى الرسالة 3⁴ = 3 × 3 × 3 × 3 = 81 شخصا، لا 12.',
 cliff:'La classe tient un stand rectangulaire : 4 m de large, et x + 3 mètres de long. Rim écrit l’aire : 4(x + 3) = 4x + 3. Est-ce juste ?',
 cliffAr:'يقيم القسم رواقا مستطيلا: عرضه 4 m وطوله x + 3 متر. تكتب ريم المساحة: 4(x + 3) = 4x + 3. هل هذا صحيح؟'},
{bet:{"q": "L’aire 4(x + 3) est égale à :", "qAr": "المساحة 4(x + 3) تساوي:", "o": [["4x + 3", "4x + 3"], ["4x + 12", "4x + 12"]], "cap": "Le 4 multiplie aussi le 3 : la bande jaune vaut 12 m².", "capAr": "العدد 4 يضرب 3 أيضا: الشريط الأصفر 12 m²."},id:'maths-2ac-calcul-litteral',title:'Le calcul littéral',ar:'الحساب الحرفي',ill:'stand',
 key:{q:'Au 4e tour, le message atteint :',o:['81 personnes','12 personnes','64 personnes'],a:0,h:'3⁴.'},
 hook:'Le stand de la classe est un rectangle de 4 m de large et de x + 3 mètres de long. Rim écrit son aire : 4(x + 3) = 4x + 3. Avec x = 5, quelle est la vraie aire du stand ?',
 hookAr:'رواق القسم مستطيل عرضه 4 m وطوله x + 3 متر. تكتب ريم مساحته: 4(x + 3) = 4x + 3. مع x = 5، ما المساحة الحقيقية للرواق؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'k(a + b) = ka + kb.',v:true,h:'Le facteur multiplie chaque terme.'},
   {s:'4(x + 3) = 4x + 3.',v:false,h:'Le 4 multiplie aussi le 3 : 4x + 12.'},
   {s:'Développer, c’est transformer un produit en somme.',v:true,h:'On enlève la parenthèse.'}]},
  {t:'num',title:'Exercice',q:'Aire du stand 4(x + 3) pour x = 5 : combien de m² ?',
   ans:32,tol:0.001,unit:'m²',ph:'en m²',h:'4 × (5 + 3) = 4 × 8.'},
  {t:'qcm',title:'Je fais seul',q:'2(3x − 5) est égal à :',
   o:['6x − 10','6x − 5','5x − 10'],a:0,h:'2 × 3x et 2 × 5.'}],
 reveal:'Non : le 4 multiplie chacun des deux termes. 4(x + 3) = 4x + 12. Avec x = 5 : 4 × 5 + 12 = 32 m², comme 4 × 8 = 32. La formule de Rim donnerait 23 m², c’est faux.',
 revealAr:'لا: العدد 4 يضرب كلا الحدين. 4(x + 3) = 4x + 12. مع x = 5: 4 × 5 + 12 = 32 m²، مثل 4 × 8 = 32. صيغة ريم تعطي 23 m²، وهذا خطأ.',
 cliff:'La caisse de la classe contient déjà 120 DH. Le bus de la sortie coûte 400 DH, et un ticket de kermesse se vend 5 DH. Combien de tickets faut-il vendre ?',
 cliffAr:'صندوق القسم فيه مسبقا 120 DH. حافلة الرحلة تكلف 400 DH، وتذكرة الحفل تباع بـ 5 DH. كم تذكرة يجب بيعها؟'},
{bet:{"q": "Pour payer le bus, il faut vendre :", "qAr": "لأداء ثمن الحافلة يجب بيع:", "o": [["80 tickets (400 ÷ 5)", "80 تذكرة (400 ÷ 5)"], ["56 tickets", "56 تذكرة"]], "cap": "La caisse a déjà 120 DH : 5x = 280, donc x = 56.", "capAr": "في الصندوق 120 DH: 5x = 280، إذن x = 56."},id:'maths-2ac-equations',title:'Les équations',ar:'المعادلات',ill:'tickets',
 key:{q:'Pour x = 5, l’aire 4(x + 3) vaut :',o:['32 m²','23 m²','20 m²'],a:0,h:'4 × 8.'},
 hook:'La caisse de la classe contient déjà 120 DH. Le bus de la sortie coûte 400 DH, et chaque ticket de la kermesse se vend 5 DH. Combien de tickets faut-il vendre, exactement, pour payer le bus ?',
 hookAr:'صندوق القسم فيه مسبقا 120 DH. حافلة الرحلة تكلف 400 DH، وكل تذكرة للحفل تباع بـ 5 DH. كم تذكرة يجب بيعها بالضبط لأداء ثمن الحافلة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'On peut retrancher un même nombre aux deux membres d’une égalité.',v:true,h:'L’égalité reste vraie.'},
   {s:'Pour résoudre 5x = 280, on retranche 5 aux deux membres.',v:false,h:'On divise les deux membres par 5.'},
   {s:'La situation s’écrit 5x + 120 = 400.',v:true,h:'x tickets à 5 DH, plus les 120 DH de la caisse.'}]},
  {t:'num',title:'Exercice',q:'Résous 3x + 7 = 31. Que vaut x ?',
   ans:8,tol:0.001,unit:'',ph:'x = …',h:'3x = 24, puis x = 8.'},
  {t:'qcm',title:'Je fais seul',q:'La solution de 5x + 120 = 400 est :',
   o:['x = 56','x = 104','x = 80'],a:0,h:'5x = 280, puis 280 ÷ 5.'}],
 reveal:'On écrit 5x + 120 = 400. On retranche 120 : 5x = 280. On divise par 5 : x = 56. Il faut vendre 56 tickets. Vérification : 5 × 56 + 120 = 280 + 120 = 400 DH.',
 revealAr:'نكتب 5x + 120 = 400. نطرح 120: 5x = 280. نقسم على 5: x = 56. يجب بيع 56 تذكرة. التحقق: 5 × 56 + 120 = 280 + 120 = 400 DH.',
 cliff:'Dernier défi avant les vacances : une seule question qui réunit les trois portes. Prêt ?',
 cliffAr:'آخر تحد قبل العطلة: سؤال واحد يجمع الأبواب الثلاثة. مستعد؟'},
{id:'defi-semestre',chest:true,course:false,title:'Coffre : le défi du semestre',ar:'الصندوق: تحدي الدورة',ill:'defi',
 key:{q:'La solution de 5x + 120 = 400 est :',o:['x = 56','x = 104','x = 80'],a:0,h:'5x = 280.'},
 hook:'Le défi du semestre, en trois étapes : 1) Calcule 2⁵. 2) Développe 4(x + 3). 3) Le stand a une aire égale à 2⁵ m² : résous 4(x + 3) = 2⁵ pour trouver x.',
 hookAr:'تحدي الدورة في ثلاث مراحل: 1) احسب 2⁵. 2) انشر 4(x + 3). 3) مساحة الرواق تساوي 2⁵ m²: حل المعادلة 4(x + 3) = 2⁵ لتجد x.'}
  ],
  audio: ['audio/rv2ac-bab1.mp3','audio/rv2ac-bab2.mp3','audio/rv2ac-bab3.mp3','audio/rv2ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"4 facteurs égaux à 3.": "4 عوامل كلها تساوي 3.",
"Une puissance est un produit répété, pas un produit par l’exposant.": "القوة جداء متكرر، وليست ضربا في الأس.",
"Pour tout nombre a non nul, a⁰ = 1.": "لكل عدد a غير منعدم، a⁰ = 1.",
"Exemple : 3⁰ = 1 et 10⁰ = 1. Une puissance d’exposant 0 vaut toujours 1.": "مثال: 3⁰ = 1 و 10⁰ = 1. القوة ذات الأس 0 تساوي دائما 1.",
"Combien vaut 3² × 3³ ?": "كم يساوي 3² × 3³؟",
"2³ × 2⁴ est égal à :": "2³ × 2⁴ يساوي:",
"Même base : on additionne les exposants.": "نفس الأساس: نجمع الأسس.",
"Au 4e tour, le message atteint :": "في الدورة الرابعة تصل الرسالة إلى:",
"81 personnes": "81 شخصا",
"12 personnes": "12 شخصا",
"64 personnes": "64 شخصا",
"k(a + b) = ka + kb.": "k(a + b) = ka + kb.",
"Le facteur multiplie chaque terme.": "العامل يضرب كل حد.",
"Le 4 multiplie aussi le 3 : 4x + 12.": "العدد 4 يضرب 3 أيضا: 4x + 12.",
"Développer, c’est transformer un produit en somme.": "النشر هو تحويل جداء إلى مجموع.",
"On enlève la parenthèse.": "نزيل القوس.",
"Aire du stand 4(x + 3) pour x = 5 : combien de m² ?": "مساحة الجناح 4(x + 3) من أجل x = 5: كم m²؟",
"2(3x − 5) est égal à :": "2(3x − 5) يساوي:",
"2 × 3x et 2 × 5.": "2 × 3x و 2 × 5.",
"Pour x = 5, l’aire 4(x + 3) vaut :": "من أجل x = 5، المساحة 4(x + 3) تساوي:",
"On peut retrancher un même nombre aux deux membres d’une égalité.": "يمكن طرح نفس العدد من طرفي متساوية.",
"L’égalité reste vraie.": "المتساوية تبقى صحيحة.",
"Pour résoudre 5x = 280, on retranche 5 aux deux membres.": "لحل 5x = 280 نطرح 5 من الطرفين.",
"On divise les deux membres par 5.": "نقسم الطرفين على 5.",
"La situation s’écrit 5x + 120 = 400.": "الوضعية تُكتب 5x + 120 = 400.",
"x tickets à 5 DH, plus les 120 DH de la caisse.": "x تذكرة بـ 5 DH، زائد 120 DH الموجودة في الصندوق.",
"Résous 3x + 7 = 31. Que vaut x ?": "حل 3x + 7 = 31. كم يساوي x؟",
"3x = 24, puis x = 8.": "3x = 24، ثم x = 8.",
"La solution de 5x + 120 = 400 est :": "حل المعادلة 5x + 120 = 400 هو:",
"5x = 280, puis 280 ÷ 5.": "5x = 280، ثم 280 ÷ 5."
});
