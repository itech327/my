#!/usr/bin/env python3
"""Bilan de santé du jeu : liens Pro, sons, cartes. Usage : python3 outils/sante.py [chemin pro-site]"""
import json, os, subprocess, sys, re
ici = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pro = sys.argv[1] if len(sys.argv) > 1 else None
inv = json.load(open(os.path.join(ici, 'cartes.json'), encoding='utf-8'))
textes = json.load(open(os.path.join(ici, 'audio', 'textes-fanous.json'), encoding='utf-8'))
pb = []
def probe(f):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate,channels,codec_name:format=duration',
                        '-of', 'json', f], capture_output=True, text=True)
    return json.loads(r.stdout)
def vol(f):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True)
    m = re.search(r'max_volume: ([-0-9.]+)', r.stderr); a = re.search(r'mean_volume: ([-0-9.]+)', r.stderr)
    return float(m.group(1)), float(a.group(1))
def fin(f):  # silence final ? (coupure brutale si aucun silence dans les 0,3 dernières s)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'silencedetect=n=-45dB:d=0.15', '-f', 'null', '-'], capture_output=True, text=True)
    return [float(x) for x in re.findall(r'silence_start: ([0-9.]+)', r.stderr)]
def portes_de(carte):
    """Liens réels des portes, lus dans le fichier de la carte (comme courseUrl() dans bab.js)."""
    js = os.path.join(ici, carte)
    code = "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const C=window.BAB_CHAPTER;console.log(JSON.stringify(C.doors.map(d=>({id:d.id,url:d.url||null,course:d.course!==false,base:C.courseBase}))))"
    r = subprocess.run(['node', '-e', code, js], capture_output=True, text=True)
    return json.loads(r.stdout)
n = 0
for c in inv['cartes']:
    for d in portes_de(c['carte']):
        if not d['course']: continue
        if d['url']:
            if not d['url'].startswith('https://'): pb.append(f"{c['id']} : lien bizarre {d['url']}")
        elif pro and not os.path.exists(os.path.join(pro, 'lecons', d['id'] + '.html')):
            pb.append(f"{c['id']} : porte {d['id']} sans leçon Pro ({d['base']}{d['id']} introuvable)")
    for a in c['audio']:
        f = os.path.join(ici, a); k = os.path.basename(a)[:-4]; n += 1
        if not os.path.exists(f): pb.append(f'{k} : fichier absent'); continue
        if k not in textes: pb.append(f'{k} : texte absent de textes-fanous.json')
        with open(f, 'rb') as h: tete = h.read(3)
        if tete == b'ID3': pb.append(f'{k} : balise ID3 (télé)')
        p = probe(f); s = p['streams'][0]; d = float(p['format']['duration'])
        if s['codec_name'] != 'mp3' or s['sample_rate'] != '44100' or s['channels'] != 1: pb.append(f"{k} : format {s['codec_name']} {s['sample_rate']} {s['channels']}")
        if not 6 <= d <= 30: pb.append(f'{k} : durée {d:.1f} s')
        mx, mo = vol(f)
        if mx > -0.5: pb.append(f'{k} : saturation possible ({mx} dB)')
        if mo < -30: pb.append(f'{k} : trop faible ({mo} dB)')
        r = subprocess.run(['ffmpeg', '-hide_banner', '-sseof', '-0.25', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True)
        m = re.search(r'max_volume: ([-0-9.]+)', r.stderr)
        if m and float(m.group(1)) > -40: pb.append(f'{k} : son jusqu’à la fin ({m.group(1)} dB dans les 0,25 dernières s), ajouter 0,5 s de silence')
    if pro:
        for f in [c['page'], c['carte']] + c['audio']:
            if not os.path.exists(os.path.join(pro, 'jeu', f)): pb.append(f"{c['id']} : {f} absent de pro-site/jeu")
        if pro and c['lien'] not in open(os.path.join(pro, 'index.html'), encoding='utf-8').read(): pb.append(f"{c['id']} : pas d’entrée dans la bibliothèque")
print(f"{len(inv['cartes'])} cartes, {n} sons vérifiés")
print('\n'.join(pb) if pb else 'aucun problème')
sys.exit(1 if pb else 0)
