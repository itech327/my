"""Accroches et dialogues, 2AC nombres rationnels (tâches 1 à 3). Textes et scènes seulement ; le montage est dans ../build_lecon.py."""
LECON = 'maths-2ac-rationnels'
W = 'class="l"'
T = {}
T[1] = dict(
 aria="Une droite graduée : deux nombres négatifs, moins sept dixièmes et moins deux tiers, à placer près de zéro",
 svg='''<g font-size="15"><rect x="52" y="34" width="96" height="44" rx="10" class="c1"/><rect x="190" y="34" width="96" height="44" rx="10" class="c2"/>
<text x="100" y="62" text-anchor="middle">−7/10</text><text x="238" y="62" text-anchor="middle">−2/3</text></g>
<path class="l" d="M20 150H340M320 138V162"/><text x="320" y="186" text-anchor="middle">0</text><text class="q" x="170" y="120" text-anchor="middle">?</text>
<g class="scn-rev"><g class="m1"><circle cx="83" cy="150" r="8" class="c1" stroke="#1d1733" stroke-width="2"/><text x="66" y="186" text-anchor="middle">−21/30</text></g>
<g class="m2"><circle cx="140" cy="150" r="8" class="c2" stroke="#1d1733" stroke-width="2"/><text x="146" y="128" text-anchor="middle">−20/30</text></g>
<text class="m3" x="180" y="215" text-anchor="middle">−2/3 &gt; −7/10</text></g>''',
 tease="Sept est plus grand que deux. Est-ce que −7/10 est plus grand que −2/3 ?",
 teaseAr="سبعة أكبر من اثنين. فهل ‎−7/10‎ أكبر من ‎−2/3‎؟",
 q="le plus grand des deux est…", opts=['−7/10', '−2/3', 'égaux'],
 rev="En trentièmes : −21/30 et −20/30. Entre deux négatifs, le plus grand est le plus proche de zéro : −2/3.",
 revAr="بين عددين سالبين، الأكبر هو الأقرب إلى الصفر.",
 voix=["ناقص سبعة على عشرة كبر. حيت سبعة كبر من جوج، وعشرة كبر من تلاتة.", "بلا ما تزرب. راهم بجوج تحت الصفر.", "وشنو كيتبدل تحت الصفر؟", "فكر فالمستقيم المدرج: شكون اللي قريب للصفر؟ عطيني تقديرك."])

seg = lambda n, x, y, w, h: ''.join(f'<rect x="{x + i*w/n:.1f}" y="{y}" width="{w/n:.1f}" height="{h}" fill="none" stroke="#1d1733" stroke-width="1.2"/>' for i in range(n))
T[2] = dict(
 aria="La batterie d'un téléphone est chargée au quart ; on ajoute un tiers de batterie",
 svg='''<rect x="40" y="70" width="260" height="80" rx="12" class="l"/><rect x="304" y="94" width="14" height="32" rx="4" fill="#1d1733"/>
<rect x="46" y="76" width="62" height="68" class="c2"/><text x="77" y="115" text-anchor="middle">1/4</text>
<text x="180" y="48" text-anchor="middle">+ 1/3 de batterie</text><text class="q" x="210" y="120" text-anchor="middle">?</text>
<g class="scn-rev"><rect class="c3 m1" x="108" y="76" width="83" height="68"/><g class="m2">''' + seg(12, 46, 76, 248, 68) + '''</g>
<rect x="53" y="98" width="48" height="24" rx="12" fill="#fff" stroke="#1d1733"/><text x="77" y="115" text-anchor="middle">3/12</text><g class="m2"><rect x="126" y="98" width="48" height="24" rx="12" fill="#fff" stroke="#1d1733"/><text x="150" y="115" text-anchor="middle">4/12</text></g>
<text class="m3" x="180" y="190" text-anchor="middle">3/12 + 4/12 = 7/12</text></g>''',
 tease="Ta batterie est à 1/4. Tu ajoutes 1/3 de batterie. Où arrive la charge ?",
 teaseAr="بطاريتك في الربع، وأضفت ثلث بطارية. أين يصل الشحن؟",
 q="la batterie arrive à…", opts=['7/12', '2/7', '1/12'],
 rev="Quarts et tiers ne sont pas des parts de même taille. En douzièmes : 3/12 + 4/12 = 7/12.",
 revAr="الربع والثلث أجزاء مختلفة الحجم. نكتبهما بنفس المقام قبل الجمع.",
 voix=["ساهلة. جمع الفوق مع الفوق، والتحت مع التحت: جوج على سبعة.", "جوج على سبعة قل من تلت. واش الشارج ينقص ملي تزيد فيه؟", "لا... ولكن علاش ما خدماتش؟", "حيت الربع والتلت ماشي نفس الأجزاء. عطيني تقديرك: فين غادي يوصل؟"])

glass = lambda x, cls='': f'<path class="l thin {cls}" d="M{x} 150h30l-4 46h-22z"/>'
T[3] = dict(
 aria="Une bouteille contient trois quarts de litre ; des verres contiennent un huitième de litre chacun",
 svg='''<path class="l" d="M52 40h22v26q18 10 18 30v92q0 8-8 8H42q-8 0-8-8V96q0-20 18-30z"/><path class="c2" d="M36 108h54v80q0 6-6 6H42q-6 0-6-6z"/>
<text x="63" y="148" text-anchor="middle">3/4 L</text>''' + glass(130) + '''<text x="145" y="218" text-anchor="middle">1/8 L</text><text class="q" x="240" y="180" text-anchor="middle">× ?</text>
<g class="scn-rev"><g class="m1">''' + ''.join(f'<path class="c2" d="M{x+2} 162h26l-3 32h-20z"/>' + glass(x) for x in (130, 168, 206)) + '''</g><g class="m2">''' + ''.join(f'<path class="c2" d="M{x+2} 162h26l-3 32h-20z"/>' + glass(x) for x in (244, 282, 320)) + '''</g>
<text class="m3" x="220" y="100" text-anchor="middle">3/4 ÷ 1/8 = 3/4 × 8 = 6</text></g>''',
 tease="Diviser ne rend pas toujours plus petit. Cette bouteille le montre.",
 teaseAr="القسمة لا تُصغّر دائمًا. هذه القنينة تبيّن ذلك.",
 q="avec 3/4 L, on remplit … verres de 1/8 L.", opts=['3/32', '2/3', '6'],
 rev="Combien de fois 1/8 dans 3/4 ? Diviser par 1/8, c’est multiplier par 8 : 3/4 × 8 = 6 verres.",
 revAr="القسمة على ثُمن هي الضرب في 8.",
 voix=["القسمة ديما كتصغر. إذن الجواب قل من تلاتة على ربعة.", "واش متأكد؟ عندك قرعة فيها تلاتة على ربعة ديال اللترة، وكيسان فيهم التمن.", "إذن خاصني نحسب شحال من كاس نعمر.", "هي هاديك. عطيني تقديرك: شحال من كاس؟"])
