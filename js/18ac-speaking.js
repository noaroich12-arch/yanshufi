/* 18ac-speaking.js: שלב 11.4 בתוכנית עבודה 2. דיבור: קוראים בקול משפטים קצרים, או עונים בקול על שאלה קצרה.
   מקליטים (recBtn) והאתר משמיע קודם את הדוגמה ואז את ההקלטה. אין ציון ואין זיהוי: טון של 'ניסיון'. save.speak[מזהה] = true כשסימנה "ניסיתי".
   הנתונים: SPEAK_TASKS ב-js/data/writing-speaking.js. נכנסים מ-showWriteSpeak (18ab). */
/** רשימת משימות הדיבור. */
function showSpeaking(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const s=save.speak||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWriteSpeak()">→ כתיבה ודיבור</button><span class="hint">דיבור</span><span></span></div>
    <div class="card">${owlSay("קוראים בקול או עונים על שאלה. מקליטים את עצמך ושומעים את ההקלטה אחרי הדוגמה. אף אחד לא נותן ציון: זה רק ניסיון 🎤")}
    <div class="tiles" style="margin-top:14px">${SPEAK_TASKS.map((t,i)=>`<button class="tile" style="background:#e9f7ec" data-act="speakTask(${i})"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${s[t.id]?"✓ ניסיתי":"עוד לא ניסיתי"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** דף משימת דיבור i: טקסט או שאלה, הקלטה והשוואה לדוגמה. */
function speakTask(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=SPEAK_TASKS[i]; if(!t){ showSpeaking(); return; } const rd=t.kind==="read", model=rd?t.text:t.model;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showSpeaking()">→ לכל המשימות</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay(rd?"קראי בקול, לאט ובנחת. אפשר קודם להקשיב לדוגמה.":"ענו בשניים-שלושה משפטים. אפשר להקשיב לדוגמה ולהגיד אותה במילים שלך.")}
      ${rd?`<div class="en" dir="ltr" style="text-align:left;font-size:1.3em;line-height:1.8">${t.text}</div>`:`<div class="bigword" dir="ltr"><bdi class="en">${t.q}</bdi></div><p class="hint">${t.hint}</p>`}
      <div class="row"><button class="btn alt" data-act="${act((p0)=>speak(p0,0.75),rd?t.text:t.q)}">🔊 ${rd?"להקשיב לדוגמה":"להקשיב לשאלה"}</button>${rd?"":`<button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),model)}">🔊 דוגמה לתשובה</button>`}</div>
      <div class="row">${recBtn(()=>model)}</div><div class="msg" id="msg"></div>
      ${rd?"":`<details style="text-align:left"><summary style="text-align:right">לראות את התשובה לדוגמה</summary><div class="en" dir="ltr" style="font-size:1.15em;line-height:1.7">${model}</div></details>`}
      <div class="row"><button class="btn" data-act="${act(()=>{ save.speak=save.speak||{}; if(!save.speak[t.id]) earn(1); save.speak[t.id]=true; persist(); showSpeaking(); })}">✔ ניסיתי</button></div></div>`;
  window.scrollTo(0,0);
}
