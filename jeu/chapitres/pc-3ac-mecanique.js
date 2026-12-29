/* Carte de chapitre « الباب الموالي » · PC 3AC · La mécanique (vitesse moyenne, équilibre sous deux forces, masse et poids, énergie cinétique).
   Les quatre portes et le coffre ouvrent des leçons Pro (vitesse moyenne depuis le 10 décembre, équilibre sous deux forces depuis le 12 décembre, masse et poids, énergie cinétique). Toutes sans « url » : courseBase + id.
   g = 9,8 N/kg comme dans la leçon Pro. Valeurs vérifiées par test/verif-pc-3ac-mecanique.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {
  id: 'pc-3ac-mecanique',
  storageKey: 'bab_mowali_pc3ac_mecanique_v1',
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: 'PC · 3AC · La mécanique',
  kickerAr: 'الفيزياء والكيمياء · الثالثة إعدادي · الميكانيك',
  levelLabel: 'Les 3APIC ensemble', levelLabelAr: 'تلاميذ الثالثة إعدادي معا',
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: 'L’énergie cinétique',
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls=3APIC */
  sim: { donePct: [81, 54, 27], stuck: [0, 2, 0] },
  bonusAt: 70, alertMin: 3,
  ill: (function(){ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'},
    A=function(x1,y1,x2,y2,c){var dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;return '<line x1="'+x1+'" y1="'+y1+'" x2="'+(x2-ux*8)+'" y2="'+(y2-uy*8)+'" stroke="'+c+'" stroke-width="3"/><polygon points="'+x2+','+y2+' '+(x2-ux*10-uy*6)+','+(y2-uy*10+ux*6)+' '+(x2-ux*10+uy*6)+','+(y2-uy*10-ux*6)+'" fill="'+c+'"/>'};
    return {
 car:'<svg class="illu" '+W+'><rect x="0" y="112" width="320" height="48" fill="#1e1a2b"/>'+
  '<line x1="0" y1="136" x2="320" y2="136" stroke="#aaa3bf" stroke-width="2" stroke-dasharray="14 10"/>'+
  T(36,104,'Casablanca','#f2eff9',11,1)+T(284,104,'Marrakech','#f2eff9',11,1)+
  '<rect x="120" y="66" width="86" height="38" rx="6" fill="#9b92dc"/><rect x="128" y="72" width="16" height="12" rx="2" fill="#161320"/><rect x="150" y="72" width="16" height="12" rx="2" fill="#161320"/><rect x="172" y="72" width="16" height="12" rx="2" fill="#161320"/>'+
  '<circle cx="138" cy="106" r="8" fill="#161320" stroke="#aaa3bf" stroke-width="2"/><circle cx="190" cy="106" r="8" fill="#161320" stroke="#aaa3bf" stroke-width="2"/>'+
  T(160,30,'240 km en 3 h','#ffcf5c',14,1)+T(160,52,'0 aux arrêts · 120 km/h par moments','#aaa3bf',11)+'<g class="scn-pre a-pulse">'+T(270,30,'v = ?','#f27b60',14,1)+'</g>'+'<g class="scn-rev">'+T(270,30,'80 km/h','#ffcf5c',12,1)+'</g>'+'</svg>',
 lampe:'<svg class="illu" '+W+'><rect x="40" y="10" width="240" height="8" fill="#2f2942"/>'+
  '<line x1="160" y1="18" x2="160" y2="78" stroke="#f2eff9" stroke-width="2"/>'+
  '<path d="M138 78 h44 l-10 26 h-24 z" fill="#ffcf5c" fill-opacity=".85"/><circle cx="160" cy="110" r="7" fill="#ffcf5c"/>'+
  A(160,90,160,48,'#6ccdb6')+A(160,96,160,146,'#e371cb')+
  T(214,56,'fil','#6ccdb6',12,1)+T(214,140,'Terre','#e371cb',12,1)+'<g class="scn-pre">'+T(80,90,'elle ne bouge pas','#f27b60',12,1)+'</g>'+'<g class="scn-rev">'+T(80,90,'T = P, sens opposés','#ffcf5c',11,1)+'</g>'+'</svg>',
 sac:'<svg class="illu" '+W+'><rect x="0" y="140" width="320" height="20" fill="#1e1a2b"/>'+
  '<line x1="110" y1="8" x2="110" y2="20" stroke="#aaa3bf" stroke-width="2"/><rect x="100" y="20" width="20" height="56" rx="4" fill="#2f2942" stroke="#aaa3bf"/>'+
  '<line x1="104" y1="34" x2="116" y2="34" stroke="#aaa3bf"/><line x1="104" y1="46" x2="116" y2="46" stroke="#aaa3bf"/><line x1="104" y1="58" x2="116" y2="58" stroke="#aaa3bf"/>'+
  '<line x1="110" y1="76" x2="110" y2="90" stroke="#aaa3bf" stroke-width="2"/>'+
  '<path d="M84 92 h52 l8 46 h-68 z" fill="#f2eff9" fill-opacity=".85"/>'+T(110,122,'25 kg','#161320',14,1)+
  T(200,48,'245 N','#ffcf5c',20,1)+T(200,70,'sur le dynamomètre','#aaa3bf',11)+'<g class="scn-pre a-pulse">'+T(236,110,'triche ?','#f27b60',15,1)+'</g>'+'<g class="scn-rev">'+T(236,110,'P = 25 × 9,8','#ffcf5c',11,1)+'</g>'+'</svg>',
 voiture:'<svg class="illu" '+W+'><rect x="0" y="118" width="320" height="42" fill="#1e1a2b"/>'+
  [[78,'50 km/h','#6ccdb6'],[232,'100 km/h','#e371cb']].map(function(v){var x=v[0];return '<path d="M'+(x-40)+' 110 v-16 q4 -8 14 -10 l10 -12 h32 l12 12 q12 2 12 10 v16 z" fill="'+v[2]+'" fill-opacity=".8"/><circle cx="'+(x-22)+'" cy="112" r="8" fill="#161320" stroke="#aaa3bf" stroke-width="2"/><circle cx="'+(x+20)+'" cy="112" r="8" fill="#161320" stroke="#aaa3bf" stroke-width="2"/>'+T(x,60,v[1],v[2],14,1)}).join('')+
  T(78,146,'1 000 kg','#f2eff9',11)+T(232,146,'1 000 kg','#f2eff9',11)+T(160,30,'énergie × 2 ?','#f27b60',14,1)+'</svg>'
}; })(),
  doors: [
{bet:{"q": "La vitesse moyenne du car est :", "qAr": "السرعة المتوسطة للحافلة:", "o": [["120 km/h", "120 km/h"], ["80 km/h", "80 km/h"]], "cap": "240 km ÷ 3 h = 80 km/h, même s’il n’a jamais roulé à 80.", "capAr": "240 km ÷ 3 h = 80 km/h، حتى لو لم يسر بها أبدا."},id:'pc-3ac-vitesse-moyenne',title:'La vitesse moyenne',ar:'السرعة المتوسطة',ill:'car',
 hook:'Un car va de Casablanca à Marrakech : 240 km en 3 heures. Par moments, le compteur affiche 120 km/h, et 0 aux arrêts. Alors, à quelle vitesse a-t-il roulé ?',
 hookAr:'حافلة تذهب من الدار البيضاء إلى مراكش: 240 km في 3 ساعات. أحيانا يشير العداد إلى 120 km/h، وإلى 0 في التوقفات. إذن، بأي سرعة سارت؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'La vitesse moyenne est la distance parcourue divisée par la durée.',v:true,h:'v = d ÷ t.'},
   {s:'1 m/s = 3,6 km/h.',v:true,h:'En 1 heure (3 600 s) on fait 3 600 m, soit 3,6 km.'},
   {s:'La vitesse moyenne est toujours égale à la vitesse maximale.',v:false,h:'Les arrêts et les ralentissements la font baisser.'}]},
  {t:'num',title:'Exercice',q:'Un cycliste parcourt 9 km en 30 minutes. Quelle est sa vitesse moyenne, en km/h ?',
   ans:18,tol:0.01,unit:'km/h',ph:'en km/h',h:'30 minutes = 0,5 h : 9 ÷ 0,5.'},
  {t:'qcm',title:'Je fais seul',q:'72 km/h, en m/s, c’est :',
   o:['20 m/s','259,2 m/s','72 m/s'],a:0,h:'Pour passer de km/h à m/s, on divise par 3,6.'}],
 reveal:'Vitesse moyenne = 240 km ÷ 3 h = 80 km/h. Le car n’a peut-être jamais roulé exactement à 80 km/h : c’est la vitesse constante qui ferait le même trajet dans le même temps. Les 120 km/h compensent les arrêts.',
 revealAr:'السرعة المتوسطة = 240 km ÷ 3 h = 80 km/h. ربما لم تسر الحافلة أبدا بـ 80 km/h بالضبط: إنها السرعة الثابتة التي تقطع نفس المسافة في نفس المدة. الـ 120 km/h تعوّض التوقفات.',
 cliff:'Une lampe pend au plafond, au bout d’un fil. La Terre l’attire vers le bas, et pourtant elle ne tombe pas. Qui la retient, et avec quelle force ?',
 cliffAr:'مصباح معلق في السقف بخيط. الأرض تجذبه نحو الأسفل، ومع ذلك لا يسقط. من يمسكه، وبأي قوة؟'},
{bet:{"q": "La lampe reste immobile parce que :", "qAr": "يبقى المصباح ساكنا لأن:", "o": [["la Terre ne l’attire plus", "الأرض لم تعد تجذبه"], ["le fil la retient avec la même force", "الخيط يمسكه بنفس القوة"]], "cap": "Tension et poids : même droite, sens opposés, même intensité.", "capAr": "التوتر والوزن: نفس المستقيم، منحيان متعاكسان، نفس الشدة."},id:'pc-3ac-equilibre-deux-forces',title:'Équilibre sous deux forces',ar:'توازن جسم خاضع لقوتين',ill:'lampe',
 key:{q:'240 km en 3 h : la vitesse moyenne est :',o:['80 km/h','120 km/h','720 km/h'],a:0,h:'v = d ÷ t.'},
 hook:'Une lampe pend au plafond, au bout d’un fil. La Terre l’attire vers le bas, et pourtant elle reste immobile. Qui la retient ? Et si son poids est de 6 N, avec quelle force ?',
 hookAr:'مصباح معلق في السقف بخيط. الأرض تجذبه نحو الأسفل، ومع ذلك يبقى ساكنا. من يمسكه؟ وإذا كان وزنه 6 N، فبأي قوة؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'Un solide soumis à deux forces est en équilibre si elles ont la même droite d’action, des sens opposés et la même intensité.',v:true,h:'Ce sont les deux conditions d’équilibre.'},
   {s:'Le poids est une force de contact.',v:false,h:'La Terre attire même sans toucher : c’est une force à distance.'},
   {s:'On mesure l’intensité d’une force avec un dynamomètre, en newtons.',v:true,h:'Le newton (N) est l’unité de force.'}]},
  {t:'num',title:'Exercice',q:'Une lampe de poids 6 N est suspendue et immobile. Quelle est l’intensité de la tension du fil, en N ?',
   ans:6,tol:0.01,unit:'N',ph:'en N',h:'À l’équilibre, les deux forces ont la même intensité.'},
  {t:'qcm',title:'Je fais seul',q:'La tension du fil sur la lampe est :',
   o:['verticale, vers le haut','verticale, vers le bas','horizontale'],a:0,h:'Elle s’oppose au poids, qui est vertical vers le bas.'}],
 reveal:'Le fil retient la lampe. Sa tension a la même droite d’action que le poids (la verticale), un sens opposé (vers le haut) et la même intensité : 6 N. Les deux forces se compensent, donc la lampe reste en équilibre.',
 revealAr:'الخيط هو الذي يمسك المصباح. توتره له نفس خط تأثير الوزن (الخط الرأسي)، ومنحى معاكس (نحو الأعلى)، ونفس الشدة: 6 N. القوتان تتعادلان، فيبقى المصباح في توازن.',
 cliff:'Un sac de semoule porte « 25 kg ». Accroché à un dynamomètre, il affiche 245 N. Le vendeur a-t-il triché ?',
 cliffAr:'كيس سميد مكتوب عليه «25 kg». عند تعليقه في دينامومتر يشير إلى 245 N. هل غش البائع؟'},
{bet:{"q": "25 kg et 245 N :", "qAr": "25 kg و 245 N:", "o": [["le vendeur a triché", "البائع غش"], ["ce sont deux grandeurs différentes", "مقداران مختلفان"]], "cap": "Masse 25 kg, poids P = m × g = 245 N.", "capAr": "الكتلة 25 kg، والوزن P = m × g = 245 N."},id:'pc-3ac-poids-masse',title:'La masse et le poids',ar:'الكتلة والوزن',ill:'sac',
 key:{q:'Une lampe de 6 N est immobile. La tension du fil vaut :',o:['0 N','6 N','12 N'],a:1,h:'À l’équilibre, même intensité que le poids.'},
 hook:'Un sac de semoule porte l’étiquette « 25 kg ». Accroché à un dynamomètre, il affiche 245 N. Deux nombres différents pour le même sac : le vendeur a-t-il triché ?',
 hookAr:'كيس سميد مكتوب عليه «25 kg». عند تعليقه في دينامومتر يشير إلى 245 N. عددان مختلفان لنفس الكيس: هل غش البائع؟',
 frags:[
  {t:'vf',title:'Je me prépare',items:[
   {s:'La masse se mesure en newtons.',v:false,h:'La masse se mesure en kilogrammes, avec une balance. Le poids se mesure en newtons.'},
   {s:'Le poids d’un objet change selon le lieu, mais pas sa masse.',v:true,h:'g vaut 9,8 N/kg sur Terre et 1,6 N/kg sur la Lune.'},
   {s:'Le poids se calcule par P = m × g.',v:true,h:'m en kg, g en N/kg, P en N.'}]},
  {t:'num',title:'Exercice',q:'Un cartable a une masse de 2 kg. Calcule son poids sur Terre (g = 9,8 N/kg), en N.',
   ans:19.6,tol:0.01,unit:'N',ph:'en N',h:'P = m × g = 2 × 9,8.'},
  {t:'qcm',title:'Je fais seul',q:'Sur la Lune (g = 1,6 N/kg), la masse du sac de 25 kg est :',
   o:['25 kg','4 kg','40 N'],a:0,h:'La masse ne dépend pas du lieu.'}],
 reveal:'Le vendeur n’a pas triché. 25 kg est la masse, 245 N est le poids : P = m × g = 25 × 9,8 = 245 N. Ce sont deux grandeurs différentes, avec deux unités différentes. Sur la Lune, le sac garderait 25 kg mais ne pèserait plus que 40 N.',
 revealAr:'البائع لم يغش. 25 kg هي الكتلة، و 245 N هو الوزن: P = m × g = 25 × 9,8 = 245 N. إنهما مقداران مختلفان بوحدتين مختلفتين. على القمر يبقى للكيس 25 kg، لكن وزنه يصير 40 N فقط.',
 cliff:'Une voiture de 1 000 kg passe de 50 km/h à 100 km/h. Sa vitesse double. Son énergie double-t-elle aussi ?',
 cliffAr:'سيارة كتلتها 1 000 kg تنتقل من 50 km/h إلى 100 km/h. سرعتها تتضاعف. هل تتضاعف طاقتها أيضا؟'},
{id:'pc-3ac-energie-cinetique',chest:true,title:'Chapitre suivant : l’énergie cinétique',ar:'الفصل الموالي: الطاقة الحركية',ill:'voiture',
 key:{q:'Masse 25 kg et poids 245 N : g vaut :',o:['9,8 N/kg','25 N/kg','245 N/kg'],a:0,h:'g = P ÷ m.'},
 hook:'Une voiture de 1 000 kg roule à 50 km/h, puis à 100 km/h. Sa vitesse a doublé. Son énergie a-t-elle doublé aussi, ou bien plus ? Et qu’est-ce que cela change quand il faut freiner ?',
 hookAr:'سيارة كتلتها 1 000 kg تسير بـ 50 km/h، ثم بـ 100 km/h. سرعتها تضاعفت. هل تضاعفت طاقتها أيضا، أم أكثر؟ وماذا يغيّر ذلك عندما يجب الفرملة؟'}
  ],
  audio: ['audio/mec3ac-bab1.mp3','audio/mec3ac-bab2.mp3','audio/mec3ac-bab3.mp3','audio/mec3ac-sandouq.mp3']
};

