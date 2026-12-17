/* ── זיכרון מקומי משותף לספרייה ולקורא: ערכת צבעים, התקדמות בכל מאמר, ימי לימוד ──
   הכול נשמר רק בדפדפן הזה (localStorage), ועטוף ב־try כדי שהדף יעבוד גם בלעדיו. */
(function(){
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* ערכת צבעים: auto / light / dark */
const applyTheme=t=>{const r=document.documentElement;if(t==='light'||t==='dark')r.setAttribute('data-theme',t);else r.removeAttribute('data-theme')};
applyTheme(get('limudTheme','auto'));
const isDark=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
window.LIMUD={
 theme:{toggle(){const t=isDark()?'light':'dark';set('limudTheme',t);applyTheme(t);return t},isDark},
 /* התקדמות: {id:{i:שלב נוכחי, n:מספר שלבים, p:0..1, t:זמן, title, done:1}} */
 all(){return get('limudProgress',{})},
 one(id){return this.all()[id]||null},
 save(id,o){const a=this.all();const prev=a[id]||{};const n={...prev,t:Date.now()};for(const k in o)if(o[k]!==undefined)n[k]=o[k];if(prev.done||o.p>=.97)n.done=1;a[id]=n;set('limudProgress',a);this.day()},
 /* ימי לימוד, לחישוב הרצף */
 day(){const d=get('limudDays',[]),t=today();if(d[d.length-1]!==t){d.push(t);set('limudDays',d.slice(-400))}},
 days(){return get('limudDays',[])},
 streak(){const s=new Set(this.days());let n=0;const d=new Date();if(!s.has(today()))d.setDate(d.getDate()-1);
  for(;;){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(!s.has(k))break;n++;d.setDate(d.getDate()-1)}return n}
};
})();
