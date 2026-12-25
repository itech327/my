# Recalcule les réponses des générateurs rationnels avec les fractions exactes de Python.
import json, re, subprocess, pathlib
from fractions import Fraction as F
ROOT = pathlib.Path(__file__).resolve().parent.parent
js = "const N=require('%s');const o=[];for(const k in N.G)for(const g of N.G[k])for(let i=0;i<3000;i++){const e=g(Math.random);o.push([e.kind,e.q,e.ans,e.traps.map(t=>t[0])])}console.log(JSON.stringify(o))" % (ROOT / 'site/assets/nb.js')
def py(s):
    s = s.replace('−', '-').replace('×', '*').replace('÷', '/')
    s = re.sub(r'\{(\d+)/(\d+)\}', r'(\1/\2)', s)
    return re.sub(r'\d+', lambda m: "F(%s)" % m[0], s)
n = 0
for kind, q, ans, traps in json.loads(subprocess.check_output(['node', '-e', js])):
    a = F(*ans[0]); want = eval(py(q))
    if kind == 'Même dénominateur':
        ds = re.findall(r'/(\d+)\}', q); assert len(ds) == 2 and ds[0] == ds[1], q
    if kind == 'L’opposé': want = -want
    assert a == want, (kind, q, a, want)
    for t in traps: assert F(*t[0]) != a, q
    n += 1
print('OK', n, 'exercices rationnels')
