/* 16c-word-family.js: חלק דיבר ומשפחת מילים בכרטיסיות האוצר (הנתונים ב-js/data/word-families.js). */

/** גודל המילה הגדולה בכרטיס (ערך CSS): עד 3em, וקטן יותר לפי רוחב המסך ואורך המילה, כדי שלא תיחתך בטלפון. */
function cardWordSize(w){ return `min(3em,calc((min(100vw,640px) - 130px)/${Math.max(w.length,1)}))`; }
/** תווית חלק דיבר בעברית ("n/v" נהיה "שם עצם / פועל"), או מחרוזת ריקה אם אין נתון. */
function posLabelHe(pos){
  const H=window.WORD_POS_HE||{};
  return (pos||"").split("/").map(p=>H[p]||"").filter(Boolean).join(" / ");
}
/** תגים קטנים מתחת למילה w (שורה אחת): חלק הדיבר, ואם יש גם הנושא (מדע, חברה, סביבה, כלכלה). */
function posChipHTML(w){
  const f=(window.WORD_FAMILY||{})[w], t=f?posLabelHe(f.pos):"", tp=(window.TOPIC_HE||{})[(window.WORD_TOPIC||{})[w]];
  return (t?`<span class="posChip">${t}</span>`:"")+(tp?` <span class="posChip topicChip">נושא: ${tp}</span>`:"");
}
/** כרטיס "המשפחה של המילה": הקרובות לפי חלק דיבר, כל אחת עם כפתור הקראה. ריק אם אין משפחה. */
function familyHTML(w){
  const f=(window.WORD_FAMILY||{})[w];
  if(!f||!f.fam.length) return "";
  const items=f.fam.map(([rw,rp])=>{
    const say=rw.replace(/'/g,"");
    return `<button class="famWord" data-act="${act((p0)=>{speak(p0,0.7)}, say)}" aria-label="להקשיב למילה ${say}"><bdi class="en">${rw}</bdi> <span class="famPos">${posLabelHe(rp)}</span> 🔊</button>`;
  }).join("");
  return `<div class="famBox"><b>המשפחה של המילה</b><div class="famRow">${items}</div></div>`;
}
