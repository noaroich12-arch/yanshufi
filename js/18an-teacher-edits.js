/* 18an-teacher-edits.js: המורה מתקנת פירוש, מוסיפה משמעות ומסתירה מילה (שלב 25.2 ו-25.3 בתוכנית עבודה 2).
   save.tOver = {מילה: פירוש שהמורה כתבה}: גובר על הפירוש של האתר בכרטיסים, בחידונים, בטולי וברשימות הרמה.
   save.tHide = {מילה: 1}: המילה לא תופיע בבחירת שאלות, בכרטיסיות, ברשימות הרמה ובדפי ההדפסה.
   הכול נשמר רק במכשיר הזה. נטען אחרי 18am-teacher-levels.js. סקריפט רגיל (לא מודול). */
const TH_BACKUP = {};   // מילים שהוסתרו מהרשימות בזיכרון, כדי שאפשר יהיה להחזיר אותן בלי לרענן
const lc = w => String(w||"").toLowerCase().trim();
/** מחיל את התיקונים השמורים על הנתונים שבזיכרון (פירוש ברשימות התחנה, ביחידות ובנושאים). */
function applyOverrides(){
  const o=save.tOver||{}, M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  Object.keys(o).forEach(w=>{ M[w]=o[w];
    Object.values(window.VOCAB||{}).forEach(L=>L.forEach(v=>{ if(lc(v[0])===w) v[1]=o[w]; }));
    (window.LEVELS||[]).forEach(L=>(L.words||[]).forEach(x=>{ if(lc(x[0])===w) x[1]=o[w]; }));
    (window.LIFE_TOPICS||[]).forEach(t=>t.words.forEach(x=>{ if(lc(x.w)===w) x.he=o[w]; })); });
  BAND_MEMO=null;
}
/** מוציא מרשימות התחנות המתקדמות את המילים המוסתרות, ומחזיר מילים שכבר אינן מוסתרות. */
function applyHidden(){
  const h=save.tHide||{};
  Object.entries(window.VOCAB||{}).forEach(([st,L])=>{
    (TH_BACKUP[st]||[]).filter(v=>!h[lc(v[0])]).forEach(v=>{ L.push(v); });
    TH_BACKUP[st]=(TH_BACKUP[st]||[]).filter(v=>h[lc(v[0])]);
    for(let i=L.length-1;i>=0;i--) if(h[lc(L[i][0])]){ TH_BACKUP[st].push(L[i]); L.splice(i,1); } });
  BAND_MEMO=null;
}
/** המילה הראשונה של פריט במאגר שאלות (מחרוזת, אובייקט עם w, או מערך). */
function thWordOf(x){ return lc(typeof x==="string"?x:(x&&(x.w||x[0]))||""); }
/* בחירת שאלות לא תבחר מילה מוסתרת (אם נשארות מספיק מילים), והפירוש של המורה גובר */
(function(){
  const pick=freshPick; freshPick=function(key,pool,n,idf){ const h=save.tHide||{}; let p=pool;
    if(Object.keys(h).length&&Array.isArray(pool)){ const f=pool.filter(x=>!h[thWordOf(x)]); if(f.length>=n) p=f; } return pick.call(this,key,p,n,idf); };
  const he=heOf; heOf=function(w){ const o=(save.tOver||{})[lc(w)]; return o||he.apply(this,arguments); };
})();
applyOverrides(); applyHidden();

/** מסך העריכה: חיפוש מילה, תיקון פירוש והסתרה, ורשימת מה שכבר שונה. */
function showTeacherEdits(q){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showTeacherEdits()"; const w=/^[a-z' -]{1,40}$/.test(lc(q))?lc(q):"", o=save.tOver||{}, h=save.tHide||{};
  const found=w?`<div class="card" style="text-align:right"><p><bdi class="en"><b>${w}</b></bdi> · הפירוש עכשיו: <b>${heOf(w)||"אין פירוש"}</b></p>
    <textarea id="tenew" rows="2" aria-label="פירוש חדש" style="width:100%;font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${o[w]||heOf(w)||""}</textarea>
    <p class="hint">אפשר לכתוב כמה משמעויות, למשל: <bdi>שעון. גם: לצפות</bdi></p>
    <div class="row"><button class="btn" data-act="${act((x)=>teSave(x),w)}">💾 לשמור פירוש</button><button class="btn ghost" data-act="${act((x)=>teHide(x),w)}">${h[w]?"↩ להחזיר לתרגול":"🚫 להסתיר מהתרגול"}</button>${o[w]?`<button class="btn ghost" data-act="${act((x)=>teClear(x),w)}">↩ לחזור לפירוש של האתר</button>`:""}</div></div>`:"";
  const changed=Object.keys(o).map(k=>`<li><bdi class="en">${k}</bdi> = ${o[k]} <button class="tiny" data-act="${act((x)=>showTeacherEdits(x),k)}">עריכה</button></li>`).join(""), hidden=Object.keys(h).map(k=>`<li><bdi class="en">${k}</bdi> <button class="tiny" data-act="${act((x)=>teHide(x),k)}">↩ להחזיר</button></li>`).join("");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">תיקון פירוש והסתרת מילים</span><span></span></div>
    <div class="card">${owlSay("כתבי מילה באנגלית כדי לתקן את הפירוש שלה, להוסיף משמעות, או להסתיר אותה מהתרגול. השינויים נשמרים רק במכשיר הזה.")}
      <div class="row"><input id="teq" class="en" dir="ltr" aria-label="מילה באנגלית" value="${w}" style="font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;flex:1 1 140px;min-width:0;max-width:100%;box-sizing:border-box"><button class="btn" data-act="${act(()=>showTeacherEdits(document.getElementById("teq").value))}">🔎 לחפש</button></div><div class="msg" id="msg"></div></div>
    ${found}${changed?`<div class="card"><h3>פירושים ששונו</h3><ul>${changed}</ul></div>`:""}${hidden?`<div class="card"><h3>מילים מוסתרות</h3><ul>${hidden}</ul></div>`:""}`;
  window.scrollTo(0,0);
}
/** שומר פירוש חדש למילה w מהתיבה. */
function teSave(w){ const v=(document.getElementById("tenew")||{}).value||""; if(!v.trim()){ setMsg("כתבי פירוש לפני השמירה","soft"); return; }
  save.tOver=save.tOver||{}; save.tOver[w]=v.trim().slice(0,200).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); persist(); applyOverrides(); showTeacherEdits(w); setMsg("הפירוש נשמר 💾","good"); }
/** מוחק את התיקון של w וחוזר לפירוש של האתר (נטען מחדש בפתיחה הבאה). */
function teClear(w){ if(save.tOver) delete save.tOver[w]; persist(); showTeacherEdits(w); setMsg("התיקון נמחק. הפירוש המקורי יחזור בפתיחה הבאה של האתר.","good"); }
/** מסתיר או מחזיר את המילה w. */
function teHide(w){ save.tHide=save.tHide||{}; if(save.tHide[w]) delete save.tHide[w]; else save.tHide[w]=1; persist(); applyHidden(); showTeacherEdits(w); }
