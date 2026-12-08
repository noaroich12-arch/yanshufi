/* writing-speaking.js: תוכן ל"כתיבה ודיבור" (שלב 11 בתוכנית עבודה 2). הכול טקסט מקורי שנכתב לאתר, לא מועתק ממבחנים.
   WRITE_GUIDE: מבנה, משפטי פתיחה ומילות קישור לכל סוג כתיבה.
   WRITE_TASKS: משימות כתיבה: situation = מה נותנים לה (באנגלית), ask = מה לכתוב (בעברית), check = רשימת בדיקה, sample = תשובה לדוגמה.
   SPEAK_TASKS: משימות דיבור. kind "read" = לקרוא בקול. kind "answer" = לענות על שאלה (model = תשובה לדוגמה). */
window.WRITE_GUIDE = {
  form:{he:"טופס",structure:["כותבים כל שורה בנפרד","שמות ועיר מתחילים באות גדולה","בשורה של 'למה' כותבים משפט שלם"],openers:["I want to join because ...","My favorite ... is ..."],connectors:["because","and","also"]},
  message:{he:"הודעה לחבר",structure:["שלום קצר","עונים על מה ששאלו: כן או לא","סיבה או פרט אחד","שאלה חזרה","סיום קצר"],openers:["Hi! Thanks for asking.","Sure, I'd love to!","Sorry, I can't, because ..."],connectors:["but","so","because"]},
  email:{he:"מייל קצר",structure:["נושא קצר","פנייה: Dear ... או Hello ...","למה כותבים, במשפט אחד","הבקשה או המידע","תודה וסיום"],openers:["I am writing to ask ...","I would like to ask if ...","Thank you for your help."],connectors:["because","so","however"]},
  letter:{he:"מכתב רשמי",structure:["פנייה: Dear Sir or Madam / Dear Mr. ...","פסקה 1: מי אני ולמה אני כותבת","פסקה 2: הבקשה או הבעיה, עם סיבה אחת או שתיים","פסקה 3: מה אני מבקשת שיקרה","סיום: Yours sincerely, ושם"],openers:["I am writing to you about ...","I would like to suggest that ...","I would be grateful if you could ..."],connectors:["first of all","in addition","for example","therefore","finally"]},
  opinion:{he:"מאמר דעה",structure:["פתיחה: הנושא ומה דעתי","פסקה 1: טיעון ראשון עם דוגמה","פסקה 2: טיעון שני, או צד הפוך ותשובה אליו","סיכום: חוזרת על הדעה במילים אחרות"],openers:["In my opinion, ...","Some people believe that ..., but I think that ...","There are several reasons for this."],connectors:["for example","on the other hand","however","as a result","in conclusion"]},
  summary:{he:"סיכום טקסט",structure:["משפט אחד על הרעיון המרכזי","שתיים או שלוש נקודות חשובות, במילים שלי","בלי דוגמאות קטנות ובלי דעה שלי","אורך: רבע עד שליש מהטקסט"],openers:["The text explains that ...","According to the text, ...","The writer says that ..."],connectors:["also","as a result","but","in addition"]}
};

