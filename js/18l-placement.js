/* 18l-placement.js: מבחן מיון בכניסה (שלב 4.2 בתוכנית). 20 שאלות בעלייה בקושי, מהתחנה הראשונה ועד הגבוהה.
   בסוף: המלצה מאיפה להתחיל. לא מסמנים תחנות לבד, וההחלטה נשארת של התלמידה. התוצאה: save.placement = {date, score, n, rec}.
   משתמש בציור ובתשובות של מבחן התחנה (18k-station-test.js): אותו ST, עם כותרת, חזרה וסיכום משלו. סקריפט רגיל (לא מודול). */

/** תחנות המבחן לפי סדר הקושי: [מזהה תחנה, כמה שאלות, סוגי שאלות לסירוגין]. סך הכול 20. */
const PT_PLAN = [
  ["c1",1,["ear"]], ["c1b",1,["ear"]], ["c2",1,["ear"]], ["c3",2,["ear","en2he"]], ["c4",1,["en2he"]], ["c5",2,["ear","gap"]],
  ["c6",1,["en2he"]], ["c7",2,["gap","en2he"]], ["c8",1,["en2he"]], ["c9",2,["gap","en2he"]],
  ["f1",2,["en2he","gap"]], ["f2",2,["en2he","gap"]], ["f3",1,["en2he"]], ["f4",1,["en2he"]]
];
/** בונה את 20 השאלות: כל שאלה נושאת את מזהה התחנה שלה (sid). */
function ptBuild(){
  const items=[];
  PT_PLAN.forEach(([id,k,types])=>{
    const c=CHAPTERS.find(x=>x.id===id); if(!c) return;
    const words=stWords(c); if(words.length<8) return;
    const gaps=shuffle(stGapItems(c,words));
    shuffle(words).slice(0,k).forEach((w,i)=>{ const it=stItem(words,w,types[i%types.length],gaps); it.sid=id; items.push(it); });
  });
  return items;
}
/** פותח את מבחן המיון. */
function startPlacement(){
  const items=ptBuild(); if(items.length<10){ goMap(); return; }
  ST={id:"placement",items,i:0,good:0,weak:[],tried:false,title:"מבחן מיון",backLabel:"למפה",back:()=>goMap(),endFn:ptEndHTML};
  drawStationTest();
}
/** התחנה להמלצה: התחנה של הטעות הראשונה בניסיון הראשון. אם הכול נכון, "f4" (רמה אקדמית), כי המבחן קצר מכדי לקבוע יותר. */
function ptRecommend(items){
  const miss=items.find(it=>!it.first);
  return miss ? miss.sid : "f4";
}
/** סיכום המבחן: ציון והמלצה, בלי לשנות שום דבר בהתקדמות. */
function ptEndHTML(){
  const n=ST.items.length, rec=ptRecommend(ST.items), c=CHAPTERS.find(x=>x.id===rec);
  save.placement={date:dayNum(),score:ST.good,n,rec}; persist(); earn(3,true);
  return `<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉🧭</div>
    <h2>${ST.good} מתוך ${n}</h2>
    <p>לפי התשובות, <b>אפשר להתחיל מתחנה ${c?c.t:rec}</b> ${c?c.e:""}.</p>
    <p class="hint">זו רק המלצה. את בוחרת מאיפה להתחיל, ותמיד אפשר לחזור לתחנות הקודמות.</p>
    <div class="row"><button class="btn" data-act="${act(()=>showStation(rec,false))}">${c?c.e:""} לתחנה המומלצת</button><button class="btn ghost" data-act="${act(()=>goMap())}">🗺️ למפה</button></div></div>`;
}
/** אריח במסך הראשי לפני שהמבחן נעשה (אחרי כן הוא נשאר ב"המילים שלי"). */
function ptTile(){
  if(save.placement) return "";
  return `<button class="htile" style="grid-column:1/-1;background:#e6f5ec" data-act="${act(()=>startPlacement())}"><span>🧭</span><b>מאיפה להתחיל? מבחן קצר</b></button>`;
}
/** כרטיס ב"המילים שלי": אפשר לעשות את מבחן המיון בכל זמן. */
function ptToolsCard(){
  const r=save.placement;
  return `<div class="card" style="text-align:center">${owlSay("<b>מאיפה להתחיל?</b> 🧭 20 שאלות קצרות, מהקל אל הקשה. בסוף ינשופי ממליץ על תחנה. אין שעון ואין ציון שמפחיד.")}
    ${r?`<p class="hint">בפעם האחרונה: ${r.score} מתוך ${r.n}.</p>`:""}
    <div class="row"><button class="btn alt" data-act="${act(()=>startPlacement())}">🧭 למבחן המיון</button></div></div>`;
}
