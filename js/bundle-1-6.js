/* js/bundle-1-6.js: חבילה אוטומטית מ-tools/build_bundle.py. לא לערוך כאן, עורכים את קבצי המקור ומריצים שוב. */
;
/* ---- js/18ar-comfort.js ---- */
/* 18ar-comfort.js: נוחות והרגשה (שלב 17 בתוכנית עבודה 2): מצב רגוע ומצב כיף, "איך את היום" ובחירת זמן, סיום מפגש, הגדרות קריאה מורחבות (גודל, ריווח, רקע, מסנן צבע),
   מטרה שבועית, תעודה להדפסה, כרטיס הישג להורדה, תזכורת בקובץ יומן (ics) והורדת תחנה לשימוש בלי אינטרנט. הכול נשאר במכשיר ושום דבר לא נשלח לשרת.
   save.calm, save.rs2 {fs,sp,bg,tint}, save.session, save.journal, save.goal. עיצוב: css/comfort.css. כניסה: showComfort (אריח בגן המשחקים). נטען אחרי 18aq. */
/** מצב רגוע: בלי כוכבים, בלי צלילים ובלי חגיגות. הימים עדיין נספרים. */
(function(){ const e0=earn; earn=function(n,q){ if(save.calm){ try{ touchStreak(); persist(); }catch(x){} return; } return e0.apply(this,arguments); };
  const t0=tone; tone=function(s){ if(save.calm) return; return t0.apply(this,arguments); }; })();
