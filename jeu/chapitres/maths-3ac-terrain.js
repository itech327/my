/* Carte de chapitre « الباب الموالي » · Maths 3AC · Le terrain du quartier (Thalès, réciproque de Pythagore, inéquations, moyenne).
   Les trois portes et le coffre : leçons Pro (créée le 13 décembre), sans « url ».
   Fil rouge : le club du quartier prépare son terrain : la hauteur du poteau d’éclairage, l’angle droit du coin, le budget des filets, puis les buts de la saison.
   Valeurs vérifiées par test/verif-maths-3ac-terrain.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-3ac-terrain',
  storageKey: 'bab_mowali_maths3ac_terrain_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 3AC · Le terrain du quartier',
  kickerAr: 'الرياضيات · الثالثة إعدادي · ملعب الحي',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'La moyenne d’une série statistique',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [76, 47, 22], stuck: [0, 3, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 poteau:'<svg class="illu" '+W+'><rect x="0" y="132" width="320" height="28" fill="#1e1a2b"/>'+
  '<line x1="60" y1="132" x2="60" y2="24" stroke="#f2eff9" stroke-width="4"/><circle cx="60" cy="22" r="7" fill="#ffcf5c"/>'+
  '<line x1="60" y1="132" x2="276" y2="132" stroke="#9b92dc" stroke-width="5" stroke-opacity=".7"/>'+
  '<line x1="240" y1="132" x2="240" y2="105" stroke="#6ccdb6" stroke-width="3"/><line x1="240" y1="132" x2="276" y2="132" stroke="#6ccdb6" stroke-width="5"/>'+
  '<line x1="60" y1="24" x2="276" y2="132" stroke="#aaa3bf" stroke-dasharray="4 4"/>'+
  '<g class="scn-pre a-pulse">'+T(28,80,'h = ?','#f27b60',14,1)+'</g>'+T(150,152,'ombre du poteau : 12 m','#9b92dc',11,1)+T(252,98,'1,5 m','#6ccdb6',11,1)+T(262,147,'2 m','#6ccdb6',11,1)+'<g class="scn-rev">'+T(28,80,'9 m','#ffcf5c',13,1)+'</g>'+'</svg>',
 coin:'<svg class="illu" '+W+'>'+
  '<polygon points="70,130 230,130 70,22" fill="#6ccdb6" fill-opacity=".14" stroke="#6ccdb6" stroke-width="2"/>'+
  '<rect x="70" y="118" width="12" height="12" fill="none" stroke="#ffcf5c" stroke-width="1.5"/>'+'<g class="scn-pre a-pulse">'+T(76,112,'?','#ffcf5c',12,1)+'</g>'+
  T(150,148,'40 m','#f2eff9',12,1)+T(48,80,'30 m','#f2eff9',12,1)+T(168,70,'50 m','#f2eff9',12,1)+
  '<g class="scn-pre">'+T(270,60,'angle droit ?','#f27b60',13,1)+'</g>'+T(270,80,'sans équerre géante','#aaa3bf',11)+'<g class="scn-rev">'+T(270,60,'30² + 40² = 50²','#ffcf5c',11,1)+T(76,112,'90°','#ffcf5c',11,1)+'</g>'+'</svg>',
 filets:'<svg class="illu" '+W+'>'+
  '<rect x="24" y="30" width="110" height="86" rx="6" fill="#2f2942"/>'+T(79,58,'Caisse du club','#aaa3bf',11)+T(79,86,'2 000 DH','#ffcf5c',18,1)+
  T(79,106,'peinture : 600 DH','#f2eff9',10)+
  [0,1,2,3,4,5].map(function(i){var x=160+(i%3)*50,y=30+Math.floor(i/3)*48;return '<rect x="'+x+'" y="'+y+'" width="40" height="36" fill="none" stroke="#9b92dc" stroke-width="1.5"/>'+
   '<path d="M'+(x+10)+' '+y+'v36M'+(x+20)+' '+y+'v36M'+(x+30)+' '+y+'v36M'+x+' '+(y+12)+'h40M'+x+' '+(y+24)+'h40" stroke="#9b92dc" stroke-opacity=".5"/>'}).join('')+
  '<g class="scn-pre">'+T(160,148,'350 DH le filet : combien au maximum ?','#f27b60',11,1)+'</g>'+'<g class="scn-rev">'+T(160,148,'600 + 350x ≤ 2 000 : 4 filets','#ffcf5c',11,1)+'</g>'+'</svg>',
 buts:'<svg class="illu" '+W+'>'+
  '<line x1="40" y1="130" x2="290" y2="130" stroke="#aaa3bf" stroke-width="1.5"/>'+
  [[0,2],[1,3],[2,4],[5,1]].map(function(p,i){var x=70+i*60,h=p[1]*20;return '<rect x="'+(x-16)+'" y="'+(130-h)+'" width="32" height="'+h+'" fill="#e371cb" fill-opacity=".6"/>'+
   T(x,146,p[0]+' but'+(p[0]>1?'s':''),'#f2eff9',11,1)+T(x,124-h,p[1]+' match'+(p[1]>1?'s':''),'#aaa3bf',10)}).join('')+
  T(160,18,'(0 + 1 + 2 + 5) ÷ 4 = 2 ?','#f27b60',12,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Le poteau mesure :", "qAr": "العمود طوله:", "o": [["1,5 m × 2 = 3 m", "1,5 m × 2 = 3 m"], ["9 m", "9 m"], ["16 m", "16 m"]], "cap": "Mêmes rayons, même forme : h = 12 × 1,5 ÷ 2 = 9 m.", "capAr": "نفس الأشعة، نفس الشكل: h = 12 × 1,5 ÷ 2 = 9 m."},id:'maths-3ac-thales',title:'Le théorème de Thalès',ar:'مبرهنة طالس',ill:'poteau',
 hook:'Le club veut changer l’ampoule du poteau d’éclairage, mais personne ne sait quelle échelle louer. À la même heure, un bâton de 1,5 m fait une ombre de 2 m, et le poteau fait une ombre de 12 m. Quelle est la hauteur du poteau ?',
 hookAr:'يريد نادي الحي تغيير مصباح عمود الإنارة، ولا أحد يعرف أي سلم يكتري. في الساعة نفسها، عصا طولها 1,5 m تلقي ظلا طوله 2 m، والعمود يلقي ظلا طوله 12 m. ما ارتفاع العمود؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Si (MN) est parallèle à (BC), avec M sur [AB] et N sur [AC], alors AM ÷ AB = AN ÷ AC.',v:true,h:'Avec (MN) // (BC), le petit triangle AMN et le grand ABC ont des côtés proportionnels.'},
   {s:'Pour appliquer Thalès, les droites (MN) et (BC) peuvent se couper.',v:false,h:'Sans droites parallèles, les rapports ne sont pas égaux en général.'},
   {s:'Le poteau et le bâton sont verticaux, donc parallèles.',v:true,h:'Deux droites verticales sont parallèles ; les rayons du soleil le sont aussi.'}]},
  {t:'num',title:'Exercice',q:'M est sur [AB], N sur [AC] et (MN) // (BC). AM = 3 cm, AB = 5 cm et BC = 10 cm. Calcule MN, en cm.',
   ans:6,tol:0.01,unit:'cm',ph:'en cm',h:'MN ÷ BC = AM ÷ AB = 3 ÷ 5.'},
  {t:'qcm',title:'Je fais seul',q:'Avec les mêmes points, AN = 4,8 cm. Alors AC vaut :',
   o:['8 cm','2,88 cm','6 cm'],a:0,h:'AN ÷ AC = 3 ÷ 5, donc AC = 4,8 × 5 ÷ 3.'}],
 reveal:'Le bâton et le poteau sont verticaux, les rayons du soleil sont parallèles : les deux triangles ont la même forme. Donc h ÷ 12 = 1,5 ÷ 2, et h = 12 × 1,5 ÷ 2 = 9 m. Il faut une échelle qui monte à 9 m.',
 revealAr:'العصا والعمود عموديان، وأشعة الشمس متوازية: للمثلثين الشكل نفسه. إذن h ÷ 12 = 1,5 ÷ 2، و h = 12 × 1,5 ÷ 2 = 9 m. نحتاج سلما يصل إلى 9 m.',
 cliff:'Pour tracer le coin du terrain, on mesure 30 m sur un côté, 40 m sur l’autre et 50 m entre les deux bouts. Le coin est-il vraiment un angle droit ?',
 cliffAr:'لرسم ركن الملعب، قسنا 30 m على ضلع و 40 m على الآخر و 50 m بين الطرفين. هل الركن زاوية قائمة حقا؟'},
{bet:{"q": "Avec 30 m, 40 m et 50 m, le coin est :", "qAr": "بـ 30 m و 40 m و 50 m، الزاوية:", "o": [["droit", "قائمة"], ["pas droit", "ليست قائمة"], ["impossible à savoir sans équerre", "لا يمكن معرفتها بلا مزواة"]], "cap": "30² + 40² = 2 500 = 50² : la réciproque de Pythagore dit qu’il est droit.", "capAr": "30² + 40² = 2 500 = 50²: مبرهنة فيثاغورس العكسية تقول إنها قائمة."},id:'maths-3ac-pythagore-reciproque',title:'La réciproque de Pythagore',ar:'المبرهنة العكسية لفيثاغورس',ill:'coin',
 key:{q:'La hauteur du poteau d’éclairage est :',o:['9 m','16 m','6 m'],a:0,h:'h ÷ 12 = 1,5 ÷ 2.'},
 hook:'Pour tracer le coin du terrain, on mesure 30 m sur un côté, 40 m sur l’autre, et 50 m entre les deux bouts. On n’a pas d’équerre de 40 m. Le coin est-il vraiment un angle droit ?',
 hookAr:'لرسم ركن الملعب، قسنا 30 m على ضلع و 40 m على الآخر، و 50 m بين الطرفين. لا نملك كوسا طوله 40 m. هل الركن زاوية قائمة حقا؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Si, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle.',v:true,h:'Exemple : 3² + 4² = 25 = 5², donc le triangle de côtés 3, 4 et 5 est rectangle.'},
   {s:'Un triangle de côtés 4, 5 et 6 est rectangle.',v:false,h:'6² = 36, mais 4² + 5² = 41.'},
   {s:'Pour appliquer la réciproque, on prend le carré du plus grand côté.',v:true,h:'Le plus grand côté serait l’hypoténuse.'}]},
  {t:'num',title:'Exercice',q:'Un triangle a des côtés de 6 cm, 8 cm et 10 cm. Calcule 6² + 8².',
   ans:100,tol:0.01,unit:'',ph:'6² + 8² = …',h:'36 + 64. Compare ensuite avec 10².'},
  {t:'qcm',title:'Je fais seul',q:'Quel triangle est rectangle ?',
   o:['5 cm, 12 cm, 13 cm','6 cm, 7 cm, 9 cm','4 cm, 5 cm, 7 cm'],a:0,h:'5² + 12² = 25 + 144 = 169 = 13².'}],
 reveal:'Le plus grand côté mesure 50 m : 50² = 2 500. Et 30² + 40² = 900 + 1 600 = 2 500. Les deux sont égaux, donc d’après la réciproque de Pythagore, le coin est bien un angle droit.',
 revealAr:'أكبر ضلع طوله 50 m: 50² = 2 500. و 30² + 40² = 900 + 1 600 = 2 500. القيمتان متساويتان، إذن حسب المبرهنة العكسية لفيثاغورس، الركن زاوية قائمة فعلا.',
 cliff:'La caisse du club a 2 000 DH. La peinture des lignes coûte 600 DH, et chaque filet de but 350 DH. Combien de filets peut-on acheter au maximum ?',
 cliffAr:'في صندوق النادي 2 000 DH. صباغة الخطوط تكلف 600 DH، وكل شبكة مرمى 350 DH. كم شبكة يمكن شراؤها على الأكثر؟'},
{bet:{"q": "Le trésorier peut acheter au maximum :", "qAr": "يمكن لأمين المال أن يشتري على الأكثر:", "o": [["5 filets (2 000 ÷ 350)", "5 شباك (2 000 ÷ 350)"], ["4 filets", "4 شباك"]], "cap": "600 + 350x ≤ 2 000 donne x ≤ 4 : la peinture compte aussi.", "capAr": "600 + 350x ≤ 2 000 تعطي x ≤ 4: الصباغة تُحسب أيضا."},id:'maths-3ac-inequations',title:'Les inéquations',ar:'المتراجحات',ill:'filets',
 key:{q:'Un triangle de côtés 30 m, 40 m et 50 m est :',o:['rectangle','isocèle','équilatéral'],a:0,h:'30² + 40² = 2 500 = 50².'},
 hook:'La caisse du club a 2 000 DH. La peinture des lignes coûte 600 DH, et chaque filet de but coûte 350 DH. Le trésorier veut le plus de filets possible sans dépasser la caisse. Combien peut-il en acheter ?',
 hookAr:'في صندوق النادي 2 000 DH. صباغة الخطوط تكلف 600 DH، وكل شبكة مرمى تكلف 350 DH. يريد أمين المال أكبر عدد من الشبكات دون تجاوز ما في الصندوق. كم شبكة يمكنه شراؤها؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Si x < 5, alors x + 3 < 8.',v:true,h:'Ajouter le même nombre ne change pas le sens.'},
   {s:'Si −2x < 6, alors x < −3.',v:false,h:'On divise par −2, un nombre négatif : le sens change, x > −3.'},
   {s:'« Sans dépasser 2 000 DH » s’écrit « ≤ 2 000 ».',v:true,h:'Ne pas dépasser, c’est être inférieur ou égal.'}]},
  {t:'num',title:'Exercice',q:'Résous 600 + 350x ≤ 2 000. Quel est le plus grand x possible ?',
   ans:4,tol:0.001,unit:'',ph:'x ≤ …',h:'Retranche 600, puis divise par 350, un nombre positif.'},
  {t:'qcm',title:'Je fais seul',q:'Les solutions de −3x > 12 sont :',
   o:['x < −4','x > −4','x < 4'],a:0,h:'On divise par −3 : le sens de l’inégalité change.'}],
 reveal:'On écrit 600 + 350x ≤ 2 000, donc 350x ≤ 1 400, donc x ≤ 4. Le trésorier peut acheter 4 filets : 600 + 4 × 350 = 2 000 DH, la caisse est vide mais pas dépassée.',
 revealAr:'نكتب 600 + 350x ≤ 2 000، إذن 350x ≤ 1 400، إذن x ≤ 4. يستطيع أمين المال شراء 4 شبكات: 600 + 4 × 350 = 2 000 DH، فيفرغ الصندوق دون تجاوزه.',
 cliff:'Sur 10 matchs, l’équipe a marqué 0 but deux fois, 1 but trois fois, 2 buts quatre fois et 5 buts une fois. L’entraîneur dit : « 2 buts par match en moyenne ». A-t-il raison ?',
 cliffAr:'في 10 مباريات، سجل الفريق 0 هدف مرتين، وهدفا واحدا ثلاث مرات، وهدفين أربع مرات، و 5 أهداف مرة واحدة. يقول المدرب: «هدفان في المباراة كمعدل». هل هو محق؟'},
{id:'maths-3ac-moyenne',chest:true,title:'Chapitre suivant : la moyenne',ar:'الفصل الموالي: المعدل',ill:'buts',
 key:{q:'Avec 2 000 DH, 600 DH de peinture et des filets à 350 DH, le nombre maximum de filets est :',o:['4','5','3'],a:0,h:'600 + 350x ≤ 2 000 donne x ≤ 4.'},
 hook:'Sur 10 matchs, l’équipe a marqué 0 but deux fois, 1 but trois fois, 2 buts quatre fois et 5 buts une fois. L’entraîneur calcule (0 + 1 + 2 + 5) ÷ 4 = 2 et annonce « 2 buts par match en moyenne ». Son calcul tient-il compte du nombre de matchs pour chaque score ?',
 hookAr:'في 10 مباريات، سجل الفريق 0 هدف مرتين، وهدفا واحدا ثلاث مرات، وهدفين أربع مرات، و 5 أهداف مرة واحدة. يحسب المدرب (0 + 1 + 2 + 5) ÷ 4 = 2 ويعلن «هدفان في المباراة كمعدل». هل يأخذ حسابه بعين الاعتبار عدد المباريات لكل نتيجة؟'}
  ],
  audio: ['audio/t3ac-bab1.mp3','audio/t3ac-bab2.mp3','audio/t3ac-bab3.mp3','audio/t3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Si (MN) est parallèle à (BC), avec M sur [AB] et N sur [AC], alors AM ÷ AB = AN ÷ AC.": "إذا كان (MN) موازيا لـ (BC)، مع M على [AB] و N على [AC]، فإن AM ÷ AB = AN ÷ AC.",
"Avec (MN) // (BC), le petit triangle AMN et le grand ABC ont des côtés proportionnels.": "مع (MN) // (BC)، أضلاع المثلث الصغير AMN والكبير ABC متناسبة.",
"Pour appliquer Thalès, les droites (MN) et (BC) peuvent se couper.": "لتطبيق طاليس، يمكن أن يتقاطع المستقيمان (MN) و (BC).",
"Sans droites parallèles, les rapports ne sont pas égaux en général.": "بدون مستقيمين متوازيين، النسب غير متساوية عموما.",
"Le poteau et le bâton sont verticaux, donc parallèles.": "العمود والعصا عموديان، إذن متوازيان.",
"Deux droites verticales sont parallèles ; les rayons du soleil le sont aussi.": "مستقيمان عموديان متوازيان؛ وأشعة الشمس متوازية أيضا.",
"M est sur [AB], N sur [AC] et (MN) // (BC). AM = 3 cm, AB = 5 cm et BC = 10 cm. Calcule MN, en cm.": "M على [AB] و N على [AC] و (MN) // (BC). AM = 3 cm و AB = 5 cm و BC = 10 cm. احسب MN بالسنتيمتر.",
"Avec les mêmes points, AN = 4,8 cm. Alors AC vaut :": "بنفس النقط، AN = 4,8 cm. إذن AC يساوي:",
"AN ÷ AC = 3 ÷ 5, donc AC = 4,8 × 5 ÷ 3.": "AN ÷ AC = 3 ÷ 5، إذن AC = 4,8 × 5 ÷ 3.",
"La hauteur du poteau d’éclairage est :": "ارتفاع عمود الإنارة هو:",
"Si, dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres, le triangle est rectangle.": "إذا كان، في مثلث، مربع أكبر ضلع يساوي مجموع مربعي الضلعين الآخرين، فالمثلث قائم.",
"Exemple : 3² + 4² = 25 = 5², donc le triangle de côtés 3, 4 et 5 est rectangle.": "مثال: 3² + 4² = 25 = 5²، إذن المثلث الذي أضلاعه 3 و 4 و 5 قائم.",
"Un triangle de côtés 4, 5 et 6 est rectangle.": "المثلث الذي أضلاعه 4 و 5 و 6 قائم.",
"6² = 36, mais 4² + 5² = 41.": "6² = 36، لكن 4² + 5² = 41.",
"Pour appliquer la réciproque, on prend le carré du plus grand côté.": "لتطبيق المبرهنة العكسية نأخذ مربع أكبر ضلع.",
"Le plus grand côté serait l’hypoténuse.": "أكبر ضلع سيكون هو الوتر.",
"Un triangle a des côtés de 6 cm, 8 cm et 10 cm. Calcule 6² + 8².": "مثلث أطوال أضلاعه 6 cm و 8 cm و 10 cm. احسب 6² + 8².",
"36 + 64. Compare ensuite avec 10².": "36 + 64. قارن بعد ذلك مع 10².",
"Quel triangle est rectangle ?": "أي مثلث قائم؟",
"Un triangle de côtés 30 m, 40 m et 50 m est :": "المثلث الذي أضلاعه 30 m و 40 m و 50 m هو:",
"rectangle": "قائم",
"isocèle": "متساوي الساقين",
"équilatéral": "متساوي الأضلاع",
"Si x < 5, alors x + 3 < 8.": "إذا كان x < 5 فإن x + 3 < 8.",
"Ajouter le même nombre ne change pas le sens.": "إضافة نفس العدد لا تغيّر المنحى.",
"Si −2x < 6, alors x < −3.": "إذا كان −2x < 6 فإن x < −3.",
"On divise par −2, un nombre négatif : le sens change, x > −3.": "نقسم على −2، وهو عدد سالب: يتغير المنحى، x > −3.",
"« Sans dépasser 2 000 DH » s’écrit « ≤ 2 000 ».": "« دون تجاوز 2 000 DH » تُكتب « ≤ 2 000 ».",
"Ne pas dépasser, c’est être inférieur ou égal.": "عدم التجاوز يعني أصغر من أو يساوي.",
"Résous 600 + 350x ≤ 2 000. Quel est le plus grand x possible ?": "حل 600 + 350x ≤ 2 000. ما أكبر قيمة ممكنة لـ x؟",
"Retranche 600, puis divise par 350, un nombre positif.": "اطرح 600، ثم اقسم على 350، وهو عدد موجب.",
"Les solutions de −3x > 12 sont :": "حلول −3x > 12 هي:",
"On divise par −3 : le sens de l’inégalité change.": "نقسم على −3: يتغير منحى المتفاوتة.",
"Avec 2 000 DH, 600 DH de peinture et des filets à 350 DH, le nombre maximum de filets est :": "مع 2 000 DH، و 600 DH للصباغة وشباك ثمن كل منها 350 DH، أكبر عدد من الشباك هو:",
"600 + 350x ≤ 2 000 donne x ≤ 4.": "600 + 350x ≤ 2 000 تعطي x ≤ 4."
});
