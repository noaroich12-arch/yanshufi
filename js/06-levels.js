/* 06-levels.js: שלב, בדיקת הגייה, סולם ופסקה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ שלב ============ */
let S=null;
/** פותח שלב li: בונה את רשימת הצעדים (חוק, מילים, הקשבה, סולם, קריאה, פסקה, סיום) וממשיך מהמקום שנשמר, אלא אם fresh. */
function startLevel(li, fresh){
  const L=LEVELS[li], steps=[{t:"rule"}]; CUR_L=L;
  L.words.forEach(w=>steps.push({t:"word",w}));
  shuffle(L.listen).forEach(q=>steps.push({t:"listen",q}));
  if(L.ladder && L.ladder.length) steps.push({t:"ladder"});
  L.reads.forEach(r=>steps.push({t:"read",r}));
  steps.push({t:"para"});
  steps.push({t:"done"});
  S={L,li,steps,i:0,tries:0,good:0,total:0};
  // ממשיכים מאיפה שעצרנו (אלא אם ביקשה מההתחלה)
  save.pos=save.pos||{};
  const p=save.pos[L.id];
  if(p && !fresh){ S.i=Math.min(p.i,steps.length-2); S.good=p.good||0; S.total=p.total||0; }
  render();
}
/** עובר לצעד הבא בשלב ומצייר אותו. */
function next(){ S.i=Math.min(S.i+1,S.steps.length-1); render(); }
/** חוזר לצעד הקודם בשלב ומצייר אותו. */
function prev(){ S.i=Math.max(0,S.i-1); render(); }
/** פס ההתקדמות ושורת הניווט (הקודם, דלג, מההתחלה) שמעל כרטיס הצעד. */
function bar(){
  const p=Math.round(100*S.i/(S.steps.length-1)), last=S.i===S.steps.length-1;
  return `<div class="progress"><div style="width:${p}%"></div></div>
   <div class="nav"><button class="small" data-act="prev()" ${S.i===0?"disabled":""}>→ הקודם</button>
   <span class="hint">${bidiT(S.L.title)} · ${S.i+1} מתוך ${S.steps.length}</span>
   <button class="small" data-act="next()" ${last?"disabled":""}>דלג ←</button></div>
   ${S.i>0&&!last?`<div class="hint"><button class="tiny" data-act="${act((p0)=>{startLevel(p0,true)}, S.li)}">🔁 להתחיל את השלב מההתחלה</button></div>`:""}`;
}
/** שומר באיזה צעד עצרנו בשלב, ומוחק את השמירה כשהשלב הסתיים. */
function savePos(){ save.pos=save.pos||{}; if(S.steps[S.i].t==="done") delete save.pos[S.L.id]; else save.pos[S.L.id]={i:S.i,good:S.good,total:S.total}; persist(); }
/** סופר ניסיון קריאה בשלב, ובניסיון מוצלח נותן פרס. */
function score(ok){ S.total++; if(ok){ S.good++; earn(1); } }
/** כשהמיקרופון לא עבד: מאפשר להמשיך אחרי שקראה בקול, ונותן פרס. */
function selfOk(){ setMsg("יופי! אפשר להקשיב 🔊 כדי לבדוק, ואז להמשיך.","good"); earn(1); }

/** מציג את הצעד הנוכחי בשלב: שומר מקום, בונה את הכרטיס לפי סוג הצעד ומצייר אותו. */
function render(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const st=S.steps[S.i]; S.tries=0;
  savePos();
  const h=bar();
  // סולם ופסקה מצוירים בהמשך (drawLadder, drawPara) ולא גוללים לראש המסך
  if(st.t==="ladder"){ $app.innerHTML=h+stepLadderHTML(); drawLadder(); return; }
  if(st.t==="para"){ $app.innerHTML=h+stepParaHTML(); drawPara(); return; }
  $app.innerHTML=h+stepCardHTML(st); window.scrollTo(0,0);
}

/** בוחר את בונה הכרטיס לפי סוג הצעד (חוק, מילה, הקשבה, קריאה, סיום). סוג לא מוכר: בלי כרטיס. */
function stepCardHTML(st){
  switch(st.t){
    case "rule": return stepRuleHTML();
    case "word": return stepWordHTML(st);
    case "listen": return stepListenHTML(st);
    case "read": return stepReadHTML(st);
    case "done": return stepDoneHTML();
  }
  return "";
}

