"""Build or refresh a « tâche explicite » page.

  python3 tools/build_tache.py new TASK_BLOCK.js OUT.html   # a page from the template with your TASK block
  python3 tools/build_tache.py sync TASK.html              # refresh STYLE, TSTYLE and ENGINE from the template

The TASK block is everything between /* TASK:BEGIN and /* TASK:END */ (see the template's example).
"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); TPL = os.path.join(HERE, '..', 'template', 'tache-template.html')
BLOCKS = ['STYLE', 'TSTYLE', 'ENGINE']  # FIG is added before TASK when a page does not have it yet
def grab(name, s):
    m = re.search(r'/\* %s:BEGIN.*?/\* %s:END \*/' % (name, name), s, re.S)
    if not m: sys.exit(f'block {name} not found')
    return m
def main():
    tpl = open(TPL, encoding='utf-8').read()
    if len(sys.argv) == 4 and sys.argv[1] == 'new':
        block = open(sys.argv[2], encoding='utf-8').read().strip(); m = grab('TASK', tpl)
        if not block.startswith('/* TASK:BEGIN'): block = '/* TASK:BEGIN */\n' + block + '\n/* TASK:END */'
        open(sys.argv[3], 'w', encoding='utf-8').write(tpl[:m.start()] + block + tpl[m.end():]); print('wrote', sys.argv[3])
    elif len(sys.argv) == 3 and sys.argv[1] == 'sync':
        s = open(sys.argv[2], encoding='utf-8').read()
        for b in BLOCKS:
            new = grab(b, tpl).group(0); m = grab(b, s); s = s[:m.start()] + new + s[m.end():]
        fig = grab('FIG', tpl).group(0)
        if '/* FIG:BEGIN' in s: m = grab('FIG', s); s = s[:m.start()] + fig + s[m.end():]
        else: i = s.index('/* TASK:BEGIN'); s = s[:i] + fig + '\n' + s[i:]
        open(sys.argv[2], 'w', encoding='utf-8').write(s); print('synced', sys.argv[2])
    else: sys.exit(__doc__)
if __name__ == '__main__': main()
