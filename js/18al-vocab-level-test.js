/* 18al-vocab-level-test.js: מבחן אוצר מילים קצר ודוח רמות (שלב 24 בתוכנית עבודה 2).
   המבחן: 6 מילים מכל אחת מחמש הרמות של LEVEL_BANDS (18ah-levels.js), בעלייה בקושי, "מה הפירוש?" עם אפשרות "לא יודעת". אין ציון מפחיד: ההמלצה היא הערכה.
   תוצאה נשמרת במכשיר: save.vtest = {date, per:[נכונות בכל רמה], rec:אינדקס רמה}. דוח הרמות: כמה מילים חזקות בכל רמה ("איפה אני" והדוח להדפסה).
   נטען אחרי 18ah-levels.js. סקריפט רגיל (לא מודול). */
const VT_PER_BAND = 6, VT_PASS = 4, VT_UNSURE = "🤷 לא יודעת";

/** מילות המבחן: לכל רמה VT_PER_BAND מילים עם פירוש, שונות בכל הרצה (freshPick). */
function vtBuild(){
  const items=[];
  LEVEL_BANDS.forEach((b,i)=>{
    const ws=bandWords(i); if(ws.length<12) return;
    freshPick("vt-"+b.id,ws,VT_PER_BAND,x=>x.w).forEach(x=>{
      const wrong=pickN(ws.map(y=>y.he).filter(h=>h!==x.he),2);
      items.push({band:i,show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...wrong,VT_UNSURE],ans:0,keep:false,say:x.w,
        x:`<bdi class="en">${x.w}</bdi> = ${x.he}`,hint:"בסדר גמור. המבחן רק בודק איפה להתחיל 🙂"});
    });
  });
  return items;
}
/** פותח את מבחן האוצר. */
function startVocabTest(){
  const items=vtBuild();
  startQZ({title:"🧭 מבחן אוצר מילים",sis:"zichrona",again:"startVocabTest()",back:"showLevels()",items,vt:true,
    onEnd:vtFinish,intro:"30 מילים, מהקלות אל הקשות. אם אינך יודעת, לוחצים \"לא יודעת\". זו הערכה ולא פסק דין, ואפשר לחזור עליה בכל זמן."});
}
/** סופר נכונות בניסיון ראשון לכל רמה, קובע המלצה ושומר. */
function vtFinish(){
  const per=LEVEL_BANDS.map((b,i)=>QZ.items.filter(it=>it.band===i&&it.vtOk).length);
  let rec=0; for(let i=0;i<per.length;i++){ if(per[i]>=VT_PASS) rec=i; else break; }
  save.vtest={date:dayNum(),per,rec}; persist();
  QZ.extra=vtSummaryHTML(save.vtest);
}
/** סיכום המבחן: כמה נכון בכל רמה, והמלצה להתחלה. */
function vtSummaryHTML(r){
  const b=LEVEL_BANDS[r.rec], strong=r.per[r.rec]>=VT_PASS;
  return `<div class="card" style="text-align:right"><h3>🧭 ההערכה שלך</h3>
    <p>${strong?`לפי התשובות, אפשר להתחיל מהרמה <b><bdi class="en">${b.cefr}</bdi> · ${b.he}</b>.`:`לפי התשובות, כדאי להתחיל מהרמה הראשונה, <b><bdi class="en">${b.cefr}</bdi> · ${b.he}</b>, ולבנות משם.`}</p>
    <p>${LEVEL_BANDS.map((x,i)=>`<bdi class="en">${x.cefr}</bdi>: ${r.per[i]} מתוך ${VT_PER_BAND}`).join(" · ")}</p>
    <p class="hint">זו הערכה קצרה, לא פסק דין. אפשר לבחור כל רמה, ולחזור על המבחן אחרי כמה שבועות.</p>
    <div class="row"><button class="btn" data-act="showLevel(${r.rec})">📊 לרשימת הרמה</button><button class="btn ghost" data-act="showLevels()">כל הרמות</button></div></div>`;
}
/* תשובה ראשונה בלבד נספרת: בלי לשנות את מנוע החידונים */
(function(){ const base=qzPick; qzPick=function(b,i){ const it=QZ&&QZ.vt?QZ.items[QZ.i]:null; if(it&&!QZ.tried) it.vtOk=(i===it.ans);
  if(it&&it.opts[i]===VT_UNSURE){ // "לא יודעת": מראים את התשובה ועוברים הלאה, בלי לספור
    it.vtOk=false; QZ.tried=true; const right=document.querySelector(`.opt[data-act="qzPick(this,${it.ans})"]`); if(right) return base.call(this,right,it.ans); }
  return base.apply(this,arguments); }; })();

/** כרטיס "הרמות שלי": כמה מילים חזקות (קופסה 3 ומעלה) בכל רמה. ריק אם עוד אין מילים. */
function waLevelsCard(){
  const L=leit(), rows=LEVEL_BANDS.map((b,i)=>{ const ws=bandWords(i), known=ws.filter(x=>(L[x.w]||{}).box>=3).length, seen=ws.filter(x=>L[x.w]).length; return {b,n:ws.length,known,seen}; });
  const r=save.vtest;
  return `<div class="card"><h3>📊 מילים לפי רמה</h3>${rows.map(x=>`<p style="margin:4px 0"><b><bdi class="en">${x.b.cefr}</bdi></b> · ${x.b.he}: ${x.known} חזקות, ${x.seen} נפגשו, מתוך ${x.n}</p>`).join("")}
    ${r?`<p class="hint">מבחן האוצר האחרון: התחלה מומלצת ברמה <bdi class="en">${LEVEL_BANDS[r.rec].cefr}</bdi>.</p>`:""}
    <div class="row"><button class="btn ghost" data-act="showLevels()">📊 לכל הרמות</button><button class="btn alt" data-act="startVocabTest()">🧭 מבחן אוצר מילים</button></div></div>`;
}
/** שורת רמות לדוח להדפסה: חלוקה לרמות והמלצה. */
function reportLevelsHTML(){
  const L=leit(), r=save.vtest;
  const li=LEVEL_BANDS.map((b,i)=>{ const ws=bandWords(i); return `<li><bdi class="en">${b.cefr}</bdi> · ${b.he}: <b>${ws.filter(x=>(L[x.w]||{}).box>=3).length}</b> חזקות, ${ws.filter(x=>L[x.w]).length} נפגשו, מתוך ${ws.length}</li>`; }).join("");
  return `<ul>${li}</ul><p>${r?`מבחן האוצר (הערכה, לא פסק דין): להתחיל ברמה <b><bdi class="en">${LEVEL_BANDS[r.rec].cefr}</bdi></b> (${r.per.join(", ")} נכונות מתוך ${VT_PER_BAND} בכל רמה).`:"עוד לא נעשה מבחן אוצר מילים."}</p>`;
}
