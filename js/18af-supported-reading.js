/* 18af-supported-reading.js: קריאה עם תמיכה (שלב 14.7 בתוכנית עבודה 2). שלושה אופנים על טקסט קיים מ-TEXTS:
   יחד (האתר קורא לאט, והיא קוראת איתו), הד (האתר קורא משפט ואחריו היא), ותפקידים בדיאלוג (היא קוראת דמות אחת והאתר את האחרות).
   משפט הוא s[0] של שורה בטקסט, בלי הקווים המסמנים ביטויים. SUP = המצב הנוכחי. נכנסים מ"הזיכרון שלי" (18ag). אין ציון. */
let SUP = null;
/** שורות הטקסט כמשפטים נקיים: [{line, who}]. who = שם הדובר בדיאלוג (לפני הנקודתיים), או "". */
function srLines(t){
  return t.s.map(s=>{ const line=s[0].replace(/\s*\/\s*/g," ").replace(/\s+/g," ").trim(), m=/^([A-Z][A-Za-z.\s]{0,14}):\s*(.+)$/.exec(line);
    return {line:m?m[2]:line, who:m?m[1].trim():"", full:line}; });
}
/** מסך בחירת טקסט ואופן. */
function showSupported(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  const ts=(window.TEXTS||[]).filter(t=>t.s&&t.s.length>=3&&t.s.length<=14), talks=ts.filter(t=>t.type==="talk");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">קריאה עם תמיכה</span><span></span></div>
    <div class="card">${owlSay("אפשר לקרוא ביחד עם האתר, אחריו, או כמו בהצגה: את קוראת דמות אחת והאתר את השנייה. אין ציון 🎭")}
      <h3>בדיאלוג: אני קוראת דמות אחת</h3><div class="tiles">${talks.map(t=>`<button class="tile" style="background:#e9f7ec" data-act="srStart('${t.id}','role')"><span class="e">🎭</span><b>${t.t}</b><span class="hint">${t.he}</span></button>`).join("")||"<p>אין דיאלוגים</p>"}</div>
      <h3>בטקסט רגיל: ביחד או בהד</h3><div class="tiles">${ts.filter(t=>t.type!=="talk").slice(0,18).map(t=>`<button class="tile" style="background:#fff4e2" data-act="srStart('${t.id}','echo')"><span class="e">📖</span><b>${t.t}</b><span class="hint">${t.he}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל קריאה. mode: role, echo או shared. בתפקידים מבקשים קודם לבחור דמות. */
function srStart(id,mode){
  const t=(window.TEXTS||[]).find(x=>x.id===id); if(!t){ showSupported(); return; }
  SUP={t,mode,i:0,lines:srLines(t),role:""};
  if(mode==="role"){ const who=[...new Set(SUP.lines.map(l=>l.who).filter(Boolean))];
    if(who.length<2){ SUP.mode="echo"; } else { drawSrRole(who); return; } }
  drawSr();
}
/** בחירת דמות. */
function drawSrRole(who){
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showSupported()">→ לבחירה</button><span class="hint">${SUP.t.t}</span><span></span></div>
    <div class="card">${owlSay("איזו דמות את רוצה לקרוא? האתר יקרא את השאר 🎭")}<div class="row">${who.map(w=>`<button class="btn" data-act="${act((x)=>{SUP.role=x;SUP.i=0;drawSr();},w)}">${w}</button>`).join("")}</div></div>`;
}
/** מצייר את הרשימה עם השורה הנוכחית מסומנת, ואת הכפתורים לפי האופן. */
function drawSr(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const S=SUP, L=S.lines;
  if(S.i>=L.length){ earn(2); gameEnd("zrima","showSupported()",0,0,`<p>קראנו ביחד את <b>${S.t.t}</b>. כל הכבוד 🎭</p>`); return; }
  const cur=L[S.i], mine=S.mode==="role" && cur.who===S.role;
  const rows=L.map((l,k)=>`<p style="margin:6px 0;padding:6px 10px;border-radius:10px;${k===S.i?"background:#fff2b8;border:2px solid #b58900":""}${k<S.i?";opacity:.6":""}" dir="ltr" class="en">${S.mode==="role"&&l.who?`<b>${l.who}:</b> `:""}${l.line}</p>`).join("");
  const mode=S.mode==="shared"?"קראו יחד, לאט":S.mode==="echo"?"האתר קורא, ואחריו את":mine?"התור שלי":"האתר קורא";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showSupported()">→ לבחירה</button><span class="hint">${S.t.t} · ${Math.min(S.i+1,L.length)} מתוך ${L.length}</span><span></span></div>
    <div class="card"><div class="hint" style="text-align:center">${mode}</div>${rows}
      <div class="row" id="srctl">${srControls(cur,mine)}</div><div class="msg" id="msg"></div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{ if(S.mode!=="role"){ S.mode=S.mode==="echo"?"shared":"echo"; } drawSr(); })}">${S.mode==="role"?"":S.mode==="echo"?"🔁 לעבור לקריאה ביחד":"🔁 לעבור להד"}</button></div></div>`;
  if(!mine && S.mode!=="shared" && S.mode!=="echo") setTimeout(()=>srSpeakThenNext(cur),300);
  window.scrollTo(0,0);
}
/** כפתורי השורה הנוכחית. */
function srControls(cur,mine){
  const S=SUP, next=`<button class="btn" data-act="${act(()=>{S.i++;drawSr();})}">הבא ←</button>`;
  if(S.mode==="shared") return `<button class="btn alt" data-act="${act(()=>speak(cur.line,0.6))}">▶ מתחילים יחד</button>${next}`;
  if(S.mode==="echo") return `<button class="btn alt" data-act="${act(()=>speak(cur.line,0.75))}">🔊 האתר קורא</button>${recBtn(()=>cur.line)}${next}`;
  return mine ? `<button class="btn alt" data-act="${act(()=>speak(cur.line,0.75))}">🔊 איך זה נשמע</button>${recBtn(()=>cur.line)}${next}` : `<button class="btn alt" data-act="${act(()=>srSpeakThenNext(cur))}">🔊 שוב</button>`;
}
/** האתר קורא שורה של דמות אחרת, ובסיום עובר לשורה הבאה. */
function srSpeakThenNext(cur){
  const S=SUP; if(!S||S.lines[S.i]!==cur) return;
  speak(cur.line,0.8,()=>{ if(SUP===S && S.lines[S.i]===cur){ S.i++; drawSr(); } });
}
