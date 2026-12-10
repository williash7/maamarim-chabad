"""חילוץ טקסט ממהדורות ועד הנחות בלה"ק (w2.chabad.org). הגופנים שם בקידוד ישן (cp1255 דרך MacRoman/Latin1), והטקסט הפוך.
שימוש: python3 limud/tools/vaad-pdf.py <file.pdf>
הפלט: שורה לכל שורת דפוס, עם ^n למספרי ההערות. בודקים מול תמונת העמוד: גדלי הגופנים, שני טורי ההערות, רווחים מיותרים בתוך מילה."""
import subprocess,sys,re,xml.etree.ElementTree as ET
# pdf text: cp1255 bytes shown through MacRoman (body) or Latin1 (bold)
def dch(c):
    o=ord(c)
    if 0xE0<=o<=0xFA: return bytes([o]).decode('cp1255','ignore')   # latin1 font
    try:
        b=c.encode('mac_roman')[0]
        if 0xE0<=b<=0xFA: return bytes([b]).decode('cp1255')
    except Exception: pass
    return c
import xml.etree.ElementTree as ET
def conv(s):
    s=''.join(dch(c) for c in s)
    s=s[::-1].translate(str.maketrans('()[]{}',')(][}{'))
    return re.sub(r'\d+',lambda m:m.group(0)[::-1],s)
def pages(f):
    x=subprocess.run(['pdftohtml','-xml','-i','-stdout',f],capture_output=True).stdout
    r=ET.fromstring(x); fonts={}
    for pg in r.findall('page'):
        for fs in pg.findall('fontspec'): fonts[fs.get('id')]=(int(fs.get('size')),fs.get('family'))
        out=[]
        for t in pg.findall('text'):
            s=''.join(t.itertext())
            out.append(dict(top=int(t.get('top')),left=int(t.get('left')),w=int(t.get('width')),size=fonts[t.get('font')][0],fam=fonts[t.get('font')][1],s=s))
        yield int(pg.get('number')),out
def lines(ts,tol=7):
    L=[]
    for t in sorted(ts,key=lambda t:t['top']):
        for l in L:
            if abs(l[0]-(t['top']))<=tol: l[1].append(t);break
        else: L.append([t['top'],[t]])
    return L
if __name__=='__main__':
    for n,ts in pages(sys.argv[1]):
        print('=== page',n)
        for top,l in lines(ts):
            l.sort(key=lambda t:-t['left'])
            print(top,' '.join(('^'+t['s'].strip()) if t['size']<=11 and t['s'].strip().isdigit() else conv(t['s']) for t in l),'|',{t['size'] for t in l})
