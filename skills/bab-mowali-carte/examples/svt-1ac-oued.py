import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'tools')); import mk_card as mk
d=dict(date='22 décembre 2026',id='svt-1ac-oued',pre='rvs1',cls='1APIC',
kicker='SVT · 1AC · Sortie à l’oued (révision du semestre)',kickerAr='علوم الحياة والأرض · الأولى إعدادي · خرجة إلى الوادي (مراجعة الدورة)',
level='Les 1APIC ensemble',levelAr='تلاميذ الأولى إعدادي معا',sim={"donePct":[83,55,27],"stuck":[0,3,1]},
ill=r"""
 seau:'<svg class="illu" '+W+'>'+
  '<path d="M90 40 h120 l-12 100 h-96 z" fill="#6ccdb6" fill-opacity=".35" stroke="#aaa3bf" stroke-width="2"/>'+
  '<rect x="84" y="30" width="132" height="10" rx="3" fill="#aaa3bf"/>'+
  '<path d="M120 96 q20 -16 44 0 q-24 16 -44 0 z" fill="#ffcf5c"/><path d="M164 96 l12 -9 v18 z" fill="#ffcf5c"/>'+
  T(150,22,'couvercle fermé','#aaa3bf',11,1)+T(265,70,'H₂O : de l’oxygène ?','#f27b60',11,1)+T(265,96,'O₂ dissous ?','#6ccdb6',12,1)+'</svg>',
 chaine:'<svg class="illu" '+W+'>'+
  [['algues','#6ccdb6'],['têtard','#9b92dc'],['grenouille','#ffcf5c'],['héron','#f2eff9']].map(function(t,i){var x=44+i*78;return '<circle cx="'+x+'" cy="70" r="22" fill="'+t[1]+'" fill-opacity=".35" stroke="'+t[1]+'" stroke-width="2"/>'+T(x,110,t[0],t[1],11,1)+(i<3?'<path d="M'+(x+26)+' 70 h22 M'+(x+42)+' 64 l6 6 l-6 6" fill="none" stroke="#aaa3bf" stroke-width="2"/>':'')}).join('')+
  '<path d="M262 50 l24 40 M286 50 l-24 40" stroke="#f27b60" stroke-width="3"/>'+T(160,140,'et si les hérons disparaissent ?','#f27b60',11,1)+'</svg>',
 animaux:'<svg class="illu" '+W+'>'+
  [['grenouille','#ffcf5c'],['héron','#f2eff9'],['poisson','#6ccdb6'],['couleuvre','#9b92dc'],['escargot','#e371cb']].map(function(t,i){var x=36+i*62;return '<rect x="'+(x-26)+'" y="44" width="52" height="52" rx="8" fill="'+t[1]+'" fill-opacity=".25" stroke="'+t[1]+'"/>'+T(x,118,t[0],t[1],10,1)}).join('')+
  '<ellipse cx="36" cy="74" rx="14" ry="10" fill="#ffcf5c"/><circle cx="30" cy="64" r="4" fill="#ffcf5c"/><circle cx="42" cy="64" r="4" fill="#ffcf5c"/>'+
  '<path d="M90 86 q8 -26 16 -30 l10 -4 l-8 8 q-2 16 -12 26 z M98 86 v8 M104 86 v8" fill="#f2eff9" stroke="#f2eff9" stroke-width="2"/>'+
  '<path d="M148 70 q12 -12 26 0 q-14 12 -26 0 z M174 70 l8 -6 v12 z" fill="#6ccdb6"/>'+
  '<path d="M204 82 q8 -16 16 0 t16 0" fill="none" stroke="#9b92dc" stroke-width="5" stroke-linecap="round"/><circle cx="237" cy="82" r="3" fill="#9b92dc"/>'+
  '<path d="M266 82 h22 M282 82 a8 8 0 1 1 0 -0.1 M282 76 a3 3 0 1 1 0 -0.1" fill="none" stroke="#e371cb" stroke-width="3"/>'+
  T(160,28,'combien de vertébrés ?','#aaa3bf',12,1)+'</svg>',
 defi:'<svg class="illu" '+W+'>'+
  '<rect x="40" y="14" width="240" height="132" rx="6" fill="#f2eff9" fill-opacity=".08" stroke="#aaa3bf"/>'+
  T(160,36,'Défi du semestre','#ffcf5c',13,1)+T(160,66,'1) le poisson respire avec : ?','#f2eff9',12,1)+T(160,92,'2) une chaîne de 3 êtres vivants','#f2eff9',12,1)+T(160,118,'3) le lézard : dans quel groupe ?','#f27b60',12,1)+'</svg>'""",
doors=[
dict(id='svt-1ac-respiration-milieu',title='La respiration dans les milieux',ar='التنفس في الأوساط',ill='seau',
 hook='En sortie à l’oued, Hamza met un poisson dans un seau d’eau et le ferme avec un couvercle pour le rapporter en classe. Il dit : « L’eau, c’est H₂O : elle contient de l’oxygène, le poisson respirera toujours. » A-t-il raison ?',
 hookAr='في خرجة إلى الوادي يضع حمزة سمكة في سطل ماء ويغلقه بغطاء ليحملها إلى القسم. يقول: «الماء هو H₂O: فيه أوكسجين، السمكة ستتنفس دائما». هل هو محق؟',
 frags=[{'t':'vf','title':'Je me prépare','items':[
   {'s':'Les poissons respirent le dioxygène dissous dans l’eau.','v':True,'h':'Avec leurs branchies.'},
   {'s':'Le poisson utilise l’oxygène de la molécule H₂O.','v':False,'h':'Cet oxygène est lié à l’hydrogène : il n’est pas respirable.'},
   {'s':'Un litre d’air contient environ 30 fois plus de dioxygène qu’un litre d’eau.','v':True,'h':'Environ 210 mL contre 7 mL.'}]},
  {'t':'num','title':'Exercice','q':'L’eau de rivière contient environ 7 mL de dioxygène dissous par litre. Combien en contient un seau de 10 L, en mL ?','ans':70,'tol':0.001,'unit':'mL','ph':'en mL','h':'7 × 10.'},
  {'t':'qcm','title':'Je fais seul','q':'Les animaux aquatiques prélèvent le dioxygène avec :','o':['des branchies','des poumons seulement','leurs nageoires'],'a':0,'h':'Le têtard et le poisson en ont.'}],
 reveal='Non. Le poisson ne respire pas l’oxygène de H₂O : il respire le dioxygène dissous dans l’eau, environ 7 mL par litre, avec ses branchies. Dans un seau fermé, ce dioxygène s’épuise et n’est pas renouvelé : le poisson finit par manquer d’air.',
 revealAr='لا. السمكة لا تتنفس أوكسجين H₂O: تتنفس ثنائي الأكسجين المذاب في الماء، حوالي 7 mL في اللتر، بخياشيمها. في سطل مغلق ينفد هذا الأوكسجين ولا يتجدد: فتختنق السمكة في النهاية.',
 cliff='Au bord de l’oued : les têtards mangent les algues, les grenouilles mangent les têtards, le héron mange les grenouilles. Si les hérons disparaissent, que deviennent les têtards ?',
 cliffAr='على ضفة الوادي: الشراغيف تأكل الطحالب، والضفادع تأكل الشراغيف، ومالك الحزين يأكل الضفادع. إذا اختفى مالك الحزين، ماذا يحدث للشراغيف؟'),
dict(id='svt-1ac-relations-alimentaires',title='Les relations alimentaires',ar='العلاقات الغذائية',ill='chaine',
 key={'q':'Un seau de 10 L d’eau de rivière contient environ :','o':['70 mL de dioxygène','2100 mL de dioxygène','7 mL de dioxygène'],'a':0,'h':'7 × 10.'},
 hook='Au bord de l’oued : les têtards mangent les algues, les grenouilles mangent les têtards, et le héron mange les grenouilles. Des chasseurs font fuir tous les hérons. Hamza dit : « Ça ne change rien pour les têtards, le héron ne les mange pas. » A-t-il raison ?',
 hookAr='على ضفة الوادي: الشراغيف تأكل الطحالب، والضفادع تأكل الشراغيف، ومالك الحزين يأكل الضفادع. صيادون يطردون كل طيور مالك الحزين. يقول حمزة: «هذا لا يغير شيئا للشراغيف، مالك الحزين لا يأكلها». هل هو محق؟',
 frags=[{'t':'vf','title':'Je me prépare','items':[
   {'s':'Dans une chaîne, la flèche va de l’être mangé vers celui qui le mange.','v':True,'h':'« est mangé par ».'},
   {'s':'Une chaîne alimentaire commence par un animal.','v':False,'h':'Elle commence toujours par un producteur : une plante ou une algue.'},
   {'s':'La disparition d’un maillon touche toute la chaîne.','v':True,'h':'Les êtres vivants dépendent les uns des autres.'}]},
  {'t':'num','title':'Exercice','q':'Dans la chaîne algues → têtard → grenouille → héron, combien y a-t-il de consommateurs ?','ans':3,'tol':0.001,'unit':'','ph':'nombre','h':'Tous sauf le producteur.'},
  {'t':'qcm','title':'Je fais seul','q':'Dans cette chaîne, le producteur est :','o':['les algues','le têtard','le héron'],'a':0,'h':'Il fabrique sa propre matière.'}],
 reveal='Non. Sans hérons, les grenouilles ne sont plus mangées : elles se multiplient. Plus de grenouilles mangent plus de têtards : les têtards diminuent. Toucher un maillon de la chaîne change tous les autres.',
 revealAr='لا. بدون مالك الحزين لا تؤكل الضفادع فتتكاثر. وضفادع أكثر تأكل شراغيف أكثر: فيتناقص عدد الشراغيف. المس حلقة واحدة من السلسلة تتغير كل الحلقات.',
 cliff='Le professeur montre cinq animaux de l’oued : grenouille, héron, poisson, couleuvre, escargot. Hamza dit : « La couleuvre n’a pas de pattes, ce n’est pas un vertébré. » Combien y a-t-il de vertébrés ?',
 cliffAr='يعرض الأستاذ خمسة حيوانات من الوادي: ضفدع، مالك الحزين، سمكة، ثعبان الماء، حلزون. يقول حمزة: «الثعبان بلا أرجل، إذن ليس فقاريا». كم عدد الفقريات؟'),
dict(id='svt-1ac-classification',title='La classification',ar='تصنيف الكائنات الحية',ill='animaux',
 key={'q':'Dans algues → têtard → grenouille → héron, il y a :','o':['3 consommateurs','4 consommateurs','1 consommateur'],'a':0,'h':'Tous sauf les algues.'},
 hook='Le professeur montre cinq animaux de l’oued : une grenouille, un héron, un poisson, une couleuvre et un escargot. Hamza dit : « La couleuvre n’a pas de pattes, donc ce n’est pas un vertébré. » Combien de ces animaux sont des vertébrés ?',
 hookAr='يعرض الأستاذ خمسة حيوانات من الوادي: ضفدعا ومالك الحزين وسمكة وثعبان ماء وحلزونا. يقول حمزة: «الثعبان بلا أرجل، إذن ليس فقاريا». كم من هذه الحيوانات فقاريات؟',
 frags=[{'t':'vf','title':'Je me prépare','items':[
   {'s':'Un vertébré possède une colonne vertébrale.','v':True,'h':'C’est le caractère qui définit le groupe.'},
   {'s':'Un animal sans pattes n’est pas un vertébré.','v':False,'h':'Les serpents et les poissons n’ont pas de pattes, mais ont une colonne vertébrale.'},
   {'s':'On classe les êtres vivants selon des caractères communs, pas selon leur milieu.','v':True,'h':'La baleine vit dans l’eau, mais c’est un mammifère.'}]},
  {'t':'num','title':'Exercice','q':'Grenouille, héron, poisson, couleuvre, escargot : combien sont des vertébrés ?','ans':4,'tol':0.001,'unit':'','ph':'nombre','h':'Seul l’escargot n’a pas de colonne vertébrale.'},
  {'t':'qcm','title':'Je fais seul','q':'Un animal couvert de plumes est :','o':['un oiseau','un poisson','un reptile'],'a':0,'h':'Les plumes sont propres aux oiseaux.'}],
 reveal='Non. La couleuvre a une colonne vertébrale : c’est un vertébré, un reptile couvert d’écailles. Grenouille, héron, poisson et couleuvre sont des vertébrés : 4 sur 5. Seul l’escargot n’en est pas un. On classe par caractères communs, pas par l’allure.',
 revealAr='لا. لثعبان الماء عمود فقري: إنه فقاري، زاحف مغطى بالحراشف. الضفدع ومالك الحزين والسمكة والثعبان فقاريات: 4 من 5. الحلزون وحده ليس فقاريا. نصنف حسب الصفات المشتركة لا حسب المظهر.',
 cliff='Dernier défi avant les vacances : une épreuve en trois étapes qui réunit les trois portes. Prêt ?',
 cliffAr='آخر تحد قبل العطلة: اختبار من ثلاث مراحل يجمع الأبواب الثلاثة. مستعد؟'),
dict(id='defi-semestre-svt1ac',chest=True,course=False,title='Coffre : le défi du semestre',ar='الصندوق: تحدي الدورة',ill='defi',
 key={'q':'Grenouille, héron, poisson, couleuvre, escargot : vertébrés ?','o':['4','3','5'],'a':0,'h':'Tous sauf l’escargot.'},
 hook='Le défi du semestre, en trois étapes : 1) Avec quel organe le poisson prélève-t-il le dioxygène, et lequel ? 2) Écris une chaîne alimentaire de 3 êtres vivants de l’oued, et entoure le producteur. 3) Le lézard a une colonne vertébrale et des écailles : dans quel groupe le ranges-tu ?',
 hookAr='تحدي الدورة في ثلاث مراحل: 1) بأي عضو تأخذ السمكة ثنائي الأكسجين، وأي أوكسجين؟ 2) اكتب سلسلة غذائية من 3 كائنات حية من الوادي، وضع دائرة حول المنتج. 3) للسحلية عمود فقري وحراشف: في أي مجموعة تصنفها؟')])
import sys; open(sys.argv[1] if len(sys.argv)>1 else d['id']+'.js','w').write(mk.card(d))
