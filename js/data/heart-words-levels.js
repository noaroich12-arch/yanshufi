/* מילות לב נוספות: 7 יחידות חדשות שמתפזרות בין התחנות (שלב 2.1 בתוכנית העבודה).
   כל יחידה יושבת אחרי יחידה קיימת (שדה after), במקום שבו כל מה שהיא דורשת כבר נלמד.
   תוכן היחידות: heart-words-a.js (4-6), heart-words-b.js (7-8), heart-words-c.js (9-10).
   חייב להיטען אחרי vowel-pairs-station.js, כי הוא קובע את NEW_LEVELS מחדש. */
window.NEW_LEVELS = (window.NEW_LEVELS || []).concat([
 {id:"heart4",  world:2, title:"❤️ מילים שזוכרים בעל פה 4",  key:"❤️", after:"heart1"},
 {id:"heart5",  world:3, title:"❤️ מילים שזוכרים בעל פה 5",  key:"❤️", after:"r3"},
 {id:"heart6",  world:4, title:"❤️ מילים שזוכרים בעל פה 6",  key:"❤️", after:"heart2"},
 {id:"heart7",  world:5, title:"❤️ מילים שזוכרים בעל פה 7",  key:"❤️", after:"r5"},
 {id:"heart8",  world:6, title:"❤️ מילים שזוכרים בעל פה 8",  key:"❤️", after:"r6"},
 {id:"heart9",  world:7, title:"❤️ מילים שזוכרים בעל פה 9",  key:"❤️", after:"r7"},
 {id:"heart10", world:8, title:"❤️ מילים שזוכרים בעל פה 10", key:"❤️", after:"heart3"}
]);

/* תרגום למילים שמופיעות במשפטים של היחידות החדשות (ולא ברשימות המילים): צורות רבים, גוף שלישי ושמות */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
 kids:"ילדים",rides:"רוכב",keys:"מפתחות",gets:"מקבל, מביא",band:"להקה",sits:"יושב",sweets:"ממתקים",cooked:"בישלנו, בישל",
 jess:"ג׳ס",jan:"ג׳ן",jack:"ג׳ק",wants:"רוצה",sings:"שר"
});

/* חוק קצר (שורה אחת) לכל יחידה; ההסבר המלא נמצא בשדה rule של היחידה */
Object.assign(window.RULE_SHORT = window.RULE_SHORT || {}, {
 heart4:"מילים קטנות ושימושיות. ב-*put* האות u נשמעת אוּ, וב-*is* האות s נשמעת ז.",
 heart5:"ב-*old* ו-*cold* האות o אומרת את שמה (אוֹ), גם בלי e קסומה בסוף.",
 heart6:"ב-*great* הצמד ea נשמע אֵיי, וב-*money* האות o נשמעת אַ.",
 heart7:"ב-*door* ו-*four* הצליל הוא or, וב-*touch* הצמד ou נשמע אַ.",
 heart8:"פעלים שהעבר שלהם נראה אחרת: *go* ← *went*. קוראים רגיל וזוכרים שזה עבר.",
 heart9:"מילים ארוכות: מפרקים לחלקים קטנים, כמו *every + one*.",
 heart10:"ב-*thought* ו-*through* הצמד ough נשמע אחרת בכל מילה. לומדים כל אחת בנפרד."
});
