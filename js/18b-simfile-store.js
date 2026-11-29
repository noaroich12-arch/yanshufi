/* 18b-simfile-store.js: שמירת קובץ המילים הדומות בדפדפן (בתוך save.sim), וגם מיזוג כשמעלים קובץ מעודכן.
   save.sim = {name, at, chunks:[{id,words:[{en,he,mk}]}], sel:{id:true}, fresh:{id:true}, miss:{word:מספר}}
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/** הקובץ השמור (או null אם עוד לא הועלה). */
const simData=()=>save.sim&&save.sim.chunks&&save.sim.chunks.length?save.sim:null;
/** הצ'אנקים שיש בהם לפחות שתי מילים (רק בהם אפשר להבדיל בין מילים). */
const simUsable=()=>simData()?simData().chunks.filter(c=>c.words.length>=2):[];
/** הצ'אנקים שנבחרו לתרגול. */
const simSelected=()=>simUsable().filter(c=>simData().sel[c.id]);
const simWordSet=c=>new Set(c.words.map(w=>w.en.toLowerCase()));

/** שומר קובץ שנקרא: הבחירות הקודמות נשארות, וצ'אנק שלא היה בקובץ הקודם מסומן "חדש". */
function simStore(parsed,name){
  const old=simData(), sel={}, fresh={};
  parsed.chunks.forEach(c=>{
    const ws=simWordSet(c);
    const same=old&&old.chunks.find(o=>o.id===c.id);
    const kin=old&&old.chunks.find(o=>[...simWordSet(o)].some(w=>ws.has(w)));   // צ'אנק שנוספה לו מילה
    if(same) sel[c.id]=!!old.sel[same.id];
    else if(kin) sel[c.id]=!!old.sel[kin.id];
    if(old && !same && !kin) fresh[c.id]=true;
  });
  save.sim={name,at:Date.now(),chunks:parsed.chunks,sel,fresh,miss:(old&&old.miss)||{}};
  persist();
}
/** מסמן או מבטל צ'אנק אחד לתרגול. */
function simToggle(id,on){ simData().sel[id]=!!on; persist(); }
/** מסמן הכול, כלום, או רק את החדשים. */
function simSelectMode(mode){
  const d=simData(); simUsable().forEach(c=>{ d.sel[c.id] = mode==="all" ? true : mode==="fresh" ? !!d.fresh[c.id] : false; }); persist();
}
/** אחרי שצ'אנק הופיע במבחן הוא כבר לא "חדש". */
function simSeen(chunks){ const d=simData(); chunks.forEach(c=>{ delete d.fresh[c.id]; }); persist(); }
/** מוחק את הקובץ השמור (בלחיצה על "להסיר את הקובץ"). */
function simForget(){ delete save.sim; persist(); }
