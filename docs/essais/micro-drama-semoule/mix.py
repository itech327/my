import json,subprocess,os,random,numpy as np,soundfile as sf
SK=[d for d in __import__('glob').glob('/root/.claude/skills/synced/*/sound-effects')][0]+'/sfx/'
m=json.load(open(SK+'manifest.json')); cues=json.load(open('cues.json')); ep=json.load(open('episode.json'))
SR=48000; D=ep['duration']; N=int(D*SR)
kit={k['category']:k for k in m['default_kit']}
bund={}
for b in m['bundled']: bund.setdefault(b['category'],[]).append(b)
cat=m['category_map']; random.seed(7); used={}
GAIN={'whoosh':-16,'pop':-13,'click':-12,'impact':-8,'riser':-15,'tick':-18}
def load(f):
    tmp='/tmp/_s.wav'; subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i',SK+f,'-ac','1','-ar',str(SR),tmp],check=True)
    a,_=sf.read(tmp); return a
def pick(c,cue):
    n=used.get(c,0); used[c]=n+1
    if n==0 and c in kit and kit[c].get('bundled'): return kit[c]
    pool=[b for b in bund.get(c,[]) if b.get('duration_s',9)<= (3.2 if c=='riser' else 1.6)] or bund.get(c,[])
    return pool[(n*3+1)%len(pool)]
sfx=np.zeros(N); rows=[]
for i,c in enumerate(cues):
    k=cat[c['type']]; e=pick(k,c); a=load(e['file'])
    a=a/ (np.max(np.abs(a))+1e-9) * 10**(GAIN.get(k,-14)/20)
    if k=='riser':
        L=int(c['dur']*SR); a=a[-L:] if len(a)>L else a; st=int((c['t']+c['dur'])*SR)-len(a)
    elif k=='whoosh': st=int((c['t']-2/30)*SR); a=a[:int(1.2*SR)]
    else: st=int(c['t']*SR)
    fade=int(.03*SR); a=a.copy(); a[-fade:]*=np.linspace(1,0,fade)
    st=max(0,st); en=min(N,st+len(a)); sfx[st:en]+=a[:en-st]
    rows.append((i,c['t'],c['type'],k,e['file'],e.get('license'),e.get('attribution') or e.get('credit') or e.get('creator')))
v,_=sf.read('voice.wav'); v=np.pad(v,(0,max(0,N-len(v))))[:N]
# duck SFX by 6 dB while a voice line plays
env=np.ones(N)
for l in ep['lines']:
    a,b=int((l['start']-.1)*SR),int((l['end']+.1)*SR); env[a:b]=10**(-6/20)
sm=np.convolve(env,np.ones(2400)/2400,mode='same')
mix=v+sfx*sm
sf.write('mix_raw.wav',np.stack([mix,mix],1),SR)
af='loudnorm=I=-16:TP=-5:LRA=11,alimiter=limit=0.56:level=disabled'
subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i','silent.mp4','-i','mix_raw.wav','-map','0:v','-map','1:a','-c:v','copy','-af',af,'-ar','48000','-c:a','aac','-b:a','192k','-shortest','episode.mp4'],check=True)
def meas(mono=False):
    r=subprocess.run(['ffmpeg','-nostats','-i','episode.mp4']+(['-ac','1'] if mono else [])+['-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
    I=[x for x in r.splitlines() if x.strip().startswith('I:')][-1].split()[1]; P=[x for x in r.splitlines() if 'Peak:' in x][-1].split()[1]; return I,P
st,mo=meas(),meas(True)
with open('SOUND.md','w') as f:
    f.write('# Passe sonore — essai «السميد والدينامومتر»\n\nPas de musique. Voix Sada (Nour, Younes) + effets de la bibliothèque CC0 de la compétence sound-effects.\n\n')
    f.write(f'Mesures sur episode.mp4 : stéréo {st[0]} LUFS, crête vraie {st[1]} dBFS ; mono {mo[0]} LUFS, crête {mo[1]} dBFS.\n\n| # | t (s) | repère | catégorie | fichier | licence | crédit |\n|---|---|---|---|---|---|---|\n')
    for r in rows: f.write('| '+' | '.join(str(x) for x in r)+' |\n')
print('stereo',st,'mono',mo); print(len(rows),'cues', set(r[5] for r in rows))
