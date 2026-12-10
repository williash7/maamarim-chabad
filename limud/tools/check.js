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
process.exit(ok&&ok2&&!bad?0:1);
