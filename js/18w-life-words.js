/* 18w-life-words.js: הפינה "מילים מהחיים" (שלב 3 בתוכנית עבודה 2). מילים לפי נושאים (מספרים, בגדים, אוכל...) שאפשר ללמוד בכל שלב, בלי תחנה במפה.
   הנתונים: js/data/life-words-a/b/c.js (window.LIFE_RAW, שורה = מילה|אימוג'י|פירוש|משפט). כאן מנתחים אותם, מציגים רשימת נושאים, כרטיסי מילים וחידון.
   החידון משתמש ב-startQZ (16-letter-games), ולכן כל תשובה נרשמת בחזרה המרווחת (srsRecord) והמילים נכנסות לבנק. כניסה: אריח בגן המשחקים. save.life[נושא] = הציון הכי טוב.
   נטען אחרי 18v-word-forms.js ולפני 19-boot.js, כדי שהפירושים ייכנסו ל-SENT_HE כשהמילה נלחצת בטקסט. */
const LIFE_TOPICS = (window.LIFE_RAW||[]).map(t=>({id:t.id, he:t.he, e:t.e,
  words:t.rows.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const [w,e,he,s]=l.split("|").map(x=>x.trim()); return {w,e,he,s}; })}));
/** מוסיף את הפירושים ל-MORE_SENT_HE (באותיות קטנות), כדי שלחיצה על המילה בטקסט תציג אותם. */
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  LIFE_TOPICS.forEach(t=>t.words.forEach(x=>{ const k=x.w.toLowerCase(); if(!M[k]) M[k]=x.he; })); })();

/** כותרת של נושא עם כמה מילים יש בו וכמה כבר נענו נכון בחידון. */
function lifeKnown(t){ const L=(typeof leit==="function")?leit():{}; return t.words.filter(x=>L[x.w] && L[x.w].box>=2).length; }
/** מסך הפינה: אריח לכל נושא. */
function showLifeWords(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  const total=LIFE_TOPICS.reduce((n,t)=>n+t.words.length,0), best=save.life||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מילים מהחיים</span><span></span></div>
    <div class="card">${owlSay(`מילים שצריך כל יום: מספרים, בגדים, אוכל, בית ועוד. ${total} מילים ב-${LIFE_TOPICS.length} נושאים. אפשר ללמוד בכל שלב, בלי לחכות לתחנה 🌟`)}
    <div class="tiles" style="margin-top:14px">${LIFE_TOPICS.map((t,i)=>`<button class="tile" style="background:#fff4e2" data-act="lifeTopic(${i})"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${t.words.length} מילים${best[t.id]!=null?` · ✓ חידון: ${best[t.id]}`:""}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס של מילה אחת: אימוג'י, המילה (לחיצה משמיעה), פירוש ומשפט. */
function lifeCard(x){
  const q=x.w.replace(/'/g,"&#39;");
  return `<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px">
    <div class="row" style="justify-content:flex-start;gap:10px;align-items:center"><span style="font-size:1.8em">${x.e||"🔤"}</span>
      <button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),x.w)}">🔊 <bdi class="en">${x.w}</bdi></button><b>${x.he}</b></div>
    <div style="margin-top:6px"><button class="tiny" data-act="${act((p0)=>speak(p0,0.85),x.s)}">🔊</button> <bdi class="en">${x.s}</bdi></div></div>`;
}
/** דף נושא: כל המילים ככרטיסים וכפתורי החידון. */
function lifeTopic(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=LIFE_TOPICS[i]; BACK=`lifeTopic(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLifeWords()">→ לכל הנושאים</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card"><div class="row"><button class="btn" data-act="lifeQuiz(${i},0)">🎯 חידון: מה הפירוש?</button><button class="btn alt" data-act="lifeQuiz(${i},1)">👂 חידון: מה שמעת?</button></div>
    <p class="hint" style="text-align:center">לחצי על 🔊 כדי לשמוע. מילה שענית עליה נכון חוזרת אלייך אחר כך ב"חזרה להיום".</p>
    ${t.words.map(lifeCard).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון על נושא i. mode 0: רואים מילה ובוחרים פירוש. mode 1: שומעים מילה ובוחרים מבין ארבע מילים. עד 10 שאלות, קודם מה שעוד לא הוצג. */
function lifeQuiz(i,mode){
  const t=LIFE_TOPICS[i], all=LIFE_TOPICS.flatMap(x=>x.words), pick=freshPick("life-"+t.id+"-"+mode, t.words, Math.min(10,t.words.length), x=>x.w);
  const items=pick.map(x=>{
    if(mode===0){ const he=pickN(t.words.map(y=>y.he).filter(h=>h!==x.he),2); if(he.length<2) he.push(...pickN(all.map(y=>y.he).filter(h=>h!==x.he&&!he.includes(h)),2-he.length));
      return {show:`<div class="bigword">${x.e||""} ${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...he],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.s}</bdi>`}; }
    const ws=pickN(t.words.map(y=>y.w).filter(w=>w!==x.w),3);
    return {show:`<div style="font-size:2em">👂</div><p>איזו מילה שמעת?</p>`,opts:[x.w,...ws],ans:0,say:x.w,autoSay:true,w:x.w,en:true,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`};
  });
  startQZ({title:`${t.e} ${t.he}`,sis:mode?"tzlila":"zichrona",again:`lifeQuiz(${i},${mode})`,back:`lifeTopic(${i})`,items,
    onEnd:()=>{ save.life=save.life||{}; save.life[t.id]=Math.max(save.life[t.id]||0,QZ.good); persist(); },
    intro:"אפשר ללחוץ על 🔊 ולשמוע שוב. טעות היא חלק מהלימוד 🙂"});
}
