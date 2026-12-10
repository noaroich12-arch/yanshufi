/* 18g-scope-picker.js: בחירת "מאיפה לקחת מילים" למשחקים בגן המשחקים.
   אפשר לבחור תחנה אחת או כמה תחנות יחד, בלי קשר למה שכבר הושלם במפה. הבחירה נשמרת ב-save.scopeSet
   (מערך של מספרי עולמות; ריק = כל מה שלמדתי; הישן save.scopePick עדיין נקרא אם אין scopeSet).
   תחנה אחת: ההפעלה של משחק מקבלת SCOPE_W=מספר, כמו בכפתורי המשחקים שבתוך דף תחנה.
   כמה תחנות: ההפעלה מקבלת SCOPE_SET=[...] (09-station-games.js). המשחקים עצמם לא השתנו.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const SCOPE_SMALL=40;   // מאגר קטן מזה: מילים יחזרו מהר, ומציעים להרחיב

/** תחנות הצלילים (עולמות 0 עד 8) שאפשר לבחור מהן, עם מספר התחנה כמו במפה. */
function scopeStations(){
  const all=CHAPTERS.filter(c=>c.id);
  return all.map((c,i)=>({c,i})).filter(o=>!o.c.future && o.c.w!==undefined && o.c.w<=8);
}
/** העולמות שנבחרו (מערך). ריק = "כל מה שלמדתי". */
function scopeWorlds(){
  if(Array.isArray(save.scopeSet)) return save.scopeSet;
  const v=save.scopePick; return (v===undefined||v===null)?[]:[+v];
}
/** העולם שנבחר כשבחרה תחנה אחת בלבד, אחרת null. */
function scopePick(){ const s=scopeWorlds(); return s.length===1?s[0]:null; }
/** מערך העולמות כשבחרה כמה תחנות יחד, אחרת null. */
function scopeMulti(){ const s=scopeWorlds(); return s.length>1?s:null; }
/** כמה מילים יש במאגר של w: מספר עולם, מערך של עולמות, או null (כל מה שלמדה). */
function scopeCount(w){
  const kw=SCOPE_W, ks=SCOPE_SET; SCOPE_W=(Array.isArray(w)||w===null)?null:w; SCOPE_SET=Array.isArray(w)?w:null;
  try{ return learnedWords().size; } finally{ SCOPE_W=kw; SCOPE_SET=ks; }
}
/** התחנה שנועה נמצאת בה עכשיו (הראשונה שלא הושלמה), אם היא תחנת צלילים. */
function myStation(){ const c=curChapter(), all=CHAPTERS.filter(x=>x.id); return (c && c.w!==undefined && c.w<=8) ? {c,i:all.indexOf(c)} : null; }
/** שומר את הבחירה (מערך עולמות) ומצייר מחדש את גן המשחקים. */
let SCOPE_OPEN=false;   // רשימת התחנות פתוחה (אחרי שהתחילה לבחור)
function saveScope(list){ save.scopeSet=list.slice().sort((a,b)=>a-b); save.scopePick=null; SCOPE_OPEN=true; persist(); showGames(); }
/** מוסיף את העולם w לבחירה, או מוריד אותו אם כבר נבחר. */
function toggleScope(w){ const s=scopeWorlds().slice(), i=s.indexOf(w); if(i>=0) s.splice(i,1); else s.push(w); saveScope(s); }
/** מנקה את הבחירה: המשחקים לוקחים מכל מה שלמדתי. */
function clearScope(){ saveScope([]); }
/** בוחרת את כל התחנות. */
function allScope(){ saveScope(scopeStations().map(o=>o.c.w)); }

/** כרטיס הבחירה בראש גן המשחקים: לחיצה על תחנה מוסיפה אותה או מורידה אותה, אפשר כמה יחד. */
function scopeBar(){
  const sel=scopeWorlds(), mine=myStation(), n=scopeCount(sel.length?sel:null);
  const chip=o=>{ const on=sel.includes(o.c.w);
    return `<button class="gchip schip ${on?"on":""}" aria-pressed="${on}" data-act="${act(w=>toggleScope(w), o.c.w)}">${on?"✅":"⬜"} <b>תחנה ${o.i}: ${o.c.t}</b><span>${scopeCount(o.c.w)} מילים${mine&&mine.c===o.c?" · התחנה שלי":""}</span></button>`; };
  const warn = n<SCOPE_SMALL ? `<p class="hint scope-warn">המאגר הזה קטן, ולכן מילים יחזרו מהר. אפשר להוסיף עוד תחנות.</p>` : "";
  const summary = sel.length ? `נבחרו ${sel.length} ${sel.length===1?"תחנה":"תחנות"}` : `לא נבחרה תחנה: המשחקים לוקחים מכל מה שלמדת`;
  const names=sel.map(w=>{ const o=scopeStations().find(x=>x.c.w===w); return o?o.i:""; }).filter(x=>x!=="").join(", ");
  const head = sel.length ? `תחנות ${names} (${n} מילים)` : `כל מה שלמדתי (${n} מילים)`;
  // מקופל כברירת מחדל, כדי שהמשחקים יהיו בהישג עין. אחרי שבוחרת תחנה הוא נשאר פתוח, כדי שאפשר יהיה לסמן עוד.
  return `<div class="card scope">
    <details class="moreList scope-more" ${SCOPE_OPEN?"open":""}><summary>🎯 מילים למשחקים: ${head}. לחיצה לבחירת תחנות</summary>
    <p>לוחצות על תחנה כדי לבחור אותה. אפשר לבחור כמה תחנות יחד, גם כאלה שעוד לא הושלמו.</p>
    ${mine?`<p>📍 התחנה שלך עכשיו: <b>תחנה ${mine.i}: ${mine.c.t}</b></p>`:""}
    <div class="gchips scope-chips">${scopeStations().map(chip).join("")}</div>
    <div class="row"><button class="btn ghost" data-act="${act(()=>clearScope())}">↩ כל מה שלמדתי (${scopeCount(null)} מילים)</button><button class="btn ghost" data-act="${act(()=>allScope())}">בחירת כל התחנות</button></div>
    <p class="hint" style="text-align:right">${summary}. במאגר שבחרת: <b>${n}</b> מילים.</p>${warn}</details></div>`;
}
/** האם משחק id מתאים לבחירה הנוכחית (תמיד כן כשבחרה "כל מה שלמדתי"). */
function scopeFits(id){ const s=scopeWorlds(); return s.length===0 || gameFits(id, s.length===1?s[0]:s); }

/* מפעילים את הבחירה: הפעלה של משחק מגן המשחקים מקבלת SCOPE_W (תחנה אחת) או SCOPE_SET (כמה תחנות),
   אלא אם המשחק לא מתאים לבחירה (אז נשארים עם כל מה שלמדה) */
{ const baseRun=runCode;
  runCode=function(code){
    let c=String(code); const s=scopeWorlds();
    if(s.length && !/SCOPE_(W|SET)\s*=/.test(c)){
      const g=GAMES.find(x=>x.run===c.trim().replace(/;$/,""));
      if(g && g.id!=="bridge" && g.id!=="tuli"){
        if(scopeFits(g.id)) c=(s.length===1?"SCOPE_W="+s[0]:"SCOPE_SET=["+s.join(",")+"]")+";"+c;
        else setTimeout(()=>toast("המשחק הזה לא מתאים לבחירה, אז לקחתי מכל מה שלמדת"),400);
      }
    }
    return baseRun(c);
  };
}
