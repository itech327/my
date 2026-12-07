# المهام الصريحة · Tâches explicites

مجال جلسة «المهام الصريحة · تحديث الصفحات الكلاسيكية» (انظر `docs/ETAT.md`).

لكل درس ثلاث مهام في صفحات مستقلة، مرتبة حسب التدريس الصريح: كلمات مفتاحية، أستعد، المهمة، أتذكر، مثال بخطوات وتوقع، انتبه، نجرب معًا، أتدرب (تمارين مولدة تشخص الخطأ)، في الحياة، أتحقق (عتبة 4 من 5 من أول محاولة)، تحدٍّ، ألخص. الصفحات بالفرنسية والعربية.

## الحالة (2 دجنبر 2026)

- **منشور في الموقع:** 35 درسًا في الرياضيات، أي 105 مهمة، في `lessons-site/taches/`. لائحتها في `taches.html` (أكورديون لكل درس حسب السنة)، وفي الرئيسية بطاقة واحدة بثلاث خانات 1AC/2AC/3AC (منذ 4 دجنبر).
- **الصفحات هنا** (`docs/taches-explicites/*.html`) نسخة مطابقة لما في الإنتاج.
- **المهارة:** `skills/tache-explicite/` في الفرع `skills`. فيها القالب `template/tache-template.html`، وأدوات البناء والاختبار `tools/build_tache.py` و`tools/tache_test.py` و`tools/session_test.py`، ومصادر المهام `examples/*.task.js`.
- **التلفاز والمتصفحات القديمة:** القالب يكبر الصفحة على الشاشات الكبيرة ولا يستعمل `light-dark()`. نجح العرض على تلفاز صاحب المشروع.
- **الحصة:** النتائج تصل إلى فضاء الأستاذ عبر `lab.js` (وضع `bridge`). الجلسة لا تطلب أي اسم: رمز تلميذ عشوائي ومستوى فقط.
- **لم يتم:** مراجعة أستاذ للمحتوى العلمي، والصوت بالدارجة.

## الدروس المنشورة

