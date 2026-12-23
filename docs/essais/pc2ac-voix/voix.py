"""pc2ac : un défi audio en darija par leçon (Étincelle). python3 voix.py  → mp3 + voix.json + ecoute.html"""
import base64, glob, json, subprocess, tempfile, pathlib, html
V = [  # id, titre, préfixe toolu_ (fetch_audio), ligne dite
 ('air','L’air qui nous entoure','01Y8ko','طلعتي لتوبقال، قربتي للشمس، وبردتي كتر! كيفاش هادشي؟'),
 ('proprietes-air','Propriétés de l’air','01CkGW','كورة خاوية وكورة منفوخة. شكون فيهم تقل؟ وما تقوليش الهوا ما كيوزنش!'),
 ('molecules','Molécules et atomes','01DkAg','قسم السكر، وعاود قسم، وعاود قسم. واش غادي توقف شي مرة؟'),
 ('combustions','Les combustions','01Hbxf','العافية ديال البوطا ولات صفرا. عادي؟ رد بالك، هادي ماشي لعبة!'),
 ('reaction','La réaction chimique','01Mz2o','الخبز تحمر، والحديد صدا، والما غلا. واحد فيهم ماشي بحال خوتو. شكون؟'),
 ('lois','Les lois de la réaction','01UzUw','خمسة كيلو ديال الحطب، وبقات غير شوية ديال الرماد. فين مشا الباقي؟'),
 ('matieres','Matières naturelles et synthétiques','01Q3Nh','الميكة جاية من البترول، والبترول من تحت الأرض. إيوا واش هي طبيعية؟'),
 ('pollution','La pollution de l’air','01EqBL','نفس الطوموبيلات ونفس الدخان. علاش شي نهارات الهوا كيخنق كتر؟'),
 ('sources','Sources et récepteurs de lumière','01Gr1F','القمر ضاوي على المدينة كلها. واش عندو شي بولة من لداخل؟'),
 ('couleurs','La lumière et les couleurs','01UCub','القفطان خضر برا، وولا كحل فالحانوت. واش مول الحانوت غشك؟'),
 ('propagation','Propagation de la lumière','01NSZb','شفتي البرق، ومن بعد عاد سمعتي الرعد. شكون فيهم اللي تعطل؟'),
 ('applications','Propagation rectiligne','01Trzh','فنص النهار خيالك قصير، وفالعشية طويل. واش كبرتي فنهار واحد؟'),
 ('lentilles','Les lentilles minces','018MKr','قطرة ديال الما فوق التيليفون. شنو غادي توريك؟ خمم مزيان!'),
 ('alternatif','Le courant alternatif','014hMa','الضو فدارك كيبدل الاتجاه، والبولة ما كترمشش. واش كتصدق هادشي؟'),
 ('installation','L’installation électrique','01RBko','جوج تقابي فالبريز، بحال بحال. واحد يقدر يضربك. شنو الفرق؟ وعمرك ما تجربها بصبعك!'),
]
tmp = pathlib.Path(tempfile.mkdtemp()); cards = []
for n, (i, titre, pref, texte) in enumerate(V, 1):
    f = glob.glob(f'/tmp/claude-tool-results/*/toolu_{pref}*.txt'); assert len(f) == 1, pref
    (tmp / 'c.wav').write_bytes(base64.b64decode(open(f[0]).read().split('\n', 1)[1]))
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp/'c.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-ac','1','-ar','22050','-b:a','40k',f'{i}.mp3'], check=True)
    data = base64.b64encode(pathlib.Path(f'{i}.mp3').read_bytes()).decode()
    cards.append(f'<section><h2>{n}. {html.escape(titre)}</h2><p dir="rtl" lang="ar">{html.escape(texte)}</p><audio controls preload="none" src="data:audio/mpeg;base64,{data}"></audio></section>')
pathlib.Path('voix.json').write_text(json.dumps({i: t for i, _, _, t in V}, ensure_ascii=False, indent=1))
pathlib.Path('ecoute.html').write_text('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>pc2ac · défis audio</title><style>body{font:16px/1.6 system-ui;margin:0;padding:16px;background:#f7f5fb;color:#1d1733}section{background:#fff;border-radius:14px;padding:14px;margin:0 0 12px}h2{font-size:16px;margin:0}p{font-size:19px;margin:8px 0}audio{width:100%}</style><h1 style="font-size:20px">pc2ac · 15 défis audio (essai)</h1>' + ''.join(cards))
print(len(cards))
