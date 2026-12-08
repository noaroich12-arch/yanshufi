/* units-gap-a.js: יחידות קריאה חדשות (שלב 6 בתוכנית עבודה 2), חלק א: qu, dge, ey ו-ui, ושלוש יחידות של קיצורים עם גרשיים (don't, it's, 's).
   כל יחידה יושבת אחרי יחידה קיימת (שדה after) ומשתמשת רק במה שכבר נלמד עד אליה. בקיצורים אין חלוקה לצלילים: כל מילה מוצגת עם הסבר (irreg), כמו מילות לב.
   בקובץ units-gap-b.js: מילים מחוברות, סיומות ותחיליות. הקבצים נטענים אחרי heart-words-c.js, כי הם מוסיפים ל-NEW_LEVELS. */
window.NEW_LEVELS = (window.NEW_LEVELS || []).concat([
 {id:"qu",   world:1, title:"qu (queen)",                key:"qu",  after:"ng"},
 {id:"dge",  world:2, title:"dge (bridge)",              key:"dge", after:"bl3"},
 {id:"eyui", world:4, title:"ey ו-ui (key, fruit)",       key:"ey",  after:"ew"},
 {id:"cn1",  world:6, title:"קיצורים: don't, isn't",      key:"'",   after:"ful"},
 {id:"cn2",  world:6, title:"קיצורים: I'm, it's, we're",  key:"'",   after:"cn1"},
 {id:"cn3",  world:6, title:"'s של שייכות, ו-its",        key:"'s",  after:"cn2"}
]);

