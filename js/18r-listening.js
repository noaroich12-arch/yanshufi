/* 18r-listening.js: שלב 7.1. "הבנת הנשמע": שומעים פסקה קצרה באנגלית (בלי לראות אותה), עונים על שאלות בעברית,
   ורק בסוף רואים את הטקסט. הפסקאות: js/data/listening-items.js (window.LISTEN). הציון הטוב ביותר נשמר ב-save.listen[id].
   הקול: קבצי audio/en (tools/make_audio_en.py), ואם אין, קול הדפדפן. כל משפט מוקרא בנפרד. */
let LS = null;
/** הגדרות ההאזנה השמורות: rate = מהירות הדיבור (0.7 לאט, 0.9 רגיל, 1.1 מהיר), once = שמיעה אחת בלבד (מצב מבחן). */
function listenOpt(){ const o=save.listenOpt||(save.listenOpt={rate:0.9,once:false}); return o; }
/** משנה הגדרה של ההאזנה ומציירת את הרשימה מחדש. */
function listenSet(k,v){ listenOpt()[k]=v; persist(); showListening(); }
/** שורת ההגדרות: מהירות, ומצב מבחן (שומעים פעם אחת). */
function listenOptsHTML(){
  const o=listenOpt(), sp=[[0.7,"🐢 לאט"],[0.9,"🙂 רגיל"],[1.1,"🐇 מהיר"]];
  return `<div class="row">${sp.map(([r,n])=>`<button class="btn ${o.rate===r?"":"ghost"}" data-act="listenSet('rate',${r})">${n}</button>`).join("")}</div>
    <div class="row"><button class="btn ${o.once?"":"ghost"}" data-act="listenSet('once',${!o.once})">${o.once?"✓ מצב מבחן: שומעים פעם אחת":"מצב מבחן: שמיעה אחת"}</button></div>`;
}
/** רשימת הפסקאות עם הציון הטוב ביותר של כל אחת. */
function showListening(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const best=save.listen||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">הבנת הנשמע</span><span></span></div>
    <div class="card">${sisSay("tzlila","מקשיבים לפסקה קצרה, <b>בלי לראות אותה</b>, ועונים על שאלות. אפשר לבחור מהירות, ואפשר לתרגל כמו במבחן: שמיעה אחת 🎧")}${listenOptsHTML()}
    <div class="tiles" style="margin-top:14px">${LISTEN.map((p,i)=>`<button class="tile" style="background:#e6f3ff" data-act="startListen(${i})"><span class="e" style="font-size:1.4em;max-width:100%;overflow-wrap:anywhere">${"⭐".repeat(p.lv)}</span><b>פסקה ${i+1}</b><span class="hint">${best[p.id]!=null?`✓ הכי טוב: ${best[p.id]} מתוך ${p.q.length}`:"עוד לא ניסית"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל פסקה מספר idx: מערבב את התשובות בכל שאלה. */
function startListen(idx){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const p=LISTEN[idx];
  LS={idx,p,qi:0,good:0,tried:false,plays:0,tok:0,qs:p.q.map(([q,right,w1,w2])=>{ const o=shuffle([right,w1,w2]); return {q,o,a:o.indexOf(right)}; })};
  drawListen();
}
/** מצייר את השאלה הנוכחית עם כפתורי ההקשבה (בלי הטקסט). */
function drawListen(){
  if(LS.qi>=LS.qs.length){ endListen(); return; }
  const q=LS.qs[LS.qi]; LS.tried=false;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showListening()">→ לרשימת הפסקאות</button><span class="hint">פסקה ${LS.idx+1} · שאלה ${LS.qi+1} מתוך ${LS.qs.length}</span><span></span></div>
    <div class="card">${sisSay("tzlila","מקשיבים, ואז עונים. הטקסט יופיע בסוף 🎧")}
    <div class="row"><button class="btn" id="lsplay" data-act="${act(()=>listenPlay(listenOpt().rate))}">🔊 להקשיב</button><button class="btn alt" id="lsslow" data-act="${act(()=>listenPlay(0.7))}">🐢 לאט</button></div>
    <div class="hint" id="lscount" style="text-align:center">${LS.plays?`הקשבת ${LS.plays} פעמים`:(listenOpt().once?"מצב מבחן: אפשר לשמוע פעם אחת בלבד":"אפשר להתחיל להקשיב")}</div>
    <h3 style="text-align:center">${q.q}</h3>
    <div class="row">${q.o.map((o,i)=>`<button class="opt" data-act="listenPick(this,${i})">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** מקריא את כל הפסקה, משפט אחרי משפט, בקצב rate. הקשה נוספת מתחילה מחדש. */
function listenPlay(rate){
  if(listenOpt().once && LS.plays>=1) return;   // מצב מבחן: שמיעה אחת בלבד לכל הפסקה
  if(window.speechSynthesis) speechSynthesis.cancel();
  const tok=++LS.tok, sents=LS.p.s; LS.plays++;
  if(listenOpt().once) ["lsplay","lsslow"].forEach(id=>{ const b=document.getElementById(id); if(b) b.disabled=true; });
  const c=document.getElementById("lscount"); if(c) c.textContent=`הקשבת ${LS.plays} פעמים`;
  const go=i=>{ if(tok!==LS.tok||i>=sents.length) return; speak(sents[i],rate,()=>setTimeout(()=>go(i+1),450)); };
  go(0);
}
/** תשובה לשאלה: נכון בניסיון ראשון נותן כוכב. */
function listenPick(b,i){
  const q=LS.qs[LS.qi];
  if(i===q.a){ b.classList.add("right"); if(!LS.tried){ LS.good++; earn(1); }
    setMsg(praise(),"good"); document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{LS.qi++;drawListen()})}">${LS.qi+1>=LS.qs.length?"לראות את הטקסט ←":"הבא ←"}</button>`; }
  else { b.classList.add("wrong"); bad(); LS.tried=true; setMsg("לא בדיוק. אפשר להקשיב שוב ולנסות 🎧","soft"); }
}
/** סיום פסקה: שומרים ציון, ומראים את הטקסט באנגלית ובעברית (כל משפט אפשר להשמיע). */
function endListen(){
  if(window.speechSynthesis) speechSynthesis.cancel(); LS.tok++;
  save.listen=save.listen||{}; save.listen[LS.p.id]=Math.max(save.listen[LS.p.id]||0,LS.good); persist();
  const text=`<div class="card" style="text-align:right;background:#fff"><b>הטקסט: ${LS.p.he}</b>${LS.p.s.map(s=>`<div style="margin-top:6px"><button class="tiny" data-act="${act(()=>speak(s,0.85))}">🔊</button> <bdi class="en">${s}</bdi></div>`).join("")}</div>`;
  const nxt=LS.idx+1<LISTEN.length?`<div class="row"><button class="btn" data-act="startListen(${LS.idx+1})">פסקה הבאה ←</button></div>`:"";
  gameEnd("tzlila",`startListen(${LS.idx})`,LS.good,LS.qs.length,text+nxt);
}
