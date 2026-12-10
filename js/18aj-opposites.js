/* 18aj-opposites.js: הפכים ומילים קרובות בפירוש (שלב 23.3 בתוכנית עבודה 2).
   הנתונים: js/data/opposites.js (OPP_RAW, SYN_RAW). כאן מנתחים, מציגים רשימות וחידון בחירה ב-startQZ עם freshPick.
   נרדפות: מילה פשוטה ומילה רשמית יותר (לא תמיד באותה רמה). הפירושים נכנסים גם ל-MORE_SENT_HE. כניסה: אריח בגן המשחקים. save.opp[סוג] = הציון הכי טוב. */
const OPP_KINDS = {opp:{he:"הפכים",e:"↔️",d:"hot ו-cold, buy ו-sell. מי ההפך?"},
                   syn:{he:"מילים קרובות בפירוש",e:"🟰",d:"buy ו-purchase: אותו פירוש, והשנייה רשמית יותר."}};
/** מנתח בלוק שורות "a|b|פירוש..." לרשימת שורות מפוצלות. */
function oppParse(raw){ return (raw||"").split("\n").map(l=>l.trim()).filter(l=>l&&!l.startsWith("/*")&&l.includes("|")).map(l=>l.split("|").map(x=>x.trim())); }
const OPP = {opp:oppParse(window.OPP_RAW).map(r=>({a:r[0],b:r[1],ha:r[2],hb:r[3]})),
             syn:oppParse(window.SYN_RAW).map(r=>({a:r[0],b:r[1],ha:r[2],hb:r[2]}))};
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  Object.values(OPP).forEach(rows=>rows.forEach(r=>{ if(!M[r.a.toLowerCase()]) M[r.a.toLowerCase()]=r.ha; if(!M[r.b.toLowerCase()]) M[r.b.toLowerCase()]=r.hb; })); })();

/** מסך הכניסה: אריח להפכים ואריח למילים קרובות בפירוש. */
function showOpposites(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const best=save.opp||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">הפכים ומילים קרובות</span><span></span></div>
    <div class="card">${owlSay("מילה אחת קל לזכור כשיש לה חברה. הפכים: חם וקר. מילים קרובות: שתי דרכים להגיד אותו דבר 🦉")}
    <div class="tiles" style="margin-top:14px">${Object.keys(OPP_KINDS).map(k=>`<button class="tile" style="background:#fff4e0" data-act="oppList('${k}')"><span class="e">${OPP_KINDS[k].e}</span><b>${OPP_KINDS[k].he}</b><span class="hint">${OPP[k].length} זוגות${best[k]!=null?` · ✓ חידון: ${best[k]}`:""}</span><span>${OPP_KINDS[k].d}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** שורה אחת ברשימה: שתי המילים עם השמעה ופירוש. */
function oppRow(r,k){
  const btn=w=>`<button class="tiny" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8),w)}">🔊</button> <bdi class="en"><b>${w}</b></bdi>`;
  return `<div style="margin:6px 0;line-height:2">${btn(r.a)} ${k==="opp"?"↔️":"🟰"} ${btn(r.b)} <span class="hint">${r.ha}${r.hb!==r.ha?" · "+r.hb:""}</span></div>`;
}
/** רשימת הזוגות מסוג k וכפתור החידון. */
function oppList(k){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK=`oppList('${k}')`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showOpposites()">→ אחורה</button><span class="hint">${OPP_KINDS[k].e} ${OPP_KINDS[k].he}</span><span></span></div>
    <div class="card"><div class="row"><button class="btn" data-act="oppQuiz('${k}')">🎯 חידון</button></div>${foldList(OPP[k].map(r=>oppRow(r,k)),8,"זוגות")}</div>`;
  window.scrollTo(0,0);
}
/** חידון של 10 שאלות מסוג k: רואים מילה ובוחרים את ההפך שלה (או את המילה הקרובה בפירוש). */
function oppQuiz(k){
  const rows=OPP[k], pick=freshPick("opp-"+k,rows,Math.min(10,rows.length),r=>r.a+"|"+r.b);
  const items=pick.map(r=>{ const flip=Math.random()<0.5, q=flip?r.b:r.a, ans=flip?r.a:r.b, hq=flip?r.hb:r.ha, hans=flip?r.ha:r.hb;
    const others=pickN(rows.flatMap(x=>[x.a,x.b]).filter(w=>w!==q&&w!==ans),2);
    return {show:`<div class="bigword">${q}</div><p>${k==="opp"?"מה ההפך של המילה?":"איזו מילה קרובה בפירוש למילה?"}</p>`,opts:[ans,...others],ans:0,en:true,w:ans,
      x:`<bdi class="en">${q}</bdi> ${k==="opp"?"↔️":"🟰"} <bdi class="en">${ans}</bdi><br>${hq}${hans!==hq?" · "+hans:""}`,sayAfter:`${q}. ${ans}.`}; });
  startQZ({title:`${OPP_KINDS[k].e} ${OPP_KINDS[k].he}`,sis:"zichrona",again:`oppQuiz('${k}')`,back:`oppList('${k}')`,items,
    onEnd:()=>{ save.opp=save.opp||{}; save.opp[k]=Math.max(save.opp[k]||0,QZ.good); persist(); },
    intro:k==="opp"?"רואים מילה ובוחרים את ההפך שלה. טעות היא חלק מהלימוד 🙂":"רואים מילה ובוחרים את המילה שפירושה כמעט אותו דבר."});
}
