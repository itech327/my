"""Assemble les clips Sada d'une leçon. usage: python3 assemble.py 2ac/LECON.py 1=ID[,ID…] 2=…  (préfixes des fichiers toolu_ rapportés par fetch_audio)"""
import base64, glob, json, runpy, subprocess, sys, pathlib, tempfile
spec = pathlib.Path(sys.argv[1]).resolve(); d = runpy.run_path(str(spec)); tmp = pathlib.Path(tempfile.mkdtemp())
for arg in sys.argv[2:]:
    n, ids = arg.split('='); n = int(n); t, lines, parts = 0, [], []
    for k, i in enumerate(ids.split(',')):
        f = glob.glob(f'/tmp/claude-tool-results/*/toolu_{i}*.txt'); assert len(f) == 1, i
        head, b64 = open(f[0]).read().split('\n', 1)
        raw, w = tmp / 'c.wav', tmp / f'p{n}{k}.wav'; raw.write_bytes(base64.b64decode(b64))
        subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af','loudnorm=I=-16:TP=-1.5:LRA=11,apad=pad_dur=0.3','-ac','1','-ar','22050',w], check=True)
        lines.append([round(t, 2), d['T'][n].get('qui', ['إلياس','سلمى']*2)[k], d['T'][n]['voix'][k]]); parts.append(w)
        t += float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',w]))
    (tmp / 'l.txt').write_text(''.join(f"file '{p}'\n" for p in parts))
    name = spec.parent / f'dialogue-{d["LECON"]}-t{n}'
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',tmp/'l.txt','-b:a','40k',f'{name}.mp3'], check=True)
    pathlib.Path(f'{name}.json').write_text(json.dumps(lines, ensure_ascii=False)); print(n, round(t, 1), 's')
