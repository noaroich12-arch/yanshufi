/* 18d-simfile-render.js: ציור כל סוג שאלה במבחן המילים הדומות, ובדיקת התשובה שלו.
   כל פונקציית simRender* מחזירה HTML של השאלה. הניקוד והמעבר לשאלה הבאה נמצאים ב-18e-simfile-quiz.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const SIM_HEAD={hear:"👂 הקשיבי ובחרי איזו מילה שמעת",en2he:"מה הפירוש של המילה?",he2en:"איזו מילה באנגלית זו?",
  fill:"איזו אות (או אותיות) חסרה במילה?",type:"✍️ כתבי את המילה באנגלית",dict:"👂✍️ הקשיבי וכתבי את המילה",
  build:"🧩 בני את המילה מהאותיות",match:"🔗 חברי כל מילה לפירוש שלה"};
const simSayBtn=(text)=>`<div class="row"><button class="btn alt" data-act="${act((t)=>{speak(t,0.6)},text)}">🔊 לשמוע</button></div>`;

/** מצייר שאלה: כותרת, גוף לפי הסוג, ואזור הודעה וכפתור "הבא". */
function simRender(it){
  const body = it.t==="match" ? simRenderMatch(it) : it.t==="build" ? simRenderBuild(it) : (it.t==="type"||it.t==="dict") ? simRenderType(it) : simRenderChoice(it);
  return `<p class="sim-q">${SIM_HEAD[it.t]}</p>${body}<div class="msg" id="msg"></div><div class="row" id="nx"></div>`;
}
/** שאלה עם אפשרויות: שמיעה, תרגום לשני הכיוונים, והשלמת אות. */
function simRenderChoice(it){
  const show=(it.show||"")+((it.t==="hear"||it.t==="en2he")?simSayBtn(it.say):"");
  return `<div style="text-align:center">${show}</div><div class="row">${it.opts.map((o,i)=>
    `<button class="opt ${o.en?"en":""}" data-act="${act((k,el)=>simPick(k,el),i)}">${o.label}</button>`).join("")}</div>`;
}
/** תשובה באחת האפשרויות: נכון ממשיכים, טעות מסבירה מה בחרה. */
function simPick(i,el){
  const it=SIM.it, o=it.opts[i];
  if(!SIM.tried){ SIM.tried=1; simRecord(it,o.ok?1:0,1); }
  if(o.ok){ el.classList.add("right"); document.querySelectorAll("#app .opt").forEach(b=>b.disabled=true); simAfter(it); }
  else { el.classList.add("wrong"); el.disabled=true; bad(); setMsg("לא בדיוק. "+o.info,"soft"); }
}

