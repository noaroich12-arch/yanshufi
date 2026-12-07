/* 18o-daily-practice.js: כפתור "תרגול יומי" (שלב 5.2). שלוש משימות קצרות ליום: חזרה על מילים שהגיע זמנן, יחידה חדשה, וטקסט קצר.
   המשימות נקבעות פעם אחת בכל יום ונשמרות ב-save.daily = {day, steps:[{id, t, arg}], done:[id...], rewarded}.
   כשמשימה נגמרת (חזרה: סוף משחק החזרה, יחידה: levelCompleted, טקסט: brFinish) נקראת dailyMark(id). כשכל המשימות נעשו: חגיגה קטנה ו-2 כוכבים.
   משתמש ב-srsDue (18m), curChapter, chLevels (15), maxWorld (13), txDone (13), startLevel, startText. סקריפט רגיל (לא מודול). */

/** מצב היום: אם התחיל יום חדש, מתחילים רשימה חדשה. */
function dailyState(){
  const d=dayNum();
  if(!save.daily || save.daily.day!==d) save.daily={day:d,steps:null,done:[],rewarded:false};
  return save.daily;
}
/** בונה את משימות היום לפי מה שיש: מילים לחזרה, יחידה הבאה בתחנה הנוכחית, וטקסט שעוד לא נקרא. */
function dailyBuildSteps(){
  const steps=[], due=srsDue().length, c=curChapter();
  if(due) steps.push({id:"review",t:`חזרה על ${Math.min(10,due)} מילים`});
  if(c.kind==="letters") steps.push({id:"unit",t:"האותיות: עוד תרגול קטן",arg:"letters"});
  else { const nx=chLevels(c).find(([L])=>!(save.stars[L.id]||0)); if(nx) steps.push({id:"unit",t:`יחידה חדשה: ${nx[0].title}`,arg:nx[1]}); }
  const w=Math.max(maxWorld(),c.w||0), tx=(window.TEXTS||[]).find(t=>t.w<=w && !txDone(t.id));
  if(tx) steps.push({id:"text",t:`טקסט קצר: ${tx.t}`,arg:tx.id});
  return steps;
}
/** מסמן משימה שנגמרה, ובסיום כל המשימות נותן פרס. */
function dailyMark(id){
  const st=dailyState(); if(!st.steps || st.done.includes(id) || !st.steps.some(s=>s.id===id)) return;
  st.done.push(id);
  if(!st.rewarded && st.steps.every(s=>st.done.includes(s.id))){ st.rewarded=true; earn(2,true); setTimeout(()=>toast("🌿 תרגול היום הושלם! +2 ⭐"),600); }
  persist();
}
/** מפעיל משימה. */
function dailyRun(s){
  if(s.id==="review") startTodayReview();
  else if(s.id==="unit") { if(s.arg==="letters") showLetters(); else startLevel(s.arg); }
  else startText(s.arg,"full");
}
/** כפתור "תרגול יומי" לדף הראשי ולמסך "איפה אני". */
function dailyBtn(){
  const st=dailyState(), all=st.steps&&st.steps.length&&st.steps.every(s=>st.done.includes(s.id));
  return `<button class="btn alt" data-act="${act(()=>showDaily())}">🌿 תרגול יומי${all?" ✓":""}</button>`;
}
/** מסך "תרגול יומי": רשימת המשימות של היום ומה כבר נעשה. */
function showDaily(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showDaily()";
  const st=dailyState(); if(!st.steps){ st.steps=dailyBuildSteps(); persist(); }
  const all=st.steps.length && st.steps.every(s=>st.done.includes(s.id));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">🌿 תרגול יומי</span><span></span></div>
    <div class="card">${owlSay(all?"איזה יום! 🎉 סיימת את כל התרגול של היום. אפשר להמשיך לשחק, ואפשר לנוח.":st.steps.length?"הנה התרגול הקצר של היום. אפשר לעשות את המשימות בכל סדר, וגם רק חלק מהן.":"אין היום משימות קבועות. אפשר לשחק בגן המשחקים או לקרוא טקסט.")}
      ${st.steps.map(s=>{ const d=st.done.includes(s.id); return `<p style="margin:10px 0;font-size:1.15em"><b style="color:${d?"#14532d":"#555"}">${d?"✓":"○"}</b> ${s.t} ${d?"":`<button class="btn alt" style="margin-inline-start:8px" data-act="${act(()=>dailyRun(s))}">להתחיל</button>`}</p>`; }).join("")}
      <div class="row"><button class="btn ghost" data-act="showWhereAmI()">📍 איפה אני</button><button class="btn ghost" data-act="showGames()">🎪 לגן המשחקים</button></div></div>`;
  window.scrollTo(0,0);
}
