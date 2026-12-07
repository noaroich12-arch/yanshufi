/* 14-reading-text.js: הגדרות קריאה וטקסטים.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- הגדרות קריאה ---- */
/** חלון הגדרות הקריאה: גובה שורה, רווחים, חלון וקווי מקטעים. */
function showRS(back){
  const r=rs(); BR_back=back||BR_back||"showBridge()";
  const row=(label,key,vals)=>`<div class="rsrow"><b>${label}</b>${vals.map(([v,t])=>`<button class="rsopt ${r[key]===v?"on":""}" data-act="${act(()=>{rs()[key]=v;persist();applyRS();showRS()})}">${t}</button>`).join("")}</div>`;
  $app.innerHTML=`<div class="card">${sisSay("zrima","⚙️ <b>איך נוח לי לקרוא?</b> כל שינוי נראה מיד בדוגמה למטה. אין נכון או לא נכון, רק מה שנוח לעיניים שלך.")}
    ${row("רווח בין השורות","lh",[[1.7,"רגיל"],[2.1,"מרווח"],[2.6,"מרווח מאוד"]])}
    ${row("רווח בין המילים","ws",[[.15,"רגיל"],[.3,"רחב"],[.55,"רחב מאוד"]])}
    ${row("רווח בין האותיות","ls",[[.03,"רגיל"],[.1,"רחב"]])}
    ${row("כשקוראים משפט","win",[["hide","רק המשפט שלי גלוי"],["dim","השאר חיוור"],["show","הכול גלוי"]])}
    ${row("קווים בין חלקי המשפט","cue",[[true,"כן, בהתחלה"],[false,"בלי קווים"]])}
    <div class="rsrow"><b>גודל האותיות</b><button class="rsopt" data-act="zoom(-1)">א-</button><button class="rsopt" data-act="zoom(1)">א+</button></div>
    <div class="card" style="background:#fffdf7"><div class="rtext">
      <span class="rsent dim">The cat sat on the mat.</span>
      <span class="rsent cur">${r.cue?`<span class="phr">The big dog</span><span class="slash">/</span><span class="phr">ran fast</span><span class="slash">/</span><span class="phr">to the park.</span>`:"The big dog ran fast to the park."}</span>
      <span class="rsent ${r.win==="hide"?"gone":r.win==="dim"?"dim":""}">It was a fun day.</span></div></div>
    <div class="row"><button class="btn" data-act="${actFrom(BR_back)}">שמרתי, ממשיכים ←</button></div></div>`;
  window.scrollTo(0,0);
}
let BR_back="showBridge()";
/* ---- טקסט ---- */
/** פותח טקסט id: מכין מילים לחימום וצירופים, ומתחיל את הגשר (מלא או בשש מדרגות). */
function startText(id,mode){
  const t=(window.TEXTS||[]).find(x=>x.id===id); if(!t) return;
  const full=mode!=="steps"; // טקסטים: טקסט מלא ואז שאלות. מהמילה לפסקה (mode=steps): שש מדרגות
  const sight=new Set(SIGHT), seen=new Set(), ws=[];
  t.s.forEach(s=>txWords(s[0]).forEach(w=>{ const c=cleanW(w); if(c.length>1 && !sight.has(c) && !seen.has(c)){ seen.add(c); ws.push(c); } }));
  // לחימום: קודם המילים מהפירושים ומילים ארוכות, עד 12
  const glw=Object.keys(t.gl||{}).filter(w=>seen.has(w));
  const warm=[...new Set(glw.concat(ws.filter(w=>w.length>=5), ws))].slice(0,12);
  const phr=[...new Set(t.s.flatMap(s=>s[0].split(/\s*\/\s*/).map(p=>p.trim()).filter(p=>p.split(" ").length>=2)))];
  const grow=t.s.map(s=>s[0]).filter(s=>s.includes("/")).sort((a,b)=>txWords(b).length-txWords(a).length)[0] || t.s[0][0];
  BR={t,id,mode:full?"full":"steps",step:full?4:-1,warm,wi:0,okw:new Set(),phr:freshPick("phr_"+id,phr,Math.min(8,phr.length)),pi:0,grow:grow.split(/\s*\/\s*/),gi:0,si:0,asked:{},cue:rs().cue,ruler:0,runs:[],t0:0,qi:0,good:0,total:0,tried:false,peek:false};
  BR.phr=phr.filter(p=>BR.phr.includes(p)); // לפי הסדר בטקסט
  drawBR();
}
/** השורה העליונה של הגשר: חזרה לרשימה, כותרת, הגדרות ושורת המדרגות. */
function brTop(){
  const ty=(window.TEXT_TYPES||{})[BR.t.type]||["📄",""];
  const full=BR.mode==="full", list=full?[[4,"הטקסט"],[5,"שאלות"]]:BR_STEPS.map((s,i)=>[i,s]);
  return `<div class="nav"><button class="small" data-act="${actFrom(full?"showTexts()":"showBridge()")}">→ לרשימת הטקסטים</button><span class="hint">${ty[0]} <bdi>${BR.t.t}</bdi></span><button class="small" data-act="showRS('drawBR()')">⚙️</button></div>
    ${BR.step>=0?`<div class="steps${full?" two":""}">${list.map(([i,s],k)=>`<span class="${i===BR.step?"on":i<BR.step?"done":""}" data-act="${act((p0)=>{BR.step=p0;brEnter()}, i)}" style="cursor:pointer">${k+1}. ${s}</span>`).join("")}</div>`:""}`;
}
/** נכנס למדרגה חדשה: מאפס את המונים ומצייר. */
function brEnter(){ BR.wi=0; BR.pi=0; BR.gi=0; BR.si=0; BR.qi=0; BR.ruler=0; BR.tried=false; drawBR(); }
/** עובר למדרגה הבאה בגשר. */
function brNextStep(){ BR.step++; brEnter(); }
// מילה לחיצה: מילה + data-w, מסומנת כ-w כדי שהמיקרופון יוכל לסמן
function brSpans(s, startIdx, cue, plain){
  const parts=s.split(/\s*\/\s*/); let k=startIdx||0;
  const one=w=>{ const c=cleanW(w); return `<span class="w${!plain&&SIGHT.includes(c)?" sight":""}" data-w="${c}" data-i="${k++}" data-act="wordTip('${c}')">${w}</span>`; };
  if(cue && parts.length>1) return parts.map(p=>`<span class="phr">${p.split(" ").map(one).join(" ")}</span>`).join(`<span class="slash">/</span>`);
  return parts.join(" ").split(" ").filter(Boolean).map(one).join(" ");
}
/** מה המשימה בגשר עכשיו (מילה, משפט או רמז), כדי שטולי תדע במה לעזור. */
function brTarget(){
  const st=BR.step;
  if(st===0) return {w:BR.warm[BR.wi]};
  if(st===1) return {s:BR.phr[BR.pi]||""};
  if(st===2) return {s:BR.grow.join(" / ")};
  if(st===3||st===4){ const s=BR.t.s[st===3?BR.si:BR.ruler]; return {s:s[0], he:s[1]}; }
  if(st===5) return {tip:"התשובה נמצאת בטקסט. אפשר ללחוץ על <b>📖 להציץ בטקסט</b>, לחפש את המשפט שמדבר על זה, ולקרוא רק אותו. בשאלות של <b>הסקה</b> התשובה לא כתובה במפורש: שואלים את עצמנו מה הגיוני לפי מה שקרה."};
  return {};
}

