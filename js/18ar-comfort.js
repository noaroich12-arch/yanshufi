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
