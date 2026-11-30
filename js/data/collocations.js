/* collocations.js: 150 צירופי מילים נפוצים (איזו מילה "הולכת" עם איזו מילה), רמה B1 עד C1.
   שורה: חלק ראשון+חלק שני|פירוש בעברית|משפט דוגמה (הצירוף מופיע בו כמו שהוא).
   נוצר ידנית (לא מרשימה רשמית של Oxford), לכן הרמה משוערת. window.COLLOC = [{l,r,he,ex}].
   המשחק והכרטיסיות ב-js/17b-phrase-cards.js ו-js/17c-phrase-match.js. */
(function(){
const RAW=`
make+a decision|לקבל החלטה|It was hard to make a decision.
make+a mistake|לטעות|Everyone can make a mistake.
make+progress|להתקדם|She wants to make progress this year.
make+an effort|להשקיע מאמץ|Please make an effort to be on time.
make+a difference|לעשות שינוי|One kind word can make a difference.
make+a suggestion|להציע הצעה|May I make a suggestion?
make+a plan|לתכנן|We need to make a plan for the trip.
make+money|להרוויח כסף|He wants to make money from his hobby.
make+sense|להיות הגיוני|Your idea does not make sense to me.
make+a living|להתפרנס|She makes a living as a translator.
make+a complaint|להגיש תלונה|I will make a complaint to the manager.
make+an appointment|לקבוע תור|I need to make an appointment with the doctor.
make+a choice|לבחור|You have to make a choice today.
make+a promise|להבטיח|Do not make a promise you cannot keep.
do+homework|להכין שיעורי בית|The kids do homework after lunch.
do+research|לערוך מחקר|Scientists do research in this lab.
do+business|לעשות עסקים|Our company does business with many countries.
do+damage|לגרום נזק|The storm did damage to the roof.
do+your best|להשתדל כמה שאפשר|Just do your best on the exam.
do+a favor|לעשות טובה|Could you do me a favor?
do+harm|להזיק|A little salt will not do harm.
take+a break|לקחת הפסקה|Let us take a break for ten minutes.
take+a chance|לקחת סיכוי|Sometimes you have to take a chance.
take+a risk|לקחת סיכון|Investors take a risk with every deal.
take+place|להתרחש|The meeting will take place on Monday.
take+care of|לטפל ב-|She takes care of her grandmother.
take+advantage of|לנצל|Take advantage of the free lesson.
take+a look|להעיף מבט|Please take a look at this report.
take+part in|להשתתף ב-|Many students take part in the project.
take+notice of|לשים לב ל-|Nobody took notice of the small sign.
take+responsibility for|לקחת אחריות על|He took responsibility for the mistake.
take+action|לפעול|The city must take action now.
have+a conversation|לנהל שיחה|We had a conversation about the future.
have+an effect on|להשפיע על|Sleep has an effect on memory.
have+a meeting|לקיים פגישה|They have a meeting every Sunday.
have+fun|ליהנות|The children had fun at the beach.
have+a headache|לסבול מכאב ראש|I have a headache today.
have+access to|להיות גישה ל-|Everyone should have access to clean water.
have+influence over|להשפיע על|Parents have influence over their children.
give+advice|לתת עצה|My teacher gives advice to new students.
give+a speech|לשאת נאום|The mayor gave a speech at the ceremony.
give+an example|לתת דוגמה|Can you give an example?
give+permission|לתת רשות|The school gave permission to leave early.
give+priority to|לתת עדיפות ל-|Hospitals give priority to serious cases.
give+a presentation|להציג מצגת|She will give a presentation tomorrow.
pay+attention|לשים לב|Please pay attention to the instructions.
pay+a fine|לשלם קנס|He had to pay a fine for parking.
pay+a compliment|לתת מחמאה|It is nice to pay a compliment to a friend.
pay+the price|לשלם את המחיר|You pay the price for being lazy.
pay+a visit|לבקר|We will pay a visit to our aunt.
keep+a promise|לקיים הבטחה|A good friend keeps a promise.
keep+a secret|לשמור סוד|Can you keep a secret?
keep+in touch|לשמור על קשר|Let us keep in touch after the course.
keep+a record|לנהל רישום|Keep a record of all your expenses.
catch+a cold|להצטנן|I think I caught a cold.
catch+fire|להידלק|The old barn caught fire.
catch+sight of|להבחין ב-|I caught sight of a rare bird.
get+permission|לקבל אישור|You must get permission first.
get+a refund|לקבל החזר כסף|He got a refund for the broken phone.
get+lost|ללכת לאיבוד|We got lost in the old city.
reach+a conclusion|להגיע למסקנה|The team reached a conclusion after a long talk.
reach+an agreement|להגיע להסכמה|The two sides reached an agreement.
raise+awareness|להעלות מודעות|The campaign aims to raise awareness of the problem.
raise+money|לגייס כסף|Students raised money for the hospital.
meet+a deadline|לעמוד בתאריך יעד|It is hard to meet a deadline without help.
meet+the requirements|לעמוד בדרישות|She meets the requirements for the job.
draw+attention to|למשוך תשומת לב ל-|The article draws attention to the danger.
draw+a conclusion|להסיק מסקנה|It is too early to draw a conclusion.
run+a business|לנהל עסק|His parents run a business in town.
play+a role|למלא תפקיד|Diet plays a role in health.
set+a goal|להציב מטרה|Set a goal and write it down.
set+an example|לשמש דוגמה|Parents should set an example.
break+a record|לשבור שיא|She broke a record in the swimming race.
break+the law|להפר את החוק|Nobody is allowed to break the law.
break+a promise|להפר הבטחה|He felt bad when he broke a promise.
break+the news|לספר חדשות קשות|I do not want to break the news over the phone.
lose+weight|לרדת במשקל|He wants to lose weight before summer.
lose+touch|לאבד קשר|We lost touch after school.
lose+track of|לאבד את הספירה של|I lost track of time.
save+time|לחסוך זמן|A map will save time.
save+energy|לחסוך באנרגיה|Turn off the light to save energy.
spend+time|לבלות זמן|I like to spend time with my family.
waste+time|לבזבז זמן|Do not waste time on small things.
solve+a problem|לפתור בעיה|Teamwork helps to solve a problem.
face+a problem|להתמודד עם בעיה|Many farmers face a problem with water.
face+the truth|להתמודד עם האמת|Sooner or later we must face the truth.
express+an opinion|להביע דעה|Everyone can express an opinion here.
hold+a meeting|לקיים ישיבה|The board will hold a meeting next week.
win+a prize|לזכות בפרס|She won a prize for her story.
win+an argument|לנצח בוויכוח|He always wants to win an argument.
achieve+a goal|להשיג מטרה|It takes time to achieve a goal.
cast+doubt on|להטיל ספק ב-|New facts cast doubt on the story.
follow+instructions|לפעול לפי הוראות|Please follow instructions carefully.
follow+advice|לפעול לפי עצה|He followed advice from his doctor.
follow+the rules|לציית לכללים|Players must follow the rules.
obey+the law|לציית לחוק|Drivers have to obey the law.
commit+a crime|לבצע פשע|He did not commit a crime.
launch+a campaign|להשיק קמפיין|The city will launch a campaign to save water.
pose+a threat|להוות איום|Fast cars pose a threat to walkers.
pose+a question|להציג שאלה|The writer poses a question at the start.
tell+the truth|לומר את האמת|Please tell the truth.
tell+a lie|לשקר|It is wrong to tell a lie.
heavy+rain|גשם כבד|Heavy rain closed the road.
heavy+traffic|עומס תנועה|We were late because of heavy traffic.
strong+coffee|קפה חזק|He drinks strong coffee in the morning.
fast+food|אוכל מהיר|Fast food is quick but not always healthy.
high+price|מחיר גבוה|The high price surprised us.
close+friend|חבר קרוב|She is a close friend of mine.
deep+sleep|שינה עמוקה|The baby fell into a deep sleep.
bitter+disappointment|אכזבה מרה|Losing the game was a bitter disappointment.
huge+success|הצלחה גדולה|The concert was a huge success.
major+problem|בעיה גדולה|Noise is a major problem in the city.
serious+injury|פציעה קשה|The player has a serious injury.
common+sense|שכל ישר|Use common sense when you cross the road.
social+media|רשתות חברתיות|Social media changes how we talk.
public+transport|תחבורה ציבורית|Public transport is cheap in this city.
mixed+feelings|רגשות מעורבים|She had mixed feelings about moving.
tight+schedule|לוח זמנים צפוף|I have a tight schedule this week.
slim+chance|סיכוי קלוש|There is a slim chance of rain.
sharp+increase|עלייה חדה|There was a sharp increase in prices.
steady+growth|צמיחה יציבה|The company shows steady growth.
sound+advice|עצה טובה|Her father gave her sound advice.
critical+thinking|חשיבה ביקורתית|School should teach critical thinking.
wide+range|מגוון רחב|The shop sells a wide range of books.
fierce+competition|תחרות עזה|There is fierce competition for the job.
highly+likely|סביר מאוד|It is highly likely that he will win.
deeply+concerned|מודאג מאוד|Parents are deeply concerned about the school.
fully+aware|מודע לגמרי|He is fully aware of the risks.
entirely+different|שונה לגמרי|The two cities are entirely different.
widely+known|ידוע לרבים|The song is widely known.
painfully+obvious|ברור עד כאב|The answer was painfully obvious.
seriously+injured|פצוע קשה|Two drivers were seriously injured.
strongly+agree|מסכים בתוקף|I strongly agree with this idea.
a piece of+advice|עצה אחת|Here is a piece of advice.
a sense of+humor|חוש הומור|Our teacher has a good sense of humor.
a lack of+sleep|חוסר שינה|A lack of sleep makes you tired.
a series of+events|שורה של אירועים|A series of events changed her life.
a variety of+foods|מגוון מאכלים|The market sells a variety of foods.
a source of+income|מקור הכנסה|Tourism is a source of income for the town.
a wave of+heat|גל חום|A wave of heat covered the country.
in+charge of|אחראי על|Who is in charge of the project?
on+purpose|בכוונה|He did not break it on purpose.
by+accident|במקרה|I found the key by accident.
in+advance|מראש|Please book the tickets in advance.
on+average|בממוצע|On average, we sleep seven hours.
in+public|בציבור|He does not like to speak in public.
at+risk|בסיכון|Young birds are at risk in winter.
under+pressure|תחת לחץ|She works well under pressure.
in+demand|מבוקש|Nurses are in demand everywhere.
on+time|בזמן|The train arrived on time.
`;
window.COLLOC=RAW.trim().split("\n").map(l=>{ const [p,he,ex]=l.split("|"), [a,b]=p.split("+"); return {l:a,r:b,he,ex}; });
})();
