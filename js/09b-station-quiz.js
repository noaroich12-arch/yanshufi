/* 09b-station-quiz.js: מבחן תחנה, כלל המשחקים ('קודם מה שעוד לא היה') ושאר המשחקים בתוך תחנה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* --- מבחן: מילים חדשות וחלשות מופיעות יותר; נכון = עולה רמה, טעות = חוזרת להתחלה --- */
let Q=null;
/** מתחיל מבחן מבנק המילים: עד 10 מילים, כשמילים חלשות מופיעות יותר. */
function startQuiz(){
  const b=bank(); if(!b.length){ showBank(); return; }
  const weighted=[]; b.forEach(x=>{ for(let k=0;k<4-Math.min(3,x.lvl);k++) weighted.push(x); });
  const pick=[]; shuffle(weighted).forEach(x=>{ if(!pick.includes(x) && pick.length<10) pick.push(x); });
  const types=["en2he","ear","he2en"];
  Q={items:pick.map((x,i)=>({x,t:types[i%3]})),i:0,good:0,retry:new Set()};
  drawQuiz();
}
/** בוחר תשובות שגויות למילה x במבחן, מהבנק ומשאר המילים המוכרות. */
function distractors(x,field){
  const known=allKnown(), pool=bank().filter(b=>b.w!==x.w&&b.he).map(b=>({w:b.w,he:b.he}))
    .concat(Object.keys(known).filter(k=>k!==x.w).map(k=>({w:k,he:known[k]})));
  const seen=new Set([field==="he"?x.he:x.w]); const out=[];
  shuffle(pool).forEach(p=>{ const v=p[field]; if(v && !seen.has(v) && out.length<2){ seen.add(v); out.push(v); } });
  return out;
}
/** מצייר את השאלה הנוכחית במבחן הבנק, ובסופו את הסיכום. */
function drawQuiz(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const p=Math.round(100*Q.i/Q.items.length);
  let h=`<div class="progress"><div style="width:${p}%"></div></div><div class="hint">מבחן מבנק המילים</div>`;
  if(Q.i>=Q.items.length){
    h+=`<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉📒</div><h2>${Q.good} מתוך ${Q.items.length}</h2>
      <p>מילים שהיו קשות חזרו להתחלה, ויופיעו יותר במבחן הבא. כך הן נדבקות לאט לאט.</p>
      <div class="row"><button class="btn alt" data-act="startQuiz()">✏️ עוד מבחן</button><button class="btn ghost" data-act="showBank()">📒 לבנק</button><button class="btn" data-act="goMap()">🗺️ למפה</button></div></div>`;
    $app.innerHTML=h; return;
  }
  const {x,t}=Q.items[Q.i]; Q.tried=false;
  if(!x.he && t!=="ear") Q.items[Q.i].t="ear";
  const tt=Q.items[Q.i].t;
  if(tt==="en2he"){
    const opts=shuffle([x.he,...distractors(x,"he")]);
    h+=`<div class="card">${owlSay("קראי את המילה. <b>מה היא אומרת?</b>")}${chunksHTML(x.w,"",false)}
      <div class="row"><button class="btn alt" data-act="speak('${x.w}',0.6)">🔊</button></div>
      <div class="row">${opts.map(o=>`<button class="opt" data-act="${act((el)=>{quizPick(el,o,x.he)})}">${o}</button>`).join("")}</div>`;
  } else if(tt==="he2en"){
    const opts=shuffle([x.w,...distractors(x,"w")]);
    h+=`<div class="card">${owlSay(`איך אומרים באנגלית: <b>${x.he}</b>?`)}
      <div class="row">${opts.map(o=>`<button class="opt en" data-act="quizPick(this,'${o}','${x.w}')">${o}</button>`).join("")}</div>`;
  } else {
    const opts=shuffle([x.w,...distractors(x,"w")]);
    h+=`<div class="card">${owlSay("👂 הקשיבי. <b>איזו מילה שמעת?</b>")}
      <div class="row"><button class="btn alt" data-act="speak('${x.w}',0.6)">🔊 שוב</button></div>
      <div class="row">${opts.map(o=>`<button class="opt en" data-act="quizPick(this,'${o}','${x.w}')">${o}</button>`).join("")}</div>`;
    setTimeout(()=>speak(x.w,0.6),350);
  }
  h+=`<div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** תשובה במבחן הבנק: אם o נכונה מעלה את רמת המילה ונותן פרס. */
function quizPick(b,o,ans){
  const it=Q.items[Q.i], x=it.x;
  if(o===ans){
    b.classList.add("right");
    if(!Q.tried){ Q.good++; x.lvl=Math.min(3,x.lvl+1); earn(1); srsRecord(x.w,true); }
    persist();
    setMsg(`נכון! 🌟 <bdi>${x.w}</bdi> = ${x.he||""}`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{Q.i++;drawQuiz()})}">הבא ←</button>`;
  } else {
    b.classList.add("wrong"); bad();
    if(!Q.tried){ x.lvl=0; srsRecord(x.w,false); confRecord(ans,o); persist(); if(!Q.retry.has(x.w)){ Q.retry.add(x.w); Q.items.push({x,t:it.t}); } }
    Q.tried=true;
    setMsg("לא בדיוק. נסי שוב. המילה הזאת תחזור בסוף המבחן.","soft");
  }
}