/* Arabe des parties · BAB_AR */
window.BAB_AR=Object.assign(window.BAB_AR||{},{
"La vitesse moyenne est la distance parcourue divisée par la durée.": "السرعة المتوسطة هي المسافة المقطوعة مقسومة على المدة.",
"En 1 heure (3 600 s) on fait 3 600 m, soit 3,6 km.": "في ساعة واحدة (3 600 s) نقطع 3 600 m، أي 3,6 km.",
"La vitesse moyenne est toujours égale à la vitesse maximale.": "السرعة المتوسطة تساوي دائما السرعة القصوى.",
"Les arrêts et les ralentissements la font baisser.": "التوقفات والتباطؤات تُنقصها.",
"Un cycliste parcourt 9 km en 30 minutes. Quelle est sa vitesse moyenne, en km/h ?": "دراج يقطع 9 km في 30 دقيقة. ما سرعته المتوسطة بـ km/h؟",
"30 minutes = 0,5 h : 9 ÷ 0,5.": "30 دقيقة = 0,5 h: 9 ÷ 0,5.",
"72 km/h, en m/s, c’est :": "72 km/h بـ m/s هي:",
"Pour passer de km/h à m/s, on divise par 3,6.": "للانتقال من km/h إلى m/s نقسم على 3,6.",
"240 km en 3 h : la vitesse moyenne est :": "240 km في 3 h: السرعة المتوسطة هي:",
"Un solide soumis à deux forces est en équilibre si elles ont la même droite d’action, des sens opposés et la même intensité.": "جسم صلب خاضع لقوتين يكون في توازن إذا كان لهما نفس خط التأثير ومنحيان متعاكسان ونفس الشدة.",
"Ce sont les deux conditions d’équilibre.": "هذان هما شرطا التوازن.",
"Le poids est une force de contact.": "الوزن قوة تماس.",
"La Terre attire même sans toucher : c’est une force à distance.": "الأرض تجذب حتى دون لمس: إنها قوة عن بعد.",
"On mesure l’intensité d’une force avec un dynamomètre, en newtons.": "نقيس شدة القوة بالدينامومتر، بالنيوتن.",
"Le newton (N) est l’unité de force.": "النيوتن (N) هو وحدة القوة.",
"Une lampe de poids 6 N est suspendue et immobile. Quelle est l’intensité de la tension du fil, en N ?": "مصباح وزنه 6 N معلق وساكن. ما شدة توتر الخيط بالنيوتن؟",
"À l’équilibre, les deux forces ont la même intensité.": "في التوازن للقوتين نفس الشدة.",
"La tension du fil sur la lampe est :": "توتر الخيط على المصباح:",
"Elle s’oppose au poids, qui est vertical vers le bas.": "يعاكس الوزن، الذي هو عمودي نحو الأسفل.",
"verticale, vers le haut": "عمودي، نحو الأعلى",
"verticale, vers le bas": "عمودي، نحو الأسفل",
"horizontale": "أفقي",
"Une lampe de 6 N est immobile. La tension du fil vaut :": "مصباح 6 N ساكن. توتر الخيط يساوي:",
"À l’équilibre, même intensité que le poids.": "في التوازن، نفس شدة الوزن.",
"La masse se mesure en newtons.": "الكتلة تقاس بالنيوتن.",
"La masse se mesure en kilogrammes, avec une balance. Le poids se mesure en newtons.": "الكتلة تقاس بالكيلوغرام، بالميزان. الوزن يقاس بالنيوتن.",
"Le poids d’un objet change selon le lieu, mais pas sa masse.": "وزن جسم يتغير حسب المكان، أما كتلته فلا.",
"g vaut 9,8 N/kg sur Terre et 1,6 N/kg sur la Lune.": "g تساوي 9,8 N/kg على الأرض و 1,6 N/kg على القمر.",
"Le poids se calcule par P = m × g.": "الوزن يُحسب بـ P = m × g.",
"m en kg, g en N/kg, P en N.": "m بـ kg، g بـ N/kg، P بـ N.",
"Un cartable a une masse de 2 kg. Calcule son poids sur Terre (g = 9,8 N/kg), en N.": "محفظة كتلتها 2 kg. احسب وزنها على الأرض (g = 9,8 N/kg) بالنيوتن.",
"Sur la Lune (g = 1,6 N/kg), la masse du sac de 25 kg est :": "على القمر (g = 1,6 N/kg)، كتلة الكيس ذي 25 kg هي:",
"La masse ne dépend pas du lieu.": "الكتلة لا تتعلق بالمكان.",
"Masse 25 kg et poids 245 N : g vaut :": "كتلة 25 kg ووزن 245 N: g تساوي:"
});