window.WRITE_TASKS = [
  {id:"w-form",guide:"form",lv:"basic",e:"📝",he:"למלא טופס הצטרפות לספרייה",
   situation:"Library Membership Form\nName:\nAge:\nCity:\nPhone number:\nWhat kind of books do you like?\nWhy do you want to join the library?",
   ask:"כתבי כל שורה של הטופס עם פרטים שלך (אפשר פרטים בדויים). בשורה האחרונה כתבי משפט שלם.",
   check:["שם ועיר מתחילים באות גדולה","כתבתי משפט שלם בשורה האחרונה","השתמשתי ב-because","קראתי שוב ובדקתי כתיב"],
   sample:"Name: Dana Levi\nAge: 14\nCity: Haifa\nPhone number: 050-1234567\nWhat kind of books do you like? I like adventure books and funny stories.\nWhy do you want to join the library? I want to join because I love reading and I need a quiet place to study."},
  {id:"w-message",guide:"message",lv:"basic",e:"💬",he:"לענות להודעה של חברה",
   situation:"Hi! Do you want to come to my house on Friday? We can watch a movie and eat pizza. Tell me if you can come. - Maya",
   ask:"כתבי תשובה קצרה למאיה: כן או לא, סיבה, שאלה אחת, וסיום.",
   check:["התחלתי בשלום","עניתי כן או לא","נתתי סיבה או פרט","שאלתי שאלה אחת","סיימתי במילה קצרה (See you! / Bye!)"],
   sample:"Hi Maya! Thanks for asking. I would love to come, but I can't come before five, because I have a piano lesson. Is it OK if I come at six? Should I bring something to drink? See you on Friday!"},
  {id:"w-email",guide:"email",lv:"basic",e:"📧",he:"מייל קצר למורה",
   situation:"You have a doctor's appointment on Tuesday, the day of the English test. Write a short email to your teacher, Mr. Cohen. Ask if you can take the test on another day.",
   ask:"כתבי מייל קצר למר כהן: נושא, פנייה, למה כותבת, הבקשה, ותודה.",
   check:["כתבתי נושא קצר","התחלתי ב-Dear Mr. Cohen","אמרתי למה אני כותבת","ביקשתי יום אחר","הודיתי וחתמתי בשם"],
   sample:"Subject: English test\n\nDear Mr. Cohen,\n\nI am writing to ask about the English test on Tuesday. I have a doctor's appointment that day, so I can't come to class. Could I take the test on Wednesday or Thursday?\n\nThank you for your help.\n\nBest wishes,\nDana"},
  {id:"w-letter",guide:"letter",lv:"bagrut",e:"✉️",he:"מכתב לבגרות: בקשה ממנהלת",
   situation:"Your school has no quiet room for students to study during breaks. Write a formal letter to the principal. Explain the problem and suggest a solution. (about 100 words)",
   ask:"כתבי מכתב רשמי למנהלת. עני על המבנה שבכרטיס: פנייה, מי את, הבעיה, ההצעה, סיום.",
   check:["Dear Madam / Dear Mrs. ... בהתחלה","פסקה שאומרת למה אני כותבת","הצעה ברורה אחת","לפחות שתי מילות קישור","Yours sincerely ושם בסוף"],
   sample:"Dear Mrs. Barak,\n\nI am a student in the tenth grade, and I am writing to you about a problem in our school. During breaks, the halls are very noisy, and it is hard to study or to finish homework.\n\nFirst of all, many students have exams, so they need a place to concentrate. In addition, some students cannot study at home because their homes are small. Therefore, I would like to suggest that we open one classroom as a quiet study room during breaks. A teacher or an older student could watch the room.\n\nI would be grateful if you could think about my idea.\n\nYours sincerely,\nDana Levi"},
  {id:"w-opinion",guide:"opinion",lv:"bagrut",e:"🗣️",he:"מאמר דעה: טלפונים בכיתה",
   situation:"Should students be allowed to use mobile phones during lessons? Write an opinion article for the school newspaper. (about 120 words)",
   ask:"כתבי מאמר דעה. אפשר לבחור כן או לא. תני שני טיעונים עם דוגמה, וסיכום.",
   check:["כתבתי בפתיחה מה דעתי","יש טיעון ראשון עם דוגמה","יש טיעון שני או צד הפוך","יש מילות קישור כמו for example ו-however","בסיכום חזרתי על הדעה במילים אחרות"],
   sample:"In my opinion, students should not use their phones during lessons.\n\nFirst of all, phones take our attention. For example, when a message arrives, many students look at the screen instead of listening to the teacher. As a result, they miss important explanations.\n\nOn the other hand, some people say that phones help us learn, because we can look up words quickly. However, this can be done with a dictionary or with a special permission from the teacher.\n\nIn conclusion, phones are useful, but a lesson is a time to learn together, so they should stay in our bags."},
  {id:"w-summary",guide:"summary",lv:"bagrut",e:"📋",he:"סיכום טקסט קצר",
   situation:"Many cities now have bicycle lanes. Cycling is cheap, healthy and good for the air, because bicycles do not make smoke. However, some drivers are angry, because the lanes take space from the road. Cities also need to build safe places to park bicycles, so that people do not leave them on the street. Experts say that when more people ride bicycles, there is less traffic and the city is quieter.",
   ask:"סכמי את הטקסט ב-30 מילים בערך, במילים שלך: רעיון מרכזי ושתיים-שלוש נקודות.",
   check:["כתבתי משפט עם הרעיון המרכזי","יש שתיים או שלוש נקודות חשובות","כתבתי במילים שלי ולא העתקתי","לא הוספתי דעה שלי","האורך כשליש מהטקסט"],
   sample:"The text explains that bicycle lanes are becoming common in cities. According to the text, cycling is cheap, healthy and clean, and it reduces traffic. However, some drivers are unhappy, and cities must also build safe parking for bicycles."}
];

window.SPEAK_TASKS = [
  {id:"s-r1",kind:"read",e:"📖",he:"קוראים בקול: בוקר רגיל",text:"Every morning I get up at seven. I eat breakfast and walk to school with my friend."},
  {id:"s-r2",kind:"read",e:"📖",he:"קוראים בקול: סוף שבוע אצל סבתא",text:"Last weekend we visited my grandmother. She cooked a big meal, and we talked for hours."},
  {id:"s-r3",kind:"read",e:"📖",he:"קוראים בקול: תרגול כל יום",text:"Many people think that learning a language is hard. But a little practice every day makes a big difference."},
  {id:"s-a1",kind:"answer",e:"🎤",he:"עונים: מה עושים בסופי שבוע",q:"What do you like to do on weekends?",model:"I like to go for a walk and meet my friends. Sometimes I stay at home and read a book.",hint:"אפשר לענות בשני משפטים: מה עושה, ועם מי או איפה."},
  {id:"s-a2",kind:"answer",e:"🎤",he:"עונים: המשפחה שלי",q:"Tell me about your family.",model:"There are four people in my family. I live with my parents and my little brother. My brother is ten, and he loves football.",hint:"כמה אנשים, מי הם, ופרט אחד על מישהו."},
  {id:"s-a3",kind:"answer",e:"🎤",he:"עונים: האוכל האהוב",q:"What is your favorite food, and why?",model:"My favorite food is pasta, because it is tasty and easy to cook. I eat it with cheese.",hint:"My favorite ... is ..., because ..."},
  {id:"s-a4",kind:"answer",e:"🎤",he:"עונים: מה עשית אתמול",q:"What did you do yesterday?",model:"Yesterday I went to school in the morning. In the afternoon I did my homework, and in the evening I watched a movie.",hint:"עבר: went, did, watched. אפשר להגיד בוקר, צהריים וערב."},
  {id:"s-a5",kind:"answer",e:"🎤",he:"עונים: קיץ או חורף",q:"Do you prefer summer or winter? Why?",model:"I prefer summer, because the days are long and I can go to the beach. In winter it is cold and I stay inside.",hint:"I prefer ..., because ..."}
];
