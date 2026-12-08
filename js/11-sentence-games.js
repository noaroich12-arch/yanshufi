/* 11-sentence-games.js: משפטים חכמים, נחשים וסולמות ואלבום המדבקות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- ✏️ משפטים חכמים (דקדוק) ---- */
const GRAMMAR=[
 {s:"___ cat",o:["a","an"],a:0,p:"🐱",x:"לפני מילה שמתחילה ב<b>עיצור</b> אומרים <b>a</b>: a cat, a dog."},
 {s:"___ egg",o:["a","an"],a:1,p:"🥚",x:"לפני מילה שמתחילה ב<b>צליל תנועה</b> (a, e, i, o, u) אומרים <b>an</b>: an egg, an ant. ככה קל יותר להגיד."},
 {s:"___ ant",o:["a","an"],a:1,p:"🐜",x:"ant מתחילה בתנועה, לכן <b>an</b> ant."},
 {s:"___ dog",o:["a","an"],a:0,p:"🐶",x:"dog מתחילה בעיצור, לכן <b>a</b> dog."},
 {s:"___ umbrella",o:["a","an"],a:1,p:"☂️",x:"umbrella מתחילה בתנועה, לכן <b>an</b> umbrella."},
 {s:"The cat ___ big.",o:["is","are"],a:0,p:"🐱",x:"חתול <b>אחד</b>, לכן <b>is</b>."},
 {s:"The cats ___ big.",o:["is","are"],a:1,p:"🐱🐱",x:"<b>הרבה</b> חתולים, לכן <b>are</b>."},
 {s:"I ___ happy.",o:["am","is","are"],a:0,p:"😊",x:"עם <b>I</b> (אני) תמיד <b>am</b>: I am."},
 {s:"You ___ my friend.",o:["am","is","are"],a:2,p:"🤝",x:"עם <b>you</b> (את, אתה, אתם) תמיד <b>are</b>."},
 {s:"She ___ a hat.",o:["has","have"],a:0,p:"🎩",x:"עם he, she, it אומרים <b>has</b>."},
 {s:"I ___ a dog.",o:["has","have"],a:1,p:"🐶",x:"עם I, you, we, they אומרים <b>have</b>."},
 {s:"one cat, two ___",o:["cat","cats"],a:1,p:"🐱🐱",x:"יותר מאחד: מוסיפים <b>s</b>."},
 {s:"one box, two ___",o:["boxs","boxes"],a:1,p:"📦📦",x:"אחרי x, s, sh, ch מוסיפים <b>es</b>: boxes, dishes."},
 {s:"one dish, two ___",o:["dishs","dishes"],a:1,p:"🍽️🍽️",x:"dish נגמרת ב-sh, לכן <b>es</b>: dishes."},
 {s:"one man, two ___",o:["mans","men"],a:1,p:"👨👨",x:"יוצאת דופן! man ← <b>men</b>. את זה זוכרים בעל פה."},
 {s:"Yesterday I ___ to the shop.",o:["walk","walked"],a:1,p:"🏪",x:"yesterday = אתמול, כלומר עבר. בעבר מוסיפים <b>ed</b>: walked."},
 {s:"Every day I ___ .",o:["jump","jumped"],a:0,p:"🦘",x:"every day = כל יום, כלומר הווה. אז בלי ed: jump."},
 {s:"Dan is a man. ___ is tall.",o:["He","She"],a:0,p:"👨",x:"על גבר אומרים <b>he</b>."},
 {s:"Kim is a girl. ___ has a pen.",o:["He","She"],a:1,p:"👧",x:"על אישה או ילדה אומרים <b>she</b>."},
 {s:"This is ___ bag.",o:["I","my"],a:1,p:"👜",x:"<b>my</b> = שלי. I = אני."},
 {s:"He ___ fast.",o:["run","runs"],a:1,p:"🏃",x:"עם he, she, it בהווה מוסיפים <b>s</b> לפועל: he runs, she sits."},
 {s:"Can you ___ ?",o:["swim","swims"],a:0,p:"🏊",x:"אחרי <b>can</b> הפועל נשאר בלי שום תוספת: can swim."},
 {s:"The cat is ___ .",o:["sit","sitting"],a:1,p:"🐱",x:"<b>is + ing</b> = עכשיו, ממש ברגע זה. ושימי לב: sit ← sitting, האות t מוכפלת."},
 {s:"It is ___ hot day.",o:["a","an"],a:0,p:"☀️",x:"hot מתחילה בעיצור h, לכן <b>a</b>."},
 {s:"The dogs ___ wet.",o:["is","are"],a:1,p:"🐶🐶",x:"dogs = הרבה כלבים, לכן <b>are</b>."}
];
let GR=null;
const GTOPICS = ()=> window.GRAMMAR_TOPICS || [];
// שם בעברית + דוגמאות באנגלית בשורה נפרדת (כך העברית והאנגלית לא מתערבבות)
const GNAME = {art:["אחד, או ה- הידיעה","a · an · the","🍎"],be:["להיות","am · is · are","🙂"],have:["יש לי","has · have","🎒"],plural:["רבים","cats · boxes · men","👯"],
 pres:["הווה","I run · he runs","🔁"],neg:["שלילה","not · don't · can't","🚫"],ques:["שאלות","Do · Is · What · Where","❓"],past:["עבר","walked · went · ate","⏪"],
 ing:["קורה עכשיו","I am reading","▶️"],pron:["מילות גוף","he · she · it · they","🙋"],poss:["של מי?","my · your · his · her","🏷️"],prep:["איפה ומתי?","in · on · under · at","📍"],
 this:["זה וההוא","this · that · these · those","👉"],comp:["השוואה","big · bigger · biggest","📏"],there:["יש, קצת, בכלל","there is · some · any","🗺️"],can:["יכול, חייב, עתיד","can · must · will","💪"]};