/** כרטיס החוק של השלב: ההסבר, מילות עוגן, דוגמה והשוואה לערבית. */
function stepRuleHTML(){
  const L=S.L, short=ruleShort(L);
  const arabic=(L.ar||ARABIC[L.focus])?`<div class="arbox"><b>${L.arTitle||"הכי קרוב בערבית ובעברית"}:</b> ${L.ar||ARABIC[L.focus]}</div>`:"";
  // שורה אחת ברורה בהתחלה. ההסבר המלא (והשוואה לערבית) נפתחים בכפתור "עוד הסבר"
  return `<div class="card">${owlSay("<b>החוק של השלב:</b><br>"+(short||L.rule))}
      <p class="hint" style="margin-top:16px"><b>מילות עוגן:</b> לחצי והקשיבי לאות המסומנת.</p>
      ${anchorsRow(L.focus, L.anchors)}
      ${short?"":arabic}
      ${wordHTML(L,L.ex)}
      <p class="hint">${(L.words.find(x=>x[0]===L.ex)||[])[2]?"":"מתחת לכל אות כתוב איך היא נשמעת. מחברים את הצלילים לאט, ואז מהר."}</p>
      <div class="row"><button class="btn alt" data-act="speak('${L.ex}',0.55)">🔊 הקשבה</button></div>
      ${short?moreBox(`<div class="arbox"><b>ההסבר המלא:</b><br>${L.rule}</div>${arabic}`):""}
      <div class="row"><button class="btn" data-act="next()">יאללה, מתחילים ←</button></div></div>`;
}

/** כרטיס מילה אחת: קריאה בקול, הקשבה, פירוש ובנק מילים. */
function stepWordHTML(st){
  const L=S.L, [w]=st.w;
  return `<div class="card"><div class="hint">קראי את המילה <b>בקול</b>, ${st.w[2]?"הברה אחרי הברה":"צליל אחרי צליל"}. לא צריך להכיר אותה.</div>
      ${wordHTML(L,w)}
      <div class="row">${micBtn(`micWord('${w}')`,"אני אומרת")}
      <button class="btn alt" data-act="speak('${w}',0.6)">🔊 איך זה נשמע</button>${recBtn(()=>S.steps[S.i].w[0])}</div>
      <div class="msg" id="msg"></div>
      <div class="mean">${meanBtn(w)} ${bankBtn(w)}</div>
      ${twinBox(w)}
      <div class="row"><button class="btn" data-act="next()">הבא ←</button></div></div>`;
}

/** כרטיס הקשבה: מקשיבים למילה ובוחרים איזו מילה נשמעה. */
function stepListenHTML(st){
  const [target,opts]=st.q;
  const html=`<div class="card">${owlSay("אוזניים פקוחות 👂 <b>איזו מילה שמעת?</b> שימי לב לצליל האמצעי.")}
      <div class="row"><button class="btn alt" data-act="speak('${target}',0.55)">🔊 שוב</button></div>
      <div class="row">${shuffle(opts).map(o=>`<button class="opt en" data-act="pickListen(this,'${o}','${target}')">${hlWord(o,"[aeiou]")}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  setTimeout(()=>speak(target,0.55),350);
  return html;
}

/** כרטיס סולם מילים: משתנה חלק אחד בכל שלב (הסולם עצמו מצויר ב-drawLadder). */
function stepLadderHTML(){
  S.li2=0;
  return `<div class="card">${owlSay(ladIsLetter(S.L)?"<b>סולם מילים.</b> בכל שלב משתנה רק <b>אות אחת</b>. קראי כל מילה בקול ושימי לב מה השתנה בצליל.":"<b>סולם מילים.</b> בכל שלב משתנה רק <b>חלק אחד</b> מהמילה (מסומן בצבע): אות, הברה או סיומת. קראי כל מילה בקול ושימי לב מה השתנה בצליל.")}
      <div class="ladder" id="lad"></div>
      <div id="ladw"></div>
      <div class="row">${micBtn("micLadder()","אני אומרת")}
      <button class="btn alt" data-act="${act(()=>{speak(S.L.ladder[S.li2],0.6)})}">🔊 איך זה נשמע</button>${recBtn(()=>S.L.ladder[S.li2])}
      <button class="btn" data-act="ladderNext()">הבא ←</button></div>
      <div class="msg" id="msg"></div></div>`;
}

/** כרטיס קריאה של משפט: קריאה בקול, הקשבה, תרגום ובנק מילים. */
function stepReadHTML(st){
  const L=S.L, [en,he]=st.r;
  return `<div class="card"><div class="hint">קראי בקול, לאט. על מילה שקשה אפשר ללחוץ כדי לשמוע רק אותה.</div>
      <div class="text en" id="txt" style="text-align:center">${wordsSpans(en,L.focus)}</div>
      <p class="hint">לחיצה על מילה: שומעים אותה, רואים פירוש, ואפשר להוסיף אותה לבנק.</p>
      <div class="row">${micBtn(`micText('txt')`)}
      <button class="btn alt" data-act="speak(\`${en}\`,0.8)">🔊 הקשבה</button>
      <button class="btn ghost" data-act="speak(\`${en}\`,0.5)">🐢 לאט</button>${recBtn(()=>S.steps[S.i].r[0])}</div>
      <div class="msg" id="msg"></div>
      <div class="mean">${tsBtn(en,he)}</div>
      <div class="row"><button class="btn" data-act="next()">הבא ←</button></div></div>`;
}

