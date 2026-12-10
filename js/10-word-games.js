/* 10-word-games.js: משחקי מילים: זיכרון, אות חסרה, סלסלות, בלונים, בונים מילה, פירמידה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- מילים עם תמונות (אימוג׳י שעובד בווינדוס) ---- */
const PIC = {
 cat:["🐱","a"],hat:["🎩","a"],bag:["👜","a"],map:["🗺️","a"],van:["🚐","a"],ant:["🐜","a"],bat:["🦇","a"],ham:["🍖","a"],cap:["🧢","a"],can:["🥫","a"],rat:["🐀","a"],pan:["🍳","a"],man:["👨","a"],
 cab:["🚕","a"],nap:["😴","a"],sad:["😢","a"],mad:["😠","a"],tap:["🚰","a"],tag:["🏷️","a"],ram:["🐏","a"],gas:["⛽","a"],pad:["🗒️","a"],zap:["⚡","a"],jab:["🥊","a"],lab:["🔬","a"],
 egg:["🥚","e"],bed:["🛏️","e"],pen:["🖊️","e"],hen:["🐔","e"],net:["🥅","e"],ten:["🔟","e"],leg:["🦵","e"],web:["🕸️","e"],
 red:["🔴","e"],wet:["💦","e"],jet:["🛩️","e"],beg:["🙏","e"],yes:["✅","e"],pet:["🐕","e"],elf:["🧝","e"],wed:["💒","e"],
 pig:["🐷","i"],pin:["📌","i"],lip:["👄","i"],kid:["🧒","i"],bin:["🗑️","i"],
 six:["6️⃣","i"],dig:["⛏️","i"],hit:["👊","i"],win:["🏆","i"],zip:["🤐","i"],kit:["🧰","i"],
 dog:["🐶","o"],fox:["🦊","o"],box:["📦","o"],pot:["🍲","o"],hot:["🔥","o"],top:["🔝","o"],ox:["🐂","o"],
 hop:["🐇","o"],job:["💼","o"],rod:["🎣","o"],dot:["🔵","o"],fog:["🌫️","o"],sob:["😭","o"],
 sun:["☀️","u"],bus:["🚌","u"],cup:["☕","u"],bug:["🐛","u"],nut:["🥜","u"],hug:["🤗","u"],run:["🏃","u"],up:["⬆️","u"],
 cub:["🐻","u"],jug:["🏺","u"],sub:["🥪","u"],cut:["✂️","u"],hum:["🎵","u"],fun:["🎉","u"],
 bell:["🔔","ff"],hill:["⛰️","ff"],kiss:["💋","ff"],buzz:["🐝","ff"],
 duck:["🦆","ck"],sock:["🧦","ck"],lock:["🔒","ck"],kick:["⚽","ck"],
 fish:["🐟","sh"],ship:["🚢","sh"],shell:["🐚","sh"],dish:["🍽️","sh"],cash:["💵","sh"],shop:["🏪","sh"],
 chick:["🐥","ch"],chip:["🍟","ch"],
 bath:["🛁","th"],math:["➗","th"],
 ring:["💍","ng"],king:["🤴","ng"],sing:["🎤","ng"],bank:["🏦","ng"],
 frog:["🐸","bl1"],flag:["🚩","bl1"],crab:["🦀","bl1"],drum:["🥁","bl1"],clap:["👏","bl1"],swim:["🏊","bl1"],plug:["🔌","bl1"],sled:["🛷","bl1"],
 tent:["⛺","bl2"],hand:["✋","bl2"],milk:["🥛","bl2"],gift:["🎁","bl2"],
 cake:["🎂","ae"],game:["🎮","ae"],plane:["✈️","ae"],wave:["🌊","ae"],
 bike:["🚲","ie"],ice:["🧊","ie"],smile:["😊","ie"],
 home:["🏠","oe"],bone:["🦴","oe"],nose:["👃","oe"],rose:["🌹","oe"],phone:["📱","oe"]
};
/** מילים עם תמונה שאפשר לשחק איתן, בתוך תחנה או מכל מה שלמדה (filter מסנן). */
function picWords(filter){
  const ids=new Set(learnedLevels().map(L=>L.id)), r1=ids.has("r1");
  // בתוך תחנה: כל מילה עם תמונה שמופיעה בשלבים של התחנה
  const own=SCOPE_W!==null ? learnedWords() : null;
  let w=Object.keys(PIC).filter(k=> own ? own.has(k) : (ids.has(PIC[k][1]) || (r1 && "aeiou".includes(PIC[k][1]))));
  if(filter) w=w.filter(filter);
  return w;
}
/** התנועות שכבר למדה (לפחות שתיים, ואם פחות: a, e, i). */
function knownVowels(){ const v=learnedLevels().map(L=>L.focus).filter(f=>/^[aeiou]$/.test(f)); return v.length>=2?v:["a","e","i"]; }

