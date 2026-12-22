# Génère une carte « الباب الموالي » (chapitres/<id>.js) à partir d'un dict Python : voir ../SKILL.md.
import json,sys
def card(d):
    def js(v): return json.dumps(v,ensure_ascii=False)
    doors=[]
    for x in d['doors']:
        doors.append('{'+','.join('%s:%s'%(k,v if k=='ill_raw' else js(v)) for k,v in x.items())+'}')
    last=d['doors'][-1]
    coffre=('défi de révision sans leçon propre (course:false), qui réunit les trois portes' if last.get('course') is False
            else 'leçon du site public (url)' if last.get('url') else 'leçon Pro')
    return f"""/* Carte de chapitre « الباب الموالي » · {d['kicker']}.
   Portes : leçons Pro. Coffre : {coffre}{(' (créée le '+d['date']+')') if d.get('date') else ''}.
   Valeurs vérifiées par test/verif-{d['id']}.mjs. Réponses numériques positives. */
window.BAB_CHAPTER = {{
  id: {js(d['id'])},
  storageKey: {js('bab_mowali_'+d['id'].replace('-','')+'_v1')},
  title: 'La porte suivante', titleAr: 'الباب الموالي',
  kicker: {js(d['kicker'])},
  kickerAr: {js(d['kickerAr'])},
  levelLabel: {js(d['level'])}, levelLabelAr: {js(d['levelAr'])},
  courseBase: 'https://pro.taalim.men/lecons/',
  chestCourse: {js(d.get('chestCourse','Défi de fin de semestre'))},
  endpoint: 'https://relay.taalim.men/api/bab',  /* actif seulement depuis une origine autorisée (pro.taalim.men…) avec ?cls={d['cls']} */
  sim: {js(d['sim'])},
  bonusAt: 70, alertMin: 3,
  ill: (function(){{ var W='viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg"',
    T=function(x,y,t,c,s,w){{return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+(c||'#aaa3bf')+'" font-size="'+(s||11)+'"'+(w?' font-weight="700"':'')+' font-family="Figtree">'+t+'</text>'}};
    return {{
{d['ill']}
}}; }})(),
  doors: [
{(','+chr(10)).join(doors)}
  ],
  audio: {js(['audio/%s-%s.mp3'%(d['pre'],x) for x in ['bab1','bab2','bab3','sandouq']])}
}};
"""
if __name__=='__main__':
    d=json.load(open(sys.argv[1])); open(sys.argv[2],'w').write(card(d))
