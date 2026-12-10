/* 07-similar-words.js: אימון מילים דומות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ אימון מילים דומות ============ */
const PAIRS = [
 ["hat","hot","hit"],["cap","cop","cup"],["bag","big","bug","beg"],["pan","pen","pin"],
 ["man","men"],["sat","set","sit"],["cat","cot","cut"],["pat","pet","pit","pot"],
 ["bad","bed","bid","bud"],["ham","him","hum"],["fan","fin","fun"],["map","mop"],
 ["rag","rig","rug"],["tan","ten","tin"],["dig","dog","dug"],["lag","leg","log"],
 ["hut","hat"],["tap","tip","top"],["net","nut","not"],["red","rid","rod"],["peg","pig","pug"],
 ["lid","lad","led"],["rib","rob","rub"],["fig","fog"],["bat","bet","bit","but"],["sad","sod"],
 ["ram","rim","rum"],["zip","zap"],["jab","job"],["vet","vat"],["six","sax"],["wet","wit"],["kid","cod"],
 // צמדים וצירופים
 ["ship","chip","sip"],["shop","chop"],["cash","catch"],["thin","tin"],["bath","bat"],["math","mat","mash"],["sing","sink","sin"],["win","wing","wink"],
 ["bell","bill"],["mess","miss","moss"],["sock","sack","sick"],["lock","lick","lack"],["duck","dock","deck"],["stop","step"],["crab","grab"],["clap","clip"],
 ["tent","test"],["lamp","limp"],["band","bend"],
 // e קסומה: קצר מול ארוך
 ["cap","cape"],["tap","tape"],["mad","made"],["plan","plane"],["pin","pine"],["kit","kite"],["hid","hide"],["rid","ride"],["hop","hope"],["not","note"],
 ["rod","rode"],["rob","robe"],["cub","cube"],["cut","cute"],["tub","tube"],["us","use"]
];
// זוגות מבלבלים שההבדל בהם גם בכתיב, לא רק בתנועה. note = מה לשים לב
const EXTRA_PAIRS = [
 {a:"jam", b:"gym", bh:"חדר כושר", note:"ב-gym ה-g נשמעת ג׳ וה-y נשמעת כמו ה-i ב-Instagram. ב-jam יש a כמו ב-app."},
 {a:"sad", ah:"עצוב", b:"said", bh:"אמר", note:"said היא יוצאת דופן: למרות שכתוב ai, היא נשמעת \"סֶד\", עם e כמו ב-elephant. ב-sad יש a כמו ב-app."},
 {a:"rid", ah:"להיפטר", b:"read", bh:"לקרוא", note:"ב-rid ה-i <b>קצרה</b> (כמו כסרה). ב-read ה-ea נשמעת i <b>ארוכה</b>, \"רִייד\" (כמו ياء). קצר מול ארוך."},
 {a:"red", ah:"אדום", b:"read", bh:"לקרוא / קראתי", noHear:true, note:"read בעבר (קראתי, Yesterday I read) נשמעת <b>בדיוק כמו red</b>: \"רֶד\". בהווה היא \"רִייד\". מבינים מההקשר."},
 {a:"rod", ah:"מוט", b:"read", bh:"לקרוא", note:"ב-rod יש o כמו ב-office, \"רָד\". read היא \"רִייד\" או \"רֶד\"."},
 {a:"cat", b:"cut", bh:"לחתוך", note:""},
 {a:"pen", b:"pan", bh:"מחבת", note:""}
];
const vowelOf = w => (w.match(/[aeiou]/)||["a"])[0];
// פירוש קצר לכל מילה בקבוצות הדומות, כדי שהכוכבית תסביר שזו מילה אחרת
const TWIN_HE = {mad:"כועס",shot:"ירייה, זריקה",ran:"רץ (עבר)",mat:"שטיח קטן",met:"פגש",got:"קיבל",hat:"כובע",hot:"חם",hit:"להכות",cap:"כובע מצחייה",cop:"שוטר",cup:"כוס",bag:"תיק",big:"גדול",bug:"חרק",beg:"להתחנן",
 pan:"מחבת",pen:"עט",pin:"סיכה",man:"איש",men:"גברים",sat:"ישב",set:"סט",sit:"לשבת",cat:"חתול",cot:"מיטת תינוק",cut:"לחתוך",
 pat:"ללטף",pet:"חיית מחמד",pit:"בור",pot:"סיר",bad:"רע",bed:"מיטה",bid:"הצעה",bud:"ניצן",ham:"בשר חזיר",him:"אותו",hum:"לזמזם",
 fan:"מאוורר",fin:"סנפיר",fun:"כיף",map:"מפה",mop:"מגב",rag:"סמרטוט",rig:"אסדה",rug:"שטיח",tan:"שיזוף",ten:"עשר",tin:"פח",
 dig:"לחפור",dog:"כלב",dug:"חפר",lag:"פיגור",leg:"רגל",log:"בול עץ",
 hut:"בקתה",tap:"ברז",tip:"קצה",top:"למעלה",net:"רשת",nut:"אגוז",not:"לא",red:"אדום",rid:"להיפטר",rod:"מוט",
 peg:"יתד",pig:"חזיר",pug:"כלב פאג",lid:"מכסה",lad:"נער",led:"הוביל",rib:"צלע",rob:"לשדוד",rub:"לשפשף",fig:"תאנה",fog:"ערפל",
 bat:"עטלף",bet:"הימור",bit:"קצת",but:"אבל",sad:"עצוב",sod:"דשא",ram:"איל",rim:"שפה",rum:"רום",zip:"רוכסן",zap:"לזפזפ",
 vet:"וטרינר",vat:"חבית",six:"שש",sax:"סקסופון",wet:"רטוב",wit:"שנינות",kid:"ילד",cod:"דג בקלה",jab:"דקירה, מכה קצרה",job:"עבודה",read:"לקרוא",jam:"ריבה",gym:"חדר כושר",
 ship:"ספינה",chip:"צ׳יפס",sip:"לגימה",shop:"חנות",chop:"לקצוץ",cash:"מזומן",catch:"לתפוס",thin:"דק",bath:"אמבטיה",math:"מתמטיקה",mash:"למעוך",
 sing:"לשיר",sink:"כיור",sin:"חטא",win:"לנצח",wing:"כנף",wink:"קריצה",bell:"פעמון",bill:"חשבון",ball:"כדור",mess:"בלגן",miss:"להתגעגע",moss:"טחב",
 sock:"גרב",sack:"שק",sick:"חולה",lock:"מנעול",lick:"ללקק",lack:"חוסר",duck:"ברווז",dock:"רציף",deck:"סיפון",stop:"עצור",step:"צעד",crab:"סרטן",grab:"לחטוף",
 clap:"למחוא כף",clip:"אטב",tent:"אוהל",test:"מבחן",lamp:"מנורה",limp:"לצלוע",band:"להקה",bend:"לכופף",cape:"גלימה",tape:"סרט הדבקה",made:"עשה",plan:"תוכנית",plane:"מטוס",
 pine:"עץ אורן",kit:"ערכה",kite:"עפיפון",hid:"התחבא",hide:"להתחבא",ride:"לרכוב",hop:"לקפץ",hope:"תקווה",note:"פתק",rode:"רכב",robe:"חלוק",
 cub:"גור",cube:"קובייה",cute:"חמוד",tub:"אמבט",tube:"צינור",us:"אותנו",use:"להשתמש",shin:"שוק של הרגל",chin:"סנטר"};
