/* ספריית ציור לאיורים החיים (640×420), משותפת לקורא ולספרייה. כל מאמר מגדיר את הסצנות שלו ב־M.scenes: name:(p,H)=>svg */
/* ── ספריית ציור לאיורים החיים (640×420). כל מאמר מגדיר את הסצנות שלו ב־M.scenes: name:(p,H)=>svg ── */
window.H=(()=>{
const C={text:'#f6eedb',dim:'#9aa3d1',gold:'#f6c35b',flame:'#ffa62b',flame2:'#ffe7a3',blue:'#7aa7ff',teal:'#55d6d9',dark:'#3a3f66',stone:'#232a52',ground:'#0c1230',wax:'#efe2bb',fire:'#ff6a1a',violet:'#b39bff'};
const c=v=>Math.max(0,Math.min(1,v)), s=(p,a,b)=>c((p-a)/(b-a)), l=(a,b,t)=>a+(b-a)*t;
const esc=x=>String(x).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const t=(x,y,txt,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||18}" font-weight="${o.w||600}" fill="${o.c||C.text}" opacity="${o.o==null?1:o.o}">${esc(txt)}</text>`;
const flame=(x,y,k=1,d=0,on=1)=>`<g transform="translate(${x} ${y}) scale(${k})" opacity="${on}"><circle r="20" fill="${C.flame}" opacity=".22" class="gl" style="animation-delay:${d}s"/><path class="fl" style="animation-delay:${d}s" d="M0,-22 C9,-10 9,-2 0,6 C-9,-2 -9,-10 0,-22Z" fill="${C.flame}"/><path d="M0,-12 C4,-6 4.5,-1 0,3.5 C-4.5,-1 -4,-6 0,-12Z" fill="${C.flame2}"/></g>`;
const candle=(x,y,h=44,on=1,d=0,k=1)=>`<rect x="${x-6*k}" y="${y}" width="${12*k}" height="${h}" rx="3" fill="${C.wax}"/>${flame(x,y-2,k,d,on)}`;
const sun=(x,y,r=40,o=1)=>`<g opacity="${o}"><circle cx="${x}" cy="${y}" r="${r*2.2}" fill="url(#sg)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc65a"/></g>`;
const glow=(x,y,r,o=1,col=C.gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="${.18*o}"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="${col}" opacity="${.22*o}"/>`;
const door=(x,y,w=120,h=200)=>`<rect x="${x-w/2-12}" y="${y-12}" width="${w+24}" height="${h+12}" rx="6" fill="#2a3266"/><rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="3" fill="#10163a"/><circle cx="${x-w/2+14}" cy="${y+h/2}" r="4" fill="${C.gold}" opacity=".7"/>`;
const mezuzah=(x,y,o=1)=>`<g opacity="${o}"><rect x="${x-5}" y="${y}" width="10" height="44" rx="3" fill="${C.teal}"/><text x="${x}" y="${y+28}" font-size="12" text-anchor="middle" fill="#0d1124" font-weight="800">ש</text></g>`;
const ground=(y=330)=>`<rect x="0" y="${y}" width="640" height="${420-y}" fill="${C.ground}"/><line x1="0" y1="${y}" x2="640" y2="${y}" stroke="${C.gold}" stroke-opacity=".25"/>`;
const arrow=(x1,y1,x2,y2,o=1,col=C.gold,dash='')=>{const a=Math.atan2(y2-y1,x2-x1),h=10;return `<g opacity="${o}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="2.5" ${dash?`stroke-dasharray="${dash}"`:''}/><path d="M${x2},${y2} L${x2-h*Math.cos(a-.45)},${y2-h*Math.sin(a-.45)} L${x2-h*Math.cos(a+.45)},${y2-h*Math.sin(a+.45)}Z" fill="${col}"/></g>`};
const box=(x,y,w,h,title,sub='',on=0,o=1)=>`<g opacity="${o}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${on?'rgba(246,195,91,.16)':'rgba(255,255,255,.05)'}" stroke="${on?C.gold:'rgba(255,255,255,.16)'}"/>${t(x+w/2,y+(sub?h/2-4:h/2+6),title,{s:17,w:700})}${sub?t(x+w/2,y+h/2+18,sub,{s:13,c:C.dim,w:500}):''}</g>`;
const wrap=(inner,id)=>`<svg viewBox="0 0 640 420" style="direction:rtl;font-family:Heebo,Arial,sans-serif" role="img" aria-label="איור"><defs><linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0e17"/><stop offset="1" stop-color="#1c2236"/></linearGradient><radialGradient id="sg"><stop offset="0" stop-color="#ffd77a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient></defs><rect width="640" height="420" fill="url(#bg${id})"/>${inner}</svg>`;
return {C,c,s,l,t,flame,candle,sun,glow,door,mezuzah,ground,arrow,box,wrap,esc};
})();
