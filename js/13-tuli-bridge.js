/* 13-tuli-bridge.js: המשימה הנוכחית, הילוך איטי והפינה של טולי, ופתיחת מהמילה לפסקה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ==================================================================
   🐛 טולי התולעת: עוזרת כשנתקעים, ופינה משלה עם שאלות על חוקי הקריאה
   ================================================================== */
SISTERS.tuli = {name:"טולי", acc:"", bg:"#e4f5dc", face:"🐛", what:"התולעת של החוקים"};
GAMES.unshift({id:"bridge",e:"📖",name:"מהמילה לפסקה",sis:"zrima",run:"showBridge()",d:"טקסטים מכל הסוגים: סיפור, מכתב, מודעה, כתבה. קוראים בשקט, צעד אחר צעד, ועונים על שאלות."});
GAMES.push({id:"tuli",e:"🐛📜",name:"הפינה של טולי",sis:"tuli",run:"startTuliQuiz()",d:"שאלות על חוקי הקריאה: נכון או לא נכון, ובחירה מתוך ארבע. כל כמה תשובות, פרס."});
/** בועת דיבור של טולי התולעת עם הטקסט html. */
function tuliSay(html){ return `<div class="say"><div class="owl">🐛</div><div class="bubble" style="background:#eaf7e4;border-color:#bfe3b0"><b>טולי:</b> ${html}</div></div>`; }
/** העולם הגבוה ביותר שהתחילה. */
function maxWorld(){ const ls=learnedLevelsAll(); return ls.length?Math.max(...ls.map(L=>L.world)):0; }

