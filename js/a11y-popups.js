/* a11y-popups.js: נגישות לחלונות הקופצים של המשחק (div.pop: טולי, רגע של נשימה, חגיגה, בדיקת מיקרופון).
   כל חלון מקבל תפקיד dialog ושם, הפוקוס עובר פנימה, Tab נשאר בתוכו, Esc סוגר, ובסגירה הפוקוס חוזר לכפתור שפתח.
   נטען אחרי a11y-boot.js. תלוי ב-A11y.trapFocus (js/shared/a11y-helpers.js). */
(function () {
  'use strict';

  var open = [];   // חלונות פתוחים: {pop, release}

  /** שם נגיש לחלון: הכותרת הראשונה שבתוכו, או "חלון". */
  function labelOf(pop) {
    var h = pop.querySelector('h1, h2, h3, h4');
    return (h && h.textContent.trim()) || 'חלון';
  }

  /** סוגר חלון. חלון בדיקת המיקרופון משחרר גם את המיקרופון דרך הפונקציה של המשחק. */
  function closePop(pop) {
    if (pop.classList.contains('mict') && typeof micTestStop === 'function') { micTestStop(); return; }
    pop.remove();
  }

  /** מכין חלון חדש: תפקיד, שם, פוקוס פנימה, Esc סוגר, ו-Tab נשאר בפנים. */
  function enhance(pop) {
    if (open.some(function (o) { return o.pop === pop; })) return;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-modal', 'true');
    pop.setAttribute('aria-label', labelOf(pop));
    open.push({ pop: pop, release: A11y.trapFocus(pop, function () { closePop(pop); }) });
  }

  /** חלון שנסגר: משחרר את המלכודת ומחזיר את הפוקוס לכפתור שפתח אותו. */
  function sweepClosed() {
    open = open.filter(function (o) {
      if (o.pop.isConnected) return true;
      o.release();
      return false;
    });
  }

  /** רק div.pop שהוא ילד ישיר של body הוא חלון (בלון שפוצץ מקבל גם הוא class="pop"). */
  function isPopup(node) {
    return node.nodeType === 1 && node.tagName === 'DIV' && node.classList.contains('pop') && node.parentNode === document.body;
  }

  if (!window.MutationObserver || !window.A11y) return;
  new MutationObserver(function (records) {
    records.forEach(function (r) {
      Array.prototype.forEach.call(r.addedNodes, function (n) { if (isPopup(n)) enhance(n); });
    });
    sweepClosed();
  }).observe(document.body, { childList: true });
})();
