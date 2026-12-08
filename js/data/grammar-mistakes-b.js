/* grammar-mistakes-b.js: שלב 10.4. טעויות שכיחות של דוברי עברית ל-12 נושאי הדקדוק החדשים (grammar-new-c/d/e.js).
   אותו מבנה כמו grammar-mistakes.js: [מה נכתב לא נכון, התיקון, למה זה קורה]. נטען אחרי grammar-mistakes.js. */
Object.assign(window.GRAMMAR_MISTAKES = window.GRAMMAR_MISTAKES || {}, {
 refl:[["He cut him with a knife.","He cut himself with a knife.","כשהפועל חוזר על מי שעושה אותו, אומרים himself."],["I enjoyed me at the party.","I enjoyed myself at the party.","enjoy דורש myself."]],
 pastc:[["I was walk when it rained.","I was walking when it rained.","אחרי was ו-were הפועל מקבל ing."],["She were sleeping.","She was sleeping.","עם he, she, it אומרים was."]],
 pastp:[["I have already ate.","I had already eaten.","אחרי had בא פועל בצורה שלישית: eaten."],["When I arrived, the film started.","When I arrived, the film had started.","מה שקרה קודם אומרים עם had."]],
 tag:[["She is nice, isn't it?","She is nice, isn't she?","בסוף חוזרים על הנושא: she."],["You like tea, do you?","You like tea, don't you?","משפט חיובי מקבל סוף שלילי, ומשפט שלילי מקבל סוף חיובי."]],
 soch:[["It was such cold.","It was so cold.","לפני תואר לבד אומרים so."],["She is so a nice girl.","She is such a nice girl.","לפני תואר ושם עצם אומרים such."]],
 both:[["Both of them is here.","Both of them are here.","both תמיד רבים."],["Neither of us don't know.","Neither of us knows.","neither כבר שלילה, ואין צורך ב-not."]],
 asas:[["She is as tall than me.","She is as tall as me.","בהשוואה של שווים אומרים as...as, לא than."],["He is not so fast like me.","He is not as fast as me.","מחברים עם as, לא עם like."]],
 wish:[["I wish I have more time.","I wish I had more time.","wish על מה שלא קיים עכשיו: עבר."],["I wish I would be taller.","I wish I were taller.","אחרי wish אומרים were."]],
 indirect:[["Do you know where is the bank?","Do you know where the bank is?","בשאלה עקיפה הסדר הרגיל: נושא ואז פועל."],["I don't know where does he live.","I don't know where he lives.","בלי does בתוך שאלה עקיפה."]],
 perfc:[["I am waiting here since an hour.","I have been waiting here for an hour.","זמן שנמשך עד עכשיו: have been + ing, ועם משך אומרים for."],["She has been work all day.","She has been working all day.","אחרי been הפועל מקבל ing."]],
 punct:[["i am from haifa.","I am from Haifa.","I ושם של עיר תמיד באות גדולה."],["I like apples, bananas and, grapes.","I like apples, bananas, and grapes.","פסיק בין פריטים, לא בין and לפריט."]],
 errfind:[["He don't like fish.","He doesn't like fish.","עם he, she, it אומרים doesn't."],["I am agree.","I agree.","agree הוא פועל בפני עצמו."]]
});
