/* 18ae-teacher-content.js: תוכן שהמורה מוסיפה בעצמה (שלב 13.5 בתוכנית עבודה 2). נשמר רק במכשיר: save.tWords (טקסט, שורה = מילה - פירוש) ו-save.tText.
   רשימת מילים: חידון פירושים עם startQZ, ולכן התשובות נרשמות בחזרה המרווחת. טקסט משלה: קוראים, מקשיבים ומקליטים (recBtn).
   נכנסים מהמדריך למורה (18ad). הפורמט של הרשימה: "word - עברית" או "word, עברית", שורה לכל מילה. */
/** מנתח טקסט רשימה לשורות {w, he}. מתעלם משורות לא תקינות. */
function twParse(txt){
  return String(txt||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const m=/^([A-Za-z][A-Za-z' -]*?)\s*[-–:,=]\s*(.+)$/.exec(l); return m?{w:m[1].trim(),he:m[2].trim().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}:null; }).filter(Boolean);
}
/** מסך הרשימה של המורה: תיבת עריכה וחידון. */
function showTeacherWords(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const n=twParse(save.tWords).length;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">רשימת מילים שלי</span><span></span></div>
    <div class="card">${owlSay("כתבי מילה בכל שורה, ואחריה פירוש. למשל: <bdi class='en'>apple - תפוח</bdi>. הרשימה נשמרת רק במכשיר הזה.")}
      <textarea class="en" dir="ltr" rows="10" aria-label="רשימת המילים שלי" data-input="${act((el)=>{ save.tWords=el.value; persist(); })}" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${String(save.tWords||"").replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      <p class="hint">צריך לפחות 4 מילים כדי לעשות חידון. כרגע: ${n}.</p>
      <div class="row"><button class="btn" data-act="${act(()=>{ if(twParse(save.tWords).length<4){ setMsg("צריך לפחות 4 מילים תקינות, כל אחת בשורה: מילה - פירוש","soft"); return; } teacherQuiz(); })}">🎯 חידון מהרשימה</button><button class="btn ghost" data-act="${act(()=>{ const ws=twParse(save.tWords); ws.forEach(x=>{ if(typeof addToBank==="function") addToBank(x.w,x.he); }); setMsg(`${ws.length} מילים נוספו לבנק המילים 📚`,"good"); })}">📚 להוסיף לבנק המילים</button></div>
      <div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
/** חידון מהרשימה של המורה: רואים מילה ובוחרים פירוש. */
function teacherQuiz(){
  const all=twParse(save.tWords), pick=freshPick("teach-words",all,Math.min(10,all.length),x=>x.w);
  const items=pick.map(x=>({show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...pickN(all.map(y=>y.he).filter(h=>h!==x.he),2)],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`}));
  startQZ({title:"🎯 הרשימה שלי",sis:"zichrona",again:"teacherQuiz()",back:"showTeacherWords()",items});
}
/** מסך הטקסט של המורה: תיבת עריכה, והקראה והקלטה. */
function showTeacherText(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=String(save.tText||"");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">טקסט משלי</span><span></span></div>
    <div class="card">${owlSay("הדביקי או כתבי טקסט קצר באנגלית. אחר כך אפשר להקשיב לו ולהקליט את הקריאה. הטקסט נשמר רק במכשיר הזה.")}
      <textarea class="en" dir="ltr" rows="9" aria-label="הטקסט שלי" data-input="${act((el)=>{ save.tText=el.value; persist(); })}" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      <div class="row"><button class="btn alt" data-act="${act(()=>speak(String(save.tText||"").replace(/\n+/g,". ").slice(0,1500),0.8))}">🔊 להקשיב</button>${recBtn(()=>String(save.tText||"").slice(0,400))}</div>
      <p class="hint">ההקלטה מוגבלת לקטע קצר (עד 400 תווים): אפשר להקליט פסקה אחת בכל פעם.</p><div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