/* ---- מה המשימה שמולך עכשיו, כדי שטולי תדע במה לעזור ---- */
let ACTIVE=null, lastSpoken="", tuliMiss=0, tuliKey="", tuliPeeked="";
{ const sp=speak; speak=function(t,r,cb){ if(t && !/\s/.test(t.trim())) lastSpoken=t.trim(); return sp(t,r,cb); }; }
/** מה המשימה שמולה עכשיו (מילה, משפט או הסבר), כדי שטולי תדע במה לעזור. */
function tuliTarget(){
  try{
    if(ACTIVE==="level" && S){ const st=S.steps[S.i];
      if(st.t==="word") return {w:st.w[0]};
      if(st.t==="listen") return {w:st.q[0]};
      if(st.t==="ladder") return {w:S.L.ladder[S.li2]};
      if(st.t==="read") return {s:st.r[0], he:st.r[1]};
      if(st.t==="para") return {s:S.L.para[S.pi][0], he:S.L.para[S.pi][1]};
      return {rule:S.L.rule, ruleShort:ruleShort(S.L)};
    }
    if(ACTIVE==="grammar" && GR && GR.qs && GR.qs[GR.i]) return {x:GR.qs[GR.i].x, rule:GR.topic&&GR.topic.rule, ruleShort:grammarShort(GR.topic)};
    if(ACTIVE==="tuli" && TQ && TQ.qs[TQ.i]) return {x:TQ.qs[TQ.i].x, say:TQ.qs[TQ.i].say};
    if(ACTIVE==="bridge" && BR) return brTarget();
    if(ACTIVE==="qz" && QZ && QZ.items[QZ.i]) return {tip:(QZ.items[QZ.i].tip||QZ.intro||"קראי שוב לאט, ונסי לפסול קודם את התשובות שבטוח לא נכונות.")+(QZ.items[QZ.i].hint?"<br>"+QZ.items[QZ.i].hint:"")};
    if(ACTIVE==="simfile" && SIM && SIM.it) return {tip:"הסתכלי על האותיות הצהובות: הן מה שמבדיל בין המילים. לא בטוחה? לחצי על 🔊 ושמעי. טעות היא רק ניסיון 🙂"};
    if(ACTIVE==="nonsense" && NWS && NWS.ws[NWS.i]) return {w:NWS.ws[NWS.i]};
    // נחשים וסולמות: המילה שמולך עכשיו (ולא המילה הקודמת שהושמעה)
    if(ACTIVE==="startSL" && SLG){
      if(SLG.phase==="snake" && SLG.st) return {w:SLG.st};
      if(SLG.phase==="read") return {w:slWord()};
      return {tip:"עכשיו הקובייה מתגלגלת או שזה התור של ינשופי. כשתופיע המילה הבאה שלך, אפשר לקרוא לי שוב, ואעזור בדיוק עם המילה הזו 🐛"};
    }
    if(ACTIVE==="startPyramid" && PY && PY.p) return {s:PY.p.l[PY.line]||PY.p.l[PY.p.l.length-1], he:PY.line>=PY.p.l.length-1?PY.p.he:""};
    if(ACTIVE==="chant" && CH) return {s:CH.c.lines[CH.mode==="echo"?CH.li:0][0], he:CH.c.lines[CH.mode==="echo"?CH.li:0][1]};
    if(ACTIVE==="cards" && FC && FC.deck[FC.i]) return {tip:"לא זוכרת? זה בסדר גמור, בשביל זה יש כרטיסיות. קראי את המשפט לאט, ונסי לנחש מההקשר. אחר כך הפכי את הכרטיס ולחצי <b>עוד לא</b>, והמילה תחזור אלייך מחר."};
    if(ACTIVE==="letters" && LG && LG.items[LG.i]){ const it=LG.items[LG.i];
      return {tip:[ "הקשיבי שוב לשם של האות 🔊. בתחנת האותיות אפשר לראות את השם של כל אות, ולחזור לכאן.",
        "רוב האותיות הקטנות דומות לגדולות שלהן. אלה שונות: <bdi class='en'>A a, B b, D d, E e, G g, Q q, R r</bdi>. שימי לב לצורה.",
        it.x, "אמרי את המילה לאט, ושימי לב רק לצליל הראשון. אחר כך חפשי את האות שעושה את הצליל הזה."][LG.k] }; }
    if(lastSpoken) return {w:lastSpoken.toLowerCase()};
  }catch(e){}
  return {};
}
/** השלב שבו נלמדת המילה w. */
function levelOfWord(w){ return LEVELS.find(L=>L.ready && (L.words||[]).some(x=>x[0]===w)); }
function autoCue(s){ // משפט בלי חלוקה: חלקים של 2-3 מילים
  if(s.includes("/")) return s.split(/\s*\/\s*/);
  const ws=s.split(" "), out=[]; let cur=[];
  ws.forEach((w,i)=>{ cur.push(w); if(cur.length>=3 || /[,.!?]$/.test(w) || (cur.length>=2 && /^(and|but|in|on|at|to|with|the|a|of)$/i.test(ws[i+1]||""))){ out.push(cur.join(" ")); cur=[]; } });
  if(cur.length) out.push(cur.join(" ")); return out;
}
/* הקראה בהילוך איטי: כל צליל לבד, החלק שנשמע מודגש, ואז המילה לאט ואז רגיל */
const SLOW_C = {b:"buh",c:"kuh",k:"kuh",ck:"kuh",d:"duh",f:"fff",ff:"fff",ph:"fff",g:"guh",h:"huh",j:"juh",l:"luh",ll:"luh",m:"mmm",n:"nnn",
  p:"puh",r:"ruh",s:"sss",ss:"sss",t:"tuh",v:"vuh",w:"wuh",wh:"wuh",x:"ks",y:"yuh",z:"zzz",zz:"zzz",qu:"kwuh",sh:"shh",ch:"chuh",tch:"chuh",
  th:"thuh",ng:"ng",nk:"nk",dge:"juh",kn:"nnn",wr:"ruh",mb:"mmm",gh:"guh"};
