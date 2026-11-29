/* 18f-simfile-screens.js: מסך "מילים דומות מהקובץ": העלאת קובץ וורד, בחירת צ'אנקים, והתחלת מבחן ארוך או קצר.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

XGAMES.push({id:"simfile",e:"📄",name:"מילים דומות מהקובץ",sis:"otiya",run:"showSimFile()",
  d:"מעלים את קובץ הוורד של המילים הדומות, בוחרים צ'אנקים, ומתרגלים את ההבדלים בהרבה דרכים."});
HOW.simfile="1. מעלים את קובץ הוורד של המילים הדומות אך שונות. הוא נשמר בדפדפן, ובפעם הבאה אין צורך להעלות שוב.<br>2. בוחרים איזה צ'אנקים לתרגל: כולם, או רק אלה שמבלבלים אותך.<br>3. מבחן ארוך או קצר, בהרבה סוגי שאלות: שמיעה, תרגום, השלמת אות, כתיבה ובניית מילה.<br>4. האותיות הצהובות הן מה שמבדיל בין המילים.";

let SIM_NOTE="";   // הודעה קצרה שמוצגת בראש המסך (למשל שגיאת קריאה)
const SIM_ERR={ext:"צריך קובץ וורד (docx).",big:"הקובץ גדול מדי. אפשר רק קובץ של מילים דומות.","not-zip":"אי אפשר לפתוח את הקובץ. כדאי לשמור אותו שוב מוורד כ-docx.",
  "no-decompress":"הדפדפן הזה לא יכול לפתוח את הקובץ. כדאי לנסות כרום או אדג׳ עדכניים.","no-document":"הקובץ לא נראה כמו מסמך וורד רגיל.",
  "no-words":"לא מצאתי טבלה של מילים (אנגלית משמאל ועברית מימין)."};

/** קורא את הקובץ שנבחר, שומר אותו, ומציג מחדש את המסך. */
async function simLoadFile(file){
  if(!file) return;
  try{
    if(!/\.docx$/i.test(file.name)) throw new Error("ext");
    if(file.size>8e6) throw new Error("big");
    const p=await simParseDocx(file); simStore(p,file.name);
    const words=p.chunks.reduce((n,c)=>n+c.words.length,0);
    SIM_NOTE=`✓ קראתי ${p.chunks.length} צ'אנקים ו-${words} מילים.`+(p.guessed?" אין בקובץ קווים שמפרידים בין צ'אנקים, ולכן חילקתי לפי דמיון בכתיב. כדאי לעבור על החלוקה.":"");
  }catch(e){ SIM_NOTE="⚠️ "+(SIM_ERR[e.message]||"משהו השתבש בקריאת הקובץ. אפשר לנסות שוב."); }
  showSimFile();
}
/** שורה של צ'אנק אחד במסך הבחירה: תיבת סימון והמילים עם האותיות המבדילות בצהוב. */
function simChunkRow(c){
  const d=simData(), on=!!d.sel[c.id];
  return `<label class="sim-chunk"><input type="checkbox" ${on?"checked":""} data-change="${act((id,el)=>{ simToggle(id,el.checked); simCount(); },c.id)}" aria-label="לתרגל את הצ'אנק ${simEsc(c.words.map(w=>w.en).join(" "))}">
    <span class="sim-words">${c.words.map(w=>`<bdi class="en">${simMarkHTML(w)}</bdi>`).join("")}</span>${d.fresh[c.id]?` <span class="sim-new">חדש</span>`:""}</label>`;
}
/** מעדכן את כפתור המבחן הקצר ואת מספר הצ'אנקים שנבחרו, בלי לצייר מחדש את כל המסך. */
function simCount(){
  const n=simSelected().length, b=document.getElementById("simShort"), t=document.getElementById("simSelN");
  if(t) t.textContent=n; if(b) b.disabled=!n;
}
/** מצייר מחדש את המסך ושומר על מקום הגלילה (אחרי "בחרי הכול" וכד'). */
function simSelectAndDraw(mode){ const y=scrollY; simSelectMode(mode); showSimFile(); window.scrollTo(0,y); }

/** מסך "מילים דומות מהקובץ": העלאה, בחירה והתחלה. */
function showSimFile(){
  BACK="showSimFile()";
  if(window.speechSynthesis) speechSynthesis.cancel();
  const d=simData(), note=SIM_NOTE; SIM_NOTE="";
  const input=`<label class="btn alt sim-up">📄 ${d?"להחליף בקובץ מעודכן":"לבחור קובץ וורד"}<input type="file" accept=".docx" class="sim-file" aria-label="בחירת קובץ וורד של מילים דומות" data-change="${act((el)=>simLoadFile(el.files&&el.files[0]))}"></label>`;
  let h=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">📄 מילים דומות מהקובץ</span><span></span></div>`;
  if(note) h+=`<div class="card sim-note" role="status">${note}</div>`;
  if(!d){
    h+=`<div class="card">${owlSay("<b>מילים דומות מהקובץ שלך</b> 📄 מעלים את הקובץ <b>מילים דומות אך שונות</b> (וורד), ואני בונה ממנו מבחן. הקובץ נקרא רק בדפדפן שלך, ולא נשלח לשום מקום.")}
      <div class="row">${input}</div></div>`;
  } else {
    const us=simUsable(), words=us.reduce((n,c)=>n+c.words.length,0), sel=simSelected().length;
    h+=`<div class="card">${owlSay(`הקובץ השמור: <bdi>${simEsc(d.name)}</bdi>, עודכן ב-${new Date(d.at).toLocaleDateString("he-IL")}. ${us.length} צ'אנקים, ${words} מילים.`)}
      <div class="row">${input}<button class="btn ghost" data-act="${act(()=>{ if(confirm("להסיר את הקובץ השמור מהדפדפן? אפשר להעלות אותו שוב בכל רגע.")){ simForget(); showSimFile(); } })}">להסיר את הקובץ</button></div></div>
    <div class="card"><h2 style="margin-top:0">מה מתרגלים?</h2>
      <div class="row"><button class="btn big" data-act="${act(()=>simStart("long"))}">📚 מבחן ארוך: כל ${us.length} הצ'אנקים<br><span class="hint">כ-${words*SIM_PER_WORD.long+us.length} שאלות. אפשר לעצור באמצע.</span></button></div>
      <div class="row"><button class="btn alt big" id="simShort" ${sel?"":"disabled"} data-act="${act(()=>simStart("short"))}">🎯 מבחן קצר: רק <span id="simSelN">${sel}</span> צ'אנקים שסימנת</button></div>
      <p class="hint" style="text-align:center">המבחן הקצר מתרגל רק את הצ'אנקים שמסומנים למטה.</p></div>
    <div class="card"><h3 style="margin-top:0">הצ'אנקים שלי</h3>
      <div class="row"><button class="btn ghost" data-act="${act(()=>simSelectAndDraw("all"))}">סימון הכול</button><button class="btn ghost" data-act="${act(()=>simSelectAndDraw("none"))}">ניקוי הסימון</button>${Object.keys(d.fresh).length?`<button class="btn ghost" data-act="${act(()=>simSelectAndDraw("fresh"))}">רק החדשים</button>`:""}</div>
      <div class="sim-list">${us.map(simChunkRow).join("")}</div></div>`;
  }
  $app.innerHTML=h; window.scrollTo(0,0);
}