/** כרטיס פסקה: משפט אחד בכל פעם (הפסקה עצמה מצוירת ב-drawPara). */
function stepParaHTML(){
  S.pi=0; S.showTr=false;
  return `<div class="card">${owlSay("עכשיו <b>פסקה</b> 📖 לא קוראים הכול בבת אחת: <b>משפט אחד בכל פעם</b>. המשפט שלך מודגש, והשאר מחכים בשקט.")}
      <div class="text en para" id="para"></div>
      <div class="row">${micBtn(`micText('s${S.pi}')`)}
        <button class="btn alt" data-act="${act(()=>{speak(S.L.para[S.pi][0],0.8)})}">🔊 המשפט</button>
        <button class="btn ghost" data-act="${act(()=>{speak(S.L.para[S.pi][0],0.5)})}">🐢 לאט</button>${recBtn(()=>S.L.para[S.pi][0])}</div>
      <div class="row"><button class="btn ghost" data-act="paraMove(-1)">→ המשפט הקודם</button>
        <button class="btn" data-act="paraMove(1)" id="pnext">המשפט הבא ←</button></div>
      <div class="mean"><button class="tiny tulib" data-act="tuliSentence(-1)">🐛 לא מבינה? נשאל את טולי</button></div>
      <div class="msg" id="msg"></div></div>`;
}

/** כרטיס סיום שלב: מחשב כוכבים, נותן בונוס פעם אחת ושומר את התוצאה. */
function stepDoneHTML(){
  const L=S.L;
  const r = S.total? S.good/S.total : 1;
  const stars = r>=.8?3:r>=.5?2:1;
  if(!S.bonusGiven){ S.bonusGiven=true; earn(5); levelCompleted(L.id); }
  save.stars[L.id]=Math.max(save.stars[L.id]||0,stars); persist();
  return `<div class="card" style="text-align:center"><div class="owl" style="font-size:5em">🦉📚</div>
      <h2>החזרת לינשופי מדף שלם!</h2>
      <div style="font-size:2.4em;color:#8a6400">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
      <p>${S.total?`קראת נכון ${S.good} מתוך ${S.total} ניסיונות במיקרופון.`:""}<br>${stars===3?"קריאה מצוינת.":"כל ניסיון מאמן את הפה והעין. אפשר לחזור על השלב מתי שרוצים."}</p>
      <div class="row"><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button><button class="btn ghost" data-act="${act((p0)=>{startLevel(p0)}, S.li)}">🔁 עוד פעם</button></div></div>`;
}