const strip = w => (w||"").toLowerCase().trim().replace(/[^a-z]/g,"");
/** רשימת זוגות המילים הדומות שהמשתמשת הוסיפה לעצמה. */
function myPairs(){ return (save.mine||[]); }
// כל התאומים של מילה: מהקבוצות, מהזוגות המיוחדים, ומהזוגות שהיא הוסיפה
function twinsOf(w){
  const out=[], add=(x,he,note,all)=>{ if(x!==w && !out.some(o=>o.x===x)) out.push({x,he:he||TWIN_HE[x]||"",note:note||"",all:!!all}); };
  PAIRS.filter(g=>g.includes(w)).forEach(g=>g.forEach(x=>add(x)));
  EXTRA_PAIRS.concat(myPairs()).forEach(p=>{
    if(p.a===w) add(p.b,p.bh,p.note);
    if(p.b===w) add(p.a,p.ah,p.note);
  });
  // כרטיס לכל מילה בשלבים (data/twin-words.js): מילים שדומות בכתיב או בצליל, גם מצירוף אותיות אחר
  ((window.TWIN_ALL||{})[w]||[]).forEach(t=>add(t[0],t[1],twinNoteHe(t[2]),true));
  return out;
}
/** מרחיב קוד הערה קצר (מ-data/twin-words.js) למשפט בעברית על ההבדל בין שתי מילים. */
function twinNoteHe(code){
  const [k,x,y]=String(code||"D").split(":"), b=l=>`<bdi class="en">${l}</bdi>`;
  switch(k){
    case "H": return "נשמעות אותו הדבר, אבל כתובות אחרת ופירושן שונה. צריך לזכור את הכתיב.";
    case "A": return "אותן אותיות בסדר אחר. כדאי לקרוא לאט, אות אחרי אות.";
    case "V": return `ההבדל באות התנועה: ${b(x)} מול ${b(y)}.`;
    case "L": return `ההבדל באות אחת: ${b(x)} מול ${b(y)}.`;
    case "M": return "כמה אותיות שונות. כדאי להסתכל על כל אות.";
    case "E1": return `במילה הראשונה יש אות נוספת: ${b(x)}.`;
    case "E2": return `במילה השנייה יש אות נוספת: ${b(x)}.`;
    default: return "מילים שנראות דומות. כדאי להסתכל על ההבדל.";
  }
}
/** תוספת טקסט שמראה איזו תנועה יש במילה x וכמו באיזו מילת עוגן היא נשמעת. */
function vowelLine(x){ const m=x.match(/[aeiou]/); if(!m||!ANCHOR[m[0]]) return ""; return `, עם <bdi>${m[0]}</bdi> כמו ב-<bdi>${ANCHOR[m[0]][0]}</bdi>`; }
function twinBox(w){
  // ביחידה של צירוף אותיות (ai, sh, ou...) מציגים רק מילה דומה שגם היא מכילה את הצירוף של היחידה
  const fits=x=>!CUR_L || !Array.isArray(CUR_L.focus) || CUR_L.focus.some(f=>x.includes(f));
  const t=twinsOf(w).filter(o=>o.all||fits(o.x)); if(!t.length) return "";
  return `<div class="twin">⭐ <b>שימי לב!</b> יש גם מילים שנראות ונשמעות כמעט אותו דבר:
    ${t.map(o=>`<div class="twinrow"><button class="anc" data-act="${act((p0, p1)=>{speak(p1,0.55,()=>setTimeout(()=>speak(p0,0.55),500))}, o.x, w)}">🔊 <bdi>${hlWord(w,"[aeiouy]")}</bdi> מול <bdi>${hlWord(o.x,"[aeiouy]")}</bdi></button>
      <span><bdi>${o.x}</bdi>${o.he?" = "+o.he:""}${o.note?". "+o.note:vowelLine(o.x)}</span> ${bankBtn(o.x)} ${pairBtn(w,o.x)}</div>`).join("")}
    <div class="hint" style="text-align:right">העין קופצת קודם לאות שמשתנה, ורק אחר כך קוראת את כל המילה.</div></div>`;
}
/* ---- הוספה מהירה של זוג מתוך הכוכבית ---- */
const isMyPair=(a,b)=>myPairs().some(p=>(p.a===a&&p.b===b)||(p.a===b&&p.b===a));
/** כפתור שמוסיף זוג מילים לתרגול האישי, או "בתרגול שלי" אם כבר נוסף. */
function pairBtn(a,b){ return isMyPair(a,b) ? `<button class="tiny" disabled>✓ בתרגול שלי</button>`
  : `<button class="tiny" data-pair="${a}-${b}" data-act="quickPair('${a}','${b}')">👀 לתרגול המילים הדומות שלי</button>`; }
