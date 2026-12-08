/* intonation-lessons.js: שש מיני-שיעורים על אינטונציה וקצב הדיבור (שלב 7.4 בתוכנית עבודה 2).
   לכל שיעור: כותרת, הסבר בעברית פשוטה, וכמה משפטים. משפט = [מה שמושמע, מה שמוצג]. בתצוגה: ↗ קול עולה, ↘ קול יורד, ⏸ עוצרים רגע, <b> מילה חזקה.
   הקורא: js/18y-intonation.js. הקול של הדפדפן לא תמיד מדגיש כמו אדם, ולכן חשוב להקליט ולהשוות באוזן (כפתור ההקלטה). */
window.INTONATION = [
 {id:"yn", e:"❓", t:"שאלה של כן או לא", x:"בשאלה שעונים עליה \"כן\" או \"לא\", הקול <b>עולה</b> בסוף, כמו בעברית. מעלים את הקול במילה האחרונה.", s:[
  ["Do you like pizza?","Do you like <b>pizza</b>? ↗"],["Is it raining?","Is it <b>raining</b>? ↗"],["Can I sit here?","Can I sit <b>here</b>? ↗"],["Are you hungry?","Are you <b>hungry</b>? ↗"],["Did you finish?","Did you <b>finish</b>? ↗"]]},
 {id:"wh", e:"🔎", t:"שאלה עם what, where, who", x:"בשאלה שמתחילה ב-what, where, who, when או how, הקול <b>יורד</b> בסוף. כאן באנגלית זה שונה מ\"כן או לא\".", s:[
  ["Where do you live?","Where do you <b>live</b>? ↘"],["What is your name?","What is your <b>name</b>? ↘"],["Who is that?","Who is <b>that</b>? ↘"],["When does it start?","When does it <b>start</b>? ↘"],["How are you?","How are <b>you</b>? ↘"]]},
 {id:"st", e:"💬", t:"משפט רגיל", x:"במשפט רגיל הקול <b>יורד</b> בסוף, כאילו סיימת. ככה שומעים שהמשפט נגמר.", s:[
  ["I like pizza.","I like <b>pizza</b>. ↘"],["It is raining.","It is <b>raining</b>. ↘"],["My name is Dan.","My name is <b>Dan</b>. ↘"],["I live in Haifa.","I live in <b>Haifa</b>. ↘"],["We are hungry.","We are <b>hungry</b>. ↘"]]},
 {id:"list", e:"📋", t:"רשימה ובחירה", x:"ברשימה, כל פריט <b>עולה</b> קצת, והאחרון <b>יורד</b>. כששואלים \"זה או זה?\", הפריט הראשון עולה והשני יורד.", s:[
  ["I have a pen, a book, and a bag.","I have a pen ↗ a book ↗ and a bag ↘"],["We eat bread, cheese, and eggs.","We eat bread ↗ cheese ↗ and eggs ↘"],["She likes red, blue, and green.","She likes red ↗ blue ↗ and green ↘"],["Do you want tea or coffee?","Do you want tea ↗ or coffee ↘?"],["Is it a cat or a dog?","Is it a cat ↗ or a dog ↘?"]]},
 {id:"comma", e:"⏸️", t:"פסיק: עוצרים רגע", x:"בפסיק <b>עוצרים רגע קטן</b> ונושמים, ואחרי הפסיק ממשיכים. העצירה עוזרת להבין איפה חלק אחד נגמר.", s:[
  ["When it rains, we stay home.","When it rains, ⏸ we stay home."],["After lunch, we go to the park.","After lunch, ⏸ we go to the park."],["If you want, you can come.","If you want, ⏸ you can come."],["Yes, I know.","Yes, ⏸ I know."],["First, wash your hands.","First, ⏸ wash your hands."]]},
 {id:"stress", e:"🔊", t:"המילה החשובה", x:"במשפט יש מילה אחת או שתיים שחשובות יותר, ואומרים אותן <b>חזק וקצת יותר ארוך</b>. מילים קטנות כמו the ו-a נאמרות חלש וקצר.", s:[
  ["I want the red one, not the blue one.","I want the <b>RED</b> one, not the <b>BLUE</b> one."],["She likes tea, but I like coffee.","<b>SHE</b> likes tea, but <b>I</b> like coffee."],["Not that book, this book.","Not <b>THAT</b> book, <b>THIS</b> book."],["I said ten, not twenty.","I said <b>TEN</b>, not <b>TWENTY</b>."],["It is a big dog.","It is a <b>BIG</b> dog."]]}
];
