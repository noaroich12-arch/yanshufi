/* 18ao-fun-games.js: מגרש המשחקים (שלב 15 בתוכנית עבודה 2): טוויסטרים, חידות ובדיחות, בלש מילים, סיפור מצחיק, שוק, קומיקס וחדר בריחה.
   הנתונים: js/data/fun-content.js. החידונים משתמשים ב-startQZ וב-freshPick (כך אין חזרות). תשובה נכונה נותנת כוכב דרך startQZ. אין שעון ואין ציון מפחיד.
   תפזורת, בינגו וינשופי מנחש נמצאים ב-18ap-fun-boards.js. כניסה: אריח בגן המשחקים (showFun). נטען אחרי 18an. */
const FUN_TILES = [["showTwisters()","🌪️","טוויסטרים","קוראים לאט ואחר כך מהר"],["showJokes()","😄","חידות ובדיחות","חידה, בדיחה ופירוש"],["startRiddles()","🧩","חידון חידות","בוחרים תשובה"],
  ["startDetective('odd')","🕵️","בלש: מי לא שייכת?","מוצאים את המילה החריגה"],["startDetective('typo')","🔎","בלש: מילה שנכתבה לא נכון","מוצאים ומתקנים"],["showMadlib(0)","📖","סיפור מצחיק","בוחרים מילים וקוראים"],
  ["startMarket()","🛒","שוק","קונים ושואלים מחיר"],["showComic(0)","💬","קומיקס","מה הדמות אומרת?"],["startEscape()","🚪","חדר בריחה","שלוש חידות פותחות דלת"],
  ["startHangman()","🪹","ינשופי מנחש","בונים קן, בלי תלייה"],["startWordSearch()","🔤","תפזורת","מוצאים מילים בטבלה"],["startBingo()","🎯","בינגו שמיעה","שומעים ומסמנים"]];
/** מסך הכניסה למגרש המשחקים. */
function showFun(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מגרש המשחקים</span><span></span></div>
    <div class="card">${owlSay("כאן משחקים בשביל הכיף. אין טעויות, יש ניסיונות 🎪")}<div class="tiles" style="margin-top:14px">${FUN_TILES.map(t=>`<button class="tile" style="background:#fff0f5" data-act="${t[0]}"><span class="e">${t[1]}</span><b>${t[2]}</b><span class="hint">${t[3]}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** טוויסטרים: כל אחד עם הקראה לאט ומהר והקלטה עצמית. */
function showTwisters(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showTwisters()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">טוויסטרים</span><span></span></div>
    <div class="card">${owlSay("קוראים לאט, ואז קצת יותר מהר. אם נתקעים זה בסדר, זה בדיוק הכיף 😄")}${FUN_TWISTERS.map(t=>`<div class="card" style="text-align:right;margin:8px 0"><p class="en" style="font-size:1.3em;direction:ltr;text-align:left">${t[0]}</p><p>${t[1]} <span class="hint">· צליל: ${t[2]}</span></p>
      <div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.5),t[0])}">🐢 לאט</button><button class="btn alt" data-act="${act((x)=>speak(x,0.95),t[0])}">🐇 מהר</button>${recBtn(()=>t[0]).replace(' id="recb"',"")}</div></div>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון חידות: בוחרים את התשובה, ואחרי כן מקבלים הסבר. */
