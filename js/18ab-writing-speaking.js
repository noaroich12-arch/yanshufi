/* 18ab-writing-speaking.js: מסך "כתיבה ודיבור" (שלב 11 בתוכנית עבודה 2) וכתיבה מודרכת (11.3 ו-11.5).
   המסך מחבר: הכתבה ו"איך אומרים?" (18aa), כתיבה מודרכת ולבגרות (כאן), דיבור (18ac).
   כתיבה מודרכת: נותנים מצב, היא כותבת בתיבה, מסמנת רשימת בדיקה, ורואה תשובה לדוגמה. אין ציון אוטומטי ואין בדיקה של האתר: זה אימון.
   הטיוטה והסימונים נשמרים רק במכשיר: save.write[מזהה] = {t: טקסט, c: [סימונים], done}.
   הנתונים: js/data/writing-speaking.js (WRITE_GUIDE, WRITE_TASKS, SPEAK_TASKS). */
/** מסך הפינה: חמישה אריחים. */
function showWriteSpeak(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  const w=save.write||{}, done=Object.values(w).filter(x=>x.done).length, sp=Object.keys(save.speak||{}).length;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">כתיבה ודיבור</span><span></span></div>
    <div class="card">${owlSay("כאן כותבים ומדברים בקצב שלך. אין ציון ואין טעות, יש ניסיונות. האתר לא בודק כתיבה: הוא נותן רשימת בדיקה ותשובה לדוגמה 🌟")}
    <div class="tiles" style="margin-top:14px">
      <button class="tile" style="background:#fff4e2" data-act="startTyped('dict')"><span class="e">👂</span><b>הכתבה</b><span class="hint">שומעים וכותבים, מילים ומשפטים</span></button>
      <button class="tile" style="background:#fff4e2" data-act="startTyped('say')"><span class="e">🗣️</span><b>איך אומרים?</b><span class="hint">רואים עברית וכותבים באנגלית</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showWriting('basic')"><span class="e">✍️</span><b>כתיבה קצרה</b><span class="hint">טופס, הודעה, מייל${done?` · ${done} נכתבו`:""}</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showWriting('bagrut')"><span class="e">🎓</span><b>כתיבה לבגרות</b><span class="hint">מכתב, מאמר דעה, סיכום</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showSpeaking()"><span class="e">🎤</span><b>דיבור</b><span class="hint">קוראים, עונים ומקליטים${sp?` · ${sp} נוסו`:""}</span></button>
    </div></div>`;
  window.scrollTo(0,0);
}
/** רשימת משימות כתיבה לפי רמה: "basic" או "bagrut". */
function showWriting(lv){
  if(window.speechSynthesis) speechSynthesis.cancel(); lv=lv==="bagrut"?"bagrut":"basic"; const w=save.write||{};
  const L=WRITE_TASKS.filter(t=>t.lv===lv);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWriteSpeak()">→ כתיבה ודיבור</button><span class="hint">${lv==="bagrut"?"כתיבה לבגרות":"כתיבה קצרה"}</span><span></span></div>
    <div class="card">${owlSay(lv==="bagrut"?"בבגרות כותבים מכתב, מאמר דעה וסיכום. לכל סוג יש מבנה, משפטי פתיחה ומילות קישור, וכל דוגמה כאן נכתבה במיוחד בשבילך 🌟":"כתיבה קצרה ליומיום: למלא טופס, לענות להודעה ולכתוב מייל. כל משימה עם רשימת בדיקה ותשובה לדוגמה 🌟")}
    <div class="tiles" style="margin-top:14px">${L.map(t=>`<button class="tile" style="background:#fff4e2" data-act="writeTask('${t.id}')"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${(w[t.id]&&w[t.id].done)?"✓ סיימתי":(w[t.id]&&w[t.id].t)?"יש טיוטה":"עוד לא התחלתי"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס "איך כותבים": מבנה, משפטי פתיחה ומילות קישור. */
function writeGuideHTML(g){
  return `<div class="card" style="text-align:right;background:#f4f0fa"><b>איך בונים: ${g.he}</b>
    <ol style="margin:6px 0">${g.structure.map(s=>`<li>${s}</li>`).join("")}</ol>
    <div><b>משפטי פתיחה:</b> ${g.openers.map(o=>`<button class="tiny" data-act="${act((p0)=>speak(p0,0.8),o)}">🔊</button> <bdi class="en">${o}</bdi>`).join(" &nbsp; ")}</div>
    <div style="margin-top:6px"><b>מילות קישור:</b> ${g.connectors.map(c=>`<bdi class="en">${c}</bdi>`).join(" · ")}</div></div>`;
}
/** דף משימה: מצב, הסבר, תיבת כתיבה, רשימת בדיקה, תשובה לדוגמה. */
function writeTask(id){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=WRITE_TASKS.find(x=>x.id===id); if(!t){ showWriteSpeak(); return; }
  save.write=save.write||{}; const d=save.write[id]=save.write[id]||{t:"",c:[]}; BACK=`writeTask('${id}')`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWriting('${t.lv}')">→ לכל המשימות</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card"><h3>המצב</h3><div class="en" dir="ltr" style="text-align:left;white-space:pre-wrap;font-size:1.15em;line-height:1.7">${t.situation}</div>
      <div class="row"><button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),t.situation.replace(/\n/g,". "))}">🔊 להקשיב</button></div>
      <h3>המשימה</h3><p>${t.ask}</p>${writeGuideHTML(WRITE_GUIDE[t.guide])}
      <h3>הכתיבה שלי</h3>
      <textarea id="wtxt" class="en" lang="en" dir="ltr" rows="9" spellcheck="true" aria-label="הכתיבה שלי" data-input="${act((el)=>{ d.t=el.value; persist(); })}" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${d.t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      <p class="hint">מה שכתבת נשמר רק במכשיר הזה.</p>
      <h3>רשימת בדיקה</h3>${t.check.map((c,i)=>`<label style="display:block;margin:6px 0;font-size:1.05em"><input type="checkbox" ${d.c[i]?"checked":""} data-change="${act((k,el)=>{ d.c[k]=el.checked; persist(); },i)}"> ${c}</label>`).join("")}
      <div class="row"><button class="btn" data-act="${act(()=>writeShowSample(t))}">👀 לראות תשובה לדוגמה</button><button class="btn alt" data-act="${act(()=>{ d.done=true; persist(); earn(2); showWriting(t.lv); })}">✔ סיימתי</button></div>
      <div id="wsample"></div></div>`;
  window.scrollTo(0,0);
}
/** מציג את התשובה לדוגמה, עם הסבר שזו רק אפשרות אחת. */
function writeShowSample(t){
  document.getElementById("wsample").innerHTML=`<div class="card" style="background:#e9f7ec;text-align:left"><p style="text-align:right"><b>תשובה לדוגמה.</b> זו אפשרות אחת מתוך הרבה. אפשר להשוות לרשימת הבדיקה, ולא צריך לכתוב אותו דבר 🙂</p>
    <div class="en" dir="ltr" style="white-space:pre-wrap;font-size:1.15em;line-height:1.7">${t.sample}</div>
    <div class="row"><button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),t.sample.replace(/\n+/g,". "))}">🔊 להקשיב לדוגמה</button></div></div>`;
}