/* ---- 🃏 זיכרון ---- */
let M=null;
/** מתחיל משחק זיכרון: זוגות של מילה ותמונה. */
function startMemory(){
  const ws=freshPick("memory", picWords(), 6);
  const cards=shuffle(ws.flatMap(w=>[{w,t:"w"},{w,t:"p"}]));
  M={cards,open:[],got:new Set(),moves:0,lock:false}; drawMemory();
}
/** מצייר את לוח הזיכרון, ובסיום את הסיכום. */
function drawMemory(){
  if(M.got.size===M.cards.length/2){ gameEnd("zichrona","startMemory()",0,0,`<p>מצאת את כל הזוגות ב-${M.moves} ניסיונות.</p>`); return; }
  $app.innerHTML=gameTop("zichrona","זיכרון תמונות")+`<div class="card">${sisSay("zichrona","הפכי שני קלפים. מצאי לכל <b>מילה</b> את ה<b>תמונה</b> שלה. כשמילה נפתחת, אני אומרת אותה בקול 🔊")}
    <div class="mem" style="margin-top:16px">${M.cards.map((c,i)=>{
      const up=M.open.includes(i)||M.got.has(c.w);
      return `<button class="mcard ${up?"up":""} ${M.got.has(c.w)?"got":""}" data-act="memFlip(${i})">${up?(c.t==="w"?`<span class="en">${c.w}</span>`:`<span style="font-size:2.4em">${PIC[c.w][0]}</span>`):"🦉"}</button>`;
    }).join("")}</div><div class="msg" id="msg"></div></div>`;
}
/** הופך קלף בזיכרון, ובודק אם נמצא זוג. */
function memFlip(i){
  const c=M.cards[i];
  if(M.lock || M.open.includes(i) || M.got.has(c.w)) return;
  M.open.push(i); if(c.t==="w") speak(c.w,0.7);
  drawMemory();
  if(M.open.length===2){
    M.moves++; const [a,b]=M.open.map(j=>M.cards[j]);
    if(a.w===b.w){ M.got.add(a.w); M.open=[]; earn(1); srsRecord(a.w,true); speak(a.w,0.7); setTimeout(drawMemory,700); }
    else { M.lock=true; setTimeout(()=>{ M.open=[]; M.lock=false; drawMemory(); },1300); }
  }
}

