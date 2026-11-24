/* legal-footer.js: מוסיף קישורים להצהרת הנגישות, למדיניות הפרטיות והעוגיות ולתנאי השימוש וזכויות היוצרים.
   שימוש: <script src="js/shared/legal-footer.js" data-base="legal/"></script>
   אפשר גם data-target="#selector" כדי להכניס את הקישורים למקום קיים (למשל מסך "אודות"),
   וזה חשוב באתרים שבהם הדף כולו נגלל בתוך אזור קבוע ואין תחתית רגילה. */
(function () {
  'use strict';

  var script = document.currentScript;
  var base = (script && script.getAttribute('data-base')) || 'legal/';
  var targetSel = script && script.getAttribute('data-target');

  /** בונה קישור. */
  function link(href, text) {
    var a = document.createElement('a');
    a.href = base + href; a.textContent = text;
    return a;
  }

  /** בונה את אזור הקישורים. */
  function build() {
    var nav = document.createElement('nav');
    nav.setAttribute('aria-label', 'מידע משפטי');
    nav.appendChild(link('accessibility.html', 'הצהרת נגישות'));
    nav.appendChild(link('privacy.html', 'פרטיות ועוגיות'));
    nav.appendChild(link('terms.html', 'תנאי שימוש וזכויות יוצרים'));
    return nav;
  }

  /** מכניס את האזור לדף. */
  function mount() {
    if (document.querySelector('.site-legal')) return;
    var holder = document.createElement('footer');
    holder.className = 'site-legal';
    holder.appendChild(build());
    var target = targetSel ? document.querySelector(targetSel) : null;
    (target || document.body).appendChild(holder);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
