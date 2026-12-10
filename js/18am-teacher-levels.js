/* 18am-teacher-levels.js: צד המורה, אוצר מילים לפי רמות (שלב 25.1, 25.4 ו-25.5 בתוכנית עבודה 2).
   דפים להדפסה לפי רמה (רשימה, או דף עבודה עם שלושה סוגי תרגיל ומפתח תשובות), קישורים לרמה ולנושא, והערות הוראה לכל רמה (js/data/level-teaching-notes.js).
   הרשימה של רמה ארוכה, ולכן מדפיסים מקטע של 30 מילים בכל פעם. מילה שהמורה הסתירה (18an) לא מודפסת. הכול נשאר במכשיר. נטען אחרי 18ah-levels.js. */
const PB_SIZE = 30;
/** מילות הרמה i בלי המילים שהמורה הסתירה. */
function pbWords(i){ const hid=save.tHide||{}; return bandWords(i).filter(x=>!hid[x.w.toLowerCase()]); }
/** מחליף אות פנימית אחת בקו תחתון (לתרגיל "השלימי את האות"). מחזיר {shown, letter}. */
function pbBlank(w){
  const idx=[...w].map((c,k)=>k).filter(k=>k>0&&k<w.length-1&&/[a-z]/i.test(w[k])); if(!idx.length) return {shown:w+"_",letter:""};
  const k=idx[(w.length*7)%idx.length]; return {shown:w.slice(0,k)+"_"+w.slice(k+1),letter:w[k]};
}
/** דף להדפסה לרמה i, מקטע k. mode: list (מילה ופירוש) או sheet (דף עבודה עם מפתח). */
function showPrintBand(i,mode,k){
  const b=LEVEL_BANDS[i]; if(!b){ showTeacherGuide(); return; } k=k||0; BACK=`showPrintBand(${i},'${mode}',${k})`;
  const all=pbWords(i), ws=all.slice(k*PB_SIZE,(k+1)*PB_SIZE), pages=Math.ceil(all.length/PB_SIZE), sheet=mode==="sheet", back="showTeacherGuide()";
  const title=`<bdi class="en">${b.cefr}</bdi> · ${b.he}`, head=`<p class="hint" style="text-align:right">מילים ${k*PB_SIZE+1} עד ${k*PB_SIZE+ws.length} מתוך ${all.length} · שם: ______________ · תאריך: ____________</p>`;
  const w=x=>`<td dir="ltr" class="en" style="text-align:left;font-weight:bold">${x.w}</td>`;
  let body, key="";
  if(!sheet) body=`<table class="ptab"><tr><th>#</th><th>English</th><th>פירוש</th></tr>${ws.map((x,n)=>`<tr><td style="width:2.5em">${n+1}</td>${w(x)}<td>${x.he}</td></tr>`).join("")}</table>`;
  else {
    const A=ws.slice(0,10), B=ws.slice(10,20), C=ws.slice(20,30);
    const Cs=C.length===10?C.map((x,n)=>C[(n*7+3)%10]):C.slice().reverse(); // סדר הפירושים בחלק ג, שונה מסדר המילים
    body=`<h3>א. כתבי את הפירוש בעברית</h3><table class="ptab">${A.map((x,n)=>`<tr><td style="width:2.5em">${n+1}</td>${w(x)}<td>&nbsp;</td></tr>`).join("")}</table>
      <h3>ב. השלימי את האות החסרה</h3><table class="ptab">${B.map((x,n)=>`<tr><td style="width:2.5em">${n+11}</td><td dir="ltr" class="en" style="text-align:left;font-weight:bold">${pbBlank(x.w).shown}</td><td>${x.he}</td></tr>`).join("")}</table>
      <h3>ג. התאימי: כתבי ליד כל מילה את האות של הפירוש</h3><table class="ptab">${C.map((x,n)=>`<tr><td style="width:2.5em">${n+21}</td>${w(x)}<td>_____</td></tr>`).join("")}</table>
      <p style="line-height:2">${Cs.map((x,n)=>`<b>${"אבגדהוזחטי"[n]||""}.</b> ${x.he}`).join("<br>")}</p>`;
    key=`<h3 style="page-break-before:always">מפתח תשובות: ${title}</h3><p><b>א.</b> ${A.map((x,n)=>`${n+1}. ${x.w} = ${x.he}`).join(" · ")}</p>
      <p><b>ב.</b> ${B.map((x,n)=>`${n+11}. ${x.w} (${pbBlank(x.w).letter})`).join(" · ")}</p>
      <p><b>ג.</b> ${C.map((x,n)=>`${n+21}. ${x.w} = ${"אבגדהוזחטי"[Cs.findIndex(y=>y===x)]}`).join(" · ")}</p>`;
  }
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="${back}">→ למדריך</button><span class="hint">${sheet?"דף עבודה":"רשימת מילים"} לפי רמה</span><span></span></div>
    <div class="card report"><h2>${title}: ${sheet?"דף עבודה":"רשימת מילים"}</h2>${head}${body}${key}</div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button>${k>0?`<button class="btn ghost" data-act="showPrintBand(${i},'${mode}',${k-1})">← הקטע הקודם</button>`:""}${k+1<pages?`<button class="btn ghost" data-act="showPrintBand(${i},'${mode}',${k+1})">הקטע הבא →</button>`:""}<button class="btn ghost" data-act="${back}">חזרה</button></div>
    <p class="hint noprint" style="text-align:center">קטע ${k+1} מתוך ${pages}</p>`;
  window.scrollTo(0,0);
}
/** מעתיק קישור למסך route ומסמן על הכפתור עצמו שהועתק (בלי הודעה במקום אחר בדף). */
function lvCopy(btn,route){
  const url=location.origin+location.pathname+navURL(route), old=btn.textContent;
  navigator.clipboard.writeText(url).then(()=>{ btn.textContent="✔ הקישור הועתק"; setTimeout(()=>{ btn.textContent=old; },2500); },()=>{ btn.textContent="אי אפשר להעתיק: "+url; });
}
/** הערות הוראה לרמה, כקטע מתקפל. */
function lvNoteHTML(b,i){
  const n=(window.LEVEL_NOTES||{})[b.id]; if(!n) return "";
  return `<details style="margin:6px 0"><summary><b>${b.e} <bdi class="en">${b.cefr}</bdi> · ${b.he}</b></summary><div style="line-height:1.8;margin:6px 12px">
    <p><b>מה מצופה:</b> ${n.expect}</p><p><b>כמה מילים בשבוע:</b> ${n.week}</p><p><b>איך חוזרים:</b> ${n.review}</p><p><b>איפה טועים:</b> ${n.slip}</p>
    <div class="row"><button class="btn ghost" data-act="showPrintBand(${i},'list',0)">🖨️ רשימת מילים</button><button class="btn ghost" data-act="showPrintBand(${i},'sheet',0)">📝 דף עבודה</button><button class="btn ghost" data-act="${act((k,el)=>lvCopy(el,["showLevel",k]),i)}">📋 קישור לרמה</button></div></div></details>`;
}
/** קטע "אוצר מילים לפי רמות" למדריך למורה: הערות, הדפסה, קישורים לרמה ולנושא, ועקיפת פירוש. */
function tgLevelsSection(){
  return tgSec("אוצר מילים לפי רמות",`<p class="hint" style="text-align:right">הרמה היא הערכה לפי התחנה, לא תג רשמי. הנוסח טיוטה: כדאי שתמר או נועה יעברו עליו.</p>${LEVEL_BANDS.map(lvNoteHTML).join("")}
    <p><b>קישור לנושא ממילים מהחיים:</b></p><div class="row">${(window.LIFE_RAW||[]).map((t,i)=>`<button class="btn ghost" data-act="${act((k,el)=>lvCopy(el,["lifeTopic",k]),i)}">📋 ${t.e} ${t.he}</button>`).join("")}</div>
    <div class="row"><button class="btn alt" data-act="showTeacherEdits()">✏️ תיקון פירוש והסתרת מילים</button></div>`);
}
/* מוסיף את הקטע למדריך בלי לשנות את הקוד שלו */
(function(){ const base=tgExtra; tgExtra=function(){ return base()+tgLevelsSection(); }; })();
