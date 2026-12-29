/* pc2ac · aide aux élèves : arabe des choix de quiz et des définitions, petites corrections. Non relu par un professeur. */
(() => {
const PC = window.PC2AC;
const lines = s => s.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const OPT = new Map(lines(`
la stratosphère|الستراتوسفير
la troposphère|التروبوسفير
la thermosphère|الترموسفير
la mésosphère|الميزوسفير
augmente|يزداد
ne change pas|لا يتغير
diminue|ينقص
un corps pur|جسم خالص
un seul gaz, le dioxygène|غاز واحد هو ثنائي الأكسجين
un mélange de gaz|خليط من الغازات
reste égale à 1013 hPa|يبقى يساوي 1013 hPa
reste la même|تبقى نفسها
le diazote|ثنائي الآزوت
le dioxygène|ثنائي الأكسجين
le dioxyde de carbone|ثنائي أكسيد الكربون
environ la moitié du volume|حوالي نصف الحجم
tout le volume : la cloche se remplit|الحجم كله: يمتلئ الناقوس
environ un cinquième du volume d'air|حوالي خُمس حجم الهواء
un mélange de deux atomes|خليط من ذرتين
un corps pur composé, car sa molécule a deux atomes|جسم خالص مركب لأن جزيئته فيها ذرتان
un corps pur simple|جسم خالص بسيط
2 atomes H et 1 atome O|ذرتان H وذرة O
4 atomes H et 2 atomes O|4 ذرات H وذرتان O
4 atomes H et 4 atomes O|4 ذرات H و4 ذرات O
un mélange d'hydrogène et d'oxygène|خليط من الهيدروجين والأكسجين
un corps pur composé|جسم خالص مركب
un corps pur simple, car il n'a qu'une sorte de molécule|جسم خالص بسيط لأن فيه نوعاً واحداً من الجزيئات
reste limpide : le charbon a simplement disparu|يبقى صافياً: الفحم اختفى فقط
se trouble : du dioxyde de carbone s'est formé|يتعكر: تكوّن ثنائي أكسيد الكربون
reste limpide : une combustion n'utilise pas l'air du flacon|يبقى صافياً: الاحتراق لا يستعمل هواء القارورة
un manque d'air : une combustion incomplète|نقص الهواء: احتراق غير كامل
une combustion sans aucun danger|احتراق بلا أي خطر
la flamme la plus chaude et la meilleure|اللهب الأسخن والأحسن
l'eau vient de l'humidité de l'air|الماء جاء من رطوبة الهواء
du butane liquide s'est échappé|تسرب بوتان سائل
la combustion du butane produit de l'eau|احتراق البوتان ينتج الماء
une flamme n'a pas besoin d'air|اللهب لا يحتاج إلى الهواء
le dioxyde de carbone a une odeur forte qui prévient|لثنائي أكسيد الكربون رائحة قوية تنبهنا
la combustion devient incomplète et produit du monoxyde de carbone, toxique|يصير الاحتراق غير كامل وينتج أحادي أكسيد الكربون السام
les mêmes corps changent seulement d’état|نفس الأجسام تغير حالتها فقط
des atomes disparaissent|تختفي ذرات
les réactifs disparaissent et des produits apparaissent|تختفي المتفاعلات وتظهر النواتج
une réaction chimique|تفاعل كيميائي
une transformation physique|تحول فيزيائي
une combustion|احتراق
carbone + dioxygène → dioxyde de carbone|كربون + ثنائي الأكسجين ← ثنائي أكسيد الكربون
dioxyde de carbone → carbone + dioxygène|ثنائي أكسيد الكربون ← كربون + ثنائي الأكسجين
carbone → dioxygène|كربون ← ثنائي الأكسجين
se conservent et se réarrangent|تنحفظ وتعيد ترتيب نفسها
sont détruits|تتدمر
se transforment en autres atomes|تتحول إلى ذرات أخرى
toujours un mélange de fer et de soufre|ما زال خليطاً من الحديد والكبريت
du fer fondu|حديد منصهر
du sulfure de fer, un nouveau corps|كبريتور الحديد، جسم جديد
diminue : une partie de la matière a disparu|تنقص: جزء من المادة اختفى
augmente : un gaz s'est formé|تزداد: تكوّن غاز
reste la même : un gaz ne pèse rien|تبقى نفسها: الغاز لا وزن له
diminue, car le gaz qui s'échappe a une masse|تنقص لأن للغاز المتصاعد كتلة
une matière qui existe dans la nature|مادة توجد في الطبيعة
une matière fabriquée par une réaction chimique|مادة تُصنع بتفاعل كيميائي
une matière toujours dangereuse|مادة خطيرة دائماً
sépare les constituants du mélange|يفصل مكونات الخليط
fabrique de nouvelles molécules|يصنع جزيئات جديدة
détruit le pétrole|يدمر البترول
le bitume|الزفت
le gazole|الغازوال
les gaz (butane, propane)|الغازات (البوتان، البروبان)
naturel, car il existe dans l’air|طبيعي لأنه يوجد في الهواء
un autre gaz que celui de l’air|غاز آخر غير الذي في الهواء
synthétique, mais identique au dioxygène de l’air|مصنع، لكنه مطابق لثنائي أكسجين الهواء
le nylon|النايلون
le coton|القطن
le PVC|البولي فينيل كلوريد (PVC)
le dioxygène O₂|ثنائي الأكسجين O₂
le monoxyde de carbone CO|أحادي أكسيد الكربون CO
le dioxyde de carbone CO₂|ثنائي أكسيد الكربون CO₂
le dioxyde de soufre SO₂|ثنائي أكسيد الكبريت SO₂
le diazote N₂|ثنائي الآزوت N₂
une étoile|نجم
la Lune|القمر
un miroir|مرآة
est visible, car il est coloré|يُرى لأنه ملون
brille faiblement|يلمع قليلاً
n’est pas visible|لا يُرى
l’œil envoie de la lumière vers l’objet|العين ترسل الضوء نحو الجسم
la lumière venant de l’objet entre dans l’œil|الضوء القادم من الجسم يدخل العين
l’objet soit une source primaire|أن يكون الجسم منبعاً أولياً
une source primaire|منبع أولي
un récepteur de lumière|مستقبل للضوء
une source secondaire|منبع ثانوي
elle diffuse la lumière du Soleil|ينشر ضوء الشمس
elle produit sa lumière|ينتج ضوءه
elle reflète la lumière des villes|يعكس ضوء المدن
du marron|البني
du jaune|الأصفر
du blanc|الأبيض
noir|أسود
vert|أخضر
rouge|أحمر
du cyan|السماوي
du magenta|الأرجواني
le prisme colore la lumière|الموشور يلوّن الضوء
la lumière blanche est un mélange de couleurs|الضوء الأبيض خليط من الألوان
la lumière blanche est monochromatique|الضوء الأبيض أحادي اللون
en contournant les obstacles|بالدوران حول الحواجز
en zigzag|بشكل متعرج
en ligne droite|في خط مستقيم
transparent|شفاف
translucide|شبه شفاف
opaque|غير شفاف
une distance|مسافة
une durée|مدة
une vitesse|سرعة
de plus en plus grands|أكبر فأكبر
à n’importe quelle hauteur|في أي ارتفاع
alignés avec la lampe et l’œil|على استقامة مع المصباح والعين
plus grande|أكبر
plus petite|أصغر
identique : elle a la taille de la balle|نفسه: له حجم الكرة
deux fois moins large|أضيق بمرتين
la même largeur|نفس العرض
deux fois plus large|أعرض بمرتين
elle produit sa propre ombre sans lumière|ينتج ظله الخاص بلا ضوء
elle est beaucoup plus petite mais beaucoup plus proche|أصغر بكثير لكنه أقرب بكثير
elle est plus grosse que le Soleil|أكبر من الشمس
renversée|مقلوبة
droite|مستقيمة (غير مقلوبة)
toujours de la même taille que la bougie|دائماً بنفس طول الشمعة
celle de 2 δ|عدسة 2 δ
celle de 10 δ|عدسة 10 δ
elles ont la même|لهما نفس المسافة
divergente|مفرّقة
convergente si on la retourne|مجمّعة إذا قلبناها
convergente|مجمّعة
après la rétine|بعد الشبكية
exactement sur la rétine|على الشبكية بالضبط
avant la rétine|قبل الشبكية
convergente, à bords minces|مجمّعة، حافتاها رقيقتان
divergente, à bords épais|مفرّقة، حافتاها سميكتان
convergente, à bords épais|مجمّعة، حافتاها سميكتان
est divisée par deux|يُقسم على اثنين
double|يتضاعف
celle de la prise de la maison|توتر مأخذ البيت
celle d'une pile plate|توتر عمود مسطح
celle d'une batterie de téléphone|توتر بطارية الهاتف
la tension efficace|التوتر الفعال
la fréquence|التردد
la tension maximale|التوتر الأقصى
la terre|سلك الأرض
la phase|الطور
le neutre|المحايد
en série|على التوالي
un seul à la fois|واحداً في كل مرة
en dérivation|على التوازي
les fils contre la surchauffe|الأسلاك من فرط التسخين
les personnes contre l’électrocution|الأشخاص من الصعق الكهربائي
le compteur|العداد
couper le disjoncteur du circuit|قطع قاطع الدارة
éteindre la lampe de la pièce|إطفاء مصباح الغرفة
mettre des gants en laine|لبس قفازات من الصوف
`));
const DEF = new Map(lines(`
atmosphère|غلاف من الهواء يحيط بالأرض.
troposphère|الطبقة السفلى: فيها نعيش وتتكون السحب.
stratosphère|طبقة من 12 إلى 50 km، فيها طبقة الأوزون.
couche d’ozone|منطقة غنية بالأوزون توقف جزءاً من الأشعة فوق البنفسجية.
altitude|العلو فوق سطح البحر.
mélange|مادة مكوّنة من عدة أشياء.
diazote|N₂، حوالي 78 % من الهواء.
dioxygène|O₂، حوالي 21 % من الهواء، ضروري للتنفس.
compressible|يمكن تقليص حجمه.
expansible|يملأ كل الحجم الذي نعطيه.
pression|مقدار يقاس بالمانومتر، بـ hPa أو bar.
manomètre|جهاز يقيس ضغط غاز.
pression atmosphérique|ضغط الهواء المحيط، حوالي 1013 hPa عند سطح البحر.
hectopascal (hPa)|وحدة الضغط: 1013 hPa ≈ 1 bar.
masse|1 L من الهواء كتلته حوالي 1,3 g.
constituant|كل جسم موجود داخل الخليط.
atome|أصغر دقيقة في عنصر كيميائي.
molécule|مجموعة ذرات مترابطة.
symbole|حرف أو حرفان يدلان على ذرة: H، C، O، N.
formule chimique|كتابة الجزيئة بالرموز والمؤشرات: CO₂.
indice|رقم صغير أسفل اليمين يعد الذرة التي قبله.
atomicité|العدد الكلي للذرات في جزيئة.
corps pur simple|مكوّن من نوع واحد من الذرات: O₂.
corps pur composé|مكوّن من عدة أنواع من الذرات: H₂O.
combustion|تفاعل كيميائي بين وقود وثنائي الأكسجين.
combustible|الجسم الذي يحترق: الخشب، الكربون، البوتان.
comburant|الجسم الذي يسمح بالاحتراق: ثنائي الأكسجين.
combustion complète|أكسجين كافٍ: لهب أزرق، CO₂ وماء.
combustion incomplète|أكسجين غير كافٍ: لهب أصفر، كربون و CO.
eau de chaux|يتعكر بوجود ثنائي أكسيد الكربون.
sulfate de cuivre anhydre|مسحوق أبيض يزرقّ عند ملامسة الماء.
monoxyde de carbone|CO، غاز سام بلا رائحة.
réaction chimique|تحول تتكون فيه أجسام جديدة.
réactif|الجسم الذي يُستهلك في التفاعل.
produit|الجسم الذي يتكون في التفاعل.
bilan de la réaction|متفاعلات ← نواتج، تُكتب بالأسماء.
transformation physique|تبقى الجزيئات نفسها: انصهار، ذوبان.
sulfure de fer|ناتج تفاعل الحديد والكبريت.
réarrangement|تكوّن الذرات جزيئات جديدة.
conservation de la masse|كتلة المتفاعلات = كتلة النواتج.
Lavoisier|كيميائي قال: لا شيء يضيع ولا شيء يُخلق.
équation chimique|حصيلة مكتوبة بالصيغ والمعاملات.
coefficient|عدد يُكتب أمام الصيغة للموازنة.
équation équilibrée|نفس عدد كل نوع من الذرات في الطرفين.
système fermé|لا يدخل إليه شيء ولا يخرج، مثل قارورة مسدودة.
matière naturelle|توجد في الطبيعة: القطن، الخشب.
matière synthétique|تُصنع بتفاعل كيميائي: النايلون.
synthèse|صنع جسم بتفاعل كيميائي.
pétrole brut|خليط طبيعي من الهيدروكربورات.
distillation fractionnée|فصل حسب درجات الغليان.
fraction|جزء من البترول نحصل عليه في طابق من العمود.
dérivé du pétrole|منتوج من البترول: البنزين، البلاستيك.
matière plastique|مادة مصنعة من البترول.
polluant|جسم مضر يُطرح في الهواء.
pollution de l’air|وجود ملوثات تضر بالصحة أو بالبيئة.
concentration|كتلة الملوث في حجم من الهواء، بـ mg/m³.
dilution|توزيع الملوث في هواء أكثر: ينقص التركيز.
pluies acides|أمطار صارت حمضية، أساساً بسبب ثنائي أكسيد الكبريت.
effet de serre|احترار سببه غازات مثل CO₂.
particules fines|غبار صغير جداً في الدخان يدخل إلى الرئتين.
source primaire|ينتج ضوءه بنفسه: الشمس، المصباح.
source secondaire|ينشر الضوء الذي يتلقاه: القمر، الحائط.
diffuser|إرسال الضوء في كل الاتجاهات.
récepteur de lumière|جسم يتأثر بالضوء: العين، اللوح الشمسي.
rétine|قعر العين، حساس للضوء.
photorésistance|عنصر تنقص مقاومته مع الضوء.
objet éclairé|جسم يصله الضوء.
dispersion|تفريق الضوء الأبيض بموشور.
prisme|قطعة شفافة تفرّق الضوء.
spectre|مجموعة الألوان الناتجة عن التبدد.
lumière polychromatique|مكوّن من عدة ألوان: الضوء الأبيض.
lumière monochromatique|لون واحد لا يتفرق: الليزر.
synthèse additive|تركيب أضواء ملونة فوق بعضها.
filtre coloré|لا يمرر إلا بعض الألوان.
absorber|يحتفظ بالضوء ولا يرده.
propagation rectiligne|الضوء يسير في خط مستقيم.
rayon lumineux|مستقيم بسهم يمثل مسار الضوء.
faisceau lumineux|مجموعة أشعة.
milieu transparent|يمرر الضوء: الهواء، الزجاج.
milieu translucide|يمرر الضوء دون رؤية واضحة.
milieu opaque|يوقف الضوء: الخشب، المعدن.
année-lumière|المسافة التي يقطعها الضوء في سنة.
ombre propre|الجزء غير المضاء من الجسم نفسه.
ombre portée|منطقة مظلمة خلف الجسم، على شاشة.
pénombre|منطقة مضاءة جزئياً بسبب منبع ممتد.
chambre noire|علبة بها ثقب تعطي صورة مقلوبة.
éclipse de Soleil|القمر يحجب الشمس.
éclipse de Lune|القمر يدخل في ظل الأرض.
image renversée|أعلى الجسم يصير أسفل الصورة.
lentille convergente|حافتان رقيقتان: تقرّب الأشعة.
lentille divergente|حافتان سميكتان: تباعد الأشعة.
foyer|نقطة تتجمع فيها الأشعة الموازية للمحور.
distance focale|المسافة f بين المركز البصري والبؤرة.
vergence|C = 1 ÷ f، بالديوبتري (δ).
centre optique|المركز O للعدسة.
myopie|صورة الجسم البعيد تتكون قبل الشبكية.
hypermétropie|الصورة تتكون بعد الشبكية.
tension alternative|تغير إشارتها بانتظام.
tension continue|تحافظ على نفس القيمة: العمود.
période|مدة الشكل الذي يتكرر، T بالثانية.
fréquence|عدد الأدوار في الثانية، f بالهرتز.
oscilloscope|جهاز يرسم التوتر بدلالة الزمن.
tension maximale|قيمة قمة المنحنى، Umax.
tension efficace|القيمة التي يقرؤها الفولطمتر ~ : Umax ÷ √2.
alternateur|ينتج توتراً متناوباً.
phase|سلك بحوالي 220 V: السلك الخطير.
neutre|سلك تقريباً في 0 V، أزرق.
prise de terre|يربط الهياكل المعدنية بالتربة.
compteur|يقيس الطاقة الكهربائية المستهلكة.
disjoncteur|يقطع التيار عند فرط الشدة.
fusible|سلك ينصهر عندما تكون الشدة كبيرة جداً.
disjoncteur différentiel|يقطع بمجرد تسرب التيار (30 mA).
court-circuit|طور ومحايد متصلان بلا جهاز بينهما.
`));
const miss = PC.easyMissing = [];
PC.lessons.forEach(l => {
  l.quiz.forEach(q => q.options.forEach(o => { if (!o.ar) { const a = OPT.get(o.fr); if (a) o.ar = a; else if (!/^[0-9]|^[A-Z]( |$)|^[0-9 ]*[A-Z]/.test(o.fr)) miss.push(l.id + ' opt ' + o.fr); } }));
  l.lexique.forEach(w => { if (!w.def.ar) { const a = DEF.get(w.fr); if (a) w.def.ar = a; else miss.push(l.id + ' def ' + w.fr); } });
});
/* petites corrections relevées à la relecture « élève » */
const FIX = [
  ['température baisse d’environ 6 °C par kilomètre', 'température baisse d’environ 6,5 °C par kilomètre'],
  ['بحوالي 6 °C لكل كيلومتر', 'بحوالي 6,5 °C لكل كيلومتر'],
  ['Un jour sans vent', 'L’air qui étouffe'], ['يوم بلا ريح', 'هواء خانق'],
  ['Qu’est-ce qui change, ces jours-là ?', 'Quels sont ces jours-là ?'], ['ما الذي يتغير في تلك الأيام؟', 'ما هي تلك الأيام؟'],
  ['Où sont passés les kilos manquants ?', 'Où est passée la matière du bois ?'], ['أين ذهبت الكيلوغرامات الناقصة؟', 'أين ذهبت مادة الخشب؟'],
  ['Umax = 325 V, le sommet de la prise', 'Umax = 311 V, le sommet de la prise'], ['Umax = 325 V، قمة', 'Umax = 311 V، قمة'],
  ['nd*sens >= 320 && nd*sens <= 330', 'nd*sens >= 305 && nd*sens <= 330'],
  ["la même masse d'air contient plus", "la même quantité d'air contient plus"],
  ['القصيرة البصر', 'الحسيرة'], ['مولّد المحطة', 'منوِّب المحطة'], ['مولّد أسرع', 'المنوِّب أسرع'], ['ترده:', 'تردده:'],
];
const hits = PC.easyHits = FIX.map(() => 0);
const fix = s => FIX.reduce((t, [a, b], i) => { const p = t.split(a); hits[i] += p.length - 1; return p.join(b); }, s);
PC.easyFix = FIX;
const walk = o => { if (!o || typeof o !== 'object') return; Object.keys(o).forEach(k => { const v = o[k]; if (typeof v === 'string') { const n = fix(v); if (n !== v) o[k] = n; } else walk(v); }); };
walk(PC.lessons); walk(PC.specs); walk(PC.HOOKS);
/* accord en arabe avec la question (nom féminin ou masculin) */
const AG = { 'air 2': ['تزداد', 'تنقص', 'لا تتغير'], 'proprietes-air 1': ['تزداد', 'تنقص'], 'lois 1': ['تزداد', 'تنقص'] };
const AGR = { 'يزداد': 'تزداد', 'ينقص': 'تنقص', 'لا يتغير': 'لا تتغير' };
PC.lessons.forEach(l => l.quiz.forEach((q, i) => q.options.forEach(o => {
  if (AG[l.id + ' ' + i] && AGR[o.ar]) o.ar = AGR[o.ar];
  if ((l.id === 'pollution' && i === 0 || l.id === 'alternatif' && i === 0) && o.fr === 'reste la même') o.ar = 'يبقى نفسه';
})));
PC.lessons.forEach(l => l.lexique.forEach(w => { if (w.fr === 'vergence') w.ar = 'القوة (التقارب)'; }));
})();
