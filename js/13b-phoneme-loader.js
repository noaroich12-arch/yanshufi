/* 13b-phoneme-loader.js: טעינה לפי דרישה של הקלטות הצלילים הבודדים (PH_WAV, כ-0.8MB כי השמע יושב בתוך הקובץ).
   ההקלטות משמשות רק בכפתור "לאט מאוד, צליל אחרי צליל" (speakSlow ב-13), ולכן הן לא נטענות בפתיחת המשחק.
   סקריפט רגיל (לא מודול): חולק היקף גלובלי עם שאר הקבצים. תלוי ב-js/shared/lazy-script.js. */

const PHONEME_RECORDINGS_SRC = "js/data/phoneme-recordings.js";
const PHONEME_LOAD_TIMEOUT_MS = 4000;   // ברשת איטית לא מחכים יותר מזה: ממשיכים בקול הרגיל

/** מתחיל לטעון את ההקלטות ברקע (פעם אחת). נקרא כשנפתחת עזרה של מילה, כדי שיהיו מוכנות עד שלוחצים על "לאט מאוד". */
function prefetchPhonemeRecordings(){ loadScriptOnce(PHONEME_RECORDINGS_SRC); }

/** קורא ל-cb פעם אחת: כשההקלטות מוכנות, או כשהטעינה נכשלה או חלפו 4 שניות (אז sound ב-speakSlow חוזר לקול הרגיל). */
function withPhonemeRecordings(cb){
  if(typeof PH_WAV!=="undefined"){ cb(); return; }
  let called=false;
  const go=()=>{ if(!called){ called=true; cb(); } };
  loadScriptOnce(PHONEME_RECORDINGS_SRC).then(go);
  setTimeout(go, PHONEME_LOAD_TIMEOUT_MS);
}
