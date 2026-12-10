/* 03-save-and-voice.js: שמירה בדפדפן ובחירת קול.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ שמירה ============ */
let save = {stars:{}, fs:1};
{ const s = SafeStore.getJSON("owlReading", null, o=>o && typeof o==="object" && !Array.isArray(o)); if(s) save = Object.assign(save,s); }   /* נתון שמור משובש מתעלמים ממנו */
function persist(){ SafeStore.setJSON("owlReading",save); }
document.documentElement.style.setProperty("--fs",save.fs);
/** משנה את גודל הטקסט בצעד אחד (d=1 גדול, d=-1 קטן), בין 0.8 ל-1.6, ושומר. */
function zoom(d){ save.fs = Math.min(1.6,Math.max(.8,+(save.fs+d*.1).toFixed(2))); document.documentElement.style.setProperty("--fs",save.fs); persist(); }

/* ============ קול ============ */
/* הקלטות מוכנות בקול טבעי (Emma): audio/en/map.js. אם אין הקלטה למילה או שהקובץ לא נטען, חוזרים לקול של הדפדפן */
var enAudio=null;
/** הופך טקסט אנגלי למפתח חיפוש של קובץ שמע: אותיות קטנות ורווחים בודדים. */
function enKey(t){ return String(t).toLowerCase().replace(/\s+/g," ").trim(); }
/** מחזיר את שם קובץ השמע של t: קודם התאמה מדויקת, ואז בלי סימני פיסוק וגרשיים בקצוות ("dog," נשמע כמו "dog"). */
function clipFile(t){
  if(typeof EN_AUDIO==="undefined") return "";
  const k=enKey(String(t).replace(/[‘’]/g,"'"));
  return EN_AUDIO[k] || EN_AUDIO[k.replace(/^[^a-z0-9]+|[^a-z0-9!?.]+$/g,"").replace(/[,;:"]+$/,"")] || EN_AUDIO[k.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,"")] || "";
}
/** בודק אם יש קובץ שמע מוקלט למילה או למשפט t. */
function hasClip(t){ return !!clipFile(t); }
/** עוצר קובץ שמע שמתנגן כרגע ומנקה אותו. */
function stopClip(){ if(enAudio){ enAudio.onended=null; enAudio.onerror=null; try{enAudio.pause();}catch(e){} enAudio=null; } }
// מנגן הקלטה. onend: בסיום. onfail: אם הקובץ לא נטען. onmeta(sec): אורך ההשמעה בפועל
function playClip(t, rate, onend, onfail, onmeta){
  if(!hasClip(t)) return false;
  stopClip();
  const a=new Audio("audio/en/"+clipFile(t)); enAudio=a;
  try{ a.preservesPitch=true; }catch(e){}
  a.playbackRate=Math.min(1.5,Math.max(.5,(rate||0.85)/0.9));
  let ended=false;
  a.onended=()=>{ if(ended) return; ended=true; if(enAudio===a) enAudio=null; if(onend) onend(); };
  a.onerror=()=>{ if(ended) return; ended=true; if(enAudio===a) enAudio=null; if(onfail) onfail(); else if(onend) onend(); };
  if(onmeta) a.onloadedmetadata=()=>onmeta(a.duration/a.playbackRate);
  const p=a.play(); if(p&&p.catch) p.catch(()=>{ if(!ended){ ended=true; if(onfail) onfail(); else if(onend) onend(); } });
  return true;
}
let voice=null;
/** בוחר את הקול האנגלי הטוב ביותר שיש בדפדפן (עדיפות לקול טבעי ואמריקאי). */
function pickVoice(){
  const vs = speechSynthesis.getVoices().filter(v=>/^en[-_](US|GB)/i.test(v.lang));
  voice = vs.find(v=>/natural/i.test(v.name)&&/en-US/i.test(v.lang)) || vs.find(v=>/natural/i.test(v.name)) || vs.find(v=>/en-US/i.test(v.lang)) || vs[0] || null;
}
if("speechSynthesis" in window){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// כל עצירה של הקול (מעבר מסך וכו') עוצרת גם הקראה של מילה אחרי מילה
if("speechSynthesis" in window){ const _cancel=speechSynthesis.cancel.bind(speechSynthesis); speechSynthesis.cancel=()=>{ seqTok++; stopClip(); _cancel(); }; }
// "לאט" במשפט: הקול לבד כמעט לא מאט, אז מקריאים מילה אחרי מילה עם הפסקה קטנה ביניהן
let seqTok=0;
/** מקריא רשימת חלקים אחד אחרי השני עם הפסקה קטנה ביניהם. onIdx מקבל את מספר החלק (ו-1- בסוף), cb נקרא בסיום. */
function speakSeq(parts, onIdx, cb){
  speechSynthesis.cancel(); const tok=++seqTok; let i=0;
  const go=()=>{ if(tok!==seqTok) return;
    if(i>=parts.length){ if(onIdx) onIdx(-1); if(cb) cb(); return; }
    if(onIdx) onIdx(i);
    let done=false; const nx=()=>{ if(done) return; done=true; i++; setTimeout(go,420); };
    const viaTts=()=>{ const u=new SpeechSynthesisUtterance(parts[i]); u.lang="en-US"; if(voice) u.voice=voice; u.rate=0.7;
      u.onend=nx; u.onerror=nx; speechSynthesis.speak(u); };
    setTimeout(nx, 2500+parts[i].length*200);
    if(!playClip(parts[i],0.7,nx,viaTts)) viaTts(); };
  go();
}
/** משמיע מילה או משפט באנגלית: הקלטה אם יש, אחרת קול הדפדפן. משפט שמואט מאוד מוקרא מילה אחרי מילה. cb נקרא בסיום. */
function speak(t, rate, cb){
  if(!("speechSynthesis" in window)){ if(cb) cb(); return; }
  if(rate && rate<0.6 && /\s/.test(String(t).trim())){ speakSeq(String(t).trim().split(/\s+/), null, cb); return; }
  seqTok++;
  speechSynthesis.cancel();
  let done=false; const f=()=>{ if(!done){done=true; if(cb) cb();} };
  const viaTts=()=>{ const u = new SpeechSynthesisUtterance(t);
    u.lang="en-US"; if(voice) u.voice=voice; u.rate = rate||0.85;
    if(cb){ u.onend=f; u.onerror=f; }
    speechSynthesis.speak(u); };
  if(!playClip(t, rate||0.85, cb?f:null, viaTts)) viaTts();
}
