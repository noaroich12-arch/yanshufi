/* 14b-bridge-cards.js: כרטיסי המדרגות של "גשר הקריאה" (פתיחה, חימום מילים, צירופים, משפט שגדל, משפט אחרי משפט, פסקה, שאלות).
   הקובץ מכיל רק הגדרות פונקציות. הוא נטען מיד אחרי 14-reading-text.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/** מציג את מדרגת "גשר הקריאה" הנוכחית: בונה את הכרטיס לפי מספר המדרגה ומצייר אותו. */
function drawBR(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="bridge"; document.body.classList.add("hasTuli");
  const h=brTop();
  const card=brStepHTML();
  if(card===null) return;   // המדרגה כבר עברה הלאה (brNextStep / brFinish), אין מה לצייר כאן
  $app.innerHTML=h+card; window.scrollTo(0,0);
}

/** בוחר את בונה הכרטיס לפי מדרגת הגשר (פתיחה, חימום, צירופים, משפט שגדל, משפט משפט, פסקה, שאלות). null = כבר עברנו הלאה. */
function brStepHTML(){
  if(BR.step<0) return brIntroHTML();
  switch(BR.step){
    case 0: return brWarmHTML();
    case 1: return brPhrasesHTML();
    case 2: return brGrowHTML();
    case 3: return brSentenceHTML();
    case 4: return brParagraphHTML();
    case 5: return brQuestionsHTML();
  }
  return "";
}

/** כרטיס הפתיחה של הטקסט: כותרת, הסבר קצר וקפיצה ישר למדרגה שמתאימה. */
function brIntroHTML(){
  const t=BR.t;
  const ty=(window.TEXT_TYPES||{})[t.type]||["📄",""];
  const d=txDone(BR.id);
  return `<div class="card" style="text-align:center"><div style="font-size:3.5em">${ty[0]}</div><h2><bdi class="en">${t.t}</bdi></h2><p style="font-size:1.2em">${t.he} · ${ty[1]} · ${t.s.length} משפטים</p>
      ${sisSay("zrima",`נלך יחד בשש מדרגות קטנות. ${d?"כבר קראת את הטקסט הזה, וקריאה חוזרת היא בדיוק מה שבונה שטף 🌿":"אין צורך למהר."} אם בא לך, אפשר לקפוץ ישר למדרגה שמתאימה לך.`)}
      <div class="row"><button class="btn" data-act="brNextStep()">מתחילים בחימום מילים ←</button></div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{BR.step=3;brEnter()})}">ישר למשפט אחרי משפט</button><button class="btn ghost" data-act="${act(()=>{BR.step=4;brEnter()})}">ישר לכל הפסקה</button><button class="btn ghost" data-act="${act(()=>{BR.step=5;brEnter()})}">ישר לשאלות</button></div></div>`;
}

/** מדרגה 0, חימום מילים: כל מילה לבד עם מיקרופון ופירוש. null אם נגמרו המילים. */
function brWarmHTML(){
  const w=BR.warm[BR.wi]; if(!w){ brNextStep(); return null; }
  const he=heOf(w);
  return `<div class="card">${sisSay("zrima",`<b>חימום:</b> לפני שקוראים את הטקסט, פוגשים את המילים לבד. ככה בתוך המשפט כבר לא צריך לפענח, ונשאר כוח להבין. מילה ${BR.wi+1} מתוך ${BR.warm.length}.`)}
      <div style="text-align:center;direction:ltr">${BR.warm.map((x,i)=>`<span class="wchip ${i===BR.wi?"on":BR.okw.has(x)?"ok":""}">${x}</span>`).join("")}</div>
      ${w.length<=7&&!/[^a-z]/.test(w)?chunksHTML(w,"",true):`<div class="bigword">${w}</div>`}
      <div class="row">${micBtn(`brMicWord('${w}')`,"אני אומרת")}<button class="btn alt" data-act="speak('${w}',0.6)">🔊 איך זה נשמע</button><button class="btn ghost" data-act="speak('${w}',0.4)">🐢</button>${recBtn(()=>BR.warm[BR.wi])}</div>
      <div class="msg" id="msg"></div>
      <div class="mean">${meanBtn(w)} ${bankBtn(w)}</div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{if(BR.wi>0){BR.wi--;drawBR()}})}">→ הקודמת</button><button class="btn" data-act="${act((p0)=>{BR.okw.add(p0);BR.wi++;drawBR()}, w)}">${BR.wi===BR.warm.length-1?"סיימתי לחמם ←":"המילה הבאה ←"}</button></div></div>`;
}