/** מוסיף זוג מילים דומות לרשימה האישית (אם עוד לא בה), עם פירוש לכל מילה. */
function quickPair(a,b){
  if(!isMyPair(a,b)){ save.mine=myPairs(); save.mine.push({a,b,ah:heOf(a),bh:heOf(b),note:""}); persist(); }
  document.querySelectorAll(`[data-pair="${a}-${b}"]`).forEach(x=>{x.textContent="✓ בתרגול שלי";x.disabled=true;});
}
/* ---- הזוגות שלי: היא מוסיפה זוג מבלבל ---- */
/** קורא את הטופס "הזוגות שלי", מנקה את הקלט ומוסיף את הזוג לרשימה. */
function addMyPair(){
  const a=strip(document.getElementById("mpA").value), b=strip(document.getElementById("mpB").value);
  /* התרגום בעברית נכנס אחר כך ל-HTML: מסירים תווים שיכולים לשבור או להריץ קוד */
  const cleanHe=s=>s.replace(/[<>&"'`\\$]/g,"").trim();
  const ah=cleanHe(document.getElementById("mpAh").value), bh=cleanHe(document.getElementById("mpBh").value);
  if(!a||!b||a===b){ document.getElementById("mpMsg").textContent="צריך שתי מילים שונות באנגלית."; return; }
  save.mine=myPairs().filter(p=>!(p.a===a&&p.b===b)); save.mine.push({a,b,ah,bh,note:""});
  if(ah) TWIN_HE[a]=TWIN_HE[a]||ah; if(bh) TWIN_HE[b]=TWIN_HE[b]||bh;
  persist(); goMap();
}
/** מוחק זוג מהרשימה האישית ומצייר מחדש את המפה. */
function delMyPair(i){ save.mine=myPairs().filter((_,j)=>j!==i); persist(); goMap(); }
/** כרטיס "הזוגות שלי" במפה: רשימת הזוגות שהוספה, עם הקשבה ומחיקה. */
function myPairsCard(){
  const list=myPairs().map((p,i)=>`<div class="twinrow"><button class="anc" data-act="${act((p0, p1)=>{speak(p1,0.55,()=>setTimeout(()=>speak(p0,0.55),500))}, p.b, p.a)}">🔊 <bdi>${p.a}</bdi> מול <bdi>${p.b}</bdi></button>
     <span>${A11y.escapeHtml(p.ah||"")}${p.ah||p.bh?" / ":""}${A11y.escapeHtml(p.bh||"")}</span><button class="tiny" data-act="delMyPair(${i})">מחיקה</button></div>`).join("");
  return `<div class="card">${owlSay("<b>המילים הדומות-שונות שלי</b> ✍️ שתי מילים שמתבלבלות לך? הוסיפי אותן כאן, או לחצי \"👀 לתרגול\" בכוכבית. הן נכנסות לאימון המילים הדומות, וזוגות שלך מופיעים בו ראשונים.")}
    ${list||'<p class="hint">עוד אין זוגות. אפשר להתחיל, למשל, מ-jam ו-gym.</p>'}
    <div class="row" style="align-items:center">
      <input id="mpA" class="inp en" placeholder="jam" aria-label="המילה הראשונה באנגלית"><input id="mpAh" class="inp" placeholder="ריבה" aria-label="התרגום של המילה הראשונה לעברית">
      <span>מול</span>
      <input id="mpB" class="inp en" placeholder="gym" aria-label="המילה השנייה באנגלית"><input id="mpBh" class="inp" placeholder="חדר כושר" aria-label="התרגום של המילה השנייה לעברית">
      <button class="btn alt" data-act="addMyPair()">➕ הוספה</button></div>
    <div class="msg soft" id="mpMsg"></div></div>`;
}
let P=null;
/** בונה תרגול מילים דומות (מהזוגות האישיים ומזוגות השלבים) ומתחיל אותו. */
function startPairs(){
  const items=[];
  const mine = myPairs().map(p=>[p.a,p.b]);
  const others = freshPick("pairs", PAIRS.filter(okGroup).concat(EXTRA_PAIRS.filter(p=>!p.noHear).map(p=>[p.a,p.b])), 8, g=>g.join("-"));
  shuffle(mine).slice(0,4).concat(others).slice(0,8).forEach(g=>{
    const t1=g[Math.floor(Math.random()*g.length)];
    let t2=g[Math.floor(Math.random()*g.length)]; if(g.length>1) while(t2===t1) t2=g[Math.floor(Math.random()*g.length)];
    items.push({t:"hear",g,w:t1}); items.push({t:"see",g,w:t2});
  });
  P={items:shuffle(items),i:-1,good:0,total:0,tries:0};
  drawPairs();
}
/** פס ההתקדמות של תרגול המילים הדומות. */
function pairBar(){ const p=Math.round(100*Math.max(0,P.i)/P.items.length); return `<div class="progress"><div style="width:${p}%"></div></div><div class="hint">אימון מילים דומות</div>`; }
/** מצייר את הפריט הנוכחי בתרגול המילים הדומות (או את מסך הפתיחה). */
function drawPairs(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  P.tries=0;
  let h=pairBar();
  if(P.i<0){ // פתיחה: הסוד
    h+=`<div class="card">${owlSay("<b>הסוד:</b> במילים קצרות, ההתחלה והסוף כמעט תמיד זהים. <b>כל ההבדל נמצא באות האמצעית.</b><br>לכן, לפני שקוראים, העין קופצת קודם לאמצע ושואלת: <b>איזו תנועה זו?</b> אחר כך קוראים את המילה כולה.")}
      <div class="row" style="gap:24px">${["hat","hot"].map(w=>`<div style="border:3px solid var(--line);border-radius:20px;padding:10px 24px">${chunksHTML(w,vowelOf(w),true)}<div class="row"><button class="btn alt" data-act="speak('${w}',0.55)">🔊 ${w}</button></div></div>`).join("")}</div>
      <div class="arbox"><b>hat</b>: ${ARABIC.a}</div>
      <div class="arbox"><b>hot</b>: ${ARABIC.o}</div>
      <div class="row"><button class="btn" data-act="${act(()=>{P.i=0;drawPairs()})}">מתחילים ←</button></div></div>`;
  }
  else if(P.i>=P.items.length){
    const r=P.total?P.good/P.total:1;
    h+=`<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉👀</div>
      <h2>${r>=.8?"עין חדה ואוזן חדה!":"כל סבב מחדד את העין"}</h2>
      <p>הצלחת ${P.good} מתוך ${P.total}.</p>
      <div class="row"><button class="btn alt" data-act="startPairs()">🔁 עוד סבב (מילים אחרות)</button><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div></div>`;
  }
  else {
    const it=P.items[P.i];
    if(it.t==="hear"){
      h+=`<div class="card">${owlSay("👂 הקשיבי לצליל האמצעי. <b>איזו מילה שמעת?</b>")}
        <div class="row"><button class="btn alt" data-act="speak('${it.w}',0.5)">🔊 שוב</button></div>
        <div class="row">${it.g.map(o=>`<button class="opt en" data-act="pairPick(this,'${o}')">${hlWord(o,"[aeiou]")}</button>`).join("")}</div>
        <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
      setTimeout(()=>speak(it.w,0.5),350);
    } else {
      const v=vowelOf(it.w);
      h+=`<div class="card">${owlSay("👀 <b>קודם העין לאמצע:</b> איזו תנועה יש כאן? עכשיו קראי את המילה בקול.")}
        ${chunksHTML(it.w,v,true)}
        <p class="hint">מילים דומות: ${it.g.filter(x=>x!==it.w).map(x=>`<span class="en">${x}</span>`).join(" · ")}</p>
        <div class="row">${micBtn(`pairMic()`,"אני אומרת")}<button class="btn alt" data-act="speak('${it.w}',0.55)">🔊 בדיקה</button>${recBtn(()=>P.items[P.i].w)}</div>
        <div class="msg" id="msg"></div><div class="row"><button class="btn" data-act="${act(()=>{P.i++;drawPairs()})}">הבא ←</button></div></div>`;
    }
  }
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** תשובה בתרגול המילים הדומות: אם o היא המילה שנשמעה מסמן נכון, אחרת שגוי. */
function pairPick(b,o){
  const it=P.items[P.i];
  if(o===it.w){ b.classList.add("right"); if(!P.tries){P.total++;P.good++;earn(1);} setMsg("נכון! 🌟","good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{P.i++;drawPairs()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); if(!P.tries) P.total++; P.tries++;
    setMsg(`בחרת <bdi>${o}</bdi>${vowelLine(o)}.<br>אבל שמעת <bdi>${it.w}</bdi>${vowelLine(it.w)}. הקשיבי שוב 🔊`,"soft");
    setTimeout(()=>speak(it.w,0.5),600); }
}
/** בודק במיקרופון את המילה הנוכחית בתרגול המילים הדומות. */
function pairMic(){
  const it=P.items[P.i];
  setMsg("מקשיב... 👂");
  listenMic(alts=>{
    if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    const heard=heardSet(alts), ok=heard.has(it.w);
    const other=it.g.find(x=>x!==it.w && heard.has(x));
    if(!P.tries){P.total++; if(ok){P.good++;earn(1);}} P.tries++;
    if(ok) setMsg("בדיוק! 🌟","good");
    else if(other) setMsg(`שמעתי <bdi>${other}</bdi>${vowelLine(other)}.<br>אבל כתוב <bdi>${it.w}</bdi>${vowelLine(it.w)}. נסי שוב.`,"soft");
    else setMsg(`שמעתי "<span class="en">${alts[0]}</span>". הקשיבי 🔊 ונסי שוב.`,"soft");
  });
}
