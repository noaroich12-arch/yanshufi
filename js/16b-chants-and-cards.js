/* 16b-chants-and-cards.js: שירי קריאה (הד ויחד) וכרטיסיות אוצר מילים עם חזרה במרווחים, פירושים, השלמה, מילות קישור וניסוח מחדש.
   נטען מיד אחרי 16-letter-games.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- 🎵 שירי קריאה: הד, ואז יחד ---- */
let CH=null;
/** מציג את רשימת שירי הקריאה והחרוזים. */
function showChants(){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE=null; document.body.classList.remove("hasTuli");
  const mw=maxWorld(), C=window.CHANTS||[];
  $app.innerHTML=gameTop("zrima","שירי קריאה")+`<div class="card">${sisSay("zrima","🎵 <b>שירי קריאה</b>: חרוזים קצרים ומצחיקים, כל אחד עם הצלילים של תחנה אחרת. קודם <b>הד</b>: אני קוראת שורה, ואת חוזרת אחריי. אחר כך קוראות <b>יחד</b>. החרוז והקצב עוזרים לזכור, והקריאה החוזרת בונה שטף.")}
    <div class="txlist">${C.map((c,i)=>chantFits(c)?`<button class="txt ${(save.chDone||[]).includes(c.t)?"done":""}" data-act="startChant(${i})"><span>🎵 ${c.w<=mw?"מתאים לך":"מתקדם יותר"} ${(save.chDone||[]).includes(c.t)?"· ✓":""}</span><bdi class="en">${c.t}</bdi><span>${c.he}</span></button>`:"").join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל שיר קריאה i בקריאת הד. */
function startChant(i){ CH={c:window.CHANTS[i],idx:i,li:0,mode:"echo"}; ACTIVE="chant"; document.body.classList.add("hasTuli"); drawChant(); }
/** מצייר את השיר: שורות, מצב (הד או יחד) וכפתורי הקראה. */
function drawChant(){
  const c=CH.c, L=c.lines;
  if(CH.mode==="echo"){
    $app.innerHTML=gameTop("zrima","🎵 "+c.he,CH.li,L.length)+`<div class="card">${sisSay("zrima",`<b>הד:</b> לחצי 🔊, הקשיבי לשורה, ואז קראי אותה בעצמך באותו קצב. שורה ${CH.li+1} מתוך ${L.length}.`)}
      <div class="rtext" id="brs">${L.map((l,j)=>`<span class="rsent ${j===CH.li?"cur":j<CH.li?"":"dim"}" id="cl${j}">${j===CH.li?brSpans(l[0],0,false,true):l[0]}</span>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="chSay(0.7)">🔊 להקשיב לשורה</button><button class="btn ghost" data-act="chSay(0.5)">🐢</button>${micBtn("chMic()","עכשיו אני")}${recBtn(()=>CH.c.lines[CH.li][0])}</div>
      <div class="mean">${tsBtn(L[CH.li][0],L[CH.li][1])}</div><div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="${act(()=>{ if(CH.li<L.length-1){CH.li++;drawChant()} else {CH.mode='together';drawChant()} })}">${CH.li<L.length-1?"השורה הבאה ←":"עכשיו כל השיר יחד ←"}</button></div></div>`;
    setTimeout(()=>chSay(0.7),400);
  } else {
    $app.innerHTML=gameTop("zrima","🎵 "+c.he)+`<div class="card">${sisSay("zrima","<b>יחד:</b> לחצי 🔊 וקראי בקול <b>יחד איתי</b>. המילה שאני אומרת מודגשת, והעיניים הולכות אחריה. אפשר לחזור כמה פעמים שרוצים.")}
      <div class="rtext" id="brs">${L.map((l,j)=>`<span class="rsent" id="cl${j}">${brSpans(l[0],j*100,false,true)}</span>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="chAll(0.7)">🔊 קוראות יחד</button><button class="btn ghost" data-act="chAll(0.5)">🐢 לאט</button></div>
      <div class="row"><button class="btn" data-act="chDone()">סיימנו! 🎉</button></div></div>`;
  }
  window.scrollTo(0,0);
}
/** מקריא את השורה הנוכחית בשיר במהירות r ומדגיש מילה אחרי מילה. */
function chSay(r){ const el=document.getElementById("cl"+CH.li); if(!el) return; /* המסך התחלף לפני שהטיימר הגיע */ speakHL(CH.c.lines[CH.li][0],r,[...el.querySelectorAll(".w")]); }
/** מקריא את כל שורות השיר ברצף (קריאה יחד). */
function chAll(r){ let i=0; const n=CH.c.lines.length; const go=()=>{ if(i>=n||CH.mode!=="together") return; const el=document.getElementById("cl"+i); if(!el) return; speakHL(CH.c.lines[i][0],r,[...el.querySelectorAll(".w")],()=>{ i++; setTimeout(go,200); }); }; go(); }
/** בודק במיקרופון את השורה הנוכחית בשיר. */
function chMic(){ setMsg("מקשיב... 👂"); listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
  const [g,a]=brMarkHeard(document.getElementById("cl"+CH.li),alts); if(g===a){ setMsg("בדיוק כמו ההד! 🌟","good"); earn(1,true); } else setMsg(`${g} מתוך ${a} מילים נשמעו ברור.`,"soft"); }); }
/** מסמן שהשיר נקרא ושומר. בפעם הראשונה נותן פרס. */
function chDone(){ save.chDone=save.chDone||[]; const first=!save.chDone.includes(CH.c.t); if(first) save.chDone.push(CH.c.t); persist();
  gameEnd("zrima",`startChant(${CH.idx})`,0,0,`<p>${first?"שיר חדש באוסף! ":""}שירים קוראים שוב ושוב, וכל פעם זה זורם יותר 🎵</p><div class="row"><button class="btn ghost" data-act="showChants()">🎵 עוד שירים</button></div>`); }

/* ---- 🃏 אוצר מילים: כרטיסיות עם חזרה במרווחים (לייטנר) ---- */
const LEIT_GAP=[0,1,2,4,8,16];
const dayNum=()=>Math.floor(Date.now()/864e5);
/** נתוני הכרטיסיות השמורים: באיזו קופסת חזרה נמצאת כל מילה. */
function leit(){ return save.leit=save.leit||{}; }
/** כמה מילים בקבוצה set כבר יושבות טוב (קופסה 3 ומעלה). */
function vocabKnown(set){ const V=(window.VOCAB||{})[set]||[], L=leit(); return V.filter(v=>(L[v[0]]||{}).box>=3).length; }
let FC=null;
/** מתחיל תרגול כרטיסיות אוצר מילים לקבוצה set. */
function startCards(set){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE="cards"; document.body.classList.add("hasTuli");
  const V=(window.VOCAB||{})[set]||[], L=leit(), today=dayNum();
  const due=V.filter(v=>L[v[0]] && L[v[0]].due<=today).sort((a,b)=>L[a[0]].box-L[b[0]].box);
  const fresh=shuffle(V.filter(v=>!L[v[0]]));
  const deck=due.slice(0,10).concat(fresh.slice(0,Math.max(4,12-due.length))).slice(0,12);
  FC={set,deck:shuffle(deck),i:0,flip:false,good:0,again:[]};
  drawCard();
}
/** מדגיש בתוך משפט הדוגמה ex את המילה w. */
function exHTML(ex,w){ return ex.replace(new RegExp("\\b("+w+"\\w*)","i"),'<b class="focus">$1</b>'); }
/** מצייר את הכרטיסייה הנוכחית (מילה, פירוש ודוגמה). */
function drawCard(){
  const v=FC.deck[FC.i], ch=CHAPTERS.find(c=>c.id===FC.set)||{t:""};
  if(!v){
    if(FC.again.length){ FC.deck=shuffle(FC.again); FC.again=[]; FC.i=0; FC.flip=false; drawCard(); return; }
    gameEnd("zichrona",`startCards('${FC.set}')`,FC.good,0,`<p>מילים שידעת יחזרו בעוד כמה ימים, ומילים שהיו קשות יחזרו מחר. ככה הן נשמרות בזיכרון לאורך זמן 🧠</p><p>${vocabKnown(FC.set)} מילים כבר "בכיס" בתחנה הזאת.</p>`); return; }
  const b=(leit()[v[0]]||{}).box||0;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">🃏 כרטיסיות · ${ch.t} · ${FC.i+1} מתוך ${FC.deck.length}</span><span></span></div>
    <div class="card" style="text-align:center">
      ${FC.i===0&&!FC.flip?sisSay("zichrona","קוראים את המילה ואת המשפט, מנסים להיזכר מה היא אומרת, ורק אז הופכים את הכרטיס. <b>ידעתי</b> = המילה תחזור בעוד כמה ימים. <b>עוד לא</b> = היא תחזור עוד מעט."):""}
      <div class="fcard">${"⭐".repeat(b)}<div class="bigword" style="font-size:${cardWordSize(v[0])}">${v[0]}</div>
        ${posChipHTML(v[0])}
        <p class="en" style="font-size:1.35em;text-align:center">${exHTML(v[2],v[0])}</p>
        ${FC.flip?`<p style="font-size:1.6em"><b>${v[1]}</b></p>${familyHTML(v[0])}`:""}</div>
      ${FC.flip?twinBox(v[0].toLowerCase()):""}
      <div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.7)}, v[0].replace(/'/g,""))}">🔊 המילה</button><button class="btn ghost" data-act="${act((p0)=>{speak(p0,0.75)}, v[2].replace(/`/g,""))}">🔊 המשפט</button></div>
      <div class="row">${FC.flip?`<button class="btn" data-act="cardMark(1)">✔ ידעתי</button><button class="btn ghost" data-act="cardMark(0)">🔁 עוד לא</button>`:`<button class="btn" data-act="${act(()=>{FC.flip=true;drawCard()})}">🔄 להפוך את הכרטיס</button>`}</div></div>`;
  window.scrollTo(0,0);
}
/** מסמן שהמילה בכרטיסייה ידועה (ok) או לא, ומעביר אותה בין קופסאות החזרה. */
function cardMark(ok){
  const v=FC.deck[FC.i], L=leit(), e=L[v[0]]||{box:0};
  if(ok){ e.box=Math.min(5,e.box+1); e.due=dayNum()+LEIT_GAP[e.box]; FC.good++; earn(1,true); }
  else { e.box=1; e.due=dayNum()+1; FC.again.push(v); }
  L[v[0]]=e; persist(); FC.i++; FC.flip=false; drawCard();
}
/** רשימת מילות האוצר של הקבוצה set. */
function vocabPool(set){ return ((window.VOCAB||{})[set]||[]); }
/** מתחיל משחק פירושים לקבוצת המילים set. */
function startMeaning(set){
  const V=vocabPool(set);
  const items=freshPick("mean_"+set,V,8,v=>v[0]).map(v=>({show:`<div class="bigword" style="font-size:${cardWordSize(v[0])}">${v[0]}</div><p class="en" style="text-align:center">${exHTML(v[2],v[0])}</p><p>מה פירוש המילה?</p>`,
    opts:[v[1],...pickN([...new Set(V.map(x=>x[1]))].filter(h=>h!==v[1]),3)],ans:0,say:v[0],w:v[0],x:`<bdi class="en">${v[0]}</bdi> = ${v[1]}`}));
  startQZ({title:"🔤 מה פירוש המילה?",sis:"zichrona",again:`startMeaning('${set}')`,back:"goMap()",items,intro:"קוראים את המילה ואת המשפט שלה, ובוחרים פירוש. המשפט עוזר לנחש לפי ההקשר."});
}
/** מתחיל משחק השלמת משפטים לקבוצת המילים set. */
function startComplete(set){
  const V=vocabPool(set);
  const items=freshPick("comp_"+set,V,8,v=>v[0]).map(v=>{ const re=new RegExp("\\b"+v[0]+"\\w*","i"), m=v[2].match(re);
    const shown=m?v[2].replace(re,'<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;</span>'):v[2];
    return {show:`<p class="en" style="font-size:1.6em;text-align:center;line-height:1.8">${shown}</p><p>איזו מילה משלימה את המשפט?</p>`,
      opts:[v[0],...pickN(V.filter(x=>x!==v).map(x=>x[0]),3)],ans:0,en:true,w:v[0],x:`<bdi class="en">${v[0]}</bdi> = ${v[1]}`,sayAfter:v[2]}; });
  startQZ({title:"🧩 השלמת משפט",sis:"dikduka",again:`startComplete('${set}')`,back:"goMap()",items,intro:"כמו בפסיכומטרי: משפט עם מילה חסרה, וארבע אפשרויות. קוראים את כל המשפט, ומנסים להבין מה <b>ההקשר</b> דורש לפני שמסתכלים על התשובות."});
}
function startConnect(st){
  // בתחנה: רק מילות הקישור של הרמה שלה (games-level-fit.js). בלי תחנה: הכול
  const lv=st&&window.CONNECT_LV?CONNECT_LV[st]:0, pool=(window.CONNECT||[]).filter(q=>!lv||q.lv===lv);
  const items=freshPick("connect"+(lv?"_"+lv:""),pool,8,q=>q.s).map(q=>({show:`<p class="en" style="font-size:1.6em;text-align:center;line-height:1.8">${q.s.replace("___",'<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;</span>')}</p><p>איזו מילת קישור מתאימה?</p>`,
    opts:q.o,ans:q.a,en:true,x:q.x,sayAfter:q.s.replace("___",q.o[q.a])}));
  startQZ({title:"🔗 מילות קישור",sis:"dikduka",again:()=>st?startConnect(st):startConnect(),back:"goMap()",items,intro:"מילות קישור הן <b>שלטי הדרכים</b> של הטקסט: <bdi class='en'>but, so, because, however, although</bdi>. הן אומרות אם בא עכשיו ניגוד, סיבה, תוצאה או דוגמה. מי שמזהה אותן, מבין טקסט ארוך הרבה יותר בקלות."});
}
/** מתחיל תרגול ניסוח מחדש. בתחנה st רק משפטים של אותה תחנה. */
function startRestate(st){
  const pool=(window.RESTATE||[]).filter(q=>!st||!q.st||q.st===st);
  const items=freshPick("restate"+(st?"_"+st:""),pool,6,q=>q.s).map(q=>({show:`<p class="en" style="font-size:1.5em;text-align:center;line-height:1.8"><b>${q.s}</b></p><p>איזה משפט אומר <b>אותו דבר</b> במילים אחרות?</p>`,
    opts:q.o,ans:q.a,en:true,x:q.x}));
  startQZ({title:"🔁 ניסוח מחדש",sis:"zichrona",again:()=>st?startRestate(st):startRestate(),back:"goMap()",items,intro:"כמו בפסיכומטרי: משפט אחד, וארבעה ניסוחים. רק אחד אומר <b>בדיוק</b> את אותו הדבר. טיפ: שימי לב למילים קטנות שמשנות הכול: <bdi class='en'>not, only, few, never, unless</bdi>."});
}
// משחקים חדשים בגן המשחקים
GAMES.push(
 {id:"nonsense",e:"🔊❓",name:"מילות תפל",sis:"tzlila",run:"startNonsense()",d:"מילים שלא קיימות, כמו zop. קוראים צליל אחרי צליל."},
 {id:"sbox",e:"📦",name:"קופסאות צלילים",sis:"tzlila",run:"startSoundBox()",d:"שומעים מילה וסופרים כמה צלילים יש בה."},
 {id:"chain",e:"⛓️",name:"שרשרת מילים",sis:"otiya",run:"startChain()",d:"משנים אות אחת, למשל מ-cat ל-hat. בוחרים את המילה ששמעת."},
 {id:"sort",e:"🗂️",name:"מיון מילים",sis:"otiya",run:"startSort()",d:"ממיינים מילים לשתי קבוצות לפי הצליל. בכל סיבוב זוג אחר."},
 {id:"chants",e:"🎵",name:"שירי קריאה",sis:"zrima",run:"showChants()",d:"חרוזים מצחיקים. קודם הד: שומעים וחוזרים, ואז קוראים יחד."}
);
// משחקים לתחנות המתקדמות ($C = התחנה)
const XGAMES=[
 {id:"cards",e:"🃏",name:"כרטיסיות מילים",run:"startCards('$C')",d:"מילה, משפט, ולהפוך. מה שידעת חוזר בעוד כמה ימים."},
 {id:"meaning",e:"🔤",name:"מה פירוש המילה?",run:"startMeaning('$C')",d:"מילה במשפט, ובוחרים את הפירוש."},
 {id:"complete",e:"🧩",name:"השלמת משפט",run:"startComplete('$C')",d:"משפט עם מילה חסרה וארבע אפשרויות, כמו בפסיכומטרי."},
 {id:"connect",e:"🔗",name:"מילות קישור",run:"startConnect('$C')",d:"but, so, however, although: מה מחבר נכון?"},
 {id:"restate",e:"🔁",name:"ניסוח מחדש",run:"startRestate('$C')",d:"איזה משפט אומר אותו דבר? כמו בפסיכומטרי."},
 {id:"chants",e:"🎵",name:"שירי קריאה",run:"showChants()",d:"חרוזים לקריאת הד ולקריאה יחד."},
 {id:"tuli",e:"🐛",name:"הפינה של טולי",run:"startTuliQuiz()",d:"שאלות על חוקי הקריאה."}
];
