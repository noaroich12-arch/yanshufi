/* 18g-scope-picker.js: בחירת "מאיפה לקחת מילים" למשחקים בגן המשחקים.
   הבחירה נשמרת ב-save.scopePick (מספר העולם של תחנה, או ריק = כל מה שלמדתי). המשחקים עצמם לא השתנו:
   כשבוחרים תחנה, ההפעלה של משחק מקבלת SCOPE_W=מספר, כמו בכפתורי המשחקים שבתוך דף תחנה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const SCOPE_SMALL=40;   // מאגר קטן מזה: מילים יחזרו מהר, ומציעים להרחיב

/** תחנות הצלילים (עולמות 0 עד 8) שאפשר לבחור מהן, עם מספר התחנה כמו במפה. */
function scopeStations(){
  const all=CHAPTERS.filter(c=>c.id);
  return all.map((c,i)=>({c,i})).filter(o=>!o.c.future && o.c.w!==undefined && o.c.w<=8);
}
/** העולם שנבחר, או null אם בחרה "כל מה שלמדתי". */
function scopePick(){ const v=save.scopePick; return (v===undefined||v===null)?null:+v; }
/** כמה מילים יש במאגר של תחנה w (או של כל מה שלמדה, כש-w הוא null). */
function scopeCount(w){ const keep=SCOPE_W; SCOPE_W=w; try{ return learnedWords().size; } finally{ SCOPE_W=keep; } }
/** התחנה שנועה נמצאת בה עכשיו (הראשונה שלא הושלמה), אם היא תחנת צלילים. */
function myStation(){ const c=curChapter(), all=CHAPTERS.filter(x=>x.id); return (c && c.w!==undefined && c.w<=8) ? {c,i:all.indexOf(c)} : null; }
/** שומר את הבחירה ומצייר מחדש את גן המשחקים. v הוא "all" או מספר עולם. */
function setScope(v){ save.scopePick = v==="all" ? null : +v; persist(); showGames(); }

/** כרטיס הבחירה שמוצג בראש גן המשחקים: התחנה שלה, מאיפה המילים, וגודל המאגר. */
function scopeBar(){
  const cur=scopePick(), mine=myStation(), n=scopeCount(cur);
  const opt=(v,label,sel)=>`<option value="${v}" ${sel?"selected":""}>${label}</option>`;
  const options=opt("all",`כל מה שלמדתי (${scopeCount(null)} מילים)`,cur===null)
    + scopeStations().map(o=>opt(o.c.w,`תחנה ${o.i}: ${o.c.t} (${scopeCount(o.c.w)} מילים)${mine&&mine.c===o.c?" · התחנה שלי":""}`,cur===o.c.w)).join("");
  const warn = n<SCOPE_SMALL ? `<p class="hint scope-warn">המאגר הזה קטן, ולכן מילים יחזרו מהר. אפשר לבחור "כל מה שלמדתי", או להתקדם לתחנה הבאה.</p>` : "";
  return `<div class="card scope">
    <h3 style="margin-top:0">🎯 מאיפה לקחת מילים למשחקים?</h3>
    ${mine?`<p>📍 התחנה שלך עכשיו: <b>תחנה ${mine.i}: ${mine.c.t}</b></p>`:""}
    <label for="scopeSel">המשחקים ישתמשו ב:</label>
    <select id="scopeSel" class="inp scope-sel" data-change="${act((el)=>setScope(el.value))}">${options}</select>
    <p class="hint" style="text-align:right">במאגר שבחרת: <b>${n}</b> מילים.</p>${warn}</div>`;
}
/** האם משחק id מתאים לבחירה הנוכחית (תמיד כן כשבחרה "כל מה שלמדתי"). */
function scopeFits(id){ const w=scopePick(); return w===null || gameFits(id,w); }

/* מפעילים את הבחירה: הפעלה של משחק מגן המשחקים מקבלת SCOPE_W, אלא אם המשחק לא מתאים לתחנה (אז נשארים עם כל מה שלמדה) */
{ const baseRun=runCode;
  runCode=function(code){
    let c=String(code); const w=scopePick();
    if(w!==null && !/SCOPE_W\s*=/.test(c)){
      const g=GAMES.find(x=>x.run===c.trim().replace(/;$/,""));
      if(g && g.id!=="bridge" && g.id!=="tuli"){
        if(gameFits(g.id,w)) c="SCOPE_W="+w+";"+c;
        else setTimeout(()=>toast("המשחק הזה לא מתאים לתחנה שבחרת, אז לקחתי מכל מה שלמדת"),400);
      }
    }
    return baseRun(c);
  };
}
