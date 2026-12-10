/* 18at-teacher-log.js: כלי מורה, חלק ב (שלב 18 בתוכנית עבודה 2): בונה קישור למשימה שבועית עם הודעה, יומן שטף קריאה עם גרף להדפסה, הערות אישיות לכל תחנה,
   תיק הקלטות של תלמידה (IndexedDB במכשיר, עם הורדה ומחיקה), וקטע "כלי כיתה" שנוסף למדריך למורה. save.flu, save.tnotes. ההקלטות לא עולות לשרת. */
const TASK_ROUTES = [["המסע: טקסטים",["showTexts"]],["כתיבה ודיבור",["showWriteSpeak"]],["גן המשחקים",["showGames"]],["הבנת הנשמע",["showListening"]],["מילים מהחיים",["showLifeWords"]],["מגרש המשחקים",["showFun"]],["אנגלית מהחיים",["showReal"]],["פעלים לא סדירים",["showIrregular"]]];
/** מסך בונה משימה: בוחרים יעד וכותבים הודעה, ומעתיקים הודעה עם קישור אחד. */
function showTaskBuilder(){
  BACK="showTaskBuilder()"; const opts=TASK_ROUTES.map((r,i)=>`<option value="${i}">${r[0]}</option>`).join("")+CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag).map(c=>`<option value="s:${c.id}">${c.e} תחנה: ${c.t}</option>`).join("");
  $app.innerHTML=`${tgNav("משימה שבועית")}<div class="card">${owlSay("בוחרים לאן התלמידה תגיע, כותבים הודעה קצרה, ומעתיקים. הקישור פותח ישר את המסך הנכון.")}
    <p><label for="tkto">יעד:</label> <select id="tkto" style="font-size:1.1em;padding:8px;max-width:100%">${opts}</select></p>
    <p><label for="tktx">הודעה:</label><br><textarea id="tktx" rows="3" maxlength="200" style="width:100%;font-size:1.1em;padding:8px;box-sizing:border-box">היי! המשימה לשבוע: 15 דקות כאן, 3 פעמים בשבוע.</textarea></p>
    <div class="row"><button class="btn" data-act="taskCopy()">📋 להעתיק הודעה וקישור</button></div><div class="msg" id="msg" aria-live="polite"></div></div>`;
}
/** מעתיק את ההודעה והקישור (אם אי אפשר, מציג אותם לסימון). */
function taskCopy(){
  const v=document.getElementById("tkto").value, route=v.startsWith("s:")?["showStation",v.slice(2)]:TASK_ROUTES[+v][1];
  const txt=document.getElementById("tktx").value.slice(0,200)+"\n"+location.origin+location.pathname+navURL(route);
  const show=()=>setMsg(`אי אפשר להעתיק אוטומטית. אפשר לסמן מכאן:<br><textarea readonly rows="4" style="width:100%" aria-label="ההודעה">${tEsc(txt)}</textarea>`,"soft");
  try{ navigator.clipboard.writeText(txt).then(()=>setMsg("הועתק. אפשר להדביק בוואטסאפ או במייל 📋","good"),show); }catch(e){ show(); }
}
/** יומן שטף: כל שורה היא קטע קריאה (מילים, שניות). הגרף הוא מילים בדקה. */
function showFluency(){
  const L=save.flu||[]; BACK="showFluency()"; const wpm=e=>Math.round(e.w*60/Math.max(1,e.s));
  const W=320,H=150, mx=Math.max(60,...L.map(wpm)), pts=L.map((e,i)=>[20+(L.length>1?i*(W-40)/(L.length-1):(W-40)/2),H-20-(wpm(e)/mx)*(H-40)]);
  const svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="גרף מילים בדקה לאורך זמן" style="max-width:520px"><line x1="20" y1="${H-20}" x2="${W-10}" y2="${H-20}" stroke="#555"/><line x1="20" y1="10" x2="20" y2="${H-20}" stroke="#555"/>
    ${pts.length>1?`<polyline fill="none" stroke="#7a5ca8" stroke-width="3" points="${pts.map(p=>p.join(",")).join(" ")}"/>`:""}${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#7a5ca8"/><text x="${p[0]}" y="${p[1]-8}" font-size="11" text-anchor="middle" fill="#222">${wpm(L[i])}</text>`).join("")}</svg>`;
  $app.innerHTML=`${tgNav("יומן שטף קריאה")}<div class="card report">${owlSay("קוראים קטע בקול ומודדים זמן. כותבים כמה מילים בקטע וכמה שניות לקח. השטף הוא מילים בדקה.")}
    <div class="row noprint"><input id="flw" type="number" min="1" max="500" placeholder="מילים" aria-label="מספר מילים" style="font-size:1.1em;padding:8px;width:110px"><input id="fls" type="number" min="1" max="600" placeholder="שניות" aria-label="שניות" style="font-size:1.1em;padding:8px;width:110px"><button class="btn" data-act="fluAdd()">➕ להוסיף</button></div>
    <div class="msg" id="msg" aria-live="polite"></div>${L.length?svg:`<p class="hint">עוד אין מדידות.</p>`}
    ${L.length?`<table class="ptab"><tr><th>תאריך</th><th>מילים</th><th>שניות</th><th>מילים בדקה</th></tr>${L.map(e=>`<tr><td>${tEsc(e.d)}</td><td>${e.w}</td><td>${e.s}</td><td>${wpm(e)}</td></tr>`).join("")}</table>`:""}</div>
    <div class="row noprint"><button class="btn alt" data-act="${act(()=>window.print())}">🖨️ להדפיס</button>${L.length?`<button class="btn ghost" data-act="${act(()=>{ if(confirm("למחוק את כל המדידות?")){ save.flu=[]; persist(); showFluency(); } })}">🗑️ למחוק הכול</button>`:""}</div>`;
}
/** מוסיף מדידת שטף אחרי בדיקת מספרים. */
function fluAdd(){
  const w=+document.getElementById("flw").value, s=+document.getElementById("fls").value;
  if(!(w>0&&w<=500&&s>0&&s<=600)){ setMsg("נא לכתוב מספר מילים (עד 500) ושניות (עד 600).","soft"); return; }
  save.flu=(save.flu||[]).concat([{d:dayKey(),w:Math.round(w),s:Math.round(s)}]).slice(-60); persist(); showFluency();
}
/** הערות אישיות של המורה לכל תחנה (נשמרות במכשיר). */
function showUnitNotes(){
  BACK="showUnitNotes()"; const N=save.tnotes||{};
  $app.innerHTML=`${tgNav("הערות שלי לתחנות")}<div class="card">${owlSay("כאן כותבים הערות לעצמך על כל תחנה: מה עבד, מה לחזור עליו. נשמר רק במכשיר.")}
    ${CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag).map(c=>`<p><label for="tn_${c.id}"><b>${c.e} ${c.t}</b></label><br><textarea id="tn_${c.id}" rows="2" maxlength="400" style="width:100%;font-size:1.05em;padding:8px;box-sizing:border-box" data-change="${act((id)=>noteSave(id),c.id)}">${tEsc(N[c.id]||"")}</textarea></p>`).join("")}<div class="msg" id="msg" aria-live="polite"></div></div>`;
}
/** שומר הערה של תחנה. */
function noteSave(id){ const v=document.getElementById("tn_"+id).value.slice(0,400); save.tnotes=save.tnotes||{}; if(v.trim()) save.tnotes[id]=v; else delete save.tnotes[id]; persist(); setMsg("נשמר 💾","good"); }

/* --- תיק הקלטות: IndexedDB --- */
/** פותח את מסד ההקלטות. */
const recDb = () => new Promise((ok,no)=>{ const r=indexedDB.open("yanshufi-rec",1); r.onupgradeneeded=()=>r.result.createObjectStore("clips",{keyPath:"id",autoIncrement:true}); r.onsuccess=()=>ok(r.result); r.onerror=()=>no(r.error); });
/** מבצע פעולה על חנות ההקלטות ומחזיר את התוצאה. */
const recTx = (mode,fn) => recDb().then(db=>new Promise((ok,no)=>{ const q=fn(db.transaction("clips",mode).objectStore("clips")); q.onsuccess=()=>ok(q.result); q.onerror=()=>no(q.error); }));
let RECP=null;
/** מסך תיק ההקלטות. */
async function showPortfolio(){
  BACK="showPortfolio()"; let clips=[]; try{ clips=await recTx("readonly",s=>s.getAll()); }catch(e){}
  $app.innerHTML=`${tgNav("תיק הקלטות")}<div class="card">${owlSay("מקליטים תלמידה קוראת, ושומרים כדי לשמוע את ההתקדמות עם הזמן. ההקלטות נשארות רק במכשיר הזה.")}
    ${canRec?`<p><label for="rcn">שם או כינוי:</label> <input id="rcn" maxlength="30" style="font-size:1.1em;padding:8px"> <button class="btn" id="rcb" data-act="recToggle()">🎙️ להתחיל להקליט</button></p>`:`<p class="hint">הדפדפן הזה לא מאפשר הקלטה.</p>`}<div class="msg" id="msg" aria-live="polite"></div>
    ${clips.length?clips.slice().reverse().map(c=>`<p><b>${tEsc(c.name)}</b> · ${tEsc(c.d)}<br><audio controls src="${URL.createObjectURL(c.blob)}" style="max-width:100%"></audio><br><button class="btn ghost" data-act="${act((i)=>recDownload(i),c.id)}">💾 להוריד</button> <button class="btn ghost" data-act="${act((i)=>recDelete(i),c.id)}">🗑️ למחוק</button></p>`).join(""):`<p class="hint">עוד אין הקלטות.</p>`}</div>`;
}
/** מתחיל או עוצר הקלטה, ובסיום שומר ומרענן. */
async function recToggle(){
  const b=document.getElementById("rcb");
  if(RECP){ RECP.stop(); return; }
  try{ const st=await navigator.mediaDevices.getUserMedia({audio:true}), mr=new MediaRecorder(st), parts=[], name=(document.getElementById("rcn").value||"ללא שם").slice(0,30);
    mr.ondataavailable=e=>parts.push(e.data);
    mr.onstop=async()=>{ st.getTracks().forEach(t=>t.stop()); RECP=null; await recTx("readwrite",s=>s.add({name,d:dayKey(),blob:new Blob(parts,{type:mr.mimeType||"audio/webm"})})); showPortfolio(); };
    RECP=mr; mr.start(); if(b) b.textContent="⏹️ לעצור ולשמור";
  }catch(e){ setMsg("אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.","soft"); }
}
/** מוריד הקלטה לקובץ. */
async function recDownload(id){ const c=await recTx("readonly",s=>s.get(id)); if(!c) return; const a=document.createElement("a"); a.href=URL.createObjectURL(c.blob); a.download=`${c.name}-${c.d}.webm`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); }
/** מוחק הקלטה אחרי אישור. */
async function recDelete(id){ if(!confirm("למחוק את ההקלטה?")) return; await recTx("readwrite",s=>s.delete(id)); showPortfolio(); }

/** קטע "כלי כיתה" במדריך למורה. */
function tgClassSection(){
  const b=(f,t)=>`<button class="btn alt" data-act="${f}()">${t}</button>`, p=(k,t)=>`<button class="btn alt" data-act="${act((x)=>showToolPick(x),k)}">${t}</button>`;
  return tgSec("כלי כיתה",`<div class="row">${b("showClass","📊 טבלת כיתה")}${p("ticket","🎫 כרטיס יציאה")}${p("bingo","🎲 בינגו")}${p("flash","🗂️ כרטיסיות")}${b("showScoreboard","🏆 לוח תוצאות")}</div>
    <div class="row">${b("showTaskBuilder","📨 משימה שבועית")}${b("showFluency","⏱️ יומן שטף")}${b("showPortfolio","🎙️ תיק הקלטות")}${b("showUnitNotes","📝 הערות שלי")}${b("showParentSheet","👪 דף להורים")}</div>`);
}
(function(){ const base=tgExtra; tgExtra=function(){ return base()+tgClassSection(); }; })();
