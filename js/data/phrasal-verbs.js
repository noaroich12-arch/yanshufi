/* phrasal-verbs.js: 80 צירופי פועל נפוצים (פועל + מילית, שהמשמעות שלהם שונה ממה שרואים), רמה B1 עד C1.
   שורה: צירוף|פירוש בעברית|משפט דוגמה (הצירוף מופיע בו כמו שהוא, או עם הטיה של הפועל).
   נוצר ידנית (לא מרשימה רשמית של Oxford), לכן הרמה משוערת. window.PHRASAL = [{p,he,ex}].
   המשחק והכרטיסיות ב-js/17b-phrase-cards.js ו-js/17c-phrase-match.js. */
(function(){
const RAW=`
give up|לוותר|Do not give up, you are close.
look after|לטפל ב-|She looks after her little brother.
look for|לחפש|I am looking for my keys.
look forward to|לצפות ל-|We look forward to the holiday.
look up|לחפש במילון או ברשימה|Look up the word in a dictionary.
look into|לבדוק לעומק|The police will look into the case.
turn down|לדחות הצעה, להנמיך|She turned down the job offer.
turn up|להופיע, להגביר|He turned up late for the lesson.
turn off|לכבות|Please turn off the light.
put off|לדחות למועד מאוחר|Do not put off your homework.
put up with|לסבול, להשלים עם|I cannot put up with the noise.
put on|ללבוש, להעלות הצגה|Put on a coat, it is cold.
take off|להמריא, להסיר בגד|The plane takes off at noon.
take over|להשתלט, לקבל פיקוד|A new manager will take over next month.
take up|להתחיל תחביב|He took up painting last year.
take after|להידמות להורה|She takes after her mother.
bring up|לגדל, להעלות נושא|They brought up three children.
bring about|לגרום ל-|The new law brought about a big change.
carry on|להמשיך|Carry on with your work.
carry out|לבצע|The team carried out an experiment.
break down|להתקלקל, להישבר|Our car broke down on the highway.
break up|להיפרד, להתפרק|The two friends broke up after a fight.
break out|לפרוץ|A fire broke out in the kitchen.
call off|לבטל|They called off the match because of rain.
come across|להיתקל במקרה|I came across an old photo.
come up with|להמציא רעיון|She came up with a clever plan.
cut down|לצמצם, לכרות|He cut down on sugar.
deal with|להתמודד עם|How do you deal with stress?
end up|להגיע בסוף למצב|We ended up in a small village.
figure out|להבין, לפענח|I cannot figure out this puzzle.
find out|לגלות|She found out the truth yesterday.
get along|להסתדר עם אנשים|The two sisters get along well.
get over|להתאושש מ-|It took a week to get over the flu.
get away|לברוח, לצאת לחופשה|The thief tried to get away.
give in|להיכנע|After a long talk, he gave in.
go on|להמשיך, לקרות|What is going on here?
go ahead|להתקדם, לקבל אישור|You can go ahead and start.
go through|לעבור תקופה קשה, לעבור על|She went through a difficult year.
grow up|לגדול|He grew up in a small town.
hold on|לחכות רגע, להחזיק חזק|Hold on, I will be right back.
hold up|לעכב|A big accident held up the traffic.
keep up|לעמוד בקצב|It is hard to keep up with the class.
keep on|להמשיך ללא הפסקה|Keep on trying.
let down|לאכזב|Please do not let me down.
make up|להמציא, להתפייס|He made up a story.
make out|להבחין, להבין|I cannot make out the small letters.
pass out|להתעלף|Two runners passed out in the heat.
pay back|להחזיר חוב|I will pay back the money next week.
pick up|להרים, לאסוף|Please pick up your toys.
point out|להצביע על, להסב תשומת לב|She pointed out a mistake.
run out|להיגמר|We ran out of milk.
run into|להיתקל באדם במקרה|I ran into an old friend today.
set up|להקים, להכין|They set up a new company.
set off|לצאת לדרך, להפעיל|We set off early in the morning.
show up|להופיע, להגיע|He did not show up to the meeting.
sort out|לסדר, לפתור|We need to sort out the problem.
stand for|לייצג, לסמל|What does this word stand for?
stand out|לבלוט|Her red coat stands out in the crowd.
step down|להתפטר מתפקיד|The manager will step down in June.
think over|לשקול|Think over the offer before you answer.
throw away|לזרוק|Do not throw away old clothes.
try out|לנסות, להתנסות|I want to try out the new game.
turn into|להפוך ל-|The small shop turned into a big company.
wake up|להתעורר|I woke up very early today.
work out|להתאמן, להסתדר, לפתור|Things worked out well in the end.
work on|לעבוד על|She is working on a new book.
back up|לגבות, לתמוך|Please back up your files.
check in|להירשם בכניסה|We check in at the hotel at noon.
check out|לבדוק, לעזוב מלון|Check out this new song.
drop out|לנשור|He dropped out of school at sixteen.
fall apart|להתפרק|The old chair fell apart.
fill in|למלא טופס, להחליף|Please fill in the form.
hand in|להגיש|Hand in your test at the end.
hang out|לבלות עם חברים|We hang out at the park.
log in|להתחבר למערכת|Log in with your password.
move on|להמשיך הלאה|It is time to move on.
miss out|להפסיד הזדמנות|Do not miss out on this chance.
rule out|לשלול|The doctor ruled out a serious illness.
settle down|להירגע, להשתקע|They settled down in a quiet town.
sum up|לסכם|Let me sum up the main points.
`;
window.PHRASAL=RAW.trim().split("\n").map(l=>{ const [p,he,ex]=l.split("|"); return {p,he,ex}; });
})();