/* =====================================================================
   🎪 גן המשחקים: האחיות של ינשופי, וכל אחת מתמחה במשהו אחר
   ===================================================================== */
const SISTERS = {
  tzlila:{name:"צלילה",   acc:"🎀", bg:"#ffe3ee", what:"אחות הצלילים"},
  otiya: {name:"אותיה",   acc:"👓", bg:"#e1efff", what:"אחות האותיות"},
  zrima: {name:"זרימה",   acc:"🌿", bg:"#e3f6e9", what:"אחות הקריאה הזורמת"},
  dikduka:{name:"דקדוקה", acc:"🎓", bg:"#efe6ff", what:"אחות הדקדוק"},
  zichrona:{name:"זיכרונה",acc:"⭐", bg:"#fff6cc", what:"אחות הזיכרון"},
  yanshufi:{name:"ינשופי", acc:"🎲", bg:"#ffeedd", what:"ינשופי בעצמו"}
};
/* ---- כלל גורף לכל המשחקים: קודם מה שעוד לא היה. רק אחרי שעוברים על כל המאגר מתחילים מחדש,
        וגם אז מה שהיה בסיבוב האחרון לא חוזר מיד. נשמר בין פתיחות של המשחק ---- */
function freshPick(key, pool, n, idf){
  idf = idf || (x=>typeof x==="string"?x:JSON.stringify(x));
  if(typeof scoped==="function" && scoped()) key=key+"@"+(SCOPE_W!==null?SCOPE_W:SCOPE_SET.join("-")); // לכל תחנה זיכרון נפרד של מה שכבר הוצג
  save.seen=save.seen||{}; const seen=save.seen[key]||[];
  const fresh=pool.filter(x=>!seen.includes(idf(x)));
  if(fresh.length>=n){
    const pick=shuffle(fresh).slice(0,n);
    save.seen[key]=seen.concat(pick.map(idf)); persist(); return pick;
  }
  // המאגר נגמר: מה שנשאר חדש, ואחריו ישנים שלא היו בסיבוב האחרון
  const last=new Set(seen.slice(-n));
  const older=shuffle(pool.filter(x=>seen.includes(idf(x)) && !last.has(idf(x))));
  const recent=shuffle(pool.filter(x=>last.has(idf(x))));
  const pick=shuffle(fresh).concat(older,recent).slice(0,n);
  save.seen[key]=pick.map(idf); persist();   // מחזור חדש מתחיל
  return shuffle(pick);
}
/** תג של אחת מאחיותיו של ינשופי (צבע, פרצוף וסמל) לפי המפתח k. */
function sis(k, size){ const s=SISTERS[k]; return `<span class="sis" style="background:${s.bg};${size?`font-size:${size}em`:""}">${s.face||"🦉"}<span style="font-size:.5em;margin-right:-.3em;align-self:flex-start">${s.acc}</span></span>`; }
/** בועת דיבור של אחת האחיות k עם הטקסט html. */
function sisSay(k, html){ const s=SISTERS[k]; return `<div class="say">${sis(k)}<div class="bubble" style="background:${s.bg};border-color:rgba(0,0,0,.08)"><b>${s.name}:</b> ${html}</div></div>`; }
const GAMES = [
  {id:"snakes",  e:"🐍🎲", name:"נחשים וסולמות", sis:"yanshufi", run:"startSL()",      d:"מירוץ נגד ינשופי. קוראים מילה, זורקים קובייה, מטפסים בסולמות."},
  {id:"balloons",e:"🎈",   name:"בלונים",         sis:"tzlila",   run:"startBalloons()", d:"שומעים מילה ומפוצצים את הבלון הנכון."},
  {id:"missing", e:"🕵️",   name:"האות החסרה",     sis:"otiya",    run:"startMissing()",  d:"איזו תנועה חסרה במילה? בדיוק בשביל hat ו-hot."},
  {id:"baskets", e:"🧺",   name:"סלסלות הצלילים", sis:"tzlila",   run:"startBaskets()",  d:"מקשיבים למילה ומכניסים לסלסלה של הצליל."},
  {id:"build",   e:"🧩",   name:"בונים מילה",     sis:"otiya",    run:"startBuild()",    d:"שומעים, רואים תמונה, ובונים את המילה מאותיות."},
  {id:"memory",  e:"🃏",   name:"זיכרון תמונות",  sis:"zichrona", run:"startMemory()",   d:"הופכים קלפים ומחברים מילה לתמונה שלה."},
  {id:"pyramid", e:"🔺",   name:"פירמידת משפט",   sis:"zrima",    run:"startPyramid()",  d:"המשפט גדל מילה אחרי מילה, וקוראים אותו שוב ושוב."},
  {id:"grammar", e:"✏️",   name:"משפטים חכמים",   sis:"dikduka",  run:"startGrammar()",  d:"a או an? is או are? בוחרים את המילה שמשלימה."}
];
/** כרטיס הכניסה לגן המשחקים במפה. */
function gamesCard(){
  return `<div class="card" style="background:linear-gradient(135deg,#fff4e2,#ffe9f1,#e6f3ff)">
    <div class="say"><div class="owl">🎪</div><div class="bubble"><b>גן המשחקים של ינשופי והאחיות</b> 🎈 משחקים קצרים ונעימים עם המילים שכבר למדת. בכל משחק מרוויחים ⭐ ומדבקה לאלבום.</div></div>
    <div class="row"><button class="btn" data-act="showGames()">🎪 לגן המשחקים</button>${wheelReady()?`<button class="btn alt" data-act="showWheel()">🎡 גלגל המזל של היום!</button>`:""}</div></div>`;
}
/** מציג את גן המשחקים: אריחי המשחקים של ינשופי והאחיות. */
function showGames(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  let h=`<div class="card">${owlSay("ברוכה הבאה לגן המשחקים! 🎪 בוחרים משחק, ומשחקים בקצב שלך.")}</div>
    ${scopeBar()}
    <div class="tiles">${GAMES.map(g=>{ const s=SISTERS[g.sis], fit=scopeFits(g.id); return `<button class="tile ${fit?"":"nofit"}" style="background:${s.bg}" data-act="${g.id==="bridge"?actFrom(g.run):introOn(g.id,g.run)}">
      <span class="e">${g.e}</span><b>${g.name}</b><span>${sis(g.sis,.8)} עם ${s.name}</span><span style="color:var(--ink);font-size:.95em">${g.d}</span>${fit?"":`<span class="hint">לא מתאים לתחנה שבחרת: ייקחו מילים מכל מה שלמדת</span>`}</button>`; }).join("")}</div>
    <div class="tiles" style="margin-top:14px">
      <button class="tile" style="background:#e6f3ff" data-act="showListening()"><span class="e">👂</span><b>הבנת הנשמע</b><span class="hint">${Object.keys(save.listen||{}).length} מתוך ${LISTEN.length} פסקאות</span></button>
      <button class="tile" style="background:#fff4e2" data-act="showLifeWords()"><span class="e">🧺</span><b>מילים מהחיים</b><span class="hint">${(window.LIFE_RAW||[]).length} נושאים: בגדים, אוכל, בית...</span></button>
      <button class="tile" style="background:#fff0f5" data-act="showFun()"><span class="e">🎪</span><b>מגרש המשחקים</b><span class="hint">טוויסטרים, חידות, תפזורת, בינגו</span></button>
      <button class="tile" style="background:#e9f7ee" data-act="showReal()"><span class="e">🌍</span><b>אנגלית מהחיים</b><span class="hint">שיחות, הודעות, ביטויים, שירים</span></button>
      <button class="tile" style="background:#eef7e6" data-act="showComfort()"><span class="e">🌿</span><b>נוחות והרגשה</b><span class="hint">מצב רגוע, גודל כתב, מטרה, תעודה</span></button>
      <button class="tile" style="background:#fdeeee" data-act="showIrregular()"><span class="e">🔁</span><b>פעלים לא סדירים</b><span class="hint">go, went, gone</span></button>
      <button class="tile" style="background:#fff4e0" data-act="showOpposites()"><span class="e">↔️</span><b>הפכים ומילים קרובות</b><span class="hint">hot/cold, buy/purchase</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showHomo()"><span class="e">🤔</span><b>מילים שמתבלבלות</b><span class="hint">two/too, see/sea, affect/effect</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showIntonation()"><span class="e">🎵</span><b>אינטונציה וקצב</b><span class="hint">שאלה עולה, משפט יורד</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showMini()"><span class="e">🪤</span><b>מספרים וחברים מטעים</b><span class="hint">איך קוראים 3:30 ו-1st, ומילים שמטעות</span></button>
      <button class="tile" style="background:#f4f0fa" data-act="showLevels()"><span class="e">📊</span><b>מילים לפי רמה</b><span class="hint">מיסודות ועד פסיכומטרי</span></button>
      <button class="tile" style="background:#f4f0fa" data-act="showMemory()"><span class="e">🧠</span><b>הזיכרון שלי</b><span class="hint">דימויים, גן מילים, מחברת טעויות, אתגר שבועי</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showWriteSpeak()"><span class="e">✍️</span><b>כתיבה ודיבור</b><span class="hint">הכתבה, כתיבה קצרה, בגרות ודיבור</span></button>
      <button class="tile" style="background:#fff" data-act="showWheel()"><span class="e">🎡</span><b>גלגל המזל</b><span class="hint">${wheelReady()?"מחכה לך היום!":"חוזר מחר"}</span></button>
      <button class="tile" style="background:#fff" data-act="showAlbum()"><span class="e">📔</span><b>אלבום המדבקות</b><span class="hint">${(save.stickers||[]).length} מתוך ${STICKERS.length}</span></button>
      <button class="tile" style="background:#fff" data-act="showWardrobe()"><span class="e">🚪</span><b>הארון של ינשופי</b><span class="hint">🌰 ${save.wallet||0} בלוטים</span></button>
      <button class="tile" style="background:#fff" data-act="showNest()"><span class="e">🍪</span><b>להאכיל את ינשופי</b><span class="hint">${mood().e} ${mood().txt}</span></button>
    </div>
    <div class="row"><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div>`;
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** שורת הכותרת של משחק: חזרה לגן, שם המשחק, התקדמות (i מתוך n) ופס התקדמות. */
function gameTop(k, title, i, n){
  return `<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">${title}${n?` · ${Math.min(i+1,n)} מתוך ${n}`:""}</span><span></span></div>
    ${n?`<div class="progress"><div style="width:${Math.round(100*i/n)}%"></div></div>`:""}`;
}
// סוף משחק: כוכבים, מדבקה, ובחירה מה הלאה
function gameEnd(k, again, good, total, extra){
  earn(2, true); const st=giveSticker(true);
  const s=SISTERS[k];
  $app.innerHTML=`<div class="card" style="text-align:center;background:${s.bg}">${sis(k,2.2)}
    <h2>${total&&good/total>=.8?"איזה כיף! ממש מצוין":"יופי של משחק!"} 🎉</h2>
    ${total?`<p style="font-size:1.2em">הצלחת ${good} מתוך ${total}</p>`:""}${extra||""}
    <p>+2 ⭐ על המשחק${st?`, ומדבקה חדשה לאלבום:`:""}</p>${st?`<div style="font-size:4em" class="bounce">${st}</div>`:""}
    <div class="row"><button class="btn" data-act="${actFrom(again)}">🔁 עוד סיבוב</button><button class="btn alt" data-act="showGames()">🎪 משחק אחר</button><button class="btn ghost" data-act="goMap()">🗺️ מפה</button></div></div>`;
  tone(SFX.gift); confetti(); window.scrollTo(0,0);
}
