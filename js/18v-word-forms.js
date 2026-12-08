/* 18v-word-forms.js: פירוש למילה שהיא צורה של מילה מוכרת (שלב 2.1 בתוכנית עבודה 2).
   כשלוחצים על chips או carrying ואין להן פירוש משלהן, מחפשים את צורת הבסיס (chip, carry) ומראים את הפירוש שלה עם הערה.
   נקרא מ-heOf (09-station-games.js). סקריפט רגיל, חולק היקף גלובלי. */
/** צורות לא סדירות נפוצות: צורה -> מילת בסיס. */
const IRREG_BASE = {swam:"swim", ran:"run", ate:"eat", saw:"see", went:"go", came:"come", took:"take", gave:"give", made:"make", got:"get", sat:"sit", stood:"stand",
  told:"tell", found:"find", knew:"know", thought:"think", brought:"bring", bought:"buy", caught:"catch", taught:"teach", felt:"feel", kept:"keep", left:"leave", lost:"lose",
  met:"meet", paid:"pay", said:"say", sold:"sell", slept:"sleep", spent:"spend", wore:"wear", wrote:"write", drew:"draw", drove:"drive", flew:"fly", grew:"grow", threw:"throw",
  broke:"break", chose:"choose", fell:"fall", forgot:"forget", hid:"hide", held:"hold", rode:"ride", rose:"rise", sang:"sing", shook:"shake", spoke:"speak", stole:"steal",
  woke:"wake", won:"win", built:"build", began:"begin", begun:"begin", done:"do", did:"do", gone:"go", seen:"see", taken:"take", given:"give", written:"write", children:"child",
  men:"man", women:"woman", feet:"foot", teeth:"tooth", mice:"mouse", geese:"goose", people:"person", wolves:"wolf", leaves:"leaf", knives:"knife", lives:"life", better:"good", best:"good",
  worse:"bad", worst:"bad", were:"be", was:"be", been:"be", is:"be", are:"be", am:"be", had:"have", has:"have", does:"do"};
/** מחפש פירוש של צורת מילה. מחזיר טקסט עם הערה, או "" אם לא נמצא. */
function formHe(w){
  w=String(w||"").toLowerCase();
  const tries=[];
  if(IRREG_BASE[w]) tries.push(IRREG_BASE[w]);
  if(/'s$/.test(w)) tries.push(w.slice(0,-2));
  if(w.endsWith("ies")) tries.push(w.slice(0,-3)+"y");
  if(w.endsWith("ied")) tries.push(w.slice(0,-3)+"y");
  if(w.endsWith("iest")) tries.push(w.slice(0,-4)+"y");
  if(w.endsWith("ier")) tries.push(w.slice(0,-3)+"y");
  if(w.endsWith("ily")) tries.push(w.slice(0,-3)+"y");
  if(w.endsWith("es")) tries.push(w.slice(0,-2));
  if(w.endsWith("s")) tries.push(w.slice(0,-1));
  for(const suf of ["ed","ing","er","est","ly"]){
    if(!w.endsWith(suf) || w.length<suf.length+3) continue;
    const b=w.slice(0,-suf.length); tries.push(b+"e", b);   // קודם עם e: hated->hate ולא hat
    if(b.length>2 && b[b.length-1]===b[b.length-2]) tries.push(b.slice(0,-1));
  }
  for(const b of tries){
    if(!b || b===w || b.length<3 || FORM_BAD_BASE.has(b)) continue;
    const he=heOfExact(b); if(!he) continue;
    const more=/(ier|er)$/.test(w)?" (יותר)":/(iest|est)$/.test(w)?" (הכי)":"";   // שמות עצם כמו farmer מקבלים פירוש משלהם בקובץ gloss-form-fixes
    return `${he}${more}. מהמילה ${b}`;   // טקסט רגיל בלי תגיות: הפירוש נשמר גם בבנק המילים
  }
  return "";
}
/** מילות בסיס שנותנות פירוש שגוי לצורות שנראות כמוהן (noting≠not, uses≠us). */
const FORM_BAD_BASE = new Set(["not","on","off","us","even","tim","mat","corn","numb","shin","harp"]);
