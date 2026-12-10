/* 09-station-games.js: משחקים בתוך תחנה, מבחן וכללים לכל המשחקים.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- משחקים בתוך תחנה: SCOPE_W = מספר העולם של התחנה שממנה התחילו את המשחק (null = גן המשחקים הרגיל).
        כשהוא מוגדר, כל המשחקים לוקחים מילים רק מהשלבים של אותה תחנה ולא מכל מה שנלמד עד עכשיו. ---- */
let SCOPE_W=null;
/* בחירה של כמה תחנות יחד בגן המשחקים (מערך של מספרי עולמות, למשל [0,1,4]). null = אין. נקבע מ-js/18g-scope-picker.js.
   כשהוא מוגדר, כל המשחקים לוקחים מילים רק מהשלבים של התחנות האלה, גם אם עוד לא עשתה אותן. */
let SCOPE_SET=null;
/** האם המשחקים לוקחים מילים רק מתחנה אחת או מכמה תחנות שנבחרו (ולא מכל מה שלמדה). */
function scoped(){ return SCOPE_W!==null || !!SCOPE_SET; }
/** מספר העולם הגבוה ביותר בבחירה (לקביעת רמת קושי), או null כשאין בחירה. */
function scopeTop(){ return SCOPE_W!==null ? SCOPE_W : (SCOPE_SET ? Math.max(...SCOPE_SET) : null); }
/** כל השלבים שהתחילה או סיימה (ושלושת הראשונים), בלי קשר לתחנה. */
function learnedLevelsAll(){
  const done=new Set(save.done||[]), pos=save.pos||{}, st=save.stars||{};
  return LEVELS.filter(L=>L.ready && (done.has(L.id)||pos[L.id]||st[L.id]||["a","e","i"].includes(L.id)));
}
/** השלבים שהמשחקים לוקחים מהם מילים: בתוך תחנה רק של התחנה, אחרת כל מה שלמדה. */
function learnedLevels(){
  if(SCOPE_W!==null) return LEVELS.filter(L=>L.ready && L.world===SCOPE_W);
  if(SCOPE_SET) return LEVELS.filter(L=>L.ready && SCOPE_SET.includes(L.world));
  return learnedLevelsAll();
}
// קבוצות של מילים דומות לבלונים, בתחנה: מתוך שאלות ההקשבה של השלבים (מילה מהתחנה ושתי מילים שדומות לה בכתיב)
function scopeGroups(){
  const gs=[], seen=new Set();
  learnedLevels().forEach(L=>(L.listen||[]).forEach(q=>{ const g=q[1].slice(), k=g.join("-"); if(g.length>=2 && !seen.has(k)){ seen.add(k); g.target=q[0]; gs.push(g); } }));
  return gs;
}
// פירמידת משפט בתחנה: רק משפטים שכל מילה בהם כבר ניתנת לקריאה בתחנה הזאת או בתחנות שלפניה
function pyramidPool(){
  if(SCOPE_W===null && !SCOPE_SET) return PYRAMIDS;
  const worlds = SCOPE_W===null ? SCOPE_SET : null;   // כמה תחנות שנבחרו, או null: תחנה אחת וכל מה שלפניה
  const ok=new Set(SIGHT);
  LEVELS.filter(L=>L.ready && (worlds ? worlds.includes(L.world) : L.world<=SCOPE_W)).forEach(L=>{
    (L.words||[]).forEach(w=>ok.add(w[0].toLowerCase())); (L.ladder||[]).forEach(w=>ok.add(w)); (L.listen||[]).forEach(q=>q[1].forEach(w=>ok.add(w)));
    (L.reads||[]).concat(L.para||[]).forEach(r=>r[0].toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).forEach(w=>{ if(w) ok.add(w.replace(/'s$/,"")); }));
  });
  const base=PYRAMIDS.filter(p=>p.l[p.l.length-1].toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).filter(Boolean).every(w=>ok.has(w.replace(/'s$/,""))||isCVC(w)));
  return base.concat(worlds ? worlds.flatMap(w=>stationPyramids(w)) : stationPyramids(SCOPE_W));
}
// פירמידות נוספות מתוך הטקסטים של התחנה עצמה (16.11.2026): כל משפט של 3 עד 6 חלקים נבנה חלק אחרי חלק.
// הטקסטים של כל תחנה נבדקו שהם בנויים רק מצלילים שכבר נלמדו, ולכן גם הפירמידות מתאימות לרמה.
function stationPyramids(w){
  const out=[], seen=new Set();
  (window.TEXTS||[]).filter(t=>t.w===w).forEach(t=>(t.s||[]).forEach(s=>{
    const parts=s[0].split("/").map(x=>x.trim()).filter(Boolean);
    if(parts.length<3 || parts.length>6 || /:$/.test(parts[0]) || seen.has(s[0])) return;
    seen.add(s[0]);
    const l=parts.map((_,i)=>parts.slice(0,i+1).join(" ").replace(/[,;:]$/,""));
    out.push({l, cue:s[0], he:s[1]});
  }));
  return out;
}
const chantFits = c => {
  if(SCOPE_W!==null) return c.w===SCOPE_W || (SCOPE_W===0.5 && c.w===4);
  if(SCOPE_SET) return SCOPE_SET.includes(c.w) || (SCOPE_SET.includes(0.5) && c.w===4);
  return true;
};
// האם המשחק מתאים לתחנה הזאת? w הוא מספר עולם, או מערך של כמה עולמות. (אם אין מספיק מילים או תמונות, המשחק לא מוצג בה, וממשיך להיות בגן המשחקים)
function gameFits(id, w){
  const keep=SCOPE_W, keepSet=SCOPE_SET, multi=Array.isArray(w);
  SCOPE_W = multi ? null : w; SCOPE_SET = multi ? w : null;
  const hasShortVowels = multi ? w.includes(0) : w===0, notFirst = multi || w>0;
  try{
    switch(id){
      case "missing": case "baskets": return hasShortVowels;  // משחקי תנועות קצרות: רק כשהעולם של התנועות הקצרות נבחר
      case "grammar": return false;                           // דקדוק כללי: לא קשור למילים של תחנה
      case "memory": return picWords().length>=6;
      case "build": return picWords().length>=5;
      case "balloons": return notFirst ? scopeGroups().length>=4 : true;
      case "snakes": return learnedWords().size>=12;
      case "pyramid": return pyramidPool().length>=1;
      case "chain": return chainPairs().pairs.length>=6;
      case "sbox": return sboxPool().length>=6;
      case "sort": return learnedLevels().filter(L=>L.words&&L.words.length>=4&&!/^r\d|heart/.test(L.id)).length>=2;
      case "chants": return (window.CHANTS||[]).some(chantFits);
      default: return true;
    }
  } finally { SCOPE_W=keep; SCOPE_SET=keepSet; }
}
/** קבוצת המילים שהכירה, בתוך תחנה או בכל המשחק. */
function learnedWords(){
  const s=new Set();
  // בתוך תחנה: המילים של היחידות בתחנה, וגם מילות ההקשבה והסולם שלהן (מאז 16.11.2026 כולן עונות לחוק של היחידה).
  // יחידות "מילים שזוכרים בעל פה" לא נכנסות, כי בשאלות שלהן יש בכוונה מילים להשוואה מתחנות אחרות.
  learnedLevels().forEach(L=>{ L.words.forEach(w=>s.add(w[0])); if(SCOPE_W===null || !/^heart/.test(L.id)){ (L.ladder||[]).forEach(w=>s.add(w)); (L.listen||[]).forEach(q=>q[1].forEach(w=>s.add(w))); } });
  return s;
}
const isCVC = w => /^[^aeiou][aeiou][^aeiouy]$/.test(w);
/** בודק שכל מילה בקבוצה g פשוטה (עיצור-תנועה-עיצור) או כבר נלמדה. */
function okGroup(g){ const s=learnedWords(); return g.every(w=>isCVC(w)||s.has(w)); }
/** מחזיר פירוש בעברית למילה w מהבנק, מהטקסט הפתוח או מרשימות המילים של המשחק. */
/** פירוש מילה: קודם המילה כמו שהיא, ואם אין, צורה של מילה מוכרת (רבים, עבר, ing...) דרך formHe (18v-word-forms.js). */
function heOf(w){ return heOfExact(w) || (window.formHe ? formHe(w) : ""); }
/** פירוש של המילה בדיוק כמו שהיא כתובה, בלי ניחוש צורות. */
function heOfExact(w){
  if(save.bankHe && save.bankHe[w]) return save.bankHe[w];
  if(window.BR && BR.t && BR.t.gl && BR.t.gl[w]) return BR.t.gl[w];
  for(const L of Object.values(window.VOCAB||{})){ const f=L.find(v=>v[0]===w); if(f) return f[1]; }
  for(const L of LEVELS){ if(L.words){ const f=L.words.find(x=>x[0]===w); if(f) return f[1]; } }
  return TWIN_HE[w] || SENT_HE[w] || "";
}
function allKnown(){ // כל המילים שהמשחק מכיר: לחיפוש לפי עברית ולמסיחים במבחן
  const m={}; LEVELS.forEach(L=>L.words&&L.words.forEach(([w,h])=>m[w]=h));
  Object.assign(m,TWIN_HE); Object.keys(SENT_HE).forEach(k=>{ if(!m[k]&&k.length>2) m[k]=SENT_HE[k]; });
  return m;
}
const bank = ()=> (save.bank = save.bank||[]);
const inBank = w => bank().some(b=>b.w===w);
/** מוסיף מילה לבנק המילים האישי (עם פירוש), ומחזיר מילה שסומנה "למדתי" לתרגול. */
function addToBank(w, he){
  w=strip(w); if(!w) return;
  save.bankDone=(save.bankDone||[]).filter(b=>b.w!==w); // מילה שסומנה "למדתי" ונכנסת שוב: חוזרת לתרגול
  if(!inBank(w)) bank().push({w, he: he||heOf(w), lvl:0});
  persist(); refreshBankBtns(w);
}
// לחיצה שנייה על "✓ בבנק" מוציאה את המילה (למשל אם נכנסה בטעות)
function removeFromBank(w){
  const i=bank().findIndex(b=>b.w===w); if(i>=0) bank().splice(i,1);
  persist(); refreshBankBtns(w); toast(`<bdi>${w}</bdi> יצאה מהבנק`);
}
/** מצייר מחדש את כפתורי הבנק של המילה w בכל מקום שמופיעים. */
function refreshBankBtns(w){
  document.querySelectorAll(`[data-bank="${w}"]`).forEach(b=>{ const t=document.createElement("div"); t.innerHTML=bankBtn(w); b.replaceWith(t.firstChild); });
}
// "למדתי": המילה יוצאת מהחזרות ונשמרת ברשימת המילים שלמדתי. אפשר להחזיר אותה
function graduate(i){
  const b=bank().splice(i,1)[0]; if(!b) return;
  save.bankDone=save.bankDone||[]; save.bankDone.push({w:b.w,he:b.he,day:new Date().toISOString().slice(0,10)});
  persist(); earn(1); toast(`🎓 כל הכבוד! <bdi>${b.w}</bdi> עברה למילים שלמדתי`); showBank();
}
/** מחזיר מילה מרשימת "למדתי" אל הבנק לתרגול. */
function ungraduate(i){
  const b=(save.bankDone||[]).splice(i,1)[0]; if(!b) return;
  if(!inBank(b.w)) bank().push({w:b.w,he:b.he,lvl:1});
  persist(); showBank();
}
// מילים שנועה ביקשה בצ'אט להכניס לבנק. נכנסות פעם אחת, ואם תמחק אותן הן לא יחזרו
const PRESET_BANK = [
  {w:"jab", he:"דקירה, מכה קצרה"},
  {w:"ham", he:"בשר חזיר"}
];
/** מוסיף לבנק את המילים המוכנות מראש, פעם אחת לכל מילה. */
function applyPresets(){
  save.presetsDone = save.presetsDone || [];
  PRESET_BANK.forEach(p=>{
    if(save.presetsDone.includes(p.w)) return;
    if(!inBank(p.w)) bank().push({w:p.w, he:p.he, lvl:0});
    else { const b=bank().find(b=>b.w===p.w); if(!b.he) b.he=p.he; }
    save.bankHe=save.bankHe||{}; save.bankHe[p.w]=p.he;
    save.presetsDone.push(p.w);
  });
  persist();
}
/** כפתור הוספה לבנק המילים, או "בבנק" (עם הוצאה) אם המילה כבר שם. */
function bankBtn(w){ return inBank(w) ? `<button class="tiny" data-bank="${w}" data-act="removeFromBank('${w}')" title="לחיצה מוציאה את המילה מהבנק">✓ בבנק · ✖ להוציא</button>` : `<button class="tiny" data-bank="${w}" data-act="addToBank('${w}')">➕ לבנק המילים</button>`; }
// לחיצה על מילה במשפט: משמיעה, מראה פירוש ומציעה להוסיף לבנק
function wordTip(w){
  speak(w,0.7);
  const he=heOf(w);
  setMsg(`<bdi>${w}</bdi>${he?" = "+he:""} &nbsp; ${bankBtn(w)}`,"");
}
/** כרטיס בנק המילים במפה: כמה מילים יש וכמה כבר יושבות טוב. */
function bankCard(){
  const n=bank().length, learned=bank().filter(b=>b.lvl>=3).length;
  return `<div class="card">${owlSay(`<b>📒 בנק המילים שלי</b>: ${n} מילים${n?`, ${learned} מהן כבר יושבות טוב`:""}.<br>כל מילה שלא הכרת, לחצי עליה "➕ לבנק". כאן מתרגלים אותן לאט לאט עד שהן נדבקות.`)}
    <div class="row"><button class="btn" data-act="showBank()">📒 לבנק המילים</button>${n?`<button class="btn alt" data-act="startQuiz()">✏️ מבחן קצר</button>`:""}</div></div>`;
}
/** מציג את בנק המילים האישי: רשימה עם הקשבה, הוצאה והוספה ידנית. */
function showBank(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const rows = bank().map((b,i)=>`<div class="twinrow" style="border-bottom:1px solid var(--line);padding-bottom:8px">
      <button class="anc" data-act="speak('${b.w}',0.6)">🔊 <bdi>${b.w}</bdi></button>
      ${b.he?`<span>${A11y.escapeHtml(b.he)}</span>`:`<input class="inp" placeholder="מה זה בעברית?" aria-label="התרגום לעברית" data-change="${act((p0, el)=>{bank()[p0].he=el.value;persist()}, i)}">`}
      <span title="כמה היא כבר יושבת" style="color:#8a6400">${"●".repeat(b.lvl)}${"○".repeat(3-b.lvl)}</span>
      <button class="tiny" style="${b.lvl>=3?"background:#2e9e5a;color:#fff;border-color:#2e9e5a;font-weight:bold":""}" data-act="graduate(${i})" title="המילה יוצאת מהחזרות">🎓 למדתי</button>
      <button class="tiny" data-act="${act((p0)=>{bank().splice(p0,1);persist();showBank()}, i)}" title="להוציא מהבנק, למשל אם נכנסה בטעות">✖ להוציא</button></div>`);
  const done=save.bankDone||[], ripe=bank().filter(b=>b.lvl>=3).length;
  const doneList = done.length ? `<details style="margin-top:18px"><summary style="cursor:pointer;font-size:1.1em;font-weight:bold">🎓 מילים שכבר למדתי: ${done.length}</summary>
      <p class="hint" style="text-align:right">הן לא מופיעות יותר בחזרות. אם מילה נשכחה, אפשר להחזיר אותה לתרגול.</p>
      ${done.map((b,i)=>`<div class="twinrow"><button class="anc" data-act="speak('${b.w}',0.6)">🔊 <bdi>${b.w}</bdi></button><span>${A11y.escapeHtml(b.he||"")}</span>
        <button class="tiny" data-act="ungraduate(${i})">↩ להחזיר לתרגול</button></div>`).join("")}</details>` : "";
  $app.innerHTML = `<div class="card">${owlSay("<b>📒 בנק המילים שלי.</b> העיגולים מראים כמה המילה כבר יושבת: ○○○ חדשה, ●●● יושבת טוב.")}
    <details class="moreList"><summary>➕ עוד על "למדתי"</summary><p>מילה שיושבת טוב אפשר לסמן <b>🎓 למדתי</b>, והיא תצא מהחזרות. כך הבנק נשאר קל, ויש מקום למילים חדשות.</p></details>
    ${ripe?`<div class="arbox" style="font-size:1.05em">🌟 ${ripe} מילים כבר יושבות טוב (●●●). הכפתור <b>🎓 למדתי</b> ${ripe===1?"שלה":"שלהן"} צבוע בירוק.</div>`:""}
    ${foldList(rows,10,"מילים")||'<p class="hint">הבנק עוד ריק. במשחק, לחצי "➕ לבנק" ליד מילה שלא הכרת, או הוסיפי כאן למטה.</p>'}
    ${doneList}
    <h3 style="margin-top:22px">הוספת מילה בעצמי</h3>
    <p class="hint" style="text-align:right">אפשר לכתוב רק בעברית (למשל "ברז"), ואם אני מכיר את המילה אמצא אותה באנגלית. אפשר גם רק באנגלית, או את שתיהן.</p>
    <div class="row" style="justify-content:flex-start;align-items:center">
      <input id="bkHe" class="inp" placeholder="ברז" aria-label="המילה בעברית"><input id="bkEn" class="inp en" placeholder="tap" aria-label="המילה באנגלית">
      <button class="btn alt" data-act="manualAdd()">➕ הוספה</button></div>
    <div class="msg soft" id="msg"></div>
    <div class="row">${bank().length?`<button class="btn alt" data-act="startQuiz()">✏️ מבחן קצר</button>`:""}<button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div></div>`;
  window.scrollTo(0,0);
}
/** מוסיף לבנק מילה שהוקלדה בטופס. אם הוקלד רק הפירוש בעברית, מחפש את המילה האנגלית שלו. */
function manualAdd(){
  const he=document.getElementById("bkHe").value.trim(); let en=strip(document.getElementById("bkEn").value);
  const known=allKnown();
  if(!en && he){ en = Object.keys(known).find(k=>known[k].split(/[\s,/]+/).includes(he) || known[k]===he) || ""; }
  if(!en){ setMsg(he?`לא מצאתי את "${A11y.escapeHtml(he)}" באנגלית. כתבי גם את המילה באנגלית (אפשר לשאול את תמר).`:"כתבי מילה.","soft"); return; }
  addToBank(en, he || known[en] || "");
  if(he){ save.bankHe=save.bankHe||{}; save.bankHe[en]=he; persist(); }
  showBank();
}
