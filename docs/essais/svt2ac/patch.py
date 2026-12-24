import re, pathlib
p = pathlib.Path('site/assets/app.js'); s = p.read_text()
def sub(a, b, n=1):
    global s; assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
sub('/* pc2ac · Physique-chimie 2AC · application', '/* svt2ac · SVT 2AC · application (engine copied from pc2ac)')
sub("'pc2ac.v1'", "'svt2ac.v1'"); sub("'pc2ac.prefs'", "'svt2ac.prefs'", 2)
sub("{ at: 320, fr: 'Inventeur', ar: 'مخترع' }", "{ at: 320, fr: 'Enquêteur', ar: 'محقق' }")
sub("{ at: 640, fr: 'Physicien', ar: 'عالِم فيزياء' }", "{ at: 640, fr: 'Chercheur', ar: 'باحث' }")
s = re.sub(r"  \{ id: 'mol',[^\n]*\n  \{ id: 'eq',[^\n]*\n", '', s)
s, n = re.subn(r"/\* periodic-table tile.*?\nfunction tile", '''/* a core sample: the five sessions are five strata that fill from the bottom */
function shell(id) {
  return `<svg class="shell" width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">${SESS.map((_, k) => `<path class="st${id && sessDone(id, k) ? ' on' : ''}" d="M7 ${31 - k * 6.4} q7 -2.6 13 0 t13 0 v5 q-7 2.6 -13 0 t-13 0 Z"/>`).join('')}</svg>`;
}
function tile''', s, flags=re.S); assert n == 1
sub('<h1>Physique-chimie,<br>2<sup>e</sup> année collège</h1>', '<h1>Sciences de la vie<br>et de la Terre · 2AC</h1>')
sub('الفيزياء والكيمياء، السنة الثانية إعدادي (مسار دولي)', 'علوم الحياة والأرض، السنة الثانية إعدادي (مسار دولي)')
sub('<p>Chaque leçon est un élément du tableau. Ses cinq électrons sont cinq séances courtes : une énigme, un labo, le lexique, un quiz, un mémo.</p>', '<p>Chaque leçon est une enquête. Cinq séances courtes remplissent sa carotte, couche après couche : une énigme, un labo, le lexique, un quiz, un mémo.</p>')
sub('كل درس عنصر في الجدول، وإلكتروناته الخمسة خمس حصص قصيرة: لغز، مختبر، معجم، اختبار، خلاصة.', 'كل درس تحقيق من خمس حصص قصيرة تملأ عيّنته طبقة بعد طبقة: لغز، مختبر، معجم، اختبار، خلاصة.')
sub('Semestre 1 · La matière</h2><small class="ar">الأسدوس الأول: المادة', 'Semestre 1 · La Terre bouge</h2><small class="ar">الأسدوس الأول: الأرض تتحرك')
sub('Semestre 2 · Lumière et électricité</h2><small class="ar">الأسدوس الثاني: الضوء والكهرباء', 'Semestre 2 · Se reproduire</h2><small class="ar">الأسدوس الثاني: التوالد')
sub("document.title = 'Physique-chimie 2AC';", "document.title = 'SVT 2AC';")
sub('src="voix/${l.id}.mp3"', 'src="${(PC.AUDIO || {})[l.id] || `voix/${l.id}.mp3`}"')
p.write_text(s)
c = pathlib.Path('site/assets/app.css'); c.write_text(c.read_text() + '\n.shell .st{fill:none;stroke:var(--soft);stroke-width:1.2}.shell .st.on{fill:var(--env);stroke:var(--env-t)}\n')
t = pathlib.Path('tools/check.py'); s = t.read_text()
s = s.replace("'pc2ac.v1'", "'svt2ac.v1'").replace('8790', '8797').replace('#/l/combustions/2', '#/l/tectonique/2')
s, n = re.subn(r"\n        # atoms are conserved.*?\n(?=        # Arabic toggle)", '\n', s, flags=re.S); assert n == 1
t.write_text(s)
t = pathlib.Path('tools/contrast.py'); s = t.read_text().replace('8791', '8798')
s = re.sub(r"for h in \['', .*?\]:", "for h in ['', '#/l/tectonique', '#/l/tectonique/1', '#/l/tectonique/2', '#/l/tectonique/3', '#/l/tectonique/4', '#/l/tectonique/5']:", s); t.write_text(s)