const SLOW_SHORT = {a:"aa",e:"eh",i:"ih",o:"ah",u:"uh"};
const SLOW_LONG = {a:"ay",e:"ee",i:"eye",o:"oh",u:"you"};
const SLOW_VT = {ee:"ee",ea:"ee",ai:"ay",ay:"ay",oa:"oh",oe:"oh",ow:"oh",ie:"eye",igh:"eye",eigh:"ay",oo:"oo",ew:"oo",ue:"oo",
  ar:"ar",or:"or",er:"er",ir:"er",ur:"er",oi:"oy",oy:"oy",ou:"ow",aw:"aw",au:"aw",all:"all",alk:"awk",air:"air",are:"air",ear:"ear",ey:"ee",
  ture:"cher",tion:"shun",sion:"zhun"};
function slowParts(w){ // לכל חלק: מה להשמיע, או null אם הוא שקט
  const cs=chunk(w), n=cs.length, mg=magicIdx(cs);
  return cs.map((c,i)=>{
    if(mg.length && i===mg[1]) return null;
    if(mg.length && i===mg[0]) return SLOW_LONG[c]||c;
    if(c==="e" && i===n-1 && n>=3 && !/[aeiouy]/.test(cs[i-1])) return null;
    if(c==="y" && i===n-1 && i>0) return cs.slice(0,i).some(x=>/[aeiou]/.test(x)) ? "ee" : "eye";
    if(/^[aeiou]$/.test(c) && i===n-1 && n<=3) return SLOW_LONG[c];
    if(c==="c" && /^[eiy]/.test(cs[i+1]||"")) return "sss";
    if(c.length===2 && c[0]===c[1] && SLOW_C[c[0]]) return SLOW_C[c[0]]; // אות כפולה = צליל אחד
    return SLOW_VT[c] || SLOW_SHORT[c] || SLOW_C[c] || c;
  });
}
let slowTok=0, phAudio=null;
/** משמיע הקלטה של צליל בודד t ומיד אחריה קורא ל-cb. */
function playPhoneme(t, cb){
  if(phAudio){ try{phAudio.pause();}catch(e){} }
  phAudio=new Audio(PH_WAV[t]); phAudio.onended=cb; phAudio.onerror=cb;
  const p=phAudio.play(); if(p&&p.catch) p.catch(cb);
}
/** הקראה צליל אחרי צליל או הברה אחרי הברה, כשכל חלק מודגש בזמן שנשמע. */
function speakSlow(w, btn){
  const tok=++slowTok, card=btn && btn.closest(".card");
  const syl=card && card.querySelector(".syls"), box=card && card.querySelector(".chunks");
  let els=[], says=[];
  if(syl){ els=[...syl.querySelectorAll(".syl")]; says=els.map(e=>e.classList.contains("sc")?"uh":e.childNodes[0].textContent); }
  else if(!IRREG[w]){ says=slowParts(w); els=box?[...box.querySelectorAll(".ch")]:[]; if(els.length!==says.length) els=[]; }
  const mark=k=>els.forEach((e,j)=>e.classList.toggle("now", k==="all" || j===k));
  const say=(t,r,cb)=>{ let done=false; const f=()=>{ if(!done){done=true; if(tok===slowTok) cb();} };
    speak(t,r,f); setTimeout(f, 2600+t.length*250); };
  // צליל בודד: הקלטה אמיתית של הצליל עצמו (בלי ״אה״ שהקול הממוחשב מוסיף). אם אין הקלטה, חוזרים לקול הרגיל
  const sound=(t,cb)=>{ if(syl || typeof PH_WAV==="undefined" || !PH_WAV[t]){ say(t,0.6,cb); return; }
    let done=false; const f=()=>{ if(!done){done=true; if(tok===slowTok) cb();} };
    try{ speechSynthesis.cancel(); playPhoneme(t,f); }catch(e){ f(); } setTimeout(f,1500); };
  const finish=()=>{ mark("all"); setTimeout(()=>{ if(tok!==slowTok) return;
      say(w,0.5,()=>setTimeout(()=>{ if(tok!==slowTok) return; say(w,0.9,()=>mark(-1)); },700)); },500); };
  const step=k=>{
    if(tok!==slowTok) return;
    while(k<says.length && !says[k]) k++;
    if(k>=says.length){ finish(); return; }
    mark(k); sound(says[k],()=>setTimeout(()=>step(k+1),450));
  };
  // צליל אחרי צליל (בלי הברות) משתמש בהקלטות, והן נטענות כאן לפי דרישה (13b-phoneme-loader.js). אם לא הגיעו, sound חוזר לקול הרגיל
  if(!says.length) finish(); else if(syl) step(0); else withPhonemeRecordings(()=>step(0));
}
/** תוכן העזרה של טולי למשימה tg: מילה (צלילים, פירוש, חוק) או משפט. */
function tuliHelpHTML(tg){
  let h="";
  if(tg.w){
    const w=tg.w.replace(/[^a-z]/gi,"").toLowerCase(), L=levelOfWord(w), he=heOf(w);
    const v=(w.match(/[aeiou]/)||[])[0];
    h+=tuliSay(`בואי נפרק את <bdi class="en">${w}</bdi> לאט, צליל אחרי צליל. מתחת לכל חלק כתוב איך הוא נשמע.`);
    const syls=L&&(L.words.find(x=>x[0]===w)||[])[2];
    if(!syls) prefetchPhonemeRecordings(); // בלי חלוקה להברות, "לאט מאוד" משתמש בהקלטות: מתחילים לטעון אותן עכשיו
    h+=syls ? sylHTML(syls) : chunksHTML(w, L?L.focus:(v||""), true);
    h+=`<div class="row"><button class="btn alt" data-act="speakSlow('${w}',this)">🐢 לאט מאוד, צליל אחרי צליל</button><button class="btn ghost" data-act="${act((p0)=>{slowTok++;speak(p0,0.9)}, w)}">🔊 רגיל</button></div>`;
    if(he) h+=`<div class="arbox" style="font-size:1.2em;text-align:center"><b>פירוש:</b> ${he}</div>`;
    if(L) h+= ruleShort(L) ? `<div class="arbox"><b>החוק שעוזר כאן:</b><br>${ruleShort(L)}</div>${moreBox(`<b>מהשלב ${bidiT(L.title)}:</b><br>${L.rule}`)}`
      : `<div class="arbox"><b>החוק שעוזר כאן</b>, מהשלב ${bidiT(L.title)}:<br>${L.rule}</div>`;
    else if(v && ANCHOR[v]) h+=`<div class="arbox">התנועה כאן היא <bdi class="en">${v}</bdi>, כמו ב-<bdi class="en">${ANCHOR[v][0]}</bdi>. <button class="tiny" data-act="speak('${ANCHOR[v][0]}',0.6)">🔊</button></div>`;
  } else if(tg.s){
    const parts=autoCue(tg.s), clean=tg.s.replace(/\s*\/\s*/g," ");
    h+=tuliSay("משפט מתערבל? קוראים <b>חלק אחד</b>, עוצרים, ואז החלק הבא. לחיצה על חלק משמיעה אותו.");
    h+=`<div class="cue">${parts.map(p=>`<span data-act="${act((p0)=>{speak(p0,0.6)}, p.replace(/`/g,""))}" style="cursor:pointer">${p}</span>`).join(" ")}</div>`;
    h+=`<div class="row"><button class="btn alt" data-act="speak(\`${clean}\`,0.55)">🐢 כל המשפט לאט</button></div>`;
    if(tg.he) h+=`<div class="arbox" style="font-size:1.15em"><b>פירוש:</b> ${tg.he}</div>`;
    if(tg.extra) h+=tg.extra;
  } else if(tg.x){
    h+=tuliSay(tg.x)+(tg.say?`<div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.6)}, tg.say.replace(/'/g,""))}">🔊 להקשיב</button></div>`:"");
    if(tg.rule) h+= tg.ruleShort ? `<div class="arbox"><b>החוק:</b> ${tg.ruleShort}</div>${moreBox(tg.rule)}` : `<div class="arbox"><b>החוק:</b> ${tg.rule}</div>`;
  } else if(tg.tip){ h+=tuliSay(tg.tip);
  } else {
    h+=tuliSay("אני כאן 🐛 אפשר להקשיב שוב 🔊, לקרוא לאט, או לדלג. אין לחץ.");
  }
  return h;
}
/** פותח את חלון העזרה של טולי למשימה הנוכחית. */
function tuliHelp(){
  closePeek();
  const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card" style="max-width:640px;text-align:right;background:#fbfff8;border-color:#bfe3b0">${tuliHelpHTML(tuliTarget())}
    <div class="row"><button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">תודה טולי, ממשיכה 💚</button></div></div>`;
  d.onclick=e=>{ if(e.target===d) d.remove(); };
  document.body.appendChild(d);
}
/** סוגר את חלון ההצצה של טולי אם פתוח. */
function closePeek(){ const p=document.querySelector(".tulipeek"); if(p) p.remove(); }
/** פותח חלון קצר "ינשופי נתקע?" שמציע לקרוא לטולי, ונסגר מעצמו אחרי 14 שניות. */
function tuliPeek(){
  closePeek();
  const p=document.createElement("div"); p.className="tulipeek";
  p.innerHTML=`<div style="display:flex;gap:10px;align-items:center"><span style="font-size:2.4em">🦉</span><div><b>ינשופי נתקע?</b><br>בואי נקרא לטולי התולעת שתעזור 🐛</div></div>
    <div class="row" style="margin-top:10px"><button class="btn alt" data-act="tuliHelp()">🐛 לקרוא לטולי</button><button class="btn ghost" data-act="closePeek()">לא צריך</button></div>`;
  document.body.appendChild(p);
  setTimeout(()=>{ if(p.isConnected) p.remove(); }, 14000);
}
// כל טעות: אם זו הטעות השנייה באותה משימה, טולי מציעה עזרה (פעם אחת לכל משימה)
{ const b0=bad; bad=function(){ b0();
    if(!ACTIVE || ACTIVE==="tuli") return;
    const k=JSON.stringify(tuliTarget());
    if(k===tuliKey) tuliMiss++; else { tuliKey=k; tuliMiss=1; }
    if(tuliMiss>=2 && tuliPeeked!==k){ tuliPeeked=k; setTimeout(tuliPeek,600); }
  }; }

