"""מאגר כתבי חסידות חב"ד (https://williash7.github.io/chabad-writings/) – המאגר מתעדכן כל הזמן.
python3 limud/tools/chabad-writings.py            מציג את הספרים שיש עכשיו, ומה נוסף או השתנה מאז הבדיקה הקודמת
python3 limud/tools/chabad-writings.py --save     כנ"ל, ושומר את המצב ב־limud/tools/chabad-writings.json
python3 limud/tools/chabad-writings.py --get <מזהה> <תיקייה>   מוריד ספר (JSON: רשימת יחידות עם sec, pg, paras)"""
import sys,re,json,gzip,io,os,subprocess
B='https://williash7.github.io/chabad-writings/'
def get(p):
    r=subprocess.run(['curl','-sSfL','--retry','4','--retry-all-errors','-m','90',B+p],capture_output=True)
    if r.returncode: sys.exit('לא נגיש: '+p+' '+r.stderr.decode())
    return r.stdout
# מבנה האתר (מ־2026-12-25): asset-versions.json מונה את הקבצים; לכל ספר books/<id>/card.json (שם, מחבר, מספר יחידות)
# ו־books/<id>/records.jsonl.gz (שורת JSON לכל יחידה: sec, pg, paras, notes).
av=json.loads(get('asset-versions.json'))
ids=sorted(set(k.split('/')[1] for k in av if k.startswith('books/') and k.endswith('/records.jsonl.gz')))
def load(k):
    b=get('books/%s/records.jsonl.gz?v=%s'%(k,av.get('books/%s/records.jsonl.gz'%k,'')))
    try: b=gzip.decompress(b)
    except OSError: pass
    return [json.loads(l) for l in b.decode('utf8').splitlines() if l.strip()]
if '--get' in sys.argv:
    k,d=sys.argv[2:4]; json.dump(load(k),open(os.path.join(d,k+'.json'),'w'),ensure_ascii=False); print(k,av.get('books/%s/records.jsonl.gz'%k)); sys.exit()
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'chabad-writings.json')
old=json.load(open(P)) if os.path.exists(P) else {}
now={}
for k in ids:
    ver=av['books/%s/records.jsonl.gz'%k]; o=old.get(k)
    if o and o.get('file')==ver: now[k]=o; continue
    try: c=json.loads(get('books/%s/card.json'%k)); t=c.get('name',k); cnt=c.get('count')
    except Exception: t=(o or {}).get('title',k); cnt=None
    now[k]={'file':ver,'title':t,'units':cnt,'parts':[]}
    if not old: continue
    if not o: print('ספר חדש:',k,t,cnt)
    elif o.get('units')!=cnt or o.get('title')!=t: print('השתנה:',k,t,o.get('units'),'→',cnt)
for k in old:
    if k not in now: print('הוסר:',k,old[k]['title'])
if '--save' in sys.argv: json.dump(now,open(P,'w'),ensure_ascii=False,indent=0)
print(len(now),'ספרים:',', '.join(f"{v['title']} ({k}, {v['units']})" for k,v in now.items()))
