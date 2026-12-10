/* 15-bridge-steps.js: שלבי מהמילה לפסקה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ==================================================================
   🗺️ מפת המסע: שביל של תחנות, מהאותיות ועד קריאה מתקדמת
   ================================================================== */
const CHAPTERS = [
  {id:"letters",e:"🔤",t:"האותיות",sub:"שם של כל אות, הצליל שלה, אות גדולה ואות קטנה, ואותיות שמתבלבלות",kind:"letters"},
  {id:"c1",w:0,e:"🌱",t:"התנועות הקצרות",sub:"המילים הראשונות: <bdi>cat, pig, sun</bdi>. תנועה אחת בין עיצורים"},
  {id:"c1b",w:0.5,e:"🔗",bg:"#e3f0ff",t:"זוגות תנועות",sub:"שתי תנועות שהולכות יחד: <bdi>rain, bee, boat, night, moon</bdi>"},
  {id:"c2",w:1,e:"🌉",t:"צמדים",sub:"שתי אותיות שנשמעות כצליל אחד: <bdi>sh, ch, th, ck</bdi>"},
  {id:"c3",w:2,e:"⛰️",t:"צירופים",sub:"עיצורים צמודים: <bdi>stop, frog, hand</bdi>, ומילות לב ראשונות"},
  {flag:"🎉 מכאן כבר קוראים! בכל תחנה מחכים טקסטים פשוטים: סיפורים, פתקים, מודעות"},
  {id:"c4",w:3,e:"✨",t:"תנועה ארוכה: ה-e הקסומה",sub:"<bdi>cake, kite, home</bdi>. וגם y בסוף מילה, ו-c ו-g רכות"},
  {id:"c5",w:4,e:"🏔️",t:"שתי אותיות תנועה",sub:"צמדי תנועות: <bdi>ee, ai, oa, igh, oo</bdi>"},
  {id:"c6",w:5,e:"🌀",t:"r וצלילים מיוחדים",sub:"<bdi>car, bird, coin, cloud, saw</bdi>"},
  {id:"c7",w:6,e:"🏰",t:"סיומות ותחיליות",sub:"<bdi>jumped, running, bigger, unhappy, helpful</bdi>"},
  {id:"c8",w:7,e:"🌈",t:"מילים ארוכות",sub:"חלוקה להברות, ההברה החזקה, והתנועה הבלועה"},
  {id:"c9",w:8,e:"🤫",t:"אותיות שקטות ומילים מתקדמות",sub:"<bdi>knife, night, phone, nature, station</bdi>"},
  {flag:"🎓 מכאן: קריאה מתקדמת, צעד אחר צעד עד הפסיכומטרי"},
  {id:"f1",w:9,adv:1,e:"🏠",t:"שטף בחיי היום-יום",sub:"מיילים, מתכונים, ביקורות ופתקים. עתיד, to או ing, ו-50 מילים מהיום-יום",gram:["future","gerund"],games:["cards","meaning","complete","connect"]},
  {id:"f2",w:10,adv:1,e:"🔬",t:"טקסט שמסביר משהו",sub:"רעיון מרכזי, למי מתייחסת המילה, מילות קישור. סביל והווה מושלם",gram:["passive","perfect"],games:["cards","meaning","complete","connect"]},
  {id:"f3",w:11,adv:1,e:"📝",t:"רמת בגרות",sub:"כתבות ומאמרי דעה, שאלות באנגלית. משפטי תנאי, who/which, must/should",gram:["cond","rel","modal"],games:["cards","meaning","complete","connect","pcol","pphr","pmcol","pmphr"]},
  {id:"f4",w:12,adv:1,e:"🏛️",t:"אנגלית אקדמית",sub:"קטעים אקדמיים, לפרק משפט ארוך, הסקה, אוצר מילים אקדמי. דיבור עקיף",gram:["reported"],games:["cards","meaning","complete","connect","restate","pcol","pphr","pmcol","pmphr"]},
  {id:"f5",w:13,adv:1,e:"🏆",t:"הכנה לפסיכומטרי",sub:"השלמת משפט, ניסוח מחדש והבנת הנקרא, עם מילים ברמה גבוהה",gram:[],games:["cards","meaning","complete","restate","pcol","pphr","pmcol","pmphr"]}
];
const chLevels = c => LEVELS.map((L,li)=>[L,li]).filter(([L])=>L.world===c.w && L.ready);
/** מצב הפרק c במפה: עתידי, חדש, התחיל או הושלם. */
function chState(c){
  if(c.future) return "future";
  if(c.kind==="letters"){ const n=(save.letters||[]).length; return n>=26?"done":n?"started":"new"; }
  if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w), d=tx.filter(t=>txDone(t.id)).length, lw=vocabKnown(c.id);
    return (d===tx.length && lw>=25)?"done":(d||lw)?"started":"new"; }
  const ls=chLevels(c); const done=ls.filter(([L])=>(save.stars[L.id]||0)>0).length;
  return done===ls.length?"done":(done||ls.some(([L])=>(save.pos||{})[L.id]))?"started":"new";
}
/** הפרק הנוכחי במפה: הראשון שעוד לא הושלם. */
function curChapter(){ return CHAPTERS.find(c=>c.id && !c.future && chState(c)!=="done") || CHAPTERS.find(c=>c.id==="c9"); }
let OPEN_CH=null;
/** פותח או סוגר פרק id במפה וגולל אליו. */
function toggleCh(id){ OPEN_CH = OPEN_CH===id ? "" : id; goMap(); const el=document.getElementById("st_"+id); if(el) el.scrollIntoView({block:"start"}); }
/** ממשיך מאיפה שעצרה: לפרק האותיות או לשלב הראשון שעוד אין בו כוכבים. */
function continueHere(){
  const c=curChapter(); if(c.kind==="letters"){ showLetters(); return; }
  const ls=chLevels(c), nx=ls.find(([L])=>!(save.stars[L.id]||0)) || ls[0]; startLevel(nx[1]);
}
/** כרטיס המדריך שמסביר את המשחקים, פתוח עד שנקרא פעם אחת. */
function guideCard(){
  const gl=GAMES.filter(g=>!["bridge","tuli"].includes(g.id));
  return `<details class="card guide" ${save.guideSeen?"":"open"} data-toggle="${act((el)=>{if(!el.open){save.guideSeen=1;persist();}})}">
    <summary><b>🧭 איך מתמצאים במסע?</b> <span class="hint">לחיצה פותחת וסוגרת</span></summary>
    ${owlSay("שלום! אני <b>ינשופי</b> 🦉 הרוח פיזרה את האותיות של הספרייה שלי, ויחד נחזיר אותן, תחנה אחרי תחנה.")}
    <div class="gitems">
      <p>🗺️ <b>המפה</b> היא שביל של תחנות, מהקל לקשה. מתחילים <b>מהאותיות</b>, וממשיכים לפי הסדר. בכל תחנה לומדים חוק קריאה וקוראים בקול. לחיצה על תחנה פותחת אותה.</p>
      <p>📍 <b>"את כאן"</b> מסמן את התחנה הבאה שלך. הכפתור <b>"להמשיך מאיפה שעצרתי"</b> לוקח ישר לשם.</p>
      <details class="moreList"><summary>➕ עוד: טקסטים, גן המשחקים, טולי והפרסים</summary>
      <p>📖 <b>טקסטים:</b> בכל תחנה יש טקסטים שמתאימים למה שכבר למדת. קוראים את הטקסט כולו, ועונים על שאלות. ולקרוא צעד אחר צעד אפשר בגן המשחקים, ב"מהמילה לפסקה".</p>
      <p>🎪 <b>רוצים גרסה משחקית יותר?</b> נכנסים לתחנה שלכם, ומשם לגן המשחקים. המשחקים משתמשים במילים מהשלבים שכבר התחלתם, ולכן הכי טוב לעבור קודם בתחנה ואז לשחק. בגן יש:</p>
      <ul class="glist">${gl.map(g=>`<li>${g.e} <b>${g.name}</b>: ${g.d}</li>`).join("")}</ul>
      <p>🐛 <b>טולי התולעת:</b> נתקעים בתרגיל? הכפתור הירוק למטה בצד קורא לה. ובפינה של טולי יש שאלות על חוקי הקריאה.</p>
      <p>🦉 <b>ינשופי:</b> כל תשובה נכונה מביאה כוכב ובלוט. בכוכבים ינשופי גדל, ובבלוטים מאכילים אותו וקונים לו בגדים בארון.</p>
      </details>
    </div></details>`;
}
/** כפתורי המשך מהיר בראש המפה. */
function quickRow(){
  const c=curChapter();
  return `<div class="row qrow"><button class="btn" data-act="continueHere()">📍 להמשיך מאיפה שעצרתי: ${c.e} ${c.t}</button></div>
    <div class="row qrow"><button class="btn alt" data-act="showTexts()">📖 טקסטים</button><button class="btn alt" data-act="showGames()">🎪 גן המשחקים</button><button class="btn alt" data-act="startTuliQuiz()">🐛 הפינה של טולי</button>${wheelReady()?`<button class="btn ghost" data-act="showWheel()">🎡 גלגל המזל</button>`:""}</div>`;
}
/** כפתור של שלב במפה: שם, אות וכוכבים. */
function nodeHTML(L,li){ const st=save.stars[L.id]||0;
  return `<button class="node open" data-act="${act((p0)=>{startLevel(p0)}, li)}"><span class="k">${L.key}</span><span>${bidiT(L.title)}</span><span class="st">${"★".repeat(st)}${"☆".repeat(3-st)}</span></button>`; }
