"""Copy the Pro lesson specs this site builds on into lessons/specs.js (a pinned copy: later edits in plan/modeles-pro do not reach this site until this script runs again)."""
import json, sys, pathlib
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/my/docs/fikra-bayna-yadayk/sources')
NAMES = ['pc-2ac-air-composition', 'pc-2ac-combustions', 'pc-2ac-molecules-atomes', 'pc-2ac-conservation-masse', 'pc-2ac-pollution-air',
         'pc-2ac-couleurs-lumiere', 'pc-2ac-propagation-lumiere', 'pc-2ac-lentilles', 'pc-2ac-loupe-oeil', 'pc-2ac-courant-alternatif', 'pc-2ac-tension-efficace']
out = {}
for n in NAMES:
    s = json.load(open(SRC / f'{n}.json'))
    if n == 'pc-2ac-molecules-atomes':  # water drawn bent (H below O in a V when h <= 2), as fixed on 18 Dec
        it = s['experiment']['params']['scene']['items'][0]
        bx = "(55+110*(floor(i/h)-3*floor(floor(i/h)/3)))"; by = "(52+86*floor(floor(i/h)/3))"; j = "(i-h*floor(i/h))"
        it['cx'] = f"{bx}+(h<=2)*({j}-(h-1)/2)*20+(h>2)*(floor({j}/2)-(ceil(h/2)-1)/2)*24"
        it['cy'] = f"{by}+(h<=2)*16+(h>2)*(-19+38*({j}-2*floor({j}/2)))"
    if n in ('pc-2ac-propagation-lumiere', 'pc-2ac-lentilles'):  # plate behind the caption so that rays and the screen do not cross it
        items = s['experiment']['params']['scene']['items']
        for k in reversed(range(len(items))):
            t = items[k]
            if t['type'] == 'text' and t.get('y') in (196, 200):
                plate = {'type': 'rect', 'x': 20, 'y': t['y'] - 13, 'w': 290, 'h': 18, 'rx': 5, 'fill': 'card', 'stroke': 'none'}
                if 'show' in t:
                    plate['show'] = t['show']
                items.insert(k, plate)
    keep = {k: s[k] for k in ('meta', 'misconceptions', 'predict', 'experiment', 'check') if k in s}
    keep['experiment'] = {k: v for k, v in s['experiment'].items()}
    keep['hook'] = {'title': s['hook'].get('title', ''), 'text': ''}
    keep['rule'] = {'blocks': [], 'seen': ''}
    keep['proof'] = {'title': '', 'paras': []}
    keep['exercises'] = {'levels': []}
    out[n] = keep
pathlib.Path(__file__).resolve().parent.parent.joinpath('site/lessons/specs.js').write_text(
    '/* pinned copies of Pro lesson specs (tools/import_specs.py) */\nwindow.PC2AC = window.PC2AC || {};\nPC2AC.specs = ' + json.dumps(out, ensure_ascii=False) + ';\n')
print('ok', len(out))