/* ---- 🕵️ האות החסרה ---- */
let MS=null;
/** מתחיל משחק "האות החסרה": מילה שחסרה בה תנועה. */
function startMissing(){
  const ws=freshPick("missing", picWords(w=>(w.match(/[aeiou]/g)||[]).length===1 && !/e$/.test(w)), 8);
  MS={ws,i:0,good:0,tried:false}; drawMissing();
}
/** מצייר את המילה הנוכחית שחסרה בה תנועה, עם אפשרויות לבחירה. */
function drawMissing(){
  if(MS.i>=MS.ws.length){ gameEnd("otiya","startMissing()",MS.good,MS.ws.length); return; }
  const w=MS.ws[MS.i], v=w.match(/[aeiou]/)[0], k=w.indexOf(v);
  const kv=knownVowels(), opts=shuffle([v,...shuffle(["a","e","i","o","u"].filter(x=>x!==v && (kv.includes(x)||x==="o"||x==="u"))).slice(0,2)]);
  MS.tried=false;
  $app.innerHTML=gameTop("otiya","האות החסרה",MS.i,MS.ws.length)+`<div class="card">${sisSay("otiya","מה רואים בתמונה? <b>איזו תנועה חסרה באמצע?</b> אפשר לשמוע 🔊")}
    <div class="pic">${PIC[w][0]}</div>
    <div class="big-en" id="mw">${w.slice(0,k)}<span class="blank">&nbsp;</span>${w.slice(k+1)}</div>
    <div class="row"><button class="btn alt" data-act="speak('${w}',0.55)">🔊 הקשבה</button></div>
    <div class="row">${opts.map(o=>`<button class="opt en" style="font-size:2em;min-width:110px" data-act="missPick(this,'${o}')">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  setTimeout(()=>speak(w,0.55),400);
}
/** תשובה ב"האות החסרה": משלים את המילה בתנועה o ובודק אם נכון. */
function missPick(b,o){
  const w=MS.ws[MS.i], v=w.match(/[aeiou]/)[0], k=w.indexOf(v), made=w.slice(0,k)+o+w.slice(k+1);
  document.getElementById("mw").innerHTML=w.slice(0,k)+`<span class="blank">${o}</span>`+w.slice(k+1);
  if(o===v){ b.classList.add("right"); if(!MS.tried){MS.good++; earn(1); srsRecord(w,true);} speak(w,0.6); setMsg(praise()+` <bdi>${w}</bdi>, ${v} כמו ב-<bdi>${ANCHOR[v][0]}</bdi>`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{MS.i++;drawMissing()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); if(!MS.tried) srsRecord(w,false); MS.tried=true; speak(made,0.6);
    const he=TWIN_HE[made]||SENT_HE[made];
    setMsg(he?`יצא <bdi>${made}</bdi>, וזו מילה אחרת: ${he}. נסי תנועה אחרת 🙂`:`יצא <bdi>${made}</bdi>. הקשיבי שוב 🔊 ונסי תנועה אחרת.`,"soft"); }
}

/* ---- 🧺 סלסלות הצלילים ---- */
let BK=null;
const BASKET_PAIRS=[["a","o"],["a","u"],["e","i"],["a","e"],["o","u"],["i","e"],["a","i"]];
/** מתחיל משחק סלסלות הצלילים: למיין מילים לפי התנועה ששומעים. */
function startBaskets(){
  const kv=knownVowels(); let ps=BASKET_PAIRS.filter(p=>p.every(v=>kv.includes(v))); if(!ps.length) ps=[["a","e"]];
  const pair=freshPick("bkpair", ps, 1, p=>p.join(""))[0];
  const pool=[]; LEVELS.forEach(L=>{ if(pair.includes(L.focus)) L.words.forEach(w=>{ if((w[0].match(/[aeiou]/g)||[]).length===1 && !pool.includes(w[0])) pool.push(w[0]); }); });
  PAIRS.forEach(g=>g.forEach(w=>{ if(isCVC(w) && pair.includes(vowelOf(w)) && !pool.includes(w)) pool.push(w); }));
  Object.keys(PIC).forEach(w=>{ if(isCVC(w) && pair.includes(vowelOf(w)) && !pool.includes(w)) pool.push(w); });
  const ws=shuffle(pair.flatMap(v=>freshPick("bk_"+v, pool.filter(w=>vowelOf(w)===v), 5)));
  BK={pair,ws,i:0,good:0,tried:false,got:{[pair[0]]:[],[pair[1]]:[]}}; drawBaskets();
}
/** מצייר את המילה הנוכחית ואת הסלסלות, ובסיום את הסיכום. */
function drawBaskets(){
  if(BK.i>=BK.ws.length){ gameEnd("tzlila","startBaskets()",BK.good,BK.ws.length); return; }
  const w=BK.ws[BK.i]; BK.tried=false;
  $app.innerHTML=gameTop("tzlila","סלסלות הצלילים",BK.i,BK.ws.length)+`<div class="card">${sisSay("tzlila","👂 <b>רק להקשיב</b>, בלי לראות את המילה. איזה צליל יש באמצע? שימי את המילה בסלסלה הנכונה.")}
    <div class="row"><button class="btn alt" style="font-size:1.4em" data-act="speak('${w}',0.5)">🔊 שוב</button></div>
    <div class="big-en" id="bw" style="min-height:1.3em">❔</div>
    <div class="baskets">${BK.pair.map(v=>`<button class="basket" data-act="bkPick(this,'${v}')"><div class="e">🧺</div>
      <div class="en" style="font-size:1.8em;font-weight:bold;color:var(--focus)">${v}</div><div>כמו ב-<bdi>${anchorWord(ANCHOR[v][0],v)}</bdi></div><div class="got">${BK.got[v].join(" ")}</div></button>`).join("")}</div>
    <div class="row">${BK.pair.map(v=>`<button class="anc" data-act="speak('${ANCHOR[v][0]}',0.7)">🔊 ${ANCHOR[v][0]}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  setTimeout(()=>speak(w,0.5),400);
}
/** מניח את המילה הנוכחית בסלסלה v ובודק אם התנועה נכונה. */
function bkPick(b,v){
  const w=BK.ws[BK.i], ok=vowelOf(w)===v;
  document.getElementById("bw").innerHTML=hlWord(w,"[aeiou]");
  if(ok){ if(!BK.tried){BK.good++; earn(1); srsRecord(w,true);} BK.got[v].push(w); b.classList.add("bounce"); setMsg(praise(),"good");
    setTimeout(()=>{BK.i++; drawBaskets();},1100); }
  else { bad(); if(!BK.tried) srsRecord(w,false); BK.tried=true; b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),450);
    setMsg(`זו <bdi>${w}</bdi>, עם <bdi>${vowelOf(w)}</bdi> כמו ב-<bdi>${ANCHOR[vowelOf(w)][0]}</bdi>. הקשיבי 🔊 ונסי שוב.`,"soft"); speak(w,0.5); }
}

