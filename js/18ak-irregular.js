/* 18ak-irregular.js: פעלים לא סדירים (שלב 23.4 בתוכנית עבודה 2).
   הנתונים: js/data/irregular-verbs.js (IRR_RAW: בסיס|עבר|participle|פירוש). טבלה עם השמעה, וחידון "השלימי את הצורה החסרה" ב-startQZ עם freshPick.
   כניסה: אריח בגן המשחקים. save.irr = הציון הכי טוב. הפירושים נכנסים גם ל-MORE_SENT_HE. */
const IRR = (window.IRR_RAW||"").split("\n").map(l=>l.trim()).filter(l=>l&&l.includes("|")&&!l.startsWith("/*")).map(l=>{ const [b,p,pp,he]=l.split("|").map(x=>x.trim()); return {b,p,pp,he}; });
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{}); IRR.forEach(v=>{ if(!M[v.b]) M[v.b]=v.he; }); })();
const IRR_FORMS = [["b","בסיס"],["p","עבר"],["pp","צורה שלישית"]];

/** מסך הפעלים: טבלה עם השמעה לכל צורה, וכפתור חידון. */
function showIrregular(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showIrregular()"; const best=(save.irr!=null)?` · ✓ חידון: ${save.irr}`:"";
  const say=w=>`<button class="tiny" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8),w.split("/")[0])}">🔊</button> <bdi class="en">${w}</bdi>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">פעלים לא סדירים</span><span></span></div>
    <div class="card">${owlSay("פעלים שהעבר שלהם לא נגמר ב-ed. יש לנו כאן "+IRR.length+" נפוצים. כל שורה: בסיס, עבר, צורה שלישית (אחרי have) 🦉")}
    <div class="row"><button class="btn" data-act="irrQuiz()">🎯 חידון: משלימים את הצורה${best}</button></div>
    ${foldTable(`<tr><th>בסיס</th><th>עבר</th><th>צורה שלישית</th><th>פירוש</th></tr>`,IRR.map(v=>`<tr style="border-top:1px solid var(--line)"><td>${say(v.b)}</td><td>${say(v.p)}</td><td>${say(v.pp)}</td><td>${v.he}</td></tr>`),12,"פעלים")}</div>`;
  window.scrollTo(0,0);
}
/** חידון של 10 משפטים: רואים פועל ושתי צורות, ובוחרים את הצורה החסרה. */
function irrQuiz(){
  const pick=freshPick("irr",IRR,Math.min(10,IRR.length),v=>v.b);
  const items=pick.map(v=>{ const miss=Math.random()<0.5?"p":"pp", other=miss==="p"?"pp":"p", ans=v[miss].split("/")[0];
    const wrong=pickN([...new Set(IRR.flatMap(x=>[x.p.split("/")[0],x.pp.split("/")[0]]))].filter(w=>w!==ans&&w!==v.b&&w!==v[other].split("/")[0]),2);
    const label=miss==="p"?"העבר":"הצורה השלישית (אחרי have)";
    return {show:`<div class="bigword" style="font-size:1.5em"><bdi class="en">${v.b} → ${miss==="p"?"___":v.p} → ${miss==="pp"?"___":v.pp}</bdi></div><p>${v.he}. מהי ${label}?</p>`,opts:[ans,...wrong],ans:0,en:true,w:v.b,
      x:`<bdi class="en">${v.b} → ${v.p} → ${v.pp}</bdi><br>${v.he}`,sayAfter:`${v.b}. ${v.p}. ${v.pp}.`}; });
  startQZ({title:"🧩 פעלים לא סדירים",sis:"dikduka",again:"irrQuiz()",back:"showIrregular()",items,
    onEnd:()=>{ save.irr=Math.max(save.irr||0,QZ.good); persist(); },
    intro:"כל שאלה חסרה צורה אחת. הטבלה נמצאת במסך הקודם, ותמיד אפשר להציץ שם 🙂"});
}