/* ---- 🐛📜 הפינה של טולי ---- */
/** מאגר שאלות טולי: שאלות החוקים הישנות ושאלות הפינה החדשות, עם העולם של כל שאלה. */
function tuliPool(){
  const extra=(window.TULI_QS||[]);
  const old=RULE_QS.map(q=>Object.assign({w:/קסומה|cape|kite|hope|cube|gym|city|happy|my<|y בסוף/.test(q.q+q.x)?3:/know|phone|ph/.test(q.q)?8:/read|said|rid/.test(q.q)?4:1},q));
  return old.concat(extra);
}
let TQ=null;
/** כרטיס הפינה של טולי במפה. */
function tuliCard(){
  return `<div class="card" style="background:#f3fbef;border-color:#bfe3b0">${tuliSay("שלום! אני <b>טולי התולעת</b> 🐛 אני גרה בין הספרים של ינשופי ויודעת את כל חוקי הקריאה. בפינה שלי יש שאלות קצרות: נכון או לא נכון, ובחירה מתוך ארבע. ובכל תרגיל, אם נתקעים, אפשר ללחוץ עליי למטה בצד 🐛")}
    <div class="row"><button class="btn alt" data-act="startTuliQuiz()">🐛📜 לפינה של טולי</button></div></div>`;
}
/** מתחיל חידון טולי: 8 שאלות על חוקי הקריאה לפי מה שלמדה. */
function startTuliQuiz(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const mw=maxWorld(), pool=tuliPool().filter(q=>(q.w||0)<=mw+1);
  TQ={qs:freshPick("tuli",pool,8,q=>q.q),i:0,good:0,run:0,tried:false};
  drawTuli();
}
/** מצייר את השאלה הנוכחית בחידון טולי, ובסופו את הסיכום. */
function drawTuli(){
  if(TQ.i>=TQ.qs.length){ gameEnd("tuli","startTuliQuiz()",TQ.good,TQ.qs.length,`<p>${tuliSay("כל שאלה כזאת מחזקת את החוקים בראש, וכשהם בראש, הקריאה נעשית קלה יותר.")}</p>`); return; }
  const q=TQ.qs[TQ.i]; TQ.tried=false;
  let opts, kind;
  if(q.tf){ kind="נכון או לא נכון?"; opts=[[0,"✔ נכון"],[1,"✘ לא נכון"]]; }
  else { kind=q.o.length>=4?"בחירה מתוך ארבע":"בחירה"; opts=shuffle(q.o.map((o,i)=>[i,o])); }
  const enOpt = o=>/^[A-Za-z0-9 ,.'-]+$/.test(o);
  $app.innerHTML=gameTop("tuli","הפינה של טולי",TQ.i,TQ.qs.length)+`<div class="card">
    <span class="qtype">${kind}</span>
    ${tuliSay(q.q.includes("<")?q.q:bidiT(q.q))}
    ${q.say?`<div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.6)}, q.say.replace(/'/g,""))}">🔊 להקשיב</button></div>`:""}
    <div class="row">${opts.map(([i,o])=>`<button class="opt ${q.tf?"tf":""} ${enOpt(o)?"en":""}" data-act="tuliPick(this,${i})">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  window.scrollTo(0,0);
}
/** תשובה בחידון טולי: אם i נכונה מסמן ונותן פרס, ובשגויה מסביר. */
function tuliPick(b,i){
  const q=TQ.qs[TQ.i];
  if(i===q.a){
    b.classList.add("right");
    if(!TQ.tried){ TQ.good++; TQ.run++; earn(1);
      if(TQ.run%4===0){ save.wallet=(save.wallet||0)+2; persist(); setTimeout(()=>toast("🍃 טולי הביאה עלה של בונוס: +2 🌰"),400); } }
    setMsg(praise()+"<br><span style='font-weight:normal'>"+q.x+"</span>","good");
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{TQ.i++;drawTuli()})}">הבא ←</button>`;
  } else {
    b.classList.add("wrong"); b.disabled=true; TQ.tried=true; TQ.run=0; bad();
    setMsg("לא בדיוק. טולי מסבירה:<br><span style='font-weight:normal'>"+q.x+"</span><br>נסי שוב 🙂","soft");
  }
}

/* ==================================================================
   📖 מהמילה לפסקה: חימום מילים → צירופים → משפט שגדל → שורה אחת בכל פעם → פסקה שלמה → שאלות
   ================================================================== */
const BR_STEPS=["חימום מילים","צירופים","משפט שגדל","משפט אחרי משפט","כל הפסקה","שאלות"];
let BR=null;
/** הגדרות הקריאה האישיות (גובה שורה, רווחים, חלון ומקטעים), עם ברירת מחדל. */
function rs(){ save.rs=save.rs||{lh:2.1,ws:.3,ls:.03,win:"dim",cue:true}; return save.rs; }
/** מחיל את הגדרות הקריאה על העיצוב של הדף. */
function applyRS(){ const r=rs(), d=document.documentElement.style; d.setProperty("--lh",r.lh); d.setProperty("--ws",r.ws+"em"); d.setProperty("--ls",r.ls+"em"); }
applyRS();
const txPlain = s=>s.replace(/\s*\/\s*/g," ").replace(/\s+/g," ").trim();
const txWords = s=>txPlain(s).split(" ");
const cleanW = w=>w.toLowerCase().replace(/[^a-z']/g,"").replace(/^'+|'+$/g,"");
/** נתוני הקריאה השמורים של טקסט id, או ריק אם עוד לא נקרא. */
function txDone(id){ return (save.tx||{})[id]; }
/** כרטיס "מהמילה לפסקה" במפה, עם מספר הטקסטים שעוד לא נקראו. */
function bridgeCard(){
  const T=window.TEXTS||[], mw=maxWorld(), fit=T.filter(t=>t.w<=mw), nd=fit.filter(t=>!txDone(t.id)).length;
  return `<div class="card" style="background:linear-gradient(135deg,#e3f6e9,#fff8e8);border-color:#b5e0c4">${sisSay("zrima",`<b>📖 מהמילה לפסקה</b> · ${T.length} טקסטים מסוגים שונים: סיפורים, מכתבים, מודעות, כתבות, שירים. קוראים בשקט, צעד אחר צעד: קודם המילים, אחר כך חלקים קטנים, ורק בסוף כל הפסקה. ${nd?`<b>${nd} טקסטים מתאימים לך עכשיו.</b>`:""}`)}
    <div class="row"><button class="btn alt" data-act="showBridge()">📖 לטקסטים</button><button class="btn ghost" data-act="showRS()">⚙️ איך נוח לי לקרוא</button></div></div>`;
}
/** אריח של טקסט ברשימה: סוג, כותרת וסימון אם כבר נקרא. */
function txTile(t,mode){
  const ty=(window.TEXT_TYPES||{})[t.type]||["📄",""], d=txDone(t.id), m=mode==="steps"?"steps":"full";
  return `<button class="txt ${d?"done":""}" data-act="startText('${t.id}','${m}')"><span>${ty[0]} <b>${ty[1]}</b> · ${t.s.length} משפטים ${d?"· ✓ נקרא":""}</span>
    <bdi class="en">${t.t}</bdi><span>${t.he}</span></button>`;
}
// שני מסכים עם אותה רשימה: "טקסטים" (טקסט מלא ואז שאלות) ו"מהמילה לפסקה" (שש מדרגות, במשחקים)
function textsList(mode){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const full=mode!=="steps", me=full?"showTexts()":"showBridge()", tile=t=>txTile(t,full?"full":"steps");
  const T=window.TEXTS||[], mw=maxWorld();
  const fit=T.filter(t=>t.w<=mw), next=fit.filter(t=>!txDone(t.id));
  let h=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">${full?"טקסטים":"מהמילה לפסקה"}</span><button class="small" data-act="showRS('${me}')">⚙️ הגדרות קריאה</button></div>
    <div class="card">${sisSay("zrima",full
      ?"כאן קוראים טקסטים אמיתיים: <b>קודם הטקסט כולו, ואחריו שאלות.</b> אפשר להקשיב, להקליט את עצמך, ולשאול את טולי על מילה או משפט."
      :"כאן קוראים טקסטים אמיתיים, <b>בשש מדרגות</b>: חימום מילים, צירופים קטנים, משפט שגדל, משפט אחרי משפט כשרק השורה שלך גלויה, כל הפסקה, ושאלות על הטקסט. אפשר לדלג על מדרגה כשמרגישים בטוחים.")}
      ${full?`<div class="row"><button class="btn ghost" data-act="showBridge()">👣 לקרוא צעד אחר צעד (מהמילה לפסקה)</button></div>`:""}</div>`;
  if(next.length) h+=`<h3>✨ מתאים לך עכשיו</h3><div class="txlist">${next.slice(0,6).map(tile).join("")}</div>`;
  for(const wi of [0,0.5,1,2,3,4,5,6,7,8,9,10,11,12,13]){
    const list=T.filter(t=>t.w===wi); if(!list.length) continue;
    const ch=CHAPTERS.find(c=>c.w===wi), wn=ch?`${ch.e} ${ch.t}`:(WORLDS[wi]||"");
    h+=`<div class="wbar" style="background:${WORLD_COLORS[wi]||"#f1ecff"}">${wn}${wi>mw?" · מתקדם יותר":""}</div><div class="txlist">${list.map(tile).join("")}</div>`;
  }
  h+=`<div class="row"><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div>`;
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** מציג את רשימת הטקסטים של "מהמילה לפסקה" (שש מדרגות). */
function showBridge(){ textsList("steps"); }
/** מציג את רשימת הטקסטים לקריאה מלאה. */
function showTexts(){ textsList("full"); }
