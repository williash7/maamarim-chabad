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
console.log(bad?`hl: ${bad} שגיאות`:'hl: תקין');process.exit(ok&&!bad?0:1);