function startRiddles(items0){
  const rows=items0||freshPick("fun-riddle",FUN_RIDDLES,Math.min(8,FUN_RIDDLES.length),r=>r[0]);
  const items=rows.map(r=>({show:`<div class="bigword" style="font-size:1.3em">${r[0]}</div>`,opts:[r[1],r[2],r[3]],ans:0,en:true,say:r[0],x:`${r[4]}`,sayAfter:r[1]}));
  startQZ({title:"🧩 חידות",sis:"otiya",again:"startRiddles()",back:"showFun()",items,intro:"קוראים את החידה ובוחרים תשובה. ההסבר בא אחרי."});
}
/** בדיחות: שאלה, ולחיצה מגלה את התשובה והפירוש. */
function showJokes(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showJokes()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">בדיחות</span><span></span></div>
    <div class="card">${owlSay("בדיחות הן משחקי מילים. לא תמיד מצחיק בעברית, אבל מלמד 🙂")}${FUN_JOKES.map(j=>`<details class="card" style="text-align:left;direction:ltr;margin:8px 0"><summary class="en" style="font-size:1.2em"><button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),j[0])}">🔊</button> ${j[0]}</summary>
      <p class="en" style="font-size:1.2em"><b>${j[1]}</b> <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),j[1])}">🔊</button></p><p style="direction:rtl;text-align:right">${j[2]}</p></details>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** בלש מילים: odd = מי לא שייכת, typo = איזו מילה כתובה לא נכון. */
function startDetective(kind){
  let items;
  if(kind==="odd"){ items=freshPick("fun-odd",FUN_ODD,8,r=>r[1]).map(r=>({show:`<p>קבוצה: <b>${r[0]}</b></p><p>איזו מילה לא שייכת?</p>`,opts:[r[1],r[2],r[3],r[4]],ans:0,en:true,say:r[1],x:`<bdi class="en">${r[1]}</bdi> לא שייכת ל${r[0]}.`})); }
  else { items=freshPick("fun-typo",FUN_TYPO,8,r=>r[0]).map(r=>{ const ws=r[0].replace(/[.,!?]/g,"").split(" "), pool=ws.filter(w=>w!==r[1]&&w.length>1); const wrong=pickN(pool,2); if(wrong.length<2) wrong.push("the");
    return {show:`<p class="en" style="font-size:1.4em">${r[0]}</p><p>איזו מילה כתובה לא נכון?</p>`,opts:[r[1],...wrong],ans:0,en:true,x:`נכון: <bdi class="en">${r[2]}</bdi>`,sayAfter:r[0].replace(r[1],r[2])}; }); }
  startQZ({title:kind==="odd"?"🕵️ מי לא שייכת?":"🔎 מילה לא נכונה",sis:"otiya",again:`startDetective('${kind}')`,back:"showFun()",items,intro:"בלשים מסתכלים טוב על המילים."});
}
/** סיפור מצחיק: ממלאים מילים לפי סוג וקוראים את הסיפור בקול. i = מספר הסיפור. */
function showMadlib(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const m=FUN_MADLIB[i%FUN_MADLIB.length]; BACK=`showMadlib(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">סיפור מצחיק: ${m.t}</span><span></span></div>
    <div class="card">${owlSay("כותבים מילה באנגלית לכל שורה, ואז קוראים את הסיפור. ככל שהמילים מוזרות יותר, זה מצחיק יותר 😄")}
    ${m.slots.map((s,k)=>`<p style="text-align:right">${s}:<br><input class="en" id="ml${k}" dir="ltr" maxlength="20" aria-label="${s}" style="font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;max-width:100%;box-sizing:border-box"></p>`).join("")}
    <div class="row"><button class="btn" data-act="${act((j)=>madlibBuild(j),i)}">📖 לקרוא את הסיפור</button><button class="btn ghost" data-act="${act((j)=>showMadlib(j+1),i)}">סיפור אחר</button></div><div class="msg" id="msg"></div><div id="mlout"></div></div>`;
  window.scrollTo(0,0);
}
/** בונה את הסיפור מהמילים שנכתבו (אותיות בלבד) ומקריא. */
function madlibBuild(i){
  const m=FUN_MADLIB[i%FUN_MADLIB.length]; let txt=m.parts;
  for(let k=0;k<m.slots.length;k++){ const v=(document.getElementById("ml"+k).value||"").replace(/[^A-Za-z' -]/g,"").trim(); if(!v){ setMsg("חסרה מילה בשורה "+(k+1)+" 🙂","soft"); return; } txt=txt.replace("{"+k+"}",v); }
  document.getElementById("mlout").innerHTML=`<p class="en" style="font-size:1.35em;direction:ltr;text-align:left;line-height:1.8">${txt}</p><div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.8),txt)}">🔊 להקשיב</button>${recBtn(()=>txt)}</div>`; speak(txt,0.8); earn(2,true);
}
/** שוק: שואלים מחיר ובוחרים תשובה. בסוף מקליטים שיחה קצרה. */
function startMarket(){
  const items=freshPick("fun-market",FUN_MARKET,6,r=>r[0]).map(r=>{ const p=r[2], good=`It is ${p} ${p===1?"dollar":"dollars"}.`, w1=`It is ${p+3} dollars.`, w2=`It is ${p+1} dollars.`;
    return {show:`<div style="font-size:3em">${r[1]}</div><p class="en" style="font-size:1.3em">How much is the ${r[0]}? <span class="hint">(בשלט: $${p})</span></p>`,opts:[good,w1,w2],ans:0,en:true,say:`How much is the ${r[0]}?`,w:r[0],x:`<bdi class="en">${good}</bdi>`,sayAfter:good}; });
  startQZ({title:"🛒 שוק",sis:"otiya",again:"startMarket()",back:"showFun()",items,intro:"שואלים כמה זה עולה, ובוחרים את המחיר שכתוב בשלט.",
    extra:`<div class="card"><p class="en" style="direction:ltr">How much is the apple? It is two dollars. Thank you!</p><div class="row">${recBtn(()=>"How much is the apple? It is two dollars. Thank you!")}</div><p class="hint">אפשר להקליט את השיחה הקצרה.</p></div>`});
}
/** קומיקס: i = מספר הקומיקס. קוראים את הבועות ובוחרים מה הדמות אומרת. */
function showComic(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const c=FUN_COMICS[i%FUN_COMICS.length]; BACK=`showComic(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">קומיקס: ${c.t}</span><span></span></div>
    <div class="card">${owlSay("קוראים את הבועות, ואז בוחרים מה הדמות השנייה אומרת.")}${c.lines.map(l=>`<div class="row" style="justify-content:${l[0]?"flex-end":"flex-start"}"><span style="font-size:2.2em">${c.cast[l[0]]}</span><span class="card en" style="direction:ltr;margin:4px;padding:8px 14px">${l[1]} <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),l[1])}">🔊</button></span></div>`).join("")}
    <div class="row"><button class="btn" data-act="${act((j)=>comicQuiz(j),i)}">🎯 מה אומרים?</button><button class="btn ghost" data-act="${act((j)=>showComic(j+1),i)}">קומיקס אחר</button></div></div>`;
  window.scrollTo(0,0);
}
/** חידון על הקומיקס: בוחרים את התשובה לכל שורה. */
function comicQuiz(i){
  const c=FUN_COMICS[i%FUN_COMICS.length];
  startQZ({title:"💬 מה אומרים?",sis:"otiya",again:`comicQuiz(${i})`,back:`showComic(${i})`,items:c.lines.map(l=>({show:`<p class="en" style="font-size:1.3em">${c.cast[l[0]]} ${l[1]}</p><p>מה עונים?</p>`,opts:l[2],ans:l[3],en:true,say:l[1],sayAfter:l[2][l[3]],x:`<bdi class="en">${l[2][l[3]]}</bdi>`}))});
}
/** חדר בריחה: שלוש חידות ברצף. אחרי השלישית הדלת נפתחת ויש פרס. */
function startEscape(){
  const rows=freshPick("fun-escape",FUN_RIDDLES,3,r=>r[0]);
  const items=rows.map((r,k)=>({show:`<div style="font-size:2.4em">${"🔒".repeat(3-k)}${"🔓".repeat(k)}</div><div class="bigword" style="font-size:1.25em">${r[0]}</div>`,opts:[r[1],r[2],r[3]],ans:0,en:true,x:r[4],sayAfter:r[1]}));
  startQZ({title:"🚪 חדר בריחה",sis:"otiya",again:"startEscape()",back:"showFun()",items,intro:"שלוש חידות, שלוש מנעולים. תשובה נכונה פותחת מנעול.",onEnd:()=>earn(5,true),extra:`<p style="font-size:3em;text-align:center">🚪✨</p><p style="text-align:center">הדלת נפתחה! +5 ⭐</p>`});
}