/** מחיל את הגדרות הקריאה והמצב על העמוד. */
function applyComfort(){
  const r=save.rs2||{}, b=document.body; document.documentElement.style.fontSize=(r.fs||100)+"%";
  ["bg-cream","bg-dark","tint-yellow","tint-blue","tint-green","tint-pink","sp-1","sp-2","calm"].forEach(c=>b.classList.remove(c));
  if(r.bg==="cream"||r.bg==="dark") b.classList.add("bg-"+r.bg); if(r.tint) b.classList.add("tint-"+r.tint); if(r.sp) b.classList.add("sp-"+r.sp); if(save.calm) b.classList.add("calm");
}
applyComfort();
/** מסך הנוחות והמצבים. */
function showComfort(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showComfort()"; const r=save.rs2||{}, opt=(k,v,t)=>`<button class="btn ${(r[k]||"")===v?"":"ghost"}" data-act="${act((a,b)=>rs2Set(a,b),k,v)}">${t}</button>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">נוחות והרגשה</span><span></span></div>
    <div class="card">${owlSay("כאן מתאימים את האתר אלייך: רגוע או כיף, גודל כתב, רקע, ומטרה לשבוע 🌤️")}
    <h3>מצב</h3><div class="row"><button class="btn ${save.calm?"ghost":""}" data-act="${act(()=>calmSet(false))}">🎉 כיף: כוכבים וצלילים</button><button class="btn ${save.calm?"":"ghost"}" data-act="${act(()=>calmSet(true))}">🌿 רגוע: בלי נקודות וצלילים</button></div>
    <h3>הגדרות קריאה</h3><p>גודל כתב:</p><div class="row">${[100,115,130,150].map(v=>`<button class="btn ${(r.fs||100)===v?"":"ghost"}" data-act="${act((a)=>rs2Set("fs",a),v)}">${v}%</button>`).join("")}</div>
    <p>ריווח:</p><div class="row">${opt("sp","","רגיל")}${opt("sp","1","רחב")}${opt("sp","2","רחב מאוד")}</div>
    <p>רקע:</p><div class="row">${opt("bg","","בהיר")}${opt("bg","cream","קרם")}${opt("bg","dark","כהה")}</div>
    <p>מסנן צבע (עוזר לחלק מהקוראות):</p><div class="row">${opt("tint","","בלי")}${opt("tint","yellow","צהוב")}${opt("tint","blue","כחול")}${opt("tint","green","ירוק")}${opt("tint","pink","ורוד")}</div>
    <h3>מפגש</h3><div class="row"><button class="btn alt" data-act="showSessionStart()">🌤️ איך את היום?</button><button class="btn alt" data-act="showSessionEnd()">📝 סיום מפגש</button></div>
    <h3>מטרות וחגיגות</h3><div class="row"><button class="btn alt" data-act="showGoal()">🎯 מטרה שבועית</button><button class="btn alt" data-act="showCertificate()">🏅 תעודה להדפסה</button><button class="btn alt" data-act="showAchievement()">🖼️ כרטיס הישג</button></div>
    <h3>עוד</h3><div class="row"><button class="btn alt" data-act="showOffline()">📥 תחנה בלי אינטרנט</button><button class="btn alt" data-act="showReminder()">⏰ תזכורת ביומן</button><button class="btn alt" data-act="showTransfer()">📲 להעביר למכשיר אחר</button><button class="btn alt" data-act="showAbout()">ℹ️ על המשחק</button></div></div>`;
  window.scrollTo(0,0);
}
/** מדליק או מכבה מצב רגוע. */
function calmSet(on){ save.calm=!!on; if(on) save.mute=true; persist(); applyComfort(); showComfort(); }
/** שומר הגדרת קריאה k=v ומחיל. */
function rs2Set(k,v){ save.rs2=save.rs2||{}; if(v===""||v===0) delete save.rs2[k]; else save.rs2[k]=v; persist(); applyComfort(); showComfort(); }
const dayKey=()=>new Date().toISOString().slice(0,10);
/** "איך את היום": מצב רוח ובחירת 5, 10 או 20 דקות. */
function showSessionStart(){
  BACK="showSessionStart()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">איך את היום?</span><span></span></div>
    <div class="card">${owlSay("לפני שמתחילות: איך את היום? ואיזה זמן יש לך?")}<div class="row">${[["😊","טוב"],["😐","בסדר"],["😞","עייף"]].map(m=>`<button class="btn" style="font-size:1.6em;min-width:64px" aria-label="${m[1]}" data-act="${act((e)=>{ save.session=Object.assign(save.session||{},{date:dayKey(),mood:e}); persist(); toast("נרשם 🌤️"); },m[0])}">${m[0]}</button>`).join("")}</div>
    <p>כמה דקות?</p><div class="row">${[5,10,20].map(n=>`<button class="btn alt" data-act="${act((m)=>sessionGo(m),n)}">${n} דקות</button>`).join("")}</div><div class="msg" id="msg"></div></div>`;
}
/** מתחיל מפגש של m דקות: אחרי הזמן מופיעה הצעה עדינה לסיים. */
function sessionGo(m){
  save.session=Object.assign(save.session||{},{date:dayKey(),min:m,start:Date.now()}); persist(); sessionTimer(); goMap();
  setMsg("מתחילות! אזכיר לך בעוד "+m+" דקות 🙂","good");
}
/** מפעיל את התזכורת לפי מה ששמור (גם אחרי רענון). */
function sessionTimer(){
  const s=save.session; if(!s||!s.min||s.date!==dayKey()||s.done) return; const left=s.start+s.min*60000-Date.now();
  setTimeout(()=>{ if(save.session&&!save.session.done){ save.session.done=true; persist(); const d=document.createElement("div"); d.className="pop"; d.setAttribute("role","dialog");
    d.innerHTML=`<div class="card"><h2>⏰ עברו ${s.min} דקות</h2><p>אפשר לסיים בנחת, או להמשיך עוד קצת.</p><div class="row"><button class="btn" data-act="showSessionEnd()">📝 לסיים</button><button class="btn ghost" data-act="${act((el)=>el.closest(".pop").remove())}">עוד קצת</button></div></div>`; document.body.appendChild(d); } },Math.max(left,1000));
}
sessionTimer();
/** סיום מפגש: מה למדתי היום, איך הרגשתי, והמפגשים האחרונים. */
function showSessionEnd(){
  const j=save.journal||{}, last=Object.keys(j).sort().slice(-5).reverse(); BACK="showSessionEnd()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">סיום מפגש</span><span></span></div>
    <div class="card">${owlSay("משפט אחד: מה למדתי היום? אפשר גם לכתוב איך הרגשתי. נשמר רק במכשיר.")}
    <textarea id="jtxt" rows="3" maxlength="300" aria-label="מה למדתי היום" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${tEsc((j[dayKey()]||{}).t||"")}</textarea>
    <div class="row"><button class="btn" data-act="sessionSave()">💾 לשמור</button></div><div class="msg" id="msg"></div>
    ${last.length?`<h3>מפגשים אחרונים</h3>${last.map(k=>`<p><b>${k}</b> ${(j[k].m||"")} ${String(j[k].t||"").replace(/&/g,"&amp;").replace(/</g,"&lt;")}</p>`).join("")}`:""}</div>`;
}
/** שומר את משפט הסיום (טקסט בלבד). */
function sessionSave(){ const t=(document.getElementById("jtxt").value||"").slice(0,300); save.journal=save.journal||{}; save.journal[dayKey()]={t,m:(save.session||{}).mood||""}; persist(); setMsg("נשמר. כל הכבוד על המפגש 🌟","good"); }
/** מטרה שבועית: כמה ימים בשבוע, והתקדמות ב-7 הימים האחרונים. */
function showGoal(){
  const g=save.goal||0, days=new Set(save.days||[]); let n=0; const x=new Date(); for(let i=0;i<7;i++){ if(days.has(x.toISOString().slice(0,10))) n++; x.setDate(x.getDate()-1); } BACK="showGoal()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">מטרה שבועית</span><span></span></div>
    <div class="card">${owlSay("כמה ימים בשבוע את רוצה להגיע? את בוחרת.")}<div class="row">${[2,3,4,5,6,7].map(v=>`<button class="btn ${g===v?"":"ghost"}" data-act="${act((a)=>{ save.goal=a; persist(); showGoal(); },v)}">${v}</button>`).join("")}</div>
    <p>ב-7 הימים האחרונים הגעת <b>${n}</b> ימים${g?` מתוך המטרה: ${g}.`:"."} ${g&&n>=g?"🎉 המטרה הושגה!":""}</p></div>`;
}
/** תעודה להדפסה: שם שמקלידים (לא נשמר), והתחנות שהושלמו. */
function showCertificate(name){
  const done=CHAPTERS.filter(c=>c.id&&!c.future&&chState(c)==="done"); BACK="showCertificate()"; const nm=String(name||"").replace(/[^A-Za-z֐-׿' -]/g,"").slice(0,30);
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">תעודה</span><span></span></div>
    <div class="card noprint"><p>כתבי שם לתעודה (לא נשמר):</p><div class="row"><input id="cname" value="${nm}" aria-label="שם" style="font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;flex:1 1 140px;min-width:0"><button class="btn" data-act="${act(()=>showCertificate(document.getElementById("cname").value))}">עדכון</button><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div></div>
    <div class="card report" style="text-align:center;border:6px double #7a5ca8"><div style="font-size:3em">🏅🦉</div><h1>תעודת הערכה</h1><p style="font-size:1.4em">${nm||"______________"}</p><p>קראה והתקדמה במסע של ינשופי</p>
    <p>${done.length?"תחנות שהושלמו: "+done.map(c=>c.t).join(", "):"המסע מתחיל, והתחנה הראשונה כבר מחכה"}</p><p>⭐ ${save.total||0} כוכבים · ${(save.days||[]).length} ימי למידה</p><p class="hint">${new Date().toLocaleDateString("he-IL")}</p></div>`;
}
/** כרטיס הישג: מצייר תמונה בדפדפן וליד אפשרות להורדה (לא עולה לשרת). */
function showAchievement(){
  BACK="showAchievement()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">כרטיס הישג</span><span></span></div>
    <div class="card" style="text-align:center"><canvas id="acv" width="600" height="315" style="max-width:100%;border:2px solid #7a5ca8;border-radius:12px" role="img" aria-label="כרטיס הישג"></canvas>
    <div class="row"><button class="btn" data-act="achDownload()">💾 להוריד תמונה</button></div></div>`;
  const c=document.getElementById("acv").getContext("2d"), w=waWords(); c.fillStyle="#fbf3df"; c.fillRect(0,0,600,315); c.fillStyle="#2b2a33"; c.textAlign="center"; c.direction="rtl";
  c.font="bold 36px Arial"; c.fillText("המסע של ינשופי 🦉",300,60); c.font="28px Arial"; c.fillText("⭐ "+(save.total||0)+" כוכבים",300,125); c.fillText("🔥 "+streak()+" ימים ברצף",300,175); c.fillText(w.strong+" מילים חזקות",300,225); c.font="20px Arial"; c.fillText(new Date().toLocaleDateString("he-IL"),300,285);
}
/** מוריד את הכרטיס כתמונה. */
function achDownload(){ const a=document.createElement("a"); a.href=document.getElementById("acv").toDataURL("image/png"); a.download="הישג-ינשופי.png"; document.body.appendChild(a); a.click(); a.remove(); }
/** תזכורת לתרגול כקובץ יומן יומי (ics), בלי שרת ובלי התראות מהאתר. */
function showReminder(){
  BACK="showReminder()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">תזכורת</span><span></span></div>
    <div class="card">${owlSay("אפשר להוריד אירוע יומי ליומן שלך. האתר לא שולח התראות ולא אוסף מידע.")}<p>באיזו שעה?</p><div class="row"><input id="rtime" type="time" value="20:00" aria-label="שעה" style="font-size:1.3em;padding:8px"><button class="btn" data-act="reminderDownload()">⏰ להוריד</button></div></div>`;
}
/** בונה ומוריד קובץ ics לאירוע יומי של 15 דקות. */
function reminderDownload(){
  const t=(document.getElementById("rtime").value||"20:00").replace(":",""), d=dayKey().replace(/-/g,"");
  const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//yanshufi//he","BEGIN:VEVENT","UID:yanshufi-daily@local","DTSTART:"+d+"T"+t+"00","DURATION:PT15M","RRULE:FREQ=DAILY","SUMMARY:ינשופי: תרגול אנגלית 15 דקות","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"})); a.download="תזכורת-ינשופי.ics"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
}
/** הסבר להעברה בין מכשירים: קובץ ההתקדמות הקיים (אין קוד או QR בלי ספרייה). */
function showTransfer(){
  BACK="showTransfer()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">להעביר למכשיר אחר</span><span></span></div>
    <div class="card">${owlSay("ההתקדמות נשמרת בדפדפן של המכשיר הזה. כדי להעביר: שומרים קובץ, שולחים לעצמך, ופותחים במכשיר השני.")}
    <ol style="line-height:2"><li>במכשיר הזה: לוחצים "שמירה לקובץ".</li><li>שולחים את הקובץ לעצמך (וואטסאפ, מייל או כונן).</li><li>במכשיר השני: פותחים את האתר ולוחצים "טעינה מקובץ".</li></ol>
    <div class="row"><button class="btn" data-act="showProgressFile()">💾 לשמירה ולטעינה</button></div></div>`;
}
/** מסך הורדת תחנה: בוחרים תחנה ורואים כמה מקום זה לוקח. */
function showOffline(){
  BACK="showOffline()"; const st=CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">תחנה בלי אינטרנט</span><span></span></div>
    <div class="card">${owlSay("אפשר לשמור תחנה אחת במכשיר, כדי שההקלטות שלה יעבדו גם בלי רשת. כל ההקלטות יחד כבדות, ולכן בוחרים תחנה אחת.")}
    ${st.map(c=>{ const n=offUrls(c).length; return `<p><button class="btn ghost" data-act="${act((id)=>offlineGet(id),c.id)}">${c.e} ${c.t}</button> <span class="hint">${n} הקלטות, כ-${Math.max(1,Math.round(n*11/1024))} MB</span></p>`; }).join("")}<div class="msg" id="msg"></div></div>`;
}
/** כתובות ההקלטות של תחנה c: המילים והמשפטים שלה. */
function offUrls(c){
  const out=new Set(), add=t=>{ if(hasClip(t)) out.add("audio/en/"+clipFile(t)); };
  if(c.adv) ((window.VOCAB||{})[c.id]||[]).forEach(v=>{ add(v[0]); if(v[2]) add(v[2]); });
  else chLevels(c).forEach(([L])=>{ (L.words||[]).forEach(x=>add(x[0])); (L.reads||[]).forEach(x=>add(x[0])); (L.para||[]).forEach(x=>add(x[0])); });
  return [...out];
}
/** מוריד את ההקלטות של תחנה לזיכרון המטמון של האתר (אם הדפדפן תומך). */
async function offlineGet(id){
  const c=CHAPTERS.find(x=>x.id===id), urls=offUrls(c); if(!window.caches){ setMsg("הדפדפן הזה לא תומך בשמירה בלי רשת (או שהאתר נפתח כקובץ).","soft"); return; }
  const names=await caches.keys(), nm=names.find(k=>k.startsWith("yanshufi-")); if(!nm){ setMsg("שמירה בלי רשת עובדת רק באתר המותקן ברשת.","soft"); return; }
  const cache=await caches.open(nm); let done=0; setMsg(`מוריד... 0 מתוך ${urls.length}`,"");
  for(let i=0;i<urls.length;i+=6){ await Promise.all(urls.slice(i,i+6).map(u=>fetch(u).then(r=>{ if(r.ok) return cache.put(u,r); }).catch(()=>{}))); done=Math.min(urls.length,i+6); setMsg(`מוריד... ${done} מתוך ${urls.length}`,""); }
  setMsg(`נשמרו ${urls.length} הקלטות של התחנה במכשיר 📥`,"good");
}
;
/* ---- js/18as-class-sheets.js ---- */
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
;
/* ---- js/18at-teacher-log.js ---- */
/* 18at-teacher-log.js: כלי מורה, חלק ב (שלב 18 בתוכנית עבודה 2): בונה קישור למשימה שבועית עם הודעה, יומן שטף קריאה עם גרף להדפסה, הערות אישיות לכל תחנה,
   תיק הקלטות של תלמידה (IndexedDB במכשיר, עם הורדה ומחיקה), וקטע "כלי כיתה" שנוסף למדריך למורה. save.flu, save.tnotes. ההקלטות לא עולות לשרת. */
const TASK_ROUTES = [["המסע: טקסטים",["showTexts"]],["כתיבה ודיבור",["showWriteSpeak"]],["גן המשחקים",["showGames"]],["הבנת הנשמע",["showListening"]],["מילים מהחיים",["showLifeWords"]],["מגרש המשחקים",["showFun"]],["אנגלית מהחיים",["showReal"]],["פעלים לא סדירים",["showIrregular"]]];
/** מסך בונה משימה: בוחרים יעד וכותבים הודעה, ומעתיקים הודעה עם קישור אחד. */
function showTaskBuilder(){
  BACK="showTaskBuilder()"; const opts=TASK_ROUTES.map((r,i)=>`<option value="${i}">${r[0]}</option>`).join("")+CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag).map(c=>`<option value="s:${c.id}">${c.e} תחנה: ${c.t}</option>`).join("");
  $app.innerHTML=`${tgNav("משימה שבועית")}<div class="card">${owlSay("בוחרים לאן התלמידה תגיע, כותבים הודעה קצרה, ומעתיקים. הקישור פותח ישר את המסך הנכון.")}
    <p><label for="tkto">יעד:</label> <select id="tkto" style="font-size:1.1em;padding:8px;max-width:100%">${opts}</select></p>
    <p><label for="tktx">הודעה:</label><br><textarea id="tktx" rows="3" maxlength="200" style="width:100%;font-size:1.1em;padding:8px;box-sizing:border-box">היי! המשימה לשבוע: 15 דקות כאן, 3 פעמים בשבוע.</textarea></p>
    <div class="row"><button class="btn" data-act="taskCopy()">📋 להעתיק הודעה וקישור</button></div><div class="msg" id="msg" aria-live="polite"></div></div>`;
}
/** מעתיק את ההודעה והקישור (אם אי אפשר, מציג אותם לסימון). */
function taskCopy(){
  const v=document.getElementById("tkto").value, route=v.startsWith("s:")?["showStation",v.slice(2)]:TASK_ROUTES[+v][1];
  const txt=document.getElementById("tktx").value.slice(0,200)+"\n"+location.origin+location.pathname+navURL(route);
  const show=()=>setMsg(`אי אפשר להעתיק אוטומטית. אפשר לסמן מכאן:<br><textarea readonly rows="4" style="width:100%" aria-label="ההודעה">${tEsc(txt)}</textarea>`,"soft");
  try{ navigator.clipboard.writeText(txt).then(()=>setMsg("הועתק. אפשר להדביק בוואטסאפ או במייל 📋","good"),show); }catch(e){ show(); }
}
/** יומן שטף: כל שורה היא קטע קריאה (מילים, שניות). הגרף הוא מילים בדקה. */
function showFluency(){
  const L=save.flu||[]; BACK="showFluency()"; const wpm=e=>Math.round(e.w*60/Math.max(1,e.s));
  const W=320,H=150, mx=Math.max(60,...L.map(wpm)), pts=L.map((e,i)=>[20+(L.length>1?i*(W-40)/(L.length-1):(W-40)/2),H-20-(wpm(e)/mx)*(H-40)]);
  const svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="גרף מילים בדקה לאורך זמן" style="max-width:520px"><line x1="20" y1="${H-20}" x2="${W-10}" y2="${H-20}" stroke="#555"/><line x1="20" y1="10" x2="20" y2="${H-20}" stroke="#555"/>
    ${pts.length>1?`<polyline fill="none" stroke="#7a5ca8" stroke-width="3" points="${pts.map(p=>p.join(",")).join(" ")}"/>`:""}${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#7a5ca8"/><text x="${p[0]}" y="${p[1]-8}" font-size="11" text-anchor="middle" fill="#222">${wpm(L[i])}</text>`).join("")}</svg>`;
  $app.innerHTML=`${tgNav("יומן שטף קריאה")}<div class="card report">${owlSay("קוראים קטע בקול ומודדים זמן. כותבים כמה מילים בקטע וכמה שניות לקח. השטף הוא מילים בדקה.")}
    <div class="row noprint"><input id="flw" type="number" min="1" max="500" placeholder="מילים" aria-label="מספר מילים" style="font-size:1.1em;padding:8px;width:110px"><input id="fls" type="number" min="1" max="600" placeholder="שניות" aria-label="שניות" style="font-size:1.1em;padding:8px;width:110px"><button class="btn" data-act="fluAdd()">➕ להוסיף</button></div>
    <div class="msg" id="msg" aria-live="polite"></div>${L.length?svg:`<p class="hint">עוד אין מדידות.</p>`}
    ${L.length?`<table class="ptab"><tr><th>תאריך</th><th>מילים</th><th>שניות</th><th>מילים בדקה</th></tr>${L.map(e=>`<tr><td>${tEsc(e.d)}</td><td>${e.w}</td><td>${e.s}</td><td>${wpm(e)}</td></tr>`).join("")}</table>`:""}</div>
    <div class="row noprint"><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button>${L.length?`<button class="btn ghost" data-act="${act(()=>{ if(confirm("למחוק את כל המדידות?")){ save.flu=[]; persist(); showFluency(); } })}">🗑️ למחוק הכול</button>`:""}</div>`;
}
/** מוסיף מדידת שטף אחרי בדיקת מספרים. */
function fluAdd(){
  const w=+document.getElementById("flw").value, s=+document.getElementById("fls").value;
  if(!(w>0&&w<=500&&s>0&&s<=600)){ setMsg("נא לכתוב מספר מילים (עד 500) ושניות (עד 600).","soft"); return; }
  save.flu=(save.flu||[]).concat([{d:dayKey(),w:Math.round(w),s:Math.round(s)}]).slice(-60); persist(); showFluency();
}
/** הערות אישיות של המורה לכל תחנה (נשמרות במכשיר). */
function showUnitNotes(){
  BACK="showUnitNotes()"; const N=save.tnotes||{};
  $app.innerHTML=`${tgNav("הערות שלי לתחנות")}<div class="card">${owlSay("כאן כותבים הערות לעצמך על כל תחנה: מה עבד, מה לחזור עליו. נשמר רק במכשיר.")}
    ${CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag).map(c=>`<p><label for="tn_${c.id}"><b>${c.e} ${c.t}</b></label><br><textarea id="tn_${c.id}" rows="2" maxlength="400" style="width:100%;font-size:1.05em;padding:8px;box-sizing:border-box" data-change="${act((id)=>noteSave(id),c.id)}">${tEsc(N[c.id]||"")}</textarea></p>`).join("")}<div class="msg" id="msg" aria-live="polite"></div></div>`;
}
/** שומר הערה של תחנה. */
function noteSave(id){ const v=document.getElementById("tn_"+id).value.slice(0,400); save.tnotes=save.tnotes||{}; if(v.trim()) save.tnotes[id]=v; else delete save.tnotes[id]; persist(); setMsg("נשמר 💾","good"); }

/* --- תיק הקלטות: IndexedDB --- */
/** פותח את מסד ההקלטות. */
const recDb = () => new Promise((ok,no)=>{ const r=indexedDB.open("yanshufi-rec",1); r.onupgradeneeded=()=>r.result.createObjectStore("clips",{keyPath:"id",autoIncrement:true}); r.onsuccess=()=>ok(r.result); r.onerror=()=>no(r.error); });
/** מבצע פעולה על חנות ההקלטות ומחזיר את התוצאה. */
const recTx = (mode,fn) => recDb().then(db=>new Promise((ok,no)=>{ const q=fn(db.transaction("clips",mode).objectStore("clips")); q.onsuccess=()=>ok(q.result); q.onerror=()=>no(q.error); }));
let RECP=null;
/** מסך תיק ההקלטות. */
async function showPortfolio(){
  BACK="showPortfolio()"; let clips=[]; try{ clips=await recTx("readonly",s=>s.getAll()); }catch(e){}
  $app.innerHTML=`${tgNav("תיק הקלטות")}<div class="card">${owlSay("מקליטים תלמידה קוראת, ושומרים כדי לשמוע את ההתקדמות עם הזמן. ההקלטות נשארות רק במכשיר הזה.")}
    ${canRec?`<p><label for="rcn">שם או כינוי:</label> <input id="rcn" maxlength="30" style="font-size:1.1em;padding:8px"> <button class="btn" id="rcb" data-act="recToggle()">🎙️ להתחיל להקליט</button></p>`:`<p class="hint">הדפדפן הזה לא מאפשר הקלטה.</p>`}<div class="msg" id="msg" aria-live="polite"></div>
    ${clips.length?clips.slice().reverse().map(c=>`<p><b>${tEsc(c.name)}</b> · ${tEsc(c.d)}<br><audio controls src="${URL.createObjectURL(c.blob)}" style="max-width:100%"></audio><br><button class="btn ghost" data-act="${act((i)=>recDownload(i),c.id)}">💾 להוריד</button> <button class="btn ghost" data-act="${act((i)=>recDelete(i),c.id)}">🗑️ למחוק</button></p>`).join(""):`<p class="hint">עוד אין הקלטות.</p>`}</div>`;
}
/** מתחיל או עוצר הקלטה, ובסיום שומר ומרענן. */
async function recToggle(){
  const b=document.getElementById("rcb");
  if(RECP){ RECP.stop(); return; }
  try{ const st=await navigator.mediaDevices.getUserMedia({audio:true}), mr=new MediaRecorder(st), parts=[], name=(document.getElementById("rcn").value||"ללא שם").slice(0,30);
    mr.ondataavailable=e=>parts.push(e.data);
    mr.onstop=async()=>{ st.getTracks().forEach(t=>t.stop()); RECP=null; await recTx("readwrite",s=>s.add({name,d:dayKey(),blob:new Blob(parts,{type:mr.mimeType||"audio/webm"})})); showPortfolio(); };
    RECP=mr; mr.start(); if(b) b.textContent="⏹️ לעצור ולשמור";
  }catch(e){ setMsg("אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.","soft"); }
}
/** מוריד הקלטה לקובץ. */
async function recDownload(id){ const c=await recTx("readonly",s=>s.get(id)); if(!c) return; const a=document.createElement("a"); a.href=URL.createObjectURL(c.blob); a.download=`${c.name}-${c.d}.webm`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); }
/** מוחק הקלטה אחרי אישור. */
async function recDelete(id){ if(!confirm("למחוק את ההקלטה?")) return; await recTx("readwrite",s=>s.delete(id)); showPortfolio(); }

/** קטע "כלי כיתה" במדריך למורה. */
function tgClassSection(){
  const b=(f,t)=>`<button class="btn alt" data-act="${f}()">${t}</button>`, p=(k,t)=>`<button class="btn alt" data-act="${act((x)=>showToolPick(x),k)}">${t}</button>`;
  return tgSec("כלי כיתה",`<div class="row">${b("showClass","📊 טבלת כיתה")}${p("ticket","🎫 כרטיס יציאה")}${p("bingo","🎲 בינגו")}${p("flash","🗂️ כרטיסיות")}${b("showScoreboard","🏆 לוח תוצאות")}</div>
    <div class="row">${b("showTaskBuilder","📨 משימה שבועית")}${b("showFluency","⏱️ יומן שטף")}${b("showPortfolio","🎙️ תיק הקלטות")}${b("showUnitNotes","📝 הערות שלי")}${b("showParentSheet","👪 דף להורים")}</div>`);
}
(function(){ const base=tgExtra; tgExtra=function(){ return base()+tgClassSection(); }; })();
;
/* ---- js/18au-pilot.js ---- */
/* 18au-pilot.js: ניסוי עם 5 תלמידות והצגת המשחק (שלב 19 בתוכנית עבודה 2): ברכת פתיחה ל-3 הדקות הראשונות, ערכת ניסוי להדפסה, משוב כהודעה להעתקה או למייל (בלי שרת),
   "מה חדש", מסלולים לפי קהל, דף הצגה של עמוד אחד, כרטיס שיתוף כתמונה ומספרים מקומיים. save.welcomed. אין איסוף מידע: כל מה שמוצג נשאר במכשיר. כניסה: showAbout (מ"נוחות והרגשה" ומהמדריך למורה). */
/** ברכת פתיחה: מופיעה במסך הראשי רק עד שנבחרה פעולה, ואז נעלמת. */
(function(){ const base=ptTile; ptTile=function(){
  if(save.welcomed||(save.total||0)>0) return base.apply(this,arguments);
  return `<button class="htile" style="grid-column:1/-1;background:#fff4c9" data-act="showWelcome()"><span>👋</span><b>ברוכה הבאה! 3 דקות ראשונות</b></button>`; }; })();
/** מסך "3 הדקות הראשונות": שלושה צעדים קטנים. */
function showWelcome(){
  BACK="showWelcome()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${act(()=>{welcomeDone();goMap();})}">→ למפה</button><span class="hint">3 דקות ראשונות</span><span></span></div>
    <div class="card">${owlSay("שלום, אני ינשופי! בשלוש דקות נכיר: מילה אחת, משפט אחד, וכוכב ראשון ⭐")}
    <ol style="line-height:2.2;font-size:1.1em"><li>לוחצים על 🔊 ושומעים מילה.</li><li>קוראים משפט קצר בקול.</li><li>עונים נכון ומקבלים כוכב.</li></ol>
    <div class="row"><button class="btn" data-act="${act(()=>{welcomeDone();showStation("c1",false);})}">🌱 להתחיל בתחנה הראשונה</button><button class="btn alt" data-act="${act(()=>{welcomeDone();startPlacement();})}">🧭 מבחן קצר: מאיפה להתחיל?</button></div>
    <p class="hint">אפשר גם לדלג. את הברכה הזאת רואים פעם אחת.</p></div>`;
}
/** מסמן שהברכה נראתה. */
function welcomeDone(){ save.welcomed=1; persist(); }

