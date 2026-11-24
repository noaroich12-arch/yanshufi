/* 00-act.js: רישום פעולות לכפתורים שנבנים בזמן ריצה, בלי onclick בתוך ה-HTML.
   במקום onclick="BR.step=${i};brEnter()" כותבים data-act="${act((i)=>{BR.step=i;brEnter()}, i)}".
   act רושם את הפונקציה (ואת הערכים שנקלטו בזמן הציור), ומחזיר מחרוזת "runAct(מספר,this)" שהמאזין המרכזי
   (js/shared/action-dispatch.js) מפעיל בלחיצה. הפונקציה מקבלת את הערכים שנקלטו, ואחריהם את הרכיב שנלחץ (el).
   כך הקוד רץ כמו קודם, אבל ה-CSP לא צריכה unsafe-inline.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. */

const ACT_LIST = [];

/** רושם פעולה ומחזיר מחרוזת קריאה אליה, לשימוש בתכונה data-act / data-change / data-input. */
function act(fn, ...captured) {
  ACT_LIST.push({ fn: fn, captured: captured });
  return 'runAct(' + (ACT_LIST.length - 1) + ',this)';
}

/** מפעיל פעולה רשומה: הערכים שנקלטו ואחריהם הרכיב שנלחץ. */
function runAct(n, el) {
  const a = ACT_LIST[n];
  if (a) return a.fn.apply(null, a.captured.concat([el]));
}

/** מקבל פונקציה או מחרוזת קוד פשוטה (למשל "goMap()" או "showStation('c1',true)") ומחזיר מחרוזת קריאה לשימוש ב-data-act.
    מחרוזת מורצת בעזרת runCode (בלי eval): רק קריאה לפונקציה גלובלית עם ארגומנטים פשוטים, והשמה ל-SCOPE_W. */
function actFrom(x) {
  return typeof x === 'function' ? act(() => x()) : act(() => runCode(x));
}