| المستوى | الدرس | الدرس بالعربية | الصفحات |
| --- | --- | --- | --- |
| 1AC | Calcul avec entiers et décimaux | الحساب بالأعداد الصحيحة والعشرية | `maths-1ac-priorites-t1..t3` |
| 1AC | Les fractions | الكسور | `maths-1ac-fractions-t1..t3` |
| 1AC | Les nombres relatifs | الأعداد النسبية | `maths-1ac-relatifs-t1..t3` |
| 1AC | Relatifs : soustraire, multiplier, puissances de 10 | النسبية: الطرح والضرب وقوى 10 | `maths-1ac-relatifs2-t1..t3` |
| 1AC | Calcul littéral | الحساب الحرفي | `maths-1ac-litteral-t1..t3` |
| 1AC | Les équations | المعادلات | `maths-1ac-equations-t1..t3` |
| 1AC | La proportionnalité | التناسبية | `maths-1ac-proportionnalite-t1..t3` |
| 1AC | Les angles du triangle | زوايا المثلث | `maths-1ac-angles-t1..t3` |
| 1AC | Les quadrilatères particuliers | الرباعيات الخاصة | `maths-1ac-quadrilateres-t1..t3` |
| 1AC | Le cercle | الدائرة | `maths-1ac-cercle-t1..t3` |
| 1AC | Parallèles et sécante | المستقيمان المتوازيان والقاطع | `maths-1ac-paralleles-t1..t3` |
| 1AC | Prisme droit et cylindre | الموشور القائم والأسطوانة | `maths-1ac-prisme-t1..t3` |
| 2AC | Nombres rationnels | الأعداد الجذرية | `maths-2ac-rationnels-t1..t3` |
| 2AC | Les puissances | القوى | `maths-2ac-puissances-t1..t3` |
| 2AC | Calcul littéral | الحساب الحرفي | `maths-2ac-litteral-t1..t3` |
| 2AC | Équations du premier degré | معادلات الدرجة الأولى | `maths-2ac-equations-t1..t3` |
| 2AC | Ordre et opérations, encadrement | الترتيب والعمليات والتأطير | `maths-2ac-ordre-t1..t3` |
| 2AC | Pythagore et cosinus | فيثاغورس وجيب التمام | `maths-2ac-pythagore-t1..t3` |
| 2AC | Statistiques | الإحصاء | `maths-2ac-statistiques-t1..t3` |
| 2AC | Le prisme droit et le cône | الموشور القائم والمخروط | `maths-2ac-solides-t1..t3` |
| 2AC | Triangle rectangle et cercle | المثلث القائم الزاوية والدائرة | `maths-2ac-cercle-t1..t3` |
| 2AC | Vecteurs et translation | المتجهات والإزاحة | `maths-2ac-translation-t1..t3` |
| 2AC | Repère dans le plan | المعلم في المستوى | `maths-2ac-repere-t1..t3` |
| 3AC | Les racines carrées | الجذور المربعة | `maths-3ac-racines-t1..t3` |
| 3AC | Identités remarquables | المتطابقات الهامة | `maths-3ac-identites-t1..t3` |
| 3AC | Ordre, comparaison et encadrement | الترتيب والمقارنة والتأطير | `maths-3ac-ordre-t1..t3` |
| 3AC | Équations et inéquations | المعادلات والمتراجحات | `maths-3ac-equations-t1..t3` |
| 3AC | Systèmes de deux équations | نظمة معادلتين | `maths-3ac-systemes-t1..t3` |
| 3AC | Pythagore et trigonométrie | فيثاغورس وحساب المثلثات | `maths-3ac-pythagore-t1..t3` |
| 3AC | Fonctions linéaires et affines | الدوال الخطية والتآلفية | `maths-3ac-fonctions-t1..t3` |
| 3AC | Le théorème de Thalès | مبرهنة طاليس | `maths-3ac-thales-t1..t3` |
| 3AC | Repère dans le plan | المعلم في المستوى | `maths-3ac-repere-t1..t3` |
| 3AC | Angles inscrits et angles au centre | الزوايا المحيطية والمركزية | `maths-3ac-angles-t1..t3` |
| 3AC | Triangles isométriques et semblables | المثلثات المتقايسة والمتشابهة | `maths-3ac-semblables-t1..t3` |
| 3AC | Géométrie dans l’espace | الهندسة الفضائية | `maths-3ac-espace-t1..t3` |

## طريقة العمل

1. التحقق من مكان الدرس في البرنامج الرسمي وتوزيعه.
2. كتابة `examples/<slug>-tN.task.js` بنصوص وأعداد أصلية: الأخطاء الشائعة ورموزها، وأسئلة لكل خيار خاطئ فيها رمز خطأ، وثلاثة مستويات من التمارين المولدة لكل فخ فيها رمز.
3. `python3 tools/build_tache.py new … OUT.html` ثم `python3 tools/tache_test.py OUT.html`، وبعدهما تحقق مستقل من الأجوبة بحساب خارج الصفحة (300 سحبة لكل مستوى).
4. إعادة بناء كل المهام واختبارها عند أي تغيير في القالب.
5. الدفع إلى `skills` وإلى `plan/modeles-pro` مع `[skip ci]`، ثم فرع `claude/taches-…` فيه الصفحات في `taches/` وسطر الدرس في `taches/LECONS.json` (العنوان FR/AR والمهام الثلاث)، ثم `python3 tools/taches_index.py && python3 tools/build.py`، ثم اختبارات الموقع و`session_test.py`.
6. لا نشر في `lessons-site` إلا بعد «go» صريح من صاحب المشروع.

البنية مستلهمة من مدونة «Maths Explicite 1AC»، دون نقل أي نص أو تمرين أو رسم منها.
