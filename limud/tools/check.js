// בדיקה: node limud/tools/check.js limud/m/<id>.js <קובץ תמלול>
// משווה את שרשור שורות המאמר לתמלול מילה במילה, ובודק שכל hl נמצא בשורה שלו.
const fs=require('fs');global.window={};require(require('path').resolve(process.argv[2]));
const m=window.MAAMAR;const norm=x=>x.replace(/\s+/g,' ').trim();
const a=norm(m.steps.flatMap(s=>s.lines.map(l=>l.t)).join(' ')).split(' ');
const b=norm(fs.readFileSync(process.argv[3],'utf8')).split(' ');
let i=0;while(i<a.length&&a[i]===b[i])i++;
let ok=i===a.length&&a.length===b.length;
console.log(ok?`נוסח: זהה (${a.length} מילים)`:`נוסח: הבדל במילה ${i}: [${a.slice(i-3,i+4).join(' ')}] מול [${b.slice(i-3,i+4).join(' ')}]`);
let bad=0;m.steps.forEach(s=>s.lines.forEach(l=>{if(l.hl&&!l.t.includes(l.hl)){bad++;console.log('hl חסר:',l.hl)}}));
console.log(bad?`hl: ${bad} שגיאות`:'hl: תקין');
// נוסח נוסף (M.alt), אם יש: משווים לקובץ limud/src/<id>.<key>.txt
let ok2=true;if(m.alt){const A=m.alt,f2=process.argv[3].replace(/\.txt$/,'.'+A.key+'.txt');
 const x=norm(A.steps.flatMap(s=>s.lines.map(l=>l.t)).join(' ')).split(' '),y=norm(fs.readFileSync(f2,'utf8')).split(' ');
 let j=0;while(j<x.length&&x[j]===y[j])j++;ok2=j===x.length&&x.length===y.length;
 console.log(ok2?`נוסח ${A.label}: זהה (${x.length} מילים)`:`נוסח ${A.label}: הבדל במילה ${j}: [${x.slice(j-3,j+4).join(' ')}] מול [${y.slice(j-3,j+4).join(' ')}]`);
 A.steps.forEach(s=>{if(!m.scenes[s.scene]){ok2=false;console.log('סצנה חסרה:',s.scene)}s.lines.forEach(l=>{if(l.hl&&!l.t.includes(l.hl)){ok2=false;console.log('hl חסר:',l.hl)}
  l.u.forEach(u=>{if(typeof u!=='string')return;const[a,b,c]=u.split('.'),ln=(m.steps.find(q=>q.id===a)||{lines:[]}).lines[b];if(!ln||(c!==undefined&&!ln.g[c])){ok2=false;console.log('הפניה חסרה:',u)}})})})}
// סעיפים (M.sections, M.alt.sections), אם יש: כל at מפנה לשלב קיים ("s4") או לשורה קיימת בתוכו ("a8.2"), לפי הסדר
let ok3=true;const LT='אבגדהוזחטיכלמנסעפצקרשת';const ln=l=>[...l].reduce((n,c)=>n+[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400][LT.indexOf(c)],0);
[[m.sections,m.steps,'ראשי'],[m.alt&&m.alt.sections,m.alt&&m.alt.steps,'נוסף']].forEach(([S,st,nm])=>{if(!S)return;let prev=-1,pl=0;
 S.forEach(x=>{const[a,b]=String(x.at).split('.'),i=st.findIndex(q=>q.id===a),li=+(b||0);
  if(i<0||!st[i].lines[li]){ok3=false;console.log(`סעיף ${x.l} (${nm}): מקום חסר`,x.at);return}
  const pos=i*1000+li;if(pos<=prev||ln(x.l)!==pl+1){ok3=false;console.log(`סעיף ${x.l} (${nm}): לא לפי הסדר`)}prev=pos;pl=ln(x.l);
  if(x.tb&&x.tb.rows.some(r=>r.length!==x.tb.cols.length)){ok3=false;console.log(`סעיף ${x.l} (${nm}): שורת טבלה באורך שגוי`)}});
 if(String(S[0].at).split('.')[0]!==st[0].id||S[0].l!=='א'){ok3=false;console.log(`סעיפים (${nm}): סעיף א צריך להתחיל בשלב הראשון`)}
 console.log(ok3?`סעיפים (${nm}): תקין (${S.length})`:`סעיפים (${nm}): שגיאות`)});
process.exit(ok&&ok2&&ok3&&!bad?0:1);
