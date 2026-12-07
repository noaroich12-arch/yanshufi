/* 18k-station-test.js: מבחן סיום תחנה (שלב 4.1 בתוכנית). 12 שאלות מהמילים והמשפטים של התחנה:
   מה המילה אומרת, איך אומרים בעברית, איזו מילה שמעת, והשלמת משפט. בסוף: ציון ורשימת מילים חלשות שאפשר להוסיף לבנק.
   התוצאה נשמרת ב-save.stTest[מזהה תחנה] = {last, best, n, weak, date}. סקריפט רגיל (לא מודול). נטען אחרי 18j. */

const ST_TOTAL = 12;
let ST = null;

/** מילים עם פירוש בעברית של תחנה c: [מילה, פירוש]. תחנה מתקדמת לוקחת מרשימת המילים שלה. */
function stWords(c){
  if(c.adv) return ((window.VOCAB||{})[c.id]||[]).filter(v=>v[0]&&v[1]).map(v=>[v[0],v[1]]);
  const seen=new Set(), out=[];
  chLevels(c).forEach(([L])=>(L.words||[]).forEach(w=>{ if(w[1] && !seen.has(w[0])){ seen.add(w[0]); out.push([w[0],w[1]]); } }));
  return out;
}
/** משפטים מהתחנה שבהם מילה מרשימת התחנה מוחלפת בחור: [{s: משפט עם ____, ans: המילה, he: תרגום המשפט}]. התרגום מבטיח שיש רק תשובה אחת מתאימה. */
function stGapItems(c, words){
  const set=new Set(words.map(w=>w[0].toLowerCase()));
  const src=c.adv
    ? (window.TEXTS||[]).filter(t=>t.w===c.w).flatMap(t=>t.s.map(s=>[txPlain(s[0]),s[1]]))
    : chLevels(c).flatMap(([L])=>(L.reads||[]).concat(L.para||[]).map(r=>[r[0],r[1]]));
  const out=[];
  src.forEach(([s,he])=>{
    if(!he) return;
    const toks=s.match(/[A-Za-z]+/g)||[]; if(toks.length<3 || toks.length>14) return;
    const hit=toks.find(t=>t.length>2 && set.has(t.toLowerCase())); if(!hit) return;
    out.push({s:s.replace(new RegExp("\\b"+hit+"\\b"),"____"), ans:hit.toLowerCase(), he});
  });
  return out;
}
/** שתי תשובות שגויות מרשימת המילים: ערכים שונים בשדה field (0 = מילה, 1 = פירוש). */
function stWrong(words, right, field){
  const out=[], seen=new Set([right]);
  shuffle(words).forEach(w=>{ if(out.length<2 && !seen.has(w[field])){ seen.add(w[field]); out.push(w[field]); } });
  return out;
}
/** שאלה אחת על המילה w=[מילה, פירוש] מסוג t (en2he, he2en, ear או gap). gaps = משפטים עם חור (נצרכים מהסוף). */
function stItem(words, w, t, gaps){
  if(t==="gap"){ const g=gaps.pop(); if(g) return {t,g,opts:shuffle([g.ans,...stWrong(words,g.ans,0)])}; t="en2he"; }
  const f=t==="en2he"?1:0, right=w[f];
  return {t,w:w[0],he:w[1],ans:right,opts:shuffle([right,...stWrong(words,right,f)])};
}
/** בונה את שאלות המבחן של תחנה c, או null אם אין מספיק מילים. */
function stBuild(c){
  const words=stWords(c); if(words.length<8) return null;
  const gaps=shuffle(stGapItems(c,words)), types=["en2he","gap","ear","he2en"];
  return {words, items:shuffle(words).slice(0,ST_TOTAL).map((w,i)=>stItem(words,w,types[i%4],gaps))};
}
/** פותח את מבחן תחנה id. */
function startStationTest(id){
  const c=CHAPTERS.find(x=>x.id===id); if(!c){ goMap(); return; }
  const b=stBuild(c); if(!b){ showStation(id,true); return; }
  ST={id,c,items:b.items,i:0,good:0,weak:[],tried:false,title:"מבחן תחנה",backLabel:"לתחנה",back:()=>showStation(id,true),endFn:stEndHTML};
  drawStationTest();
}
/** מצייר את השאלה הנוכחית, ובסוף את הסיכום. */
function drawStationTest(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const n=ST.items.length, nav=`<div class="nav"><button class="small" data-act="${act(()=>ST.back())}">→ ${ST.backLabel}</button><span class="hint">${ST.title} · ${Math.min(ST.i+1,n)} מתוך ${n}</span><span></span></div><div class="progress"><div style="width:${Math.round(100*ST.i/n)}%"></div></div>`;
  if(ST.i>=n){ $app.innerHTML=nav+ST.endFn(); window.scrollTo(0,0); return; }
  const it=ST.items[ST.i]; ST.tried=false;
  const ask = it.t==="en2he" ? owlSay(`קראי את המילה. <b>מה היא אומרת?</b>`)+`<div class="bigword">${it.w}</div><div class="row"><button class="btn alt" data-act="${act(()=>speak(it.w,0.6))}">🔊</button></div>`
    : it.t==="he2en" ? owlSay(`איך אומרים באנגלית: <b>${it.he}</b>?`)
    : it.t==="ear" ? owlSay("👂 הקשיבי. <b>איזו מילה שמעת?</b>")+`<div class="row"><button class="btn alt" data-act="${act(()=>speak(it.w,0.6))}">🔊 שוב</button></div>`
    : owlSay("איזו מילה חסרה במשפט? התרגום יעזור.")+`<div class="rtext" style="font-size:1.5em;text-align:center">${it.g.s}</div><p class="hint" style="text-align:center">${it.g.he}</p>`;
  const en = it.t!=="en2he";
  $app.innerHTML=nav+`<div class="card">${ask}<div class="row">${it.opts.map(o=>`<button class="opt ${en?"en":""}" data-act="${act((ok,el)=>stPick(el,ok),o===(it.ans||it.g.ans))}">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  if(it.t==="ear") setTimeout(()=>speak(it.w,0.6),350);
  window.scrollTo(0,0);
}
/** תשובה במבחן: נכון בניסיון ראשון נספר. טעות מסמנת את המילה כחלשה, ואפשר לנסות שוב. */
function stPick(b,ok){
  const it=ST.items[ST.i], word=it.w||it.g.ans;
  if(ok){
    b.classList.add("right"); it.first=!ST.tried; if(!ST.tried){ ST.good++; earn(1); srsRecord(it.w||it.g.ans,true); }
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    setMsg(`נכון! 🌟 <bdi>${word}</bdi>${it.he?" = "+it.he:""}`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{ST.i++;drawStationTest()})}">${ST.i===ST.items.length-1?"לסיכום ←":"הבא ←"}</button>`;
  } else {
    b.classList.add("wrong"); b.disabled=true; bad();
    if(!ST.tried){ if(!ST.weak.includes(word)) ST.weak.push(word); srsRecord(word,false); confRecord(it.ans||it.g.ans,b.textContent.trim()); }
    ST.tried=true; setMsg("לא בדיוק. אפשר לנסות שוב. אין בעיה לטעות, כך לומדים.","soft");
  }
}
/** סיכום המבחן: ציון, מילים חלשות, ושמירת התוצאה. */
function stEndHTML(){
  const n=ST.items.length, r=(save.stTest=save.stTest||{}), old=r[ST.id], first=!old;
  r[ST.id]={last:ST.good,n,best:Math.max(ST.good,old?old.best:0),weak:ST.weak.slice(),date:dayNum()};
  persist(); if(first) earn(3,true);
  const he=Object.fromEntries(stWords(ST.c)), weak=ST.weak;
  const bankBtnHTML = weak.length ? `<button class="btn alt" data-act="${act(()=>{weak.forEach(w=>addToBank(w,he[w]));toast("המילים נוספו לבנק 📒")})}">📒 להוסיף את המילים החלשות לבנק</button>` : "";
  return `<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉📝</div>
    <h2>${ST.good} מתוך ${n}</h2>
    <p>${ST.good>=n*0.8?"איזה יופי! התחנה הזאת כבר אצלך.":"כל הכבוד על ההשקעה. אפשר לחזור על התחנה ולנסות שוב מתי שנוח."}${first?" +3 ⭐ על המבחן הראשון.":""}</p>
    ${weak.length?`<div class="howbox"><b>מילים שכדאי לחזק:</b><p style="line-height:2">${weak.map(w=>`<bdi class="en">${w}</bdi>${he[w]?` = ${he[w]}`:""}`).join("<br>")}</p></div>`:"<p>לא נמצאו מילים לחיזוק. 🌟</p>"}
    <div class="row">${bankBtnHTML}<button class="btn" data-act="${act(()=>startStationTest(ST.id))}">✏️ מבחן חדש</button><button class="btn ghost" data-act="${act(()=>showStation(ST.id,true))}">→ לתחנה</button></div></div>`;
}
/** כרטיס "מבחן סיום תחנה" בדף התחנה (ריק לתחנות בלי מספיק מילים). */
function stTestCard(c){
  if(c.kind==="letters" || c.future || stWords(c).length<8) return "";
  const r=(save.stTest||{})[c.id];
  return `<div class="card" style="text-align:center">${owlSay("<b>מבחן סיום תחנה</b> 📝 12 שאלות קצרות על המילים והמשפטים של התחנה. בלי שעון, ובסוף רואים אילו מילים כדאי לחזק.")}
    ${r?`<p class="hint">בפעם האחרונה: ${r.last} מתוך ${r.n}. הכי טוב: ${r.best}.</p>`:""}
    <div class="row"><button class="btn alt" data-act="${act(()=>startStationTest(c.id))}">📝 למבחן התחנה</button></div></div>`;
}
