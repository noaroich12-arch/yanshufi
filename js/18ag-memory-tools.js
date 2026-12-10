/* 18ag-memory-tools.js: "הזיכרון שלי" (שלב 14 בתוכנית עבודה 2). מסך אחד שמחבר כלים שעוזרים לזכור:
   זיכרון בדמיון (14.1, MNEMONICS), גן המילים לפי דרגת שליטה (14.3), מחברת טעויות עם טיפ אישי (14.4), הסבירי לינשופי (14.5),
   אתגר שבועי מכל התחנות (14.6), וקריאה עם תמיכה (14.7, בקובץ 18af). דרגות השליטה נשענות על הקופסאות של החזרה המרווחת (save.leit).
   נשמר רק במכשיר: save.mnemUser (טקסט), save.tips (טיפים למילים), save.weekly (אתגר שבועי). אין ציונים, יש ניסיונות. */
/** דרגות שליטה לפי קופסת החזרה (box): שם, אימוג'י וצבע. */
const MASTERY = [{n:"ראיתי",e:"🌱"},{n:"מזהה",e:"🌿"},{n:"קוראת",e:"🌷"},{n:"כותבת",e:"🌻"},{n:"משתמשת",e:"🌳"}];
/** מזהה דרגה (0 עד 4) של מילה מתוך הקופסה: 1 ו-0 = ראיתי, 5 = משתמשת. */
const masteryOf = box => Math.max(0,Math.min(4,box-1));
/** מסך הכניסה. */
function showMemory(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">הזיכרון שלי</span><span></span></div>
    <div class="card">${owlSay("כלים שעוזרים לזכור: דימויים, גן שגדל, מחברת טעויות, הסבר בקול, אתגר שבועי וקריאה עם תמיכה 🧠")}
    <div class="tiles" style="margin-top:14px">
      <button class="tile" style="background:#fff4e2" data-act="showMnemonics()"><span class="e">🖼️</span><b>זיכרון בדמיון</b><span class="hint">מילה בעברית שנשמעת כמו המילה, ותמונה</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showWordGarden()"><span class="e">🌳</span><b>גן המילים</b><span class="hint">מילה שנלמדת היטב פורחת</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showMistakes()"><span class="e">📓</span><b>מחברת טעויות</b><span class="hint">מה מתבלבל, ומה עוזר לי</span></button>
      <button class="tile" style="background:#f4f0fa" data-act="showExplainOwl()"><span class="e">🗣️</span><b>הסבירי לינשופי</b><span class="hint">להסביר חוק במילים שלי</span></button>
      <button class="tile" style="background:#ffe9f1" data-act="startWeekly()"><span class="e">🎲</span><b>אתגר השבוע</b><span class="hint">מילים מכל התחנות, בלי הגבלה</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showSupported()"><span class="e">🎭</span><b>קריאה עם תמיכה</b><span class="hint">ביחד, אחריו, או דמות בדיאלוג</span></button>
    </div></div>`;
  window.scrollTo(0,0);
}
/** זיכרון בדמיון: כרטיסים של הרשימה, הדימויים שלי, וחידון. */
function showMnemonics(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const mine=twParse(save.mnemUser);
  const card=x=>`<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><div class="row" style="justify-content:flex-start;gap:10px;align-items:center"><span style="font-size:1.8em">${x.e}</span><button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),x.w)}">🔊 <bdi class="en">${x.w}</bdi></button><b>${x.he}</b></div>
    <div style="margin-top:6px">נשמע כמו: <b>${x.kw}</b><br>${x.img}</div></div>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">זיכרון בדמיון</span><span></span></div>
    <div class="card">${owlSay("מילה בעברית שנשמעת כמו המילה באנגלית, ותמונה אחת שמחברת ביניהן. הצליל דומה, ולא תמיד המשמעות. הדימויים הם הצעות: אפשר לכתוב משלך 🌟")}
    <div class="row"><button class="btn" data-act="mnemQuiz()">🎯 חידון: איזו מילה מתאימה לתמונה?</button></div>
    <h3>הדימויים שלי</h3><p class="hint">שורה לכל מילה: <bdi class="en">word - הדימוי שלי</bdi>. נשמר רק במכשיר.</p>
    <textarea class="en" dir="ltr" rows="4" aria-label="הדימויים שלי" data-input="${act((el)=>{ save.mnemUser=el.value; persist(); })}" style="width:100%;font-size:1.1em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${String(save.mnemUser||"").replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
    ${mine.length?`<p class="hint">${mine.length} דימויים אישיים שמורים.</p>`:""}
    <h3>הצעות</h3>${MNEMONICS.map(card).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון: רואים את הדימוי (בלי המילה) ובוחרים את המילה באנגלית. */
function mnemQuiz(){
  const pick=freshPick("mnem",MNEMONICS,Math.min(8,MNEMONICS.length),x=>x.w);
  const items=pick.map(x=>({show:`<div style="font-size:3em">${x.e}</div><p>${x.img}</p><p>איזו מילה באנגלית מתאימה לדימוי?</p>`,opts:[x.w,...pickN(MNEMONICS.map(y=>y.w).filter(w=>w!==x.w),2)],ans:0,say:x.w,w:x.w,en:true,x:`<bdi class="en">${x.w}</bdi> = ${x.he}. נשמע כמו "${x.kw}"`}));
  startQZ({title:"🖼️ זיכרון בדמיון",sis:"zichrona",again:"mnemQuiz()",back:"showMnemonics()",items});
}
/** גן המילים: כל מילה שנפגשה, לפי דרגת שליטה. */
function showWordGarden(){
  const L=leit(), ws=Object.keys(L).filter(w=>!/:/.test(w)), by=MASTERY.map(()=>[]);
  ws.forEach(w=>by[masteryOf(L[w].box)].push(w));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">גן המילים</span><span></span></div>
    <div class="card">${owlSay(ws.length?`בגן יש ${ws.length} מילים. מילה שחוזרים אליה ועונים נכון עליה גדלה ופורחת 🌳`:"הגן עוד ריק. כל מילה שמתרגלים נשתלת כאן 🌱")}
    ${MASTERY.map((m,i)=>`<details style="margin:6px 0"><summary style="font-size:1.15em"><b>${m.e} ${m.n}</b> · ${by[i].length}</summary><p style="line-height:2;margin:6px 12px">${by[i].slice(0,60).map(w=>`<bdi class="en">${w}</bdi>${heOf(w)?` = ${heOf(w)}`:""}`).join(" · ")||"עוד אין מילים"}</p></details>`).join("")}
    <p class="hint">${MASTERY.map(m=>m.e+" "+m.n).join(" › ")}</p>
    <div class="row"><button class="btn" data-act="${act(()=>startTodayReview())}">🔁 לחזרה של היום</button></div></div>`;
  window.scrollTo(0,0);
}
/** מחברת טעויות: מילים חלשות עם טיפ אישי, ובלבולים. */
function showMistakes(){
  const L=leit(), weak=Object.keys(L).filter(w=>!/:/.test(w)&&L[w].box<=1).sort((a,b)=>(L[b].n||0)-(L[a].n||0)).slice(0,15), tips=(save.tips=save.tips||{});
  const conf=Object.values(save.conf||{}).filter(c=>c.n>=2).slice(0,8);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">מחברת טעויות</span><span></span></div>
    <div class="card">${owlSay("כאן המילים שעוד מתבלבלות. אפשר לכתוב לכל מילה מה עוזר לי לזכור אותה. הטיפים נשמרים רק במכשיר 📓")}
    ${weak.length?weak.map(w=>`<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><b><bdi class="en">${w}</bdi></b>${heOf(w)?` = ${heOf(w)}`:""} <button class="tiny" data-act="${act((p0)=>speak(p0,0.8),w)}">🔊</button>
      <input class="en" dir="rtl" lang="he" aria-label="מה עוזר לי לזכור את ${w}" value="${(tips[w]||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}" placeholder="מה עוזר לי לזכור?" data-input="${act((k,el)=>{ tips[k]=el.value; persist(); },w)}" style="width:100%;font-size:1.05em;padding:8px;margin-top:6px;border:2px solid #7a5ca8;border-radius:10px;box-sizing:border-box"></div>`).join(""):"<p>אין כרגע מילים חלשות. כל הכבוד!</p>"}
    ${conf.length?`<h3>מילים שמתבלבלות ביניהן</h3><p>${conf.map(c=>`<bdi class="en">${c.a}</bdi> ו-<bdi class="en">${c.b}</bdi> (${c.n} פעמים)`).join("<br>")}</p><div class="row"><button class="btn alt" data-act="${act(()=>startConfusionPractice())}">🎯 תרגול ממוקד</button></div>`:""}</div>`;
  window.scrollTo(0,0);
}
/** הסבירי לינשופי: בוחרת חוק, מסבירה בקול, ובודקת עם רשימה. בלי ציון. */
function showExplainOwl(id){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const rules=LEVELS.filter(L=>L.ready&&(window.RULE_SHORT||{})[L.id]), L=(id&&rules.find(x=>x.id===id))||rnd(rules);
  if(!L){ showMemory(); return; }
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">הסבירי לינשופי</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay(`ינשופי לא מכיר את החוק של <b>${L.title}</b>. תסבירי לו במילים שלך, בקול 🦉`)}
      <div class="row">${recBtn(()=>String(window.RULE_SHORT[L.id]).replace(/\*/g,""))}<button class="btn alt" data-act="${act(()=>{ document.getElementById("exr").hidden=false; })}">👀 לראות את החוק</button><button class="btn ghost" data-act="${act(()=>showExplainOwl())}">🔁 חוק אחר</button></div>
      <div class="msg" id="msg"></div><div id="exr" hidden class="card" style="background:#f4f0fa">${ruleShort(L)}</div>
      <h3 style="text-align:right">רשימת בדיקה</h3><div style="text-align:right;line-height:2"><label><input type="checkbox"> אמרתי את החוק במשפט אחד</label><br><label><input type="checkbox"> אמרתי דוגמה</label><br><label><input type="checkbox"> אמרתי מתי זה לא עובד</label></div>
      <p class="hint">אין ציון. אם משהו חסר, אפשר להקליט שוב.</p></div>`;
  window.scrollTo(0,0);
}
/** אתגר השבוע: 12 מילים מכל מה שנפגשה (קופסאות החזרה ו"מילים מהחיים"), בלי הגבלת תחנה. */
function startWeekly(){
  const L=leit(), wk=Math.floor(dayNum()/7), pool=[...new Set([...Object.keys(L).filter(w=>!/:/.test(w)&&heOf(w)),...LIFE_TOPICS.flatMap(t=>t.words.map(x=>x.w))])];
  const all=pool.map(w=>({w,he:heOf(w)||(LIFE_TOPICS.flatMap(t=>t.words).find(x=>x.w===w)||{}).he})).filter(x=>x.he);
  if(all.length<6){ $app.innerHTML=`<div class="card">${owlSay("עוד אין מספיק מילים לאתגר. מתרגלים עוד קצת ואז חוזרים 🌱")}<div class="row"><button class="btn" data-act="showMemory()">→ חזרה</button></div></div>`; return; }
  const pick=freshPick("weekly",all,Math.min(12,all.length),x=>x.w);
  const items=pick.map(x=>({show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...pickN(all.map(y=>y.he).filter(h=>h!==x.he),2)],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`}));
  startQZ({title:"🎲 אתגר השבוע",sis:"zichrona",again:"startWeekly()",back:"showMemory()",items,intro:"מילים מכל התחנות, בלי הגבלה. אפשר להקשיב לכל מילה. טעות היא חלק מהלימוד 🙂",
    onEnd:()=>{ save.weekly=save.weekly||{}; if(!save.weekly[wk]){ earn(5); } save.weekly[wk]=Math.max(save.weekly[wk]||0,QZ.good); persist(); }});
}