/** מסך "על המשחק": כניסות לכל חומרי ההצגה והניסוי. */
function showAbout(){
  BACK="showAbout()"; const b=(f,t)=>`<button class="btn alt" data-act="${f}()">${t}</button>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showComfort()">→ אחורה</button><span class="hint">על המשחק</span><span></span></div>
    <div class="card">${owlSay("כאן מה חדש, מסלולים לפי קהל, ודפים להצגת המשחק למי שמתעניינת.")}
    <div class="row">${b("showWhatsNew","🆕 מה חדש")}${b("showTracks","🧭 מסלולים לפי קהל")}${b("showOnePager","📄 דף הצגה")}${b("showShareCard","🖼️ כרטיס שיתוף")}</div>
    <div class="row">${b("showPilotKit","🧪 ערכת ניסוי")}${b("showFeedback","💬 משוב")}${b("showMyNumbers","🔢 המספרים שלי")}</div></div>`;
}
const NEWS = [["מצב רגוע, גודל כתב ורקע לקריאה נוחה","נוחות והרגשה"],["מגרש המשחקים: טוויסטרים, חידות, תפזורת, בינגו, בלש ובריחה","גן המשחקים"],["אנגלית מהחיים: שיחות, הודעות, ביטויים ושירים","גן המשחקים"],["פעלים לא סדירים, הפכים ומילים קרובות","גן המשחקים"],["מבחן אוצר מילים ורמות CEFR","המילים שלי"],["כלי כיתה: טבלה, בינגו, כרטיסיות ויומן שטף","מדריך למורה"]];
/** מסך "מה חדש". */
function showWhatsNew(){
  BACK="showWhatsNew()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">מה חדש</span><span></span></div>
    <div class="card"><ul style="line-height:2.1;font-size:1.1em">${NEWS.map(n=>`<li>${n[0]} <span class="hint">(${n[1]})</span></li>`).join("")}</ul></div>`;
}
/** מסלולים מוצעים לפי קהל: כפתורים למסכים קיימים. */
const TRACKS = [["🧒 ילדים","קוראים מתחילים: אותיות, תחנות ראשונות ומשחקים",[["🌱 תחנה ראשונה",()=>showStation("c1",false)],["🎪 מגרש המשחקים",()=>showFun()],["👂 הבנת הנשמע",()=>showListening()]]],
  ["🎓 בגרות","שטף, טקסטים, ניסוח ואוצר מילים מתקדם",[["🏠 שטף בחיי היום-יום",()=>showStation("f1",false)],["📄 טקסטים",()=>showTexts()],["📊 מבחן אוצר מילים",()=>startVocabTest()]]],
  ["🧑 מבוגרים ופסיכומטרי","אנגלית מהחיים, ביטויים ומילים שמתבלבלות",[["🌍 אנגלית מהחיים",()=>showReal()],["🤔 מילים שמתבלבלות",()=>showHomo()],["📊 מבחן אוצר מילים",()=>startVocabTest()]]]];
/** מסך המסלולים. */
function showTracks(){
  BACK="showTracks()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">מסלולים</span><span></span></div>
    ${TRACKS.map(t=>`<div class="card"><h3>${t[0]}</h3><p>${t[1]}</p><div class="row">${t[2].map(b=>`<button class="btn alt" data-act="${act(b[1])}">${b[0]}</button>`).join("")}</div></div>`).join("")}<p class="hint">אלה הצעות להתחלה. אפשר לעבור בין מסלולים בכל זמן.</p>`;
}
/** דף הצגה של עמוד אחד, בעובדות שקיימות במשחק בלבד. */
function showOnePager(){
  BACK="showOnePager()"; $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">דף הצגה</span><span></span></div>
    <div class="card report" style="line-height:2"><h1>🦉 המסע של ינשופי</h1><p style="font-size:1.2em">משחק ללימוד קריאה ואנגלית בעברית, בקצב של כל אחת.</p>
    <h3>מה יש בפנים</h3><p>תחנות מדורגות מהאותיות הראשונות ועד טקסטים מתקדמים. תרגול מילים, הבנת הנשמע, כתיבה ודיבור, ומשחקים.</p>
    <h3>מה מיוחד</h3><p>אין הרשמה ואין סיסמה. ההתקדמות נשמרת במכשיר. אחרי הטעינה הראשונה אפשר להמשיך גם בלי אינטרנט. יש מצב רגוע, גודל כתב ורקע לבחירה.</p>
    <h3>למורה</h3><p>מדריך הוראה, דפים להדפסה, טבלת כיתה, בינגו וכרטיסיות, יומן שטף ותיק הקלטות.</p>
    <p class="hint">${tEsc(location.origin+location.pathname)}</p></div><div class="row noprint"><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}
