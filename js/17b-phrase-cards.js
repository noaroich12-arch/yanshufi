/* 17b-phrase-cards.js: כרטיסיות לצירופי מילים (COLLOC) ולצירופי פועל (PHRASAL), עם חזרה במרווחים (לייטנר) כמו כרטיסיות האוצר.
   הנתונים ב-js/data/collocations.js וב-js/data/phrasal-verbs.js. נטען אחרי 17-more-games.js (צריך את HOW ו-XGAMES).
   משתמש ב-leit, LEIT_GAP, dayNum מ-16b. סקריפט רגיל (לא מודול): חולק היקף גלובלי. */

/** שני סוגי הצירופים: שם, כותרת וכל הצירופים בצורה אחידה {k מפתח לייטנר, en, he, ex}. */
const PHRASE_KINDS={
  colloc:{title:"צירופי מילים",pool:()=>(window.COLLOC||[]).map(c=>({k:"c:"+c.l+" "+c.r,en:c.l+" "+c.r,he:c.he,ex:c.ex}))},
  phrasal:{title:"צירופי פועל",pool:()=>(window.PHRASAL||[]).map(c=>({k:"p:"+c.p,en:c.p,he:c.he,ex:c.ex}))}
};
let PC=null;
/** כמה צירופים מסוג kind כבר "בכיס" (קופסה 3 ומעלה). */
function phraseKnown(kind){ const L=leit(); return PHRASE_KINDS[kind].pool().filter(p=>(L[p.k]||{}).box>=3).length; }
/** מדגיש את הצירוף בתוך משפט הדוגמה, אם הוא מופיע בו כמו שהוא. */
function phraseExHTML(ex,en){ const re=new RegExp("\\b("+en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","i"); return ex.replace(re,'<b class="focus">$1</b>'); }
/** מתחיל תרגול כרטיסיות לסוג kind: קודם מה שהגיע זמנו לחזור, ואז חדשים. */
function startPhraseCards(kind){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE="cards"; document.body.classList.add("hasTuli");
  const V=PHRASE_KINDS[kind].pool(), L=leit(), today=dayNum();
  const due=V.filter(v=>L[v.k]&&L[v.k].due<=today).sort((a,b)=>L[a.k].box-L[b.k].box);
  const fresh=shuffle(V.filter(v=>!L[v.k]));
  const deck=due.slice(0,10).concat(fresh.slice(0,Math.max(4,12-due.length))).slice(0,12);
  PC={kind,deck:shuffle(deck),i:0,flip:false,good:0,again:[]};
  drawPhraseCard();
}
/** מצייר את הכרטיס הנוכחי: הצירוף והמשפט, ואחרי ההיפוך גם הפירוש. */
function drawPhraseCard(){
  const v=PC.deck[PC.i], K=PHRASE_KINDS[PC.kind];
  if(!v){
    if(PC.again.length){ PC.deck=shuffle(PC.again); PC.again=[]; PC.i=0; PC.flip=false; drawPhraseCard(); return; }
    gameEnd("zichrona",`startPhraseCards('${PC.kind}')`,PC.good,0,`<p>צירופים שידעת יחזרו בעוד כמה ימים, ואלה שהיו קשים יחזרו מחר 🧠</p><p>${phraseKnown(PC.kind)} מתוך ${K.pool().length} צירופים כבר "בכיס".</p>`); return; }
  const b=(leit()[v.k]||{}).box||0;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">🃏 ${K.title} · ${PC.i+1} מתוך ${PC.deck.length}</span><span></span></div>
    <div class="card" style="text-align:center">
      ${PC.i===0&&!PC.flip?sisSay("zichrona","קוראים את הצירוף ואת המשפט, מנסים להיזכר מה הוא אומר, ורק אז הופכים. <b>ידעתי</b> = הוא יחזור בעוד כמה ימים. <b>עוד לא</b> = הוא יחזור עוד מעט."):""}
      <div class="fcard">${"⭐".repeat(b)}<div class="bigword en" style="font-size:2.2em;overflow-wrap:anywhere">${v.en}</div>
        <p class="en" style="font-size:1.35em;text-align:center">${phraseExHTML(v.ex,v.en)}</p>
        ${PC.flip?`<p style="font-size:1.6em"><b>${v.he}</b></p>`:""}</div>
      <div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.7)}, v.en.replace(/'/g,""))}">🔊 הצירוף</button><button class="btn ghost" data-act="${act((p0)=>{speak(p0,0.75)}, v.ex.replace(/`/g,""))}">🔊 המשפט</button></div>
      <div class="row">${PC.flip?`<button class="btn" data-act="${act(()=>phraseMark(1))}">✔ ידעתי</button><button class="btn ghost" data-act="${act(()=>phraseMark(0))}">🔁 עוד לא</button>`:`<button class="btn" data-act="${act(()=>{PC.flip=true;drawPhraseCard()})}">🔄 להפוך את הכרטיס</button>`}</div></div>`;
  window.scrollTo(0,0);
}
/** מסמן שהצירוף ידוע (ok) או לא, ומעביר אותו בין קופסאות החזרה. */
function phraseMark(ok){
  const v=PC.deck[PC.i], L=leit(), e=L[v.k]||{box:0};
  if(ok){ e.box=Math.min(5,e.box+1); e.due=dayNum()+LEIT_GAP[e.box]; PC.good++; earn(1,true); }
  else { e.box=1; e.due=dayNum()+1; PC.again.push(v); }
  L[v.k]=e; persist(); PC.i++; PC.flip=false; drawPhraseCard();
}
