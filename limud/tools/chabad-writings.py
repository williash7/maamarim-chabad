"""מאגר כתבי חסידות חב"ד (https://williash7.github.io/chabad-writings/) – המאגר מתעדכן כל הזמן.
python3 limud/tools/chabad-writings.py            מציג את הספרים שיש עכשיו, ומה נוסף או השתנה מאז הבדיקה הקודמת
python3 limud/tools/chabad-writings.py --save     כנ"ל, ושומר את המצב ב־limud/tools/chabad-writings.json
python3 limud/tools/chabad-writings.py --get <מזהה> <תיקייה>   מוריד ספר (JSON: רשימת יחידות עם sec, pg, paras)"""
import sys,re,json,gzip,io,os,subprocess
B='https://williash7.github.io/chabad-writings/'
def get(p):
    r=subprocess.run(['curl','-sSfL','-m','90',B+p],capture_output=True)
    if r.returncode: sys.exit('לא נגיש: '+p+' '+r.stderr.decode())
    return r.stdout
h=get('').decode(); js=''.join(get(x).decode('utf8','replace') for x in re.findall(r'src="\./([\w.-]+\.js)"',h))
names=sorted(set(re.findall(r'"(?:\./)?([A-Za-z0-9_]+-[\w-]{8}\.zip)"',js)))
files={n[:-13]:n for n in names}
titles=dict(re.findall(r'([A-Za-z0-9_]+):\{title:"([^"]+)"',js))
def load(k): return json.load(gzip.open(io.BytesIO(get(files[k]))))
if '--get' in sys.argv:
    k,d=sys.argv[2:4]; json.dump(load(k),open(os.path.join(d,k+'.json'),'w'),ensure_ascii=False); print(k,files[k]); sys.exit()
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'chabad-writings.json')
old=json.load(open(P)) if os.path.exists(P) else {}
now={}
for k,n in files.items():
    if k.endswith('_c'): continue
    o=old.get(k)
    if o and o['file']==n: now[k]=o; continue
    try: d=load(k); v=list(dict.fromkeys(' › '.join(u['sec'].split(' › ')[:2]) for u in d)); now[k]={'file':n,'title':titles.get(k,k),'units':len(d),'parts':v}
    except Exception as e: now[k]={'file':n,'title':titles.get(k,k),'units':None,'parts':[]}
    if not old: continue
    if not o: print('ספר חדש:',k,now[k]['title'],now[k]['units'],now[k]['parts'][:12])
    else: print('השתנה:',k,now[k]['title'],o['units'],'→',now[k]['units'],'| חלקים חדשים:',[x for x in now[k]['parts'] if x not in o['parts']][:20])
for k in old:
    if k not in now: print('הוסר:',k,old[k]['title'])
if '--save' in sys.argv: json.dump(now,open(P,'w'),ensure_ascii=False,indent=0)
print(len(now),'ספרים:',', '.join(f"{v['title']} ({k}, {v['units']})" for k,v in now.items()))
