/* texts-answer-fixes.js: מסיחים (תשובות שגויות) ארוכים וסבירים יותר בשאלות הבנה, כדי שהתשובה הנכונה לא תהיה תמיד הארוכה ביותר.
   נטען אחרי כל קבצי הטקסטים. מחליף רק שאלה שהתשובה הנכונה שלה זהה למצופה, ולכן בטוח גם אם הטקסט השתנה.
   מבנה: {id: מזהה הטקסט, q: נוסח השאלה, correct: התשובה הנכונה, opts: רשימת האפשרויות החדשה}. */
(function(){
 const FIX = [
{
"id": "w1b",
"q": "מה סת' כנראה יעשה אחרי שיקרא את ההודעה?",
"correct": "יביא ספר עבה ועט וייפגש איתם",
"opts": [
"יביא ספר עבה ועט וייפגש איתם",
"ילך לישון מוקדם בלי לענות",
"יסע לבנק לבד בלי לספר לאף אחד"
]
},
{
"id": "w2b",
"q": "למה כתוב 'be soft and do not rush' על הכלב?",
"correct": "כי הוא ביישן ואפשר להפחיד אותו",
"opts": [
"כי הוא ביישן ואפשר להפחיד אותו",
"כי הוא ישן כל היום ולא רוצים להעיר אותו",
"כי הוא נושך כל מי שמתקרב אליו"
]
},
{
"id": "w2c",
"q": "מה צריך בשביל הסרטן?",
"correct": "מיכל וחול רטוב",
"opts": [
"מיכל וחול רטוב",
"כלוב גדול עם סורגים",
"גן קטן עם פרחים"
]
},
{
"id": "w2e",
"q": "מה זה crust?",
"correct": "קצה של לחם",
"opts": [
"קצה של לחם",
"ברווז קטן שגר ליד הבריכה",
"בוץ שנדבק לנעליים"
]
},
{
"id": "w5e",
"q": "מה מצב הרוח בשיר?",
"correct": "שמח וצוהל",
"opts": [
"שמח וצוהל",
"עצוב ושקט, כמו ערב של געגוע",
"כועס ורעשני, כמו סערה"
]
},
{
"id": "w6c",
"q": "מה קרה בסוף?",
"correct": "אף אחד לא לעג לטים יותר",
"opts": [
"אף אחד לא לעג לטים יותר",
"טים הפסיד והלך הביתה בוכה",
"המרוץ בוטל בגלל הגשם"
]
},
{
"id": "w8f",
"q": "מה הילדה מרגישה בסוף השיר?",
"correct": "רגועה ובטוחה",
"opts": [
"רגועה ובטוחה",
"מפחדת מהחושך ורוצה לברוח",
"כועסת על ההורים ועל הלילה"
]
},
{
"id": "a9b",
"q": "איזה משפט חסר במקום הסימן ❓?",
"correct": "Make four small holes in the sauce and crack an egg in each hole.",
"opts": [
"Make four small holes in the sauce and crack an egg in each hole.",
"Throw away the sauce and start again from the beginning.",
"Eat the eggs with a spoon before they are ready."
]
},
{
"id": "b2a",
"q": "למה הסרטן ישב עצוב וכועס בסוף?",
"correct": "כי חיכה, והחזיר לקח את השזיף",
"opts": [
"כי חיכה, והחזיר לקח את השזיף",
"כי השזיף היה חמוץ מדי לאכול",
"כי נגמרה הרוח ולא היה מי שיעזור"
]
},
{
"id": "b6a",
"q": "מה העורבני הבין בסוף?",
"correct": "שגם תועלת חשובה, לא רק יופי",
"opts": [
"שגם תועלת חשובה, לא רק יופי",
"שהוא יודע לעוף יותר טוב מכולם",
"שהעגור הוא ציפור מכוערת"
]
},
{
"id": "b6b",
"q": "מה קורה כשחם לנו מדי?",
"correct": "העור נעשה לח (מזיעים)",
"opts": [
"העור נעשה לח (מזיעים)",
"רועדים חזק כדי להתחמם",
"נרדמים כדי לנוח"
]
},
{
"id": "b6c",
"q": "מה עזר ללילי יותר מכל?",
"correct": "האדיבות והאמון של המורה",
"opts": [
"האדיבות והאמון של המורה",
"ספרים קלים לקריאה",
"שיעורי בית כל יום"
]
},
{
"id": "c9c",
"q": "איזה משפט חסר במקום הסימן ❓?",
"correct": "So if you want to keep bread fresh, store it at room temperature for a day or two, or put it in the freezer.",
"opts": [
"So if you want to keep bread fresh, store it at room temperature for a day or two, or put it in the freezer.",
"So if you want to keep bread fresh, put it in the fridge for a whole week.",
"So bread is always best when it is very old and hard."
]
},
{
"id": "c10c",
"q": "מה אפשר להבין על הילה?",
"correct": "היא רוצה להתחיל ללמוד אנגלית ובודקת אם הקורס מתאים",
"opts": [
"היא רוצה להתחיל ללמוד אנגלית ובודקת אם הקורס מתאים",
"היא כבר מורה לאנגלית ותלמד אחרים",
"היא רוצה לבטל את הקורס שהתחילה"
]
},
{
"id": "c12e",
"q": "Why does the writer say that few individuals traveled the entire distance?",
"correct": "Because goods passed from one trader to the next",
"opts": [
"Because goods passed from one trader to the next",
"Because the road was closed to travelers",
"Because silk was too heavy to carry far"
]
},
{
"id": "c12g",
"q": "What can be inferred about growing food in cities?",
"correct": "Expensive land makes it harder to compete with farms",
"opts": [
"Expensive land makes it harder to compete with farms",
"It is always cheaper than traditional farming",
"It needs no space or water at all"
]
},
{
"id": "c13f",
"q": "'gradually' means...",
"correct": "slowly, step by step",
"opts": [
"slowly, step by step",
"suddenly, all at once",
"never, even after many years"
]
},
{
"id": "w4a",
"q": "למה החלזון חולם שהוא מהיר?",
"correct": "כי בחיים האמיתיים הוא איטי מאוד",
"opts": [
"כי בחיים האמיתיים הוא איטי מאוד",
"כי הוא רוצה לישון כל היום",
"כי הוא פוחד מהגשם ומהרוח"
]
},
{
"id": "w4b",
"q": "איך אפשר לדעת שזואי נהנית בטיול?",
"correct": "היא כותבת שהיא אוהבת אותו ולא רוצה לחזור הביתה",
"opts": [
"היא כותבת שהיא אוהבת אותו ולא רוצה לחזור הביתה",
"היא בוכה ורוצה לחזור הביתה מהר",
"היא נשארת בבית ולא יוצאת לשום מקום"
]
},
{
"id": "w4c",
"q": "'thin' means...",
"correct": "not wide or thick",
"opts": [
"not wide or thick",
"very big and heavy",
"hot and dry"
]
},
{
"id": "w4e",
"q": "איך אפשר לדעת שפיי וטרוי חברים טובים?",
"correct": "הם מסכימים ומכינים אחד לשני אוכל ושתייה",
"opts": [
"הם מסכימים ומכינים אחד לשני אוכל ושתייה",
"הם רבים על הכול ולא מסכימים",
"הם לא מדברים אחד עם השני כבר ימים"
]
},
{
"id": "b4a",
"q": "מה אפשר להבין על האווז?",
"correct": "הוא אדיב ועוזר גם למי שהוא לא מכיר",
"opts": [
"הוא אדיב ועוזר גם למי שהוא לא מכיר",
"הוא פחדן ולא רוצה לעזור לאף אחד",
"הוא רוצה לקחת את הכובע לעצמו"
]
},
{
"id": "b4c",
"q": "איך אפשר לדעת שמו רוצה שג'ואן תבוא?",
"correct": "הוא כותב לה לבוא ומתכנן מה יעשו יחד",
"opts": [
"הוא כותב לה לבוא ומתכנן מה יעשו יחד",
"הוא כותב שהוא עצוב ורוצה להיות לבד",
"הוא מבקש מג'ואן כסף ולא רוצה שתבוא"
]
},
{
"id": "pt2",
"q": "איך אפשר לדעת שמג ופיט חברים?",
"correct": "הם נפגשים ועושים הרבה דברים יחד",
"opts": [
"הם נפגשים ועושים הרבה דברים יחד",
"הם רבים הרבה ולא מדברים",
"הם לא מכירים אחד את השני בכלל"
]
},
{
"id": "pt4",
"q": "מה אפשר להבין על ג'ו?",
"correct": "הוא רוצה לפנק את פיי באוכל ובתה",
"opts": [
"הוא רוצה לפנק את פיי באוכל ובתה",
"הוא כועס על פיי ולא רוצה לראות אותה",
"הוא לא רוצה לחלוק את האוכל עם אף אחד"
]
},
{
"id": "pt5",
"q": "מה אפשר להבין על גן החיות?",
"correct": "אפשר לעשות בו הרבה דברים נעימים",
"opts": [
"אפשר לעשות בו הרבה דברים נעימים",
"הוא מפחיד ולכן לא כדאי ללכת אליו",
"הוא סגור ואי אפשר להיכנס"
]
},
{
"id": "e10a",
"q": "'gradually' means...",
"correct": "slowly, step by step",
"opts": [
"slowly, step by step",
"suddenly, all at once",
"never, not even a little"
]
},
{
"id": "g12a",
"q": "Why might self-reports about happiness be unreliable?",
"correct": "People may answer differently depending on how they feel that day",
"opts": [
"People may answer differently depending on how they feel that day",
"People always lie on purpose in every survey",
"Surveys have far too many questions to answer"
]
}
];
 (window.TEXTS||[]).forEach(T=>{ (T.q||[]).forEach(q=>{
   const f=FIX.find(x=>x.id===T.id && x.q===q[1] && Array.isArray(q[2]) && q[2][q[3]]===x.correct);
   if(f && f.opts.length===q[2].length && f.opts[q[3]]===f.correct) q[2]=f.opts.slice();
 }); });
})();
