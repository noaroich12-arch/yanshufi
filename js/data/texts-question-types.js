/* שלב 3.2 ו-3.3: שאלות מסוגים חדשים בסוף הטקסטים (הקוד שמציג אותן: js/14c-question-types.js).
   TF: נכון/לא נכון. כל פריט [משפט, נכון?, קטע מהטקסט שמראה את התשובה]. אחרי תשובה נכונה מבקשים ללחוץ על המשפט שמכיל את הקטע.
   ORD: סידור משפטים. כל פריט [מזהה, מספרי משפטים לפי הסדר (מ-0)]. המשפטים עצמם נלקחים מהטקסט.
   GAP: משפט חסר. כל פריט [מזהה, מספר המשפט שמוסר, אפשרות שגויה, אפשרות שגויה].
   נטען אחרי texts-inference.js. הקטע חייב להופיע בדיוק במשפט אחד (נבדק בבדיקת התוכן). */
(function(){
  const TF = {
    w0b:[["אבא נמצא אצל הווטרינר עם הכלב.",true,"at the vet"]],
    w0c:[["בתיק יש מפה.",true,"a map"]],
    w0e:[["הגורים של השועל ישנים הרבה.",true,"nap a lot"]],
    w0f:[["בשיר מבקשים מהגור לקפוץ על השטיח.",true,"hop on the rug"]],
    b0b:[["לחזיר יש מאוורר.",false,"no fan"]],
    w1b:[["ג'וש ביקש מסת' להביא ספר דק.",false,"thick book"]],
    w1c:[["במתכון שמים נקניק על הלחמנייה.",true,"ham on the bun"]],
    w1e:[["הקליפה של הביצה עבה מאוד.",false,"shell is thin"]],
    w1f:[["המלך שר שירים.",true,"king sings"]],
    w2b:[["הכלב אבד ברחוב אלם.",true,"elm street"]],
    w2d:[["הזרע מתפצל אחרי עשר שנים.",false,"in ten days"]],
    b2a:[["הסרטן הצליח לקטוף את השזיף בקפיצה.",false,"can not grab it"]],
    b2b:[["לראשן יש רגליים כשהוא בוקע מהביצה.",false,"no legs"]],
    w3c:[["צריך כף וצלחת.",true,"a plate and a spoon"]],
    w4a:[["החלזון זריז ומהיר.",false,"it is slow"]],
    w4b:[["זואי ואבא נוסעים ברכבת.",true,"take the train"]],
    w4c:[["על הירח יש גשם ורוח.",false,"no rain, no wind"]],
    w4d:[["הכניסה לילדים בחינם.",true,"free for kids"]],
    w4e:[["פיי אוהבת שלג, אבל קר לה באצבעות הרגליים.",true,"my toes feel like ice"]],
    b4a:[["העז יודעת לשחות.",false,"goat can not swim"]],
    b4b:[["הזרע צריך חול כדי לגדול.",false,"mud, rain, and light"]],
    b4c:[["בבית החדש של מו יש גג כחול.",true,"blue roof"]],
    w5b:[["ינשוף יכול להסתובב עם העיניים.",false,"can not turn its eyes"]],
    w5e:[["הפרה והעכברה ישבו על תל.",true,"sat on a mound"]],
    w6a:[["היא הגיעה לבית הספר באוטובוס.",false,"missed the bus"]],
    w6b:[["מכסים את הזרע באדמה בעדינות.",true,"cover it gently"]],
    b6b:[["הגוף שומר על טמפרטורה של כ-37 מעלות.",true,"37 degrees"]],
    w7c:[["מתבגרים צריכים פחות שינה ממבוגרים.",false,"teenagers need even more"]],
    b7a:[["השמש ניצחה את הרוח.",true,"the sun had won"]],
    w8b:[["בעיר אין חיות בר בכלל.",false,"cities are full of wildlife"]],
    w8f:[["בשיר הלילה ארוך והבית ישן.",true,"the night is long"]],
    b8b:[["אור הוא הדבר המהיר ביותר ביקום.",true,"fastest thing"]],
    pt1:[["על הקרס יש לחם.",true,"a loaf on the hook"]],
    pt2:[["מג ופיט הולכים לגן החיות.",true,"go to the zoo"]],
    pt3:[["ניל ורה נפגשים ליד האלון.",true,"by the oak"]],
    pt4:[["לג'ו יש תה בשביל פיי.",true,"i have tea"]],
    pt5:[["בגן החיות אפשר להאכיל קרפדה.",true,"feed a toad"]],
    pt6:[["צריך להגיע בלילה.",false,"be there at noon"]],
    a9b:[["מכינים שקשוקה בלי ביצים.",false,"crack an egg"]],
    c9c:[["לחם מתיישן מהר יותר במקרר.",true,"faster in the fridge"]],
    g9a:[["המקרר התקלקל ביום שני.",false,"on wednesday our old fridge"]],
    a10a:[["הצבעים האחרים היו בעלה כל הקיץ.",true,"hidden in the leaf"]],
    a10c:[["הלב הוא שריר בגודל אגרוף.",true,"size of your fist"]],
    c10b:[["חיסון מכיל גרסה חלשה של החיידק.",true,"weak or inactive form"]],
    c10c:[["הילה שואלת מה המחיר של הקורס.",true,"what is the fee"]],
    c10d:[["מקלחות הן הצרכן הקטן ביותר של מים בבית.",false,"largest share"]],
    c12e:[["The Silk Road was one single road.",false,"not a single road"]],
    c12g:[["Hydroponic plants grow in soil.",false,"rather than in soil"]],
    g12a:[["Happiness can be measured as precisely as temperature.",false,"precision of temperature"]]
  };
  const ORD = [
    ["w1e",[2,3,4]], ["w2d",[3,7,9,11]], ["b2a",[2,4,8,10]], ["b2b",[2,6,8,9]], ["w4a",[4,6,9,12]],
    ["w6b",[2,3,4,5]], ["b4b",[3,5,9,11]], ["b7a",[3,5,6,7]], ["a9b",[2,3,4,6]], ["a10a",[4,5,6,7]], ["w6a",[2,3,5,8]]
  ];
  const GAP = [
    ["w2d",2,"It can run and jump in the sun.","It likes to eat fish and chips."],
    ["b2a",8,"Then the crab jumps and grabs the plum with his claw.","Then the pig sat on the sand and slept."],
    ["w4a",5,"The leaf is on the ground in the sand.","The leaf is in a pond."],
    ["w6b",6,"Then, put the seed in the oven for ten minutes.","Then, throw the pot in the yard."],
    ["b7a",6,"Then the Sun went to sleep behind a cloud.","Then the Wind blew even harder, and the man took off his hat."],
    ["a9b",5,"Throw away the sauce and start again.","Eat the eggs with a spoon."],
    ["a10a",5,"As a result, the tree makes more chlorophyll, and the leaves turn greener.","As a result, the tree grows taller than before."],
    ["w6a",8,"When I got home, I ate dinner with Mom.","When I got home, I painted the door red."],
    ["b2b",8,"Wings grow, and the tadpole flies away.","Fins grow, and the legs go away."],
    ["w1e",4,"Out hops a big green frog!","The chick is asleep in the nest."],
    ["c9c",6,"So if you want to keep bread fresh, put it in the fridge for a week.","So bread is best when it is very old."]
  ];
  const T = id => (window.TEXTS||[]).find(t => t.id === id);
  const plain = s => s.replace(/\s*\/\s*/g," ").replace(/\s+/g," ").trim();
  /** מספר המשפט שמכיל את הקטע (בלי רגישות לאותיות), או -1 אם אין משפט כזה. */
  const sentOf = (t, part) => t.s.findIndex(x => plain(x[0]).toLowerCase().includes(part));
  Object.keys(TF).forEach(id => { const t = T(id); if(!t) return;
    TF[id].forEach(([stmt, yes, part]) => t.q.push(["נכון/לא", stmt, ["נכון","לא נכון"], yes?0:1, sentOf(t, part)])); });
  ORD.forEach(([id, ix]) => { const t = T(id); if(!t) return;
    t.q.push(["סידור משפטים", "סדרי את המשפטים לפי הסדר שבו הם מופיעים בטקסט.", ix.map(i => plain(t.s[i][0])), 0, null, "order"]); });
  GAP.forEach(([id, j, d1, d2]) => { const t = T(id); if(!t) return;
    t.q.push(["משפט חסר", "איזה משפט חסר במקום הסימן ❓?", [plain(t.s[j][0]), d1, d2], 0, null, "gap", j]); });
})();
