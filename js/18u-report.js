/* 18u-report.js: שלב 9.7. "דוח להדפסה": עמוד אחד שמסכם מה נלמד, אילו מילים וצלילים חוזרים כטעות, והמלצה להמשך.
   הנתונים מ-save (leit, stTest, gramDone, listen, pron, tx, days) ומהפונקציות waWords, chState, curChapter (18n, 15). ההדפסה: window.print, והעיצוב ב-css/report.css (@media print). */
const REPORT_PRON_NAMES = {th:"th (בין השיניים)",sh:"sh",ch:"ch",wv:"w ו-v",ng:"ng",h:"h בהתחלה",end:"סוף מילה",mid:"צליל באמצע מילה",vowel:"תנועות"};
/** שורות הדוח: מה למדה. */
function reportLearned(){
  const chs=CHAPTERS.filter(c=>c.id&&!c.future), done=chs.filter(c=>chState(c)==="done"), w=waWords();
  const tx=(window.TEXTS||[]), g=Object.keys(save.gramDone||{}).length, ls=Object.keys(save.listen||{}).length;
  return `<li>תחנות שהושלמו: <b>${done.length}</b> מתוך ${chs.length}${done.length?` (${done.map(c=>c.t).join(", ")})`:""}</li>
    <li>מילים שנפגשו בתרגול: <b>${w.seen}</b>, מהן חזקות: <b>${w.strong}</b></li>
    <li>טקסטים שנקראו: <b>${tx.filter(t=>txDone(t.id)).length}</b> מתוך ${tx.length}</li>
    <li>נושאי דקדוק שתורגלו: <b>${g}</b></li><li>פסקאות הבנת הנשמע: <b>${ls}</b> מתוך ${(window.LISTEN||[]).length}</li>
    <li>משימות כתיבה: <b>${Object.values(save.write||{}).filter(x=>x.done).length}</b> מתוך ${(window.WRITE_TASKS||[]).length}, משימות דיבור: <b>${Object.keys(save.speak||{}).length}</b> מתוך ${(window.SPEAK_TASKS||[]).length}</li>
    <li>ימי למידה: <b>${(save.days||[]).length}</b>, כוכבים: <b>${save.total||0}</b></li>`;
}
/** טעויות חוזרות: מילים חלשות וצלילים בהגייה. */
function reportMistakes(){
  const w=waWords().weak.slice(0,10), p=Object.entries(save.pron||{}).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<p><b>מילים שכדאי לחזק:</b> ${w.length?w.map(x=>`<bdi class="en">${x}</bdi>`).join(", "):"אין כרגע"}</p>
    <p><b>צלילים שהיו קשים בהגייה:</b> ${p.length?p.map(([k,n])=>`${REPORT_PRON_NAMES[k]||k} (${n} פעמים)`).join(", "):"עוד לא נאספו נתונים"}</p>`;
}
/** המלצה להמשך: תחנה נוכחית, חזרה על מילים, וצליל להתמקד בו. */
function reportAdvice(){
  const cur=curChapter(), w=waWords(), due=srsDue().length, top=Object.entries(save.pron||{}).sort((a,b)=>b[1]-a[1])[0];
  const items=[`להמשיך בתחנה <b>${cur.t}</b>.`];
  if(due) items.push(`לעשות את <b>חזרה להיום</b>: ${due===1?"מחכה מילה אחת":`מחכות ${due} מילים`}.`);
  else if(w.weak.length) items.push(`לחזור על המילים החלשות (${w.weak.length}) בעזרת "המילים שלי".`);
  if(top) items.push(`להתאמן על הצליל <b>${REPORT_PRON_NAMES[top[0]]||top[0]}</b> עם הקלטת הקול והשוואה.`);
  items.push("15 עד 20 דקות ביום, ובכל פעם להתחיל בחזרה קצרה.");
  return `<ul>${items.map(i=>`<li>${i}</li>`).join("")}</ul>`;
}
/** מסך הדוח. */
function showReport(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showReport()";
  const d=new Date().toLocaleDateString("he-IL");
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="showWhereAmI()">→ איפה אני</button><span class="hint">דוח להדפסה</span><span></span></div>
    <div class="card report"><h2>דוח התקדמות: המסע של ינשופי</h2><p class="hint" style="text-align:right">תאריך: ${d}</p>
      <h3>מה נלמד</h3><ul>${reportLearned()}</ul><h3>מילים לפי רמה</h3>${typeof reportLevelsHTML==="function"?reportLevelsHTML():""}<h3>טעויות חוזרות</h3>${reportMistakes()}<h3>המלצה להמשך</h3>${reportAdvice()}</div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button><button class="btn ghost" data-act="showWhereAmI()">חזרה</button></div>`;
  window.scrollTo(0,0);
}