/** מצייר את מפת המסע: הפרקים עם השלבים שלהם. */
function mapHTML(){
  const cur=curChapter(); if(OPEN_CH===null) OPEN_CH=cur.id;
  let n=0, h=`<h2 class="maptitle">🗺️ מפת המסע</h2><div class="trail"><div class="tflag start">🏁 ההתחלה</div>`;
  CHAPTERS.forEach(c=>{
    if(c.flag){ h+=`<div class="tflag">${c.flag}</div>`; return; }
    const st=chState(c), isCur=c.id===cur.id, open=OPEN_CH===c.id && !c.future;
    const bg=c.bg||(c.w!==undefined?(WORLD_COLORS[c.w]||["#f1ecff","#e8f4ff","#fff0e6","#eef7ee","#fdf2d8"][c.w-9]||"#f4f1ec"):(c.future?"#f4f1ec":"#fff1d6"));
    let prog="";
    if(c.kind==="letters") prog=`${(save.letters||[]).length} מתוך 26 אותיות`;
    else if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w); prog=`${tx.filter(t=>txDone(t.id)).length} מתוך ${tx.length} טקסטים · ${vocabKnown(c.id)} מתוך ${((window.VOCAB||{})[c.id]||[]).length} מילים`; }
    else if(!c.future){ const ls=chLevels(c); prog=`${ls.filter(([L])=>(save.stars[L.id]||0)>0).length} מתוך ${ls.length} שלבים`; }
    h+=`<div class="stn ${st} ${isCur?"cur":""}" id="st_${c.id}">
      <div class="dot" style="background:${bg}">${st==="done"?"✓":c.e}<small>${c.future?"":n}</small></div>
      <div class="scard" style="background:${bg}">
        <div class="shead" ${c.future?"":`data-act="toggleCh('${c.id}')"`}>
          <div><b class="stitle">תחנה ${n}: ${c.t}</b> ${isCur?`<span class="here">📍 את כאן</span>`:""}${st==="done"?` <span class="donebadge">✓ הושלם</span>`:""}${c.future?` <span class="soon">🚧 בבנייה</span>`:""}
          <div class="ssub">${c.sub}</div>${prog?`<div class="hint" style="text-align:right">${prog}</div>`:""}</div>
          ${c.future?"":`<span class="chev">${open?"▲":"▼"}</span>`}
        </div>
        ${open?chapterBody(c):""}
      </div></div>`;
    n++;
  });
  return h+`<div class="tflag end">🏆 קריאה חופשית באנגלית</div></div>`;
}
/** תוכן הפרק c כשהוא פתוח: אותיות או רשימת שלבים ומשחקים. */
function chapterBody(c){
  if(c.kind==="letters") return `<div class="sbody">
    <p>כאן מכירים כל אות: איך קוראים לה, איך היא נשמעת, ואיך היא נראית גדולה וקטנה. גם למי שכבר מכירה, זה חיזוק טוב.</p>
    <div class="row"><button class="btn" data-act="showLetters()">🔤 לכל האותיות</button></div>
    <h4>🎮 משחקי אותיות</h4><div class="gchips">${LGAMES.map((g,i)=>`<button class="gchip" data-act="${introOn("lg"+i,"startLGame("+i+")")}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`).join("")}</div></div>`;
  if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w), V=(window.VOCAB||{})[c.id]||[], gt=GTOPICS();
    const gch=id=>{ const g=XGAMES.find(x=>x.id===id); return g?`<button class="gchip" data-act="${introOn(id,g.run.replace("$C",c.id))}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`:""; };
    return `<div class="sbody">
      <h4>📖 טקסטים לתחנה הזאת</h4><div class="txlist">${foldList(tx.map(txTile),4,"טקסטים")}</div>
      <h4>🃏 ${V.length} מילים של התחנה <span class="hint">${vocabKnown(c.id)} כבר יודעת</span></h4>
      <div class="gchips">${foldList(c.games.map(gch),4,"משחקים")}</div>
      ${c.gram.length?`<h4>✏️ דקדוק לתחנה</h4><div class="gchips">${c.gram.map(id=>{ const i=gt.findIndex(t=>t.id===id); return i<0?"":`<button class="gchip" data-act="startGrTopic(${i})">${gIcon(gt[i])} <b>${gName(gt[i])}</b><span>${gt[i].qs.length} משפטים</span></button>`; }).join("")}</div>`:""}
      <h4>🐛 ועוד</h4><div class="gchips">${gch("tuli")}</div></div>`; }
  const ls=chLevels(c), tx=(window.TEXTS||[]).filter(t=>t.w===c.w);
  const gl=GAMES.filter(g=>!["bridge","tuli"].includes(g.id) && (c.w>=1 || !["pyramid"].includes(g.id)) && (g.minW||0)<=c.w && gameFits(g.id,c.w));
  return `<div class="sbody">
    <h4>📚 השלבים של התחנה <span class="hint">לפי הסדר, מימין לשמאל</span></h4><div class="path">${ls.map(([L,li])=>nodeHTML(L,li)).join("")}</div>
    ${tx.length?`<h4>📖 טקסטים לתחנה הזאת</h4><div class="txlist">${foldList(tx.map(txTile),4,"טקסטים")}</div>`:""}
    <h4>🎪 לשחק עם המילים של התחנה</h4><p class="hint" style="text-align:right">המשחקים כאן לוקחים מילים רק מהשלבים של התחנה הזאת.</p>
    <div class="gchips">${foldList(gl.map(g=>`<button class="gchip" data-act="${introOn(g.id,"SCOPE_W="+c.w+";"+g.run)}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`),4,"משחקים")}</div></div>`;
}

