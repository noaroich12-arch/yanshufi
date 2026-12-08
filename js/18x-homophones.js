/* 18x-homophones.js: מילים שנשמעות אותו דבר ומילים שמתבלבלות (שלב 5 בתוכנית עבודה 2).
   הנתונים: js/data/homophones.js (window.HOMO_RAW: same = נשמעות אותו דבר, mix = מתבלבלות במשמעות). כאן מנתחים, מציגים כרטיסי קבוצות וחידון "השלימי את המשפט".
   אי אפשר לבחור לפי שמיעה, ולכן אין כפתור השמעה לפני התשובה. אחרי תשובה נכונה המשפט המלא מושמע. החידון משתמש ב-startQZ וב-freshPick.
   הפירושים גם נכנסים ל-MORE_SENT_HE. כניסה: אריח בגן המשחקים. save.homo[סוג] = הציון הכי טוב. נטען אחרי 18w-life-words.js. */
const HOMO_KINDS = {same:{he:"נשמעות אותו דבר", e:"👂", d:"two ו-too, see ו-sea. איך יודעים מי כתובה? לפי המשפט."},
                    mix:{he:"מתבלבלות", e:"🤔", d:"affect ו-effect, quiet ו-quite. מילים שדומות במראה או בצליל."}};
/** מנתח בלוק טקסט לקבוצות: {words:[[מילה,פירוש]], tip, qs:[[משפט עם ___, תשובה]]}. */
function homoParse(raw){
  return raw.split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).map(b=>{
    const L=b.split("\n").map(x=>x.trim()).filter(Boolean);
    const words=L[0].split(";").map(p=>{ const [w,he]=p.split("=").map(x=>x.trim()); return [w,he]; });
    const tip=(L[1]||"").replace(/^טיפ:\s*/,"");
    const qs=L.slice(2).map(l=>{ const i=l.lastIndexOf("="); return [l.slice(0,i).trim(), l.slice(i+1).trim()]; });
    return {words,tip,qs};
  });
}
const HOMO = {}; Object.keys(window.HOMO_RAW||{}).forEach(k=>{ HOMO[k]=homoParse(window.HOMO_RAW[k]); });
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  Object.values(HOMO).forEach(gs=>gs.forEach(g=>g.words.forEach(([w,he])=>{ const k=w.toLowerCase(); if(!M[k]) M[k]=he; }))); })();

/** מסך הכניסה: שני אריחים, נשמעות אותו דבר ומתבלבלות. */
function showHomo(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const best=save.homo||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מילים שמתבלבלות</span><span></span></div>
    <div class="card">${owlSay("יש מילים שנשמעות אותו דבר אבל נכתבות אחרת. מסתכלים על המשפט ובוחרים את המילה שמתאימה 🧐")}
    <div class="tiles" style="margin-top:14px">${Object.keys(HOMO_KINDS).map(k=>`<button class="tile" style="background:#e6f3ff" data-act="homoList('${k}')"><span class="e">${HOMO_KINDS[k].e}</span><b>${HOMO_KINDS[k].he}</b><span class="hint">${HOMO[k].length} קבוצות${best[k]!=null?` · ✓ חידון: ${best[k]}`:""}</span><span>${HOMO_KINDS[k].d}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס של קבוצה: המילים עם פירוש והשמעה, והטיפ לזכירה. */
function homoCard(g){
  return `<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><div class="row" style="justify-content:flex-start">${g.words.map(([w,he])=>`<button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),w)}">🔊 <bdi class="en">${w}</bdi></button><span>${he}</span>`).join(" · ")}</div>
    <div style="margin-top:6px">💡 ${g.tip}</div></div>`;
}
/** רשימת הקבוצות של סוג k וכפתור החידון. */
function homoList(k){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK=`homoList('${k}')`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showHomo()">→ אחורה</button><span class="hint">${HOMO_KINDS[k].e} ${HOMO_KINDS[k].he}</span><span></span></div>
    <div class="card"><div class="row"><button class="btn" data-act="homoQuiz('${k}')">🎯 חידון: השלימי את המשפט</button></div>${HOMO[k].map(homoCard).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון של 10 משפטים מסוג k: בוחרים את המילה שמתאימה לחור. */
function homoQuiz(k){
  const pool=HOMO[k].flatMap(g=>g.qs.map(q=>({g,q}))), pick=freshPick("homo-"+k,pool,Math.min(10,pool.length),x=>x.q[0]);
  const items=pick.map(({g,q})=>{ const full=q[0].replace("___",q[1]), ws=g.words.map(w=>w[0]), he=Object.fromEntries(g.words);
    return {show:`<div class="bigword" style="font-size:1.4em"><bdi class="en">${q[0]}</bdi></div><p>איזו מילה מתאימה?</p>`,opts:ws,ans:ws.indexOf(q[1]),w:q[1],en:true,
      x:`<bdi class="en">${full}</bdi><br>${q[1]} = ${he[q[1]]}<br>💡 ${g.tip}`,hint:`רמז: ${g.tip}`,sayAfter:full}; });
  startQZ({title:`${HOMO_KINDS[k].e} ${HOMO_KINDS[k].he}`,sis:"otiya",again:`homoQuiz('${k}')`,back:`homoList('${k}')`,items,
    onEnd:()=>{ save.homo=save.homo||{}; save.homo[k]=Math.max(save.homo[k]||0,QZ.good); persist(); },
    intro:"אי אפשר לדעת לפי השמיעה. המשפט הוא הרמז 🕵️"});
}
