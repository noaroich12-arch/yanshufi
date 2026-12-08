/* pron-pairs.js: זוגות מילים שנבדלים בצליל שקשה לדוברי עברית וערבית (שלב 7.2 ו-7.3 בתוכנית עבודה 2).
   הם נכנסים ל-EXTRA_PAIRS (דרך MORE_EXTRA_PAIRS ב-19-boot), ולכן מופיעים במשחק "מילים דומות" ובכרטיס "זה נשמע כמו".
   שורה = סוג|מילה א|פירוש א|מילה ב|פירוש ב. לכל סוג יש הסבר קצר בעברית פשוטה (CLASS_NOTE, {a} ו-{b} מוחלפות במילים).
   הסוגים: ths th/s, tht th/t, thf th/f, thd th/d, wv, rl, pb, shch, chj, h0 (h שקטה או לא), ng, sz, fv, dt (סוף מילה: קול או לא), i, u, e, a.
   הקורא: נטען אחרי vowel-pairs-station.js, כי הוא מגדיר את MORE_EXTRA_PAIRS מחדש. */
(function(){
  const CLASS_NOTE = {
    ths:"ב-{a} יש th: הלשון יוצאת קצת בין השיניים והאוויר נושף. ב-{b} יש s: הלשון נשארת מאחורי השיניים.",
    tht:"ב-{a} יש th: הלשון בין השיניים. ב-{b} יש t: הלשון נוגעת בחך, בלי נשיפה בין השיניים.",
    thf:"ב-{a} יש th: הלשון בין השיניים. ב-{b} יש f: השיניים העליונות נוגעות בשפה התחתונה.",
    thd:"ב-{a} יש th רכה: הלשון בין השיניים והקול רוטט. ב-{b} יש d: הלשון נוגעת בחך.",
    wv:"ב-{a} יש w: השפתיים מתעגלות כמו ב-ו׳ ערבית, בלי שיניים. ב-{b} יש v: השיניים העליונות נוגעות בשפה התחתונה.",
    rl:"ב-{a} ו-{b} שני צלילים שונים: r הלשון מתקפלת אחורה ולא נוגעת בחך, ו-l הלשון נוגעת בחך מאחורי השיניים.",
    pb:"ב-{a} ו-{b} ההבדל הוא p מול b: ב-p יוצא פוף של אוויר, וב-b הקול רוטט מההתחלה. אפשר להניח יד על הצוואר וגם נייר מול הפה.",
    shch:"ב-sh האוויר זורם בלי עצירה (שׁ), וב-ch יש עצירה קטנה ואז שחרור (צ׳). ההבדל בין {a} ל-{b}.",
    chj:"ב-ch אין קול (צ׳), וב-j יש קול רוטט (ג׳). ההבדל בין {a} ל-{b}.",
    h0:"ב-h נושפים אוויר, ובלי h המילה מתחילה מיד בתנועה. ההבדל בין {a} ל-{b}.",
    ng:"ב-ng הצליל בא מהגרון והלשון לא נוגעת בשיניים, ובלי g נשמעת n רגילה. ההבדל בין {a} ל-{b}.",
    sz:"ב-s האוויר יוצא בלי קול, וב-z (או s שנשמעת z) הקול רוטט. ההבדל בין {a} ל-{b}.",
    fv:"ב-f אין קול, וב-v יש קול רוטט. בשניהם השיניים העליונות נוגעות בשפה התחתונה. ההבדל בין {a} ל-{b}.",
    dt:"ההבדל בין {a} ל-{b} הוא הצליל האחרון: עיצור עם קול (b, d, g) מול בלי קול (p, t, k). באנגלית זה משנה את המילה, ולכן לא מחליפים.",
    i:"ב-{a} יש i קצרה, כמו כסרה בערבית. ב-{b} יש ee או ea ארוכה, כמו ياء. קצר מול ארוך.",
    u:"ב-{a} יש u קצרה (אֻ). ב-{b} יש oo ארוכה (אוּ), כמו واو. קצר מול ארוך.",
    e:"ב-{a} יש a כמו ב-app, וב-{b} יש e כמו ב-elephant. בעברית אין הבדל בין השתיים, ובאנגלית זה משנה מילה.",
    a:"ב-{a} יש a כמו ב-app, וב-{b} יש u כמו ב-umbrella. בעברית נוטים לשמוע אותן אותו דבר."
  };
  const RAW = `
ths|think|לחשוב|sink|כיור
ths|thick|עבה|sick|חולה
ths|thank|להודות|sank|שקע
ths|path|שביל|pass|לעבור
ths|mouth|פה|mouse|עכבר
ths|math|מתמטיקה|mass|מסה
tht|three|שלוש|tree|עץ
tht|thin|דק|tin|פח
tht|thought|חשב|taught|לימד
tht|bath|אמבטיה|bat|עטלף
thf|three|שלוש|free|חופשי
thf|thin|דק|fin|סנפיר
thf|thank|להודות|frank|גלוי לב
thd|they|הם|day|יום
thd|then|אז|den|מאורה
thd|though|אף על פי ש|dough|בצק
wv|west|מערב|vest|אפוד
wv|wine|יין|vine|גפן
wv|wet|רטוב|vet|וטרינר
wv|worse|גרוע יותר|verse|בית שיר
wv|wail|ליילל|veil|רעלה
rl|right|ימין, נכון|light|אור
rl|rock|סלע|lock|מנעול
rl|read|לקרוא|lead|להוביל
rl|row|שורה|low|נמוך
rl|rice|אורז|lice|כינים
rl|rate|קצב|late|מאוחר
rl|fry|לטגן|fly|לעוף
rl|pray|להתפלל|play|לשחק
rl|grass|דשא|glass|כוס
rl|crowd|קהל|cloud|ענן
pb|pat|ללטף|bat|עטלף
pb|pig|חזיר|big|גדול
pb|pack|לארוז|back|גב
pb|park|פארק|bark|לנבוח
pb|pull|למשוך|bull|שור
pb|pie|פשטידה|buy|לקנות
pb|peach|אפרסק|beach|חוף
pb|pear|אגס|bear|דוב
pb|cap|כובע מצחייה|cab|מונית
shch|ship|ספינה|chip|צ׳יפס
shch|shoe|נעל|chew|ללעוס
shch|sheep|כבשה|cheap|זול
shch|shin|שוק|chin|סנטר
shch|wash|לשטוף|watch|שעון, לצפות
shch|cash|מזומן|catch|לתפוס
chj|cheap|זול|jeep|ג׳יפ
chj|choke|להיחנק|joke|בדיחה
chj|chunk|גוש|junk|זבל
chj|rich|עשיר|ridge|רכס
chj|batch|מנה, אצווה|badge|תג
h0|hair|שיער|air|אוויר
h0|hat|כובע|at|ב-, אצל
h0|heat|חום|eat|לאכול
h0|hit|להכות|it|זה
h0|hand|יד|and|ו-
h0|hill|גבעה|ill|חולה
h0|high|גבוה|eye|עין
ng|sing|לשיר|sin|חטא
ng|thing|דבר|thin|דק
ng|long|ארוך|lawn|מדשאה
ng|wing|כנף|win|לנצח
ng|song|שיר|son|בן
ng|bang|לדפוק|ban|לאסור
sz|bus|אוטובוס|buzz|זמזום
sz|rice|אורז|rise|לעלות
sz|price|מחיר|prize|פרס
sz|ice|קרח|eyes|עיניים
sz|sue|לתבוע|zoo|גן חיות
fv|very|מאוד|ferry|מעבורת
fv|vine|גפן|fine|טוב, קנס
fv|vat|חבית|fat|שמן
fv|leave|לעזוב|leaf|עלה
fv|save|להציל|safe|בטוח
fv|vast|עצום|fast|מהיר
dt|bad|רע|bat|עטלף
dt|bed|מיטה|bet|הימור
dt|pig|חזיר|pick|לבחור
dt|bag|תיק|back|גב
dt|dog|כלב|dock|רציף
dt|lid|מכסה|lit|הודלק
dt|cab|מונית|cap|כובע מצחייה
dt|seed|זרע|seat|מושב
dt|rope|חבל|robe|חלוק
dt|wide|רחב|white|לבן
i|ship|ספינה|sheep|כבשה
i|sit|לשבת|seat|מושב
i|bit|קצת|beat|לנצח
i|live|לגור|leave|לעזוב
i|fill|למלא|feel|להרגיש
i|hill|גבעה|heal|לרפא
i|slip|להחליק|sleep|לישון
i|chip|צ׳יפס|cheap|זול
u|full|מלא|fool|טיפש
u|pull|למשוך|pool|בריכה
e|bad|רע|bed|מיטה
e|bat|עטלף|bet|הימור
e|sat|ישב|set|סט
e|had|היה לו|head|ראש
e|beg|להתחנן|bag|תיק
e|man|איש|men|גברים
a|cap|כובע מצחייה|cup|כוס
a|hat|כובע|hut|בקתה
a|ran|רץ|run|לרוץ
a|back|גב|buck|דולר, זכר איל
a|cat|חתול|cut|לחתוך
a|bat|עטלף|but|אבל
  `;
  const have = (list, p) => list.some(x => (x.a === p.a && x.b === p.b) || (x.a === p.b && x.b === p.a));
  const out = (window.MORE_EXTRA_PAIRS = window.MORE_EXTRA_PAIRS || []), M = (window.MORE_SENT_HE = window.MORE_SENT_HE || {});
  RAW.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    const [cls, a, ah, b, bh] = l.split("|");
    const p = {a, ah, b, bh, note: CLASS_NOTE[cls].replace(/\{a\}/g, a).replace(/\{b\}/g, b), pron: cls};
    if (cls === "rl" && (a === "read" || b === "read")) p.noHear = false;
    if (!have(out, p)) out.push(p);
    if (!M[a.toLowerCase()]) M[a.toLowerCase()] = ah; if (!M[b.toLowerCase()]) M[b.toLowerCase()] = bh;
  });
})();
