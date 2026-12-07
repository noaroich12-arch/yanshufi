/* 14c-question-types.js: סוגי שאלות חדשים בשלב "שאלות על הטקסט" (שלב 3 בתוכנית).
   1. איפה כתוב: אחרי תשובה נכונה בשאלת נכון/לא נכון עם q[4] (מספר משפט), מבקשים ללחוץ על המשפט שמראה את התשובה.
   2. סידור משפטים (q[5]==="order"): q[2] = המשפטים לפי הסדר הנכון, מוצגים בבלבול ולוחצים לפי הסדר.
   3. משפט חסר (q[5]==="gap"): q[2] = [המשפט החסר, שגוי, שגוי], q[6] = מספר המשפט שהוסר מהטקסט.
   מבנה שאלה: [תווית, שאלה, אפשרויות, תשובה, משפט-הוכחה, סוג-מיוחד, מקום-חסר]. סקריפט רגיל, נטען אחרי 14b. */

/** כפתור "השאלה הבאה" או "סיום" אחרי תשובה נכונה. */
function brNextHTML(){
  return `<button class="btn" data-act="${act(()=>{BR.qi++;drawBR()})}">${BR.qi===BR.t.q.length-1?"סיום ←":"השאלה הבאה ←"}</button>`;
}
/** מוסיף כוכב ורושם שאלה שנענתה. נקודה רק אם לא טעתה קודם. */
function brCountDone(){ if(!BR.tried){ BR.good++; earn(1); } BR.total++; }
/** רושם טעות: בפעם הראשונה בשאלה בלבד נספרת. */
function brCountMiss(){ if(!BR.tried) BR.total++; BR.tried=true; bad(); }
/** כותרת הכרטיס של שאלה: "שאלה 3 מתוך 5 · סוג". */
function brQHead(q){ return `<span class="qtype">שאלה ${BR.qi+1} מתוך ${BR.t.q.length} · ${q[0]}</span>`; }
/** שאלות מיוחדות מנותבות לפי q[5]. */
function brSpecialHTML(q){ return q[5]==="order"?brOrderHTML(q):brGapHTML(q); }

/* ---------- 1. איפה כתוב ---------- */

/** אחרי תשובה נכונה: מציג את משפטי הטקסט, והיא לוחצת על זה שמראה את התשובה. */
function brShowWhere(ev){
  BR.wt=0;
  document.getElementById("nx").innerHTML=`<div class="where"><p><b>איפה זה כתוב?</b> לחצי על המשפט שמראה את התשובה.</p>
    ${BR.t.s.map((x,j)=>`<button class="opt en" data-act="${act((jj,el)=>brWherePick(el,jj,ev),j)}">${txPlain(x[0])}</button>`).join("")}</div>`;
}
/** בחירת משפט: נכון = כוכב נוסף וממשיכים. אחרי שתי טעויות מראים את המשפט הנכון. */
function brWherePick(el,j,ev){
  const all=[...document.querySelectorAll(".where .opt")];
  const done=()=>{ all.forEach(o=>o.disabled=true); document.getElementById("nx").insertAdjacentHTML("beforeend",`<div class="row">${brNextHTML()}</div>`); };
  if(j===ev){ el.classList.add("right"); earn(1); setMsg("כן, בדיוק שם כתוב 🌟 מצאת הוכחה בטקסט.","good"); done(); return; }
  el.classList.add("wrong"); el.disabled=true; BR.wt++; bad();
  if(BR.wt>=2){ all[ev].classList.add("right"); setMsg("זה המשפט שמראה את התשובה. כך מחפשים הוכחה בטקסט.","soft"); done(); }
  else setMsg("לא במשפט הזה. אפשר לנסות משפט אחר.","soft");
}

/* ---------- 2. סידור משפטים ---------- */

/** מצייר שאלת סידור: המשפטים בבלבול, ולוחצים עליהם לפי הסדר. */
function brOrderHTML(q){
  BR.ord={next:0,n:q[2].length};
  const items=shuffle(q[2].map((s,i)=>[i,s]));
  return `<div class="card">${brQHead(q)}${sisSay("zrima",bidiT(q[1]))}
    <div class="row ordlist">${items.map(([i,s])=>`<button class="opt en" data-act="${act((ii,el)=>brOrderPick(el,ii),i)}"><b class="ordn"></b>${txPlain(s)}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** לחיצה על משפט: אם זה הבא בתור הוא מקבל מספר, אחרת מסמנים ברכות ונשארים באותו מקום. */
function brOrderPick(el,i){
  const o=BR.ord;
  if(i!==o.next){ el.classList.add("wrong"); setTimeout(()=>el.classList.remove("wrong"),700); brCountMiss(); setMsg("לא בדיוק. איזה משפט בא קודם? אפשר לחשוב איך זה מתחיל.","soft"); return; }
  o.next++; el.classList.add("right"); el.disabled=true; el.querySelector(".ordn").textContent=o.next+". ";
  if(o.next<o.n){ setMsg("נכון. ומה בא אחר כך?","good"); return; }
  brCountDone(); setMsg(praise()+" סידרת את כל המשפטים.","good");
  document.getElementById("nx").innerHTML=brNextHTML();
}

/* ---------- 3. משפט חסר ---------- */

/** מצייר את הטקסט עם חור במקום משפט אחד, ושלוש אפשרויות להשלמה. */
function brGapHTML(q){
  const j=q[6], opts=shuffle(q[2].map((o,i)=>[i,o]));
  const body=BR.t.s.map((x,k)=>k===j?`<span class="rsent gapslot" id="gapslot">❓ ______</span>`:`<span class="rsent">${txPlain(x[0])}</span>`).join(" ");
  return `<div class="card">${brQHead(q)}${sisSay("zrima",bidiT(q[1]))}
    <div class="rtext" style="font-size:1.3em">${body}</div>
    <div class="row">${opts.map(([i,o])=>`<button class="opt en" data-act="${act((ii,el)=>brGapPick(el,ii,q),i)}">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** בחירת משפט להשלמה: נכון = המשפט נכנס לחור. שגוי = אפשר לנסות שוב. */
function brGapPick(el,i,q){
  if(i!==0){ el.classList.add("wrong"); el.disabled=true; brCountMiss(); setMsg("לא מתאים. קוראים את המשפט שלפני החור ואת זה שאחריו, ומחפשים מה מחבר ביניהם.","soft"); return; }
  el.classList.add("right"); brCountDone(); setMsg(praise()+" המשפט מתאים בדיוק.","good");
  document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
  const slot=document.getElementById("gapslot"); if(slot){ slot.textContent=q[2][0]; slot.classList.add("gapfilled"); }
  document.getElementById("nx").innerHTML=brNextHTML();
}
