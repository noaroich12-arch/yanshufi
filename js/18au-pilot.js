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
