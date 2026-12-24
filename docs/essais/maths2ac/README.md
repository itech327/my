# Maths 2AC — pilote « calcul littéral » (essai, non publié)
`site/` : site statique. Cinq étapes : tour de magie, tuiles, détective, entraînement généré avec diagnostic, fabrique ton tour.
Contrôles : `node tools/check.js` (générateurs), `python3 tools/flow.py` (390×844, http et fichier, clair et sombre, contraste) passé le 2026-12-24. Aperçu : `python3 tools/bundle.py out.html`.
Appuis : exemples résolus et erreurs (éduscol, guide IES/WWC algèbre), représentations manipulables puis retirées (EEF), programme officiel 2AC (distributivité).
Non fait : relecture par un professeur, écoute de la voix, vrai téléphone, les autres leçons.

## 24/12, 12:20: طرق أكثر إثارة (مطبقة في المعاينة)
- محطة القطع تبدأ بمحاولة قبل الشرح (productive failure، Sinha & Kapur 2021)، ثم تُقارن المحاولة بالمساحة.
- محطة جديدة «علّم الآلة» (learning by teaching، Betty's Brain): التلميذ يختار القواعد والآلة تُمتحن بها ويظهر التحقق بـ x = 2.
- صار الدرس 6 محطات و120 XP. لم تُقس فعالية هذه النسخة مع تلاميذ.

## درس المعادلات (24/12)
`site/assets/eq.js` على المسار `#/eq`: ست محطات (صناديق على ميزان بتقدير، عزل الصندوق، حالات لا يمثلها الميزان، المحقق، ثلاث وضعيات، تمرين مولَّد). حلول صحيحة فقط، ولا حلول كسرية بعد.
الفحص: `node tools/check.js` و`python3 tools/flow_eq.py [light|dark] [bundle.html]`. لم يُسمع صوت `boites.mp3` ولا هاتف حقيقي ولا مراجعة أستاذ.

## درس القوى (24/12)
`site/assets/pw.js` على `#/pw`: الورقة المطوية، عد العوامل، الأس صفر والسالب، المحقق، الكتابة العلمية، تمرين مولَّد. الفحص: `tools/flow_pw.py`. لم يُسمع `pli.mp3` ولا مراجعة أستاذ. فرع النشر `maths2ac-site` لا يتضمن هذا الدرس.
