/* 18e-simfile-quiz.js: מנוע המבחן של המילים הדומות: תור שאלות, ניקוד, שאלה חוזרת אחרי טעות, וסיכום.
   המצב: SIM = {mode, chunks, items, i, good, total, tried, it, stat:{chunkId:{ok,tot,miss:[מילים]}}, requeued:{מילה:מספר}}.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

let SIM=null;
const SIM_PER_WORD={long:5,short:3,retry:4};   // כמה סוגי שאלות לכל מילה

/** מתחיל מבחן. mode: long (כל הצ'אנקים), short (הנבחרים) או retry (רק המילים שטעתי בהן; r={chunks,set}). */
function simStart(mode,r){
  const chunks = mode==="long" ? simUsable() : mode==="retry" ? r.chunks : simSelected();
  if(!chunks.length){ SIM_NOTE="סמני לפחות צ'אנק אחד לתרגול 🙂"; showSimFile(); return; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="simfile"; document.body.classList.add("hasTuli");
  simSeen(chunks);
  SIM={mode,chunks,items:simBuildQueue(chunks,SIM_PER_WORD[mode],mode==="retry"?r.set:null),i:0,good:0,total:0,tried:0,it:null,stat:{},requeued:{}};
  simDraw();
}
/** המקום של צ'אנק בסטטיסטיקה של המבחן. */
const simStat=ch=>SIM.stat[ch.id]||(SIM.stat[ch.id]={ok:0,tot:0,miss:[]});
/** רושם שמילה נטעתה: בסיכום, ובזיכרון (כדי שבפעם הבאה היא תקבל שאלה נוספת). */
function simMissWord(ch,w){
  const k=w.en.toLowerCase(), st=simStat(ch); if(!st.miss.includes(k)) st.miss.push(k);
  const m=simData().miss; m[k]=(m[k]||0)+1; persist();
}
/** רושם תוצאה של שאלה בניסיון הראשון: good מתוך n. כוכב על כל הצלחה. טעות מחזירה את המילה בסוף עם שאלה מסוג אחר. */
function simRecord(it,good,n){
  const st=simStat(it.ch); SIM.total+=n; SIM.good+=good; st.tot+=n; st.ok+=good;
  if(good>0) earn(good);
  if(it.w && good<n){
    simMissWord(it.ch,it.w);
    const k=it.w.en.toLowerCase(); SIM.requeued[k]=(SIM.requeued[k]||0)+1;
    const other=simTypes(it.ch,it.w).filter(t=>t!==it.t);
    if(SIM.requeued[k]<=2 && other.length) SIM.items.push(simMake(other[Math.floor(Math.random()*other.length)],it.ch,it.w));
  }
  else if(it.w){ const m=simData().miss, k=it.w.en.toLowerCase(); if(m[k]>0){ m[k]--; persist(); } }
}
/** מציג את השאלה הנוכחית, או את הסיכום בסוף. */
function simDraw(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  if(SIM.i>=SIM.items.length){ simEnd(); return; }
  const it=SIM.it=SIM.items[SIM.i]; SIM.tried=0;
  const pct=Math.round(100*SIM.i/SIM.items.length);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${act(()=>simEnd(true))}">⏹ לסיים ולראות סיכום</button>
    <span class="hint">מילים דומות · שאלה ${SIM.i+1} מתוך ${SIM.items.length}</span><span></span></div>
    <div class="progress"><div style="width:${pct}%"></div></div><div class="card">${simRender(it)}</div>`;
  window.scrollTo(0,0);
  if(it.autoSay) setTimeout(()=>speak(it.say,0.6),350);
}
/** כפתור "הבא". */
function simNextBtn(){
  const nx=document.getElementById("nx"); if(!nx) return;
  nx.innerHTML=`<button class="btn" data-act="${act(()=>{SIM.i++;simDraw();})}">הבא ←</button>`;
}
/** אחרי תשובה נכונה: מציג את המילה עם האותיות המבדילות בצהוב ואת הפירוש, ומשמיע אותה. */
function simAfter(it){
  if(it.t==="match") setMsg(`${praise()}<br>${it.pairs.map(w=>`<bdi class="en">${simMarkHTML(w)}</bdi> = ${simEsc(w.he)}`).join("<br>")}`,"good");
  else setMsg(`${praise()}<br><bdi class="en">${simMarkHTML(it.w)}</bdi> = ${simEsc(it.w.he)}`,"good");
  if(it.w) speak(it.w.en,0.6);
  simNextBtn();
}
/** סיכום: ציון, מילים שכדאי לתרגל שוב עם האותיות המבדילות בצהוב, וכפתור לתרגול רק של הטעויות. */
function simEnd(early){
  ACTIVE=null; document.body.classList.remove("hasTuli");
  const weak=SIM.chunks.filter(c=>simStat(c).miss.length);
  const extra=weak.length ? `<div class="sim-weak"><h3>כדאי לתרגל שוב:</h3>${weak.map(c=>
      `<p>${c.words.map(w=>`<bdi class="en">${simMarkHTML(w)}</bdi>`).join(" ")}</p>`).join("")}
      <div class="row"><button class="btn" data-act="${act(()=>simRetry())}">🔁 לתרגל רק את מה שטעיתי בו</button></div></div>`
    : `<p>אין צ'אנק שמבלבל כרגע. כל הכבוד על העין החדה! 👀</p>`;
  if(!SIM.total){ showSimFile(); return; }
  gameEnd("otiya","showSimFile()",SIM.good,SIM.total,extra);
}
/** מתחיל מבחן חדש רק על המילים שנטעתה בהן במבחן הקודם. */
function simRetry(){
  const set=new Set(), chunks=[];
  SIM.chunks.forEach(c=>{ const m=simStat(c).miss; if(m.length){ chunks.push(c); m.forEach(k=>set.add(k)); } });
  simStart("retry",{chunks,set});
}
