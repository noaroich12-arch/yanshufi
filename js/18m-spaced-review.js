/* 18m-spaced-review.js: חזרה מרווחת וזיהוי בלבולים (שלבים 4.3 ו-4.4 בתוכנית).
   חזרה מרווחת: כל תשובה על מילה (מבחן תחנה, מבחן מיון, בנק המילים, משחקי פירוש והשלמה, כרטיסיות) נרשמת באותה קופסת חזרה
   של הכרטיסיות (save.leit[מילה] = {box, due, n}), ולכן מילה שנענתה נכון חוזרת בעוד יום, יומיים, ארבעה ימים וכן הלאה, ומילה שטעתה בה חוזרת מחר.
   מסך "חזרה להיום" מציג את המילים שהגיע זמנן. srsDue() נועד גם לתרגול היומי (שלב 5).
   בלבולים: טעות בין שתי מילים באנגלית נרשמת ב-save.conf["a|b"] = {a, b, n}. אחרי 3 פעמים המילים מוצעות לתרגול ממוקד.
   משתמש ב-leit, LEIT_GAP, dayNum (16b), ב-startQZ ו-pickN (16), ב-heOf ו-allKnown (09). סקריפט רגיל (לא מודול). */

/** רושם תשובה על מילה w: נכון מקדם קופסה, טעות מחזירה לקופסה 1 ליום המחרת. */
function srsRecord(w, ok){
  if(!w || !/^[A-Za-z' -]+$/.test(w)) return;
  const L=leit(), e=L[w]||{box:0};
  if(ok){ e.box=Math.min(5,e.box+1); e.due=dayNum()+LEIT_GAP[e.box]; } else { e.box=1; e.due=dayNum()+1; }
  e.n=(e.n||0)+1; L[w]=e; persist();
}
/** מילים שהגיע זמנן לחזרה (בלי צירופים), החלשות קודם. */
function srsDue(){
  const L=leit(), t=dayNum();
  return Object.keys(L).filter(w=>!/:/.test(w) && L[w].due<=t && heOf(w)).sort((a,b)=>L[a].box-L[b].box);
}
/** פותח את "חזרה להיום": עד 10 מילים, בוחרים את הפירוש. */
function startTodayReview(){
  const pick=srsDue().slice(0,10), known=allKnown(), hePool=[...new Set(Object.values(known).filter(h=>h))];
  const items=pick.map(w=>{ const he=heOf(w);
    return {show:`<div class="bigword">${w}</div><p>מה פירוש המילה?</p>`,opts:[he,...pickN(hePool.filter(h=>h!==he),2)],ans:0,say:w,w,x:`<bdi class="en">${w}</bdi> = ${he}`}; });
  startQZ({title:"🔁 חזרה להיום",sis:"zichrona",again:"startTodayReview()",back:"showTools()",items,onEnd:()=>{ if(typeof dailyMark==="function") dailyMark("review"); },
    empty:"אין מילים לחזרה היום 🌿 מילים שעונים עליהן נכון במשחקים חוזרות כאן אחרי כמה ימים, וככה הן נשארות בזיכרון.",
    intro:"אלה מילים שכבר נתקלת בהן, ועכשיו הגיע הזמן לרענן אותן. מי שעונה נכון חוזרת עוד כמה ימים, ומי שטועה חוזרת מחר. זה בסדר לטעות."});
}
/** רושם בלבול: נבחרה המילה chosen במקום right (רק בין מילים באנגלית). */
function confRecord(right, chosen){
  const ok=s=>typeof s==="string" && /^[A-Za-z']+$/.test(s);
  if(!ok(right) || !ok(chosen) || right===chosen) return;
  const [a,b]=[right,chosen].sort(), C=(save.conf=save.conf||{}), k=a+"|"+b, e=C[k]||{a,b,n:0};
  e.n++; C[k]=e; persist();
}
/** זוגות המילים שהתבלבלה בהן 3 פעמים או יותר, הכי תכופים קודם. */
function confFlagged(){ return Object.values(save.conf||{}).filter(e=>e.n>=3).sort((x,y)=>y.n-x.n); }
/** תרגול ממוקד בזוגות שמתבלבלים: שומעים מילה ובוחרים בין שתי המילים. אחרי הפתיחה הספירה מתאפסת. */
function startConfusionPractice(){
  const fl=confFlagged().slice(0,4), items=[];
  fl.forEach(e=>{ [e.a,e.b,e.a,e.b].forEach(w=>items.push({show:"<p>👂 הקשיבי. <b>איזו מילה שמעת?</b></p>",opts:shuffle([e.a,e.b]),ans:0,say:w,autoSay:true,en:true,keep:true,w,x:`<bdi class="en">${e.a}</bdi> / <bdi class="en">${e.b}</bdi>`})); e.n=0; });
  items.forEach(it=>{ const right=it.w; it.ans=it.opts.indexOf(right); });
  persist();
  startQZ({title:"🎯 מילים שמתבלבלות",sis:"tzlila",again:"startConfusionPractice()",back:"showTools()",items:shuffle(items),empty:"אין עכשיו זוגות מילים שמתבלבלות. 🌿",
    intro:"אלה מילים שבחרת אחת במקום השנייה כמה פעמים. מקשיבים לאות האמצעית, ובוחרים. כל טעות היא רמז, לא כישלון."});
}
/** כרטיס "חזרה להיום" בדף "המילים שלי". */
function srsToolsCard(){
  const due=srsDue().length;
  return `<div class="card" style="text-align:center">${owlSay("<b>חזרה להיום</b> 🔁 מילים שענית עליהן במשחקים חוזרות כאן אחרי כמה ימים, בקצב שעוזר לזכור.")}
    <p class="hint">${due?`מחכות היום ${due} מילים`:"אין היום מילים לחזרה"}</p>
    <div class="row"><button class="btn alt" data-act="${act(()=>startTodayReview())}">🔁 לחזרה של היום</button></div></div>`;
}
/** חלק "מילים שמתבלבלות לך" בתוך כרטיס "מילים דומות" (איחוד האימון הישן והחדש, שלב 8.1). ריק אם עוד לא נאספו בלבולים. */
function confusionBlock(){
  const fl=confFlagged(); if(!fl.length) return "";
  return `<p style="margin-top:14px">שמתי לב שמילים האלה מתבלבלות לך: ${fl.slice(0,4).map(e=>`<bdi class="en">${e.a}</bdi> ו-<bdi class="en">${e.b}</bdi>`).join(", ")}</p>
    <div class="row"><button class="btn" data-act="${act(()=>startConfusionPractice())}">🎯 תרגול ממוקד בבלבולים שלי</button></div>`;
}
