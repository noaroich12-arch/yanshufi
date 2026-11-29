/* 18j-explain-more.js: "הסבר קצר ועוד הסבר": שורה אחת ברורה, וכפתור למי שרוצה להעמיק.
   הסבר ארוך מפחיד ילדים, והם מפסיקים לקרוא. לכן כל חוק מוצג קודם בשורה אחת (js/data/rules-short.js), והמלא נפתח בכפתור.
   moreBox(html) מחזיר כפתור "עוד הסבר" ואזור מוסתר. ruleShort / grammarShort מחזירים את הנוסח הקצר (או null אם אין).
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

let MORE_N=0;
/** כוכביות מסמנות אנגלית בנוסחים הקצרים: *cat* הופך למילה באנגלית בכיוון הנכון. */
const enMark=s=>String(s).replace(/\*([^*]+)\*/g,'<bdi class="en">$1</bdi>');
/** החוק של שלב L בשורה אחת, או null אם עוד אין לו נוסח קצר. */
function ruleShort(L){ const s=L&&(window.RULE_SHORT||{})[L.id]; return s?enMark(s):null; }
/** החוק של נושא דקדוק t בשורה אחת, או null. */
function grammarShort(t){ const s=t&&(window.GRAMMAR_SHORT||{})[t.id]; return s?enMark(s):null; }

/** כפתור "עוד הסבר" שפותח וסוגר את html (מוסתר כברירת מחדל). label: טקסט הכפתור. */
function moreBox(html,label){
  const id="more"+(++MORE_N), txt=label||"עוד הסבר";
  return `<div class="more"><button class="btn ghost more-btn" aria-expanded="false" aria-controls="${id}" data-act="${act((i,t,el)=>moreToggle(i,t,el),id,txt)}">${txt} ▾</button>
    <div class="more-body" id="${id}" hidden>${html}</div></div>`;
}
/** פותח או סוגר את אזור ההסבר המורחב ומעדכן את הכפתור. */
function moreToggle(id,txt,el){
  const b=document.getElementById(id); if(!b) return;
  const open=b.hidden; b.hidden=!open;
  el.setAttribute("aria-expanded",String(open)); el.textContent=open?"הסתרה ▴":txt+" ▾";
}
