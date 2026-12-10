/* 18aw-calm-lists.js: מסך רגוע. רשימה ארוכה מוצגת במנות: כמה פריטים ראשונים, והשאר מאחורי כפתור "עוד".
   סיבה: לתלמידים שאנגלית מפחידה אותם, וללקות ראייה, מסך עם עשרות שורות הוא מאמץ כבר בהתחלה.
   הפונקציות: foldList (רשימת HTML), foldTable (טבלה). הסגנון של הכפתור ב-css/comfort.css (moreList). */

/** מחזיר את n הפריטים הראשונים של items (מערך מחרוזות HTML), ואת השאר בתוך פתיחה "עוד כמה". */
function foldList(items, n, noun){
  if(items.length<=n+2) return items.join("");
  const rest=items.slice(n);
  return items.slice(0,n).join("")+`<details class="moreList"><summary>➕ עוד ${rest.length} ${noun||"פריטים"}</summary>${rest.join("")}</details>`;
}
/** טבלה עם כותרת head (HTML של שורת כותרות) ושורות rows: n שורות ראשונות, והשאר בטבלה שנייה מאחורי כפתור "עוד". */
function foldTable(head, rows, n, noun, style){
  const tbl=r=>`<div style="overflow-x:auto"><table style="${style||"margin:8px auto;border-collapse:collapse;min-width:300px"}">${head}${r.join("")}</table></div>`;
  if(rows.length<=n+2) return tbl(rows);
  const rest=rows.slice(n);
  return tbl(rows.slice(0,n))+`<details class="moreList"><summary>➕ עוד ${rest.length} ${noun||"שורות"}</summary>${tbl(rest)}</details>`;
}
