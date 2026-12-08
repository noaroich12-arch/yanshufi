/* 18s-pron-feedback.js: שלב 7.2. משוב הגייה לפי צליל: כשזיהוי הדיבור שומע מילה שונה מהמילה המבוקשת, מוצאים איזה צליל השתנה
   (th, sh, w/v, ng, h בהתחלה, תנועה, סיומת שלא נשמעה) ונותנים הסבר קצר בעברית. pronDiff מחשבת, pronFeedbackHTML מציגה.
   נקרא מ-micWord (06-levels.js). בכל משוב נספר הצליל ב-save.pron (כדי לדעת איזה צליל הכי קשה). משתמש ב-ANCHOR (01-sounds.js) ו-norm (04-recording.js). */
const PRON_TIPS = {
  th:"הצליל <b>th</b>: שמים את קצה הלשון בין השיניים ונושפים. לא ס ולא ת.",
  sh:"הצליל <b>sh</b>: מעגלים את השפתיים ואומרים \"ש\" ארוכה.",
  ch:"הצליל <b>ch</b>: מתחילים ב\"ט\" ומיד \"ש\", כמו \"צ׳\".",
  wv:"ההבדל בין <b>w</b> ל-<b>v</b>: ב-w השפתיים מעוגלות כמו ב\"וּ\". ב-v השיניים העליונות נוגעות בשפה התחתונה.",
  rl:"ההבדל בין <b>r</b> ל-<b>l</b>: ב-r הלשון מתקפלת לאחור ולא נוגעת בחך. ב-l קצה הלשון נוגע בחך מאחורי השיניים.",
  pb:"ההבדל בין <b>p</b> ל-<b>b</b>: ב-p יוצא פוף של אוויר (נייר מול הפה יזוז). ב-b הקול רוטט מההתחלה ואין פוף.",
  fv:"ההבדל בין <b>f</b> ל-<b>v</b>: בשניהם השיניים העליונות נוגעות בשפה התחתונה. ב-f אין קול, וב-v הקול רוטט.",
  sz:"ההבדל בין <b>s</b> ל-<b>z</b>: ב-s האוויר יוצא בלי קול. ב-z הקול רוטט, כמו זמזום.",
  ng:"הצליל <b>ng</b>: הצליל נשאר באף, בלי \"ג\" בסוף. כמו ב-sing.",
  h:"הצליל <b>h</b> בהתחלה: נשיפה קלה של אוויר, כמו כשמחממים אצבעות קפואות.",
  end:"הצליל האחרון במילה לא נשמע. אפשר לסיים את המילה בבירור.",
  mid:"שימי לב לחלק שמסומן באדום במילה.",
  vowel:"התנועה שונה. הקשיבי שוב והשווי."
};
/** מרחק עריכה בין שתי מחרוזות (כמה אותיות צריך להחליף, להוסיף או להסיר). */
function pronLev(a,b){
  const d=Array.from({length:a.length+1},(_,i)=>[i].concat(Array(b.length).fill(0)));
  for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length];
}
/** המילה הכי קרובה ל-w מתוך מה שזוהה בדיבור (alts), או null אם לא זוהה כלום. */
function pronClosest(w,alts){
  const words=(alts||[]).flatMap(a=>norm(a)); let best=null,bd=99;
  words.forEach(h=>{ const d=pronLev(w,h); if(d<bd){ bd=d; best=h; } });
  return best?{heard:best,dist:bd}:null;
}
/** האם ההבדל בין שתי המילים הוא רק החלפה בין האותיות x ו-y (בכל כיוון). */
function pronSwap(r,x,y){ return (r.tMid===x&&r.hMid===y)||(r.tMid===y&&r.hMid===x); }
/** משווה מילה מבוקשת t למילה ששמענו h. מחזירה {pre,tMid,hMid,suf,id,tip} או null אם זהות, או אם המילים רחוקות מדי. */
function pronDiff(t,h){
  if(t===h) return null;
  if(pronLev(t,h)>Math.max(2,Math.ceil(t.length/2))) return null;
  let a=0; while(a<t.length&&a<h.length&&t[a]===h[a]) a++;
  let b=0; while(b<t.length-a&&b<h.length-a&&t[t.length-1-b]===h[h.length-1-b]) b++;
  const r={pre:t.slice(0,a),tMid:t.slice(a,t.length-b),hMid:h.slice(a,h.length-b),suf:t.slice(t.length-b)};
  const V=/^[aeiou]$/;
  if(/th/.test(t)&&!/th/.test(h)) r.id="th";
  else if(/sh/.test(t)&&!/sh/.test(h)) r.id="sh";
  else if(/ch/.test(t)&&!/ch/.test(h)) r.id="ch";
  else if(/ng/.test(t)&&!/ng/.test(h)) r.id="ng";
  else if((r.tMid==="w"&&r.hMid==="v")||(r.tMid==="v"&&r.hMid==="w")) r.id="wv";
  else if(pronSwap(r,"r","l")) r.id="rl";
  else if(pronSwap(r,"p","b")) r.id="pb";
  else if(pronSwap(r,"f","v")) r.id="fv";
  else if(pronSwap(r,"s","z")) r.id="sz";
  else if(t[0]==="h"&&h[0]!=="h"&&r.pre==="") r.id="h";
  else if(V.test(r.tMid)&&V.test(r.hMid)) r.id="vowel"+r.tMid+r.hMid;
  else if(r.hMid===""&&r.suf==="") r.id="end";
  else r.id="mid";
  return r;
}
/** הסבר בעברית וסימון הצליל שהשתנה במילה. מחזיר HTML, או null אם אין מה להגיד. */
function pronFeedbackHTML(w,alts){
  const c=pronClosest(w,alts); if(!c) return null;
  const d=pronDiff(w,c.heard); if(!d) return null;
  save.pron=save.pron||{}; const key=d.id.startsWith("vowel")?"vowel":d.id; save.pron[key]=(save.pron[key]||0)+1; persist();
  const word=`<bdi class="en"><b>${d.pre}<span class="focus">${d.tMid||"_"}</span>${d.suf}</b></bdi>`;
  let tip;
  if(d.id.startsWith("vowel")){ const A=(typeof ANCHOR!=="undefined"?ANCHOR:{}), x=d.tMid;
    tip=`התנועה <b class="en">${x}</b> נשמעת כמו ב-<bdi class="en">${(A[x]||[""])[0]}</bdi>. שמעתי <bdi class="en">${d.hMid}</bdi> במקומה.`; }
  else tip=PRON_TIPS[d.id];
  return `שמעתי <bdi class="en">${c.heard}</bdi> במקום ${word}.<br>${tip}`;
}
