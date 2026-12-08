/* 18y-intonation.js: "אינטונציה וקצב" (שלב 7.4 בתוכנית עבודה 2). שישה מיני-שיעורים: שאלה עולה, שאלה עם what יורדת, משפט יורד, רשימה, פסיק, והמילה החשובה.
   הנתונים: js/data/intonation-lessons.js (window.INTONATION). בכל שיעור בוחרים משפט, שומעים אותו (רגיל או לאט), מקליטים את עצמך ומשווים (recBtn).
   אין ציון ואין שעון: תרגול רגוע. כניסה: אריח בגן המשחקים. נטען אחרי 18x-homophones.js. */
let INT = {i:0, cur:""};
/** מסך הכניסה: אריח לכל שיעור. */
function showIntonation(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const seen=save.inton||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">אינטונציה וקצב</span><span></span></div>
    <div class="card">${owlSay("אנגלית היא גם מוזיקה 🎵 הקול עולה, יורד ועוצר. כאן מתרגלים: שומעים, אומרים בקול, מקליטים ומשווים. אין ציון.")}
    <div class="tiles" style="margin-top:14px">${INTONATION.map((L,i)=>`<button class="tile" style="background:#e6f3ff" data-act="intonLesson(${i})"><span class="e">${L.e}</span><b>${L.t}</b><span class="hint">${seen[L.id]?"✓ תרגלת":"עוד לא תרגלת"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** שיעור i: ההסבר, והמשפטים. לחיצה על משפט בוחרת אותו ומשמיעה. */
function intonLesson(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const L=INTONATION[i]; INT={i,cur:L.s[0][0]}; BACK=`intonLesson(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showIntonation()">→ לכל השיעורים</button><span class="hint">${L.e} ${L.t}</span><span></span></div>
    <div class="card"><div class="say"><div class="owl">🦉</div><div class="bubble">${L.x}</div></div>
    <div id="intlist">${L.s.map((s,k)=>`<button class="opt en" id="int${k}" style="display:block;width:100%;text-align:center;margin:6px 0;font-size:1.15em" data-act="intonPick(${k})"><bdi>${s[1]}</bdi></button>`).join("")}</div>
    <div class="row"><button class="btn" data-act="${act(()=>speak(INT.cur,0.85))}">🔊 להקשיב</button><button class="btn alt" data-act="${act(()=>speak(INT.cur,0.6))}">🐢 לאט</button>${recBtn(()=>INT.cur)}</div>
    <div class="msg" id="msg">בוחרים משפט, מקשיבים, ואז מקליטים ומשווים 🎧</div></div>`;
  intonMark(0); window.scrollTo(0,0);
}
/** מסמן את משפט k כנבחר. */
function intonMark(k){ document.querySelectorAll("#intlist .opt").forEach((b,j)=>b.classList.toggle("right",j===k)); }
/** בוחר משפט k, משמיע אותו, ורושם שהשיעור תורגל. */
function intonPick(k){
  const L=INTONATION[INT.i]; INT.cur=L.s[k][0]; intonMark(k); speak(INT.cur,0.85);
  save.inton=save.inton||{}; if(!save.inton[L.id]){ save.inton[L.id]=1; persist(); }
}