/** מדרגה 1, צירופים: שתיים-שלוש מילים שנקראות כיחידה. null אם נגמרו הצירופים. */
function brPhrasesHTML(){
  const p=BR.phr[BR.pi]; if(!p){ brNextStep(); return null; }
  return `<div class="card">${sisSay("zrima",`<b>צירופים:</b> שתיים-שלוש מילים שהולכות יחד. העין קולטת אותן כיחידה אחת, כמו מילה ארוכה. צירוף ${BR.pi+1} מתוך ${BR.phr.length}.`)}
      <div class="rtext" style="text-align:center;font-size:2.4em" id="brs"><span class="phr">${brSpans(p)}</span></div>
      <div class="row">${micBtn(`brMicText()`)}<button class="btn alt" data-act="brSay(0.75)">🔊 להקשיב</button><button class="btn ghost" data-act="brSay(0.5)">🐢 לאט</button>${recBtn(()=>BR.phr[BR.pi])}</div>
      <div class="mean">${tsBtn(p,brSentHe(p))}</div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{if(BR.pi>0){BR.pi--;drawBR()}})}">→ הקודם</button><button class="btn" data-act="${act(()=>{BR.pi++;drawBR()})}">${BR.pi===BR.phr.length-1?"לשלב הבא ←":"הצירוף הבא ←"}</button></div></div>`;
}

/** מדרגה 2, משפט שגדל: בכל שורה נוסף חלק אחד למשפט. */
function brGrowHTML(){
  const g=BR.grow, n=BR.gi;
  return `<div class="card">${sisSay("zrima","<b>משפט שגדל:</b> בכל שורה נוסף חלק אחד, והחלק החדש מסומן. קוראים כל שורה מההתחלה. ככה המשפט הארוך נבנה לאט, בלי עומס.")}
      <div class="rtext pyr" id="brs">${g.slice(0,n+1).map((_,i)=>{ const line=g.slice(0,i+1).join(" "); const prev=g.slice(0,i).join(" ");
        return `<div class="${i===n?"cur":"done"}">${prev?`${prev} `:""}<span class="new">${g[i]}</span></div>`; }).join("")}</div>
      <div class="row">${micBtn(`brMicText('${n}')`)}<button class="btn alt" data-act="brSayLine(0.75)">🔊 השורה</button><button class="btn ghost" data-act="brSayLine(0.5)">🐢</button>${recBtn(()=>txPlain(BR.grow.slice(0,BR.gi+1).join(' ')))}</div>
      <div class="mean">${tsBtn(BR.grow.join(" "),brSentHe(g[0]))}</div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="${act(()=>{ if(n<g.length-1){BR.gi++;drawBR()} else brNextStep() })}">${n<g.length-1?"להוסיף חלק ←":"המשפט שלם! הלאה ←"}</button></div></div>`;
}

/** מדרגה 3, משפט אחרי משפט: המשפט הנוכחי מודגש והשאר מעומעמים או מוסתרים. */
function brSentenceHTML(){
  const t=BR.t;
  const r=rs(), i=BR.si, s=t.s[i];
  return `<div class="card">${sisSay("zrima",`<b>משפט אחרי משפט:</b> ${r.win==="hide"?"רק המשפט שלך גלוי":"המשפט שלך מודגש"}. ${BR.cue?"הקווים מחלקים אותו לחלקים קטנים.":""} משפט ${i+1} מתוך ${t.s.length}.`)}
      <div class="rtext" id="brs">${t.s.map((x,j)=>{ const cls=j===i?"cur":(r.win==="hide"?"gone":r.win==="dim"?"dim":"");
        return `<span class="rsent ${cls}" id="bs${j}">${j===i?brSpans(x[0],0,BR.cue):txPlain(x[0])}</span>`; }).join("")}</div>
      <div class="row">${micBtn(`brMicText()`)}<button class="btn alt" data-act="brSayHL(${i},0.75)">🔊 להקשיב</button><button class="btn ghost" data-act="brSayHL(${i},0.5)">🐢 לאט</button>
        <button class="btn ghost" data-act="${act(()=>{BR.cue=!BR.cue;drawBR()})}">${BR.cue?"בלי קווים":"עם קווים"}</button>${recBtn(()=>txPlain(BR.t.s[BR.si][0]))}</div>
      <div class="mean">${tsBtn(s[0],s[1])}</div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="msg" id="msg"></div><div id="chk"></div>
      <div class="row" id="nav3"><button class="btn ghost" data-act="${act(()=>{if(BR.si>0){BR.si--;drawBR()}})}">→ המשפט הקודם</button><button class="btn" data-act="brSentNext()">${i===t.s.length-1?"סיימתי את כל המשפטים ←":"המשפט הבא ←"}</button></div></div>`;
}

