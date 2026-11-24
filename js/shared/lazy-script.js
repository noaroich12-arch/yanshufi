/* lazy-script.js: טעינה של קובץ סקריפט רק כשצריך אותו, ופעם אחת בלבד.
   סקריפט רגיל (לא מודול): מגדיר את loadScriptOnce בהיקף הגלובלי. הקובץ נטען מאותו אתר, ולכן מותר לפי ה-CSP (script-src 'self'). */

/** הבטחות של קבצים שכבר התחילו להיטען, לפי כתובת. כך אותו קובץ לא נטען פעמיים. */
const lazyScriptPromises = {};

/** טוען את הקובץ src פעם אחת. מחזיר הבטחה שאף פעם לא נכשלת: true אם הקובץ נטען, false אם לא. */
function loadScriptOnce(src){
  if(lazyScriptPromises[src]) return lazyScriptPromises[src];
  lazyScriptPromises[src] = new Promise(resolve=>{
    const s = document.createElement("script");
    s.src = src;
    s.onload = ()=>resolve(true);
    s.onerror = ()=>{ delete lazyScriptPromises[src]; s.remove(); resolve(false); }; // נכשל: בפעם הבאה אפשר לנסות שוב
    document.head.appendChild(s);
  });
  return lazyScriptPromises[src];
}
