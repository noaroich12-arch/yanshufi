/* 18q-type-sentence.js: שלב 6.4. "להקליד בעצמי": משפט להשלמה בדקדוק בלי אפשרויות, כותבים את המילה במקלדת.
   משתמש בשאלות של GTOPICS (אותו מאגר של משפטים חכמים). הכניסה: אריח במסך startGrammar (11-sentence-games.js).
   tpNorm מנרמל תשובה (אותיות גדולות, רווחים, גרש). tpCheck בודק: נכון בניסיון ראשון = נקודה, שני ניסיונות שגויים = מראים את התשובה. */
let TP = null;
const TP_ROUND = 8;
/** מנרמל טקסט להשוואה: אותיות קטנות, בלי רווחים מיותרים, גרש אחיד, בלי סימן פיסוק בסוף. */
function tpNorm(s){ return String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim().replace(/[.!?,]+$/,""); }
/** התשובה הנכונה של שאלה (הטקסט שצריך להקליד). */
const tpAnswer = q => q.o[q.a];
/** מתחיל סבב הקלדה: 8 משפטים מכל נושאי הדקדוק. */
function startTypeGrammar(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const all=GTOPICS().flatMap(t=>t.qs);
  TP={qs:freshPick("grammar_type",all,TP_ROUND,q=>q.s),i:0,good:0,tries:0};
  drawTypeGrammar();
}
/** מצייר את המשפט הנוכחי עם שדה כתיבה, או את הסיכום. */
function drawTypeGrammar(){
  if(TP.i>=TP.qs.length){ gameEnd("dikduka","startTypeGrammar()",TP.good,TP.qs.length,`<div class="row"><button class="btn ghost" data-act="startGrammar()">📚 לבחור נושא</button></div>`); return; }
  const q=TP.qs[TP.i]; TP.tries=0;
  $app.innerHTML=gameTop("dikduka","דקדוק: להקליד בעצמי",TP.i,TP.qs.length)+`<div class="card">${sisSay("dikduka","כותבים את המילה (או המילים) שחסרות במשפט. אפשר באותיות קטנות. יש שני ניסיונות 🎓")}
    <div class="pic" style="font-size:3.5em">${q.p}</div>
    <div class="text en" style="text-align:center" id="gs">${grEn(q.s).replace("___",'<span class="blank">&nbsp;&nbsp;&nbsp;</span>')}</div>
    ${grHe(q.s)?`<div class="hint" style="font-size:1.1em">רמז: ${grHe(q.s)}</div>`:""}
    <div class="row"><input id="tpin" class="en" lang="en" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="התשובה שלי" style="font-size:1.5em;padding:10px;width:80%;max-width:360px;text-align:center;border:2px solid #7a5ca8;border-radius:12px"></div>
    <div class="row"><button class="btn" id="tpgo" data-act="${act(()=>tpCheck())}">לבדוק ✓</button></div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  const inp=document.getElementById("tpin"); inp.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); tpCheck(); } });
  inp.focus();
}
/** בודק את מה שהוקלד. נכון: מקריאים את המשפט. שגוי: רמז, ובניסיון שני מראים את התשובה. */
function tpCheck(){
  const q=TP.qs[TP.i], inp=document.getElementById("tpin"); if(!inp||inp.disabled) return;
  const typed=tpNorm(inp.value), ans=tpAnswer(q); if(!typed){ setMsg("כותבים משהו ואז בודקים 🙂","soft"); return; }
  const full=grEn(q.s).replace("___",ans).replace(" .",".").replace(" ?","?").replace(" !","!");
  const finish=()=>{ inp.disabled=true; document.getElementById("tpgo").style.display="none";
    document.getElementById("gs").innerHTML=grEn(q.s).replace("___",`<span class="blank">${ans}</span>`);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{TP.i++;drawTypeGrammar()})}">הבא ←</button>`; };
  if(typed===tpNorm(ans)){
    inp.style.borderColor="#1b7a3a"; if(TP.tries===0){ TP.good++; earn(1); } speak(full,0.75);
    setMsg(praise()+"<br><span style='font-weight:normal'>"+q.x+"</span>","good"); finish(); return; }
  TP.tries++; bad();
  if(TP.tries<2){ inp.style.borderColor="#b00020"; inp.select();
    setMsg(`לא בדיוק. אפשר לנסות שוב. המילה מתחילה ב-<bdi class="en"><b>${ans[0]}</b></bdi> ✍️`,"soft"); return; }
  setMsg(`התשובה: <bdi class="en"><b>${ans}</b></bdi><br><span style='font-weight:normal'>${q.x}</span>`,"soft"); speak(full,0.75); finish();
}
