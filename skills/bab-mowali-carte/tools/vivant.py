# Ajoute scènes vivantes (scn-pre / scn-rev / animations) et paris à une carte existante (chapitres/<id>.js).
import re,json,sys
def js(v): return json.dumps(v,ensure_ascii=False)
def patch(card, scenes, bets):
    import os; f=os.path.join(os.environ.get('BAB','docs/bab-mowali'),'chapitres',card+'.js'); s=open(f).read()
    for name,sp in scenes.items():
        m=re.search(r"\n\s*"+name+r":'<svg",s); assert m,(card,name)
        end=s.find("'</svg>'",m.end()); blk=s[m.end():end]
        for lab in sp.get('pre',[]):
            mm=re.search(r"T\(\d+,\d+,'"+re.escape(lab)+r"'[^)]*\)",blk); assert mm,(card,name,lab)
            cls='scn-pre a-pulse' if lab in sp.get('pulse',[]) else 'scn-pre'
            blk=blk.replace(mm.group(0),"'<g class=\""+cls+"\">'+"+mm.group(0)+"+'</g>'",1)
        for a,b in sp.get('sub',[]):
            assert a in blk,(card,name,a); blk=blk.replace(a,b,1)
        add=''.join(sp.get('add',[]))
        if sp.get('rev'): add+="'<g class=\"scn-rev\">'+"+sp['rev']+"+'</g>'+"
        s=s[:m.end()]+blk+add+s[end:]
    for door,bt in bets.items():
        m=re.search(r"\{id:(['\"])"+re.escape(door)+r"\1",s); assert m,(card,door)
        s=s[:m.start()+1]+'bet:'+js(bt)+','+s[m.start()+1:]
    open(f,'w').write(s); print('ok',card)