/** כרטיס שיתוף: תמונה שמציירים בדפדפן ומורידים. */
function showShareCard(){
  BACK="showShareCard()"; $app.innerHTML=`<div class="nav"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">כרטיס שיתוף</span><span></span></div>
    <div class="card" style="text-align:center"><canvas id="shcv" width="600" height="315" style="max-width:100%;border:2px solid #7a5ca8;border-radius:12px" role="img" aria-label="כרטיס שיתוף של המסע של ינשופי"></canvas><div class="row"><button class="btn" data-act="shareDownload()">💾 להוריד תמונה</button></div></div>`;
  const c=document.getElementById("shcv").getContext("2d"); c.fillStyle="#e6f3ff"; c.fillRect(0,0,600,315); c.fillStyle="#2b2a33"; c.textAlign="center"; c.direction="rtl";
  c.font="bold 40px Arial"; c.fillText("🦉 המסע של ינשופי",300,110); c.font="26px Arial"; c.fillText("קוראים ומתרגלים אנגלית, צעד אחרי צעד",300,175); c.fillText("בלי הרשמה. אפשר לנסות עכשיו",300,225);
}
/** מוריד את כרטיס השיתוף. */
function shareDownload(){ const a=document.createElement("a"); a.href=document.getElementById("shcv").toDataURL("image/png"); a.download="המסע-של-ינשופי.png"; document.body.appendChild(a); a.click(); a.remove(); }
/** ערכת ניסוי להדפסה: מה עושים בשבוע, ומה שואלים בסוף. */
function showPilotKit(){
  BACK="showPilotKit()"; $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">ערכת ניסוי</span><span></span></div>
    <div class="card report" style="line-height:2"><h2>🧪 ניסוי של שבוע: המסע של ינשופי</h2><p>תודה שאת מנסה! אין תשובות נכונות ואין ציון. אנחנו בודקות את המשחק, לא אותך.</p>
    <h3>מה עושים</h3><ol><li>פותחים את האתר: ____________________</li><li>עושים את המבחן הקצר "מאיפה להתחיל".</li><li>10 עד 15 דקות ביום, 5 ימים.</li><li>בסוף השבוע: "לשמור את ההתקדמות" ושולחים את הקובץ אל: ____________________</li></ol>
    <h3>מה נשמח לשמוע (במילים שלך)</h3><ol><li>מה אהבת?</li><li>איפה נתקעת או התבלבלת?</li><li>מה היית רוצה שיהיה?</li><li>כמה זמן התרגלת בפועל?</li></ol><p>שם או כינוי: ______________ · גיל: ______</p>
    <p class="hint">ההתקדמות נשמרת רק במכשיר. את הקובץ שולחים רק אם בא לך.</p></div><div class="row noprint"><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button></div>`;
}
/** מסך משוב: כותבים, ומעתיקים הודעה או פותחים מייל לכתובת שהוקלדה (לא נשמרת). */
function showFeedback(){
  BACK="showFeedback()"; const f=(id,t)=>`<p><label for="${id}">${t}</label><br><textarea id="${id}" rows="2" maxlength="300" style="width:100%;font-size:1.05em;padding:8px;box-sizing:border-box"></textarea></p>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">משוב</span><span></span></div>
    <div class="card">${owlSay("כמה מילים על החוויה? זה עוזר לשפר. שום דבר לא נשלח מכאן אוטומטית: את מעתיקה או שולחת בעצמך.")}${f("fb1","מה אהבתי?")}${f("fb2","איפה נתקעתי?")}${f("fb3","מה הייתי רוצה שיהיה?")}
    <p><label for="fbm">כתובת מייל לשליחה (לא נשמרת):</label> <input id="fbm" type="email" style="font-size:1.05em;padding:8px;width:100%;box-sizing:border-box"></p>
    <div class="row"><button class="btn" data-act="feedbackCopy()">📋 להעתיק</button><button class="btn alt" data-act="feedbackMail()">✉️ לפתוח מייל</button></div><div class="msg" id="msg" aria-live="polite"></div></div>`;
}
/** מרכיב את טקסט המשוב. */
const feedbackText = () => ["מה אהבתי","איפה נתקעתי","מה הייתי רוצה שיהיה"].map((t,i)=>t+": "+(document.getElementById("fb"+(i+1)).value||"—")).join("\n");
/** מעתיק את המשוב. */
function feedbackCopy(){ const t=feedbackText(); try{ navigator.clipboard.writeText(t).then(()=>setMsg("הועתק 📋","good"),()=>setMsg(tEsc(t),"soft")); }catch(e){ setMsg(tEsc(t),"soft"); } }
/** פותח טיוטת מייל בתוכנת המייל של המכשיר, רק אם הוקלדה כתובת תקינה. */
function feedbackMail(){ const a=(document.getElementById("fbm").value||"").trim(); if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(a)){ setMsg("נא לכתוב כתובת מייל תקינה.","soft"); return; } location.href="mailto:"+encodeURIComponent(a).replace("%40","@")+"?subject="+encodeURIComponent("משוב על המסע של ינשופי")+"&body="+encodeURIComponent(feedbackText()); }
/** המספרים שלי: רק מה ששמור במכשיר. */
function showMyNumbers(){
  const w=waWords(), st=CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag&&chState(c)==="done").length; BACK="showMyNumbers()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showAbout()">→ אחורה</button><span class="hint">המספרים שלי</span><span></span></div>
    <div class="card"><ul style="line-height:2.1;font-size:1.1em"><li>⭐ כוכבים: <b>${save.total||0}</b></li><li>📅 ימי למידה: <b>${(save.days||[]).length}</b></li><li>🔥 ברצף עכשיו: <b>${streak()}</b></li><li>🔤 מילים בתרגול: <b>${w.seen}</b>, חזקות: <b>${w.strong}</b></li><li>🗺️ תחנות שהושלמו: <b>${st}</b></li></ul>
    <p class="hint">המספרים האלה נשמרים רק במכשיר. הם לא נשלחים לאף מקום.</p></div>`;
}
;
/* ---- js/18av-gradual-hints.js ---- */
/* 18av-gradual-hints.js: רמזים מדורגים בחידון הכללי (סעיף 14.2 בתוכנית עבודה 2). אחרי טעות ראשונה מופיעה האות הראשונה של התשובה, ואחרי טעות שנייה גם מספר האותיות.
   עובד רק כשהתשובה הנכונה היא מילה באנגלית. עוטף את qzPick בלי לשנות אותו. לא נשמר ולא נשלח. נטען אחרי 18al. */
