/* grammar-mistakes.js: שלב 6.3. טעויות שכיחות של דוברי עברית, 2 עד 3 לכל נושא דקדוק.
   GRAMMAR_MISTAKES[מזהה נושא] = [[מה נכתב לא נכון, התיקון, למה זה קורה (בעברית פשוטה)]].
   gMistakesHTML(t) מחזיר קטע HTML לכרטיס החוק (נקרא מ-grRuleCard ב-11-sentence-games.js). */
window.GRAMMAR_MISTAKES = {
 art:[["I have a apple.","I have an apple.","לפני צליל תנועה אומרים an."],["I am teacher.","I am a teacher.","בעברית אין \"אחד\" לפני מקצוע, באנגלית צריך a."]],
 be:[["I have ten years.","I am ten years old.","בעברית \"יש לי עשר\", באנגלית \"אני בן עשר\"."],["She not is here.","She is not here.","not בא אחרי is."],["I am agree.","I agree.","agree הוא פועל בפני עצמו, בלי am."]],
 have:[["She have a cat.","She has a cat.","עם he, she, it אומרים has."],["I am have a bike.","I have a bike.","אין צורך ב-am לפני have."]],
 plural:[["two childs","two children","child הוא יוצא דופן."],["many peoples","many people","people כבר רבים."],["three woman","three women","woman ברבים: women."]],
 pres:[["She go to school.","She goes to school.","עם he, she, it הפועל מקבל s או es."],["He play football.","He plays football.","עם he, she, it הפועל מקבל s."]],
 neg:[["He don't like fish.","He doesn't like fish.","עם he, she, it אומרים doesn't."],["She doesn't likes fish.","She doesn't like fish.","אחרי doesn't הפועל בצורה רגילה, בלי s."],["I no like it.","I don't like it.","שלילה עם פועל רגיל: don't, לא no."]],
 ques:[["Where you live?","Where do you live?","באנגלית שאלה צריכה do או does."],["Does she likes pizza?","Does she like pizza?","אחרי Does הפועל בצורה רגילה."]],
 past:[["I goed home.","I went home.","go הוא פועל יוצא דופן: went."],["Did she went?","Did she go?","אחרי Did הפועל חוזר לצורה רגילה."]],
 ing:[["I reading now.","I am reading now.","חסר am, is או are לפני הפועל עם ing."],["I am go now.","I am going now.","אחרי am, is, are הפועל מקבל ing."]],
 pron:[["Him is my friend.","He is my friend.","נושא המשפט: he, לא him."],["I see he.","I see him.","אחרי הפועל משתמשים ב-him, her, them."]],
 poss:[["This is mine book.","This is my book.","לפני שם עצם: my. mine בא בסוף."],["The dog wags it's tail.","The dog wags its tail.","its (של זה) בלי גרש. it's = it is."]],
 prep:[["I am in the bus.","I am on the bus.","באוטובוס, ברכבת ובמטוס אומרים on."],["I was born at 2015.","I was born in 2015.","עם שנה אומרים in."],["See you at Monday.","See you on Monday.","עם יום בשבוע אומרים on."]],
 this:[["This books are new.","These books are new.","הרבה וקרוב: these."],["That are my keys.","Those are my keys.","הרבה ורחוק: those."]],
 comp:[["more big","bigger","מילה קצרה מקבלת er, בלי more."],["more better","better","better כבר אומר \"יותר טוב\"."],["the most tall","the tallest","מילה קצרה מקבלת est."]],
 there:[["Is a cat on the sofa.","There is a cat on the sofa.","בעברית \"יש\" מספיק. באנגלית צריך there."],["There is two books.","There are two books.","הרבה: there are."]],
 can:[["She cans swim.","She can swim.","can לא מקבל s."],["I can to swim.","I can swim.","אחרי can בא פועל בלי to."]],
 future:[["I will to go.","I will go.","אחרי will פועל בלי to."],["If it will rain, we stay.","If it rains, we stay.","אחרי if לא אומרים will."]],
 perfect:[["I have seen him yesterday.","I saw him yesterday.","עם זמן מדויק (yesterday) אומרים עבר פשוט."],["I am here since Monday.","I have been here since Monday.","עם since ו-for בזמן שנמשך אומרים have been."]],
 passive:[["It is make in Japan.","It is made in Japan.","אחרי is, are, was, were באה צורה שלישית."],["The window broke by Dan.","The window was broken by Dan.","בסביל צריך was ו-broken."]],
 cond:[["If I will have time, I come.","If I have time, I will come.","אחרי if לא אומרים will."],["If I would be rich, I would travel.","If I were rich, I would travel.","אחרי if אומרים were, לא would."]],
 rel:[["The man who he lives here.","The man who lives here.","אחרי who אין he. who כבר מחליף אותו."],["The book what I read.","The book that I read.","what לא משמש לחיבור. אומרים that או which."]],
 reported:[["He said me to come.","He told me to come.","אחרי told בא האדם. אחרי said בא מה שנאמר."],["She asked where was I.","She asked where I was.","בדיבור עקיף חוזרים לסדר רגיל: where I was."]],
 modal:[["You must to go.","You must go.","אחרי must, should ו-might פועל בלי to."],["He should goes.","He should go.","אחרי should הפועל בלי s."]],
 gerund:[["I enjoy to swim.","I enjoy swimming.","אחרי enjoy בא ing."],["I want going home.","I want to go home.","אחרי want בא to."]],
 quant:[["many water","much water","water לא סופרים, לכן much."],["I don't have some money.","I don't have any money.","בשלילה אומרים any."]],
 freq:[["I go always to school.","I always go to school.","always בא לפני הפועל."],["I don't never eat fish.","I never eat fish.","never כבר אומר \"לא\". אין צורך ב-don't."]],
 enough:[["enough big","big enough","עם תואר, enough בא אחרי."],["too much big","too big","לפני תואר אומרים רק too."]],
 usedto:[["I used to going there.","I used to go there.","אחרי used to בא פועל רגיל."],["Did you used to play?","Did you use to play?","אחרי Did אומרים use, בלי d."]],
 irreg:[["I eated pizza.","I ate pizza.","eat הוא יוצא דופן: ate."],["She buyed a bag.","She bought a bag.","buy הוא יוצא דופן: bought."],["I thinked about it.","I thought about it.","think הוא יוצא דופן: thought."]],
 adjord:[["a red big ball","a big red ball","גודל בא לפני צבע. בעברית ההפך."],["a wooden beautiful table","a beautiful wooden table","דעה בא לפני חומר."]]
};
/** כרטיס "טעויות שכיחות" לנושא t, או מחרוזת ריקה אם אין. */
window.gMistakesHTML = t => {
  const m = (window.GRAMMAR_MISTAKES || {})[t && t.id];
  if(!m) return "";
  return `<div class="card" style="background:#fff8e6"><b>⚠️ טעויות שכיחות</b>${m.map(([bad, good, why]) =>
    `<div style="margin-top:8px"><span style="color:#b00020">✗</span> <bdi class="en">${bad}</bdi><br><span style="color:#0a6b2d">✓</span> <bdi class="en"><b>${good}</b></bdi><br><span>${why.replace(/[A-Za-z][A-Za-z'’]*(?:[ ,]+[A-Za-z][A-Za-z'’]*)*/g, '<bdi class="en">$&</bdi>')}</span></div>`).join("")}</div>`;
};