/** שאלת כתיבה (לפי תרגום או לפי שמיעה). */
function simRenderType(it){
  setTimeout(()=>{ const f=document.getElementById("simIn"); if(f){ f.addEventListener("keydown",e=>{ if(e.key==="Enter") simCheckType(); }); if(it.t==="type") f.focus(); } },60);
  return `<div style="text-align:center">${it.show||""}${it.t==="dict"?simSayBtn(it.say):""}</div>
    <div class="row"><input id="simIn" class="inp en" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="הקלידי את המילה באנגלית">
    <button class="btn" data-act="${act(()=>simCheckType())}">בדיקה ✓</button></div>`;
}
/** המילה שהוקלדה, כשכל אות שלא מתאימה לכתיב הנכון מסומנת באדום. */
function simDiffHTML(typed,target){
  return [...typed].map((c,i)=>c===target[i]?c:`<span class="smiss">${simEsc(c)}</span>`).join("")+(typed.length<target.length?`<span class="smiss">_</span>`:"");
}
/** בודק את מה שהוקלד: נכון ממשיכים, טעות מראה אילו אותיות שונות, ובטעות שנייה מראה את המילה. */
function simCheckType(){
  const it=SIM.it, f=document.getElementById("simIn"); if(!f||!f.value.trim()) return;
  const typed=f.value.trim().toLowerCase().replace(/[^a-z' -]/g,""), target=it.w.en.toLowerCase();
  const ok=typed===target;
  if(!SIM.tried){ SIM.tried=1; simRecord(it,ok?1:0,1); }
  if(ok){ f.disabled=true; simAfter(it); return; }
  bad(); it.fails=(it.fails||0)+1;
  const hint=`הכתיב שלך: <bdi class="en">${simDiffHTML(typed,target)}</bdi>. האותיות באדום לא מתאימות.`;
  if(it.fails>=2){ f.disabled=true; setMsg(`${hint}<br>הכתיב הנכון: <bdi class="en">${simMarkHTML(it.w)}</bdi> = ${simEsc(it.w.he)}`,"soft"); simNextBtn(); speak(it.w.en,0.6); }
  else setMsg(hint+" נסי שוב 🙂","soft");
}

/** שאלת בניית מילה: אריחי אותיות שלוחצים עליהם לפי הסדר. */
function simRenderBuild(it){ it.got=[]; return `<div style="text-align:center">${it.show}</div><div id="simArea">${simBuildArea(it)}</div>`; }
/** החלק שמשתנה בבנייה: המשבצות והאריחים. */
function simBuildArea(it){
  const n=it.w.en.length;
  return `<div class="slots">${Array.from({length:n},(_,k)=>`<span class="slot sim-slot">${it.got[k]?it.got[k].c:""}</span>`).join("")}</div>
    <div class="ltiles">${it.tiles.map(t=>`<button class="ltile" ${it.got.some(g=>g.i===t.i)?"disabled":""} data-act="${act((k)=>simBuildPut(k),t.i)}">${t.c}</button>`).join("")}</div>
    <div class="row"><button class="btn ghost" data-act="${act(()=>{ SIM.it.got.pop(); simBuildRedraw(); })}">⌫ מחיקת האות האחרונה</button></div>`;
}
/** מצייר מחדש את אזור הבנייה. */
function simBuildRedraw(){ const a=document.getElementById("simArea"); if(a) a.innerHTML=simBuildArea(SIM.it); }
/** מוסיפה אות (אריח k). כשהמילה מלאה: בודקים. */
function simBuildPut(k){
  const it=SIM.it; if(it.got.some(g=>g.i===k)) return;
  it.got.push(it.tiles.find(t=>t.i===k)); simBuildRedraw();
  if(it.got.length<it.w.en.length) return;
  const ok=it.got.map(g=>g.c).join("")===it.w.en.toLowerCase();
  if(!SIM.tried){ SIM.tried=1; simRecord(it,ok?1:0,1); }
  if(ok){ document.querySelectorAll("#app .slot").forEach(s=>s.classList.add("good")); document.querySelectorAll("#app .ltile").forEach(b=>b.disabled=true); simAfter(it); }
  else { document.querySelectorAll("#app .slot").forEach(s=>s.classList.add("bad","shake")); bad();
    setMsg("לא בדיוק. נסי שוב, ושימי לב לאותיות שמבדילות בין המילים 🙂","soft");
    setTimeout(()=>{ it.got=[]; simBuildRedraw(); },900); }
}

/** שאלת התאמה: כל מילה בצ'אנק מחוברת לפירוש שלה. */
function simRenderMatch(it){
  it.sel=null; it.done=new Set(); it.errors=0; it.right=shuffle(it.pairs.map((w,i)=>i));
  return `<div class="sim-match"><div class="sim-col">${it.pairs.map((w,i)=>`<button class="opt en" id="ml${i}" data-act="${act((k)=>simMatchLeft(k),i)}">${simMarkHTML(w)}</button>`).join("")}</div>
    <div class="sim-col">${it.right.map(i=>`<button class="opt" id="mr${i}" data-act="${act((k)=>simMatchRight(k),i)}">${simEsc(it.pairs[i].he)}</button>`).join("")}</div></div>`;
}
/** בחירת מילה באנגלית בשאלת ההתאמה. */
function simMatchLeft(i){
  const it=SIM.it; if(it.done.has(i)) return;
  document.querySelectorAll(".sim-col .opt").forEach(b=>b.classList.remove("sel")); it.sel=i;
  document.getElementById("ml"+i).classList.add("sel"); speak(it.pairs[i].en,0.6);
}
/** בחירת פירוש בשאלת ההתאמה: אם מתאים למילה שנבחרה, הזוג ננעל. */
function simMatchRight(j){
  const it=SIM.it; if(it.sel===null||it.done.has(j)) return;
  if(it.sel===j){
    it.done.add(j); ["ml","mr"].forEach(p=>{ const b=document.getElementById(p+j); b.classList.remove("sel"); b.classList.add("right"); b.disabled=true; }); it.sel=null;
    if(it.done.size===it.pairs.length){ simRecord(it,Math.max(0,it.pairs.length-it.errors),it.pairs.length); simAfter(it); }
  } else {
    it.errors++; bad(); const w=it.pairs[it.sel];
    simMissWord(it.ch,w);
    setMsg(`<bdi>${w.en}</bdi> היא לא ${simEsc(it.pairs[j].he)}. נסי שוב 🙂`,"soft");
  }
}
