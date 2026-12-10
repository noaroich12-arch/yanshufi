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