(function(){ const base=qzPick;
  qzPick=function(b,i){
    const it=QZ&&QZ.items[QZ.i], fresh=it&&!QZ.tried; if(fresh) QZ.wn=0; const r=base.apply(this,arguments);
    if(it&&i!==it.ans){ const a=String(it.opts[it.ans]); if(/^[A-Za-z][A-Za-z' -]*$/.test(a)){ QZ.wn=(QZ.wn||0)+1;
      const h=`<br><span style="font-weight:normal">💡 רמז: האות הראשונה היא <bdi class="en"><b>${a[0].toUpperCase()}</b></bdi>${QZ.wn>=2?`, ויש <b>${a.replace(/[ '-]/g,"").length}</b> אותיות`:""}.</span>`;
      const m=document.getElementById("msg"); if(m&&!/^לא יודעת/.test(m.textContent||"")) m.innerHTML+=h; } }
    return r; };
})();
;
/* ---- js/18aw-calm-lists.js ---- */
/* 18aw-calm-lists.js: מסך רגוע. רשימה ארוכה מוצגת במנות: כמה פריטים ראשונים, והשאר מאחורי כפתור "עוד".
   סיבה: לתלמידים שאנגלית מפחידה אותם, וללקות ראייה, מסך עם עשרות שורות הוא מאמץ כבר בהתחלה.
   הפונקציות: foldList (רשימת HTML), foldTable (טבלה). הסגנון של הכפתור ב-css/comfort.css (moreList). */

/** מחזיר את n הפריטים הראשונים של items (מערך מחרוזות HTML), ואת השאר בתוך פתיחה "עוד כמה". */
function foldList(items, n, noun){
  if(items.length<=n+2) return items.join("");
  const rest=items.slice(n);
  return items.slice(0,n).join("")+`<details class="moreList"><summary>➕ עוד ${rest.length} ${noun||"פריטים"}</summary>${rest.join("")}</details>`;
}
/** טבלה עם כותרת head (HTML של שורת כותרות) ושורות rows: n שורות ראשונות, והשאר בטבלה שנייה מאחורי כפתור "עוד". */
function foldTable(head, rows, n, noun, style){
  const tbl=r=>`<div style="overflow-x:auto"><table style="${style||"margin:8px auto;border-collapse:collapse;min-width:300px"}">${head}${r.join("")}</table></div>`;
  if(rows.length<=n+2) return tbl(rows);
  const rest=rows.slice(n);
  return tbl(rows.slice(0,n))+`<details class="moreList"><summary>➕ עוד ${rest.length} ${noun||"שורות"}</summary>${tbl(rest)}</details>`;
}
;
/* ---- js/19-boot.js ---- */
/* 19-boot.js: טעינת התוכן הנוסף, הפעלה, "יש עוד למטה" וניווט אחורה וקדימה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ טעינת התוכן מהקבצים הנוספים: כל השלבים פתוחים ============ */
(function mergeMore(){
  const ML=window.MORE_LEVELS||{};
  // שלבים חדשים שנכנסים באמצע (שדה after = אחרי איזה שלב), בלי לשנות את הקיימים
  (window.NEW_LEVELS||[]).forEach(n=>{ if(LEVELS.some(L=>L.id===n.id)) return;
    const {after,...nl}=n, at=LEVELS.findIndex(x=>x.id===after); LEVELS.splice(at<0?LEVELS.length:at+1,0,nl); });
  (window.MORE_EXTRA_PAIRS||[]).forEach(p=>{ if(!EXTRA_PAIRS.some(x=>x.a===p.a&&x.b===p.b)) EXTRA_PAIRS.push(p); });
  LEVELS.forEach(L=>{ const m=ML[L.id]; if(m){ Object.assign(L,m); L.ready=true; if(m.irreg) Object.assign(IRREG,m.irreg); } });
  // אוצר מילים מורחב: מילים בודדות אחרות מהמילים שבמשפטים
  const RW=window.LEVEL_REWRITE||{}; LEVELS.forEach(L=>{ const r=RW[L.id]; if(r){ const {irreg,...rest}=r; Object.assign(L,rest); if(irreg){ L.irreg=Object.assign({},L.irreg||{},irreg); Object.assign(IRREG,irreg); } } });
  // החלפת מילים בודדות בשלבים (station-word-patches.js): מילים שחזרו בין תחנות מוחלפות במילים חדשות
  Object.entries(window.WORD_PATCH||{}).forEach(([id,map])=>{ const L=LEVELS.find(x=>x.id===id); if(!L||!L.words) return; L.words=L.words.map(w=>map[w[0]]||w); });
  Object.entries(window.WSND_PATCH||{}).forEach(([id,m])=>{ const L=LEVELS.find(x=>x.id===id); if(L) L.wsnd=Object.assign({},L.wsnd||{},m); });
  // מילים שנוספו לשלבים (station-words-added.js), רק אם עוד לא היו בשלב
  Object.entries(window.WORD_ADD||{}).forEach(([id,add])=>{ const L=LEVELS.find(x=>x.id===id); if(!L||!L.words) return; add.forEach(w=>{ if(!L.words.some(x=>x[0]===w[0])) L.words.push(w); }); });
  // משפטים ופסקאות שנבנו מחדש לתחנות התנועות (station-word-patches.js)
  Object.entries(window.SENT_REWRITE||{}).forEach(([id,o])=>{ const L=LEVELS.find(x=>x.id===id); if(L) Object.assign(L,o); });
  // משפט בודד ביחידה (games-level-fit.js): R<מספר> = משפט קצר, P<מספר> = משפט בפסקה
  Object.entries(window.SENT_PATCH||{}).forEach(([id,m])=>{ const L=LEVELS.find(x=>x.id===id); if(!L) return;
    Object.entries(m).forEach(([k,v])=>{ const arr=k[0]==="R"?L.reads:L.para, i=+k.slice(1); if(arr&&arr[i]) arr[i]=[v[0],v[1]].concat(arr[i].slice(2)); }); });
  // משפט טבעי אחד בסוף תחנות מתקדמות (sentences-natural-advanced.js), רק אם עוד אין אותו
  Object.entries(window.SENT_EXTRA||{}).forEach(([id,list])=>{ const L=LEVELS.find(x=>x.id===id); if(!L||!L.reads) return; list.forEach(s=>{ if(!L.reads.some(r=>r[0]===s[0])) L.reads.push(s); }); });
  Object.entries(window.MORE_SENT_HE||{}).forEach(([k,v])=>{ if(!SENT_HE[k]) SENT_HE[k]=v; });
  // מילים עם כמה משמעויות (gloss-multi-meaning.js): הפירוש החדש מחליף את הישן ביחידות ובתחנות המתקדמות
  const GP=window.GLOSS_PATCH||{};
  LEVELS.forEach(L=>(L.words||[]).forEach(w=>{ if(GP[w[0]]) w[1]=GP[w[0]]; }));
  Object.values(window.VOCAB||{}).forEach(L=>L.forEach(w=>{ if(GP[w[0]]) w[1]=GP[w[0]]; }));
  (window.MORE_PAIRS||[]).forEach(g=>{ if(!PAIRS.some(p=>p.join()===g.join())) PAIRS.push(g); });
  Object.entries(window.MORE_TWIN||{}).forEach(([k,v])=>{ if(!TWIN_HE[k]) TWIN_HE[k]=v; });
  const used=new Set(Object.values(PIC).map(v=>v[0]));
  Object.entries(window.MORE_PIC||{}).forEach(([k,v])=>{ if(!PIC[k] && !used.has(v[0])){ PIC[k]=v; used.add(v[0]); } });
  MAGIC_WORDS=null;
  // דקדוק מתקדם מצטרף לנושאים של דקדוקה
  (window.ADV_GRAMMAR||[]).forEach(t=>{ window.GRAMMAR_TOPICS=window.GRAMMAR_TOPICS||[]; if(!window.GRAMMAR_TOPICS.some(x=>x.id===t.id)) window.GRAMMAR_TOPICS.push(t); });
  if(window.applyGrammarMore) window.applyGrammarMore(GNAME);   // הרחבות הדקדוק (data/grammar-more-*.js)
  Object.assign(GNAME,{future:["עתיד","will · going to","🔮"],perfect:["הווה מושלם","have done · since · for","🕰️"],passive:["סביל","is made · was built","🏭"],
    cond:["משפטי תנאי","if ... will · if ... would","🔀"],rel:["משפט זיקה","who · which · that · where","🔗"],reported:["דיבור עקיף","he said that...","💬"],
    modal:["חייב, כדאי, אולי","must · should · might","🚦"],gerund:["to או ing","want to · enjoy -ing","🎯"]});
})();
applyPresets();
if(save.wallet===undefined) save.wallet=save.total||0; // כוכבים שנאספו עד היום הופכים גם לאוכל
{ const b=document.getElementById("muteb"); if(b) b.textContent=save.mute?"🔕":"🔔"; }
// איפה אנחנו עכשיו: כדי שכפתור טולי יופיע רק בתרגילים, ושטולי תדע במה לעזור
{ const set=(name,val)=>{ const f=window[name]; if(typeof f!=="function") return;
    window[name]=function(...a){ ACTIVE=val; tuliMiss=0; closePeek(); document.body.classList.toggle("hasTuli",!!val); return f.apply(this,a); }; };
  set("startLevel","level"); set("startGrammar",null); set("startGrTopic","grammar"); set("startTuliQuiz","tuli");
  ["startMemory","startMissing","startBaskets","startBalloons","startBuild","startPyramid","startSL","startPairs","startQuiz"].forEach(n=>set(n,n));
  ["goMap","showGames","showNest","showWardrobe","showAlbum","showBank","showWheel","showBridge","showRS","showStation","showGuide","showTools","showSimFile"].forEach(n=>set(n,null));
  // יוצאים מהתחנה (למפה, לתחנה אחרת או לגן המשחקים): המשחקים חוזרים לקחת מילים מכל מה שנלמד
  ["goMap","showGames","showStation","stationIntro","showTexts","showBank","showTools"].forEach(n=>{ const f=window[n]; if(typeof f!=="function") return;
    window[n]=function(...a){ SCOPE_W=null; SCOPE_SET=null; return f.apply(this,a); }; });
}
if(location.hostname==="localhost" && location.hash==="#export"){ history.replaceState(null,"",location.pathname); setTimeout(sendToWeb,800); }
/* ============ "יש עוד למטה": פתק קופץ כשמשהו חשוב מתחבא מתחת לקצה המסך ============ */
let moreT=null;
/** מציג כפתור "יש עוד למטה" כשתוכן חשוב מוסתר מתחת לקצה המסך. */
function checkMore(){
  let p=document.getElementById("morepill");
  const tw=document.querySelector("#app .twin"), below=el=>el.getBoundingClientRect().top > innerHeight-60;
  let target=null, label="";
  if(!document.querySelector(".pop")){
    if(tw && below(tw)){ target=tw; label="👇 יש עוד למטה"; }
    else if(ACTIVE && document.documentElement.scrollHeight-(scrollY+innerHeight) > 160){ target="end"; label="👇 יש עוד למטה"; }
  }
  if(!target){ if(p) p.remove(); return; }
  if(!p){ p=document.createElement("button"); p.id="morepill"; p.className="morepill"; document.body.appendChild(p); }
  if(p.textContent!==label) p.textContent=label;
  p.onclick=()=>{ if(target==="end") window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"});
    else target.scrollIntoView({behavior:"smooth",block:"center"}); };
}
/** קורא ל-checkMore אחרי הפסקה קצרה, כדי לא להריץ אותו בכל גלילה. */
function checkMoreSoon(){ clearTimeout(moreT); moreT=setTimeout(checkMore,250); }
window.addEventListener("scroll",checkMoreSoon,{passive:true}); window.addEventListener("resize",checkMoreSoon);
new MutationObserver(checkMoreSoon).observe(document.getElementById("app"),{childList:true,subtree:true});
document.addEventListener("click",checkMoreSoon);
/* ============ אחורה, קדימה ורענון: כל מסך מקבל כתובת משלו ============ */
let NAV_DEPTH=0, NAV_RESTORING=false;
const NAV_FNS=["goMap","startLevel","startPairs","showNest","showBank","startQuiz","showGames","startMemory","startMissing","startBaskets",
  "startBalloons","startBuild","startPyramid","startGrammar","startGrTopic","startSL","showAlbum","showShop","showWardrobe","showWheel",
  "startTuliQuiz","showBridge","showRS","startText","showLetters","startLGame","startNonsense","startSoundBox","startChain","startSort",
  "showChants","startChant","startCards","startPhraseCards","startPhraseMatch","startMeaning","startComplete","startConnect","startRestate","stationIntro","showStation",
  "showGuide","showTools","showIntroG","showTexts","showSimFile","startStationTest","startPlacement","startTodayReview","startConfusionPractice","showWhereAmI","showDaily","showProgressFile","startTypeGrammar","showListening","startListen","showTeacherGuide","showReport","showLifeWords","lifeTopic","showHomo","homoList","showIntonation","intonLesson","showMini","miniTopic","showWriteSpeak","startTyped","showWriting","writeTask","showSpeaking","speakTask","showPrintList","showTeacherWords","teacherQuiz","showTeacherText","showMemory","showMnemonics","showWordGarden","showMistakes","showExplainOwl","showSupported","showLevels","showLevel","showOpposites","oppList","oppQuiz","showIrregular","irrQuiz","startVocabTest","showPrintBand","showTeacherEdits","showFun","showTwisters","startRiddles","showJokes","startDetective","showMadlib","madlibBuild","startMarket","showComic","comicQuiz","startEscape","startHangman","hmPick","startWordSearch","wsTap","wsCheck","wsClear","startBingo","bingoNext","bingoTap","showReal","showSituation","situationQuiz","startSpoken","startRealRead","showIdioms","idiomQuiz","showRoots","rootQuiz","showStory","storyQ","showPoem","showComfort","calmSet","rs2Set","showSessionStart","sessionGo","showSessionEnd","sessionSave","showGoal","showCertificate","showAchievement","achDownload","showReminder","reminderDownload","showTransfer","showOffline","offlineGet","showClass","showExitTicket","showToolPick","showPrintBingo","showPrintFlash","showScoreboard","showParentSheet","showTaskBuilder","taskCopy","showFluency","fluAdd","showUnitNotes","showPortfolio","recToggle","showWelcome","showAbout","showWhatsNew","showTracks","showOnePager","showShareCard","shareDownload","showPilotKit","showFeedback","feedbackCopy","feedbackMail","showMyNumbers"];
/** כתובת של מסלול: המפה בלי תוספת, אחרת #s= עם המסלול. */
function navURL(route){ return route[0]==="goMap" ? location.pathname+location.search : "#s="+encodeURIComponent(JSON.stringify(route)); }
NAV_FNS.forEach(n=>{ const f=window[n]; if(typeof f!=="function") return;
  window[n]=function(...a){
    if(NAV_DEPTH>0) return f.apply(this,a); // מסך שנפתח מתוך מסך אחר נחשב לאותו צעד
    let route=[n,...a.map(x=>(x===null||typeof x==="object"||typeof x==="function")?null:x)];
    if(n==="startLevel") route=[n,a[0]];               // ברענון לא מתחילים מחדש: חוזרים לאותה מילה
    if(n==="showIntroG") route=["intro",a[0],RUNS[a[1]]];
    NAV_DEPTH++; let r;
    try{ r=f.apply(this,a); } finally{ NAV_DEPTH--; }
    if(!NAV_RESTORING){ const u=navURL(route), now=location.pathname+location.search+location.hash;
      if(u!==now && !(route[0]==="goMap" && !location.hash)) history.pushState({route},"",u); }
    return r;
  };
});
/** משחזר מסך לפי מסלול (למשל אחרי חזרה בדפדפן או רענון). מסלול לא מוכר מחזיר למפה. */
function navRestore(route){
  NAV_RESTORING=true;
  try{
    if(route[0]==="intro"){ RUNS.push(route[2]); window.showIntroG(route[1],RUNS.length-1); }
    else if(NAV_FNS.includes(route[0]) && typeof window[route[0]]==="function") window[route[0]](...route.slice(1));
    else window.goMap();
  }catch(e){ try{ window.goMap(); }catch(_){} }
  finally{ NAV_RESTORING=false; }
  window.scrollTo(0,0);
}
/** בודק שמסלול מהכתובת (#s=) בנוי משם מסך מותר ומארגומנטים פשוטים בלבד (טקסט קצר, מספר או null). */
function validRoute(r){
  if(!Array.isArray(r) || r.length<1 || r.length>6 || typeof r[0]!=="string") return false;
  if(r[0]!=="intro" && !NAV_FNS.includes(r[0])) return false;
  return r.slice(1).every(x=>x===null || typeof x==="number" || (typeof x==="string" && x.length<=300));
}
/** קורא את המסלול מהכתובת. מסלול לא תקין או חסר מחזיר את המפה. */
function navFromHash(){
  if(location.hash.startsWith("#s=")){ try{ const r=JSON.parse(decodeURIComponent(location.hash.slice(3))); if(validRoute(r)) return r; }catch(e){} }
  return ["goMap"];
}
window.addEventListener("popstate", e=>{
  document.querySelectorAll(".pop").forEach(p=>p.remove());
  if(window.speechSynthesis) speechSynthesis.cancel();
  navRestore((e.state&&e.state.route)||navFromHash());
});
{ const r=navFromHash(); history.replaceState({route:r},"",navURL(r)); navRestore(r); }
;
/* ---- js/actions.js ---- */
/* actions.js: רשימת הפעולות שמותר להפעיל מ-data-act (בעזרת js/shared/action-dispatch.js).
   נוצר אוטומטית בידי tools/convert_handlers.py. אל תערכי ידנית: מריצים את הכלי מחדש.
   כל שם מחובר לפונקציה גלובלית באותו שם, בקישור מאוחר (כך שפונקציה שהוחלפה בהמשך הקוד תיקרא כפי שהיא). */
(function () {
  'use strict';
  var F = window.F = window.F || {};
  ['addMyPair', 'addToBank', 'bkPick', 'blPop', 'brChk', 'brNextStep', 'brPick', 'brReadAll', 'brSay', 'brSayHL', 'brSayLine', 'brSentNext', 'brStart', 'brStop', 'buyColor', 'buyItem', 'bwBack', 'bwPut', 'cardMark', 'chAll', 'chDone', 'chSay', 'closePeek', 'compareRec', 'continueHere', 'delMyPair', 'feed', 'gameEnd', 'goMap', 'grPick', 'graduate', 'ladderNext', 'lgPick', 'listenPick', 'manualAdd', 'memFlip', 'micTest', 'micTestSR', 'micTestStop', 'missPick', 'next', 'pairPick', 'paraMove', 'pickListen', 'prev', 'pyEnd', 'pyNext', 'pyStart', 'pyStop', 'quickPair', 'quizPick', 'qzPick', 'randomOutfit', 'removeFromBank', 'runAct', 'runIntro', 'selfOk', 'sendToWeb', 'setCol', 'setSkipIntro', 'setSkipStIntro', 'showAlbum', 'showBank', 'showBridge', 'showChants', 'showGames', 'showLetters', 'listenSet', 'showIntonation','intonLesson', 'intonPick', 'showMini','miniTopic','showWriteSpeak','startTyped','showWriting','writeTask','showSpeaking','speakTask','showPrintList','copyLink','showTeacherWords','teacherQuiz','showTeacherText','toggleProj','showMemory','showMnemonics','mnemQuiz','showWordGarden','showMistakes','showExplainOwl','startWeekly','showSupported','srStart','showLevels','showLevel','levelQuiz','showOpposites','oppList','oppQuiz','showIrregular','irrQuiz','startVocabTest','showPrintBand','showTeacherEdits','showFun','showTwisters','startRiddles','showJokes','startDetective','showMadlib','madlibBuild','startMarket','showComic','comicQuiz','startEscape','startHangman','hmPick','startWordSearch','wsTap','wsCheck','wsClear','startBingo','bingoNext','bingoTap','showReal','showSituation','situationQuiz','startSpoken','startRealRead','showIdioms','idiomQuiz','showRoots','rootQuiz','showStory','storyQ','showPoem','showComfort','calmSet','rs2Set','showSessionStart','sessionGo','showSessionEnd','sessionSave','showGoal','showCertificate','showAchievement','achDownload','showReminder','reminderDownload','showTransfer','showOffline','offlineGet','showProgressFile','showClass','showExitTicket','showToolPick','showPrintBingo','showPrintFlash','showScoreboard','showParentSheet','showTaskBuilder','taskCopy','showFluency','fluAdd','showUnitNotes','showPortfolio','recToggle','showWelcome','showAbout','showWhatsNew','showTracks','showOnePager','showShareCard','shareDownload','showPilotKit','showFeedback','feedbackCopy','feedbackMail','showMyNumbers','miniQuiz','showHomo','homoList', 'homoQuiz', 'showLifeWords','lifeTopic', 'lifeQuiz', 'showListening', 'showNest', 'showRS', 'showReport', 'showStation', 'showTeacherGuide', 'showTexts', 'showTools', 'showWardrobe', 'showWheel', 'showWhereAmI', 'slRoll', 'slSnake', 'speak', 'speakSlow', 'spinWheel', 'startChant', 'startGrTopic', 'startGrammar', 'startListen', 'startNonsense', 'startPairs', 'startQuiz', 'startText', 'startTuliQuiz', 'startTypeGrammar', 'toggleCh', 'toggleMute', 'tourAgain', 'tryColor', 'tuliHelp', 'tuliPick', 'tuliSentence', 'tuliWord', 'ungraduate', 'wordTip', 'zoom'].forEach(function (name) {
    F[name] = function () { return window[name].apply(window, arguments); };
  });
})();
;
/* ---- js/a11y-boot.js ---- */
/* a11y-boot.js: שיפורי נגישות לאתר שבונה את המסכים בזמן ריצה (innerHTML).
   1. מסמן lang="en" על טקסט אנגלי (class="en"), כדי שקורא מסך יקריא אותו באנגלית.
   2. הופך רכיבים לחיצים שאינם כפתורים (span, div עם onclick) לכפתורים שאפשר להגיע אליהם במקלדת.
   3. הופך אזורי הודעה (class="msg") ל-aria-live, כדי שנכון/שגוי יוכרזו בקול.
   נטען אחרי כל קבצי המשחק. עוקב אחרי שינויים במסמך. */
(function () {
  'use strict';

  /** מסמן שפה והכרזות על כל מה שנוסף לדף. */
  function mark(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.en:not([lang])'), function (el) { el.setAttribute('lang', 'en'); });
    Array.prototype.forEach.call(root.querySelectorAll('.msg:not([aria-live])'), function (el) { el.setAttribute('aria-live', 'polite'); });
  }

  /** כשהמסך מצויר מחדש והפוקוס אבד (הכפתור שנלחץ נמחק), מחזיר אותו לכותרת המסך החדש.
      בלי זה משתמש מקלדת מוצא את עצמו בראש הדף אחרי כל לחיצה על כפתור במשחק. */
  function restoreFocus() {
    var app = document.getElementById('app');
    var a = document.activeElement;
    if (!app || (a && a !== document.body && document.body.contains(a))) return;
    var target = app.querySelector('h1, h2, h3') || app;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  mark(document);
  A11y.upgradeClickables(document.body);

  if (window.MutationObserver) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; mark(document); restoreFocus(); }, 40);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
;
/* ---- js/a11y-popups.js ---- */
/* a11y-popups.js: נגישות לחלונות הקופצים של המשחק (div.pop: טולי, רגע של נשימה, חגיגה, בדיקת מיקרופון).
   כל חלון מקבל תפקיד dialog ושם, הפוקוס עובר פנימה, Tab נשאר בתוכו, Esc סוגר, ובסגירה הפוקוס חוזר לכפתור שפתח.
   נטען אחרי a11y-boot.js. תלוי ב-A11y.trapFocus (js/shared/a11y-helpers.js). */
(function () {
  'use strict';

  var open = [];   // חלונות פתוחים: {pop, release}

  /** שם נגיש לחלון: הכותרת הראשונה שבתוכו, או "חלון". */
  function labelOf(pop) {
    var h = pop.querySelector('h1, h2, h3, h4');
    return (h && h.textContent.trim()) || 'חלון';
  }

  /** סוגר חלון. חלון בדיקת המיקרופון משחרר גם את המיקרופון דרך הפונקציה של המשחק. */
  function closePop(pop) {
    if (pop.classList.contains('mict') && typeof micTestStop === 'function') { micTestStop(); return; }
    pop.remove();
  }

  /** מכין חלון חדש: תפקיד, שם, פוקוס פנימה, Esc סוגר, ו-Tab נשאר בפנים. */
  function enhance(pop) {
    if (open.some(function (o) { return o.pop === pop; })) return;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-modal', 'true');
    pop.setAttribute('aria-label', labelOf(pop));
    open.push({ pop: pop, release: A11y.trapFocus(pop, function () { closePop(pop); }) });
  }

  /** חלון שנסגר: משחרר את המלכודת ומחזיר את הפוקוס לכפתור שפתח אותו. */
  function sweepClosed() {
    open = open.filter(function (o) {
      if (o.pop.isConnected) return true;
      o.release();
      return false;
    });
  }

  /** רק div.pop שהוא ילד ישיר של body הוא חלון (בלון שפוצץ מקבל גם הוא class="pop"). */
  function isPopup(node) {
    return node.nodeType === 1 && node.tagName === 'DIV' && node.classList.contains('pop') && node.parentNode === document.body;
  }

  if (!window.MutationObserver || !window.A11y) return;
  new MutationObserver(function (records) {
    records.forEach(function (r) {
      Array.prototype.forEach.call(r.addedNodes, function (n) { if (isPopup(n)) enhance(n); });
    });
    sweepClosed();
  }).observe(document.body, { childList: true });
})();
