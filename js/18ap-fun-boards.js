/* 18ap-fun-boards.js: ינשופי מנחש, תפזורת ובינגו שמיעה (שלב 15.3 בתוכנית עבודה 2). המילים נבנות אוטומטית מרשימת הרמה הראשונה (bandWords(0)) בלי מילים שהמורה הסתירה.
   ינשופי מנחש: בונים קן, בלי תלייה ובלי הפסד. תפזורת: לוחצים אותיות ברצף ובודקים. בינגו: שומעים מילה ומסמנים. בסוף מקבלים כוכבים. נטען אחרי 18ao. */
/** מילים פשוטות (4 עד 7 אותיות, אותיות קטנות בלבד) עם פירוש. */
function boardWords(minL,maxL){ return pbWords(0).filter(x=>new RegExp("^[a-z]{"+minL+","+maxL+"}$").test(x.w)); }
let HM=null;
/** ינשופי מנחש: מילה מוסתרת, מנחשים אות אחרי אות. כל טעות מוסיפה זרד לקן (עד 7), ובסוף המילה נחשפת בנחת. */
function startHangman(){
  const x=freshPick("fun-hang",boardWords(4,7),1,y=>y.w)[0]; if(!x){ showFun(); return; }
  HM={w:x.w,he:x.he,got:new Set(),miss:0}; drawHangman();
}
/** מצייר את מסך הניחוש. */
function drawHangman(){
  const done=[...HM.w].every(c=>HM.got.has(c)), lost=HM.miss>=7; BACK="startHangman()";
  const nest="🪹"+"🌿".repeat(HM.miss), letters="abcdefghijklmnopqrstuvwxyz".split("");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">ינשופי מנחש</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay("מנחשים אות אחרי אות. כל טעות מוסיפה זרד לקן שלי, ובסוף יש לי קן חמוד. אין תלייה 🪹")}
    <p style="font-size:2em">${nest}</p><p class="bigword en" style="letter-spacing:.3em;direction:ltr">${[...HM.w].map(c=>HM.got.has(c)||lost?c:"_").join(" ")}</p><p>רמז: ${HM.he}</p>
    ${done||lost?`<p>${done?"יפה! המילה היא":"המילה היא"} <b class="en">${HM.w}</b> <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((w)=>speak(w,0.7),HM.w)}">🔊</button></p><div class="row"><button class="btn" data-act="startHangman()">עוד מילה</button></div>`
    :`<div class="row" style="direction:ltr">${letters.map(c=>`<button class="opt en" style="min-width:44px;min-height:44px" ${HM.got.has(c)?"disabled":""} data-act="${act((l)=>hmPick(l),c)}">${c}</button>`).join("")}</div>`}</div>`;
  if(done) earn(2,true);
}
/** מחיל ניחוש אות. */
function hmPick(c){ HM.got.add(c); if(!HM.w.includes(c)) HM.miss++; drawHangman(); }

let WS=null;
/** תפזורת: טבלה 8 על 8 עם 5 מילים (ימין, למטה או באלכסון). בוחרים אותיות לפי הסדר, ולוחצים "בדיקה". */
function startWordSearch(){
  const N=8, words=freshPick("fun-ws",boardWords(3,6),5,y=>y.w), g=Array.from({length:N},()=>Array(N).fill("")), dirs=[[0,1],[1,0],[1,1]], placed=[];
  words.forEach(x=>{ for(let t=0;t<80;t++){ const d=dirs[Math.floor(Math.random()*3)], r=Math.floor(Math.random()*N), c=Math.floor(Math.random()*N), er=r+d[0]*(x.w.length-1), ec=c+d[1]*(x.w.length-1);
    if(er>=N||ec>=N) continue; if([...x.w].some((ch,k)=>g[r+d[0]*k][c+d[1]*k]&&g[r+d[0]*k][c+d[1]*k]!==ch)) continue;
    [...x.w].forEach((ch,k)=>{ g[r+d[0]*k][c+d[1]*k]=ch; }); placed.push(x); return; } });
  g.forEach(row=>row.forEach((v,c)=>{ if(!v) row[c]="abcdefghilmnoprstu"[Math.floor(Math.random()*18)]; }));
  WS={g,words:placed,sel:[],found:new Set()}; drawWordSearch();
}
/** מצייר את התפזורת. */
function drawWordSearch(){
  const cur=WS.sel.map(([r,c])=>WS.g[r][c]).join(""), all=WS.found.size===WS.words.length; BACK="startWordSearch()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">תפזורת</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay("מוצאים את המילים בטבלה. לוחצים על האותיות לפי הסדר, ואז על 'בדיקה'. המילים הולכות ימינה, למטה או באלכסון למטה.")}
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;direction:ltr;max-width:360px;margin:8px auto">${WS.g.map((row,r)=>row.map((ch,c)=>{ const s=WS.sel.some(p=>p[0]===r&&p[1]===c), f=WS.found.has("x"+r+"_"+c);
      return `<button class="opt en" style="min-width:0;min-height:40px;padding:0;${f?"background:#c8f0c8;":s?"background:#ffe28a;":""}" data-act="${act((a,b)=>wsTap(a,b),r,c)}">${ch}</button>`; }).join("")).join("")}</div>
    <p class="en" style="direction:ltr;font-size:1.3em">${cur||"&nbsp;"}</p>
    <div class="row"><button class="btn" data-act="wsCheck()">בדיקה</button><button class="btn ghost" data-act="wsClear()">ניקוי</button></div><div class="msg" id="msg"></div>
    <p>מילים: ${WS.words.map(x=>`<span class="en" style="${WS.found.has(x.w)?"text-decoration:line-through":""}">${x.he}</span>`).join(" · ")}</p>${all?`<p><b>סיימת! +4 ⭐</b></p><div class="row"><button class="btn" data-act="startWordSearch()">תפזורת חדשה</button></div>`:""}</div>`;
}
/** מוסיף אות לבחירה (או מוריד אותה אם נבחרה). */
function wsTap(r,c){ const i=WS.sel.findIndex(p=>p[0]===r&&p[1]===c); if(i>=0) WS.sel.splice(i,1); else WS.sel.push([r,c]); drawWordSearch(); }
/** מנקה את הבחירה. */
function wsClear(){ WS.sel=[]; drawWordSearch(); }
/** בודק אם הבחירה היא מילה מהרשימה. מסמן ירוק ומשמיע. */
function wsCheck(){
  const cur=WS.sel.map(([r,c])=>WS.g[r][c]).join(""), x=WS.words.find(y=>y.w===cur&&!WS.found.has(y.w));
  if(x){ WS.found.add(x.w); WS.sel.forEach(([r,c])=>WS.found.add("x"+r+"_"+c)); WS.sel=[]; speak(x.w,0.7); earn(1,true); if([...WS.found].filter(k=>!k.startsWith("x")).length===WS.words.length) earn(4,true); drawWordSearch(); setMsg(`נמצאה: ${x.w} = ${x.he} 🌟`,"good"); }
  else { WS.sel=[]; drawWordSearch(); setMsg("לא מילה מהרשימה. מנסים שוב 🙂","soft"); }
}
let BG=null;
/** בינגו שמיעה: כרטיס 3 על 3, שומעים מילה ומסמנים אותה. שורה, עמודה או אלכסון = בינגו. */
function startBingo(){
  const pool=freshPick("fun-bingo",boardWords(3,6),12,y=>y.w); if(pool.length<9){ showFun(); return; }
  BG={card:pool.slice(0,9),calls:shuffle(pool.slice(0,9).concat(pool.slice(9))),i:-1,mark:new Set(),won:false}; bingoNext();
}
/** מקריא את המילה הבאה. */
function bingoNext(){ BG.i++; if(BG.i>=BG.calls.length){ BG.i=BG.calls.length-1; } drawBingo(); speak(BG.calls[BG.i].w,0.7); }
/** מצייר את הכרטיס. */
function drawBingo(){
  BG.won=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(l=>l.every(k=>BG.mark.has(k))); BACK="startBingo()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">בינגו שמיעה</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay("שומעים מילה. אם היא בכרטיס, לוחצים עליה. שורה, עמודה או אלכסון שלמים הם בינגו!")}
    <div class="row"><button class="btn alt" data-act="${act(()=>speak(BG.calls[BG.i].w,0.7))}">🔊 עוד פעם</button><button class="btn ghost" data-act="bingoNext()">מילה הבאה ←</button></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr;max-width:360px;margin:8px auto">${BG.card.map((x,k)=>`<button class="opt en" style="min-height:64px;${BG.mark.has(k)?"background:#c8f0c8;":""}" data-act="${act((j)=>bingoTap(j),k)}">${x.w}</button>`).join("")}</div><div class="msg" id="msg"></div>
    ${BG.won?`<p style="font-size:1.4em"><b>🎉 בינגו! +5 ⭐</b></p><div class="row"><button class="btn" data-act="startBingo()">משחק חדש</button></div>`:""}</div>`;
}
/** סימון תא: נכון רק אם זו המילה שנשמעה. */
function bingoTap(k){
  const said=BG.calls[BG.i].w, x=BG.card[k];
  if(x.w===said){ BG.mark.add(k); const was=BG.won; drawBingo(); if(BG.won&&!was) earn(5,true); else earn(1,true); setMsg(`${x.w} = ${x.he} 🌟`,"good"); }
  else setMsg("לא המילה שנשמעה. אפשר ללחוץ על 'עוד פעם' 🙂","soft");
}
