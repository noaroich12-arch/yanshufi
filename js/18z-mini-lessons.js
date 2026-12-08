/* 18z-mini-lessons.js: שיעורים קטנים עם הסבר, כרטיסים וחידון (שלבים 5.4 ו-6.8 בתוכנית עבודה 2): "חברים מטעים" ו"איך קוראים מספרים, שעות ותאריכים".
   הנתונים: js/data/mini-numbers.js ו-mini-false-friends.js (window.MINI_LESSONS). שורה = [מה כתוב, מה מושמע/הפירוש הנכון, טעות 1, טעות 2, הערה].
   כרטיסים וחידון נבנים כמו בפינת "מילים מהחיים" (18w): החידון משתמש ב-startQZ. כניסה: אריח בגן המשחקים. save.mini[מזהה] = הציון הכי טוב. */
/** מסך רשימת השיעורים הקטנים. */
function showMini(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const best=save.mini||{}, L=window.MINI_LESSONS||[];
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">עוד לשפה</span><span></span></div>
    <div class="card">${owlSay("שיעורים קצרים על דברים שמבלבלים: איך קוראים מספרים ושעות, ומילים שנראות כמו עברית אבל אומרות משהו אחר 🌟")}
    <div class="tiles" style="margin-top:14px">${L.map((t,i)=>`<button class="tile" style="background:#e6f3ff" data-act="miniTopic(${i})"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${t.rows.length} פריטים${best[t.id]!=null?` · ✓ חידון: ${best[t.id]}`:""}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס של פריט אחד: מה כתוב, כפתור שמיעה, ההסבר וההערה. */
function miniCard(r,sayShow){
  return `<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><div class="row" style="justify-content:flex-start;gap:10px;align-items:center">
    <button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),sayShow?r[0]:r[1])}">🔊 <bdi class="en">${r[0]}</bdi></button><b>${sayShow?r[1]:`<bdi class="en">${r[1]}</bdi>`}</b></div>
    <div style="margin-top:6px">${r[4]}</div></div>`;
}
/** דף שיעור: הסבר, כפתור חידון וכל הכרטיסים. */
function miniTopic(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=MINI_LESSONS[i]; BACK=`miniTopic(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMini()">→ לכל השיעורים</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card">${owlSay(t.intro)}<div class="row"><button class="btn" data-act="miniQuiz(${i})">🎯 חידון</button></div>${t.rows.map(r=>miniCard(r,t.sayShow)).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון על שיעור i: עד 10 שאלות, קודם מה שעוד לא הוצג. הטעויות הן שתי האפשרויות השגויות בשורה. */
function miniQuiz(i){
  const t=MINI_LESSONS[i], pick=freshPick("mini-"+t.id,t.rows,Math.min(10,t.rows.length),r=>r[0]);
  const items=pick.map(r=>({show:`<div class="bigword"><bdi class="en">${r[0]}</bdi></div><p>${t.ask}</p>`,opts:[r[1],r[2],r[3]],ans:0,say:t.sayShow?r[0]:r[1],x:r[4]}));
  startQZ({title:`${t.e} ${t.he}`,sis:"zichrona",again:`miniQuiz(${i})`,back:`miniTopic(${i})`,items,
    onEnd:()=>{ save.mini=save.mini||{}; save.mini[t.id]=Math.max(save.mini[t.id]||0,QZ.good); persist(); },
    intro:"אפשר ללחוץ על 🔊 ולשמוע. טעות היא חלק מהלימוד 🙂"});
}
