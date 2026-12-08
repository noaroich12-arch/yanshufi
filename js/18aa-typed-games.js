/* 18aa-typed-games.js: שלב 11.1 ו-11.2 בתוכנית עבודה 2. שני תרגילי הקלדה על מילים ומשפטים מהפינה "מילים מהחיים" (18w):
   הכתבה: שומעים מילה או משפט וכותבים. איך אומרים?: רואים עברית וכותבים את המילה באנגלית.
   ניסיון ראשון נכון = נקודה, ושני ניסיונות שגויים = מראים את התשובה. כל תשובה נרשמת בחזרה המרווחת (srsRecord).
   משתמש ב-tpNorm (18q). הכניסה: מסך "כתיבה ודיבור" (18ab-writing-speaking.js). */
let TW = null;
const TW_ROUND = 8;
/** מנרמל תשובה להשוואה: כמו tpNorm, וגם בלי סימני פיסוק באמצע. */
function twNorm(s){ return tpNorm(s).replace(/[.!?,;:"]/g,"").replace(/\s+/g," ").trim(); }
/** כל המילים של "מילים מהחיים": {w, e, he, s}. */
function twPool(){ return LIFE_TOPICS.flatMap(t=>t.words); }
/** רמז: האות הראשונה של כל מילה, והשאר קווים (lv 1), או גם האות האחרונה (lv 2). */
function twMask(s,lv){
  return s.split(" ").map(w=>{ const n=w.replace(/[^a-zA-Z]/g,"").length; if(n<=1) return w;
    return [...w].map((c,i)=>/[a-zA-Z]/.test(c) ? ((i===0||(lv>1&&i===w.length-1))?c:"_") : c).join(" "); }).join("   ");
}
/** מתחיל סבב. kind: "dict" (הכתבה) או "say" (איך אומרים?). */
function startTyped(kind){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const items=freshPick("tw-"+kind, twPool(), TW_ROUND, x=>x.w).map((x,i)=>({...x, sent: kind==="dict" && !!x.s && i%2===1}));
  TW={kind,items,i:0,good:0,tries:0}; drawTyped();
}
/** הטקסט שצריך להקליד בפריט. */
const twAnswer = x => x.sent ? x.s : x.w;
/** מצייר את הפריט הנוכחי או את הסיכום. */
function drawTyped(){
  const T=TW, dict=T.kind==="dict", title=dict?"הכתבה":"איך אומרים?";
  if(T.i>=T.items.length){ gameEnd("otiya",`startTyped('${T.kind}')`,T.good,T.items.length,`<div class="row"><button class="btn ghost" data-act="showWriteSpeak()">✍️ לכתיבה ודיבור</button></div>`); return; }
  const x=T.items[T.i]; T.tries=0;
  const top=dict
    ? `<div style="font-size:3em">👂</div><p>שומעים ${x.sent?"משפט":"מילה"} וכותבים אותה כמו ששומעים.</p>
       <div class="row"><button class="btn alt" data-act="${act(()=>speak(twAnswer(x),0.85))}">🔊 עוד פעם</button><button class="btn ghost" data-act="${act(()=>speak(twAnswer(x),0.5))}">🐢 לאט</button></div>`
    : `<div class="pic" style="font-size:3.5em">${x.e||"🔤"}</div><div class="bigword">${x.he}</div><p>איך אומרים את זה באנגלית?</p>`;
  $app.innerHTML=gameTop("otiya",title,T.i,T.items.length)+`<div class="card" style="text-align:center">
    ${sisSay("otiya",dict?"כתיבה היא אימון לעין: כל אות במקום שלה. אפשר לבקש רמז, ויש שני ניסיונות 🙂":"אפשר לכתוב באותיות קטנות. אם נתקעת, יש רמז 💡")}
    ${top}
    <div id="twhint" class="en" dir="ltr" style="font-size:1.4em;letter-spacing:.08em;min-height:1.6em"></div>
    <div class="row"><input id="twin" class="en" lang="en" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="התשובה שלי" style="font-size:1.5em;padding:10px;width:90%;max-width:420px;text-align:center;border:2px solid #7a5ca8;border-radius:12px"></div>
    <div class="row"><button class="btn" id="twgo" data-act="${act(()=>twCheck())}">לבדוק ✓</button><button class="btn ghost" id="twhb" data-act="${act(()=>twHint(1))}">💡 רמז</button></div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  const inp=document.getElementById("twin"); inp.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); twCheck(); } });
  inp.focus(); if(dict) setTimeout(()=>speak(twAnswer(x),x.sent?0.8:0.7),250);
}
/** מציג רמז: אות ראשונה (ובשני: גם אחרונה). */
function twHint(lv){ const x=TW.items[TW.i], h=document.getElementById("twhint"); if(!h) return; h.textContent=twMask(twAnswer(x),lv); h.setAttribute("aria-label","רמז: "+twMask(twAnswer(x),lv)); }
/** בודק את מה שהוקלד, מעדכן חזרה מרווחת, ועובר הלאה. */
function twCheck(){
  const x=TW.items[TW.i], inp=document.getElementById("twin"); if(!inp||inp.disabled) return;
  const typed=twNorm(inp.value), ans=twAnswer(x); if(!typed){ setMsg("כותבים משהו ואז בודקים 🙂","soft"); return; }
  const finish=()=>{ inp.disabled=true; document.getElementById("twgo").style.display="none"; document.getElementById("twhb").style.display="none";
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{TW.i++;drawTyped()})}">הבא ←</button>`; };
  if(typed===twNorm(ans)){
    inp.style.borderColor="#1b7a3a"; if(TW.tries===0){ TW.good++; earn(1); } srsRecord(x.w,TW.tries===0); speak(ans,0.8);
    setMsg(`${praise()}<br><span style="font-weight:normal"><bdi class="en">${x.w}</bdi> = ${x.he}</span>`,"good"); finish(); return; }
  TW.tries++; bad();
  if(TW.tries<2){ inp.style.borderColor="#b00020"; inp.select(); twHint(1);
    setMsg("לא בדיוק. אפשר לנסות שוב. עזרתי לך עם האות הראשונה ✍️","soft"); return; }
  srsRecord(x.w,false); twHint(2);
  setMsg(`התשובה: <bdi class="en"><b>${ans}</b></bdi><br><span style="font-weight:normal">${x.he}. המילה תחזור אלייך ב"חזרה להיום".</span>`,"soft"); speak(ans,0.8); finish();
}