/** מדרגה 4, כל הפסקה עם סרגל צהוב והקראה, ומדידת זמן קריאה. */
function brParagraphHTML(){
  const t=BR.t;
  const runs=BR.runs;
  return `<div class="card">${sisSay("zrima",BR.mode==="full"
      ?`<b>הטקסט:</b> הפס הצהוב מראה איפה את. אפשר להקשיב, ואז לקרוא לבד.`
      :`<b>כל הפסקה:</b> כל משפט בשורה משלו. הפס הצהוב מראה איפה את, ואפשר להזיז אותו בכפתורים או בלחיצה על שורה. קוראים פעם אחת עם הפס ועם הקשבה, ואז עוד פעם לבד. כל קריאה חוזרת נעשית קלה יותר.`)}
      <div class="rtext" id="brs">${t.s.map((x,j)=>`<span class="rsent ${j===BR.ruler?"ruler":""}" id="bs${j}" data-act="${act((p0)=>{BR.ruler=p0;brRuler()}, j)}">${brSpans(x[0],j*100,false,true)}</span>`).join("")}</div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{BR.ruler=Math.max(0,BR.ruler-1);brRuler()})}">⬆️ שורה למעלה</button><button class="btn ghost" data-act="${act((p0)=>{BR.ruler=Math.min(p0,BR.ruler+1);brRuler()}, t.s.length-1)}">⬇️ שורה למטה</button></div>
      <div class="row"><button class="btn alt" data-act="brReadAll(0.75)">🔊 הקראה עם הדגשה</button><button class="btn ghost" data-act="brReadAll(0.55)">🐢 הקראה לאט</button>${micBtn("brMicRuler()","אני קוראת את השורה")}${recBtn(()=>txPlain(BR.t.s[BR.ruler][0]))}</div>
      <div class="mean"><button class="tiny tulib" data-act="tuliSentence(-2)">🐛 לא מבינה את השורה הצהובה? נשאל את טולי</button></div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="runs">${BR.t0?`<button class="btn" data-act="brStop()">⏹️ סיימתי לקרוא</button>`:`<button class="btn ghost" data-act="brStart()">⏱️ למדוד קריאה ${runs.length+1} (בלי לחץ)</button>`}
        ${runs.length?`<p>${runs.map((x,i)=>`קריאה ${i+1}: ${x.toFixed(0)} שניות`).join(" · ")}${runs.length>1&&runs[runs.length-1]<runs[0]?" 🌿 נעשה זורם יותר!":""}</p>`:""}</div>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="brNextStep()">לשאלות על הטקסט ←</button></div></div>`;
}

/** מדרגה 5, שאלות על הטקסט. null אם נגמרו השאלות (ואז הגשר מסתיים). */
function brQuestionsHTML(){
  const t=BR.t;
  const q=t.q[BR.qi];
  if(!q){ brFinish(); return null; }
  BR.tried=false;
  if(q[5]) return brSpecialHTML(q);   // סידור משפטים או משפט חסר (js/14c-question-types.js)
  const opts=(q[3]<0||q[0]==="נכון/לא")?q[2].map((o,i)=>[i,o]):shuffle(q[2].map((o,i)=>[i,o]));
  return `<div class="card"><span class="qtype">שאלה ${BR.qi+1} מתוך ${t.q.length} · ${q[0]}</span>
      ${sisSay("zrima",bidiT(q[1]))}
      <div class="row">${opts.map(([i,o])=>`<button class="opt ${/^[A-Za-z ,.'!?-]+$/.test(o)?"en":""}" data-act="brPick(this,${i})">${o}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div class="row" id="nx"></div>
      <details ${BR.peek?"open":""} data-toggle="${act((el)=>{BR.peek=el.open})}" style="margin-top:12px"><summary>📖 להציץ בטקסט</summary><div class="rtext" style="font-size:1.3em">${t.s.map(x=>`<span class="rsent">${txPlain(x[0])}</span>`).join("")}</div></details></div>`;
}