const gName = t => (GNAME[t.id]||[t.name])[0];
const gEn = t => `<bdi class="en" style="font-weight:bold">${(GNAME[t.id]||[,""])[1]}</bdi>`;
const gIcon = t => (GNAME[t.id]||[,,t.e])[2];
/** פותח את בחירת נושאי הדקדוק (משפטים חכמים). */
function startGrammar(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const T=GTOPICS(), done=save.gramDone||{};
  $app.innerHTML=gameTop("dikduka","משפטים חכמים")+`<div class="card">${sisSay("dikduka","במה נתאמן היום? 🎓 בכל נושא יש <b>חוק אחד</b> שאני מסבירה, ואחריו משפטים שמתרגלים אותו לעומק. אפשר גם לערבב מכל הנושאים.")}
    <div class="tiles" style="margin-top:14px">${T.map((t,i)=>`<button class="tile" style="background:#efe6ff" data-act="startGrTopic(${i})"><span class="e">${gIcon(t)}</span><b>${gName(t)}</b>${gEn(t)}<span class="hint">${t.qs.length} משפטים${done[t.id]?` · ✓ ${done[t.id]} נכונות`:""}</span></button>`).join("")}
      <button class="tile" style="background:#fff6cc" data-act="startGrTopic(-1)"><span class="e">🎲</span><b>ערבוב מכל הנושאים</b><span class="hint">8 משפטים מכל מקום</span></button>
      <button class="tile" style="background:#e3f6e8" data-act="startTypeGrammar()"><span class="e">⌨️</span><b>להקליד בעצמי</b><span class="hint">בלי אפשרויות, כותבים את המילה</span></button></div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל תרגול בנושא דקדוק i (או תערובת כשאין נושא). */
function startGrTopic(i){
  const T=GTOPICS();
  if(i<0||!T[i]){
    const all=T.flatMap(t=>t.qs).concat(GRAMMAR.filter(g=>!T.some(t=>t.qs.some(q=>q.s===g.s))));
    GR={ti:-1,topic:null,qs:freshPick("grammar_mix",all,8,q=>q.s+"|"+q.x),i:0,good:0,tried:false,showRule:false};
  } else {
    const t=T[i], n=Math.min(8,Math.floor(t.qs.length/2)); // חצי מהנושא בכל סיבוב, כדי שסיבוב צמוד לא יחזור על אותם משפטים
    GR={ti:i,topic:t,qs:freshPick("gr_"+t.id,t.qs,n,q=>q.s+"|"+q.x),i:0,good:0,tried:false,showRule:true};
  }
  drawGrammar();
}
/** כרטיס ההסבר של חוק הדקדוק של הנושא הנוכחי. */
function grRuleCard(){ const t=GR.topic, short=grammarShort(t); return `<div class="card" style="background:#f6f1ff">${sisSay("dikduka",`<b>${gIcon(t)} ${gName(t)}</b> &nbsp;${gEn(t)}<br>${short||t.rule}`)}${short?moreBox(t.rule):""}${typeof gMistakesHTML==="function"?gMistakesHTML(t):""}<div class="row"><button class="btn" data-act="${act(()=>{GR.showRule=false;drawGrammar()})}">הבנתי, לתרגול ←</button></div></div>`; }
/** מצייר את השאלה הנוכחית בדקדוק, או את ההסבר, או את הסיכום. */
function drawGrammar(){
  if(GR.showRule){ $app.innerHTML=gameTop("dikduka","משפטים חכמים")+grRuleCard(); window.scrollTo(0,0); return; }
  if(GR.i>=GR.qs.length){
    if(GR.topic){ save.gramDone=save.gramDone||{}; save.gramDone[GR.topic.id]=(save.gramDone[GR.topic.id]||0)+GR.good; persist(); }
    gameEnd("dikduka",`startGrTopic(${GR.ti})`,GR.good,GR.qs.length,`<div class="row"><button class="btn ghost" data-act="startGrammar()">📚 לבחור נושא אחר</button></div>`); return; }
  const q=GR.qs[GR.i]; GR.tried=false;
  $app.innerHTML=gameTop("dikduka",GR.topic?"דקדוק: "+gName(GR.topic):"משפטים חכמים: ערבוב",GR.i,GR.qs.length)+`<div class="card">${sisSay("dikduka","איזו מילה משלימה את המשפט? אחרי הבחירה אגיד את כל המשפט בקול, ואסביר את החוק 🎓"+(GR.topic?` <button class="tiny" data-act="${act(()=>{GR.showRule=true;drawGrammar()})}">📜 להזכיר את החוק</button>`:""))}
    <div class="pic" style="font-size:3.5em">${q.p}</div>
    <div class="text en" style="text-align:center" id="gs">${grEn(q.s).replace("___",'<span class="blank">&nbsp;&nbsp;&nbsp;</span>')}</div>
    ${grHe(q.s)?`<div class="hint" style="font-size:1.1em">רמז: ${grHe(q.s)}</div>`:""}
    <div class="row">${q.o.map((o,i)=>`<button class="opt en" data-act="grPick(this,${i})">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
// רמז בעברית בסוגריים יוצא מהמשפט האנגלי (כדי שלא יתבלגן ושההקראה תהיה נקייה)
const grEn = s => s.replace(/\s*\([^)]*[֐-׿][^)]*\)/g,"");
const grHe = s => { const m=s.match(/\(([^)]*[֐-׿][^)]*)\)/); return m?m[1]:""; };
/** תשובה בדקדוק: משלים את המשפט באפשרות i ובודק אם נכונה. */
function grPick(b,i){
  const q=GR.qs[GR.i], full=grEn(q.s).replace("___",q.o[i]).replace(" .",".").replace(" ?","?").replace(" !","!");
  document.getElementById("gs").innerHTML=grEn(q.s).replace("___",`<span class="blank">${q.o[i]}</span>`);
  if(i===q.a){ b.classList.add("right"); if(!GR.tried){GR.good++; earn(1);} speak(full,0.75);
    setMsg(praise()+"<br><span style='font-weight:normal'>"+q.x+"</span>"+grMore(),"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{GR.i++;drawGrammar()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); GR.tried=true; setMsg("לא בדיוק. רמז:<br><span style='font-weight:normal'>"+q.x+"</span>"+grMore(),"soft"); }
}
/** כפתור "עוד הסבר" אחרי משוב בדקדוק: פותח את כל החוק של הנושא (המשוב עצמו נשאר משפט אחד). בערבוב נושאים אין כפתור. */
function grMore(){ return GR.topic&&typeof moreBox==="function" ? moreBox(grammarShort(GR.topic)?grammarShort(GR.topic)+"<br>"+GR.topic.rule:GR.topic.rule) : ""; }

/* ---- 🐍🎲 נחשים וסולמות ---- */
const SL_LAD={3:11,7:15,12:20,18:26};
const SL_SNK={16:8,24:15,28:19};
let SLG=null;
function startSL(){
  // מאגר גדול: מילים מהשלבים שהתחילה, מילים עם תמונה, ומילים קצרות מהזוגות הדומים (בתנועות שכבר למדה)
  const kv=knownVowels(), set=new Set([...learnedWords()].filter(w=>w.length>=2).concat(picWords()));
  if(!(SCOPE_W>0)) PAIRS.forEach(g=>g.forEach(w=>{ if(isCVC(w) && kv.includes(vowelOf(w))) set.add(w); }));
  const all=[...set];
  const pool=freshPick("snakes", all, Math.min(16, all.length));
  SLG={me:1,owl:1,pool,k:0,phase:"read",msg:"",read:0}; drawSL();
}
/** המילה הנוכחית לקריאה במשחק נחשים וסולמות. */
function slWord(){ const w=SLG.pool[SLG.k%SLG.pool.length]; return w; }
/** משבצת n בלוח נחשים וסולמות: סולם, נחש, סיום, ומי עומד עליה. */
function slCell(n){
  const r=Math.floor((n-1)/6), c=r%2===0?(n-1)%6:5-(n-1)%6;
  const cls=SL_LAD[n]?"lad":SL_SNK[n]?"snk":n===30?"goal":"";
  const mk=SL_LAD[n]?`⬆️ ${SL_LAD[n]}`:SL_SNK[n]?`🐍 ${SL_SNK[n]}`:n===30?"🏁":"";
  const tok=(SLG.me===n?"⭐":"")+(SLG.owl===n?"🦉":"");
  return `<div class="cell ${cls}" style="grid-row:${5-r};grid-column:${c+1}">${n}<span class="mk">${mk}</span><span class="tok">${tok}</span></div>`;
}
/** מצייר את מסך נחשים וסולמות לפי השלב (קריאה, זריקה, תור ינשופי, סיום). */
function drawSL(){
  let panel="";
  const w=slWord();
  if(SLG.phase==="read") panel=`<div class="hint">התור שלך ⭐ קראי את המילה בקול, ואז זרקי את הקובייה.</div>
      ${chunksHTML(w, vowelOf(w), true)}
      <div class="row"><button class="btn alt" data-act="speak('${w}',0.6)">🔊 בדיקה</button>${micBtn(`slMic()`,"אני אומרת")}<button class="btn" data-act="slRoll()">🎲 קראתי, לזרוק!</button></div>`;
  else if(SLG.phase==="snake"){
    const g=(PAIRS.filter(okGroup).find(g=>g.includes(SLG.st))||[SLG.st]);
    const opts=shuffle(g.length>1?g:[SLG.st,...shuffle([...learnedWords()].filter(x=>x!==SLG.st)).slice(0,2)]);
    panel=`<div class="say"><div class="owl">🐍</div><div class="bubble"><b>נחש!</b> אבל הוא ישנוני... אם תבחרי נכון את המילה שתשמעי, הוא יירדם ולא תחליקי 😴</div></div>
      <div class="row"><button class="btn alt" data-act="speak('${SLG.st}',0.5)">🔊 שוב</button></div>
      <div class="row">${opts.map(o=>`<button class="opt en" data-act="slSnake('${o}')">${hlWord(o,"[aeiou]")}</button>`).join("")}</div>`;
    setTimeout(()=>speak(SLG.st,0.5),400);
  }
  else if(SLG.phase==="owl") panel=`<div class="hint">🦉 התור של ינשופי...</div>`;
  else if(SLG.phase==="end") panel=`<div style="font-size:3em">${SLG.me>=30?"🏆⭐":"🦉🏁"}</div><h2>${SLG.me>=30?"ניצחת! הגעת ראשונה":"ינשופי הגיע ראשון הפעם"}</h2><p>קראת במשחק ${SLG.read} מילים 💪</p>
      <div class="row"><button class="btn" data-act="gameEnd('yanshufi','startSL()',0,0)">לפרס 🎁</button></div>`;
  $app.innerHTML=gameTop("yanshufi","נחשים וסולמות")+`<div class="card">
    <div class="hint">⭐ זו את &nbsp;·&nbsp; 🦉 זה ינשופי &nbsp;·&nbsp; ⬆️ סולם מעלה &nbsp;·&nbsp; 🐍 נחש מוריד</div>
    <div class="board">${Array.from({length:30},(_,i)=>slCell(i+1)).join("")}</div>
    <div style="text-align:center;margin-top:10px"><span class="die" id="die">🎲</span></div>
    <div class="msg" id="msg">${SLG.msg}</div>
    <div style="text-align:center">${panel}</div></div>`;
}
/** בודק במיקרופון את המילה הנוכחית ב"נחשים וסולמות". */
function slMic(){ const w=slWord(); setMsg("מקשיב... 👂"); listenMic(alts=>{
  if(!alts){ setMsg("לא שמעתי. אפשר לנסות שוב, או פשוט לזרוק 🎲","soft"); return; }
  if(heardSet(alts).has(w)){ setMsg(praise()+" ועכשיו לזרוק 🎲","good"); earn(1); } else setMsg(`שמעתי "<span class="en">${alts[0]}</span>". הקשיבי 🔊, ואפשר לזרוק בכל מקרה.`,"soft"); }); }
/** מגלגל קובייה עם אנימציה וקורא ל-cb עם התוצאה. */
function rollDie(cb){
  const d=document.getElementById("die"); let n=0;
  const t=setInterval(()=>{ const v=1+Math.floor(Math.random()*6); if(d) d.textContent=["⚀","⚁","⚂","⚃","⚄","⚅"][v-1]; tone([[300+v*60,0,.04]]);
    if(++n>=8){ clearInterval(t); const r=1+Math.floor(Math.random()*6); if(d) d.textContent=["⚀","⚁","⚂","⚃","⚄","⚅"][r-1]; setTimeout(()=>cb(r),350); } },90);
}
/** מזיז שחקן (who) צעד אחרי צעד, וקורא ל-cb בסיום. */
function slMove(who, steps, cb){
  let left=steps;
  const t=setInterval(()=>{ SLG[who]=Math.min(30,SLG[who]+1); left--; drawSLBoard(); tone([[500,0,.03]]);
    if(left<=0||SLG[who]>=30){ clearInterval(t); setTimeout(cb,300); } },260);
}
/** מצייר מחדש את 30 משבצות הלוח. */
function drawSLBoard(){ const b=document.querySelector(".board"); if(b) b.innerHTML=Array.from({length:30},(_,i)=>slCell(i+1)).join(""); }
/** זריקת הקובייה של המשתמשת והזזה בלוח. */
function slRoll(){
  SLG.read++; SLG.k++; SLG.phase="rolling"; drawSL();
  rollDie(r=>{ SLG.msg=`זרקת ${r}`; slMove("me",r,()=>slLand("me")); });
}
/** מה קורה כשהשחקן who נוחת על משבצת: סולם, נחש, סיום או כלום. */
function slLand(who){
  const n=SLG[who];
  if(n>=30){ SLG.phase="end"; SLG.msg=""; drawSL(); if(who==="me"){ confetti(); tone(SFX.gift); } return; }
  if(SL_LAD[n]){ SLG.msg=(who==="me"?"סולם! 🎉 מטפסת ל-":"ינשופי עלה בסולם ל-")+SL_LAD[n]; SLG[who]=SL_LAD[n]; if(who==="me") tone(SFX.ok);
    drawSL(); setTimeout(()=>who==="me"?slOwlTurn():slMyTurn(),900); return; }
  if(SL_SNK[n]){
    if(who==="me"){ SLG.st=slWord(); SLG.k++; SLG.phase="snake"; SLG.msg=""; drawSL(); return; }
    SLG.msg=`ינשופי החליק בנחש ל-${SL_SNK[n]} 😅`; SLG.owl=SL_SNK[n]; drawSL(); setTimeout(slMyTurn,900); return;
  }
  who==="me"?slOwlTurn():slMyTurn();
}
/** הכרעה בנחש: אם o היא המילה הנכונה הנחש נרדם, אחרת מחליקים אחורה. */
function slSnake(o){
  if(o===SLG.st){ earn(1); SLG.msg="😴 הנחש נרדם! נשארת במקום. "+praise(); }
  else { bad(); SLG.msg=`המילה הייתה <bdi>${SLG.st}</bdi>. החלקת ל-${SL_SNK[SLG.me]}, לא נורא 🙂`; SLG.me=SL_SNK[SLG.me]; speak(SLG.st,0.55); }
  SLG.phase="owl"; drawSL(); setTimeout(slOwlTurn,1100);
}
/** תור ינשופי: זורק ומתקדם בלוח. */
function slOwlTurn(){ SLG.phase="owl"; drawSL(); setTimeout(()=>rollDie(r=>{ SLG.msg=`ינשופי זרק ${r}`; slMove("owl",r,()=>slLand("owl")); }),600); }
/** תור המשתמשת: קודם קוראת מילה ואז זורקת. */
function slMyTurn(){ SLG.phase="read"; drawSL(); }

/* ---- 📔 אלבום מדבקות ---- */
const STICKERS=["🦊","🐼","🐨","🐯","🦁","🐸","🐙","🦄","🐝","🦋","🐢","🐬","🐳","🦒","🦓","🐘","🦔","🐿️","🦜","🐞",
 "🌈","🌻","🌸","🍉","🍩","🍦","🧁","🎈","🎨","🎸","🚀","⛵","🏰","🌙","⭐","🍄","🌵","🎪","🧸","🍭","🥨","🍓","🌷","🐧","🦉","🎠","🪁","🍀"].filter(e=>e!=="🪁");
/** נותן מדבקה חדשה לאלבום, ואם האלבום מלא מוסיף 3 לארנק. */
function giveSticker(quiet){
  save.stickers=save.stickers||[];
  const left=STICKERS.filter(s=>!save.stickers.includes(s));
  if(!left.length){ save.wallet=(save.wallet||0)+3; persist(); return null; }
  const s=left[Math.floor(Math.random()*left.length)]; save.stickers.push(s); persist();
  if(!quiet) toast(`מדבקה חדשה! ${s}`);
  return s;
}
/** מציג את אלבום המדבקות. */
function showAlbum(){
  const have=new Set(save.stickers||[]);
  $app.innerHTML=`<div class="card">${owlSay(`<b>📔 אלבום המדבקות שלי</b>: ${have.size} מתוך ${STICKERS.length}. על כל משחק ועל כל טקסט שמסיימים מקבלים מדבקה חדשה.`)}
    <div class="album" style="margin-top:14px">${STICKERS.map(s=>`<div class="stk ${have.has(s)?"":"no"}">${have.has(s)?s:"❔"}</div>`).join("")}</div>
    <div class="row"><button class="btn alt" data-act="showGames()">🎪 לגן המשחקים</button><button class="btn" data-act="goMap()">🗺️ מפה</button></div></div>`;
  window.scrollTo(0,0);
}
