/* 18ah-levels.js: "מילים לפי רמה" (שלב 21 בתוכנית עבודה 2). חמש רמות (LEVEL_BANDS ב-js/data/station-levels.js): לכל רמה רשימת המילים של כל התחנות שלה,
   ומילים מהחיים לרמת היסודות. מציג רשימה עם פירוש והקלטה, וחידון. levelTag(id) נותן תג רמה לתחנה (בדף התחנה ובמדריך למורה).
   מילים ידועות = קופסה 3 ומעלה בחזרה המרווחת (leit). הרמה הערכה: מסומן במסך. נכנסים מגן המשחקים. */
/** הרמה (אובייקט מ-LEVEL_BANDS) של תחנה לפי המזהה, או null. */
function bandOfStation(id){ return (window.LEVEL_BANDS||[]).find(b=>b.st.includes(id))||null; }
/** תג רמה קצר לתחנה, למשל "רמה משוערת: B2". ריק אם אין. */
function levelTag(id){ const b=bandOfStation(id); return b?`רמה משוערת: <bdi class="en">${b.cefr}</bdi>`:""; }
/** מילים של תחנה: [{w,he,s}]. תחנה מתקדמת מ-VOCAB (עם משפט), תחנת קריאה מהשלבים שלה. */
function stationWordObjs(c){
  if(c.adv) return ((window.VOCAB||{})[c.id]||[]).map(v=>({w:v[0],he:v[1],s:v[2]||""}));
  return chLevels(c).flatMap(([L])=>(L.words||[]).map(x=>({w:x[0],he:x[1]||"",s:""})));
}
let BAND_MEMO=null;
/** כל המילים של כל הרמות, פעם אחת. מילה שמופיעה בכמה רמות נשארת ברמה הנמוכה ביותר (כך מילה היא ברמה אחת בלבד). */
function buildBands(){
  const seen=new Set();
  return LEVEL_BANDS.map(b=>{ const out=[], add=(x,st)=>{ const k=x.w.toLowerCase(); if(!x.he||seen.has(k)||!/^[A-Za-z' -]+$/.test(x.w)) return; seen.add(k); out.push({...x,st}); };
    b.st.forEach(id=>{ const c=CHAPTERS.find(x=>x.id===id); if(c) stationWordObjs(c).forEach(x=>add(x,c.t)); });
    if(b.life) LIFE_TOPICS.forEach(t=>t.words.forEach(x=>add({w:x.w,he:x.he,s:x.s},"מילים מהחיים: "+t.he)));
    return out; });
}
/** המילים של רמה i, עם שם התחנה. */
function bandWords(i){ BAND_MEMO=BAND_MEMO||buildBands(); return BAND_MEMO[i]||[]; }
/** מסך הרמות. */
function showLevels(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const L=leit();
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מילים לפי רמה</span><span></span></div>
    <div class="card">${owlSay("כאן רואים את המילים לפי רמה, מהיסודות ועד פסיכומטרי. הרמה היא הערכה לפי התחנה, ולא מבחן 🌟")}
    <div class="row"><button class="btn alt" data-act="startVocabTest()">🧭 מבחן אוצר מילים קצר</button></div>${save.vtest&&typeof vtSummaryHTML==="function"?vtSummaryHTML(save.vtest):""}
    <div class="tiles" style="margin-top:14px">${LEVEL_BANDS.map((b,i)=>{ const ws=bandWords(i), known=ws.filter(x=>(L[x.w]||{}).box>=3).length;
      return `<button class="tile" style="background:#f4f0fa" data-act="showLevel(${i})"><span class="e">${b.e}</span><b><bdi class="en">${b.cefr}</bdi> · ${b.he}</b><span class="hint">${ws.length} מילים · ${known} כבר חזקות</span></button>`; }).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** דף רמה: הסבר, חידון, ורשימת המילים לפי תחנה (מקופלת). */
function showLevel(i,open){
  if(window.speechSynthesis) speechSynthesis.cancel(); const b=LEVEL_BANDS[i]; if(!b){ showLevels(); return; } BACK=`showLevel(${i})`;
  const ws=bandWords(i), by={}; open=(open===undefined||open===null)?-1:open; ws.forEach(x=>(by[x.st]=by[x.st]||[]).push(x));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLevels()">→ לכל הרמות</button><span class="hint">${b.e} <bdi class="en">${b.cefr}</bdi> · ${b.he}</span><span></span></div>
    <div class="card">${owlSay(`${b.what}<br><span class="hint">${ws.length} מילים. הרמה הערכה: אין כאן תג רשמי על כל מילה.</span>`)}
      <div class="row"><button class="btn" data-act="levelQuiz(${i})">🎯 חידון על הרמה</button><button class="btn ghost" data-act="${act((k)=>copyLink(["showLevel",k]),i)}">📋 קישור</button></div><div class="msg" id="msg"></div>
      ${Object.keys(by).map((st,k)=>k===open?`<div style="margin:6px 0"><p><b>${st}</b> · ${by[st].length} <button class="tiny" style="min-width:44px" data-act="${act((i0)=>showLevel(i0,-1),i)}">סגירה</button></p><div style="margin:6px 12px;line-height:2.1">${by[st].map(x=>`<button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8),x.w)}">🔊</button> <bdi class="en"><b>${x.w}</b></bdi> = ${x.he}`).join("<br>")}</div></div>`:`<p style="margin:8px 0"><button class="btn ghost" data-act="${act((i0,k0)=>showLevel(i0,k0),i,k)}"><b>${st}</b> · ${by[st].length} מילים</button></p>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון על רמה i: רואים מילה ובוחרים פירוש (10 שאלות, בלי חזרה עד שנגמרת הרשימה). */
function levelQuiz(i){
  const b=LEVEL_BANDS[i], ws=bandWords(i), pick=freshPick("lvl-"+b.id,ws,Math.min(10,ws.length),x=>x.w);
  const items=pick.map(x=>({show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...pickN(ws.map(y=>y.he).filter(h=>h!==x.he),2)],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`}));
  startQZ({title:`${b.e} ${b.cefr} · ${b.he}`,sis:"zichrona",again:`levelQuiz(${i})`,back:`showLevel(${i})`,items,intro:"מילים מהרמה הזאת בלבד. טעות היא חלק מהלימוד 🙂"});
}
