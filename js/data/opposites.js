/* opposites.js: שלב 23.3. זוגות הפכים ונרדפות, נכתבו ביד.
   OPP_RAW: שורה = מילה|ההפך שלה|פירוש המילה|פירוש ההפך. רמות A1 עד B1 בערך (נבדק מול Oxford בכלי בדיקה בלבד).
   SYN_RAW: שורה = מילה פשוטה|מילה קרובה בפירוש (רמה B2 או C1)|פירוש משותף. נבדק מול Oxford בכלי בדיקה בלבד.
   נקרא ב-js/18aj-opposites.js. */
window.OPP_RAW = `
hot|cold|חם|קר
big|small|גדול|קטן
tall|short|גבוה|נמוך (בגובה)
fast|slow|מהיר|איטי
young|old|צעיר|זקן, ישן
happy|sad|שמח|עצוב
good|bad|טוב|רע
easy|difficult|קל|קשה
bright|dark|בהיר, מואר|חשוך
heavy|light|כבד|קל (במשקל)
open|closed|פתוח|סגור
full|empty|מלא|ריק
clean|dirty|נקי|מלוכלך
rich|poor|עשיר|עני
strong|weak|חזק|חלש
thick|thin|עבה|דק
wide|narrow|רחב|צר
deep|shallow|עמוק|רדוד
high|low|גבוה|נמוך
near|far|קרוב|רחוק
early|late|מוקדם|מאוחר
wet|dry|רטוב|יבש
soft|hard|רך|קשה (למגע)
loud|quiet|רועש|שקט
sweet|sour|מתוק|חמוץ
safe|dangerous|בטוח|מסוכן
correct|wrong|נכון|שגוי
true|false|אמת|שקר
same|different|אותו דבר|שונה
cheap|expensive|זול|יקר
polite|rude|מנומס|גס רוח
brave|afraid|אמיץ|מפחד
kind|cruel|אדיב, טוב לב|אכזרי
smart|foolish|חכם|טיפש
busy|free|עסוק|פנוי
awake|asleep|ער|ישן
alive|dead|חי|מת
always|never|תמיד|אף פעם
often|seldom|לעיתים קרובות|לעיתים רחוקות
up|down|למעלה|למטה
in|out|בפנים|בחוץ
on|off|דלוק|כבוי
inside|outside|בתוך|מחוץ
front|back|קדמי, חזית|אחורי, גב
left|right|שמאל|ימין
top|bottom|ראש, פסגה|תחתית
first|last|ראשון|אחרון
begin|end|להתחיל|לסיים
come|go|לבוא|ללכת
buy|sell|לקנות|למכור
give|take|לתת|לקחת
win|lose|לנצח|להפסיד
love|hate|לאהוב|לשנוא
laugh|cry|לצחוק|לבכות
remember|forget|לזכור|לשכוח
arrive|leave|להגיע|לעזוב
enter|exit|להיכנס|לצאת
push|pull|לדחוף|למשוך
ask|answer|לשאול|לענות
teach|learn|ללמד|ללמוד
accept|refuse|לקבל|לסרב
agree|disagree|להסכים|לא להסכים
increase|decrease|לעלות, להגדיל|לרדת, להקטין
rise|fall|לעלות, לקום|ליפול, לרדת
build|destroy|לבנות|להרוס
save|waste|לחסוך, להציל|לבזבז
borrow|lend|ללוות|להשאיל
wake|sleep|להתעורר|לישון
day|night|יום|לילה
morning|evening|בוקר|ערב
summer|winter|קיץ|חורף
north|south|צפון|דרום
east|west|מזרח|מערב
friend|enemy|חבר|אויב
add|remove|להוסיף|להסיר
lift|drop|להרים|להפיל
succeed|fail|להצליח|להיכשל
maximum|minimum|מרבי, מקסימום|מזערי, מינימום
`;
window.SYN_RAW = `
buy|purchase|לקנות
help|assist|לעזור
need|require|להצטרך, לדרוש
try|attempt|לנסות
get|obtain|להשיג
show|demonstrate|להראות, להדגים
end|conclude|לסיים, להסיק
huge|enormous|ענק
angry|furious|כועס, זועם
scared|frightened|מפוחד
tired|exhausted|עייף, מותש
clever|intelligent|חכם
fast|rapid|מהיר
happy|delighted|שמח, מרוצה מאוד
important|significant|חשוב, משמעותי
hard|difficult|קשה
strange|unusual|מוזר, יוצא דופן
rich|wealthy|עשיר
choose|select|לבחור
build|construct|לבנות
fix|repair|לתקן
ask|inquire|לשאול, לברר
answer|reply|לענות
keep|retain|לשמור, להחזיק
stop|cease|להפסיק
begin|commence|להתחיל
enough|sufficient|מספיק
main|primary|עיקרי, ראשי
whole|entire|שלם, כל
sure|certain|בטוח
clear|obvious|ברור, גלוי לעין
usual|typical|רגיל, אופייני
maybe|perhaps|אולי
almost|nearly|כמעט
hurry|rush|למהר
chance|opportunity|הזדמנות
trip|journey|מסע, נסיעה
job|occupation|עבודה, משלח יד
house|residence|בית, מגורים
kid|child|ילד
pretty|attractive|יפה, מושך
brave|courageous|אמיץ
funny|amusing|מצחיק, משעשע
boring|dull|משעמם
cheap|inexpensive|זול
expensive|costly|יקר
dangerous|hazardous|מסוכן
wrong|incorrect|שגוי
right|correct|נכון
finish|complete|לסיים, להשלים
allow|permit|לאפשר, להתיר
forbid|prohibit|לאסור
improve|enhance|לשפר
reduce|decrease|להקטין, להפחית
decide|determine|להחליט, לקבוע
suggest|propose|להציע
explain|clarify|להסביר, להבהיר
gather|collect|לאסוף
guess|estimate|לנחש, להעריך
look at|examine|להסתכל, לבדוק
think|consider|לחשוב, לשקול
want|desire|לרצות, תשוקה
`;
