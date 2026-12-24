# Vérifie les générateurs « fractions » avec un calcul indépendant (fractions exactes de Python).
import json, re, subprocess, pathlib
from fractions import Fraction as F
ROOT = pathlib.Path(__file__).resolve().parent.parent
js = "const Q=require('%s');const o=[];for(const k in Q.G)for(const g of Q.G[k])for(let i=0;i<3000;i++){const e=g(Math.random);o.push([k,e.q,e.ans,e.traps.map(t=>t[0])])}console.log(JSON.stringify(o))" % (ROOT / 'site/assets/q.js')
def py(s):
    s = s.replace('−', '-')
    s = re.sub(r'\^(-?)(\d+)', lambda m: '**e%s%s' % ('m' if m[1] else '', m[2]), s)
    s = re.sub(r'\{(x|\d+)/(\d+)\}', r'(\1/\2)', s)
    s = re.sub(r'(?<![a-z\d])\d+(?:,\d+)?', lambda m: "F('%s')" % m[0].replace(',', '.'), s)
    return re.sub(r"(\))\s*(?=x|\()", r'\1*', s)
ENV = {'F': F, **{'e%d' % i: i for i in range(1, 7)}, **{'em%d' % i: -i for i in range(1, 7)}}
n = 0
for k, q, ans, traps in json.loads(subprocess.check_output(['node', '-e', js])):
    a = [F(*v) for v in ans]
    for t in traps: assert [F(*v) for v in t] != a, q
    if '=' in q:
        L, R = q.split('=')
        assert eval(py(L), {**ENV, 'x': a[0]}) == eval(py(R), {**ENV, 'x': a[0]}), (q, a, py(q))
    elif k == 'pw':
        assert eval(py(q), {**ENV}) == a[0], (q, a, py(q))
    else:
        for x in (F(2), F(-3)):
            want = a[0] * x + (a[1] if len(a) > 1 else 0)
            assert eval(py(q), {**ENV, 'x': x}) == want, (q, a, py(q))
    n += 1
print('OK', n, 'exercices à fractions')