/* ==================================================================
   🔤 פרק האותיות
   ================================================================== */
// L=אות, nm=איך קוראים לה, s=צליל (או שניים), w=מילה לדוגמה, e=תמונה, tip=הערה
const LETTERS = [
 {L:"A",nm:"אֵיי",s:["אַ קצרה, כמו ב-apple","אֵיי ארוכה, כמו ב-cake"],w:"apple",e:"🍎"},
 {L:"B",nm:"בִּי",s:["בּ"],w:"bus",e:"🚌"},
 {L:"C",nm:"סִי",s:["ק, כמו ב-cat","ס לפני e, i, y, כמו ב-city"],w:"cat",e:"🐱"},
 {L:"D",nm:"דִי",s:["ד"],w:"dog",e:"🐶"},
 {L:"E",nm:"אִי",s:["אֶ קצרה, כמו ב-egg","אִי ארוכה, כמו ב-he"],w:"egg",e:"🥚"},
 {L:"F",nm:"אֶף",s:["פ רפה"],w:"fish",e:"🐟"},
 {L:"G",nm:"גִ׳י",s:["ג, כמו ב-goat","ג׳ לפעמים לפני e, i, y, כמו ב-giraffe"],w:"goat",e:"🐐"},
 {L:"H",nm:"אֵייץ׳",s:["ה, נושפים"],w:"hat",e:"🎩"},
 {L:"I",nm:"אַיי",s:["אִ קצרה, כמו ב-insect","אַיי ארוכה, כמו ב-ice"],w:"insect",e:"🐞"},
 {L:"J",nm:"גֵ׳יי",s:["ג׳"],w:"juice",e:"🧃"},
 {L:"K",nm:"קֵיי",s:["ק"],w:"kite",e:"🪁"},
 {L:"L",nm:"אֶל",s:["ל"],w:"lion",e:"🦁"},
 {L:"M",nm:"אֶם",s:["מ"],w:"moon",e:"🌙"},
 {L:"N",nm:"אֶן",s:["נ"],w:"nose",e:"👃"},
 {L:"O",nm:"אוֹ",s:["אָ עמוקה, כמו ב-octopus","אוֹ ארוכה, כמו ב-go"],w:"octopus",e:"🐙"},
 {L:"P",nm:"פִּי",s:["פּ, תמיד דגושה"],w:"pig",e:"🐷"},
 {L:"Q",nm:"קְיוּ",s:["קוו. כמעט תמיד באה עם u: qu"],w:"queen",e:"👑"},
 {L:"R",nm:"אָר",s:["ר אנגלית: הלשון לא נוגעת בכלום"],w:"rabbit",e:"🐰"},
 {L:"S",nm:"אֶס",s:["ס, ולפעמים ז, כמו ב-dogs"],w:"sun",e:"☀️"},
 {L:"T",nm:"טִי",s:["ט"],w:"tree",e:"🌳"},
 {L:"U",nm:"יוּ",s:["אַ רפויה, כמו ב-umbrella","יוּ ארוכה, כמו ב-unicorn"],w:"umbrella",e:"☂️"},
 {L:"V",nm:"וִי",s:["ו, עם השיניים על השפה התחתונה"],w:"van",e:"🚐"},
 {L:"W",nm:"דַבְּל-יוּ",s:["וו, עם שפתיים עגולות"],w:"web",e:"🕸️"},
 {L:"X",nm:"אֶקְס",s:["קס, בעיקר בסוף מילה"],w:"box",e:"📦"},
 {L:"Y",nm:"וַאי",s:["י בתחילת מילה, כמו ב-yes","בסוף: אִי (happy) או אַיי (my)"],w:"yo-yo",e:"🪀"},
 {L:"Z",nm:"זִי",s:["ז"],w:"zebra",e:"🦓"}
];
const CONFUSE = [
 {set:["b","d"],tip:"טריק: המילה <bdi class='en'>bed</bdi> נראית כמו מיטה. b בצד אחד ו-d בצד השני, כמו שני קצוות המיטה.",
  items:[["bed",0],["dog",0],["bag",0],["dig",0],["bus",0],["desk",0],["big",0],["duck",0],["sad",2],["cab",2],["red",2],["web",2],["tub",2],["mad",2],["bib",0],["dad",0]]},
 {set:["p","q"],tip:"q כמעט תמיד באה עם u אחריה: <bdi class='en'>queen, quick</bdi>. אם אין u, זו כנראה p.",
  items:[["pen",0],["pig",0],["queen",0],["quiz",0],["pot",0],["quick",0],["pan",0],["quilt",0],["cup",2],["map",2]]},
 {set:["b","p"],tip:"b עם הבטן למעלה, p עם הבטן למעלה והקו יורד למטה, מתחת לשורה.",
  items:[["bat",0],["pat",0],["big",0],["pig",0],["bin",0],["pin",0],["cab",2],["cap",2],["tub",2],["tup",-1]].filter(x=>x[1]>=0)},
 {set:["m","w"],tip:"m עומדת על שתי רגליים, כמו הר כפול. w פתוחה למעלה, כמו כוס.",
  items:[["man",0],["map",0],["wet",0],["win",0],["mug",0],["wig",0],["web",0],["mop",0],["ham",2],["cow",2]]},
 {set:["n","h"],tip:"h היא n עם קו ארוך למעלה, כמו כיסא עם משענת.",
  items:[["net",0],["hen",0],["nut",0],["hut",0],["nap",0],["hat",0],["hop",0],["nod",0]]}
];
/** כרטיס של אות i: שם, צליל וצורה גדולה וקטנה, ומסמן שנראתה. */
function letterCard(i){
  const x=LETTERS[i]; save.letters=save.letters||[]; if(!save.letters.includes(x.L)){ save.letters.push(x.L); persist(); }
  return `<div class="lcard">
    <div class="lbig"><span>${x.L}</span><span>${x.L.toLowerCase()}</span></div>
    <p class="lname">קוראים לה: <b>${x.nm}</b> <button class="btn ghost small2" data-act="speak('${x.L}',0.6)">🔊 השם</button></p>
    <div class="lsnd">${x.s.map(s=>`<div>🗣️ <b>הצליל:</b> ${bidiT(s)}</div>`).join("")}</div>
    <div class="lex"><span style="font-size:3em">${x.e}</span><bdi class="en" style="font-size:2em;font-weight:bold"><span class="focus">${x.w[0]}</span>${x.w.slice(1)}</bdi>
      <button class="btn alt small2" data-act="speak('${x.w}',0.55)">🔊 ${x.w}</button></div>
  </div>`;
}
let LI=0;
/** מציג את פרק האותיות (אות אחת או רשימה). */
function showLetters(i){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE=null; document.body.classList.remove("hasTuli");
  const seen=new Set(save.letters||[]);
  if(i===undefined){
    $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">🔤 תחנה 0: האותיות</span><span></span></div>
      <div class="card">${sisSay("otiya","👓 ברוכה הבאה לתחנת האותיות! באנגלית יש <b>26 אותיות</b>. לכל אות יש <b>שם</b> (איך קוראים לה באלף-בית) ו<b>צליל</b> (איך היא נשמעת בתוך מילה). לחיצה על אות פותחת אותה.")}
      <div class="lgrid">${LETTERS.map((x,j)=>`<button class="ltl ${seen.has(x.L)?"seen":""}" data-act="showLetters(${j})"><b>${x.L}</b> ${x.L.toLowerCase()}</button>`).join("")}</div>
      <div class="row"><button class="btn" data-act="showLetters(0)">להתחיל מ-A ←</button></div></div>
      <div class="card"><h3>🎮 משחקי אותיות</h3><div class="gchips">${LGAMES.map((g,j)=>`<button class="gchip" data-act="${introOn("lg"+j,"startLGame("+j+")")}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`).join("")}</div></div>`;
    window.scrollTo(0,0); return;
  }
  LI=i;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLetters()">→ לכל האותיות</button><span class="hint">אות ${i+1} מתוך 26</span><span></span></div>
    <div class="card">${letterCard(i)}
    <div class="row"><button class="btn ghost" data-act="${actFrom(i>0?`showLetters(${i-1})`:"showLetters()")}">→ הקודמת</button><button class="btn" data-act="${actFrom(i<25?`showLetters(${i+1})`:"lettersDone()")}">${i<25?`הבאה: ${LETTERS[i+1].L} ←`:"סיימתי את כל האותיות! ←"}</button></div></div>`;
  setTimeout(()=>speak(LETTERS[i].L,0.6),300);
  window.scrollTo(0,0);
}
/** חגיגה על סיום כל 26 האותיות: 3 כוכבים וקונפטי. */
function lettersDone(){ earn(3); confetti(); tone(SFX.gift); showLetters(); setTimeout(()=>toast("כל 26 האותיות! 🎉 +3 ⭐"),300); }