// לא מכירים מילה או משפט? שואלים את טולי, והיא נותנת תרגום ועוזרת לקרוא
function meanBtn(w){ return `<button class="tiny tulib" data-act="tuliWord('${w}')">🐛 לא מכירה? נשאל את טולי</button>`; }
const TS=[];
/** כפתור "לא מבינה? נשאל את טולי" למשפט en עם התרגום he. */
function tsBtn(en,he){ TS.push([en,he]); return `<button class="tiny tulib" data-act="${act((p0)=>{tuliSentence(p0)}, TS.length-1)}">🐛 לא מבינה? נשאל את טולי</button>`; }
/** חלון הסבר של טולי למשפט: מהפסקה (-1), מהשורה הצהובה (-2) או ממשפט רשום. */
function tuliSentence(i){
  let en,he;
  if(i===-1){ en=S.L.para[S.pi][0]; he=S.L.para[S.pi][1]; }
  else if(i===-2){ const x=BR.t.s[BR.ruler]; en=x[0]; he=x[1]; }
  else [en,he]=TS[i];
  closePeek(); const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card" style="max-width:680px;text-align:right;background:#fbfff8;border-color:#bfe3b0">${tuliHelpHTML({s:en,he})}
    <div class="row"><button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">תודה טולי 💚</button></div></div>`;
  d.onclick=e=>{ if(e.target===d) d.remove(); }; document.body.appendChild(d);
}
/** חלון הסבר של טולי למילה w. */
function tuliWord(w){
  closePeek(); const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card" style="max-width:640px;text-align:right;background:#fbfff8;border-color:#bfe3b0">${tuliHelpHTML({w})}
    ${heOf(w)?"":tuliSay("את הפירוש של המילה הזו עוד אין לי במילון 🙂 אבל זכרי: <b>אפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</b> קודם קוראים אותה צליל אחרי צליל, ואחר כך מנחשים מההקשר של המשפט. ובמדרגה של משפט אחרי משפט יש תרגום לכל המשפט.")}
    <div class="row"><button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">תודה טולי 💚</button></div></div>`;
  d.onclick=e=>{ if(e.target===d) d.remove(); }; document.body.appendChild(d);
}
/** התרגום של המשפט שבו מופיע הקטע part. */
function brSentHe(part){ const clean=txPlain(part); const s=BR.t.s.find(x=>txPlain(x[0]).includes(clean)); return s?`המשפט שבו זה מופיע: ${s[1]}`:""; }
/** משמיע את הצירוף הנוכחי במהירות rate. */
function brSay(rate){ speak(txPlain(BR.phr[BR.pi]),rate); }
/** משמיע את השורה הנוכחית של "משפט שגדל" במהירות rate. */
function brSayLine(rate){ speak(txPlain(BR.grow.slice(0,BR.gi+1).join(" ")),rate); }
// הקראה עם הדגשה של כל מילה בזמן שהיא נשמעת
function speakHL(text, rate, spans, cb){
  if(!("speechSynthesis" in window)){ if(cb) cb(); return; }
  if(rate && rate<0.6){ // לאט: מילה אחרי מילה, והמילה שנשמעת מודגשת
    const ws=text.trim().split(/\s+/);
    speakSeq(ws, i=>spans.forEach((s,j)=>s.classList.toggle("hl", spans.length===ws.length ? j===i : false)), cb); return; }
  seqTok++;
  speechSynthesis.cancel();
  const toks=text.split(" "), starts=[]; let p=0; toks.forEach(w=>{ const i=text.indexOf(w,p); starts.push(i); p=i+w.length; });
  const mark=i=>spans.forEach((s,j)=>s.classList.toggle("hl",j===i));
  if(hasClip(text)){ // הקלטה מוכנה: המילה המודגשת זזה לפי אורך כל מילה
    const tok=seqTok; let timers=[], finished=false;
    const clear=()=>{ timers.forEach(clearTimeout); timers=[]; };
    const fin=()=>{ if(finished) return; finished=true; clear(); mark(-1); if(cb){ const c=cb; cb=null; c(); } };
    const viaTts=()=>{ clear(); mark(-1); finished=true; speakHLtts(text, rate, spans, cb); };
    playClip(text, rate||0.8, fin, viaTts, sec=>{
      const w=toks.map(x=>x.length+2), tot=w.reduce((a,b)=>a+b,0); let acc=0;
      toks.forEach((x,i)=>{ timers.push(setTimeout(()=>{ if(tok===seqTok && !finished) mark(i); }, 120+sec*1000*0.96*acc/tot)); acc+=w[i]; });
    });
    return;
  }
  speakHLtts(text, rate, spans, cb);
}
/** הקראה בקול הדפדפן שמדגישה כל מילה בזמן שהיא נשמעת (spans). */
function speakHLtts(text, rate, spans, cb){
  seqTok++;
  speechSynthesis.cancel();
  const toks=text.split(" "), starts=[]; let p=0; toks.forEach(w=>{ const i=text.indexOf(w,p); starts.push(i); p=i+w.length; });
  const mark=i=>spans.forEach((s,j)=>s.classList.toggle("hl",j===i));
  const u=new SpeechSynthesisUtterance(text); u.lang="en-US"; if(voice) u.voice=voice; u.rate=rate||0.8;
  let got=false, timer=null, k=0;
  u.onboundary=e=>{ if(e.name && e.name!=="word") return; got=true; clearInterval(timer); let i=starts.findIndex((s,j)=>e.charIndex>=s && (j===starts.length-1 || e.charIndex<starts[j+1])); mark(i); };
  const end=()=>{ clearInterval(timer); mark(-1); if(cb){ const c=cb; cb=null; c(); } };
  u.onend=end; u.onerror=end;
  u.onstart=()=>{ setTimeout(()=>{ if(!got){ // הקול לא מדווח על מילים: מדגישים לפי זמן משוער
      timer=setInterval(()=>{ mark(k); k++; if(k>toks.length) clearInterval(timer); }, Math.max(260, 420/(rate||0.8))); } }, 450); };
  speechSynthesis.speak(u);
}
/** משמיע את משפט i ומדגיש מילה אחרי מילה. */
function brSayHL(i,rate){ const el=document.getElementById("bs"+i); speakHL(txPlain(BR.t.s[i][0]),rate,[...el.querySelectorAll(".w")]); }
/** מקריא את כל הפסקה משפט אחרי משפט, וסרגל הצהוב מתקדם איתה. */
function brReadAll(rate){
  const n=BR.t.s.length; let i=BR.ruler;
  const go=()=>{ if(i>=n||BR.step!==4) return; BR.ruler=i; brRuler(); const el=document.getElementById("bs"+i);
    speakHL(txPlain(BR.t.s[i][0]),rate,[...el.querySelectorAll(".w")],()=>{ i++; if(BR.step===4) setTimeout(go,250); }); };
  go();
}
/** מסמן את השורה הצהובה הנוכחית ומציג את התרגום שלה. */
function brRuler(){ document.querySelectorAll("#brs .rsent").forEach((e,j)=>e.classList.toggle("ruler",j===BR.ruler)); const rh=document.getElementById("rulerhe"); if(rh) rh.textContent=BR.t.s[BR.ruler][1]; const el=document.getElementById("bs"+BR.ruler); if(el) el.scrollIntoView({block:"center",behavior:"smooth"}); }
/** מתחיל למדוד זמן קריאה של הפסקה. */
function brStart(){ BR.t0=performance.now(); drawBR(); }
/** עוצר את המדידה, שומר את הזמן ונותן פרס. */
function brStop(){ BR.runs.push((performance.now()-BR.t0)/1000); BR.t0=0; earn(1); drawBR(); }
// מיקרופון
function brMicWord(w){
  setMsg("מקשיב... 👂");
  listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    if(heardSet(alts).has(w)){ setMsg("שמעתי בדיוק! 🌟","good"); BR.okw.add(w); earn(1,true); }
    else { setMsg(`שמעתי משהו כמו "<bdi class="en">${alts[0]}</bdi>". הקשיבי 🔊 ונסי שוב.`,"soft"); bad(); } });
}
/** מסמן בתיבה box אילו מילים נשמעו ברור, ומחזיר כמה נשמעו וכמה היו. */
function brMarkHeard(box, alts){
  const heard=heardSet(alts); let g=0,a=0;
  box.querySelectorAll(".w").forEach(sp=>{ const w=sp.dataset.w; if(!w) return; a++; sp.classList.remove("ok","tryw"); if(heard.has(w)){ sp.classList.add("ok"); g++; } else sp.classList.add("tryw"); });
  return [g,a];
}
/** בודק במיקרופון את המשפט או הצירוף הנוכחי בגשר. */
function brMicText(line){
  setMsg("מקשיב... 👂 קראי בקול");
  listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    let box=document.getElementById("brs");
    if(BR.step===3) box=document.getElementById("bs"+BR.si);
    if(BR.step===2) box=box.querySelector(".cur");
    const [g,a]=brMarkHeard(box,alts);
    if(g===a){ setMsg("קראת את הכול! 🌟","good"); earn(1,true); }
    else { setMsg(`${g} מתוך ${a} מילים נשמעו ברור. המילים הכתומות: לחיצה עליהן משמיעה אותן.`,"soft"); if(g<a/2) bad(); } });
}
/** בודק במיקרופון את השורה הצהובה. */
function brMicRuler(){
  setMsg("מקשיב... 👂 קראי את השורה הצהובה");
  listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    const [g,a]=brMarkHeard(document.getElementById("bs"+BR.ruler),alts);
    if(g===a){ setMsg("שורה שלמה! 🌟 עוברים לשורה הבאה.","good"); earn(1,true); if(BR.ruler<BR.t.s.length-1){ BR.ruler++; setTimeout(brRuler,700); } }
    else setMsg(`${g} מתוך ${a} מילים נשמעו ברור.`,"soft"); });
}
// שאלת בדיקה קטנה אחרי משפט
function brSentNext(){
  const s=BR.t.s[BR.si], c=s[2];
  if(c && !BR.asked[BR.si]){
    const opts=shuffle(c[1].map((o,i)=>[i,o]));
    document.getElementById("chk").innerHTML=`<div class="card" style="background:#f6fbff;border-color:#c9def5"><span class="qtype">בדיקה קטנה</span>${sisSay("zrima",c[0])}
      <div class="row">${opts.map(([i,o])=>`<button class="opt" data-act="brChk(this,${i})">${o}</button>`).join("")}</div></div>`;
    document.getElementById("nav3").style.display="none";
    document.getElementById("chk").scrollIntoView({block:"center",behavior:"smooth"});
    return;
  }
  if(BR.si<BR.t.s.length-1){ BR.si++; drawBR(); } else brNextStep();
}
/** תשובה בשאלת בדיקה קצרה על משפט: מסמן נכון או שגוי. */
function brChk(b,i){
  const c=BR.t.s[BR.si][2];
  if(i===c[2]){ b.classList.add("right"); BR.asked[BR.si]=true; earn(1); setMsg(praise()+" ההבנה נשארת איתך גם במשפט 🌟","good"); setTimeout(brSentNext,900); }
  else { b.classList.add("wrong"); b.disabled=true; bad(); setMsg(`רמז: ${BR.t.s[BR.si][1]}`,"soft"); }
}
/** תשובה בשאלה על הטקסט: מסמן נכון או שגוי (בשאלות דעה כל תשובה נכונה). */
function brPick(b,i){
  const q=BR.t.q[BR.qi];
  const ok = q[3]<0 || i===q[3];
  if(ok){ b.classList.add("right"); if(!BR.tried){ BR.good++; earn(1); } BR.total++;
    setMsg(q[3]<0?"תודה ששיתפת! בשאלות דעה כל תשובה נכונה 💚":praise(),"good");
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    if(typeof q[4]==="number") brShowWhere(q[4]);   // נכון/לא נכון: עכשיו מסמנים איפה כתוב
    else document.getElementById("nx").innerHTML=brNextHTML(); }
  else { b.classList.add("wrong"); b.disabled=true; if(!BR.tried) BR.total++; BR.tried=true; bad();
    setMsg("לא בדיוק. אפשר להציץ בטקסט 📖 ולחפש את המשפט שמדבר על זה.","soft"); }
}
/** מסכם קריאה של טקסט: מעדכן מספר קריאות וזמן הכי טוב, נותן 3 כוכבים בקריאה ראשונה ומציג סיום עם כפתור לטקסט הבא. */
function brFinish(){
  save.tx=save.tx||{}; const first=!save.tx[BR.id];
  save.tx[BR.id]={n:((save.tx[BR.id]||{}).n||0)+1, best:BR.runs.length?Math.min(...BR.runs,(save.tx[BR.id]||{}).best||1e9):(save.tx[BR.id]||{}).best||0};
  persist(); if(first) earn(3,true); if(typeof dailyMark==="function") dailyMark("text");
  const mw=maxWorld(), nxt=(window.TEXTS||[]).find(x=>x.w<=mw && !txDone(x.id));
  const m=BR.mode==="steps"?"steps":"full", lst=m==="full"?"showTexts()":"showBridge()";
  gameEnd("zrima",`startText('${BR.id}','${m}')`,BR.good,BR.t.q.filter(q=>q[3]>=0).length,
    `<p>${first?"+3 ⭐ על טקסט חדש שקראת עד הסוף! ":""}קראת ${BR.t.s.length} משפטים. 🌿</p>${nxt?`<div class="row"><button class="btn alt" data-act="startText('${nxt.id}','${m}')">📖 לטקסט הבא: <bdi>${nxt.t}</bdi></button><button class="btn ghost" data-act="${actFrom(lst)}">📚 כל הטקסטים</button></div>`:`<div class="row"><button class="btn ghost" data-act="${actFrom(lst)}">📚 כל הטקסטים</button></div>`}`);
}