/* ---- 🎈 בלונים ---- */
let BL=null;
const BCOL=["#ffd6e0","#d6ecff","#fff1b8","#d9f5e1","#eadcff","#ffe2c6"];
/** מתחיל משחק הבלונים: לפוצץ את הבלון עם המילה שנשמעה. */
function startBalloons(){
  const groups=freshPick("balloons", SCOPE_W>0 ? scopeGroups() : PAIRS.filter(g=>g.length>=2 && okGroup(g)), 8, g=>g.join("-"));
  BL={groups,i:0,good:0,tried:false}; drawBalloons();
}
/** מצייר את הבלונים של הקבוצה הנוכחית ואת המילה שצריך לפוצץ. */
function drawBalloons(){
  if(BL.i>=BL.groups.length){ gameEnd("tzlila","startBalloons()",BL.good,BL.groups.length); return; }
  const g=BL.groups[BL.i], t=g.target||g[Math.floor(Math.random()*g.length)]; BL.t=t; BL.tried=false;
  const extraPool=SCOPE_W>0 ? [...learnedWords()].filter(w=>!g.includes(w)) : PAIRS.flat().filter(w=>isCVC(w)&&!g.includes(w));
  const opts=shuffle(g.length>=3?g:g.concat(shuffle(extraPool).slice(0,1)));
  $app.innerHTML=gameTop("tzlila","בלונים",BL.i,BL.groups.length)+`<div class="card">${sisSay("tzlila","🎈 הקשיבי למילה, ופוצצי את הבלון שכתובה עליו. <b>העין קודם לאמצע!</b>")}
    <div class="row"><button class="btn alt" data-act="speak('${t}',0.5)">🔊 שוב</button></div>
    <div class="sky" id="sky">${opts.map((o,i)=>`<button class="balloon" style="left:${8+i*(84/opts.length)}%;background:${BCOL[i%BCOL.length]};animation-duration:${16+i*1.7}s;animation-delay:-${3+i*3.1}s" data-act="blPop(this,'${o}')">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div></div>`;
  setTimeout(()=>speak(t,0.5),400);
}
/** פוצץ בלון: אם o היא המילה שנשמעה מסמן נכון, אחרת מרעיד ונותן לנסות שוב. */
function blPop(b,o){
  if(o===BL.t){ b.classList.add("pop"); tone([[880,0,.06],[1320,.05,.12]]); if(!BL.tried){BL.good++; earn(1); srsRecord(o,true);} setMsg(praise()+` <bdi>${o}</bdi>`,"good"); setTimeout(()=>{BL.i++; drawBalloons();},1000); }
  else { bad(); if(!BL.tried) srsRecord(BL.t,false); BL.tried=true; b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),450); setMsg(`זה <bdi>${o}</bdi>${vowelLine(o)}. הקשיבי שוב 🔊`,"soft"); speak(o,0.55,()=>setTimeout(()=>speak(BL.t,0.5),500)); }
}

/* ---- 🧩 בונים מילה ---- */
let BW=null;
/** מתחיל משחק "בונים מילה" מקוביות צלילים. */
function startBuild(){ BW={ws:freshPick("build", picWords(), 7),i:0,good:0}; drawBuildInit(); }
/** מכין את המילה הבאה במשחק הבנייה: הקוביות והמקומות הריקים. */
function drawBuildInit(){
  if(BW.i>=BW.ws.length){ gameEnd("otiya","startBuild()",BW.good,BW.ws.length); return; }
  const w=BW.ws[BW.i], cs=chunk(w);
  const extra=shuffle("aeiou".split("").filter(v=>!w.includes(v))).slice(0,2);
  BW.cs=cs; BW.tiles=shuffle(cs.concat(extra).map((t,i)=>({t,id:i}))); BW.slots=cs.map(()=>null); BW.tried=false;
  drawBuild(); setTimeout(()=>speak(w,0.55),400);
}
/** מצייר את מקומות המילה והקוביות במשחק הבנייה. */
function drawBuild(){
  const w=BW.ws[BW.i];
  $app.innerHTML=gameTop("otiya","בונים מילה",BW.i,BW.ws.length)+`<div class="card">${sisSay("otiya","🧩 שמעי את המילה, ובני אותה מהאותיות. צמד כמו <span class='en'>sh</span> נמצא על קובייה אחת. לחיצה על אות שכבר הנחת מחזירה אותה.")}
    <div class="pic">${PIC[w][0]}</div>
    <div class="row"><button class="btn alt" data-act="speak('${w}',0.5)">🔊 הקשבה</button></div>
    <div class="slots">${BW.slots.map((s,i)=>`<button class="slot ${BW.mark?BW.mark[i]:""}" aria-label="${s?"האות "+s.t+", לחיצה מחזירה אותה":"מקום ריק מספר "+(i+1)}" data-act="bwBack(${i})">${s?s.t:""}</button>`).join("")}</div>
    <div class="ltiles">${BW.tiles.map((t,i)=>`<button class="ltile" ${BW.slots.includes(t)?"disabled":""} data-act="bwPut(${i})">${t.t}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** מניח קובייה i במקום הפנוי הראשון, ובודק כשהמילה מלאה. */
function bwPut(i){ const t=BW.tiles[i], k=BW.slots.indexOf(null); if(k<0) return; BW.slots[k]=t; BW.mark=null; tone([[600,0,.05]]);
  if(!BW.slots.includes(null)) bwCheck(); else drawBuild(); }
/** מחזיר קובייה ממקום i חזרה אל הקוביות הפנויות. */
function bwBack(i){ if(BW.done) return; BW.slots[i]=null; BW.mark=null; drawBuild(); }
/** בודק אם המילה שנבנתה נכונה, מסמן כל קובייה ומשמיע את המילה. */
function bwCheck(){
  const w=BW.ws[BW.i], ok=BW.slots.every((s,i)=>s.t===BW.cs[i]);
  BW.mark=BW.slots.map((s,i)=>s.t===BW.cs[i]?"good":"bad");
  drawBuild();
  if(ok){ BW.done=true; if(!BW.tried){BW.good++; earn(1); srsRecord(w,true);} speak(w,0.6); setMsg(praise()+` בנית <bdi>${w}</bdi>!`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{BW.done=false;BW.i++;BW.mark=null;drawBuildInit()})}">הבא ←</button>`; }
  else { bad(); if(!BW.tried) srsRecord(w,false); BW.tried=true; setMsg("כמעט! הקוביות הכתומות צריכות החלפה. לחצי עליהן כדי להחזיר, והקשיבי שוב 🔊","soft"); }
}

/* ---- 🔺 פירמידת משפט + קריאה חוזרת ---- */
const PYRAMIDS=[
 {l:["The cat","The fat cat","The fat cat sat","The fat cat sat on a mat."],cue:"The fat cat / sat / on a mat.",he:"החתול השמן ישב על שטיחון."},
 {l:["A pig","A big pig","A big pig digs","A big pig digs in the mud."],cue:"A big pig / digs / in the mud.",he:"חזיר גדול חופר בבוץ."},
 {l:["Ten","Ten red","Ten red hens","Ten red hens get wet."],cue:"Ten red hens / get wet.",he:"עשר תרנגולות אדומות נרטבות."},
 {l:["The dog","The hot dog","The hot dog naps","The hot dog naps on a log."],cue:"The hot dog / naps / on a log.",he:"הכלב שחם לו נמנם על בול עץ."},
 {l:["Gus","Gus runs","Gus runs up","Gus runs up the hill.","Gus runs up the hill with his pup."],cue:"Gus runs / up the hill / with his pup.",he:"גאס רץ במעלה הגבעה עם הגור שלו."},
 {l:["A duck","A duck and a fish","A duck and a fish swim","A duck and a fish swim in the pond."],cue:"A duck and a fish / swim / in the pond.",he:"ברווז ודג שוחים בבריכה."},
 {l:["The ship","The big ship","The big ship is red","The big ship is red and fast."],cue:"The big ship / is red / and fast.",he:"הספינה הגדולה אדומה ומהירה."},
 {l:["Kim","Kim can","Kim can sing","Kim can sing a long song","Kim can sing a long song to the king."],cue:"Kim can sing / a long song / to the king.",he:"קים יודעת לשיר שיר ארוך למלך."},
 {l:["Jake","Jake ate","Jake ate the cake","Jake ate the cake at the lake."],cue:"Jake ate the cake / at the lake.",he:"ג׳ייק אכל את העוגה ליד האגם."},
 {l:["Mike","Mike rides","Mike rides his bike","Mike rides his white bike to the hill."],cue:"Mike rides / his white bike / to the hill.",he:"מייק רוכב על האופניים הלבנים שלו אל הגבעה."}
];
let PY=null;
/** מתחיל משחק פירמידת משפט: משפט שגדל שורה אחרי שורה. */
function startPyramid(){
  PY={p:freshPick("pyramid", pyramidPool(), 1, p=>p.cue)[0],line:0,phase:"build",runs:[],t0:0}; drawPyramid();
}
function pyLine(prev,cur){ // מסמן רק את המילים שנוספו בשורה הזאת
  if(!prev) return cur;
  const a=prev.split(" ");
  return cur.split(" ").map(w=>{ const k=a.indexOf(w); if(k>=0){ a.splice(k,1); return w; } return `<span class="new">${w}</span>`; }).join(" ");
}
/** מצייר את שלב הפירמידה הנוכחי (בניית המשפט או הקריאות החוזרות). */
function drawPyramid(){
  const p=PY.p; let h=gameTop("zrima","פירמידת משפט");
  if(PY.phase==="build"){
    h+=`<div class="card">${sisSay("zrima","המשפט <b>גדל</b> בכל שורה. המילה החדשה צבועה. קראי את השורה המודגשת בקול, ואז עוברים לשורה הבאה.")}
      <div class="pyr">${p.l.map((s,i)=>`<div class="${i===PY.line?"cur":(i<PY.line?"done":"")}">${i<=PY.line?pyLine(p.l[i-1],s):"&nbsp;"}</div>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="${act(()=>{speak(PY.p.l[PY.line],0.75)})}">🔊 השורה</button><button class="btn ghost" data-act="${act(()=>{speak(PY.p.l[PY.line],0.5)})}">🐢 לאט</button>${micBtn("pyMic()","אני קוראת")}</div>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="pyNext()">${PY.line<p.l.length-1?"השורה הבאה ←":"קראתי את כל הפירמידה ←"}</button></div></div>`;
  } else if(PY.phase==="cue"){
    h+=`<div class="card">${sisSay("zrima","עכשיו קוראים <b>בגושים</b> ולא מילה-מילה. כל ריבוע הוא גוש אחד: קוראים אותו ברצף, ועוצרים לנשימה קטנה רק בין הריבועים.")}
      <div class="cue">${p.cue.split(" / ").map(c=>`<span>${c}</span>`).join("")}</div>
      <div class="mean">${tsBtn(p.l[p.l.length-1],p.he)}</div>
      <div class="row"><button class="btn alt" data-act="${act(()=>{speak(PY.p.l[PY.p.l.length-1],0.8)})}">🔊 איך זה זורם</button>${recBtn(()=>PY.p.l[PY.p.l.length-1])}</div>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="${act(()=>{PY.phase='runs';drawPyramid()})}">לקריאה חוזרת ⏱️ ←</button></div></div>`;
  } else {
    const n=PY.runs.length, last=p.l[p.l.length-1];
    const anim=["🐢","🐇","🐆"];
    h+=`<div class="card">${sisSay("zrima","<b>קריאה חוזרת:</b> קוראים את אותו משפט 3 פעמים. בכל פעם הוא נעשה מוכר יותר וזורם יותר. זה הסוד של קריאה שוטפת. לא מתחרים באף אחד, רק בעצמך.")}
      <div class="text en" style="text-align:center">${last}</div>
      <div class="runs">${PY.runs.map((s,i)=>`<div>${anim[i]} קריאה ${i+1}: <b>${s.toFixed(1)}</b> שניות ${i&&s<PY.runs[i-1]?`· מהר יותר ב-${(PY.runs[i-1]-s).toFixed(1)} 🎉`:""}</div>`).join("")}</div>
      <div class="row">${n<3?(PY.t0?`<button class="btn mic on" data-act="pyStop()">⏹️ סיימתי לקרוא</button>`:`<button class="btn" data-act="pyStart()">▶ מתחילה קריאה ${n+1}</button>`):`<button class="btn" data-act="pyEnd()">סיום 🎉</button>`}
        <button class="btn alt" data-act="speak(\`${last}\`,0.8)">🔊 הקשבה</button></div>
      <div class="msg" id="msg"></div></div>`;
  }
  $app.innerHTML=h;
}
/** עובר לשורה הבאה בפירמידה, ובסופה לשלב הקריאות החוזרות. */
function pyNext(){ if(PY.line<PY.p.l.length-1){ PY.line++; earn(1,true); drawPyramid(); } else { PY.phase="cue"; earn(1); drawPyramid(); } }
/** בודק במיקרופון את השורה הנוכחית בפירמידה. */
function pyMic(){ setMsg("מקשיב... 👂"); listenMic(alts=>{
  if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
  const heard=heardSet(alts), ws=norm(PY.p.l[PY.line]), g=ws.filter(w=>heard.has(w)).length;
  if(g===ws.length){ setMsg(praise(),"good"); earn(1); } else setMsg(`${g} מתוך ${ws.length} מילים נשמעו ברור. אפשר להקשיב 🔊 ולנסות שוב.`,"soft"); }); }
/** מתחיל למדוד זמן קריאה של המשפט בפירמידה. */
function pyStart(){ PY.t0=performance.now(); drawPyramid(); }
/** עוצר את המדידה, שומר את זמן הקריאה ונותן פרס. */
function pyStop(){ PY.runs.push((performance.now()-PY.t0)/1000); PY.t0=0; earn(1); drawPyramid(); }
/** מסכם את משחק הפירמידה ומראה אם הקריאה נעשתה מהירה יותר. */
function pyEnd(){ const r=PY.runs; gameEnd("zrima","startPyramid()",0,0,r.length>=2&&r[r.length-1]<r[0]?`<p>מהקריאה הראשונה לאחרונה נהיית מהירה יותר ב-${(r[0]-r[r.length-1]).toFixed(1)} שניות 🐆</p>`:`<p>שלוש קריאות של אותו משפט. ככה בונים שטף.</p>`); }
