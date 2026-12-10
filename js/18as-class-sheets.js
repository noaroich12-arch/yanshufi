/* 18as-class-sheets.js: כלי מורה, חלק א (שלב 18 בתוכנית עבודה 2): טבלת כיתה מכמה קבצי התקדמות (נשארת בזיכרון הדף בלבד), כרטיס יציאה עם מפתח,
   לוח תוצאות לשתי קבוצות להקרנה, בינגו וכרטיסיות להדפסה, ודף להורים בעברית פשוטה. הכניסה מהמדריך למורה (קטע שנוסף ב-18at). הכול נשאר במכשיר. */
/** מנקה טקסט להצגה ב-HTML. */
const tEsc = s => String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
let CLASS_ROWS = [];
/** שורת מסך אחורה למדריך. */
const tgNav = t => `<div class="nav noprint"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">${t}</span><span></span></div>`;
/** תחנות עם מילים (בלי "אותיות"). */
const wordStations = () => CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag&&tgStationWords(c).length>=8);
/** שורת בחירת תחנה, כל כפתור מפעיל fn(id). */
const stPicker = fn => `<div class="row">${wordStations().map(c=>`<button class="btn ghost" data-act="${act((id)=>fn(id),c.id)}">${c.e} ${c.t}</button>`).join("")}</div>`;

/** מסך טבלת כיתה: בוחרים כמה קבצי התקדמות ורואים שורה לכל תלמידה. */
function showClass(){
  BACK="showClass()";
  $app.innerHTML=`${tgNav("טבלת כיתה")}<div class="card">${owlSay("כל תלמידה שומרת קובץ התקדמות ושולחת אותו אלייך. כאן בוחרים את כולם יחד ורואים טבלה אחת. הקבצים לא נשמרים כאן, והם נעלמים כשסוגרים את הדף.")}
    <p><label class="btn alt" style="display:inline-block;cursor:pointer">📂 לבחור כמה קבצים<input type="file" multiple accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px" data-change="${act((el)=>classRead(el))}"></label></p>
    <div id="clsbox" aria-live="polite">${classTable()}</div></div>`;
}
/** קורא את כל הקבצים שנבחרו ומעדכן את הטבלה. */
function classRead(input){
  const files=[...(input.files||[])].slice(0,40); CLASS_ROWS=[]; let left=files.length; if(!left) return;
  files.forEach(f=>{ const r=new FileReader(); r.onload=()=>{
    try{ const d=cleanImport(JSON.parse(String(r.result)),0); if(d&&d.__pf===PF_MARK){ const L=d.leit||{}, ws=Object.keys(L).filter(w=>!/:/.test(w));
      CLASS_ROWS.push({n:f.name.replace(/\.json$/i,"").replace(/ההתקדמות של ינשופי/,"").trim()||"ללא שם",stars:d.total||0,days:(d.days||[]).length,seen:ws.length,strong:ws.filter(w=>(L[w].box||0)>=3).length,last:(d.days||[]).slice(-1)[0]||"—"}); } }catch(e){}
    if(--left===0){ const b=document.getElementById("clsbox"); if(b) b.innerHTML=classTable(); } }; r.readAsText(f); });
}
/** טבלת הכיתה מהשורות שבזיכרון. */
function classTable(){
  if(!CLASS_ROWS.length) return `<p class="hint">עוד לא נבחרו קבצים.</p>`;
  const rows=CLASS_ROWS.map(r=>`<tr><td>${tEsc(r.n)}</td><td>${r.stars}</td><td>${r.days}</td><td>${r.seen}</td><td>${r.strong}</td><td>${tEsc(r.last)}</td></tr>`).join("");
  return `<div style="overflow-x:auto"><table class="ptab"><tr><th>שם הקובץ</th><th>כוכבים</th><th>ימי למידה</th><th>מילים בתרגול</th><th>מילים חזקות</th><th>יום אחרון</th></tr>${rows}</table></div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}

/** כרטיס יציאה: 5 מילים מהתחנה ושורה למשפט, עם מפתח תשובות בעמוד נפרד. */
function showExitTicket(id){
  const c=CHAPTERS.find(x=>x.id===id), w=shuffle(tgStationWords(c)).slice(0,5); BACK="showTeacherGuide()";
  $app.innerHTML=`${tgNav("כרטיס יציאה")}<div class="card report"><h2>${c.e} כרטיס יציאה: ${c.t}</h2><p class="hint" style="text-align:right">שם: ______________ · תאריך: ____________</p>
    <p><b>1. כתבי את הפירוש בעברית:</b></p><table class="ptab">${w.map((p,i)=>`<tr><td style="width:2.5em">${i+1}</td><td dir="ltr" class="en" style="text-align:left;font-weight:bold">${tEsc(p[0])}</td><td>&nbsp;</td></tr>`).join("")}</table>
    <p><b>2. כתבי משפט באנגלית עם אחת המילים:</b></p><p>______________________________________________</p><p>______________________________________________</p>
    <h3 style="page-break-before:always">מפתח תשובות</h3><table class="ptab">${w.map((p,i)=>`<tr><td style="width:2.5em">${i+1}</td><td dir="ltr" class="en" style="text-align:left">${tEsc(p[0])}</td><td>${tEsc(p[1])}</td></tr>`).join("")}</table></div>
    <div class="row noprint"><button class="btn" data-act="${act((x)=>showExitTicket(x),id)}">🎲 מילים אחרות</button><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}
