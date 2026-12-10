/* js/bundle-1-5.js: חבילה אוטומטית מ-tools/build_bundle.py. לא לערוך כאן, עורכים את קבצי המקור ומריצים שוב. */
;
/* ---- js/shared/lazy-script.js ---- */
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
;
/* ---- js/shared/safe-storage.js ---- */
/* safe-storage.js: שכבת אחסון מקומי שלא קורסת.
   עוטפת localStorage ב-try/catch, מגנה על נתון משובש, ועוברת לזיכרון זמני כשהאחסון חסום או מלא.
   כל מפתח שהאתר שומר חייב להופיע גם ב-compliance.json (הסורק בודק). */
var SafeStore = (function () {
  'use strict';

  var memory = {};   // גיבוי בזיכרון כשהאחסון לא זמין (מצב פרטי, חסום, מלא)

  /** מחזיר את אובייקט האחסון, או null אם אי אפשר להשתמש בו. */
  function backend() {
    try {
      var s = window.localStorage, t = '__probe__';
      s.setItem(t, '1'); s.removeItem(t);
      return s;
    } catch (e) { return null; }
  }

  /** קורא ערך טקסט. מחזיר את ברירת המחדל אם אין ערך או יש תקלה. */
  function get(key, fallback) {
    var s = backend();
    try {
      var v = s ? s.getItem(key) : (key in memory ? memory[key] : null);
      return v === null || v === undefined ? fallback : v;
    } catch (e) { return fallback; }
  }

  /** כותב ערך טקסט. מחזיר true אם נשמר באחסון הקבוע, false אם רק בזיכרון. */
  function set(key, value) {
    var s = backend();
    memory[key] = String(value);
    if (!s) return false;
    try { s.setItem(key, String(value)); return true; } catch (e) { return false; }
  }

  /** מוחק מפתח אחד. */
  function del(key) {
    delete memory[key];
    var s = backend();
    try { if (s) s.removeItem(key); } catch (e) { /* מתעלמים */ }
  }

  /** קורא JSON. אם הנתון משובש או לא עובר את בדיקת המבנה, מחזיר את ברירת המחדל. */
  function getJSON(key, fallback, validate) {
    var raw = get(key, null);
    if (raw === null) return fallback;
    try {
      var obj = JSON.parse(raw);
      if (validate && !validate(obj)) return fallback;
      return obj;
    } catch (e) { return fallback; }
  }

  /** כותב JSON. */
  function setJSON(key, obj) {
    try { return set(key, JSON.stringify(obj)); } catch (e) { return false; }
  }

  /** מוחק את כל המפתחות שברשימה. מפתח שמסתיים ב-* מתאים לכל מה שמתחיל כמוהו. */
  function clearKeys(patterns) {
    var s = backend(), keys = [], i, j;
    try { if (s) for (i = 0; i < s.length; i++) keys.push(s.key(i)); } catch (e) { /* מתעלמים */ }
    for (var k in memory) keys.push(k);
    for (i = 0; i < keys.length; i++) {
      for (j = 0; j < patterns.length; j++) {
        var p = patterns[j];
        var hit = p.slice(-1) === '*' ? keys[i].indexOf(p.slice(0, -1)) === 0 : keys[i] === p;
        if (hit) { del(keys[i]); break; }
      }
    }
  }

  return { get: get, set: set, del: del, getJSON: getJSON, setJSON: setJSON, clearKeys: clearKeys, available: function () { return !!backend(); } };
})();
;
/* ---- js/shared/a11y-helpers.js ---- */
/* a11y-helpers.js: כלי נגישות קטנים לשימוש חוזר.
   announce: הכרזה לקורא מסך. setScreen: מעבר מסך נגיש. trapFocus: מלכוד פוקוס בחלון.
   upgradeClickables: הופך span/div עם onclick לכפתור שאפשר להגיע אליו במקלדת. escapeHtml: ניקוי טקסט. */
var A11y = (function () {
  'use strict';

  var liveEl = null;

  /** מחזיר (ויוצר אם צריך) אזור הכרזה סמוי. */
  function liveRegion() {
    if (liveEl) return liveEl;
    liveEl = document.createElement('div');
    liveEl.className = 'sr-only';
    liveEl.setAttribute('role', 'status');
    liveEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(liveEl);
    return liveEl;
  }

  /** מכריז הודעה בקול לקורא מסך (בלי להציג אותה). */
  function announce(message) {
    var el = liveRegion();
    el.textContent = '';
    setTimeout(function () { el.textContent = message; }, 60);   // ריקון קצר כדי שגם הודעה חוזרת תוכרז
  }

  /** מעדכן כותרת דף, מזיז פוקוס לכותרת המסך ומכריז. נקרא אחרי כל החלפת מסך. */
  function setScreen(title, headingEl) {
    var site = document.documentElement.getAttribute('data-site-name') || '';
    document.title = (site && title !== site) ? title + ' | ' + site : title;   // בלי כפילות כשהכותרת היא שם האתר
    if (headingEl) {
      if (!headingEl.hasAttribute('tabindex')) headingEl.setAttribute('tabindex', '-1');
      headingEl.focus({ preventScroll: false });
    }
    announce(title);
  }

  /** מחזיר את הרכיבים שאפשר להגיע אליהם בפוקוס בתוך אלמנט. */
  function focusables(container) {
    return Array.prototype.slice.call(container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function (el) { return el.offsetParent !== null; });
  }

  /** מונע מהפוקוס לצאת מחלון. מחזיר פונקציה שמשחררת (וגם מחזירה פוקוס לכפתור שפתח). */
  function trapFocus(container, onEscape) {
    var opener = document.activeElement;
    function onKey(e) {
      if (e.key === 'Escape' && onEscape) { e.preventDefault(); onEscape(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(container);
      if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    container.addEventListener('keydown', onKey);
    var f0 = focusables(container);
    if (f0.length) f0[0].focus();
    return function release() {
      container.removeEventListener('keydown', onKey);
      if (opener && opener.focus) opener.focus();
    };
  }

  /** הופך אלמנט שאינו כפתור אבל יש לו onclick לכפתור נגיש: תפקיד, פוקוס, Enter ורווח. */
  function upgrade(el) {
    if (el.getAttribute('data-a11y-up')) return;
    el.setAttribute('data-a11y-up', '1');
    el.setAttribute('role', 'button');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  }

  /** משדרג את כל הרכיבים הלחיצים שאינם כפתורים, ועוקב אחרי מסכים שנבנים מחדש. */
  function upgradeClickables(root) {
    var skip = ':not(button):not(a):not(input):not(select):not(textarea):not([role="button"])';
    var sel = '[onclick]' + skip + ', [data-act]' + skip;
    function run(scope) { Array.prototype.forEach.call(scope.querySelectorAll(sel), upgrade); }
    run(root);
    if (!window.MutationObserver) return;
    var pending = false;
    new MutationObserver(function () {
      if (pending) return; pending = true;
      setTimeout(function () { pending = false; run(root); }, 50);
    }).observe(root, { childList: true, subtree: true });
  }

  /** מנקה טקסט לפני הכנסה ל-HTML. */
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  return { announce: announce, setScreen: setScreen, trapFocus: trapFocus, upgradeClickables: upgradeClickables, escapeHtml: escapeHtml };
})();
;
/* ---- js/shared/consent-gate.js ---- */
/* consent-gate.js: הסכמה ברגע הצורך לשירות חיצוני או לתכונת מכשיר (מילון, מיקרופון).
   לא באנר כללי: החלון מופיע רק כשלוחצים על הפעולה, ואומר מה יישלח, למי ולמה.
   "אפשר" נשמר (consent.<שם>) וניתן לביטול בעמוד הפרטיות. "לא עכשיו" לא נשמר ולא פוגע בשאר האתר.
   תלוי ב-safe-storage.js וב-a11y-helpers.js. */
var ConsentGate = (function () {
  'use strict';

  var PREFIX = 'consent.';

  /** האם כבר ניתנה הסכמה לשירות הזה. */
  function has(id) { return SafeStore.get(PREFIX + id, '') === 'yes'; }

  /** מבטל הסכמה שניתנה. */
  function revoke(id) { SafeStore.del(PREFIX + id); }

  /** בונה אלמנט עם טקסט. */
  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }

  /** מציג את חלון ההסכמה ומחזיר Promise עם true או false.
      opts: { title, text (שורות מופרדות ב-\n), yes, no, moreUrl, moreLabel } */
  function ask(id, opts) {
    if (has(id)) return Promise.resolve(true);
    return new Promise(function (resolve) {
      var backdrop = el('div', '', 'cg-backdrop');
      var box = el('div', '', 'cg-dialog');
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');
      var h = el('h2', opts.title);
      h.id = 'cg-title-' + id;
      box.setAttribute('aria-labelledby', h.id);
      box.appendChild(h);
      String(opts.text || '').split('\n').forEach(function (line) { if (line) box.appendChild(el('p', line)); });
      if (opts.moreUrl) {
        var a = el('a', opts.moreLabel || 'מה עוד כדאי לדעת', 'cg-more');
        a.href = opts.moreUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
        box.appendChild(a);
      }
      var actions = el('div', '', 'cg-actions');
      var yes = el('button', opts.yes || 'אפשר', 'cg-yes'); yes.type = 'button';
      var no = el('button', opts.no || 'לא עכשיו', 'cg-no'); no.type = 'button';
      actions.appendChild(yes); actions.appendChild(no); box.appendChild(actions);
      backdrop.appendChild(box); document.body.appendChild(backdrop);

      var release = null;
      function finish(answer) {
        if (release) release();
        backdrop.remove();
        if (answer) SafeStore.set(PREFIX + id, 'yes');
        resolve(answer);
      }
      yes.addEventListener('click', function () { finish(true); });
      no.addEventListener('click', function () { finish(false); });
      release = A11y.trapFocus(box, function () { finish(false); });
    });
  }

  return { ask: ask, has: has, revoke: revoke };
})();
;
/* ---- js/shared/action-dispatch.js ---- */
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
;
/* ---- js/00-act.js ---- */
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
;
/* ---- js/01-sounds.js ---- */
/* 01-sounds.js: צלילים: איך כל אות וצירוף נשמעים, באותיות עבריות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ צלילים: כך כל אות או צירוף נשמעים, באותיות עבריות ============ */
const SOUND = {
  // עיצורים
  b:"ב", c:"ק", d:"ד", f:"פ", g:"ג", h:"ה", j:"ג׳", k:"ק", l:"ל", m:"מ", n:"נ", p:"פּ",
  q:"ק", r:"ר", s:"ס", t:"ט", v:"ו", w:"וו", x:"קס", y:"י", z:"ז",
  // צירופים
  ck:"ק", sh:"ש", ch:"צ׳", tch:"צ׳", th:"ת׳", wh:"וו", ng:"נג", nk:"נק", qu:"קוו", ph:"פ",
  // אות כפולה נשמעת פעם אחת
  gg:"ג", dd:"ד", ll:"ל", ss:"ס", ff:"פ", zz:"ז", tt:"ט", nn:"נ", pp:"פּ", bb:"ב", mm:"מ", rr:"ר",
};
/* מילות עוגן: מילים מוכרות שיש בהן בדיוק את אותו צליל (בעברית אין צליל מדויק) */
// המילה הראשונה תמיד מתחילה בתנועה עצמה: כך הצליל הכי בולט
const ANCHOR = {
  a:["app","happy","Batman"],
  e:["elephant","Netflix","hello"],
  i:["Instagram","TikTok","bingo"],
  o:["office","hot dog","pop"],
  u:["umbrella","fun","lucky"]
};
// הכי קרוב בערבית או בעברית (קירוב בלבד; תלוי במבטא)
const ARABIC = {
  a:"פתחה בהירה שנמשכת קצת לכיוון אֶ, כמו ב-<span class='ar'>كَلب</span>. חיוך רחב.",
  e:"אֶ עברית רגילה. כאן העברית מדויקת.",
  i:"כסרה קצרה, כמו ב-<span class='ar'>بِنت</span>. בין אִ לאֶ, רפויה ולא מתוחה.",
  o:"פתחה <b>עמוקה</b>, כמו אחרי ط או ص: <span class='ar'>طَب</span>, <span class='ar'>صَح</span>. הצליל יוצא מאחור.",
  u:"אַ קצרה ורפויה, כמו \"אַה\" של עייפות. כמעט בלי מאמץ בפה."
};
// הצליל הארוך (e קסומה): התנועה אומרת את השם שלה
const LONG = {a:"game", e:"these", i:"bike", o:"home", u:"cute"};
const CONS = "bcdfghjklmnpqrstvwxz";
function magicIdx(cs){ // מילה עם e קסומה: [מקום התנועה, מקום ה-e השקטה]
  const n=cs.length; if(n<3||cs[n-1]!=="e") return [];
  const j=n-2; if(/^[aeiouy]$/.test(cs[j])) return [];
  return /^[aeiou]$/.test(cs[j-1]||"") ? [j-1,n-1] : [];
}
// סוגי סימון: מה צובעים באדום בכל שלב
const FOCUS = {
 "@v":{set:c=>/^[aeiou]$/.test(c), hl:"[aeiou]"},
 "@dbl":{set:c=>["ll","ss","ff","zz"].includes(c), hl:"(ll|ss|ff|zz)"},
 "@ck":{set:c=>["ck","c","k"].includes(c), hl:"(ck|c|k)"},
 "@ch":{set:c=>c==="ch"||c==="tch", hl:"t?ch"},
 "@th":{set:c=>c==="th"||c==="wh", hl:"(th|wh)"},
 "@ng":{set:c=>["ng","nk","x"].includes(c), hl:"(ng|nk|x)"},
 "@dg":{set:c=>["sh","ch","tch","th","wh","ck","ng","nk","ll","ss","ff","zz"].includes(c), hl:"(tch|sh|ch|th|wh|ck|ng|nk|ll|ss|ff|zz)"},
 "@start":{idx:cs=>{const o=[];for(let i=0;i<cs.length&&!/[aeiouy]/.test(cs[i]);i++)o.push(i);return o.length>=2?o:[];}, hl:"^(sh|th|[bcdfgklmnprstvwz]){2,3}"},
 "@end":{idx:cs=>{const o=[];for(let i=cs.length-1;i>=0&&!/^[aeiou]$/.test(cs[i]);i--)o.push(i);return o.length>=2&&o.every(i=>cs[i].length===1)?o:[];}, hl:"[bdfgklmnprstvxz][bcdfgklmnprstvxz](?=[^a-z]*$)"},
 "@s":{idx:cs=>{const n=cs.length; if(cs[n-1]!=="s"||n<3) return []; if(cs[n-2]==="e"&&["x","s","ss","sh","ch","z"].includes(cs[n-3])) return [n-2,n-1]; return [n-1];}, hl:"((?<=(x|s|sh|ch))es|s)(?=[^a-z]*$)"},
 "@magic":{idx:magicIdx, hl:"[aeiou](?=["+CONS+"]{1,2}e\\b)|(?<=[aeiou]["+CONS+"]{1,2})e\\b"},
 "@none":{set:()=>false, hl:"(?!x)x"},
 "@cg":{idx:cs=>cs.map((c,i)=>(((c==="c"||c==="g")&&/^[eiy]/.test(cs[i+1]||""))||c==="dge")?i:-1).filter(i=>i>=0), hl:"c(?=[eiy])|g(?=[eiy])|dge"},
 "@open":{idx:cs=>(cs.length<=3&&/^[aeiou]$/.test(cs[cs.length-1]))?[cs.length-1]:[], hl:"(?<=^[a-z]{0,2})[aeiou](?=[^a-z]*$)"},
 "@ed":{idx:cs=>{const n=cs.length; return (n>3&&cs[n-2]==="e"&&cs[n-1]==="d")?[n-2,n-1]:[];}, hl:"ed(?=[^a-z]*$)"},
 "@ing":{idx:cs=>{const n=cs.length; return (n>2&&cs[n-2]==="i"&&cs[n-1]==="ng")?[n-2,n-1]:[];}, hl:"ing(?=[^a-z]*$)"},
 "@le":{idx:cs=>{const n=cs.length; return (n>2&&cs[n-2]==="l"&&cs[n-1]==="e")?[n-2,n-1]:[];}, hl:"le(?=[^a-z]*$)"},
 "@er":{idx:cs=>{const n=cs.length; if(cs[n-1]==="er") return [n-1]; if(n>3&&cs[n-3]==="e"&&cs[n-2]==="s"&&cs[n-1]==="t") return [n-3,n-2,n-1]; return [];}, hl:"(er|est)(?=[^a-z]*$)"},
 "@pre":{idx:cs=>((cs[0]==="u"&&cs[1]==="n")||(cs[0]==="r"&&cs[1]==="e"))?[0,1]:[], hl:"^(un|re)"},
 "@suf":{idx:cs=>sufIdx(cs,/(ful|less|ness|ly)$/), hl:"(ful|less|ness|ly)(?=[^a-z]*$)"},
 "@dbl2":{set:c=>["tt","nn","mm","pp","gg","dd","bb"].includes(c), hl:"(tt|nn|mm|pp|gg|dd|bb)"},
 "@wa":{idx:cs=>cs.map((c,i)=>((c==="a"||c==="or")&&cs[i-1]==="w")?i:-1).filter(i=>i>=0), hl:"(?<=w)(a|or)"}
};
FOCUS["@blend"]={idx:cs=>[...new Set(FOCUS["@start"].idx(cs).concat(FOCUS["@end"].idx(cs)))], hl:FOCUS["@start"].hl+"|"+FOCUS["@end"].hl};
FOCUS["@long"]={idx:cs=>{const m=magicIdx(cs); if(m.length) return m; const n=cs.length; return (cs[n-1]==="y"||(n<=3&&/^[aeiou]$/.test(cs[n-1])))?[n-1]:[];}, hl:FOCUS["@magic"].hl+"|y(?=[^a-z]*$)"};
FOCUS["@sfx"]={idx:cs=>[...new Set(["@ed","@ing","@er","@le","@pre","@suf"].flatMap(k=>FOCUS[k].idx(cs)))], hl:"(ed|ing|er|est|le|ful|less|ness|ly)(?=[^a-z]*$)|^(un|re)"};
// אילו חלקים במילה מכסים את הסיומת (לפי אותיות)
function sufIdx(cs, re){
  const w=cs.join(""), m=w.match(re); if(!m) return [];
  const from=w.length-m[0].length, out=[]; let pos=0;
  cs.forEach((c,i)=>{ if(pos>=from) out.push(i); pos+=c.length; });
  return out;
}
/** מחזיר ביטוי רגולרי שמתאים לצליל של השלב (אחד או כמה), כדי להדגיש אותו בתוך מילה. */
function hlRe(focus){
  if(Array.isArray(focus)) return "("+focus.slice().sort((a,b)=>b.length-a.length).join("|")+")";
  return FOCUS[focus] ? FOCUS[focus].hl : focus;
}
// e בסוף פועל עם ed: איזה צליל? ט, ד או אִד
function edKind(word){ const st=word.slice(0,-2); return /[td]$/.test(st)?"id":/(p|k|s|x|f|sh|ch|ck)$/.test(st)?"t":"d"; }
function anchorWord(w, v){ // מסמן במילת העוגן את הצליל של השלב
  const sp = Array.isArray(v) || (v && v[0]==="@");
  try{ return w.replace(new RegExp(hlRe(v), sp?"gi":"i"), m=>`<span class="focus">${m}</span>`); }catch(e){ return w; }
}
/** שורת מילות עוגן לצליל v: לכל מילה כפתור שמשמיע אותה ומדגיש בה את הצליל. */
function anchorsRow(v, list){
  list = list || ANCHOR[v]; if(!list) return "";
  return `<div class="row">${list.map(w=>`<button class="opt en" data-act="speak('${w}',0.7)">🔊 ${anchorWord(w,v)}</button>`).join("")}</div>`;
}
const MULTI = ["eigh","ture","tion","sion","igh","tch","dge","air","are","ear","all","alk","alf","alm",
  "ee","ea","ai","ay","oa","oe","ow","ie","oo","ew","ue","ar","or","er","ir","ur","oi","oy","ou","aw","au","ey","kn","wr","mb","gh",
  "ck","sh","ch","th","wh","ng","nk","qu","ph","gg","dd","ll","ss","ff","zz","tt","nn","pp","bb","mm","rr"]; // מחפשים קודם צירופים ארוכים
// איך נשמעים צמדי התנועות והצירופים החדשים
const VT = {ee:"אִיי",ea:"אִיי",ai:"אֵיי",ay:"אֵיי",oa:"אוֹוּ",oe:"אוֹוּ",ow:"אוֹוּ / אָאוּ",ie:"אַיי",igh:"אַיי",eigh:"אֵיי",oo:"אוּ",ew:"אוּ",ue:"אוּ",
  ar:"אָר",or:"אוֹר",er:"אֶר",ir:"אֶר",ur:"אֶר",oi:"אוֹי",oy:"אוֹי",ou:"אָאוּ",aw:"אוֹ",au:"אוֹ",all:"אוֹל",alk:"אוֹק",alf:"אַף",alm:"אָם",
  air:"אֵר",are:"אֵר",ear:"אִיר",ey:"אִי",ture:"צ׳ֶר",tion:"שֶן",sion:"ז׳ֶן",dge:"ג׳",kn:"נ",wr:"ר",mb:"מ",gh:"ג"};
let CUR_L=null; // השלב הפתוח עכשיו (לצלילים מיוחדים של השלב)
/** מפרק מילה לחלקי צליל (אות בודדת או צירוף כמו sh ו-ai) ומחזיר אותם ברשימה. */
function chunk(word){
  const w=word.toLowerCase(), out=[]; let i=0;
  while(i<w.length){
    const m = MULTI.find(g=>w.startsWith(g,i));
    if(m){ out.push(m); i+=m.length; } else { out.push(w[i]); i++; }
  }
  return out;
}
;
/* ---- js/data/levels-core.js ---- */
/* levels-core.js: השלבים והתחנות (הליבה: מילים שזוכרים בעל פה ורשימת השלבים הראשונים). שם הקובץ הקודם: 02-stations.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ מילים שזוכרים בעל פה (לא לפי החוק) ============ */
const SIGHT = ["the","a","is","on","in","to","has","and","i","my","it","of","his","was","we","he","she","you","said","are",
 "have","what","do","go","so","no","her","me","be","they","two","one","for","or","your","look","oh","into","an"];

/* ============ השלבים ============ */
const LEVELS = [
 {id:"a", world:0, title:"a קצרה", key:"a", ready:true, focus:"a",
  rule:"כשיש במילה <b>תנועה אחת בלבד</b> והיא באמצע, בין עיצורים, היא כמעט תמיד <b>קצרה</b>.<br>האות <b class='en'>a</b> נשמעת כמו ה-a ב-<b class='en'>app</b>, ב-<b class='en'>happy</b> או ב-<b class='en'>Batman</b>. זה לא בדיוק א׳ עברית: הפה נפתח רחב, כמו בחיוך גדול.<br>ככה אפשר לקרוא גם מילה שלא מכירים: <b>צליל אחרי צליל</b>.",
  ex:"cat",
  words:[["ant","נמלה"],["add","להוסיף"],["cat","חתול"],["map","מפה"],["bag","תיק"],["hat","כובע"],["fan","מאוורר"],["jam","ריבה"],["sad","עצוב"],["tap","ברז"],["ram","איל"],["gap","רווח"]],
  listen:[["hat",["hat","hot","hit"]],["map",["mop","map","mat"]],["bag",["bag","big","bug"]]],
  ladder:["cat","hat","ham","jam","jab"],
  reads:[["a fat cat","חתול שמן"],["a hat and a bag","כובע ותיק"],["The cat is on the mat.","החתול על השטיחון."],["Sam has a tan hat.","לסאם יש כובע חום בהיר."],["Dad ran to the van.","אבא רץ לטנדר."]],
  para:[["Sam has a cat.","לסאם יש חתול."],["The cat is fat.","החתול שמן."],["The cat sat on a mat.","החתול ישב על שטיחון."],["Sam has a hat.","לסאם יש כובע."],["The cat ran to the hat.","החתול רץ אל הכובע."],["The cat sat in the hat!","החתול ישב בתוך הכובע!"]]
 },
 {id:"e", world:0, title:"e קצרה", key:"e", ready:true, focus:"e",
  rule:"אותו חוק: <b>תנועה אחת</b> באמצע מילה קצרה היא <b>קצרה</b>.<br>האות <b class='en'>e</b> נשמעת כמו ה-e ב-<b class='en'>elephant</b>, ב-<b class='en'>Netflix</b> או ב-<b class='en'>hello</b>. זה הכי קרוב לצליל העברי.<br>הקושי הוא להבדיל בינה לבין <b class='en'>a</b>: <span class='en'>pen</span> כמו Netflix, ו-<span class='en'>pan</span> כמו happy.",
  ex:"pen",
  words:[["egg","ביצה"],["elf","גמד"],["pen","עט"],["bed","מיטה"],["red","אדום"],["ten","עשר"],["hen","תרנגולת"],["net","רשת"],["leg","רגל"],["wet","רטוב"],["vet","וטרינר"],["peg","יתד"]],
  listen:[["pen",["pan","pen","pin"]],["men",["man","men","mat"]],["bed",["bad","bed","bid"]],["pet",["pat","pet","pit"]]],
  ladder:["pan","pen","men","man","mat","met"],
  reads:[["a red hen","תרנגולת אדומה"],["ten wet pens","עשרה עטים רטובים"],["The hen is red.","התרנגולת אדומה."],["Ten men get wet.","עשרה גברים נרטבים."],["Ted has a pen and a pad.","לטד יש עט ופנקס."]],
  para:[["Ted has a red hen.","לטד יש תרנגולת אדומה."],["The hen is in a pen.","התרנגולת במכלאה."],["The hen gets wet.","התרנגולת נרטבת."],["Ted gets a net.","טד מביא רשת."],["The hen sat on the bed.","התרנגולת ישבה על המיטה."],["Ted is not mad.","טד לא כועס."]]
 },
 {id:"i", world:0, title:"i קצרה", key:"i", ready:true, focus:"i",
  rule:"<b>תנועה אחת</b> באמצע היא <b>קצרה</b>.<br>האות <b class='en'>i</b> נשמעת כמו ה-i ב-<b class='en'>TikTok</b> או ב-<b class='en'>Instagram</b>: קצרה וקלילה, ולא \"אַיי\".<br>את הצליל \"אַיי\" נלמד בעולם 3, כשתגיע ה-<span class='en'>e</span> הקסומה (<span class='en'>pin → pine</span>).",
  ex:"pig",
  words:[["if","אם"],["it","זה"],["pig","חזיר"],["pin","סיכה"],["sit","לשבת"],["big","גדול"],["six","שש"],["lid","מכסה"],["zip","רוכסן"],["kid","ילד"],["fig","תאנה"],["rib","צלע"]],
  listen:[["pin",["pan","pen","pin"]],["sit",["sat","set","sit"]],["big",["bag","beg","big"]],["lid",["lad","led","lid"]]],
  ladder:["pan","pen","pin","pit","sit","six"],
  reads:[["a big pig","חזיר גדול"],["six kids","שישה ילדים"],["The pig is big.","החזיר גדול."],["Six kids sit in the van.","שישה ילדים יושבים בטנדר."],["Kim can fix the lid.","קים יכולה לתקן את המכסה."]],
  para:[["Kim has a big pig.","לקים יש חזיר גדול."],["The pig can dig.","החזיר יודע לחפור."],["The pig digs in the mud.","החזיר חופר בבוץ."],["The pig is wet.","החזיר רטוב."],["Kim gets a big bag.","קים מביאה תיק גדול."],["The pig sits in the bag!","החזיר יושב בתוך התיק!"]]
 },
 {id:"o", world:0, title:"o קצרה", key:"o", ready:true, focus:"o",
  rule:"האות <b class='en'>o</b> הקצרה נשמעת כמו ה-o ב-<b class='en'>office</b>, ב-<b class='en'>hot dog</b> או ב-<b class='en'>pop</b>.<br>זו <b>לא</b> אוֹ עברית! הפה פתוח לגמרי למטה, והצליל עמוק, קרוב לאָ. לכן <span class='en'>hot</span> נשמעת כמעט \"הָאט\".<br>הטריק להבדיל מ-a: ב-<span class='en'>hat</span> מחייכים רחב, ב-<span class='en'>hot</span> פותחים את הפה כמו אצל רופא: \"אָההה\".",
  ex:"hot",
  words:[["on","על"],["ox","שור"],["hot","חם"],["dog","כלב"],["box","קופסה"],["fox","שועל"],["pot","סיר"],["mop","מגב"],["top","למעלה, סביבון"],["log","בול עץ"],["job","עבודה"],["rod","מוט"]],
  listen:[["hot",["hat","hot","hit"]],["mop",["map","mop"]],["dog",["dig","dog","dug"]],["pot",["pat","pet","pot"]]],
  ladder:["hat","hot","pot","pop","mop","map"],
  reads:[["a hot pot","סיר חם"],["a fox in a box","שועל בתוך קופסה"],["The dog is hot.","הכלב חם."],["Tom got a big box.","טום קיבל קופסה גדולה."],["The fox sat on a log.","השועל ישב על בול עץ."]],
  para:[["Tom has a dog.","לטום יש כלב."],["The dog is hot.","הכלב חם."],["Tom gets a pot.","טום מביא סיר."],["The pot is not hot.","הסיר לא חם."],["The dog naps on a log.","הכלב נמנם על בול עץ."],["The dog is not hot. Top job, Tom!","הכלב כבר לא חם. עבודה מעולה, טום!"]]
 },
 {id:"u", world:0, title:"u קצרה", key:"u", ready:true, focus:"u",
  rule:"האות <b class='en'>u</b> הקצרה נשמעת כמו ה-u ב-<b class='en'>umbrella</b>, ב-<b class='en'>fun</b> או ב-<b class='en'>lucky</b>.<br>זו <b>לא</b> אוּ! זו אַ קצרה ורפויה, כמו \"אַה\" של עייפות.<br>מלכודת נפוצה: <span class='en'>cup</span> נשמעת \"קַאפּ\", ולא \"קוּפּ\".",
  ex:"sun",
  words:[["up","למעלה"],["us","אותנו"],["sun","שמש"],["bus","אוטובוס"],["cup","כוס"],["bug","חרק"],["nut","אגוז"],["hug","חיבוק"],["run","לרוץ"],["mud","בוץ"],["gum","מסטיק"],["tub","אמבט"]],
  listen:[["cup",["cap","cop","cup"]],["bug",["bag","big","bug"]],["fun",["fan","fin","fun"]],["hut",["hat","hot","hut"]]],
  ladder:["cat","cut","cup","pup","pun","fun"],
  reads:[["a bug in a cup","חרק בכוס"],["fun in the sun","כיף בשמש"],["The bus is red.","האוטובוס אדום."],["Gus gets a hug.","גאס מקבל חיבוק."],["The pup runs up.","הגור רץ למעלה."]],
  para:[["Gus has a pup.","לגאס יש גור."],["The pup is in the sun.","הגור בשמש."],["The pup runs in the mud.","הגור רץ בבוץ."],["The pup is a mess!","הגור מלוכלך לגמרי!"],["Gus gets a tub.","גאס מביא אמבט."],["Gus hugs the wet pup.","גאס מחבק את הגור הרטוב."]]
 },
 {id:"r1", world:0, title:"חזרה: כל התנועות הקצרות", key:"⭐", ready:true, focus:"@v",
  anchors:["app","elephant","Instagram","office","umbrella"],
  rule:"חזרה על כל חמש התנועות הקצרות: <span class='en'>a, e, i, o, u</span>.<br>הטריק: <b>העין קופצת קודם לתנועה שבאמצע</b>, שואלת \"איזו תנועה זו?\", ורק אז קוראים את כל המילה.<br>הנה מילת עוגן לכל אחת מהן:",
  ex:"hut",
  words:[["up","למעלה"],["on","על"],["bat","עטלף"],["bet","הימור"],["bit","קצת"],["but","אבל"],["hot","חם"],["hut","בקתה"],["pan","מחבת"],["pen","עט"],["pin","סיכה"],["pot","סיר"]],
  listen:[["hat",["hat","hot","hut","hit"]],["pen",["pan","pen","pin"]],["cup",["cap","cop","cup"]],["dog",["dig","dog","dug"]]],
  ladder:["pan","pen","pin","pit","pot","hot","hut"],
  reads:[["a cat, a dog and a pig","חתול, כלב וחזיר"],["Ten hens sit in the sun.","עשר תרנגולות יושבות בשמש."],["The pup is in the hot tub.","הגור באמבט החם."],["Can a fox fit in a box?","האם שועל נכנס לקופסה?"],["Pam got a pet bug.","פאם קיבלה חרק מחמד."]],
  para:[["Ben has a big box.","לבן יש קופסה גדולה."],["In the box is a pup.","בתוך הקופסה יש גור."],["The pup is red and fat.","הגור אדום ושמנמן."],["Ben and the pup run in the sun.","בן והגור רצים בשמש."],["The pup digs in the mud.","הגור חופר בבוץ."],["Ben gets the pup and hugs it.","בן תופס את הגור ומחבק אותו."]]
 },
 {id:"ff", world:1, title:"אות כפולה בסוף: ll, ss, ff, zz", key:"ll", ready:true, focus:"@dbl",
  anchors:["Hello Kitty","bell","kiss"],
  rule:"כשמילה קצרה נגמרת ב-<b class='en'>f, l, s</b> או <b class='en'>z</b> מיד אחרי תנועה קצרה, האות בדרך כלל <b>מוכפלת</b>: hill, bell, kiss, buzz, off.<br>אות כפולה נשמעת <b>פעם אחת בלבד</b>: ll היא ל אחת, ss היא ס אחת.",
  ex:"bell",
  words:[["ill","חולה"],["off","כבוי"],["hill","גבעה"],["bell","פעמון"],["doll","בובה"],["fill","למלא"],["kiss","נשיקה"],["mess","בלגן"],["boss","בוס"],["miss","להתגעגע, להחטיא"],["buzz","זמזום"],["puff","נשיפה"]],
  listen:[["bell",["bell","ball","bill"]],["mess",["mess","miss","moss"]],["hill",["hill","fill","pill"]]],
  ladder:["bell","sell","sill","fill","fizz","fuzz"],
  reads:[["a red bell","פעמון אדום"],["a doll on a hill","בובה על גבעה"],["Jill can kiss the doll.","ג׳יל יכולה לנשק את הבובה."],["The bugs buzz.","החרקים מזמזמים."],["Bill is the boss.","ביל הוא הבוס."]],
  para:[["Jill has a doll.","לג׳יל יש בובה."],["The doll has a bell.","לבובה יש פעמון."],["Jill runs up the hill.","ג׳יל רצה במעלה הגבעה."],["The bell rings.","הפעמון מצלצל."],["Jill drops the doll. What a mess!","ג׳יל מפילה את הבובה. איזה בלגן!"],["Jill gets the doll and kisses it.","ג׳יל מרימה את הבובה ומנשקת אותה."]]
 },
 {id:"ck", world:1, title:"c, k ו-ck", key:"ck", ready:true, focus:"@ck",
  anchors:["rock","black","sticker"], ar:"ק רגילה, כמו ك בערבית.",
  rule:"את הצליל <b>ק</b> כותבים בשלוש דרכים: <b class='en'>c</b> (cat), <b class='en'>k</b> (kid) ו-<b class='en'>ck</b> (duck).<br><b class='en'>ck</b> היא <b>ק אחת</b>, והיא באה <b>בסוף</b> מילה קצרה, מיד אחרי תנועה קצרה: back, sock, duck.",
  ex:"duck",
  words:[["duck","ברווז"],["sock","גרב"],["back","גב, אחורה"],["neck","צוואר"],["kick","לבעוט"],["lock","מנעול"],["rock","סלע"],["pick","לבחור"],["sick","חולה"],["luck","מזל"],["kit","ערכה"],["cup","כוס"]],
  listen:[["sock",["sack","sock","sick"]],["duck",["deck","dock","duck"]],["lock",["lack","lick","lock"]]],
  ladder:["sack","sock","rock","rack","back","buck","duck"],
  reads:[["a duck on a rock","ברווז על סלע"],["a red sock","גרב אדומה"],["Jack can kick.","ג׳ק יודע לבעוט."],["The duck is sick.","הברווז חולה."],["Rick got a lock.","ריק קיבל מנעול."]],
  para:[["Jack has a duck.","לג׳ק יש ברווז."],["The duck sits on a rock.","הברווז יושב על סלע."],["The duck pecks at a sock.","הברווז מנקר גרב."],["Jack picks up the sock.","ג׳ק מרים את הגרב."],["The sock is wet.","הגרב רטובה."],["Jack and the duck run back.","ג׳ק והברווז רצים בחזרה."]]
 },
 {id:"sh", world:1, title:"sh", key:"sh", ready:true, focus:"sh",
  anchors:["shop","Shrek","fish"], ar:"ש עברית, וגם <span class='ar'>ش</span> בערבית. בדיוק אותו צליל.",
  rule:"<b class='en'>sh</b> הן שתי אותיות שעובדות יחד ועושות <b>צליל אחד: ש</b>.<br>לא קוראים ס ואחריה ה, אלא ש אחת: ship, fish.",
  ex:"fish",
  words:[["ship","ספינה"],["shop","חנות"],["shed","מחסן"],["shut","לסגור"],["fish","דג"],["dish","צלחת"],["wish","משאלה"],["cash","מזומן"],["rush","למהר"],["shell","צדף"],["mash","למעוך"],["hush","ששש, שקט"]],
  listen:[["ship",["sip","ship","chip"]],["shop",["shop","chop","hop"]],["cash",["cash","cat","catch"]]],
  ladder:["sip","ship","shop","shot","shut"],
  reads:[["a fish in a dish","דג בצלחת"],["a red ship","ספינה אדומה"],["Shut the shed.","סגור את המחסן."],["I wish I had a fish.","הלוואי שהיה לי דג."],["Josh has cash.","לג׳וש יש מזומן."]],
  para:[["Josh has a ship.","לג׳וש יש ספינה."],["The ship is big and red.","הספינה גדולה ואדומה."],["Josh gets a fish.","ג׳וש תופס דג."],["The fish is in a dish.","הדג בצלחת."],["Josh has a wish: a shell!","לג׳וש יש משאלה: צדף!"],["Josh naps on the ship.","ג׳וש נמנם על הספינה."]]
 },
 {id:"ch", world:1, title:"ch ו-tch", key:"ch", ready:true, focus:"@ch",
  anchors:["chips","chat","match"], ar:"צ׳, כמו בצ׳יפס.",
  rule:"<b class='en'>ch</b> נשמעת <b>צ׳</b>, כמו בצ׳יפס.<br>בסוף מילה, אחרי תנועה קצרה, כותבים לפעמים <b class='en'>tch</b>, ועדיין שומעים רק צ׳: catch, match, itch. ה-t שם שקטה.",
  ex:"chip",
  words:[["itch","גרד"],["chip","צ׳יפס"],["chin","סנטר"],["chat","לשוחח"],["chop","לקצוץ"],["chick","אפרוח"],["rich","עשיר"],["much","הרבה"],["catch","לתפוס"],["match","גפרור, משחק"],["patch","טלאי"],["fetch","להביא"]],
  listen:[["chip",["ship","chip","sip"]],["chop",["shop","chop","top"]],["catch",["cash","catch","cat"]],["chin",["shin","chin","thin"]]],
  ladder:["chin","chip","chop","shop","ship","shin"],
  reads:[["a chick and a chip","אפרוח וצ׳יפס"],["Chop the fish.","קצוץ את הדג."],["The chick can catch a bug.","האפרוח יכול לתפוס חרק."],["Mitch has an itch.","למיץ׳ יש גרד."],["It is a big match.","זה משחק גדול."]],
  para:[["Mitch has a chick.","למיץ׳ יש אפרוח."],["The chick is in a box.","האפרוח בקופסה."],["The chick can catch bugs.","האפרוח יודע לתפוס חרקים."],["Mitch gets a chip.","מיץ׳ לוקח צ׳יפס."],["The chick pecks at the chip.","האפרוח מנקר את הצ׳יפס."],["The chick naps on the lap of Mitch.","האפרוח נמנם על הברכיים של מיץ׳."]]
 },
 {id:"th", world:1, title:"th ו-wh", key:"th", ready:true, focus:"@th",
  anchors:["Thor","thanks","bath"], arTitle:"בערבית יש בדיוק את הצליל",
  ar:"<span class='ar'>ث</span> כמו ב-<span class='ar'>ثلاثة</span> הוא ה-th של thin ו-bath. ו-<span class='ar'>ذ</span> כמו ב-<span class='ar'>هذا</span> הוא ה-th של this ו-that. בעברית אין את הצליל הזה.",
  rule:"<b class='en'>th</b> הוא צליל שאין בעברית: שמים את <b>קצה הלשון בין השיניים</b> ונושפים: thin, bath.<br>יש לו גם גרסה רכה, עם קול: this, that.<br><b class='en'>wh</b> נשמעת כמו w: when, which.",
  ex:"bath",
  words:[["thin","דק"],["thick","עבה"],["bath","אמבטיה"],["math","מתמטיקה"],["moth","עש"],["path","שביל"],["with","עם"],["this","זה"],["that","ההוא"],["them","אותם"],["when","מתי"],["which","איזה"]],
  listen:[["thin",["tin","thin","fin"]],["bath",["bat","bath","bash"]],["math",["mat","math","mash"]]],
  ladder:["tin","thin","thick","chick","chin"],
  reads:[["a thin moth","עש דק"],["a bath with a duck","אמבטיה עם ברווז"],["This is math.","זו מתמטיקה."],["That path is thick with mud.","השביל ההוא מלא בבוץ."],["When is the bath?","מתי האמבטיה?"]],
  para:[["Seth has a bath.","לסת׳ יש אמבטיה."],["Seth is in the bath with a duck.","סת׳ באמבטיה עם ברווז."],["Then a moth gets in!","ואז נכנס עש!"],["The moth is thin.","העש דק."],["Seth and the moth sit in the bath.","סת׳ והעש יושבים באמבטיה."],["Which is wet? Seth!","מי רטוב? סת׳!"]]
 },
 {id:"ng", world:1, title:"ng, nk ו-x", key:"ng", ready:true, focus:"@ng",
  anchors:["King Kong","ping pong","thank you"], ar:"נ שיוצאת מהאף, מאחור. ב-ng כמעט לא שומעים ג בסוף.",
  rule:"<b class='en'>ng</b> היא נ שנשמעת מאחורי האף, בלי ג ברורה בסוף: sing, king.<br><b class='en'>nk</b> היא אותה נ, ואחריה ק: pink, bank.<br><b class='en'>x</b> בסוף מילה נשמעת <b>קס</b>: box, six.",
  ex:"king",
  words:[["ring","טבעת"],["king","מלך"],["sing","לשיר"],["wing","כנף"],["long","ארוך"],["song","שיר"],["sink","כיור"],["pink","ורוד"],["bank","בנק"],["wink","קריצה"],["fox","שועל"],["six","שש"]],
  listen:[["sing",["sin","sing","sink"]],["wing",["win","wing","wink"]],["bank",["bang","bank","band"]]],
  ladder:["win","wing","wink","pink","sink","sing","song"],
  reads:[["a pink ring","טבעת ורודה"],["a king and a song","מלך ושיר"],["The king can sing.","המלך יודע לשיר."],["Max has six rings.","למקס יש שש טבעות."],["Thank you!","תודה!"]],
  para:[["The king has a pink ring.","למלך יש טבעת ורודה."],["The ring is in the sink!","הטבעת בכיור!"],["The king is sad.","המלך עצוב."],["Max the fox gets the ring.","מקס השועל מוציא את הטבעת."],["The king sings a long song.","המלך שר שיר ארוך."],["Thank you, Max!","תודה, מקס!"]]
 },
 {id:"r2", world:1, title:"חזרה: צמדים", key:"⭐", ready:true, focus:"@dg",
  anchors:["shop","chips","Thor","King Kong"],
  rule:"חזרה על כל הצמדים: <b class='en'>sh, ch, th, ck, ng</b> והאותיות הכפולות.<br>הכלל שמחבר את כולם: <b>שתי אותיות, צליל אחד</b>. העין לומדת לראות אותן כזוג.",
  ex:"chick",
  words:[["ship","ספינה"],["chip","צ׳יפס"],["thin","דק"],["duck","ברווז"],["ring","טבעת"],["bell","פעמון"],["fish","דג"],["chick","אפרוח"],["bath","אמבטיה"],["sink","כיור"],["kiss","נשיקה"],["which","איזה"]],
  listen:[["chip",["ship","chip"]],["thin",["tin","thin"]],["sink",["sing","sink"]],["duck",["dock","duck"]]],
  ladder:["ship","shop","chop","chip","chick","check"],
  reads:[["fish and chips","דג וצ׳יפס"],["a duck in the bath","ברווז באמבטיה"],["The king has a bell.","למלך יש פעמון."],["Which ship is that?","איזו ספינה זאת?"],["Thank you for the shell.","תודה על הצדף."]],
  para:[["Beth has a shop.","לבת׳ יש חנות."],["In the shop, Beth sells fish and chips.","בחנות, בת׳ מוכרת דג וצ׳יפס."],["A duck gets in the shop!","ברווז נכנס לחנות!"],["The duck checks the fish.","הברווז בודק את הדגים."],["Beth rings a bell.","בת׳ מצלצלת בפעמון."],["The duck runs back to the pond.","הברווז רץ בחזרה לבריכה."]]
 },
 {id:"bl1", world:2, title:"צירופים בהתחלה: st, fr, cl", key:"st", ready:true, focus:"@start",
  anchors:["Snapchat","Spotify","Starbucks"], arTitle:"טיפ לדוברות עברית וערבית",
  ar:"אנחנו נוטים להוסיף תנועה קטנה: \"אִסְטוֹפּ\" או \"סֶטוֹפּ\". באנגלית אין אותה: <b class='en'>stop</b>, ה-s וה-t צמודות. אפשר להתחיל ב-ססס ארוכה ומיד להצמיד t.",
  rule:"לפעמים יש שני עיצורים צמודים בהתחלה: <b class='en'>st, fr, fl, cr, dr, cl, sp</b>.<br>שומעים את <b>שניהם</b>, אחד מיד אחרי השני, <b>בלי תנועה ביניהם</b>.",
  ex:"frog",
  words:[["stop","עצור"],["frog","צפרדע"],["flag","דגל"],["crab","סרטן"],["drum","תוף"],["clap","למחוא כף"],["snap","להקיש, לצלם"],["plan","תוכנית"],["spin","להסתובב"],["step","צעד"],["swim","לשחות"],["grin","חיוך רחב"]],
  listen:[["stop",["top","stop","step"]],["crab",["cab","crab","grab"]],["spin",["pin","spin","spun"]],["clap",["cap","clap","lap"]]],
  ladder:["lap","clap","flap","flip","slip","slap"],
  reads:[["a frog on a flag","צפרדע על דגל"],["Stop and clap!","עצרי ומחאי כף!"],["The crab can swim.","הסרטן יודע לשחות."],["Fred has a drum.","לפרד יש תוף."],["Brad has a plan.","לבראד יש תוכנית."]],
  para:[["Fred is a frog.","פרד הוא צפרדע."],["Fred can swim and spin.","פרד יודע לשחות ולהסתובב."],["Fred sits on a flat rock.","פרד יושב על סלע שטוח."],["A crab grabs his drum!","סרטן חוטף לו את התוף!"],["Fred has a plan.","לפרד יש תוכנית."],["He claps, and the crab stops.","הוא מוחא כף, והסרטן עוצר."]]
 },
 {id:"bl2", world:2, title:"צירופים בסוף: nd, st, mp", key:"nd", ready:true, focus:"@end",
  anchors:["hand","lamp","test"], arTitle:"שימי לב",
  ar:"לא לבלוע את האות האחרונה. ב-<span class='en'>jump</span> שומעים גם מ וגם פּ, וב-<span class='en'>hand</span> גם נ וגם ד.",
  rule:"גם בסוף מילה יכולים להיות שני עיצורים צמודים: <b class='en'>nd, nt, st, mp, lk, ft</b>.<br>אומרים את <b>שניהם עד הסוף</b>: hand, ולא han.",
  ex:"hand",
  words:[["hand","יד"],["sand","חול"],["tent","אוהל"],["nest","קן"],["lamp","מנורה"],["jump","לקפוץ"],["milk","חלב"],["gift","מתנה"],["belt","חגורה"],["desk","שולחן כתיבה"],["best","הכי טוב"],["help","עזרה"]],
  listen:[["tent",["ten","tent","test"]],["band",["bad","band","bend"]],["lamp",["lap","lamp","limp"]]],
  ladder:["ten","tent","test","best","nest","next"],
  reads:[["a tent in the sand","אוהל בחול"],["milk and a gift","חלב ומתנה"],["Help! I can jump!","הצילו! אני יודעת לקפוץ!"],["The lamp is on the desk.","המנורה על השולחן."],["Jump in the sand!","קפצי בחול!"]],
  para:[["Ben and Pam camp in a tent.","בן ופאם מטיילים עם אוהל."],["The tent is on the sand.","האוהל על החול."],["Pam has a lamp.","לפאם יש מנורה."],["Ben has milk and a gift.","לבן יש חלב ומתנה."],["The gift is a red belt.","המתנה היא חגורה אדומה."],["This is the best camp!","זה המחנה הכי טוב!"]]
 },
 {id:"bl3", world:2, title:"שלושה צמודים: str, spl, scr", key:"str"},
 {id:"s", world:2, title:"הוספת s ו-es", key:"-s", ready:true, focus:"@s",
  anchors:["cats","dogs","boxes"], arTitle:"איך שומעים",
  ar:"<span class='en'>cats</span> = \"קֶטְס\", <span class='en'>dogs</span> = \"דוֹגְז\", <span class='en'>boxes</span> = \"בּוֹקְסִז\".",
  rule:"כשיש יותר מאחד, מוסיפים <b class='en'>s</b>: cat ← cats.<br>ה-s נשמעת <b>ס</b> (cats) או <b>ז</b> (dogs).<br>אחרי <b class='en'>s, x, sh, ch</b> מוסיפים <b class='en'>es</b>. זו הברה נוספת שנשמעת \"אִז\": box ← boxes.",
  ex:"boxes",
  words:[["ants","נמלים"],["eggs","ביצים"],["cats","חתולים"],["dogs","כלבים"],["bugs","חרקים"],["beds","מיטות"],["pens","עטים"],["boxes","קופסאות"],["foxes","שועלים"],["dishes","צלחות"],["wishes","משאלות"],["buses","אוטובוסים"]],
  listen:[["cats",["cat","cats","cuts"]],["boxes",["box","boxes"]],["dogs",["dog","dogs","docks"]]],
  ladder:["cat","cats","hats","hat","hit","hits"],
  reads:[["two cats","שני חתולים"],["six red hats","שישה כובעים אדומים"],["The dogs sit on the beds.","הכלבים יושבים על המיטות."],["The foxes run to the boxes.","השועלים רצים אל הקופסאות."],["Six buses stop.","שישה אוטובוסים עוצרים."]],
  para:[["Pam has two dogs.","לפאם יש שני כלבים."],["The dogs have red hats.","לכלבים יש כובעים אדומים."],["The dogs get in the boxes.","הכלבים נכנסים לקופסאות."],["The boxes tip!","הקופסאות מתהפכות!"],["The dogs run to the dishes.","הכלבים רצים אל הצלחות."],["The dishes have snacks.","בצלחות יש חטיפים."]]
 },
 {id:"heart1", world:2, title:"❤️ מילים שזוכרים בעל פה 1", key:"❤️"},
 {id:"r2b", world:2, title:"חזרה: צירופים", key:"⭐"},
 {id:"ae", world:3, title:"e קסומה: a_e", key:"a_e", ready:true, focus:"@magic",
  anchors:["April","game","cake"], arTitle:"איך זה נשמע",
  ar:"התנועה אומרת את <b>השם של האות</b>: a נשמעת <b>אֵיי</b>, כמו השם של האות A. ה-e בסוף <b>שקטה</b>.",
  rule:"<b>e קסומה:</b> כשמילה נגמרת ב-<b class='en'>e</b> ולפניה עיצור אחד, ה-e עצמה <b>שקטה</b>. אבל היא הופכת את התנועה שלפניה ל<b>ארוכה</b>: התנועה אומרת את <b>השם שלה</b>.<br><span class='en'>cap</span> (כובע מצחייה) = \"קֶפּ\" קצרה. <span class='en'>cape</span> (גלימה) = \"קֵייפּ\". e אחת קטנה משנה את כל המילה.",
  ex:"cake",
  words:[["ape","קוף"],["ate","אכל"],["cake","עוגה"],["game","משחק"],["name","שם"],["lake","אגם"],["gate","שער"],["tape","סרט הדבקה"],["cape","גלימה"],["made","עשה"],["wave","גל"],["plane","מטוס"]],
  listen:[["cape",["cap","cape"]],["tape",["tap","tape"]],["made",["mad","made"]],["plane",["plan","plane"]]],
  ladder:["can","cane","cape","cap","tap","tape"],
  reads:[["a big cake","עוגה גדולה"],["a game at the lake","משחק ליד האגם"],["Jake ate the cake.","ג׳ייק אכל את העוגה."],["The plane is late.","המטוס מאחר."],["Kate made a cape.","קייט הכינה גלימה."]],
  para:[["Jake and Kate go to the lake.","ג׳ייק וקייט הולכים לאגם."],["Kate has a red cape.","לקייט יש גלימה אדומה."],["Jake has a cake.","לג׳ייק יש עוגה."],["A wave hits the cake!","גל מכה בעוגה!"],["The cake is wet.","העוגה רטובה."],["Jake and Kate make a game of it.","ג׳ייק וקייט הופכים את זה למשחק."]]
 },
 {id:"ie", world:3, title:"e קסומה: i_e", key:"i_e", ready:true, focus:"@magic",
  anchors:["ice","Nike","bike"], arTitle:"איך זה נשמע",
  ar:"i אומרת את השם שלה: <b>אַיי</b>, כמו השם של האות I, או כמו \"איי\" בעברית.",
  rule:"אותו קסם עם <b class='en'>i</b>: <span class='en'>pin</span> (סיכה) ← <span class='en'>pine</span> (עץ אורן).<br>ה-i אומרת את השם שלה, <b>אַיי</b>, וה-e בסוף שקטה.",
  ex:"bike",
  words:[["ice","קרח"],["bike","אופניים"],["kite","עפיפון"],["time","זמן"],["five","חמש"],["ride","לרכוב"],["line","קו, תור"],["pine","עץ אורן"],["hide","להתחבא"],["nine","תשע"],["smile","חיוך"],["white","לבן"]],
  listen:[["pine",["pin","pine"]],["kite",["kit","kite"]],["hide",["hid","hide"]],["ride",["rid","ride"]]],
  ladder:["pin","pine","line","fine","fin","fit"],
  reads:[["a white kite","עפיפון לבן"],["nine bikes","תשעה זוגות אופניים"],["I like to ride my bike.","אני אוהבת לרכוב על האופניים שלי."],["Mike can hide.","מייק יודע להתחבא."],["It is time to smile.","הגיע הזמן לחייך."]],
  para:[["Mike has a white kite.","למייק יש עפיפון לבן."],["Mike rides his bike to the hill.","מייק רוכב על האופניים אל הגבעה."],["The kite is up, up, up!","העפיפון למעלה, למעלה, למעלה!"],["The kite hits a pine.","העפיפון נתקע בעץ אורן."],["Mike is sad.","מייק עצוב."],["Mike gets the kite and smiles.","מייק מוריד את העפיפון ומחייך."]]
 },
 {id:"oe", world:3, title:"e קסומה: o_e", key:"o_e", ready:true, focus:"@magic",
  anchors:["open","home","phone"], arTitle:"איך זה נשמע",
  ar:"o אומרת את השם שלה: <b>אוֹוּ</b>, כמו השם של האות O. השפתיים נסגרות לעיגול בסוף.",
  rule:"<span class='en'>hop</span> (לקפץ) ← <span class='en'>hope</span> (תקווה). ה-o אומרת את השם שלה: <b>אוֹוּ</b>.<br>שימי לב: o קצרה היא עמוקה ופתוחה, כמו office. o ארוכה היא עגולה, כמו home.",
  ex:"home",
  words:[["home","בית"],["bone","עצם"],["nose","אף"],["rose","ורד"],["hope","תקווה"],["note","פתק"],["rope","חבל"],["hole","חור"],["joke","בדיחה"],["stone","אבן"],["phone","טלפון"],["cone","גביע, קונוס"]],
  listen:[["hope",["hop","hope"]],["note",["not","note"]],["rode",["rod","rode"]],["robe",["rob","robe"]]],
  ladder:["hop","hope","rope","robe","rob","rod","rode"],
  reads:[["a dog and a bone","כלב ועצם"],["a rose on a stone","ורד על אבן"],["I hope it is a joke.","אני מקווה שזו בדיחה."],["Rose is at home.","רוז בבית."],["The note is on the phone.","הפתק על הטלפון."]],
  para:[["Rose is at home.","רוז בבית."],["Her dog has a bone.","לכלב שלה יש עצם."],["The dog digs a hole.","הכלב חופר חור."],["The bone is in the hole.","העצם בתוך החור."],["Rose has a rope.","לרוז יש חבל."],["The dog and Rose go home.","הכלב ורוז הולכים הביתה."]]
 },
 {id:"ue", world:3, title:"e קסומה: u_e ו-e_e", key:"u_e", ready:true, focus:"@magic",
  anchors:["use","YouTube","cute"], arTitle:"איך זה נשמע",
  ar:"u אומרת את השם שלה: <b>יוּ</b>, כמו המילה you. לפעמים רק <b>אוּ</b> ארוכה, כמו ב-rule. וגם e יכולה: <b>אִיי</b> ארוכה, כמו ב-these.",
  rule:"<span class='en'>cub</span> (גור) ← <span class='en'>cube</span> (קובייה). ה-u אומרת את השם שלה: <b>יוּ</b>.<br>וגם <span class='en'>e_e</span>: these, theme. ה-e הראשונה אומרת את השם שלה, אִיי.",
  ex:"cube",
  words:[["use","להשתמש"],["cute","חמוד"],["cube","קובייה"],["tube","צינור"],["mule","פרד"],["rule","חוק"],["flute","חליל"],["tune","מנגינה"],["dune","דיונה"],["these","אלה"],["theme","נושא"],["mute","מושתק"]],
  listen:[["cube",["cub","cube"]],["cute",["cut","cute"]],["tube",["tub","tube"]],["use",["us","use"]]],
  ladder:["cut","cute","mute","mule","rule"],
  reads:[["a cute mule","פרד חמוד"],["a big cube","קובייה גדולה"],["Use the tube.","השתמשי בצינור."],["These are the rules.","אלה החוקים."],["Pete has a flute.","לפיט יש חליל."]],
  para:[["Pete has a cute mule.","לפיט יש פרד חמוד."],["The mule is big.","הפרד גדול."],["Pete has a flute.","לפיט יש חליל."],["Pete plays a tune.","פיט מנגן מנגינה."],["The mule likes the tune.","הפרד אוהב את המנגינה."],["These two are best pals.","השניים האלה החברים הכי טובים."]]
 },
 {id:"cg", world:3, title:"c ו-g רכות (city, gem)", key:"ce"},
 {id:"y1", world:3, title:"y בסוף מילה קצרה (my)", key:"-y"},
 {id:"y2", world:3, title:"y בסוף מילה ארוכה (happy)", key:"-y"},
 {id:"open", world:3, title:"תנועה בסוף הברה (he, go)", key:"go"},
 {id:"r3", world:3, title:"חזרה: e קסומה ו-y", key:"⭐"},
 {id:"ee", world:4, title:"ee ו-ea", key:"ee"},
 {id:"ai", world:4, title:"ai ו-ay", key:"ai"},
 {id:"oa", world:4, title:"oa, ow ו-oe", key:"oa"},
 {id:"igh", world:4, title:"igh, ie, ind ו-ild", key:"igh"},
 {id:"oo", world:4, title:"oo (moon, book)", key:"oo"},
 {id:"ew", world:4, title:"ew ו-ue", key:"ew"},
 {id:"heart2", world:4, title:"❤️ מילים שזוכרים בעל פה 2", key:"❤️"},
 {id:"r4", world:4, title:"חזרה: צמדי תנועות", key:"⭐"},
 {id:"ar", world:5, title:"ar", key:"ar"},
 {id:"or", world:5, title:"or", key:"or"},
 {id:"er", world:5, title:"er, ir ו-ur", key:"er"},
 {id:"oi", world:5, title:"oi ו-oy", key:"oi"},
 {id:"ou", world:5, title:"ou ו-ow (cow)", key:"ou"},
 {id:"aw", world:5, title:"aw, au ו-al", key:"aw"},
 {id:"air", world:5, title:"air, are ו-ear", key:"air"},
 {id:"r5", world:5, title:"חזרה: r וצלילים מיוחדים", key:"⭐"},
 {id:"ed", world:6, title:"ed: שלושה צלילים (ט, ד, אִד)", key:"-ed"},
 {id:"ing", world:6, title:"סיומת ing", key:"-ing"},
 {id:"dbl", world:6, title:"הכפלת אות: sit ← sitting", key:"tt"},
 {id:"erest", world:6, title:"er ו-est: big, bigger, biggest", key:"-er"},
 {id:"le", world:6, title:"le בסוף (apple, little)", key:"-le"},
 {id:"pre", world:6, title:"תחיליות: un ו-re", key:"un-"},
 {id:"ful", world:6, title:"ful, less ו-ly", key:"-ful"},
 {id:"r6", world:6, title:"חזרה: סיומות", key:"⭐"},
 {id:"syl1", world:7, title:"חלוקה להברות: rab-bit", key:"VC/CV"},
 {id:"syl2", world:7, title:"חלוקה להברות: ro-bot", key:"V/CV"},
 {id:"schwa", world:7, title:"התנועה הבלועה (about, banana)", key:"ə"},
 {id:"stress", world:7, title:"איפה הדגש במילה", key:"ˈ"},
 {id:"long", world:7, title:"מילים ארוכות", key:"3-4"},
 {id:"r7", world:7, title:"חזרה: מילים ארוכות", key:"⭐"},
 {id:"kn", world:8, title:"אותיות שקטות: kn, wr, mb", key:"kn"},
 {id:"gh", world:8, title:"אותיות שקטות: gh, h, l", key:"gh"},
 {id:"ph", world:8, title:"ph ו-gh שנשמעות f", key:"ph"},
 {id:"ea2", world:8, title:"ea יוצאת דופן (bread)", key:"ea"},
 {id:"wa", world:8, title:"w משנה תנועה: water, word", key:"wa"},
 {id:"ture", world:8, title:"ture ו-age (picture, cabbage)", key:"-ture"},
 {id:"tion", world:8, title:"tion ו-sion", key:"tion"},
 {id:"heart3", world:8, title:"❤️ מילים שזוכרים בעל פה 3", key:"❤️"},
 {id:"r8", world:8, title:"חזרה גדולה: פסקאות", key:"🏆"}
];
const WORLDS = [
 "עולם 1: יער התנועות הקצרות. מילים עם תנועה אחת",
 "עולם 2: גשר הצמדים. שתי אותיות, צליל אחד",
 "עולם 3: גבעת הצירופים. עיצורים צמודים ורבים",
 "עולם 4: אגם ה-e הקסומה וה-y שבסוף",
 "עולם 5: הר צמדי התנועות. צלילים ארוכים",
 "עולם 6: מערת ה-r והצלילים המיוחדים",
 "עולם 7: מגדל הסיומות",
 "עולם 8: גשר ההברות. מילים ארוכות",
 "עולם 9: ארמון האותיות השקטות"
];
const WORLD_COLORS = ["#e6f5ec","#e1efff","#fff1d6","#e8f4ff","#f3ecff","#ffe8ee","#fff6cc","#e9f7f3","#f5ece0"];
;
/* ---- js/03-save-and-voice.js ---- */
/* 03-save-and-voice.js: שמירה בדפדפן ובחירת קול.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ שמירה ============ */
let save = {stars:{}, fs:1};
{ const s = SafeStore.getJSON("owlReading", null, o=>o && typeof o==="object" && !Array.isArray(o)); if(s) save = Object.assign(save,s); }   /* נתון שמור משובש מתעלמים ממנו */
function persist(){ SafeStore.setJSON("owlReading",save); }
document.documentElement.style.setProperty("--fs",save.fs);
/** משנה את גודל הטקסט בצעד אחד (d=1 גדול, d=-1 קטן), בין 0.8 ל-1.6, ושומר. */
function zoom(d){ save.fs = Math.min(1.6,Math.max(.8,+(save.fs+d*.1).toFixed(2))); document.documentElement.style.setProperty("--fs",save.fs); persist(); }

/* ============ קול ============ */
/* הקלטות מוכנות בקול טבעי (Emma): audio/en/map.js. אם אין הקלטה למילה או שהקובץ לא נטען, חוזרים לקול של הדפדפן */
var enAudio=null;
/** הופך טקסט אנגלי למפתח חיפוש של קובץ שמע: אותיות קטנות ורווחים בודדים. */
function enKey(t){ return String(t).toLowerCase().replace(/\s+/g," ").trim(); }
/** מחזיר את שם קובץ השמע של t: קודם התאמה מדויקת, ואז בלי סימני פיסוק וגרשיים בקצוות ("dog," נשמע כמו "dog"). */
function clipFile(t){
  if(typeof EN_AUDIO==="undefined") return "";
  const k=enKey(String(t).replace(/[‘’]/g,"'"));
  return EN_AUDIO[k] || EN_AUDIO[k.replace(/^[^a-z0-9]+|[^a-z0-9!?.]+$/g,"").replace(/[,;:"]+$/,"")] || EN_AUDIO[k.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g,"")] || "";
}
/** בודק אם יש קובץ שמע מוקלט למילה או למשפט t. */
function hasClip(t){ return !!clipFile(t); }
/** עוצר קובץ שמע שמתנגן כרגע ומנקה אותו. */
function stopClip(){ if(enAudio){ enAudio.onended=null; enAudio.onerror=null; try{enAudio.pause();}catch(e){} enAudio=null; } }
// מנגן הקלטה. onend: בסיום. onfail: אם הקובץ לא נטען. onmeta(sec): אורך ההשמעה בפועל
function playClip(t, rate, onend, onfail, onmeta){
  if(!hasClip(t)) return false;
  stopClip();
  const a=new Audio("audio/en/"+clipFile(t)); enAudio=a;
  try{ a.preservesPitch=true; }catch(e){}
  a.playbackRate=Math.min(1.5,Math.max(.5,(rate||0.85)/0.9));
  let ended=false;
  a.onended=()=>{ if(ended) return; ended=true; if(enAudio===a) enAudio=null; if(onend) onend(); };
  a.onerror=()=>{ if(ended) return; ended=true; if(enAudio===a) enAudio=null; if(onfail) onfail(); else if(onend) onend(); };
  if(onmeta) a.onloadedmetadata=()=>onmeta(a.duration/a.playbackRate);
  const p=a.play(); if(p&&p.catch) p.catch(()=>{ if(!ended){ ended=true; if(onfail) onfail(); else if(onend) onend(); } });
  return true;
}
let voice=null;
/** בוחר את הקול האנגלי הטוב ביותר שיש בדפדפן (עדיפות לקול טבעי ואמריקאי). */
function pickVoice(){
  const vs = speechSynthesis.getVoices().filter(v=>/^en[-_](US|GB)/i.test(v.lang));
  voice = vs.find(v=>/natural/i.test(v.name)&&/en-US/i.test(v.lang)) || vs.find(v=>/natural/i.test(v.name)) || vs.find(v=>/en-US/i.test(v.lang)) || vs[0] || null;
}
if("speechSynthesis" in window){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// כל עצירה של הקול (מעבר מסך וכו') עוצרת גם הקראה של מילה אחרי מילה
if("speechSynthesis" in window){ const _cancel=speechSynthesis.cancel.bind(speechSynthesis); speechSynthesis.cancel=()=>{ seqTok++; stopClip(); _cancel(); }; }
// "לאט" במשפט: הקול לבד כמעט לא מאט, אז מקריאים מילה אחרי מילה עם הפסקה קטנה ביניהן
let seqTok=0;
/** מקריא רשימת חלקים אחד אחרי השני עם הפסקה קטנה ביניהם. onIdx מקבל את מספר החלק (ו-1- בסוף), cb נקרא בסיום. */
function speakSeq(parts, onIdx, cb){
  speechSynthesis.cancel(); const tok=++seqTok; let i=0;
  const go=()=>{ if(tok!==seqTok) return;
    if(i>=parts.length){ if(onIdx) onIdx(-1); if(cb) cb(); return; }
    if(onIdx) onIdx(i);
    let done=false; const nx=()=>{ if(done) return; done=true; i++; setTimeout(go,420); };
    const viaTts=()=>{ const u=new SpeechSynthesisUtterance(parts[i]); u.lang="en-US"; if(voice) u.voice=voice; u.rate=0.7;
      u.onend=nx; u.onerror=nx; speechSynthesis.speak(u); };
    setTimeout(nx, 2500+parts[i].length*200);
    if(!playClip(parts[i],0.7,nx,viaTts)) viaTts(); };
  go();
}
/** משמיע מילה או משפט באנגלית: הקלטה אם יש, אחרת קול הדפדפן. משפט שמואט מאוד מוקרא מילה אחרי מילה. cb נקרא בסיום. */
function speak(t, rate, cb){
  if(!("speechSynthesis" in window)){ if(cb) cb(); return; }
  if(rate && rate<0.6 && /\s/.test(String(t).trim())){ speakSeq(String(t).trim().split(/\s+/), null, cb); return; }
  seqTok++;
  speechSynthesis.cancel();
  let done=false; const f=()=>{ if(!done){done=true; if(cb) cb();} };
  const viaTts=()=>{ const u = new SpeechSynthesisUtterance(t);
    u.lang="en-US"; if(voice) u.voice=voice; u.rate = rate||0.85;
    if(cb){ u.onend=f; u.onerror=f; }
    speechSynthesis.speak(u); };
  if(!playClip(t, rate||0.85, cb?f:null, viaTts)) viaTts();
}
;
/* ---- js/04-recording.js ---- */
/* 04-recording.js: הקלטה עצמית והשוואה להגייה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ הקלטי את עצמך: הקלטה ואז השוואה להגייה הנכונה ============ */
let recState=null, lastRec=null, lastRecText="";
const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
/* textExpr: פונקציה שמחזירה את הטקסט להקלטה (מוערכת בלחיצה, כי הטקסט משתנה במשחק) */
function recBtn(textExpr){ return canRec ? `<button class="btn ghost" id="recb" data-act="${act((f)=>{recSelf(f())}, textExpr)}">⏺️ הקלטי את עצמך</button>` : ""; }
// מיקרופון אחד שנשאר פתוח בזמן התרגול, כדי שלא יבקשו אישור על כל הקלטה. נסגר אחרי 2 דקות בלי שימוש
let micStream=null, micTimer=null;
/** מחזיר את זרם המיקרופון הפתוח, או פותח חדש (הדפדפן מבקש אישור) אם אין. */
async function getMic(){
  clearTimeout(micTimer);
  if(micStream && micStream.active) return micStream;
  micStream = await navigator.mediaDevices.getUserMedia({audio:true});
  return micStream;
}
/** סוגר את המיקרופון אחרי שתי דקות בלי שימוש. */
function releaseMicLater(){
  clearTimeout(micTimer);
  micTimer=setTimeout(()=>{ if(micStream){ micStream.getTracks().forEach(t=>t.stop()); micStream=null; } }, 120000);
}
/** מתחיל או עוצר הקלטה עצמית של text, ובסיום משווה להגייה הנכונה. */
async function recSelf(text){
  const b=document.getElementById("recb");
  if(recState){ recState.stop(); return; }
  let stream;
  try{ stream = await getMic(); }
  catch(e){ setMsg("לא קיבלתי גישה למיקרופון. צריך ללחוץ \"אפשר\" כשהדפדפן שואל.","soft"); return; }
  const mr = new MediaRecorder(stream), parts=[];
  mr.ondataavailable = e=>{ if(e.data.size) parts.push(e.data); };
  mr.onstop = ()=>{
    releaseMicLater(); recState=null;
    if(b){ b.textContent="⏺️ הקלטי את עצמך"; b.classList.remove("mic","on"); b.classList.add("ghost"); }
    if(lastRec) URL.revokeObjectURL(lastRec);
    lastRec = URL.createObjectURL(new Blob(parts,{type:mr.mimeType})); lastRecText=text;
    compareRec();
  };
  mr.start(); recState=mr;
  if(b){ b.textContent="⏹️ סיימתי"; b.classList.remove("ghost"); b.classList.add("mic","on"); }
  setMsg("🔴 מקליט... אמרי בקול, ולחצי \"סיימתי\".","");
  setTimeout(()=>{ if(recState===mr) mr.stop(); }, 3000 + text.length*150);
}
/** משמיע קודם את ההגייה הנכונה ואז את ההקלטה של המשתמשת, לשמיעה והשוואה. */
function compareRec(){
  if(!lastRec) return;
  setMsg("🔊 קודם ההגייה הנכונה...","");
  speak(lastRecText, 0.7, ()=>{
    setMsg("🎧 ועכשיו את...","");
    setTimeout(()=>{
      const a=new Audio(lastRec);
      a.onended=()=>setMsg(`נשמע אותו דבר? אם לא, נסי שוב ושימי לב לתנועה המסומנת. <button class="btn ghost" style="padding:6px 14px;font-size:.85em" data-act="compareRec()">🔁 להשוות שוב</button>`,"");
      a.play().catch(()=>setMsg("לא הצלחתי להשמיע את ההקלטה.","soft"));
    }, 400);
  });
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
// מספרים ומילים שהזיהוי נוטה לכתוב אחרת
const SAME = {"10":"ten","6":"six","2":"to","too":"to","two":"to","1":"a","penn":"pen","pin":"pin","hen":"hen","bet":"bet","fit":"fit","ham":"ham"};
const norm = s=>s.toLowerCase().replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean).map(w=>SAME[w]||w);
let micBusy=false, lastMicErr="";
// הסבר אמיתי למה לא שמעתי, לפי מה שהדפדפן אומר
function micFailMsg(orig){
  const e=lastMicErr, tools=`<br><button class="btn ghost" style="padding:6px 14px;font-size:.85em" data-act="micTest()">🛠️ בדיקת מיקרופון</button> <button class="btn ghost" style="padding:6px 14px;font-size:.85em" data-act="selfOk()">✔ קראתי בקול, ממשיכה</button>`;
  let t;
  if(e==="not-allowed"||e==="service-not-allowed") t="הדפדפן חוסם את המיקרופון באתר הזה. לוחצים על הסמל שמשמאל לכתובת האתר למעלה, ליד <bdi>github.io</bdi>, ושם ליד \"מיקרופון\" בוחרים \"אפשר\". אחר כך מרעננים את הדף.";
  else if(e==="consent-denied") t="בלי אישור לזיהוי הדיבור המשחק לא יכול להקשיב. אפשר ללחוץ על \"קראתי בקול, ממשיכה\".";
  else if(e==="audio-capture") t="הדפדפן לא מוצא מיקרופון. אולי הוא לא מחובר, או שתוכנה אחרת, כמו זום, משתמשת בו עכשיו.";
  else if(e==="network") t="זיהוי הדיבור של כרום עובד דרך האינטרנט, והפעם החיבור נכשל. אפשר לנסות שוב בעוד רגע.";
  else if(e==="no-speech") t="המיקרופון נפתח, אבל לא הגיע ממנו קול. ייתכן שכרום מקשיב למיקרופון אחר מזה שאת מדברת אליו. בבדיקת המיקרופון אפשר לראות את זה.";
  else if(e==="language-not-supported") t="כרום לא מצליח להפעיל זיהוי דיבור באנגלית במחשב הזה.";
  else if(e) t=orig+` <span class="hint">(קוד: <bdi>${e}</bdi>)</span>`;
  else t=orig;
  return t+tools;
}
/** פותח חלון בדיקת מיקרופון: פס עוצמה חי, שם המיקרופון שהדפדפן מקשיב לו, ובדיקת זיהוי דיבור. */
function micTest(){
  document.querySelectorAll(".pop.mict").forEach(p=>p.remove());
  const d=document.createElement("div"); d.className="pop mict";
  d.innerHTML=`<div class="card" style="max-width:640px;text-align:right">
    <h3>🛠️ בדיקת מיקרופון</h3>
    <p>דברי עכשיו בקול, למשל ספרי מאחת עד עשר. אם המיקרופון שומע אותך, הפס הירוק זז.</p>
    <div style="background:#eee;border-radius:10px;height:26px;overflow:hidden;border:2px solid #999"><div id="mtBar" style="height:100%;width:0;background:#2e9e5a"></div></div>
    <p id="mtDev" class="hint" style="font-size:1em"></p>
    <p>שלב שני: לוחצים על הכפתור ואומרים באנגלית <b class="en">hello</b>.</p>
    <div class="row"><button class="btn mic" id="micb" data-act="micTestSR()">🎤 לומר hello</button></div>
    <p id="mtSR" style="font-size:1.1em"></p>
    <div class="row"><button class="btn" data-act="micTestStop()">סגירה</button></div></div>`;
  document.body.appendChild(d);
  const dev=document.getElementById("mtDev");
  navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{
    MT.st=st; const tr=st.getAudioTracks()[0];
    dev.innerHTML="כרום מקשיב עכשיו למיקרופון: <b>"+(tr&&tr.label||"לא ידוע")+"</b>";
    navigator.mediaDevices.enumerateDevices().then(ds=>{ const ins=ds.filter(x=>x.kind==="audioinput"&&x.deviceId!=="default"&&x.deviceId!=="communications");
      if(ins.length>1) dev.innerHTML+=`<br>במחשב יש ${ins.length} מיקרופונים. אם הפס לא זז, אפשר לבחור מיקרופון אחר: לוחצים על הסמל שמשמאל לכתובת האתר, ונכנסים ל"הגדרות אתר".`; });
    const ac=new (window.AudioContext||window.webkitAudioContext)(), an=ac.createAnalyser(); MT.ac=ac;
    ac.createMediaStreamSource(st).connect(an); const buf=new Uint8Array(an.fftSize);
    const loop=()=>{ if(!MT.st) return; an.getByteTimeDomainData(buf); let m=0; for(const v of buf) m=Math.max(m,Math.abs(v-128));
      const b=document.getElementById("mtBar"); if(b) b.style.width=Math.min(100,m*1.6)+"%"; MT.raf=requestAnimationFrame(loop); };
    loop();
  }).catch(e=>{ dev.innerHTML="❌ הדפדפן לא נותן גישה למיקרופון: <bdi>"+e.name+"</bdi>. לוחצים על הסמל שמשמאל לכתובת האתר, ושם ליד \"מיקרופון\" בוחרים \"אפשר\"."; });
}
const MT={};
/** סוגר את זרם המיקרופון ואת מד העוצמה של בדיקת המיקרופון. */
function micTestStopStream(){ if(MT.st){ MT.st.getTracks().forEach(t=>t.stop()); MT.st=null; } if(MT.ac){ MT.ac.close(); MT.ac=null; } cancelAnimationFrame(MT.raf); }
/** סוגר את חלון בדיקת המיקרופון ומשחרר את המיקרופון. */
function micTestStop(){ micTestStopStream(); document.querySelectorAll(".pop.mict").forEach(p=>p.remove()); }
/** שלב שני בבדיקת המיקרופון: מקשיב למילה hello ומראה מה הדפדפן זיהה. */
function micTestSR(){
  const o=document.getElementById("mtSR");
  if(!SR){ o.innerHTML="הדפדפן הזה לא יודע לזהות דיבור. בכרום זה אמור לעבוד."; return; }
  micTestStopStream(); o.textContent="מקשיב... 👂";
  listenMic(alts=>{ o.innerHTML = alts ? "✅ שמעתי: <b class='en'>"+alts[0]+"</b>. זיהוי הדיבור עובד!" : "❌ "+micFailMsg("לא שמעתי כלום.").split("<br><button")[0]; });
}
/** מקשיב בזיהוי הדיבור של הדפדפן (אחרי הסכמה) וקורא ל-onDone עם רשימת הניסוחים שזוהו, או null אם לא נשמע כלום. */
function listenMic(onDone){
  if(!SR){ onDone(null); return; }
  /* זיהוי הדיבור של הדפדפן שולח את הקול לשרתי ספק הדפדפן (בכרום: Google): מבקשים הסכמה פעם אחת לפני השימוש הראשון */
  if(!ConsentGate.has("speech-recognition")){
    ConsentGate.ask("speech-recognition",{
      title:"זיהוי הדיבור של הדפדפן",
      text:"כדי שהמשחק ישמע אותך, הדפדפן שולח את הקול שלך לשרתים של ספק הדפדפן לצורך זיהוי הדיבור (בכרום: Google).\nההקלטה לא נשמרת במשחק. בלי אישור הקול לא נשלח, ואפשר להמשיך לשחק: \"קראתי בקול, ממשיכה\".",
      yes:"אפשר", no:"לא עכשיו", moreUrl:"legal/privacy.html", moreLabel:"פרטים נוספים בדף הפרטיות"
    }).then(ok=>{ if(ok) listenMic(onDone); else { lastMicErr="consent-denied"; onDone(null); } });
    return;
  }
  if(micBusy) return; micBusy=true;
  const b=document.getElementById("micb"); if(b) b.classList.add("on");
  // מיקרופון של "הקלטי את עצמך" שנשאר פתוח עלול להפריע לזיהוי הדיבור, אז סוגרים אותו לפני שמקשיבים
  if(micStream){ clearTimeout(micTimer); micStream.getTracks().forEach(t=>t.stop()); micStream=null; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  const r = new SR(); r.lang="en-US"; r.interimResults=false; r.maxAlternatives=5;
  let got=false; lastMicErr="";
  r.onresult = e=>{ got=true; onDone([...e.results[0]].map(a=>a.transcript)); };
  r.onerror = e=>{ lastMicErr=e.error||"unknown"; };
  r.onend = ()=>{ micBusy=false; if(b) b.classList.remove("on"); if(!got) onDone(null); };
  try{ r.start(); }catch(e){ micBusy=false; onDone(null); }
}
;
/* ---- js/05-helpers-map.js ---- */
/* 05-helpers-map.js: עזרים והמפה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ עזרים ============ */
const $app = document.getElementById("app");
const shuffle = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/** בועת דיבור של ינשופי עם הטקסט html. */
function owlSay(html){ return `<div class="say"><div class="owl">🦉</div><div class="bubble">${html}</div></div>`; }
// מילים יוצאות דופן: לא מפרקים לצלילים (זה היה מטעה), אלא מסבירים איך הן נשמעות
const IRREG = {
  read:"מילה עם שתי הגיות! בהווה (לקרוא): <b>\"רִייד\"</b>, ea = i ארוכה. בעבר (קראתי): <b>\"רֶד\"</b>, בדיוק כמו red. מבינים מההקשר.",
  said:"מילה יוצאת דופן: נשמעת <b>\"סֶד\"</b>, עם e כמו ב-elephant, למרות שכתוב ai.",
  gym:"מילה יוצאת דופן: נשמעת <b>\"ג׳ים\"</b>. ה-g נשמעת כמו ג׳, וה-y כמו ה-i ב-Instagram."
};
let MAGIC_WORDS=null;
function magicWords(){
  // e קסומה: כל מילה בתבנית הזאת, מעולם ה-e הקסומה והלאה, חוץ ממילות לב (come, have...)
  if(!MAGIC_WORDS){ MAGIC_WORDS=new Set(); const add=w=>{ if(!IRREG[w] && magicIdx(chunk(w)).length) MAGIC_WORDS.add(w); };
    LEVELS.forEach(L=>{ if(L.ready && (L.focus==="@magic"||L.world>=3)){ (L.words||[]).forEach(w=>add(w[0])); (L.ladder||[]).forEach(add); (L.listen||[]).forEach(q=>q[1].forEach(add)); } }); }
  return MAGIC_WORDS;
}
/** מחזיר את מקומות הצלילים ברשימה cs (צלילי המילה) שמתאימים לצליל המודגש focus. */
function focusIdx(cs, focus){
  if(Array.isArray(focus)) return cs.map((c,i)=>focus.includes(c)?i:-1).filter(i=>i>=0);
  const F=FOCUS[focus];
  if(F&&F.idx) return F.idx(cs);
  if(F&&F.set) return cs.map((c,i)=>F.set(c)?i:-1).filter(i=>i>=0);
  return cs.map((c,i)=>c===focus?i:-1).filter(i=>i>=0);
}
/** מצייר מילה כרצף צלילים בתיבות, עם הדגשת הצליל של השלב. מילה יוצאת דופן מוצגת בשלמותה עם הסבר. */
function chunksHTML(word, focus, showSounds){
  // מילה ארוכה במסך צר מצטמצמת כדי שלא תיחתך (120/אורך המילה באחוזי רוחב המסך); במסך רחב הגודל הרגיל
  if(showSounds && IRREG[word]) return `<div class="chunks"><div class="ch"><span class="l" style="font-size:min(3.4em,${(120/Math.max(word.length,5)).toFixed(1)}vw)">${word}</span></div></div><div class="hint">⚠️ ${IRREG[word]}</div>`;
  const cs=chunk(word), fi=new Set(focusIdx(cs,focus)), mg=magicIdx(cs);
  const isMagic = mg.length && (focus==="@magic" || magicWords().has(word));
  if(isMagic) mg.forEach(i=>fi.add(i));
  const n=cs.length, ed = (focus==="@ed"||focus==="@sfx") && FOCUS["@ed"].idx(cs).length ? edKind(word) : null;
  const longBtn = c=>`<button class="anc" data-act="speak('${LONG[c]}',0.7)">ארוכה, כמו ב-<span class="en">${LONG[c]}</span> 🔊</button>`;
  return `<div class="chunks">${cs.map((c,i)=>{
    let hs="", silent=false;
    if(showSounds){
      const a = ANCHOR[c];
      const ov = CUR_L && ((CUR_L.wsnd && CUR_L.wsnd[word] && CUR_L.wsnd[word][c]) || (CUR_L.snd && CUR_L.snd[c]));
      if(isMagic && i===mg[0]) hs=longBtn(c);
      else if(isMagic && i===mg[1]){ hs="שקטה 🤫"; silent=true; }
      else if(ed && i===n-2){ if(ed==="id") hs="אִ"; else { hs="שקטה"; silent=true; } }
      else if(ed && i===n-1) hs = ed==="t" ? "ט" : "ד";
      else if(ov) hs=ov;
      else if(focus==="@s" && fi.has(i)) hs = c==="s" ? "ס / ז" : "אִ";
      else if(fi.has(i) && (focus==="@le"||focus==="@sfx") && c==="l" && i===n-2 && cs[n-1]==="e") hs="אֶל";
      else if(fi.has(i) && (focus==="@er"||focus==="@sfx") && c==="e" && cs[n-1]==="t") hs="אִ";
      else if(c==="c" && /^[eiy]/.test(cs[i+1]||"")) hs="ס";
      else if(c==="g" && focus==="@cg" && /^[eiy]/.test(cs[i+1]||"")) hs="ג׳";
      else if(isMagic && c==="s" && i===mg[0]+1) hs="ז";
      else if(c==="y" && i===n-1 && i>0) hs = cs.slice(0,i).some(x=>/[aeiou]/.test(x)) ? "אִי" : "אַיי";
      else if(c==="e" && i===n-1 && n>=3 && !/[aeiouy]/.test(cs[i-1])){ hs="שקטה"; silent=true; }
      else if(/^[aeiou]$/.test(c) && i===n-1 && n<=3) hs=longBtn(c);
      else if(VT[c]) hs=VT[c];
      else if(a) hs=`<button class="anc" data-act="speak('${a[0]}',0.7)">כמו ב-<span class="en">${anchorWord(a[0],c)}</span> 🔊</button>`;
      else hs = SOUND[c]||"";
    }
    return `<div class="ch${fi.has(i)?' f':''}${silent?' silent':''}"><span class="l">${c}</span><span class="hs">${hs}</span></div>`;
  }).join("")}</div>`;
}
// מילה ארוכה מחולקת להברות. ˈ = ההברה החזקה (אדומה), ° = הברה בלועה (אפורה). לחיצה על הברה משמיעה אותה
function sylHTML(s){
  const parts=s.split("·");
  return `<div class="syls">${parts.map(p=>{
    const st=p.startsWith("ˈ"), sc=p.startsWith("°"), t=p.replace(/[ˈ°]/g,"");
    const say = sc && t.length<=2 ? "uh" : t;
    return `<button class="syl ${st?"st":""} ${sc?"sc":""}" data-act="speak('${say}',0.6)">${t}<small>${st?"💪 חזקה":sc?"ə בלועה":"&nbsp;"}</small></button>`;
  }).join(`<span class="syldot">·</span>`)}</div><div class="hint">לחיצה על הברה משמיעה אותה. קוראים כל הברה, ואז מחברים.</div>`;
}
function wordHTML(L, w){ // הברות למילה ארוכה, אחרת פירוק לצלילים
  const e=(L.words||[]).find(x=>x[0]===w);
  if(e && e[2]) return sylHTML(e[2]) + (IRREG[w]?`<div class="hint">⚠️ ${IRREG[w]}</div>`:"");
  const sx=(window.SYL_EXTRA||{})[w];
  if(sx && (L.words||[]).some(x=>x[2])) return sylHTML(sx);
  return chunksHTML(w, L.focus, true);
}
/** מדגיש בתוך מילה את הצליל של השלב. */
function hlWord(w, focus){ try{ return w.replace(new RegExp(hlRe(focus),"gi"), m=>`<span class="focus">${m}</span>`); }catch(e){ return w; } }
/** הופך משפט למילים לחיצות (תג לכל מילה), כשהצליל של השלב מודגש ומילים שזוכרים בעל פה מסומנות. */
function wordsSpans(text, focus){
  return text.split(" ").map((w,i)=>{
    const clean = w.toLowerCase().replace(/[^a-z']/g,"");
    const sight = SIGHT.includes(clean);
    return `<span class="w${sight?' sight':''}" data-w="${clean}" data-act="wordTip('${clean}')">${sight?w:hlWord(w,focus)}</span>`;
  }).join(" ");
}
/** מציג הודעה באזור ההודעות של המסך. cls: good או soft, לפי הצבע. */
function setMsg(t,cls){ if(/^לא שמעתי/.test(t)) t=micFailMsg(t); const m=document.getElementById("msg"); if(m){m.className="msg "+(cls||"");m.innerHTML=t;} }
/** כפתור מיקרופון שמפעיל את fn. אם הדפדפן לא יודע לזהות דיבור, מוצג במקומו כפתור "קראתי בקול". */
function micBtn(fn,label){ return SR ? `<button class="btn mic" id="micb" data-act="${actFrom(fn)}">🎤 ${label||"אני קוראת"}</button>` : `<button class="btn mic" data-act="selfOk()">✔ קראתי בקול</button>`; }

/* ============ מפה ============ */
// כותרת שמערבבת עברית ואנגלית: כל קטע אנגלי מבודד, כדי שהסדר לא יתהפך
function bidiT(s){ if(!/[֐-׿]/.test(s)) return `<bdi dir="ltr">${s}</bdi>`; return s.replace(/[A-Za-z_][A-Za-z_ ,'\-]*[A-Za-z_]|[A-Za-z_]/g, m=>`<bdi>${m}</bdi>`); }
/** חוזר למסך המפה: עוצר הקראה ומנקה את השלב הנוכחי. */
function goMap(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  BACK="goMap()";
  const c=curChapter();
  let h = hud()
    + `<div class="welcome">${(save.total||0)>=20?"":owlSay("שלום! 🦉 זו מפת האוצר. <b>לוחצים על תחנה</b>, או ממשיכים מאיפה שעצרנו.")}
       <div class="row"><button class="btn big" data-act="continueHere()">📍 להמשיך: ${c.e} ${c.t}</button>${typeof dailyBtn==="function"?dailyBtn():""}</div></div>`
    + treasureMap()
    + `<div class="hometiles">
        <button class="htile" data-act="showTexts()"><span>📖</span><b>טקסטים</b></button>
        <button class="htile" data-act="showGames()"><span>🎪</span><b>גן המשחקים</b></button>
        <button class="htile" data-act="${introOn("tuli","startTuliQuiz()")}"><span>🐛</span><b>הפינה של טולי</b></button>
        <button class="htile" data-act="showNest()"><span>🦉</span><b>הקן והארון</b></button>
        <button class="htile" data-act="showTools()"><span>🧰</span><b>המילים שלי</b></button>
        <button class="htile" data-act="showWheel()"><span>🎡</span><b>גלגל המזל</b></button>
        <button class="htile" style="grid-column:1/-1;background:#e1efff" data-act="${introOn("simfile","showSimFile()")}"><span>📄</span><b>מילים דומות אך שונות</b></button>
        ${typeof ptTile==="function"?ptTile():""}
      </div>`;
  if(location.hostname==="localhost") h += `<div class="row"><button class="btn ghost" data-act="sendToWeb()">📤 להעביר את ההתקדמות לגרסה באינטרנט</button></div>`;
  $app.innerHTML = h; window.scrollTo(0,0);
}
;
/* ---- js/06-levels.js ---- */
/* 06-levels.js: שלב, בדיקת הגייה, סולם ופסקה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ שלב ============ */
let S=null;
/** פותח שלב li: בונה את רשימת הצעדים (חוק, מילים, הקשבה, סולם, קריאה, פסקה, סיום) וממשיך מהמקום שנשמר, אלא אם fresh. */
function startLevel(li, fresh){
  const L=LEVELS[li], steps=[{t:"rule"}]; CUR_L=L;
  L.words.forEach(w=>steps.push({t:"word",w}));
  shuffle(L.listen).forEach(q=>steps.push({t:"listen",q}));
  if(L.ladder && L.ladder.length) steps.push({t:"ladder"});
  L.reads.forEach(r=>steps.push({t:"read",r}));
  steps.push({t:"para"});
  steps.push({t:"done"});
  S={L,li,steps,i:0,tries:0,good:0,total:0};
  // ממשיכים מאיפה שעצרנו (אלא אם ביקשה מההתחלה)
  save.pos=save.pos||{};
  const p=save.pos[L.id];
  if(p && !fresh){ S.i=Math.min(p.i,steps.length-2); S.good=p.good||0; S.total=p.total||0; }
  render();
}
/** עובר לצעד הבא בשלב ומצייר אותו. */
function next(){ S.i=Math.min(S.i+1,S.steps.length-1); render(); }
/** חוזר לצעד הקודם בשלב ומצייר אותו. */
function prev(){ S.i=Math.max(0,S.i-1); render(); }
/** פס ההתקדמות ושורת הניווט (הקודם, דלג, מההתחלה) שמעל כרטיס הצעד. */
function bar(){
  const p=Math.round(100*S.i/(S.steps.length-1)), last=S.i===S.steps.length-1;
  return `<div class="progress"><div style="width:${p}%"></div></div>
   <div class="nav"><button class="small" data-act="prev()" ${S.i===0?"disabled":""}>→ הקודם</button>
   <span class="hint">${bidiT(S.L.title)} · ${S.i+1} מתוך ${S.steps.length}</span>
   <button class="small" data-act="next()" ${last?"disabled":""}>דלג ←</button></div>
   ${S.i>0&&!last?`<div class="hint"><button class="tiny" data-act="${act((p0)=>{startLevel(p0,true)}, S.li)}">🔁 להתחיל את השלב מההתחלה</button></div>`:""}`;
}
/** שומר באיזה צעד עצרנו בשלב, ומוחק את השמירה כשהשלב הסתיים. */
function savePos(){ save.pos=save.pos||{}; if(S.steps[S.i].t==="done") delete save.pos[S.L.id]; else save.pos[S.L.id]={i:S.i,good:S.good,total:S.total}; persist(); }
/** סופר ניסיון קריאה בשלב, ובניסיון מוצלח נותן פרס. */
function score(ok){ S.total++; if(ok){ S.good++; earn(1); } }
/** כשהמיקרופון לא עבד: מאפשר להמשיך אחרי שקראה בקול, ונותן פרס. */
function selfOk(){ setMsg("יופי! אפשר להקשיב 🔊 כדי לבדוק, ואז להמשיך.","good"); earn(1); }

/** מציג את הצעד הנוכחי בשלב: שומר מקום, בונה את הכרטיס לפי סוג הצעד ומצייר אותו. */
function render(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const st=S.steps[S.i]; S.tries=0;
  savePos();
  const h=bar();
  // סולם ופסקה מצוירים בהמשך (drawLadder, drawPara) ולא גוללים לראש המסך
  if(st.t==="ladder"){ $app.innerHTML=h+stepLadderHTML(); drawLadder(); return; }
  if(st.t==="para"){ $app.innerHTML=h+stepParaHTML(); drawPara(); return; }
  $app.innerHTML=h+stepCardHTML(st); window.scrollTo(0,0);
}

/** בוחר את בונה הכרטיס לפי סוג הצעד (חוק, מילה, הקשבה, קריאה, סיום). סוג לא מוכר: בלי כרטיס. */
function stepCardHTML(st){
  switch(st.t){
    case "rule": return stepRuleHTML();
    case "word": return stepWordHTML(st);
    case "listen": return stepListenHTML(st);
    case "read": return stepReadHTML(st);
    case "done": return stepDoneHTML();
  }
  return "";
}

/** כרטיס החוק של השלב: ההסבר, מילות עוגן, דוגמה והשוואה לערבית. */
function stepRuleHTML(){
  const L=S.L, short=ruleShort(L);
  const arabic=(L.ar||ARABIC[L.focus])?`<div class="arbox"><b>${L.arTitle||"הכי קרוב בערבית ובעברית"}:</b> ${L.ar||ARABIC[L.focus]}</div>`:"";
  // שורה אחת ברורה בהתחלה. ההסבר המלא (והשוואה לערבית) נפתחים בכפתור "עוד הסבר"
  return `<div class="card">${owlSay("<b>החוק של השלב:</b><br>"+(short||L.rule))}
      <p class="hint" style="margin-top:16px"><b>מילות עוגן:</b> לחצי והקשיבי לאות המסומנת.</p>
      ${anchorsRow(L.focus, L.anchors)}
      ${short?"":arabic}
      ${wordHTML(L,L.ex)}
      <p class="hint">${(L.words.find(x=>x[0]===L.ex)||[])[2]?"":"מתחת לכל אות כתוב איך היא נשמעת. מחברים את הצלילים לאט, ואז מהר."}</p>
      <div class="row"><button class="btn alt" data-act="speak('${L.ex}',0.55)">🔊 הקשבה</button></div>
      ${short?moreBox(`<div class="arbox"><b>ההסבר המלא:</b><br>${L.rule}</div>${arabic}`):""}
      <div class="row"><button class="btn" data-act="next()">יאללה, מתחילים ←</button></div></div>`;
}

/** כרטיס מילה אחת: קריאה בקול, הקשבה, פירוש ובנק מילים. */
function stepWordHTML(st){
  const L=S.L, [w]=st.w;
  return `<div class="card"><div class="hint">קראי את המילה <b>בקול</b>, ${st.w[2]?"הברה אחרי הברה":"צליל אחרי צליל"}. לא צריך להכיר אותה.</div>
      ${wordHTML(L,w)}
      <div class="row">${micBtn(`micWord('${w}')`,"אני אומרת")}
      <button class="btn alt" data-act="speak('${w}',0.6)">🔊 איך זה נשמע</button>${recBtn(()=>S.steps[S.i].w[0])}</div>
      <div class="msg" id="msg"></div>
      <div class="mean">${meanBtn(w)} ${bankBtn(w)}</div>
      ${twinBox(w)}
      <div class="row"><button class="btn" data-act="next()">הבא ←</button></div></div>`;
}

/** כרטיס הקשבה: מקשיבים למילה ובוחרים איזו מילה נשמעה. */
function stepListenHTML(st){
  const [target,opts]=st.q;
  const html=`<div class="card">${owlSay("אוזניים פקוחות 👂 <b>איזו מילה שמעת?</b> שימי לב לצליל האמצעי.")}
      <div class="row"><button class="btn alt" data-act="speak('${target}',0.55)">🔊 שוב</button></div>
      <div class="row">${shuffle(opts).map(o=>`<button class="opt en" data-act="pickListen(this,'${o}','${target}')">${hlWord(o,"[aeiou]")}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  setTimeout(()=>speak(target,0.55),350);
  return html;
}

/** כרטיס סולם מילים: משתנה חלק אחד בכל שלב (הסולם עצמו מצויר ב-drawLadder). */
function stepLadderHTML(){
  S.li2=0;
  return `<div class="card">${owlSay(ladIsLetter(S.L)?"<b>סולם מילים.</b> בכל שלב משתנה רק <b>אות אחת</b>. קראי כל מילה בקול ושימי לב מה השתנה בצליל.":"<b>סולם מילים.</b> בכל שלב משתנה רק <b>חלק אחד</b> מהמילה (מסומן בצבע): אות, הברה או סיומת. קראי כל מילה בקול ושימי לב מה השתנה בצליל.")}
      <div class="ladder" id="lad"></div>
      <div id="ladw"></div>
      <div class="row">${micBtn("micLadder()","אני אומרת")}
      <button class="btn alt" data-act="${act(()=>{speak(S.L.ladder[S.li2],0.6)})}">🔊 איך זה נשמע</button>${recBtn(()=>S.L.ladder[S.li2])}
      <button class="btn" data-act="ladderNext()">הבא ←</button></div>
      <div class="msg" id="msg"></div></div>`;
}

/** כרטיס קריאה של משפט: קריאה בקול, הקשבה, תרגום ובנק מילים. */
function stepReadHTML(st){
  const L=S.L, [en,he]=st.r;
  return `<div class="card"><div class="hint">קראי בקול, לאט. על מילה שקשה אפשר ללחוץ כדי לשמוע רק אותה.</div>
      <div class="text en" id="txt" style="text-align:center">${wordsSpans(en,L.focus)}</div>
      <p class="hint">לחיצה על מילה: שומעים אותה, רואים פירוש, ואפשר להוסיף אותה לבנק.</p>
      <div class="row">${micBtn(`micText('txt')`)}
      <button class="btn alt" data-act="speak(\`${en}\`,0.8)">🔊 הקשבה</button>
      <button class="btn ghost" data-act="speak(\`${en}\`,0.5)">🐢 לאט</button>${recBtn(()=>S.steps[S.i].r[0])}</div>
      <div class="msg" id="msg"></div>
      <div class="mean">${tsBtn(en,he)}</div>
      <div class="row"><button class="btn" data-act="next()">הבא ←</button></div></div>`;
}

/** כרטיס פסקה: משפט אחד בכל פעם (הפסקה עצמה מצוירת ב-drawPara). */
function stepParaHTML(){
  S.pi=0; S.showTr=false;
  return `<div class="card">${owlSay("עכשיו <b>פסקה</b> 📖 לא קוראים הכול בבת אחת: <b>משפט אחד בכל פעם</b>. המשפט שלך מודגש, והשאר מחכים בשקט.")}
      <div class="text en para" id="para"></div>
      <div class="row">${micBtn(`micText('s${S.pi}')`)}
        <button class="btn alt" data-act="${act(()=>{speak(S.L.para[S.pi][0],0.8)})}">🔊 המשפט</button>
        <button class="btn ghost" data-act="${act(()=>{speak(S.L.para[S.pi][0],0.5)})}">🐢 לאט</button>${recBtn(()=>S.L.para[S.pi][0])}</div>
      <div class="row"><button class="btn ghost" data-act="paraMove(-1)">→ המשפט הקודם</button>
        <button class="btn" data-act="paraMove(1)" id="pnext">המשפט הבא ←</button></div>
      <div class="mean"><button class="tiny tulib" data-act="tuliSentence(-1)">🐛 לא מבינה? נשאל את טולי</button></div>
      <div class="msg" id="msg"></div></div>`;
}

/** כרטיס סיום שלב: מחשב כוכבים, נותן בונוס פעם אחת ושומר את התוצאה. */
function stepDoneHTML(){
  const L=S.L;
  const r = S.total? S.good/S.total : 1;
  const stars = r>=.8?3:r>=.5?2:1;
  if(!S.bonusGiven){ S.bonusGiven=true; earn(5); levelCompleted(L.id); }
  save.stars[L.id]=Math.max(save.stars[L.id]||0,stars); persist();
  return `<div class="card" style="text-align:center"><div class="owl" style="font-size:5em">🦉📚</div>
      <h2>החזרת לינשופי מדף שלם!</h2>
      <div style="font-size:2.4em;color:#8a6400">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
      <p>${S.total?`קראת נכון ${S.good} מתוך ${S.total} ניסיונות במיקרופון.`:""}<br>${stars===3?"קריאה מצוינת.":"כל ניסיון מאמן את הפה והעין. אפשר לחזור על השלב מתי שרוצים."}</p>
      <div class="row"><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button><button class="btn ghost" data-act="${act((p0)=>{startLevel(p0)}, S.li)}">🔁 עוד פעם</button></div></div>`;
}

/* ============ בדיקת הגייה ============ */
/** הופך את הניסוחים שזוהו בדיבור לקבוצת מילים מנורמלות להשוואה. */
function heardSet(alts){ return new Set(alts.flatMap(norm)); }
/** בודק בזיהוי דיבור אם המילה w נאמרה נכון, ומגיב בהודעה (בניסיון שני גם משמיע אותה). */
function micWord(w){
  setMsg("מקשיב... 👂 אמרי את המילה");
  listenMic(alts=>{
    if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤 ודברי קרוב למחשב.","soft"); return; }
    const ok = heardSet(alts).has(w);
    S.tries++;
    if(ok){ if(S.tries===1) srsRecord(w,true); score(true); setMsg("שמעתי בדיוק! 🌟","good"); }
    else {
      if(S.tries===1){ score(false); srsRecord(w,false); }
      const fb=(typeof pronFeedbackHTML==="function")?pronFeedbackHTML(w,alts):null;   // איזה צליל השתנה (18s-pron-feedback.js)
      setMsg(S.tries<2
        ? (fb?fb+`<br>נסי שוב.`:`שמעתי משהו כמו "<span class="en">${alts[0]}</span>". נסי שוב, צליל אחרי צליל.`)
        : `בואי נקשיב יחד 🔊 ואז תחזרי אחריי.`, "soft");
      if(S.tries>=2) speak(w,0.55);
    }
  });
}
/** בודק בזיהוי דיבור אילו מילים בתיבה id נאמרו, ומסמן כל מילה כנקראה או כמילה לנסות שוב. */
function micText(id){
  setMsg("מקשיב... 👂 קראי בקול");
  listenMic(alts=>{
    if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    const heard=heardSet(alts), box=document.getElementById(id); let g=0,a=0;
    box.querySelectorAll(".w").forEach(sp=>{
      const w=sp.dataset.w; if(!w) return; a++;
      sp.classList.remove("ok","tryw");
      if(heard.has(w)){sp.classList.add("ok");g++;} else sp.classList.add("tryw");
    });
    S.tries++; if(S.tries===1) score(g===a);
    setMsg(g===a?"קראת את כל המילים! 🌟"
      :`${g} מתוך ${a} מילים נשמעו ברור. לחצי על המילים הכתומות כדי לשמוע אותן, ונסי שוב.`, g===a?"good":"soft");
  });
}
/** תשובה בשאלת הקשבה: אם o היא המילה t מסמן נכון ומאפשר להמשיך, אחרת מסמן שגוי ומשמיע שוב. */
function pickListen(b,o,t){
  if(o===t){ b.classList.add("right"); if(!S.tries){ score(true); srsRecord(t,true); } setMsg("נכון! 🌟","good"); document.getElementById("nx").innerHTML=`<button class="btn" data-act="next()">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); if(!S.tries){ score(false); srsRecord(t,false); } S.tries++; setMsg(`זו <span class="en">${o}</span>. הקשיבי שוב 🔊`,"soft"); speak(t,0.5); }
}
/* ============ סולם ============ */
/* מסמן את החלק שהשתנה לעומת המילה הקודמת: אות אחת, או הברה/תחילית/סיומת שלמה במילים ארוכות */
function ladDiff(prev,w){
  if(prev.length===w.length){ const d=[...w].filter((c,j)=>c!==prev[j]).length; if(d<=1) return [...w].map((c,j)=>c!==prev[j]?`<span class="focus">${c}</span>`:c).join(""); }
  let a=0; while(a<w.length && a<prev.length && w[a]===prev[a]) a++;
  let b=0; while(b<w.length-a && b<prev.length-a && w[w.length-1-b]===prev[prev.length-1-b]) b++;
  const mid=w.slice(a,w.length-b);
  return w.slice(0,a)+(mid?`<span class="focus">${mid}</span>`:"")+w.slice(w.length-b);
}
/** בודק אם בכל שלב בסולם המילים משתנה רק אות אחת (ולא הברה או סיומת). */
function ladIsLetter(L){ return (L.ladder||[]).every((w,i)=>{ if(!i) return true; const p=L.ladder[i-1]; if(p.length===w.length) return [...w].filter((c,j)=>c!==p[j]).length===1; return Math.abs(p.length-w.length)===1 && (w.startsWith(p)||p.startsWith(w)||w.endsWith(p)||p.endsWith(w)); }); }
/** מצייר את סולם המילים של השלב, כשבכל שורה מסומן החלק שהשתנה. */
function drawLadder(){
  const L=S.L;
  document.getElementById("lad").innerHTML = L.ladder.map((w,i)=>{
    const prev=L.ladder[i-1]; let shown=w;
    if(prev){ shown=ladDiff(prev,w); }
    return (i?`<span class="arr">→</span>`:"")+`<span class="rung ${i===S.li2?'cur':(i<S.li2?'done':'')}">${shown}</span>`;
  }).join("");
  const lw=L.ladder[S.li2], lhe=heOf(lw);
  document.getElementById("ladw").innerHTML = wordHTML(L,lw)
    + `<div class="mean">${meanBtn(lw)} ${bankBtn(lw)}</div>`
    + twinBox(lw);
}
/** בודק במיקרופון את המילה הנוכחית בסולם. */
function micLadder(){ micWord(S.L.ladder[S.li2]); }
/** עובר למילה הבאה בסולם, ובסוף הסולם לצעד הבא בשלב. */
function ladderNext(){ if(S.li2<S.L.ladder.length-1){ S.li2++; S.tries=0; setMsg(""); drawLadder(); } else next(); }
/* ============ פסקה ============ */
/** מצייר את הפסקה של השלב: המשפט הנוכחי מודגש, והתרגום מוצג אם ביקשה. */
function drawPara(){
  document.getElementById("para").innerHTML = S.L.para.map((s,i)=>
    `<span class="s ${i===S.pi?'cur':(i<S.pi?'done':'')}" id="s${i}">${wordsSpans(s[0],S.L.focus)}${(S.showTr&&i===S.pi)?`<div class="tr">${s[1]}</div>`:""}</span>`).join("");
  const nb=document.getElementById("pnext"); if(nb) nb.textContent = S.pi===S.L.para.length-1 ? "סיום הפסקה ←" : "המשפט הבא ←";
}
/** עובר משפט אחד קדימה (d=1) או אחורה (d=-1) בפסקה, ובסופה לצעד הבא. */
function paraMove(d){
  const n=S.L.para.length;
  if(d>0 && S.pi===n-1){ next(); return; }
  S.pi=Math.max(0,Math.min(n-1,S.pi+d)); S.showTr=false; S.tries=0; setMsg(""); drawPara();
}
;
/* ---- js/07-similar-words.js ---- */
/* 07-similar-words.js: אימון מילים דומות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ אימון מילים דומות ============ */
const PAIRS = [
 ["hat","hot","hit"],["cap","cop","cup"],["bag","big","bug","beg"],["pan","pen","pin"],
 ["man","men"],["sat","set","sit"],["cat","cot","cut"],["pat","pet","pit","pot"],
 ["bad","bed","bid","bud"],["ham","him","hum"],["fan","fin","fun"],["map","mop"],
 ["rag","rig","rug"],["tan","ten","tin"],["dig","dog","dug"],["lag","leg","log"],
 ["hut","hat"],["tap","tip","top"],["net","nut","not"],["red","rid","rod"],["peg","pig","pug"],
 ["lid","lad","led"],["rib","rob","rub"],["fig","fog"],["bat","bet","bit","but"],["sad","sod"],
 ["ram","rim","rum"],["zip","zap"],["jab","job"],["vet","vat"],["six","sax"],["wet","wit"],["kid","cod"],
 // צמדים וצירופים
 ["ship","chip","sip"],["shop","chop"],["cash","catch"],["thin","tin"],["bath","bat"],["math","mat","mash"],["sing","sink","sin"],["win","wing","wink"],
 ["bell","bill"],["mess","miss","moss"],["sock","sack","sick"],["lock","lick","lack"],["duck","dock","deck"],["stop","step"],["crab","grab"],["clap","clip"],
 ["tent","test"],["lamp","limp"],["band","bend"],
 // e קסומה: קצר מול ארוך
 ["cap","cape"],["tap","tape"],["mad","made"],["plan","plane"],["pin","pine"],["kit","kite"],["hid","hide"],["rid","ride"],["hop","hope"],["not","note"],
 ["rod","rode"],["rob","robe"],["cub","cube"],["cut","cute"],["tub","tube"],["us","use"]
];
// זוגות מבלבלים שההבדל בהם גם בכתיב, לא רק בתנועה. note = מה לשים לב
const EXTRA_PAIRS = [
 {a:"jam", b:"gym", bh:"חדר כושר", note:"ב-gym ה-g נשמעת ג׳ וה-y נשמעת כמו ה-i ב-Instagram. ב-jam יש a כמו ב-app."},
 {a:"sad", ah:"עצוב", b:"said", bh:"אמר", note:"said היא יוצאת דופן: למרות שכתוב ai, היא נשמעת \"סֶד\", עם e כמו ב-elephant. ב-sad יש a כמו ב-app."},
 {a:"rid", ah:"להיפטר", b:"read", bh:"לקרוא", note:"ב-rid ה-i <b>קצרה</b> (כמו כסרה). ב-read ה-ea נשמעת i <b>ארוכה</b>, \"רִייד\" (כמו ياء). קצר מול ארוך."},
 {a:"red", ah:"אדום", b:"read", bh:"לקרוא / קראתי", noHear:true, note:"read בעבר (קראתי, Yesterday I read) נשמעת <b>בדיוק כמו red</b>: \"רֶד\". בהווה היא \"רִייד\". מבינים מההקשר."},
 {a:"rod", ah:"מוט", b:"read", bh:"לקרוא", note:"ב-rod יש o כמו ב-office, \"רָד\". read היא \"רִייד\" או \"רֶד\"."},
 {a:"cat", b:"cut", bh:"לחתוך", note:""},
 {a:"pen", b:"pan", bh:"מחבת", note:""}
];
const vowelOf = w => (w.match(/[aeiou]/)||["a"])[0];
// פירוש קצר לכל מילה בקבוצות הדומות, כדי שהכוכבית תסביר שזו מילה אחרת
const TWIN_HE = {mad:"כועס",shot:"ירייה, זריקה",ran:"רץ (עבר)",mat:"שטיח קטן",met:"פגש",got:"קיבל",hat:"כובע",hot:"חם",hit:"להכות",cap:"כובע מצחייה",cop:"שוטר",cup:"כוס",bag:"תיק",big:"גדול",bug:"חרק",beg:"להתחנן",
 pan:"מחבת",pen:"עט",pin:"סיכה",man:"איש",men:"גברים",sat:"ישב",set:"סט",sit:"לשבת",cat:"חתול",cot:"מיטת תינוק",cut:"לחתוך",
 pat:"ללטף",pet:"חיית מחמד",pit:"בור",pot:"סיר",bad:"רע",bed:"מיטה",bid:"הצעה",bud:"ניצן",ham:"בשר חזיר",him:"אותו",hum:"לזמזם",
 fan:"מאוורר",fin:"סנפיר",fun:"כיף",map:"מפה",mop:"מגב",rag:"סמרטוט",rig:"אסדה",rug:"שטיח",tan:"שיזוף",ten:"עשר",tin:"פח",
 dig:"לחפור",dog:"כלב",dug:"חפר",lag:"פיגור",leg:"רגל",log:"בול עץ",
 hut:"בקתה",tap:"ברז",tip:"קצה",top:"למעלה",net:"רשת",nut:"אגוז",not:"לא",red:"אדום",rid:"להיפטר",rod:"מוט",
 peg:"יתד",pig:"חזיר",pug:"כלב פאג",lid:"מכסה",lad:"נער",led:"הוביל",rib:"צלע",rob:"לשדוד",rub:"לשפשף",fig:"תאנה",fog:"ערפל",
 bat:"עטלף",bet:"הימור",bit:"קצת",but:"אבל",sad:"עצוב",sod:"דשא",ram:"איל",rim:"שפה",rum:"רום",zip:"רוכסן",zap:"לזפזפ",
 vet:"וטרינר",vat:"חבית",six:"שש",sax:"סקסופון",wet:"רטוב",wit:"שנינות",kid:"ילד",cod:"דג בקלה",jab:"דקירה, מכה קצרה",job:"עבודה",read:"לקרוא",jam:"ריבה",gym:"חדר כושר",
 ship:"ספינה",chip:"צ׳יפס",sip:"לגימה",shop:"חנות",chop:"לקצוץ",cash:"מזומן",catch:"לתפוס",thin:"דק",bath:"אמבטיה",math:"מתמטיקה",mash:"למעוך",
 sing:"לשיר",sink:"כיור",sin:"חטא",win:"לנצח",wing:"כנף",wink:"קריצה",bell:"פעמון",bill:"חשבון",ball:"כדור",mess:"בלגן",miss:"להתגעגע",moss:"טחב",
 sock:"גרב",sack:"שק",sick:"חולה",lock:"מנעול",lick:"ללקק",lack:"חוסר",duck:"ברווז",dock:"רציף",deck:"סיפון",stop:"עצור",step:"צעד",crab:"סרטן",grab:"לחטוף",
 clap:"למחוא כף",clip:"אטב",tent:"אוהל",test:"מבחן",lamp:"מנורה",limp:"לצלוע",band:"להקה",bend:"לכופף",cape:"גלימה",tape:"סרט הדבקה",made:"עשה",plan:"תוכנית",plane:"מטוס",
 pine:"עץ אורן",kit:"ערכה",kite:"עפיפון",hid:"התחבא",hide:"להתחבא",ride:"לרכוב",hop:"לקפץ",hope:"תקווה",note:"פתק",rode:"רכב",robe:"חלוק",
 cub:"גור",cube:"קובייה",cute:"חמוד",tub:"אמבט",tube:"צינור",us:"אותנו",use:"להשתמש",shin:"שוק של הרגל",chin:"סנטר"};
const strip = w => (w||"").toLowerCase().trim().replace(/[^a-z]/g,"");
/** רשימת זוגות המילים הדומות שהמשתמשת הוסיפה לעצמה. */
function myPairs(){ return (save.mine||[]); }
// כל התאומים של מילה: מהקבוצות, מהזוגות המיוחדים, ומהזוגות שהיא הוסיפה
function twinsOf(w){
  const out=[], add=(x,he,note,all)=>{ if(x!==w && !out.some(o=>o.x===x)) out.push({x,he:he||TWIN_HE[x]||"",note:note||"",all:!!all}); };
  PAIRS.filter(g=>g.includes(w)).forEach(g=>g.forEach(x=>add(x)));
  EXTRA_PAIRS.concat(myPairs()).forEach(p=>{
    if(p.a===w) add(p.b,p.bh,p.note);
    if(p.b===w) add(p.a,p.ah,p.note);
  });
  // כרטיס לכל מילה בשלבים (data/twin-words.js): מילים שדומות בכתיב או בצליל, גם מצירוף אותיות אחר
  ((window.TWIN_ALL||{})[w]||[]).forEach(t=>add(t[0],t[1],twinNoteHe(t[2]),true));
  return out;
}
/** מרחיב קוד הערה קצר (מ-data/twin-words.js) למשפט בעברית על ההבדל בין שתי מילים. */
function twinNoteHe(code){
  const [k,x,y]=String(code||"D").split(":"), b=l=>`<bdi class="en">${l}</bdi>`;
  switch(k){
    case "H": return "נשמעות אותו הדבר, אבל כתובות אחרת ופירושן שונה. צריך לזכור את הכתיב.";
    case "A": return "אותן אותיות בסדר אחר. כדאי לקרוא לאט, אות אחרי אות.";
    case "V": return `ההבדל באות התנועה: ${b(x)} מול ${b(y)}.`;
    case "L": return `ההבדל באות אחת: ${b(x)} מול ${b(y)}.`;
    case "M": return "כמה אותיות שונות. כדאי להסתכל על כל אות.";
    case "E1": return `במילה הראשונה יש אות נוספת: ${b(x)}.`;
    case "E2": return `במילה השנייה יש אות נוספת: ${b(x)}.`;
    default: return "מילים שנראות דומות. כדאי להסתכל על ההבדל.";
  }
}
/** תוספת טקסט שמראה איזו תנועה יש במילה x וכמו באיזו מילת עוגן היא נשמעת. */
function vowelLine(x){ const m=x.match(/[aeiou]/); if(!m||!ANCHOR[m[0]]) return ""; return `, עם <bdi>${m[0]}</bdi> כמו ב-<bdi>${ANCHOR[m[0]][0]}</bdi>`; }
function twinBox(w){
  // ביחידה של צירוף אותיות (ai, sh, ou...) מציגים רק מילה דומה שגם היא מכילה את הצירוף של היחידה
  const fits=x=>!CUR_L || !Array.isArray(CUR_L.focus) || CUR_L.focus.some(f=>x.includes(f));
  const t=twinsOf(w).filter(o=>o.all||fits(o.x)); if(!t.length) return "";
  return `<div class="twin">⭐ <b>שימי לב!</b> יש גם מילים שנראות ונשמעות כמעט אותו דבר:
    ${t.map(o=>`<div class="twinrow"><button class="anc" data-act="${act((p0, p1)=>{speak(p1,0.55,()=>setTimeout(()=>speak(p0,0.55),500))}, o.x, w)}">🔊 <bdi>${hlWord(w,"[aeiouy]")}</bdi> מול <bdi>${hlWord(o.x,"[aeiouy]")}</bdi></button>
      <span><bdi>${o.x}</bdi>${o.he?" = "+o.he:""}${o.note?". "+o.note:vowelLine(o.x)}</span> ${bankBtn(o.x)} ${pairBtn(w,o.x)}</div>`).join("")}
    <div class="hint" style="text-align:right">העין קופצת קודם לאות שמשתנה, ורק אחר כך קוראת את כל המילה.</div></div>`;
}
/* ---- הוספה מהירה של זוג מתוך הכוכבית ---- */
const isMyPair=(a,b)=>myPairs().some(p=>(p.a===a&&p.b===b)||(p.a===b&&p.b===a));
/** כפתור שמוסיף זוג מילים לתרגול האישי, או "בתרגול שלי" אם כבר נוסף. */
function pairBtn(a,b){ return isMyPair(a,b) ? `<button class="tiny" disabled>✓ בתרגול שלי</button>`
  : `<button class="tiny" data-pair="${a}-${b}" data-act="quickPair('${a}','${b}')">👀 לתרגול המילים הדומות שלי</button>`; }
/** מוסיף זוג מילים דומות לרשימה האישית (אם עוד לא בה), עם פירוש לכל מילה. */
function quickPair(a,b){
  if(!isMyPair(a,b)){ save.mine=myPairs(); save.mine.push({a,b,ah:heOf(a),bh:heOf(b),note:""}); persist(); }
  document.querySelectorAll(`[data-pair="${a}-${b}"]`).forEach(x=>{x.textContent="✓ בתרגול שלי";x.disabled=true;});
}
/* ---- הזוגות שלי: היא מוסיפה זוג מבלבל ---- */
/** קורא את הטופס "הזוגות שלי", מנקה את הקלט ומוסיף את הזוג לרשימה. */
function addMyPair(){
  const a=strip(document.getElementById("mpA").value), b=strip(document.getElementById("mpB").value);
  /* התרגום בעברית נכנס אחר כך ל-HTML: מסירים תווים שיכולים לשבור או להריץ קוד */
  const cleanHe=s=>s.replace(/[<>&"'`\\$]/g,"").trim();
  const ah=cleanHe(document.getElementById("mpAh").value), bh=cleanHe(document.getElementById("mpBh").value);
  if(!a||!b||a===b){ document.getElementById("mpMsg").textContent="צריך שתי מילים שונות באנגלית."; return; }
  save.mine=myPairs().filter(p=>!(p.a===a&&p.b===b)); save.mine.push({a,b,ah,bh,note:""});
  if(ah) TWIN_HE[a]=TWIN_HE[a]||ah; if(bh) TWIN_HE[b]=TWIN_HE[b]||bh;
  persist(); goMap();
}
/** מוחק זוג מהרשימה האישית ומצייר מחדש את המפה. */
function delMyPair(i){ save.mine=myPairs().filter((_,j)=>j!==i); persist(); goMap(); }
/** כרטיס "הזוגות שלי" במפה: רשימת הזוגות שהוספה, עם הקשבה ומחיקה. */
function myPairsCard(){
  const list=myPairs().map((p,i)=>`<div class="twinrow"><button class="anc" data-act="${act((p0, p1)=>{speak(p1,0.55,()=>setTimeout(()=>speak(p0,0.55),500))}, p.b, p.a)}">🔊 <bdi>${p.a}</bdi> מול <bdi>${p.b}</bdi></button>
     <span>${A11y.escapeHtml(p.ah||"")}${p.ah||p.bh?" / ":""}${A11y.escapeHtml(p.bh||"")}</span><button class="tiny" data-act="delMyPair(${i})">מחיקה</button></div>`).join("");
  return `<div class="card">${owlSay("<b>המילים הדומות-שונות שלי</b> ✍️ שתי מילים שמתבלבלות לך? הוסיפי אותן כאן, או לחצי \"👀 לתרגול\" בכוכבית. הן נכנסות לאימון המילים הדומות, וזוגות שלך מופיעים בו ראשונים.")}
    ${list||'<p class="hint">עוד אין זוגות. אפשר להתחיל, למשל, מ-jam ו-gym.</p>'}
    <div class="row" style="align-items:center">
      <input id="mpA" class="inp en" placeholder="jam" aria-label="המילה הראשונה באנגלית"><input id="mpAh" class="inp" placeholder="ריבה" aria-label="התרגום של המילה הראשונה לעברית">
      <span>מול</span>
      <input id="mpB" class="inp en" placeholder="gym" aria-label="המילה השנייה באנגלית"><input id="mpBh" class="inp" placeholder="חדר כושר" aria-label="התרגום של המילה השנייה לעברית">
      <button class="btn alt" data-act="addMyPair()">➕ הוספה</button></div>
    <div class="msg soft" id="mpMsg"></div></div>`;
}
let P=null;
/** בונה תרגול מילים דומות (מהזוגות האישיים ומזוגות השלבים) ומתחיל אותו. */
function startPairs(){
  const items=[];
  const mine = myPairs().map(p=>[p.a,p.b]);
  const others = freshPick("pairs", PAIRS.filter(okGroup).concat(EXTRA_PAIRS.filter(p=>!p.noHear).map(p=>[p.a,p.b])), 8, g=>g.join("-"));
  shuffle(mine).slice(0,4).concat(others).slice(0,8).forEach(g=>{
    const t1=g[Math.floor(Math.random()*g.length)];
    let t2=g[Math.floor(Math.random()*g.length)]; if(g.length>1) while(t2===t1) t2=g[Math.floor(Math.random()*g.length)];
    items.push({t:"hear",g,w:t1}); items.push({t:"see",g,w:t2});
  });
  P={items:shuffle(items),i:-1,good:0,total:0,tries:0};
  drawPairs();
}
/** פס ההתקדמות של תרגול המילים הדומות. */
function pairBar(){ const p=Math.round(100*Math.max(0,P.i)/P.items.length); return `<div class="progress"><div style="width:${p}%"></div></div><div class="hint">אימון מילים דומות</div>`; }
/** מצייר את הפריט הנוכחי בתרגול המילים הדומות (או את מסך הפתיחה). */
function drawPairs(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  P.tries=0;
  let h=pairBar();
  if(P.i<0){ // פתיחה: הסוד
    h+=`<div class="card">${owlSay("<b>הסוד:</b> במילים קצרות, ההתחלה והסוף כמעט תמיד זהים. <b>כל ההבדל נמצא באות האמצעית.</b><br>לכן, לפני שקוראים, העין קופצת קודם לאמצע ושואלת: <b>איזו תנועה זו?</b> אחר כך קוראים את המילה כולה.")}
      <div class="row" style="gap:24px">${["hat","hot"].map(w=>`<div style="border:3px solid var(--line);border-radius:20px;padding:10px 24px">${chunksHTML(w,vowelOf(w),true)}<div class="row"><button class="btn alt" data-act="speak('${w}',0.55)">🔊 ${w}</button></div></div>`).join("")}</div>
      <div class="arbox"><b>hat</b>: ${ARABIC.a}</div>
      <div class="arbox"><b>hot</b>: ${ARABIC.o}</div>
      <div class="row"><button class="btn" data-act="${act(()=>{P.i=0;drawPairs()})}">מתחילים ←</button></div></div>`;
  }
  else if(P.i>=P.items.length){
    const r=P.total?P.good/P.total:1;
    h+=`<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉👀</div>
      <h2>${r>=.8?"עין חדה ואוזן חדה!":"כל סבב מחדד את העין"}</h2>
      <p>הצלחת ${P.good} מתוך ${P.total}.</p>
      <div class="row"><button class="btn alt" data-act="startPairs()">🔁 עוד סבב (מילים אחרות)</button><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div></div>`;
  }
  else {
    const it=P.items[P.i];
    if(it.t==="hear"){
      h+=`<div class="card">${owlSay("👂 הקשיבי לצליל האמצעי. <b>איזו מילה שמעת?</b>")}
        <div class="row"><button class="btn alt" data-act="speak('${it.w}',0.5)">🔊 שוב</button></div>
        <div class="row">${it.g.map(o=>`<button class="opt en" data-act="pairPick(this,'${o}')">${hlWord(o,"[aeiou]")}</button>`).join("")}</div>
        <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
      setTimeout(()=>speak(it.w,0.5),350);
    } else {
      const v=vowelOf(it.w);
      h+=`<div class="card">${owlSay("👀 <b>קודם העין לאמצע:</b> איזו תנועה יש כאן? עכשיו קראי את המילה בקול.")}
        ${chunksHTML(it.w,v,true)}
        <p class="hint">מילים דומות: ${it.g.filter(x=>x!==it.w).map(x=>`<span class="en">${x}</span>`).join(" · ")}</p>
        <div class="row">${micBtn(`pairMic()`,"אני אומרת")}<button class="btn alt" data-act="speak('${it.w}',0.55)">🔊 בדיקה</button>${recBtn(()=>P.items[P.i].w)}</div>
        <div class="msg" id="msg"></div><div class="row"><button class="btn" data-act="${act(()=>{P.i++;drawPairs()})}">הבא ←</button></div></div>`;
    }
  }
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** תשובה בתרגול המילים הדומות: אם o היא המילה שנשמעה מסמן נכון, אחרת שגוי. */
function pairPick(b,o){
  const it=P.items[P.i];
  if(o===it.w){ b.classList.add("right"); if(!P.tries){P.total++;P.good++;earn(1);} setMsg("נכון! 🌟","good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{P.i++;drawPairs()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); if(!P.tries) P.total++; P.tries++;
    setMsg(`בחרת <bdi>${o}</bdi>${vowelLine(o)}.<br>אבל שמעת <bdi>${it.w}</bdi>${vowelLine(it.w)}. הקשיבי שוב 🔊`,"soft");
    setTimeout(()=>speak(it.w,0.5),600); }
}
/** בודק במיקרופון את המילה הנוכחית בתרגול המילים הדומות. */
function pairMic(){
  const it=P.items[P.i];
  setMsg("מקשיב... 👂");
  listenMic(alts=>{
    if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    const heard=heardSet(alts), ok=heard.has(it.w);
    const other=it.g.find(x=>x!==it.w && heard.has(x));
    if(!P.tries){P.total++; if(ok){P.good++;earn(1);}} P.tries++;
    if(ok) setMsg("בדיוק! 🌟","good");
    else if(other) setMsg(`שמעתי <bdi>${other}</bdi>${vowelLine(other)}.<br>אבל כתוב <bdi>${it.w}</bdi>${vowelLine(it.w)}. נסי שוב.`,"soft");
    else setMsg(`שמעתי "<span class="en">${alts[0]}</span>". הקשיבי 🔊 ונסי שוב.`,"soft");
  });
}
;
/* ---- js/08-rewards.js ---- */
/* 08-rewards.js: פרסים, ינשופי גדל, האכלה, חברים ובנק המילים.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ פרסים: כוכבים, ינשופי גדל, מתנות, ימים ברצף ============ */
const STAGES = [ // ינשופי גדל לפי כמות הכוכבים שנאספו
  {at:0,   e:"🥚", name:"ביצה",          size:1},
  {at:30,  e:"🐣", name:"אפרוח שבקע",    size:1.1},
  {at:80,  e:"🐥", name:"אפרוח סקרן",    size:1.2},
  {at:150, e:"🦉", name:"ינשוף צעיר",    size:1.3},
  {at:260, e:"🦉", name:"ינשוף חכם",     size:1.5},
  {at:400, e:"🦉", name:"ינשוף הספרייה", size:1.7}
];
const GIFTS = [
  {at:10,  e:"🍪", name:"עוגייה ראשונה", say:"ממממ! תודה! זו העוגייה הראשונה שלי."},
  {at:20,  e:"🐛", name:"ארוחת תולעים", say:"יאמי! אני גדל מכל מילה שאת קוראת."},
  {at:30,  e:"🐣", name:"בקעתי!",        say:"בקעתי מהביצה! תודה שחיממת אותי במילים."},
  {at:45,  e:"🎈", name:"בלון",          say:"בלון צהוב! אני מעופף מאושר."},
  {at:60,  e:"🎨", name:"ציור",          say:"ציירתי לך ציור: עץ, ירח וכוכב. כמו בלילות שאנחנו קוראות.", art:"🌳🌙⭐<br>🦉📚"},
  {at:80,  e:"🎂", name:"יום הולדת",     say:"יש לי יום הולדת! תודה שאת כאן איתי.", song:"Happy birthday to you, happy birthday to you, happy birthday dear owl, happy birthday to you!"},
  {at:100, e:"🎵", name:"שיר",           say:"למדתי לשיר! הקשיבי:", song:"Twinkle, twinkle, little star, how I wonder what you are."},
  {at:130, e:"🧣", name:"צעיף חם",       say:"צעיף לחורף. עכשיו אפשר לקרוא גם בלילות קרים."},
  {at:160, e:"📚", name:"מדף ספרים",      say:"החזרנו מדף שלם לספרייה!"},
  {at:200, e:"🎓", name:"כובע חכמים",     say:"כובע חכמים, בגלל כל חוקי הקריאה שלמדנו."},
  {at:260, e:"🌟", name:"כוכב זהב",       say:"כוכב זהב. את קוראת יותר ויותר בביטחון."},
  {at:330, e:"🏰", name:"בית עץ",         say:"בנינו לי בית עץ!"},
  {at:400, e:"👑", name:"כתר",            say:"כתר! מלכת הקריאה וינשוף הספרייה."}
];
/** שלב הגדילה של ינשופי לפי מספר הכוכבים n שצברה. */
function stageOf(n){ return STAGES.filter(s=>n>=s.at).pop(); }
/** המתנה הבאה: הראשונה שדורשת יותר מ-n כוכבים. */
function nextGift(n){ return GIFTS.find(g=>g.at>n); }
const todayStr = ()=> new Date().toISOString().slice(0,10);
function touchStreak(){ // מחזיר true אם זו הפעם הראשונה היום
  const t=todayStr(); save.days=save.days||[];
  if(!save.days.includes(t)){ save.days.push(t); persist(); return true; }
  return false;
}
/* --- צלילים קטנים --- */
let actx=null;
/** מנגן רצף צלילים קצר (תדר, התחלה, משך), אלא אם הצלילים מושתקים. */
function tone(seq){
  if(save.mute) return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    seq.forEach(([f,t,d])=>{
      const o=actx.createOscillator(), g=actx.createGain(), now=actx.currentTime;
      o.type="sine"; o.frequency.value=f;
      g.gain.setValueAtTime(.0001,now+t); g.gain.exponentialRampToValueAtTime(.18,now+t+.02); g.gain.exponentialRampToValueAtTime(.0001,now+t+d);
      o.connect(g); g.connect(actx.destination); o.start(now+t); o.stop(now+t+d+.05);
    });
  }catch(e){}
}
const SFX={ok:[[660,0,.14],[880,.11,.2]], no:[[330,0,.18],[262,.14,.25]], gift:[[523,0,.14],[659,.12,.14],[784,.24,.14],[1046,.36,.35]], eat:[[440,0,.08],[520,.1,.08],[620,.2,.12]]};
/** מחליף בין צלילים להשתקה, שומר ומעדכן את סמל הכפתור. */
function toggleMute(){ save.mute=!save.mute; persist(); const b=document.getElementById("muteb"); if(b) b.textContent=save.mute?"🔕":"🔔"; }
let combo=0;
let badRun=0;
/** מטפל בתשובה שגויה: מאפס רצף, משמיע צליל, ואחרי כמה טעויות ברצף מציע רגע נשימה. */
function bad(){
  combo=0; tone(SFX.no); badRun++;
  // אחרי כמה טעויות ברצף: הזמנה עדינה לנשום (לכל היותר פעם ב-10 דקות)
  if(badRun>=4 && Date.now()-(save.lastBreath||0) > 6e5){ badRun=0; save.lastBreath=Date.now(); persist(); setTimeout(showBreath,700); }
}
/** חלון "רגע של נשימה" עם עיגול שגדל ומתכווץ. */
function showBreath(){
  const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card"><h2>🌬️ רגע של נשימה</h2>
    <p>מילים דומות באמת מבלבלות, גם אנשים שדוברים אנגלית כל החיים.<br>כאן אין טעויות, יש <b>ניסיונות</b>. כל ניסיון מלמד את העין ואת הפה.</p>
    <div class="breath"></div><p class="hint">כשהעיגול גדל: שאיפה. כשהוא קטן: נשיפה. שלוש פעמים, בנחת.</p>
    <div class="row"><button class="btn alt" data-act="${act((el)=>{el.closest('.pop').remove()})}">ממשיכות בנחת 💚</button></div></div>`;
  document.body.appendChild(d);
}
const PRAISE=["נכון! 🌟","יש! 🎉","איזו עין חדה! 👀","מעולה! 💪","וואו! ✨","בדיוק! 🌟","כל הכבוד! 🦉","אלופה! 🏅","יפה מאוד! 🌈"];
const praise=()=>PRAISE[Math.floor(Math.random()*PRAISE.length)];
/** מציג הודעה קצרה וקופצת (למשל +1 ⭐) שנעלמת מעצמה. */
function toast(html){ const p=document.createElement("div"); p.className="plus"; p.style.top="110px"; p.innerHTML=html; document.body.appendChild(p); setTimeout(()=>p.remove(),1400); }
const STREAK_GIFTS={3:{e:"🌼",name:"פרח של 3 ימים",say:"3 ימים ברצף! הבאתי לך פרח."},7:{e:"🏅",name:"מדליית שבוע",say:"שבוע שלם ברצף! זו התמדה אמיתית."},14:{e:"🌈",name:"קשת של שבועיים",say:"שבועיים ברצף! הקריאה הופכת להרגל."},30:{e:"🏆",name:"גביע חודש",say:"חודש שלם! אני כל כך גאה בך."}};
/** צ'ופר יומי: 3 כוכבים והודעת חגיגה, עם מתנה מיוחדת ברצף ימים מסוים. */
function dailyTreat(){
  save.total=(save.total||0)+3; save.wallet=(save.wallet||0)+3; persist();
  const s=streak(), sg=STREAK_GIFTS[s];
  setTimeout(()=>celebrate(sg ? {...sg, extra:`🔥 ${s} ימים ברצף · +3 ⭐ צ'ופר יומי`}
    : {e:"🎁",name:"צ'ופר יומי",say:`טוב לראות אותך היום! +3 ⭐${s>1?` · 🔥 ${s} ימים ברצף`:""}`}),900);
}
/** כמה ימים ברצף נכנסה למשחק, עד היום. */
function streak(){
  const d=new Set(save.days||[]); let n=0; const x=new Date();
  while(d.has(x.toISOString().slice(0,10))){ n++; x.setDate(x.getDate()-1); }
  return n;
}
/** מוסיף n כוכבים (לסך הכול ולארנק), משמיע צליל, נותן בונוס על רצף תשובות, חוגג מתנה שהושגה ונותן צ'ופר יומי ביום חדש. quiet: בלי צליל ובלי +n. */
function earn(n, quiet){
  badRun=0;
  const before=save.total||0; save.total=before+n; save.wallet=(save.wallet||0)+n;
  const newDay=touchStreak(); persist();
  if(!quiet){
    tone(SFX.ok); combo++;
    const p=document.createElement("div"); p.className="plus"; p.textContent=`+${n} ⭐`; document.body.appendChild(p); setTimeout(()=>p.remove(),1000);
    if([3,5,10,15,20].includes(combo)){ save.total++; save.wallet++; persist(); setTimeout(()=>toast(`🔥 ${combo} ברצף! +1 ⭐`),500); }
  }
  const g=GIFTS.find(g=>before<g.at && save.total>=g.at);
  if(g) setTimeout(()=>celebrate(g),700);
  if(newDay) dailyTreat();
}
/** מפזר קונפטי על המסך לכמה שניות. */
function confetti(){ const em=["🎉","⭐","🎈","✨","🍪"]; for(let i=0;i<24;i++){ const c=document.createElement("div"); c.className="confetti"; c.textContent=em[i%em.length]; c.style.left=Math.random()*100+"vw"; c.style.animationDelay=(Math.random()*.8)+"s"; document.body.appendChild(c); setTimeout(()=>c.remove(),3600);} }
/** חלון חגיגה למתנה g עם קונפטי וצליל. */
function celebrate(g){
  confetti(); tone(SFX.gift);
  const st=stageOf(save.total);
  const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card"><div style="font-size:${3*st.size}em">${st.e}</div><div style="font-size:3em">${g.e}</div>
    <h2>${g.title||`ינשופי קיבל ${g.name}!`}</h2><p>${g.say}</p>${g.extra?`<p><b>${g.extra}</b></p>`:""}${g.art?`<div style="font-size:3em;line-height:1.3">${g.art}</div>`:""}
    <div class="row">${g.song?`<button class="btn alt" data-act="${act((p0)=>{speak(p0,0.8)}, g.song.replace(/'/g,""))}">🎵 לשמוע</button>`:""}<button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">יופי! ממשיכים</button></div></div>`;
  document.body.appendChild(d);
  if(g.song) setTimeout(()=>speak(g.song,0.8),600);
}
/** פס המצב שבראש המפה: שלב ינשופי, כוכבים, ההתקדמות למתנה הבאה ורצף ימים. */
function hud(){
  const n=save.total||0, st=stageOf(n), g=nextGift(n), prevAt=(GIFTS.filter(x=>x.at<=n).pop()||{at:0}).at;
  const pct=g?Math.round(100*(n-prevAt)/(g.at-prevAt)):100, s=streak();
  const m=mood();
  return `<div class="hud" data-act="showWhereAmI()" title="איפה אני">
    <span class="pet" style="font-size:${2.4*st.size}em">${petHTML(st.e)}</span>
    <div class="gp"><b>${st.name}</b> ${m.e} ${m.txt} · ⭐ ${n} · 🌰 ${save.wallet||0} בלוטים ${s?`· 🔥 ${s} ${s===1?"יום":"ימים"} ברצף`:""}
      ${g?`<div class="progress"><div style="width:${pct}%"></div></div><span class="hint">עוד ${g.at-n} ⭐ עד המתנה הבאה: ${g.e} · לחיצה כאן: איפה אני</span>`:"<div class='hint'>אספת את כל המתנות! 👑</div>"}</div></div>`;
}
/** מצייר את הקן של ינשופי: מצב רוח, ארנק, האכלה ולבוש. */
function showNest(said){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const n=save.total||0, st=stageOf(n), m=mood(), w=save.wallet||0;
  $app.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:${4*st.size}em" class="${said?"bounce":""}">${petHTML(st.e)}</div>
    <h2>הקן של ינשופי · ${st.name}</h2>
    ${owlSay(said || `${m.e} אני ${m.txt}`)}
    <h3>🍽️ להאכיל את ינשופי · יש לך 🌰 ${w}</h3>
    <div class="gifts">${FOODS.map((f,i)=>`<button class="gift" style="cursor:pointer;${w<f.cost?"opacity:.45":""}" data-act="feed(${i})"><div class="e">${f.e}</div>${f.name}<br>🌰 ${f.cost}</button>`).join("")}</div>
    <p class="hint">🌰 בלוטים הם האוכל של ינשופי: על כל כוכב שמרוויחים מקבלים גם בלוט. ה-⭐ הכלליים לא יורדים, כך שהמתנות וההתקדמות לא נפגעות.<br>ארוחות עד היום: ${save.meals||0}</p>
    <p>⭐ ${n} כוכבים · 🔥 ${streak()} ימים ברצף · ${(save.days||[]).length} ימי קריאה בסך הכול</p>
    <p class="hint">כוכב על כל מילה או משפט שקראת נכון, על כל תשובה נכונה, ו-5 כוכבים על כל שלב שהשלמת. כל יום שקוראים בו מאריך את הרצף 🔥</p>
    <div class="gifts">${GIFTS.map(g=>`<div class="gift ${n>=g.at?"":"lock"}" ${n>=g.at?`data-act="${act(()=>celebrate(g))}" style="cursor:pointer"`:""}><div class="e">${n>=g.at?g.e:"🎁"}</div>${n>=g.at?g.name:`${g.at} ⭐`}</div>`).join("")}</div>
    <div class="row"><button class="btn alt" data-act="showWardrobe()">🚪 הארון של ינשופי</button><button class="btn alt" data-act="showAlbum()">📔 אלבום המדבקות</button><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div></div>`;
  window.scrollTo(0,0);
}

/* ============ להאכיל את ינשופי ============ */
const FOODS=[
  {e:"🐛",name:"תולעת",cost:3,say:"יאמי, תולעת טרייה!"},
  {e:"🍪",name:"עוגייה",cost:5,say:"עוגייה! זה הדבר הכי טעים בעולם."},
  {e:"🍓",name:"תות",cost:8,say:"תות אדום ומתוק, תודה!"},
  {e:"🎂",name:"עוגה",cost:15,say:"עוגה שלמה?! מסיבה!", party:true}
];
/** כמה שעות עברו מההאכלה האחרונה של ינשופי. */
function hoursSinceFed(){ return save.fed ? (Date.now()-save.fed)/36e5 : 99; }
/** מצב הרוח של ינשופי לפי כמה זמן עבר מההאכלה (שבע, קצת רעב, רעב). */
function mood(){
  const h=hoursSinceFed();
  if(h<24) return {e:"😊",txt:"שבע ושמח"};
  if(h<48) return {e:"😐",txt:"קצת רעב"};
  return {e:"🥺",txt:"רעב. אולי תאכילי אותי?"};
}
/** מאכיל את ינשופי באוכל i, אם יש מספיק בלוטים בארנק. */
function feed(i){
  const f=FOODS[i]; save.wallet=save.wallet||0;
  if(save.wallet<f.cost){ tone(SFX.no); toast(`חסרים ${f.cost-save.wallet} ⭐`); return; }
  save.wallet-=f.cost; save.fed=Date.now(); save.meals=(save.meals||0)+1; persist();
  tone(SFX.eat); if(f.party) confetti();
  showNest(`${f.e} ${f.say}`);
}

/* ============ חברים באים לבקר: שאלות על חוקי הקריאה ============ */
// שאלות על חוקי קריאה: q=שאלה, o=תשובות, a=התשובה הנכונה, x=הסבר, say=מילה להשמעה
const RULE_QS=[
 {q:"במילה <bdi>gap</bdi>, איך נשמעת ה-g?",o:["ג","ג׳"],a:0,say:"gap",x:"בדרך כלל g נשמעת <b>ג</b>, כמו ב-gap, big ו-dog."},
 {q:"במילה <bdi>gym</bdi>, איך נשמעת ה-g?",o:["ג","ג׳"],a:1,say:"gym",x:"לפני e, i או y, ה-g נשמעת לפעמים <b>ג׳</b>: gym, giant, page. יש יוצאות דופן כמו get ו-give, שבהן היא נשארת ג."},
 {q:"האות <bdi>p</bdi> באנגלית נשמעת תמיד כמו...",o:["פּ עם דגש","פ רפה"],a:0,say:"pen",x:"p היא <b>תמיד פּ דגושה</b>, כמו ב-pen ו-pig. באנגלית אין לה צליל רפה."},
 {q:"איך כותבים באנגלית את הצליל <b>פ רפה</b>, כמו ב\"פיל\"?",o:["f (ולפעמים ph)","p"],a:0,say:"fan",x:"פ רפה נכתבת <b>f</b> (fan, fun), ולפעמים <b>ph</b> (phone)."},
 {q:"במילה <bdi>phone</bdi>, ה-ph נשמעת כמו...",o:["פ רפה","פּ דגושה","פ ואחריה ה"],a:0,say:"phone",x:"<b>ph</b> שתי אותיות שעובדות יחד ונשמעות כמו <b>f</b>: phone, photo, elephant."},
 {q:"במילה <bdi>cat</bdi>, איך נשמעת ה-c?",o:["ק","ס"],a:0,say:"cat",x:"לפני a, o או u, ה-c נשמעת <b>ק</b>: cat, cop, cup."},
 {q:"במילה <bdi>city</bdi>, איך נשמעת ה-c?",o:["ק","ס"],a:1,say:"city",x:"לפני e, i או y, ה-c נשמעת <b>ס</b>: city, nice, cent. זה החוק של c רכה."},
 {q:"מה קורה כשמוסיפים e בסוף: <bdi>cap → cape</bdi>?",o:["התנועה 'אומרת את השם שלה' (אֵיי)","כלום לא משתנה"],a:0,say:"cape",x:"זו <b>ה-e הקסומה</b>: היא עצמה שקטה, אבל הופכת את התנועה שלפניה לארוכה. cap ← cape, pin ← pine."},
 {q:"ה-e בסוף המילה <bdi>cape</bdi>...",o:["שקטה, לא שומעים אותה","נשמעת אֶ"],a:0,say:"cape",x:"ה-e הקסומה <b>שקטה</b>. רק עושה קסם לתנועה שלפניה."},
 {q:"במילה <bdi>egg</bdi>, כמה פעמים שומעים g?",o:["פעם אחת","פעמיים"],a:0,say:"egg",x:"אות כפולה (gg, ll, ss) נשמעת <b>פעם אחת</b>."},
 {q:"במילה <bdi>back</bdi>, ה-ck נשמעת כמו...",o:["ק אחת","ק ועוד ק"],a:0,say:"back",x:"<b>ck</b> היא ק אחת. היא באה בסוף מילה אחרי תנועה קצרה: back, duck, sock."},
 {q:"במילה <bdi>ship</bdi>, ה-sh נשמעת כמו...",o:["ש","ס ואחריה ה"],a:0,say:"ship",x:"<b>sh</b> = ש. שתי אותיות, צליל אחד."},
 {q:"במילה <bdi>chip</bdi>, ה-ch נשמעת כמו...",o:["צ׳","כ"],a:0,say:"chip",x:"<b>ch</b> = צ׳, כמו ב\"צ׳יפס\"."},
 {q:"במילה <bdi>thin</bdi>, ה-th נשמעת כמו...",o:["ת׳: הלשון בין השיניים","ט רגילה"],a:0,say:"thin",x:"<b>th</b> אין בעברית: שמים את קצה הלשון בין השיניים ונושפים. (בערבית זה כמו ث!)"},
 {q:"ה-y בסוף מילה קצרה כמו <bdi>my</bdi> נשמעת...",o:["אַיי","אִי"],a:0,say:"my",x:"במילה קצרה, y בסוף נשמעת <b>אַיי</b>: my, by, fly, cry."},
 {q:"ה-y בסוף מילה ארוכה כמו <bdi>happy</bdi> נשמעת...",o:["אַיי","אִי"],a:1,say:"happy",x:"במילה של שתי הברות ומעלה, y בסוף נשמעת <b>אִי</b>: happy, baby, funny."},
 {q:"במילה עם תנועה אחת באמצע, כמו <bdi>map</bdi>, התנועה בדרך כלל...",o:["קצרה","ארוכה"],a:0,say:"map",x:"זה החוק הראשון שלמדנו: תנועה אחת בין עיצורים היא <b>קצרה</b>."},
 {q:"במילה <bdi>know</bdi>, ה-k...",o:["שקטה","נשמעת ק"],a:0,say:"know",x:"בצירוף <b>kn</b> בתחילת מילה, ה-k <b>שקטה</b>: know, knee, knife."},
 {q:"במילה <bdi>six</bdi>, ה-x נשמעת כמו...",o:["קס","ז"],a:0,say:"six",x:"<b>x</b> בסוף מילה = קס: six, box, fox."},
 {q:"במילה <bdi>wet</bdi>, ה-w נשמעת כמו...",o:["וו: שפתיים עגולות","ו: שיניים על השפה"],a:0,say:"wet",x:"<b>w</b> עושים בשפתיים עגולות, כמו \"וואו\". ה-<b>v</b> (van) היא ו עם שיניים על השפה התחתונה."},
 {q:"<bdi>Yesterday I read a book.</bdi> איך נשמעת כאן <bdi>read</bdi>?",o:["רֶד, כמו red","רִייד"],a:0,say:"Yesterday I read a book.",x:"read בעבר (קראתי) נשמעת <b>רֶד</b>, כמו red. בהווה, \"I read every day\", היא <b>רִייד</b>. אותו כתיב, שתי הגיות. ההקשר מגלה."},
 {q:"מה ההבדל בין <bdi>rid</bdi> (להיפטר) לבין <bdi>read</bdi> (לקרוא)?",o:["ב-rid ה-i קצרה, ב-read ה-ea ארוכה","אין הבדל"],a:0,say:"rid, read",x:"rid = רִד, קצר (כמו כסרה). read = רִייד, ארוך (כמו ياء). זה ההבדל בין <b>קצר לארוך</b>, שבערבית יש ובעברית אין."},
 {q:"במילה <bdi>said</bdi>, ה-ai נשמעת...",o:["אֶ, כמו ב-elephant","אֵיי"],a:0,say:"said",x:"said היא <b>יוצאת דופן</b>: נשמעת \"סֶד\". את המילים האלה זוכרים בעל פה."}
];
// בסיום שלב: כל 3 שלבים מדליה
function levelCompleted(id){
  save.done=save.done||[];
  if(save.done.includes(id)) return;
  save.done.push(id); persist(); if(typeof dailyMark==="function") dailyMark("unit");
  const n=save.done.length;
  if(n%3===0) setTimeout(()=>celebrate({e:"🏅",name:"מדליה",title:`מדליה על ${n} שלבים!`,say:"ינשופי תולה אותה בגאווה בקן. ואם בא לך, טולי מחכה בפינה שלה עם שאלות על החוקים 🐛"}),1200);
}

/* ============ בנק המילים שלי ============ */
const SENT_HE = {jab:"דקירה, מכה קצרה",fat:"שמן",mat:"שטיחון",dad:"אבא",ran:"רץ",van:"טנדר",get:"להביא",gets:"מביא",pad:"פנקס",mad:"כועס",
 can:"יכול",fix:"לתקן",mud:"בוץ",digs:"חופר",sits:"יושב",has:"יש לו",and:"ו-",on:"על",in:"בתוך",the:"ה- (הידיעה)",to:"אל",
 is:"הוא / היא / זה",it:"זה",a:"אחד / איזשהו",not:"לא",kids:"ילדים",pens:"עטים",men:"גברים",cat:"חתול",
 pup:"גור",pun:"משחק מילים",buck:"צבי זכר",rack:"מדף",shot:"זריקה",pop:"פיצוץ קטן, פופ",flap:"לנפנף",flip:"להפוך",slip:"להחליק",slap:"סטירה",
 next:"הבא",sell:"למכור",sill:"אדן חלון",fizz:"תסיסה",fuzz:"פלומה",cane:"מקל הליכה",fine:"בסדר",fin:"סנפיר",fit:"להתאים",hits:"מכות",check:"לבדוק",
 cuts:"חותך",docks:"רציפים",hats:"כובעים",pill:"כדור, גלולה",spun:"הסתובב",cab:"מונית",lap:"ברכיים",mute:"מושתק",rule:"חוק",pond:"בריכה",
 camp:"מחנה",snacks:"חטיפים",pals:"חברים",tune:"מנגינה",late:"מאחר",smiles:"מחייך",rides:"רוכב",hugs:"מחבק",naps:"נמנם",runs:"רץ"};
// כל המילים מהשלבים שהיא כבר התחילה או סיימה (למשחקים: רק מה שכבר נלמד)
;
/* ---- js/09-station-games.js ---- */
/* 09-station-games.js: משחקים בתוך תחנה, מבחן וכללים לכל המשחקים.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- משחקים בתוך תחנה: SCOPE_W = מספר העולם של התחנה שממנה התחילו את המשחק (null = גן המשחקים הרגיל).
        כשהוא מוגדר, כל המשחקים לוקחים מילים רק מהשלבים של אותה תחנה ולא מכל מה שנלמד עד עכשיו. ---- */
let SCOPE_W=null;
/* בחירה של כמה תחנות יחד בגן המשחקים (מערך של מספרי עולמות, למשל [0,1,4]). null = אין. נקבע מ-js/18g-scope-picker.js.
   כשהוא מוגדר, כל המשחקים לוקחים מילים רק מהשלבים של התחנות האלה, גם אם עוד לא עשתה אותן. */
let SCOPE_SET=null;
/** האם המשחקים לוקחים מילים רק מתחנה אחת או מכמה תחנות שנבחרו (ולא מכל מה שלמדה). */
function scoped(){ return SCOPE_W!==null || !!SCOPE_SET; }
/** מספר העולם הגבוה ביותר בבחירה (לקביעת רמת קושי), או null כשאין בחירה. */
function scopeTop(){ return SCOPE_W!==null ? SCOPE_W : (SCOPE_SET ? Math.max(...SCOPE_SET) : null); }
/** כל השלבים שהתחילה או סיימה (ושלושת הראשונים), בלי קשר לתחנה. */
function learnedLevelsAll(){
  const done=new Set(save.done||[]), pos=save.pos||{}, st=save.stars||{};
  return LEVELS.filter(L=>L.ready && (done.has(L.id)||pos[L.id]||st[L.id]||["a","e","i"].includes(L.id)));
}
/** השלבים שהמשחקים לוקחים מהם מילים: בתוך תחנה רק של התחנה, אחרת כל מה שלמדה. */
function learnedLevels(){
  if(SCOPE_W!==null) return LEVELS.filter(L=>L.ready && L.world===SCOPE_W);
  if(SCOPE_SET) return LEVELS.filter(L=>L.ready && SCOPE_SET.includes(L.world));
  return learnedLevelsAll();
}
// קבוצות של מילים דומות לבלונים, בתחנה: מתוך שאלות ההקשבה של השלבים (מילה מהתחנה ושתי מילים שדומות לה בכתיב)
function scopeGroups(){
  const gs=[], seen=new Set();
  learnedLevels().forEach(L=>(L.listen||[]).forEach(q=>{ const g=q[1].slice(), k=g.join("-"); if(g.length>=2 && !seen.has(k)){ seen.add(k); g.target=q[0]; gs.push(g); } }));
  return gs;
}
// פירמידת משפט בתחנה: רק משפטים שכל מילה בהם כבר ניתנת לקריאה בתחנה הזאת או בתחנות שלפניה
function pyramidPool(){
  if(SCOPE_W===null && !SCOPE_SET) return PYRAMIDS;
  const worlds = SCOPE_W===null ? SCOPE_SET : null;   // כמה תחנות שנבחרו, או null: תחנה אחת וכל מה שלפניה
  const ok=new Set(SIGHT);
  LEVELS.filter(L=>L.ready && (worlds ? worlds.includes(L.world) : L.world<=SCOPE_W)).forEach(L=>{
    (L.words||[]).forEach(w=>ok.add(w[0].toLowerCase())); (L.ladder||[]).forEach(w=>ok.add(w)); (L.listen||[]).forEach(q=>q[1].forEach(w=>ok.add(w)));
    (L.reads||[]).concat(L.para||[]).forEach(r=>r[0].toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).forEach(w=>{ if(w) ok.add(w.replace(/'s$/,"")); }));
  });
  const base=PYRAMIDS.filter(p=>p.l[p.l.length-1].toLowerCase().replace(/[^a-z' ]/g," ").split(/\s+/).filter(Boolean).every(w=>ok.has(w.replace(/'s$/,""))||isCVC(w)));
  return base.concat(worlds ? worlds.flatMap(w=>stationPyramids(w)) : stationPyramids(SCOPE_W));
}
// פירמידות נוספות מתוך הטקסטים של התחנה עצמה (16.11.2026): כל משפט של 3 עד 6 חלקים נבנה חלק אחרי חלק.
// הטקסטים של כל תחנה נבדקו שהם בנויים רק מצלילים שכבר נלמדו, ולכן גם הפירמידות מתאימות לרמה.
function stationPyramids(w){
  const out=[], seen=new Set();
  (window.TEXTS||[]).filter(t=>t.w===w).forEach(t=>(t.s||[]).forEach(s=>{
    const parts=s[0].split("/").map(x=>x.trim()).filter(Boolean);
    if(parts.length<3 || parts.length>6 || /:$/.test(parts[0]) || seen.has(s[0])) return;
    seen.add(s[0]);
    const l=parts.map((_,i)=>parts.slice(0,i+1).join(" ").replace(/[,;:]$/,""));
    out.push({l, cue:s[0], he:s[1]});
  }));
  return out;
}
const chantFits = c => {
  if(SCOPE_W!==null) return c.w===SCOPE_W || (SCOPE_W===0.5 && c.w===4);
  if(SCOPE_SET) return SCOPE_SET.includes(c.w) || (SCOPE_SET.includes(0.5) && c.w===4);
  return true;
};
// האם המשחק מתאים לתחנה הזאת? w הוא מספר עולם, או מערך של כמה עולמות. (אם אין מספיק מילים או תמונות, המשחק לא מוצג בה, וממשיך להיות בגן המשחקים)
function gameFits(id, w){
  const keep=SCOPE_W, keepSet=SCOPE_SET, multi=Array.isArray(w);
  SCOPE_W = multi ? null : w; SCOPE_SET = multi ? w : null;
  const hasShortVowels = multi ? w.includes(0) : w===0, notFirst = multi || w>0;
  try{
    switch(id){
      case "missing": case "baskets": return hasShortVowels;  // משחקי תנועות קצרות: רק כשהעולם של התנועות הקצרות נבחר
      case "grammar": return false;                           // דקדוק כללי: לא קשור למילים של תחנה
      case "memory": return picWords().length>=6;
      case "build": return picWords().length>=5;
      case "balloons": return notFirst ? scopeGroups().length>=4 : true;
      case "snakes": return learnedWords().size>=12;
      case "pyramid": return pyramidPool().length>=1;
      case "chain": return chainPairs().pairs.length>=6;
      case "sbox": return sboxPool().length>=6;
      case "sort": return learnedLevels().filter(L=>L.words&&L.words.length>=4&&!/^r\d|heart/.test(L.id)).length>=2;
      case "chants": return (window.CHANTS||[]).some(chantFits);
      default: return true;
    }
  } finally { SCOPE_W=keep; SCOPE_SET=keepSet; }
}
/** קבוצת המילים שהכירה, בתוך תחנה או בכל המשחק. */
function learnedWords(){
  const s=new Set();
  // בתוך תחנה: המילים של היחידות בתחנה, וגם מילות ההקשבה והסולם שלהן (מאז 16.11.2026 כולן עונות לחוק של היחידה).
  // יחידות "מילים שזוכרים בעל פה" לא נכנסות, כי בשאלות שלהן יש בכוונה מילים להשוואה מתחנות אחרות.
  learnedLevels().forEach(L=>{ L.words.forEach(w=>s.add(w[0])); if(SCOPE_W===null || !/^heart/.test(L.id)){ (L.ladder||[]).forEach(w=>s.add(w)); (L.listen||[]).forEach(q=>q[1].forEach(w=>s.add(w))); } });
  return s;
}
const isCVC = w => /^[^aeiou][aeiou][^aeiouy]$/.test(w);
/** בודק שכל מילה בקבוצה g פשוטה (עיצור-תנועה-עיצור) או כבר נלמדה. */
function okGroup(g){ const s=learnedWords(); return g.every(w=>isCVC(w)||s.has(w)); }
/** מחזיר פירוש בעברית למילה w מהבנק, מהטקסט הפתוח או מרשימות המילים של המשחק. */
/** פירוש מילה: קודם המילה כמו שהיא, ואם אין, צורה של מילה מוכרת (רבים, עבר, ing...) דרך formHe (18v-word-forms.js). */
function heOf(w){ return heOfExact(w) || (window.formHe ? formHe(w) : ""); }
/** פירוש של המילה בדיוק כמו שהיא כתובה, בלי ניחוש צורות. */
function heOfExact(w){
  if(save.bankHe && save.bankHe[w]) return save.bankHe[w];
  if(window.BR && BR.t && BR.t.gl && BR.t.gl[w]) return BR.t.gl[w];
  for(const L of Object.values(window.VOCAB||{})){ const f=L.find(v=>v[0]===w); if(f) return f[1]; }
  for(const L of LEVELS){ if(L.words){ const f=L.words.find(x=>x[0]===w); if(f) return f[1]; } }
  return TWIN_HE[w] || SENT_HE[w] || "";
}
function allKnown(){ // כל המילים שהמשחק מכיר: לחיפוש לפי עברית ולמסיחים במבחן
  const m={}; LEVELS.forEach(L=>L.words&&L.words.forEach(([w,h])=>m[w]=h));
  Object.assign(m,TWIN_HE); Object.keys(SENT_HE).forEach(k=>{ if(!m[k]&&k.length>2) m[k]=SENT_HE[k]; });
  return m;
}
const bank = ()=> (save.bank = save.bank||[]);
const inBank = w => bank().some(b=>b.w===w);
/** מוסיף מילה לבנק המילים האישי (עם פירוש), ומחזיר מילה שסומנה "למדתי" לתרגול. */
function addToBank(w, he){
  w=strip(w); if(!w) return;
  save.bankDone=(save.bankDone||[]).filter(b=>b.w!==w); // מילה שסומנה "למדתי" ונכנסת שוב: חוזרת לתרגול
  if(!inBank(w)) bank().push({w, he: he||heOf(w), lvl:0});
  persist(); refreshBankBtns(w);
}
// לחיצה שנייה על "✓ בבנק" מוציאה את המילה (למשל אם נכנסה בטעות)
function removeFromBank(w){
  const i=bank().findIndex(b=>b.w===w); if(i>=0) bank().splice(i,1);
  persist(); refreshBankBtns(w); toast(`<bdi>${w}</bdi> יצאה מהבנק`);
}
/** מצייר מחדש את כפתורי הבנק של המילה w בכל מקום שמופיעים. */
function refreshBankBtns(w){
  document.querySelectorAll(`[data-bank="${w}"]`).forEach(b=>{ const t=document.createElement("div"); t.innerHTML=bankBtn(w); b.replaceWith(t.firstChild); });
}
// "למדתי": המילה יוצאת מהחזרות ונשמרת ברשימת המילים שלמדתי. אפשר להחזיר אותה
function graduate(i){
  const b=bank().splice(i,1)[0]; if(!b) return;
  save.bankDone=save.bankDone||[]; save.bankDone.push({w:b.w,he:b.he,day:new Date().toISOString().slice(0,10)});
  persist(); earn(1); toast(`🎓 כל הכבוד! <bdi>${b.w}</bdi> עברה למילים שלמדתי`); showBank();
}
/** מחזיר מילה מרשימת "למדתי" אל הבנק לתרגול. */
function ungraduate(i){
  const b=(save.bankDone||[]).splice(i,1)[0]; if(!b) return;
  if(!inBank(b.w)) bank().push({w:b.w,he:b.he,lvl:1});
  persist(); showBank();
}
// מילים שנועה ביקשה בצ'אט להכניס לבנק. נכנסות פעם אחת, ואם תמחק אותן הן לא יחזרו
const PRESET_BANK = [
  {w:"jab", he:"דקירה, מכה קצרה"},
  {w:"ham", he:"בשר חזיר"}
];
/** מוסיף לבנק את המילים המוכנות מראש, פעם אחת לכל מילה. */
function applyPresets(){
  save.presetsDone = save.presetsDone || [];
  PRESET_BANK.forEach(p=>{
    if(save.presetsDone.includes(p.w)) return;
    if(!inBank(p.w)) bank().push({w:p.w, he:p.he, lvl:0});
    else { const b=bank().find(b=>b.w===p.w); if(!b.he) b.he=p.he; }
    save.bankHe=save.bankHe||{}; save.bankHe[p.w]=p.he;
    save.presetsDone.push(p.w);
  });
  persist();
}
/** כפתור הוספה לבנק המילים, או "בבנק" (עם הוצאה) אם המילה כבר שם. */
function bankBtn(w){ return inBank(w) ? `<button class="tiny" data-bank="${w}" data-act="removeFromBank('${w}')" title="לחיצה מוציאה את המילה מהבנק">✓ בבנק · ✖ להוציא</button>` : `<button class="tiny" data-bank="${w}" data-act="addToBank('${w}')">➕ לבנק המילים</button>`; }
// לחיצה על מילה במשפט: משמיעה, מראה פירוש ומציעה להוסיף לבנק
function wordTip(w){
  speak(w,0.7);
  const he=heOf(w);
  setMsg(`<bdi>${w}</bdi>${he?" = "+he:""} &nbsp; ${bankBtn(w)}`,"");
}
/** כרטיס בנק המילים במפה: כמה מילים יש וכמה כבר יושבות טוב. */
function bankCard(){
  const n=bank().length, learned=bank().filter(b=>b.lvl>=3).length;
  return `<div class="card">${owlSay(`<b>📒 בנק המילים שלי</b>: ${n} מילים${n?`, ${learned} מהן כבר יושבות טוב`:""}.<br>כל מילה שלא הכרת, לחצי עליה "➕ לבנק". כאן מתרגלים אותן לאט לאט עד שהן נדבקות.`)}
    <div class="row"><button class="btn" data-act="showBank()">📒 לבנק המילים</button>${n?`<button class="btn alt" data-act="startQuiz()">✏️ מבחן קצר</button>`:""}</div></div>`;
}
/** מציג את בנק המילים האישי: רשימה עם הקשבה, הוצאה והוספה ידנית. */
function showBank(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const rows = bank().map((b,i)=>`<div class="twinrow" style="border-bottom:1px solid var(--line);padding-bottom:8px">
      <button class="anc" data-act="speak('${b.w}',0.6)">🔊 <bdi>${b.w}</bdi></button>
      ${b.he?`<span>${A11y.escapeHtml(b.he)}</span>`:`<input class="inp" placeholder="מה זה בעברית?" aria-label="התרגום לעברית" data-change="${act((p0, el)=>{bank()[p0].he=el.value;persist()}, i)}">`}
      <span title="כמה היא כבר יושבת" style="color:#8a6400">${"●".repeat(b.lvl)}${"○".repeat(3-b.lvl)}</span>
      <button class="tiny" style="${b.lvl>=3?"background:#2e9e5a;color:#fff;border-color:#2e9e5a;font-weight:bold":""}" data-act="graduate(${i})" title="המילה יוצאת מהחזרות">🎓 למדתי</button>
      <button class="tiny" data-act="${act((p0)=>{bank().splice(p0,1);persist();showBank()}, i)}" title="להוציא מהבנק, למשל אם נכנסה בטעות">✖ להוציא</button></div>`);
  const done=save.bankDone||[], ripe=bank().filter(b=>b.lvl>=3).length;
  const doneList = done.length ? `<details style="margin-top:18px"><summary style="cursor:pointer;font-size:1.1em;font-weight:bold">🎓 מילים שכבר למדתי: ${done.length}</summary>
      <p class="hint" style="text-align:right">הן לא מופיעות יותר בחזרות. אם מילה נשכחה, אפשר להחזיר אותה לתרגול.</p>
      ${done.map((b,i)=>`<div class="twinrow"><button class="anc" data-act="speak('${b.w}',0.6)">🔊 <bdi>${b.w}</bdi></button><span>${A11y.escapeHtml(b.he||"")}</span>
        <button class="tiny" data-act="ungraduate(${i})">↩ להחזיר לתרגול</button></div>`).join("")}</details>` : "";
  $app.innerHTML = `<div class="card">${owlSay("<b>📒 בנק המילים שלי.</b> העיגולים מראים כמה המילה כבר יושבת: ○○○ חדשה, ●●● יושבת טוב.")}
    <details class="moreList"><summary>➕ עוד על "למדתי"</summary><p>מילה שיושבת טוב אפשר לסמן <b>🎓 למדתי</b>, והיא תצא מהחזרות. כך הבנק נשאר קל, ויש מקום למילים חדשות.</p></details>
    ${ripe?`<div class="arbox" style="font-size:1.05em">🌟 ${ripe} מילים כבר יושבות טוב (●●●). הכפתור <b>🎓 למדתי</b> ${ripe===1?"שלה":"שלהן"} צבוע בירוק.</div>`:""}
    ${foldList(rows,10,"מילים")||'<p class="hint">הבנק עוד ריק. במשחק, לחצי "➕ לבנק" ליד מילה שלא הכרת, או הוסיפי כאן למטה.</p>'}
    ${doneList}
    <h3 style="margin-top:22px">הוספת מילה בעצמי</h3>
    <p class="hint" style="text-align:right">אפשר לכתוב רק בעברית (למשל "ברז"), ואם אני מכיר את המילה אמצא אותה באנגלית. אפשר גם רק באנגלית, או את שתיהן.</p>
    <div class="row" style="justify-content:flex-start;align-items:center">
      <input id="bkHe" class="inp" placeholder="ברז" aria-label="המילה בעברית"><input id="bkEn" class="inp en" placeholder="tap" aria-label="המילה באנגלית">
      <button class="btn alt" data-act="manualAdd()">➕ הוספה</button></div>
    <div class="msg soft" id="msg"></div>
    <div class="row">${bank().length?`<button class="btn alt" data-act="startQuiz()">✏️ מבחן קצר</button>`:""}<button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div></div>`;
  window.scrollTo(0,0);
}
/** מוסיף לבנק מילה שהוקלדה בטופס. אם הוקלד רק הפירוש בעברית, מחפש את המילה האנגלית שלו. */
function manualAdd(){
  const he=document.getElementById("bkHe").value.trim(); let en=strip(document.getElementById("bkEn").value);
  const known=allKnown();
  if(!en && he){ en = Object.keys(known).find(k=>known[k].split(/[\s,/]+/).includes(he) || known[k]===he) || ""; }
  if(!en){ setMsg(he?`לא מצאתי את "${A11y.escapeHtml(he)}" באנגלית. כתבי גם את המילה באנגלית (אפשר לשאול את תמר).`:"כתבי מילה.","soft"); return; }
  addToBank(en, he || known[en] || "");
  if(he){ save.bankHe=save.bankHe||{}; save.bankHe[en]=he; persist(); }
  showBank();
}
;
/* ---- js/09b-station-quiz.js ---- */
/* 09b-station-quiz.js: מבחן תחנה, כלל המשחקים ('קודם מה שעוד לא היה') ושאר המשחקים בתוך תחנה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* --- מבחן: מילים חדשות וחלשות מופיעות יותר; נכון = עולה רמה, טעות = חוזרת להתחלה --- */
let Q=null;
/** מתחיל מבחן מבנק המילים: עד 10 מילים, כשמילים חלשות מופיעות יותר. */
function startQuiz(){
  const b=bank(); if(!b.length){ showBank(); return; }
  const weighted=[]; b.forEach(x=>{ for(let k=0;k<4-Math.min(3,x.lvl);k++) weighted.push(x); });
  const pick=[]; shuffle(weighted).forEach(x=>{ if(!pick.includes(x) && pick.length<10) pick.push(x); });
  const types=["en2he","ear","he2en"];
  Q={items:pick.map((x,i)=>({x,t:types[i%3]})),i:0,good:0,retry:new Set()};
  drawQuiz();
}
/** בוחר תשובות שגויות למילה x במבחן, מהבנק ומשאר המילים המוכרות. */
function distractors(x,field){
  const known=allKnown(), pool=bank().filter(b=>b.w!==x.w&&b.he).map(b=>({w:b.w,he:b.he}))
    .concat(Object.keys(known).filter(k=>k!==x.w).map(k=>({w:k,he:known[k]})));
  const seen=new Set([field==="he"?x.he:x.w]); const out=[];
  shuffle(pool).forEach(p=>{ const v=p[field]; if(v && !seen.has(v) && out.length<2){ seen.add(v); out.push(v); } });
  return out;
}
/** מצייר את השאלה הנוכחית במבחן הבנק, ובסופו את הסיכום. */
function drawQuiz(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const p=Math.round(100*Q.i/Q.items.length);
  let h=`<div class="progress"><div style="width:${p}%"></div></div><div class="hint">מבחן מבנק המילים</div>`;
  if(Q.i>=Q.items.length){
    h+=`<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉📒</div><h2>${Q.good} מתוך ${Q.items.length}</h2>
      <p>מילים שהיו קשות חזרו להתחלה, ויופיעו יותר במבחן הבא. כך הן נדבקות לאט לאט.</p>
      <div class="row"><button class="btn alt" data-act="startQuiz()">✏️ עוד מבחן</button><button class="btn ghost" data-act="showBank()">📒 לבנק</button><button class="btn" data-act="goMap()">🗺️ למפה</button></div></div>`;
    $app.innerHTML=h; return;
  }
  const {x,t}=Q.items[Q.i]; Q.tried=false;
  if(!x.he && t!=="ear") Q.items[Q.i].t="ear";
  const tt=Q.items[Q.i].t;
  if(tt==="en2he"){
    const opts=shuffle([x.he,...distractors(x,"he")]);
    h+=`<div class="card">${owlSay("קראי את המילה. <b>מה היא אומרת?</b>")}${chunksHTML(x.w,"",false)}
      <div class="row"><button class="btn alt" data-act="speak('${x.w}',0.6)">🔊</button></div>
      <div class="row">${opts.map(o=>`<button class="opt" data-act="${act((el)=>{quizPick(el,o,x.he)})}">${o}</button>`).join("")}</div>`;
  } else if(tt==="he2en"){
    const opts=shuffle([x.w,...distractors(x,"w")]);
    h+=`<div class="card">${owlSay(`איך אומרים באנגלית: <b>${x.he}</b>?`)}
      <div class="row">${opts.map(o=>`<button class="opt en" data-act="quizPick(this,'${o}','${x.w}')">${o}</button>`).join("")}</div>`;
  } else {
    const opts=shuffle([x.w,...distractors(x,"w")]);
    h+=`<div class="card">${owlSay("👂 הקשיבי. <b>איזו מילה שמעת?</b>")}
      <div class="row"><button class="btn alt" data-act="speak('${x.w}',0.6)">🔊 שוב</button></div>
      <div class="row">${opts.map(o=>`<button class="opt en" data-act="quizPick(this,'${o}','${x.w}')">${o}</button>`).join("")}</div>`;
    setTimeout(()=>speak(x.w,0.6),350);
  }
  h+=`<div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** תשובה במבחן הבנק: אם o נכונה מעלה את רמת המילה ונותן פרס. */
function quizPick(b,o,ans){
  const it=Q.items[Q.i], x=it.x;
  if(o===ans){
    b.classList.add("right");
    if(!Q.tried){ Q.good++; x.lvl=Math.min(3,x.lvl+1); earn(1); srsRecord(x.w,true); }
    persist();
    setMsg(`נכון! 🌟 <bdi>${x.w}</bdi> = ${x.he||""}`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{Q.i++;drawQuiz()})}">הבא ←</button>`;
  } else {
    b.classList.add("wrong"); bad();
    if(!Q.tried){ x.lvl=0; srsRecord(x.w,false); confRecord(ans,o); persist(); if(!Q.retry.has(x.w)){ Q.retry.add(x.w); Q.items.push({x,t:it.t}); } }
    Q.tried=true;
    setMsg("לא בדיוק. נסי שוב. המילה הזאת תחזור בסוף המבחן.","soft");
  }
}

/* =====================================================================
   🎪 גן המשחקים: האחיות של ינשופי, וכל אחת מתמחה במשהו אחר
   ===================================================================== */
const SISTERS = {
  tzlila:{name:"צלילה",   acc:"🎀", bg:"#ffe3ee", what:"אחות הצלילים"},
  otiya: {name:"אותיה",   acc:"👓", bg:"#e1efff", what:"אחות האותיות"},
  zrima: {name:"זרימה",   acc:"🌿", bg:"#e3f6e9", what:"אחות הקריאה הזורמת"},
  dikduka:{name:"דקדוקה", acc:"🎓", bg:"#efe6ff", what:"אחות הדקדוק"},
  zichrona:{name:"זיכרונה",acc:"⭐", bg:"#fff6cc", what:"אחות הזיכרון"},
  yanshufi:{name:"ינשופי", acc:"🎲", bg:"#ffeedd", what:"ינשופי בעצמו"}
};
/* ---- כלל גורף לכל המשחקים: קודם מה שעוד לא היה. רק אחרי שעוברים על כל המאגר מתחילים מחדש,
        וגם אז מה שהיה בסיבוב האחרון לא חוזר מיד. נשמר בין פתיחות של המשחק ---- */
function freshPick(key, pool, n, idf){
  idf = idf || (x=>typeof x==="string"?x:JSON.stringify(x));
  if(typeof scoped==="function" && scoped()) key=key+"@"+(SCOPE_W!==null?SCOPE_W:SCOPE_SET.join("-")); // לכל תחנה זיכרון נפרד של מה שכבר הוצג
  save.seen=save.seen||{}; const seen=save.seen[key]||[];
  const fresh=pool.filter(x=>!seen.includes(idf(x)));
  if(fresh.length>=n){
    const pick=shuffle(fresh).slice(0,n);
    save.seen[key]=seen.concat(pick.map(idf)); persist(); return pick;
  }
  // המאגר נגמר: מה שנשאר חדש, ואחריו ישנים שלא היו בסיבוב האחרון
  const last=new Set(seen.slice(-n));
  const older=shuffle(pool.filter(x=>seen.includes(idf(x)) && !last.has(idf(x))));
  const recent=shuffle(pool.filter(x=>last.has(idf(x))));
  const pick=shuffle(fresh).concat(older,recent).slice(0,n);
  save.seen[key]=pick.map(idf); persist();   // מחזור חדש מתחיל
  return shuffle(pick);
}
/** תג של אחת מאחיותיו של ינשופי (צבע, פרצוף וסמל) לפי המפתח k. */
function sis(k, size){ const s=SISTERS[k]; return `<span class="sis" style="background:${s.bg};${size?`font-size:${size}em`:""}">${s.face||"🦉"}<span style="font-size:.5em;margin-right:-.3em;align-self:flex-start">${s.acc}</span></span>`; }
/** בועת דיבור של אחת האחיות k עם הטקסט html. */
function sisSay(k, html){ const s=SISTERS[k]; return `<div class="say">${sis(k)}<div class="bubble" style="background:${s.bg};border-color:rgba(0,0,0,.08)"><b>${s.name}:</b> ${html}</div></div>`; }
const GAMES = [
  {id:"snakes",  e:"🐍🎲", name:"נחשים וסולמות", sis:"yanshufi", run:"startSL()",      d:"מירוץ נגד ינשופי. קוראים מילה, זורקים קובייה, מטפסים בסולמות."},
  {id:"balloons",e:"🎈",   name:"בלונים",         sis:"tzlila",   run:"startBalloons()", d:"שומעים מילה ומפוצצים את הבלון הנכון."},
  {id:"missing", e:"🕵️",   name:"האות החסרה",     sis:"otiya",    run:"startMissing()",  d:"איזו תנועה חסרה במילה? בדיוק בשביל hat ו-hot."},
  {id:"baskets", e:"🧺",   name:"סלסלות הצלילים", sis:"tzlila",   run:"startBaskets()",  d:"מקשיבים למילה ומכניסים לסלסלה של הצליל."},
  {id:"build",   e:"🧩",   name:"בונים מילה",     sis:"otiya",    run:"startBuild()",    d:"שומעים, רואים תמונה, ובונים את המילה מאותיות."},
  {id:"memory",  e:"🃏",   name:"זיכרון תמונות",  sis:"zichrona", run:"startMemory()",   d:"הופכים קלפים ומחברים מילה לתמונה שלה."},
  {id:"pyramid", e:"🔺",   name:"פירמידת משפט",   sis:"zrima",    run:"startPyramid()",  d:"המשפט גדל מילה אחרי מילה, וקוראים אותו שוב ושוב."},
  {id:"grammar", e:"✏️",   name:"משפטים חכמים",   sis:"dikduka",  run:"startGrammar()",  d:"a או an? is או are? בוחרים את המילה שמשלימה."}
];
/** כרטיס הכניסה לגן המשחקים במפה. */
function gamesCard(){
  return `<div class="card" style="background:linear-gradient(135deg,#fff4e2,#ffe9f1,#e6f3ff)">
    <div class="say"><div class="owl">🎪</div><div class="bubble"><b>גן המשחקים של ינשופי והאחיות</b> 🎈 משחקים קצרים ונעימים עם המילים שכבר למדת. בכל משחק מרוויחים ⭐ ומדבקה לאלבום.</div></div>
    <div class="row"><button class="btn" data-act="showGames()">🎪 לגן המשחקים</button>${wheelReady()?`<button class="btn alt" data-act="showWheel()">🎡 גלגל המזל של היום!</button>`:""}</div></div>`;
}
/** מציג את גן המשחקים: אריחי המשחקים של ינשופי והאחיות. */
function showGames(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  let h=`<div class="card">${owlSay("ברוכה הבאה לגן המשחקים! 🎪 בוחרים משחק, ומשחקים בקצב שלך.")}</div>
    ${scopeBar()}
    <div class="tiles">${GAMES.map(g=>{ const s=SISTERS[g.sis], fit=scopeFits(g.id); return `<button class="tile ${fit?"":"nofit"}" style="background:${s.bg}" data-act="${g.id==="bridge"?actFrom(g.run):introOn(g.id,g.run)}">
      <span class="e">${g.e}</span><b>${g.name}</b><span>${sis(g.sis,.8)} עם ${s.name}</span><span style="color:var(--ink);font-size:.95em">${g.d}</span>${fit?"":`<span class="hint">לא מתאים לתחנה שבחרת: ייקחו מילים מכל מה שלמדת</span>`}</button>`; }).join("")}</div>
    <div class="tiles" style="margin-top:14px">
      <button class="tile" style="background:#e6f3ff" data-act="showListening()"><span class="e">👂</span><b>הבנת הנשמע</b><span class="hint">${Object.keys(save.listen||{}).length} מתוך ${LISTEN.length} פסקאות</span></button>
      <button class="tile" style="background:#fff4e2" data-act="showLifeWords()"><span class="e">🧺</span><b>מילים מהחיים</b><span class="hint">${(window.LIFE_RAW||[]).length} נושאים: בגדים, אוכל, בית...</span></button>
      <button class="tile" style="background:#fff0f5" data-act="showFun()"><span class="e">🎪</span><b>מגרש המשחקים</b><span class="hint">טוויסטרים, חידות, תפזורת, בינגו</span></button>
      <button class="tile" style="background:#e9f7ee" data-act="showReal()"><span class="e">🌍</span><b>אנגלית מהחיים</b><span class="hint">שיחות, הודעות, ביטויים, שירים</span></button>
      <button class="tile" style="background:#eef7e6" data-act="showComfort()"><span class="e">🌿</span><b>נוחות והרגשה</b><span class="hint">מצב רגוע, גודל כתב, מטרה, תעודה</span></button>
      <button class="tile" style="background:#fdeeee" data-act="showIrregular()"><span class="e">🔁</span><b>פעלים לא סדירים</b><span class="hint">go, went, gone</span></button>
      <button class="tile" style="background:#fff4e0" data-act="showOpposites()"><span class="e">↔️</span><b>הפכים ומילים קרובות</b><span class="hint">hot/cold, buy/purchase</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showHomo()"><span class="e">🤔</span><b>מילים שמתבלבלות</b><span class="hint">two/too, see/sea, affect/effect</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showIntonation()"><span class="e">🎵</span><b>אינטונציה וקצב</b><span class="hint">שאלה עולה, משפט יורד</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showMini()"><span class="e">🪤</span><b>מספרים וחברים מטעים</b><span class="hint">איך קוראים 3:30 ו-1st, ומילים שמטעות</span></button>
      <button class="tile" style="background:#f4f0fa" data-act="showLevels()"><span class="e">📊</span><b>מילים לפי רמה</b><span class="hint">מיסודות ועד פסיכומטרי</span></button>
      <button class="tile" style="background:#f4f0fa" data-act="showMemory()"><span class="e">🧠</span><b>הזיכרון שלי</b><span class="hint">דימויים, גן מילים, מחברת טעויות, אתגר שבועי</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showWriteSpeak()"><span class="e">✍️</span><b>כתיבה ודיבור</b><span class="hint">הכתבה, כתיבה קצרה, בגרות ודיבור</span></button>
      <button class="tile" style="background:#fff" data-act="showWheel()"><span class="e">🎡</span><b>גלגל המזל</b><span class="hint">${wheelReady()?"מחכה לך היום!":"חוזר מחר"}</span></button>
      <button class="tile" style="background:#fff" data-act="showAlbum()"><span class="e">📔</span><b>אלבום המדבקות</b><span class="hint">${(save.stickers||[]).length} מתוך ${STICKERS.length}</span></button>
      <button class="tile" style="background:#fff" data-act="showWardrobe()"><span class="e">🚪</span><b>הארון של ינשופי</b><span class="hint">🌰 ${save.wallet||0} בלוטים</span></button>
      <button class="tile" style="background:#fff" data-act="showNest()"><span class="e">🍪</span><b>להאכיל את ינשופי</b><span class="hint">${mood().e} ${mood().txt}</span></button>
    </div>
    <div class="row"><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div>`;
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** שורת הכותרת של משחק: חזרה לגן, שם המשחק, התקדמות (i מתוך n) ופס התקדמות. */
function gameTop(k, title, i, n){
  return `<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">${title}${n?` · ${Math.min(i+1,n)} מתוך ${n}`:""}</span><span></span></div>
    ${n?`<div class="progress"><div style="width:${Math.round(100*i/n)}%"></div></div>`:""}`;
}
// סוף משחק: כוכבים, מדבקה, ובחירה מה הלאה
function gameEnd(k, again, good, total, extra){
  earn(2, true); const st=giveSticker(true);
  const s=SISTERS[k];
  $app.innerHTML=`<div class="card" style="text-align:center;background:${s.bg}">${sis(k,2.2)}
    <h2>${total&&good/total>=.8?"איזה כיף! ממש מצוין":"יופי של משחק!"} 🎉</h2>
    ${total?`<p style="font-size:1.2em">הצלחת ${good} מתוך ${total}</p>`:""}${extra||""}
    <p>+2 ⭐ על המשחק${st?`, ומדבקה חדשה לאלבום:`:""}</p>${st?`<div style="font-size:4em" class="bounce">${st}</div>`:""}
    <div class="row"><button class="btn" data-act="${actFrom(again)}">🔁 עוד סיבוב</button><button class="btn alt" data-act="showGames()">🎪 משחק אחר</button><button class="btn ghost" data-act="goMap()">🗺️ מפה</button></div></div>`;
  tone(SFX.gift); confetti(); window.scrollTo(0,0);
}
;
/* ---- js/18v-word-forms.js ---- */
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
;
/* ---- js/10-word-games.js ---- */
/* 10-word-games.js: משחקי מילים: זיכרון, אות חסרה, סלסלות, בלונים, בונים מילה, פירמידה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- מילים עם תמונות (אימוג׳י שעובד בווינדוס) ---- */
const PIC = {
 cat:["🐱","a"],hat:["🎩","a"],bag:["👜","a"],map:["🗺️","a"],van:["🚐","a"],ant:["🐜","a"],bat:["🦇","a"],ham:["🍖","a"],cap:["🧢","a"],can:["🥫","a"],rat:["🐀","a"],pan:["🍳","a"],man:["👨","a"],
 cab:["🚕","a"],nap:["😴","a"],sad:["😢","a"],mad:["😠","a"],tap:["🚰","a"],tag:["🏷️","a"],ram:["🐏","a"],gas:["⛽","a"],pad:["🗒️","a"],zap:["⚡","a"],jab:["🥊","a"],lab:["🔬","a"],
 egg:["🥚","e"],bed:["🛏️","e"],pen:["🖊️","e"],hen:["🐔","e"],net:["🥅","e"],ten:["🔟","e"],leg:["🦵","e"],web:["🕸️","e"],
 red:["🔴","e"],wet:["💦","e"],jet:["🛩️","e"],beg:["🙏","e"],yes:["✅","e"],pet:["🐕","e"],elf:["🧝","e"],wed:["💒","e"],
 pig:["🐷","i"],pin:["📌","i"],lip:["👄","i"],kid:["🧒","i"],bin:["🗑️","i"],
 six:["6️⃣","i"],dig:["⛏️","i"],hit:["👊","i"],win:["🏆","i"],zip:["🤐","i"],kit:["🧰","i"],
 dog:["🐶","o"],fox:["🦊","o"],box:["📦","o"],pot:["🍲","o"],hot:["🔥","o"],top:["🔝","o"],ox:["🐂","o"],
 hop:["🐇","o"],job:["💼","o"],rod:["🎣","o"],dot:["🔵","o"],fog:["🌫️","o"],sob:["😭","o"],
 sun:["☀️","u"],bus:["🚌","u"],cup:["☕","u"],bug:["🐛","u"],nut:["🥜","u"],hug:["🤗","u"],run:["🏃","u"],up:["⬆️","u"],
 cub:["🐻","u"],jug:["🏺","u"],sub:["🥪","u"],cut:["✂️","u"],hum:["🎵","u"],fun:["🎉","u"],
 bell:["🔔","ff"],hill:["⛰️","ff"],kiss:["💋","ff"],buzz:["🐝","ff"],
 duck:["🦆","ck"],sock:["🧦","ck"],lock:["🔒","ck"],kick:["⚽","ck"],
 fish:["🐟","sh"],ship:["🚢","sh"],shell:["🐚","sh"],dish:["🍽️","sh"],cash:["💵","sh"],shop:["🏪","sh"],
 chick:["🐥","ch"],chip:["🍟","ch"],
 bath:["🛁","th"],math:["➗","th"],
 ring:["💍","ng"],king:["🤴","ng"],sing:["🎤","ng"],bank:["🏦","ng"],
 frog:["🐸","bl1"],flag:["🚩","bl1"],crab:["🦀","bl1"],drum:["🥁","bl1"],clap:["👏","bl1"],swim:["🏊","bl1"],plug:["🔌","bl1"],sled:["🛷","bl1"],
 tent:["⛺","bl2"],hand:["✋","bl2"],milk:["🥛","bl2"],gift:["🎁","bl2"],
 cake:["🎂","ae"],game:["🎮","ae"],plane:["✈️","ae"],wave:["🌊","ae"],
 bike:["🚲","ie"],ice:["🧊","ie"],smile:["😊","ie"],
 home:["🏠","oe"],bone:["🦴","oe"],nose:["👃","oe"],rose:["🌹","oe"],phone:["📱","oe"]
};
/** מילים עם תמונה שאפשר לשחק איתן, בתוך תחנה או מכל מה שלמדה (filter מסנן). */
function picWords(filter){
  const ids=new Set(learnedLevels().map(L=>L.id)), r1=ids.has("r1");
  // בתוך תחנה: כל מילה עם תמונה שמופיעה בשלבים של התחנה
  const own=scoped() ? learnedWords() : null;
  let w=Object.keys(PIC).filter(k=> own ? own.has(k) : (ids.has(PIC[k][1]) || (r1 && "aeiou".includes(PIC[k][1]))));
  if(filter) w=w.filter(filter);
  return w;
}
/** התנועות שכבר למדה (לפחות שתיים, ואם פחות: a, e, i). */
function knownVowels(){ const v=learnedLevels().map(L=>L.focus).filter(f=>/^[aeiou]$/.test(f)); return v.length>=2?v:["a","e","i"]; }

/* ---- 🃏 זיכרון ---- */
let M=null;
/** מתחיל משחק זיכרון: זוגות של מילה ותמונה. */
function startMemory(){
  const ws=freshPick("memory", picWords(), 6);
  const cards=shuffle(ws.flatMap(w=>[{w,t:"w"},{w,t:"p"}]));
  M={cards,open:[],got:new Set(),moves:0,lock:false}; drawMemory();
}
/** מצייר את לוח הזיכרון, ובסיום את הסיכום. */
function drawMemory(){
  if(M.got.size===M.cards.length/2){ gameEnd("zichrona","startMemory()",0,0,`<p>מצאת את כל הזוגות ב-${M.moves} ניסיונות.</p>`); return; }
  $app.innerHTML=gameTop("zichrona","זיכרון תמונות")+`<div class="card">${sisSay("zichrona","הפכי שני קלפים. מצאי לכל <b>מילה</b> את ה<b>תמונה</b> שלה. כשמילה נפתחת, אני אומרת אותה בקול 🔊")}
    <div class="mem" style="margin-top:16px">${M.cards.map((c,i)=>{
      const up=M.open.includes(i)||M.got.has(c.w);
      return `<button class="mcard ${up?"up":""} ${M.got.has(c.w)?"got":""}" data-act="memFlip(${i})">${up?(c.t==="w"?`<span class="en">${c.w}</span>`:`<span style="font-size:2.4em">${PIC[c.w][0]}</span>`):"🦉"}</button>`;
    }).join("")}</div><div class="msg" id="msg"></div></div>`;
}
/** הופך קלף בזיכרון, ובודק אם נמצא זוג. */
function memFlip(i){
  const c=M.cards[i];
  if(M.lock || M.open.includes(i) || M.got.has(c.w)) return;
  M.open.push(i); if(c.t==="w") speak(c.w,0.7);
  drawMemory();
  if(M.open.length===2){
    M.moves++; const [a,b]=M.open.map(j=>M.cards[j]);
    if(a.w===b.w){ M.got.add(a.w); M.open=[]; earn(1); srsRecord(a.w,true); speak(a.w,0.7); setTimeout(drawMemory,700); }
    else { M.lock=true; setTimeout(()=>{ M.open=[]; M.lock=false; drawMemory(); },1300); }
  }
}

/* ---- 🕵️ האות החסרה ---- */
let MS=null;
/** מתחיל משחק "האות החסרה": מילה שחסרה בה תנועה. */
function startMissing(){
  const ws=freshPick("missing", picWords(w=>(w.match(/[aeiou]/g)||[]).length===1 && !/e$/.test(w)), 8);
  MS={ws,i:0,good:0,tried:false}; drawMissing();
}
/** מצייר את המילה הנוכחית שחסרה בה תנועה, עם אפשרויות לבחירה. */
function drawMissing(){
  if(MS.i>=MS.ws.length){ gameEnd("otiya","startMissing()",MS.good,MS.ws.length); return; }
  const w=MS.ws[MS.i], v=w.match(/[aeiou]/)[0], k=w.indexOf(v);
  const kv=knownVowels(), opts=shuffle([v,...shuffle(["a","e","i","o","u"].filter(x=>x!==v && (kv.includes(x)||x==="o"||x==="u"))).slice(0,2)]);
  MS.tried=false;
  $app.innerHTML=gameTop("otiya","האות החסרה",MS.i,MS.ws.length)+`<div class="card">${sisSay("otiya","מה רואים בתמונה? <b>איזו תנועה חסרה באמצע?</b> אפשר לשמוע 🔊")}
    <div class="pic">${PIC[w][0]}</div>
    <div class="big-en" id="mw">${w.slice(0,k)}<span class="blank">&nbsp;</span>${w.slice(k+1)}</div>
    <div class="row"><button class="btn alt" data-act="speak('${w}',0.55)">🔊 הקשבה</button></div>
    <div class="row">${opts.map(o=>`<button class="opt en" style="font-size:2em;min-width:110px" data-act="missPick(this,'${o}')">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  setTimeout(()=>speak(w,0.55),400);
}
/** תשובה ב"האות החסרה": משלים את המילה בתנועה o ובודק אם נכון. */
function missPick(b,o){
  const w=MS.ws[MS.i], v=w.match(/[aeiou]/)[0], k=w.indexOf(v), made=w.slice(0,k)+o+w.slice(k+1);
  document.getElementById("mw").innerHTML=w.slice(0,k)+`<span class="blank">${o}</span>`+w.slice(k+1);
  if(o===v){ b.classList.add("right"); if(!MS.tried){MS.good++; earn(1); srsRecord(w,true);} speak(w,0.6); setMsg(praise()+` <bdi>${w}</bdi>, ${v} כמו ב-<bdi>${ANCHOR[v][0]}</bdi>`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{MS.i++;drawMissing()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); if(!MS.tried) srsRecord(w,false); MS.tried=true; speak(made,0.6);
    const he=TWIN_HE[made]||SENT_HE[made];
    setMsg(he?`יצא <bdi>${made}</bdi>, וזו מילה אחרת: ${he}. נסי תנועה אחרת 🙂`:`יצא <bdi>${made}</bdi>. הקשיבי שוב 🔊 ונסי תנועה אחרת.`,"soft"); }
}

/* ---- 🧺 סלסלות הצלילים ---- */
let BK=null;
const BASKET_PAIRS=[["a","o"],["a","u"],["e","i"],["a","e"],["o","u"],["i","e"],["a","i"]];
/** מתחיל משחק סלסלות הצלילים: למיין מילים לפי התנועה ששומעים. */
function startBaskets(){
  const kv=knownVowels(); let ps=BASKET_PAIRS.filter(p=>p.every(v=>kv.includes(v))); if(!ps.length) ps=[["a","e"]];
  const pair=freshPick("bkpair", ps, 1, p=>p.join(""))[0];
  const pool=[]; LEVELS.forEach(L=>{ if(pair.includes(L.focus)) L.words.forEach(w=>{ if((w[0].match(/[aeiou]/g)||[]).length===1 && !pool.includes(w[0])) pool.push(w[0]); }); });
  PAIRS.forEach(g=>g.forEach(w=>{ if(isCVC(w) && pair.includes(vowelOf(w)) && !pool.includes(w)) pool.push(w); }));
  Object.keys(PIC).forEach(w=>{ if(isCVC(w) && pair.includes(vowelOf(w)) && !pool.includes(w)) pool.push(w); });
  const ws=shuffle(pair.flatMap(v=>freshPick("bk_"+v, pool.filter(w=>vowelOf(w)===v), 5)));
  BK={pair,ws,i:0,good:0,tried:false,got:{[pair[0]]:[],[pair[1]]:[]}}; drawBaskets();
}
/** מצייר את המילה הנוכחית ואת הסלסלות, ובסיום את הסיכום. */
function drawBaskets(){
  if(BK.i>=BK.ws.length){ gameEnd("tzlila","startBaskets()",BK.good,BK.ws.length); return; }
  const w=BK.ws[BK.i]; BK.tried=false;
  $app.innerHTML=gameTop("tzlila","סלסלות הצלילים",BK.i,BK.ws.length)+`<div class="card">${sisSay("tzlila","👂 <b>רק להקשיב</b>, בלי לראות את המילה. איזה צליל יש באמצע? שימי את המילה בסלסלה הנכונה.")}
    <div class="row"><button class="btn alt" style="font-size:1.4em" data-act="speak('${w}',0.5)">🔊 שוב</button></div>
    <div class="big-en" id="bw" style="min-height:1.3em">❔</div>
    <div class="baskets">${BK.pair.map(v=>`<button class="basket" data-act="bkPick(this,'${v}')"><div class="e">🧺</div>
      <div class="en" style="font-size:1.8em;font-weight:bold;color:var(--focus)">${v}</div><div>כמו ב-<bdi>${anchorWord(ANCHOR[v][0],v)}</bdi></div><div class="got">${BK.got[v].join(" ")}</div></button>`).join("")}</div>
    <div class="row">${BK.pair.map(v=>`<button class="anc" data-act="speak('${ANCHOR[v][0]}',0.7)">🔊 ${ANCHOR[v][0]}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  setTimeout(()=>speak(w,0.5),400);
}
/** מניח את המילה הנוכחית בסלסלה v ובודק אם התנועה נכונה. */
function bkPick(b,v){
  const w=BK.ws[BK.i], ok=vowelOf(w)===v;
  document.getElementById("bw").innerHTML=hlWord(w,"[aeiou]");
  if(ok){ if(!BK.tried){BK.good++; earn(1); srsRecord(w,true);} BK.got[v].push(w); b.classList.add("bounce"); setMsg(praise(),"good");
    setTimeout(()=>{BK.i++; drawBaskets();},1100); }
  else { bad(); if(!BK.tried) srsRecord(w,false); BK.tried=true; b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),450);
    setMsg(`זו <bdi>${w}</bdi>, עם <bdi>${vowelOf(w)}</bdi> כמו ב-<bdi>${ANCHOR[vowelOf(w)][0]}</bdi>. הקשיבי 🔊 ונסי שוב.`,"soft"); speak(w,0.5); }
}

/* ---- 🎈 בלונים ---- */
let BL=null;
const BCOL=["#ffd6e0","#d6ecff","#fff1b8","#d9f5e1","#eadcff","#ffe2c6"];
/** מתחיל משחק הבלונים: לפוצץ את הבלון עם המילה שנשמעה. */
function startBalloons(){
  const groups=freshPick("balloons", SCOPE_W>0 ? scopeGroups() : PAIRS.filter(g=>g.length>=2 && okGroup(g)), 8, g=>g.join("-"));
  BL={groups,i:0,good:0,tried:false}; drawBalloons();
}
/** מצייר את הבלונים של הקבוצה הנוכחית ואת המילה שצריך לפוצץ. */
function drawBalloons(){
  if(BL.i>=BL.groups.length){ gameEnd("tzlila","startBalloons()",BL.good,BL.groups.length); return; }
  const g=BL.groups[BL.i], t=g.target||g[Math.floor(Math.random()*g.length)]; BL.t=t; BL.tried=false;
  const extraPool=SCOPE_W>0 ? [...learnedWords()].filter(w=>!g.includes(w)) : PAIRS.flat().filter(w=>isCVC(w)&&!g.includes(w));
  const opts=shuffle(g.length>=3?g:g.concat(shuffle(extraPool).slice(0,1)));
  $app.innerHTML=gameTop("tzlila","בלונים",BL.i,BL.groups.length)+`<div class="card">${sisSay("tzlila","🎈 הקשיבי למילה, ופוצצי את הבלון שכתובה עליו. <b>העין קודם לאמצע!</b>")}
    <div class="row"><button class="btn alt" data-act="speak('${t}',0.5)">🔊 שוב</button></div>
    <div class="sky" id="sky">${opts.map((o,i)=>`<button class="balloon" style="left:${8+i*(84/opts.length)}%;background:${BCOL[i%BCOL.length]};animation-duration:${16+i*1.7}s;animation-delay:-${3+i*3.1}s" data-act="blPop(this,'${o}')">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div></div>`;
  setTimeout(()=>speak(t,0.5),400);
}
/** פוצץ בלון: אם o היא המילה שנשמעה מסמן נכון, אחרת מרעיד ונותן לנסות שוב. */
function blPop(b,o){
  if(o===BL.t){ b.classList.add("pop"); tone([[880,0,.06],[1320,.05,.12]]); if(!BL.tried){BL.good++; earn(1); srsRecord(o,true);} setMsg(praise()+` <bdi>${o}</bdi>`,"good"); setTimeout(()=>{BL.i++; drawBalloons();},1000); }
  else { bad(); if(!BL.tried) srsRecord(BL.t,false); BL.tried=true; b.classList.add("shake"); setTimeout(()=>b.classList.remove("shake"),450); setMsg(`זה <bdi>${o}</bdi>${vowelLine(o)}. הקשיבי שוב 🔊`,"soft"); speak(o,0.55,()=>setTimeout(()=>speak(BL.t,0.5),500)); }
}

/* ---- 🧩 בונים מילה ---- */
let BW=null;
/** מתחיל משחק "בונים מילה" מקוביות צלילים. */
function startBuild(){ BW={ws:freshPick("build", picWords(), 7),i:0,good:0}; drawBuildInit(); }
/** מכין את המילה הבאה במשחק הבנייה: הקוביות והמקומות הריקים. */
function drawBuildInit(){
  if(BW.i>=BW.ws.length){ gameEnd("otiya","startBuild()",BW.good,BW.ws.length); return; }
  const w=BW.ws[BW.i], cs=chunk(w);
  const extra=shuffle("aeiou".split("").filter(v=>!w.includes(v))).slice(0,2);
  BW.cs=cs; BW.tiles=shuffle(cs.concat(extra).map((t,i)=>({t,id:i}))); BW.slots=cs.map(()=>null); BW.tried=false;
  drawBuild(); setTimeout(()=>speak(w,0.55),400);
}
/** מצייר את מקומות המילה והקוביות במשחק הבנייה. */
function drawBuild(){
  const w=BW.ws[BW.i];
  $app.innerHTML=gameTop("otiya","בונים מילה",BW.i,BW.ws.length)+`<div class="card">${sisSay("otiya","🧩 שמעי את המילה, ובני אותה מהאותיות. צמד כמו <span class='en'>sh</span> נמצא על קובייה אחת. לחיצה על אות שכבר הנחת מחזירה אותה.")}
    <div class="pic">${PIC[w][0]}</div>
    <div class="row"><button class="btn alt" data-act="speak('${w}',0.5)">🔊 הקשבה</button></div>
    <div class="slots">${BW.slots.map((s,i)=>`<button class="slot ${BW.mark?BW.mark[i]:""}" aria-label="${s?"האות "+s.t+", לחיצה מחזירה אותה":"מקום ריק מספר "+(i+1)}" data-act="bwBack(${i})">${s?s.t:""}</button>`).join("")}</div>
    <div class="ltiles">${BW.tiles.map((t,i)=>`<button class="ltile" ${BW.slots.includes(t)?"disabled":""} data-act="bwPut(${i})">${t.t}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** מניח קובייה i במקום הפנוי הראשון, ובודק כשהמילה מלאה. */
function bwPut(i){ const t=BW.tiles[i], k=BW.slots.indexOf(null); if(k<0) return; BW.slots[k]=t; BW.mark=null; tone([[600,0,.05]]);
  if(!BW.slots.includes(null)) bwCheck(); else drawBuild(); }
/** מחזיר קובייה ממקום i חזרה אל הקוביות הפנויות. */
function bwBack(i){ if(BW.done) return; BW.slots[i]=null; BW.mark=null; drawBuild(); }
/** בודק אם המילה שנבנתה נכונה, מסמן כל קובייה ומשמיע את המילה. */
function bwCheck(){
  const w=BW.ws[BW.i], ok=BW.slots.every((s,i)=>s.t===BW.cs[i]);
  BW.mark=BW.slots.map((s,i)=>s.t===BW.cs[i]?"good":"bad");
  drawBuild();
  if(ok){ BW.done=true; if(!BW.tried){BW.good++; earn(1); srsRecord(w,true);} speak(w,0.6); setMsg(praise()+` בנית <bdi>${w}</bdi>!`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{BW.done=false;BW.i++;BW.mark=null;drawBuildInit()})}">הבא ←</button>`; }
  else { bad(); if(!BW.tried) srsRecord(w,false); BW.tried=true; setMsg("כמעט! הקוביות הכתומות צריכות החלפה. לחצי עליהן כדי להחזיר, והקשיבי שוב 🔊","soft"); }
}

/* ---- 🔺 פירמידת משפט + קריאה חוזרת ---- */
const PYRAMIDS=[
 {l:["The cat","The fat cat","The fat cat sat","The fat cat sat on a mat."],cue:"The fat cat / sat / on a mat.",he:"החתול השמן ישב על שטיחון."},
 {l:["A pig","A big pig","A big pig digs","A big pig digs in the mud."],cue:"A big pig / digs / in the mud.",he:"חזיר גדול חופר בבוץ."},
 {l:["Ten","Ten red","Ten red hens","Ten red hens get wet."],cue:"Ten red hens / get wet.",he:"עשר תרנגולות אדומות נרטבות."},
 {l:["The dog","The hot dog","The hot dog naps","The hot dog naps on a log."],cue:"The hot dog / naps / on a log.",he:"הכלב שחם לו נמנם על בול עץ."},
 {l:["Gus","Gus runs","Gus runs up","Gus runs up the hill.","Gus runs up the hill with his pup."],cue:"Gus runs / up the hill / with his pup.",he:"גאס רץ במעלה הגבעה עם הגור שלו."},
 {l:["A duck","A duck and a fish","A duck and a fish swim","A duck and a fish swim in the pond."],cue:"A duck and a fish / swim / in the pond.",he:"ברווז ודג שוחים בבריכה."},
 {l:["The ship","The big ship","The big ship is red","The big ship is red and fast."],cue:"The big ship / is red / and fast.",he:"הספינה הגדולה אדומה ומהירה."},
 {l:["Kim","Kim can","Kim can sing","Kim can sing a long song","Kim can sing a long song to the king."],cue:"Kim can sing / a long song / to the king.",he:"קים יודעת לשיר שיר ארוך למלך."},
 {l:["Jake","Jake ate","Jake ate the cake","Jake ate the cake at the lake."],cue:"Jake ate the cake / at the lake.",he:"ג׳ייק אכל את העוגה ליד האגם."},
 {l:["Mike","Mike rides","Mike rides his bike","Mike rides his white bike to the hill."],cue:"Mike rides / his white bike / to the hill.",he:"מייק רוכב על האופניים הלבנים שלו אל הגבעה."}
];
let PY=null;
/** מתחיל משחק פירמידת משפט: משפט שגדל שורה אחרי שורה. */
function startPyramid(){
  PY={p:freshPick("pyramid", pyramidPool(), 1, p=>p.cue)[0],line:0,phase:"build",runs:[],t0:0}; drawPyramid();
}
function pyLine(prev,cur){ // מסמן רק את המילים שנוספו בשורה הזאת
  if(!prev) return cur;
  const a=prev.split(" ");
  return cur.split(" ").map(w=>{ const k=a.indexOf(w); if(k>=0){ a.splice(k,1); return w; } return `<span class="new">${w}</span>`; }).join(" ");
}
/** מצייר את שלב הפירמידה הנוכחי (בניית המשפט או הקריאות החוזרות). */
function drawPyramid(){
  const p=PY.p; let h=gameTop("zrima","פירמידת משפט");
  if(PY.phase==="build"){
    h+=`<div class="card">${sisSay("zrima","המשפט <b>גדל</b> בכל שורה. המילה החדשה צבועה. קראי את השורה המודגשת בקול, ואז עוברים לשורה הבאה.")}
      <div class="pyr">${p.l.map((s,i)=>`<div class="${i===PY.line?"cur":(i<PY.line?"done":"")}">${i<=PY.line?pyLine(p.l[i-1],s):"&nbsp;"}</div>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="${act(()=>{speak(PY.p.l[PY.line],0.75)})}">🔊 השורה</button><button class="btn ghost" data-act="${act(()=>{speak(PY.p.l[PY.line],0.5)})}">🐢 לאט</button>${micBtn("pyMic()","אני קוראת")}</div>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="pyNext()">${PY.line<p.l.length-1?"השורה הבאה ←":"קראתי את כל הפירמידה ←"}</button></div></div>`;
  } else if(PY.phase==="cue"){
    h+=`<div class="card">${sisSay("zrima","עכשיו קוראים <b>בגושים</b> ולא מילה-מילה. כל ריבוע הוא גוש אחד: קוראים אותו ברצף, ועוצרים לנשימה קטנה רק בין הריבועים.")}
      <div class="cue">${p.cue.split(" / ").map(c=>`<span>${c}</span>`).join("")}</div>
      <div class="mean">${tsBtn(p.l[p.l.length-1],p.he)}</div>
      <div class="row"><button class="btn alt" data-act="${act(()=>{speak(PY.p.l[PY.p.l.length-1],0.8)})}">🔊 איך זה זורם</button>${recBtn(()=>PY.p.l[PY.p.l.length-1])}</div>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="${act(()=>{PY.phase='runs';drawPyramid()})}">לקריאה חוזרת ⏱️ ←</button></div></div>`;
  } else {
    const n=PY.runs.length, last=p.l[p.l.length-1];
    const anim=["🐢","🐇","🐆"];
    h+=`<div class="card">${sisSay("zrima","<b>קריאה חוזרת:</b> קוראים את אותו משפט 3 פעמים. בכל פעם הוא נעשה מוכר יותר וזורם יותר. זה הסוד של קריאה שוטפת. לא מתחרים באף אחד, רק בעצמך.")}
      <div class="text en" style="text-align:center">${last}</div>
      <div class="runs">${PY.runs.map((s,i)=>`<div>${anim[i]} קריאה ${i+1}: <b>${s.toFixed(1)}</b> שניות ${i&&s<PY.runs[i-1]?`· מהר יותר ב-${(PY.runs[i-1]-s).toFixed(1)} 🎉`:""}</div>`).join("")}</div>
      <div class="row">${n<3?(PY.t0?`<button class="btn mic on" data-act="pyStop()">⏹️ סיימתי לקרוא</button>`:`<button class="btn" data-act="pyStart()">▶ מתחילה קריאה ${n+1}</button>`):`<button class="btn" data-act="pyEnd()">סיום 🎉</button>`}
        <button class="btn alt" data-act="speak(\`${last}\`,0.8)">🔊 הקשבה</button></div>
      <div class="msg" id="msg"></div></div>`;
  }
  $app.innerHTML=h;
}
/** עובר לשורה הבאה בפירמידה, ובסופה לשלב הקריאות החוזרות. */
function pyNext(){ if(PY.line<PY.p.l.length-1){ PY.line++; earn(1,true); drawPyramid(); } else { PY.phase="cue"; earn(1); drawPyramid(); } }
/** בודק במיקרופון את השורה הנוכחית בפירמידה. */
function pyMic(){ setMsg("מקשיב... 👂"); listenMic(alts=>{
  if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
  const heard=heardSet(alts), ws=norm(PY.p.l[PY.line]), g=ws.filter(w=>heard.has(w)).length;
  if(g===ws.length){ setMsg(praise(),"good"); earn(1); } else setMsg(`${g} מתוך ${ws.length} מילים נשמעו ברור. אפשר להקשיב 🔊 ולנסות שוב.`,"soft"); }); }
/** מתחיל למדוד זמן קריאה של המשפט בפירמידה. */
function pyStart(){ PY.t0=performance.now(); drawPyramid(); }
/** עוצר את המדידה, שומר את זמן הקריאה ונותן פרס. */
function pyStop(){ PY.runs.push((performance.now()-PY.t0)/1000); PY.t0=0; earn(1); drawPyramid(); }
/** מסכם את משחק הפירמידה ומראה אם הקריאה נעשתה מהירה יותר. */
function pyEnd(){ const r=PY.runs; gameEnd("zrima","startPyramid()",0,0,r.length>=2&&r[r.length-1]<r[0]?`<p>מהקריאה הראשונה לאחרונה נהיית מהירה יותר ב-${(r[0]-r[r.length-1]).toFixed(1)} שניות 🐆</p>`:`<p>שלוש קריאות של אותו משפט. ככה בונים שטף.</p>`); }
;
/* ---- js/11-sentence-games.js ---- */
/* 11-sentence-games.js: משפטים חכמים, נחשים וסולמות ואלבום המדבקות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- ✏️ משפטים חכמים (דקדוק) ---- */
const GRAMMAR=[
 {s:"___ cat",o:["a","an"],a:0,p:"🐱",x:"לפני מילה שמתחילה ב<b>עיצור</b> אומרים <b>a</b>: a cat, a dog."},
 {s:"___ egg",o:["a","an"],a:1,p:"🥚",x:"לפני מילה שמתחילה ב<b>צליל תנועה</b> (a, e, i, o, u) אומרים <b>an</b>: an egg, an ant. ככה קל יותר להגיד."},
 {s:"___ ant",o:["a","an"],a:1,p:"🐜",x:"ant מתחילה בתנועה, לכן <b>an</b> ant."},
 {s:"___ dog",o:["a","an"],a:0,p:"🐶",x:"dog מתחילה בעיצור, לכן <b>a</b> dog."},
 {s:"___ umbrella",o:["a","an"],a:1,p:"☂️",x:"umbrella מתחילה בתנועה, לכן <b>an</b> umbrella."},
 {s:"The cat ___ big.",o:["is","are"],a:0,p:"🐱",x:"חתול <b>אחד</b>, לכן <b>is</b>."},
 {s:"The cats ___ big.",o:["is","are"],a:1,p:"🐱🐱",x:"<b>הרבה</b> חתולים, לכן <b>are</b>."},
 {s:"I ___ happy.",o:["am","is","are"],a:0,p:"😊",x:"עם <b>I</b> (אני) תמיד <b>am</b>: I am."},
 {s:"You ___ my friend.",o:["am","is","are"],a:2,p:"🤝",x:"עם <b>you</b> (את, אתה, אתם) תמיד <b>are</b>."},
 {s:"She ___ a hat.",o:["has","have"],a:0,p:"🎩",x:"עם he, she, it אומרים <b>has</b>."},
 {s:"I ___ a dog.",o:["has","have"],a:1,p:"🐶",x:"עם I, you, we, they אומרים <b>have</b>."},
 {s:"one cat, two ___",o:["cat","cats"],a:1,p:"🐱🐱",x:"יותר מאחד: מוסיפים <b>s</b>."},
 {s:"one box, two ___",o:["boxs","boxes"],a:1,p:"📦📦",x:"אחרי x, s, sh, ch מוסיפים <b>es</b>: boxes, dishes."},
 {s:"one dish, two ___",o:["dishs","dishes"],a:1,p:"🍽️🍽️",x:"dish נגמרת ב-sh, לכן <b>es</b>: dishes."},
 {s:"one man, two ___",o:["mans","men"],a:1,p:"👨👨",x:"יוצאת דופן! man ← <b>men</b>. את זה זוכרים בעל פה."},
 {s:"Yesterday I ___ to the shop.",o:["walk","walked"],a:1,p:"🏪",x:"yesterday = אתמול, כלומר עבר. בעבר מוסיפים <b>ed</b>: walked."},
 {s:"Every day I ___ .",o:["jump","jumped"],a:0,p:"🦘",x:"every day = כל יום, כלומר הווה. אז בלי ed: jump."},
 {s:"Dan is a man. ___ is tall.",o:["He","She"],a:0,p:"👨",x:"על גבר אומרים <b>he</b>."},
 {s:"Kim is a girl. ___ has a pen.",o:["He","She"],a:1,p:"👧",x:"על אישה או ילדה אומרים <b>she</b>."},
 {s:"This is ___ bag.",o:["I","my"],a:1,p:"👜",x:"<b>my</b> = שלי. I = אני."},
 {s:"He ___ fast.",o:["run","runs"],a:1,p:"🏃",x:"עם he, she, it בהווה מוסיפים <b>s</b> לפועל: he runs, she sits."},
 {s:"Can you ___ ?",o:["swim","swims"],a:0,p:"🏊",x:"אחרי <b>can</b> הפועל נשאר בלי שום תוספת: can swim."},
 {s:"The cat is ___ .",o:["sit","sitting"],a:1,p:"🐱",x:"<b>is + ing</b> = עכשיו, ממש ברגע זה. ושימי לב: sit ← sitting, האות t מוכפלת."},
 {s:"It is ___ hot day.",o:["a","an"],a:0,p:"☀️",x:"hot מתחילה בעיצור h, לכן <b>a</b>."},
 {s:"The dogs ___ wet.",o:["is","are"],a:1,p:"🐶🐶",x:"dogs = הרבה כלבים, לכן <b>are</b>."}
];
let GR=null;
const GTOPICS = ()=> window.GRAMMAR_TOPICS || [];
// שם בעברית + דוגמאות באנגלית בשורה נפרדת (כך העברית והאנגלית לא מתערבבות)
const GNAME = {art:["אחד, או ה- הידיעה","a · an · the","🍎"],be:["להיות","am · is · are","🙂"],have:["יש לי","has · have","🎒"],plural:["רבים","cats · boxes · men","👯"],
 pres:["הווה","I run · he runs","🔁"],neg:["שלילה","not · don't · can't","🚫"],ques:["שאלות","Do · Is · What · Where","❓"],past:["עבר","walked · went · ate","⏪"],
 ing:["קורה עכשיו","I am reading","▶️"],pron:["מילות גוף","he · she · it · they","🙋"],poss:["של מי?","my · your · his · her","🏷️"],prep:["איפה ומתי?","in · on · under · at","📍"],
 this:["זה וההוא","this · that · these · those","👉"],comp:["השוואה","big · bigger · biggest","📏"],there:["יש, קצת, בכלל","there is · some · any","🗺️"],can:["יכול, חייב, עתיד","can · must · will","💪"]};
const gName = t => (GNAME[t.id]||[t.name])[0];
const gEn = t => `<bdi class="en" style="font-weight:bold">${(GNAME[t.id]||[,""])[1]}</bdi>`;
const gIcon = t => (GNAME[t.id]||[,,t.e])[2];
/** פותח את בחירת נושאי הדקדוק (משפטים חכמים). */
function startGrammar(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const T=GTOPICS(), done=save.gramDone||{};
  $app.innerHTML=gameTop("dikduka","משפטים חכמים")+`<div class="card">${sisSay("dikduka","במה נתאמן היום? 🎓 בכל נושא יש <b>חוק אחד</b> שאני מסבירה, ואחריו משפטים שמתרגלים אותו לעומק. אפשר גם לערבב מכל הנושאים.")}
    <div class="tiles" style="margin-top:14px">${T.map((t,i)=>`<button class="tile" style="background:#efe6ff" data-act="startGrTopic(${i})"><span class="e">${gIcon(t)}</span><b>${gName(t)}</b>${gEn(t)}<span class="hint">${t.qs.length} משפטים${done[t.id]?` · ✓ ${done[t.id]} נכונות`:""}</span></button>`).join("")}
      <button class="tile" style="background:#fff6cc" data-act="startGrTopic(-1)"><span class="e">🎲</span><b>ערבוב מכל הנושאים</b><span class="hint">8 משפטים מכל מקום</span></button>
      <button class="tile" style="background:#e3f6e8" data-act="startTypeGrammar()"><span class="e">⌨️</span><b>להקליד בעצמי</b><span class="hint">בלי אפשרויות, כותבים את המילה</span></button></div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל תרגול בנושא דקדוק i (או תערובת כשאין נושא). */
function startGrTopic(i){
  const T=GTOPICS();
  if(i<0||!T[i]){
    const all=T.flatMap(t=>t.qs).concat(GRAMMAR.filter(g=>!T.some(t=>t.qs.some(q=>q.s===g.s))));
    GR={ti:-1,topic:null,qs:freshPick("grammar_mix",all,8,q=>q.s+"|"+q.x),i:0,good:0,tried:false,showRule:false};
  } else {
    const t=T[i], n=Math.min(8,Math.floor(t.qs.length/2)); // חצי מהנושא בכל סיבוב, כדי שסיבוב צמוד לא יחזור על אותם משפטים
    GR={ti:i,topic:t,qs:freshPick("gr_"+t.id,t.qs,n,q=>q.s+"|"+q.x),i:0,good:0,tried:false,showRule:true};
  }
  drawGrammar();
}
/** כרטיס ההסבר של חוק הדקדוק של הנושא הנוכחי. */
function grRuleCard(){ const t=GR.topic, short=grammarShort(t); return `<div class="card" style="background:#f6f1ff">${sisSay("dikduka",`<b>${gIcon(t)} ${gName(t)}</b> &nbsp;${gEn(t)}<br>${short||t.rule}`)}${short?moreBox(t.rule):""}${typeof gMistakesHTML==="function"?gMistakesHTML(t):""}<div class="row"><button class="btn" data-act="${act(()=>{GR.showRule=false;drawGrammar()})}">הבנתי, לתרגול ←</button></div></div>`; }
/** מצייר את השאלה הנוכחית בדקדוק, או את ההסבר, או את הסיכום. */
function drawGrammar(){
  if(GR.showRule){ $app.innerHTML=gameTop("dikduka","משפטים חכמים")+grRuleCard(); window.scrollTo(0,0); return; }
  if(GR.i>=GR.qs.length){
    if(GR.topic){ save.gramDone=save.gramDone||{}; save.gramDone[GR.topic.id]=(save.gramDone[GR.topic.id]||0)+GR.good; persist(); }
    gameEnd("dikduka",`startGrTopic(${GR.ti})`,GR.good,GR.qs.length,`<div class="row"><button class="btn ghost" data-act="startGrammar()">📚 לבחור נושא אחר</button></div>`); return; }
  const q=GR.qs[GR.i]; GR.tried=false;
  $app.innerHTML=gameTop("dikduka",GR.topic?"דקדוק: "+gName(GR.topic):"משפטים חכמים: ערבוב",GR.i,GR.qs.length)+`<div class="card">${sisSay("dikduka","איזו מילה משלימה את המשפט? אחרי הבחירה אגיד את כל המשפט בקול, ואסביר את החוק 🎓"+(GR.topic?` <button class="tiny" data-act="${act(()=>{GR.showRule=true;drawGrammar()})}">📜 להזכיר את החוק</button>`:""))}
    <div class="pic" style="font-size:3.5em">${q.p}</div>
    <div class="text en" style="text-align:center" id="gs">${grEn(q.s).replace("___",'<span class="blank">&nbsp;&nbsp;&nbsp;</span>')}</div>
    ${grHe(q.s)?`<div class="hint" style="font-size:1.1em">רמז: ${grHe(q.s)}</div>`:""}
    <div class="row">${q.o.map((o,i)=>`<button class="opt en" data-act="grPick(this,${i})">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
// רמז בעברית בסוגריים יוצא מהמשפט האנגלי (כדי שלא יתבלגן ושההקראה תהיה נקייה)
const grEn = s => s.replace(/\s*\([^)]*[֐-׿][^)]*\)/g,"");
const grHe = s => { const m=s.match(/\(([^)]*[֐-׿][^)]*)\)/); return m?m[1]:""; };
/** תשובה בדקדוק: משלים את המשפט באפשרות i ובודק אם נכונה. */
function grPick(b,i){
  const q=GR.qs[GR.i], full=grEn(q.s).replace("___",q.o[i]).replace(" .",".").replace(" ?","?").replace(" !","!");
  document.getElementById("gs").innerHTML=grEn(q.s).replace("___",`<span class="blank">${q.o[i]}</span>`);
  if(i===q.a){ b.classList.add("right"); if(!GR.tried){GR.good++; earn(1);} speak(full,0.75);
    setMsg(praise()+"<br><span style='font-weight:normal'>"+q.x+"</span>"+grMore(),"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{GR.i++;drawGrammar()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); bad(); GR.tried=true; setMsg("לא בדיוק. רמז:<br><span style='font-weight:normal'>"+q.x+"</span>"+grMore(),"soft"); }
}
/** כפתור "עוד הסבר" אחרי משוב בדקדוק: פותח את כל החוק של הנושא (המשוב עצמו נשאר משפט אחד). בערבוב נושאים אין כפתור. */
function grMore(){ return GR.topic&&typeof moreBox==="function" ? moreBox(grammarShort(GR.topic)?grammarShort(GR.topic)+"<br>"+GR.topic.rule:GR.topic.rule) : ""; }

/* ---- 🐍🎲 נחשים וסולמות ---- */
const SL_LAD={3:11,7:15,12:20,18:26};
const SL_SNK={16:8,24:15,28:19};
let SLG=null;
function startSL(){
  // מאגר גדול: מילים מהשלבים שהתחילה, מילים עם תמונה, ומילים קצרות מהזוגות הדומים (בתנועות שכבר למדה)
  const kv=knownVowels(), set=new Set([...learnedWords()].filter(w=>w.length>=2).concat(picWords()));
  if(!(SCOPE_W>0)) PAIRS.forEach(g=>g.forEach(w=>{ if(isCVC(w) && kv.includes(vowelOf(w))) set.add(w); }));
  const all=[...set];
  const pool=freshPick("snakes", all, Math.min(16, all.length));
  SLG={me:1,owl:1,pool,k:0,phase:"read",msg:"",read:0}; drawSL();
}
/** המילה הנוכחית לקריאה במשחק נחשים וסולמות. */
function slWord(){ const w=SLG.pool[SLG.k%SLG.pool.length]; return w; }
/** משבצת n בלוח נחשים וסולמות: סולם, נחש, סיום, ומי עומד עליה. */
function slCell(n){
  const r=Math.floor((n-1)/6), c=r%2===0?(n-1)%6:5-(n-1)%6;
  const cls=SL_LAD[n]?"lad":SL_SNK[n]?"snk":n===30?"goal":"";
  const mk=SL_LAD[n]?`⬆️ ${SL_LAD[n]}`:SL_SNK[n]?`🐍 ${SL_SNK[n]}`:n===30?"🏁":"";
  const tok=(SLG.me===n?"⭐":"")+(SLG.owl===n?"🦉":"");
  return `<div class="cell ${cls}" style="grid-row:${5-r};grid-column:${c+1}">${n}<span class="mk">${mk}</span><span class="tok">${tok}</span></div>`;
}
/** מצייר את מסך נחשים וסולמות לפי השלב (קריאה, זריקה, תור ינשופי, סיום). */
function drawSL(){
  let panel="";
  const w=slWord();
  if(SLG.phase==="read") panel=`<div class="hint">התור שלך ⭐ קראי את המילה בקול, ואז זרקי את הקובייה.</div>
      ${chunksHTML(w, vowelOf(w), true)}
      <div class="row"><button class="btn alt" data-act="speak('${w}',0.6)">🔊 בדיקה</button>${micBtn(`slMic()`,"אני אומרת")}<button class="btn" data-act="slRoll()">🎲 קראתי, לזרוק!</button></div>`;
  else if(SLG.phase==="snake"){
    const g=(PAIRS.filter(okGroup).find(g=>g.includes(SLG.st))||[SLG.st]);
    const opts=shuffle(g.length>1?g:[SLG.st,...shuffle([...learnedWords()].filter(x=>x!==SLG.st)).slice(0,2)]);
    panel=`<div class="say"><div class="owl">🐍</div><div class="bubble"><b>נחש!</b> אבל הוא ישנוני... אם תבחרי נכון את המילה שתשמעי, הוא יירדם ולא תחליקי 😴</div></div>
      <div class="row"><button class="btn alt" data-act="speak('${SLG.st}',0.5)">🔊 שוב</button></div>
      <div class="row">${opts.map(o=>`<button class="opt en" data-act="slSnake('${o}')">${hlWord(o,"[aeiou]")}</button>`).join("")}</div>`;
    setTimeout(()=>speak(SLG.st,0.5),400);
  }
  else if(SLG.phase==="owl") panel=`<div class="hint">🦉 התור של ינשופי...</div>`;
  else if(SLG.phase==="end") panel=`<div style="font-size:3em">${SLG.me>=30?"🏆⭐":"🦉🏁"}</div><h2>${SLG.me>=30?"ניצחת! הגעת ראשונה":"ינשופי הגיע ראשון הפעם"}</h2><p>קראת במשחק ${SLG.read} מילים 💪</p>
      <div class="row"><button class="btn" data-act="gameEnd('yanshufi','startSL()',0,0)">לפרס 🎁</button></div>`;
  $app.innerHTML=gameTop("yanshufi","נחשים וסולמות")+`<div class="card">
    <div class="hint">⭐ זו את &nbsp;·&nbsp; 🦉 זה ינשופי &nbsp;·&nbsp; ⬆️ סולם מעלה &nbsp;·&nbsp; 🐍 נחש מוריד</div>
    <div class="board">${Array.from({length:30},(_,i)=>slCell(i+1)).join("")}</div>
    <div style="text-align:center;margin-top:10px"><span class="die" id="die">🎲</span></div>
    <div class="msg" id="msg">${SLG.msg}</div>
    <div style="text-align:center">${panel}</div></div>`;
}
/** בודק במיקרופון את המילה הנוכחית ב"נחשים וסולמות". */
function slMic(){ const w=slWord(); setMsg("מקשיב... 👂"); listenMic(alts=>{
  if(!alts){ setMsg("לא שמעתי. אפשר לנסות שוב, או פשוט לזרוק 🎲","soft"); return; }
  if(heardSet(alts).has(w)){ setMsg(praise()+" ועכשיו לזרוק 🎲","good"); earn(1); } else setMsg(`שמעתי "<span class="en">${alts[0]}</span>". הקשיבי 🔊, ואפשר לזרוק בכל מקרה.`,"soft"); }); }
/** מגלגל קובייה עם אנימציה וקורא ל-cb עם התוצאה. */
function rollDie(cb){
  const d=document.getElementById("die"); let n=0;
  const t=setInterval(()=>{ const v=1+Math.floor(Math.random()*6); if(d) d.textContent=["⚀","⚁","⚂","⚃","⚄","⚅"][v-1]; tone([[300+v*60,0,.04]]);
    if(++n>=8){ clearInterval(t); const r=1+Math.floor(Math.random()*6); if(d) d.textContent=["⚀","⚁","⚂","⚃","⚄","⚅"][r-1]; setTimeout(()=>cb(r),350); } },90);
}
/** מזיז שחקן (who) צעד אחרי צעד, וקורא ל-cb בסיום. */
function slMove(who, steps, cb){
  let left=steps;
  const t=setInterval(()=>{ SLG[who]=Math.min(30,SLG[who]+1); left--; drawSLBoard(); tone([[500,0,.03]]);
    if(left<=0||SLG[who]>=30){ clearInterval(t); setTimeout(cb,300); } },260);
}
/** מצייר מחדש את 30 משבצות הלוח. */
function drawSLBoard(){ const b=document.querySelector(".board"); if(b) b.innerHTML=Array.from({length:30},(_,i)=>slCell(i+1)).join(""); }
/** זריקת הקובייה של המשתמשת והזזה בלוח. */
function slRoll(){
  SLG.read++; SLG.k++; SLG.phase="rolling"; drawSL();
  rollDie(r=>{ SLG.msg=`זרקת ${r}`; slMove("me",r,()=>slLand("me")); });
}
/** מה קורה כשהשחקן who נוחת על משבצת: סולם, נחש, סיום או כלום. */
function slLand(who){
  const n=SLG[who];
  if(n>=30){ SLG.phase="end"; SLG.msg=""; drawSL(); if(who==="me"){ confetti(); tone(SFX.gift); } return; }
  if(SL_LAD[n]){ SLG.msg=(who==="me"?"סולם! 🎉 מטפסת ל-":"ינשופי עלה בסולם ל-")+SL_LAD[n]; SLG[who]=SL_LAD[n]; if(who==="me") tone(SFX.ok);
    drawSL(); setTimeout(()=>who==="me"?slOwlTurn():slMyTurn(),900); return; }
  if(SL_SNK[n]){
    if(who==="me"){ SLG.st=slWord(); SLG.k++; SLG.phase="snake"; SLG.msg=""; drawSL(); return; }
    SLG.msg=`ינשופי החליק בנחש ל-${SL_SNK[n]} 😅`; SLG.owl=SL_SNK[n]; drawSL(); setTimeout(slMyTurn,900); return;
  }
  who==="me"?slOwlTurn():slMyTurn();
}
/** הכרעה בנחש: אם o היא המילה הנכונה הנחש נרדם, אחרת מחליקים אחורה. */
function slSnake(o){
  if(o===SLG.st){ earn(1); SLG.msg="😴 הנחש נרדם! נשארת במקום. "+praise(); }
  else { bad(); SLG.msg=`המילה הייתה <bdi>${SLG.st}</bdi>. החלקת ל-${SL_SNK[SLG.me]}, לא נורא 🙂`; SLG.me=SL_SNK[SLG.me]; speak(SLG.st,0.55); }
  SLG.phase="owl"; drawSL(); setTimeout(slOwlTurn,1100);
}
/** תור ינשופי: זורק ומתקדם בלוח. */
function slOwlTurn(){ SLG.phase="owl"; drawSL(); setTimeout(()=>rollDie(r=>{ SLG.msg=`ינשופי זרק ${r}`; slMove("owl",r,()=>slLand("owl")); }),600); }
/** תור המשתמשת: קודם קוראת מילה ואז זורקת. */
function slMyTurn(){ SLG.phase="read"; drawSL(); }

/* ---- 📔 אלבום מדבקות ---- */
const STICKERS=["🦊","🐼","🐨","🐯","🦁","🐸","🐙","🦄","🐝","🦋","🐢","🐬","🐳","🦒","🦓","🐘","🦔","🐿️","🦜","🐞",
 "🌈","🌻","🌸","🍉","🍩","🍦","🧁","🎈","🎨","🎸","🚀","⛵","🏰","🌙","⭐","🍄","🌵","🎪","🧸","🍭","🥨","🍓","🌷","🐧","🦉","🎠","🪁","🍀"].filter(e=>e!=="🪁");
/** נותן מדבקה חדשה לאלבום, ואם האלבום מלא מוסיף 3 לארנק. */
function giveSticker(quiet){
  save.stickers=save.stickers||[];
  const left=STICKERS.filter(s=>!save.stickers.includes(s));
  if(!left.length){ save.wallet=(save.wallet||0)+3; persist(); return null; }
  const s=left[Math.floor(Math.random()*left.length)]; save.stickers.push(s); persist();
  if(!quiet) toast(`מדבקה חדשה! ${s}`);
  return s;
}
/** מציג את אלבום המדבקות. */
function showAlbum(){
  const have=new Set(save.stickers||[]);
  $app.innerHTML=`<div class="card">${owlSay(`<b>📔 אלבום המדבקות שלי</b>: ${have.size} מתוך ${STICKERS.length}. על כל משחק ועל כל טקסט שמסיימים מקבלים מדבקה חדשה.`)}
    <div class="album" style="margin-top:14px">${STICKERS.map(s=>`<div class="stk ${have.has(s)?"":"no"}">${have.has(s)?s:"❔"}</div>`).join("")}</div>
    <div class="row"><button class="btn alt" data-act="showGames()">🎪 לגן המשחקים</button><button class="btn" data-act="goMap()">🗺️ מפה</button></div></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/12-owl-wardrobe.js ---- */
/* 12-owl-wardrobe.js: הלבשת ינשופי, הארון וגלגל המזל.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- 🎀 להלביש את ינשופי ---- */
/* ינשופי מצויר (SVG), והבגדים מצוירים עליו במקום הנכון: כובע מעל העיניים, משקפיים על העיניים, צעיף מתחת למקור */
function shade(hex,f){ const n=parseInt(hex.slice(1),16); const m=x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)));
  return "#"+[n>>16,(n>>8)&255,n&255].map(v=>m(v).toString(16).padStart(2,"0")).join(""); }
const OWL_BASE=`
 <path d="M40 80 L33 28 L74 56 Z" fill="#6e4a2c"/><path d="M160 80 L167 28 L126 56 Z" fill="#6e4a2c"/>
 <ellipse cx="36" cy="150" rx="17" ry="40" fill="#6e4a2c" transform="rotate(12 36 150)"/>
 <ellipse cx="164" cy="150" rx="17" ry="40" fill="#6e4a2c" transform="rotate(-12 164 150)"/>
 <ellipse cx="100" cy="132" rx="72" ry="82" fill="#9a6b43"/>
 <ellipse cx="100" cy="170" rx="46" ry="40" fill="#dcbb8c"/>
 <path d="M80 158 q6 7 12 0 M108 158 q6 7 12 0 M92 176 q6 7 12 0 M80 192 q6 7 12 0 M108 192 q6 7 12 0" stroke="#a87a4f" stroke-width="3" fill="none" stroke-linecap="round"/>
 <ellipse cx="100" cy="92" rx="60" ry="42" fill="#ecd6b3"/>
 <circle cx="72" cy="90" r="21" fill="#fff" stroke="#6e4a2c" stroke-width="2"/><circle cx="128" cy="90" r="21" fill="#fff" stroke="#6e4a2c" stroke-width="2"/>
 <circle cx="74" cy="92" r="10" fill="#2b1d12"/><circle cx="126" cy="92" r="10" fill="#2b1d12"/>
 <circle cx="78" cy="87" r="3.5" fill="#fff"/><circle cx="130" cy="87" r="3.5" fill="#fff"/>
 <path d="M91 106 L109 106 L100 124 Z" fill="#f0a030" stroke="#c07818" stroke-width="2" stroke-linejoin="round"/>
 <path d="M80 210 l-7 8 M86 211 v9 M92 210 l7 8 M108 210 l-7 8 M114 211 v9 M120 210 l7 8" stroke="#e8962a" stroke-width="4" stroke-linecap="round"/>`;
const heartP=(x,y)=>`M${x} ${y+24} C${x-42} ${y-4} ${x-20} ${y-34} ${x} ${y-13} C${x+20} ${y-34} ${x+42} ${y-4} ${x} ${y+24} Z`;
const starP=(x,y,R,r)=>"M"+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;return `${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)}`;}).join(" L")+" Z";
const flowerP=(x,y,s,c)=>[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return `<circle cx="${(x+s*Math.cos(a)).toFixed(1)}" cy="${(y+s*Math.sin(a)).toFixed(1)}" r="${s*.95}" fill="${c}"/>`;}).join("")+`<circle cx="${x}" cy="${y}" r="${s*.8}" fill="#f7d23e"/>`;
const SLOTS=[{id:"head",e:"🎩",name:"כובעים"},{id:"eyes",e:"👓",name:"משקפיים"},{id:"neck",e:"🧣",name:"צעיפים ועניבות"},{id:"side",e:"🌸",name:"קישוטים"},{id:"hand",e:"🎈",name:"ביד"}];
const ACC=[
 // כובעים
 {id:"hat",slot:"head",name:"כובע גבוה",cost:20,col:"#333333",draw:(c,d,l)=>`<rect x="66" y="-22" width="68" height="74" rx="7" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="66" y="28" width="68" height="13" fill="${l}"/><rect x="48" y="46" width="104" height="13" rx="6.5" fill="${c}" stroke="${d}" stroke-width="3"/>`},
 {id:"cap",slot:"head",name:"כובע מצחייה",cost:20,col:"#2f6fd0",draw:(c,d,l)=>`<path d="M100 62 L150 60 Q186 62 190 72 Q150 76 100 68 Z" fill="${d}"/><path d="M50 62 Q50 6 100 6 Q150 6 150 62 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M100 8 V60 M75 14 Q68 36 70 60 M125 14 Q132 36 130 60" stroke="${d}" stroke-width="2" fill="none"/><circle cx="100" cy="7" r="6" fill="${d}"/>`},
 {id:"beanie",slot:"head",name:"כובע צמר",cost:22,col:"#d93a3a",draw:(c,d,l)=>`<path d="M46 60 Q46 -8 100 -8 Q154 -8 154 60 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M62 20 H138 M52 40 H148" stroke="${l}" stroke-width="7"/><rect x="40" y="46" width="120" height="20" rx="10" fill="${d}"/><path d="M52 50 v12 M64 50 v12 M76 50 v12 M88 50 v12 M100 50 v12 M112 50 v12 M124 50 v12 M136 50 v12 M148 50 v12" stroke="${c}" stroke-width="3"/><circle cx="100" cy="-16" r="16" fill="${l}" stroke="${d}" stroke-width="2"/>`},
 {id:"grad",slot:"head",name:"כובע חכמים",cost:40,col:"#333333",draw:(c,d,l)=>`<path d="M60 62 Q60 26 100 26 Q140 26 140 62 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M100 4 L176 24 L100 44 L24 24 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M100 24 L162 28 L162 58" stroke="#f2c230" stroke-width="3" fill="none"/><path d="M156 56 L168 56 L170 74 L154 74 Z" fill="#f2c230"/><circle cx="100" cy="24" r="5" fill="#f2c230"/>`},
 {id:"crown",slot:"head",name:"כתר",cost:60,col:"#d4a72c",draw:(c,d,l)=>`<path d="M52 62 L50 16 L73 38 L86 2 L100 32 L114 2 L127 38 L150 16 L148 62 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><rect x="52" y="50" width="96" height="12" fill="${d}"/><circle cx="50" cy="14" r="6" fill="${l}"/><circle cx="86" cy="2" r="6" fill="${l}"/><circle cx="114" cy="2" r="6" fill="${l}"/><circle cx="150" cy="14" r="6" fill="${l}"/><circle cx="76" cy="44" r="6" fill="#d93a3a"/><circle cx="100" cy="42" r="7" fill="#2f6fd0"/><circle cx="124" cy="44" r="6" fill="#2e9e5a"/>`},
 {id:"party",slot:"head",name:"כובע מסיבה",cost:18,col:"#8a52c9",draw:(c,d,l)=>`<path d="M62 62 L138 62 L100 -44 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="92" cy="30" r="6" fill="${l}"/><circle cx="110" cy="6" r="5" fill="${l}"/><circle cx="114" cy="44" r="6" fill="${l}"/><circle cx="96" cy="-14" r="4" fill="${l}"/><path d="M62 62 L72 52 L82 62 L92 52 L102 62 L112 52 L122 62 L132 52 L138 62" stroke="${l}" stroke-width="4" fill="none"/><circle cx="100" cy="-48" r="11" fill="#f7d23e"/>`},
 {id:"beret",slot:"head",name:"ברט של צייר",cost:22,col:"#d93a3a",draw:(c,d,l)=>`<ellipse cx="92" cy="44" rx="66" ry="22" fill="${c}" stroke="${d}" stroke-width="3" transform="rotate(-9 92 44)"/><path d="M50 58 Q100 70 150 50" stroke="${d}" stroke-width="5" fill="none"/><rect x="94" y="14" width="8" height="12" rx="3" fill="${d}"/>`},
 {id:"sunhat",slot:"head",name:"כובע קש לקיץ",cost:24,col:"#e3c27a",draw:(c,d,l)=>`<ellipse cx="100" cy="56" rx="94" ry="18" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M58 56 Q58 4 100 4 Q142 4 142 56 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M58 46 Q100 54 142 46 L142 56 Q100 64 58 56 Z" fill="#d93a3a"/>${flowerP(132,44,7,"#f07bb0")}`},
 {id:"wreath",slot:"head",name:"זר פרחים",cost:26,col:"#f07bb0",draw:(c,d,l)=>`<path d="M44 62 Q100 36 156 62" stroke="#3e8e4f" stroke-width="7" fill="none"/>${flowerP(48,58,8,c)}${flowerP(72,48,8,l)}${flowerP(100,44,9,c)}${flowerP(128,48,8,l)}${flowerP(152,58,8,c)}`},
 // משקפיים
 {id:"glasses",slot:"eyes",name:"משקפי קריאה",cost:15,col:"#6e4a2c",draw:(c)=>`<g fill="none" stroke="${c}" stroke-width="5"><circle cx="72" cy="90" r="25"/><circle cx="128" cy="90" r="25"/><path d="M97 86 Q100 80 103 86"/><path d="M47 84 L32 78 M153 84 L168 78" stroke-linecap="round"/></g>`},
 {id:"sung",slot:"eyes",name:"משקפי שמש",cost:20,col:"#d93a3a",draw:(c)=>`<g stroke="${c}" stroke-width="5"><rect x="44" y="70" width="54" height="38" rx="14" fill="#1d2b3a" fill-opacity=".85"/><rect x="102" y="70" width="54" height="38" rx="14" fill="#1d2b3a" fill-opacity=".85"/><path d="M98 82 H102 M44 80 L30 74 M156 80 L170 74" fill="none" stroke-linecap="round"/></g><path d="M54 78 L66 78 M112 78 L124 78" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`},
 {id:"heartg",slot:"eyes",name:"משקפי לב",cost:20,col:"#f07bb0",draw:(c)=>`<g stroke="${c}" stroke-width="5" fill="${c}" fill-opacity=".28" stroke-linejoin="round"><path d="${heartP(72,90)}"/><path d="${heartP(128,90)}"/></g><path d="M96 84 H104 M42 82 L30 76 M158 82 L170 76" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`},
 {id:"starg",slot:"eyes",name:"משקפי כוכב",cost:22,col:"#f2c230",draw:(c)=>`<g stroke="${shade(c,-.25)}" stroke-width="4" fill="${c}" fill-opacity=".35" stroke-linejoin="round"><path d="${starP(72,90,34,17)}"/><path d="${starP(128,90,34,17)}"/></g>`},
 // צעיפים ועניבות
 {id:"scarf",slot:"neck",name:"צעיף",cost:25,col:"#2e9e5a",draw:(c,d,l)=>`<path d="M126 146 L150 140 L158 198 L134 202 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M130 168 L154 164 M132 184 L156 180" stroke="${l}" stroke-width="6"/><path d="M136 202 v10 M143 201 v10 M150 200 v10 M157 199 v10" stroke="${d}" stroke-width="3"/><path d="M33 124 Q100 152 167 124 L169 144 Q100 172 31 144 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M62 132 L60 152 M100 140 L100 160 M138 132 L140 152" stroke="${l}" stroke-width="7"/>`},
 {id:"bow",slot:"neck",name:"פפיון",cost:10,col:"#d93a3a",draw:(c,d,l)=>`<path d="M100 140 L70 124 L70 158 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M100 140 L130 124 L130 158 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="134" r="3" fill="${l}"/><circle cx="80" cy="148" r="3" fill="${l}"/><circle cx="120" cy="134" r="3" fill="${l}"/><circle cx="120" cy="148" r="3" fill="${l}"/><rect x="92" y="132" width="16" height="16" rx="5" fill="${d}"/>`},
 {id:"pearls",slot:"neck",name:"שרשרת",cost:24,col:"#f4f1ea",draw:(c,d)=>Array.from({length:11},(_,i)=>{const x=52+i*9.6,y=132+24*(1-((x-100)/48)**2);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${c}" stroke="${shade(c,-.35)}" stroke-width="1.5"/>`;}).join("")+`<path d="${heartP(100,164)}" fill="#d93a3a" transform="translate(100 166) scale(.45) translate(-100 -166)"/>`},
 {id:"bandana",slot:"neck",name:"מטפחת",cost:18,col:"#2f6fd0",draw:(c,d,l)=>`<path d="M36 126 Q100 148 164 126 L100 196 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="148" r="4" fill="#fff"/><circle cx="120" cy="148" r="4" fill="#fff"/><circle cx="100" cy="160" r="4" fill="#fff"/><circle cx="92" cy="178" r="4" fill="#fff"/><circle cx="108" cy="178" r="4" fill="#fff"/><circle cx="64" cy="140" r="4" fill="#fff"/><circle cx="136" cy="140" r="4" fill="#fff"/>`},
 // קישוטים
 {id:"flower",slot:"side",name:"פרח ליד האוזן",cost:8,col:"#f07bb0",draw:(c)=>flowerP(164,64,10,c)},
 {id:"hairbow",slot:"side",name:"סרט לראש",cost:12,col:"#f07bb0",draw:(c,d)=>`<path d="M40 60 L18 46 L20 76 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M40 60 L62 46 L60 76 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="61" r="7" fill="${d}"/>`},
 {id:"blush",slot:"side",name:"לחיים ורודות",cost:6,col:"#f07bb0",draw:(c)=>`<ellipse cx="50" cy="114" rx="12" ry="7" fill="${c}" opacity=".55"/><ellipse cx="150" cy="114" rx="12" ry="7" fill="${c}" opacity=".55"/>`},
 // ביד
 {id:"book",slot:"hand",name:"ספר",cost:15,col:"#2f6fd0",draw:(c,d)=>`<rect x="62" y="156" width="76" height="50" rx="5" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="68" y="162" width="64" height="38" rx="3" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><text x="100" y="188" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle" font-family="Arial" direction="ltr">ABC</text><ellipse cx="62" cy="176" rx="11" ry="16" fill="#6e4a2c"/><ellipse cx="138" cy="176" rx="11" ry="16" fill="#6e4a2c"/>`},
 {id:"balloon",slot:"hand",name:"בלון",cost:12,col:"#d93a3a",draw:(c,d,l)=>`<path d="M170 150 Q190 100 180 44" stroke="#555" stroke-width="2.5" fill="none"/><ellipse cx="180" cy="12" rx="26" ry="32" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M175 44 L185 44 L180 37 Z" fill="${d}"/><ellipse cx="170" cy="0" rx="6" ry="10" fill="${l}" opacity=".8"/>`},
 {id:"icecream",slot:"hand",name:"גלידה",cost:14,col:"#f07bb0",draw:(c,d)=>`<path d="M158 150 L184 150 L171 190 Z" fill="#e2b56b" stroke="#b07f35" stroke-width="2.5" stroke-linejoin="round"/><path d="M162 158 L180 168 M178 156 L164 170" stroke="#b07f35" stroke-width="2"/><circle cx="171" cy="140" r="16" fill="${c}" stroke="${d}" stroke-width="2"/><circle cx="171" cy="122" r="5" fill="#d93a3a"/>`}
];
const COLORS=[{id:"red",c:"#d93a3a",name:"אדום"},{id:"blue",c:"#2f6fd0",name:"כחול"},{id:"green",c:"#2e9e5a",name:"ירוק"},{id:"yellow",c:"#f2c230",name:"צהוב"},
 {id:"pink",c:"#f07bb0",name:"ורוד"},{id:"purple",c:"#8a52c9",name:"סגול"},{id:"orange",c:"#f08a24",name:"כתום"},{id:"teal",c:"#1fa3a3",name:"טורקיז"},
 {id:"sky",c:"#7cc4ef",name:"תכלת"},{id:"black",c:"#333333",name:"שחור"},{id:"white",c:"#f4f1ea",name:"לבן"},{id:"gold",c:"#d4a72c",name:"זהב"}];
const COLOR_COST=6;
/** מחזיר את הלבוש של ינשופי ומכין את מבני האחסון שלו אם חסרים. */
function outfit(){
  if(!save.outfit){ save.outfit={}; const a=ACC.find(x=>x.id===save.wear); if(a) save.outfit[a.slot]=a.id; }
  save.colors=save.colors||[]; save.itemCol=save.itemCol||{}; save.owned=save.owned||[];
  return save.outfit;
}
/** הצבע הנוכחי של פריט a: הצבע שנבחר לו, או צבע ברירת המחדל. */
function colOf(a){ const cid=(save.itemCol||{})[a.id]; const k=COLORS.find(x=>x.id===cid); return k?k.c:a.col; }
/** מצייר את ינשופי כ-SVG עם הלבוש of (opt.col מחליף צבעים לצורך מדידה). */
function owlSVG(of,opt){
  opt=opt||{}; of=of||{}; const p={};
  SLOTS.forEach(s=>{ const a=ACC.find(x=>x.id===of[s.id]); if(a){ const c=(opt.col&&opt.col[a.id])||colOf(a); p[s.id]=a.draw(c,shade(c,-.32),shade(c,.5)); } });
  return `<svg class="owlsvg" viewBox="-15 -72 230 294" style="width:${opt.w||"1.25em"};height:auto" role="img" aria-label="ינשופי">${OWL_BASE}${p.neck||""}${p.hand||""}${p.eyes||""}${p.head||""}${p.side||""}</svg>`;
}
/** ינשופי לתצוגה: בשלב הביצה, כשעוד לא לבוש, מציג את הביצה, אחרת את הציור המלא. */
function petHTML(e){ const of=outfit(); const dressed=Object.values(of).some(Boolean); return (e==="🥚"&&!dressed)?e:owlSVG(of); }

/* ---- 🚪 הארון של ינשופי ---- */
let WARD={tab:"closet",slot:"head",tryItem:null,tryCol:null};
/** פותח את החנות (שהיא אותו מסך של הארון). */
function showShop(said){ showWardrobe(said); }
/** מצייר את הארון: מראה, לשוניות, פריטים לקנייה והלבשה. */
function showWardrobe(said){
  const of=outfit(), own=new Set(save.owned), w=save.wallet||0, sl=SLOTS.find(s=>s.id===WARD.slot);
  // מה רואים במראה: מה שלובש, ועוד מה שמודדים עכשיו
  const view={...of}, colOver={};
  if(WARD.tryItem){ const t=ACC.find(a=>a.id===WARD.tryItem); view[t.slot]=t.id; }
  const curId=view[WARD.slot], cur=ACC.find(a=>a.id===curId);
  if(WARD.tryCol&&cur) colOver[cur.id]=COLORS.find(k=>k.id===WARD.tryCol).c;
  const tile=(a,label,cls,click)=>`<button class="wtile ${cls}" data-act="${act(click)}">${owlSVG({[a.slot]:a.id},{w:"96px"})}<b>${a.name}</b><span>${label}</span></button>`;
  let body="";
  if(WARD.tab==="closet"){
    const items=ACC.filter(a=>a.slot===WARD.slot&&own.has(a.id));
    body = items.length
      ? `<div class="wgrid">${items.map(a=>tile(a, of[a.slot]===a.id?"✓ עליו עכשיו<br>(לחיצה: להוריד)":"ללבוש", of[a.slot]===a.id?"on":"", ()=>wearItem(a.id))).join("")}</div>`
      : `<p style="font-size:1.15em">עוד אין בארון ${sl.name}. אפשר לקנות בחנות 🛍️</p><button class="btn" data-act="${act(()=>{WARD.tab='shop';showWardrobe()})}">🛍️ לחנות</button>`;
    const worn=ACC.find(a=>a.id===of[WARD.slot]);
    if(worn){
      const mine=COLORS.filter(k=>save.colors.includes(k.id)), sel=save.itemCol[worn.id]||"";
      body+=`<h3>🎨 באיזה צבע ${worn.name}?</h3><div class="chips">
        <button class="chipb ${!sel?"on":""}" data-act="setCol('${worn.id}','')"><span class="dot" style="background:${worn.col}"></span>מקורי</button>
        ${mine.map(k=>`<button class="chipb ${sel===k.id?"on":""}" data-act="setCol('${worn.id}','${k.id}')"><span class="dot" style="background:${k.c}"></span>${k.name}</button>`).join("")}</div>
        ${mine.length<COLORS.length?`<p class="hint" style="font-size:1em">עוד צבעים אפשר לקנות בחנות 🛍️, וכל צבע שקונים מתאים לכל הבגדים.</p>`:""}`;
    }
  } else {
    const items=ACC.filter(a=>a.slot===WARD.slot);
    body=`<div class="wgrid">${items.map(a=>own.has(a.id)?tile(a,"✓ כבר בארון","on",()=>{WARD.tab='closet';wearItem(a.id)})
      :tile(a,`🌰 ${a.cost} · למדוד`, (WARD.tryItem===a.id?"try":"")+(w<a.cost?" poor":""), ()=>tryOn(a.id))).join("")}</div>`;
    const notMine=COLORS.filter(k=>!save.colors.includes(k.id));
    body+=`<h3>🎨 צבעים לקנות · 🌰 ${COLOR_COST} לכל צבע</h3>
      ${notMine.length?`<p style="margin:4px">${cur?`לחיצה על צבע מודדת אותו על ${cur.name}.`:`צבע שקונים מתאים לכל הבגדים.`}</p>
      <div class="chips">${notMine.map(k=>`<button class="chipb ${WARD.tryCol===k.id?"on":""}" data-act="tryColor('${k.id}')"><span class="dot" style="background:${k.c}"></span>${k.name}</button>`).join("")}</div>`
      :`<p>יש לך כבר את כל הצבעים! 🌈</p>`}`;
  }
  // פס מדידה: מה מודדים ומה המחיר
  let tryBar="";
  if(WARD.tab==="shop"&&WARD.tryItem){ const t=ACC.find(a=>a.id===WARD.tryItem);
    tryBar=`<div class="trybar">מודדים: <b>${t.name}</b> · 🌰 ${t.cost}<div class="row" style="margin-top:8px"><button class="btn" data-act="buyItem('${t.id}')">לקנות 🌰 ${t.cost}</button><button class="btn ghost" data-act="${act(()=>{WARD.tryItem=null;showWardrobe()})}">לא עכשיו</button></div></div>`; }
  else if(WARD.tab==="shop"&&WARD.tryCol){ const k=COLORS.find(x=>x.id===WARD.tryCol);
    tryBar=`<div class="trybar">מודדים צבע: <b>${k.name}</b> · 🌰 ${COLOR_COST}<div class="row" style="margin-top:8px"><button class="btn" data-act="buyColor('${k.id}')">לקנות 🌰 ${COLOR_COST}</button><button class="btn ghost" data-act="${act(()=>{WARD.tryCol=null;showWardrobe()})}">לא עכשיו</button></div></div>`; }
  $app.innerHTML=`<div class="card" style="text-align:center">
    <div class="mirror">${owlSVG(view,{w:"230px",col:colOver})}</div>
    ${owlSay(said||(WARD.tab==="closet"?"זה הארון שלי! 🚪 כל מה שקנית מחכה כאן. אפשר להלביש, להוריד ולהחליף צבעים כמה שרוצים.":"ברוכה הבאה לחנות 🛍️ לחיצה על בגד מודדת אותו עליי, ואז מחליטים אם לקנות."))}
    <div class="wtabs"><button class="wtab big ${WARD.tab==="closet"?"on":""}" data-act="${act(()=>{WARD.tab='closet';WARD.tryItem=null;WARD.tryCol=null;showWardrobe()})}">🚪 הארון שלי</button>
      <button class="wtab big ${WARD.tab==="shop"?"on":""}" data-act="${act(()=>{WARD.tab='shop';showWardrobe()})}">🛍️ חנות · יש לך 🌰 ${w}</button></div>
    ${tryBar}
    <div class="wtabs">${SLOTS.map(s=>`<button class="wtab ${WARD.slot===s.id?"on":""}" data-act="${act((p0)=>{WARD.slot=p0;WARD.tryCol=null;showWardrobe()}, s.id)}">${s.e} ${s.name}</button>`).join("")}</div>
    ${body}
    <div class="row" style="margin-top:14px">${save.owned.length?`<button class="btn alt" data-act="randomOutfit()">🎲 הפתעה מהארון</button>`:""}
      ${Object.values(of).some(Boolean)?`<button class="btn ghost" data-act="${act(()=>{save.outfit={};persist();showWardrobe('הורדתי הכול. ככה אני נראה בלי כלום 🦉')})}">להוריד הכול</button>`:""}
      <button class="btn alt" data-act="showNest()">🍪 לקן</button><button class="btn" data-act="goMap()">🗺️ מפה</button></div></div>`;
}
/** מלביש או מסיר פריט id. */
function wearItem(id){
  const a=ACC.find(x=>x.id===id), of=outfit(); WARD.tryItem=null; WARD.tryCol=null;
  if(of[a.slot]===id){ delete of[a.slot]; persist(); showWardrobe(`הורדתי את ${a.name}.`); return; }
  of[a.slot]=id; persist(); tone(SFX.ok||SFX.gift); showWardrobe(`${a.name}! איך אני נראה? 😊`);
}
/** קובע צבע cid לפריט id (או מבטל אותו). */
function setCol(id,cid){ outfit(); if(cid) save.itemCol[id]=cid; else delete save.itemCol[id]; persist(); showWardrobe(); }
/** מודד פריט id בלי לקנות, ומראה אותו במראה. */
function tryOn(id){ WARD.tryItem=(WARD.tryItem===id?null:id); const a=ACC.find(x=>x.id===id); if(WARD.tryItem) WARD.slot=a.slot; showWardrobe(WARD.tryItem?`מודדים ${a.name}... מה דעתך?`:null); window.scrollTo(0,0); }
/** מודד צבע cid על הפריט הנוכחי בלי לקנות. */
function tryColor(cid){ WARD.tryItem=WARD.tryItem; WARD.tryCol=(WARD.tryCol===cid?null:cid); showWardrobe(); window.scrollTo(0,0); }
/** קונה פריט id בבלוטים, אם יש מספיק בארנק. */
function buyItem(id){
  const a=ACC.find(x=>x.id===id), of=outfit();
  if((save.wallet||0)<a.cost){ tone(SFX.no); showWardrobe(`חסרים עוד ${a.cost-(save.wallet||0)} בלוטים. כל מילה שקוראים מביאה בלוט 🌰`); return; }
  save.wallet-=a.cost; save.owned.push(id); of[a.slot]=id; WARD.tryItem=null; persist(); tone(SFX.gift); confetti();
  showWardrobe(`תודה! ${a.name} כבר עליי, ונשמר גם בארון 🚪`);
}
/** קונה צבע cid בבלוטים, אם יש מספיק בארנק. */
function buyColor(cid){
  const k=COLORS.find(x=>x.id===cid), of=outfit();
  if((save.wallet||0)<COLOR_COST){ tone(SFX.no); showWardrobe(`חסרים עוד ${COLOR_COST-(save.wallet||0)} בלוטים לצבע הזה 🌰`); return; }
  save.wallet-=COLOR_COST; save.colors.push(cid); WARD.tryCol=null;
  const cur=ACC.find(a=>a.id===of[WARD.slot]); if(cur) save.itemCol[cur.id]=cid;
  persist(); tone(SFX.gift); confetti(); showWardrobe(`צבע חדש: ${k.name}! עכשיו אפשר לצבוע בו כל בגד בארון 🎨`);
}
/** מלביש את ינשופי בהרכב אקראי מהפריטים שיש לה. */
function randomOutfit(){
  const of=outfit(); save.outfit={};
  SLOTS.forEach(s=>{ const mine=ACC.filter(a=>a.slot===s.id&&save.owned.includes(a.id)); if(mine.length&&Math.random()<.8) save.outfit[s.id]=mine[Math.floor(Math.random()*mine.length)].id; });
  persist(); showWardrobe("טא-דאם! 🎲 מה דעתך על הלוק הזה?");
}

/* ---- 🎡 גלגל המזל היומי ---- */
const WHEEL=[{e:"🌰",t:"3 בלוטים",f:()=>{save.wallet=(save.wallet||0)+3;}},{e:"⭐",t:"2 כוכבים",f:()=>earn(2,true)},{e:"🌰",t:"5 בלוטים",f:()=>{save.wallet=(save.wallet||0)+5;}},
 {e:"🎁",t:"מדבקה",f:()=>giveSticker(true)},{e:"🍃",t:"4 בלוטים",f:()=>{save.wallet=(save.wallet||0)+4;}},{e:"🌰",t:"10 בלוטים",f:()=>{save.wallet=(save.wallet||0)+10;}}];
const wheelReady=()=>save.wheelDay!==todayStr();
/** מציג את גלגל המזל היומי. */
function showWheel(){
  $app.innerHTML=`<div class="card" style="text-align:center">${owlSay(wheelReady()?"🎡 <b>גלגל המזל של היום!</b> פעם ביום מסובבים ומקבלים הפתעה. כל הפרסים טובים.":"כבר סובבת היום 🙂 הגלגל מחכה לך מחר. כל יום שחוזרים, יש הפתעה.")}
    <div class="wheel" style="margin-top:16px">${WHEEL.map((p,i)=>`<div id="wh${i}"><span class="e">${p.e}</span>${p.t}</div>`).join("")}</div>
    <div class="row">${wheelReady()?`<button class="btn" id="spinb" data-act="spinWheel()">🎡 לסובב!</button>`:""}<button class="btn alt" data-act="showGames()">🎪 לגן המשחקים</button></div>
    <div class="msg" id="msg"></div></div>`;
}
/** מסובב את הגלגל (פעם ביום) ונותן את הפרס שיצא. */
function spinWheel(){
  if(!wheelReady()) return; save.wheelDay=todayStr(); persist();
  document.getElementById("spinb").disabled=true;
  const win=Math.floor(Math.random()*WHEEL.length), total=WHEEL.length*3+win; let k=0, delay=60;
  const step=()=>{ const cell=document.getElementById("wh"+(k%WHEEL.length));
    if(cell){ document.querySelectorAll(".wheel div").forEach(d=>d.classList.remove("lit")); cell.classList.add("lit"); tone([[700,0,.03]]); }
    else k=total;   // עזבו את המסך באמצע הסיבוב: מדלגים על האנימציה, והפרס עדיין ניתן
    if(k>=total){ WHEEL[win].f(); persist(); tone(SFX.gift); confetti(); setMsg(`זכית ב: ${WHEEL[win].e} ${WHEEL[win].t}! 🎉`,"good"); return; }
    k++; delay*=1.09; setTimeout(step,delay); };
  step();
}

// עוד שאלות לפינה של טולי, על החוקים של השלבים החדשים
RULE_QS.push(
 {q:"במילה <bdi>bell</bdi>, כמה פעמים שומעים ל?",o:["פעם אחת","פעמיים"],a:0,say:"bell",x:"<b>ll</b> היא ל אחת. במילים קצרות f, l, s, z מוכפלות בסוף: hill, kiss, off, buzz."},
 {q:"במילה <bdi>catch</bdi>, האם שומעים את ה-t?",o:["לא, tch = צ׳","כן, ט ואז צ׳"],a:0,say:"catch",x:"ב-<b>tch</b> ה-t שקטה. שומעים רק צ׳: catch, match, itch."},
 {q:"איך קוראים נכון את <bdi>stop</bdi>?",o:["s ו-t צמודות, בלי תנועה","אִסְטוֹפּ"],a:0,say:"stop",x:"בצירוף בהתחלה <b>אין תנועה</b> בין העיצורים. דוברי עברית וערבית נוטים להוסיף אִ או אֶ."},
 {q:"איך נשמעת ה-s במילה <bdi>dogs</bdi>?",o:["ז","ס"],a:0,say:"dogs",x:"אחרי צליל קולי כמו g, ה-s נשמעת <b>ז</b>: dogs, beds. אחרי t, p, k היא <b>ס</b>: cats, cups."},
 {q:"מה ההבדל בין <bdi>cub</bdi> לבין <bdi>cube</bdi>?",o:["ה-e הקסומה הופכת את u לארוכה: יוּ","אין הבדל"],a:0,say:"cub, cube",x:"cub = \"קַבּ\" (גור). cube = \"קְיוּבּ\" (קובייה). e אחת שקטה משנה את כל המילה."},
 {q:"במילה <bdi>boxes</bdi>, כמה הברות יש?",o:["שתיים: box-es","אחת"],a:0,say:"boxes",x:"אחרי x, s, sh, ch מוסיפים <b>es</b>, וזו הברה נוספת: box-es, dish-es."},
 {q:"במילה <bdi>this</bdi>, איפה הלשון?",o:["בין השיניים","מאחורי השיניים, כמו ד"],a:0,say:"this",x:"ב-<b>th</b> הלשון יוצאת קצת <b>בין השיניים</b>. ב-this, עם קול, כמו ذ בערבית."},
 {q:"איך נשמעת <bdi>kite</bdi>?",o:["קַייט, עם i ארוכה","קִיט, עם i קצרה"],a:0,say:"kite",x:"ה-e הקסומה הופכת את ה-i לארוכה: kit ← kite."},
 {q:"במילה <bdi>hot</bdi>, ה-o נשמעת כמו...",o:["אָ עמוקה, הפה פתוח","אוֹ עברית"],a:0,say:"hot",x:"o קצרה היא <b>אָ עמוקה</b>, כמו ב-office. הפה פתוח למטה, כמו אצל רופא."},
 {q:"במילה <bdi>cup</bdi>, ה-u נשמעת כמו...",o:["אַ קצרה ורפויה","אוּ"],a:0,say:"cup",x:"u קצרה היא <b>אַ רפויה</b>, כמו ב-umbrella. cup = \"קַאפּ\"."},
 {q:"כמה צלילים יש במילה <bdi>ship</bdi>?",o:["שלושה: sh, i, p","ארבעה"],a:0,say:"ship",x:"4 אותיות אבל <b>3 צלילים</b>, כי sh הוא צליל אחד."},
 {q:"כמה צלילים יש במילה <bdi>duck</bdi>?",o:["שלושה: d, u, ck","ארבעה"],a:0,say:"duck",x:"ck היא ק אחת, ולכן יש <b>3 צלילים</b>: ד, אַ, ק."},
 {q:"איזו מילה מתחרזת עם <bdi>cat</bdi>?",o:["hat","cut","cot"],a:0,say:"cat, hat",x:"מילים מתחרזות כשיש להן <b>אותה תנועה ואותו סוף</b>: cat, hat, bat, mat."},
 {q:"איזו מילה מתחרזת עם <bdi>pen</bdi>?",o:["ten","pan","pin"],a:0,say:"pen, ten",x:"pen ו-ten: אותה e, אותו סוף. pan ו-pin רק נראות דומות."},
 {q:"איזו מילה מתחרזת עם <bdi>pig</bdi>?",o:["big","bag","peg"],a:0,say:"pig, big",x:"pig ו-big: אותה i ואותה g בסוף."},
 {q:"איזו מילה מתחרזת עם <bdi>sun</bdi>?",o:["fun","fan","fin"],a:0,say:"sun, fun",x:"sun ו-fun: אותה u, כמו ב-umbrella."},
 {q:"איזו תנועה יש באמצע של <bdi>bed</bdi>?",o:["e","a","i"],a:0,say:"bed",x:"bed = מיטה, עם e כמו ב-elephant. bad = רע, עם a. bid = הצעה, עם i."},
 {q:"איזו תנועה יש באמצע של <bdi>hut</bdi>?",o:["u","a","o"],a:0,say:"hut",x:"hut = בקתה, עם u כמו ב-umbrella."},
 {q:"מה ההבדל בין <bdi>ship</bdi> לבין <bdi>chip</bdi>?",o:["ש מול צ׳","אין הבדל"],a:0,say:"ship, chip",x:"sh = ש (ספינה), ch = צ׳ (צ׳יפס). אות אחת משנה את כל המילה."},
 {q:"במילה <bdi>white</bdi>, איך נשמעת ה-wh?",o:["וו, כמו w","ו ואחריה ה"],a:0,say:"white",x:"<b>wh</b> נשמעת בדיוק כמו w: when, which, white. את ה-h כמעט לא שומעים."},
 {q:"במילה <bdi>hand</bdi>, מה שומעים בסוף?",o:["גם נ וגם ד","רק נ"],a:0,say:"hand",x:"בצירוף בסוף אומרים את <b>שתי</b> האותיות: ha-n-d. לא לבלוע את ה-d."},
 {q:"מה ההבדל בין <bdi>hop</bdi> לבין <bdi>hope</bdi>?",o:["ב-hope ה-o ארוכה, אוֹוּ","אין הבדל"],a:0,say:"hop, hope",x:"hop = לקפץ, o קצרה ועמוקה. hope = תקווה, ה-e הקסומה הופכת את ה-o לארוכה."}
);
GRAMMAR.push(
 {s:"___ apple",o:["a","an"],a:1,p:"🍎",x:"apple מתחילה בתנועה, לכן <b>an</b> apple."},
 {s:"___ orange",o:["a","an"],a:1,p:"🍊",x:"orange מתחילה בתנועה, לכן <b>an</b> orange."},
 {s:"___ banana",o:["a","an"],a:0,p:"🍌",x:"banana מתחילה בעיצור b, לכן <b>a</b> banana."},
 {s:"___ owl",o:["a","an"],a:1,p:"🦉",x:"owl מתחילה בתנועה, לכן <b>an</b> owl. כמו ינשופי!"},
 {s:"___ bus",o:["a","an"],a:0,p:"🚌",x:"bus מתחילה בעיצור, לכן <b>a</b> bus."},
 {s:"___ elephant",o:["a","an"],a:1,p:"🐘",x:"elephant מתחילה בתנועה, לכן <b>an</b> elephant."},
 {s:"The sun ___ hot.",o:["is","are"],a:0,p:"☀️",x:"שמש <b>אחת</b>, לכן <b>is</b>."},
 {s:"We ___ friends.",o:["am","is","are"],a:2,p:"👭",x:"עם <b>we</b> (אנחנו) תמיד <b>are</b>."},
 {s:"They ___ happy.",o:["am","is","are"],a:2,p:"😊😊",x:"עם <b>they</b> (הם, הן) תמיד <b>are</b>."},
 {s:"It ___ a dog.",o:["am","is","are"],a:1,p:"🐶",x:"עם he, she, it תמיד <b>is</b>."},
 {s:"I ___ not sad.",o:["am","is","are"],a:0,p:"🙂",x:"I תמיד עם <b>am</b>, גם במשפט עם not: I am not sad."},
 {s:"one fox, two ___",o:["foxs","foxes"],a:1,p:"🦊🦊",x:"fox נגמרת ב-x, לכן <b>es</b>: foxes."},
 {s:"one bus, two ___",o:["buss","buses"],a:1,p:"🚌🚌",x:"bus נגמרת ב-s, לכן <b>es</b>: buses."},
 {s:"one egg, two ___",o:["eggs","egges"],a:0,p:"🥚🥚",x:"egg נגמרת ב-g, לכן מוסיפים רק <b>s</b>."},
 {s:"one child, two ___",o:["childs","children"],a:1,p:"🧒🧒",x:"יוצאת דופן! child ← <b>children</b>. את זה זוכרים בעל פה."},
 {s:"one foot, two ___",o:["foots","feet"],a:1,p:"🦶🦶",x:"יוצאת דופן! foot ← <b>feet</b>. ה-oo הופכת ל-ee."},
 {s:"Yesterday I ___ my mom.",o:["help","helped"],a:1,p:"🤗",x:"yesterday = עבר, לכן מוסיפים <b>ed</b>: helped."},
 {s:"Look! He is ___ .",o:["jump","jumping"],a:1,p:"🤸",x:"<b>is + ing</b> = קורה עכשיו: he is jumping."},
 {s:"She ___ a cat.",o:["have","has"],a:1,p:"🐱",x:"she עם <b>has</b>."},
 {s:"We ___ a big house.",o:["has","have"],a:1,p:"🏠",x:"we עם <b>have</b>."},
 {s:"Kim has a hat. It is ___ hat.",o:["his","her"],a:1,p:"👒",x:"של אישה או ילדה: <b>her</b>. של גבר: his."},
 {s:"Dan has a dog. It is ___ dog.",o:["his","her"],a:0,p:"🐶",x:"של גבר או ילד: <b>his</b>."},
 {s:"I can ___ .",o:["sing","sings"],a:0,p:"🎤",x:"אחרי <b>can</b> הפועל בלי תוספת: can sing."},
 {s:"She ___ every day.",o:["swim","swims"],a:1,p:"🏊",x:"she בהווה: מוסיפים <b>s</b> לפועל: she swims."},
 {s:"There ___ a cat on the bed.",o:["is","are"],a:0,p:"🐱🛏️",x:"<b>there is</b> = יש (אחד). there are = יש (הרבה)."},
 {s:"There ___ two cats on the bed.",o:["is","are"],a:1,p:"🐱🐱🛏️",x:"שני חתולים, לכן <b>there are</b>."}
);
PYRAMIDS.push(
 {l:["A hen","A red hen","A red hen sits","A red hen sits on ten eggs."],cue:"A red hen / sits / on ten eggs.",he:"תרנגולת אדומה יושבת על עשר ביצים."},
 {l:["The bus","The big bus","The big bus stops","The big bus stops at the shop."],cue:"The big bus / stops / at the shop.",he:"האוטובוס הגדול עוצר ליד החנות."},
 {l:["A fox","A fox and a dog","A fox and a dog run","A fox and a dog run in the sun."],cue:"A fox and a dog / run / in the sun.",he:"שועל וכלב רצים בשמש."},
 {l:["Pam","Pam has","Pam has a bag","Pam has a bag and a hat."],cue:"Pam has / a bag / and a hat.",he:"לפאם יש תיק וכובע."},
 {l:["The pup","The wet pup","The wet pup gets","The wet pup gets a hug."],cue:"The wet pup / gets a hug.",he:"הגור הרטוב מקבל חיבוק."},
 {l:["Six","Six kids","Six kids sit","Six kids sit in the van."],cue:"Six kids / sit / in the van.",he:"שישה ילדים יושבים בטנדר."},
 {l:["The frog","The frog can","The frog can jump","The frog can jump and swim."],cue:"The frog / can jump / and swim.",he:"הצפרדע יודעת לקפוץ ולשחות."},
 {l:["Rose","Rose is","Rose is at home","Rose is at home with her dog."],cue:"Rose is at home / with her dog.",he:"רוז בבית עם הכלב שלה."},
 {l:["Ted","Ted and Meg","Ted and Meg get","Ted and Meg get a red pen."],cue:"Ted and Meg / get / a red pen.",he:"טד ומג מקבלים עט אדום."},
 {l:["The bug","The bug is","The bug is in","The bug is in the cup!"],cue:"The bug / is in / the cup!",he:"החרק בתוך הכוס!"}
);
;
/* ---- js/13-tuli-bridge.js ---- */
/* 13-tuli-bridge.js: המשימה הנוכחית, הילוך איטי והפינה של טולי, ופתיחת מהמילה לפסקה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ==================================================================
   🐛 טולי התולעת: עוזרת כשנתקעים, ופינה משלה עם שאלות על חוקי הקריאה
   ================================================================== */
SISTERS.tuli = {name:"טולי", acc:"", bg:"#e4f5dc", face:"🐛", what:"התולעת של החוקים"};
GAMES.unshift({id:"bridge",e:"📖",name:"מהמילה לפסקה",sis:"zrima",run:"showBridge()",d:"קוראים סיפורים, מכתבים ומודעות צעד אחר צעד, ועונים על שאלות."});
GAMES.push({id:"tuli",e:"🐛📜",name:"הפינה של טולי",sis:"tuli",run:"startTuliQuiz()",d:"שאלות קצרות על חוקי הקריאה, עם פרס."});
/** בועת דיבור של טולי התולעת עם הטקסט html. */
function tuliSay(html){ return `<div class="say"><div class="owl">🐛</div><div class="bubble" style="background:#eaf7e4;border-color:#bfe3b0"><b>טולי:</b> ${html}</div></div>`; }
/** העולם הגבוה ביותר שהתחילה. */
function maxWorld(){ const ls=learnedLevelsAll(); return ls.length?Math.max(...ls.map(L=>L.world)):0; }

/* ---- מה המשימה שמולך עכשיו, כדי שטולי תדע במה לעזור ---- */
let ACTIVE=null, lastSpoken="", tuliMiss=0, tuliKey="", tuliPeeked="";
{ const sp=speak; speak=function(t,r,cb){ if(t && !/\s/.test(t.trim())) lastSpoken=t.trim(); return sp(t,r,cb); }; }
/** מה המשימה שמולה עכשיו (מילה, משפט או הסבר), כדי שטולי תדע במה לעזור. */
function tuliTarget(){
  try{
    if(ACTIVE==="level" && S){ const st=S.steps[S.i];
      if(st.t==="word") return {w:st.w[0]};
      if(st.t==="listen") return {w:st.q[0]};
      if(st.t==="ladder") return {w:S.L.ladder[S.li2]};
      if(st.t==="read") return {s:st.r[0], he:st.r[1]};
      if(st.t==="para") return {s:S.L.para[S.pi][0], he:S.L.para[S.pi][1]};
      return {rule:S.L.rule, ruleShort:ruleShort(S.L)};
    }
    if(ACTIVE==="grammar" && GR && GR.qs && GR.qs[GR.i]) return {x:GR.qs[GR.i].x, rule:GR.topic&&GR.topic.rule, ruleShort:grammarShort(GR.topic)};
    if(ACTIVE==="tuli" && TQ && TQ.qs[TQ.i]) return {x:TQ.qs[TQ.i].x, say:TQ.qs[TQ.i].say};
    if(ACTIVE==="bridge" && BR) return brTarget();
    if(ACTIVE==="qz" && QZ && QZ.items[QZ.i]) return {tip:(QZ.items[QZ.i].tip||QZ.intro||"קראי שוב לאט, ונסי לפסול קודם את התשובות שבטוח לא נכונות.")+(QZ.items[QZ.i].hint?"<br>"+QZ.items[QZ.i].hint:"")};
    if(ACTIVE==="simfile" && SIM && SIM.it) return {tip:"הסתכלי על האותיות הצהובות: הן מה שמבדיל בין המילים. לא בטוחה? לחצי על 🔊 ושמעי. טעות היא רק ניסיון 🙂"};
    if(ACTIVE==="nonsense" && NWS && NWS.ws[NWS.i]) return {w:NWS.ws[NWS.i]};
    // נחשים וסולמות: המילה שמולך עכשיו (ולא המילה הקודמת שהושמעה)
    if(ACTIVE==="startSL" && SLG){
      if(SLG.phase==="snake" && SLG.st) return {w:SLG.st};
      if(SLG.phase==="read") return {w:slWord()};
      return {tip:"עכשיו הקובייה מתגלגלת או שזה התור של ינשופי. כשתופיע המילה הבאה שלך, אפשר לקרוא לי שוב, ואעזור בדיוק עם המילה הזו 🐛"};
    }
    if(ACTIVE==="startPyramid" && PY && PY.p) return {s:PY.p.l[PY.line]||PY.p.l[PY.p.l.length-1], he:PY.line>=PY.p.l.length-1?PY.p.he:""};
    if(ACTIVE==="chant" && CH) return {s:CH.c.lines[CH.mode==="echo"?CH.li:0][0], he:CH.c.lines[CH.mode==="echo"?CH.li:0][1]};
    if(ACTIVE==="cards" && FC && FC.deck[FC.i]) return {tip:"לא זוכרת? זה בסדר גמור, בשביל זה יש כרטיסיות. קראי את המשפט לאט, ונסי לנחש מההקשר. אחר כך הפכי את הכרטיס ולחצי <b>עוד לא</b>, והמילה תחזור אלייך מחר."};
    if(ACTIVE==="letters" && LG && LG.items[LG.i]){ const it=LG.items[LG.i];
      return {tip:[ "הקשיבי שוב לשם של האות 🔊. בתחנת האותיות אפשר לראות את השם של כל אות, ולחזור לכאן.",
        "רוב האותיות הקטנות דומות לגדולות שלהן. אלה שונות: <bdi class='en'>A a, B b, D d, E e, G g, Q q, R r</bdi>. שימי לב לצורה.",
        it.x, "אמרי את המילה לאט, ושימי לב רק לצליל הראשון. אחר כך חפשי את האות שעושה את הצליל הזה."][LG.k] }; }
    if(lastSpoken) return {w:lastSpoken.toLowerCase()};
  }catch(e){}
  return {};
}
/** השלב שבו נלמדת המילה w. */
function levelOfWord(w){ return LEVELS.find(L=>L.ready && (L.words||[]).some(x=>x[0]===w)); }
function autoCue(s){ // משפט בלי חלוקה: חלקים של 2-3 מילים
  if(s.includes("/")) return s.split(/\s*\/\s*/);
  const ws=s.split(" "), out=[]; let cur=[];
  ws.forEach((w,i)=>{ cur.push(w); if(cur.length>=3 || /[,.!?]$/.test(w) || (cur.length>=2 && /^(and|but|in|on|at|to|with|the|a|of)$/i.test(ws[i+1]||""))){ out.push(cur.join(" ")); cur=[]; } });
  if(cur.length) out.push(cur.join(" ")); return out;
}
/* הקראה בהילוך איטי: כל צליל לבד, החלק שנשמע מודגש, ואז המילה לאט ואז רגיל */
const SLOW_C = {b:"buh",c:"kuh",k:"kuh",ck:"kuh",d:"duh",f:"fff",ff:"fff",ph:"fff",g:"guh",h:"huh",j:"juh",l:"luh",ll:"luh",m:"mmm",n:"nnn",
  p:"puh",r:"ruh",s:"sss",ss:"sss",t:"tuh",v:"vuh",w:"wuh",wh:"wuh",x:"ks",y:"yuh",z:"zzz",zz:"zzz",qu:"kwuh",sh:"shh",ch:"chuh",tch:"chuh",
  th:"thuh",ng:"ng",nk:"nk",dge:"juh",kn:"nnn",wr:"ruh",mb:"mmm",gh:"guh"};
const SLOW_SHORT = {a:"aa",e:"eh",i:"ih",o:"ah",u:"uh"};
const SLOW_LONG = {a:"ay",e:"ee",i:"eye",o:"oh",u:"you"};
const SLOW_VT = {ee:"ee",ea:"ee",ai:"ay",ay:"ay",oa:"oh",oe:"oh",ow:"oh",ie:"eye",igh:"eye",eigh:"ay",oo:"oo",ew:"oo",ue:"oo",
  ar:"ar",or:"or",er:"er",ir:"er",ur:"er",oi:"oy",oy:"oy",ou:"ow",aw:"aw",au:"aw",all:"all",alk:"awk",air:"air",are:"air",ear:"ear",ey:"ee",
  ture:"cher",tion:"shun",sion:"zhun"};
function slowParts(w){ // לכל חלק: מה להשמיע, או null אם הוא שקט
  const cs=chunk(w), n=cs.length, mg=magicIdx(cs);
  return cs.map((c,i)=>{
    if(mg.length && i===mg[1]) return null;
    if(mg.length && i===mg[0]) return SLOW_LONG[c]||c;
    if(c==="e" && i===n-1 && n>=3 && !/[aeiouy]/.test(cs[i-1])) return null;
    if(c==="y" && i===n-1 && i>0) return cs.slice(0,i).some(x=>/[aeiou]/.test(x)) ? "ee" : "eye";
    if(/^[aeiou]$/.test(c) && i===n-1 && n<=3) return SLOW_LONG[c];
    if(c==="c" && /^[eiy]/.test(cs[i+1]||"")) return "sss";
    if(c.length===2 && c[0]===c[1] && SLOW_C[c[0]]) return SLOW_C[c[0]]; // אות כפולה = צליל אחד
    return SLOW_VT[c] || SLOW_SHORT[c] || SLOW_C[c] || c;
  });
}
let slowTok=0, phAudio=null;
/** משמיע הקלטה של צליל בודד t ומיד אחריה קורא ל-cb. */
function playPhoneme(t, cb){
  if(phAudio){ try{phAudio.pause();}catch(e){} }
  phAudio=new Audio(PH_WAV[t]); phAudio.onended=cb; phAudio.onerror=cb;
  const p=phAudio.play(); if(p&&p.catch) p.catch(cb);
}
/** הקראה צליל אחרי צליל או הברה אחרי הברה, כשכל חלק מודגש בזמן שנשמע. */
function speakSlow(w, btn){
  const tok=++slowTok, card=btn && btn.closest(".card");
  const syl=card && card.querySelector(".syls"), box=card && card.querySelector(".chunks");
  let els=[], says=[];
  if(syl){ els=[...syl.querySelectorAll(".syl")]; says=els.map(e=>e.classList.contains("sc")?"uh":e.childNodes[0].textContent); }
  else if(!IRREG[w]){ says=slowParts(w); els=box?[...box.querySelectorAll(".ch")]:[]; if(els.length!==says.length) els=[]; }
  const mark=k=>els.forEach((e,j)=>e.classList.toggle("now", k==="all" || j===k));
  const say=(t,r,cb)=>{ let done=false; const f=()=>{ if(!done){done=true; if(tok===slowTok) cb();} };
    speak(t,r,f); setTimeout(f, 2600+t.length*250); };
  // צליל בודד: הקלטה אמיתית של הצליל עצמו (בלי ״אה״ שהקול הממוחשב מוסיף). אם אין הקלטה, חוזרים לקול הרגיל
  const sound=(t,cb)=>{ if(syl || typeof PH_WAV==="undefined" || !PH_WAV[t]){ say(t,0.6,cb); return; }
    let done=false; const f=()=>{ if(!done){done=true; if(tok===slowTok) cb();} };
    try{ speechSynthesis.cancel(); playPhoneme(t,f); }catch(e){ f(); } setTimeout(f,1500); };
  const finish=()=>{ mark("all"); setTimeout(()=>{ if(tok!==slowTok) return;
      say(w,0.5,()=>setTimeout(()=>{ if(tok!==slowTok) return; say(w,0.9,()=>mark(-1)); },700)); },500); };
  const step=k=>{
    if(tok!==slowTok) return;
    while(k<says.length && !says[k]) k++;
    if(k>=says.length){ finish(); return; }
    mark(k); sound(says[k],()=>setTimeout(()=>step(k+1),450));
  };
  // צליל אחרי צליל (בלי הברות) משתמש בהקלטות, והן נטענות כאן לפי דרישה (13b-phoneme-loader.js). אם לא הגיעו, sound חוזר לקול הרגיל
  if(!says.length) finish(); else if(syl) step(0); else withPhonemeRecordings(()=>step(0));
}
/** תוכן העזרה של טולי למשימה tg: מילה (צלילים, פירוש, חוק) או משפט. */
function tuliHelpHTML(tg){
  let h="";
  if(tg.w){
    const w=tg.w.replace(/[^a-z]/gi,"").toLowerCase(), L=levelOfWord(w), he=heOf(w);
    const v=(w.match(/[aeiou]/)||[])[0];
    h+=tuliSay(`בואי נפרק את <bdi class="en">${w}</bdi> לאט, צליל אחרי צליל. מתחת לכל חלק כתוב איך הוא נשמע.`);
    const syls=L&&(L.words.find(x=>x[0]===w)||[])[2];
    if(!syls) prefetchPhonemeRecordings(); // בלי חלוקה להברות, "לאט מאוד" משתמש בהקלטות: מתחילים לטעון אותן עכשיו
    h+=syls ? sylHTML(syls) : chunksHTML(w, L?L.focus:(v||""), true);
    h+=`<div class="row"><button class="btn alt" data-act="speakSlow('${w}',this)">🐢 לאט מאוד, צליל אחרי צליל</button><button class="btn ghost" data-act="${act((p0)=>{slowTok++;speak(p0,0.9)}, w)}">🔊 רגיל</button></div>`;
    if(he) h+=`<div class="arbox" style="font-size:1.2em;text-align:center"><b>פירוש:</b> ${he}</div>`;
    if(L) h+= ruleShort(L) ? `<div class="arbox"><b>החוק שעוזר כאן:</b><br>${ruleShort(L)}</div>${moreBox(`<b>מהשלב ${bidiT(L.title)}:</b><br>${L.rule}`)}`
      : `<div class="arbox"><b>החוק שעוזר כאן</b>, מהשלב ${bidiT(L.title)}:<br>${L.rule}</div>`;
    else if(v && ANCHOR[v]) h+=`<div class="arbox">התנועה כאן היא <bdi class="en">${v}</bdi>, כמו ב-<bdi class="en">${ANCHOR[v][0]}</bdi>. <button class="tiny" data-act="speak('${ANCHOR[v][0]}',0.6)">🔊</button></div>`;
  } else if(tg.s){
    const parts=autoCue(tg.s), clean=tg.s.replace(/\s*\/\s*/g," ");
    h+=tuliSay("משפט מתערבל? קוראים <b>חלק אחד</b>, עוצרים, ואז החלק הבא. לחיצה על חלק משמיעה אותו.");
    h+=`<div class="cue">${parts.map(p=>`<span data-act="${act((p0)=>{speak(p0,0.6)}, p.replace(/`/g,""))}" style="cursor:pointer">${p}</span>`).join(" ")}</div>`;
    h+=`<div class="row"><button class="btn alt" data-act="speak(\`${clean}\`,0.55)">🐢 כל המשפט לאט</button></div>`;
    if(tg.he) h+=`<div class="arbox" style="font-size:1.15em"><b>פירוש:</b> ${tg.he}</div>`;
    if(tg.extra) h+=tg.extra;
  } else if(tg.x){
    h+=tuliSay(tg.x)+(tg.say?`<div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.6)}, tg.say.replace(/'/g,""))}">🔊 להקשיב</button></div>`:"");
    if(tg.rule) h+= tg.ruleShort ? `<div class="arbox"><b>החוק:</b> ${tg.ruleShort}</div>${moreBox(tg.rule)}` : `<div class="arbox"><b>החוק:</b> ${tg.rule}</div>`;
  } else if(tg.tip){ h+=tuliSay(tg.tip);
  } else {
    h+=tuliSay("אני כאן 🐛 אפשר להקשיב שוב 🔊, לקרוא לאט, או לדלג. אין לחץ.");
  }
  return h;
}
/** פותח את חלון העזרה של טולי למשימה הנוכחית. */
function tuliHelp(){
  closePeek();
  const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card" style="max-width:640px;text-align:right;background:#fbfff8;border-color:#bfe3b0">${tuliHelpHTML(tuliTarget())}
    <div class="row"><button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">תודה טולי, ממשיכה 💚</button></div></div>`;
  d.onclick=e=>{ if(e.target===d) d.remove(); };
  document.body.appendChild(d);
}
/** סוגר את חלון ההצצה של טולי אם פתוח. */
function closePeek(){ const p=document.querySelector(".tulipeek"); if(p) p.remove(); }
/** פותח חלון קצר "ינשופי נתקע?" שמציע לקרוא לטולי, ונסגר מעצמו אחרי 14 שניות. */
function tuliPeek(){
  closePeek();
  const p=document.createElement("div"); p.className="tulipeek";
  p.innerHTML=`<div style="display:flex;gap:10px;align-items:center"><span style="font-size:2.4em">🦉</span><div><b>ינשופי נתקע?</b><br>בואי נקרא לטולי התולעת שתעזור 🐛</div></div>
    <div class="row" style="margin-top:10px"><button class="btn alt" data-act="tuliHelp()">🐛 לקרוא לטולי</button><button class="btn ghost" data-act="closePeek()">לא צריך</button></div>`;
  document.body.appendChild(p);
  setTimeout(()=>{ if(p.isConnected) p.remove(); }, 14000);
}
// כל טעות: אם זו הטעות השנייה באותה משימה, טולי מציעה עזרה (פעם אחת לכל משימה)
{ const b0=bad; bad=function(){ b0();
    if(!ACTIVE || ACTIVE==="tuli") return;
    const k=JSON.stringify(tuliTarget());
    if(k===tuliKey) tuliMiss++; else { tuliKey=k; tuliMiss=1; }
    if(tuliMiss>=2 && tuliPeeked!==k){ tuliPeeked=k; setTimeout(tuliPeek,600); }
  }; }

/* ---- 🐛📜 הפינה של טולי ---- */
/** מאגר שאלות טולי: שאלות החוקים הישנות ושאלות הפינה החדשות, עם העולם של כל שאלה. */
function tuliPool(){
  const extra=(window.TULI_QS||[]);
  const old=RULE_QS.map(q=>Object.assign({w:/קסומה|cape|kite|hope|cube|gym|city|happy|my<|y בסוף/.test(q.q+q.x)?3:/know|phone|ph/.test(q.q)?8:/read|said|rid/.test(q.q)?4:1},q));
  return old.concat(extra);
}
let TQ=null;
/** כרטיס הפינה של טולי במפה. */
function tuliCard(){
  return `<div class="card" style="background:#f3fbef;border-color:#bfe3b0">${tuliSay("שלום! אני <b>טולי התולעת</b> 🐛 אני גרה בין הספרים של ינשופי ויודעת את כל חוקי הקריאה. בפינה שלי יש שאלות קצרות: נכון או לא נכון, ובחירה מתוך ארבע. ובכל תרגיל, אם נתקעים, אפשר ללחוץ עליי למטה בצד 🐛")}
    <div class="row"><button class="btn alt" data-act="startTuliQuiz()">🐛📜 לפינה של טולי</button></div></div>`;
}
/** מתחיל חידון טולי: 8 שאלות על חוקי הקריאה לפי מה שלמדה. */
function startTuliQuiz(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const mw=maxWorld(), pool=tuliPool().filter(q=>(q.w||0)<=mw+1);
  TQ={qs:freshPick("tuli",pool,8,q=>q.q),i:0,good:0,run:0,tried:false};
  drawTuli();
}
/** מצייר את השאלה הנוכחית בחידון טולי, ובסופו את הסיכום. */
function drawTuli(){
  if(TQ.i>=TQ.qs.length){ gameEnd("tuli","startTuliQuiz()",TQ.good,TQ.qs.length,`<p>${tuliSay("כל שאלה כזאת מחזקת את החוקים בראש, וכשהם בראש, הקריאה נעשית קלה יותר.")}</p>`); return; }
  const q=TQ.qs[TQ.i]; TQ.tried=false;
  let opts, kind;
  if(q.tf){ kind="נכון או לא נכון?"; opts=[[0,"✔ נכון"],[1,"✘ לא נכון"]]; }
  else { kind=q.o.length>=4?"בחירה מתוך ארבע":"בחירה"; opts=shuffle(q.o.map((o,i)=>[i,o])); }
  const enOpt = o=>/^[A-Za-z0-9 ,.'-]+$/.test(o);
  $app.innerHTML=gameTop("tuli","הפינה של טולי",TQ.i,TQ.qs.length)+`<div class="card">
    <span class="qtype">${kind}</span>
    ${tuliSay(q.q.includes("<")?q.q:bidiT(q.q))}
    ${q.say?`<div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.6)}, q.say.replace(/'/g,""))}">🔊 להקשיב</button></div>`:""}
    <div class="row">${opts.map(([i,o])=>`<button class="opt ${q.tf?"tf":""} ${enOpt(o)?"en":""}" data-act="tuliPick(this,${i})">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  window.scrollTo(0,0);
}
/** תשובה בחידון טולי: אם i נכונה מסמן ונותן פרס, ובשגויה מסביר. */
function tuliPick(b,i){
  const q=TQ.qs[TQ.i];
  if(i===q.a){
    b.classList.add("right");
    if(!TQ.tried){ TQ.good++; TQ.run++; earn(1);
      if(TQ.run%4===0){ save.wallet=(save.wallet||0)+2; persist(); setTimeout(()=>toast("🍃 טולי הביאה עלה של בונוס: +2 🌰"),400); } }
    setMsg(praise()+"<br><span style='font-weight:normal'>"+q.x+"</span>","good");
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{TQ.i++;drawTuli()})}">הבא ←</button>`;
  } else {
    b.classList.add("wrong"); b.disabled=true; TQ.tried=true; TQ.run=0; bad();
    setMsg("לא בדיוק. טולי מסבירה:<br><span style='font-weight:normal'>"+q.x+"</span><br>נסי שוב 🙂","soft");
  }
}

/* ==================================================================
   📖 מהמילה לפסקה: חימום מילים → צירופים → משפט שגדל → שורה אחת בכל פעם → פסקה שלמה → שאלות
   ================================================================== */
const BR_STEPS=["חימום מילים","צירופים","משפט שגדל","משפט אחרי משפט","כל הפסקה","שאלות"];
let BR=null;
/** הגדרות הקריאה האישיות (גובה שורה, רווחים, חלון ומקטעים), עם ברירת מחדל. */
function rs(){ save.rs=save.rs||{lh:2.1,ws:.3,ls:.03,win:"dim",cue:true}; return save.rs; }
/** מחיל את הגדרות הקריאה על העיצוב של הדף. */
function applyRS(){ const r=rs(), d=document.documentElement.style; d.setProperty("--lh",r.lh); d.setProperty("--ws",r.ws+"em"); d.setProperty("--ls",r.ls+"em"); }
applyRS();
const txPlain = s=>s.replace(/\s*\/\s*/g," ").replace(/\s+/g," ").trim();
const txWords = s=>txPlain(s).split(" ");
const cleanW = w=>w.toLowerCase().replace(/[^a-z']/g,"").replace(/^'+|'+$/g,"");
/** נתוני הקריאה השמורים של טקסט id, או ריק אם עוד לא נקרא. */
function txDone(id){ return (save.tx||{})[id]; }
/** כרטיס "מהמילה לפסקה" במפה, עם מספר הטקסטים שעוד לא נקראו. */
function bridgeCard(){
  const T=window.TEXTS||[], mw=maxWorld(), fit=T.filter(t=>t.w<=mw), nd=fit.filter(t=>!txDone(t.id)).length;
  return `<div class="card" style="background:linear-gradient(135deg,#e3f6e9,#fff8e8);border-color:#b5e0c4">${sisSay("zrima",`<b>📖 מהמילה לפסקה</b> · ${T.length} טקסטים מסוגים שונים: סיפורים, מכתבים, מודעות, כתבות, שירים. קוראים בשקט, צעד אחר צעד: קודם המילים, אחר כך חלקים קטנים, ורק בסוף כל הפסקה. ${nd?`<b>${nd} טקסטים מתאימים לך עכשיו.</b>`:""}`)}
    <div class="row"><button class="btn alt" data-act="showBridge()">📖 לטקסטים</button><button class="btn ghost" data-act="showRS()">⚙️ איך נוח לי לקרוא</button></div></div>`;
}
/** אריח של טקסט ברשימה: סוג, כותרת וסימון אם כבר נקרא. */
function txTile(t,mode){
  const ty=(window.TEXT_TYPES||{})[t.type]||["📄",""], d=txDone(t.id), m=mode==="steps"?"steps":"full";
  return `<button class="txt ${d?"done":""}" data-act="startText('${t.id}','${m}')"><span>${ty[0]} <b>${ty[1]}</b> · ${t.s.length} משפטים ${d?"· ✓ נקרא":""}</span>
    <bdi class="en">${t.t}</bdi><span>${t.he}</span></button>`;
}
// שני מסכים עם אותה רשימה: "טקסטים" (טקסט מלא ואז שאלות) ו"מהמילה לפסקה" (שש מדרגות, במשחקים)
function textsList(mode){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const full=mode!=="steps", me=full?"showTexts()":"showBridge()", tile=t=>txTile(t,full?"full":"steps");
  const T=window.TEXTS||[], mw=maxWorld();
  const fit=T.filter(t=>t.w<=mw), next=fit.filter(t=>!txDone(t.id));
  let h=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">${full?"טקסטים":"מהמילה לפסקה"}</span><button class="small" data-act="showRS('${me}')">⚙️ הגדרות קריאה</button></div>
    <div class="card">${sisSay("zrima",full
      ?"כאן קוראים טקסטים אמיתיים: <b>קודם הטקסט כולו, ואחריו שאלות.</b> אפשר להקשיב, להקליט את עצמך, ולשאול את טולי על מילה או משפט."
      :"כאן קוראים טקסטים אמיתיים, <b>בשש מדרגות</b>: חימום מילים, צירופים קטנים, משפט שגדל, משפט אחרי משפט כשרק השורה שלך גלויה, כל הפסקה, ושאלות על הטקסט. אפשר לדלג על מדרגה כשמרגישים בטוחים.")}
      ${full?`<div class="row"><button class="btn ghost" data-act="showBridge()">👣 לקרוא צעד אחר צעד (מהמילה לפסקה)</button></div>`:""}</div>`;
  if(next.length) h+=`<h3>✨ מתאים לך עכשיו</h3><div class="txlist">${next.slice(0,6).map(tile).join("")}</div>`;
  for(const wi of [0,0.5,1,2,3,4,5,6,7,8,9,10,11,12,13]){
    const list=T.filter(t=>t.w===wi); if(!list.length) continue;
    const ch=CHAPTERS.find(c=>c.w===wi), wn=ch?`${ch.e} ${ch.t}`:(WORLDS[wi]||"");
    h+=`<div class="wbar" style="background:${WORLD_COLORS[wi]||"#f1ecff"}">${wn}${wi>mw?" · מתקדם יותר":""}</div><div class="txlist">${list.map(tile).join("")}</div>`;
  }
  h+=`<div class="row"><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div>`;
  $app.innerHTML=h; window.scrollTo(0,0);
}
/** מציג את רשימת הטקסטים של "מהמילה לפסקה" (שש מדרגות). */
function showBridge(){ textsList("steps"); }
/** מציג את רשימת הטקסטים לקריאה מלאה. */
function showTexts(){ textsList("full"); }
;
/* ---- js/13b-phoneme-loader.js ---- */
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
;
/* ---- js/14-reading-text.js ---- */
/* 14-reading-text.js: הגדרות קריאה וטקסטים.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- הגדרות קריאה ---- */
/** חלון הגדרות הקריאה: גובה שורה, רווחים, חלון וקווי מקטעים. */
function showRS(back){
  const r=rs(); BR_back=back||BR_back||"showBridge()";
  const row=(label,key,vals)=>`<div class="rsrow"><b>${label}</b>${vals.map(([v,t])=>`<button class="rsopt ${r[key]===v?"on":""}" data-act="${act(()=>{rs()[key]=v;persist();applyRS();showRS()})}">${t}</button>`).join("")}</div>`;
  $app.innerHTML=`<div class="card">${sisSay("zrima","⚙️ <b>איך נוח לי לקרוא?</b> כל שינוי נראה מיד בדוגמה למטה. אין נכון או לא נכון, רק מה שנוח לעיניים שלך.")}
    ${row("רווח בין השורות","lh",[[1.7,"רגיל"],[2.1,"מרווח"],[2.6,"מרווח מאוד"]])}
    ${row("רווח בין המילים","ws",[[.15,"רגיל"],[.3,"רחב"],[.55,"רחב מאוד"]])}
    ${row("רווח בין האותיות","ls",[[.03,"רגיל"],[.1,"רחב"]])}
    ${row("כשקוראים משפט","win",[["hide","רק המשפט שלי גלוי"],["dim","השאר חיוור"],["show","הכול גלוי"]])}
    ${row("קווים בין חלקי המשפט","cue",[[true,"כן, בהתחלה"],[false,"בלי קווים"]])}
    <div class="rsrow"><b>גודל האותיות</b><button class="rsopt" data-act="zoom(-1)">א-</button><button class="rsopt" data-act="zoom(1)">א+</button></div>
    <div class="card" style="background:#fffdf7"><div class="rtext">
      <span class="rsent dim">The cat sat on the mat.</span>
      <span class="rsent cur">${r.cue?`<span class="phr">The big dog</span><span class="slash">/</span><span class="phr">ran fast</span><span class="slash">/</span><span class="phr">to the park.</span>`:"The big dog ran fast to the park."}</span>
      <span class="rsent ${r.win==="hide"?"gone":r.win==="dim"?"dim":""}">It was a fun day.</span></div></div>
    <div class="row"><button class="btn" data-act="${actFrom(BR_back)}">שמרתי, ממשיכים ←</button></div></div>`;
  window.scrollTo(0,0);
}
let BR_back="showBridge()";
/* ---- טקסט ---- */
/** פותח טקסט id: מכין מילים לחימום וצירופים, ומתחיל את הגשר (מלא או בשש מדרגות). */
function startText(id,mode){
  const t=(window.TEXTS||[]).find(x=>x.id===id); if(!t) return;
  const full=mode!=="steps"; // טקסטים: טקסט מלא ואז שאלות. מהמילה לפסקה (mode=steps): שש מדרגות
  const sight=new Set(SIGHT), seen=new Set(), ws=[];
  t.s.forEach(s=>txWords(s[0]).forEach(w=>{ const c=cleanW(w); if(c.length>1 && !sight.has(c) && !seen.has(c)){ seen.add(c); ws.push(c); } }));
  // לחימום: קודם המילים מהפירושים ומילים ארוכות, עד 12
  const glw=Object.keys(t.gl||{}).filter(w=>seen.has(w));
  const warm=[...new Set(glw.concat(ws.filter(w=>w.length>=5), ws))].slice(0,12);
  const phr=[...new Set(t.s.flatMap(s=>s[0].split(/\s*\/\s*/).map(p=>p.trim()).filter(p=>p.split(" ").length>=2)))];
  const grow=t.s.map(s=>s[0]).filter(s=>s.includes("/")).sort((a,b)=>txWords(b).length-txWords(a).length)[0] || t.s[0][0];
  BR={t,id,mode:full?"full":"steps",step:full?4:-1,warm,wi:0,okw:new Set(),phr:freshPick("phr_"+id,phr,Math.min(8,phr.length)),pi:0,grow:grow.split(/\s*\/\s*/),gi:0,si:0,asked:{},cue:rs().cue,ruler:0,runs:[],t0:0,qi:0,good:0,total:0,tried:false,peek:false};
  BR.phr=phr.filter(p=>BR.phr.includes(p)); // לפי הסדר בטקסט
  drawBR();
}
/** השורה העליונה של הגשר: חזרה לרשימה, כותרת, הגדרות ושורת המדרגות. */
function brTop(){
  const ty=(window.TEXT_TYPES||{})[BR.t.type]||["📄",""];
  const full=BR.mode==="full", list=full?[[4,"הטקסט"],[5,"שאלות"]]:BR_STEPS.map((s,i)=>[i,s]);
  return `<div class="nav"><button class="small" data-act="${actFrom(full?"showTexts()":"showBridge()")}">→ לרשימת הטקסטים</button><span class="hint">${ty[0]} <bdi>${BR.t.t}</bdi></span><button class="small" data-act="showRS('drawBR()')">⚙️</button></div>
    ${BR.step>=0?`<div class="steps${full?" two":""}">${list.map(([i,s],k)=>`<span class="${i===BR.step?"on":i<BR.step?"done":""}" data-act="${act((p0)=>{BR.step=p0;brEnter()}, i)}" style="cursor:pointer">${k+1}. ${s}</span>`).join("")}</div>`:""}`;
}
/** נכנס למדרגה חדשה: מאפס את המונים ומצייר. */
function brEnter(){ BR.wi=0; BR.pi=0; BR.gi=0; BR.si=0; BR.qi=0; BR.ruler=0; BR.tried=false; drawBR(); }
/** עובר למדרגה הבאה בגשר. */
function brNextStep(){ BR.step++; brEnter(); }
// מילה לחיצה: מילה + data-w, מסומנת כ-w כדי שהמיקרופון יוכל לסמן
function brSpans(s, startIdx, cue, plain){
  const parts=s.split(/\s*\/\s*/); let k=startIdx||0;
  const one=w=>{ const c=cleanW(w); return `<span class="w${!plain&&SIGHT.includes(c)?" sight":""}" data-w="${c}" data-i="${k++}" data-act="wordTip('${c}')">${w}</span>`; };
  if(cue && parts.length>1) return parts.map(p=>`<span class="phr">${p.split(" ").map(one).join(" ")}</span>`).join(`<span class="slash">/</span>`);
  return parts.join(" ").split(" ").filter(Boolean).map(one).join(" ");
}
/** מה המשימה בגשר עכשיו (מילה, משפט או רמז), כדי שטולי תדע במה לעזור. */
function brTarget(){
  const st=BR.step;
  if(st===0) return {w:BR.warm[BR.wi]};
  if(st===1) return {s:BR.phr[BR.pi]||""};
  if(st===2) return {s:BR.grow.join(" / ")};
  if(st===3||st===4){ const s=BR.t.s[st===3?BR.si:BR.ruler]; return {s:s[0], he:s[1]}; }
  if(st===5) return {tip:"התשובה נמצאת בטקסט. אפשר ללחוץ על <b>📖 להציץ בטקסט</b>, לחפש את המשפט שמדבר על זה, ולקרוא רק אותו. בשאלות של <b>הסקה</b> התשובה לא כתובה במפורש: שואלים את עצמנו מה הגיוני לפי מה שקרה."};
  return {};
}

// לא מכירים מילה או משפט? שואלים את טולי, והיא נותנת תרגום ועוזרת לקרוא
function meanBtn(w){ return `<button class="tiny tulib" data-act="tuliWord('${w}')">🐛 לא מכירה? נשאל את טולי</button>`; }
const TS=[];
/** כפתור "לא מבינה? נשאל את טולי" למשפט en עם התרגום he. */
function tsBtn(en,he){ TS.push([en,he]); return `<button class="tiny tulib" data-act="${act((p0)=>{tuliSentence(p0)}, TS.length-1)}">🐛 לא מבינה? נשאל את טולי</button>`; }
/** חלון הסבר של טולי למשפט: מהפסקה (-1), מהשורה הצהובה (-2) או ממשפט רשום. */
function tuliSentence(i){
  let en,he;
  if(i===-1){ en=S.L.para[S.pi][0]; he=S.L.para[S.pi][1]; }
  else if(i===-2){ const x=BR.t.s[BR.ruler]; en=x[0]; he=x[1]; }
  else [en,he]=TS[i];
  closePeek(); const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card" style="max-width:680px;text-align:right;background:#fbfff8;border-color:#bfe3b0">${tuliHelpHTML({s:en,he})}
    <div class="row"><button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">תודה טולי 💚</button></div></div>`;
  d.onclick=e=>{ if(e.target===d) d.remove(); }; document.body.appendChild(d);
}
/** חלון הסבר של טולי למילה w. */
function tuliWord(w){
  closePeek(); const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card" style="max-width:640px;text-align:right;background:#fbfff8;border-color:#bfe3b0">${tuliHelpHTML({w})}
    ${heOf(w)?"":tuliSay("את הפירוש של המילה הזו עוד אין לי במילון 🙂 אבל זכרי: <b>אפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</b> קודם קוראים אותה צליל אחרי צליל, ואחר כך מנחשים מההקשר של המשפט. ובמדרגה של משפט אחרי משפט יש תרגום לכל המשפט.")}
    <div class="row"><button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">תודה טולי 💚</button></div></div>`;
  d.onclick=e=>{ if(e.target===d) d.remove(); }; document.body.appendChild(d);
}
/** התרגום של המשפט שבו מופיע הקטע part. */
function brSentHe(part){ const clean=txPlain(part); const s=BR.t.s.find(x=>txPlain(x[0]).includes(clean)); return s?`המשפט שבו זה מופיע: ${s[1]}`:""; }
/** משמיע את הצירוף הנוכחי במהירות rate. */
function brSay(rate){ speak(txPlain(BR.phr[BR.pi]),rate); }
/** משמיע את השורה הנוכחית של "משפט שגדל" במהירות rate. */
function brSayLine(rate){ speak(txPlain(BR.grow.slice(0,BR.gi+1).join(" ")),rate); }
// הקראה עם הדגשה של כל מילה בזמן שהיא נשמעת
function speakHL(text, rate, spans, cb){
  if(!("speechSynthesis" in window)){ if(cb) cb(); return; }
  if(rate && rate<0.6){ // לאט: מילה אחרי מילה, והמילה שנשמעת מודגשת
    const ws=text.trim().split(/\s+/);
    speakSeq(ws, i=>spans.forEach((s,j)=>s.classList.toggle("hl", spans.length===ws.length ? j===i : false)), cb); return; }
  seqTok++;
  speechSynthesis.cancel();
  const toks=text.split(" "), starts=[]; let p=0; toks.forEach(w=>{ const i=text.indexOf(w,p); starts.push(i); p=i+w.length; });
  const mark=i=>spans.forEach((s,j)=>s.classList.toggle("hl",j===i));
  if(hasClip(text)){ // הקלטה מוכנה: המילה המודגשת זזה לפי אורך כל מילה
    const tok=seqTok; let timers=[], finished=false;
    const clear=()=>{ timers.forEach(clearTimeout); timers=[]; };
    const fin=()=>{ if(finished) return; finished=true; clear(); mark(-1); if(cb){ const c=cb; cb=null; c(); } };
    const viaTts=()=>{ clear(); mark(-1); finished=true; speakHLtts(text, rate, spans, cb); };
    playClip(text, rate||0.8, fin, viaTts, sec=>{
      const w=toks.map(x=>x.length+2), tot=w.reduce((a,b)=>a+b,0); let acc=0;
      toks.forEach((x,i)=>{ timers.push(setTimeout(()=>{ if(tok===seqTok && !finished) mark(i); }, 120+sec*1000*0.96*acc/tot)); acc+=w[i]; });
    });
    return;
  }
  speakHLtts(text, rate, spans, cb);
}
/** הקראה בקול הדפדפן שמדגישה כל מילה בזמן שהיא נשמעת (spans). */
function speakHLtts(text, rate, spans, cb){
  seqTok++;
  speechSynthesis.cancel();
  const toks=text.split(" "), starts=[]; let p=0; toks.forEach(w=>{ const i=text.indexOf(w,p); starts.push(i); p=i+w.length; });
  const mark=i=>spans.forEach((s,j)=>s.classList.toggle("hl",j===i));
  const u=new SpeechSynthesisUtterance(text); u.lang="en-US"; if(voice) u.voice=voice; u.rate=rate||0.8;
  let got=false, timer=null, k=0;
  u.onboundary=e=>{ if(e.name && e.name!=="word") return; got=true; clearInterval(timer); let i=starts.findIndex((s,j)=>e.charIndex>=s && (j===starts.length-1 || e.charIndex<starts[j+1])); mark(i); };
  const end=()=>{ clearInterval(timer); mark(-1); if(cb){ const c=cb; cb=null; c(); } };
  u.onend=end; u.onerror=end;
  u.onstart=()=>{ setTimeout(()=>{ if(!got){ // הקול לא מדווח על מילים: מדגישים לפי זמן משוער
      timer=setInterval(()=>{ mark(k); k++; if(k>toks.length) clearInterval(timer); }, Math.max(260, 420/(rate||0.8))); } }, 450); };
  speechSynthesis.speak(u);
}
/** משמיע את משפט i ומדגיש מילה אחרי מילה. */
function brSayHL(i,rate){ const el=document.getElementById("bs"+i); speakHL(txPlain(BR.t.s[i][0]),rate,[...el.querySelectorAll(".w")]); }
/** מקריא את כל הפסקה משפט אחרי משפט, וסרגל הצהוב מתקדם איתה. */
function brReadAll(rate){
  const n=BR.t.s.length; let i=BR.ruler;
  const go=()=>{ if(i>=n||BR.step!==4) return; BR.ruler=i; brRuler(); const el=document.getElementById("bs"+i);
    speakHL(txPlain(BR.t.s[i][0]),rate,[...el.querySelectorAll(".w")],()=>{ i++; if(BR.step===4) setTimeout(go,250); }); };
  go();
}
/** מסמן את השורה הצהובה הנוכחית ומציג את התרגום שלה. */
function brRuler(){ document.querySelectorAll("#brs .rsent").forEach((e,j)=>e.classList.toggle("ruler",j===BR.ruler)); const rh=document.getElementById("rulerhe"); if(rh) rh.textContent=BR.t.s[BR.ruler][1]; const el=document.getElementById("bs"+BR.ruler); if(el) el.scrollIntoView({block:"center",behavior:"smooth"}); }
/** מתחיל למדוד זמן קריאה של הפסקה. */
function brStart(){ BR.t0=performance.now(); drawBR(); }
/** עוצר את המדידה, שומר את הזמן ונותן פרס. */
function brStop(){ BR.runs.push((performance.now()-BR.t0)/1000); BR.t0=0; earn(1); drawBR(); }
// מיקרופון
function brMicWord(w){
  setMsg("מקשיב... 👂");
  listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    if(heardSet(alts).has(w)){ setMsg("שמעתי בדיוק! 🌟","good"); BR.okw.add(w); earn(1,true); }
    else { setMsg(`שמעתי משהו כמו "<bdi class="en">${alts[0]}</bdi>". הקשיבי 🔊 ונסי שוב.`,"soft"); bad(); } });
}
/** מסמן בתיבה box אילו מילים נשמעו ברור, ומחזיר כמה נשמעו וכמה היו. */
function brMarkHeard(box, alts){
  const heard=heardSet(alts); let g=0,a=0;
  box.querySelectorAll(".w").forEach(sp=>{ const w=sp.dataset.w; if(!w) return; a++; sp.classList.remove("ok","tryw"); if(heard.has(w)){ sp.classList.add("ok"); g++; } else sp.classList.add("tryw"); });
  return [g,a];
}
/** בודק במיקרופון את המשפט או הצירוף הנוכחי בגשר. */
function brMicText(line){
  setMsg("מקשיב... 👂 קראי בקול");
  listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    let box=document.getElementById("brs");
    if(BR.step===3) box=document.getElementById("bs"+BR.si);
    if(BR.step===2) box=box.querySelector(".cur");
    const [g,a]=brMarkHeard(box,alts);
    if(g===a){ setMsg("קראת את הכול! 🌟","good"); earn(1,true); }
    else { setMsg(`${g} מתוך ${a} מילים נשמעו ברור. המילים הכתומות: לחיצה עליהן משמיעה אותן.`,"soft"); if(g<a/2) bad(); } });
}
/** בודק במיקרופון את השורה הצהובה. */
function brMicRuler(){
  setMsg("מקשיב... 👂 קראי את השורה הצהובה");
  listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
    const [g,a]=brMarkHeard(document.getElementById("bs"+BR.ruler),alts);
    if(g===a){ setMsg("שורה שלמה! 🌟 עוברים לשורה הבאה.","good"); earn(1,true); if(BR.ruler<BR.t.s.length-1){ BR.ruler++; setTimeout(brRuler,700); } }
    else setMsg(`${g} מתוך ${a} מילים נשמעו ברור.`,"soft"); });
}
// שאלת בדיקה קטנה אחרי משפט
function brSentNext(){
  const s=BR.t.s[BR.si], c=s[2];
  if(c && !BR.asked[BR.si]){
    const opts=shuffle(c[1].map((o,i)=>[i,o]));
    document.getElementById("chk").innerHTML=`<div class="card" style="background:#f6fbff;border-color:#c9def5"><span class="qtype">בדיקה קטנה</span>${sisSay("zrima",c[0])}
      <div class="row">${opts.map(([i,o])=>`<button class="opt" data-act="brChk(this,${i})">${o}</button>`).join("")}</div></div>`;
    document.getElementById("nav3").style.display="none";
    document.getElementById("chk").scrollIntoView({block:"center",behavior:"smooth"});
    return;
  }
  if(BR.si<BR.t.s.length-1){ BR.si++; drawBR(); } else brNextStep();
}
/** תשובה בשאלת בדיקה קצרה על משפט: מסמן נכון או שגוי. */
function brChk(b,i){
  const c=BR.t.s[BR.si][2];
  if(i===c[2]){ b.classList.add("right"); BR.asked[BR.si]=true; earn(1); setMsg(praise()+" ההבנה נשארת איתך גם במשפט 🌟","good"); setTimeout(brSentNext,900); }
  else { b.classList.add("wrong"); b.disabled=true; bad(); setMsg(`רמז: ${BR.t.s[BR.si][1]}`,"soft"); }
}
/** תשובה בשאלה על הטקסט: מסמן נכון או שגוי (בשאלות דעה כל תשובה נכונה). */
function brPick(b,i){
  const q=BR.t.q[BR.qi];
  const ok = q[3]<0 || i===q[3];
  if(ok){ b.classList.add("right"); if(!BR.tried){ BR.good++; earn(1); } BR.total++;
    setMsg(q[3]<0?"תודה ששיתפת! בשאלות דעה כל תשובה נכונה 💚":praise(),"good");
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    if(typeof q[4]==="number") brShowWhere(q[4]);   // נכון/לא נכון: עכשיו מסמנים איפה כתוב
    else document.getElementById("nx").innerHTML=brNextHTML(); }
  else { b.classList.add("wrong"); b.disabled=true; if(!BR.tried) BR.total++; BR.tried=true; bad();
    setMsg("לא בדיוק. אפשר להציץ בטקסט 📖 ולחפש את המשפט שמדבר על זה.","soft"); }
}
/** מסכם קריאה של טקסט: מעדכן מספר קריאות וזמן הכי טוב, נותן 3 כוכבים בקריאה ראשונה ומציג סיום עם כפתור לטקסט הבא. */
function brFinish(){
  save.tx=save.tx||{}; const first=!save.tx[BR.id];
  save.tx[BR.id]={n:((save.tx[BR.id]||{}).n||0)+1, best:BR.runs.length?Math.min(...BR.runs,(save.tx[BR.id]||{}).best||1e9):(save.tx[BR.id]||{}).best||0};
  persist(); if(first) earn(3,true); if(typeof dailyMark==="function") dailyMark("text");
  const mw=maxWorld(), nxt=(window.TEXTS||[]).find(x=>x.w<=mw && !txDone(x.id));
  const m=BR.mode==="steps"?"steps":"full", lst=m==="full"?"showTexts()":"showBridge()";
  gameEnd("zrima",`startText('${BR.id}','${m}')`,BR.good,BR.t.q.filter(q=>q[3]>=0).length,
    `<p>${first?"+3 ⭐ על טקסט חדש שקראת עד הסוף! ":""}קראת ${BR.t.s.length} משפטים. 🌿</p>${nxt?`<div class="row"><button class="btn alt" data-act="startText('${nxt.id}','${m}')">📖 לטקסט הבא: <bdi>${nxt.t}</bdi></button><button class="btn ghost" data-act="${actFrom(lst)}">📚 כל הטקסטים</button></div>`:`<div class="row"><button class="btn ghost" data-act="${actFrom(lst)}">📚 כל הטקסטים</button></div>`}`);
}
;
/* ---- js/14b-bridge-cards.js ---- */
/* 14b-bridge-cards.js: כרטיסי המדרגות של "גשר הקריאה" (פתיחה, חימום מילים, צירופים, משפט שגדל, משפט אחרי משפט, פסקה, שאלות).
   הקובץ מכיל רק הגדרות פונקציות. הוא נטען מיד אחרי 14-reading-text.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/** מציג את מדרגת "גשר הקריאה" הנוכחית: בונה את הכרטיס לפי מספר המדרגה ומצייר אותו. */
function drawBR(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="bridge"; document.body.classList.add("hasTuli");
  const h=brTop();
  const card=brStepHTML();
  if(card===null) return;   // המדרגה כבר עברה הלאה (brNextStep / brFinish), אין מה לצייר כאן
  $app.innerHTML=h+card; window.scrollTo(0,0);
}

/** בוחר את בונה הכרטיס לפי מדרגת הגשר (פתיחה, חימום, צירופים, משפט שגדל, משפט משפט, פסקה, שאלות). null = כבר עברנו הלאה. */
function brStepHTML(){
  if(BR.step<0) return brIntroHTML();
  switch(BR.step){
    case 0: return brWarmHTML();
    case 1: return brPhrasesHTML();
    case 2: return brGrowHTML();
    case 3: return brSentenceHTML();
    case 4: return brParagraphHTML();
    case 5: return brQuestionsHTML();
  }
  return "";
}

/** כרטיס הפתיחה של הטקסט: כותרת, הסבר קצר וקפיצה ישר למדרגה שמתאימה. */
function brIntroHTML(){
  const t=BR.t;
  const ty=(window.TEXT_TYPES||{})[t.type]||["📄",""];
  const d=txDone(BR.id);
  return `<div class="card" style="text-align:center"><div style="font-size:3.5em">${ty[0]}</div><h2><bdi class="en">${t.t}</bdi></h2><p style="font-size:1.2em">${t.he} · ${ty[1]} · ${t.s.length} משפטים</p>
      ${sisSay("zrima",`נלך יחד בשש מדרגות קטנות. ${d?"כבר קראת את הטקסט הזה, וקריאה חוזרת היא בדיוק מה שבונה שטף 🌿":"אין צורך למהר."} אם בא לך, אפשר לקפוץ ישר למדרגה שמתאימה לך.`)}
      <div class="row"><button class="btn" data-act="brNextStep()">מתחילים בחימום מילים ←</button></div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{BR.step=3;brEnter()})}">ישר למשפט אחרי משפט</button><button class="btn ghost" data-act="${act(()=>{BR.step=4;brEnter()})}">ישר לכל הפסקה</button><button class="btn ghost" data-act="${act(()=>{BR.step=5;brEnter()})}">ישר לשאלות</button></div></div>`;
}

/** מדרגה 0, חימום מילים: כל מילה לבד עם מיקרופון ופירוש. null אם נגמרו המילים. */
function brWarmHTML(){
  const w=BR.warm[BR.wi]; if(!w){ brNextStep(); return null; }
  const he=heOf(w);
  return `<div class="card">${sisSay("zrima",`<b>חימום:</b> לפני שקוראים את הטקסט, פוגשים את המילים לבד. ככה בתוך המשפט כבר לא צריך לפענח, ונשאר כוח להבין. מילה ${BR.wi+1} מתוך ${BR.warm.length}.`)}
      <div style="text-align:center;direction:ltr">${BR.warm.map((x,i)=>`<span class="wchip ${i===BR.wi?"on":BR.okw.has(x)?"ok":""}">${x}</span>`).join("")}</div>
      ${w.length<=7&&!/[^a-z]/.test(w)?chunksHTML(w,"",true):`<div class="bigword">${w}</div>`}
      <div class="row">${micBtn(`brMicWord('${w}')`,"אני אומרת")}<button class="btn alt" data-act="speak('${w}',0.6)">🔊 איך זה נשמע</button><button class="btn ghost" data-act="speak('${w}',0.4)">🐢</button>${recBtn(()=>BR.warm[BR.wi])}</div>
      <div class="msg" id="msg"></div>
      <div class="mean">${meanBtn(w)} ${bankBtn(w)}</div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{if(BR.wi>0){BR.wi--;drawBR()}})}">→ הקודמת</button><button class="btn" data-act="${act((p0)=>{BR.okw.add(p0);BR.wi++;drawBR()}, w)}">${BR.wi===BR.warm.length-1?"סיימתי לחמם ←":"המילה הבאה ←"}</button></div></div>`;
}

/** מדרגה 1, צירופים: שתיים-שלוש מילים שנקראות כיחידה. null אם נגמרו הצירופים. */
function brPhrasesHTML(){
  const p=BR.phr[BR.pi]; if(!p){ brNextStep(); return null; }
  return `<div class="card">${sisSay("zrima",`<b>צירופים:</b> שתיים-שלוש מילים שהולכות יחד. העין קולטת אותן כיחידה אחת, כמו מילה ארוכה. צירוף ${BR.pi+1} מתוך ${BR.phr.length}.`)}
      <div class="rtext" style="text-align:center;font-size:2.4em" id="brs"><span class="phr">${brSpans(p)}</span></div>
      <div class="row">${micBtn(`brMicText()`)}<button class="btn alt" data-act="brSay(0.75)">🔊 להקשיב</button><button class="btn ghost" data-act="brSay(0.5)">🐢 לאט</button>${recBtn(()=>BR.phr[BR.pi])}</div>
      <div class="mean">${tsBtn(p,brSentHe(p))}</div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{if(BR.pi>0){BR.pi--;drawBR()}})}">→ הקודם</button><button class="btn" data-act="${act(()=>{BR.pi++;drawBR()})}">${BR.pi===BR.phr.length-1?"לשלב הבא ←":"הצירוף הבא ←"}</button></div></div>`;
}

/** מדרגה 2, משפט שגדל: בכל שורה נוסף חלק אחד למשפט. */
function brGrowHTML(){
  const g=BR.grow, n=BR.gi;
  return `<div class="card">${sisSay("zrima","<b>משפט שגדל:</b> בכל שורה נוסף חלק אחד, והחלק החדש מסומן. קוראים כל שורה מההתחלה. ככה המשפט הארוך נבנה לאט, בלי עומס.")}
      <div class="rtext pyr" id="brs">${g.slice(0,n+1).map((_,i)=>{ const line=g.slice(0,i+1).join(" "); const prev=g.slice(0,i).join(" ");
        return `<div class="${i===n?"cur":"done"}">${prev?`${prev} `:""}<span class="new">${g[i]}</span></div>`; }).join("")}</div>
      <div class="row">${micBtn(`brMicText('${n}')`)}<button class="btn alt" data-act="brSayLine(0.75)">🔊 השורה</button><button class="btn ghost" data-act="brSayLine(0.5)">🐢</button>${recBtn(()=>txPlain(BR.grow.slice(0,BR.gi+1).join(' ')))}</div>
      <div class="mean">${tsBtn(BR.grow.join(" "),brSentHe(g[0]))}</div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="${act(()=>{ if(n<g.length-1){BR.gi++;drawBR()} else brNextStep() })}">${n<g.length-1?"להוסיף חלק ←":"המשפט שלם! הלאה ←"}</button></div></div>`;
}

/** מדרגה 3, משפט אחרי משפט: המשפט הנוכחי מודגש והשאר מעומעמים או מוסתרים. */
function brSentenceHTML(){
  const t=BR.t;
  const r=rs(), i=BR.si, s=t.s[i];
  return `<div class="card">${sisSay("zrima",`<b>משפט אחרי משפט:</b> ${r.win==="hide"?"רק המשפט שלך גלוי":"המשפט שלך מודגש"}. ${BR.cue?"הקווים מחלקים אותו לחלקים קטנים.":""} משפט ${i+1} מתוך ${t.s.length}.`)}
      <div class="rtext" id="brs">${t.s.map((x,j)=>{ const cls=j===i?"cur":(r.win==="hide"?"gone":r.win==="dim"?"dim":"");
        return `<span class="rsent ${cls}" id="bs${j}">${j===i?brSpans(x[0],0,BR.cue):txPlain(x[0])}</span>`; }).join("")}</div>
      <div class="row">${micBtn(`brMicText()`)}<button class="btn alt" data-act="brSayHL(${i},0.75)">🔊 להקשיב</button><button class="btn ghost" data-act="brSayHL(${i},0.5)">🐢 לאט</button>
        <button class="btn ghost" data-act="${act(()=>{BR.cue=!BR.cue;drawBR()})}">${BR.cue?"בלי קווים":"עם קווים"}</button>${recBtn(()=>txPlain(BR.t.s[BR.si][0]))}</div>
      <div class="mean">${tsBtn(s[0],s[1])}</div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="msg" id="msg"></div><div id="chk"></div>
      <div class="row" id="nav3"><button class="btn ghost" data-act="${act(()=>{if(BR.si>0){BR.si--;drawBR()}})}">→ המשפט הקודם</button><button class="btn" data-act="brSentNext()">${i===t.s.length-1?"סיימתי את כל המשפטים ←":"המשפט הבא ←"}</button></div></div>`;
}

/** מדרגה 4, כל הפסקה עם סרגל צהוב והקראה, ומדידת זמן קריאה. */
function brParagraphHTML(){
  const t=BR.t;
  const runs=BR.runs;
  return `<div class="card">${sisSay("zrima",BR.mode==="full"
      ?`<b>הטקסט:</b> הפס הצהוב מראה איפה את. אפשר להקשיב, ואז לקרוא לבד.`
      :`<b>כל הפסקה:</b> כל משפט בשורה משלו. הפס הצהוב מראה איפה את, ואפשר להזיז אותו בכפתורים או בלחיצה על שורה. קוראים פעם אחת עם הפס ועם הקשבה, ואז עוד פעם לבד. כל קריאה חוזרת נעשית קלה יותר.`)}
      <div class="rtext" id="brs">${t.s.map((x,j)=>`<span class="rsent ${j===BR.ruler?"ruler":""}" id="bs${j}" data-act="${act((p0)=>{BR.ruler=p0;brRuler()}, j)}">${brSpans(x[0],j*100,false,true)}</span>`).join("")}</div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{BR.ruler=Math.max(0,BR.ruler-1);brRuler()})}">⬆️ שורה למעלה</button><button class="btn ghost" data-act="${act((p0)=>{BR.ruler=Math.min(p0,BR.ruler+1);brRuler()}, t.s.length-1)}">⬇️ שורה למטה</button></div>
      <div class="row"><button class="btn alt" data-act="brReadAll(0.75)">🔊 הקראה עם הדגשה</button><button class="btn ghost" data-act="brReadAll(0.55)">🐢 הקראה לאט</button>${micBtn("brMicRuler()","אני קוראת את השורה")}${recBtn(()=>txPlain(BR.t.s[BR.ruler][0]))}</div>
      <div class="mean"><button class="tiny tulib" data-act="tuliSentence(-2)">🐛 לא מבינה את השורה הצהובה? נשאל את טולי</button></div><p class="hint tulihint">🐛 לא מכירים מילה? שואלים את טולי, והיא מתרגמת. ואפשר לקרוא מילה גם בלי לדעת מה היא אומרת.</p>
      <div class="runs">${BR.t0?`<button class="btn" data-act="brStop()">⏹️ סיימתי לקרוא</button>`:`<button class="btn ghost" data-act="brStart()">⏱️ למדוד קריאה ${runs.length+1} (בלי לחץ)</button>`}
        ${runs.length?`<p>${runs.map((x,i)=>`קריאה ${i+1}: ${x.toFixed(0)} שניות`).join(" · ")}${runs.length>1&&runs[runs.length-1]<runs[0]?" 🌿 נעשה זורם יותר!":""}</p>`:""}</div>
      <div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="brNextStep()">לשאלות על הטקסט ←</button></div></div>`;
}

/** מדרגה 5, שאלות על הטקסט. null אם נגמרו השאלות (ואז הגשר מסתיים). */
function brQuestionsHTML(){
  const t=BR.t;
  const q=t.q[BR.qi];
  if(!q){ brFinish(); return null; }
  BR.tried=false;
  if(q[5]) return brSpecialHTML(q);   // סידור משפטים או משפט חסר (js/14c-question-types.js)
  const opts=(q[3]<0||q[0]==="נכון/לא")?q[2].map((o,i)=>[i,o]):shuffle(q[2].map((o,i)=>[i,o]));
  return `<div class="card"><span class="qtype">שאלה ${BR.qi+1} מתוך ${t.q.length} · ${q[0]}</span>
      ${sisSay("zrima",bidiT(q[1]))}
      <div class="row">${opts.map(([i,o])=>`<button class="opt ${/^[A-Za-z ,.'!?-]+$/.test(o)?"en":""}" data-act="brPick(this,${i})">${o}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div class="row" id="nx"></div>
      <details ${BR.peek?"open":""} data-toggle="${act((el)=>{BR.peek=el.open})}" style="margin-top:12px"><summary>📖 להציץ בטקסט</summary><div class="rtext" style="font-size:1.3em">${t.s.map(x=>`<span class="rsent">${txPlain(x[0])}</span>`).join("")}</div></details></div>`;
}
;
/* ---- js/14c-question-types.js ---- */
/* 14c-question-types.js: סוגי שאלות חדשים בשלב "שאלות על הטקסט" (שלב 3 בתוכנית).
   1. איפה כתוב: אחרי תשובה נכונה בשאלת נכון/לא נכון עם q[4] (מספר משפט), מבקשים ללחוץ על המשפט שמראה את התשובה.
   2. סידור משפטים (q[5]==="order"): q[2] = המשפטים לפי הסדר הנכון, מוצגים בבלבול ולוחצים לפי הסדר.
   3. משפט חסר (q[5]==="gap"): q[2] = [המשפט החסר, שגוי, שגוי], q[6] = מספר המשפט שהוסר מהטקסט.
   מבנה שאלה: [תווית, שאלה, אפשרויות, תשובה, משפט-הוכחה, סוג-מיוחד, מקום-חסר]. סקריפט רגיל, נטען אחרי 14b. */

/** כפתור "השאלה הבאה" או "סיום" אחרי תשובה נכונה. */
function brNextHTML(){
  return `<button class="btn" data-act="${act(()=>{BR.qi++;drawBR()})}">${BR.qi===BR.t.q.length-1?"סיום ←":"השאלה הבאה ←"}</button>`;
}
/** מוסיף כוכב ורושם שאלה שנענתה. נקודה רק אם לא טעתה קודם. */
function brCountDone(){ if(!BR.tried){ BR.good++; earn(1); } BR.total++; }
/** רושם טעות: בפעם הראשונה בשאלה בלבד נספרת. */
function brCountMiss(){ if(!BR.tried) BR.total++; BR.tried=true; bad(); }
/** כותרת הכרטיס של שאלה: "שאלה 3 מתוך 5 · סוג". */
function brQHead(q){ return `<span class="qtype">שאלה ${BR.qi+1} מתוך ${BR.t.q.length} · ${q[0]}</span>`; }
/** שאלות מיוחדות מנותבות לפי q[5]. */
function brSpecialHTML(q){ return q[5]==="order"?brOrderHTML(q):brGapHTML(q); }

/* ---------- 1. איפה כתוב ---------- */

/** אחרי תשובה נכונה: מציג את משפטי הטקסט, והיא לוחצת על זה שמראה את התשובה. */
function brShowWhere(ev){
  BR.wt=0;
  document.getElementById("nx").innerHTML=`<div class="where"><p><b>איפה זה כתוב?</b> לחצי על המשפט שמראה את התשובה.</p>
    ${BR.t.s.map((x,j)=>`<button class="opt en" data-act="${act((jj,el)=>brWherePick(el,jj,ev),j)}">${txPlain(x[0])}</button>`).join("")}</div>`;
}
/** בחירת משפט: נכון = כוכב נוסף וממשיכים. אחרי שתי טעויות מראים את המשפט הנכון. */
function brWherePick(el,j,ev){
  const all=[...document.querySelectorAll(".where .opt")];
  const done=()=>{ all.forEach(o=>o.disabled=true); document.getElementById("nx").insertAdjacentHTML("beforeend",`<div class="row">${brNextHTML()}</div>`); };
  if(j===ev){ el.classList.add("right"); earn(1); setMsg("כן, בדיוק שם כתוב 🌟 מצאת הוכחה בטקסט.","good"); done(); return; }
  el.classList.add("wrong"); el.disabled=true; BR.wt++; bad();
  if(BR.wt>=2){ all[ev].classList.add("right"); setMsg("זה המשפט שמראה את התשובה. כך מחפשים הוכחה בטקסט.","soft"); done(); }
  else setMsg("לא במשפט הזה. אפשר לנסות משפט אחר.","soft");
}

/* ---------- 2. סידור משפטים ---------- */

/** מצייר שאלת סידור: המשפטים בבלבול, ולוחצים עליהם לפי הסדר. */
function brOrderHTML(q){
  BR.ord={next:0,n:q[2].length};
  const items=shuffle(q[2].map((s,i)=>[i,s]));
  return `<div class="card">${brQHead(q)}${sisSay("zrima",bidiT(q[1]))}
    <div class="row ordlist">${items.map(([i,s])=>`<button class="opt en" data-act="${act((ii,el)=>brOrderPick(el,ii),i)}"><b class="ordn"></b>${txPlain(s)}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** לחיצה על משפט: אם זה הבא בתור הוא מקבל מספר, אחרת מסמנים ברכות ונשארים באותו מקום. */
function brOrderPick(el,i){
  const o=BR.ord;
  if(i!==o.next){ el.classList.add("wrong"); setTimeout(()=>el.classList.remove("wrong"),700); brCountMiss(); setMsg("לא בדיוק. איזה משפט בא קודם? אפשר לחשוב איך זה מתחיל.","soft"); return; }
  o.next++; el.classList.add("right"); el.disabled=true; el.querySelector(".ordn").textContent=o.next+". ";
  if(o.next<o.n){ setMsg("נכון. ומה בא אחר כך?","good"); return; }
  brCountDone(); setMsg(praise()+" סידרת את כל המשפטים.","good");
  document.getElementById("nx").innerHTML=brNextHTML();
}

/* ---------- 3. משפט חסר ---------- */

/** מצייר את הטקסט עם חור במקום משפט אחד, ושלוש אפשרויות להשלמה. */
function brGapHTML(q){
  const j=q[6], opts=shuffle(q[2].map((o,i)=>[i,o]));
  const body=BR.t.s.map((x,k)=>k===j?`<span class="rsent gapslot" id="gapslot">❓ ______</span>`:`<span class="rsent">${txPlain(x[0])}</span>`).join(" ");
  return `<div class="card">${brQHead(q)}${sisSay("zrima",bidiT(q[1]))}
    <div class="rtext" style="font-size:1.3em">${body}</div>
    <div class="row">${opts.map(([i,o])=>`<button class="opt en" data-act="${act((ii,el)=>brGapPick(el,ii,q),i)}">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** בחירת משפט להשלמה: נכון = המשפט נכנס לחור. שגוי = אפשר לנסות שוב. */
function brGapPick(el,i,q){
  if(i!==0){ el.classList.add("wrong"); el.disabled=true; brCountMiss(); setMsg("לא מתאים. קוראים את המשפט שלפני החור ואת זה שאחריו, ומחפשים מה מחבר ביניהם.","soft"); return; }
  el.classList.add("right"); brCountDone(); setMsg(praise()+" המשפט מתאים בדיוק.","good");
  document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
  const slot=document.getElementById("gapslot"); if(slot){ slot.textContent=q[2][0]; slot.classList.add("gapfilled"); }
  document.getElementById("nx").innerHTML=brNextHTML();
}
;
/* ---- js/15-bridge-steps.js ---- */
/* 15-bridge-steps.js: שלבי מהמילה לפסקה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ==================================================================
   🗺️ מפת המסע: שביל של תחנות, מהאותיות ועד קריאה מתקדמת
   ================================================================== */
const CHAPTERS = [
  {id:"letters",e:"🔤",t:"האותיות",sub:"שם של כל אות, הצליל שלה, אות גדולה ואות קטנה, ואותיות שמתבלבלות",kind:"letters"},
  {id:"c1",w:0,e:"🌱",t:"התנועות הקצרות",sub:"המילים הראשונות: <bdi>cat, pig, sun</bdi>. תנועה אחת בין עיצורים"},
  {id:"c1b",w:0.5,e:"🔗",bg:"#e3f0ff",t:"זוגות תנועות",sub:"שתי תנועות שהולכות יחד: <bdi>rain, bee, boat, night, moon</bdi>"},
  {id:"c2",w:1,e:"🌉",t:"צמדים",sub:"שתי אותיות שנשמעות כצליל אחד: <bdi>sh, ch, th, ck</bdi>"},
  {id:"c3",w:2,e:"⛰️",t:"צירופים",sub:"עיצורים צמודים: <bdi>stop, frog, hand</bdi>, ומילות לב ראשונות"},
  {flag:"🎉 מכאן כבר קוראים! בכל תחנה מחכים טקסטים פשוטים: סיפורים, פתקים, מודעות"},
  {id:"c4",w:3,e:"✨",t:"תנועה ארוכה: ה-e הקסומה",sub:"<bdi>cake, kite, home</bdi>. וגם y בסוף מילה, ו-c ו-g רכות"},
  {id:"c5",w:4,e:"🏔️",t:"שתי אותיות תנועה",sub:"צמדי תנועות: <bdi>ee, ai, oa, igh, oo</bdi>"},
  {id:"c6",w:5,e:"🌀",t:"r וצלילים מיוחדים",sub:"<bdi>car, bird, coin, cloud, saw</bdi>"},
  {id:"c7",w:6,e:"🏰",t:"סיומות ותחיליות",sub:"<bdi>jumped, running, bigger, unhappy, helpful</bdi>"},
  {id:"c8",w:7,e:"🌈",t:"מילים ארוכות",sub:"חלוקה להברות, ההברה החזקה, והתנועה הבלועה"},
  {id:"c9",w:8,e:"🤫",t:"אותיות שקטות ומילים מתקדמות",sub:"<bdi>knife, night, phone, nature, station</bdi>"},
  {flag:"🎓 מכאן: קריאה מתקדמת, צעד אחר צעד עד הפסיכומטרי"},
  {id:"f1",w:9,adv:1,e:"🏠",t:"שטף בחיי היום-יום",sub:"מיילים, מתכונים, ביקורות ופתקים. עתיד, to או ing, ו-50 מילים מהיום-יום",gram:["future","gerund"],games:["cards","meaning","complete","connect"]},
  {id:"f2",w:10,adv:1,e:"🔬",t:"טקסט שמסביר משהו",sub:"רעיון מרכזי, למי מתייחסת המילה, מילות קישור. סביל והווה מושלם",gram:["passive","perfect"],games:["cards","meaning","complete","connect"]},
  {id:"f3",w:11,adv:1,e:"📝",t:"רמת בגרות",sub:"כתבות ומאמרי דעה, שאלות באנגלית. משפטי תנאי, who/which, must/should",gram:["cond","rel","modal"],games:["cards","meaning","complete","connect","pcol","pphr","pmcol","pmphr"]},
  {id:"f4",w:12,adv:1,e:"🏛️",t:"אנגלית אקדמית",sub:"קטעים אקדמיים, לפרק משפט ארוך, הסקה, אוצר מילים אקדמי. דיבור עקיף",gram:["reported"],games:["cards","meaning","complete","connect","restate","pcol","pphr","pmcol","pmphr"]},
  {id:"f5",w:13,adv:1,e:"🏆",t:"הכנה לפסיכומטרי",sub:"השלמת משפט, ניסוח מחדש והבנת הנקרא, עם מילים ברמה גבוהה",gram:[],games:["cards","meaning","complete","restate","pcol","pphr","pmcol","pmphr"]}
];
const chLevels = c => LEVELS.map((L,li)=>[L,li]).filter(([L])=>L.world===c.w && L.ready);
/** מצב הפרק c במפה: עתידי, חדש, התחיל או הושלם. */
function chState(c){
  if(c.future) return "future";
  if(c.kind==="letters"){ const n=(save.letters||[]).length; return n>=26?"done":n?"started":"new"; }
  if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w), d=tx.filter(t=>txDone(t.id)).length, lw=vocabKnown(c.id);
    return (d===tx.length && lw>=25)?"done":(d||lw)?"started":"new"; }
  const ls=chLevels(c); const done=ls.filter(([L])=>(save.stars[L.id]||0)>0).length;
  return done===ls.length?"done":(done||ls.some(([L])=>(save.pos||{})[L.id]))?"started":"new";
}
/** הפרק הנוכחי במפה: הראשון שעוד לא הושלם. */
function curChapter(){ return CHAPTERS.find(c=>c.id && !c.future && chState(c)!=="done") || CHAPTERS.find(c=>c.id==="c9"); }
let OPEN_CH=null;
/** פותח או סוגר פרק id במפה וגולל אליו. */
function toggleCh(id){ OPEN_CH = OPEN_CH===id ? "" : id; goMap(); const el=document.getElementById("st_"+id); if(el) el.scrollIntoView({block:"start"}); }
/** ממשיך מאיפה שעצרה: לפרק האותיות או לשלב הראשון שעוד אין בו כוכבים. */
function continueHere(){
  const c=curChapter(); if(c.kind==="letters"){ showLetters(); return; }
  const ls=chLevels(c), nx=ls.find(([L])=>!(save.stars[L.id]||0)) || ls[0]; startLevel(nx[1]);
}
/** כרטיס המדריך שמסביר את המשחקים, פתוח עד שנקרא פעם אחת. */
function guideCard(){
  const gl=GAMES.filter(g=>!["bridge","tuli"].includes(g.id));
  return `<details class="card guide" ${save.guideSeen?"":"open"} data-toggle="${act((el)=>{if(!el.open){save.guideSeen=1;persist();}})}">
    <summary><b>🧭 איך מתמצאים במסע?</b> <span class="hint">לחיצה פותחת וסוגרת</span></summary>
    ${owlSay("שלום! אני <b>ינשופי</b> 🦉 הרוח פיזרה את האותיות של הספרייה שלי, ויחד נחזיר אותן, תחנה אחרי תחנה.")}
    <div class="gitems">
      <p>🗺️ <b>המפה</b> היא שביל של תחנות, מהקל לקשה. מתחילים <b>מהאותיות</b>, וממשיכים לפי הסדר. בכל תחנה לומדים חוק קריאה וקוראים בקול. לחיצה על תחנה פותחת אותה.</p>
      <p>📍 <b>"את כאן"</b> מסמן את התחנה הבאה שלך. הכפתור <b>"להמשיך מאיפה שעצרתי"</b> לוקח ישר לשם.</p>
      <details class="moreList"><summary>➕ עוד: טקסטים, גן המשחקים, טולי והפרסים</summary>
      <p>📖 <b>טקסטים:</b> בכל תחנה יש טקסטים שמתאימים למה שכבר למדת. קוראים את הטקסט כולו, ועונים על שאלות. ולקרוא צעד אחר צעד אפשר בגן המשחקים, ב"מהמילה לפסקה".</p>
      <p>🎪 <b>רוצים גרסה משחקית יותר?</b> נכנסים לתחנה שלכם, ומשם לגן המשחקים. המשחקים משתמשים במילים מהשלבים שכבר התחלתם, ולכן הכי טוב לעבור קודם בתחנה ואז לשחק. בגן יש:</p>
      <ul class="glist">${gl.map(g=>`<li>${g.e} <b>${g.name}</b>: ${g.d}</li>`).join("")}</ul>
      <p>🐛 <b>טולי התולעת:</b> נתקעים בתרגיל? הכפתור הירוק למטה בצד קורא לה. ובפינה של טולי יש שאלות על חוקי הקריאה.</p>
      <p>🦉 <b>ינשופי:</b> כל תשובה נכונה מביאה כוכב ובלוט. בכוכבים ינשופי גדל, ובבלוטים מאכילים אותו וקונים לו בגדים בארון.</p>
      </details>
    </div></details>`;
}
/** כפתורי המשך מהיר בראש המפה. */
function quickRow(){
  const c=curChapter();
  return `<div class="row qrow"><button class="btn" data-act="continueHere()">📍 להמשיך מאיפה שעצרתי: ${c.e} ${c.t}</button></div>
    <div class="row qrow"><button class="btn alt" data-act="showTexts()">📖 טקסטים</button><button class="btn alt" data-act="showGames()">🎪 גן המשחקים</button><button class="btn alt" data-act="startTuliQuiz()">🐛 הפינה של טולי</button>${wheelReady()?`<button class="btn ghost" data-act="showWheel()">🎡 גלגל המזל</button>`:""}</div>`;
}
/** כפתור של שלב במפה: שם, אות וכוכבים. */
function nodeHTML(L,li){ const st=save.stars[L.id]||0;
  return `<button class="node open" data-act="${act((p0)=>{startLevel(p0)}, li)}"><span class="k">${L.key}</span><span>${bidiT(L.title)}</span><span class="st">${"★".repeat(st)}${"☆".repeat(3-st)}</span></button>`; }
/** מצייר את מפת המסע: הפרקים עם השלבים שלהם. */
function mapHTML(){
  const cur=curChapter(); if(OPEN_CH===null) OPEN_CH=cur.id;
  let n=0, h=`<h2 class="maptitle">🗺️ מפת המסע</h2><div class="trail"><div class="tflag start">🏁 ההתחלה</div>`;
  CHAPTERS.forEach(c=>{
    if(c.flag){ h+=`<div class="tflag">${c.flag}</div>`; return; }
    const st=chState(c), isCur=c.id===cur.id, open=OPEN_CH===c.id && !c.future;
    const bg=c.bg||(c.w!==undefined?(WORLD_COLORS[c.w]||["#f1ecff","#e8f4ff","#fff0e6","#eef7ee","#fdf2d8"][c.w-9]||"#f4f1ec"):(c.future?"#f4f1ec":"#fff1d6"));
    let prog="";
    if(c.kind==="letters") prog=`${(save.letters||[]).length} מתוך 26 אותיות`;
    else if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w); prog=`${tx.filter(t=>txDone(t.id)).length} מתוך ${tx.length} טקסטים · ${vocabKnown(c.id)} מתוך ${((window.VOCAB||{})[c.id]||[]).length} מילים`; }
    else if(!c.future){ const ls=chLevels(c); prog=`${ls.filter(([L])=>(save.stars[L.id]||0)>0).length} מתוך ${ls.length} שלבים`; }
    h+=`<div class="stn ${st} ${isCur?"cur":""}" id="st_${c.id}">
      <div class="dot" style="background:${bg}">${st==="done"?"✓":c.e}<small>${c.future?"":n}</small></div>
      <div class="scard" style="background:${bg}">
        <div class="shead" ${c.future?"":`data-act="toggleCh('${c.id}')"`}>
          <div><b class="stitle">תחנה ${n}: ${c.t}</b> ${isCur?`<span class="here">📍 את כאן</span>`:""}${st==="done"?` <span class="donebadge">✓ הושלם</span>`:""}${c.future?` <span class="soon">🚧 בבנייה</span>`:""}
          <div class="ssub">${c.sub}</div>${prog?`<div class="hint" style="text-align:right">${prog}</div>`:""}</div>
          ${c.future?"":`<span class="chev">${open?"▲":"▼"}</span>`}
        </div>
        ${open?chapterBody(c):""}
      </div></div>`;
    n++;
  });
  return h+`<div class="tflag end">🏆 קריאה חופשית באנגלית</div></div>`;
}
/** תוכן הפרק c כשהוא פתוח: אותיות או רשימת שלבים ומשחקים. */
function chapterBody(c){
  if(c.kind==="letters") return `<div class="sbody">
    <p>כאן מכירים כל אות: איך קוראים לה, איך היא נשמעת, ואיך היא נראית גדולה וקטנה. גם למי שכבר מכירה, זה חיזוק טוב.</p>
    <div class="row"><button class="btn" data-act="showLetters()">🔤 לכל האותיות</button></div>
    <h4>🎮 משחקי אותיות</h4><div class="gchips">${LGAMES.map((g,i)=>`<button class="gchip" data-act="${introOn("lg"+i,"startLGame("+i+")")}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`).join("")}</div></div>`;
  if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w), V=(window.VOCAB||{})[c.id]||[], gt=GTOPICS();
    const gch=id=>{ const g=XGAMES.find(x=>x.id===id); return g?`<button class="gchip" data-act="${introOn(id,g.run.replace("$C",c.id))}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`:""; };
    return `<div class="sbody">
      <h4>📖 טקסטים לתחנה הזאת</h4><div class="txlist">${foldList(tx.map(txTile),4,"טקסטים")}</div>
      <h4>🃏 ${V.length} מילים של התחנה <span class="hint">${vocabKnown(c.id)} כבר יודעת</span></h4>
      <div class="gchips">${foldList(c.games.map(gch),4,"משחקים")}</div>
      ${c.gram.length?`<h4>✏️ דקדוק לתחנה</h4><div class="gchips">${c.gram.map(id=>{ const i=gt.findIndex(t=>t.id===id); return i<0?"":`<button class="gchip" data-act="startGrTopic(${i})">${gIcon(gt[i])} <b>${gName(gt[i])}</b><span>${gt[i].qs.length} משפטים</span></button>`; }).join("")}</div>`:""}
      <h4>🐛 ועוד</h4><div class="gchips">${gch("tuli")}</div></div>`; }
  const ls=chLevels(c), tx=(window.TEXTS||[]).filter(t=>t.w===c.w);
  const gl=GAMES.filter(g=>!["bridge","tuli"].includes(g.id) && (c.w>=1 || !["pyramid"].includes(g.id)) && (g.minW||0)<=c.w && gameFits(g.id,c.w));
  return `<div class="sbody">
    <h4>📚 השלבים של התחנה <span class="hint">לפי הסדר, מימין לשמאל</span></h4><div class="path">${ls.map(([L,li])=>nodeHTML(L,li)).join("")}</div>
    ${tx.length?`<h4>📖 טקסטים לתחנה הזאת</h4><div class="txlist">${foldList(tx.map(txTile),4,"טקסטים")}</div>`:""}
    <h4>🎪 לשחק עם המילים של התחנה</h4><p class="hint" style="text-align:right">המשחקים כאן לוקחים מילים רק מהשלבים של התחנה הזאת.</p>
    <div class="gchips">${foldList(gl.map(g=>`<button class="gchip" data-act="${introOn(g.id,"SCOPE_W="+c.w+";"+g.run)}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`),4,"משחקים")}</div></div>`;
}

/* ==================================================================
   🔤 פרק האותיות
   ================================================================== */
// L=אות, nm=איך קוראים לה, s=צליל (או שניים), w=מילה לדוגמה, e=תמונה, tip=הערה
const LETTERS = [
 {L:"A",nm:"אֵיי",s:["אַ קצרה, כמו ב-apple","אֵיי ארוכה, כמו ב-cake"],w:"apple",e:"🍎"},
 {L:"B",nm:"בִּי",s:["בּ"],w:"bus",e:"🚌"},
 {L:"C",nm:"סִי",s:["ק, כמו ב-cat","ס לפני e, i, y, כמו ב-city"],w:"cat",e:"🐱"},
 {L:"D",nm:"דִי",s:["ד"],w:"dog",e:"🐶"},
 {L:"E",nm:"אִי",s:["אֶ קצרה, כמו ב-egg","אִי ארוכה, כמו ב-he"],w:"egg",e:"🥚"},
 {L:"F",nm:"אֶף",s:["פ רפה"],w:"fish",e:"🐟"},
 {L:"G",nm:"גִ׳י",s:["ג, כמו ב-goat","ג׳ לפעמים לפני e, i, y, כמו ב-giraffe"],w:"goat",e:"🐐"},
 {L:"H",nm:"אֵייץ׳",s:["ה, נושפים"],w:"hat",e:"🎩"},
 {L:"I",nm:"אַיי",s:["אִ קצרה, כמו ב-insect","אַיי ארוכה, כמו ב-ice"],w:"insect",e:"🐞"},
 {L:"J",nm:"גֵ׳יי",s:["ג׳"],w:"juice",e:"🧃"},
 {L:"K",nm:"קֵיי",s:["ק"],w:"kite",e:"🪁"},
 {L:"L",nm:"אֶל",s:["ל"],w:"lion",e:"🦁"},
 {L:"M",nm:"אֶם",s:["מ"],w:"moon",e:"🌙"},
 {L:"N",nm:"אֶן",s:["נ"],w:"nose",e:"👃"},
 {L:"O",nm:"אוֹ",s:["אָ עמוקה, כמו ב-octopus","אוֹ ארוכה, כמו ב-go"],w:"octopus",e:"🐙"},
 {L:"P",nm:"פִּי",s:["פּ, תמיד דגושה"],w:"pig",e:"🐷"},
 {L:"Q",nm:"קְיוּ",s:["קוו. כמעט תמיד באה עם u: qu"],w:"queen",e:"👑"},
 {L:"R",nm:"אָר",s:["ר אנגלית: הלשון לא נוגעת בכלום"],w:"rabbit",e:"🐰"},
 {L:"S",nm:"אֶס",s:["ס, ולפעמים ז, כמו ב-dogs"],w:"sun",e:"☀️"},
 {L:"T",nm:"טִי",s:["ט"],w:"tree",e:"🌳"},
 {L:"U",nm:"יוּ",s:["אַ רפויה, כמו ב-umbrella","יוּ ארוכה, כמו ב-unicorn"],w:"umbrella",e:"☂️"},
 {L:"V",nm:"וִי",s:["ו, עם השיניים על השפה התחתונה"],w:"van",e:"🚐"},
 {L:"W",nm:"דַבְּל-יוּ",s:["וו, עם שפתיים עגולות"],w:"web",e:"🕸️"},
 {L:"X",nm:"אֶקְס",s:["קס, בעיקר בסוף מילה"],w:"box",e:"📦"},
 {L:"Y",nm:"וַאי",s:["י בתחילת מילה, כמו ב-yes","בסוף: אִי (happy) או אַיי (my)"],w:"yo-yo",e:"🪀"},
 {L:"Z",nm:"זִי",s:["ז"],w:"zebra",e:"🦓"}
];
const CONFUSE = [
 {set:["b","d"],tip:"טריק: המילה <bdi class='en'>bed</bdi> נראית כמו מיטה. b בצד אחד ו-d בצד השני, כמו שני קצוות המיטה.",
  items:[["bed",0],["dog",0],["bag",0],["dig",0],["bus",0],["desk",0],["big",0],["duck",0],["sad",2],["cab",2],["red",2],["web",2],["tub",2],["mad",2],["bib",0],["dad",0]]},
 {set:["p","q"],tip:"q כמעט תמיד באה עם u אחריה: <bdi class='en'>queen, quick</bdi>. אם אין u, זו כנראה p.",
  items:[["pen",0],["pig",0],["queen",0],["quiz",0],["pot",0],["quick",0],["pan",0],["quilt",0],["cup",2],["map",2]]},
 {set:["b","p"],tip:"b עם הבטן למעלה, p עם הבטן למעלה והקו יורד למטה, מתחת לשורה.",
  items:[["bat",0],["pat",0],["big",0],["pig",0],["bin",0],["pin",0],["cab",2],["cap",2],["tub",2],["tup",-1]].filter(x=>x[1]>=0)},
 {set:["m","w"],tip:"m עומדת על שתי רגליים, כמו הר כפול. w פתוחה למעלה, כמו כוס.",
  items:[["man",0],["map",0],["wet",0],["win",0],["mug",0],["wig",0],["web",0],["mop",0],["ham",2],["cow",2]]},
 {set:["n","h"],tip:"h היא n עם קו ארוך למעלה, כמו כיסא עם משענת.",
  items:[["net",0],["hen",0],["nut",0],["hut",0],["nap",0],["hat",0],["hop",0],["nod",0]]}
];
/** כרטיס של אות i: שם, צליל וצורה גדולה וקטנה, ומסמן שנראתה. */
function letterCard(i){
  const x=LETTERS[i]; save.letters=save.letters||[]; if(!save.letters.includes(x.L)){ save.letters.push(x.L); persist(); }
  return `<div class="lcard">
    <div class="lbig"><span>${x.L}</span><span>${x.L.toLowerCase()}</span></div>
    <p class="lname">קוראים לה: <b>${x.nm}</b> <button class="btn ghost small2" data-act="speak('${x.L}',0.6)">🔊 השם</button></p>
    <div class="lsnd">${x.s.map(s=>`<div>🗣️ <b>הצליל:</b> ${bidiT(s)}</div>`).join("")}</div>
    <div class="lex"><span style="font-size:3em">${x.e}</span><bdi class="en" style="font-size:2em;font-weight:bold"><span class="focus">${x.w[0]}</span>${x.w.slice(1)}</bdi>
      <button class="btn alt small2" data-act="speak('${x.w}',0.55)">🔊 ${x.w}</button></div>
  </div>`;
}
let LI=0;
/** מציג את פרק האותיות (אות אחת או רשימה). */
function showLetters(i){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE=null; document.body.classList.remove("hasTuli");
  const seen=new Set(save.letters||[]);
  if(i===undefined){
    $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">🔤 תחנה 0: האותיות</span><span></span></div>
      <div class="card">${sisSay("otiya","👓 ברוכה הבאה לתחנת האותיות! באנגלית יש <b>26 אותיות</b>. לכל אות יש <b>שם</b> (איך קוראים לה באלף-בית) ו<b>צליל</b> (איך היא נשמעת בתוך מילה). לחיצה על אות פותחת אותה.")}
      <div class="lgrid">${LETTERS.map((x,j)=>`<button class="ltl ${seen.has(x.L)?"seen":""}" data-act="showLetters(${j})"><b>${x.L}</b> ${x.L.toLowerCase()}</button>`).join("")}</div>
      <div class="row"><button class="btn" data-act="showLetters(0)">להתחיל מ-A ←</button></div></div>
      <div class="card"><h3>🎮 משחקי אותיות</h3><div class="gchips">${LGAMES.map((g,j)=>`<button class="gchip" data-act="${introOn("lg"+j,"startLGame("+j+")")}">${g.e} <b>${g.name}</b><span>${g.d}</span></button>`).join("")}</div></div>`;
    window.scrollTo(0,0); return;
  }
  LI=i;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLetters()">→ לכל האותיות</button><span class="hint">אות ${i+1} מתוך 26</span><span></span></div>
    <div class="card">${letterCard(i)}
    <div class="row"><button class="btn ghost" data-act="${actFrom(i>0?`showLetters(${i-1})`:"showLetters()")}">→ הקודמת</button><button class="btn" data-act="${actFrom(i<25?`showLetters(${i+1})`:"lettersDone()")}">${i<25?`הבאה: ${LETTERS[i+1].L} ←`:"סיימתי את כל האותיות! ←"}</button></div></div>`;
  setTimeout(()=>speak(LETTERS[i].L,0.6),300);
  window.scrollTo(0,0);
}
/** חגיגה על סיום כל 26 האותיות: 3 כוכבים וקונפטי. */
function lettersDone(){ earn(3); confetti(); tone(SFX.gift); showLetters(); setTimeout(()=>toast("כל 26 האותיות! 🎉 +3 ⭐"),300); }
;
/* ---- js/16-letter-games.js ---- */
/* 16-letter-games.js: משחקי אותיות, מילות תפל, קופסאות, שרשרת, מיון, שירים וכרטיסיות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- משחקי אותיות ---- */
const LGAMES=[
 {e:"👂",name:"שומעים שם, מוצאים אות",d:"שומעים איך קוראים לאות ובוחרים אותה מתוך ארבע."},
 {e:"🔠",name:"גדולה וקטנה",d:"רואים אות גדולה ומוצאים את הקטנה שלה."},
 {e:"🔄",name:"אותיות שמתבלבלות",d:"b או d? p או q? שומעים מילה ובוחרים את האות החסרה."},
 {e:"🖼️",name:"באיזו אות זה מתחיל?",d:"רואים תמונה, שומעים מילה, ובוחרים את האות הראשונה."}
];
let LG=null;
/** בונה את שאלות משחק האותיות k, בארבע אפשרויות לכל שאלה. */
function lgItems(k){
  const AB=LETTERS.map(x=>x.L), pick4=(ans,pool)=>shuffle([ans,...shuffle(pool.filter(x=>x!==ans)).slice(0,3)]);
  if(k===0) return freshPick("lg0",AB,8).map(L=>({say:L,show:"🔊 איזו אות שמעת?",opts:pick4(L,AB),ans:L,x:`זו <b>${L}</b>, קוראים לה ${LETTERS[AB.indexOf(L)].nm}.`}));
  if(k===1){ const near={b:"dpq",d:"bpq",p:"bdq",q:"pbd",m:"wn",w:"mv",n:"hum",u:"nv",i:"lj",l:"it",h:"nk"};
    return freshPick("lg1",AB,8).map(L=>{ const l=L.toLowerCase(), pool=((near[l]||"")+"abcdefghijklmnopqrstuvwxyz").split(""); const o=[l]; pool.forEach(c=>{ if(o.length<4 && !o.includes(c)) o.push(c); });
      return {show:`<div class="big-en">${L}</div><p>מה האות הקטנה של <bdi class="en">${L}</bdi>?</p>`,opts:shuffle(o),ans:l,say:L,x:`<bdi class="en">${L}</bdi> גדולה, <bdi class="en">${l}</bdi> קטנה.`}; }); }
  if(k===2){ const all=CONFUSE.flatMap(c=>c.items.map(([w,i])=>({w,i,c})));
    return freshPick("lg2",all,8,x=>x.w+x.i+x.c.set.join()).map(({w,i,c})=>({say:w,show:`<div class="big-en">${w.slice(0,i)}<span class="blank">&nbsp;?&nbsp;</span>${w.slice(i+1)}</div><p>🔊 הקשיבי: איזו אות חסרה?</p>`,opts:c.set,ans:w[i],x:c.tip,en:true})); }
  const words=LETTERS.filter(x=>!/-/.test(x.w)).map(x=>[x.w,x.e]).concat(Object.entries(PIC).filter(([w])=>/^[a-z]+$/.test(w)).map(([w,v])=>[w,v[0]]));
  return freshPick("lg3",words,8,x=>x[0]).map(([w,e])=>({say:w,show:`<div class="pic">${e}</div><p>🔊 באיזו אות מתחילה המילה?</p>`,opts:pick4(w[0].toUpperCase(),AB),ans:w[0].toUpperCase(),x:`<bdi class="en">${w}</bdi> מתחילה ב-<b>${w[0].toUpperCase()}</b>.`}));
}
/** מתחיל משחק אותיות k. */
function startLGame(k){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="letters"; document.body.classList.add("hasTuli");
  LG={k,items:lgItems(k),i:0,good:0,tried:false}; drawLG();
}
/** מצייר את השאלה הנוכחית במשחק האותיות. */
function drawLG(){
  const g=LGAMES[LG.k];
  if(LG.i>=LG.items.length){ gameEnd("otiya",`startLGame(${LG.k})`,LG.good,LG.items.length,`<div class="row"><button class="btn ghost" data-act="showLetters()">🔤 לתחנת האותיות</button></div>`); return; }
  const it=LG.items[LG.i]; LG.tried=false;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLetters()">→ לתחנת האותיות</button><span class="hint">${g.e} ${g.name} · ${LG.i+1} מתוך ${LG.items.length}</span><span></span></div>
    <div class="progress"><div style="width:${Math.round(100*LG.i/LG.items.length)}%"></div></div>
    <div class="card" style="text-align:center">${it.show}
      ${it.say?`<div class="row"><button class="btn alt" data-act="speak('${it.say}',0.6)">🔊 שוב</button></div>`:""}
      <div class="row">${it.opts.map(o=>`<button class="opt en" style="font-size:2em;min-width:110px" data-act="lgPick(this,'${o}')">${o}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  if(it.say) setTimeout(()=>speak(it.say,0.6),350);
  window.scrollTo(0,0);
}
/** תשובה במשחק האותיות: בודק אם o נכונה ומגיב. */
function lgPick(b,o){
  const it=LG.items[LG.i];
  if(o===it.ans){ b.classList.add("right"); if(!LG.tried){ LG.good++; earn(1); } setMsg(praise()+"<br><span style='font-weight:normal'>"+it.x+"</span>","good");
    document.querySelectorAll(".opt").forEach(x=>x.disabled=true);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{LG.i++;drawLG()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); b.disabled=true; LG.tried=true; bad(); setMsg("לא בדיוק. "+it.x+" נסי שוב.","soft"); if(it.say) speak(it.say,0.5); }
}

/* ==================================================================
   🎮 משחקים חדשים: מנוע שאלות כללי, מילות תפל, קופסאות צלילים, שרשרת מילים,
   מיון מילים, שירי קריאה, כרטיסיות עם חזרה במרווחים, השלמת משפט, מילות קישור, ניסוח מחדש
   ================================================================== */
// מנוע שאלות כללי: items = [{show, opts, ans, x, say, en, tip}]
let QZ=null;
/** מתחיל חידון כללי לפי ההגדרה cfg (שאלות, אחות, משחק חוזר). */
function startQZ(cfg){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="qz"; document.body.classList.add("hasTuli");
  QZ=Object.assign({i:0,good:0,tried:false},cfg);
  if(!QZ.items.length){ $app.innerHTML=`<div class="card">${owlSay(cfg.empty||"עוד אין כאן מספיק מילים. כדאי להתחיל עוד כמה שלבים במפה 🙂")}<div class="row"><button class="btn" data-act="goMap()">🗺️ למפה</button></div></div>`; return; }
  drawQZ();
}
/** מצייר את השאלה הנוכחית בחידון הכללי, ובסופו את הסיכום. */
function drawQZ(){
  if(QZ.i>=QZ.items.length){ if(QZ.onEnd) QZ.onEnd(); gameEnd(QZ.sis,QZ.again,QZ.good,QZ.items.length,QZ.extra||""); return; }
  const it=QZ.items[QZ.i]; QZ.tried=false;
  const order=it.keep?it.opts.map((o,i)=>i):shuffle(it.opts.map((o,i)=>i));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${actFrom(QZ.back||"showGames()")}">→ חזרה</button><span class="hint">${QZ.title} · ${QZ.i+1} מתוך ${QZ.items.length}</span><span></span></div>
    <div class="progress"><div style="width:${Math.round(100*QZ.i/QZ.items.length)}%"></div></div>
    <div class="card">${QZ.intro&&QZ.i===0?sisSay(QZ.sis,QZ.intro):""}<div style="text-align:center">${it.show}</div>
      ${it.say?`<div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.7)}, it.say.replace(/`/g,""))}">🔊 להקשיב</button></div>`:""}
      <div class="row">${order.map(i=>`<button class="opt ${it.en||/^[A-Za-z0-9 ,.'!?;:-]+$/.test(it.opts[i])?"en":""}" style="${it.big?"font-size:1.6em;min-width:110px":""}" data-act="qzPick(this,${i})">${it.opts[i]}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div id="qzafter"></div><div class="row" id="nx"></div></div>`;
  if(it.autoSay) setTimeout(()=>speak(it.say,0.7),350);
  window.scrollTo(0,0);
}
/** תשובה בחידון הכללי: בודק אם i נכונה ומגיב. */
function qzPick(b,i){
  const it=QZ.items[QZ.i];
  if(i===it.ans){ b.classList.add("right"); if(!QZ.tried){ QZ.good++; earn(1); if(it.w) srsRecord(it.w,true); }
    setMsg(praise()+(it.x?"<br><span style='font-weight:normal'>"+it.x+"</span>":""),"good");
    if(it.after) document.getElementById("qzafter").innerHTML=it.after;
    if(it.sayAfter) speak(it.sayAfter,0.75);
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{QZ.i++;drawQZ()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); b.disabled=true; if(!QZ.tried){ if(it.w) srsRecord(it.w,false); confRecord(it.opts[it.ans],it.opts[i]); } QZ.tried=true; bad(); setMsg("לא בדיוק. "+(it.hint||it.x||"נסי שוב 🙂"),"soft"); }
}
const pickN=(arr,n,not)=>shuffle(arr.filter(x=>!not||!not.includes(x))).slice(0,n);
const realWords=()=>{ const s=new Set(Object.keys(allKnown())); Object.keys(PIC).forEach(w=>s.add(w)); Object.values(window.VOCAB||{}).forEach(L=>L.forEach(v=>s.add(v[0]))); (window.TEXTS||[]).forEach(t=>t.s.forEach(x=>txWords(x[0]).forEach(w=>s.add(cleanW(w))))); return s; };

/* ---- 🔊 מילות תפל ---- */
const NW={C:"bcdfghjklmnprstvz".split(""),V:"aeiou".split(""),D1:["sh","ch","th","wh"],D2:["sh","ch","th","ck","ng","ll","ss","ff"],
  B1:["bl","cl","fl","gl","pl","sl","br","cr","dr","fr","gr","pr","tr","sk","sm","sn","sp","st","sw"],B2:["nd","nt","mp","st","sk","lk","ft"],
  T:["ee","ea","ai","oa","oo","igh"],R:["ar","or","er","ir","ur"],SUF:["ing","ed","er","y"]};
const NW_LV=[{n:"תנועות קצרות",ex:"zop, mib"},{n:"צמדים",ex:"shom, vack"},{n:"צירופים",ex:"blim, sprand"},{n:"e קסומה",ex:"bape, tike"},{n:"צמדי תנועות",ex:"meep, joam"},{n:"r",ex:"varp, tirn"},{n:"מילים ארוכות",ex:"mibton, plimming"}];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const NW_BLOCK=new Set(["fuk","fuc","sht","dik","dic","cok","cum","tit","fag","nig","gay","sex","pis","pus","ass","cuk"]);
/** ממציא מילה בלי משמעות מצלילים ברמה lv, לתרגול פענוח. */
function nonsense(lv){
  const C=()=>rnd(NW.C), V=()=>rnd(NW.V);
  switch(lv){
    case 0: return C()+V()+C();
    case 1: return Math.random()<.5 ? rnd(NW.D1)+V()+C() : C()+V()+rnd(NW.D2);
    case 2: return Math.random()<.5 ? rnd(NW.B1)+V()+C() : C()+V()+rnd(NW.B2);
    case 3: return C()+rnd(["a","i","o","u"])+C()+"e";
    case 4: return C()+rnd(NW.T)+(Math.random()<.7?C():"");
    case 5: return C()+rnd(NW.R)+C();
    default: return (C()+V()+C())+(Math.random()<.5?(C()+V()+rnd(["n","t","d","m"])):rnd(NW.SUF));
  }
}
let NWS=null;
/** מתחיל תרגול מילים בלי משמעות ברמה lv. */
function startNonsense(lv){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="nonsense"; document.body.classList.add("hasTuli");
  if(lv===undefined){
    const mw=maxWorld(), def=scoped() ? ({0:0,0.5:4,1:1,2:2,3:3,4:4,5:5}[scopeTop()]??6) : Math.min(6,mw);
    $app.innerHTML=gameTop("tzlila","מילות תפל")+`<div class="card">${sisSay("tzlila","🔊 <b>מילות תפל</b> הן מילים שלא קיימות, כמו <bdi class='en'>zop</bdi> או <bdi class='en'>mib</bdi>. אי אפשר לנחש אותן מהזיכרון, ולכן הן מאמנות את <b>הפענוח עצמו</b>: צליל אחרי צליל. קוראים בקול, מקליטים, ומשווים להגייה הנכונה.")}
      <h3>באיזו רמה?</h3><div class="gchips">${NW_LV.map((x,i)=>`<button class="gchip ${i===def?"on":""}" data-act="startNonsense(${i})"><b>${i+1}. ${x.n}</b><span class="en" style="direction:ltr">${x.ex}</span></button>`).join("")}</div></div>`;
    window.scrollTo(0,0); return;
  }
  const real=realWords(), out=[], seen=new Set(save.nwSeen||[]);
  let guard=0; while(out.length<10 && guard++<500){ const w=nonsense(lv); if(real.has(w)||out.includes(w)||NW_BLOCK.has(w.slice(0,3))||seen.has(w)) continue; out.push(w); }
  save.nwSeen=(save.nwSeen||[]).concat(out).slice(-400); persist();
  NWS={lv,ws:out,i:0,good:0,hint:false}; drawNonsense();
}
/** מצייר את המילה הנוכחית בתרגול מילים בלי משמעות. */
function drawNonsense(){
  const w=NWS.ws[NWS.i];
  if(!w){ gameEnd("tzlila",`startNonsense(${NWS.lv})`,NWS.good,NWS.ws.length,`<p>מילות תפל הן אימון קשה במיוחד, כי אין למה להיאחז חוץ מהחוקים. כל הכבוד! 🌟</p><div class="row"><button class="btn ghost" data-act="startNonsense()">לבחור רמה אחרת</button></div>`); return; }
  $app.innerHTML=gameTop("tzlila","מילות תפל · "+NW_LV[NWS.lv].n,NWS.i,NWS.ws.length)+`<div class="card" style="text-align:center">
    <p>קראי בקול, צליל אחרי צליל. זו מילה שלא קיימת, אז אין צורך לחפש לה פירוש 🙂</p>
    ${NWS.hint?chunksHTML(w,NWS.lv===3?"@magic":"",true):`<div class="bigword">${w}</div>`}
    <div class="row">${recBtn(()=>NWS.ws[NWS.i])}<button class="btn alt" data-act="speak('${w}',0.55)">🔊 לשמוע איך זה נשמע</button>${NWS.hint?"":`<button class="btn ghost" data-act="${act(()=>{NWS.hint=true;drawNonsense()})}">💡 רמז: לחלק לצלילים</button>`}</div>
    <div class="msg" id="msg"></div>
    <div class="row"><button class="btn" data-act="${act(()=>{NWS.good++;earn(1);NWS.i++;NWS.hint=false;drawNonsense()})}">✔ קראתי נכון</button><button class="btn ghost" data-act="${act(()=>{NWS.i++;NWS.hint=false;drawNonsense()})}">🔁 היה לי קשה, הלאה</button></div></div>`;
  window.scrollTo(0,0);
}

/* ---- 📦 קופסאות צלילים ---- */
/** מאגר מילים פשוטות (2 עד 7 אותיות, בלי צירופים מורכבים) למשחק קופסת הצלילים. */
function sboxPool(){
  const ok=w=>/^[a-z]{2,7}$/.test(w) && !/e$|y$|x|q|gh|kn|wr|mb|ar|or|er|ir|ur|aw|ow|ou|oi|oy|tion|ture|le$/.test(w);
  return [...new Set([...(scoped()?[]:Object.keys(PIC).filter(ok)), ...[...learnedWords()].filter(ok)])].filter(w=>{ const n=chunk(w).length; return n>=2&&n<=6; });
}
/** מתחיל משחק קופסת הצלילים: כמה צלילים יש במילה. */
function startSoundBox(){
  const items=freshPick("sbox",sboxPool(),8).map(w=>{ const n=chunk(w).length, pic=PIC[w]?PIC[w][0]:"";
    const opts=["2","3","4","5","6"];
    return {show:`${pic?`<div class="pic">${pic}</div>`:`<div class="pic">👂</div>`}<p>🔊 כמה צלילים יש במילה ששמעת? <span class="hint">אפשר להגיד אותה לאט ולספור באצבעות</span></p>`,
      opts,ans:opts.indexOf(String(n)),say:w,autoSay:true,keep:true,big:true,
      x:`<bdi class="en">${w}</bdi>: ${n} צלילים, צליל בכל קופסה:`, after:`<div class="sboxes">${chunksHTML(w,"",true)}</div>`}; });
  startQZ({title:"📦 קופסאות צלילים",sis:"tzlila",again:"startSoundBox()",items,intro:"שומעים מילה, וסופרים כמה <b>צלילים</b> יש בה. לא אותיות! ב-<bdi class='en'>ship</bdi> יש 4 אותיות אבל 3 צלילים: ש, אִ, פּ. אחרי התשובה, המילה מתחלקת לקופסאות."});
}

/* ---- ⛓️ שרשרת מילים: מחליפים אות אחת ---- */
/** אוסף מילים קצרות (3 עד 4 אותיות) שהכירה, ומחזיר זוגות וקבוצה למשחק השרשרת. */
function chainPairs(){
  const ws=[...new Set([...learnedWords(),...(scoped()?[]:[...Object.keys(PIC),...Object.keys(TWIN_HE)])])].filter(w=>/^[a-z]{3,4}$/.test(w));
  const set=new Set(ws), pairs=[];
  ws.forEach(a=>ws.forEach(b=>{ if(a<b && a.length===b.length){ let d=0; for(let i=0;i<a.length;i++) if(a[i]!==b[i]) d++; if(d===1) pairs.push([a,b]); } }));
  return {pairs,set};
}
/** מתחיל משחק שרשרת מילים. */
function startChain(){
  const {pairs,set}=chainPairs();
  const items=freshPick("chain",pairs,8,p=>p.join("-")).map(p=>{ const [a,b]=Math.random()<.5?p:[p[1],p[0]];
    const k=[...a].findIndex((c,i)=>c!==b[i]);
    const others=[...set].filter(x=>x!==b&&x!==a&&x.length===a.length&&[...x].filter((c,i)=>c!==a[i]).length===1);
    const fake=[]; "abcdefghijklmnopqrstuvwxyz".split("").forEach(c=>{ const f=a.slice(0,k)+c+a.slice(k+1); if(f!==a&&f!==b) fake.push(f); });
    const opts=[...new Set([b,...pickN(others,2),...pickN(fake,5)])].slice(0,4);
    return {show:`<div class="big-en">${a}</div><p>🔊 החליפי <b>אות אחת</b> ב-<bdi class="en">${a}</bdi> כדי לקבל את המילה ששמעת. איזו מילה זו?</p>`,
      opts,ans:0,say:b,autoSay:true,en:true,x:`<bdi class="en">${a}</bdi> ← <bdi class="en">${b.slice(0,k)}<span class="focus">${b[k]}</span>${b.slice(k+1)}</bdi>: השתנתה רק האות ${k+1}.`};
  });
  startQZ({title:"⛓️ שרשרת מילים",sis:"otiya",again:"startChain()",items,intro:"משנים <b>אות אחת</b> ומקבלים מילה חדשה: מ-<bdi class='en'>cat</bdi> ל-<bdi class='en'>hat</bdi>, ומשם ל-<bdi class='en'>hot</bdi>. זה מאמן את העין לשים לב לכל אות, לא רק לראשונה."});
}

/* ---- 🗂️ מיון מילים לפי צליל ---- */
/** מתחיל משחק מיון מילים לפי הצליל, מהשלבים שלמדה. */
function startSort(){
  const ls=learnedLevels().filter(L=>L.words&&L.words.length>=4&&!/^r\d|heart/.test(L.id));
  if(ls.length<2){ startQZ({title:"🗂️ מיון מילים",sis:"otiya",items:[]}); return; }
  const pairs=[]; ls.forEach((a,i)=>ls.slice(i+1).forEach(b=>{ if(Math.abs(a.world-b.world)<=1) pairs.push([a,b]); }));
  const [A,B]=rnd(pairs.length?pairs:[[ls[0],ls[1]]]);
  const wa=pickN(A.words.map(x=>x[0]),4), wb=pickN(B.words.map(x=>x[0]).filter(w=>!wa.includes(w)),4);
  const items=shuffle(wa.map(w=>[w,0]).concat(wb.map(w=>[w,1]))).map(([w,k])=>({show:`<div class="big-en">${hlWord(w,[A,B][k].focus)}</div><p>לאיזו קבוצה שייכת המילה?</p>`,
    opts:[`${A.key}: ${A.title}`,`${B.key}: ${B.title}`],keep:true,ans:k,say:w,x:`<bdi class="en">${w}</bdi> שייכת ל-<b>${bidiT([A,B][k].title)}</b>.`}));
  startQZ({title:`🗂️ מיון: ${A.key} מול ${B.key}`,sis:"otiya",again:"startSort()",items,intro:`ממיינים מילים לשתי קבוצות לפי <b>הצליל</b>: <b>${bidiT(A.title)}</b> או <b>${bidiT(B.title)}</b>. קוראים את המילה בקול לפני שבוחרים. בכל סיבוב, זוג קבוצות אחר.`});
}
;
/* ---- js/16b-chants-and-cards.js ---- */
/* 16b-chants-and-cards.js: שירי קריאה (הד ויחד) וכרטיסיות אוצר מילים עם חזרה במרווחים, פירושים, השלמה, מילות קישור וניסוח מחדש.
   נטען מיד אחרי 16-letter-games.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- 🎵 שירי קריאה: הד, ואז יחד ---- */
let CH=null;
/** מציג את רשימת שירי הקריאה והחרוזים. */
function showChants(){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE=null; document.body.classList.remove("hasTuli");
  const mw=maxWorld(), C=window.CHANTS||[];
  $app.innerHTML=gameTop("zrima","שירי קריאה")+`<div class="card">${sisSay("zrima","🎵 <b>שירי קריאה</b>: חרוזים קצרים ומצחיקים, כל אחד עם הצלילים של תחנה אחרת. קודם <b>הד</b>: אני קוראת שורה, ואת חוזרת אחריי. אחר כך קוראות <b>יחד</b>. החרוז והקצב עוזרים לזכור, והקריאה החוזרת בונה שטף.")}
    <div class="txlist">${C.map((c,i)=>chantFits(c)?`<button class="txt ${(save.chDone||[]).includes(c.t)?"done":""}" data-act="startChant(${i})"><span>🎵 ${c.w<=mw?"מתאים לך":"מתקדם יותר"} ${(save.chDone||[]).includes(c.t)?"· ✓":""}</span><bdi class="en">${c.t}</bdi><span>${c.he}</span></button>`:"").join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל שיר קריאה i בקריאת הד. */
function startChant(i){ CH={c:window.CHANTS[i],idx:i,li:0,mode:"echo"}; ACTIVE="chant"; document.body.classList.add("hasTuli"); drawChant(); }
/** מצייר את השיר: שורות, מצב (הד או יחד) וכפתורי הקראה. */
function drawChant(){
  const c=CH.c, L=c.lines;
  if(CH.mode==="echo"){
    $app.innerHTML=gameTop("zrima","🎵 "+c.he,CH.li,L.length)+`<div class="card">${sisSay("zrima",`<b>הד:</b> לחצי 🔊, הקשיבי לשורה, ואז קראי אותה בעצמך באותו קצב. שורה ${CH.li+1} מתוך ${L.length}.`)}
      <div class="rtext" id="brs">${L.map((l,j)=>`<span class="rsent ${j===CH.li?"cur":j<CH.li?"":"dim"}" id="cl${j}">${j===CH.li?brSpans(l[0],0,false,true):l[0]}</span>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="chSay(0.7)">🔊 להקשיב לשורה</button><button class="btn ghost" data-act="chSay(0.5)">🐢</button>${micBtn("chMic()","עכשיו אני")}${recBtn(()=>CH.c.lines[CH.li][0])}</div>
      <div class="mean">${tsBtn(L[CH.li][0],L[CH.li][1])}</div><div class="msg" id="msg"></div>
      <div class="row"><button class="btn" data-act="${act(()=>{ if(CH.li<L.length-1){CH.li++;drawChant()} else {CH.mode='together';drawChant()} })}">${CH.li<L.length-1?"השורה הבאה ←":"עכשיו כל השיר יחד ←"}</button></div></div>`;
    setTimeout(()=>chSay(0.7),400);
  } else {
    $app.innerHTML=gameTop("zrima","🎵 "+c.he)+`<div class="card">${sisSay("zrima","<b>יחד:</b> לחצי 🔊 וקראי בקול <b>יחד איתי</b>. המילה שאני אומרת מודגשת, והעיניים הולכות אחריה. אפשר לחזור כמה פעמים שרוצים.")}
      <div class="rtext" id="brs">${L.map((l,j)=>`<span class="rsent" id="cl${j}">${brSpans(l[0],j*100,false,true)}</span>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="chAll(0.7)">🔊 קוראות יחד</button><button class="btn ghost" data-act="chAll(0.5)">🐢 לאט</button></div>
      <div class="row"><button class="btn" data-act="chDone()">סיימנו! 🎉</button></div></div>`;
  }
  window.scrollTo(0,0);
}
/** מקריא את השורה הנוכחית בשיר במהירות r ומדגיש מילה אחרי מילה. */
function chSay(r){ const el=document.getElementById("cl"+CH.li); if(!el) return; /* המסך התחלף לפני שהטיימר הגיע */ speakHL(CH.c.lines[CH.li][0],r,[...el.querySelectorAll(".w")]); }
/** מקריא את כל שורות השיר ברצף (קריאה יחד). */
function chAll(r){ let i=0; const n=CH.c.lines.length; const go=()=>{ if(i>=n||CH.mode!=="together") return; const el=document.getElementById("cl"+i); if(!el) return; speakHL(CH.c.lines[i][0],r,[...el.querySelectorAll(".w")],()=>{ i++; setTimeout(go,200); }); }; go(); }
/** בודק במיקרופון את השורה הנוכחית בשיר. */
function chMic(){ setMsg("מקשיב... 👂"); listenMic(alts=>{ if(!alts){ setMsg("לא שמעתי. לחצי שוב על 🎤.","soft"); return; }
  const [g,a]=brMarkHeard(document.getElementById("cl"+CH.li),alts); if(g===a){ setMsg("בדיוק כמו ההד! 🌟","good"); earn(1,true); } else setMsg(`${g} מתוך ${a} מילים נשמעו ברור.`,"soft"); }); }
/** מסמן שהשיר נקרא ושומר. בפעם הראשונה נותן פרס. */
function chDone(){ save.chDone=save.chDone||[]; const first=!save.chDone.includes(CH.c.t); if(first) save.chDone.push(CH.c.t); persist();
  gameEnd("zrima",`startChant(${CH.idx})`,0,0,`<p>${first?"שיר חדש באוסף! ":""}שירים קוראים שוב ושוב, וכל פעם זה זורם יותר 🎵</p><div class="row"><button class="btn ghost" data-act="showChants()">🎵 עוד שירים</button></div>`); }

/* ---- 🃏 אוצר מילים: כרטיסיות עם חזרה במרווחים (לייטנר) ---- */
const LEIT_GAP=[0,1,2,4,8,16];
const dayNum=()=>Math.floor(Date.now()/864e5);
/** נתוני הכרטיסיות השמורים: באיזו קופסת חזרה נמצאת כל מילה. */
function leit(){ return save.leit=save.leit||{}; }
/** כמה מילים בקבוצה set כבר יושבות טוב (קופסה 3 ומעלה). */
function vocabKnown(set){ const V=(window.VOCAB||{})[set]||[], L=leit(); return V.filter(v=>(L[v[0]]||{}).box>=3).length; }
let FC=null;
/** מתחיל תרגול כרטיסיות אוצר מילים לקבוצה set. */
function startCards(set){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE="cards"; document.body.classList.add("hasTuli");
  const V=(window.VOCAB||{})[set]||[], L=leit(), today=dayNum();
  const due=V.filter(v=>L[v[0]] && L[v[0]].due<=today).sort((a,b)=>L[a[0]].box-L[b[0]].box);
  const fresh=shuffle(V.filter(v=>!L[v[0]]));
  const deck=due.slice(0,10).concat(fresh.slice(0,Math.max(4,12-due.length))).slice(0,12);
  FC={set,deck:shuffle(deck),i:0,flip:false,good:0,again:[]};
  drawCard();
}
/** מדגיש בתוך משפט הדוגמה ex את המילה w. */
function exHTML(ex,w){ return ex.replace(new RegExp("\\b("+w+"\\w*)","i"),'<b class="focus">$1</b>'); }
/** מצייר את הכרטיסייה הנוכחית (מילה, פירוש ודוגמה). */
function drawCard(){
  const v=FC.deck[FC.i], ch=CHAPTERS.find(c=>c.id===FC.set)||{t:""};
  if(!v){
    if(FC.again.length){ FC.deck=shuffle(FC.again); FC.again=[]; FC.i=0; FC.flip=false; drawCard(); return; }
    gameEnd("zichrona",`startCards('${FC.set}')`,FC.good,0,`<p>מילים שידעת יחזרו בעוד כמה ימים, ומילים שהיו קשות יחזרו מחר. ככה הן נשמרות בזיכרון לאורך זמן 🧠</p><p>${vocabKnown(FC.set)} מילים כבר "בכיס" בתחנה הזאת.</p>`); return; }
  const b=(leit()[v[0]]||{}).box||0;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">🃏 כרטיסיות · ${ch.t} · ${FC.i+1} מתוך ${FC.deck.length}</span><span></span></div>
    <div class="card" style="text-align:center">
      ${FC.i===0&&!FC.flip?sisSay("zichrona","קוראים את המילה ואת המשפט, מנסים להיזכר מה היא אומרת, ורק אז הופכים את הכרטיס. <b>ידעתי</b> = המילה תחזור בעוד כמה ימים. <b>עוד לא</b> = היא תחזור עוד מעט."):""}
      <div class="fcard">${"⭐".repeat(b)}<div class="bigword" style="font-size:${cardWordSize(v[0])}">${v[0]}</div>
        ${posChipHTML(v[0])}
        <p class="en" style="font-size:1.35em;text-align:center">${exHTML(v[2],v[0])}</p>
        ${FC.flip?`<p style="font-size:1.6em"><b>${v[1]}</b></p>${familyHTML(v[0])}`:""}</div>
      ${FC.flip?twinBox(v[0].toLowerCase()):""}
      <div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.7)}, v[0].replace(/'/g,""))}">🔊 המילה</button><button class="btn ghost" data-act="${act((p0)=>{speak(p0,0.75)}, v[2].replace(/`/g,""))}">🔊 המשפט</button></div>
      <div class="row">${FC.flip?`<button class="btn" data-act="cardMark(1)">✔ ידעתי</button><button class="btn ghost" data-act="cardMark(0)">🔁 עוד לא</button>`:`<button class="btn" data-act="${act(()=>{FC.flip=true;drawCard()})}">🔄 להפוך את הכרטיס</button>`}</div></div>`;
  window.scrollTo(0,0);
}
/** מסמן שהמילה בכרטיסייה ידועה (ok) או לא, ומעביר אותה בין קופסאות החזרה. */
function cardMark(ok){
  const v=FC.deck[FC.i], L=leit(), e=L[v[0]]||{box:0};
  if(ok){ e.box=Math.min(5,e.box+1); e.due=dayNum()+LEIT_GAP[e.box]; FC.good++; earn(1,true); }
  else { e.box=1; e.due=dayNum()+1; FC.again.push(v); }
  L[v[0]]=e; persist(); FC.i++; FC.flip=false; drawCard();
}
/** רשימת מילות האוצר של הקבוצה set. */
function vocabPool(set){ return ((window.VOCAB||{})[set]||[]); }
/** מתחיל משחק פירושים לקבוצת המילים set. */
function startMeaning(set){
  const V=vocabPool(set);
  const items=freshPick("mean_"+set,V,8,v=>v[0]).map(v=>({show:`<div class="bigword" style="font-size:${cardWordSize(v[0])}">${v[0]}</div><p class="en" style="text-align:center">${exHTML(v[2],v[0])}</p><p>מה פירוש המילה?</p>`,
    opts:[v[1],...pickN([...new Set(V.map(x=>x[1]))].filter(h=>h!==v[1]),3)],ans:0,say:v[0],w:v[0],x:`<bdi class="en">${v[0]}</bdi> = ${v[1]}`}));
  startQZ({title:"🔤 מה פירוש המילה?",sis:"zichrona",again:`startMeaning('${set}')`,back:"goMap()",items,intro:"קוראים את המילה ואת המשפט שלה, ובוחרים פירוש. המשפט עוזר לנחש לפי ההקשר."});
}
/** מתחיל משחק השלמת משפטים לקבוצת המילים set. */
function startComplete(set){
  const V=vocabPool(set);
  const items=freshPick("comp_"+set,V,8,v=>v[0]).map(v=>{ const re=new RegExp("\\b"+v[0]+"\\w*","i"), m=v[2].match(re);
    const shown=m?v[2].replace(re,'<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;</span>'):v[2];
    return {show:`<p class="en" style="font-size:1.6em;text-align:center;line-height:1.8">${shown}</p><p>איזו מילה משלימה את המשפט?</p>`,
      opts:[v[0],...pickN(V.filter(x=>x!==v).map(x=>x[0]),3)],ans:0,en:true,w:v[0],x:`<bdi class="en">${v[0]}</bdi> = ${v[1]}`,sayAfter:v[2]}; });
  startQZ({title:"🧩 השלמת משפט",sis:"dikduka",again:`startComplete('${set}')`,back:"goMap()",items,intro:"כמו בפסיכומטרי: משפט עם מילה חסרה, וארבע אפשרויות. קוראים את כל המשפט, ומנסים להבין מה <b>ההקשר</b> דורש לפני שמסתכלים על התשובות."});
}
function startConnect(st){
  // בתחנה: רק מילות הקישור של הרמה שלה (games-level-fit.js). בלי תחנה: הכול
  const lv=st&&window.CONNECT_LV?CONNECT_LV[st]:0, pool=(window.CONNECT||[]).filter(q=>!lv||q.lv===lv);
  const items=freshPick("connect"+(lv?"_"+lv:""),pool,8,q=>q.s).map(q=>({show:`<p class="en" style="font-size:1.6em;text-align:center;line-height:1.8">${q.s.replace("___",'<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;</span>')}</p><p>איזו מילת קישור מתאימה?</p>`,
    opts:q.o,ans:q.a,en:true,x:q.x,sayAfter:q.s.replace("___",q.o[q.a])}));
  startQZ({title:"🔗 מילות קישור",sis:"dikduka",again:()=>st?startConnect(st):startConnect(),back:"goMap()",items,intro:"מילות קישור הן <b>שלטי הדרכים</b> של הטקסט: <bdi class='en'>but, so, because, however, although</bdi>. הן אומרות אם בא עכשיו ניגוד, סיבה, תוצאה או דוגמה. מי שמזהה אותן, מבין טקסט ארוך הרבה יותר בקלות."});
}
/** מתחיל תרגול ניסוח מחדש. בתחנה st רק משפטים של אותה תחנה. */
function startRestate(st){
  const pool=(window.RESTATE||[]).filter(q=>!st||!q.st||q.st===st);
  const items=freshPick("restate"+(st?"_"+st:""),pool,6,q=>q.s).map(q=>({show:`<p class="en" style="font-size:1.5em;text-align:center;line-height:1.8"><b>${q.s}</b></p><p>איזה משפט אומר <b>אותו דבר</b> במילים אחרות?</p>`,
    opts:q.o,ans:q.a,en:true,x:q.x}));
  startQZ({title:"🔁 ניסוח מחדש",sis:"zichrona",again:()=>st?startRestate(st):startRestate(),back:"goMap()",items,intro:"כמו בפסיכומטרי: משפט אחד, וארבעה ניסוחים. רק אחד אומר <b>בדיוק</b> את אותו הדבר. טיפ: שימי לב למילים קטנות שמשנות הכול: <bdi class='en'>not, only, few, never, unless</bdi>."});
}
// משחקים חדשים בגן המשחקים
GAMES.push(
 {id:"nonsense",e:"🔊❓",name:"מילות תפל",sis:"tzlila",run:"startNonsense()",d:"מילים שלא קיימות, כמו zop. קוראים צליל אחרי צליל."},
 {id:"sbox",e:"📦",name:"קופסאות צלילים",sis:"tzlila",run:"startSoundBox()",d:"שומעים מילה וסופרים כמה צלילים יש בה."},
 {id:"chain",e:"⛓️",name:"שרשרת מילים",sis:"otiya",run:"startChain()",d:"משנים אות אחת, למשל מ-cat ל-hat. בוחרים את המילה ששמעת."},
 {id:"sort",e:"🗂️",name:"מיון מילים",sis:"otiya",run:"startSort()",d:"ממיינים מילים לשתי קבוצות לפי הצליל. בכל סיבוב זוג אחר."},
 {id:"chants",e:"🎵",name:"שירי קריאה",sis:"zrima",run:"showChants()",d:"חרוזים מצחיקים. קודם הד: שומעים וחוזרים, ואז קוראים יחד."}
);
// משחקים לתחנות המתקדמות ($C = התחנה)
const XGAMES=[
 {id:"cards",e:"🃏",name:"כרטיסיות מילים",run:"startCards('$C')",d:"מילה, משפט, ולהפוך. מה שידעת חוזר בעוד כמה ימים."},
 {id:"meaning",e:"🔤",name:"מה פירוש המילה?",run:"startMeaning('$C')",d:"מילה במשפט, ובוחרים את הפירוש."},
 {id:"complete",e:"🧩",name:"השלמת משפט",run:"startComplete('$C')",d:"משפט עם מילה חסרה וארבע אפשרויות, כמו בפסיכומטרי."},
 {id:"connect",e:"🔗",name:"מילות קישור",run:"startConnect('$C')",d:"but, so, however, although: מה מחבר נכון?"},
 {id:"restate",e:"🔁",name:"ניסוח מחדש",run:"startRestate('$C')",d:"איזה משפט אומר אותו דבר? כמו בפסיכומטרי."},
 {id:"chants",e:"🎵",name:"שירי קריאה",run:"showChants()",d:"חרוזים לקריאת הד ולקריאה יחד."},
 {id:"tuli",e:"🐛",name:"הפינה של טולי",run:"startTuliQuiz()",d:"שאלות על חוקי הקריאה."}
];
;
/* ---- js/16c-word-family.js ---- */
/* 16c-word-family.js: חלק דיבר ומשפחת מילים בכרטיסיות האוצר (הנתונים ב-js/data/word-families.js). */

/** גודל המילה הגדולה בכרטיס (ערך CSS): עד 3em, וקטן יותר לפי רוחב המסך ואורך המילה, כדי שלא תיחתך בטלפון. */
function cardWordSize(w){ return `min(3em,calc((min(100vw,640px) - 130px)/${Math.max(w.length,1)}))`; }
/** תווית חלק דיבר בעברית ("n/v" נהיה "שם עצם / פועל"), או מחרוזת ריקה אם אין נתון. */
function posLabelHe(pos){
  const H=window.WORD_POS_HE||{};
  return (pos||"").split("/").map(p=>H[p]||"").filter(Boolean).join(" / ");
}
/** תגים קטנים מתחת למילה w (שורה אחת): חלק הדיבר, ואם יש גם הנושא (מדע, חברה, סביבה, כלכלה). */
function posChipHTML(w){
  const f=(window.WORD_FAMILY||{})[w], t=f?posLabelHe(f.pos):"", tp=(window.TOPIC_HE||{})[(window.WORD_TOPIC||{})[w]];
  return (t?`<span class="posChip">${t}</span>`:"")+(tp?` <span class="posChip topicChip">נושא: ${tp}</span>`:"");
}
/** כרטיס "המשפחה של המילה": הקרובות לפי חלק דיבר, כל אחת עם כפתור הקראה. ריק אם אין משפחה. */
function familyHTML(w){
  const f=(window.WORD_FAMILY||{})[w];
  if(!f||!f.fam.length) return "";
  const items=f.fam.map(([rw,rp])=>{
    const say=rw.replace(/'/g,"");
    return `<button class="famWord" data-act="${act((p0)=>{speak(p0,0.7)}, say)}" aria-label="להקשיב למילה ${say}"><bdi class="en">${rw}</bdi> <span class="famPos">${posLabelHe(rp)}</span> 🔊</button>`;
  }).join("");
  return `<div class="famBox"><b>המשפחה של המילה</b><div class="famRow">${items}</div></div>`;
}
;
/* ---- js/17-more-games.js ---- */
/* 17-more-games.js: משחקים נוספים והסבר לפני כל משחק.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ==================================================================
   🏝️ מפת האוצר, עמוד לכל תחנה, והסבר לפני כל משחק
   ================================================================== */
let BACK="goMap()";
const SHORT={letters:"האותיות",c1:"תנועות קצרות",c1b:"זוגות תנועות",c2:"צמדים",c3:"צירופים",c4:"e קסומה",c5:"שתי תנועות",c6:"r ומיוחדים",c7:"סיומות",c8:"מילים ארוכות",c9:"אותיות שקטות",f1:"יום-יום",f2:"טקסט מסביר",f3:"בגרות",f4:"אקדמית",f5:"פסיכומטרי"};
const MAP_PTS=[[880,165],[700,220],[520,165],[340,225],[150,175],[300,530],[560,500],[830,580],[770,770],[500,740],[340,790],[220,1060],[470,1110],[740,1060],[840,1240],[520,1300]];
/** הופך רשימת נקודות לנתיב SVG חלק, לציור הדרך במפת האוצר. */
function smoothPath(p){ let d=`M${p[0][0]} ${p[0][1]}`;
  for(let i=0;i<p.length-1;i++){ const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6], c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    d+=` C${c1.map(Math.round)} ${c2.map(Math.round)} ${p2}`; }
  return d; }
/** מצייר את מפת האוצר: דרך עם תחנות לפי הפרקים, וסימון הפרק הנוכחי. */
function treasureMap(){
  const st=CHAPTERS.filter(c=>c.id), cur=curChapter();
  const deco=(e,x,y,s)=>`<text x="${x}" y="${y}" font-size="${s||52}" text-anchor="middle">${e}</text>`;
  const plank=(x,y1,y2)=>{ let s=`<rect x="${x-34}" y="${y1}" width="68" height="${y2-y1}" fill="#a87443" rx="6"/>`; for(let y=y1+6;y<y2;y+=16) s+=`<rect x="${x-38}" y="${y}" width="76" height="9" rx="3" fill="#d9a066" stroke="#8a5a2b"/>`; return s+`<line x1="${x-38}" y1="${y1}" x2="${x-38}" y2="${y2}" stroke="#6e4a2c" stroke-width="4"/><line x1="${x+38}" y1="${y1}" x2="${x+38}" y2="${y2}" stroke="#6e4a2c" stroke-width="4"/>`; };
  const sign=(x,y,w,txt)=>`<g><rect x="${x-w/2}" y="${y-30}" width="${w}" height="52" rx="14" fill="#fffaf0" stroke="#c9a66b" stroke-width="4"/><text x="${x}" y="${y+5}" font-size="27" font-weight="bold" text-anchor="middle" fill="#5a3a1a">${txt}</text></g>`;
  let s=`<svg class="tmap" viewBox="0 0 1000 1400" role="img" aria-label="מפת האוצר">
   <defs><pattern id="waves" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 20 q20 -12 40 0 t40 0" fill="none" stroke="#86c4dc" stroke-width="3"/></pattern></defs>
   <rect x="0" y="0" width="1000" height="1400" rx="40" fill="#a9d8ea"/><rect x="0" y="0" width="1000" height="1400" rx="40" fill="url(#waves)"/>
   <path d="M50 100 Q60 35 200 45 L800 35 Q960 35 955 170 Q962 305 820 312 L430 305 Q300 330 220 318 Q60 330 50 220 Z" fill="#f3dfae" stroke="#c9a66b" stroke-width="6"/>
   <path d="M55 480 Q55 425 185 432 L825 440 Q965 448 955 600 L962 800 Q955 878 820 872 L190 872 Q50 875 55 760 Z" fill="#e6efc1" stroke="#a8b97a" stroke-width="6"/>
   <path d="M65 1030 Q75 975 225 985 L805 992 Q965 1000 952 1160 L945 1320 Q925 1392 780 1385 L200 1388 Q65 1385 65 1265 Z" fill="#f6e2c8" stroke="#c9a07a" stroke-width="6"/>
   ${plank(225,295,470)}${plank(272,888,1012)}
   ${sign(590,385,520,"🎉 מכאן כבר קוראים טקסטים!")}${sign(590,940,520,"🎓 מכאן: קריאה מתקדמת")}
   ${deco("🐳",900,395,56)}${deco("⛵",95,410,50)}${deco("🐙",900,955,50)}${deco("🐠",110,960,40)}
   ${deco("🌴",640,95,46)}${deco("🌴",950,275,40)}${deco("⛰️",390,650,60)}${deco("🌲",120,640,48)}${deco("🏰",650,700,52)}${deco("🌻",940,840,40)}
   ${deco("🌵",340,1240,48)}${deco("🧭",140,1340,56)}${deco("🗝️",660,1200,42)}
   <text x="500" y="90" font-size="30" font-weight="bold" text-anchor="middle" fill="#7a5320">אִי הצלילים</text>
   <text x="800" y="478" font-size="30" font-weight="bold" text-anchor="middle" fill="#56662e">יבשת המילים</text>
   <text x="380" y="1020" font-size="30" font-weight="bold" text-anchor="middle" fill="#7a4a20">חוף הקוראים</text>
   <path d="${smoothPath(MAP_PTS)}" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round"/>`;
  st.forEach((c,i)=>{ const [x,y]=MAP_PTS[i]||[500,700], state=chState(c), isCur=c.id===cur.id, last=i===st.length-1;
    const fill=state==="done"?"#ffe9a8":isCur?"#fff":"#fffaf0", stroke=state==="done"?"#d4a72c":isCur?"#e08a2e":"#8a5a2b";
    s+=`<g class="mstn" data-act="showStation('${c.id}')" tabindex="0" role="button" aria-label="תחנה ${i}: ${c.t}">
      ${isCur?`<circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#e08a2e" stroke-width="6" class="pulse"/>`:""}
      <circle cx="${x}" cy="${y}" r="48" fill="${fill}" stroke="${stroke}" stroke-width="${isCur?8:5}"/>
      <text x="${x}" y="${y+17}" font-size="${last?54:46}" text-anchor="middle">${last?"💰":c.e}</text>
      <circle cx="${x+38}" cy="${y-36}" r="19" fill="${state==="done"?"#2e8b57":"#5a3a1a"}"/>
      <text x="${x+38}" y="${y-28}" font-size="${state==="done"?24:22}" font-weight="bold" text-anchor="middle" fill="#fff">${state==="done"?"✓":i}</text>
      <text x="${x}" y="${y+84}" font-size="27" font-weight="bold" text-anchor="middle" fill="#2b1d12" stroke="#fffaf0" stroke-width="7" paint-order="stroke">${SHORT[c.id]||c.t}</text>
      ${isCur?`<text x="${x}" y="${y-62}" font-size="40" text-anchor="middle">📍</text>`:""}
    </g>`; });
  s+=`<text x="520" y="1388" font-size="0">.</text></svg>`;
  // בטלפון המפה המצוירת קטנה מדי (השמות נהיים בגודל של 9 פיקסלים), ולכן שם מוצגת רשימת תחנות גדולה במקומה
  const list=st.map((c,i)=>{ const state=chState(c), isCur=c.id===cur.id;
    return `<button class="stbtn${state==="done"?" done":""}${isCur?" cur":""}" data-act="showStation('${c.id}')"><span class="e">${i===st.length-1?"💰":c.e}</span><span class="t"><b>תחנה ${i}: ${SHORT[c.id]||c.t}</b><small>${c.sub||""}</small></span><span class="mk">${state==="done"?"✓":isCur?"📍":""}</span></button>`; }).join("");
  return `<div class="mapwrap">${s}<p class="hint" style="margin:6px 0 0">לחיצה על תחנה פותחת אותה · ✓ = תחנה שהושלמה · 📍 = התחנה הבאה שלך</p></div><div class="stlist">${list}</div>`;
}
// דף הסבר לפני שנכנסים לתחנה מהמפה: איך עובדים בתחנה, ואיך מקבלים עזרה
function stationIntro(id){
  const all=CHAPTERS.filter(c=>c.id), i=all.findIndex(c=>c.id===id), c=all[i];
  const what = c.kind==="letters"
    ? "1. לוחצים על אות, ושומעים את השם שלה ואת הצליל שלה.<br>2. עוברים אות אחרי אות, מ-A ועד Z.<br>3. בסוף יש משחקי אותיות קצרים."
    : c.adv
    ? "1. <b>טקסטים:</b> קוראים ועונים על שאלות.<br>2. <b>מילים:</b> כרטיסיות ומשחקים.<br>3. <b>דקדוק:</b> כרטיס חוק ותרגול."
    : "1. <b>שלבים:</b> בכל שלב חוק קריאה אחד, ואז מילים ומשפטים בקול.<br>2. לוחצים 🎤 וקוראים, וינשופי מקשיב.<br>3. <b>אחרי השלבים:</b> טקסטים ומשחקים.";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">תחנה ${i}</span><span></span></div>
    <div class="card intro">
      <div style="text-align:center"><div class="bigdot" style="margin:0 auto">${c.e}</div><h2 style="margin:10px 0 4px">תחנה ${i}: ${c.t}</h2><p style="font-size:1.1em;margin:0">${c.sub}</p></div>
      <div class="howbox"><h3>🧭 מה עושים בתחנה?</h3><div style="font-size:1.12em;line-height:1.9">${what}</div></div>
      <div class="howbox tulibox"><span style="font-size:2.2em">🐛</span><div><b>נתקעת?</b> לוחצים על הכפתור הירוק 🐛 למטה, וטולי עוזרת.</div></div>
      <p style="text-align:center">⭐ על כל תשובה נכונה: כוכב ובלוט לינשופי. אין שעון ואין לחץ.</p>
      <div class="row"><button class="btn big" data-act="showStation('${id}',true)">יאללה, נכנסים לתחנה ←</button></div>
      <p style="text-align:center;margin-top:14px"><label style="cursor:pointer"><input type="checkbox" style="width:22px;height:22px;vertical-align:middle" data-change="setSkipStIntro(this.checked)"> בפעם הבאה לדלג על ההסבר הזה</label></p>
    </div>`;
  window.scrollTo(0,0);
}
/** פותח את מסך התחנה id (אפשר לדלג על ההסבר). */
function showStation(id, skip){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  if(!skip && !save.skipStIntro){ stationIntro(id); return; }
  const all=CHAPTERS.filter(c=>c.id), i=all.findIndex(c=>c.id===id), c=all[i]; BACK=`showStation('${id}',true)`;
  let prog="";
  if(c.kind==="letters") prog=`${(save.letters||[]).length} מתוך 26 אותיות`;
  else if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w); prog=`${tx.filter(t=>txDone(t.id)).length} מתוך ${tx.length} טקסטים · ${vocabKnown(c.id)} מתוך ${((window.VOCAB||{})[c.id]||[]).length} מילים`; }
  else { const ls=chLevels(c); prog=`${ls.filter(([L])=>(save.stars[L.id]||0)>0).length} מתוך ${ls.length} שלבים`; }
  if(typeof levelTag==="function" && levelTag(c.id)) prog+=" · "+levelTag(c.id);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">תחנה ${i} מתוך ${all.length-1}</span><span></span></div>
    <div class="card sthead"><div class="bigdot">${chState(c)==="done"?"✓":c.e}</div>
      <div><h2 style="margin:0">תחנה ${i}: ${c.t}</h2><p style="margin:6px 0">${c.sub}</p><p class="hint" style="text-align:right;margin:0">${prog}</p></div></div>
    <div class="card">${chapterBody(c)}</div>${typeof stTestCard==="function"?stTestCard(c):""}
    <div class="row">${i>0?`<button class="btn ghost" data-act="showStation('${all[i-1].id}',true)">→ התחנה הקודמת</button>`:""}<button class="btn alt" data-act="goMap()">🗺️ למפה</button>${i<all.length-1?`<button class="btn ghost" data-act="showStation('${all[i+1].id}',true)">התחנה הבאה ←</button>`:""}</div>`;
  window.scrollTo(0,0);
}
/** מציג את מדריך "איך זה עובד". */
function showGuide(){
  BACK="showGuide()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">איך זה עובד?</span><span></span></div>${guideCard().replace("<details","<details open")}`;
  window.scrollTo(0,0);
}
/** מסך "המילים שלי": בנק המילים, אימון מילים דומות והזוגות האישיים. */
function showTools(){
  BACK="showTools()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">🧰 המילים שלי</span><span></span></div>`
    + bankCard()
    + `<div class="card" style="text-align:center">${owlSay("<b>מילים דומות אבל שונות</b> 👀 כמו <span class='en'>hat</span> ו-<span class='en'>hot</span>. אימון קצר של העין והאוזן, לאות האמצעית.")}
      <div class="row"><button class="btn alt" data-act="${introOn("pairs","startPairs()")}">👂👀 לאימון מילים דומות</button></div>${typeof confusionBlock==="function"?confusionBlock():""}</div>`
    + `<details class="moreList"><summary>➕ עוד כלים: הזוגות שלי, חזרה להיום, מבחן מיון ומורה</summary>`
    + myPairsCard()
    + (typeof srsToolsCard==="function"?srsToolsCard():"") + (typeof ptToolsCard==="function"?ptToolsCard():"") + (typeof tgToolsCard==="function"?tgToolsCard():"")
    + `</details>`
    + `<p class="legend">🎤 המיקרופון עובד ב-Edge או ב-Chrome כשיש אינטרנט. בפעם הראשונה הדפדפן ישאל אם מותר להשתמש בו, ולוחצים "אפשר".<br>מילה עם קו מנוקד ירוק היא <b>מילה שזוכרים בעל פה</b>, כמו the ו-is, כי היא לא לפי החוק.</p>`;
  window.scrollTo(0,0);
}
/* ---- הסבר לפני כל משחק ---- */
const RUNS=[];
/** רושם את הפעולה run להפעלה אחרי מסך ההסבר של משחק id, ומחזיר אותה לכפתור. */
function introOn(id, run){ RUNS.push(run); const n=RUNS.length-1; return act(()=>showIntroG(id,n)); }
/* מריץ מחרוזת הפעלה של משחק, למשל "SCOPE_W=3;startMemory()", בלי eval (ה-CSP אוסרת Function ו-eval).
   מותרים רק: השמה ל-SCOPE_W (מספר או null), השמה ל-SCOPE_SET (מערך מספרים או null), וקריאה לפונקציה גלובלית עם ארגומנטים של מחרוזת, מספר, true, false או null */
function runCode(code){
  const ARG=/\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|(-?\d+(?:\.\d+)?)|(true|false|null|undefined))\s*(,|$)/y;
  String(code).split(";").map(s=>s.trim()).filter(Boolean).forEach(st=>{
    let m=st.match(/^SCOPE_W\s*=\s*(null|undefined|-?\d+)$/);
    if(m){ SCOPE_W = (m[1]==="null"||m[1]==="undefined") ? null : +m[1]; return; }
    m=st.match(/^SCOPE_SET\s*=\s*(null|\[[\d.,\s]*\])$/);   // כמה תחנות יחד, למשל SCOPE_SET=[0,1,4]
    if(m){ SCOPE_SET = m[1]==="null" ? null : JSON.parse(m[1]); return; }
    m=st.match(/^([A-Za-z_$][\w$]*)\((.*)\)$/);
    if(!m || typeof window[m[1]]!=="function") return;
    const args=[]; ARG.lastIndex=0; let a;
    while(ARG.lastIndex<m[2].length && (a=ARG.exec(m[2]))){
      args.push(a[1]!==undefined?a[1]:a[2]!==undefined?a[2]:a[3]!==undefined?+a[3]:a[4]==="true"?true:a[4]==="false"?false:null);
      if(a[5]!==",") break;
    }
    window[m[1]].apply(window,args);
  });
}
/** מריץ את הפעולה הרשומה אחרי מסך ההסבר (במפרש הבטוח, בלי eval). */
function runIntro(idx){ runCode(RUNS[idx]); }
/* "בפעם הבאה לדלג על ההסבר": שמירת הבחירה (למשחק מסוים ולתחנה) */
function setSkipIntro(id, on){ save.skipIntro=save.skipIntro||{}; save.skipIntro[id]=on; persist(); }
/** שומר אם לדלג על ההסבר בכניסה לתחנה. */
function setSkipStIntro(on){ save.skipStIntro=on; persist(); }
const HOW={
 snakes:"1. קוראים בקול את המילה 🎤.<br>2. קראת נכון? זורקים קובייה.<br>3. סולם מעלה, נחש מוריד. מי שמגיעה ראשונה לסוף, מנצחת.",
 balloons:"1. שומעים מילה 🔊.<br>2. בלונים עם מילים עולים למעלה.<br>3. מפוצצים את הבלון עם המילה ששמעת.",
 missing:"1. רואים מילה עם אות חסרה, כמו <bdi class='en'>c_t</bdi>.<br>2. שומעים את המילה 🔊.<br>3. בוחרים איזו תנועה חסרה.",
 baskets:"1. שומעים מילה 🔊.<br>2. מחליטים איזו תנועה יש בה.<br>3. מכניסים אותה לסלסלה של הצליל הנכון.",
 build:"1. רואים תמונה ושומעים את המילה.<br>2. לוחצים על האותיות לפי הסדר.<br>3. לא יצא? לוחצים על אות בשורה כדי להחזיר אותה.",
 memory:"1. הופכים שני קלפים.<br>2. מחפשים מילה ואת התמונה שלה.<br>3. זוג נכון נשאר פתוח. ממשיכים עד שהכול פתוח.",
 pyramid:"1. המשפט גדל מילה אחרי מילה.<br>2. קוראים כל שורה בקול מההתחלה.<br>3. בסוף קוראים את כל המשפט כמה פעמים.",
 grammar:"1. בוחרים נושא.<br>2. קוראים את כרטיס החוק.<br>3. בכל משפט בוחרים את המילה שמשלימה.",
 tuli:"1. טולי שואלת על חוק קריאה.<br>2. נכון או לא נכון, או ארבע תשובות.<br>3. אחרי כל תשובה היא מסבירה.",
 nonsense:"1. בוחרים רמה.<br>2. מופיעה מילה שלא קיימת, כמו <bdi class='en'>zop</bdi>. קוראים אותה צליל אחרי צליל.<br>3. אפשר להקליט ולהשוות. מסמנים בעצמך אם יצא.",
 sbox:"1. שומעים מילה 🔊.<br>2. אומרים אותה לאט, וסופרים כמה צלילים יש בה. צלילים, לא אותיות!<br>3. בוחרים את המספר, ורואים את המילה מתחלקת לקופסאות.",
 chain:"1. רואים מילה, למשל <bdi class='en'>hop</bdi>.<br>2. שומעים מילה אחרת, ששונה ממנה רק באות אחת.<br>3. קוראים את ארבע האפשרויות ובוחרים את המילה ששמעת.",
 sort:"1. יש שתי קבוצות של צלילים, למשל a קצרה ו-a ארוכה.<br>2. קוראים כל מילה בקול.<br>3. מחליטים לאיזו קבוצה היא שייכת.",
 chants:"1. בוחרים שיר.<br>2. הד: שומעים שורה וחוזרים עליה.<br>3. יחד: קוראים את כל השיר עם ההקראה.",
 cards:"1. רואים מילה ומשפט, ומנסים להיזכר.<br>2. הופכים ובודקים.<br>3. ידעתי: חוזר בעוד כמה ימים. עוד לא: חוזר מחר.",
 meaning:"1. קוראים מילה ומשפט.<br>2. בוחרים את הפירוש הנכון מתוך ארבעה.<br>3. המשפט עוזר לנחש לפי ההקשר.",
 complete:"1. קוראים משפט שחסרה בו מילה.<br>2. מנסים להבין מה ההקשר צריך, עוד לפני שמסתכלים על התשובות.<br>3. בוחרים מתוך ארבע מילים. כמו בפסיכומטרי.",
 connect:"1. קוראים משפט עם מקום ריק באמצע.<br>2. שואלים: האם בא כאן ניגוד, סיבה, תוצאה או דוגמה?<br>3. בוחרים את מילת הקישור שמתאימה.",
 restate:"1. קוראים משפט.<br>2. קוראים ארבעה ניסוחים.<br>3. בוחרים את זה שאומר אותו דבר. שימי לב ל-<bdi class='en'>not, only, few</bdi>.",
 pairs:"1. רואים או שומעים מילה.<br>2. בוחרים בינה לבין מילה דומה מאוד, כמו <bdi class='en'>hat</bdi> ו-<bdi class='en'>hot</bdi>.<br>3. שמים לב לאות האמצעית.",
 lg0:"1. שומעים את השם של אות 🔊.<br>2. בוחרים אותה מתוך ארבע.",
 lg1:"1. רואים אות גדולה.<br>2. בוחרים את האות הקטנה שלה.",
 lg2:"1. שומעים מילה 🔊.<br>2. חסרה בה אות שמתבלבלת, כמו b או d.<br>3. בוחרים את האות הנכונה.",
 lg3:"1. רואים תמונה ושומעים מילה.<br>2. בוחרים באיזו אות היא מתחילה."
};
/** ההגדרה של משחק id (שם, סמל והסבר). */
function gameSpec(id){
  const g=GAMES.find(x=>x.id===id)||XGAMES.find(x=>x.id===id);
  if(g) return {e:g.e,name:g.name,sis:g.sis||{cards:"zichrona",meaning:"zichrona",complete:"dikduka",connect:"dikduka",restate:"zichrona",chants:"zrima",tuli:"tuli"}[id]||"yanshufi",d:g.d};
  if(/^lg\d/.test(id)){ const x=LGAMES[+id.slice(2)]; return {e:x.e,name:x.name,sis:"otiya",d:x.d}; }
  if(id==="pairs") return {e:"👂👀",name:"מילים דומות",sis:"otiya",d:""};
  return {e:"🎮",name:"משחק",sis:"yanshufi",d:""};
}
/** מציג מסך "מה עושים כאן" לפני משחק, עם כפתור התחלה. */
function showIntroG(id, idx){
  const run=RUNS[idx];
  if((save.skipIntro||{})[id]){ runCode(run); return; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE=null; document.body.classList.remove("hasTuli");
  const g=gameSpec(id), s=SISTERS[g.sis]||SISTERS.yanshufi;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${actFrom(BACK)}">→ חזרה</button><span class="hint">${g.e} ${g.name}</span><span></span></div>
    <div class="card intro" style="background:${s.bg}">
      <div style="text-align:center">${sis(g.sis,2.2)}<h2 style="margin:8px 0">${g.e} ${g.name}</h2>${g.d?`<p style="font-size:1.1em">${g.d}</p>`:""}</div>
      <div class="howbox"><h3>🧭 מה עושים כאן?</h3><div style="font-size:1.12em;line-height:1.9">${HOW[id]||g.d}</div></div>
      <div class="howbox tulibox"><span style="font-size:2.2em">🐛</span><div><b>נתקעת?</b> לוחצים על הכפתור הירוק 🐛 למטה, וטולי עוזרת.</div></div>
      <p style="text-align:center">⭐ כוכב על כל תשובה נכונה, ומדבקה בסוף. אין שעון ואין לחץ.</p>
      <div class="row"><button class="btn big" data-act="runIntro(${idx})">יאללה, מתחילים ←</button></div>
      <p style="text-align:center;margin-top:14px"><label style="cursor:pointer"><input type="checkbox" style="width:22px;height:22px;vertical-align:middle" data-change="setSkipIntro('${id}',this.checked)"> בפעם הבאה לדלג על ההסבר של המשחק הזה</label></p>
    </div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/17b-phrase-cards.js ---- */
/* 17b-phrase-cards.js: כרטיסיות לצירופי מילים (COLLOC) ולצירופי פועל (PHRASAL), עם חזרה במרווחים (לייטנר) כמו כרטיסיות האוצר.
   הנתונים ב-js/data/collocations.js וב-js/data/phrasal-verbs.js. נטען אחרי 17-more-games.js (צריך את HOW ו-XGAMES).
   משתמש ב-leit, LEIT_GAP, dayNum מ-16b. סקריפט רגיל (לא מודול): חולק היקף גלובלי. */

/** שני סוגי הצירופים: שם, כותרת וכל הצירופים בצורה אחידה {k מפתח לייטנר, en, he, ex}. */
const PHRASE_KINDS={
  colloc:{title:"צירופי מילים",pool:()=>(window.COLLOC||[]).map(c=>({k:"c:"+c.l+" "+c.r,en:c.l+" "+c.r,he:c.he,ex:c.ex}))},
  phrasal:{title:"צירופי פועל",pool:()=>(window.PHRASAL||[]).map(c=>({k:"p:"+c.p,en:c.p,he:c.he,ex:c.ex}))}
};
let PC=null;
/** כמה צירופים מסוג kind כבר "בכיס" (קופסה 3 ומעלה). */
function phraseKnown(kind){ const L=leit(); return PHRASE_KINDS[kind].pool().filter(p=>(L[p.k]||{}).box>=3).length; }
/** מדגיש את הצירוף בתוך משפט הדוגמה, אם הוא מופיע בו כמו שהוא. */
function phraseExHTML(ex,en){ const re=new RegExp("\\b("+en.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","i"); return ex.replace(re,'<b class="focus">$1</b>'); }
/** מתחיל תרגול כרטיסיות לסוג kind: קודם מה שהגיע זמנו לחזור, ואז חדשים. */
function startPhraseCards(kind){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE="cards"; document.body.classList.add("hasTuli");
  const V=PHRASE_KINDS[kind].pool(), L=leit(), today=dayNum();
  const due=V.filter(v=>L[v.k]&&L[v.k].due<=today).sort((a,b)=>L[a.k].box-L[b.k].box);
  const fresh=shuffle(V.filter(v=>!L[v.k]));
  const deck=due.slice(0,10).concat(fresh.slice(0,Math.max(4,12-due.length))).slice(0,12);
  PC={kind,deck:shuffle(deck),i:0,flip:false,good:0,again:[]};
  drawPhraseCard();
}
/** מצייר את הכרטיס הנוכחי: הצירוף והמשפט, ואחרי ההיפוך גם הפירוש. */
function drawPhraseCard(){
  const v=PC.deck[PC.i], K=PHRASE_KINDS[PC.kind];
  if(!v){
    if(PC.again.length){ PC.deck=shuffle(PC.again); PC.again=[]; PC.i=0; PC.flip=false; drawPhraseCard(); return; }
    gameEnd("zichrona",`startPhraseCards('${PC.kind}')`,PC.good,0,`<p>צירופים שידעת יחזרו בעוד כמה ימים, ואלה שהיו קשים יחזרו מחר 🧠</p><p>${phraseKnown(PC.kind)} מתוך ${K.pool().length} צירופים כבר "בכיס".</p>`); return; }
  const b=(leit()[v.k]||{}).box||0;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפה</button><span class="hint">🃏 ${K.title} · ${PC.i+1} מתוך ${PC.deck.length}</span><span></span></div>
    <div class="card" style="text-align:center">
      ${PC.i===0&&!PC.flip?sisSay("zichrona","קוראים את הצירוף ואת המשפט, מנסים להיזכר מה הוא אומר, ורק אז הופכים. <b>ידעתי</b> = הוא יחזור בעוד כמה ימים. <b>עוד לא</b> = הוא יחזור עוד מעט."):""}
      <div class="fcard">${"⭐".repeat(b)}<div class="bigword en" style="font-size:2.2em;overflow-wrap:anywhere">${v.en}</div>
        <p class="en" style="font-size:1.35em;text-align:center">${phraseExHTML(v.ex,v.en)}</p>
        ${PC.flip?`<p style="font-size:1.6em"><b>${v.he}</b></p>`:""}</div>
      <div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.7)}, v.en.replace(/'/g,""))}">🔊 הצירוף</button><button class="btn ghost" data-act="${act((p0)=>{speak(p0,0.75)}, v.ex.replace(/`/g,""))}">🔊 המשפט</button></div>
      <div class="row">${PC.flip?`<button class="btn" data-act="${act(()=>phraseMark(1))}">✔ ידעתי</button><button class="btn ghost" data-act="${act(()=>phraseMark(0))}">🔁 עוד לא</button>`:`<button class="btn" data-act="${act(()=>{PC.flip=true;drawPhraseCard()})}">🔄 להפוך את הכרטיס</button>`}</div></div>`;
  window.scrollTo(0,0);
}
/** מסמן שהצירוף ידוע (ok) או לא, ומעביר אותו בין קופסאות החזרה. */
function phraseMark(ok){
  const v=PC.deck[PC.i], L=leit(), e=L[v.k]||{box:0};
  if(ok){ e.box=Math.min(5,e.box+1); e.due=dayNum()+LEIT_GAP[e.box]; PC.good++; earn(1,true); }
  else { e.box=1; e.due=dayNum()+1; PC.again.push(v); }
  L[v.k]=e; persist(); PC.i++; PC.flip=false; drawPhraseCard();
}
;
/* ---- js/17c-phrase-match.js ---- */
/* 17c-phrase-match.js: משחק התאמה לצירופי מילים ולצירופי פועל, ורישום כל משחקי הצירופים בתחנות המתקדמות.
   צירופי מילים: מחברים חצי ראשון (make) לחצי שני (a decision). צירופי פועל: מחברים את הצירוף לפירוש בעברית.
   העיצוב של העמודות הוא מ-css/simfile.css (sim-match, sim-col). נטען אחרי 17b-phrase-cards.js.
   סקריפט רגיל (לא מודול): חולק היקף גלובלי. */

let PM=null;
/** בוחר n צירופים לסיבוב: לפי סוג, בלי חצי ראשון או חצי שני שחוזרים (כדי שההתאמה תהיה ברורה). */
function phrasePairs(kind,n){
  if(kind==="phrasal") return freshPick("pm_phrasal",window.PHRASAL||[],n,x=>x.p).map(x=>({a:x.p,b:x.he,say:x.ex}));
  const pool=freshPick("pm_colloc",window.COLLOC||[],n*3,x=>x.l+" "+x.r), L=new Set(), R=new Set(), out=[];
  pool.forEach(c=>{ if(out.length<n&&!L.has(c.l)&&!R.has(c.r)){ L.add(c.l); R.add(c.r); out.push({a:c.l,b:c.r,say:c.ex}); } });
  return out;
}
/** מתחיל משחק התאמה לסוג kind (colloc או phrasal). */
function startPhraseMatch(kind){
  if(window.speechSynthesis) speechSynthesis.cancel(); ACTIVE="pmatch"; document.body.classList.add("hasTuli");
  const pairs=phrasePairs(kind,6);
  PM={kind,pairs,left:pairs.map((p,i)=>i),right:shuffle(pairs.map((p,i)=>i)),sel:null,done:new Set(),good:0,missed:new Set()};
  drawPhraseMatch();
}
/** כפתור אחד בעמודה: side="a" או "b", i = מספר הזוג. */
function pmBtn(side,i){
  const p=PM.pairs[i], done=PM.done.has(i), en=PM.kind==="colloc"||side==="a";
  return `<button class="opt ${en?"en":""} ${done?"right":""} ${PM.sel&&PM.sel.side===side&&PM.sel.i===i?"sel":""}" ${done?"disabled":""} data-act="${act(()=>pmPick(side,i))}">${side==="a"?p.a:p.b}</button>`;
}
/** מצייר את שתי העמודות: מימין מה שקוראים, משמאל מה שמחברים אליו. */
function drawPhraseMatch(){
  const K=PHRASE_KINDS[PM.kind];
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">🔗 התאמה: ${K.title} · ${PM.done.size} מתוך ${PM.pairs.length}</span><span></span></div>
    <div class="card">${PM.done.size===0&&!PM.sel?sisSay("zichrona",PM.kind==="colloc"?"לוחצים על מילה אחת, ואז על המילה שהולכת איתה. למשל <bdi class='en'>make</bdi> עם <bdi class='en'>a decision</bdi>.":"לוחצים על צירוף, ואז על הפירוש שלו בעברית."):""}
      <div class="sim-match"><div class="sim-col">${PM.left.map(i=>pmBtn("a",i)).join("")}</div><div class="sim-col">${PM.right.map(i=>pmBtn("b",i)).join("")}</div></div>
      <div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
/** לחיצה על כפתור: הראשונה בוחרת, והשנייה בעמודה השנייה בודקת אם יש התאמה. */
function pmPick(side,i){
  if(!PM.sel||PM.sel.side===side){ PM.sel={side,i}; drawPhraseMatch(); return; }
  const a=side==="a"?i:PM.sel.i, b=side==="b"?i:PM.sel.i, ok=a===b||pmValid(PM.pairs[a],PM.pairs[b]);
  if(ok){ PM.done.add(a); if(b!==a) PM.done.add(b); if(!PM.missed.has(a)){ PM.good++; earn(1,true); } PM.sel=null; speak(PM.pairs[a].say,0.75);
    if(PM.done.size>=PM.pairs.length){ gameEnd("zichrona",`startPhraseMatch('${PM.kind}')`,PM.good,PM.pairs.length,""); return; }
    drawPhraseMatch(); setMsg(praise(),"good"); }
  else { PM.missed.add(a); PM.sel=null; bad(); drawPhraseMatch(); setMsg("לא מתאים. נסי שוב 🙂","soft"); }
}
/** צירוף מילים אחר שגם הוא נכון (למשל take a risk ו-take a chance): מקבלים אותו כהתאמה. */
function pmValid(pa,pb){ return PM.kind==="colloc" && (window.COLLOC||[]).some(c=>c.l===pa.a&&c.r===pb.b); }

// רישום המשחקים בתחנות המתקדמות (נפתחים מכרטיס התחנה, ראו chapters ב-15-bridge-steps.js)
XGAMES.push(
 {id:"pcol",e:"🃏",name:"כרטיסיות: צירופי מילים",sis:"zichrona",run:"startPhraseCards('colloc')",d:"make a decision, take a risk: איזו מילה הולכת עם איזו."},
 {id:"pphr",e:"🃏",name:"כרטיסיות: צירופי פועל",sis:"zichrona",run:"startPhraseCards('phrasal')",d:"give up, look after: פועל ועוד מילה, ופירוש חדש."},
 {id:"pmcol",e:"🔗",name:"התאמה: צירופי מילים",sis:"zichrona",run:"startPhraseMatch('colloc')",d:"מחברים כל מילה לזאת שהולכת איתה."},
 {id:"pmphr",e:"🔗",name:"התאמה: צירופי פועל",sis:"zichrona",run:"startPhraseMatch('phrasal')",d:"מחברים כל צירוף לפירוש שלו."}
);
Object.assign(HOW,{
 pcol:"1. רואים צירוף ומשפט, ומנסים להיזכר.<br>2. הופכים ובודקים.<br>3. ידעתי: חוזר בעוד כמה ימים. עוד לא: חוזר מחר.",
 pphr:"1. רואים צירוף פועל ומשפט.<br>2. מנסים לנחש מה הוא אומר, והופכים.<br>3. ידעתי: חוזר בעוד כמה ימים. עוד לא: חוזר מחר.",
 pmcol:"1. לוחצים על מילה בעמודה אחת.<br>2. לוחצים על המילה שהולכת איתה בעמודה השנייה.<br>3. זוג נכון נשאר ירוק.",
 pmphr:"1. לוחצים על צירוף באנגלית.<br>2. לוחצים על הפירוש שלו בעברית.<br>3. זוג נכון נשאר ירוק."
});
;
/* ---- js/18-online.js ---- */
/* 18-online.js: הגרסה באינטרנט והמעבר לכתובת מקומית.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ הגרסה באינטרנט ============ */
const WEB_URL = "https://noaroich12-arch.github.io/yanshufi/" + encodeURIComponent("המסע של ינשופי.html");
/** פותח את הגרסה שברשת עם ההתקדמות בכתובת (#import=), בלי היסטוריית הסבבים. */
function sendToWeb(){
  const data={...save}; delete data.seen; delete data.migrated; // בלי היסטוריית הסבבים, כדי שהקישור יהיה קצר
  const json=JSON.stringify(data);
  if(location.hostname==="localhost"){ // השרת המקומי פותח את האתר בכרום, עם ההתקדמות
    fetch("/to-chrome",{method:"POST",body:json}).then(r=>{ if(!r.ok) throw 0; toast("נפתח בכרום עם ההתקדמות שלך 🎉"); })
      .catch(()=>window.open(WEB_URL + "#import=" + encodeURIComponent(json), "_blank", "noopener"));
  } else window.open(WEB_URL + "#import=" + encodeURIComponent(json), "_blank", "noopener");
}

/* ============ מעבר לכתובת מקומית: כך הדפדפן זוכר את אישור המיקרופון ============ */
const LOCAL_URL = "http://localhost:8765/" + encodeURIComponent("המסע של ינשופי.html");
let fileModeBanner = false;
/** מעביר לכתובת המקומית (localhost) ושומר את ההתקדמות, כדי שהדפדפן יזכור את אישור המיקרופון. */
function goLocal(){
  const has = (save.total||0) || (save.bank||[]).length || (save.mine||[]).length || Object.keys(save.stars||{}).length;
  if(!save.migrated && has){ save.migrated=true; persist(); location.replace(LOCAL_URL + "#import=" + encodeURIComponent(JSON.stringify(save))); }
  else location.replace(LOCAL_URL);
}
/** מנקה נתוני התקדמות שהגיעו מהכתובת (#import=): רק טקסט, מספרים, רשימות ואובייקטים רגילים,
    בלי מפתחות מסוכנים ובלי תווי HTML, כדי שקישור זר לא יוכל להזריק תוכן למשחק. */
function cleanImport(v, depth){
  if(depth>8) return null;
  if(typeof v==="number") return isFinite(v) ? v : 0;
  if(typeof v==="boolean" || v===null) return v;
  if(typeof v==="string") return v.replace(/[<>"`\\]/g,"").slice(0,300);
  if(Array.isArray(v)) return v.slice(0,5000).map(x=>cleanImport(x,depth+1));
  if(typeof v==="object"){
    const out={};
    for(const k of Object.keys(v).slice(0,2000)){
      if(k==="__proto__"||k==="constructor"||k==="prototype"||!/^[\w\-.·֐-׿ ]{1,60}$/.test(k)) continue;
      out[k]=cleanImport(v[k],depth+1);
    }
    return out;
  }
  return null;
}
if(location.protocol==="file:"){
  // מאז שהמשחק באינטרנט: פתיחה של הקובץ מהתיקייה עוברת לגרסה באינטרנט, כדי שההתקדמות תהיה תמיד במקום אחד
  if(decodeURIComponent(location.pathname).endsWith("המסע של ינשופי.html")) location.replace(WEB_URL);
} else if(location.hash.startsWith("#import=")){
  try{
    const raw = decodeURIComponent(location.hash.slice(8));
    if(raw.length>300000) throw new Error("import too large");
    const data = cleanImport(JSON.parse(raw), 0);
    if(!data || typeof data!=="object" || Array.isArray(data)) throw new Error("import not an object");
    const hasHere = (save.total||0) || (save.bank||[]).length;
    // מעבירים רק אם כאן עוד אין התקדמות, או שמה שמגיע מתקדם יותר
    if(!hasHere || (data.total||0) >= (save.total||0)){ save = Object.assign(save, data); persist(); setTimeout(()=>toast("ההתקדמות שלך עברה לכאן! 🎉"),900); }
  }catch(e){}
  history.replaceState(null, "", location.pathname);
}
;
/* ---- js/18a-simfile-docx.js ---- */
﻿/* 18a-simfile-docx.js: קריאת קובץ וורד של "מילים דומות אך שונות" והפיכתו לצ'אנקים.
   הקובץ נקרא בדפדפן בלבד (לא נשלח לשום מקום), בלי ספרייה חיצונית: docx הוא zip, והדפדפן יודע לפתוח אותו.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/** מחזיר את הטקסט של הקובץ הפנימי name מתוך zip שנמצא בזיכרון (buf), או זורק שגיאה. */
async function simZipText(buf, name){
  const dv=new DataView(buf), u8=new Uint8Array(buf);
  let e=u8.length-22;
  while(e>=0 && dv.getUint32(e,true)!==0x06054b50) e--;
  if(e<0) throw new Error("not-zip");
  const n=dv.getUint16(e+10,true); let p=dv.getUint32(e+16,true);
  for(let i=0;i<n;i++){
    if(dv.getUint32(p,true)!==0x02014b50) break;
    const method=dv.getUint16(p+10,true), csize=dv.getUint32(p+20,true);
    const nl=dv.getUint16(p+28,true), el=dv.getUint16(p+30,true), cl=dv.getUint16(p+32,true), off=dv.getUint32(p+42,true);
    const fname=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));
    if(fname===name){
      const start=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true);
      const data=u8.subarray(start,start+csize);
      if(method===0) return new TextDecoder().decode(data);
      if(typeof DecompressionStream==="undefined") throw new Error("no-decompress");
      return await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    }
    p+=46+nl+el+cl;
  }
  throw new Error("no-document");
}

/** הילדים הישירים של רכיב XML לפי שם (tr, tc, p, r). */
const simKids=(el,local)=>Array.from(el.children).filter(c=>c.nodeName==="w:"+local);
/** כל הצאצאים של רכיב לפי שם מקומי. */
const simAll=(el,local)=>Array.from(el.getElementsByTagName("w:"+local));
/** הטקסט של ריצה (run) אחת. */
const simRunText=r=>simAll(r,"t").map(t=>t.textContent).join("");
/** האם הריצה מסומנת בצהוב. */
const simIsYellow=r=>simAll(r,"highlight").some(h=>h.getAttribute("w:val")==="yellow");

/** תא של מילה באנגלית: האותיות הצהובות נכנסות לסוגריים מרובעים, כמו Br[idge]. */
function simCellMarked(tc){
  let s="";
  simAll(tc,"r").forEach(r=>{ const t=simRunText(r); if(t) s+= simIsYellow(r) ? "["+t+"]" : t; });
  return s.replace(/\]\[/g,"").replace(/\s+/g," ").trim();
}
/** הטקסט הפשוט של תא (לתרגום בעברית). */
function simCellText(tc){ return simKids(tc,"p").map(p=>simAll(p,"r").map(simRunText).join("")).join(" ").replace(/\s+/g," ").trim(); }
/** האם מעל התא יש קו עבה (כך מסומנת תחילת צ'אנק בקובץ). */
function simThickTop(tc){
  return simAll(tc,"top").some(b=>{ const v=b.getAttribute("w:val"), sz=+b.getAttribute("w:sz")||0; return v && v!=="nil" && v!=="none" && sz>=12; });
}
/** מרחק עריכה בין שתי מילים (כמה אותיות צריך להחליף, להוסיף או למחוק). */
function simLev(a,b){
  const m=a.length, n=b.length; let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=cur; }
  return prev[n];
}
/** מסמן אוטומטית את האותיות המבדילות בצ'אנק שאין בו סימון צהוב: מה שבין ההתחלה המשותפת לסוף המשותף. */
function simAutoMark(words){
  const ws=words.map(w=>w.en.toLowerCase()), minL=Math.min(...ws.map(w=>w.length));
  let p=0; while(p<minL-1 && ws.every(w=>w[p]===ws[0][p])) p++;
  let s=0; while(s<minL-p-1 && ws.every(w=>w[w.length-1-s]===ws[0][ws[0].length-1-s])) s++;
  words.forEach(w=>{ const mid=w.en.slice(p,w.en.length-s); w.mk = mid ? w.en.slice(0,p)+"["+mid+"]"+w.en.slice(w.en.length-s) : w.en; });
}
/** מחלק שורות לצ'אנקים לפי דמיון בכתיב (כשאין בקובץ קווים עבים). */
function simGuessChunks(rows){
  const out=[];
  rows.forEach(r=>{ const cur=out[out.length-1], w=r.en.toLowerCase();
    if(cur && cur.some(x=>simLev(x.en.toLowerCase(),w)<=3)) cur.push(r); else out.push([r]); });
  return out;
}
/** מזהה קבוע לצ'אנק: המילים באותיות קטנות, ממוינות. כך אפשר לזכור בחירות גם אחרי העלאה מחדש. */
const simChunkId=words=>words.map(w=>w.en.toLowerCase()).sort().join("-");

/** קורא קובץ וורד ומחזיר {chunks:[{id,words:[{en,he,mk}]}], guessed}. זורק שגיאה אם הקובץ לא מתאים. */
async function simParseDocx(file){
  const xml=await simZipText(await file.arrayBuffer(),"word/document.xml");
  const doc=new DOMParser().parseFromString(xml,"application/xml");
  const rows=[];
  simAll(doc.documentElement,"tr").forEach(tr=>{
    const tcs=simKids(tr,"tc"); if(tcs.length<2) return;
    const mk=simCellMarked(tcs[0]), en=mk.replace(/[\[\]]/g,""), he=simCellText(tcs[1]);
    if(!/^[A-Za-z][A-Za-z' -]*$/.test(en) || !he) return;   // שורת כותרת, שורה ריקה או שורה שאינה מילה
    rows.push({en,he,mk:mk===en?"":mk,thick:simThickTop(tcs[0])});
  });
  if(!rows.length) throw new Error("no-words");
  const thick=rows.filter((r,i)=>i>0&&r.thick).length;
  const guessed = !(thick>=1 || rows.length<=6);
  let groups=[];
  if(!guessed) rows.forEach((r,i)=>{ if(i===0||r.thick) groups.push([]); groups[groups.length-1].push(r); });
  else groups=simGuessChunks(rows);
  const chunks=groups.map(g=>{
    const words=g.map(r=>({en:r.en,he:r.he,mk:r.mk}));
    if(words.length>1 && words.every(w=>!w.mk)) simAutoMark(words);
    words.forEach(w=>{ if(!w.mk) w.mk=w.en; });
    return {id:simChunkId(words),words};
  });
  return {chunks,guessed};
}
;
/* ---- js/18b-simfile-store.js ---- */
/* 18b-simfile-store.js: שמירת קובץ המילים הדומות בדפדפן (בתוך save.sim), וגם מיזוג כשמעלים קובץ מעודכן.
   save.sim = {name, at, chunks:[{id,words:[{en,he,mk}]}], sel:{id:true}, fresh:{id:true}, miss:{word:מספר}}
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/** הקובץ השמור (או null אם עוד לא הועלה). */
const simData=()=>save.sim&&save.sim.chunks&&save.sim.chunks.length?save.sim:null;
/** הצ'אנקים שיש בהם לפחות שתי מילים (רק בהם אפשר להבדיל בין מילים). */
const simUsable=()=>simData()?simData().chunks.filter(c=>c.words.length>=2):[];
/** הצ'אנקים שנבחרו לתרגול. */
const simSelected=()=>simUsable().filter(c=>simData().sel[c.id]);
const simWordSet=c=>new Set(c.words.map(w=>w.en.toLowerCase()));

/** שומר קובץ שנקרא: הבחירות הקודמות נשארות, וצ'אנק שלא היה בקובץ הקודם מסומן "חדש". */
function simStore(parsed,name){
  const old=simData(), sel={}, fresh={};
  parsed.chunks.forEach(c=>{
    const ws=simWordSet(c);
    const same=old&&old.chunks.find(o=>o.id===c.id);
    const kin=old&&old.chunks.find(o=>[...simWordSet(o)].some(w=>ws.has(w)));   // צ'אנק שנוספה לו מילה
    if(same) sel[c.id]=!!old.sel[same.id];
    else if(kin) sel[c.id]=!!old.sel[kin.id];
    if(old && !same && !kin) fresh[c.id]=true;
  });
  save.sim={name,at:Date.now(),chunks:parsed.chunks,sel,fresh,miss:(old&&old.miss)||{}};
  persist();
}
/** מסמן או מבטל צ'אנק אחד לתרגול. */
function simToggle(id,on){ simData().sel[id]=!!on; persist(); }
/** מסמן הכול, כלום, או רק את החדשים. */
function simSelectMode(mode){
  const d=simData(); simUsable().forEach(c=>{ d.sel[c.id] = mode==="all" ? true : mode==="fresh" ? !!d.fresh[c.id] : false; }); persist();
}
/** אחרי שצ'אנק הופיע במבחן הוא כבר לא "חדש". */
function simSeen(chunks){ const d=simData(); chunks.forEach(c=>{ delete d.fresh[c.id]; }); persist(); }
/** מוחק את הקובץ השמור (בלחיצה על "להסיר את הקובץ"). */
function simForget(){ delete save.sim; persist(); }
;
/* ---- js/18c-simfile-questions.js ---- */
/* 18c-simfile-questions.js: בונה את השאלות של מבחן המילים הדומות מהצ'אנקים (בלי ציור ובלי מנוע).
   סוגי שאלות: hear (שומעת ובוחרת כתיב), en2he, he2en, fill (השלמת האות המבדילה), type (כתיבה לפי תרגום),
   dict (הכתבה), build (בניית מילה מאותיות), match (התאמה של כל הצ'אנק).
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const simEsc=s=>A11y.escapeHtml(String(s));
/** מילים שנשמעות אותו דבר: אי אפשר להבדיל ביניהן בשמיעה, ולכן אין להן שאלות שמיעה והכתבה. */
const SIM_HOMO=[["meat","meet"],["beat","beet"],["bee","be"],["sea","see"],["read","red"],["so","sew"],["hear","here"],["to","two","too"],
  ["write","right"],["no","know"],["bare","bear"],["break","brake"],["by","buy"],["son","sun"],["tail","tale"],["wait","weight"],["week","weak"],
  ["whole","hole"],["wood","would"],["knight","night"],["flour","flower"],["eye","i"],["there","their"],["pair","pear"],["sail","sale"],["plain","plane"]];

/** חלקי המילה: [{t:טקסט, m:האם מסומן בצהוב}] מתוך הסימון Br[idge]. */
function simSegs(mk){ const out=[]; mk.split(/(\[[^\]]+\])/).forEach(p=>{ if(p) out.push(p[0]==="["?{t:p.slice(1,-1),m:true}:{t:p,m:false}); }); return out; }
/** המילה כ-HTML, עם האותיות המבדילות בצהוב. */
const simMarkHTML=w=>simSegs(w.mk).map(s=>s.m?`<mark class="smk">${s.t}</mark>`:s.t).join("");
/** מילה מהקובץ לפי הכתיב שלה (או undefined). */
function simLookup(en){ const d=simData(); let f; if(d) d.chunks.some(c=>c.words.some(w=>{ if(w.en.toLowerCase()===en.toLowerCase()){ f=w; return true; } })); return f; }
/** האם יש בצ'אנק מילה שנשמעת בדיוק כמו w. */
const simSameSound=(ch,w)=>ch.words.some(o=>o!==w && SIM_HOMO.some(g=>g.includes(w.en.toLowerCase())&&g.includes(o.en.toLowerCase())));
/** חלקי הפירוש (עד סימן / או פסיק או סוגריים), כדי לא להציע מילה שיש לה אותו פירוש. */
const simHeTokens=he=>he.split(/[\/,()]/).map(x=>x.trim()).filter(Boolean);

/** מילים מצ'אנקים אחרים הכי דומות בכתיב ל-w (בלי מילה עם אותו פירוש). */
function simNear(w,ch,n){
  const mine=simHeTokens(w.he), pool=[];
  simData().chunks.forEach(c=>{ if(c!==ch) c.words.forEach(x=>{ if(!simHeTokens(x.he).some(t=>mine.includes(t))) pool.push(x); }); });
  return pool.map(x=>({x,d:simLev(x.en.toLowerCase(),w.en.toLowerCase())+Math.random()*.9})).sort((a,b)=>a.d-b.d).slice(0,n).map(o=>o.x);
}
/** w והמילים שלידה בצ'אנק, ואם צריך עוד מילים דומות מצ'אנקים אחרים, עד 3-4 מילים בסך הכול. */
function simPool(ch,w,min){
  const mates=shuffle(ch.words.filter(x=>x!==w)).slice(0,3), pool=[w].concat(mates);
  if(pool.length<min) pool.push(...simNear(w,ch,min-pool.length));
  return shuffle(pool);
}
/** מחרוזת האות המבדילה אם יש בדיוק קטע אחד מסומן (ויש אותיות גם לפניו או אחריו), אחרת null. */
function simBlank(w){
  const s=simSegs(w.mk), mi=s.map(x=>x.m);
  if(mi.filter(Boolean).length!==1 || s.length<2) return null;
  const k=mi.indexOf(true); return {pre:s.slice(0,k).map(x=>x.t).join(""),seg:s[k].t,post:s.slice(k+1).map(x=>x.t).join("")};
}
/** אילו סוגי שאלות אפשר לשאול על מילה w בצ'אנק ch. */
function simTypes(ch,w){
  const t=["en2he","he2en","type"];
  if(simBlank(w)) t.push("fill");
  if(/^[A-Za-z]+$/.test(w.en)) t.push("build");
  if(!simSameSound(ch,w)){ t.push("hear","dict"); }
  return t;
}
/** אפשרות תשובה אחת: label (HTML), ok, info (מה להראות אם נבחרה בטעות). */
const simOpt=(label,ok,info,en)=>({label,ok,info,en:!!en});

/** בונה שאלה מסוג t על המילה w בצ'אנק ch (או שאלת התאמה לצ'אנק כולו). */
function simMake(t,ch,w){
  const it={t,ch,w};
  if(t==="match"){ it.pairs=shuffle(ch.words).slice(0,5); it.w=null; return it; }
  if(t==="hear"){
    it.say=w.en; it.autoSay=true;
    it.opts=simPool(ch,w,3).map(x=>simOpt(simMarkHTML(x),x===w,`זו המילה <bdi>${x.en}</bdi> = ${simEsc(x.he)}. הקשיבי שוב 🔊`,true));
  }
  else if(t==="en2he"){
    it.show=`<div class="big-en">${simMarkHTML(w)}</div>`; it.say=w.en;
    const seen=new Set([w.he]), list=[w].concat(simPool(ch,w,3).filter(x=>x!==w&&!seen.has(x.he)&&seen.add(x.he)));
    it.opts=shuffle(list).map(x=>simOpt(simEsc(x.he),x===w,`זה הפירוש של <bdi>${simMarkHTML(x)}</bdi>`));
  }
  else if(t==="he2en"){
    it.show=`<p class="sim-he">${simEsc(w.he)}</p>`;
    it.opts=simPool(ch,w,3).map(x=>simOpt(simMarkHTML(x),x===w,`<bdi>${x.en}</bdi> היא ${simEsc(x.he)}`,true));
  }
  else if(t==="fill"){
    const b=simBlank(w), segs=new Set([b.seg]);
    const others=[]; simData().chunks.forEach(c=>c.words.forEach(x=>{ const bx=x!==w&&simBlank(x); if(bx&&bx.seg!==b.seg) others.push(bx.seg); }));
    ch.words.forEach(x=>{ const bx=x!==w&&simBlank(x); if(bx) segs.add(bx.seg); });
    shuffle(others).forEach(s=>{ if(segs.size<4 && (segs.size<3||Math.random()<.5)) segs.add(s); });
    it.show=`<div class="big-en">${b.pre}<span class="blank">&nbsp;&nbsp;</span>${b.post}</div><p class="sim-he">${simEsc(w.he)}</p>`;
    it.opts=shuffle([...segs]).map(s=>{ const cand=b.pre+s+b.post, f=simLookup(cand);
      return simOpt(s,s===b.seg,`אז היה כתוב <bdi>${cand}</bdi>${f?` = ${simEsc(f.he)}`:`, וזו לא מילה בקובץ`}`,true); });
  }
  else if(t==="type"){ it.show=`<p class="sim-he">${simEsc(w.he)}</p>`; }
  else if(t==="dict"){ it.say=w.en; it.autoSay=true; }
  else if(t==="build"){
    const letters=w.en.toLowerCase().split(""), extra=[];
    ch.words.forEach(x=>{ if(x!==w) x.en.toLowerCase().split("").forEach(c=>{ if(!letters.includes(c)&&!extra.includes(c)) extra.push(c); }); });
    it.show=`<p class="sim-he">${simEsc(w.he)}</p>`;
    it.tiles=shuffle(letters.concat(shuffle(extra).slice(0,2))).map((c,i)=>({c,i}));
  }
  return it;
}
/** האם למילה הזו הייתה טעות בעבר (ואז היא מקבלת שאלה נוספת). */
const simWasMissed=w=>((simData().miss||{})[w.en.toLowerCase()]||0)>0;

/** מונע שתי שאלות ברצף על אותה מילה (ככל האפשר). */
function simSpread(items){
  for(let i=1;i<items.length;i++){
    if(items[i].w && items[i].w===items[i-1].w){
      const j=items.findIndex((x,k)=>k>i && x.w!==items[i].w);
      if(j>0){ const tmp=items[i]; items[i]=items[j]; items[j]=tmp; }
    }
  }
  return items;
}
/** בונה את כל תור השאלות: לכל מילה perWord סוגי שאלות שעוד לא נשאלו (freshPick), ולכל צ'אנק שאלת התאמה.
    words (לא חובה): רק מילים אלה (לפי הכתיב באותיות קטנות) יקבלו שאלות, לתרגול חוזר על טעויות. */
function simBuildQueue(chunks,perWord,words){
  const items=[];
  chunks.forEach(ch=>{
    ch.words.forEach(w=>{
      if(words && !words.has(w.en.toLowerCase())) return;
      const types=simTypes(ch,w);
      freshPick("sim:"+w.en.toLowerCase(),types,Math.min(types.length,perWord+(simWasMissed(w)?1:0))).forEach(t=>items.push(simMake(t,ch,w)));
    });
    if(!words || ch.words.some(w=>words.has(w.en.toLowerCase()))) items.push(simMake("match",ch));
  });
  return simSpread(shuffle(items));
}
;
/* ---- js/18d-simfile-render.js ---- */
/* 18d-simfile-render.js: ציור כל סוג שאלה במבחן המילים הדומות, ובדיקת התשובה שלו.
   כל פונקציית simRender* מחזירה HTML של השאלה. הניקוד והמעבר לשאלה הבאה נמצאים ב-18e-simfile-quiz.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const SIM_HEAD={hear:"👂 הקשיבי ובחרי איזו מילה שמעת",en2he:"מה הפירוש של המילה?",he2en:"איזו מילה באנגלית זו?",
  fill:"איזו אות (או אותיות) חסרה במילה?",type:"✍️ כתבי את המילה באנגלית",dict:"👂✍️ הקשיבי וכתבי את המילה",
  build:"🧩 בני את המילה מהאותיות",match:"🔗 חברי כל מילה לפירוש שלה"};
const simSayBtn=(text)=>`<div class="row"><button class="btn alt" data-act="${act((t)=>{speak(t,0.6)},text)}">🔊 לשמוע</button></div>`;

/** מצייר שאלה: כותרת, גוף לפי הסוג, ואזור הודעה וכפתור "הבא". */
function simRender(it){
  const body = it.t==="match" ? simRenderMatch(it) : it.t==="build" ? simRenderBuild(it) : (it.t==="type"||it.t==="dict") ? simRenderType(it) : simRenderChoice(it);
  return `<p class="sim-q">${SIM_HEAD[it.t]}</p>${body}<div class="msg" id="msg"></div><div class="row" id="nx"></div>`;
}
/** שאלה עם אפשרויות: שמיעה, תרגום לשני הכיוונים, והשלמת אות. */
function simRenderChoice(it){
  const show=(it.show||"")+((it.t==="hear"||it.t==="en2he")?simSayBtn(it.say):"");
  return `<div style="text-align:center">${show}</div><div class="row">${it.opts.map((o,i)=>
    `<button class="opt ${o.en?"en":""}" data-act="${act((k,el)=>simPick(k,el),i)}">${o.label}</button>`).join("")}</div>`;
}
/** תשובה באחת האפשרויות: נכון ממשיכים, טעות מסבירה מה בחרה. */
function simPick(i,el){
  const it=SIM.it, o=it.opts[i];
  if(!SIM.tried){ SIM.tried=1; simRecord(it,o.ok?1:0,1); }
  if(o.ok){ el.classList.add("right"); document.querySelectorAll("#app .opt").forEach(b=>b.disabled=true); simAfter(it); }
  else { el.classList.add("wrong"); el.disabled=true; bad(); setMsg("לא בדיוק. "+o.info,"soft"); }
}

/** שאלת כתיבה (לפי תרגום או לפי שמיעה). */
function simRenderType(it){
  setTimeout(()=>{ const f=document.getElementById("simIn"); if(f){ f.addEventListener("keydown",e=>{ if(e.key==="Enter") simCheckType(); }); if(it.t==="type") f.focus(); } },60);
  return `<div style="text-align:center">${it.show||""}${it.t==="dict"?simSayBtn(it.say):""}</div>
    <div class="row"><input id="simIn" class="inp en" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="הקלידי את המילה באנגלית">
    <button class="btn" data-act="${act(()=>simCheckType())}">בדיקה ✓</button></div>`;
}
/** המילה שהוקלדה, כשכל אות שלא מתאימה לכתיב הנכון מסומנת באדום. */
function simDiffHTML(typed,target){
  return [...typed].map((c,i)=>c===target[i]?c:`<span class="smiss">${simEsc(c)}</span>`).join("")+(typed.length<target.length?`<span class="smiss">_</span>`:"");
}
/** בודק את מה שהוקלד: נכון ממשיכים, טעות מראה אילו אותיות שונות, ובטעות שנייה מראה את המילה. */
function simCheckType(){
  const it=SIM.it, f=document.getElementById("simIn"); if(!f||!f.value.trim()) return;
  const typed=f.value.trim().toLowerCase().replace(/[^a-z' -]/g,""), target=it.w.en.toLowerCase();
  const ok=typed===target;
  if(!SIM.tried){ SIM.tried=1; simRecord(it,ok?1:0,1); }
  if(ok){ f.disabled=true; simAfter(it); return; }
  bad(); it.fails=(it.fails||0)+1;
  const hint=`הכתיב שלך: <bdi class="en">${simDiffHTML(typed,target)}</bdi>. האותיות באדום לא מתאימות.`;
  if(it.fails>=2){ f.disabled=true; setMsg(`${hint}<br>הכתיב הנכון: <bdi class="en">${simMarkHTML(it.w)}</bdi> = ${simEsc(it.w.he)}`,"soft"); simNextBtn(); speak(it.w.en,0.6); }
  else setMsg(hint+" נסי שוב 🙂","soft");
}

/** שאלת בניית מילה: אריחי אותיות שלוחצים עליהם לפי הסדר. */
function simRenderBuild(it){ it.got=[]; return `<div style="text-align:center">${it.show}</div><div id="simArea">${simBuildArea(it)}</div>`; }
/** החלק שמשתנה בבנייה: המשבצות והאריחים. */
function simBuildArea(it){
  const n=it.w.en.length;
  return `<div class="slots">${Array.from({length:n},(_,k)=>`<span class="slot sim-slot">${it.got[k]?it.got[k].c:""}</span>`).join("")}</div>
    <div class="ltiles">${it.tiles.map(t=>`<button class="ltile" ${it.got.some(g=>g.i===t.i)?"disabled":""} data-act="${act((k)=>simBuildPut(k),t.i)}">${t.c}</button>`).join("")}</div>
    <div class="row"><button class="btn ghost" data-act="${act(()=>{ SIM.it.got.pop(); simBuildRedraw(); })}">⌫ מחיקת האות האחרונה</button></div>`;
}
/** מצייר מחדש את אזור הבנייה. */
function simBuildRedraw(){ const a=document.getElementById("simArea"); if(a) a.innerHTML=simBuildArea(SIM.it); }
/** מוסיפה אות (אריח k). כשהמילה מלאה: בודקים. */
function simBuildPut(k){
  const it=SIM.it; if(it.got.some(g=>g.i===k)) return;
  it.got.push(it.tiles.find(t=>t.i===k)); simBuildRedraw();
  if(it.got.length<it.w.en.length) return;
  const ok=it.got.map(g=>g.c).join("")===it.w.en.toLowerCase();
  if(!SIM.tried){ SIM.tried=1; simRecord(it,ok?1:0,1); }
  if(ok){ document.querySelectorAll("#app .slot").forEach(s=>s.classList.add("good")); document.querySelectorAll("#app .ltile").forEach(b=>b.disabled=true); simAfter(it); }
  else { document.querySelectorAll("#app .slot").forEach(s=>s.classList.add("bad","shake")); bad();
    setMsg("לא בדיוק. נסי שוב, ושימי לב לאותיות שמבדילות בין המילים 🙂","soft");
    setTimeout(()=>{ it.got=[]; simBuildRedraw(); },900); }
}

/** שאלת התאמה: כל מילה בצ'אנק מחוברת לפירוש שלה. */
function simRenderMatch(it){
  it.sel=null; it.done=new Set(); it.errors=0; it.right=shuffle(it.pairs.map((w,i)=>i));
  return `<div class="sim-match"><div class="sim-col">${it.pairs.map((w,i)=>`<button class="opt en" id="ml${i}" data-act="${act((k)=>simMatchLeft(k),i)}">${simMarkHTML(w)}</button>`).join("")}</div>
    <div class="sim-col">${it.right.map(i=>`<button class="opt" id="mr${i}" data-act="${act((k)=>simMatchRight(k),i)}">${simEsc(it.pairs[i].he)}</button>`).join("")}</div></div>`;
}
/** בחירת מילה באנגלית בשאלת ההתאמה. */
function simMatchLeft(i){
  const it=SIM.it; if(it.done.has(i)) return;
  document.querySelectorAll(".sim-col .opt").forEach(b=>b.classList.remove("sel")); it.sel=i;
  document.getElementById("ml"+i).classList.add("sel"); speak(it.pairs[i].en,0.6);
}
/** בחירת פירוש בשאלת ההתאמה: אם מתאים למילה שנבחרה, הזוג ננעל. */
function simMatchRight(j){
  const it=SIM.it; if(it.sel===null||it.done.has(j)) return;
  if(it.sel===j){
    it.done.add(j); ["ml","mr"].forEach(p=>{ const b=document.getElementById(p+j); b.classList.remove("sel"); b.classList.add("right"); b.disabled=true; }); it.sel=null;
    if(it.done.size===it.pairs.length){ simRecord(it,Math.max(0,it.pairs.length-it.errors),it.pairs.length); simAfter(it); }
  } else {
    it.errors++; bad(); const w=it.pairs[it.sel];
    simMissWord(it.ch,w);
    setMsg(`<bdi>${w.en}</bdi> היא לא ${simEsc(it.pairs[j].he)}. נסי שוב 🙂`,"soft");
  }
}
;
/* ---- js/18e-simfile-quiz.js ---- */
/* 18e-simfile-quiz.js: מנוע המבחן של המילים הדומות: תור שאלות, ניקוד, שאלה חוזרת אחרי טעות, וסיכום.
   המצב: SIM = {mode, chunks, items, i, good, total, tried, it, stat:{chunkId:{ok,tot,miss:[מילים]}}, requeued:{מילה:מספר}}.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

let SIM=null;
const SIM_PER_WORD={long:5,short:3,retry:4};   // כמה סוגי שאלות לכל מילה

/** מתחיל מבחן. mode: long (כל הצ'אנקים), short (הנבחרים) או retry (רק המילים שטעתי בהן; r={chunks,set}). */
function simStart(mode,r){
  const chunks = mode==="long" ? simUsable() : mode==="retry" ? r.chunks : simSelected();
  if(!chunks.length){ SIM_NOTE="סמני לפחות צ'אנק אחד לתרגול 🙂"; showSimFile(); return; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="simfile"; document.body.classList.add("hasTuli");
  simSeen(chunks);
  SIM={mode,chunks,items:simBuildQueue(chunks,SIM_PER_WORD[mode],mode==="retry"?r.set:null),i:0,good:0,total:0,tried:0,it:null,stat:{},requeued:{}};
  simDraw();
}
/** המקום של צ'אנק בסטטיסטיקה של המבחן. */
const simStat=ch=>SIM.stat[ch.id]||(SIM.stat[ch.id]={ok:0,tot:0,miss:[]});
/** רושם שמילה נטעתה: בסיכום, ובזיכרון (כדי שבפעם הבאה היא תקבל שאלה נוספת). */
function simMissWord(ch,w){
  const k=w.en.toLowerCase(), st=simStat(ch); if(!st.miss.includes(k)) st.miss.push(k);
  const m=simData().miss; m[k]=(m[k]||0)+1; persist();
}
/** רושם תוצאה של שאלה בניסיון הראשון: good מתוך n. כוכב על כל הצלחה. טעות מחזירה את המילה בסוף עם שאלה מסוג אחר. */
function simRecord(it,good,n){
  const st=simStat(it.ch); SIM.total+=n; SIM.good+=good; st.tot+=n; st.ok+=good;
  if(good>0) earn(good);
  if(it.w && good<n){
    simMissWord(it.ch,it.w);
    const k=it.w.en.toLowerCase(); SIM.requeued[k]=(SIM.requeued[k]||0)+1;
    const other=simTypes(it.ch,it.w).filter(t=>t!==it.t);
    if(SIM.requeued[k]<=2 && other.length) SIM.items.push(simMake(other[Math.floor(Math.random()*other.length)],it.ch,it.w));
  }
  else if(it.w){ const m=simData().miss, k=it.w.en.toLowerCase(); if(m[k]>0){ m[k]--; persist(); } }
}
/** מציג את השאלה הנוכחית, או את הסיכום בסוף. */
function simDraw(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  if(SIM.i>=SIM.items.length){ simEnd(); return; }
  const it=SIM.it=SIM.items[SIM.i]; SIM.tried=0;
  const pct=Math.round(100*SIM.i/SIM.items.length);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${act(()=>simEnd(true))}">⏹ לסיים ולראות סיכום</button>
    <span class="hint">מילים דומות · שאלה ${SIM.i+1} מתוך ${SIM.items.length}</span><span></span></div>
    <div class="progress"><div style="width:${pct}%"></div></div><div class="card">${simRender(it)}</div>`;
  window.scrollTo(0,0);
  if(it.autoSay) setTimeout(()=>speak(it.say,0.6),350);
}
/** כפתור "הבא". */
function simNextBtn(){
  const nx=document.getElementById("nx"); if(!nx) return;
  nx.innerHTML=`<button class="btn" data-act="${act(()=>{SIM.i++;simDraw();})}">הבא ←</button>`;
}
/** אחרי תשובה נכונה: מציג את המילה עם האותיות המבדילות בצהוב ואת הפירוש, ומשמיע אותה. */
function simAfter(it){
  if(it.t==="match") setMsg(`${praise()}<br>${it.pairs.map(w=>`<bdi class="en">${simMarkHTML(w)}</bdi> = ${simEsc(w.he)}`).join("<br>")}`,"good");
  else setMsg(`${praise()}<br><bdi class="en">${simMarkHTML(it.w)}</bdi> = ${simEsc(it.w.he)}`,"good");
  if(it.w) speak(it.w.en,0.6);
  simNextBtn();
}
/** סיכום: ציון, מילים שכדאי לתרגל שוב עם האותיות המבדילות בצהוב, וכפתור לתרגול רק של הטעויות. */
function simEnd(early){
  ACTIVE=null; document.body.classList.remove("hasTuli");
  const weak=SIM.chunks.filter(c=>simStat(c).miss.length);
  const extra=weak.length ? `<div class="sim-weak"><h3>כדאי לתרגל שוב:</h3>${weak.map(c=>
      `<p>${c.words.map(w=>`<bdi class="en">${simMarkHTML(w)}</bdi>`).join(" ")}</p>`).join("")}
      <div class="row"><button class="btn" data-act="${act(()=>simRetry())}">🔁 לתרגל את מה שהיה קשה</button></div></div>`
    : `<p>אין צ'אנק שמבלבל כרגע. כל הכבוד על העין החדה! 👀</p>`;
  if(!SIM.total){ showSimFile(); return; }
  gameEnd("otiya","showSimFile()",SIM.good,SIM.total,extra);
}
/** מתחיל מבחן חדש רק על המילים שנטעתה בהן במבחן הקודם. */
function simRetry(){
  const set=new Set(), chunks=[];
  SIM.chunks.forEach(c=>{ const m=simStat(c).miss; if(m.length){ chunks.push(c); m.forEach(k=>set.add(k)); } });
  simStart("retry",{chunks,set});
}
;
/* ---- js/18f-simfile-screens.js ---- */
/* 18f-simfile-screens.js: מסך "מילים דומות מהקובץ": העלאת קובץ וורד, בחירת צ'אנקים, והתחלת מבחן ארוך או קצר.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

XGAMES.push({id:"simfile",e:"📄",name:"מילים דומות מהקובץ",sis:"otiya",run:"showSimFile()",
  d:"מעלים את קובץ המילים הדומות ומתרגלים את ההבדלים."});
HOW.simfile="1. מעלים את קובץ הוורד של המילים הדומות אך שונות. הוא נשמר בדפדפן, ובפעם הבאה אין צורך להעלות שוב.<br>2. בוחרים איזה צ'אנקים לתרגל: כולם, או רק אלה שמבלבלים אותך.<br>3. מבחן ארוך או קצר, בהרבה סוגי שאלות: שמיעה, תרגום, השלמת אות, כתיבה ובניית מילה.<br>4. האותיות הצהובות הן מה שמבדיל בין המילים.";

let SIM_NOTE="";   // הודעה קצרה שמוצגת בראש המסך (למשל שגיאת קריאה)
const SIM_ERR={ext:"צריך קובץ וורד (docx).",big:"הקובץ גדול מדי. אפשר רק קובץ של מילים דומות.","not-zip":"אי אפשר לפתוח את הקובץ. כדאי לשמור אותו שוב מוורד כ-docx.",
  "no-decompress":"הדפדפן הזה לא יכול לפתוח את הקובץ. כדאי לנסות כרום או אדג׳ עדכניים.","no-document":"הקובץ לא נראה כמו מסמך וורד רגיל.",
  "no-words":"לא מצאתי טבלה של מילים (אנגלית משמאל ועברית מימין)."};

/** קורא את הקובץ שנבחר, שומר אותו, ומציג מחדש את המסך. */
async function simLoadFile(file){
  if(!file) return;
  try{
    if(!/\.docx$/i.test(file.name)) throw new Error("ext");
    if(file.size>8e6) throw new Error("big");
    const p=await simParseDocx(file); simStore(p,file.name);
    const words=p.chunks.reduce((n,c)=>n+c.words.length,0);
    SIM_NOTE=`✓ קראתי ${p.chunks.length} צ'אנקים ו-${words} מילים.`+(p.guessed?" אין בקובץ קווים שמפרידים בין צ'אנקים, ולכן חילקתי לפי דמיון בכתיב. כדאי לעבור על החלוקה.":"");
  }catch(e){ SIM_NOTE="⚠️ "+(SIM_ERR[e.message]||"משהו השתבש בקריאת הקובץ. אפשר לנסות שוב."); }
  showSimFile();
}
/** שורה של צ'אנק אחד במסך הבחירה: תיבת סימון והמילים עם האותיות המבדילות בצהוב. */
function simChunkRow(c){
  const d=simData(), on=!!d.sel[c.id];
  return `<label class="sim-chunk"><input type="checkbox" ${on?"checked":""} data-change="${act((id,el)=>{ simToggle(id,el.checked); simCount(); },c.id)}" aria-label="לתרגל את הצ'אנק ${simEsc(c.words.map(w=>w.en).join(" "))}">
    <span class="sim-words">${c.words.map(w=>`<bdi class="en">${simMarkHTML(w)}</bdi>`).join("")}</span>${d.fresh[c.id]?` <span class="sim-new">חדש</span>`:""}</label>`;
}
/** מעדכן את כפתור המבחן הקצר ואת מספר הצ'אנקים שנבחרו, בלי לצייר מחדש את כל המסך. */
function simCount(){
  const n=simSelected().length, b=document.getElementById("simShort"), t=document.getElementById("simSelN");
  if(t) t.textContent=n; if(b) b.disabled=!n;
}
/** מצייר מחדש את המסך ושומר על מקום הגלילה (אחרי "בחרי הכול" וכד'). */
function simSelectAndDraw(mode){ const y=scrollY; simSelectMode(mode); showSimFile(); window.scrollTo(0,y); }

/** מסך "מילים דומות מהקובץ": העלאה, בחירה והתחלה. */
function showSimFile(){
  BACK="showSimFile()";
  if(window.speechSynthesis) speechSynthesis.cancel();
  const d=simData(), note=SIM_NOTE; SIM_NOTE="";
  const input=`<label class="btn alt sim-up">📄 ${d?"להחליף בקובץ מעודכן":"לבחור קובץ וורד"}<input type="file" accept=".docx" class="sim-file" aria-label="בחירת קובץ וורד של מילים דומות" data-change="${act((el)=>simLoadFile(el.files&&el.files[0]))}"></label>`;
  let h=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">📄 מילים דומות מהקובץ</span><span></span></div>`;
  if(note) h+=`<div class="card sim-note" role="status">${note}</div>`;
  if(!d){
    h+=`<div class="card">${owlSay("<b>מילים דומות מהקובץ שלך</b> 📄 מעלים את הקובץ <b>מילים דומות אך שונות</b> (וורד), ואני בונה ממנו מבחן. הקובץ נקרא רק בדפדפן שלך, ולא נשלח לשום מקום.")}
      <div class="row">${input}</div></div>`;
  } else {
    const us=simUsable(), words=us.reduce((n,c)=>n+c.words.length,0), sel=simSelected().length;
    h+=`<div class="card">${owlSay(`הקובץ השמור: <bdi>${simEsc(d.name)}</bdi>, עודכן ב-${new Date(d.at).toLocaleDateString("he-IL")}. ${us.length} צ'אנקים, ${words} מילים.`)}
      <div class="row">${input}<button class="btn ghost" data-act="${act(()=>{ if(confirm("להסיר את הקובץ השמור מהדפדפן? אפשר להעלות אותו שוב בכל רגע.")){ simForget(); showSimFile(); } })}">להסיר את הקובץ</button></div></div>
    <div class="card"><h2 style="margin-top:0">מה מתרגלים?</h2>
      <div class="row"><button class="btn big" data-act="${act(()=>simStart("long"))}">📚 מבחן ארוך: כל ${us.length} הצ'אנקים<br><span class="hint">כ-${words*SIM_PER_WORD.long+us.length} שאלות. אפשר לעצור באמצע.</span></button></div>
      <div class="row"><button class="btn alt big" id="simShort" ${sel?"":"disabled"} data-act="${act(()=>simStart("short"))}">🎯 מבחן קצר: רק <span id="simSelN">${sel}</span> צ'אנקים שסימנת</button></div>
      <p class="hint" style="text-align:center">המבחן הקצר מתרגל רק את הצ'אנקים שמסומנים למטה.</p></div>
    <div class="card"><h3 style="margin-top:0">הצ'אנקים שלי</h3>
      <div class="row"><button class="btn ghost" data-act="${act(()=>simSelectAndDraw("all"))}">סימון הכול</button><button class="btn ghost" data-act="${act(()=>simSelectAndDraw("none"))}">ניקוי הסימון</button>${Object.keys(d.fresh).length?`<button class="btn ghost" data-act="${act(()=>simSelectAndDraw("fresh"))}">רק החדשים</button>`:""}</div>
      <div class="sim-list">${us.map(simChunkRow).join("")}</div></div>`;
  }
  $app.innerHTML=h; window.scrollTo(0,0);
}
;
/* ---- js/18g-scope-picker.js ---- */
/* 18g-scope-picker.js: בחירת "מאיפה לקחת מילים" למשחקים בגן המשחקים.
   אפשר לבחור תחנה אחת או כמה תחנות יחד, בלי קשר למה שכבר הושלם במפה. הבחירה נשמרת ב-save.scopeSet
   (מערך של מספרי עולמות; ריק = כל מה שלמדתי; הישן save.scopePick עדיין נקרא אם אין scopeSet).
   תחנה אחת: ההפעלה של משחק מקבלת SCOPE_W=מספר, כמו בכפתורי המשחקים שבתוך דף תחנה.
   כמה תחנות: ההפעלה מקבלת SCOPE_SET=[...] (09-station-games.js). המשחקים עצמם לא השתנו.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const SCOPE_SMALL=40;   // מאגר קטן מזה: מילים יחזרו מהר, ומציעים להרחיב

/** תחנות הצלילים (עולמות 0 עד 8) שאפשר לבחור מהן, עם מספר התחנה כמו במפה. */
function scopeStations(){
  const all=CHAPTERS.filter(c=>c.id);
  return all.map((c,i)=>({c,i})).filter(o=>!o.c.future && o.c.w!==undefined && o.c.w<=8);
}
/** העולמות שנבחרו (מערך). ריק = "כל מה שלמדתי". */
function scopeWorlds(){
  if(Array.isArray(save.scopeSet)) return save.scopeSet;
  const v=save.scopePick; return (v===undefined||v===null)?[]:[+v];
}
/** העולם שנבחר כשבחרה תחנה אחת בלבד, אחרת null. */
function scopePick(){ const s=scopeWorlds(); return s.length===1?s[0]:null; }
/** מערך העולמות כשבחרה כמה תחנות יחד, אחרת null. */
function scopeMulti(){ const s=scopeWorlds(); return s.length>1?s:null; }
/** כמה מילים יש במאגר של w: מספר עולם, מערך של עולמות, או null (כל מה שלמדה). */
function scopeCount(w){
  const kw=SCOPE_W, ks=SCOPE_SET; SCOPE_W=(Array.isArray(w)||w===null)?null:w; SCOPE_SET=Array.isArray(w)?w:null;
  try{ return learnedWords().size; } finally{ SCOPE_W=kw; SCOPE_SET=ks; }
}
/** התחנה שנועה נמצאת בה עכשיו (הראשונה שלא הושלמה), אם היא תחנת צלילים. */
function myStation(){ const c=curChapter(), all=CHAPTERS.filter(x=>x.id); return (c && c.w!==undefined && c.w<=8) ? {c,i:all.indexOf(c)} : null; }
/** שומר את הבחירה (מערך עולמות) ומצייר מחדש את גן המשחקים. */
let SCOPE_OPEN=false;   // רשימת התחנות פתוחה (אחרי שהתחילה לבחור)
function saveScope(list){ save.scopeSet=list.slice().sort((a,b)=>a-b); save.scopePick=null; SCOPE_OPEN=true; persist(); showGames(); }
/** מוסיף את העולם w לבחירה, או מוריד אותו אם כבר נבחר. */
function toggleScope(w){ const s=scopeWorlds().slice(), i=s.indexOf(w); if(i>=0) s.splice(i,1); else s.push(w); saveScope(s); }
/** מנקה את הבחירה: המשחקים לוקחים מכל מה שלמדתי. */
function clearScope(){ saveScope([]); }
/** בוחרת את כל התחנות. */
function allScope(){ saveScope(scopeStations().map(o=>o.c.w)); }

/** כרטיס הבחירה בראש גן המשחקים: לחיצה על תחנה מוסיפה אותה או מורידה אותה, אפשר כמה יחד. */
function scopeBar(){
  const sel=scopeWorlds(), mine=myStation(), n=scopeCount(sel.length?sel:null);
  const chip=o=>{ const on=sel.includes(o.c.w);
    return `<button class="gchip schip ${on?"on":""}" aria-pressed="${on}" data-act="${act(w=>toggleScope(w), o.c.w)}">${on?"✅":"⬜"} <b>תחנה ${o.i}: ${o.c.t}</b><span>${scopeCount(o.c.w)} מילים${mine&&mine.c===o.c?" · התחנה שלי":""}</span></button>`; };
  const warn = n<SCOPE_SMALL ? `<p class="hint scope-warn">המאגר הזה קטן, ולכן מילים יחזרו מהר. אפשר להוסיף עוד תחנות.</p>` : "";
  const summary = sel.length ? `נבחרו ${sel.length} ${sel.length===1?"תחנה":"תחנות"}` : `לא נבחרה תחנה: המשחקים לוקחים מכל מה שלמדת`;
  const names=sel.map(w=>{ const o=scopeStations().find(x=>x.c.w===w); return o?o.i:""; }).filter(x=>x!=="").join(", ");
  const head = sel.length ? `תחנות ${names} (${n} מילים)` : `כל מה שלמדתי (${n} מילים)`;
  // מקופל כברירת מחדל, כדי שהמשחקים יהיו בהישג עין. אחרי שבוחרת תחנה הוא נשאר פתוח, כדי שאפשר יהיה לסמן עוד.
  return `<div class="card scope">
    <details class="moreList scope-more" ${SCOPE_OPEN?"open":""}><summary>🎯 מילים למשחקים: ${head}. לחיצה לבחירת תחנות</summary>
    <p>לוחצות על תחנה כדי לבחור אותה. אפשר לבחור כמה תחנות יחד, גם כאלה שעוד לא הושלמו.</p>
    ${mine?`<p>📍 התחנה שלך עכשיו: <b>תחנה ${mine.i}: ${mine.c.t}</b></p>`:""}
    <div class="gchips scope-chips">${scopeStations().map(chip).join("")}</div>
    <div class="row"><button class="btn ghost" data-act="${act(()=>clearScope())}">↩ כל מה שלמדתי (${scopeCount(null)} מילים)</button><button class="btn ghost" data-act="${act(()=>allScope())}">בחירת כל התחנות</button></div>
    <p class="hint" style="text-align:right">${summary}. במאגר שבחרת: <b>${n}</b> מילים.</p>${warn}</details></div>`;
}
/** האם משחק id מתאים לבחירה הנוכחית (תמיד כן כשבחרה "כל מה שלמדתי"). */
function scopeFits(id){ const s=scopeWorlds(); return s.length===0 || gameFits(id, s.length===1?s[0]:s); }

/* מפעילים את הבחירה: הפעלה של משחק מגן המשחקים מקבלת SCOPE_W (תחנה אחת) או SCOPE_SET (כמה תחנות),
   אלא אם המשחק לא מתאים לבחירה (אז נשארים עם כל מה שלמדה) */
{ const baseRun=runCode;
  runCode=function(code){
    let c=String(code); const s=scopeWorlds();
    if(s.length && !/SCOPE_(W|SET)\s*=/.test(c)){
      const g=GAMES.find(x=>x.run===c.trim().replace(/;$/,""));
      if(g && g.id!=="bridge" && g.id!=="tuli"){
        if(scopeFits(g.id)) c=(s.length===1?"SCOPE_W="+s[0]:"SCOPE_SET=["+s.join(",")+"]")+";"+c;
        else setTimeout(()=>toast("המשחק הזה לא מתאים לבחירה, אז לקחתי מכל מה שלמדת"),400);
      }
    }
    return baseRun(c);
  };
}
;
/* ---- js/18h-tour-engine.js ---- */
/* 18h-tour-engine.js: מנוע הסיור הראשון באתר: חלון קטן שמסמן רכיב במסך ומסביר אותו, צעד אחרי צעד.
   התוכן של הסיורים (איזה רכיב ומה כתוב) נמצא ב-18i-tour-content.js, בתוך TOURS.
   כל צעד: {sel: בורר של הרכיב (לא חובה), t: כותרת, x: הסבר}. צעד שהרכיב שלו לא קיים במסך מדלגים עליו.
   "דלג ואל תציג שוב" שומר ב-save.tourDone. סיור לא נפתח לבד בדפדפן אוטומטי (navigator.webdriver), כדי לא להפריע לבדיקות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const TOURS={};          // מזהה סיור -> רשימת צעדים
let TOUR=null;           // הסיור הפתוח: {id, steps, i, release}
let TOUR_SCREEN="home";  // באיזה מסך אנחנו (home, garden, station), כדי שכפתור "סיור" יפעיל את הסיור הנכון

/** האם הסיור id כבר הוצג או דולג. */
const tourDone=id=>!!(save.tourDone&&save.tourDone[id]);
/** מסמן שסיור id לא יוצג שוב מעצמו. */
function tourMark(id){ save.tourDone=save.tourDone||{}; save.tourDone[id]=true; persist(); }

/** סוגר את הסיור הפתוח (אם יש) ומחזיר את הפוקוס. */
function tourClose(){
  if(TOUR&&TOUR.release) TOUR.release();
  TOUR=null; const r=document.getElementById("tour"); if(r) r.remove();
}
/** מתחיל סיור id. מחזיר false אם אין במסך אף רכיב שהסיור מסמן. */
function startTour(id){
  const steps=(TOURS[id]||[]).filter(s=>!s.sel||document.querySelector(s.sel));
  if(!steps.length) return false;
  tourClose(); TOUR={id,steps,i:0,release:null}; tourDraw(); return true;
}
/** פותח סיור id רק אם עוד לא הוצג, לא בבדיקה אוטומטית, ולא כשחלון אחר פתוח. */
function tourMaybe(id){
  if(navigator.webdriver||tourDone(id)||TOUR||document.querySelector(".pop")) return;
  startTour(id);
}
/** כפתור "סיור" בראש המסך: מפעיל את הסיור של המסך הנוכחי, ואם אין כזה, חוזר למפה ומפעיל שם. */
function tourAgain(){
  if(startTour(TOUR_SCREEN)) return;
  goMap(); setTimeout(()=>startTour("home"),600);
}

/** שלב הבא, קודם, או סיום (בשלב האחרון). */
function tourStep(d){
  const n=TOUR.steps.length, k=TOUR.i+d;
  if(k>=n){ tourMark(TOUR.id); tourClose(); return; }
  TOUR.i=Math.max(0,k); tourDraw();
}
/** דילוג: סוגר ולא מציג שוב מעצמו. */
function tourSkip(){ tourMark(TOUR.id); tourClose(); }

/** מצייר את הצעד הנוכחי: מסגרת סביב הרכיב, והחלון עם ההסבר והכפתורים. */
function tourDraw(){
  const s=TOUR.steps[TOUR.i], n=TOUR.steps.length, last=TOUR.i===n-1;
  const el=s.sel?document.querySelector(s.sel):null;
  let root=document.getElementById("tour");
  if(!root){
    root=document.createElement("div"); root.id="tour"; root.className="tour";
    root.innerHTML=`<div class="tour-hole" id="tourHole" aria-hidden="true"></div><div class="tour-card" id="tourCard" role="dialog" aria-modal="true" aria-label="סיור במשחק"></div>`;
    document.body.appendChild(root);
    TOUR.release=A11y.trapFocus(document.getElementById("tourCard"),()=>tourClose());
  }
  const card=document.getElementById("tourCard");
  card.innerHTML=`<p class="hint">שלב ${TOUR.i+1} מתוך ${n}</p><h3>${s.t}</h3><p class="tour-x">${s.x}</p>
    <div class="row">${TOUR.i>0?`<button class="btn ghost" data-act="${act(()=>tourStep(-1))}">→ הקודם</button>`:""}
      <button class="btn" id="tourNext" data-act="${act(()=>tourStep(1))}">${last?"סיימתי ✓":"הבא ←"}</button></div>
    <div class="row"><button class="btn ghost" data-act="${act(()=>tourSkip())}">דלג ואל תציג שוב</button></div>`;
  if(el) el.scrollIntoView({block:"center",behavior:"auto"});
  setTimeout(()=>{ tourPlace(el); const b=document.getElementById("tourNext"); if(b) b.focus(); },30);
}
/** ממקם את המסגרת סביב הרכיב ואת החלון מתחתיו (או מעליו אם אין מקום). בלי רכיב: החלון באמצע. */
function tourPlace(el){
  const hole=document.getElementById("tourHole"), card=document.getElementById("tourCard"); if(!hole||!card) return;
  if(!el){ hole.style.cssText="display:none"; card.style.cssText="top:50%;transform:translate(-50%,-50%)"; return; }
  const r=el.getBoundingClientRect(), pad=6, vh=innerHeight;
  hole.style.cssText=`display:block;top:${r.top-pad}px;left:${r.left-pad}px;width:${r.width+2*pad}px;height:${r.height+2*pad}px`;
  const ch=card.offsetHeight, below=r.bottom+pad+12, above=r.top-pad-12-ch;
  let top = below+ch<=vh-8 ? below : above>=8 ? above : Math.max(8,vh-ch-8);
  card.style.cssText=`top:${top}px;transform:translateX(-50%)`;
}

/** מחבר סיור לפונקציית מסך: מעדכן את TOUR_SCREEN, סוגר סיור פתוח, ופותח את הסיור של המסך בפעם הראשונה. */
function tourHook(name,screen){
  const f=window[name]; if(typeof f!=="function") return;
  window[name]=function(...a){ TOUR_SCREEN=screen; tourClose(); const r=f.apply(this,a); setTimeout(()=>tourMaybe(screen),700); return r; };
}
window.addEventListener("resize",()=>{ if(TOUR) tourDraw(); });
window.addEventListener("popstate",tourClose);
;
/* ---- js/18i-tour-content.js ---- */
/* 18i-tour-content.js: התוכן של הסיורים: איזה רכיב מסמנים ומה כתוב. משפטים קצרים ופשוטים.
   הבוררים (sel) תלויים בשמות ה-class במסך: המפה ב-js/05-helpers-map.js, גן המשחקים ב-09b-station-quiz.js, התחנה ב-17-more-games.js.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

TOURS.home=[
  {sel:".hud",t:"זה ינשופי 🦉",x:"ינשופי גדל כשמתרגלים. כאן רואים כמה כוכבים אספת ואיך הוא מרגיש. לחיצה עליו פותחת את המסך איפה אני: מה למדת, מה עוד מתרגלים, ומה הצעד הבא."},
  {sel:".welcome",t:"מפת האוצר",x:"כל תחנה במפה מלמדת חוק קריאה חדש. מתחילים מהקל ומתקדמים לקשה. את לא צריכה להבין הכול מיד."},
  {sel:".welcome .btn.big",t:"כפתור ההמשך",x:"הכפתור הגדול מחזיר אותך בדיוק למקום שעצרת. אם לא ברור מה לעשות עכשיו, לוחצים עליו."},
  {sel:".mapwrap",t:"המפה",x:"לוחצים על תחנה כדי להיכנס אליה. בכל תחנה יש שלבים לפי הסדר, טקסטים ומשחקים שמתאימים בדיוק לאותה תחנה."},
  {sel:".stlist > :first-child",t:"רשימת התחנות",x:"אותן תחנות גם ברשימה ממוספרת, מתחת למפה, למי שנוח לה יותר לקרוא רשימה מאשר מפה."},
  {sel:".hometiles .htile:nth-child(1)",t:"טקסטים 📖",x:"קוראים סיפורים, מכתבים, מודעות וכתבות. כל טקסט מתאים לתחנה. אחרי הקריאה יש שאלות הבנה."},
  {sel:".hometiles .htile:nth-child(2)",t:"גן המשחקים 🎪",x:"משחקים של מילים, צלילים ודקדוק. אפשר לבחור מאיפה המשחקים לוקחים מילים: מהתחנה שלך או מכל מה שלמדת."},
  {sel:".hometiles .htile:nth-child(3)",t:"הפינה של טולי 🐛",x:"טולי התולעת שואלת שאלות על חוקי הקריאה ומסבירה אחרי כל תשובה. בכל משחק יש גם כפתור ירוק עם טולי שעוזר כשנתקעים."},
  {sel:".hometiles .htile:nth-child(4)",t:"הקן והארון 🦉",x:"מאכילים את ינשופי, ומלבישים אותו בבגדים ובצבעים שקונים בבלוטים."},
  {sel:".hometiles .htile:nth-child(5)",t:"המילים שלי 🧰",x:"בנק המילים שלך. מוסיפים לשם מילים שקשה לך לזכור, ומתרגלים אותן."},
  {sel:".hometiles .htile:nth-child(6)",t:"גלגל המזל 🎡",x:"פעם ביום אפשר לסובב את הגלגל ולקבל הפתעה."},
  {sel:".hometiles .htile:nth-child(7)",t:"מילים דומות אך שונות 📄",x:"מעלים את קובץ הוורד של המילים המבלבלות, בוחרים צ'אנקים, ומתרגלים את ההבדלים בהרבה דרכים."},
  {sel:".top",t:"הכפתורים שתמיד למעלה",x:"א- וא+ משנים את גודל הטקסט. הפעמון מדליק ומכבה צלילים. 'משחקים' פותח את גן המשחקים, 'מפה' חוזר לכאן, ו'סיור' מפעיל שוב את ההסבר הזה."}
];
TOURS.garden=[
  {sel:".scope",t:"מאיפה לקחת מילים?",x:"כאן בוחרים אילו מילים יופיעו במשחקים: רק מהתחנה שלך, מתחנה אחרת, או מכל מה שלמדת. כך המשחקים לא שולפים מילים שעוד לא פגשת."},
  {sel:".tiles .tile",t:"המשחקים",x:"כל משחק הוא אחות של ינשופי. לוחצים על משחק ורואים קודם הסבר קצר: מה עושים כאן. אפשר לבחור 'בפעם הבאה לדלג על ההסבר'."},
  {sel:".tile.nofit",t:"משחק עם מסגרת מקווקווה",x:"המשחק הזה לא מתאים לתחנה שבחרת. אם לוחצים עליו, ייקחו מילים מכל מה שלמדת."},
  {sel:".tiles + .tiles",t:"גלגל, אלבום וארון",x:"כאן גם הפינות הנוספות: הבנת הנשמע, מילים מהחיים, כתיבה ודיבור, גלגל המזל פעם ביום, אלבום המדבקות, הארון של ינשופי והאכלה של ינשופי."}
];
TOURS.station=[
  {sel:".sthead",t:"התחנה",x:"כאן כתוב איך קוראים לתחנה ומה לומדים בה, וגם כמה שלבים כבר עשית."},
  {sel:".sbody",t:"השלבים לפי הסדר",x:"עוברים שלב אחרי שלב, מימין לשמאל. בכל שלב: חוק קצר, מילים לקריאה בקול, הקשבה, משפטים ופסקה."},
  {sel:".gchip",t:"משחקים של התחנה",x:"כל המשחקים כאן משתמשים רק במילים של התחנה הזאת, כדי שיתאים בדיוק למה שלמדת."},
  {sel:"#app > .row",t:"מעבר בין תחנות",x:"הכפתורים האלה מעבירים לתחנה הקודמת, למפה או לתחנה הבאה."}
];
tourHook("goMap","home"); tourHook("showGames","garden"); tourHook("showStation","station");
;
/* ---- js/18j-explain-more.js ---- */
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
;
/* ---- js/18k-station-test.js ---- */
/* 18k-station-test.js: מבחן סיום תחנה (שלב 4.1 בתוכנית). 12 שאלות מהמילים והמשפטים של התחנה:
   מה המילה אומרת, איך אומרים בעברית, איזו מילה שמעת, והשלמת משפט. בסוף: ציון ורשימת מילים חלשות שאפשר להוסיף לבנק.
   התוצאה נשמרת ב-save.stTest[מזהה תחנה] = {last, best, n, weak, date}. סקריפט רגיל (לא מודול). נטען אחרי 18j. */

const ST_TOTAL = 12;
let ST = null;

/** מילים עם פירוש בעברית של תחנה c: [מילה, פירוש]. תחנה מתקדמת לוקחת מרשימת המילים שלה. */
function stWords(c){
  if(c.adv) return ((window.VOCAB||{})[c.id]||[]).filter(v=>v[0]&&v[1]).map(v=>[v[0],v[1]]);
  const seen=new Set(), out=[];
  chLevels(c).forEach(([L])=>(L.words||[]).forEach(w=>{ if(w[1] && !seen.has(w[0])){ seen.add(w[0]); out.push([w[0],w[1]]); } }));
  return out;
}
/** משפטים מהתחנה שבהם מילה מרשימת התחנה מוחלפת בחור: [{s: משפט עם ____, ans: המילה, he: תרגום המשפט}]. התרגום מבטיח שיש רק תשובה אחת מתאימה. */
function stGapItems(c, words){
  const set=new Set(words.map(w=>w[0].toLowerCase()));
  const src=c.adv
    ? (window.TEXTS||[]).filter(t=>t.w===c.w).flatMap(t=>t.s.map(s=>[txPlain(s[0]),s[1]]))
    : chLevels(c).flatMap(([L])=>(L.reads||[]).concat(L.para||[]).map(r=>[r[0],r[1]]));
  const out=[];
  src.forEach(([s,he])=>{
    if(!he) return;
    const toks=s.match(/[A-Za-z]+/g)||[]; if(toks.length<3 || toks.length>14) return;
    const hit=toks.find(t=>t.length>2 && set.has(t.toLowerCase())); if(!hit) return;
    out.push({s:s.replace(new RegExp("\\b"+hit+"\\b"),"____"), ans:hit.toLowerCase(), he});
  });
  return out;
}
/** שתי תשובות שגויות מרשימת המילים: ערכים שונים בשדה field (0 = מילה, 1 = פירוש). */
function stWrong(words, right, field){
  const out=[], seen=new Set([right]);
  shuffle(words).forEach(w=>{ if(out.length<2 && !seen.has(w[field])){ seen.add(w[field]); out.push(w[field]); } });
  return out;
}
/** שאלה אחת על המילה w=[מילה, פירוש] מסוג t (en2he, he2en, ear או gap). gaps = משפטים עם חור (נצרכים מהסוף). */
function stItem(words, w, t, gaps){
  if(t==="gap"){ const g=gaps.pop(); if(g) return {t,g,opts:shuffle([g.ans,...stWrong(words,g.ans,0)])}; t="en2he"; }
  const f=t==="en2he"?1:0, right=w[f];
  return {t,w:w[0],he:w[1],ans:right,opts:shuffle([right,...stWrong(words,right,f)])};
}
/** בונה את שאלות המבחן של תחנה c, או null אם אין מספיק מילים. */
function stBuild(c){
  const words=stWords(c); if(words.length<8) return null;
  const gaps=shuffle(stGapItems(c,words)), types=["en2he","gap","ear","he2en"];
  return {words, items:shuffle(words).slice(0,ST_TOTAL).map((w,i)=>stItem(words,w,types[i%4],gaps))};
}
/** פותח את מבחן תחנה id. */
function startStationTest(id){
  const c=CHAPTERS.find(x=>x.id===id); if(!c){ goMap(); return; }
  const b=stBuild(c); if(!b){ showStation(id,true); return; }
  ST={id,c,items:b.items,i:0,good:0,weak:[],tried:false,title:"מבחן תחנה",backLabel:"לתחנה",back:()=>showStation(id,true),endFn:stEndHTML};
  drawStationTest();
}
/** מצייר את השאלה הנוכחית, ובסוף את הסיכום. */
function drawStationTest(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const n=ST.items.length, nav=`<div class="nav"><button class="small" data-act="${act(()=>ST.back())}">→ ${ST.backLabel}</button><span class="hint">${ST.title} · ${Math.min(ST.i+1,n)} מתוך ${n}</span><span></span></div><div class="progress"><div style="width:${Math.round(100*ST.i/n)}%"></div></div>`;
  if(ST.i>=n){ $app.innerHTML=nav+ST.endFn(); window.scrollTo(0,0); return; }
  const it=ST.items[ST.i]; ST.tried=false;
  const ask = it.t==="en2he" ? owlSay(`קראי את המילה. <b>מה היא אומרת?</b>`)+`<div class="bigword">${it.w}</div><div class="row"><button class="btn alt" data-act="${act(()=>speak(it.w,0.6))}">🔊</button></div>`
    : it.t==="he2en" ? owlSay(`איך אומרים באנגלית: <b>${it.he}</b>?`)
    : it.t==="ear" ? owlSay("👂 הקשיבי. <b>איזו מילה שמעת?</b>")+`<div class="row"><button class="btn alt" data-act="${act(()=>speak(it.w,0.6))}">🔊 שוב</button></div>`
    : owlSay("איזו מילה חסרה במשפט? התרגום יעזור.")+`<div class="rtext" style="font-size:1.5em;text-align:center">${it.g.s}</div><p class="hint" style="text-align:center">${it.g.he}</p>`;
  const en = it.t!=="en2he";
  $app.innerHTML=nav+`<div class="card">${ask}<div class="row">${it.opts.map(o=>`<button class="opt ${en?"en":""}" data-act="${act((ok,el)=>stPick(el,ok),o===(it.ans||it.g.ans))}">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  if(it.t==="ear") setTimeout(()=>speak(it.w,0.6),350);
  window.scrollTo(0,0);
}
/** תשובה במבחן: נכון בניסיון ראשון נספר. טעות מסמנת את המילה כחלשה, ואפשר לנסות שוב. */
function stPick(b,ok){
  const it=ST.items[ST.i], word=it.w||it.g.ans;
  if(ok){
    b.classList.add("right"); it.first=!ST.tried; if(!ST.tried){ ST.good++; earn(1); srsRecord(it.w||it.g.ans,true); }
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    setMsg(`נכון! 🌟 <bdi>${word}</bdi>${it.he?" = "+it.he:""}`,"good");
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{ST.i++;drawStationTest()})}">${ST.i===ST.items.length-1?"לסיכום ←":"הבא ←"}</button>`;
  } else {
    b.classList.add("wrong"); b.disabled=true; bad();
    if(!ST.tried){ if(!ST.weak.includes(word)) ST.weak.push(word); srsRecord(word,false); confRecord(it.ans||it.g.ans,b.textContent.trim()); }
    ST.tried=true; setMsg("לא בדיוק. אפשר לנסות שוב. אין בעיה לטעות, כך לומדים.","soft");
  }
}
/** סיכום המבחן: ציון, מילים חלשות, ושמירת התוצאה. */
function stEndHTML(){
  const n=ST.items.length, r=(save.stTest=save.stTest||{}), old=r[ST.id], first=!old;
  r[ST.id]={last:ST.good,n,best:Math.max(ST.good,old?old.best:0),weak:ST.weak.slice(),date:dayNum()};
  persist(); if(first) earn(3,true);
  const he=Object.fromEntries(stWords(ST.c)), weak=ST.weak;
  const bankBtnHTML = weak.length ? `<button class="btn alt" data-act="${act(()=>{weak.forEach(w=>addToBank(w,he[w]));toast("המילים נוספו לבנק 📒")})}">📒 להוסיף את המילים החלשות לבנק</button>` : "";
  return `<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉📝</div>
    <h2>${ST.good} מתוך ${n}</h2>
    <p>${ST.good>=n*0.8?"איזה יופי! התחנה הזאת כבר אצלך.":"כל הכבוד על ההשקעה. אפשר לחזור על התחנה ולנסות שוב מתי שנוח."}${first?" +3 ⭐ על המבחן הראשון.":""}</p>
    ${weak.length?`<div class="howbox"><b>מילים שכדאי לחזק:</b><p style="line-height:2">${weak.map(w=>`<bdi class="en">${w}</bdi>${he[w]?` = ${he[w]}`:""}`).join("<br>")}</p></div>`:"<p>לא נמצאו מילים לחיזוק. 🌟</p>"}
    <div class="row">${bankBtnHTML}<button class="btn" data-act="${act(()=>startStationTest(ST.id))}">✏️ מבחן חדש</button><button class="btn ghost" data-act="${act(()=>showStation(ST.id,true))}">→ לתחנה</button></div></div>`;
}
/** כרטיס "מבחן סיום תחנה" בדף התחנה (ריק לתחנות בלי מספיק מילים). */
function stTestCard(c){
  if(c.kind==="letters" || c.future || stWords(c).length<8) return "";
  const r=(save.stTest||{})[c.id];
  return `<div class="card" style="text-align:center">${owlSay("<b>מבחן סיום תחנה</b> 📝 12 שאלות קצרות על המילים והמשפטים של התחנה. בלי שעון, ובסוף רואים אילו מילים כדאי לחזק.")}
    ${r?`<p class="hint">בפעם האחרונה: ${r.last} מתוך ${r.n}. הכי טוב: ${r.best}.</p>`:""}
    <div class="row"><button class="btn alt" data-act="${act(()=>startStationTest(c.id))}">📝 למבחן התחנה</button></div></div>`;
}
;
/* ---- js/18l-placement.js ---- */
/* 18l-placement.js: מבחן מיון בכניסה (שלב 4.2 בתוכנית). 20 שאלות בעלייה בקושי, מהתחנה הראשונה ועד הגבוהה.
   בסוף: המלצה מאיפה להתחיל. לא מסמנים תחנות לבד, וההחלטה נשארת של התלמידה. התוצאה: save.placement = {date, score, n, rec}.
   משתמש בציור ובתשובות של מבחן התחנה (18k-station-test.js): אותו ST, עם כותרת, חזרה וסיכום משלו. סקריפט רגיל (לא מודול). */

/** תחנות המבחן לפי סדר הקושי: [מזהה תחנה, כמה שאלות, סוגי שאלות לסירוגין]. סך הכול 20. */
const PT_PLAN = [
  ["c1",1,["ear"]], ["c1b",1,["ear"]], ["c2",1,["ear"]], ["c3",2,["ear","en2he"]], ["c4",1,["en2he"]], ["c5",2,["ear","gap"]],
  ["c6",1,["en2he"]], ["c7",2,["gap","en2he"]], ["c8",1,["en2he"]], ["c9",2,["gap","en2he"]],
  ["f1",2,["en2he","gap"]], ["f2",2,["en2he","gap"]], ["f3",1,["en2he"]], ["f4",1,["en2he"]]
];
/** בונה את 20 השאלות: כל שאלה נושאת את מזהה התחנה שלה (sid). */
function ptBuild(){
  const items=[];
  PT_PLAN.forEach(([id,k,types])=>{
    const c=CHAPTERS.find(x=>x.id===id); if(!c) return;
    const words=stWords(c); if(words.length<8) return;
    const gaps=shuffle(stGapItems(c,words));
    shuffle(words).slice(0,k).forEach((w,i)=>{ const it=stItem(words,w,types[i%types.length],gaps); it.sid=id; items.push(it); });
  });
  return items;
}
/** פותח את מבחן המיון. */
function startPlacement(){
  const items=ptBuild(); if(items.length<10){ goMap(); return; }
  ST={id:"placement",items,i:0,good:0,weak:[],tried:false,title:"מבחן מיון",backLabel:"למפה",back:()=>goMap(),endFn:ptEndHTML};
  drawStationTest();
}
/** התחנה להמלצה: התחנה של הטעות הראשונה בניסיון הראשון. אם הכול נכון, "f4" (רמה אקדמית), כי המבחן קצר מכדי לקבוע יותר. */
function ptRecommend(items){
  const miss=items.find(it=>!it.first);
  return miss ? miss.sid : "f4";
}
/** סיכום המבחן: ציון והמלצה, בלי לשנות שום דבר בהתקדמות. */
function ptEndHTML(){
  const n=ST.items.length, rec=ptRecommend(ST.items), c=CHAPTERS.find(x=>x.id===rec);
  save.placement={date:dayNum(),score:ST.good,n,rec}; persist(); earn(3,true);
  return `<div class="card" style="text-align:center"><div class="owl" style="font-size:4em">🦉🧭</div>
    <h2>${ST.good} מתוך ${n}</h2>
    <p>לפי התשובות, <b>אפשר להתחיל מתחנה ${c?c.t:rec}</b> ${c?c.e:""}.</p>
    <p class="hint">זו רק המלצה. את בוחרת מאיפה להתחיל, ותמיד אפשר לחזור לתחנות הקודמות.</p>
    <div class="row"><button class="btn" data-act="${act(()=>showStation(rec,false))}">${c?c.e:""} לתחנה המומלצת</button><button class="btn ghost" data-act="${act(()=>goMap())}">🗺️ למפה</button></div></div>`;
}
/** אריח במסך הראשי לפני שהמבחן נעשה (אחרי כן הוא נשאר ב"המילים שלי"). */
function ptTile(){
  if(save.placement) return "";
  return `<button class="htile" style="grid-column:1/-1;background:#e6f5ec" data-act="${act(()=>startPlacement())}"><span>🧭</span><b>מאיפה להתחיל? מבחן קצר</b></button>`;
}
/** כרטיס ב"המילים שלי": אפשר לעשות את מבחן המיון בכל זמן. */
function ptToolsCard(){
  const r=save.placement;
  return `<div class="card" style="text-align:center">${owlSay("<b>מאיפה להתחיל?</b> 🧭 20 שאלות קצרות, מהקל אל הקשה. בסוף ינשופי ממליץ על תחנה. אין שעון ואין ציון שמפחיד.")}
    ${r?`<p class="hint">בפעם האחרונה: ${r.score} מתוך ${r.n}.</p>`:""}
    <div class="row"><button class="btn alt" data-act="${act(()=>startPlacement())}">🧭 למבחן המיון</button></div></div>`;
}
;
/* ---- js/18m-spaced-review.js ---- */
/* 18m-spaced-review.js: חזרה מרווחת וזיהוי בלבולים (שלבים 4.3 ו-4.4 בתוכנית).
   חזרה מרווחת: כל תשובה על מילה (מבחן תחנה, מבחן מיון, בנק המילים, משחקי פירוש והשלמה, כרטיסיות) נרשמת באותה קופסת חזרה
   של הכרטיסיות (save.leit[מילה] = {box, due, n}), ולכן מילה שנענתה נכון חוזרת בעוד יום, יומיים, ארבעה ימים וכן הלאה, ומילה שטעתה בה חוזרת מחר.
   מסך "חזרה להיום" מציג את המילים שהגיע זמנן. srsDue() נועד גם לתרגול היומי (שלב 5).
   בלבולים: טעות בין שתי מילים באנגלית נרשמת ב-save.conf["a|b"] = {a, b, n}. אחרי 3 פעמים המילים מוצעות לתרגול ממוקד.
   משתמש ב-leit, LEIT_GAP, dayNum (16b), ב-startQZ ו-pickN (16), ב-heOf ו-allKnown (09). סקריפט רגיל (לא מודול). */

/** רושם תשובה על מילה w: נכון מקדם קופסה, טעות מחזירה לקופסה 1 ליום המחרת. */
function srsRecord(w, ok){
  if(!w || !/^[A-Za-z' -]+$/.test(w)) return;
  const L=leit(), e=L[w]||{box:0};
  if(ok){ e.box=Math.min(5,e.box+1); e.due=dayNum()+LEIT_GAP[e.box]; } else { e.box=1; e.due=dayNum()+1; }
  e.n=(e.n||0)+1; L[w]=e; persist();
}
/** מילים שהגיע זמנן לחזרה (בלי צירופים), החלשות קודם. */
function srsDue(){
  const L=leit(), t=dayNum();
  return Object.keys(L).filter(w=>!/:/.test(w) && L[w].due<=t && heOf(w)).sort((a,b)=>L[a].box-L[b].box);
}
/** פותח את "חזרה להיום": עד 10 מילים, בוחרים את הפירוש. */
function startTodayReview(){
  const pick=srsDue().slice(0,10), known=allKnown(), hePool=[...new Set(Object.values(known).filter(h=>h))];
  const items=pick.map(w=>{ const he=heOf(w);
    return {show:`<div class="bigword">${w}</div><p>מה פירוש המילה?</p>`,opts:[he,...pickN(hePool.filter(h=>h!==he),2)],ans:0,say:w,w,x:`<bdi class="en">${w}</bdi> = ${he}`}; });
  startQZ({title:"🔁 חזרה להיום",sis:"zichrona",again:"startTodayReview()",back:"showTools()",items,onEnd:()=>{ if(typeof dailyMark==="function") dailyMark("review"); },
    empty:"אין מילים לחזרה היום 🌿 מילים שעונים עליהן נכון במשחקים חוזרות כאן אחרי כמה ימים, וככה הן נשארות בזיכרון.",
    intro:"אלה מילים שכבר נתקלת בהן, ועכשיו הגיע הזמן לרענן אותן. מי שעונה נכון חוזרת עוד כמה ימים, ומי שטועה חוזרת מחר. זה בסדר לטעות."});
}
/** רושם בלבול: נבחרה המילה chosen במקום right (רק בין מילים באנגלית). */
function confRecord(right, chosen){
  const ok=s=>typeof s==="string" && /^[A-Za-z']+$/.test(s);
  if(!ok(right) || !ok(chosen) || right===chosen) return;
  const [a,b]=[right,chosen].sort(), C=(save.conf=save.conf||{}), k=a+"|"+b, e=C[k]||{a,b,n:0};
  e.n++; C[k]=e; persist();
}
/** זוגות המילים שהתבלבלה בהן 3 פעמים או יותר, הכי תכופים קודם. */
function confFlagged(){ return Object.values(save.conf||{}).filter(e=>e.n>=3).sort((x,y)=>y.n-x.n); }
/** תרגול ממוקד בזוגות שמתבלבלים: שומעים מילה ובוחרים בין שתי המילים. אחרי הפתיחה הספירה מתאפסת. */
function startConfusionPractice(){
  const fl=confFlagged().slice(0,4), items=[];
  fl.forEach(e=>{ [e.a,e.b,e.a,e.b].forEach(w=>items.push({show:"<p>👂 הקשיבי. <b>איזו מילה שמעת?</b></p>",opts:shuffle([e.a,e.b]),ans:0,say:w,autoSay:true,en:true,keep:true,w,x:`<bdi class="en">${e.a}</bdi> / <bdi class="en">${e.b}</bdi>`})); e.n=0; });
  items.forEach(it=>{ const right=it.w; it.ans=it.opts.indexOf(right); });
  persist();
  startQZ({title:"🎯 מילים שמתבלבלות",sis:"tzlila",again:"startConfusionPractice()",back:"showTools()",items:shuffle(items),empty:"אין עכשיו זוגות מילים שמתבלבלות. 🌿",
    intro:"אלה מילים שבחרת אחת במקום השנייה כמה פעמים. מקשיבים לאות האמצעית, ובוחרים. כל טעות היא רמז, לא כישלון."});
}
/** כרטיס "חזרה להיום" בדף "המילים שלי". */
function srsToolsCard(){
  const due=srsDue().length;
  return `<div class="card" style="text-align:center">${owlSay("<b>חזרה להיום</b> 🔁 מילים שענית עליהן במשחקים חוזרות כאן אחרי כמה ימים, בקצב שעוזר לזכור.")}
    <p class="hint">${due?`מחכות היום ${due} מילים`:"אין היום מילים לחזרה"}</p>
    <div class="row"><button class="btn alt" data-act="${act(()=>startTodayReview())}">🔁 לחזרה של היום</button></div></div>`;
}
/** חלק "מילים שמתבלבלות לך" בתוך כרטיס "מילים דומות" (איחוד האימון הישן והחדש, שלב 8.1). ריק אם עוד לא נאספו בלבולים. */
function confusionBlock(){
  const fl=confFlagged(); if(!fl.length) return "";
  return `<p style="margin-top:14px">שמתי לב שמילים האלה מתבלבלות לך: ${fl.slice(0,4).map(e=>`<bdi class="en">${e.a}</bdi> ו-<bdi class="en">${e.b}</bdi>`).join(", ")}</p>
    <div class="row"><button class="btn" data-act="${act(()=>startConfusionPractice())}">🎯 תרגול ממוקד בבלבולים שלי</button></div>`;
}
;
/* ---- js/18n-where-am-i.js ---- */
/* 18n-where-am-i.js: מסך "איפה אני" (שלב 5.1). לחיצה על ינשופי והכוכבים בראש המסך הראשי פותחת אותו.
   מראה במקום אחד: איפה היא במסע, כמה מילים חזקות וכמה עוד מתרגלות, כוכבים, ימים ברצף, ותוצאות מבחנים.
   הנתונים מגיעים מ-save: leit (מילים), stTest (מבחני תחנה), placement (מבחן מיון), tx (טקסטים), days ו-total.
   משתמש ב-chState, curChapter (15), srsDue (18m), streak (08), heOf (09). סקריפט רגיל (לא מודול). */

/** נתוני המילים: כמה פגשה, כמה חזקות (קופסה 3 ומעלה), ורשימת המילים החלשות (קופסה 1 או פחות). */
function waWords(){
  const L=leit(), ws=Object.keys(L).filter(w=>!/:/.test(w));
  return {seen:ws.length, strong:ws.filter(w=>L[w].box>=3).length, weak:ws.filter(w=>L[w].box<=1).sort((a,b)=>(L[b].n||0)-(L[a].n||0))};
}
/** שורה אחת של תחנה: סימן מצב, שם, ותוצאת מבחן התחנה אם יש. */
function waStationRow(c){
  const s=chState(c), mark=s==="done"?"✓":s==="started"?"◐":"○", col=s==="done"?"#14532d":s==="started"?"#7a4a00":"#555";
  const r=(save.stTest||{})[c.id];
  return `<p style="margin:6px 0"><b style="color:${col};font-size:1.2em">${mark}</b> ${c.e} ${c.t}${r?` <span class="hint">· מבחן: ${r.best} מתוך ${r.n}</span>`:""}</p>`;
}
/** מסך "איפה אני". */
function showWhereAmI(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showWhereAmI()";
  const n=save.total||0, st=stageOf(n), cur=curChapter(), w=waWords(), due=srsDue().length, s=streak();
  const chs=CHAPTERS.filter(c=>c.id&&!c.future), done=chs.filter(c=>chState(c)==="done").length;
  const tx=(window.TEXTS||[]), txRead=tx.filter(t=>txDone(t.id)).length, p=save.placement;
  const weakList=w.weak.slice(0,8).map(x=>`<bdi class="en">${x}</bdi>${heOf(x)?` = ${heOf(x)}`:""}`).join("<br>");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">📍 איפה אני</span><span></span></div>
    <div class="card" style="text-align:center"><div style="font-size:${3*st.size}em">${petHTML(st.e)}</div>
      <h2 style="margin:6px 0">${st.name}</h2><p style="font-size:1.15em">⭐ ${n} כוכבים · 🔥 ${s} ${s===1?"יום":"ימים"} ברצף · ${(save.days||[]).length} ימי למידה בסך הכול</p></div>
    <div class="card"><h3>🗺️ במסע</h3><p>את עכשיו בתחנה <b>${cur.t}</b>. סיימת ${done} מתוך ${chs.length} תחנות.</p>${chs.map(waStationRow).join("")}
      ${p?`<p class="hint">מבחן המיון האחרון: ${p.score} מתוך ${p.n}</p>`:""}
      <div class="row"><button class="btn" data-act="continueHere()">📍 להמשיך מאיפה שעצרתי</button></div></div>
    <div class="card"><h3>📚 המילים שלי</h3>
      <p>פגשת <b>${w.seen}</b> מילים בתרגול. <b>${w.strong}</b> מהן כבר חזקות אצלך, ו-<b>${w.weak.length}</b> עוד מתרגלות.</p>
      ${weakList?`<div class="howbox"><b>מילים שכדאי לחזק:</b><p style="line-height:2">${weakList}</p></div>`:""}
      <p>${due?`מחכות היום ${due} מילים לחזרה.`:"אין היום מילים לחזרה."}</p>
      <div class="row">${due?`<button class="btn alt" data-act="${act(()=>startTodayReview())}">🔁 לחזרה של היום</button>`:""}<button class="btn ghost" data-act="showTools()">🧰 המילים שלי</button></div></div>
    ${typeof waLevelsCard==="function"?waLevelsCard():""}
    <div class="card"><h3>📖 קריאה</h3><p>קראת ${txRead} מתוך ${tx.length} טקסטים.</p>
      <div class="row"><button class="btn ghost" data-act="showTexts()">📖 לטקסטים</button></div></div>
    <div class="card"><h3>✍️ כתיבה ודיבור</h3><p>כתבת ${Object.values(save.write||{}).filter(x=>x.done).length} מתוך ${(window.WRITE_TASKS||[]).length} משימות כתיבה, וניסית ${Object.keys(save.speak||{}).length} מתוך ${(window.SPEAK_TASKS||[]).length} משימות דיבור.</p>
      <div class="row"><button class="btn ghost" data-act="showWriteSpeak()">✍️ לכתיבה ודיבור</button></div></div>
    <div class="row">${typeof dailyBtn==="function"?dailyBtn():""}<button class="btn alt" data-act="showNest()">🦉 לקן של ינשופי</button><button class="btn ghost" data-act="${act(()=>showProgressFile())}">💾 לשמור את ההתקדמות</button><button class="btn ghost" data-act="showReport()">🖨️ דוח להדפסה</button></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18o-daily-practice.js ---- */
/* 18o-daily-practice.js: כפתור "תרגול יומי" (שלב 5.2). שלוש משימות קצרות ליום: חזרה על מילים שהגיע זמנן, יחידה חדשה, וטקסט קצר.
   המשימות נקבעות פעם אחת בכל יום ונשמרות ב-save.daily = {day, steps:[{id, t, arg}], done:[id...], rewarded}.
   כשמשימה נגמרת (חזרה: סוף משחק החזרה, יחידה: levelCompleted, טקסט: brFinish) נקראת dailyMark(id). כשכל המשימות נעשו: חגיגה קטנה ו-2 כוכבים.
   משתמש ב-srsDue (18m), curChapter, chLevels (15), maxWorld (13), txDone (13), startLevel, startText. סקריפט רגיל (לא מודול). */

/** מצב היום: אם התחיל יום חדש, מתחילים רשימה חדשה. */
function dailyState(){
  const d=dayNum();
  if(!save.daily || save.daily.day!==d) save.daily={day:d,steps:null,done:[],rewarded:false};
  return save.daily;
}
/** בונה את משימות היום לפי מה שיש: מילים לחזרה, יחידה הבאה בתחנה הנוכחית, וטקסט שעוד לא נקרא. */
function dailyBuildSteps(){
  const steps=[], due=srsDue().length, c=curChapter();
  if(due) steps.push({id:"review",t:`חזרה על ${Math.min(10,due)} מילים`});
  if(c.kind==="letters") steps.push({id:"unit",t:"האותיות: עוד תרגול קטן",arg:"letters"});
  else { const nx=chLevels(c).find(([L])=>!(save.stars[L.id]||0)); if(nx) steps.push({id:"unit",t:`יחידה חדשה: ${nx[0].title}`,arg:nx[1]}); }
  const w=Math.max(maxWorld(),c.w||0), tx=(window.TEXTS||[]).find(t=>t.w<=w && !txDone(t.id));
  if(tx) steps.push({id:"text",t:`טקסט קצר: ${tx.t}`,arg:tx.id});
  return steps;
}
/** מסמן משימה שנגמרה, ובסיום כל המשימות נותן פרס. */
function dailyMark(id){
  const st=dailyState(); if(!st.steps || st.done.includes(id) || !st.steps.some(s=>s.id===id)) return;
  st.done.push(id);
  if(!st.rewarded && st.steps.every(s=>st.done.includes(s.id))){ st.rewarded=true; earn(2,true); setTimeout(()=>toast("🌿 תרגול היום הושלם! +2 ⭐"),600); }
  persist();
}
/** מפעיל משימה. */
function dailyRun(s){
  if(s.id==="review") startTodayReview();
  else if(s.id==="unit") { if(s.arg==="letters") showLetters(); else startLevel(s.arg); }
  else startText(s.arg,"full");
}
/** כפתור "תרגול יומי" לדף הראשי ולמסך "איפה אני". */
function dailyBtn(){
  const st=dailyState(), all=st.steps&&st.steps.length&&st.steps.every(s=>st.done.includes(s.id));
  return `<button class="btn alt" data-act="${act(()=>showDaily())}">🌿 תרגול יומי${all?" ✓":""}</button>`;
}
/** מסך "תרגול יומי": רשימת המשימות של היום ומה כבר נעשה. */
function showDaily(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showDaily()";
  const st=dailyState(); if(!st.steps){ st.steps=dailyBuildSteps(); persist(); }
  const all=st.steps.length && st.steps.every(s=>st.done.includes(s.id));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">🌿 תרגול יומי</span><span></span></div>
    <div class="card">${owlSay(all?"איזה יום! 🎉 סיימת את כל התרגול של היום. אפשר להמשיך לשחק, ואפשר לנוח.":st.steps.length?"הנה התרגול הקצר של היום. אפשר לעשות את המשימות בכל סדר, וגם רק חלק מהן.":"אין היום משימות קבועות. אפשר לשחק בגן המשחקים או לקרוא טקסט.")}
      ${st.steps.map(s=>{ const d=st.done.includes(s.id); return `<p style="margin:10px 0;font-size:1.15em"><b style="color:${d?"#14532d":"#555"}">${d?"✓":"○"}</b> ${s.t} ${d?"":`<button class="btn alt" style="margin-inline-start:8px" data-act="${act(()=>dailyRun(s))}">להתחיל</button>`}</p>`; }).join("")}
      <div class="row"><button class="btn ghost" data-act="showWhereAmI()">📍 איפה אני</button><button class="btn ghost" data-act="showGames()">🎪 לגן המשחקים</button></div></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18p-progress-file.js ---- */
/* 18p-progress-file.js: שמירת ההתקדמות לקובץ וטעינה ממנו (שלב 5.3), כדי להעביר בין מכשירים בלי חשבון ובלי שרת.
   הקובץ הוא JSON של save, עם סימן זיהוי (PF_MARK). בטעינה: בודקים שהסימן קיים, מנקים עם cleanImport (18-online.js),
   מציגים סיכום (כוכבים ומילים בקובץ מול מה שיש כאן), ורק אחרי אישור ממזגים לתוך save. סקריפט רגיל (לא מודול). */

const PF_MARK = "yanshufi-progress-v1";
const PF_MAX_BYTES = 2e6;
let PF_PENDING = null;

/** מחזיר עותק של ההתקדמות לשמירה: בלי היסטוריית הסבבים (seen), ועם סימן זיהוי. */
function pfExportData(){ const d={...save}; delete d.seen; delete d.migrated; d.__pf=PF_MARK; return d; }
/** מוריד קובץ התקדמות לתיקיית ההורדות. */
function pfSave(){
  const blob=new Blob([JSON.stringify(pfExportData())],{type:"application/json"}), a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=`ההתקדמות של ינשופי ${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast("הקובץ נשמר 💾");
}
/** קורא קובץ שנבחר: בודק, מנקה ומציג סיכום לפני החלפה. */
function pfRead(input){
  const f=input.files&&input.files[0]; if(!f) return;
  const say=(h,cls)=>{ const m=document.getElementById("pfmsg"); if(m){ m.className="msg "+(cls||""); m.innerHTML=h; } };
  if(f.size>PF_MAX_BYTES){ say("הקובץ גדול מדי, זה כנראה לא קובץ של המשחק.","soft"); return; }
  const r=new FileReader();
  r.onload=()=>{
    try{
      const raw=JSON.parse(String(r.result)), data=cleanImport(raw,0);
      if(!data || typeof data!=="object" || Array.isArray(data) || data.__pf!==PF_MARK) throw new Error("not ours");
      delete data.__pf; PF_PENDING=data;
      const words=o=>Object.keys((o&&o.leit)||{}).filter(w=>!/:/.test(w)).length;
      say(`בקובץ: ⭐ ${data.total||0} כוכבים ו-${words(data)} מילים בתרגול.<br>כאן עכשיו: ⭐ ${save.total||0} כוכבים ו-${words(save)} מילים.
        <div class="row"><button class="btn" data-act="${act(()=>pfApply())}">להעביר את ההתקדמות מהקובץ</button></div>`,"good");
    }catch(e){ PF_PENDING=null; say("זה לא נראה כמו קובץ התקדמות של ינשופי. כדאי לבחור קובץ שנשמר מכפתור 'לשמור קובץ'.","soft"); }
  };
  r.readAsText(f);
}
/** ממזג את ההתקדמות שנקראה לתוך ההתקדמות כאן (מה שבקובץ גובר). */
function pfApply(){
  if(!PF_PENDING) return;
  save=Object.assign(save,PF_PENDING); PF_PENDING=null; persist();
  toast("ההתקדמות עברה לכאן! 🎉"); setTimeout(()=>goMap(),600);
}
/** מסך "לשמור את ההתקדמות": שמירה לקובץ, טעינה מקובץ, והסבר קצר להעברה בין מכשירים. */
function showProgressFile(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showProgressFile()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWhereAmI()">→ איפה אני</button><span class="hint">💾 לשמור את ההתקדמות</span><span></span></div>
    <div class="card">${owlSay("אפשר לשמור את ההתקדמות בקובץ, ולהעביר אותה לטלפון או למחשב אחר.")}
      <div class="howbox"><h3>איך מעבירים בין מכשירים?</h3><p style="line-height:1.9">1. במכשיר הישן לוחצים <b>לשמור קובץ</b>.<br>2. שולחים את הקובץ לעצמך (וואטסאפ או מייל) ופותחים אותו במכשיר החדש.<br>3. במכשיר החדש נכנסים לכאן, לוחצים <b>לטעון קובץ</b> ובוחרים אותו.</p></div>
      <div class="row"><button class="btn" data-act="${act(()=>pfSave())}">💾 לשמור קובץ</button></div>
      <p style="margin-top:18px"><label class="btn alt" style="display:inline-block;cursor:pointer">📂 לטעון קובץ<input type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px" data-change="${act((el)=>pfRead(el))}"></label></p>
      <div class="msg" id="pfmsg" aria-live="polite"></div>
      <p class="hint">הקובץ נשמר רק אצלך. הוא לא נשלח לשום מקום.</p></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18q-type-sentence.js ---- */
/* 18q-type-sentence.js: שלב 6.4. "להקליד בעצמי": משפט להשלמה בדקדוק בלי אפשרויות, כותבים את המילה במקלדת.
   משתמש בשאלות של GTOPICS (אותו מאגר של משפטים חכמים). הכניסה: אריח במסך startGrammar (11-sentence-games.js).
   tpNorm מנרמל תשובה (אותיות גדולות, רווחים, גרש). tpCheck בודק: נכון בניסיון ראשון = נקודה, שני ניסיונות שגויים = מראים את התשובה. */
let TP = null;
const TP_ROUND = 8;
/** מנרמל טקסט להשוואה: אותיות קטנות, בלי רווחים מיותרים, גרש אחיד, בלי סימן פיסוק בסוף. */
function tpNorm(s){ return String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g," ").trim().replace(/[.!?,]+$/,""); }
/** התשובה הנכונה של שאלה (הטקסט שצריך להקליד). */
const tpAnswer = q => q.o[q.a];
/** מתחיל סבב הקלדה: 8 משפטים מכל נושאי הדקדוק. */
function startTypeGrammar(){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const all=GTOPICS().flatMap(t=>t.qs);
  TP={qs:freshPick("grammar_type",all,TP_ROUND,q=>q.s),i:0,good:0,tries:0};
  drawTypeGrammar();
}
/** מצייר את המשפט הנוכחי עם שדה כתיבה, או את הסיכום. */
function drawTypeGrammar(){
  if(TP.i>=TP.qs.length){ gameEnd("dikduka","startTypeGrammar()",TP.good,TP.qs.length,`<div class="row"><button class="btn ghost" data-act="startGrammar()">📚 לבחור נושא</button></div>`); return; }
  const q=TP.qs[TP.i]; TP.tries=0;
  $app.innerHTML=gameTop("dikduka","דקדוק: להקליד בעצמי",TP.i,TP.qs.length)+`<div class="card">${sisSay("dikduka","כותבים את המילה (או המילים) שחסרות במשפט. אפשר באותיות קטנות. יש שני ניסיונות 🎓")}
    <div class="pic" style="font-size:3.5em">${q.p}</div>
    <div class="text en" style="text-align:center" id="gs">${grEn(q.s).replace("___",'<span class="blank">&nbsp;&nbsp;&nbsp;</span>')}</div>
    ${grHe(q.s)?`<div class="hint" style="font-size:1.1em">רמז: ${grHe(q.s)}</div>`:""}
    <div class="row"><input id="tpin" class="en" lang="en" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="התשובה שלי" style="font-size:1.5em;padding:10px;width:80%;max-width:360px;text-align:center;border:2px solid #7a5ca8;border-radius:12px"></div>
    <div class="row"><button class="btn" id="tpgo" data-act="${act(()=>tpCheck())}">לבדוק ✓</button></div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  const inp=document.getElementById("tpin"); inp.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); tpCheck(); } });
  inp.focus();
}
/** בודק את מה שהוקלד. נכון: מקריאים את המשפט. שגוי: רמז, ובניסיון שני מראים את התשובה. */
function tpCheck(){
  const q=TP.qs[TP.i], inp=document.getElementById("tpin"); if(!inp||inp.disabled) return;
  const typed=tpNorm(inp.value), ans=tpAnswer(q); if(!typed){ setMsg("כותבים משהו ואז בודקים 🙂","soft"); return; }
  const full=grEn(q.s).replace("___",ans).replace(" .",".").replace(" ?","?").replace(" !","!");
  const finish=()=>{ inp.disabled=true; document.getElementById("tpgo").style.display="none";
    document.getElementById("gs").innerHTML=grEn(q.s).replace("___",`<span class="blank">${ans}</span>`);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{TP.i++;drawTypeGrammar()})}">הבא ←</button>`; };
  if(typed===tpNorm(ans)){
    inp.style.borderColor="#1b7a3a"; if(TP.tries===0){ TP.good++; earn(1); } speak(full,0.75);
    setMsg(praise()+"<br><span style='font-weight:normal'>"+q.x+"</span>","good"); finish(); return; }
  TP.tries++; bad();
  if(TP.tries<2){ inp.style.borderColor="#b00020"; inp.select();
    setMsg(`לא בדיוק. אפשר לנסות שוב. המילה מתחילה ב-<bdi class="en"><b>${ans[0]}</b></bdi> ✍️`,"soft"); return; }
  setMsg(`התשובה: <bdi class="en"><b>${ans}</b></bdi><br><span style='font-weight:normal'>${q.x}</span>`,"soft"); speak(full,0.75); finish();
}
;
/* ---- js/18r-listening.js ---- */
/* 18r-listening.js: שלב 7.1. "הבנת הנשמע": שומעים פסקה קצרה באנגלית (בלי לראות אותה), עונים על שאלות בעברית,
   ורק בסוף רואים את הטקסט. הפסקאות: js/data/listening-items.js (window.LISTEN). הציון הטוב ביותר נשמר ב-save.listen[id].
   הקול: קבצי audio/en (tools/make_audio_en.py), ואם אין, קול הדפדפן. כל משפט מוקרא בנפרד. */
let LS = null;
/** הגדרות ההאזנה השמורות: rate = מהירות הדיבור (0.7 לאט, 0.9 רגיל, 1.1 מהיר), once = שמיעה אחת בלבד (מצב מבחן). */
function listenOpt(){ const o=save.listenOpt||(save.listenOpt={rate:0.9,once:false}); return o; }
/** משנה הגדרה של ההאזנה ומציירת את הרשימה מחדש. */
function listenSet(k,v){ listenOpt()[k]=v; persist(); showListening(); }
/** שורת ההגדרות: מהירות, ומצב מבחן (שומעים פעם אחת). */
function listenOptsHTML(){
  const o=listenOpt(), sp=[[0.7,"🐢 לאט"],[0.9,"🙂 רגיל"],[1.1,"🐇 מהיר"]];
  return `<div class="row">${sp.map(([r,n])=>`<button class="btn ${o.rate===r?"":"ghost"}" data-act="listenSet('rate',${r})">${n}</button>`).join("")}</div>
    <div class="row"><button class="btn ${o.once?"":"ghost"}" data-act="listenSet('once',${!o.once})">${o.once?"✓ מצב מבחן: שומעים פעם אחת":"מצב מבחן: שמיעה אחת"}</button></div>`;
}
/** רשימת הפסקאות עם הציון הטוב ביותר של כל אחת. */
function showListening(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const best=save.listen||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">הבנת הנשמע</span><span></span></div>
    <div class="card">${sisSay("tzlila","מקשיבים לפסקה קצרה, <b>בלי לראות אותה</b>, ועונים על שאלות. אפשר לבחור מהירות, ואפשר לתרגל כמו במבחן: שמיעה אחת 🎧")}${listenOptsHTML()}
    <div class="tiles" style="margin-top:14px">${LISTEN.map((p,i)=>`<button class="tile" style="background:#e6f3ff" data-act="startListen(${i})"><span class="e" style="font-size:1.4em;max-width:100%;overflow-wrap:anywhere">${"⭐".repeat(p.lv)}</span><b>פסקה ${i+1}</b><span class="hint">${best[p.id]!=null?`✓ הכי טוב: ${best[p.id]} מתוך ${p.q.length}`:"עוד לא ניסית"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל פסקה מספר idx: מערבב את התשובות בכל שאלה. */
function startListen(idx){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const p=LISTEN[idx];
  LS={idx,p,qi:0,good:0,tried:false,plays:0,tok:0,qs:p.q.map(([q,right,w1,w2])=>{ const o=shuffle([right,w1,w2]); return {q,o,a:o.indexOf(right)}; })};
  drawListen();
}
/** מצייר את השאלה הנוכחית עם כפתורי ההקשבה (בלי הטקסט). */
function drawListen(){
  if(LS.qi>=LS.qs.length){ endListen(); return; }
  const q=LS.qs[LS.qi]; LS.tried=false;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showListening()">→ לרשימת הפסקאות</button><span class="hint">פסקה ${LS.idx+1} · שאלה ${LS.qi+1} מתוך ${LS.qs.length}</span><span></span></div>
    <div class="card">${sisSay("tzlila","מקשיבים, ואז עונים. הטקסט יופיע בסוף 🎧")}
    <div class="row"><button class="btn" id="lsplay" data-act="${act(()=>listenPlay(listenOpt().rate))}">🔊 להקשיב</button><button class="btn alt" id="lsslow" data-act="${act(()=>listenPlay(0.7))}">🐢 לאט</button></div>
    <div class="hint" id="lscount" style="text-align:center">${LS.plays?`הקשבת ${LS.plays} פעמים`:(listenOpt().once?"מצב מבחן: אפשר לשמוע פעם אחת בלבד":"אפשר להתחיל להקשיב")}</div>
    <h3 style="text-align:center">${q.q}</h3>
    <div class="row">${q.o.map((o,i)=>`<button class="opt" data-act="listenPick(this,${i})">${o}</button>`).join("")}</div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
}
/** מקריא את כל הפסקה, משפט אחרי משפט, בקצב rate. הקשה נוספת מתחילה מחדש. */
function listenPlay(rate){
  if(listenOpt().once && LS.plays>=1) return;   // מצב מבחן: שמיעה אחת בלבד לכל הפסקה
  if(window.speechSynthesis) speechSynthesis.cancel();
  const tok=++LS.tok, sents=LS.p.s; LS.plays++;
  if(listenOpt().once) ["lsplay","lsslow"].forEach(id=>{ const b=document.getElementById(id); if(b) b.disabled=true; });
  const c=document.getElementById("lscount"); if(c) c.textContent=`הקשבת ${LS.plays} פעמים`;
  const go=i=>{ if(tok!==LS.tok||i>=sents.length) return; speak(sents[i],rate,()=>setTimeout(()=>go(i+1),450)); };
  go(0);
}
/** תשובה לשאלה: נכון בניסיון ראשון נותן כוכב. */
function listenPick(b,i){
  const q=LS.qs[LS.qi];
  if(i===q.a){ b.classList.add("right"); if(!LS.tried){ LS.good++; earn(1); }
    setMsg(praise(),"good"); document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{LS.qi++;drawListen()})}">${LS.qi+1>=LS.qs.length?"לראות את הטקסט ←":"הבא ←"}</button>`; }
  else { b.classList.add("wrong"); bad(); LS.tried=true; setMsg("לא בדיוק. אפשר להקשיב שוב ולנסות 🎧","soft"); }
}
/** סיום פסקה: שומרים ציון, ומראים את הטקסט באנגלית ובעברית (כל משפט אפשר להשמיע). */
function endListen(){
  if(window.speechSynthesis) speechSynthesis.cancel(); LS.tok++;
  save.listen=save.listen||{}; save.listen[LS.p.id]=Math.max(save.listen[LS.p.id]||0,LS.good); persist();
  const text=`<div class="card" style="text-align:right;background:#fff"><b>הטקסט: ${LS.p.he}</b>${LS.p.s.map(s=>`<div style="margin-top:6px"><button class="tiny" data-act="${act(()=>speak(s,0.85))}">🔊</button> <bdi class="en">${s}</bdi></div>`).join("")}</div>`;
  const nxt=LS.idx+1<LISTEN.length?`<div class="row"><button class="btn" data-act="startListen(${LS.idx+1})">פסקה הבאה ←</button></div>`:"";
  gameEnd("tzlila",`startListen(${LS.idx})`,LS.good,LS.qs.length,text+nxt);
}
;
/* ---- js/18s-pron-feedback.js ---- */
/* 18s-pron-feedback.js: שלב 7.2. משוב הגייה לפי צליל: כשזיהוי הדיבור שומע מילה שונה מהמילה המבוקשת, מוצאים איזה צליל השתנה
   (th, sh, w/v, ng, h בהתחלה, תנועה, סיומת שלא נשמעה) ונותנים הסבר קצר בעברית. pronDiff מחשבת, pronFeedbackHTML מציגה.
   נקרא מ-micWord (06-levels.js). בכל משוב נספר הצליל ב-save.pron (כדי לדעת איזה צליל הכי קשה). משתמש ב-ANCHOR (01-sounds.js) ו-norm (04-recording.js). */
const PRON_TIPS = {
  th:"הצליל <b>th</b>: שמים את קצה הלשון בין השיניים ונושפים. לא ס ולא ת.",
  sh:"הצליל <b>sh</b>: מעגלים את השפתיים ואומרים \"ש\" ארוכה.",
  ch:"הצליל <b>ch</b>: מתחילים ב\"ט\" ומיד \"ש\", כמו \"צ׳\".",
  wv:"ההבדל בין <b>w</b> ל-<b>v</b>: ב-w השפתיים מעוגלות כמו ב\"וּ\". ב-v השיניים העליונות נוגעות בשפה התחתונה.",
  rl:"ההבדל בין <b>r</b> ל-<b>l</b>: ב-r הלשון מתקפלת לאחור ולא נוגעת בחך. ב-l קצה הלשון נוגע בחך מאחורי השיניים.",
  pb:"ההבדל בין <b>p</b> ל-<b>b</b>: ב-p יוצא פוף של אוויר (נייר מול הפה יזוז). ב-b הקול רוטט מההתחלה ואין פוף.",
  fv:"ההבדל בין <b>f</b> ל-<b>v</b>: בשניהם השיניים העליונות נוגעות בשפה התחתונה. ב-f אין קול, וב-v הקול רוטט.",
  sz:"ההבדל בין <b>s</b> ל-<b>z</b>: ב-s האוויר יוצא בלי קול. ב-z הקול רוטט, כמו זמזום.",
  ng:"הצליל <b>ng</b>: הצליל נשאר באף, בלי \"ג\" בסוף. כמו ב-sing.",
  h:"הצליל <b>h</b> בהתחלה: נשיפה קלה של אוויר, כמו כשמחממים אצבעות קפואות.",
  end:"הצליל האחרון במילה לא נשמע. אפשר לסיים את המילה בבירור.",
  mid:"שימי לב לחלק שמסומן באדום במילה.",
  vowel:"התנועה שונה. הקשיבי שוב והשווי."
};
/** מרחק עריכה בין שתי מחרוזות (כמה אותיות צריך להחליף, להוסיף או להסיר). */
function pronLev(a,b){
  const d=Array.from({length:a.length+1},(_,i)=>[i].concat(Array(b.length).fill(0)));
  for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[a.length][b.length];
}
/** המילה הכי קרובה ל-w מתוך מה שזוהה בדיבור (alts), או null אם לא זוהה כלום. */
function pronClosest(w,alts){
  const words=(alts||[]).flatMap(a=>norm(a)); let best=null,bd=99;
  words.forEach(h=>{ const d=pronLev(w,h); if(d<bd){ bd=d; best=h; } });
  return best?{heard:best,dist:bd}:null;
}
/** האם ההבדל בין שתי המילים הוא רק החלפה בין האותיות x ו-y (בכל כיוון). */
function pronSwap(r,x,y){ return (r.tMid===x&&r.hMid===y)||(r.tMid===y&&r.hMid===x); }
/** משווה מילה מבוקשת t למילה ששמענו h. מחזירה {pre,tMid,hMid,suf,id,tip} או null אם זהות, או אם המילים רחוקות מדי. */
function pronDiff(t,h){
  if(t===h) return null;
  if(pronLev(t,h)>Math.max(2,Math.ceil(t.length/2))) return null;
  let a=0; while(a<t.length&&a<h.length&&t[a]===h[a]) a++;
  let b=0; while(b<t.length-a&&b<h.length-a&&t[t.length-1-b]===h[h.length-1-b]) b++;
  const r={pre:t.slice(0,a),tMid:t.slice(a,t.length-b),hMid:h.slice(a,h.length-b),suf:t.slice(t.length-b)};
  const V=/^[aeiou]$/;
  if(/th/.test(t)&&!/th/.test(h)) r.id="th";
  else if(/sh/.test(t)&&!/sh/.test(h)) r.id="sh";
  else if(/ch/.test(t)&&!/ch/.test(h)) r.id="ch";
  else if(/ng/.test(t)&&!/ng/.test(h)) r.id="ng";
  else if((r.tMid==="w"&&r.hMid==="v")||(r.tMid==="v"&&r.hMid==="w")) r.id="wv";
  else if(pronSwap(r,"r","l")) r.id="rl";
  else if(pronSwap(r,"p","b")) r.id="pb";
  else if(pronSwap(r,"f","v")) r.id="fv";
  else if(pronSwap(r,"s","z")) r.id="sz";
  else if(t[0]==="h"&&h[0]!=="h"&&r.pre==="") r.id="h";
  else if(V.test(r.tMid)&&V.test(r.hMid)) r.id="vowel"+r.tMid+r.hMid;
  else if(r.hMid===""&&r.suf==="") r.id="end";
  else r.id="mid";
  return r;
}
/** הסבר בעברית וסימון הצליל שהשתנה במילה. מחזיר HTML, או null אם אין מה להגיד. */
function pronFeedbackHTML(w,alts){
  const c=pronClosest(w,alts); if(!c) return null;
  const d=pronDiff(w,c.heard); if(!d) return null;
  save.pron=save.pron||{}; const key=d.id.startsWith("vowel")?"vowel":d.id; save.pron[key]=(save.pron[key]||0)+1; persist();
  const word=`<bdi class="en"><b>${d.pre}<span class="focus">${d.tMid||"_"}</span>${d.suf}</b></bdi>`;
  let tip;
  if(d.id.startsWith("vowel")){ const A=(typeof ANCHOR!=="undefined"?ANCHOR:{}), x=d.tMid;
    tip=`התנועה <b class="en">${x}</b> נשמעת כמו ב-<bdi class="en">${(A[x]||[""])[0]}</bdi>. שמעתי <bdi class="en">${d.hMid}</bdi> במקומה.`; }
  else tip=PRON_TIPS[d.id];
  return `שמעתי <bdi class="en">${c.heard}</bdi> במקום ${word}.<br>${tip}`;
}
;
/* ---- js/18t-teacher-guide.js ---- */
/* 18t-teacher-guide.js: שלב 9.5 ו-9.6. "מדריך למורה" בתוך האתר: מה האתר, איך מתחילים, שבוע לדוגמה, פרק לכל תחנה
   (נבנה מרשימת CHAPTERS, כך שתחנה חדשה מופיעה לבד), איך משלבים בשיעור, מה עושים כשתלמיד מתקשה, ותוכנית לפי רמה.
   הכניסה: כרטיס במסך "המילים שלי" (tgToolsCard, נקרא מ-showTools). הטקסט כאן טיוטה: כדאי שתמר או נועה יעברו עליו. */
const TG_MIN_PER_LEVEL = 5;   // הערכה בלבד: כמה דקות לוקח שלב אחד בתחנה
/** כרטיס הכניסה למדריך (במסך "המילים שלי"). */
function tgToolsCard(){
  return `<div class="card" style="text-align:center">${owlSay("<b>מורה או מלווה?</b> 👩‍🏫 יש כאן מדריך קצר: איך מתחילים, שבוע לדוגמה, ומה עושים כשתלמיד מתקשה.")}
    <div class="row"><button class="btn alt" data-act="showTeacherGuide()">👩‍🏫 למדריך למורה</button></div></div>`;
}
/** קטע מתקפל במדריך. */
const tgSec = (title, html, open) => `<details class="card"${open?" open":""}><summary style="font-size:1.2em;font-weight:bold;cursor:pointer">${title}</summary><div style="line-height:1.9;font-size:1.08em;margin-top:8px">${html}</div></details>`;
/** פרק לכל תחנה: שם, מה לומדים, והערכת זמן. נבנה מ-CHAPTERS. */
function tgStations(){
  return CHAPTERS.filter(c=>c.id).map((c,i)=>{
    const n=c.kind==="letters"?0:c.adv?0:chLevels(c).length;
    const what=c.kind==="letters"?"שם וצליל של כל אות, אות גדולה וקטנה, ואותיות שמתבלבלות."
      :c.adv?"טקסטים, 50 מילים של התחנה ותרגול דקדוק קצר."
      :"שלבים: בכל שלב חוק קריאה אחד, ואחריו מילים ומשפטים בקול.";
    const time=c.kind==="letters"?"כ-20 דקות":c.adv?"כמה מפגשים, לפי מספר הטקסטים":`כ-${Math.max(10,n*TG_MIN_PER_LEVEL)} דקות (${n} שלבים)`;
    return `<p><b>תחנה ${i}: ${c.t}</b> ${c.e}<br>${c.sub}<br><span class="hint" style="text-align:right">${typeof levelTag==="function"?levelTag(c.id)+". ":""}מה עושים: ${what} זמן משוער: ${time}.</span></p>`;
  }).join("");
}
/** מסך המדריך למורה. */
function showTeacherGuide(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showTeacherGuide()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTools()">→ למילים שלי</button><span class="hint">מדריך למורה</span><span></span></div>
    <div class="card">${owlSay("זה מדריך קצר למי שמלווה תלמיד או קבוצה. אפשר לפתוח רק את מה שצריך 📖")}</div>
    ${tgSec("מה זה האתר ולמי הוא מתאים",`האתר מלמד לקרוא באנגלית צעד אחר צעד: מאותיות, דרך מילים קצרות וחוקי קריאה, ועד טקסטים והכנה לפסיכומטרי.<br>הוא מתאים לילדים ולמבוגרים שרוצים ללמוד בקצב שלהם. אין שעון ואין לחץ, ועל כל תשובה נכונה מקבלים כוכב.<br>הוא עובד בדפדפן, ואפשר להתקין אותו כאפליקציה. המיקרופון עובד בכרום או באדג׳ כשיש אינטרנט.`,true)}
    ${tgSec("איך מתחילים",`1. פותחים את האתר ולוחצים על <b>🧭 מאיפה להתחיל? מבחן קצר</b> (במסך הראשי, ואחר כך במסך "המילים שלי"). 20 שאלות, ובסוף יש המלצה על תחנה.<br>2. אם התלמיד מתחיל מאפס: תחנת האותיות, ואחריה התחנה הראשונה.<br>3. מראים לו את כפתור <b>🐛 טולי</b> שעוזר כשנתקעים, ואת כפתור <b>❓ סיור</b> שמסביר כל כפתור במסך.<br>4. מסכמים יחד: מה היום, וכמה זמן. עדיף 15 עד 20 דקות כל יום מאשר שעה פעם בשבוע.`)}
    ${tgSec("שבוע לדוגמה (שלושה מפגשים של 20 דקות)",`<b>מפגש ראשון:</b> שלב אחד חדש בתחנה. קוראים את החוק יחד, ואז התלמיד קורא מילים ומשפטים בקול.<br><b>מפגש שני:</b> חוזרים על המילים שהיו קשות (כפתור <b>חזרה להיום</b>), ומשחק אחד מגן המשחקים.<br><b>מפגש שלישי:</b> טקסט קצר עם שאלות, ו-5 דקות של <b>הבנת הנשמע</b>.<br>בין המפגשים: <b>תרגול יומי</b> של 5 דקות בבית. הוא קצר ומסומן מתי נגמר.`)}
    ${tgSec("פרק לכל תחנה",tgStations())}
    ${tgSec("איך משלבים את המשחקים בשיעור",`<b>בהתחלה (5 דקות):</b> חזרה להיום או משחק מילים קצר, כדי להתחמם.<br><b>באמצע:</b> השלב החדש או הטקסט, עם המורה לידו.<br><b>בסוף (5 דקות):</b> משחק מגן המשחקים כפרס. משחקי ההגייה והבלונים טובים לסיום.<br>אפשר לתת שיעורי בית מהאתר: <b>תרגול יומי</b> או שלב אחד שכבר נלמד.`)}
    ${tgSec("מה עושים כשתלמיד מתקשה",`<b>טועה באותה מילה שוב ושוב:</b> לשמוע אותה לאט 🐢, להקליט את עצמו ולהשוות, ולחזור אליה מחר ב<b>חזרה להיום</b>.<br><b>מתבלבל בין מילים דומות</b> (כמו hat ו-hot): אימון <b>מילים דומות</b> במסך "המילים שלי".<br><b>הזיהוי בדיבור לא שומע:</b> בדיקת מיקרופון בלחיצה על 🛠️, או "קראתי בקול, ממשיכה".<br><b>נתקע בתחנה:</b> לחזור לתחנה הקודמת. אין בזה כישלון, ובכל תחנה יש מבחן תחנה קצר שאומר אם מוכנים להמשיך.<br><b>מתיאש:</b> להחליף לפעילות קלה שהוא אוהב, ולהזכיר כמה כוכבים כבר יש לו.`)}
    ${tgSec("תוכנית לפי רמה",`<b>מתחילה (לא קוראת עדיין):</b> מהאותיות עד התחנה "צמדים". 15 דקות ביום.<br><b>ממשיכה (קוראת מילים קצרות):</b> מהתחנה "צירופים" עד "אותיות שקטות ומילים מתקדמות", ובכל תחנה גם טקסטים. 20 דקות ביום.<br><b>מתקדמת:</b> התחנות "שטף בחיי היום-יום", "טקסט שמסביר משהו" ו"רמת בגרות", עם דקדוק והבנת הנשמע. 25 דקות ביום.<br><b>הכנה לפסיכומטרי:</b> התחנות "אנגלית אקדמית" ו"הכנה לפסיכומטרי", עם אוצר מילים ברמה גבוהה והשלמת משפטים. 30 דקות ביום, ופעמיים בשבוע טקסט ארוך אחד.<br><span class="hint" style="text-align:right">הזמנים הם המלצה בלבד. תתאימו לתלמיד.</span>`)}
    ${typeof tgExtra==="function"?tgExtra():""}
    <div class="row"><button class="btn" data-act="showTools()">→ חזרה</button></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18u-report.js ---- */
/* 18u-report.js: שלב 9.7. "דוח להדפסה": עמוד אחד שמסכם מה נלמד, אילו מילים וצלילים חוזרים כטעות, והמלצה להמשך.
   הנתונים מ-save (leit, stTest, gramDone, listen, pron, tx, days) ומהפונקציות waWords, chState, curChapter (18n, 15). ההדפסה: window.print, והעיצוב ב-css/report.css (@media print). */
const REPORT_PRON_NAMES = {th:"th (בין השיניים)",sh:"sh",ch:"ch",wv:"w ו-v",ng:"ng",h:"h בהתחלה",end:"סוף מילה",mid:"צליל באמצע מילה",vowel:"תנועות"};
/** שורות הדוח: מה למדה. */
function reportLearned(){
  const chs=CHAPTERS.filter(c=>c.id&&!c.future), done=chs.filter(c=>chState(c)==="done"), w=waWords();
  const tx=(window.TEXTS||[]), g=Object.keys(save.gramDone||{}).length, ls=Object.keys(save.listen||{}).length;
  return `<li>תחנות שהושלמו: <b>${done.length}</b> מתוך ${chs.length}${done.length?` (${done.map(c=>c.t).join(", ")})`:""}</li>
    <li>מילים שנפגשו בתרגול: <b>${w.seen}</b>, מהן חזקות: <b>${w.strong}</b></li>
    <li>טקסטים שנקראו: <b>${tx.filter(t=>txDone(t.id)).length}</b> מתוך ${tx.length}</li>
    <li>נושאי דקדוק שתורגלו: <b>${g}</b></li><li>פסקאות הבנת הנשמע: <b>${ls}</b> מתוך ${(window.LISTEN||[]).length}</li>
    <li>משימות כתיבה: <b>${Object.values(save.write||{}).filter(x=>x.done).length}</b> מתוך ${(window.WRITE_TASKS||[]).length}, משימות דיבור: <b>${Object.keys(save.speak||{}).length}</b> מתוך ${(window.SPEAK_TASKS||[]).length}</li>
    <li>ימי למידה: <b>${(save.days||[]).length}</b>, כוכבים: <b>${save.total||0}</b></li>`;
}
/** טעויות חוזרות: מילים חלשות וצלילים בהגייה. */
function reportMistakes(){
  const w=waWords().weak.slice(0,10), p=Object.entries(save.pron||{}).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<p><b>מילים שכדאי לחזק:</b> ${w.length?w.map(x=>`<bdi class="en">${x}</bdi>`).join(", "):"אין כרגע"}</p>
    <p><b>צלילים שהיו קשים בהגייה:</b> ${p.length?p.map(([k,n])=>`${REPORT_PRON_NAMES[k]||k} (${n} פעמים)`).join(", "):"עוד לא נאספו נתונים"}</p>`;
}
/** המלצה להמשך: תחנה נוכחית, חזרה על מילים, וצליל להתמקד בו. */
function reportAdvice(){
  const cur=curChapter(), w=waWords(), due=srsDue().length, top=Object.entries(save.pron||{}).sort((a,b)=>b[1]-a[1])[0];
  const items=[`להמשיך בתחנה <b>${cur.t}</b>.`];
  if(due) items.push(`לעשות את <b>חזרה להיום</b>: ${due===1?"מחכה מילה אחת":`מחכות ${due} מילים`}.`);
  else if(w.weak.length) items.push(`לחזור על המילים החלשות (${w.weak.length}) בעזרת "המילים שלי".`);
  if(top) items.push(`להתאמן על הצליל <b>${REPORT_PRON_NAMES[top[0]]||top[0]}</b> עם הקלטת הקול והשוואה.`);
  items.push("15 עד 20 דקות ביום, ובכל פעם להתחיל בחזרה קצרה.");
  return `<ul>${items.map(i=>`<li>${i}</li>`).join("")}</ul>`;
}
/** מסך הדוח. */
function showReport(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showReport()";
  const d=new Date().toLocaleDateString("he-IL");
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="showWhereAmI()">→ איפה אני</button><span class="hint">דוח להדפסה</span><span></span></div>
    <div class="card report"><h2>דוח התקדמות: המסע של ינשופי</h2><p class="hint" style="text-align:right">תאריך: ${d}</p>
      <h3>מה נלמד</h3><ul>${reportLearned()}</ul><h3>מילים לפי רמה</h3>${typeof reportLevelsHTML==="function"?reportLevelsHTML():""}<h3>טעויות חוזרות</h3>${reportMistakes()}<h3>המלצה להמשך</h3>${reportAdvice()}</div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button><button class="btn ghost" data-act="showWhereAmI()">חזרה</button></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18w-life-words.js ---- */
/* 18w-life-words.js: הפינה "מילים מהחיים" (שלב 3 בתוכנית עבודה 2). מילים לפי נושאים (מספרים, בגדים, אוכל...) שאפשר ללמוד בכל שלב, בלי תחנה במפה.
   הנתונים: js/data/life-words-a/b/c.js (window.LIFE_RAW, שורה = מילה|אימוג'י|פירוש|משפט). כאן מנתחים אותם, מציגים רשימת נושאים, כרטיסי מילים וחידון.
   החידון משתמש ב-startQZ (16-letter-games), ולכן כל תשובה נרשמת בחזרה המרווחת (srsRecord) והמילים נכנסות לבנק. כניסה: אריח בגן המשחקים. save.life[נושא] = הציון הכי טוב.
   נטען אחרי 18v-word-forms.js ולפני 19-boot.js, כדי שהפירושים ייכנסו ל-SENT_HE כשהמילה נלחצת בטקסט. */
const LIFE_TOPICS = (window.LIFE_RAW||[]).map(t=>({id:t.id, he:t.he, e:t.e,
  words:t.rows.split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const [w,e,he,s]=l.split("|").map(x=>x.trim()); return {w,e,he,s}; })}));
/** מוסיף את הפירושים ל-MORE_SENT_HE (באותיות קטנות), כדי שלחיצה על המילה בטקסט תציג אותם. */
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  LIFE_TOPICS.forEach(t=>t.words.forEach(x=>{ const k=x.w.toLowerCase(); if(!M[k]) M[k]=x.he; })); })();

/** כותרת של נושא עם כמה מילים יש בו וכמה כבר נענו נכון בחידון. */
function lifeKnown(t){ const L=(typeof leit==="function")?leit():{}; return t.words.filter(x=>L[x.w] && L[x.w].box>=2).length; }
/** מסך הפינה: אריח לכל נושא. */
function showLifeWords(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  const total=LIFE_TOPICS.reduce((n,t)=>n+t.words.length,0), best=save.life||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מילים מהחיים</span><span></span></div>
    <div class="card">${owlSay(`מילים שצריך כל יום: מספרים, בגדים, אוכל, בית ועוד. ${total} מילים ב-${LIFE_TOPICS.length} נושאים. אפשר ללמוד בכל שלב, בלי לחכות לתחנה 🌟`)}
    <div class="tiles" style="margin-top:14px">${LIFE_TOPICS.map((t,i)=>`<button class="tile" style="background:#fff4e2" data-act="lifeTopic(${i})"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${t.words.length} מילים${best[t.id]!=null?` · ✓ חידון: ${best[t.id]}`:""}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס של מילה אחת: אימוג'י, המילה (לחיצה משמיעה), פירוש ומשפט. */
function lifeCard(x){
  const q=x.w.replace(/'/g,"&#39;");
  return `<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px">
    <div class="row" style="justify-content:flex-start;gap:10px;align-items:center"><span style="font-size:1.8em">${x.e||"🔤"}</span>
      <button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),x.w)}">🔊 <bdi class="en">${x.w}</bdi></button><b>${x.he}</b></div>
    <div style="margin-top:6px"><button class="tiny" data-act="${act((p0)=>speak(p0,0.85),x.s)}">🔊</button> <bdi class="en">${x.s}</bdi></div></div>`;
}
/** דף נושא: כל המילים ככרטיסים וכפתורי החידון. */
function lifeTopic(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=LIFE_TOPICS[i]; BACK=`lifeTopic(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLifeWords()">→ לכל הנושאים</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card"><div class="row"><button class="btn" data-act="lifeQuiz(${i},0)">🎯 חידון: מה הפירוש?</button><button class="btn alt" data-act="lifeQuiz(${i},1)">👂 חידון: מה שמעת?</button></div>
    <p class="hint" style="text-align:center">לחצי על 🔊 כדי לשמוע. מילה שענית עליה נכון חוזרת אלייך אחר כך ב"חזרה להיום".</p>
    ${t.words.map(lifeCard).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון על נושא i. mode 0: רואים מילה ובוחרים פירוש. mode 1: שומעים מילה ובוחרים מבין ארבע מילים. עד 10 שאלות, קודם מה שעוד לא הוצג. */
function lifeQuiz(i,mode){
  const t=LIFE_TOPICS[i], all=LIFE_TOPICS.flatMap(x=>x.words), pick=freshPick("life-"+t.id+"-"+mode, t.words, Math.min(10,t.words.length), x=>x.w);
  const items=pick.map(x=>{
    if(mode===0){ const he=pickN(t.words.map(y=>y.he).filter(h=>h!==x.he),2); if(he.length<2) he.push(...pickN(all.map(y=>y.he).filter(h=>h!==x.he&&!he.includes(h)),2-he.length));
      return {show:`<div class="bigword">${x.e||""} ${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...he],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.s}</bdi>`}; }
    const ws=pickN(t.words.map(y=>y.w).filter(w=>w!==x.w),3);
    return {show:`<div style="font-size:2em">👂</div><p>איזו מילה שמעת?</p>`,opts:[x.w,...ws],ans:0,say:x.w,autoSay:true,w:x.w,en:true,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`};
  });
  startQZ({title:`${t.e} ${t.he}`,sis:mode?"tzlila":"zichrona",again:`lifeQuiz(${i},${mode})`,back:`lifeTopic(${i})`,items,
    onEnd:()=>{ save.life=save.life||{}; save.life[t.id]=Math.max(save.life[t.id]||0,QZ.good); persist(); },
    intro:"אפשר ללחוץ על 🔊 ולשמוע שוב. טעות היא חלק מהלימוד 🙂"});
}
;
/* ---- js/18x-homophones.js ---- */
/* 18x-homophones.js: מילים שנשמעות אותו דבר ומילים שמתבלבלות (שלב 5 בתוכנית עבודה 2).
   הנתונים: js/data/homophones.js (window.HOMO_RAW: same = נשמעות אותו דבר, mix = מתבלבלות במשמעות). כאן מנתחים, מציגים כרטיסי קבוצות וחידון "השלימי את המשפט".
   אי אפשר לבחור לפי שמיעה, ולכן אין כפתור השמעה לפני התשובה. אחרי תשובה נכונה המשפט המלא מושמע. החידון משתמש ב-startQZ וב-freshPick.
   הפירושים גם נכנסים ל-MORE_SENT_HE. כניסה: אריח בגן המשחקים. save.homo[סוג] = הציון הכי טוב. נטען אחרי 18w-life-words.js. */
const HOMO_KINDS = {same:{he:"נשמעות אותו דבר", e:"👂", d:"two ו-too, see ו-sea. איך יודעים מי כתובה? לפי המשפט."},
                    mix:{he:"מתבלבלות", e:"🤔", d:"affect ו-effect, quiet ו-quite. מילים שדומות במראה או בצליל."}};
/** מנתח בלוק טקסט לקבוצות: {words:[[מילה,פירוש]], tip, qs:[[משפט עם ___, תשובה]]}. */
function homoParse(raw){
  return raw.split(/\n\s*\n/).map(b=>b.trim()).filter(Boolean).map(b=>{
    const L=b.split("\n").map(x=>x.trim()).filter(Boolean);
    const words=L[0].split(";").map(p=>{ const [w,he]=p.split("=").map(x=>x.trim()); return [w,he]; });
    const tip=(L[1]||"").replace(/^טיפ:\s*/,"");
    const qs=L.slice(2).map(l=>{ const i=l.lastIndexOf("="); return [l.slice(0,i).trim(), l.slice(i+1).trim()]; });
    return {words,tip,qs};
  });
}
const HOMO = {}; Object.keys(window.HOMO_RAW||{}).forEach(k=>{ HOMO[k]=homoParse(window.HOMO_RAW[k]); });
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  Object.values(HOMO).forEach(gs=>gs.forEach(g=>g.words.forEach(([w,he])=>{ const k=w.toLowerCase(); if(!M[k]) M[k]=he; }))); })();

/** מסך הכניסה: שני אריחים, נשמעות אותו דבר ומתבלבלות. */
function showHomo(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const best=save.homo||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מילים שמתבלבלות</span><span></span></div>
    <div class="card">${owlSay("יש מילים שנשמעות אותו דבר אבל נכתבות אחרת. מסתכלים על המשפט ובוחרים את המילה שמתאימה 🧐")}
    <div class="tiles" style="margin-top:14px">${Object.keys(HOMO_KINDS).map(k=>`<button class="tile" style="background:#e6f3ff" data-act="homoList('${k}')"><span class="e">${HOMO_KINDS[k].e}</span><b>${HOMO_KINDS[k].he}</b><span class="hint">${HOMO[k].length} קבוצות${best[k]!=null?` · ✓ חידון: ${best[k]}`:""}</span><span>${HOMO_KINDS[k].d}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס של קבוצה: המילים עם פירוש והשמעה, והטיפ לזכירה. */
function homoCard(g){
  return `<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><div class="row" style="justify-content:flex-start">${g.words.map(([w,he])=>`<button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),w)}">🔊 <bdi class="en">${w}</bdi></button><span>${he}</span>`).join(" · ")}</div>
    <div style="margin-top:6px">💡 ${g.tip}</div></div>`;
}
/** רשימת הקבוצות של סוג k וכפתור החידון. */
function homoList(k){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK=`homoList('${k}')`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showHomo()">→ אחורה</button><span class="hint">${HOMO_KINDS[k].e} ${HOMO_KINDS[k].he}</span><span></span></div>
    <div class="card"><div class="row"><button class="btn" data-act="homoQuiz('${k}')">🎯 חידון: השלימי את המשפט</button></div>${HOMO[k].map(homoCard).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון של 10 משפטים מסוג k: בוחרים את המילה שמתאימה לחור. */
function homoQuiz(k){
  const pool=HOMO[k].flatMap(g=>g.qs.map(q=>({g,q}))), pick=freshPick("homo-"+k,pool,Math.min(10,pool.length),x=>x.q[0]);
  const items=pick.map(({g,q})=>{ const full=q[0].replace("___",q[1]), ws=g.words.map(w=>w[0]), he=Object.fromEntries(g.words);
    return {show:`<div class="bigword" style="font-size:1.4em"><bdi class="en">${q[0]}</bdi></div><p>איזו מילה מתאימה?</p>`,opts:ws,ans:ws.indexOf(q[1]),w:q[1],en:true,
      x:`<bdi class="en">${full}</bdi><br>${q[1]} = ${he[q[1]]}<br>💡 ${g.tip}`,hint:`רמז: ${g.tip}`,sayAfter:full}; });
  startQZ({title:`${HOMO_KINDS[k].e} ${HOMO_KINDS[k].he}`,sis:"otiya",again:`homoQuiz('${k}')`,back:`homoList('${k}')`,items,
    onEnd:()=>{ save.homo=save.homo||{}; save.homo[k]=Math.max(save.homo[k]||0,QZ.good); persist(); },
    intro:"אי אפשר לדעת לפי השמיעה. המשפט הוא הרמז 🕵️"});
}
;
/* ---- js/18y-intonation.js ---- */
/* 18y-intonation.js: "אינטונציה וקצב" (שלב 7.4 בתוכנית עבודה 2). שישה מיני-שיעורים: שאלה עולה, שאלה עם what יורדת, משפט יורד, רשימה, פסיק, והמילה החשובה.
   הנתונים: js/data/intonation-lessons.js (window.INTONATION). בכל שיעור בוחרים משפט, שומעים אותו (רגיל או לאט), מקליטים את עצמך ומשווים (recBtn).
   אין ציון ואין שעון: תרגול רגוע. כניסה: אריח בגן המשחקים. נטען אחרי 18x-homophones.js. */
let INT = {i:0, cur:""};
/** מסך הכניסה: אריח לכל שיעור. */
function showIntonation(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const seen=save.inton||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">אינטונציה וקצב</span><span></span></div>
    <div class="card">${owlSay("אנגלית היא גם מוזיקה 🎵 הקול עולה, יורד ועוצר. כאן מתרגלים: שומעים, אומרים בקול, מקליטים ומשווים. אין ציון.")}
    <div class="tiles" style="margin-top:14px">${INTONATION.map((L,i)=>`<button class="tile" style="background:#e6f3ff" data-act="intonLesson(${i})"><span class="e">${L.e}</span><b>${L.t}</b><span class="hint">${seen[L.id]?"✓ תרגלת":"עוד לא תרגלת"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** שיעור i: ההסבר, והמשפטים. לחיצה על משפט בוחרת אותו ומשמיעה. */
function intonLesson(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const L=INTONATION[i]; INT={i,cur:L.s[0][0]}; BACK=`intonLesson(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showIntonation()">→ לכל השיעורים</button><span class="hint">${L.e} ${L.t}</span><span></span></div>
    <div class="card"><div class="say"><div class="owl">🦉</div><div class="bubble">${L.x}</div></div>
    <div id="intlist">${L.s.map((s,k)=>`<button class="opt en" id="int${k}" style="display:block;width:100%;text-align:center;margin:6px 0;font-size:1.15em" data-act="intonPick(${k})"><bdi>${s[1]}</bdi></button>`).join("")}</div>
    <div class="row"><button class="btn" data-act="${act(()=>speak(INT.cur,0.85))}">🔊 להקשיב</button><button class="btn alt" data-act="${act(()=>speak(INT.cur,0.6))}">🐢 לאט</button>${recBtn(()=>INT.cur)}</div>
    <div class="msg" id="msg">בוחרים משפט, מקשיבים, ואז מקליטים ומשווים 🎧</div></div>`;
  intonMark(0); window.scrollTo(0,0);
}
/** מסמן את משפט k כנבחר. */
function intonMark(k){ document.querySelectorAll("#intlist .opt").forEach((b,j)=>b.classList.toggle("right",j===k)); }
/** בוחר משפט k, משמיע אותו, ורושם שהשיעור תורגל. */
function intonPick(k){
  const L=INTONATION[INT.i]; INT.cur=L.s[k][0]; intonMark(k); speak(INT.cur,0.85);
  save.inton=save.inton||{}; if(!save.inton[L.id]){ save.inton[L.id]=1; persist(); }
}
;
/* ---- js/18z-mini-lessons.js ---- */
/* 18z-mini-lessons.js: שיעורים קטנים עם הסבר, כרטיסים וחידון (שלבים 5.4 ו-6.8 בתוכנית עבודה 2): "חברים מטעים" ו"איך קוראים מספרים, שעות ותאריכים".
   הנתונים: js/data/mini-numbers.js ו-mini-false-friends.js (window.MINI_LESSONS). שורה = [מה כתוב, מה מושמע/הפירוש הנכון, טעות 1, טעות 2, הערה].
   כרטיסים וחידון נבנים כמו בפינת "מילים מהחיים" (18w): החידון משתמש ב-startQZ. כניסה: אריח בגן המשחקים. save.mini[מזהה] = הציון הכי טוב. */
/** מסך רשימת השיעורים הקטנים. */
function showMini(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const best=save.mini||{}, L=window.MINI_LESSONS||[];
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">עוד לשפה</span><span></span></div>
    <div class="card">${owlSay("שיעורים קצרים על דברים שמבלבלים: איך קוראים מספרים ושעות, ומילים שנראות כמו עברית אבל אומרות משהו אחר 🌟")}
    <div class="tiles" style="margin-top:14px">${L.map((t,i)=>`<button class="tile" style="background:#e6f3ff" data-act="miniTopic(${i})"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${t.rows.length} פריטים${best[t.id]!=null?` · ✓ חידון: ${best[t.id]}`:""}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס של פריט אחד: מה כתוב, כפתור שמיעה, ההסבר וההערה. */
function miniCard(r,sayShow){
  return `<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><div class="row" style="justify-content:flex-start;gap:10px;align-items:center">
    <button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),sayShow?r[0]:r[1])}">🔊 <bdi class="en">${r[0]}</bdi></button><b>${sayShow?r[1]:`<bdi class="en">${r[1]}</bdi>`}</b></div>
    <div style="margin-top:6px">${r[4]}</div></div>`;
}
/** דף שיעור: הסבר, כפתור חידון וכל הכרטיסים. */
function miniTopic(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=MINI_LESSONS[i]; BACK=`miniTopic(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMini()">→ לכל השיעורים</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card">${owlSay(t.intro)}<div class="row"><button class="btn" data-act="miniQuiz(${i})">🎯 חידון</button></div>${t.rows.map(r=>miniCard(r,t.sayShow)).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון על שיעור i: עד 10 שאלות, קודם מה שעוד לא הוצג. הטעויות הן שתי האפשרויות השגויות בשורה. */
function miniQuiz(i){
  const t=MINI_LESSONS[i], pick=freshPick("mini-"+t.id,t.rows,Math.min(10,t.rows.length),r=>r[0]);
  const items=pick.map(r=>({show:`<div class="bigword"><bdi class="en">${r[0]}</bdi></div><p>${t.ask}</p>`,opts:[r[1],r[2],r[3]],ans:0,say:t.sayShow?r[0]:r[1],x:r[4]}));
  startQZ({title:`${t.e} ${t.he}`,sis:"zichrona",again:`miniQuiz(${i})`,back:`miniTopic(${i})`,items,
    onEnd:()=>{ save.mini=save.mini||{}; save.mini[t.id]=Math.max(save.mini[t.id]||0,QZ.good); persist(); },
    intro:"אפשר ללחוץ על 🔊 ולשמוע. טעות היא חלק מהלימוד 🙂"});
}
;
/* ---- js/18aa-typed-games.js ---- */
/* 18aa-typed-games.js: שלב 11.1 ו-11.2 בתוכנית עבודה 2. שני תרגילי הקלדה על מילים ומשפטים מהפינה "מילים מהחיים" (18w):
   הכתבה: שומעים מילה או משפט וכותבים. איך אומרים?: רואים עברית וכותבים את המילה באנגלית.
   ניסיון ראשון נכון = נקודה, ושני ניסיונות שגויים = מראים את התשובה. כל תשובה נרשמת בחזרה המרווחת (srsRecord).
   משתמש ב-tpNorm (18q). הכניסה: מסך "כתיבה ודיבור" (18ab-writing-speaking.js). */
let TW = null;
const TW_ROUND = 8;
/** מנרמל תשובה להשוואה: כמו tpNorm, וגם בלי סימני פיסוק באמצע. */
function twNorm(s){ return tpNorm(s).replace(/[.!?,;:"]/g,"").replace(/\s+/g," ").trim(); }
/** כל המילים של "מילים מהחיים": {w, e, he, s}. */
function twPool(){ return LIFE_TOPICS.flatMap(t=>t.words); }
/** רמז: האות הראשונה של כל מילה, והשאר קווים (lv 1), או גם האות האחרונה (lv 2). */
function twMask(s,lv){
  return s.split(" ").map(w=>{ const n=w.replace(/[^a-zA-Z]/g,"").length; if(n<=1) return w;
    return [...w].map((c,i)=>/[a-zA-Z]/.test(c) ? ((i===0||(lv>1&&i===w.length-1))?c:"_") : c).join(" "); }).join("   ");
}
/** מתחיל סבב. kind: "dict" (הכתבה) או "say" (איך אומרים?). */
function startTyped(kind){
  if(window.speechSynthesis) speechSynthesis.cancel();
  TW={kind,items:[],i:0,good:0,tries:0,lv:3,run:0,sure:0}; drawTyped();
}
/** מוסיף פריט אחד לסבב, לפי רמת הקושי הנוכחית (אורך מילה). הקושי מתאים את עצמו בלי להגיד לתלמידה (שלב 14.8). */
function twAddItem(){
  const T=TW, all=twPool(), band=all.filter(x=>x.w.length>=T.lv&&x.w.length<=T.lv+2), pool=band.length>=3?band:all;
  const x=freshPick(`tw-${T.kind}-${T.lv}`,pool,1,y=>y.w)[0];
  T.items.push({...x, sent:T.kind==="dict"&&!!x.s&&T.items.length%2===1});
}
/** מעדכן את הקושי: שתי הצלחות ברציפות מעלות, ושתי טעויות מורידות. */
function twAdapt(ok){
  const T=TW; T.run = ok ? (T.run>0?T.run+1:1) : (T.run<0?T.run-1:-1);
  if(T.run>=2){ T.lv=Math.min(9,T.lv+1); T.run=0; } else if(T.run<=-2){ T.lv=Math.max(2,T.lv-1); T.run=0; }
}
/** הטקסט שצריך להקליד בפריט. */
const twAnswer = x => x.sent ? x.s : x.w;
/** מצייר את הפריט הנוכחי או את הסיכום. */
function drawTyped(){
  const T=TW, dict=T.kind==="dict", title=dict?"הכתבה":"איך אומרים?";
  if(T.i>=TW_ROUND){ gameEnd("otiya",`startTyped('${T.kind}')`,T.good,TW_ROUND,`<div class="row"><button class="btn ghost" data-act="showWriteSpeak()">✍️ לכתיבה ודיבור</button></div>`); return; }
  while(T.items.length<=T.i) twAddItem();
  const x=T.items[T.i]; T.tries=0; T.sure=0;
  const top=dict
    ? `<div style="font-size:3em">👂</div><p>שומעים ${x.sent?"משפט":"מילה"} וכותבים אותה כמו ששומעים.</p>
       <div class="row"><button class="btn alt" data-act="${act(()=>speak(twAnswer(x),0.85))}">🔊 עוד פעם</button><button class="btn ghost" data-act="${act(()=>speak(twAnswer(x),0.5))}">🐢 לאט</button></div>`
    : `<div class="pic" style="font-size:3.5em">${x.e||"🔤"}</div><div class="bigword">${x.he}</div><p>איך אומרים את זה באנגלית?</p>`;
  $app.innerHTML=gameTop("otiya",title,T.i,TW_ROUND)+`<div class="card" style="text-align:center">
    ${sisSay("otiya",dict?"כתיבה היא אימון לעין: כל אות במקום שלה. אפשר לבקש רמז, ויש שני ניסיונות 🙂":"אפשר לכתוב באותיות קטנות. אם נתקעת, יש רמז 💡")}
    ${top}
    <div id="twhint" class="en" dir="ltr" style="font-size:1.4em;letter-spacing:.08em;min-height:1.6em"></div>
    <div class="row"><input id="twin" class="en" lang="en" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="התשובה שלי" style="font-size:1.5em;padding:10px;width:90%;max-width:420px;text-align:center;border:2px solid #7a5ca8;border-radius:12px"></div>
    <div class="row" role="group" aria-label="כמה את בטוחה?"><span class="hint">כמה את בטוחה?</span>${[["לא בטוחה",1],["קצת",2],["בטוחה",3]].map(([t,k])=>`<button class="small tws" data-act="${act((v,el)=>{ TW.sure=v; document.querySelectorAll(".tws").forEach(b=>b.classList.remove("on")); el.classList.add("on"); },k)}">${t}</button>`).join("")}</div>
    <div class="row"><button class="btn" id="twgo" data-act="${act(()=>twCheck())}">לבדוק ✓</button><button class="btn ghost" id="twhb" data-act="${act(()=>twHint(1))}">💡 רמז</button></div>
    <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  const inp=document.getElementById("twin"); inp.addEventListener("keydown",e=>{ if(e.key==="Enter"){ e.preventDefault(); twCheck(); } });
  inp.focus(); if(dict) setTimeout(()=>speak(twAnswer(x),x.sent?0.8:0.7),250);
}
/** מציג רמז: אות ראשונה (ובשני: גם אחרונה). */
function twHint(lv){ const x=TW.items[TW.i], h=document.getElementById("twhint"); if(!h) return; h.textContent=twMask(twAnswer(x),lv); h.setAttribute("aria-label","רמז: "+twMask(twAnswer(x),lv)); }
/** בודק את מה שהוקלד, מעדכן חזרה מרווחת, ועובר הלאה. */
function twCheck(){
  const x=TW.items[TW.i], inp=document.getElementById("twin"); if(!inp||inp.disabled) return;
  const typed=twNorm(inp.value), ans=twAnswer(x); if(!typed){ setMsg("כותבים משהו ואז בודקים 🙂","soft"); return; }
  const finish=()=>{ inp.disabled=true; document.getElementById("twgo").style.display="none"; document.getElementById("twhb").style.display="none";
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{TW.i++;drawTyped()})}">הבא ←</button>`; };
  if(typed===twNorm(ans)){
    inp.style.borderColor="#1b7a3a"; const first=TW.tries===0; if(first){ TW.good++; earn(1); } srsRecord(x.w,first); twAdapt(first); speak(ans,0.8);
    const note=(TW.sure===1&&first)?"<br>ידעת יותר ממה שחשבת 🌟":(TW.sure===3&&!first)?"<br>היית בטוחה וזה היה קשה: אפשר לכתוב טיפ במחברת טעויות 📓":"";
    setMsg(`${praise()}<br><span style="font-weight:normal"><bdi class="en">${x.w}</bdi> = ${x.he}${note}</span>`,"good"); finish(); return; }
  TW.tries++; bad();
  if(TW.tries<2){ inp.style.borderColor="#b00020"; inp.select(); twHint(1);
    setMsg("לא בדיוק. אפשר לנסות שוב. עזרתי לך עם האות הראשונה ✍️","soft"); return; }
  srsRecord(x.w,false); twAdapt(false); twHint(2);
  setMsg(`התשובה: <bdi class="en"><b>${ans}</b></bdi><br><span style="font-weight:normal">${x.he}. המילה תחזור אלייך ב"חזרה להיום".</span>`,"soft"); speak(ans,0.8); finish();
}
;
/* ---- js/18ab-writing-speaking.js ---- */
/* 18ab-writing-speaking.js: מסך "כתיבה ודיבור" (שלב 11 בתוכנית עבודה 2) וכתיבה מודרכת (11.3 ו-11.5).
   המסך מחבר: הכתבה ו"איך אומרים?" (18aa), כתיבה מודרכת ולבגרות (כאן), דיבור (18ac).
   כתיבה מודרכת: נותנים מצב, היא כותבת בתיבה, מסמנת רשימת בדיקה, ורואה תשובה לדוגמה. אין ציון אוטומטי ואין בדיקה של האתר: זה אימון.
   הטיוטה והסימונים נשמרים רק במכשיר: save.write[מזהה] = {t: טקסט, c: [סימונים], done}.
   הנתונים: js/data/writing-speaking.js (WRITE_GUIDE, WRITE_TASKS, SPEAK_TASKS). */
/** מסך הפינה: חמישה אריחים. */
function showWriteSpeak(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  const w=save.write||{}, done=Object.values(w).filter(x=>x.done).length, sp=Object.keys(save.speak||{}).length;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">כתיבה ודיבור</span><span></span></div>
    <div class="card">${owlSay("כאן כותבים ומדברים בקצב שלך. אין ציון ואין טעות, יש ניסיונות. האתר לא בודק כתיבה: הוא נותן רשימת בדיקה ותשובה לדוגמה 🌟")}
    <div class="tiles" style="margin-top:14px">
      <button class="tile" style="background:#fff4e2" data-act="startTyped('dict')"><span class="e">👂</span><b>הכתבה</b><span class="hint">שומעים וכותבים, מילים ומשפטים</span></button>
      <button class="tile" style="background:#fff4e2" data-act="startTyped('say')"><span class="e">🗣️</span><b>איך אומרים?</b><span class="hint">רואים עברית וכותבים באנגלית</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showWriting('basic')"><span class="e">✍️</span><b>כתיבה קצרה</b><span class="hint">טופס, הודעה, מייל${done?` · ${done} נכתבו`:""}</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showWriting('bagrut')"><span class="e">🎓</span><b>כתיבה לבגרות</b><span class="hint">מכתב, מאמר דעה, סיכום</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showSpeaking()"><span class="e">🎤</span><b>דיבור</b><span class="hint">קוראים, עונים ומקליטים${sp?` · ${sp} נוסו`:""}</span></button>
    </div></div>`;
  window.scrollTo(0,0);
}
/** רשימת משימות כתיבה לפי רמה: "basic" או "bagrut". */
function showWriting(lv){
  if(window.speechSynthesis) speechSynthesis.cancel(); lv=lv==="bagrut"?"bagrut":"basic"; const w=save.write||{};
  const L=WRITE_TASKS.filter(t=>t.lv===lv);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWriteSpeak()">→ כתיבה ודיבור</button><span class="hint">${lv==="bagrut"?"כתיבה לבגרות":"כתיבה קצרה"}</span><span></span></div>
    <div class="card">${owlSay(lv==="bagrut"?"בבגרות כותבים מכתב, מאמר דעה וסיכום. לכל סוג יש מבנה, משפטי פתיחה ומילות קישור, וכל דוגמה כאן נכתבה במיוחד בשבילך 🌟":"כתיבה קצרה ליומיום: למלא טופס, לענות להודעה ולכתוב מייל. כל משימה עם רשימת בדיקה ותשובה לדוגמה 🌟")}
    <div class="tiles" style="margin-top:14px">${L.map(t=>`<button class="tile" style="background:#fff4e2" data-act="writeTask('${t.id}')"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${(w[t.id]&&w[t.id].done)?"✓ סיימתי":(w[t.id]&&w[t.id].t)?"יש טיוטה":"עוד לא התחלתי"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כרטיס "איך כותבים": מבנה, משפטי פתיחה ומילות קישור. */
function writeGuideHTML(g){
  return `<div class="card" style="text-align:right;background:#f4f0fa"><b>איך בונים: ${g.he}</b>
    <ol style="margin:6px 0">${g.structure.map(s=>`<li>${s}</li>`).join("")}</ol>
    <div><b>משפטי פתיחה:</b> ${g.openers.map(o=>`<button class="tiny" data-act="${act((p0)=>speak(p0,0.8),o)}">🔊</button> <bdi class="en">${o}</bdi>`).join(" &nbsp; ")}</div>
    <div style="margin-top:6px"><b>מילות קישור:</b> ${g.connectors.map(c=>`<bdi class="en">${c}</bdi>`).join(" · ")}</div></div>`;
}
/** דף משימה: מצב, הסבר, תיבת כתיבה, רשימת בדיקה, תשובה לדוגמה. */
function writeTask(id){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=WRITE_TASKS.find(x=>x.id===id); if(!t){ showWriteSpeak(); return; }
  save.write=save.write||{}; const d=save.write[id]=save.write[id]||{t:"",c:[]}; BACK=`writeTask('${id}')`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWriting('${t.lv}')">→ לכל המשימות</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card"><h3>המצב</h3><div class="en" dir="ltr" style="text-align:left;white-space:pre-wrap;font-size:1.15em;line-height:1.7">${t.situation}</div>
      <div class="row"><button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),t.situation.replace(/\n/g,". "))}">🔊 להקשיב</button></div>
      <h3>המשימה</h3><p>${t.ask}</p>${writeGuideHTML(WRITE_GUIDE[t.guide])}
      <h3>הכתיבה שלי</h3>
      <textarea id="wtxt" class="en" lang="en" dir="ltr" rows="9" spellcheck="true" aria-label="הכתיבה שלי" data-input="${act((el)=>{ d.t=el.value; persist(); })}" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${d.t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      <p class="hint">מה שכתבת נשמר רק במכשיר הזה.</p>
      <h3>רשימת בדיקה</h3>${t.check.map((c,i)=>`<label style="display:block;margin:6px 0;font-size:1.05em"><input type="checkbox" ${d.c[i]?"checked":""} data-change="${act((k,el)=>{ d.c[k]=el.checked; persist(); },i)}"> ${c}</label>`).join("")}
      <div class="row"><button class="btn" data-act="${act(()=>writeShowSample(t))}">👀 לראות תשובה לדוגמה</button><button class="btn alt" data-act="${act(()=>{ d.done=true; persist(); earn(2); showWriting(t.lv); })}">✔ סיימתי</button></div>
      <div id="wsample"></div></div>`;
  window.scrollTo(0,0);
}
/** מציג את התשובה לדוגמה, עם הסבר שזו רק אפשרות אחת. */
function writeShowSample(t){
  document.getElementById("wsample").innerHTML=`<div class="card" style="background:#e9f7ec;text-align:left"><p style="text-align:right"><b>תשובה לדוגמה.</b> זו אפשרות אחת מתוך הרבה. אפשר להשוות לרשימת הבדיקה, ולא צריך לכתוב אותו דבר 🙂</p>
    <div class="en" dir="ltr" style="white-space:pre-wrap;font-size:1.15em;line-height:1.7">${t.sample}</div>
    <div class="row"><button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),t.sample.replace(/\n+/g,". "))}">🔊 להקשיב לדוגמה</button></div></div>`;
}
;
/* ---- js/18ac-speaking.js ---- */
/* 18ac-speaking.js: שלב 11.4 בתוכנית עבודה 2. דיבור: קוראים בקול משפטים קצרים, או עונים בקול על שאלה קצרה.
   מקליטים (recBtn) והאתר משמיע קודם את הדוגמה ואז את ההקלטה. אין ציון ואין זיהוי: טון של 'ניסיון'. save.speak[מזהה] = true כשסימנה "ניסיתי".
   הנתונים: SPEAK_TASKS ב-js/data/writing-speaking.js. נכנסים מ-showWriteSpeak (18ab). */
/** רשימת משימות הדיבור. */
function showSpeaking(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const s=save.speak||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWriteSpeak()">→ כתיבה ודיבור</button><span class="hint">דיבור</span><span></span></div>
    <div class="card">${owlSay("קוראים בקול או עונים על שאלה. מקליטים את עצמך ושומעים את ההקלטה אחרי הדוגמה. אף אחד לא נותן ציון: זה רק ניסיון 🎤")}
    <div class="tiles" style="margin-top:14px">${SPEAK_TASKS.map((t,i)=>`<button class="tile" style="background:#e9f7ec" data-act="speakTask(${i})"><span class="e">${t.e}</span><b>${t.he}</b><span class="hint">${s[t.id]?"✓ ניסיתי":"עוד לא ניסיתי"}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** דף משימת דיבור i: טקסט או שאלה, הקלטה והשוואה לדוגמה. */
function speakTask(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=SPEAK_TASKS[i]; if(!t){ showSpeaking(); return; } const rd=t.kind==="read", model=rd?t.text:t.model;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showSpeaking()">→ לכל המשימות</button><span class="hint">${t.e} ${t.he}</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay(rd?"קראי בקול, לאט ובנחת. אפשר קודם להקשיב לדוגמה.":"ענו בשניים-שלושה משפטים. אפשר להקשיב לדוגמה ולהגיד אותה במילים שלך.")}
      ${rd?`<div class="en" dir="ltr" style="text-align:left;font-size:1.3em;line-height:1.8">${t.text}</div>`:`<div class="bigword" dir="ltr"><bdi class="en">${t.q}</bdi></div><p class="hint">${t.hint}</p>`}
      <div class="row"><button class="btn alt" data-act="${act((p0)=>speak(p0,0.75),rd?t.text:t.q)}">🔊 ${rd?"להקשיב לדוגמה":"להקשיב לשאלה"}</button>${rd?"":`<button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),model)}">🔊 דוגמה לתשובה</button>`}</div>
      <div class="row">${recBtn(()=>model)}</div><div class="msg" id="msg"></div>
      ${rd?"":`<details style="text-align:left"><summary style="text-align:right">לראות את התשובה לדוגמה</summary><div class="en" dir="ltr" style="font-size:1.15em;line-height:1.7">${model}</div></details>`}
      <div class="row"><button class="btn" data-act="${act(()=>{ save.speak=save.speak||{}; if(!save.speak[t.id]) earn(1); save.speak[t.id]=true; persist(); showSpeaking(); })}">✔ ניסיתי</button></div></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18ad-teacher-tools.js ---- */
/* 18ad-teacher-tools.js: צד המורה (שלב 13 בתוכנית עבודה 2). נכנס למדריך למורה (18t) דרך tgExtra():
   הערות הוראה לכל תחנה (13.1), דפים להדפסה (13.2), העתקת קישור לתחנה (13.4), מערכי שיעור (13.7) ומצב הקרנה (13.8).
   הנתונים: js/data/teacher-notes.js. עיצוב ההקרנה: css/projector.css (מחלקה proj על body, נשמרת ב-save.proj).
   דפי ההדפסה משתמשים ב-css/report.css (noprint). הכול נשאר במכשיר, ושום דבר לא נשלח לשרת. */
/** מילים של תחנה: [מילה, פירוש]. תחנה מתקדמת מ-VOCAB, תחנת קריאה מהשלבים שלה. */
function tgStationWords(c){
  const out=[], seen=new Set(), add=(w,he)=>{ const k=String(w).toLowerCase(); if(!seen.has(k)&&/^[A-Za-z' -]+$/.test(w)){ seen.add(k); out.push([w,he||heOf(w)||""]); } };
  if(c.adv){ ((window.VOCAB||{})[c.id]||[]).forEach(x=>add(x[0],x[1])); }
  else chLevels(c).forEach(([L])=>(L.words||[]).forEach(x=>add(x[0],x[1])));
  return out;
}
/** הערות הוראה של תחנה, כקטע מתקפל. */
function tgNoteHTML(c){
  const n=(window.TEACHER_NOTES||{})[c.id]; if(!n) return "";
  return `<details style="margin:6px 0"><summary><b>${c.e} ${c.t}</b></summary><div style="line-height:1.8;margin:6px 12px">
    <p><b>מה אומרים:</b> ${n.say}</p><p><b>איפה טועים:</b> ${n.slip}</p><p><b>מה קשה לדוברי עברית וערבית:</b> ${n.hard}</p>
    <p><b>שאלות לבדיקה:</b></p><ul>${n.check.map(q=>`<li>${q}</li>`).join("")}</ul>
    <div class="row"><button class="btn ghost" data-act="${act((id)=>showPrintList(id,"list"),c.id)}">🖨️ רשימת מילים</button><button class="btn ghost" data-act="${act((id)=>showPrintList(id,"sheet"),c.id)}">📝 דף עבודה</button><button class="btn ghost" data-act="${act((id)=>copyLink(["showStation",id]),c.id)}">📋 קישור לתחנה</button></div></div></details>`;
}
/** מערכי שיעור מוכנים. */
function tgPlansHTML(){
  return (window.TEACHER_PLANS||[]).map(p=>`<details style="margin:6px 0"><summary><b>${p.e} ${p.t}</b> · כ-${p.min} דקות</summary><ol style="line-height:1.8;margin:6px 12px">${p.steps.map(s=>`<li>${s[0]} <span class="hint">(${s[1]} דקות)</span></li>`).join("")}</ol><p style="margin:0 12px"><b>טיפ:</b> ${p.tip}</p></details>`).join("")
    +`<p class="hint" style="text-align:right">הזמנים הם הערכה. התאימו לתלמיד.</p>`;
}
/** הקטעים שנוספים למדריך למורה. */
function tgExtra(){
  const stations=CHAPTERS.filter(c=>c.id&&!c.future&&!c.flag);
  return tgSec("הערות הוראה לכל תחנה",`<p class="hint" style="text-align:right">מה אומרים, איפה טועים, מה קשה לדוברי עברית וערבית, ושאלות לבדיקה. הנוסח טיוטה: כדאי שתמר או נועה יעברו עליו.</p>${stations.map(tgNoteHTML).join("")}`)
    +tgSec("מערכי שיעור מוכנים",tgPlansHTML())
    +tgSec("דפים להדפסה וקישורים",`<p>רשימת מילים או דף עבודה לכל תחנה (בכרטיס של התחנה למעלה), ורשימות לפי נושא מ"מילים מהחיים":</p>
      <div class="row">${(window.LIFE_RAW||[]).map((t,i)=>`<button class="btn ghost" data-act="${act((k)=>showPrintList("life:"+k,"list"),i)}">${t.e} ${t.he}</button>`).join("")}</div>
      <div class="row"><button class="btn alt" data-act="${act(()=>copyLink(["showTexts"]))}">📋 קישור לטקסטים</button><button class="btn alt" data-act="${act(()=>copyLink(["showWriteSpeak"]))}">📋 קישור לכתיבה ודיבור</button><button class="btn alt" data-act="${act(()=>copyLink(["showGames"]))}">📋 קישור לגן המשחקים</button></div>
      <div class="msg" id="msg"></div>`)
    +tgSec("מצב הקרנה ותוכן של המורה",`<p>מצב הקרנה: גופן גדול, בלי כוכבים ובלי הסחות, לשיעור על מסך.</p>
      <div class="row"><button class="btn alt" data-act="${act(()=>{toggleProj();showTeacherGuide();})}">${save.proj?"לכבות מצב הקרנה":"📽️ להפעיל מצב הקרנה"}</button></div>
      <p>המורה יכולה להוסיף רשימת מילים וטקסט משלה. הם נשמרים רק במכשיר הזה.</p>
      <div class="row"><button class="btn alt" data-act="showTeacherWords()">➕ רשימת מילים שלי</button><button class="btn alt" data-act="showTeacherText()">📄 טקסט משלי</button></div>`);
}
/** מדליק או מכבה מצב הקרנה. */
function toggleProj(){ save.proj=!save.proj; persist(); document.body.classList.toggle("proj",!!save.proj); }
if(save.proj) document.body.classList.add("proj");
/** מעתיק קישור למסך (route = [שם פונקציה, ארגומנטים]). אם אי אפשר להעתיק, מציג את הקישור. */
function copyLink(route){
  const url=location.origin+location.pathname+navURL(route), done=()=>setMsg("הקישור הועתק. אפשר להדביק אותו בהודעה לתלמיד 📋","good");
  const show=()=>setMsg(`אי אפשר להעתיק אוטומטית. הנה הקישור: <br><input readonly value="${url}" style="width:100%" aria-label="קישור">`,"soft");
  try{ navigator.clipboard.writeText(url).then(done,show); }catch(e){ show(); }
}
/** דף להדפסה. id = מזהה תחנה או "life:מספר". mode: list (מילה ופירוש) או sheet (דף עבודה: כותבים פירוש, ובסוף מפתח). */
function showPrintList(id,mode){
  let title,words;
  if(id.startsWith("life:")){ const t=LIFE_TOPICS[+id.slice(5)]; title=`${t.e} ${t.he}`; words=t.words.map(x=>[x.w,x.he]); }
  else { const c=CHAPTERS.find(x=>x.id===id); title=`${c.e} ${c.t}`; words=tgStationWords(c); }
  const sheet=mode==="sheet", back="showTeacherGuide()";
  const rows=words.map((p,i)=>`<tr><td style="width:2.5em">${i+1}</td><td dir="ltr" class="en" style="text-align:left;font-weight:bold">${p[0]}</td><td>${sheet?"&nbsp;":p[1]}</td></tr>`).join("");
  const key=sheet?`<h3 style="page-break-before:always">מפתח תשובות: ${title}</h3><table class="ptab">${words.map((p,i)=>`<tr><td style="width:2.5em">${i+1}</td><td dir="ltr" class="en" style="text-align:left">${p[0]}</td><td>${p[1]}</td></tr>`).join("")}</table>`:"";
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="${back}">→ למדריך</button><span class="hint">${sheet?"דף עבודה":"רשימת מילים"}</span><span></span></div>
    <div class="card report"><h2>${title}: ${sheet?"דף עבודה. כתבי את הפירוש בעברית":"רשימת מילים"}</h2><p class="hint" style="text-align:right">${words.length} מילים · שם: ______________ · תאריך: ____________</p>
      <table class="ptab"><tr><th>#</th><th>English</th><th>${sheet?"הפירוש שלי":"פירוש"}</th></tr>${rows}</table>${key}</div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button><button class="btn ghost" data-act="${back}">חזרה</button></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18ae-teacher-content.js ---- */
/* 18ae-teacher-content.js: תוכן שהמורה מוסיפה בעצמה (שלב 13.5 בתוכנית עבודה 2). נשמר רק במכשיר: save.tWords (טקסט, שורה = מילה - פירוש) ו-save.tText.
   רשימת מילים: חידון פירושים עם startQZ, ולכן התשובות נרשמות בחזרה המרווחת. טקסט משלה: קוראים, מקשיבים ומקליטים (recBtn).
   נכנסים מהמדריך למורה (18ad). הפורמט של הרשימה: "word - עברית" או "word, עברית", שורה לכל מילה. */
/** מנתח טקסט רשימה לשורות {w, he}. מתעלם משורות לא תקינות. */
function twParse(txt){
  return String(txt||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>{ const m=/^([A-Za-z][A-Za-z' -]*?)\s*[-–:,=]\s*(.+)$/.exec(l); return m?{w:m[1].trim(),he:m[2].trim().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}:null; }).filter(Boolean);
}
/** מסך הרשימה של המורה: תיבת עריכה וחידון. */
function showTeacherWords(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const n=twParse(save.tWords).length;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">רשימת מילים שלי</span><span></span></div>
    <div class="card">${owlSay("כתבי מילה בכל שורה, ואחריה פירוש. למשל: <bdi class='en'>apple - תפוח</bdi>. הרשימה נשמרת רק במכשיר הזה.")}
      <textarea class="en" dir="ltr" rows="10" aria-label="רשימת המילים שלי" data-input="${act((el)=>{ save.tWords=el.value; persist(); })}" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${String(save.tWords||"").replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      <p class="hint">צריך לפחות 4 מילים כדי לעשות חידון. כרגע: ${n}.</p>
      <div class="row"><button class="btn" data-act="${act(()=>{ if(twParse(save.tWords).length<4){ setMsg("צריך לפחות 4 מילים תקינות, כל אחת בשורה: מילה - פירוש","soft"); return; } teacherQuiz(); })}">🎯 חידון מהרשימה</button><button class="btn ghost" data-act="${act(()=>{ const ws=twParse(save.tWords); ws.forEach(x=>{ if(typeof addToBank==="function") addToBank(x.w,x.he); }); setMsg(`${ws.length} מילים נוספו לבנק המילים 📚`,"good"); })}">📚 להוסיף לבנק המילים</button></div>
      <div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
/** חידון מהרשימה של המורה: רואים מילה ובוחרים פירוש. */
function teacherQuiz(){
  const all=twParse(save.tWords), pick=freshPick("teach-words",all,Math.min(10,all.length),x=>x.w);
  const items=pick.map(x=>({show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...pickN(all.map(y=>y.he).filter(h=>h!==x.he),2)],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`}));
  startQZ({title:"🎯 הרשימה שלי",sis:"zichrona",again:"teacherQuiz()",back:"showTeacherWords()",items});
}
/** מסך הטקסט של המורה: תיבת עריכה, והקראה והקלטה. */
function showTeacherText(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const t=String(save.tText||"");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">טקסט משלי</span><span></span></div>
    <div class="card">${owlSay("הדביקי או כתבי טקסט קצר באנגלית. אחר כך אפשר להקשיב לו ולהקליט את הקריאה. הטקסט נשמר רק במכשיר הזה.")}
      <textarea class="en" dir="ltr" rows="9" aria-label="הטקסט שלי" data-input="${act((el)=>{ save.tText=el.value; persist(); })}" style="width:100%;font-size:1.2em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${t.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
      <div class="row"><button class="btn alt" data-act="${act(()=>speak(String(save.tText||"").replace(/\n+/g,". ").slice(0,1500),0.8))}">🔊 להקשיב</button>${recBtn(()=>String(save.tText||"").slice(0,400))}</div>
      <p class="hint">ההקלטה מוגבלת לקטע קצר (עד 400 תווים): אפשר להקליט פסקה אחת בכל פעם.</p><div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
;
/* ---- js/18af-supported-reading.js ---- */
/* 18af-supported-reading.js: קריאה עם תמיכה (שלב 14.7 בתוכנית עבודה 2). שלושה אופנים על טקסט קיים מ-TEXTS:
   יחד (האתר קורא לאט, והיא קוראת איתו), הד (האתר קורא משפט ואחריו היא), ותפקידים בדיאלוג (היא קוראת דמות אחת והאתר את האחרות).
   משפט הוא s[0] של שורה בטקסט, בלי הקווים המסמנים ביטויים. SUP = המצב הנוכחי. נכנסים מ"הזיכרון שלי" (18ag). אין ציון. */
let SUP = null;
/** שורות הטקסט כמשפטים נקיים: [{line, who}]. who = שם הדובר בדיאלוג (לפני הנקודתיים), או "". */
function srLines(t){
  return t.s.map(s=>{ const line=s[0].replace(/\s*\/\s*/g," ").replace(/\s+/g," ").trim(), m=/^([A-Z][A-Za-z.\s]{0,14}):\s*(.+)$/.exec(line);
    return {line:m?m[2]:line, who:m?m[1].trim():"", full:line}; });
}
/** מסך בחירת טקסט ואופן. */
function showSupported(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  const ts=(window.TEXTS||[]).filter(t=>t.s&&t.s.length>=3&&t.s.length<=14), talks=ts.filter(t=>t.type==="talk");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">קריאה עם תמיכה</span><span></span></div>
    <div class="card">${owlSay("אפשר לקרוא ביחד עם האתר, אחריו, או כמו בהצגה: את קוראת דמות אחת והאתר את השנייה. אין ציון 🎭")}
      <h3>בדיאלוג: אני קוראת דמות אחת</h3><div class="tiles">${talks.map(t=>`<button class="tile" style="background:#e9f7ec" data-act="srStart('${t.id}','role')"><span class="e">🎭</span><b>${t.t}</b><span class="hint">${t.he}</span></button>`).join("")||"<p>אין דיאלוגים</p>"}</div>
      <h3>בטקסט רגיל: ביחד או בהד</h3><div class="tiles">${ts.filter(t=>t.type!=="talk").slice(0,18).map(t=>`<button class="tile" style="background:#fff4e2" data-act="srStart('${t.id}','echo')"><span class="e">📖</span><b>${t.t}</b><span class="hint">${t.he}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** מתחיל קריאה. mode: role, echo או shared. בתפקידים מבקשים קודם לבחור דמות. */
function srStart(id,mode){
  const t=(window.TEXTS||[]).find(x=>x.id===id); if(!t){ showSupported(); return; }
  SUP={t,mode,i:0,lines:srLines(t),role:""};
  if(mode==="role"){ const who=[...new Set(SUP.lines.map(l=>l.who).filter(Boolean))];
    if(who.length<2){ SUP.mode="echo"; } else { drawSrRole(who); return; } }
  drawSr();
}
/** בחירת דמות. */
function drawSrRole(who){
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showSupported()">→ לבחירה</button><span class="hint">${SUP.t.t}</span><span></span></div>
    <div class="card">${owlSay("איזו דמות את רוצה לקרוא? האתר יקרא את השאר 🎭")}<div class="row">${who.map(w=>`<button class="btn" data-act="${act((x)=>{SUP.role=x;SUP.i=0;drawSr();},w)}">${w}</button>`).join("")}</div></div>`;
}
/** מצייר את הרשימה עם השורה הנוכחית מסומנת, ואת הכפתורים לפי האופן. */
function drawSr(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const S=SUP, L=S.lines;
  if(S.i>=L.length){ earn(2); gameEnd("zrima","showSupported()",0,0,`<p>קראנו ביחד את <b>${S.t.t}</b>. כל הכבוד 🎭</p>`); return; }
  const cur=L[S.i], mine=S.mode==="role" && cur.who===S.role;
  const rows=L.map((l,k)=>`<p style="margin:6px 0;padding:6px 10px;border-radius:10px;${k===S.i?"background:#fff2b8;border:2px solid #b58900":""}${k<S.i?";opacity:.6":""}" dir="ltr" class="en">${S.mode==="role"&&l.who?`<b>${l.who}:</b> `:""}${l.line}</p>`).join("");
  const mode=S.mode==="shared"?"קראו יחד, לאט":S.mode==="echo"?"האתר קורא, ואחריו את":mine?"התור שלי":"האתר קורא";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showSupported()">→ לבחירה</button><span class="hint">${S.t.t} · ${Math.min(S.i+1,L.length)} מתוך ${L.length}</span><span></span></div>
    <div class="card"><div class="hint" style="text-align:center">${mode}</div>${rows}
      <div class="row" id="srctl">${srControls(cur,mine)}</div><div class="msg" id="msg"></div>
      <div class="row"><button class="btn ghost" data-act="${act(()=>{ if(S.mode!=="role"){ S.mode=S.mode==="echo"?"shared":"echo"; } drawSr(); })}">${S.mode==="role"?"":S.mode==="echo"?"🔁 לעבור לקריאה ביחד":"🔁 לעבור להד"}</button></div></div>`;
  if(!mine && S.mode!=="shared" && S.mode!=="echo") setTimeout(()=>srSpeakThenNext(cur),300);
  window.scrollTo(0,0);
}
/** כפתורי השורה הנוכחית. */
function srControls(cur,mine){
  const S=SUP, next=`<button class="btn" data-act="${act(()=>{S.i++;drawSr();})}">הבא ←</button>`;
  if(S.mode==="shared") return `<button class="btn alt" data-act="${act(()=>speak(cur.line,0.6))}">▶ מתחילים יחד</button>${next}`;
  if(S.mode==="echo") return `<button class="btn alt" data-act="${act(()=>speak(cur.line,0.75))}">🔊 האתר קורא</button>${recBtn(()=>cur.line)}${next}`;
  return mine ? `<button class="btn alt" data-act="${act(()=>speak(cur.line,0.75))}">🔊 איך זה נשמע</button>${recBtn(()=>cur.line)}${next}` : `<button class="btn alt" data-act="${act(()=>srSpeakThenNext(cur))}">🔊 שוב</button>`;
}
/** האתר קורא שורה של דמות אחרת, ובסיום עובר לשורה הבאה. */
function srSpeakThenNext(cur){
  const S=SUP; if(!S||S.lines[S.i]!==cur) return;
  speak(cur.line,0.8,()=>{ if(SUP===S && S.lines[S.i]===cur){ S.i++; drawSr(); } });
}
;
/* ---- js/18ag-memory-tools.js ---- */
/* 18ag-memory-tools.js: "הזיכרון שלי" (שלב 14 בתוכנית עבודה 2). מסך אחד שמחבר כלים שעוזרים לזכור:
   זיכרון בדמיון (14.1, MNEMONICS), גן המילים לפי דרגת שליטה (14.3), מחברת טעויות עם טיפ אישי (14.4), הסבירי לינשופי (14.5),
   אתגר שבועי מכל התחנות (14.6), וקריאה עם תמיכה (14.7, בקובץ 18af). דרגות השליטה נשענות על הקופסאות של החזרה המרווחת (save.leit).
   נשמר רק במכשיר: save.mnemUser (טקסט), save.tips (טיפים למילים), save.weekly (אתגר שבועי). אין ציונים, יש ניסיונות. */
/** דרגות שליטה לפי קופסת החזרה (box): שם, אימוג'י וצבע. */
const MASTERY = [{n:"ראיתי",e:"🌱"},{n:"מזהה",e:"🌿"},{n:"קוראת",e:"🌷"},{n:"כותבת",e:"🌻"},{n:"משתמשת",e:"🌳"}];
/** מזהה דרגה (0 עד 4) של מילה מתוך הקופסה: 1 ו-0 = ראיתי, 5 = משתמשת. */
const masteryOf = box => Math.max(0,Math.min(4,box-1));
/** מסך הכניסה. */
function showMemory(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">הזיכרון שלי</span><span></span></div>
    <div class="card">${owlSay("כלים שעוזרים לזכור: דימויים, גן שגדל, מחברת טעויות, הסבר בקול, אתגר שבועי וקריאה עם תמיכה 🧠")}
    <div class="tiles" style="margin-top:14px">
      <button class="tile" style="background:#fff4e2" data-act="showMnemonics()"><span class="e">🖼️</span><b>זיכרון בדמיון</b><span class="hint">מילה בעברית שנשמעת כמו המילה, ותמונה</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showWordGarden()"><span class="e">🌳</span><b>גן המילים</b><span class="hint">מילה שנלמדת היטב פורחת</span></button>
      <button class="tile" style="background:#e6f3ff" data-act="showMistakes()"><span class="e">📓</span><b>מחברת טעויות</b><span class="hint">מה מתבלבל, ומה עוזר לי</span></button>
      <button class="tile" style="background:#f4f0fa" data-act="showExplainOwl()"><span class="e">🗣️</span><b>הסבירי לינשופי</b><span class="hint">להסביר חוק במילים שלי</span></button>
      <button class="tile" style="background:#ffe9f1" data-act="startWeekly()"><span class="e">🎲</span><b>אתגר השבוע</b><span class="hint">מילים מכל התחנות, בלי הגבלה</span></button>
      <button class="tile" style="background:#e9f7ec" data-act="showSupported()"><span class="e">🎭</span><b>קריאה עם תמיכה</b><span class="hint">ביחד, אחריו, או דמות בדיאלוג</span></button>
    </div></div>`;
  window.scrollTo(0,0);
}
/** זיכרון בדמיון: כרטיסים של הרשימה, הדימויים שלי, וחידון. */
function showMnemonics(){
  if(window.speechSynthesis) speechSynthesis.cancel(); const mine=twParse(save.mnemUser);
  const card=x=>`<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><div class="row" style="justify-content:flex-start;gap:10px;align-items:center"><span style="font-size:1.8em">${x.e}</span><button class="btn alt" data-act="${act((p0)=>speak(p0,0.8),x.w)}">🔊 <bdi class="en">${x.w}</bdi></button><b>${x.he}</b></div>
    <div style="margin-top:6px">נשמע כמו: <b>${x.kw}</b><br>${x.img}</div></div>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">זיכרון בדמיון</span><span></span></div>
    <div class="card">${owlSay("מילה בעברית שנשמעת כמו המילה באנגלית, ותמונה אחת שמחברת ביניהן. הצליל דומה, ולא תמיד המשמעות. הדימויים הם הצעות: אפשר לכתוב משלך 🌟")}
    <div class="row"><button class="btn" data-act="mnemQuiz()">🎯 חידון: איזו מילה מתאימה לתמונה?</button></div>
    <h3>הדימויים שלי</h3><p class="hint">שורה לכל מילה: <bdi class="en">word - הדימוי שלי</bdi>. נשמר רק במכשיר.</p>
    <textarea class="en" dir="ltr" rows="4" aria-label="הדימויים שלי" data-input="${act((el)=>{ save.mnemUser=el.value; persist(); })}" style="width:100%;font-size:1.1em;padding:10px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${String(save.mnemUser||"").replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
    ${mine.length?`<p class="hint">${mine.length} דימויים אישיים שמורים.</p>`:""}
    <h3>הצעות</h3>${MNEMONICS.map(card).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון: רואים את הדימוי (בלי המילה) ובוחרים את המילה באנגלית. */
function mnemQuiz(){
  const pick=freshPick("mnem",MNEMONICS,Math.min(8,MNEMONICS.length),x=>x.w);
  const items=pick.map(x=>({show:`<div style="font-size:3em">${x.e}</div><p>${x.img}</p><p>איזו מילה באנגלית מתאימה לדימוי?</p>`,opts:[x.w,...pickN(MNEMONICS.map(y=>y.w).filter(w=>w!==x.w),2)],ans:0,say:x.w,w:x.w,en:true,x:`<bdi class="en">${x.w}</bdi> = ${x.he}. נשמע כמו "${x.kw}"`}));
  startQZ({title:"🖼️ זיכרון בדמיון",sis:"zichrona",again:"mnemQuiz()",back:"showMnemonics()",items});
}
/** גן המילים: כל מילה שנפגשה, לפי דרגת שליטה. */
function showWordGarden(){
  const L=leit(), ws=Object.keys(L).filter(w=>!/:/.test(w)), by=MASTERY.map(()=>[]);
  ws.forEach(w=>by[masteryOf(L[w].box)].push(w));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">גן המילים</span><span></span></div>
    <div class="card">${owlSay(ws.length?`בגן יש ${ws.length} מילים. מילה שחוזרים אליה ועונים נכון עליה גדלה ופורחת 🌳`:"הגן עוד ריק. כל מילה שמתרגלים נשתלת כאן 🌱")}
    ${MASTERY.map((m,i)=>`<details style="margin:6px 0"><summary style="font-size:1.15em"><b>${m.e} ${m.n}</b> · ${by[i].length}</summary><p style="line-height:2;margin:6px 12px">${by[i].slice(0,60).map(w=>`<bdi class="en">${w}</bdi>${heOf(w)?` = ${heOf(w)}`:""}`).join(" · ")||"עוד אין מילים"}</p></details>`).join("")}
    <p class="hint">${MASTERY.map(m=>m.e+" "+m.n).join(" › ")}</p>
    <div class="row"><button class="btn" data-act="${act(()=>startTodayReview())}">🔁 לחזרה של היום</button></div></div>`;
  window.scrollTo(0,0);
}
/** מחברת טעויות: מילים חלשות עם טיפ אישי, ובלבולים. */
function showMistakes(){
  const L=leit(), weak=Object.keys(L).filter(w=>!/:/.test(w)&&L[w].box<=1).sort((a,b)=>(L[b].n||0)-(L[a].n||0)).slice(0,15), tips=(save.tips=save.tips||{});
  const conf=Object.values(save.conf||{}).filter(c=>c.n>=2).slice(0,8);
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">מחברת טעויות</span><span></span></div>
    <div class="card">${owlSay("כאן המילים שעוד מתבלבלות. אפשר לכתוב לכל מילה מה עוזר לי לזכור אותה. הטיפים נשמרים רק במכשיר 📓")}
    ${weak.length?weak.map(w=>`<div class="card" style="text-align:right;margin:8px 0;padding:10px 14px"><b><bdi class="en">${w}</bdi></b>${heOf(w)?` = ${heOf(w)}`:""} <button class="tiny" data-act="${act((p0)=>speak(p0,0.8),w)}">🔊</button>
      <input class="en" dir="rtl" lang="he" aria-label="מה עוזר לי לזכור את ${w}" value="${(tips[w]||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")}" placeholder="מה עוזר לי לזכור?" data-input="${act((k,el)=>{ tips[k]=el.value; persist(); },w)}" style="width:100%;font-size:1.05em;padding:8px;margin-top:6px;border:2px solid #7a5ca8;border-radius:10px;box-sizing:border-box"></div>`).join(""):"<p>אין כרגע מילים חלשות. כל הכבוד!</p>"}
    ${conf.length?`<h3>מילים שמתבלבלות ביניהן</h3><p>${conf.map(c=>`<bdi class="en">${c.a}</bdi> ו-<bdi class="en">${c.b}</bdi> (${c.n} פעמים)`).join("<br>")}</p><div class="row"><button class="btn alt" data-act="${act(()=>startConfusionPractice())}">🎯 תרגול ממוקד</button></div>`:""}</div>`;
  window.scrollTo(0,0);
}
/** הסבירי לינשופי: בוחרת חוק, מסבירה בקול, ובודקת עם רשימה. בלי ציון. */
function showExplainOwl(id){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const rules=LEVELS.filter(L=>L.ready&&(window.RULE_SHORT||{})[L.id]), L=(id&&rules.find(x=>x.id===id))||rnd(rules);
  if(!L){ showMemory(); return; }
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showMemory()">→ הזיכרון שלי</button><span class="hint">הסבירי לינשופי</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay(`ינשופי לא מכיר את החוק של <b>${L.title}</b>. תסבירי לו במילים שלך, בקול 🦉`)}
      <div class="row">${recBtn(()=>String(window.RULE_SHORT[L.id]).replace(/\*/g,""))}<button class="btn alt" data-act="${act(()=>{ document.getElementById("exr").hidden=false; })}">👀 לראות את החוק</button><button class="btn ghost" data-act="${act(()=>showExplainOwl())}">🔁 חוק אחר</button></div>
      <div class="msg" id="msg"></div><div id="exr" hidden class="card" style="background:#f4f0fa">${ruleShort(L)}</div>
      <h3 style="text-align:right">רשימת בדיקה</h3><div style="text-align:right;line-height:2"><label><input type="checkbox"> אמרתי את החוק במשפט אחד</label><br><label><input type="checkbox"> אמרתי דוגמה</label><br><label><input type="checkbox"> אמרתי מתי זה לא עובד</label></div>
      <p class="hint">אין ציון. אם משהו חסר, אפשר להקליט שוב.</p></div>`;
  window.scrollTo(0,0);
}
/** אתגר השבוע: 12 מילים מכל מה שנפגשה (קופסאות החזרה ו"מילים מהחיים"), בלי הגבלת תחנה. */
function startWeekly(){
  const L=leit(), wk=Math.floor(dayNum()/7), pool=[...new Set([...Object.keys(L).filter(w=>!/:/.test(w)&&heOf(w)),...LIFE_TOPICS.flatMap(t=>t.words.map(x=>x.w))])];
  const all=pool.map(w=>({w,he:heOf(w)||(LIFE_TOPICS.flatMap(t=>t.words).find(x=>x.w===w)||{}).he})).filter(x=>x.he);
  if(all.length<6){ $app.innerHTML=`<div class="card">${owlSay("עוד אין מספיק מילים לאתגר. מתרגלים עוד קצת ואז חוזרים 🌱")}<div class="row"><button class="btn" data-act="showMemory()">→ חזרה</button></div></div>`; return; }
  const pick=freshPick("weekly",all,Math.min(12,all.length),x=>x.w);
  const items=pick.map(x=>({show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...pickN(all.map(y=>y.he).filter(h=>h!==x.he),2)],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`}));
  startQZ({title:"🎲 אתגר השבוע",sis:"zichrona",again:"startWeekly()",back:"showMemory()",items,intro:"מילים מכל התחנות, בלי הגבלה. אפשר להקשיב לכל מילה. טעות היא חלק מהלימוד 🙂",
    onEnd:()=>{ save.weekly=save.weekly||{}; if(!save.weekly[wk]){ earn(5); } save.weekly[wk]=Math.max(save.weekly[wk]||0,QZ.good); persist(); }});
}
;
/* ---- js/18ah-levels.js ---- */
/* 18ah-levels.js: "מילים לפי רמה" (שלב 21 בתוכנית עבודה 2). חמש רמות (LEVEL_BANDS ב-js/data/station-levels.js): לכל רמה רשימת המילים של כל התחנות שלה,
   ומילים מהחיים לרמת היסודות. מציג רשימה עם פירוש והקלטה, וחידון. levelTag(id) נותן תג רמה לתחנה (בדף התחנה ובמדריך למורה).
   מילים ידועות = קופסה 3 ומעלה בחזרה המרווחת (leit). הרמה הערכה: מסומן במסך. נכנסים מגן המשחקים. */
/** הרמה (אובייקט מ-LEVEL_BANDS) של תחנה לפי המזהה, או null. */
function bandOfStation(id){ return (window.LEVEL_BANDS||[]).find(b=>b.st.includes(id))||null; }
/** תג רמה קצר לתחנה, למשל "רמה משוערת: B2". ריק אם אין. */
function levelTag(id){ const b=bandOfStation(id); return b?`רמה משוערת: <bdi class="en">${b.cefr}</bdi>`:""; }
/** מילים של תחנה: [{w,he,s}]. תחנה מתקדמת מ-VOCAB (עם משפט), תחנת קריאה מהשלבים שלה. */
function stationWordObjs(c){
  if(c.adv) return ((window.VOCAB||{})[c.id]||[]).map(v=>({w:v[0],he:v[1],s:v[2]||""}));
  return chLevels(c).flatMap(([L])=>(L.words||[]).map(x=>({w:x[0],he:x[1]||"",s:""})));
}
let BAND_MEMO=null;
/** כל המילים של כל הרמות, פעם אחת. מילה שמופיעה בכמה רמות נשארת ברמה הנמוכה ביותר (כך מילה היא ברמה אחת בלבד). */
function buildBands(){
  const seen=new Set();
  return LEVEL_BANDS.map(b=>{ const out=[], add=(x,st)=>{ const k=x.w.toLowerCase(); if(!x.he||seen.has(k)||!/^[A-Za-z' -]+$/.test(x.w)) return; seen.add(k); out.push({...x,st}); };
    b.st.forEach(id=>{ const c=CHAPTERS.find(x=>x.id===id); if(c) stationWordObjs(c).forEach(x=>add(x,c.t)); });
    if(b.life) LIFE_TOPICS.forEach(t=>t.words.forEach(x=>add({w:x.w,he:x.he,s:x.s},"מילים מהחיים: "+t.he)));
    return out; });
}
/** המילים של רמה i, עם שם התחנה. */
function bandWords(i){ BAND_MEMO=BAND_MEMO||buildBands(); return BAND_MEMO[i]||[]; }
/** מסך הרמות. */
function showLevels(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const L=leit();
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מילים לפי רמה</span><span></span></div>
    <div class="card">${owlSay("כאן רואים את המילים לפי רמה, מהיסודות ועד פסיכומטרי. הרמה היא הערכה לפי התחנה, ולא מבחן 🌟")}
    <div class="row"><button class="btn alt" data-act="startVocabTest()">🧭 מבחן אוצר מילים קצר</button></div>${save.vtest&&typeof vtSummaryHTML==="function"?vtSummaryHTML(save.vtest):""}
    <div class="tiles" style="margin-top:14px">${LEVEL_BANDS.map((b,i)=>{ const ws=bandWords(i), known=ws.filter(x=>(L[x.w]||{}).box>=3).length;
      return `<button class="tile" style="background:#f4f0fa" data-act="showLevel(${i})"><span class="e">${b.e}</span><b><bdi class="en">${b.cefr}</bdi> · ${b.he}</b><span class="hint">${ws.length} מילים · ${known} כבר חזקות</span></button>`; }).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** דף רמה: הסבר, חידון, ורשימת המילים לפי תחנה (מקופלת). */
function showLevel(i,open){
  if(window.speechSynthesis) speechSynthesis.cancel(); const b=LEVEL_BANDS[i]; if(!b){ showLevels(); return; } BACK=`showLevel(${i})`;
  const ws=bandWords(i), by={}; open=(open===undefined||open===null)?-1:open; ws.forEach(x=>(by[x.st]=by[x.st]||[]).push(x));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLevels()">→ לכל הרמות</button><span class="hint">${b.e} <bdi class="en">${b.cefr}</bdi> · ${b.he}</span><span></span></div>
    <div class="card">${owlSay(`${b.what}<br><span class="hint">${ws.length} מילים. הרמה הערכה: אין כאן תג רשמי על כל מילה.</span>`)}
      <div class="row"><button class="btn" data-act="levelQuiz(${i})">🎯 חידון על הרמה</button><button class="btn ghost" data-act="${act((k)=>copyLink(["showLevel",k]),i)}">📋 קישור</button></div><div class="msg" id="msg"></div>
      ${Object.keys(by).map((st,k)=>k===open?`<div style="margin:6px 0"><p><b>${st}</b> · ${by[st].length} <button class="tiny" style="min-width:44px" data-act="${act((i0)=>showLevel(i0,-1),i)}">סגירה</button></p><div style="margin:6px 12px;line-height:2.1">${by[st].map(x=>`<button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8),x.w)}">🔊</button> <bdi class="en"><b>${x.w}</b></bdi> = ${x.he}`).join("<br>")}</div></div>`:`<p style="margin:8px 0"><button class="btn ghost" data-act="${act((i0,k0)=>showLevel(i0,k0),i,k)}"><b>${st}</b> · ${by[st].length} מילים</button></p>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון על רמה i: רואים מילה ובוחרים פירוש (10 שאלות, בלי חזרה עד שנגמרת הרשימה). */
function levelQuiz(i){
  const b=LEVEL_BANDS[i], ws=bandWords(i), pick=freshPick("lvl-"+b.id,ws,Math.min(10,ws.length),x=>x.w);
  const items=pick.map(x=>({show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...pickN(ws.map(y=>y.he).filter(h=>h!==x.he),2)],ans:0,say:x.w,w:x.w,x:`<bdi class="en">${x.w}</bdi> = ${x.he}`}));
  startQZ({title:`${b.e} ${b.cefr} · ${b.he}`,sis:"zichrona",again:`levelQuiz(${i})`,back:`showLevel(${i})`,items,intro:"מילים מהרמה הזאת בלבד. טעות היא חלק מהלימוד 🙂"});
}
;
/* ---- js/data/opposites.js ---- */
/* opposites.js: שלב 23.3. זוגות הפכים ונרדפות, נכתבו ביד.
   OPP_RAW: שורה = מילה|ההפך שלה|פירוש המילה|פירוש ההפך. רמות A1 עד B1 בערך (נבדק מול Oxford בכלי בדיקה בלבד).
   SYN_RAW: שורה = מילה פשוטה|מילה קרובה בפירוש (רמה B2 או C1)|פירוש משותף. נבדק מול Oxford בכלי בדיקה בלבד.
   נקרא ב-js/18aj-opposites.js. */
window.OPP_RAW = `
hot|cold|חם|קר
big|small|גדול|קטן
tall|short|גבוה|נמוך (בגובה)
fast|slow|מהיר|איטי
young|old|צעיר|זקן, ישן
happy|sad|שמח|עצוב
good|bad|טוב|רע
easy|difficult|קל|קשה
bright|dark|בהיר, מואר|חשוך
heavy|light|כבד|קל (במשקל)
open|closed|פתוח|סגור
full|empty|מלא|ריק
clean|dirty|נקי|מלוכלך
rich|poor|עשיר|עני
strong|weak|חזק|חלש
thick|thin|עבה|דק
wide|narrow|רחב|צר
deep|shallow|עמוק|רדוד
high|low|גבוה|נמוך
near|far|קרוב|רחוק
early|late|מוקדם|מאוחר
wet|dry|רטוב|יבש
soft|hard|רך|קשה (למגע)
loud|quiet|רועש|שקט
sweet|sour|מתוק|חמוץ
safe|dangerous|בטוח|מסוכן
correct|wrong|נכון|שגוי
true|false|אמת|שקר
same|different|אותו דבר|שונה
cheap|expensive|זול|יקר
polite|rude|מנומס|גס רוח
brave|afraid|אמיץ|מפחד
kind|cruel|אדיב, טוב לב|אכזרי
smart|foolish|חכם|טיפש
busy|free|עסוק|פנוי
awake|asleep|ער|ישן
alive|dead|חי|מת
always|never|תמיד|אף פעם
often|seldom|לעיתים קרובות|לעיתים רחוקות
up|down|למעלה|למטה
in|out|בפנים|בחוץ
on|off|דלוק|כבוי
inside|outside|בתוך|מחוץ
front|back|קדמי, חזית|אחורי, גב
left|right|שמאל|ימין
top|bottom|ראש, פסגה|תחתית
first|last|ראשון|אחרון
begin|end|להתחיל|לסיים
come|go|לבוא|ללכת
buy|sell|לקנות|למכור
give|take|לתת|לקחת
win|lose|לנצח|להפסיד
love|hate|לאהוב|לשנוא
laugh|cry|לצחוק|לבכות
remember|forget|לזכור|לשכוח
arrive|leave|להגיע|לעזוב
enter|exit|להיכנס|לצאת
push|pull|לדחוף|למשוך
ask|answer|לשאול|לענות
teach|learn|ללמד|ללמוד
accept|refuse|לקבל|לסרב
agree|disagree|להסכים|לא להסכים
increase|decrease|לעלות, להגדיל|לרדת, להקטין
rise|fall|לעלות, לקום|ליפול, לרדת
build|destroy|לבנות|להרוס
save|waste|לחסוך, להציל|לבזבז
borrow|lend|ללוות|להשאיל
wake|sleep|להתעורר|לישון
day|night|יום|לילה
morning|evening|בוקר|ערב
summer|winter|קיץ|חורף
north|south|צפון|דרום
east|west|מזרח|מערב
friend|enemy|חבר|אויב
add|remove|להוסיף|להסיר
lift|drop|להרים|להפיל
succeed|fail|להצליח|להיכשל
maximum|minimum|מרבי, מקסימום|מזערי, מינימום
`;
window.SYN_RAW = `
buy|purchase|לקנות
help|assist|לעזור
need|require|להצטרך, לדרוש
try|attempt|לנסות
get|obtain|להשיג
show|demonstrate|להראות, להדגים
end|conclude|לסיים, להסיק
huge|enormous|ענק
angry|furious|כועס, זועם
scared|frightened|מפוחד
tired|exhausted|עייף, מותש
clever|intelligent|חכם
fast|rapid|מהיר
happy|delighted|שמח, מרוצה מאוד
important|significant|חשוב, משמעותי
hard|difficult|קשה
strange|unusual|מוזר, יוצא דופן
rich|wealthy|עשיר
choose|select|לבחור
build|construct|לבנות
fix|repair|לתקן
ask|inquire|לשאול, לברר
answer|reply|לענות
keep|retain|לשמור, להחזיק
stop|cease|להפסיק
begin|commence|להתחיל
enough|sufficient|מספיק
main|primary|עיקרי, ראשי
whole|entire|שלם, כל
sure|certain|בטוח
clear|obvious|ברור, גלוי לעין
usual|typical|רגיל, אופייני
maybe|perhaps|אולי
almost|nearly|כמעט
hurry|rush|למהר
chance|opportunity|הזדמנות
trip|journey|מסע, נסיעה
job|occupation|עבודה, משלח יד
house|residence|בית, מגורים
kid|child|ילד
pretty|attractive|יפה, מושך
brave|courageous|אמיץ
funny|amusing|מצחיק, משעשע
boring|dull|משעמם
cheap|inexpensive|זול
expensive|costly|יקר
dangerous|hazardous|מסוכן
wrong|incorrect|שגוי
right|correct|נכון
finish|complete|לסיים, להשלים
allow|permit|לאפשר, להתיר
forbid|prohibit|לאסור
improve|enhance|לשפר
reduce|decrease|להקטין, להפחית
decide|determine|להחליט, לקבוע
suggest|propose|להציע
explain|clarify|להסביר, להבהיר
gather|collect|לאסוף
guess|estimate|לנחש, להעריך
look at|examine|להסתכל, לבדוק
think|consider|לחשוב, לשקול
want|desire|לרצות, תשוקה
`;
;
/* ---- js/18ai-context-sentence.js ---- */
/* 18ai-context-sentence.js: שלב 23.2. משפט "בהקשר" לכל מילה שאין לה משפט דוגמה משלה.
   המשפט נלקח ממשפטים שכבר קיימים באתר (טקסטים, משפטי היחידות, פסקאות ורשימות התחנות), ולא נכתב מחדש.
   נבנה פעם אחת בשימוש ראשון. מוצג בחלון של טולי מתחת לפירוש. */
let CTX_INDEX=null;
/** מוסיף משפט [אנגלית, עברית] לאינדקס, לכל מילה בו, אם הוא קצר מספיק ועדיין אין למילה משפט קצר ממנו. */
function ctxAdd(idx,en,he){
  if(!en||!he||en.length>90||/[\u0590-\u05FF]/.test(en)) return;
  const clean=en.replace(/\s*\/\s*/g," ").trim(); if(clean.split(/\s+/).length<3) return;
  (clean.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]).forEach(w=>{ const o=idx.get(w); if(!o||o.en.length>clean.length) idx.set(w,{en:clean,he}); });
}
/** בונה את האינדקס: מילה ← משפט קצר עם פירוש. */
function ctxBuild(){
  const idx=new Map();
  (window.TEXTS||[]).forEach(t=>(t.s||[]).forEach(x=>ctxAdd(idx,x[0],x[1])));
  (window.LEVELS||[]).forEach(L=>["reads","para"].forEach(k=>(L[k]||[]).forEach(x=>ctxAdd(idx,x[0],x[1]))));
  Object.values(window.VOCAB||{}).forEach(list=>list.forEach(v=>{ if(v[2]) ctxAdd(idx,v[2],v[1]); }));
  return idx;
}
/** משפט {en,he} שבו מופיעה המילה w, או null. */
function ctxSentence(w){ CTX_INDEX=CTX_INDEX||ctxBuild(); return CTX_INDEX.get(String(w).toLowerCase())||null; }
/** תיבת "בהקשר" ל-w, או ריק אם אין משפט. */
function ctxBox(w){
  const s=ctxSentence(w); if(!s) return "";
  const re=new RegExp("\\b("+w.replace(/[^a-z']/gi,"")+")\\b","i");
  return `<div class="arbox"><b>בהקשר:</b><br><span class="en" style="font-size:1.15em">${s.en.replace(re,'<b class="focus">$1</b>')}</span> <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8), s.en.replace(/`/g,""))}">🔊</button><br>${s.he}</div>`;
}
/* מוסיף את התיבה לחלון המילה של טולי, בלי לשנות את הקוד שלו */
(function(){ const base=tuliHelpHTML; tuliHelpHTML=function(tg){ const h=base(tg); return tg&&tg.w ? h+ctxBox(tg.w.replace(/[^a-z']/gi,"")) : h; }; })();
;
/* ---- js/18aj-opposites.js ---- */
/* 18aj-opposites.js: הפכים ומילים קרובות בפירוש (שלב 23.3 בתוכנית עבודה 2).
   הנתונים: js/data/opposites.js (OPP_RAW, SYN_RAW). כאן מנתחים, מציגים רשימות וחידון בחירה ב-startQZ עם freshPick.
   נרדפות: מילה פשוטה ומילה רשמית יותר (לא תמיד באותה רמה). הפירושים נכנסים גם ל-MORE_SENT_HE. כניסה: אריח בגן המשחקים. save.opp[סוג] = הציון הכי טוב. */
const OPP_KINDS = {opp:{he:"הפכים",e:"↔️",d:"hot ו-cold, buy ו-sell. מי ההפך?"},
                   syn:{he:"מילים קרובות בפירוש",e:"🟰",d:"buy ו-purchase: אותו פירוש, והשנייה רשמית יותר."}};
/** מנתח בלוק שורות "a|b|פירוש..." לרשימת שורות מפוצלות. */
function oppParse(raw){ return (raw||"").split("\n").map(l=>l.trim()).filter(l=>l&&!l.startsWith("/*")&&l.includes("|")).map(l=>l.split("|").map(x=>x.trim())); }
const OPP = {opp:oppParse(window.OPP_RAW).map(r=>({a:r[0],b:r[1],ha:r[2],hb:r[3]})),
             syn:oppParse(window.SYN_RAW).map(r=>({a:r[0],b:r[1],ha:r[2],hb:r[2]}))};
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  Object.values(OPP).forEach(rows=>rows.forEach(r=>{ if(!M[r.a.toLowerCase()]) M[r.a.toLowerCase()]=r.ha; if(!M[r.b.toLowerCase()]) M[r.b.toLowerCase()]=r.hb; })); })();

/** מסך הכניסה: אריח להפכים ואריח למילים קרובות בפירוש. */
function showOpposites(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; const best=save.opp||{};
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">הפכים ומילים קרובות</span><span></span></div>
    <div class="card">${owlSay("מילה אחת קל לזכור כשיש לה חברה. הפכים: חם וקר. מילים קרובות: שתי דרכים להגיד אותו דבר 🦉")}
    <div class="tiles" style="margin-top:14px">${Object.keys(OPP_KINDS).map(k=>`<button class="tile" style="background:#fff4e0" data-act="oppList('${k}')"><span class="e">${OPP_KINDS[k].e}</span><b>${OPP_KINDS[k].he}</b><span class="hint">${OPP[k].length} זוגות${best[k]!=null?` · ✓ חידון: ${best[k]}`:""}</span><span>${OPP_KINDS[k].d}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** שורה אחת ברשימה: שתי המילים עם השמעה ופירוש. */
function oppRow(r,k){
  const btn=w=>`<button class="tiny" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8),w)}">🔊</button> <bdi class="en"><b>${w}</b></bdi>`;
  return `<div style="margin:6px 0;line-height:2">${btn(r.a)} ${k==="opp"?"↔️":"🟰"} ${btn(r.b)} <span class="hint">${r.ha}${r.hb!==r.ha?" · "+r.hb:""}</span></div>`;
}
/** רשימת הזוגות מסוג k וכפתור החידון. */
function oppList(k){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK=`oppList('${k}')`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showOpposites()">→ אחורה</button><span class="hint">${OPP_KINDS[k].e} ${OPP_KINDS[k].he}</span><span></span></div>
    <div class="card"><div class="row"><button class="btn" data-act="oppQuiz('${k}')">🎯 חידון</button></div>${foldList(OPP[k].map(r=>oppRow(r,k)),8,"זוגות")}</div>`;
  window.scrollTo(0,0);
}
/** חידון של 10 שאלות מסוג k: רואים מילה ובוחרים את ההפך שלה (או את המילה הקרובה בפירוש). */
function oppQuiz(k){
  const rows=OPP[k], pick=freshPick("opp-"+k,rows,Math.min(10,rows.length),r=>r.a+"|"+r.b);
  const items=pick.map(r=>{ const flip=Math.random()<0.5, q=flip?r.b:r.a, ans=flip?r.a:r.b, hq=flip?r.hb:r.ha, hans=flip?r.ha:r.hb;
    const others=pickN(rows.flatMap(x=>[x.a,x.b]).filter(w=>w!==q&&w!==ans),2);
    return {show:`<div class="bigword">${q}</div><p>${k==="opp"?"מה ההפך של המילה?":"איזו מילה קרובה בפירוש למילה?"}</p>`,opts:[ans,...others],ans:0,en:true,w:ans,
      x:`<bdi class="en">${q}</bdi> ${k==="opp"?"↔️":"🟰"} <bdi class="en">${ans}</bdi><br>${hq}${hans!==hq?" · "+hans:""}`,sayAfter:`${q}. ${ans}.`}; });
  startQZ({title:`${OPP_KINDS[k].e} ${OPP_KINDS[k].he}`,sis:"zichrona",again:`oppQuiz('${k}')`,back:`oppList('${k}')`,items,
    onEnd:()=>{ save.opp=save.opp||{}; save.opp[k]=Math.max(save.opp[k]||0,QZ.good); persist(); },
    intro:k==="opp"?"רואים מילה ובוחרים את ההפך שלה. טעות היא חלק מהלימוד 🙂":"רואים מילה ובוחרים את המילה שפירושה כמעט אותו דבר."});
}
;
/* ---- js/data/irregular-verbs.js ---- */
/* irregular-verbs.js: שלב 23.4. פעלים לא סדירים נפוצים, נכתבו ביד.
   שורה = צורה בסיסית|עבר|participle (צורה שלישית)|פירוש. כשיש שתי צורות תקינות, הראשונה היא הנפוצה (אמריקאית). נקרא ב-js/18ak-irregular.js. */
window.IRR_RAW = `
be|was/were|been|להיות
become|became|become|להפוך ל
begin|began|begun|להתחיל
bend|bent|bent|לכופף
bite|bit|bitten|לנשוך
blow|blew|blown|לנשוב, לנפח
break|broke|broken|לשבור
bring|brought|brought|להביא
build|built|built|לבנות
buy|bought|bought|לקנות
catch|caught|caught|לתפוס
choose|chose|chosen|לבחור
come|came|come|לבוא
cost|cost|cost|לעלות (מחיר)
cut|cut|cut|לחתוך
dig|dug|dug|לחפור
do|did|done|לעשות
draw|drew|drawn|לצייר, למשוך
drink|drank|drunk|לשתות
drive|drove|driven|לנהוג
eat|ate|eaten|לאכול
fall|fell|fallen|ליפול
feed|fed|fed|להאכיל
feel|felt|felt|להרגיש
fight|fought|fought|להילחם
find|found|found|למצוא
fly|flew|flown|לעוף
forget|forgot|forgotten|לשכוח
forgive|forgave|forgiven|לסלוח
freeze|froze|frozen|לקפוא
get|got|gotten|לקבל, להשיג
give|gave|given|לתת
go|went|gone|ללכת
grow|grew|grown|לגדול, לגדל
hang|hung|hung|לתלות
have|had|had|להיות ל
hear|heard|heard|לשמוע
hide|hid|hidden|להסתיר, להסתתר
hit|hit|hit|להכות
hold|held|held|להחזיק
hurt|hurt|hurt|לפגוע, לכאוב
keep|kept|kept|לשמור
know|knew|known|לדעת, להכיר
lay|laid|laid|להניח
lead|led|led|להוביל
leave|left|left|לעזוב
lend|lent|lent|להשאיל
let|let|let|לתת, לאפשר
lie|lay|lain|לשכב
light|lit|lit|להדליק
lose|lost|lost|לאבד, להפסיד
make|made|made|ליצור, לעשות
mean|meant|meant|להתכוון, לסמן
meet|met|met|לפגוש
pay|paid|paid|לשלם
put|put|put|לשים
quit|quit|quit|לפרוש, להפסיק
read|read|read|לקרוא
ride|rode|ridden|לרכוב
ring|rang|rung|לצלצל
rise|rose|risen|לעלות, לקום
run|ran|run|לרוץ
say|said|said|לומר
see|saw|seen|לראות
sell|sold|sold|למכור
send|sent|sent|לשלוח
set|set|set|להציב, לקבוע
shake|shook|shaken|לנער, לרעוד
shine|shone|shone|לזרוח, להאיר
shoot|shot|shot|לירות
show|showed|shown|להראות
shut|shut|shut|לסגור
sing|sang|sung|לשיר
sink|sank|sunk|לשקוע
sit|sat|sat|לשבת
sleep|slept|slept|לישון
slide|slid|slid|להחליק
speak|spoke|spoken|לדבר
spend|spent|spent|לבזבז, להוציא
spin|spun|spun|לסובב
stand|stood|stood|לעמוד
steal|stole|stolen|לגנוב
stick|stuck|stuck|להדביק, להיתקע
swim|swam|swum|לשחות
swing|swung|swung|להתנדנד
take|took|taken|לקחת
teach|taught|taught|ללמד
tear|tore|torn|לקרוע
tell|told|told|לספר, לומר
think|thought|thought|לחשוב
throw|threw|thrown|לזרוק
understand|understood|understood|להבין
wake|woke|woken|להתעורר, להעיר
wear|wore|worn|ללבוש
win|won|won|לנצח
write|wrote|written|לכתוב
`;
;
/* ---- js/18ak-irregular.js ---- */
/* 18ak-irregular.js: פעלים לא סדירים (שלב 23.4 בתוכנית עבודה 2).
   הנתונים: js/data/irregular-verbs.js (IRR_RAW: בסיס|עבר|participle|פירוש). טבלה עם השמעה, וחידון "השלימי את הצורה החסרה" ב-startQZ עם freshPick.
   כניסה: אריח בגן המשחקים. save.irr = הציון הכי טוב. הפירושים נכנסים גם ל-MORE_SENT_HE. */
const IRR = (window.IRR_RAW||"").split("\n").map(l=>l.trim()).filter(l=>l&&l.includes("|")&&!l.startsWith("/*")).map(l=>{ const [b,p,pp,he]=l.split("|").map(x=>x.trim()); return {b,p,pp,he}; });
(function(){ const M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{}); IRR.forEach(v=>{ if(!M[v.b]) M[v.b]=v.he; }); })();
const IRR_FORMS = [["b","בסיס"],["p","עבר"],["pp","צורה שלישית"]];

/** מסך הפעלים: טבלה עם השמעה לכל צורה, וכפתור חידון. */
function showIrregular(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showIrregular()"; const best=(save.irr!=null)?` · ✓ חידון: ${save.irr}`:"";
  const say=w=>`<button class="tiny" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8),w.split("/")[0])}">🔊</button> <bdi class="en">${w}</bdi>`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">פעלים לא סדירים</span><span></span></div>
    <div class="card">${owlSay("פעלים שהעבר שלהם לא נגמר ב-ed. יש לנו כאן "+IRR.length+" נפוצים. כל שורה: בסיס, עבר, צורה שלישית (אחרי have) 🦉")}
    <div class="row"><button class="btn" data-act="irrQuiz()">🎯 חידון: משלימים את הצורה${best}</button></div>
    ${foldTable(`<tr><th>בסיס</th><th>עבר</th><th>צורה שלישית</th><th>פירוש</th></tr>`,IRR.map(v=>`<tr style="border-top:1px solid var(--line)"><td>${say(v.b)}</td><td>${say(v.p)}</td><td>${say(v.pp)}</td><td>${v.he}</td></tr>`),12,"פעלים")}</div>`;
  window.scrollTo(0,0);
}
/** חידון של 10 משפטים: רואים פועל ושתי צורות, ובוחרים את הצורה החסרה. */
function irrQuiz(){
  const pick=freshPick("irr",IRR,Math.min(10,IRR.length),v=>v.b);
  const items=pick.map(v=>{ const miss=Math.random()<0.5?"p":"pp", other=miss==="p"?"pp":"p", ans=v[miss].split("/")[0];
    const wrong=pickN([...new Set(IRR.flatMap(x=>[x.p.split("/")[0],x.pp.split("/")[0]]))].filter(w=>w!==ans&&w!==v.b&&w!==v[other].split("/")[0]),2);
    const label=miss==="p"?"העבר":"הצורה השלישית (אחרי have)";
    return {show:`<div class="bigword" style="font-size:1.5em"><bdi class="en">${v.b} → ${miss==="p"?"___":v.p} → ${miss==="pp"?"___":v.pp}</bdi></div><p>${v.he}. מהי ${label}?</p>`,opts:[ans,...wrong],ans:0,en:true,w:v.b,
      x:`<bdi class="en">${v.b} → ${v.p} → ${v.pp}</bdi><br>${v.he}`,sayAfter:`${v.b}. ${v.p}. ${v.pp}.`}; });
  startQZ({title:"🧩 פעלים לא סדירים",sis:"dikduka",again:"irrQuiz()",back:"showIrregular()",items,
    onEnd:()=>{ save.irr=Math.max(save.irr||0,QZ.good); persist(); },
    intro:"כל שאלה חסרה צורה אחת. הטבלה נמצאת במסך הקודם, ותמיד אפשר להציץ שם 🙂"});
}
;
/* ---- js/18al-vocab-level-test.js ---- */
/* 18al-vocab-level-test.js: מבחן אוצר מילים קצר ודוח רמות (שלב 24 בתוכנית עבודה 2).
   המבחן: 6 מילים מכל אחת מחמש הרמות של LEVEL_BANDS (18ah-levels.js), בעלייה בקושי, "מה הפירוש?" עם אפשרות "לא יודעת". אין ציון מפחיד: ההמלצה היא הערכה.
   תוצאה נשמרת במכשיר: save.vtest = {date, per:[נכונות בכל רמה], rec:אינדקס רמה}. דוח הרמות: כמה מילים חזקות בכל רמה ("איפה אני" והדוח להדפסה).
   נטען אחרי 18ah-levels.js. סקריפט רגיל (לא מודול). */
const VT_PER_BAND = 6, VT_PASS = 4, VT_UNSURE = "🤷 לא יודעת";

/** מילות המבחן: לכל רמה VT_PER_BAND מילים עם פירוש, שונות בכל הרצה (freshPick). */
function vtBuild(){
  const items=[];
  LEVEL_BANDS.forEach((b,i)=>{
    const ws=bandWords(i); if(ws.length<12) return;
    freshPick("vt-"+b.id,ws,VT_PER_BAND,x=>x.w).forEach(x=>{
      const wrong=pickN(ws.map(y=>y.he).filter(h=>h!==x.he),2);
      items.push({band:i,show:`<div class="bigword">${x.w}</div><p>מה פירוש המילה?</p>`,opts:[x.he,...wrong,VT_UNSURE],ans:0,keep:false,say:x.w,
        x:`<bdi class="en">${x.w}</bdi> = ${x.he}`,hint:"בסדר גמור. המבחן רק בודק איפה להתחיל 🙂"});
    });
  });
  return items;
}
/** פותח את מבחן האוצר. */
function startVocabTest(){
  const items=vtBuild();
  startQZ({title:"🧭 מבחן אוצר מילים",sis:"zichrona",again:"startVocabTest()",back:"showLevels()",items,vt:true,
    onEnd:vtFinish,intro:"30 מילים, מהקלות אל הקשות. אם אינך יודעת, לוחצים \"לא יודעת\". זו הערכה ולא פסק דין, ואפשר לחזור עליה בכל זמן."});
}
/** סופר נכונות בניסיון ראשון לכל רמה, קובע המלצה ושומר. */
function vtFinish(){
  const per=LEVEL_BANDS.map((b,i)=>QZ.items.filter(it=>it.band===i&&it.vtOk).length);
  let rec=0; for(let i=0;i<per.length;i++){ if(per[i]>=VT_PASS) rec=i; else break; }
  save.vtest={date:dayNum(),per,rec}; persist();
  QZ.extra=vtSummaryHTML(save.vtest);
}
/** סיכום המבחן: כמה נכון בכל רמה, והמלצה להתחלה. */
function vtSummaryHTML(r){
  const b=LEVEL_BANDS[r.rec], strong=r.per[r.rec]>=VT_PASS;
  return `<div class="card" style="text-align:right"><h3>🧭 ההערכה שלך</h3>
    <p>${strong?`לפי התשובות, אפשר להתחיל מהרמה <b><bdi class="en">${b.cefr}</bdi> · ${b.he}</b>.`:`לפי התשובות, כדאי להתחיל מהרמה הראשונה, <b><bdi class="en">${b.cefr}</bdi> · ${b.he}</b>, ולבנות משם.`}</p>
    <p>${LEVEL_BANDS.map((x,i)=>`<bdi class="en">${x.cefr}</bdi>: ${r.per[i]} מתוך ${VT_PER_BAND}`).join(" · ")}</p>
    <p class="hint">זו הערכה קצרה, לא פסק דין. אפשר לבחור כל רמה, ולחזור על המבחן אחרי כמה שבועות.</p>
    <div class="row"><button class="btn" data-act="showLevel(${r.rec})">📊 לרשימת הרמה</button><button class="btn ghost" data-act="showLevels()">כל הרמות</button></div></div>`;
}
/* תשובה ראשונה בלבד נספרת: בלי לשנות את מנוע החידונים */
(function(){ const base=qzPick; qzPick=function(b,i){ const it=QZ&&QZ.vt?QZ.items[QZ.i]:null; if(it&&!QZ.tried) it.vtOk=(i===it.ans);
  if(it&&it.opts[i]===VT_UNSURE){ // "לא יודעת": מראים את התשובה ועוברים הלאה, בלי לספור
    it.vtOk=false; QZ.tried=true; const right=document.querySelector(`.opt[data-act="qzPick(this,${it.ans})"]`); if(right) return base.call(this,right,it.ans); }
  return base.apply(this,arguments); }; })();

/** כרטיס "הרמות שלי": כמה מילים חזקות (קופסה 3 ומעלה) בכל רמה. ריק אם עוד אין מילים. */
function waLevelsCard(){
  const L=leit(), rows=LEVEL_BANDS.map((b,i)=>{ const ws=bandWords(i), known=ws.filter(x=>(L[x.w]||{}).box>=3).length, seen=ws.filter(x=>L[x.w]).length; return {b,n:ws.length,known,seen}; });
  const r=save.vtest;
  return `<div class="card"><h3>📊 מילים לפי רמה</h3>${rows.map(x=>`<p style="margin:4px 0"><b><bdi class="en">${x.b.cefr}</bdi></b> · ${x.b.he}: ${x.known} חזקות, ${x.seen} נפגשו, מתוך ${x.n}</p>`).join("")}
    ${r?`<p class="hint">מבחן האוצר האחרון: התחלה מומלצת ברמה <bdi class="en">${LEVEL_BANDS[r.rec].cefr}</bdi>.</p>`:""}
    <div class="row"><button class="btn ghost" data-act="showLevels()">📊 לכל הרמות</button><button class="btn alt" data-act="startVocabTest()">🧭 מבחן אוצר מילים</button></div></div>`;
}
/** שורת רמות לדוח להדפסה: חלוקה לרמות והמלצה. */
function reportLevelsHTML(){
  const L=leit(), r=save.vtest;
  const li=LEVEL_BANDS.map((b,i)=>{ const ws=bandWords(i); return `<li><bdi class="en">${b.cefr}</bdi> · ${b.he}: <b>${ws.filter(x=>(L[x.w]||{}).box>=3).length}</b> חזקות, ${ws.filter(x=>L[x.w]).length} נפגשו, מתוך ${ws.length}</li>`; }).join("");
  return `<ul>${li}</ul><p>${r?`מבחן האוצר (הערכה, לא פסק דין): להתחיל ברמה <b><bdi class="en">${LEVEL_BANDS[r.rec].cefr}</bdi></b> (${r.per.join(", ")} נכונות מתוך ${VT_PER_BAND} בכל רמה).`:"עוד לא נעשה מבחן אוצר מילים."}</p>`;
}
;
/* ---- js/data/level-teaching-notes.js ---- */
/* level-teaching-notes.js: הערות הוראה לאוצר מילים בכל רמה (שלב 25.5 בתוכנית עבודה 2). טקסט שנכתב ביד למורה, בעברית פשוטה.
   LEVEL_NOTES[מזהה רמה מ-LEVEL_BANDS] = {expect: מה מצופה, week: כמה מילים בשבוע, review: איך חוזרים, slip: איפה טועים}.
   הכול הערכה ולא הבטחה, והנוסח טיוטה: כדאי שתמר או נועה יעברו עליו. נקרא ב-js/18am-teacher-levels.js. */
window.LEVEL_NOTES = {
  b1:{expect:"קוראת מילים קצרות לפי הצלילים, מכירה מילים של היום-יום (בית, משפחה, אוכל, גוף, מספרים) ויכולה לקרוא משפט פשוט. בסוף הרמה היא מחברת צלילים למילים חדשות בלי לנחש.",
      week:"10 עד 15 מילים חדשות בשבוע. המטרה היא פענוח, ולכן עדיף מעט מילים ובדיוק.",
      review:"5 דקות ביום של 'חזרה להיום', ובסוף כל שבוע חידון הרמה. כדאי לבקש שתקרא בקול ותשמע את עצמה בהקלטה.",
      slip:"התנועה שבאמצע (hat ו-hot), th נשמעת כמו s, v ו-w, ומילים עם e שותקת בסוף. מומלץ לחזור על 'העין קופצת קודם לאמצע'."},
  b2:{expect:"מבינה טקסט קצר על נושא מוכר: מכתב, הודעה, תיאור יום. מכירה מילים של קניות, נסיעות, בריאות ועבודה, ויכולה לענות על שאלה פשוטה באנגלית.",
      week:"15 מילים חדשות בשבוע, מתוכן 5 מילים שהיא בוחרת לבד מטקסט שאהבה.",
      review:"כרטיסיות בקופסאות חזרה, 10 דקות ביום. פעם בשבוע: לקרוא טקסט ולסמן מילים שלא הכירה.",
      slip:"מילים עם כמה משמעויות (light, fan, park), זמנים של פעלים, והבדל בין מילים שנראות דומות. כדאי להשתמש בחלק 'הפכים ומילים קרובות'."},
  b3:{expect:"מבינה טקסט שמסביר רעיון: סיבה ותוצאה, השוואה, מילות קישור. מבינה מילים חדשות מההקשר של המשפט.",
      week:"15 עד 20 מילים בשבוע, בקבוצות לפי נושא (מדע, חברה, סביבה).",
      review:"השלמת משפטים ומילות קישור פעמיים בשבוע, ואחת לשבועיים מבחן אוצר מילים קצר כדי לראות התקדמות.",
      slip:"מילות יחס (depend on, interested in), שמות עצם ופעלים בעלי אותו שורש (decide ו-decision), ומילים דומות במראה."},
  b4:{expect:"קוראת מאמר דעה וטקסט אקדמי פשוט, מזהה את עמדת הכותב, וכותבת פסקה עם מילות קישור. זו רמת בגרות ומעלה (הערכה).",
      week:"20 מילים בשבוע, ועוד 5 צירופים (collocations) מתוך הכרטיסיות.",
      review:"משפחות מילים וצירופים, ותרגול 'כתיבה לבגרות' פעם בשבוע. כדאי לחזור על מילים שהיו קשות בעזרת מחברת הטעויות.",
      slip:"מילה פורמלית במקום מילה יומיומית (buy ו-purchase), טעויות בחלק הדיבר, וצירופים שלא מתורגמים מילה במילה."},
  b5:{expect:"מילים גבוהות שמופיעות בהשלמת משפטים, בניסוח מחדש ובהבנת הנקרא של פסיכומטרי. הרמה היא הערכה שלי: אין לה רשימה רשמית שאפשר לאמת מולה.",
      week:"10 עד 15 מילים בשבוע. מילה אחת טובה בעזרת שורש ותחילית שווה יותר מחמש מילים שנשכחות.",
      review:"פירוק מילים לשורש, תחילית וסיומת, וניחוש מההקשר. מומלץ לשמור מחברת מילים אישית עם משפט משלה לכל מילה.",
      slip:"מילים נדירות שנראות דומות, ומילים שיש להן משמעות פחות מוכרת. אפשר לבדוק את התלמידה במבחן קצר לפני שמוסיפים עוד רשימה."}
};
;
/* ---- js/18am-teacher-levels.js ---- */
/* 18am-teacher-levels.js: צד המורה, אוצר מילים לפי רמות (שלב 25.1, 25.4 ו-25.5 בתוכנית עבודה 2).
   דפים להדפסה לפי רמה (רשימה, או דף עבודה עם שלושה סוגי תרגיל ומפתח תשובות), קישורים לרמה ולנושא, והערות הוראה לכל רמה (js/data/level-teaching-notes.js).
   הרשימה של רמה ארוכה, ולכן מדפיסים מקטע של 30 מילים בכל פעם. מילה שהמורה הסתירה (18an) לא מודפסת. הכול נשאר במכשיר. נטען אחרי 18ah-levels.js. */
const PB_SIZE = 30;
/** מילות הרמה i בלי המילים שהמורה הסתירה. */
function pbWords(i){ const hid=save.tHide||{}; return bandWords(i).filter(x=>!hid[x.w.toLowerCase()]); }
/** מחליף אות פנימית אחת בקו תחתון (לתרגיל "השלימי את האות"). מחזיר {shown, letter}. */
function pbBlank(w){
  const idx=[...w].map((c,k)=>k).filter(k=>k>0&&k<w.length-1&&/[a-z]/i.test(w[k])); if(!idx.length) return {shown:w+"_",letter:""};
  const k=idx[(w.length*7)%idx.length]; return {shown:w.slice(0,k)+"_"+w.slice(k+1),letter:w[k]};
}
/** דף להדפסה לרמה i, מקטע k. mode: list (מילה ופירוש) או sheet (דף עבודה עם מפתח). */
function showPrintBand(i,mode,k){
  const b=LEVEL_BANDS[i]; if(!b){ showTeacherGuide(); return; } k=k||0; BACK=`showPrintBand(${i},'${mode}',${k})`;
  const all=pbWords(i), ws=all.slice(k*PB_SIZE,(k+1)*PB_SIZE), pages=Math.ceil(all.length/PB_SIZE), sheet=mode==="sheet", back="showTeacherGuide()";
  const title=`<bdi class="en">${b.cefr}</bdi> · ${b.he}`, head=`<p class="hint" style="text-align:right">מילים ${k*PB_SIZE+1} עד ${k*PB_SIZE+ws.length} מתוך ${all.length} · שם: ______________ · תאריך: ____________</p>`;
  const w=x=>`<td dir="ltr" class="en" style="text-align:left;font-weight:bold">${x.w}</td>`;
  let body, key="";
  if(!sheet) body=`<table class="ptab"><tr><th>#</th><th>English</th><th>פירוש</th></tr>${ws.map((x,n)=>`<tr><td style="width:2.5em">${n+1}</td>${w(x)}<td>${x.he}</td></tr>`).join("")}</table>`;
  else {
    const A=ws.slice(0,10), B=ws.slice(10,20), C=ws.slice(20,30);
    const Cs=C.length===10?C.map((x,n)=>C[(n*7+3)%10]):C.slice().reverse(); // סדר הפירושים בחלק ג, שונה מסדר המילים
    body=`<h3>א. כתבי את הפירוש בעברית</h3><table class="ptab">${A.map((x,n)=>`<tr><td style="width:2.5em">${n+1}</td>${w(x)}<td>&nbsp;</td></tr>`).join("")}</table>
      <h3>ב. השלימי את האות החסרה</h3><table class="ptab">${B.map((x,n)=>`<tr><td style="width:2.5em">${n+11}</td><td dir="ltr" class="en" style="text-align:left;font-weight:bold">${pbBlank(x.w).shown}</td><td>${x.he}</td></tr>`).join("")}</table>
      <h3>ג. התאימי: כתבי ליד כל מילה את האות של הפירוש</h3><table class="ptab">${C.map((x,n)=>`<tr><td style="width:2.5em">${n+21}</td>${w(x)}<td>_____</td></tr>`).join("")}</table>
      <p style="line-height:2">${Cs.map((x,n)=>`<b>${"אבגדהוזחטי"[n]||""}.</b> ${x.he}`).join("<br>")}</p>`;
    key=`<h3 style="page-break-before:always">מפתח תשובות: ${title}</h3><p><b>א.</b> ${A.map((x,n)=>`${n+1}. ${x.w} = ${x.he}`).join(" · ")}</p>
      <p><b>ב.</b> ${B.map((x,n)=>`${n+11}. ${x.w} (${pbBlank(x.w).letter})`).join(" · ")}</p>
      <p><b>ג.</b> ${C.map((x,n)=>`${n+21}. ${x.w} = ${"אבגדהוזחטי"[Cs.findIndex(y=>y===x)]}`).join(" · ")}</p>`;
  }
  $app.innerHTML=`<div class="nav noprint"><button class="small" data-act="${back}">→ למדריך</button><span class="hint">${sheet?"דף עבודה":"רשימת מילים"} לפי רמה</span><span></span></div>
    <div class="card report"><h2>${title}: ${sheet?"דף עבודה":"רשימת מילים"}</h2>${head}${body}${key}</div>
    <div class="row noprint"><button class="btn" data-act="${act(()=>window.print())}">🖨️ להדפיס</button>${k>0?`<button class="btn ghost" data-act="showPrintBand(${i},'${mode}',${k-1})">← הקטע הקודם</button>`:""}${k+1<pages?`<button class="btn ghost" data-act="showPrintBand(${i},'${mode}',${k+1})">הקטע הבא →</button>`:""}<button class="btn ghost" data-act="${back}">חזרה</button></div>
    <p class="hint noprint" style="text-align:center">קטע ${k+1} מתוך ${pages}</p>`;
  window.scrollTo(0,0);
}
/** מעתיק קישור למסך route ומסמן על הכפתור עצמו שהועתק (בלי הודעה במקום אחר בדף). */
function lvCopy(btn,route){
  const url=location.origin+location.pathname+navURL(route), old=btn.textContent;
  navigator.clipboard.writeText(url).then(()=>{ btn.textContent="✔ הקישור הועתק"; setTimeout(()=>{ btn.textContent=old; },2500); },()=>{ btn.textContent="אי אפשר להעתיק: "+url; });
}
/** הערות הוראה לרמה, כקטע מתקפל. */
function lvNoteHTML(b,i){
  const n=(window.LEVEL_NOTES||{})[b.id]; if(!n) return "";
  return `<details style="margin:6px 0"><summary><b>${b.e} <bdi class="en">${b.cefr}</bdi> · ${b.he}</b></summary><div style="line-height:1.8;margin:6px 12px">
    <p><b>מה מצופה:</b> ${n.expect}</p><p><b>כמה מילים בשבוע:</b> ${n.week}</p><p><b>איך חוזרים:</b> ${n.review}</p><p><b>איפה טועים:</b> ${n.slip}</p>
    <div class="row"><button class="btn ghost" data-act="showPrintBand(${i},'list',0)">🖨️ רשימת מילים</button><button class="btn ghost" data-act="showPrintBand(${i},'sheet',0)">📝 דף עבודה</button><button class="btn ghost" data-act="${act((k,el)=>lvCopy(el,["showLevel",k]),i)}">📋 קישור לרמה</button></div></div></details>`;
}
/** קטע "אוצר מילים לפי רמות" למדריך למורה: הערות, הדפסה, קישורים לרמה ולנושא, ועקיפת פירוש. */
function tgLevelsSection(){
  return tgSec("אוצר מילים לפי רמות",`<p class="hint" style="text-align:right">הרמה היא הערכה לפי התחנה, לא תג רשמי. הנוסח טיוטה: כדאי שתמר או נועה יעברו עליו.</p>${LEVEL_BANDS.map(lvNoteHTML).join("")}
    <p><b>קישור לנושא ממילים מהחיים:</b></p><div class="row">${(window.LIFE_RAW||[]).map((t,i)=>`<button class="btn ghost" data-act="${act((k,el)=>lvCopy(el,["lifeTopic",k]),i)}">📋 ${t.e} ${t.he}</button>`).join("")}</div>
    <div class="row"><button class="btn alt" data-act="showTeacherEdits()">✏️ תיקון פירוש והסתרת מילים</button></div>`);
}
/* מוסיף את הקטע למדריך בלי לשנות את הקוד שלו */
(function(){ const base=tgExtra; tgExtra=function(){ return base()+tgLevelsSection(); }; })();
;
/* ---- js/18an-teacher-edits.js ---- */
/* 18an-teacher-edits.js: המורה מתקנת פירוש, מוסיפה משמעות ומסתירה מילה (שלב 25.2 ו-25.3 בתוכנית עבודה 2).
   save.tOver = {מילה: פירוש שהמורה כתבה}: גובר על הפירוש של האתר בכרטיסים, בחידונים, בטולי וברשימות הרמה.
   save.tHide = {מילה: 1}: המילה לא תופיע בבחירת שאלות, בכרטיסיות, ברשימות הרמה ובדפי ההדפסה.
   הכול נשמר רק במכשיר הזה. נטען אחרי 18am-teacher-levels.js. סקריפט רגיל (לא מודול). */
const TH_BACKUP = {};   // מילים שהוסתרו מהרשימות בזיכרון, כדי שאפשר יהיה להחזיר אותן בלי לרענן
const lc = w => String(w||"").toLowerCase().trim();
/** מחיל את התיקונים השמורים על הנתונים שבזיכרון (פירוש ברשימות התחנה, ביחידות ובנושאים). */
function applyOverrides(){
  const o=save.tOver||{}, M=(window.MORE_SENT_HE=window.MORE_SENT_HE||{});
  Object.keys(o).forEach(w=>{ M[w]=o[w];
    Object.values(window.VOCAB||{}).forEach(L=>L.forEach(v=>{ if(lc(v[0])===w) v[1]=o[w]; }));
    (window.LEVELS||[]).forEach(L=>(L.words||[]).forEach(x=>{ if(lc(x[0])===w) x[1]=o[w]; }));
    (window.LIFE_TOPICS||[]).forEach(t=>t.words.forEach(x=>{ if(lc(x.w)===w) x.he=o[w]; })); });
  BAND_MEMO=null;
}
/** מוציא מרשימות התחנות המתקדמות את המילים המוסתרות, ומחזיר מילים שכבר אינן מוסתרות. */
function applyHidden(){
  const h=save.tHide||{};
  Object.entries(window.VOCAB||{}).forEach(([st,L])=>{
    (TH_BACKUP[st]||[]).filter(v=>!h[lc(v[0])]).forEach(v=>{ L.push(v); });
    TH_BACKUP[st]=(TH_BACKUP[st]||[]).filter(v=>h[lc(v[0])]);
    for(let i=L.length-1;i>=0;i--) if(h[lc(L[i][0])]){ TH_BACKUP[st].push(L[i]); L.splice(i,1); } });
  BAND_MEMO=null;
}
/** המילה הראשונה של פריט במאגר שאלות (מחרוזת, אובייקט עם w, או מערך). */
function thWordOf(x){ return lc(typeof x==="string"?x:(x&&(x.w||x[0]))||""); }
/* בחירת שאלות לא תבחר מילה מוסתרת (אם נשארות מספיק מילים), והפירוש של המורה גובר */
(function(){
  const pick=freshPick; freshPick=function(key,pool,n,idf){ const h=save.tHide||{}; let p=pool;
    if(Object.keys(h).length&&Array.isArray(pool)){ const f=pool.filter(x=>!h[thWordOf(x)]); if(f.length>=n) p=f; } return pick.call(this,key,p,n,idf); };
  const he=heOf; heOf=function(w){ const o=(save.tOver||{})[lc(w)]; return o||he.apply(this,arguments); };
})();
applyOverrides(); applyHidden();

/** מסך העריכה: חיפוש מילה, תיקון פירוש והסתרה, ורשימת מה שכבר שונה. */
function showTeacherEdits(q){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showTeacherEdits()"; const w=/^[a-z' -]{1,40}$/.test(lc(q))?lc(q):"", o=save.tOver||{}, h=save.tHide||{};
  const found=w?`<div class="card" style="text-align:right"><p><bdi class="en"><b>${w}</b></bdi> · הפירוש עכשיו: <b>${heOf(w)||"אין פירוש"}</b></p>
    <textarea id="tenew" rows="2" aria-label="פירוש חדש" style="width:100%;font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;box-sizing:border-box">${o[w]||heOf(w)||""}</textarea>
    <p class="hint">אפשר לכתוב כמה משמעויות, למשל: <bdi>שעון. גם: לצפות</bdi></p>
    <div class="row"><button class="btn" data-act="${act((x)=>teSave(x),w)}">💾 לשמור פירוש</button><button class="btn ghost" data-act="${act((x)=>teHide(x),w)}">${h[w]?"↩ להחזיר לתרגול":"🚫 להסתיר מהתרגול"}</button>${o[w]?`<button class="btn ghost" data-act="${act((x)=>teClear(x),w)}">↩ לחזור לפירוש של האתר</button>`:""}</div></div>`:"";
  const changed=Object.keys(o).map(k=>`<li><bdi class="en">${k}</bdi> = ${o[k]} <button class="tiny" data-act="${act((x)=>showTeacherEdits(x),k)}">עריכה</button></li>`).join(""), hidden=Object.keys(h).map(k=>`<li><bdi class="en">${k}</bdi> <button class="tiny" data-act="${act((x)=>teHide(x),k)}">↩ להחזיר</button></li>`).join("");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showTeacherGuide()">→ למדריך</button><span class="hint">תיקון פירוש והסתרת מילים</span><span></span></div>
    <div class="card">${owlSay("כתבי מילה באנגלית כדי לתקן את הפירוש שלה, להוסיף משמעות, או להסתיר אותה מהתרגול. השינויים נשמרים רק במכשיר הזה.")}
      <div class="row"><input id="teq" class="en" dir="ltr" aria-label="מילה באנגלית" value="${w}" style="font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;flex:1 1 140px;min-width:0;max-width:100%;box-sizing:border-box"><button class="btn" data-act="${act(()=>showTeacherEdits(document.getElementById("teq").value))}">🔎 לחפש</button></div><div class="msg" id="msg"></div></div>
    ${found}${changed?`<div class="card"><h3>פירושים ששונו</h3><ul>${changed}</ul></div>`:""}${hidden?`<div class="card"><h3>מילים מוסתרות</h3><ul>${hidden}</ul></div>`:""}`;
  window.scrollTo(0,0);
}
/** שומר פירוש חדש למילה w מהתיבה. */
function teSave(w){ const v=(document.getElementById("tenew")||{}).value||""; if(!v.trim()){ setMsg("כתבי פירוש לפני השמירה","soft"); return; }
  save.tOver=save.tOver||{}; save.tOver[w]=v.trim().slice(0,200).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); persist(); applyOverrides(); showTeacherEdits(w); setMsg("הפירוש נשמר 💾","good"); }
/** מוחק את התיקון של w וחוזר לפירוש של האתר (נטען מחדש בפתיחה הבאה). */
function teClear(w){ if(save.tOver) delete save.tOver[w]; persist(); showTeacherEdits(w); setMsg("התיקון נמחק. הפירוש המקורי יחזור בפתיחה הבאה של האתר.","good"); }
/** מסתיר או מחזיר את המילה w. */
function teHide(w){ save.tHide=save.tHide||{}; if(save.tHide[w]) delete save.tHide[w]; else save.tHide[w]=1; persist(); applyHidden(); showTeacherEdits(w); }
;
/* ---- js/data/fun-content.js ---- */
/* fun-content.js: תוכן למגרש המשחקים (שלב 15 בתוכנית עבודה 2). הכול נכתב עבור האתר או מסורתי (נחלת הכלל). נקרא ב-js/18ao-fun-games.js וב-js/18ap-fun-boards.js.
   FUN_TWISTERS: [משפט, פירוש, הצליל שמתרגלים]. FUN_RIDDLES: [חידה, תשובה, מסיח, מסיח, הסבר בעברית]. FUN_JOKES: [שאלה, תשובה, פירוש].
   FUN_ODD: [קטגוריה בעברית, מילה אחת שלא שייכת, שלוש מילים ששייכות]. FUN_TYPO: [משפט עם מילה שגויה, המילה השגויה, התיקון].
   FUN_MADLIB: {t: שם, parts: טקסט עם {0},{1}, slots: סוג כל חלק}. FUN_MARKET: [מוצר, אימוג'י, מחיר בדולרים]. FUN_COMICS: דיאלוג בבועות. */
window.FUN_TWISTERS = [
  ["She sells sea shells by the sea shore.","היא מוכרת צדפים ליד חוף הים.","sh"],
  ["Six sick sheep sit still.","שש כבשים חולות יושבות בשקט.","sh, s"],
  ["Big bad bats bite black bugs.","עטלפים גדולים ורעים נושכים חרקים שחורים.","b"],
  ["Three thin thieves think thick thoughts.","שלושה גנבים רזים חושבים מחשבות עבות.","th"],
  ["Fresh fish fry fast.","דג טרי מטגנים מהר.","f, fr"],
  ["A black bat sat on a flat mat.","עטלף שחור ישב על מחצלת שטוחה.","a"],
  ["Which witch wished for a wet wig?","איזו מכשפה ביקשה פיאה רטובה?","w, wh"],
  ["Red lorry, yellow lorry.","משאית אדומה, משאית צהובה.","r, l"],
  ["Peter Piper picked a peck of pickled peppers.","פיטר פייפר קטף כמות של פלפלים כבושים.","p"],
  ["Betty bought a bit of bitter butter.","בטי קנתה קצת חמאה מרה.","b, t"],
  ["Chop chop, cheap cheese on the chair.","קוצצים מהר, גבינה זולה על הכיסא.","ch"],
  ["Ten tiny tigers tap two tall trees.","עשרה נמרים קטנים דופקים על שני עצים גבוהים.","t"],
  ["Very vivid violets vary in value.","סיגליות חיות מאוד שונות בערכן.","v"],
  ["Sing a song of six singing frogs.","שרי שיר של שישה צפרדעים שרים.","ng, s"]
];
window.FUN_RIDDLES = [
  ["What has hands but cannot clap?","clock","book","chair","שעון יש לו ידיים (מחוגים) אבל הוא לא יכול למחוא כפיים."],
  ["What gets wetter the more it dries?","towel","rain","soap","מגבת. ככל שהיא מייבשת, היא נהיית רטובה יותר."],
  ["What has a face and two hands but no arms or legs?","clock","spoon","map","שעון: פנים (לוח), שני מחוגים (ידיים)."],
  ["What can you catch but not throw?","cold","ball","fish","להצטנן (catch a cold) אפשר לתפוס, אבל לא לזרוק."],
  ["What has teeth but cannot bite?","comb","dog","cup","מסרק יש לו שיניים, אבל הוא לא נושך."],
  ["I am tall when I am young and short when I am old. What am I?","candle","tree","boy","נר: גבוה בהתחלה, ונהיה נמוך כשהוא נשרף."],
  ["What goes up but never comes down?","age","kite","stair","הגיל רק עולה."],
  ["What has one eye but cannot see?","needle","cat","lamp","מחט יש לה 'עין' (החור), אבל היא לא רואה."],
  ["What runs but has no legs?","river","dog","car","נהר 'רץ' בלי רגליים."],
  ["What has a bed but never sleeps?","river","hotel","cat","לנהר יש 'מיטה' (אפיק) והוא אף פעם לא ישן."],
  ["What can you break without touching it?","promise","glass","egg","הבטחה אפשר לשבור בלי לגעת בה."],
  ["What has keys but cannot open a door?","piano","box","bag","לפסנתר יש מקשים (keys), אבל הוא לא פותח דלת."],
  ["What comes once in a minute, twice in a moment, but never in a thousand years?","letter M","letter A","letter Z","האות M מופיעה פעם אחת ב-minute, פעמיים ב-moment."],
  ["What building has the most stories?","library","school","house","ספרייה: stories זה גם סיפורים וגם קומות."]
];
window.FUN_JOKES = [
  ["Why did the cat sit on the computer?","To keep an eye on the mouse.","כדי לשמור עין על העכבר (mouse: גם עכבר מחשב)."],
  ["Why was the math book sad?","It had too many problems.","היו לו יותר מדי בעיות (problems: גם תרגילים)."],
  ["What do you call a sleeping bull?","A bulldozer.","בולדוזר: bull ישן (dozing)."],
  ["Why did the student eat his homework?","The teacher said it was a piece of cake.","המורה אמרה שזה קל (piece of cake)."],
  ["What do you call a fish with no eyes?","A fsh.","דג בלי עיניים (בלי האות i): fsh."],
  ["Why can't a bicycle stand up by itself?","It is two tired.","שני צמיגים עייפים (two tired נשמע כמו too tired)."],
  ["What did the ocean say to the beach?","Nothing, it just waved.","הוא פשוט נופף (waved: גם גל)."],
  ["Knock knock. Who is there? Lettuce. Lettuce who?","Lettuce in, it is cold out here!","let us in: תכניסו אותנו, קר בחוץ."]
];
window.FUN_ODD = [
  ["צבעים","dog","red","blue","green"],["חיות","chair","cat","horse","bird"],["פירות","table","apple","banana","grape"],["ימות השבוע","winter","Monday","Friday","Sunday"],
  ["חלקי גוף","door","hand","ear","knee"],["בגדים","bed","shirt","socks","coat"],["כלי תחבורה","kitchen","bus","train","taxi"],["עונות","Tuesday","summer","spring","winter"],
  ["חדרים בבית","spoon","bedroom","kitchen","garage"],["מספרים","happy","four","nine","twelve"],["כלי כתיבה","apple","pen","pencil","marker"],["משפחה","window","uncle","sister","niece"],
  ["מקצועות","orange","singer","lawyer","actor"],["מזג אוויר","pencil","cloudy","rainy","windy"],["רגשות","bread","nervous","lonely","angry"],["ירקות","milk","carrot","onion","tomato"],
  ["מקומות בעיר","blue","bank","cafe","church"],["כלי מטבח","shoe","fork","knife","plate"],["בעלי חיים בים","lion","shark","whale","crab"],["חפצים בכיתה","banana","ruler","eraser","desk"]
];
window.FUN_TYPO = [
  ["I have a big dog and a smal cat.","smal","small"],["She goes to scool every day.","scool","school"],["We eat bread and buter.","buter","butter"],["He is my best frend.","frend","friend"],
  ["The sun is very hott today.","hott","hot"],["Please clos the door.","clos","close"],["My mother is in the kichen.","kichen","kitchen"],["They play fotball after class.","fotball","football"],
  ["Can you help me, pleese?","pleese","please"],["I like to read a book at nite.","nite","night"],["The birds fly in the skie.","skie","sky"],["It is a beutiful day.","beutiful","beautiful"],
  ["We went to the beech on Friday.","beech","beach"],["She has two sisers.","sisers","sisters"],["He wants to by a new bike.","by","buy"]
];
window.FUN_MADLIB = [
  {t:"יום בפארק",parts:"Today I went to the park with my {0}. We saw a {1} {2}. It was very {3}! Then we ate {4} and went home.",slots:["שם של אדם קרוב","תואר (כמו big, funny)","חיה","תואר (כמו happy, loud)","אוכל"]},
  {t:"המורה החדשה",parts:"Our new teacher is very {0}. She has a {1} bag and she loves to {2}. Every day she brings us {3}. We all think she is {4}.",slots:["תואר","צבע + חפץ","פועל (כמו sing, run)","דבר אחד, ברבים (כמו books)","תואר"]},
  {t:"חג בבית",parts:"At home we {0} together. My {1} makes {2} and I help to {3}. The house smells {4}.",slots:["פועל (כמו cook, sing)","בן משפחה","אוכל","פועל (כמו clean, mix)","תואר (כמו sweet, nice)"]}
];
window.FUN_MARKET = [["apple","🍎",2],["bread","🍞",3],["milk","🥛",1],["banana","🍌",2],["cheese","🧀",4],["tomato","🍅",1],["egg","🥚",1],["pizza","🍕",5],["juice","🧃",2],["cake","🍰",6]];
window.FUN_COMICS = [
  {t:"בחנות",cast:["🧒","🧑‍🍳"],lines:[[0,"Hello! Do you have bread?",["Yes, it is fresh.","No, I am tired.","Blue, please."],0],[1,"How many do you want?",["Two, please.","Monday.","It is red."],0],[0,"How much is it?",["It is six dollars.","It is Tuesday.","I am fine."],0]]},
  {t:"בבית ספר",cast:["👧","👦"],lines:[[0,"Hi! What is your name?",["My name is Dan.","I am five o'clock.","It is a book."],0],[1,"Where is the library?",["It is next to the door.","It is very happy.","Yes, I do."],0],[0,"Thank you!",["You are welcome.","Good night.","I am hungry."],0]]},
  {t:"בטלפון",cast:["📞","🙋"],lines:[[0,"Hello, can I speak to Sam?",["Sure, one moment.","It is a cat.","I like pizza."],0],[1,"Is he home?",["No, he is at school.","Yes, it is blue.","I am a table."],0],[0,"Please tell him I called.",["Okay, I will.","It is Sunday.","He is a dog."],0]]}
];
;
/* ---- js/18ao-fun-games.js ---- */
/* 18ao-fun-games.js: מגרש המשחקים (שלב 15 בתוכנית עבודה 2): טוויסטרים, חידות ובדיחות, בלש מילים, סיפור מצחיק, שוק, קומיקס וחדר בריחה.
   הנתונים: js/data/fun-content.js. החידונים משתמשים ב-startQZ וב-freshPick (כך אין חזרות). תשובה נכונה נותנת כוכב דרך startQZ. אין שעון ואין ציון מפחיד.
   תפזורת, בינגו וינשופי מנחש נמצאים ב-18ap-fun-boards.js. כניסה: אריח בגן המשחקים (showFun). נטען אחרי 18an. */
const FUN_TILES = [["showTwisters()","🌪️","טוויסטרים","קוראים לאט ואחר כך מהר"],["showJokes()","😄","חידות ובדיחות","חידה, בדיחה ופירוש"],["startRiddles()","🧩","חידון חידות","בוחרים תשובה"],
  ["startDetective('odd')","🕵️","בלש: מי לא שייכת?","מוצאים את המילה החריגה"],["startDetective('typo')","🔎","בלש: מילה שנכתבה לא נכון","מוצאים ומתקנים"],["showMadlib(0)","📖","סיפור מצחיק","בוחרים מילים וקוראים"],
  ["startMarket()","🛒","שוק","קונים ושואלים מחיר"],["showComic(0)","💬","קומיקס","מה הדמות אומרת?"],["startEscape()","🚪","חדר בריחה","שלוש חידות פותחות דלת"],
  ["startHangman()","🪹","ינשופי מנחש","בונים קן, בלי תלייה"],["startWordSearch()","🔤","תפזורת","מוצאים מילים בטבלה"],["startBingo()","🎯","בינגו שמיעה","שומעים ומסמנים"]];
/** מסך הכניסה למגרש המשחקים. */
function showFun(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">מגרש המשחקים</span><span></span></div>
    <div class="card">${owlSay("כאן משחקים בשביל הכיף. אין טעויות, יש ניסיונות 🎪")}<div class="tiles" style="margin-top:14px">${FUN_TILES.map(t=>`<button class="tile" style="background:#fff0f5" data-act="${t[0]}"><span class="e">${t[1]}</span><b>${t[2]}</b><span class="hint">${t[3]}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** טוויסטרים: כל אחד עם הקראה לאט ומהר והקלטה עצמית. */
function showTwisters(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showTwisters()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">טוויסטרים</span><span></span></div>
    <div class="card">${owlSay("קוראים לאט, ואז קצת יותר מהר. אם נתקעים זה בסדר, זה בדיוק הכיף 😄")}${FUN_TWISTERS.map(t=>`<div class="card" style="text-align:right;margin:8px 0"><p class="en" style="font-size:1.3em;direction:ltr;text-align:left">${t[0]}</p><p>${t[1]} <span class="hint">· צליל: ${t[2]}</span></p>
      <div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.5),t[0])}">🐢 לאט</button><button class="btn alt" data-act="${act((x)=>speak(x,0.95),t[0])}">🐇 מהר</button>${recBtn(()=>t[0]).replace(' id="recb"',"")}</div></div>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון חידות: בוחרים את התשובה, ואחרי כן מקבלים הסבר. */
function startRiddles(items0){
  const rows=items0||freshPick("fun-riddle",FUN_RIDDLES,Math.min(8,FUN_RIDDLES.length),r=>r[0]);
  const items=rows.map(r=>({show:`<div class="bigword" style="font-size:1.3em">${r[0]}</div>`,opts:[r[1],r[2],r[3]],ans:0,en:true,say:r[0],x:`${r[4]}`,sayAfter:r[1]}));
  startQZ({title:"🧩 חידות",sis:"otiya",again:"startRiddles()",back:"showFun()",items,intro:"קוראים את החידה ובוחרים תשובה. ההסבר בא אחרי."});
}
/** בדיחות: שאלה, ולחיצה מגלה את התשובה והפירוש. */
function showJokes(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showJokes()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">בדיחות</span><span></span></div>
    <div class="card">${owlSay("בדיחות הן משחקי מילים. לא תמיד מצחיק בעברית, אבל מלמד 🙂")}${FUN_JOKES.map(j=>`<details class="card" style="text-align:left;direction:ltr;margin:8px 0"><summary class="en" style="font-size:1.2em"><button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),j[0])}">🔊</button> ${j[0]}</summary>
      <p class="en" style="font-size:1.2em"><b>${j[1]}</b> <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),j[1])}">🔊</button></p><p style="direction:rtl;text-align:right">${j[2]}</p></details>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** בלש מילים: odd = מי לא שייכת, typo = איזו מילה כתובה לא נכון. */
function startDetective(kind){
  let items;
  if(kind==="odd"){ items=freshPick("fun-odd",FUN_ODD,8,r=>r[1]).map(r=>({show:`<p>קבוצה: <b>${r[0]}</b></p><p>איזו מילה לא שייכת?</p>`,opts:[r[1],r[2],r[3],r[4]],ans:0,en:true,say:r[1],x:`<bdi class="en">${r[1]}</bdi> לא שייכת ל${r[0]}.`})); }
  else { items=freshPick("fun-typo",FUN_TYPO,8,r=>r[0]).map(r=>{ const ws=r[0].replace(/[.,!?]/g,"").split(" "), pool=ws.filter(w=>w!==r[1]&&w.length>1); const wrong=pickN(pool,2); if(wrong.length<2) wrong.push("the");
    return {show:`<p class="en" style="font-size:1.4em">${r[0]}</p><p>איזו מילה כתובה לא נכון?</p>`,opts:[r[1],...wrong],ans:0,en:true,x:`נכון: <bdi class="en">${r[2]}</bdi>`,sayAfter:r[0].replace(r[1],r[2])}; }); }
  startQZ({title:kind==="odd"?"🕵️ מי לא שייכת?":"🔎 מילה לא נכונה",sis:"otiya",again:`startDetective('${kind}')`,back:"showFun()",items,intro:"בלשים מסתכלים טוב על המילים."});
}
/** סיפור מצחיק: ממלאים מילים לפי סוג וקוראים את הסיפור בקול. i = מספר הסיפור. */
function showMadlib(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const m=FUN_MADLIB[i%FUN_MADLIB.length]; BACK=`showMadlib(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">סיפור מצחיק: ${m.t}</span><span></span></div>
    <div class="card">${owlSay("כותבים מילה באנגלית לכל שורה, ואז קוראים את הסיפור. ככל שהמילים מוזרות יותר, זה מצחיק יותר 😄")}
    ${m.slots.map((s,k)=>`<p style="text-align:right">${s}:<br><input class="en" id="ml${k}" dir="ltr" maxlength="20" aria-label="${s}" style="font-size:1.2em;padding:8px;border:2px solid #7a5ca8;border-radius:12px;max-width:100%;box-sizing:border-box"></p>`).join("")}
    <div class="row"><button class="btn" data-act="${act((j)=>madlibBuild(j),i)}">📖 לקרוא את הסיפור</button><button class="btn ghost" data-act="${act((j)=>showMadlib(j+1),i)}">סיפור אחר</button></div><div class="msg" id="msg"></div><div id="mlout"></div></div>`;
  window.scrollTo(0,0);
}
/** בונה את הסיפור מהמילים שנכתבו (אותיות בלבד) ומקריא. */
function madlibBuild(i){
  const m=FUN_MADLIB[i%FUN_MADLIB.length]; let txt=m.parts;
  for(let k=0;k<m.slots.length;k++){ const v=(document.getElementById("ml"+k).value||"").replace(/[^A-Za-z' -]/g,"").trim(); if(!v){ setMsg("חסרה מילה בשורה "+(k+1)+" 🙂","soft"); return; } txt=txt.replace("{"+k+"}",v); }
  document.getElementById("mlout").innerHTML=`<p class="en" style="font-size:1.35em;direction:ltr;text-align:left;line-height:1.8">${txt}</p><div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.8),txt)}">🔊 להקשיב</button>${recBtn(()=>txt)}</div>`; speak(txt,0.8); earn(2,true);
}
/** שוק: שואלים מחיר ובוחרים תשובה. בסוף מקליטים שיחה קצרה. */
function startMarket(){
  const items=freshPick("fun-market",FUN_MARKET,6,r=>r[0]).map(r=>{ const p=r[2], good=`It is ${p} ${p===1?"dollar":"dollars"}.`, w1=`It is ${p+3} dollars.`, w2=`It is ${p+1} dollars.`;
    return {show:`<div style="font-size:3em">${r[1]}</div><p class="en" style="font-size:1.3em">How much is the ${r[0]}? <span class="hint">(בשלט: $${p})</span></p>`,opts:[good,w1,w2],ans:0,en:true,say:`How much is the ${r[0]}?`,w:r[0],x:`<bdi class="en">${good}</bdi>`,sayAfter:good}; });
  startQZ({title:"🛒 שוק",sis:"otiya",again:"startMarket()",back:"showFun()",items,intro:"שואלים כמה זה עולה, ובוחרים את המחיר שכתוב בשלט.",
    extra:`<div class="card"><p class="en" style="direction:ltr">How much is the apple? It is two dollars. Thank you!</p><div class="row">${recBtn(()=>"How much is the apple? It is two dollars. Thank you!")}</div><p class="hint">אפשר להקליט את השיחה הקצרה.</p></div>`});
}
/** קומיקס: i = מספר הקומיקס. קוראים את הבועות ובוחרים מה הדמות אומרת. */
function showComic(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const c=FUN_COMICS[i%FUN_COMICS.length]; BACK=`showComic(${i})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">קומיקס: ${c.t}</span><span></span></div>
    <div class="card">${owlSay("קוראים את הבועות, ואז בוחרים מה הדמות השנייה אומרת.")}${c.lines.map(l=>`<div class="row" style="justify-content:${l[0]?"flex-end":"flex-start"}"><span style="font-size:2.2em">${c.cast[l[0]]}</span><span class="card en" style="direction:ltr;margin:4px;padding:8px 14px">${l[1]} <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),l[1])}">🔊</button></span></div>`).join("")}
    <div class="row"><button class="btn" data-act="${act((j)=>comicQuiz(j),i)}">🎯 מה אומרים?</button><button class="btn ghost" data-act="${act((j)=>showComic(j+1),i)}">קומיקס אחר</button></div></div>`;
  window.scrollTo(0,0);
}
/** חידון על הקומיקס: בוחרים את התשובה לכל שורה. */
function comicQuiz(i){
  const c=FUN_COMICS[i%FUN_COMICS.length];
  startQZ({title:"💬 מה אומרים?",sis:"otiya",again:`comicQuiz(${i})`,back:`showComic(${i})`,items:c.lines.map(l=>({show:`<p class="en" style="font-size:1.3em">${c.cast[l[0]]} ${l[1]}</p><p>מה עונים?</p>`,opts:l[2],ans:l[3],en:true,say:l[1],sayAfter:l[2][l[3]],x:`<bdi class="en">${l[2][l[3]]}</bdi>`}))});
}
/** חדר בריחה: שלוש חידות ברצף. אחרי השלישית הדלת נפתחת ויש פרס. */
function startEscape(){
  const rows=freshPick("fun-escape",FUN_RIDDLES,3,r=>r[0]);
  const items=rows.map((r,k)=>({show:`<div style="font-size:2.4em">${"🔒".repeat(3-k)}${"🔓".repeat(k)}</div><div class="bigword" style="font-size:1.25em">${r[0]}</div>`,opts:[r[1],r[2],r[3]],ans:0,en:true,x:r[4],sayAfter:r[1]}));
  startQZ({title:"🚪 חדר בריחה",sis:"otiya",again:"startEscape()",back:"showFun()",items,intro:"שלוש חידות, שלוש מנעולים. תשובה נכונה פותחת מנעול.",onEnd:()=>earn(5,true),extra:`<p style="font-size:3em;text-align:center">🚪✨</p><p style="text-align:center">הדלת נפתחה! +5 ⭐</p>`});
}
;
/* ---- js/18ap-fun-boards.js ---- */
/* 18ap-fun-boards.js: ינשופי מנחש, תפזורת ובינגו שמיעה (שלב 15.3 בתוכנית עבודה 2). המילים נבנות אוטומטית מרשימת הרמה הראשונה (bandWords(0)) בלי מילים שהמורה הסתירה.
   ינשופי מנחש: בונים קן, בלי תלייה ובלי הפסד. תפזורת: לוחצים אותיות ברצף ובודקים. בינגו: שומעים מילה ומסמנים. בסוף מקבלים כוכבים. נטען אחרי 18ao. */
/** מילים פשוטות (4 עד 7 אותיות, אותיות קטנות בלבד) עם פירוש. */
function boardWords(minL,maxL){ return pbWords(0).filter(x=>new RegExp("^[a-z]{"+minL+","+maxL+"}$").test(x.w)); }
let HM=null;
/** ינשופי מנחש: מילה מוסתרת, מנחשים אות אחרי אות. כל טעות מוסיפה זרד לקן (עד 7), ובסוף המילה נחשפת בנחת. */
function startHangman(){
  const x=freshPick("fun-hang",boardWords(4,7),1,y=>y.w)[0]; if(!x){ showFun(); return; }
  HM={w:x.w,he:x.he,got:new Set(),miss:0}; drawHangman();
}
/** מצייר את מסך הניחוש. */
function drawHangman(){
  const done=[...HM.w].every(c=>HM.got.has(c)), lost=HM.miss>=7; BACK="startHangman()";
  const nest="🪹"+"🌿".repeat(HM.miss), letters="abcdefghijklmnopqrstuvwxyz".split("");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">ינשופי מנחש</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay("מנחשים אות אחרי אות. כל טעות מוסיפה זרד לקן שלי, ובסוף יש לי קן חמוד. אין תלייה 🪹")}
    <p style="font-size:2em">${nest}</p><p class="bigword en" style="letter-spacing:.3em;direction:ltr">${[...HM.w].map(c=>HM.got.has(c)||lost?c:"_").join(" ")}</p><p>רמז: ${HM.he}</p>
    ${done||lost?`<p>${done?"יפה! המילה היא":"המילה היא"} <b class="en">${HM.w}</b> <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((w)=>speak(w,0.7),HM.w)}">🔊</button></p><div class="row"><button class="btn" data-act="startHangman()">עוד מילה</button></div>`
    :`<div class="row" style="direction:ltr">${letters.map(c=>`<button class="opt en" style="min-width:44px;min-height:44px" ${HM.got.has(c)?"disabled":""} data-act="${act((l)=>hmPick(l),c)}">${c}</button>`).join("")}</div>`}</div>`;
  if(done) earn(2,true);
}
/** מחיל ניחוש אות. */
function hmPick(c){ HM.got.add(c); if(!HM.w.includes(c)) HM.miss++; drawHangman(); }

let WS=null;
/** תפזורת: טבלה 8 על 8 עם 5 מילים (ימין, למטה או באלכסון). בוחרים אותיות לפי הסדר, ולוחצים "בדיקה". */
function startWordSearch(){
  const N=8, words=freshPick("fun-ws",boardWords(3,6),5,y=>y.w), g=Array.from({length:N},()=>Array(N).fill("")), dirs=[[0,1],[1,0],[1,1]], placed=[];
  words.forEach(x=>{ for(let t=0;t<80;t++){ const d=dirs[Math.floor(Math.random()*3)], r=Math.floor(Math.random()*N), c=Math.floor(Math.random()*N), er=r+d[0]*(x.w.length-1), ec=c+d[1]*(x.w.length-1);
    if(er>=N||ec>=N) continue; if([...x.w].some((ch,k)=>g[r+d[0]*k][c+d[1]*k]&&g[r+d[0]*k][c+d[1]*k]!==ch)) continue;
    [...x.w].forEach((ch,k)=>{ g[r+d[0]*k][c+d[1]*k]=ch; }); placed.push(x); return; } });
  g.forEach(row=>row.forEach((v,c)=>{ if(!v) row[c]="abcdefghilmnoprstu"[Math.floor(Math.random()*18)]; }));
  WS={g,words:placed,sel:[],found:new Set()}; drawWordSearch();
}
/** מצייר את התפזורת. */
function drawWordSearch(){
  const cur=WS.sel.map(([r,c])=>WS.g[r][c]).join(""), all=WS.found.size===WS.words.length; BACK="startWordSearch()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">תפזורת</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay("מוצאים את המילים בטבלה. לוחצים על האותיות לפי הסדר, ואז על 'בדיקה'. המילים הולכות ימינה, למטה או באלכסון למטה.")}
    <div style="display:grid;grid-template-columns:repeat(8,1fr);gap:3px;direction:ltr;max-width:360px;margin:8px auto">${WS.g.map((row,r)=>row.map((ch,c)=>{ const s=WS.sel.some(p=>p[0]===r&&p[1]===c), f=WS.found.has("x"+r+"_"+c);
      return `<button class="opt en" style="min-width:0;min-height:40px;padding:0;${f?"background:#c8f0c8;":s?"background:#ffe28a;":""}" data-act="${act((a,b)=>wsTap(a,b),r,c)}">${ch}</button>`; }).join("")).join("")}</div>
    <p class="en" style="direction:ltr;font-size:1.3em">${cur||"&nbsp;"}</p>
    <div class="row"><button class="btn" data-act="wsCheck()">בדיקה</button><button class="btn ghost" data-act="wsClear()">ניקוי</button></div><div class="msg" id="msg"></div>
    <p>מילים: ${WS.words.map(x=>`<span class="en" style="${WS.found.has(x.w)?"text-decoration:line-through":""}">${x.he}</span>`).join(" · ")}</p>${all?`<p><b>סיימת! +4 ⭐</b></p><div class="row"><button class="btn" data-act="startWordSearch()">תפזורת חדשה</button></div>`:""}</div>`;
}
/** מוסיף אות לבחירה (או מוריד אותה אם נבחרה). */
function wsTap(r,c){ const i=WS.sel.findIndex(p=>p[0]===r&&p[1]===c); if(i>=0) WS.sel.splice(i,1); else WS.sel.push([r,c]); drawWordSearch(); }
/** מנקה את הבחירה. */
function wsClear(){ WS.sel=[]; drawWordSearch(); }
/** בודק אם הבחירה היא מילה מהרשימה. מסמן ירוק ומשמיע. */
function wsCheck(){
  const cur=WS.sel.map(([r,c])=>WS.g[r][c]).join(""), x=WS.words.find(y=>y.w===cur&&!WS.found.has(y.w));
  if(x){ WS.found.add(x.w); WS.sel.forEach(([r,c])=>WS.found.add("x"+r+"_"+c)); WS.sel=[]; speak(x.w,0.7); earn(1,true); if([...WS.found].filter(k=>!k.startsWith("x")).length===WS.words.length) earn(4,true); drawWordSearch(); setMsg(`נמצאה: ${x.w} = ${x.he} 🌟`,"good"); }
  else { WS.sel=[]; drawWordSearch(); setMsg("לא מילה מהרשימה. מנסים שוב 🙂","soft"); }
}
let BG=null;
/** בינגו שמיעה: כרטיס 3 על 3, שומעים מילה ומסמנים אותה. שורה, עמודה או אלכסון = בינגו. */
function startBingo(){
  const pool=freshPick("fun-bingo",boardWords(3,6),12,y=>y.w); if(pool.length<9){ showFun(); return; }
  BG={card:pool.slice(0,9),calls:shuffle(pool.slice(0,9).concat(pool.slice(9))),i:-1,mark:new Set(),won:false}; bingoNext();
}
/** מקריא את המילה הבאה. */
function bingoNext(){ BG.i++; if(BG.i>=BG.calls.length){ BG.i=BG.calls.length-1; } drawBingo(); speak(BG.calls[BG.i].w,0.7); }
/** מצייר את הכרטיס. */
function drawBingo(){
  BG.won=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(l=>l.every(k=>BG.mark.has(k))); BACK="startBingo()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showFun()">→ אחורה</button><span class="hint">בינגו שמיעה</span><span></span></div>
    <div class="card" style="text-align:center">${owlSay("שומעים מילה. אם היא בכרטיס, לוחצים עליה. שורה, עמודה או אלכסון שלמים הם בינגו!")}
    <div class="row"><button class="btn alt" data-act="${act(()=>speak(BG.calls[BG.i].w,0.7))}">🔊 עוד פעם</button><button class="btn ghost" data-act="bingoNext()">מילה הבאה ←</button></div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr;max-width:360px;margin:8px auto">${BG.card.map((x,k)=>`<button class="opt en" style="min-height:64px;${BG.mark.has(k)?"background:#c8f0c8;":""}" data-act="${act((j)=>bingoTap(j),k)}">${x.w}</button>`).join("")}</div><div class="msg" id="msg"></div>
    ${BG.won?`<p style="font-size:1.4em"><b>🎉 בינגו! +5 ⭐</b></p><div class="row"><button class="btn" data-act="startBingo()">משחק חדש</button></div>`:""}</div>`;
}
/** סימון תא: נכון רק אם זו המילה שנשמעה. */
function bingoTap(k){
  const said=BG.calls[BG.i].w, x=BG.card[k];
  if(x.w===said){ BG.mark.add(k); const was=BG.won; drawBingo(); if(BG.won&&!was) earn(5,true); else earn(1,true); setMsg(`${x.w} = ${x.he} 🌟`,"good"); }
  else setMsg("לא המילה שנשמעה. אפשר ללחוץ על 'עוד פעם' 🙂","soft");
}
;
/* ---- js/data/real-english.js ---- */
/* real-english.js: תוכן ל"אנגלית מהחיים" (שלב 16 בתוכנית עבודה 2). נכתב עבור האתר, או מסורתי (נחלת הכלל). נקרא ב-js/18aq-real-english.js.
   REAL_SITUATIONS: {t,e,lines:[[דובר 0/1, אנגלית, עברית]], q:[[מה אומרים (אנגלית), תשובה נכונה, שגויה, שגויה]]}.
   REAL_SPOKEN: [כתוב, המלא, פירוש, דוגמה]. REAL_TEXTS: [סוג, טקסט, שאלה, תשובה נכונה, שגויה, שגויה]. REAL_IDIOMS: [ביטוי, פירוש, דוגמה].
   REAL_ROOTS: [שורש, פירוש, מילים]. REAL_STORY: ספר בהמשכים, REAL_POEMS: שירי ילדים מסורתיים (נחלת הכלל). */
window.REAL_SITUATIONS = [
  {t:"מסעדה",e:"🍽️",lines:[[1,"Hello! A table for two?","שלום! שולחן לשניים?"],[0,"Yes, please.","כן, בבקשה."],[1,"What would you like to drink?","מה תרצו לשתות?"],[0,"Water, please.","מים, בבקשה."],[1,"Here is the menu.","הנה התפריט."]],q:[["What would you like to eat?","I would like a salad, please.","It is Monday.","I am a student."],["Would you like dessert?","No, thank you.","Yes, it is red.","Under the table."],["Here is your bill.","Thank you. Here you are.","I am cold.","It is a nice dog."]]},
  {t:"שדה תעופה",e:"✈️",lines:[[1,"Good morning. Passport, please.","בוקר טוב. דרכון, בבקשה."],[0,"Here you are.","בבקשה."],[1,"Where are you going?","לאן את טסה?"],[0,"I am going to London.","אני טסה ללונדון."],[1,"Enjoy your flight.","טיסה נעימה."]],q:[["Do you have any bags?","Yes, one small bag.","It is Thursday.","I like fish."],["Window or aisle?","Window, please.","Five dollars.","Yes, she is."],["Your gate is number twelve.","Thank you. Where is it?","It is blue.","I am eight."]]},
  {t:"רופא",e:"🩺",lines:[[1,"Hello. What is the problem?","שלום. מה הבעיה?"],[0,"I have a headache.","כואב לי הראש."],[1,"How long have you had it?","כמה זמן זה כואב?"],[0,"Since yesterday.","מאתמול."],[1,"Take this medicine twice a day.","קחי את התרופה פעמיים ביום."]],q:[["Do you have a fever?","No, I do not think so.","It is a table.","In the kitchen."],["Does it hurt here?","Yes, it hurts a lot.","It is green.","I am a doctor."],["Come back in a week.","Okay, thank you.","It is Sunday.","I am hungry."]]},
  {t:"שיחת טלפון",e:"📞",lines:[[0,"Hello, can I speak to Dana?","שלום, אפשר לדבר עם דנה?"],[1,"She is not here. Can I take a message?","היא לא כאן. אפשר להעביר הודעה?"],[0,"Yes. Please ask her to call me.","כן. בבקשה תבקשו שתתקשר אליי."],[1,"What is your number?","מה המספר שלך?"]],q:[["Who is calling, please?","This is Noa.","It is a phone.","Yes, I do."],["Can you speak slowly, please?","Of course.","It is purple.","Under the chair."],["Sorry, wrong number.","No problem.","It is Friday.","I am a pen."]]},
  {t:"קניות",e:"🛍️",lines:[[1,"Can I help you?","אפשר לעזור?"],[0,"I am looking for a blue shirt.","אני מחפשת חולצה כחולה."],[1,"What size are you?","איזו מידה את?"],[0,"Medium. Can I try it on?","בינונית. אפשר למדוד?"],[1,"Of course. The fitting room is there.","בטח. חדר ההלבשה שם."]],q:[["How much is this?","It is twenty dollars.","It is Tuesday.","I am tired."],["Do you have a smaller size?","Yes, one moment.","It is a cat.","At nine."],["Cash or card?","Card, please.","It is cold.","Yes, a dog."]]},
  {t:"ראיון עבודה",e:"💼",lines:[[1,"Please sit down. Tell me about yourself.","שבי בבקשה. ספרי לי על עצמך."],[0,"I am a teacher. I like to work with people.","אני מורה. אני אוהבת לעבוד עם אנשים."],[1,"Why do you want this job?","למה את רוצה את העבודה?"],[0,"I want to learn and to help.","אני רוצה ללמוד ולעזור."]],q:[["What are your strengths?","I am patient and I listen well.","It is a window.","On Monday."],["Do you have any questions?","Yes, when does the job start?","I am blue.","It is a banana."],["Thank you for coming.","Thank you for your time.","It is hot.","I am a book."]]},
  {t:"מלון",e:"🏨",lines:[[1,"Welcome. Do you have a reservation?","ברוכה הבאה. יש הזמנה?"],[0,"Yes, under the name Levi.","כן, על שם לוי."],[1,"Room twelve, for three nights.","חדר שתים עשרה, לשלושה לילות."],[0,"What time is breakfast?","באיזו שעה ארוחת בוקר?"],[1,"From seven to ten.","משבע עד עשר."]],q:[["Is there Wi-Fi in the room?","Yes, the password is on the card.","It is a chair.","Five minutes."],["Can I have a late checkout?","Until twelve, yes.","It is a cat.","I am green."],["Do you need anything else?","No, thank you. Good night.","It is a pen.","Yes, a lion."]]}
];
window.REAL_SPOKEN = [
  ["gonna","going to","הולך ל- (עתיד)","I'm gonna call you later."],["wanna","want to","רוצה ל-","I wanna go home."],["gotta","got to / have to","חייב","I gotta go now."],["kinda","kind of","קצת, די","It's kinda cold today."],
  ["'cause","because","כי","I stayed home 'cause I was sick."],["dunno","do not know","לא יודע","I dunno what to say."],["lemme","let me","תני לי","Lemme see your phone."],["gimme","give me","תן לי","Gimme five minutes."],
  ["lol","laughing out loud","צוחק בקול (בהודעות)","That joke was funny, lol."],["omg","oh my God","אוי ואבוי","Omg, I forgot my keys!"],["btw","by the way","אגב","Btw, I will be late."],["brb","be right back","תכף חוזר","brb, I need water."],
  ["idk","I do not know","אני לא יודעת","idk what to wear."],["thx","thanks","תודה","thx for the help!"],["asap","as soon as possible","מהר ככל האפשר","Send it asap."],["pls","please","בבקשה","pls call me."]
];
window.REAL_TEXTS = [
  ["תווית מוצר","Keep in a cool, dry place. Do not eat after the date on the box.","איפה שומרים את המוצר?","In a cool, dry place","In the sun","In water"],
  ["הוראות הפעלה","Step 1: Press the green button. Step 2: Wait for the light. Step 3: Close the lid.","מה עושים קודם?","Press the green button","Close the lid","Wait for the light"],
  ["שלט בכביש","STOP. No parking. School zone, drive slowly.","מה מבקשים מהנהגים?","To drive slowly","To park here","To drive fast"],
  ["הודעת וואטסאפ","Hi! I am at the door. Can you open? I forgot my key :)","מה הבעיה?","She forgot her key","She is sick","She is late"],
  ["כותרת חדשות","Heavy rain closes roads in the north","מה קרה?","Roads are closed because of rain","The north is hot","A new road opened"],
  ["שלט בחנות","Sale! 30% off all shoes. Today only.","עד מתי ההנחה?","Today only","All week","Next month"],
  ["הודעה בתחנה","The train to Haifa leaves from platform 3 at 9:15.","מאיזה רציף יוצאת הרכבת?","Platform 3","Platform 9","Platform 15"],
  ["מתכון","Mix two eggs and one cup of flour. Add a little milk. Cook for two minutes.","כמה ביצים צריך?","Two","One","Three"]
];
window.REAL_IDIOMS = [
  ["a piece of cake","משהו קל מאוד","The test was a piece of cake."],["break a leg","בהצלחה (לפני הופעה)","Break a leg tonight!"],["it's raining cats and dogs","יורד גשם חזק","Take an umbrella, it's raining cats and dogs."],["once in a blue moon","כמעט אף פעם","We eat out once in a blue moon."],
  ["under the weather","לא מרגיש טוב","I am a bit under the weather."],["hit the books","ללמוד ברצינות","I need to hit the books tonight."],["call it a day","לסיים להיום","Let's call it a day."],["cost an arm and a leg","עולה הון","That car costs an arm and a leg."],
  ["let the cat out of the bag","לגלות סוד בטעות","He let the cat out of the bag."],["spill the beans","לגלות סוד","Come on, spill the beans!"],["the ball is in your court","התור שלך להחליט","I made my offer. The ball is in your court."],["bite the bullet","להתאזר באומץ ולעשות","I had to bite the bullet and go."],
  ["on the same page","מסכימים, מבינים אותו דבר","Are we on the same page?"],["get cold feet","להתחרט ברגע האחרון","He got cold feet before the wedding."],["in the same boat","באותו מצב","We are all in the same boat."],["jump on the bandwagon","להצטרף למשהו פופולרי","Everyone jumped on the bandwagon."],
  ["kill two birds with one stone","שתי מטרות במעשה אחד","I walk to work. It kills two birds with one stone."],["speak of the devil","מדברים עליו והוא מגיע","Speak of the devil! Here he is."],["the best of both worlds","יתרון משני העולמות","Working from home is the best of both worlds."]
];
window.REAL_ROOTS = [
  ["bene","טוב","benefit, benefactor, benevolent"],["mal","רע","malfunction, malicious, malnutrition"],["port","לשאת","transport, import, export, portable"],["spect","להסתכל","inspect, spectator, perspective, respect"],
  ["dict","לומר","predict, dictate, contradict, dictionary"],["scrib / script","לכתוב","describe, prescription, manuscript"],["aud","לשמוע","audience, audio, auditorium"],["vis / vid","לראות","vision, visible, video, evidence"],
  ["duc / duct","להוביל","educate, produce, conduct, introduce"],["pre-","לפני","predict, prepare, previous"],["re-","שוב, אחורה","repeat, return, rewrite"],["un- / in-","לא","unhappy, incorrect, invisible"]
];
window.REAL_STORY = {t:"המפתח האבוד",e:"🗝️",chapters:[
  {t:"פרק 1: הבוקר",en:"Mia wakes up early. She looks for her key, but it is not in her bag. She looks under the bed. No key.",he:"מיה מתעוררת מוקדם. היא מחפשת את המפתח, אבל הוא לא בתיק. היא מחפשת מתחת למיטה. אין מפתח.",q:["Where is the key NOT?","In the bag","On the table","Under the sofa"]},
  {t:"פרק 2: השכן",en:"Mia asks her neighbor, Sam. 'Did you see a small silver key?' Sam thinks. 'No, but I can help you look,' he says.",he:"מיה שואלת את השכן סם. 'ראית מפתח כסוף קטן?' סם חושב. 'לא, אבל אני יכול לעזור לך לחפש,' הוא אומר.",q:["What does Sam say?","I can help you look","I have the key","I am busy"]},
  {t:"פרק 3: הגינה",en:"They look in the garden. A cat sits near the tree. Something shines in the grass next to the cat.",he:"הם מחפשים בגינה. חתול יושב ליד העץ. משהו מבריק בדשא ליד החתול.",q:["Who sits near the tree?","A cat","A dog","Sam"]},
  {t:"פרק 4: הגילוי",en:"It is the key! The cat played with it last night. Mia laughs and says thank you to Sam and to the cat.",he:"זה המפתח! החתול שיחק בו אתמול בלילה. מיה צוחקת ואומרת תודה לסם ולחתול.",q:["Who played with the key?","The cat","Sam","Mia"]},
  {t:"פרק 5: הסוף",en:"Now Mia has a plan. She puts the key on a red string and hangs it by the door. Every morning she smiles when she sees it.",he:"עכשיו למיה יש תוכנית. היא שמה את המפתח על חוט אדום ותולה אותו ליד הדלת. כל בוקר היא מחייכת כשהיא רואה אותו.",q:["Where does Mia hang the key?","By the door","In the garden","In her bag"]}
]};
window.REAL_POEMS = [
  {t:"Twinkle, Twinkle, Little Star",lines:[["Twinkle, twinkle, little star,","נצנצי, נצנצי, כוכב קטן,"],["How I wonder what you are!","איך אני תוהה מה את!"],["Up above the world so high,","למעלה מעל העולם כל כך גבוה,"],["Like a diamond in the sky.","כמו יהלום בשמיים."]]},
  {t:"Humpty Dumpty",lines:[["Humpty Dumpty sat on a wall,","המפטי דמפטי ישב על חומה,"],["Humpty Dumpty had a great fall.","המפטי דמפטי נפל נפילה גדולה."],["All the king's horses and all the king's men","כל סוסי המלך וכל אנשי המלך"],["Couldn't put Humpty together again.","לא הצליחו להרכיב אותו שוב."]]},
  {t:"Jack and Jill",lines:[["Jack and Jill went up the hill","ג'ק וג'יל עלו על הגבעה"],["To fetch a pail of water.","להביא דלי מים."],["Jack fell down and broke his crown,","ג'ק נפל ושבר את ראשו,"],["And Jill came tumbling after.","וג'יל התגלגלה אחריו."]]},
  {t:"Row, Row, Row Your Boat",lines:[["Row, row, row your boat,","חתרו, חתרו, חתרו בסירה,"],["Gently down the stream.","בעדינות במורד הנחל."],["Merrily, merrily, merrily, merrily,","בשמחה, בשמחה, בשמחה, בשמחה,"],["Life is but a dream.","החיים הם רק חלום."]]},
  {t:"Baa, Baa, Black Sheep",lines:[["Baa, baa, black sheep, have you any wool?","מ-ע, מ-ע, כבשה שחורה, יש לך צמר?"],["Yes sir, yes sir, three bags full.","כן אדוני, כן אדוני, שלושה שקים מלאים."],["One for the master, one for the dame,","אחד לאדון, אחד לגברת,"],["And one for the little boy who lives down the lane.","ואחד לילד הקטן שגר בסמטה."]]}
];
;
/* ---- js/18aq-real-english.js ---- */
/* 18aq-real-english.js: אנגלית מהחיים (שלב 16 בתוכנית עבודה 2): שיחות במצבים, אנגלית מדוברת, קריאה מהעולם, ביטויים, שורשים, סיפור בהמשכים ושירי ילדים.
   הנתונים: js/data/real-english.js. חידונים ב-startQZ עם freshPick. אין ציון מפחיד, ובכל מסך קריאה יש הקלטה עצמית (recBtn). כניסה: אריח בגן המשחקים (showReal). נטען אחרי 18ap. */
const REAL_TILES = [["showSituation(0)","🍽️","שיחות במצבים","מסעדה, רופא, טלפון ועוד"],["startSpoken()","💬","אנגלית מדוברת","gonna, wanna, lol"],["startRealRead()","📋","קריאה מהעולם","שלטים, הוראות והודעות"],
  ["showIdioms()","🎭","ביטויים","a piece of cake"],["showRoots()","🌱","שורשים וחלקי מילים","spect, port, dict"],["showStory(0)","📚","סיפור בהמשכים","המפתח האבוד"],["showPoem(0)","🎵","שירי ילדים","שירים מסורתיים"]];
/** מסך הכניסה. */
function showReal(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showGames()">→ לגן המשחקים</button><span class="hint">אנגלית מהחיים</span><span></span></div>
    <div class="card">${owlSay("אנגלית כמו שפוגשים אותה בחוץ: בשיחה, בשלט ובהודעה 🌍")}<div class="tiles" style="margin-top:14px">${REAL_TILES.map(t=>`<button class="tile" style="background:#e9f7ee" data-act="${t[0]}"><span class="e">${t[1]}</span><b>${t[2]}</b><span class="hint">${t[3]}</span></button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
/** כפתור הקראה קטן. */
const realSay=(t)=>`<button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((x)=>speak(x,0.8),t)}">🔊</button>`;
/** שיחה במצב i: קוראים את השורות, מקליטים תפקיד, ואז חידון "מה אומרים?". */
function showSituation(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const n=REAL_SITUATIONS.length, s=REAL_SITUATIONS[i%n]; BACK=`showSituation(${i%n})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">${s.e} ${s.t}</span><span></span></div>
    <div class="card">${owlSay("קוראים את השיחה. אפשר להקליט את התפקיד שלך (השורות הימניות).")}
    ${s.lines.map(l=>`<div class="row" style="justify-content:${l[0]?"flex-start":"flex-end"}"><span class="card en" style="direction:ltr;margin:4px;padding:8px 14px;max-width:85%">${l[1]} ${realSay(l[1])}<br><span class="hint" style="direction:rtl">${l[2]}</span></span></div>`).join("")}
    <div class="row">${recBtn(()=>s.lines.filter(l=>!l[0]).map(l=>l[1]).join(" "))}<button class="btn" data-act="${act((j)=>situationQuiz(j),i%n)}">🎯 מה אומרים?</button></div>
    <div class="row">${REAL_SITUATIONS.map((x,k)=>`<button class="btn ghost" data-act="${act((j)=>showSituation(j),k)}">${x.e}</button>`).join("")}</div><div class="msg" id="msg"></div></div>`;
  window.scrollTo(0,0);
}
/** חידון של המצב: שואלים משפט ובוחרים תשובה מתאימה. */
function situationQuiz(i){
  const s=REAL_SITUATIONS[i];
  startQZ({title:`${s.e} ${s.t}`,sis:"otiya",again:`situationQuiz(${i})`,back:`showSituation(${i})`,items:s.q.map(q=>({show:`<p class="en" style="font-size:1.35em">${q[0]}</p><p>מה עונים?</p>`,opts:[q[1],q[2],q[3]],ans:0,en:true,say:q[0],sayAfter:q[1],x:`<bdi class="en">${q[1]}</bdi>`}))});
}
/** חידון אנגלית מדוברת: מה הצורה המלאה? */
function startSpoken(){
  const rows=freshPick("real-spoken",REAL_SPOKEN,8,r=>r[0]);
  const items=rows.map(r=>({show:`<div class="bigword">${r[0]}</div><p class="en">${r[3]}</p><p>מה הצורה המלאה?</p>`,opts:[r[1],...pickN(REAL_SPOKEN.map(x=>x[1]).filter(h=>h!==r[1]),2)],ans:0,en:true,say:r[3],x:`<bdi class="en">${r[0]} = ${r[1]}</bdi><br>${r[2]}`,sayAfter:r[3]}));
  startQZ({title:"💬 אנגלית מדוברת",sis:"otiya",again:"startSpoken()",back:"showReal()",items,intro:"בדיבור ובהודעות מקצרים. כותבים כך בהודעות, ולא במבחן ולא במכתב רשמי."});
}
/** חידון קריאה מהעולם: טקסט אמיתי קצר ושאלה. */
function startRealRead(){
  const rows=freshPick("real-read",REAL_TEXTS,6,r=>r[1]);
  startQZ({title:"📋 קריאה מהעולם",sis:"otiya",again:"startRealRead()",back:"showReal()",items:rows.map(r=>({show:`<p class="hint">${r[0]}</p><div class="card en" style="font-size:1.3em;direction:ltr;text-align:left">${r[1]}</div><p>${r[2]}</p>`,opts:[r[3],r[4],r[5]],ans:0,en:true,say:r[1],x:`<bdi class="en">${r[3]}</bdi>`}))});
}
/** רשימת ביטויים עם פירוש, והקראה, וחידון. */
function showIdioms(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showIdioms()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">ביטויים</span><span></span></div>
    <div class="card">${owlSay("ביטוי לא מתורגם מילה במילה. המשמעות שונה ממה שכתוב.")}<div class="row"><button class="btn" data-act="idiomQuiz()">🎯 חידון</button></div>
    ${foldList(REAL_IDIOMS.map(r=>`<p style="margin:8px 0"><bdi class="en"><b>${r[0]}</b></bdi> ${realSay(r[0])} = ${r[1]}<br><span class="hint en" style="direction:ltr;display:block">${r[2]}</span></p>`),6,"ביטויים")}</div>`;
  window.scrollTo(0,0);
}
/** חידון ביטויים: מה המשמעות? */
function idiomQuiz(){
  const rows=freshPick("real-idiom",REAL_IDIOMS,8,r=>r[0]);
  startQZ({title:"🎭 ביטויים",sis:"otiya",again:"idiomQuiz()",back:"showIdioms()",items:rows.map(r=>({show:`<div class="bigword" style="font-size:1.4em">${r[0]}</div><p class="en">${r[2]}</p><p>מה המשמעות?</p>`,opts:[r[1],...pickN(REAL_IDIOMS.map(x=>x[1]).filter(h=>h!==r[1]),2)],ans:0,say:r[2],x:`${r[0]} = ${r[1]}`}))});
}
/** שורשים וחלקי מילים, עם חידון "איזה שורש?". */
function showRoots(){
  if(window.speechSynthesis) speechSynthesis.cancel(); BACK="showRoots()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">שורשים</span><span></span></div>
    <div class="card">${owlSay("מילה ארוכה היא לפעמים חלקים. מכירים את החלק, מנחשים את המילה. כך עוזרים במילים נדירות בפסיכומטרי.")}<div class="row"><button class="btn" data-act="rootQuiz()">🎯 חידון</button></div>
    ${REAL_ROOTS.map(r=>`<p style="margin:8px 0"><bdi class="en"><b>${r[0]}</b></bdi> = ${r[1]}<br><span class="en hint" style="direction:ltr;display:block">${r[2]}</span></p>`).join("")}</div>`;
  window.scrollTo(0,0);
}
/** חידון שורשים: מה הפירוש של החלק? */
function rootQuiz(){
  const rows=freshPick("real-root",REAL_ROOTS,8,r=>r[0]);
  startQZ({title:"🌱 שורשים",sis:"otiya",again:"rootQuiz()",back:"showRoots()",items:rows.map(r=>({show:`<div class="bigword">${r[0]}</div><p class="en">${r[2]}</p><p>מה פירוש החלק?</p>`,opts:[r[1],...pickN(REAL_ROOTS.map(x=>x[1]).filter(h=>h!==r[1]),2)],ans:0,say:r[2].split(",")[0],x:`${r[0]} = ${r[1]}`}))});
}
/** פרק ch של הסיפור בהמשכים: קוראים, מקשיבים, מקליטים, ועונים על שאלה. */
function showStory(ch){
  if(window.speechSynthesis) speechSynthesis.cancel(); const S=REAL_STORY, n=S.chapters.length, c=S.chapters[ch%n]; BACK=`showStory(${ch%n})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">${S.e} ${S.t} · ${c.t}</span><span></span></div>
    <div class="card">${owlSay("קוראים את הפרק. אפשר להקשיב, להקליט, ולראות תרגום אחרי שמנסים לבד.")}<p class="en" style="font-size:1.4em;line-height:1.9;direction:ltr;text-align:left">${c.en}</p>
    <div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.8),c.en)}">🔊 להקשיב</button>${recBtn(()=>c.en)}</div>
    <details style="margin:8px 0"><summary>תרגום</summary><p>${c.he}</p></details>
    <div class="row"><button class="btn" data-act="${act((j)=>storyQ(j),ch%n)}">🎯 שאלה</button>${ch%n+1<n?`<button class="btn ghost" data-act="${act((j)=>showStory(j+1),ch%n)}">הפרק הבא ←</button>`:""}${ch%n>0?`<button class="btn ghost" data-act="${act((j)=>showStory(j-1),ch%n)}">→ הפרק הקודם</button>`:""}</div></div>`;
  window.scrollTo(0,0);
}
/** שאלת הבנה בסוף הפרק. */
function storyQ(ch){
  const c=REAL_STORY.chapters[ch], q=c.q;
  startQZ({title:`${REAL_STORY.e} ${c.t}`,sis:"otiya",again:`storyQ(${ch})`,back:`showStory(${ch})`,items:[{show:`<p class="en" style="font-size:1.3em">${q[0]}</p>`,opts:[q[1],q[2],q[3]],ans:0,en:true,x:`<bdi class="en">${q[1]}</bdi>`}]});
}
/** שיר ילדים i: שורה אחרי שורה עם פירוש, הקראה והקלטה. */
function showPoem(i){
  if(window.speechSynthesis) speechSynthesis.cancel(); const n=REAL_POEMS.length, p=REAL_POEMS[i%n]; BACK=`showPoem(${i%n})`;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showReal()">→ אחורה</button><span class="hint">🎵 ${p.t}</span><span></span></div>
    <div class="card">${owlSay("שיר מסורתי מהעולם. קוראים שורה אחרי שורה, וקצת לאט.")}${p.lines.map(l=>`<p style="margin:10px 0"><span class="en" style="font-size:1.35em;direction:ltr;display:block;text-align:left">${l[0]} ${realSay(l[0])}</span><span class="hint">${l[1]}</span></p>`).join("")}
    <div class="row"><button class="btn alt" data-act="${act((x)=>speak(x,0.7),p.lines.map(l=>l[0]).join(" "))}">🔊 כל השיר</button>${recBtn(()=>p.lines.map(l=>l[0]).join(" "))}</div>
    <div class="row">${REAL_POEMS.map((x,k)=>`<button class="btn ghost" data-act="${act((j)=>showPoem(j),k)}">${k+1}</button>`).join("")}</div></div>`;
  window.scrollTo(0,0);
}
