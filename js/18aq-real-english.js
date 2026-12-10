/* 18aq-real-english.js: אנגלית מהחיים (שלב 16 בתוכנית עבודה 2): שיחות במצבים, אנגלית מדוברת, קריאה מהעולם, ביטויים, שורשים, סיפור בהמשכים ושירי ילדים.
   הנתונים: js/data/real-english.js. חידונים ב-startQZ עם freshPick. אין ציון מפחיד, ובכל מסך קריאה יש הקלטה עצמית (recBtn). כניסה: אריח בגן המשחקים (showReal). נטען אחרי 18ap. */
const REAL_TILES = [["showSituation(0)","🍽️","שיחות במצבים","מסעדה, רופא, טלפון ועוד"],["startSpoken()","💬","אנגלית מדוברת","gonna, wanna, lol"],["startRealRead()","📋","קריאה מהעולם","שלטים, הוראות והודעות"],
  ["showIdioms()","🎭","ביטויים","a piece of cake"],["showRoots()","🌱","שורשים וחלקי מילים","spect, port, dict"],["showStory(0)","📚","סיפור בהמשכים","המפתח האבוד"],["showPoem(0)","🎵","שירי ילדים","שירים מסורתיים"]];
/** מסך הכניסה. */
function showReal(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">אנגלית מהחיים</span><span></span></div>
    <div class="card">${owlSay("אנגלית כמו שפוגשים אותה בחוץ: בשיחה, בשלט ובהודעה 🌍")}<div class="tiles" style="margin-top:14px">${REAL_TILES.map(t=>`<button class="tile" style="background:#e9f7ee" data-act="${t[0]}"><span class="e">${t[1]}</span><b>${t[2]}</b><span class="hint">${t[3]}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כפתור הקראה קטן. */
const realSay=(t)=>`<button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),t)}">🔊</button>`;
/** שיחה במצב i: קוראים את השורות, מקליטים תפקיד, ואז חידון "מה אומרים?". */
function showSituation(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const n=REAL_SITUATIONS.length, s=REAL_SITUATIONS[i%n]; BACK=`showSituation(${i%n})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">${s.e} ${s.t}</span><span></span></div>
    <div class="card">${owlSay("קוראים את השיחה. אפשר להקליט את התפקיד שלך (השורות הימניות).")}
    ${s.lines.map(l=>`<div class="row" style="justify-content:${l[0]?"flex-start":"flex-end"}"><span class="card en" style="direction:ltr;margin:4px;padding:8px 14px;max-width:85%">${l[1]} ${realSay(l[1])}<br><span class="hint" style="direction:rtl">${l[2]}</span></span></div>`).join("")}
    <div class="row">${recBtn(()=>s.lines.filter(l=>!l[0]).map(l=>l[1]).join(" "))}<button class="btn" data-act="${act((j)=>situationQuiz(j),i%n)}">🎯 מה אומרים?</button></div>
    <div class="row">${REAL_SITUATIONS.map((x,k)=>`<button class="btn ghost" data-act="${act((j)=>showSituation(j),k)}">${x.e}</button>`).join("")}</div><div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
/** חידון של המצב: שואלים משפט ובוחרים תשובה מתאימה. */
function situationQuiz(i){
  const s=REAL_SITUATIONS[i];
  startQZ({title:`${s.e} ${s.t}`,sis:"otiya",again:`situationQuiz(${i})`,back:`showSituation(${i})`,items:s.q.map(q=>({show:`<p class="en" style="font-size:1.35em">${q[0]}</p><p>מה עונים?</p>`,opts:[q[1],q[2],q[3]],ans:0,en:true,say:q[0],sayAfter:q[1],x:`<bdi class="en">${q[1]}</bdi>`}))});
}
/** חידון אנגלית מדוברת: מה הצורה המלאה? */
function startSpoken(){
  const rows=freshPick("real-spoken",REAL_SPOKEN,8,r=>r[0]);
  const items=rows.map(r=>({show:`<div class="bigword">${r[0]}</div><p class="en">${r[3]}</p><p>מה הצורה המלאה?</p>`,opts:[r[1],...pickN(REAL_SPOKEN.map(x=>x[1]).filter(h=>h!==r[1]),2)],ans:0,en:true,say:r[3],x:`<bdi class="en">${r[0]} = ${r[1]}</bdi><br>${r[2]}`,sayAfter:r[3]}));
  startQZ({title:"💬 אנגלית מדוברת",sis:"otiya",again:"startSpoken()",back:"showReal()",items,intro:"בדיבור ובהודעות מקצרים. כותבים כך בהודעות, ולא במבחן ולא במכתב רשמי."});
}
/** חידון קריאה מהעולם: טקסט אמיתי קצר ושאלה. */
function startRealRead(){
  const rows=freshPick("real-read",REAL_TEXTS,6,r=>r[1]);
  startQZ({title:"📋 קריאה מהעולם",sis:"otiya",again:"startRealRead()",back:"showReal()",items:rows.map(r=>({show:`<p class="hint">${r[0]}</p><div class="card en" style="font-size:1.3em;direction:ltr;text-align:left">${r[1]}</div><p>${r[2]}</p>`,opts:[r[3],r[4],r[5]],ans:0,en:true,say:r[1],x:`<bdi class="en">${r[3]}</bdi>`}))});
}
/** רשימת ביטויים עם פירוש, והקראה, וחידון. */
function showIdioms(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showIdioms()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">ביטויים</span><span></span></div>
    <div class="card">${owlSay("ביטוי לא מתורגם מילה במילה. המשמעות שונה ממה שכתוב.")}<div class="row"><button class="btn" data-act="idiomQuiz()">🎯 חידון</button></div>
    ${foldList(REAL_IDIOMS.map(r=>`<p style="margin:8px 0"><bdi class="en"><b>${r[0]}</b></bdi> ${realSay(r[0])} = ${r[1]}<br><span class="hint en" style="direction:ltr;display:block">${r[2]}</span></p>`),6,"ביטויים")}</div>`;
  window.scrollTo(0,0);
}
/** חידון ביטויים: מה המשמעות? */
function idiomQuiz(){
  const rows=freshPick("real-idiom",REAL_IDIOMS,8,r=>r[0]);
  startQZ({title:"🎭 ביטויים",sis:"otiya",again:"idiomQuiz()",back:"showIdioms()",items:rows.map(r=>({show:`<div class="bigword" style="font-size:1.4em">${r[0]}</div><p class="en">${r[2]}</p><p>מה המשמעות?</p>`,opts:[r[1],...pickN(REAL_IDIOMS.map(x=>x[1]).filter(h=>h!==r[1]),2)],ans:0,say:r[2],x:`${r[0]} = ${r[1]}`}))});
}
/** שורשים וחלקי מילים, עם חידון "איזה שורש?". */
function showRoots(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showRoots()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">שורשים</span><span></span></div>
    <div class="card">${owlSay("מילה ארוכה היא לפעמים חלקים. מכירים את החלק, מנחשים את המילה. כך עוזרים במילים נדירות בפסיכומטרי.")}<div class="row"><button class="btn" data-act="rootQuiz()">🎯 חידון</button></div>
    ${REAL_ROOTS.map(r=>`<p style="margin:8px 0"><bdi class="en"><b>${r[0]}</b></bdi> = ${r[1]}<br><span class="en hint" style="direction:ltr;display:block">${r[2]}</span></p>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון שורשים: מה הפירוש של החלק? */
function rootQuiz(){
  const rows=freshPick("real-root",REAL_ROOTS,8,r=>r[0]);
  startQZ({title:"🌱 שורשים",sis:"otiya",again:"rootQuiz()",back:"showRoots()",items:rows.map(r=>({show:`<div class="bigword">${r[0]}</div><p class="en">${r[2]}</p><p>מה פירוש החלק?</p>`,opts:[r[1],...pickN(REAL_ROOTS.map(x=>x[1]).filter(h=>h!==r[1]),2)],ans:0,say:r[2].split(",")[0],x:`${r[0]} = ${r[1]}`}))});
}
/** פרק ch של הסיפור בהמשכים: קוראים, מקשיבים, מקליטים, ועונים על שאלה. */
function showStory(ch){
  if(window.speechSynthesis) speechSynthesis.cancel(); const S=REAL_STORY, n=S.chapters.length, c=S.chapters[ch%n]; BACK=`showStory(${ch%n})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">${S.e} ${S.t} · ${c.t}</span><span></span></div>
    <div class="card">${owlSay("קוראים את הפרק. אפשר להקשיב, להקליט, ולראות תרגום אחרי שמנסים לבד.")}<p class="en" style="font-size:1.4em;line-height:1.9;direction:ltr;text-align:left">${c.en}</p>
    <div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.8),c.en)}">🔊 להקשיב</button>${recBtn(()=>c.en)}</div>
    <details style="margin:8px 0"><summary>תרגום</summary><p>${c.he}</p></details>
    <div class="row"><button class="btn" data-act="${act((j)=>storyQ(j),ch%n)}">🎯 שאלה</button>${ch%n+1<n?`<button class="btn ghost" data-act="${act((j)=>showStory(j+1),ch%n)}">הפרק הבא ←</button>`:""}${ch%n>0?`<button class="btn ghost" data-act="${act((j)=>showStory(j-1),ch%n)}">→ הפרק הקודם</button>`:""}</div></div>`;
  window.scrollTo(0,0);
}
/** שאלת הבנה בסוף הפרק. */
function storyQ(ch){
  const c=REAL_STORY.chapters[ch], q=c.q;
  startQZ({title:`${REAL_STORY.e} ${c.t}`,sis:"otiya",again:`storyQ(${ch})`,back:`showStory(${ch})`,items:[{show:`<p class="en" style="font-size:1.3em">${q[0]}</p>`,opts:[q[1],q[2],q[3]],ans:0,en:true,x:`<bdi class="en">${q[1]}</bdi>`}]});
}
/** שיר ילדים i: שורה אחרי שורה עם פירוש, הקראה והקלטה. */
function showPoem(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const n=REAL_POEMS.length, p=REAL_POEMS[i%n]; BACK=`showPoem(${i%n})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">🎵 ${p.t}</span><span></span></div>
    <div class="card">${owlSay("שיר מסורתי מהעולם. קוראים שורה אחרי שורה, וקצת לאט.")}${p.lines.map(l=>`<p style="margin:10px 0"><span class="en" style="font-size:1.35em;direction:ltr;display:block;text-align:left">${l[0]} ${realSay(l[0])}</span><span class="hint">${l[1]}</span></p>`).join("")}
    <div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.7),p.lines.map(l=>l[0]).join(" "))}">🔊 כל השיר</button>${recBtn(()=>p.lines.map(l=>l[0]).join(" "))}</div>
    <div class="row">${REAL_POEMS.map((x,k)=>`<button class="btn ghost" data-act="${act((j)=>showPoem(j),k)}">${k+1}</button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