/** מסך בחירת תחנה לכלי הדפסה: kind = ticket, bingo או flash. */
function showToolPick(kind){
  const T={ticket:["כרטיס יציאה",showExitTicket],bingo:["בינגו להדפסה",showPrintBingo],flash:["כרטיסיות להדפסה",showPrintFlash]}[kind]; BACK="showTeacherGuide()";
  $app.innerHTML=`${tgNav(T[0])}<div class="card">${owlSay("בוחרים תחנה, ומקבלים דף מוכן להדפסה.")}${stPicker(T[1])}</div>`;
}
/** בינגו להדפסה: 6 כרטיסים של 3×3 מילים באנגלית. המורה אומרת את הפירוש בעברית. */
function showPrintBingo(id){
  const c=CHAPTERS.find(x=>x.id===id), W=tgStationWords(c).map(p=>p[0]), cards=[]; BACK="showTeacherGuide()";
  for(let k=0;k<6;k++){ const s=shuffle(W).slice(0,9); cards.push(`<table class="ptab" style="display:inline-table;margin:8px;width:46%;table-layout:fixed">${[0,3,6].map(r=>`<tr>${s.slice(r,r+3).map(x=>`<td dir="ltr" class="en" style="text-align:center;height:56px;font-weight:bold">${tEsc(x)}</td>`).join("")}</tr>`).join("")}</table>`); }
  $app.innerHTML=`${tgNav("בינגו")}<div class="card report"><h2>${c.e} בינגו: ${c.t}</h2><p class="hint" style="text-align:right">המורה אומרת פירוש בעברית, והתלמידה מסמנת את המילה באנגלית.</p>${cards.join("")}
    <h3 style="page-break-before:always">פירושים להקראה</h3><table class="ptab">${tgStationWords(c).map(p=>`<tr><td dir="ltr" class="en" style="text-align:left">${tEsc(p[0])}</td><td>${tEsc(p[1])}</td></tr>`).join("")}</table></div>
    <div class="row noprint"><button class="btn" data-act="${act((x)=>showPrintBingo(x),id)}">🎲 כרטיסים אחרים</button><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}
/** כרטיסיות להדפסה: אנגלית מצד אחד ועברית מהצד השני, בטבלה לגזירה. */
function showPrintFlash(id){
  const c=CHAPTERS.find(x=>x.id===id), W=tgStationWords(c); BACK="showTeacherGuide()";
  const cell=(a,b)=>`<td style="border:2px dashed #888;height:64px;padding:6px;text-align:center"><b dir="ltr" class="en">${tEsc(a)}</b><br><span>${tEsc(b)}</span></td>`, rows=[];
  for(let i=0;i<W.length;i+=3) rows.push(`<tr>${[0,1,2].map(k=>W[i+k]?cell(W[i+k][0],W[i+k][1]):"<td></td>").join("")}</tr>`);
  $app.innerHTML=`${tgNav("כרטיסיות")}<div class="card report"><h2>${c.e} כרטיסיות: ${c.t}</h2><p class="hint" style="text-align:right">גוזרים לאורך הקו המקווקו. מקפלים: אנגלית מצד אחד, פירוש מהצד השני.</p><table style="width:100%;border-collapse:collapse;table-layout:fixed">${rows.join("")}</table></div>
    <div class="row noprint"><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}
/** לוח תוצאות לשתי קבוצות: מספרים גדולים וכפתורי פלוס ומינוס. לא נשמר. */
let SCORE=[0,0];
function showScoreboard(){
  BACK="showScoreboard()"; const team=(i,n,col)=>`<div class="card" style="text-align:center;background:${col}"><h2>${n}</h2><div style="font-size:4.5em;font-weight:bold" aria-live="polite">${SCORE[i]}</div>
    <div class="row" style="justify-content:center"><button class="btn" style="font-size:1.6em" aria-label="פלוס ל${n}" data-act="${act((k)=>{SCORE[k]++;showScoreboard();},i)}">+1</button><button class="btn ghost" style="font-size:1.6em" aria-label="מינוס ל${n}" data-act="${act((k)=>{SCORE[k]=Math.max(0,SCORE[k]-1);showScoreboard();},i)}">−1</button></div></div>`;
  $app.innerHTML=`${tgNav("לוח תוצאות")}${team(0,"קבוצה א","#e6f3ff")}${team(1,"קבוצה ב","#fff4e2")}<div class="row"><button class="btn alt" data-act="${act(()=>{SCORE=[0,0];showScoreboard();})}">↺ לאפס</button></div>`;
}
/** דף להורים בעברית פשוטה, להדפסה. */
function showParentSheet(){
  BACK="showParentSheet()";
  $app.innerHTML=`${tgNav("דף להורים")}<div class="card report" style="line-height:2"><h2>🦉 המסע של ינשופי: מידע להורים</h2>
    <p><b>מה זה?</b> משחק ללימוד קריאה ואנגלית. הילדה או הילד קוראים, שומעים ומתרגלים מילים בקצב שלהם.</p>
    <p><b>כמה זמן?</b> 10 עד 15 דקות ביום מספיקות. עדיף כל יום קצת מאשר פעם אחת הרבה.</p>
    <p><b>איך מתחילים?</b> פותחים את האתר ובוחרים תחנה. אפשר לעשות מבחן קצר שמציע מאיפה להתחיל.</p>
    <p><b>מה לעשות בבית?</b> לשבת לידה לכמה דקות, לבקש שתקרא לך משפט, ולהגיד "יפה" גם כשיש טעות. טעות היא חלק מהלמידה.</p>
    <p><b>ומה עם המידע?</b> ההתקדמות נשמרת רק בטלפון או במחשב עצמו. אין הרשמה ואין שליחה של מידע לשרת. הקלטות נשארות במכשיר.</p>
    <p><b>אם משהו קשה:</b> אפשר לבחור מצב רגוע, להגדיל את הכתב או לשנות רקע דרך "נוחות והרגשה".</p>
    <p class="hint">שאלות? אפשר לפנות למורה.</p></div><div class="row noprint"><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}