Object.assign(window.MORE_LEVELS = window.MORE_LEVELS || {}, {

 qu:{ focus:["qu"], anchors:["queen","quiz","quack"], ex:"quick", arTitle:"איך זה נשמע",
  ar:"<b>קְוּ</b>: ה-q תמיד מגיעה עם u, והשתיים ביחד נשמעות כמו ק ואחריה ו.",
  rule:"באנגלית ה-<b class='en'>q</b> אף פעם לא הולכת לבד. היא תמיד באה עם <b class='en'>u</b>, והשתיים נשמעות <b>קְוּ</b>: <span class='en'>quick</span>, <span class='en'>quiz</span>.<br>אחרי <b class='en'>qu</b> בא צליל התנועה הרגיל: <span class='en'>quit</span> (קְוִיט), <span class='en'>quack</span> (קְוַאק).<br>ב-<span class='en'>squid</span> יש <b class='en'>s</b> לפני ה-qu, ואז קוראים סְקְוִיד.",
  words:[["quack","קול של ברווז"],["quick","מהיר"],["quiz","חידון"],["quit","להפסיק"],["quilt","שמיכת טלאים"],["quip","הערה שנונה"],["quest","מסע חיפוש"],["quill","נוצת כתיבה"],["squeal","לצווח"],["squish","למעוך"],["squint","לכווץ עיניים"],["squeak","לחרוק, ציוץ"]],
  listen:[["quit",["kit","quit","wit"]],["quick",["kick","quick","wick"]],["quiz",["quiz","fizz","kiss"]],["queen",["keen","queen","green"]]],
  ladder:["kit","quit","quiz","fizz","fit","fin"],
  reads:[["a quick duck","ברווז מהיר"],["a quiz in class","חידון בכיתה"],["The queen has a quilt.","למלכה יש שמיכת טלאים."],["The duck can quack.","הברווז יודע לעשות קוואק."],["Ben can not quit.","בן לא יכול להפסיק."]],
  para:[["A duck sat in the sun.","ברווז ישב בשמש."],["The duck can quack and quack.","הברווז יודע לעשות קוואק וקוואק."],["A queen sees the duck.","מלכה רואה את הברווז."],["The queen has a quilt and a quiz.","למלכה יש שמיכת טלאים וחידון."],["The duck is quick, but the queen is quick, too.","הברווז מהיר, אבל גם המלכה מהירה."],["The duck did not quit. Quack, quack!","הברווז לא ויתר. קוואק, קוואק!"]]
 },

 dge:{ focus:["dge"], anchors:["bridge","badge","fudge"], ex:"bridge", arTitle:"איך זה נשמע",
  ar:"<b>ג׳</b>: הצירוף dge נשמע כמו j. ה-d שותקת, וה-e רק שומרת על ה-g רכה.",
  rule:"הצירוף <b class='en'>dge</b> נשמע <b>ג׳</b>, כמו האות <b class='en'>j</b>: <span class='en'>edge</span>, <span class='en'>bridge</span>. הוא מופיע <b>בסוף</b> מילה, אחרי תנועה קצרה.<br>לא כותבים <span class='en'>j</span> בסוף מילה, וכותבים <b class='en'>dge</b>.<br>כמו שיש <b class='en'>tch</b> אחרי תנועה קצרה (match), יש <b class='en'>dge</b> (badge).",
  words:[["wedge","טריז"],["ledge","אדן, בליטה"],["fudge","פאדג׳ (ממתק)"],["grudge","טינה"],["ridge","רכס"],["lodge","בקתה"],["dodge","לחמוק"],["hedge","גדר חיה"],["nudge","לדחוף קלות"],["bridge","גשר"],["fridge","מקרר"],["smudge","כתם"]],
  listen:[["ledge",["leg","ledge","led"]],["wedge",["wed","wedge","web"]],["bridge",["brig","bridge","brim"]],["fudge",["fun","fudge","fuss"]]],
  ladder:["bad","badge","budge","bud","bun","bunk"],
  reads:[["a bridge and a hedge","גשר וגדר חיה"],["a badge on the lodge","תג על הבקתה"],["The fridge is at the edge.","המקרר על הקצה."],["The judge has fudge.","לשופט יש פאדג׳."],["Do not smudge the ink.","אל תמרחי את הדיו."]],
  para:[["A judge has a lodge on a ridge.","לשופט יש בקתה על רכס."],["Next to the lodge is a hedge.","ליד הבקתה יש גדר חיה."],["The judge has a badge and a fridge.","לשופט יש תג ומקרר."],["In the fridge is fudge.","במקרר יש פאדג׳."],["The judge sits on the edge of the bridge.","השופט יושב על קצה הגשר."],["He eats the fudge and sees a duck dodge a fish.","הוא אוכל את הפאדג׳ ורואה ברווז מתחמק מדג."]]
 },

 eyui:{ focus:["ey","ui"], anchors:["key","monkey","fruit"], ex:"key", arTitle:"אותו צליל כמו ee ו-oo",
  ar:"<b>אִיי</b> ב-ey: ياء ארוכה, כמו ב-ee. ו-<b>אוּ</b> ב-ui: واو ארוכה, כמו ב-oo.",
  rule:"שני צירופים של שתי תנועות עם צליל שכבר מכירים.<br><b class='en'>ey</b> נשמעת <b>אִיי</b>, כמו <b class='en'>ee</b>: <span class='en'>key</span>, <span class='en'>monkey</span>, <span class='en'>donkey</span>.<br><b class='en'>ui</b> נשמעת <b>אוּ</b> ארוכה, כמו <b class='en'>oo</b>: <span class='en'>fruit</span>, <span class='en'>juice</span>, <span class='en'>suit</span>.<br>אלה צירופים פחות שכיחים, ולכן כדאי לזכור את המילים עצמן.",
  words:[["chimney","ארובה"],["alley","סמטה"],["donkey","חמור"],["hockey","הוקי"],["jockey","רוכב סוסים"],["valley","עמק"],["kidney","כליה"],["fruit","פרי"],["juice","מיץ"],["suit","חליפה"],["cruise","שייט"],["bruise","חבורה"]],
  listen:[["key",["key","kit","ken"]],["fruit",["fruit","fret","frost"]],["suit",["suit","soot","sit"]],["juice",["juice","jazz","jam"]]],
  ladder:[],
  reads:[["a monkey and a donkey","קוף וחמור"],["a key in the valley","מפתח בעמק"],["Dad has a new suit.","לאבא יש חליפה חדשה."],["Jess likes fruit and juice.","ג׳ס אוהבת פירות ומיץ."],["The monkey has the key.","לקוף יש את המפתח."]],
  para:[["A monkey lives in a valley.","קוף גר בעמק."],["The monkey has a key.","לקוף יש מפתח."],["A donkey sees the key.","חמור רואה את המפתח."],["The monkey gets fruit and juice for the donkey.","הקוף מביא פירות ומיץ בשביל החמור."],["The donkey has a bruise on his leg.","לחמור יש חבורה ברגל."],["The monkey is kind.","הקוף נחמד."]]
 },

 cn1:{ focus:"@none", anchors:["not","do","is"], ex:"don't", arTitle:"מה קורה בקיצור",
  ar:"קיצור הוא שתי מילים שמחוברות לאחת. הגרש <b>'</b> מראה איזו אות נפלה: <b class='en'>do not</b> ← <b class='en'>don't</b>.",
  rule:"קיצור הוא <b>שתי מילים שהתחברו למילה אחת</b>. הגרש <b>'</b> מראה איפה אות או שתיים נעלמו.<br><span class='en'>do not</span> ← <span class='en'>don't</span> (ה-o נעלמה).<br>בקיצורים של <b class='en'>not</b> קוראים את המילה כולה: <span class='en'>isn't</span> נשמעת כמו <span class='en'>is not</span>, אבל מהר.<br>את <span class='en'>can't</span> קוראים קַאנְט, ואת <span class='en'>won't</span> קוראים וואוֹנְט (will not).",
  words:[["don't","לא (do not)"],["doesn't","לא (does not)"],["didn't","לא (did not)"],["isn't","אינו (is not)"],["aren't","אינם (are not)"],["wasn't","לא היה (was not)"],["weren't","לא היו (were not)"],["can't","לא יכול (can not)"],["won't","לא ירצה, לא יעשה (will not)"],["haven't","אין לנו (have not)"],["hasn't","אין לו (has not)"],["couldn't","לא יכול היה (could not)"]],
  irreg:{"don't":"נשמעת <b>\"דוֹנְט\"</b>: do + not, ה-o השנייה נעלמה.","doesn't":"נשמעת <b>\"דאזנְט\"</b>: does + not.","didn't":"נשמעת <b>\"דידנְט\"</b>: did + not.","isn't":"נשמעת <b>\"איזנְט\"</b>: is + not.","aren't":"נשמעת <b>\"אַרנְט\"</b>: are + not.","wasn't":"נשמעת <b>\"וואזנְט\"</b>: was + not.","weren't":"נשמעת <b>\"וורנְט\"</b>: were + not.","can't":"נשמעת <b>\"קאנְט\"</b>: can + not. שימי לב לא להתבלבל עם can.","won't":"נשמעת <b>\"וואונְט\"</b>: will + not. זה קיצור לא רגיל.","haven't":"נשמעת <b>\"האבנְט\"</b>: have + not.","hasn't":"נשמעת <b>\"האזנְט\"</b>: has + not.","couldn't":"נשמעת <b>\"קוּדנְט\"</b>: could + not."},
  listen:[["don't",["don't","did","do"]],["isn't",["isn't","is","aren't"]],["can't",["can't","can","cat"]],["didn't",["didn't","did","don't"]]],
  reads:[["I don't like fish.","אני לא אוהבת דגים."],["It isn't hot.","זה לא חם."],["Dad can't swim.","אבא לא יודע לשחות."],["The kids didn't run.","הילדים לא רצו."],["We aren't late.","אנחנו לא מאחרים."]],
  para:[["Ben isn't at home.","בן לא בבית."],["He doesn't have a bike.","אין לו אופניים."],["He can't run fast.","הוא לא יכול לרוץ מהר."],["Ben didn't see the dog.","בן לא ראה את הכלב."],["The dog wasn't mad.","הכלב לא היה כועס."],["Ben and the dog aren't sad.","בן והכלב לא עצובים."]]
 },

 cn2:{ focus:"@none", anchors:["I'm","it's","we're"], ex:"it's", arTitle:"מה קורה בקיצור",
  ar:"גם כאן הגרש מחליף אות: <b class='en'>it is</b> ← <b class='en'>it's</b>, <b class='en'>we are</b> ← <b class='en'>we're</b>.",
  rule:"קיצורים של <b>כינוי + פועל</b>: הגרש מחליף את האות שנעלמה.<br><span class='en'>I am</span> ← <span class='en'>I'm</span>, <span class='en'>it is</span> ← <span class='en'>it's</span>, <span class='en'>we are</span> ← <span class='en'>we're</span>, <span class='en'>I will</span> ← <span class='en'>I'll</span>.<br>גם <span class='en'>let us</span> ← <span class='en'>let's</span>.<br>שימי לב: <span class='en'>it's</span> תמיד אומרת <b>it is</b> (או it has). הגרש כאן הוא קיצור, לא שייכות.",
  words:[["I'm","אני (I am)"],["you're","אתה, את (you are)"],["he's","הוא (he is)"],["she's","היא (she is)"],["it's","זה (it is)"],["we're","אנחנו (we are)"],["they're","הם (they are)"],["I'll","אני אעשה (I will)"],["we'll","אנחנו נעשה (we will)"],["let's","בואו (let us)"],["that's","זה (that is)"],["there's","יש (there is)"]],
  irreg:{"I'm":"נשמעת <b>\"איים\"</b>: I + am.","you're":"נשמעת <b>\"יור\"</b>: you + are.","he's":"נשמעת <b>\"היז\"</b>: he + is.","she's":"נשמעת <b>\"שיז\"</b>: she + is.","it's":"נשמעת <b>\"איטס\"</b>: it + is.","we're":"נשמעת <b>\"ויר\"</b>: we + are.","they're":"נשמעת <b>\"דֵיר\"</b>: they + are.","I'll":"נשמעת <b>\"אַיל\"</b>: I + will.","we'll":"נשמעת <b>\"ויל\"</b>: we + will.","let's":"נשמעת <b>\"לֶטס\"</b>: let + us.","that's":"נשמעת <b>\"דאטס\"</b>: that + is.","there's":"נשמעת <b>\"דֶרז\"</b>: there + is."},
  listen:[["it's",["it's","its","is"]],["we're",["we're","were","we"]],["I'll",["I'll","ill","I"]],["let's",["let's","lets","let"]]],
  reads:[["I'm in the sun.","אני בשמש."],["It's a big dog.","זה כלב גדול."],["She's at the shop.","היא בחנות."],["We're a team.","אנחנו קבוצה."],["Let's go in the jeep.","בואו ניסע בג׳יפ."]],
  para:[["It's a hot day.","זה יום חם."],["I'm at the lake with Jess.","אני באגם עם ג׳ס."],["She's in the boat.","היא בסירה."],["We're glad.","אנחנו שמחות."],["Let's swim.","בואי נשחה."],["I'll jump in first.","אני אקפוץ ראשונה."]]
 },

 cn3:{ focus:"@none", anchors:["Ben's","cat's","its"], ex:"cat's", arTitle:"שייכות או קיצור",
  ar:"<b class='en'>'s</b> יכולה להיות שייכות (<b class='en'>the cat's hat</b>) או קיצור של is (<b class='en'>he's</b>). המשפט אומר מי זה.",
  rule:"הגרש עם <b class='en'>s</b> יכול לעשות <b>שני דברים</b>.<br>1. <b>שייכות</b>: <span class='en'>the cat's hat</span> = הכובע של החתול. <span class='en'>Ben's bag</span> = התיק של בן.<br>2. <b>קיצור</b> של is: <span class='en'>he's here</span> = he is here.<br>איך יודעים? אם אחרי ה-<b class='en'>'s</b> בא <b>שם עצם</b> (hat, bag) זו שייכות. אם בא פועל או מקום, זה is.<br>ועוד דבר: <b class='en'>its</b> בלי גרש אומרת \"שלו\" (of it). <b class='en'>it's</b> עם גרש אומרת \"it is\".",
  words:[["Ben's","של בן"],["Jess's","של ג׳ס"],["Dad's","של אבא"],["cat's","של החתול"],["dog's","של הכלב"],["girl's","של הילדה"],["boy's","של הילד"],["kid's","של הילד או הילדה"],["its","שלו (של חיה או חפץ)"],["it's","זה (it is)"],["Mom's","של אמא"],["man's","של האיש"]],
  irreg:{"Ben's":"שייכות: <b>Ben's bag</b> = התיק של בן.","Jess's":"שייכות: <b>Jess's hat</b> = הכובע של ג׳ס.","Dad's":"שייכות: <b>Dad's cap</b> = הכובע של אבא.","cat's":"שייכות: <b>the cat's tail</b> = הזנב של החתול.","dog's":"שייכות: <b>the dog's bed</b> = המיטה של הכלב.","girl's":"שייכות: <b>the girl's pen</b> = העט של הילדה.","boy's":"שייכות: <b>the boy's bat</b> = המחבט של הילד.","kid's":"שייכות: <b>the kid's cup</b> = הכוס של הילד.","its":"בלי גרש: <b>its tail</b> = הזנב שלו. שייכות של חיה או חפץ.","it's":"עם גרש: <b>it's hot</b> = it is hot. קיצור.","Mom's":"שייכות: <b>Mom's cup</b> = הכוס של אמא.","man's":"שייכות: <b>the man's hat</b> = הכובע של האיש."},
  listen:[["its",["its","it's","is"]],["it's",["it's","its","it"]],["cat's",["cat's","cats","cat"]],["Ben's",["Ben's","bens","Ben"]]],
  reads:[["the cat's tail","הזנב של החתול"],["Ben's red cap","הכובע האדום של בן"],["The dog wags its tail.","הכלב מכשכש בזנב שלו."],["It's a big box.","זו קופסה גדולה."],["Dad's bag is in the car.","התיק של אבא במכונית."]],
  para:[["Ben has a cat.","לבן יש חתול."],["The cat's bed is in the box.","המיטה של החתול בתוך הקופסה."],["The cat licks its paw.","החתול מלקק את כפו."],["It's a sunny day.","זה יום שמשי."],["Ben's dad has a dog.","לאבא של בן יש כלב."],["The dog's tail is long.","הזנב של הכלב ארוך."]]
 }
});
