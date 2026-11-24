/* action-dispatch.js: מחבר לחיצות לפונקציות בלי onclick בתוך ה-HTML.
   במקום <button onclick="F.go('home')"> כותבים <button data-act="go('home')"> (ובשדה: data-input="bankQ(this.value)").
   מאזין אחד על המסמך מוצא את הרכיב, מפרק את שם הפונקציה והארגומנטים, וקורא ל-window.F[שם].
   ארגומנטים מותרים: מחרוזת בגרשיים, מספר, true, false, null, this, this.value. שום דבר אחר לא מורץ (אין eval),
   ולכן אפשר להפעיל CSP של script-src 'self'. תומך גם בקידומת F. או window. לתאימות לקוד ישן. */
(function () {
  'use strict';

  /** מפרק מחרוזת ארגומנטים לרשימת ערכים. el הוא הרכיב שנלחץ (עבור this). */
  function parseArgs(src, el) {
    var out = [], i = 0, n = src.length;
    while (i < n) {
      while (i < n && /[\s,]/.test(src[i])) i++;
      if (i >= n) break;
      var c = src[i], tok;
      if (c === "'" || c === '"' || c === '`') {          // מחרוזת (גם בגרשיים הפוכים)
        var q = c, s = '';
        i++;
        while (i < n && src[i] !== q) { if (src[i] === '\\' && i + 1 < n) i++; s += src[i++]; }
        i++;
        out.push(s);
        continue;
      }
      var j = i;
      while (j < n && src[j] !== ',') j++;
      tok = src.slice(i, j).trim();
      i = j;
      if (tok === 'this') out.push(el);
      else if (tok === 'this.value') out.push(el.value);
      else if (tok === 'this.checked') out.push(el.checked);
      else if (tok === 'true') out.push(true);
      else if (tok === 'false') out.push(false);
      else if (tok === 'null') out.push(null);
      else if (/^-?\d+(\.\d+)?$/.test(tok)) out.push(parseFloat(tok));
      /* כל דבר אחר מתעלמים ממנו (בכוונה) */
    }
    return out;
  }

  /** מריץ את הפעולה שכתובה בתכונה של הרכיב. */
  function run(el, attr) {
    var m = /^\s*(?:F\.|window\.)?(\w+)\((.*)\)\s*;?\s*$/.exec(el.getAttribute(attr) || '');
    var F = window.F;
    if (!m || !F || typeof F[m[1]] !== 'function') {
      // כפתור מת: שם הפעולה לא רשום. נרשם לקונסולה כדי שבדיקות (click_all.py) ימצאו אותו
      try { console.error('action-dispatch: פעולה לא מוכרת או מבנה לא נתמך: ' + (el.getAttribute(attr) || '').slice(0, 60)); } catch (e) { /* אין קונסולה */ }
      return;
    }
    F[m[1]].apply(F, parseArgs(m[2], el));
  }

  /** עולה מהרכיב שנלחץ כלפי מעלה (כמו בועת אירוע רגילה) ומריץ כל רכיב עם data-act. */
  function onClick(e) {
    for (var el = e.target; el && el !== document; el = el.parentElement) {
      if (el.hasAttribute && el.hasAttribute('data-act')) run(el, 'data-act');
      if (e.cancelBubble) break;   // פונקציה קראה ל-stopPropagation: מפסיקים לעלות, כמו בועת אירוע רגילה
    }
  }

  function onInput(e) {
    var el = e.target;
    if (el && el.hasAttribute && el.hasAttribute('data-input')) run(el, 'data-input');
  }

  function onChange(e) {
    var el = e.target;
    if (el && el.hasAttribute && el.hasAttribute('data-change')) run(el, 'data-change');
  }

  function onToggle(e) {
    var el = e.target;
    if (el && el.hasAttribute && el.hasAttribute('data-toggle')) run(el, 'data-toggle');
  }

  document.addEventListener('click', onClick);
  document.addEventListener('input', onInput);
  document.addEventListener('change', onChange);
  document.addEventListener('toggle', onToggle, true);   // אירוע toggle (של <details>) לא עולה בבועה, ולכן מאזינים בשלב הלכידה
})();
