/* 18ad-teacher-tools.js: צד המורה (שלב 13 בתוכנית עבודה 2). נכנס למדריך למורה (18t) דרך tgExtra():
   הערות הוראה לכל תחנה (13.1), דפים להדפסה (13.2), העתקת קישור לתחנה (13.4), מערכי שיעור (13.7) ומצב הקרנה (13.8).
   הנתונים: js/data/teacher-notes.js. עיצוב ההקרנה: css/projector.css (מחלקה proj על body, נשמרת ב-save.proj).
   דפי ההדפסה משתמשים ב-css/report.css (noprint). הכול נשאר במכשיר, ושום דבר לא נשלח לשרת. */
/** מילים של תחנה: [מילה, פירוש]. תחנה מתקדמת מ-VOCAB, תחנת קריאה מהשלבים שלה. */
function tgStationWords(c){
  const out=[], seen=new Set(), add=(w,he)=>{ const k=String(w).toLowerCase(); if(!seen.has(k)&&/^[A-Za-z' -]+$/.test(w)){ seen.add(k); out.push([w,he||heOf(w)||""]); } };
  if(c.adv){ ((window.VOCAB||{})[c.id]||[]).forEach(x=>add(x[0],x[1])); }
  else chLevels(c).forEach(([L])=>(L.words||[]).forEach(x=>add(x[0],x[1])));
  return out;
}
/** הערות הוראה של תחנה, כקטע מתקפל. */
function tgNoteHTML(c){
  const n=(window.TEACHER_NOTES||{})[c.id]; if(!n) return "";
  return `<details style="margin:6px 0"><summary><b>${c.e} ${c.t}</b></summary><div style="line-height:1.8;margin:6px 12px">
    <p><b>מה אומרים:</b> ${n.say}</p><p><b>איפה טועים:</b> ${n.slip}</p><p><b>מה קשה לדוברי עברית וערבית:</b> ${n.hard}</p>
    <p><b>שאלות לבדיקה:</b></p><ul>${n.check.map(q=>`<li>${q}</li>`).join("")}</ul>
    <div class="row"><button class="btn ghost" data-act="${act((id)=>showPrintList(id,"list"),c.id)}">🖨️ רשימת מילים</button><button class="btn ghost" data-act="${act((id)=>showPrintList(id,"sheet"),c.id)}">📝 דף עבודה</button><button class="btn ghost" data-act="${act((id)=>copyLink(["showStation",id]),c.id)}">📋 קישור לתחנה</button></div></div></details>`;
}
/** מערכי שיעור מוכנים. */
function tgPlansHTML(){
  return (window.TEACHER_PLANS||[]).map(p=>`<details style="margin:6px 0"><summary><b>${p.e} ${p.t}</b> · כ-${p.min} דקות</summary><ol style="line-height:1.8;margin:6px 12px">${p.steps.map(s=>`<li>${s[0]} <span class="hint">(${s[1]} דקות)</span></li>`).join("")}</ol><p style="margin:0 12px"><b>טיפ:</b> ${p.tip}</p></details>`).join("")
    +`<p class="hint" style="text-align:right">הזמנים הם הערכה. התאימו לתלמיד.</p>`;
}
/** הקטעים שנוספים למדריך למורה. */
function tgExtra(){
  const stations=CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag);
  return tgSec("הערות הוראה לכל תחנה",`<p class="hint" style="text-align:right">מה אומרים, איפה טועים, מה קשה לדוברי עברית וערבית, ושאלות לבדיקה. הנוסח טיוטה: כדאי שתמר או נועה יעברו עליו.</p>${stations.map(tgNoteHTML).join("")}`)
    +tgSec("מערכי שיעור מוכנים",tgPlansHTML())
    +tgSec("דפים להדפסה וקישורים",`<p>רשימת מילים או דף עבודה לכל תחנה (בכרטיס של התחנה למעלה), ורשימות לפי נושא מ"מילים מהחיים":</p>
      <div class="row">${(window.LIFE_RAW||[]).map((t,i)=>`<button class="btn ghost" data-act="${act((k)=>showPrintList("life:"+k,"list"),i)}">${t.e} ${t.he}</button>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="${act(()=>copyLink(["showTexts"]))}">📋 קישור לטקסטים</button><button class="btn alt" data-act="${act(()=>copyLink(["showWriteSpeak"]))}">📋 קישור לכתיבה ודיבור</button><button class="btn alt" data-act="${act(()=>copyLink(["showGames"]))}">📋 קישור לגן המשחקים</button></div>
      <div class="msg" id="msg"></div>`)
    +tgSec("מצב הקרנה ותוכן של המורה",`<p>מצב הקרנה: גופן גדול, בלי כוכבים ובלי הסחות, לשיעור על מסך.</p>
      <div class="row"><button class="btn alt" data-act="${act(()=>{toggleProj();showTeacherGuide();})}">${save.proj?"לכבות מצב הקרנה":"📽️ להפעיל מצב הקרנה"}</button></div>
      <p>המורה יכולה להוסיף רשימת מילים וטקסט משלה. הם נשמרים רק במכשיר הזה.</p>
      <div class="row"><button class="btn alt" data-act="showTeacherWords()">➕ רשימת מילים שלי</button><button class="btn alt" data-act="showTeacherText()">📄 טקסט משלי</button></div>`);
}
/** מדליק או מכבה מצב הקרנה. */
function toggleProj(){ save.proj=!save.proj; persist(); document.body.classList.toggle("proj",!!save.proj); }
if(save.proj) document.body.classList.add("proj");
/** מעתיק קישור למסך (route = [שם פונקציה, ארגומנטים]). אם אי אפשר להעתיק, מציג את הקישור. */
function copyLink(route){
  const url=location.origin+location.pathname+navURL(route), done=()=>setMsg("הקישור הועתק. אפשר להדביק אותו בהודעה לתלמיד 📋","good");
  const show=()=>setMsg(`אי אפשר להעתיק אוטומטית. הנה הקישור: <br><input readonly value="${url}" style="width:100%" aria-label="קישור">`,"soft");
  try{ navigator.clipboard.writeText(url).then(done,show); }catch(e){ show(); }
}
/** דף להדפסה. id = מזהה תחנה או "life:מספר". mode: list (מילה ופירוש) או sheet (דף עבודה: כותבים פירוש, ובסוף מפתח). */
function showPrintList(id,mode){
  let title,words;
  if(id.startsWith("life:")){ const t=LIFE_TOPICS[+id.slice(5)]; title=`${t.e} ${t.he}`; words=t.words.map(x=>[x.w,x.he]); }
  else { const c=CHAPTERS.find(x=>x.id===id); title=`${c.e} ${c.t}`; words=tgStationWords(c); }
  const sheet=mode==="sheet", back="showTeacherGuide()";
  const rows=words.map((p,i)=>`<tr><td style="width:2.5em">${i+1}</td><td dir="ltr" class="en" style="text-align:left;font-weight:bold">${p[0]}</td><td>${sheet?"&nbsp;":p[1]}</td></tr>`).join("");
  const key=sheet?`<h3 style="page-break-before:always">מפתח תשובות: ${title}</h3><table class="ptab">${words.map((p,i)=>`<tr><td style="width:2.5em">${i+1}</td><td dir="ltr" class="en" style="text-align:left">${p[0]}</td><td>${p[1]}</td></tr>`).join("")}</table>`:"";
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="${back}">→ למדריך</button><span class="hint">${sheet?"דף עבודה":"רשימת מילים"}</span><span></span></div>
    <div class="card report"><h2>${title}: ${sheet?"דף עבודה. כתבי את הפירוש בעברית":"רשימת מילים"}</h2><p class="hint" style="text-align:right">${words.length} מילים · שם: ______________ · תאריך: ____________</p>
      <table class="ptab"><tr><th>#</th><th>English</th><th>${sheet?"הפירוש שלי":"פירוש"}</th></tr>${rows}</table>${key}</div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button><button class="btn ghost" data-act="${back}">חזרה</button></div>`;
  window.scrollTo(0,0);
}
