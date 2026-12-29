/* Carte de chapitre « الباب الموالي » · Maths 2AC · L’espace (patron du prisme, pyramides et cônes, patron du cône, Pythagore dans l’espace).
   Portes 1 et 3 : leçon Pro « Patrons du prisme et du cône » (modes prisme et cône). Porte 2 : leçon Pro « Pyramides et cônes » (depuis le 12 décembre).
   Coffre : leçon Pro 3AC « Pythagore dans l’espace », un aperçu de l’année suivante.
   Fil rouge : une boîte qu’on déplie, un cornet qu’on remplit, un chapeau qu’on découpe, puis sa hauteur.
   Valeurs vérifiées par test/verif-maths-2ac-espace.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'maths-2ac-espace',
  storageKey: 'bab_mowali_maths2ac_espace_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'Maths · 2AC · L’espace',
  kickerAr: 'الرياضيات · الثانية إعدادي · الهندسة الفضائية',
  levelLabel: 'Les 2APIC ensemble', levelLabelAr: 'تلاميذ الثانية إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'Pythagore dans l’espace (3AC)',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=2APIC */
  sim: { donePct: [80, 52, 25], stuck: [0, 2, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'};
    return {
 boite:'<svg class="illu" '+W+'>'+
  '<polygon points="40,60 100,60 100,120 40,120" fill="#9b92dc" fill-opacity=".75"/><polygon points="40,60 62,42 122,42 100,60" fill="#9b92dc"/><polygon points="100,60 122,42 122,102 100,120" fill="#6a5fc4"/>'+
  T(70,138,'10 cm','#f2eff9',11,1)+T(132,76,'4 cm','#f2eff9',11,1)+T(30,94,'6','#f2eff9',11,1)+
  '<path d="M140 80 h22" stroke="#aaa3bf" stroke-width="2"/><path d="M162 75 l8 5 l-8 5 z" fill="#aaa3bf"/>'+
  [[200,56,40,24],[240,56,20,24],[260,56,40,24],[300,56,0,0],[180,56,20,24],[200,32,40,24],[200,80,40,24]].filter(function(r){return r[2]}).map(function(r){return '<rect x="'+r[0]+'" y="'+r[1]+'" width="'+r[2]+'" height="'+r[3]+'" fill="#ffcf5c" fill-opacity=".25" stroke="#ffcf5c" stroke-width="1.5"/>'}).join('')+
  '<g class="scn-pre a-pulse">'+T(240,128,'carton = ? cm²','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(240,128,'248 cm²','#ffcf5c',13,1)+'</g>'+'</svg>',
 cornet:'<svg class="illu" '+W+'><rect x="0" y="140" width="320" height="20" fill="#1e1a2b"/>'+
  '<path d="M60 40 L110 40 L85 130 Z" fill="#ffcf5c" fill-opacity=".8"/><ellipse cx="85" cy="40" rx="25" ry="7" fill="#f2eff9" fill-opacity=".8"/>'+
  '<rect x="200" y="40" width="50" height="90" fill="#6ccdb6" fill-opacity=".35" stroke="#6ccdb6" stroke-width="2"/><ellipse cx="225" cy="40" rx="25" ry="7" fill="none" stroke="#6ccdb6" stroke-width="2"/>'+
  T(85,152,'cornet','#f2eff9',11,1)+T(225,152,'pot','#f2eff9',11,1)+T(155,74,'même base','#aaa3bf',11)+T(155,90,'même hauteur','#aaa3bf',11)+'<g class="scn-pre a-pulse">'+T(155,26,'combien de cornets ?','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(155,26,'3 cornets : V = B × h ÷ 3','#ffcf5c',11,1)+'</g>'+'</svg>',
 chapeau:'<svg class="illu" '+W+'>'+
  '<path d="M70 120 L100 30 L130 120 Z" fill="#e371cb" fill-opacity=".75"/><ellipse cx="100" cy="120" rx="30" ry="7" fill="#e371cb"/>'+
  [0,1,2].map(function(i){return '<circle cx="'+(90+i*10)+'" cy="'+(70+i*16)+'" r="3" fill="#ffcf5c"/>'}).join('')+
  '<path d="M150 80 h22" stroke="#aaa3bf" stroke-width="2"/><path d="M172 75 l8 5 l-8 5 z" fill="#aaa3bf"/>'+
  '<path d="M240 130 L240 26 A104 104 0 0 1 310 54 Z" fill="none" stroke="#aaa3bf" stroke-dasharray="4 4"/>'+
  '<path d="M240 130 L196 36 A104 104 0 0 1 300 46 Z" fill="#ffcf5c" fill-opacity=".3" stroke="#ffcf5c" stroke-width="2"/>'+
  T(212,96,'13 cm','#f2eff9',11,1)+T(100,146,'rayon 5 cm','#f2eff9',11,1)+'<g class="scn-pre a-pulse">'+T(256,150,'quel morceau ?','#f27b60',13,1)+'</g>'+'<g class="scn-rev">'+T(256,150,'secteur de 5/13','#ffcf5c',11,1)+'</g>'+'</svg>',
 hauteur:'<svg class="illu" '+W+'>'+
  '<path d="M110 130 L160 22 L210 130 Z" fill="#e371cb" fill-opacity=".35" stroke="#e371cb" stroke-width="2"/><ellipse cx="160" cy="130" rx="50" ry="10" fill="none" stroke="#e371cb" stroke-width="2"/>'+
  '<line x1="160" y1="22" x2="160" y2="130" stroke="#ffcf5c" stroke-width="2" stroke-dasharray="5 4"/><line x1="160" y1="130" x2="210" y2="130" stroke="#6ccdb6" stroke-width="2.5"/>'+
  '<path d="M160 120 h10 v10" fill="none" stroke="#f2eff9" stroke-width="1.5"/>'+
  T(198,70,'13 cm','#f2eff9',12,1)+T(185,146,'5 cm','#6ccdb6',12,1)+T(138,80,'h = ?','#f27b60',14,1)+T(266,40,'l’an prochain','#aaa3bf',11)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "Le carton déplié de la boîte mesure :", "qAr": "كرتون العلبة المفتوح مساحته:", "o": [["240 cm² (10 × 6 × 4)", "240 cm² (10 × 6 × 4)"], ["248 cm²", "248 cm²"]], "cap": "6 rectangles : 2 × (60 + 40 + 24) = 248 cm². 240 est un volume.", "capAr": "6 مستطيلات: 2 × (60 + 40 + 24) = 248 cm². و 240 حجم."},id:'maths-2ac-patrons-3d',title:'Le patron du prisme',ar:'نشر الموشور',ill:'boite',
 hook:'On ouvre une boîte de jus de 10 cm sur 6 cm sur 4 cm et on la déplie à plat. Quelle forme a le carton étalé ? Et combien de cm² de carton a-t-il fallu, sans compter les rabats ?',
 hookAr:'نفتح علبة عصير أبعادها 10 cm و 6 cm و 4 cm ونبسطها. ما شكل الكرتون المبسوط؟ وكم cm² من الكرتون لزم، دون حساب الأجنحة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Un pavé droit a 6 faces rectangulaires.',v:true,h:'Trois paires de faces identiques.'},
   {s:'Le patron d’un pavé droit est formé de 4 rectangles.',v:false,h:'Il en faut 6 : une par face.'},
   {s:'Un prisme droit à base triangulaire a 5 faces.',v:true,h:'2 triangles (les bases) et 3 rectangles (les faces latérales).'}]},
  {t:'num',title:'Exercice',q:'Un cube a une arête de 3 cm. Quelle est l’aire de son patron, en cm² ?',
   ans:54,tol:0.01,unit:'cm²',ph:'en cm²',h:'6 carrés de 3 × 3 = 9 cm².'},
  {t:'qcm',title:'Je fais seul',q:'Les faces latérales d’un prisme droit sont des :',
   o:['rectangles','triangles','disques'],a:0,h:'Elles relient les deux bases parallèles.'}],
 reveal:'Le carton étalé est le patron du pavé : 6 rectangles, deux de chaque sorte. Aire = 2 × (10 × 6 + 10 × 4 + 6 × 4) = 2 × (60 + 40 + 24) = 248 cm². Replié, il redevient la boîte.',
 revealAr:'الكرتون المبسوط هو نشر متوازي المستطيلات: 6 مستطيلات، كل اثنين متطابقان. المساحة = 2 × (10 × 6 + 10 × 4 + 6 × 4) = 2 × (60 + 40 + 24) = 248 cm². إذا طويناه يعود علبة.',
 cliff:'Un cornet de glace et un pot ont la même base et la même hauteur. Combien de cornets pleins faut-il pour remplir le pot ?',
 cliffAr:'قمع مثلجات وكأس لهما نفس القاعدة ونفس الارتفاع. كم قمعا مملوءا يلزم لملء الكأس؟'},
{bet:{"q": "Pour remplir le pot, il faut :", "qAr": "لملء الإناء يلزم:", "o": [["2 cornets", "2 قمعين"], ["3 cornets", "3 أقماع"]], "cap": "Volume du cône = un tiers du cylindre de même base et même hauteur.", "capAr": "حجم المخروط = ثلث الأسطوانة ذات نفس القاعدة والارتفاع."},id:'maths-2ac-pyramides-cones',title:'Pyramides et cônes',ar:'الهرم والمخروط الدوراني',ill:'cornet',
 key:{q:'Un cube d’arête 3 cm : l’aire de son patron est :',o:['54 cm²','27 cm²','9 cm²'],a:0,h:'6 faces de 9 cm².'},
 hook:'Un cornet de glace (un cône) et un pot (un cylindre) ont la même base et la même hauteur. On remplit le cornet de sable et on le verse dans le pot. Combien de cornets faut-il pour remplir le pot ?',
 hookAr:'قمع مثلجات (مخروط) وكأس (أسطوانة) لهما نفس القاعدة ونفس الارتفاع. نملأ القمع بالرمل ونفرغه في الكأس. كم قمعا يلزم لملء الكأس؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le volume d’une pyramide est (aire de la base × hauteur) ÷ 3.',v:true,h:'V = B × h ÷ 3.'},
   {s:'Un cône a le même volume qu’un cylindre de même base et même hauteur.',v:false,h:'Il en a le tiers.'},
   {s:'Si on double la hauteur d’une pyramide sans changer sa base, son volume double.',v:true,h:'V = B × h ÷ 3 : h × 2 donne V × 2.'}]},
  {t:'num',title:'Exercice',q:'Une pyramide a une base de 12 cm² et une hauteur de 5 cm. Quel est son volume, en cm³ ?',
   ans:20,tol:0.01,unit:'cm³',ph:'en cm³',h:'12 × 5 ÷ 3.'},
  {t:'qcm',title:'Je fais seul',q:'Un cône a un rayon de 3 cm et une hauteur de 4 cm. Son volume est :',
   o:['12π cm³','36π cm³','4π cm³'],a:0,h:'π × 3² × 4 ÷ 3 = π × 9 × 4 ÷ 3.'}],
 reveal:'Il faut 3 cornets. Le volume d’un cône (ou d’une pyramide) est le tiers du volume du cylindre (ou du prisme) de même base et même hauteur : V = B × h ÷ 3.',
 revealAr:'يلزم 3 أقماع. حجم المخروط (أو الهرم) هو ثلث حجم الأسطوانة (أو الموشور) التي لها نفس القاعدة ونفس الارتفاع: V = B × h ÷ 3.',
 cliff:'Pour fabriquer un chapeau d’anniversaire en forme de cône, on découpe un morceau de carton. Quelle forme a ce morceau ?',
 cliffAr:'لصنع قبعة عيد ميلاد على شكل مخروط، نقطع قطعة من الكرتون. ما شكل هذه القطعة؟'},
{bet:{"q": "Pour un chapeau de rayon 5 cm, on découpe dans le carton de rayon 13 cm :", "qAr": "لقبعة شعاعها 5 cm نقطع من الكرتون ذي الشعاع 13 cm:", "o": [["un disque entier", "قرصا كاملا"], ["un secteur, une part du disque", "قطاعا، جزءا من القرص"]], "cap": "L’arc doit faire 2 × π × 5 ≈ 31,4 cm : 5/13 du grand cercle.", "capAr": "يجب أن يكون القوس 2 × π × 5 ≈ 31,4 cm: أي 5/13 من الدائرة الكبيرة."},id:'maths-2ac-patrons-3d',title:'Le patron du cône',ar:'نشر المخروط',ill:'chapeau',
 key:{q:'Pour remplir le pot, il faut :',o:['2 cornets','3 cornets','4 cornets'],a:1,h:'Le volume du cône est le tiers.'},
 hook:'Pour fabriquer un chapeau d’anniversaire en forme de cône, de rayon 5 cm, on découpe un morceau de carton de rayon 13 cm. Quelle forme a ce morceau ? Et quelle longueur doit avoir son bord courbé ?',
 hookAr:'لصنع قبعة عيد ميلاد على شكل مخروط شعاع قاعدته 5 cm، نقطع قطعة من الكرتون شعاعها 13 cm. ما شكل هذه القطعة؟ وما الطول الذي يجب أن تكون عليه حافتها المنحنية؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Le patron d’un cône est formé d’un disque et d’un secteur circulaire.',v:true,h:'Le disque est la base, le secteur fait la surface latérale.'},
   {s:'Le rayon du secteur est le rayon de la base du cône.',v:false,h:'C’est la génératrice, la longueur du sommet au bord de la base.'},
   {s:'L’arc du secteur a la même longueur que le périmètre de la base.',v:true,h:'L’arc s’enroule exactement autour de la base.'}]},
  {t:'num',title:'Exercice',q:'Un cône a une base de rayon 4 cm. Quelle longueur doit avoir l’arc de son secteur, en cm ? (π ≈ 3,14, arrondi au dixième)',
   ans:25.1,tol:0.06,unit:'cm',ph:'en cm',h:'Le périmètre de la base : 2 × π × 4.'},
  {t:'qcm',title:'Je fais seul',q:'Le patron d’un cylindre est formé de :',
   o:['deux disques et un rectangle','un disque et un secteur','deux triangles et trois rectangles'],a:0,h:'Le rectangle s’enroule autour des deux disques.'}],
 reveal:'On découpe un secteur de disque de rayon 13 cm (la génératrice). Son arc doit faire le tour de la base : 2 × π × 5 ≈ 31,4 cm. C’est 5/13 du grand cercle, soit un angle d’environ 138°.',
 revealAr:'نقطع قطاعا دائريا شعاعه 13 cm (المولّد). يجب أن يحيط قوسه بالقاعدة: 2 × π × 5 ≈ 31,4 cm. أي 5/13 من الدائرة الكبيرة، بزاوية حوالي 138°.',
 cliff:'Le chapeau a une génératrice de 13 cm et un rayon de base de 5 cm. Quelle est sa hauteur, du sommet au centre de la base ?',
 cliffAr:'للقبعة مولّد طوله 13 cm وشعاع قاعدة 5 cm. ما ارتفاعها، من الرأس إلى مركز القاعدة؟'},
{id:'maths-3ac-pythagore-3d',chest:true,title:'L’an prochain : Pythagore dans l’espace',ar:'السنة المقبلة: فيثاغورس في الفضاء',ill:'hauteur',
 key:{q:'L’arc du chapeau (rayon de base 5 cm) mesure environ :',o:['31,4 cm','15,7 cm','78,5 cm'],a:0,h:'2 × π × 5.'},
 hook:'Le chapeau a une génératrice de 13 cm et une base de rayon 5 cm. Sa hauteur, le sommet, le centre et le bord de la base forment un triangle rectangle. Combien mesure la hauteur ? En 3AC, un théorème permet de la calculer.',
 hookAr:'للقبعة مولّد طوله 13 cm وقاعدة شعاعها 5 cm. ارتفاعها والرأس والمركز وحافة القاعدة تكوّن مثلثا قائم الزاوية. كم يبلغ الارتفاع؟ في الثالثة إعدادي، مبرهنة تسمح بحسابه.'}
  ],
  audio: ['audio/e2ac-bab1.mp3','audio/e2ac-bab2.mp3','audio/e2ac-bab3.mp3','audio/e2ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"Un pavé droit a 6 faces rectangulaires.": "متوازي المستطيلات له 6 أوجه مستطيلة.",
"Trois paires de faces identiques.": "ثلاثة أزواج من الأوجه المتطابقة.",
"Le patron d’un pavé droit est formé de 4 rectangles.": "نشر متوازي المستطيلات مكوّن من 4 مستطيلات.",
"Il en faut 6 : une par face.": "يلزم 6: واحد لكل وجه.",
"Un prisme droit à base triangulaire a 5 faces.": "الموشور القائم ذو القاعدة المثلثية له 5 أوجه.",
"2 triangles (les bases) et 3 rectangles (les faces latérales).": "مثلثان (القاعدتان) و 3 مستطيلات (الأوجه الجانبية).",
"Un cube a une arête de 3 cm. Quelle est l’aire de son patron, en cm² ?": "مكعب طول حرفه 3 cm. ما مساحة نشره بـ cm²؟",
"6 carrés de 3 × 3 = 9 cm².": "6 مربعات مساحة كل منها 3 × 3 = 9 cm².",
"Les faces latérales d’un prisme droit sont des :": "الأوجه الجانبية للموشور القائم هي:",
"Elles relient les deux bases parallèles.": "تربط بين القاعدتين المتوازيتين.",
"rectangles": "مستطيلات",
"triangles": "مثلثات",
"disques": "أقراص",
"Un cube d’arête 3 cm : l’aire de son patron est :": "مكعب حرفه 3 cm: مساحة نشره هي:",
"6 faces de 9 cm².": "6 أوجه مساحة كل منها 9 cm².",
"Le volume d’une pyramide est (aire de la base × hauteur) ÷ 3.": "حجم الهرم هو (مساحة القاعدة × الارتفاع) ÷ 3.",
"Un cône a le même volume qu’un cylindre de même base et même hauteur.": "المخروط له نفس حجم أسطوانة لها نفس القاعدة ونفس الارتفاع.",
"Il en a le tiers.": "حجمه ثلث حجمها.",
"Si on double la hauteur d’une pyramide sans changer sa base, son volume double.": "إذا ضاعفنا ارتفاع هرم دون تغيير قاعدته يتضاعف حجمه.",
"V = B × h ÷ 3 : h × 2 donne V × 2.": "V = B × h ÷ 3: h × 2 تعطي V × 2.",
"Une pyramide a une base de 12 cm² et une hauteur de 5 cm. Quel est son volume, en cm³ ?": "هرم مساحة قاعدته 12 cm² وارتفاعه 5 cm. ما حجمه بـ cm³؟",
"Un cône a un rayon de 3 cm et une hauteur de 4 cm. Son volume est :": "مخروط شعاعه 3 cm وارتفاعه 4 cm. حجمه هو:",
"Pour remplir le pot, il faut :": "لملء الإناء يلزم:",
"Le volume du cône est le tiers.": "حجم المخروط هو الثلث.",
"2 cornets": "قمعان",
"3 cornets": "3 أقماع",
"4 cornets": "4 أقماع",
"Le patron d’un cône est formé d’un disque et d’un secteur circulaire.": "نشر المخروط مكوّن من قرص وقطاع دائري.",
"Le disque est la base, le secteur fait la surface latérale.": "القرص هو القاعدة، والقطاع هو السطح الجانبي.",
"Le rayon du secteur est le rayon de la base du cône.": "شعاع القطاع هو شعاع قاعدة المخروط.",
"C’est la génératrice, la longueur du sommet au bord de la base.": "إنه المولّد، أي الطول من الرأس إلى حافة القاعدة.",
"L’arc du secteur a la même longueur que le périmètre de la base.": "طول قوس القطاع يساوي محيط القاعدة.",
"L’arc s’enroule exactement autour de la base.": "القوس يلتف تماما حول القاعدة.",
"Un cône a une base de rayon 4 cm. Quelle longueur doit avoir l’arc de son secteur, en cm ? (π ≈ 3,14, arrondi au dixième)": "مخروط شعاع قاعدته 4 cm. ما طول قوس قطاعه بالسنتيمتر؟ (π ≈ 3,14، مدوّر إلى الجزء من عشرة)",
"Le périmètre de la base : 2 × π × 4.": "محيط القاعدة: 2 × π × 4.",
"Le patron d’un cylindre est formé de :": "نشر الأسطوانة مكوّن من:",
"Le rectangle s’enroule autour des deux disques.": "المستطيل يلتف حول القرصين.",
"deux disques et un rectangle": "قرصين ومستطيل",
"un disque et un secteur": "قرص وقطاع",
"deux triangles et trois rectangles": "مثلثين وثلاثة مستطيلات",
"L’arc du chapeau (rayon de base 5 cm) mesure environ :": "قوس القبعة (شعاع القاعدة 5 cm) طوله تقريبا:"
});
