/* a11y-boot.js: שיפורי נגישות לאתר שבונה את המסכים בזמן ריצה (innerHTML).
   1. מסמן lang="en" על טקסט אנגלי (class="en"), כדי שקורא מסך יקריא אותו באנגלית.
   2. הופך רכיבים לחיצים שאינם כפתורים (span, div עם onclick) לכפתורים שאפשר להגיע אליהם במקלדת.
   3. הופך אזורי הודעה (class="msg") ל-aria-live, כדי שנכון/שגוי יוכרזו בקול.
   נטען אחרי כל קבצי המשחק. עוקב אחרי שינויים במסמך. */
(function () {
  'use strict';

  /** מסמן שפה והכרזות על כל מה שנוסף לדף. */
  function mark(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.en:not([lang])'), function (el) { el.setAttribute('lang', 'en'); });
    Array.prototype.forEach.call(root.querySelectorAll('.msg:not([aria-live])'), function (el) { el.setAttribute('aria-live', 'polite'); });
  }

  /** כשהמסך מצויר מחדש והפוקוס אבד (הכפתור שנלחץ נמחק), מחזיר אותו לכותרת המסך החדש.
      בלי זה משתמש מקלדת מוצא את עצמו בראש הדף אחרי כל לחיצה על כפתור במשחק. */
  function restoreFocus() {
    var app = document.getElementById('app');
    var a = document.activeElement;
    if (!app || (a && a !== document.body && document.body.contains(a))) return;
    var target = app.querySelector('h1, h2, h3') || app;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  mark(document);
  A11y.upgradeClickables(document.body);

  if (window.MutationObserver) {
    var pending = false;
    new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; mark(document); restoreFocus(); }, 40);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
