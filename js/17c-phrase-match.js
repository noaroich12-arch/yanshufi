/* 17c-phrase-match.js: משחק התאמה לצירופי מילים ולצירופי פועל, ורישום כל משחקי הצירופים בתחנות המתקדמות.
   צירופי מילים: מחברים חצי ראשון (make) לחצי שני (a decision). צירופי פועל: מחברים את הצירוף לפירוש בעברית.
   העיצוב של העמודות הוא מ-css/simfile.css (sim-match, sim-col). נטען אחרי 17b-phrase-cards.js.
   סקריפט רגיל (לא מודול): חולק היקף גלובלי. */

let PM=null;
/** בוחר n צירופים לסיבוב: לפי סוג, בלי חצי ראשון או חצי שני שחוזרים (כדי שההתאמה תהיה ברורה). */
function phrasePairs(kind,n){
  if(kind==="phrasal") return freshPick("pm_phrasal",window.PHRASAL||[],n,x=>x.p).map(x=>({a:x.p,b:x.he,say:x.ex}));
  const pool=freshPick("pm_colloc",window.COLLOC||[],n*3,x=>x.l+" "+x.r), L=new Set(), R=new Set(), out=[];
  pool.forEach(c=>{ if(out.length<n&&!L.has(c.l)&&!R.has(c.r)){ L.add(c.l); R.add(c.r); out.push({a:c.l,b:c.r,say:c.ex}); } });
  return out;
}
/** מתחיל משחק התאמה לסוג kind (colloc או phrasal). */
function startPhraseMatch(kind){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE="pmatch"; document.body.classList.add("hasTuli");
  const pairs=phrasePairs(kind,6);
  PM={kind,pairs,left:pairs.map((p,i)=>i),right:shuffle(pairs.map((p,i)=>i)),sel:null,done:new Set(),good:0,missed:new Set()};
  drawPhraseMatch();
}
/** כפתור אחד בעמודה: side="a" או "b", i = מספר הזוג. */
function pmBtn(side,i){
  const p=PM.pairs[i], done=PM.done.has(i), en=PM.kind==="colloc"||side==="a";
  return `<button class="opt ${en?"en":""} ${done?"right":""} ${PM.sel&&PM.sel.side===side&&PM.sel.i===i?"sel":""}" ${done?"disabled":""} data-act="${act(()=>pmPick(side,i))}">${side==="a"?p.a:p.b}</button>`;
}
/** מצייר את שתי העמודות: מימין מה שקוראים, משמאל מה שמחברים אליו. */
function drawPhraseMatch(){
  const K=PHRASE_KINDS[PM.kind];
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">🔗 התאמה: ${K.title} · ${PM.done.size} מתוך ${PM.pairs.length}</span><span></span></div>
    <div class="card">${PM.done.size===0&&!PM.sel?sisSay("zichrona",PM.kind==="colloc"?"לוחצים על מילה אחת, ואז על המילה שהולכת איתה. למשל <bdi class='en'>make</bdi> עם <bdi class='en'>a decision</bdi>.":"לוחצים על צירוף, ואז על הפירוש שלו בעברית."):""}
      <div class="sim-match"><div class="sim-col">${PM.left.map(i=>pmBtn("a",i)).join("")}</div><div class="sim-col">${PM.right.map(i=>pmBtn("b",i)).join("")}</div></div>
      <div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
/** לחיצה על כפתור: הראשונה בוחרת, והשנייה בעמודה השנייה בודקת אם יש התאמה. */
function pmPick(side,i){
  if(!PM.sel||PM.sel.side===side){ PM.sel={side,i}; drawPhraseMatch(); return; }
  const a=side==="a"?i:PM.sel.i, b=side==="b"?i:PM.sel.i, ok=a===b||pmValid(PM.pairs[a],PM.pairs[b]);
  if(ok){ PM.done.add(a); if(b!==a) PM.done.add(b); if(!PM.missed.has(a)){ PM.good++; earn(1,true); } PM.sel=null; speak(PM.pairs[a].say,0.75);
    if(PM.done.size>=PM.pairs.length){ gameEnd("zichrona",`startPhraseMatch('${PM.kind}')`,PM.good,PM.pairs.length,""); return; }
    drawPhraseMatch(); setMsg(praise(),"good"); }
  else { PM.missed.add(a); PM.sel=null; bad(); drawPhraseMatch(); setMsg("לא מתאים. נסי שוב 🙂","soft"); }
}
/** צירוף מילים אחר שגם הוא נכון (למשל take a risk ו-take a chance): מקבלים אותו כהתאמה. */
function pmValid(pa,pb){ return PM.kind==="colloc" && (window.COLLOC||[]).some(c=>c.l===pa.a&&c.r===pb.b); }

// רישום המשחקים בתחנות המתקדמות (נפתחים מכרטיס התחנה, ראו chapters ב-15-bridge-steps.js)
XGAMES.push(
 {id:"pcol",e:"🃏",name:"כרטיסיות: צירופי מילים",sis:"zichrona",run:"startPhraseCards('colloc')",d:"make a decision, take a risk: איזו מילה הולכת עם איזו."},
 {id:"pphr",e:"🃏",name:"כרטיסיות: צירופי פועל",sis:"zichrona",run:"startPhraseCards('phrasal')",d:"give up, look after: פועל ועוד מילה, ופירוש חדש."},
 {id:"pmcol",e:"🔗",name:"התאמה: צירופי מילים",sis:"zichrona",run:"startPhraseMatch('colloc')",d:"מחברים כל מילה לזאת שהולכת איתה."},
 {id:"pmphr",e:"🔗",name:"התאמה: צירופי פועל",sis:"zichrona",run:"startPhraseMatch('phrasal')",d:"מחברים כל צירוף לפירוש שלו."}
);
Object.assign(HOW,{
 pcol:"1. רואים צירוף ומשפט, ומנסים להיזכר.<br>2. הופכים ובודקים.<br>3. ידעתי: חוזר בעוד כמה ימים. עוד לא: חוזר מחר.",
 pphr:"1. רואים צירוף פועל ומשפט.<br>2. מנסים לנחש מה הוא אומר, והופכים.<br>3. ידעתי: חוזר בעוד כמה ימים. עוד לא: חוזר מחר.",
 pmcol:"1. לוחצים על מילה בעמודה אחת.<br>2. לוחצים על המילה שהולכת איתה בעמודה השנייה.<br>3. זוג נכון נשאר ירוק.",
 pmphr:"1. לוחצים על צירוף באנגלית.<br>2. לוחצים על הפירוש שלו בעברית.<br>3. זוג נכון נשאר ירוק."
});