/* ============ בדיקת הגייה ============ */
/** הופך את הניסוחים שזוהו בדיבור לקבוצת מילים מנורמלות להשוואה. */
function heardSet(alts){ return new Set(alts.flatMap(norm)); }
/** בודק בזיהוי דיבור אם המילה w נאמרה נכון, ומגיב בהודעה (בניסיון שני גם משמיע אותה). */
function micWord(w){
  setMsg("מקשיב... 👂 אמרי את המילה");
  listenMic(alts=>{
    if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤 ודברי קרוב למחשב.","soft"); return; }
    const ok = heardSet(alts).has(w);
    S.tries++;
    if(ok){ if(S.tries===1) srsRecord(w,true); score(true); setMsg("שמעתי בדיוק! 🌟","good"); }
    else {
      if(S.tries===1){ score(false); srsRecord(w,false); }
      const fb=(typeof pronFeedbackHTML==="function")?pronFeedbackHTML(w,alts):null;   // איזה צליל השתנה (18s-pron-feedback.js)
      setMsg(S.tries<2
        ? (fb?fb+`<br>נסי שוב.`:`שמעתי משהו כמו "<span class="en">${alts[0]}</span>". נסי שוב, צליל אחרי צליל.`)
        : `בואי נקשיב יחד 🔊 ואז תחזרי אחריי.`, "soft");
      if(S.tries>=2) speak(w,0.55);
    }
  });
}
/** בודק בזיהוי דיבור אילו מילים בתיבה id נאמרו, ומסמן כל מילה כנקראה או כמילה לנסות שוב. */
function micText(id){
  setMsg("מקשיב... 👂 קראי בקול");
  listenMic(alts=>{
    if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    const heard=heardSet(alts), box=document.getElementById(id); let g=0,a=0;
    box.querySelectorAll(".w").forEach(sp=>{
      const w=sp.dataset.w; if(!w) return; a++;
      sp.classList.remove("ok","tryw");
      if(heard.has(w)){sp.classList.add("ok");g++;} else sp.classList.add("tryw");
    });
    S.tries++; if(S.tries===1) score(g===a);
    setMsg(g===a?"קראת את כל המילים! 🌟"
      :`${g} מתוך ${a} מילים נשמעו ברור. לחצי על המילים הכתומות כדי לשמוע אותן, ונסי שוב.`, g===a?"good":"soft");
  });
}
/** תשובה בשאלת הקשבה: אם o היא המילה t מסמן נכון ומאפשר להמשיך, אחרת מסמן שגוי ומשמיע שוב. */
function pickListen(b,o,t){
  if(o===t){ b.classList.add("right"); if(!S.tries){ score(true); srsRecord(t,true); } setMsg("נכון! 🌟","good"); document.getElementById("nx").innerHTML=`<button class="btn" data-act="next()">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); if(!S.tries){ score(false); srsRecord(t,false); } S.tries++; setMsg(`זו <span class="en">${o}</span>. הקשיבי שוב 🔊`,"soft"); speak(t,0.5); }
}
/* ============ סולם ============ */
/* מסמן את החלק שהשתנה לעומת המילה הקודמת: אות אחת, או הברה/תחילית/סיומת שלמה במילים ארוכות */
function ladDiff(prev,w){
  if(prev.length===w.length){ const d=[...w].filter((c,j)=>c!==prev[j]).length; if(d<=1) return [...w].map((c,j)=>c!==prev[j]?`<span class="focus">${c}</span>`:c).join(""); }
  let a=0; while(a<w.length && a<prev.length && w[a]===prev[a]) a++;
  let b=0; while(b<w.length-a && b<prev.length-a && w[w.length-1-b]===prev[prev.length-1-b]) b++;
  const mid=w.slice(a,w.length-b);
  return w.slice(0,a)+(mid?`<span class="focus">${mid}</span>`:"")+w.slice(w.length-b);
}
/** בודק אם בכל שלב בסולם המילים משתנה רק אות אחת (ולא הברה או סיומת). */
function ladIsLetter(L){ return (L.ladder||[]).every((w,i)=>{ if(!i) return true; const p=L.ladder[i-1]; if(p.length===w.length) return [...w].filter((c,j)=>c!==p[j]).length===1; return Math.abs(p.length-w.length)===1 && (w.startsWith(p)||p.startsWith(w)||w.endsWith(p)||p.endsWith(w)); }); }
/** מצייר את סולם המילים של השלב, כשבכל שורה מסומן החלק שהשתנה. */
function drawLadder(){
  const L=S.L;
  document.getElementById("lad").innerHTML = L.ladder.map((w,i)=>{
    const prev=L.ladder[i-1]; let shown=w;
    if(prev){ shown=ladDiff(prev,w); }
    return (i?`<span class="arr">→</span>`:"")+`<span class="rung ${i===S.li2?'cur':(i<S.li2?'done':'')}">${shown}</span>`;
  }).join("");
  const lw=L.ladder[S.li2], lhe=heOf(lw);
  document.getElementById("ladw").innerHTML = wordHTML(L,lw)
    + `<div class="mean">${meanBtn(lw)} ${bankBtn(lw)}</div>`
    + twinBox(lw);
}
/** בודק במיקרופון את המילה הנוכחית בסולם. */
function micLadder(){ micWord(S.L.ladder[S.li2]); }
/** עובר למילה הבאה בסולם, ובסוף הסולם לצעד הבא בשלב. */
function ladderNext(){ if(S.li2<S.L.ladder.length-1){ S.li2++; S.tries=0; setMsg(""); drawLadder(); } else next(); }
/* ============ פסקה ============ */
/** מצייר את הפסקה של השלב: המשפט הנוכחי מודגש, והתרגום מוצג אם ביקשה. */
function drawPara(){
  document.getElementById("para").innerHTML = S.L.para.map((s,i)=>
    `<span class="s ${i===S.pi?'cur':(i<S.pi?'done':'')}" id="s${i}">${wordsSpans(s[0],S.L.focus)}${(S.showTr&&i===S.pi)?`<div class="tr">${s[1]}</div>`:""}</span>`).join("");
  const nb=document.getElementById("pnext"); if(nb) nb.textContent = S.pi===S.L.para.length-1 ? "סיום הפסקה ←" : "המשפט הבא ←";
}
/** עובר משפט אחד קדימה (d=1) או אחורה (d=-1) בפסקה, ובסופה לצעד הבא. */
function paraMove(d){
  const n=S.L.para.length;
  if(d>0 && S.pi===n-1){ next(); return; }
  S.pi=Math.max(0,Math.min(n-1,S.pi+d)); S.showTr=false; S.tries=0; setMsg(""); drawPara();
}
