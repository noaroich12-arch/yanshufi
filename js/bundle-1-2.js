/* js/bundle-1-2.js: חבילה אוטומטית מ-tools/build_bundle.py. לא לערוך כאן, עורכים את קבצי המקור ומריצים שוב. */
;
/* ---- js/data/texts-level-fit.js ---- */
/* התאמת הטקסטים לרמה של התחנה (16.11.2026): בכל טקסט הוחלפו מילים שדורשות צליל שהתחנה עוד לא לימדה
   (למשל צירוף כמו stop או swim בתחנת הצמדים, ch כמו beach בתחנת זוגות התנועות, סיומת ed לפני תחנת הסיומות).
   התוכן והסיפור נשמרו, והתרגום והשאלות עודכנו בהתאם. נבדק בסקריפט text_level.py. */
(function(){
  const T = id => (window.TEXTS||[]).find(t => t.id === id);
  // S: מחליף משפט. chk = שאלת בדיקה חדשה; null = בלי שאלה; undefined = משאיר את השאלה הקיימת
  const S = (id, i, en, he, chk) => { const t = T(id); if(!t || !t.s[i]) return; t.s[i] = [en, he].concat(chk === undefined ? t.s[i].slice(2) : (chk ? [chk] : [])); };
  const Q = (id, i, q) => { const t = T(id); if(t && t.q && t.q[i]) t.q[i] = q; };
  const SET = (id, o) => { const t = T(id); if(t) Object.assign(t, o); };

  /* ---------- התנועות הקצרות (w0): רק עיצור-תנועה-עיצור ---------- */
  S("w0c", 0, "My bag / has a lot / in it:", "בתיק שלי יש הרבה:");
  S("w0d", 0, "Meg: / Kim! Kim!", "מג: קים! קים!");
  S("w0d", 5, "Meg: / It is not a bad bug. / It is a fun bug.", "מג: זה לא חרק רע. זה חרק כיפי.");
  S("b0b", 1, "A pig / has no fan / and no hat.", "לחזיר אין מאוורר ואין כובע.");

  /* ---------- זוגות תנועות (w0.5): בלי ch, בלי צירופים ---------- */
  S("pt1", 5, "Jean sees a seal / by the sea.", "ג׳ין רואה כלב ים ליד הים.");
  SET("pt2", {gl:{sail:"להפליג", deep:"עמוק", neat:"מסודר", seal:"כלב ים"}});
  S("pt2", 1, "Lee and Dean / eat meat / and a pie / by the sea.", "לי ודין אוכלים בשר ופאי ליד הים.");
  S("pt2", 3, "Lee and Dean / sail / on the deep sea.", "לי ודין מפליגים בים העמוק.");
  S("pt2", 4, "Lee and Dean / see a seal.", "לי ודין רואים כלב ים.", ["Who do Lee and Dean see?", ["A seal", "A goat", "A jay"], 0]);
  Q("pt2", 1, ["פרט", "What do Lee and Dean eat?", ["Meat and a pie", "Peas", "Soap"], 0]);
  SET("pt3", {gl:{meet:"להיפגש", noon:"צהריים", read:"לקרוא", tea:"תה"}});
  S("pt3", 0, "Dean, / meet me / by the sea / at noon.", "דין, היפגש איתי ליד הים בצהריים.");
  S("pt3", 2, "Tea and a pie / for Dean and Jean.", "תה ופאי בשביל דין וג׳ין.");
  S("pt3", 3, "We can read / and eat / by the sea.", "נוכל לקרוא ולאכול ליד הים.");
  Q("pt3", 1, ["פרט", "What is there for Dean and Jean?", ["Tea and a pie", "Meat and soap", "A goat"], 0]);
  SET("pt4", {gl:{moon:"ירח", light:"אור", high:"גבוה", deep:"עמוק"}});
  S("pt4", 4, "Lee: / The moon is high!", "לי: הירח גבוה!");
  S("pt5", 1, "It can eat meat / and eel.", "הוא יכול לאכול בשר וצלופחים.");
  S("pt5", 2, "A seal / can leap / in the sea.", "כלב ים יכול לקפוץ בים.");
  SET("pt6", {t:"Boat Days by the Sea", he:"ימי סירה ליד הים", gl:{sail:"להפליג", fee:"תשלום", noon:"צהריים", sea:"ים"}});
  S("pt6", 0, "Boat days / by the sea!", "ימי סירה ליד הים!");
  S("pt6", 1, "Day by day / in May, / Joan and Dean / sail.", "יום אחרי יום במאי, ג׳ואן ודין מפליגים.");
  S("pt6", 2, "Meet Joan and Dean / by the sea.", "היפגשו עם ג׳ואן ודין ליד הים.");
  S("pt6", 3, "Keep a coat, / for the sea is cool.", "קחו מעיל, כי הים קריר.", ["When do Joan and Dean sail?", ["Day by day in May", "At night", "In a pool"], 0]);
  S("pt6", 4, "Eat a meal / by the sea / at noon.", "אכלו ארוחה ליד הים בצהריים.");
  S("pt6", 5, "You pay no fee!", "לא משלמים כלום!");
  Q("pt6", 1, ["הסקה", "Do you pay a fee?", ["No", "Yes", "Only at night"], 0]);

  /* ---------- צמדים (w1): sh, ch, th, ck, ng... בלי צירופים כמו st, sw, dr ---------- */
  S("w1a", 2, "Then / a duck / gets in the shop.", "ואז ברווז נכנס לחנות.");
  S("w1a", 7, "The duck / runs back / to his bath / with a shell.", "הברווז רץ בחזרה לאמבטיה שלו עם צדף.");
  SET("w1b", {gl:{deck:"מרפסת", match:"משחק", chips:"צ׳יפס"}});
  S("w1b", 0, "Josh!", "ג׳וש!");
  S("w1b", 1, "I am on the bus / with Rich.", "אני באוטובוס עם ריץ׳.");
  S("w1b", 3, "Can you get / fish and chips?", "אתה יכול להביא דג וצ׳יפס?");
  S("w1b", 4, "Get a big bun / with them.", "תביא גם לחמנייה גדולה.");
  S("w1b", 5, "We will sit / on the deck / with Beth.", "נשב על המרפסת עם בת׳.");
  Q("w1b", 0, ["רעיון", "מה סת׳ מבקש מג׳וש?", ["להביא אוכל", "לבוא לאוטובוס", "להתקשר לבת׳"], 0]);
  Q("w1b", 1, ["פרט", "עם מי סת׳ באוטובוס?", ["עם ריץ׳", "עם בת׳", "לבד"], 0]);
  Q("w1b", 2, ["פרט", "איפה הם ישבו?", ["על המרפסת", "באוטובוס", "בבית"], 0]);
  S("w1c", 3, "3. Mix the dill / with a bit of / hot fat.", "3. ערבבו את השמיר עם קצת שומן חם.");
  Q("w1c", 0, ["סדר", "מה עושים לפני שמערבבים עם השומן?", ["קוצצים את השמיר", "שמים בתנור", "אוכלים"], 0]);
  SET("w1e", {gl:{webs:"קרום בין האצבעות", quack:"קוואק, קול של ברווז", bill:"מקור"}});
  S("w1e", 0, "Ducks / sit on the sea / and bob.", "ברווזים יושבים על הים ומתנדנדים.");
  S("w1e", 1, "A duck / has webs / on its feet.", "לברווז יש קרום בין האצבעות.");
  S("w1e", 2, "The webs / let it / kick in the sea.", "הקרום עוזר לו לחתור בים.", ["במה הקרום עוזר?", ["לחתור בים", "לרוץ", "לישון"], 0]);
  S("w1e", 3, "A duck / has a bill, / not lips.", "לברווז יש מקור, לא שפתיים.");
  S("w1e", 5, "A duck / sits on its eggs.", "הברווזה יושבת על הביצים שלה.");
  S("w1f", 3, "The king / sings / and sings.", "המלך שר ושר.");
  S("w1f", 4, "Bang, bang, / bash the pot!", "באנג, באנג, תופפו על הסיר!", ["על מה מתופפים?", ["על סיר", "על דלת", "על שולחן"], 0]);
  S("w1f", 5, "Will the king / get up? / Yes, he will!", "המלך יקום? כן, הוא יקום!");
  S("b1a", 3, "The duck / had no wish / for cash.", "הברווז לא רצה כסף.");
  S("b1a", 4, "The duck said: / I wish / to be with my pals / on the sea.", "הברווז אמר: אני רוצה להיות עם החברים שלי בים.");
  S("b1a", 5, "The fish / let him / go back.", "הדג נתן לו לחזור.");
  S("b1a", 6, "The duck / was not rich, / but he had his pals.", "הברווז לא היה עשיר, אבל היו לו חברים.");
  SET("b1b", {gl:{moth:"עש", wings:"כנפיים", thick:"עבה", log:"בול עץ"}});
  S("b1b", 1, "Moths / zip and zip / at night.", "עשים עפים מהר בלילה.");
  S("b1b", 2, "A moth / can sit / on a thick log / and wait and wait.", "עש יכול לשבת על בול עץ עבה ולחכות ולחכות.");
  S("b1b", 3, "Its wings / match the log, / so a bat / can not see it.", "הכנפיים שלו דומות לבול העץ, אז עטלף לא רואה אותו.", ["למה העטלף לא רואה את העש?", ["הכנפיים דומות לבול העץ", "הוא קטן מאוד", "הוא שקוף"], 0]);
  S("b1b", 4, "Moths / rush / to a light / at night.", "עשים ממהרים אל אור בלילה.");
  Q("b1b", 0, ["פרט", "מתי עשים עפים?", ["בלילה", "רק בצהריים", "בחורף בלבד"], 0]);
  Q("b1b", 1, ["הסקה", "למה מסוכן לעש להתקרב לאור?", ["עטלף יכול לתפוס אותו", "האור קר מדי והעש מתקרר", "הוא נרטב מהאור ולא יכול לעוף"], 0]);

  /* ---------- צירופים (w2): צירופים כן, אבל בלי e קסומה, בלי ar/or, בלי סיומות ומילים ארוכות ---------- */
  S("w2a", 1, "It was hot, / and the frog / felt it had to / get wet.", "היה חם, והצפרדע הרגישה שהיא חייבת להירטב.");
  SET("w2b", {gl:{lost:"אבד", spot:"כתם", strap:"רצועה", tag:"תג"}});
  S("w2b", 1, "His pet tag / says: / Champ.", "על התג שלו כתוב: צ׳אמפ.");
  S("w2b", 2, "He is black / with a tan spot / on his chest.", "הוא שחור עם כתם חום-בהיר על החזה.", ["איפה הכתם?", ["על החזה", "על הזנב", "על האוזן"], 0]);
  S("w2b", 3, "He has / a red strap / on his neck.", "יש לו רצועה אדומה על הצוואר.");
  S("w2b", 5, "He is a good dog, / and he can sit, / stand / and spin.", "הוא כלב טוב, והוא יודע לשבת, לעמוד ולהסתובב.");
  Q("w2b", 1, ["פרט", "איזה צבע הרצועה?", ["אדום", "שחור", "לבן"], 0]);
  Q("w2b", 3, ["נכון/לא", "צ׳אמפ יודע להסתובב.", ["נכון", "לא נכון"], 0]);
  SET("w2d", {gl:{nest:"קן", nuts:"אגוזים", strong:"חזק", dig:"לחפור"}});
  S("w2d", 0, "Ants / are bugs.", "נמלים הן חרקים.");
  S("w2d", 1, "Ants / dig a nest / in the sand.", "נמלים חופרות קן בחול.");
  S("w2d", 3, "It can lift / a nut / as big as it.", "היא יכולה להרים אגוז גדול כמוה.", ["מה נמלה יכולה להרים?", ["אגוז גדול כמוה", "אבן ענקית", "כלב"], 0]);
  S("w2d", 5, "Lots of ants / get the nuts.", "הרבה נמלים מביאות אגוזים.");
  S("w2d", 6, "Lots of ants / dig.", "הרבה נמלים חופרות.");
  S("w2d", 7, "Can ants / swim? / No! / Ants can not swim well.", "נמלים יודעות לשחות? לא! נמלים לא שוחות טוב.");
  SET("w2e", {gl:{trip:"טיול", swans:"ברבורים", snack:"חטיף", crust:"קרום, קצה של לחם"}});
  S("w2e", 4, "I had / a crust / and a swan / got it / in its bill!", "החזקתי קצה של לחם, וברבור לקח אותו במקור!");
  S("w2e", 5, "Then / I fell / flat / in the mud!", "ואז נפלתי ישר לבוץ!");
  S("w2e", 6, "Gran said: / What a mess!", "סבתא אמרה: איזה בלגן!");
  Q("w2e", 1, ["סדר", "מה קרה אחרי שהברבור לקח את הלחם?", ["הכותב נפל לבוץ", "הם הלכו הביתה", "סבתא בכתה"], 0]);
  Q("w2e", 3, ["מילה", "מה זה crust?", ["קצה של לחם", "ברבור", "בוץ"], 0]);
  SET("b2a", {t:"The Ant and the Frog", he:"הנמלה והצפרדע", gl:{frog:"צפרדע", nuts:"אגוזים", frost:"כפור", sing:"לשיר"}});
  S("b2a", 0, "In spring, / the ant / went from the grass / to her nest / with bits of nuts.", "באביב הנמלה הלכה מהדשא לקן שלה עם חתיכות של אגוזים.");
  S("b2a", 1, "The frog / sat / and sang / all day.", "הצפרדע ישבה ושרה כל היום.");
  S("b2a", 3, "I must / stack / the nuts / for the cold, / said the ant.", "אני חייבת לערום את האגוזים לקראת הקור, אמרה הנמלה.", ["למה הנמלה עובדת?", ["כדי שיהיה לה אוכל בקור", "כי היא אוהבת לשיר", "כי הצפרדע ביקשה"], 0]);
  S("b2a", 4, "Then / the frost / set in.", "ואז הגיע הכפור.");
  S("b2a", 5, "The frog / had no snack / and felt sad.", "לצפרדע לא היה חטיף, והיא הייתה עצובה.");
  S("b2a", 6, "The ant / let the frog / in, / and they had / a snack of nuts.", "הנמלה הכניסה את הצפרדע, והן אכלו יחד חטיף של אגוזים.");
  S("b2a", 7, "The next spring, / the frog / sang / and dug / with the ant.", "באביב שאחרי, הצפרדע שרה וגם חפרה עם הנמלה.");
  Q("b2a", 0, ["רעיון", "מה המסר?", ["כדאי להתכונן מראש, וטוב לעזור לאחרים", "לשיר זה בזבוז", "נמלים לא אוהבות צפרדעים"], 0]);
  Q("b2a", 1, ["סדר", "מה קרה אחרי שהגיע הכפור?", ["לצפרדע לא היה אוכל", "הנמלה שרה", "האביב חזר"], 0]);
  Q("b2a", 2, ["הסקה", "מה הצפרדע למדה?", ["לעזור וגם לשיר", "לא לשיר לעולם", "לברוח מהקור"], 0]);
  S("b2b", 2, "A tadpole / has a tail / and swims / as fish do.", "לראשן יש זנב, והוא שוחה כמו דג.");
  S("b2c", 0, "To Gran and Gramps,", "לסבתא ולסבא,");
  S("b2c", 7, "Hugs, / Fred", "חיבוקים, פרד");

  /* ---------- ה-e הקסומה (w3): בלי ow/ew, בלי ar/or/er, בלי סיומות ---------- */
  S("w3a", 7, "Mike / gave the kite / a poke, / and it slid / off the pine.", "מייק נתן לעפיפון דחיפה, והוא החליק מהאורן.");
  S("w3b", 0, "Hi Jane,", "היי ג׳יין,");
  S("w3b", 2, "It is red, / and it has / a bell / and a big box.", "הם אדומים, ויש להם פעמון וארגז גדול.", ["מה יש לאופניים?", ["פעמון וארגז", "מנוע", "שלושה גלגלים"], 0]);
  S("w3b", 4, "The rule / is to / put on / a bike hat.", "הכלל הוא לשים כובע אופניים.");
  S("w3b", 6, "It is a nice, / nice gift!", "זו מתנה נחמדה מאוד!");
  S("w3b", 7, "Hugs, / Rose", "חיבוקים, רוז");
  SET("w3d", {gl:{scales:"קשקשים", shed:"להשיל", smell:"להריח", bite:"להכיש"}});
  S("w3d", 3, "As it gets big, / it sheds / its skin.", "כשהוא גדל, הוא משיל את העור.");
  S("w3d", 4, "A snake / can smell well, / and it can see / at night.", "נחש מריח טוב, והוא יכול לראות בלילה.");
  S("w3d", 5, "Lots of snakes / are safe, / but not all. / A snake / can bite.", "הרבה נחשים לא מסוכנים, אבל לא כולם. נחש יכול להכיש.");
  Q("w3d", 1, ["פרט", "מתי הנחש יכול לראות?", ["בלילה", "רק בצהריים", "אף פעם"], 0]);
  S("w3e", 1, "Amy: / He is fluffy / and fat.", "איימי: הוא פרוותי ושמנמן.");
  S("w3e", 3, "Amy: / I see a tag. / It says: / My home is / 9 Lime Lane.", "איימי: אני רואה תג. כתוב: הבית שלי ברחוב ליים 9.");
  S("w3e", 5, "Amy: / To his home, / Lucy!", "איימי: לבית שלו, לוסי!");
  Q("w3e", 0, ["הסקה", "למה איימי אמרה 'To his home, Lucy'?", ["כי לוסי רצתה לשמור את הגור", "כי הן גרות יחד", "כי הגור רעב"], 0]);
  SET("b3a", {t:"The Fox and the Snail", he:"השועלה והחילזון", gl:{fox:"שועל", snail:"חילזון", race:"מרוץ", line:"קו"}});
  S("b3a", 0, "A fox / made fun / of a snail / that was not quick.", "שועלה צחקה על חילזון שלא היה מהיר.");
  S("b3a", 2, "The fox / ran fast, / and then / she sat / in the shade.", "השועלה רצה מהר, ואז ישבה בצל.");
  S("b3a", 3, "I have time / for a nap, / she said, / and she slept.", "יש לי זמן לנמנם, היא אמרה, ונרדמה.", ["מה השועלה עשתה באמצע המרוץ?", ["נמנמה", "אכלה", "שחתה"], 0]);
  S("b3a", 6, "When the fox / woke up, / the snail / was at the line!", "כשהשועלה התעוררה, החילזון כבר היה בקו הסיום!");
  Q("b3a", 1, ["הסקה", "למה השועלה הפסידה?", ["היא הייתה בטוחה מדי בעצמה", "היא נפצעה", "החילזון רימה"], 0]);
  S("b3b", 0, "Ice / is made / in the cold.", "קרח נוצר בקור.");
  S("b3b", 1, "When a lake / gets cold, / it makes ice.", "כשאגם מתקרר, נוצר בו קרח.");
  S("b3b", 2, "Ice / takes up / a lot of space, / so it is light.", "קרח תופס הרבה מקום, ולכן הוא קל.");
  S("b3b", 4, "When it is cold, / ice / makes a lid / on a lake.", "כשקר, הקרח עושה מכסה על האגם.");
  S("b3b", 5, "The fish / stay safe / in the lake, / not in the ice.", "הדגים נשארים בטוחים באגם, לא בתוך הקרח.");

  /* ---------- שתי אותיות תנועה (w4) ---------- */
  SET("w4a", {gl:{sail:"להפליג", steer:"לנווט", reach:"להגיע", top:"החלק העליון"}});
  S("w4a", 6, "Jean can keep / the boat / on top of the sea.", "ג׳ין יכולה לשמור על הסירה מעל המים.", ["Where does Jean keep the boat?", ["on top of the sea", "under the sea", "on the road"], 0]);
  SET("w4c", {gl:{seek:"לחפש", queen:"מלכה", team:"קבוצה", bloom:"פרח"}});
  S("w4c", 0, "Bees / seek sweet / blooms.", "דבורים מחפשות פרחים מתוקים.");
  S("w4c", 1, "A bee / can reach / a bloom / in the deep green leaves.", "דבורה יכולה להגיע לפרח בין העלים הירוקים העמוקים.");
  S("w4c", 6, "We need / bees / for the blooms / and the trees.", "אנחנו צריכים דבורים בשביל הפרחים והעצים.");
  Q("w4c", 0, ["רעיון", "Why do we need bees?", ["They help blooms and trees", "They make rain", "They cook meals"], 0]);
  Q("w4c", 1, ["פרט", "What do bees seek?", ["Sweet blooms", "Boats", "Coats"], 0]);
  SET("b4b", {gl:{breeze:"משב רוח", stream:"נחל", grow:"לצמוח", float:"לצוף"}});
  S("b4b", 4, "The deer / leaves / the seed / by a stream.", "האייל משאיר את הגרעין ליד נחל.");
  Q("b4b", 2, ["מילה", "'stream' means...", ["a little river", "a deep sea", "a tall tree"], 0]);

  /* ---------- r וצלילים מיוחדים (w5): בלי סיומות ed/ing/er ובלי מילים ארוכות, לכן הסיפורים בזמן הווה ---------- */
  SET("w5a", {gl:{storm:"סערה", barn:"אסם, רפת", cow:"פרה", loud:"רועש", gate:"שער", roar:"לשאוג"}});
  S("w5a", 1, "One day, / dark clouds / fill the sky.", "יום אחד, עננים כהים ממלאים את השמיים.");
  S("w5a", 2, "The thunder / is loud, / and the cows / are in a fright.", "הרעם רועש, והפרות מבוהלות.");
  S("w5a", 3, "Carl / runs out / in his boots.", "קרל רץ החוצה במגפיים.");
  S("w5a", 4, "He swings / the barn gate / wide / and shouts, / 'Come in, girls!'", "הוא פותח לרווחה את שער הרפת וצועק: בואו פנימה, בנות!");
  S("w5a", 5, "One by one, / the cows / turn / and go in.", "אחת אחת, הפרות מסתובבות ונכנסות.");
  S("w5a", 6, "But one cow, / Pearl, / is not there.", "אבל פרה אחת, פרל, לא שם.");
  S("w5a", 7, "Carl finds her / by a large oak. / She shakes / with fear.", "קרל מוצא אותה ליד אלון גדול. היא רועדת מפחד.", ["איפה קרל מוצא את פרל?", ["ליד אלון", "ברפת", "בשדה התירס"], 0]);
  S("w5a", 8, "He pats her / and walks her / to the barn.", "הוא מלטף אותה ומוליך אותה לרפת.");
  S("w5a", 9, "That night, / the storm roars, / but all the cows / are warm / and safe.", "באותו לילה הסערה שואגת, אבל כל הפרות חמות ובטוחות.");
  Q("w5a", 1, ["סדר", "מה קרל עושה אחרי שכל הפרות נכנסות?", ["מחפש את פרל", "הולך לישון", "סוגר את החווה"], 0]);
  Q("w5a", 3, ["מילה", "She shakes כאן פירושו...", ["היא רועדת", "היא אוכלת", "היא שרה"], 0]);
  Q("w5a", 4, ["הפניה", "במשפט 'Carl finds her', מי זו her?", ["פרל", "הרועה", "הסערה"], 0]);
  S("w5b", 2, "An owl / can not / turn its eyes, / so it turns / its head / far round.", "ינשוף לא יכול להזיז את העיניים, אז הוא מסובב את הראש הרבה מסביב.");
  S("w5b", 4, "Their soft down / lets them fly / with no sound.", "הנוצות הרכות שלהם מאפשרות להם לעוף בלי קול.");
  S("w5b", 6, "At dawn, / owls / rest / in trees / or in old barns.", "עם שחר, ינשופים נחים בעצים או באסמים ישנים.");
  SET("w5c", {gl:{mayor:"ראש העיר", park:"פארק", dirt:"לכלוך", fix:"לתקן", swings:"נדנדות", crew:"צוות"}});
  S("w5c", 2, "This note / is on the park / near my house.", "המכתב הזה הוא על הפארק שליד הבית שלי.");
  S("w5c", 3, "Two swings / have torn seats, / and there is dirt / and trash / on the turf.", "לשתי נדנדות יש מושבים קרועים, ויש לכלוך וזבל על הדשא.", ["מה הבעיה בפארק?", ["נדנדות קרועות וזבל", "אין עצים", "הוא סגור"], 0]);
  S("w5c", 5, "Can you / please / send a crew / to fix the swings?", "תוכל בבקשה לשלוח צוות לתקן את הנדנדות?");
  SET("w5d", {gl:{choose:"לבחור", coins:"מטבעות", save:"לחסוך", worth:"שווה"}});
  S("w5d", 4, "Roy: / Oh. / I do not have / that much.", "רוי: אוי. אין לי כל כך הרבה.");
  SET("b5a", {gl:{thorn:"קוץ", paw:"כף רגל", roar:"שאגה", beast:"חיה", purr:"גרגור"}});
  S("b5a", 0, "A lion / sat / by a large oak / and let out / a roar of pain.", "אריה ישב ליד אלון גדול והשמיע שאגת כאב.");
  S("b5a", 2, "All the beasts / ran off / in fear.", "כל החיות ברחו בפחד.");
  S("b5a", 4, "Hold still, / she said, / and she took / the thorn out / with her beak.", "אל תזוז, היא אמרה, והוציאה את הקוץ במקור.");
  S("b5a", 5, "The lion / let out / a soft purr / and bent low.", "האריה השמיע גרגור רך והתכופף נמוך.");
  S("b5a", 6, "From that day, / no beast / will harm / the brown bird / in the wood.", "מאותו יום, אף חיה לא תפגע בציפור החומה ביער.");
  SET("b5b", {gl:{bolt:"ברק", thunder:"רעם", spark:"ניצוץ", count:"לספור"}});
  S("b5b", 0, "In a storm, / clouds / fill with / tiny bits of ice.", "בזמן סערה, העננים מתמלאים בחלקיקי קרח קטנטנים.");
  S("b5b", 2, "Then / a huge spark / jumps / from cloud to ground: / a bolt!", "ואז ניצוץ ענק קופץ מהענן אל הקרקע: ברק!");
  S("b5b", 3, "The bolt / is so hot / that the air / near it / bursts out.", "הברק חם כל כך שהאוויר לידו מתפוצץ החוצה.");
  S("b5b", 5, "We see / the bolt / first, / for light / is quick, / and sound / is slow.", "אנחנו רואים קודם את הברק, כי האור מהיר והקול איטי.");
  S("b5b", 6, "Count / from the bolt / to the boom / to see / how far / the storm is.", "ספרו מהברק עד הרעם כדי לדעת כמה רחוקה הסערה.");
  SET("b5c", {gl:{count:"ספירה", glasses:"משקפת", park:"פארק", free:"בחינם", pro:"מקצוען"}});
  S("b5c", 2, "When: / Sunday, / March 3rd, / 7 to 10 a.m.", "מתי: יום ראשון, 3 במרץ, משבע עד עשר בבוקר.");
  S("b5c", 3, "You do not need / to be a pro.", "לא צריך להיות מקצוען.");
  S("b5c", 5, "Bring / a warm coat / and a pen. / Bird glasses / are good / if you have them.", "הביאו מעיל חם ועט. משקפת לציפורים טובה, אם יש לכם.");
  S("b5c", 6, "It is free, / and it helps / to keep / birds safe!", "זה בחינם, וזה עוזר לשמור על הציפורים!");

  /* ---------- סיומות ותחיליות (w6): סיומות כן, אבל בלי מילים ארוכות של התחנה הבאה ובלי ph/gh ---------- */
  S("w6a", 5, "We baked / sixty buns / and packed them / in boxes.", "אפינו שישים לחמניות וארזנו אותן בקופסאות.");
  S("w6a", 7, "The lady next door / was helpful / and unlocked the door / with her spare key.", "השכנה מהבית ליד עזרה ופתחה את הדלת עם המפתח הרזרבי שלה.");
  Q("w6a", 1, ["פרט", "כמה לחמניות אפו?", ["שישים", "שישה", "שש עשרה"], 0]);
  S("w6b", 4, "Then, / wet the soil / till it is damp, / not soaking.", "אחר כך, מרטיבים את האדמה עד שהיא לחה, לא ספוגה.");
  S("w6b", 6, "Wait / and wait. / In a week / or so, / you will see / a tiny green shoot.", "צריך לחכות ולחכות. אחרי שבוע בערך תראו נבט ירוק קטנטן.", ["מתי רואים נבט?", ["אחרי שבוע בערך", "מחר", "אחרי שנה"], 0]);
  S("w6c", 1, "The other turtles / mocked him / and said, / 'You will never win / a race!'", "הצבים האחרים לעגו לו ואמרו: לעולם לא תנצח במרוץ!");
  S("w6c", 3, "The faster turtles / rushed off, / jumping / and splashing.", "הצבים המהירים יותר מיהרו קדימה, קופצים ומתיזים.");
  S("w6c", 5, "Tim / walked slowly / and carefully / past the puddle.", "טים הלך לאט ובזהירות ליד השלולית.");
  S("w6c", 7, "After that, / no one / mocked Tim / at all.", "אחרי זה, אף אחד כבר לא לעג לטים.");
  Q("w6c", 3, ["סדר", "מה קרה בסוף?", ["אף אחד לא לעג לטים יותר", "טים הפסיד", "המרוץ בוטל"], 0]);
  SET("w6d", {gl:{collected:"אספו", donated:"תרמו", shelter:"מקלט", sheets:"סדינים", thankful:"אסיר תודה"}});
  S("w6d", 0, "Last month, / the kids / in Class 5B / started / to help / the dogs and cats / in town.", "בחודש שעבר הילדים בכיתה ה׳2 התחילו לעזור לכלבים ולחתולים בעיר.");
  S("w6d", 1, "They collected / old sheets / and quilts / for the pet shelter / in their town.", "הם אספו סדינים ושמיכות ישנים בשביל מקלט החיות בעיר שלהם.");
  S("w6d", 2, "Each kid / asked / moms, / dads / and pals / to help.", "כל ילד ביקש מאמהות, מאבות ומחברים לעזור.");
  S("w6d", 7, "The class / is now thinking / of the next way / to help.", "הכיתה כבר חושבת על הדרך הבאה לעזור.");
  SET("w6e", {t:"Beth Is Sick", he:"בת׳ חולה", gl:{sneeze:"להתעטש", throat:"גרון", rest:"מנוחה", hurts:"כואב"}});
  S("w6e", 0, "Nurse: / Hi, Beth. / How are you feeling?", "אחות: היי, בת׳. איך את מרגישה?");
  S("w6e", 1, "Beth: / Not well. / My throat hurts, / and I sneeze / a lot.", "בת׳: לא טוב. הגרון כואב לי, ואני מתעטשת הרבה.");
  S("w6e", 2, "Nurse: / Did you feel / hot?", "אחות: הרגשת חום?");
  S("w6e", 3, "Beth: / Yes, / last night / it was / high.", "בת׳: כן, אתמול בלילה החום היה גבוה.", ["מתי היה לבת׳ חום?", ["אתמול בלילה", "הבוקר", "לפני שבוע"], 0]);
  S("w6e", 4, "Nurse: / I think / it is a cold. / Drink / lots of warm tea / and rest / for three days.", "אחות: אני חושבת שזו הצטננות. תשתי הרבה תה חם ותנוחי שלושה ימים.");
  S("w6e", 5, "Beth: / Can I go / to my dance class?", "בת׳: אני יכולה ללכת לחוג ריקוד?");
  S("w6e", 6, "Nurse: / Not this week. / When you feel well, / you can dance / once more.", "אחות: לא השבוע. כשתרגישי טוב, תוכלי לרקוד שוב.");
  Q("w6e", 0, ["פרט", "מה האחות ממליצה?", ["לשתות תה חם ולנוח", "לרקוד", "ללכת לבית הספר"], 0]);
  Q("w6e", 1, ["הסקה", "איך בת׳ מרגישה כשהיא שומעת שאין חוג השבוע?", ["כנראה מאוכזבת", "שמחה מאוד", "כועסת על האחות"], 0]);
  SET("b6a", {t:"The Boastful Jay", he:"העורבני הרברבן", gl:{jay:"עורבני (ציפור כחולה)", boastful:"רברבן", tail:"זנב", useful:"שימושי"}});
  S("b6a", 0, "A blue jay / walked up and down / the yard, / showing off / his bright tail.", "עורבני כחול הלך הלוך ושוב בחצר והשוויץ בזנב הצבעוני שלו.");
  S("b6a", 4, "The jay / tried / and jumped, / but he only reached / the top / of the fence.", "העורבני ניסה וקפץ, אבל הגיע רק לראש הגדר.", ["לאן הגיע העורבני?", ["לראש הגדר", "מעל העננים", "לגג"], 0]);
  S("b6a", 1, "Look at me! / I am the finest / of all the birds!", "תסתכלו עליי! אני הציפור הכי יפה מכל הציפורים!");
  S("b6a", 3, "Your tail / is lovely, / said the crane, / but can you fly / up past the clouds?", "הזנב שלך יפה, אמר העגור, אבל אתה יכול לעוף אל מעבר לעננים?");
  S("b6a", 6, "A fine tail / is nice, / the jay said softly, / but useful wings / count too.", "זנב יפה זה נחמד, אמר העורבני בשקט, אבל גם כנפיים שימושיות חשובות.");
  S("b6b", 0, "Our bodies / do best / when they stay / near 37 degrees.", "הגוף שלנו עובד הכי טוב כשהוא נשאר קרוב ל-37 מעלות.");
  S("b6b", 3, "The moving muscles / make heat / and warm us up.", "השרירים שזזים מייצרים חום ומחממים אותנו.");
  Q("b6a", 2, ["הסקה", "מה העורבני הבין בסוף?", ["שגם תועלת חשובה, לא רק יופי", "שהוא יודע לעוף", "שהעגור מכוער"], 0]);
  S("b6b", 4, "When we are / too hot, / we start sweating.", "כשחם לנו מדי, אנחנו מתחילים להזיע.");
  S("b6b", 6, "Both / are smart tricks / to keep / the body safe.", "שתיהן דרכים חכמות לשמור על הגוף.");
  Q("b6b", 1, ["פרט", "מה קורה כשחם לנו מדי?", ["מתחילים להזיע", "רועדים", "נרדמים"], 0]);
  SET("b6c", {gl:{trusted:"סמכת", kind:"אדיב", scared:"מפוחד", braver:"אמיצה יותר"}});
  S("b6c", 1, "This note / is to thank you / for the best year / I have had.", "המכתב הזה הוא כדי להודות לך על השנה הכי טובה שהייתה לי.");
  S("b6c", 2, "At the start, / I was scared / and hated / reading out loud.", "בהתחלה פחדתי ושנאתי לקרוא בקול.");
  S("b6c", 3, "You were / kind / and never rushed me.", "היית אדיב ואף פעם לא האצת בי.", ["איך המורה התנהג?", ["באדיבות ובלי לחץ", "בכעס", "בחוסר עניין"], 0]);
  S("b6c", 4, "You trusted me / when I did not.", "סמכת עליי, גם כשאני לא סמכתי.");
  S("b6c", 5, "Now / I am reading / my third book / this month, / and I feel / much braver.", "עכשיו אני קוראת את הספר השלישי שלי החודש, ואני מרגישה הרבה יותר אמיצה.");
  Q("b6c", 1, ["סדר", "איך לילי הרגישה בהתחלה?", ["מפוחדת", "בטוחה בעצמה", "משועממת"], 0]);
  Q("b6c", 2, ["הסקה", "מה עזר ללילי יותר מכל?", ["האדיבות והאמון של המורה", "ספרים קלים", "שיעורי בית"], 0]);

  /* ---------- מילים ארוכות (w7): הברות כן, אבל בלי ph, gh, tion ומילים שזוכרים בעל פה של התחנה הבאה ---------- */
  S("w7a", 0, "The octopus / is one of / the most amazing animals / in the sea.", "התמנון הוא אחת החיות המדהימות ביותר בים.");
  S("w7a", 1, "It has / long arms / and no bones / at all.", "יש לו זרועות ארוכות ואין לו עצמות בכלל.");
  S("w7a", 2, "Since it has / no bones, / it can squeeze / into a hole / as small as a coin.", "מפני שאין לו עצמות, הוא יכול להשתחל לתוך חור קטן כמו מטבע.");
  SET("w7b", {gl:{inventor:"ממציאה", problem:"בעיה", elderly:"מבוגרים, קשישים", finally:"לבסוף", designed:"תכננה"}});
  S("w7b", 2, "Her grandmother / did not see well, / and she fell / a lot / at night.", "סבתה לא ראתה טוב, והיא נפלה הרבה בלילה.");
  S("w7b", 8, "Today, / her lamp / helps / thousands of elderly adults / walk safely / at night.", "היום המנורה שלה עוזרת לאלפי מבוגרים ללכת בבטחה בלילה.");
  S("w7c", 0, "Most adults / spend / about one third / of their lives / sleeping.", "רוב המבוגרים מבלים בערך שליש מחייהם בשינה.");
  SET("w7d", {t:"The Hippo and the Mouse", he:"ההיפופוטם והעכבר", gl:{hippo:"היפופוטם", trapped:"לכוד", net:"רשת", promise:"הבטחה", forget:"לשכוח"}});
  S("w7d", 0, "A huge hippo / was walking / in the forest / when he nearly / stepped on a tiny mouse.", "היפופוטם ענק הלך ביער כשכמעט דרך על עכבר קטנטן.");
  S("w7d", 2, "The hippo / chuckled. / 'How can / a little mouse / ever help / a hippo?'", "ההיפופוטם צחקק. איך עכבר קטן יוכל אי פעם לעזור להיפופוטם?");
  S("w7d", 4, "A few weeks later, / hunters / set a thick net, / and the hippo / was trapped.", "כמה שבועות אחר כך, ציידים הציבו רשת עבה, וההיפופוטם נלכד.", ["מה קרה להיפופוטם?", ["נלכד ברשת", "נפל לבור", "הלך לאיבוד"], 0]);
  S("w7d", 5, "He pulled / and pulled, / but he was not able / to escape.", "הוא משך ומשך, אבל לא הצליח לברוח.");
  S("w7d", 6, "Suddenly, / a small voice / spoke up. / It was the mouse!", "פתאום קול קטן דיבר. זה היה העכבר!");
  S("w7d", 7, "The mouse / chewed / at the ropes, / one by one, / until the hippo / was free.", "העכבר כרסם את החבלים, אחד אחד, עד שההיפופוטם היה חופשי.");
  S("w7d", 8, "'You kept / your promise,' / said the hippo. / 'I will never / forget it.'", "קיימת את ההבטחה שלך, אמר ההיפופוטם. לעולם לא אשכח את זה.");
  Q("w7d", 0, ["רעיון", "מה המסר?", ["גם הקטן יכול לעזור לגדול", "היפופוטמים חזקים מכולם", "אסור להיכנס ליער"], 0]);
  Q("w7d", 1, ["הסקה", "למה ההיפופוטם צחקק בהתחלה?", ["הוא לא האמין שעכבר יוכל לעזור לו", "כי העכבר היה מצחיק מאוד בעיניו", "כי הוא שמח לראות עכבר בבוקר"], 0]);
  Q("w7d", 2, ["סדר", "מה קרה קודם?", ["ההיפופוטם שחרר את העכבר", "העכבר כרסם חבלים", "הציידים הציבו רשת"], 0]);
  S("w7e", 4, "Activities include / painting, / pottery, / clay models, / and comic drawing.", "הפעילויות כוללות ציור, קדרות, פיסול בחימר וציור קומיקס.");
  S("w7e", 6, "Kids / should bring / a full bottle / and a hat.", "ילדים צריכים להביא בקבוק מלא וכובע.");
  S("b7a", 6, "Kindness, / the Sun said quietly, / can be / more powerful / than force.", "טוב לב, אמרה השמש בשקט, יכול להיות חזק יותר מכוח.");
  S("b7b", 4, "A volcano / can be dangerous, / but volcanoes / also help / the planet.", "הר געש יכול להיות מסוכן, אבל הרי געש גם עוזרים לכוכב.");
  S("b7b", 5, "Volcanic ash / makes the soil / very fertile, / so farmers / grow / excellent crops / nearby.", "אפר וולקני הופך את האדמה לפורייה מאוד, ולכן חקלאים מגדלים יבולים מצוינים בקרבת מקום.");
  S("b7c", 1, "I wish / to apply / to volunteer / at the city library.", "אני רוצה להגיש מועמדות להתנדב בספרייה העירונית.");
  S("b7c", 2, "I have always loved / books, / and I would be happy / to help / others / enjoy them / too.", "תמיד אהבתי ספרים, ואשמח לעזור גם לאחרים ליהנות מהם.");
  S("b7c", 3, "Last summer, / I volunteered / at a children's camp, / where I read stories / to little campers / every afternoon.", "בקיץ שעבר התנדבתי במחנה ילדים, שם הקראתי סיפורים לחניכים קטנים בכל אחר צהריים.");
  S("b7c", 6, "Thank you / for considering / my request.", "תודה ששקלת את הבקשה שלי.");

  /* ---------- סבב אחרון: מילים חריגות (w שמשנה את התנועה, ea קצרה, would/should, hour) שנשארו לפני התחנה שמלמדת אותן ---------- */
  S("w2c", 1, "Dad: / What pet / do you wish for?", "אבא: איזו חיה אתה רוצה?");
  SET("w2e", {gl:{trip:"טיול", ducks:"ברווזים", snack:"חטיף", crust:"קרום, קצה של לחם"}});
  S("w2e", 1, "Last week / I went / to the pond / with Gran.", "בשבוע שעבר הלכתי לבריכה עם סבתא.");
  S("w2e", 3, "Six ducks / swam past us.", "שישה ברווזים שחו לידנו.", ["כמה ברווזים היו?", ["שישה", "שניים", "עשרה"], 0]);
  S("w2e", 4, "I had / a crust / and a duck / got it / in its bill!", "החזקתי קצה של לחם, וברווז לקח אותו במקור!");
  Q("w2e", 1, ["סדר", "מה קרה אחרי שהברווז לקח את הלחם?", ["הכותב נפל לבוץ", "הם הלכו הביתה", "סבתא בכתה"], 0]);
  Q("w2e", 3, ["מילה", "מה זה crust?", ["קצה של לחם", "ברווז", "בוץ"], 0]);
  S("w5a", 9, "That night, / the storm roars, / but all the cows / are dry / and safe.", "באותו לילה הסערה שואגת, אבל כל הפרות יבשות ובטוחות.");
  S("w5b", 2, "An owl / can not / turn its eyes, / so it turns / its face / far round.", "ינשוף לא יכול להזיז את העיניים, אז הוא מסובב את הפנים הרבה מסביב.", ["מה הינשוף מסובב במקום העיניים?", ["את הפנים", "את הכנפיים", "את הזנב"], 0]);
  SET("w5d", {gl:{choose:"לבחור", coins:"מטבעות", save:"לחסוך", horn:"צופר"}});
  S("w5d", 0, "Roy: / I have / ten coins. / I wish for / a toy.", "רוי: יש לי עשרה מטבעות. אני רוצה צעצוע.");
  S("w5d", 6, "Roy: / I will save. / That car / is the best!", "רוי: אני אחסוך. המכונית הזאת הכי טובה!");
  S("w6a", 1, "This / was the busiest day / of the year.", "זה היה היום הכי עמוס בשנה.");
  S("w6a", 3, "In class, / we painted / a huge map / of our land.", "בכיתה ציירנו מפה ענקית של הארץ שלנו.");
  S("w6d", 5, "The dogs / and cats / at the shelter / now sleep / on soft, snug beds.", "הכלבים והחתולים במקלט ישנים עכשיו על מיטות רכות ונעימות.");
  S("w6e", 4, "Nurse: / I think / it is a cold. / Drink / lots of hot tea / and rest / for three days.", "אחות: אני חושבת שזו הצטננות. תשתי הרבה תה חם ותנוחי שלושה ימים.");
  S("w7b", 0, "Maya / grew up / in a little town / near the desert.", "מאיה גדלה בעיירה קטנה ליד המדבר.");
  S("w7b", 3, "Maya / made up her mind / to solve this problem.", "מאיה החליטה לפתור את הבעיה הזו.");
  S("w7b", 5, "Her first ten tries / failed.", "עשרת הניסיונות הראשונים שלה נכשלו.");
  S("w7b", 7, "Finally, / the lamp / did its job / perfectly.", "לבסוף המנורה עשתה את העבודה שלה מצוין.");
  S("w7c", 6, "Experts / suggest / turning off screens / sixty minutes / before bed.", "מומחים ממליצים לכבות מסכים שישים דקות לפני השינה.");
  S("w7e", 6, "Kids / need to bring / a full bottle / and a hat.", "ילדים צריכים להביא בקבוק מלא וכובע.");
  S("w4a", 2, "It is / a gray day.", "זה יום אפור.");
  S("pt2", 0, "Lee and Dean / go to the sea.", "לי ודין הולכים לים.");
  S("b5c", 5, "Bring / a thick coat / and a pen. / Bird glasses / are good / if you have them.", "הביאו מעיל עבה ועט. משקפת לציפורים טובה, אם יש לכם.");
  SET("b6b", {gl:{shiver:"לרעוד", muscles:"שרירים", heat:"חום", damp:"לח"}});
  S("b6b", 3, "The moving muscles / make heat / and heat us up.", "השרירים שזזים מייצרים חום ומחממים אותנו.");
  S("b6b", 4, "When we are / too hot, / our skin / gets damp.", "כשחם לנו מדי, העור שלנו נעשה לח.");
  S("b6b", 5, "As the damp skin / dries, / it cools / the body.", "כשהעור הלח מתייבש, הוא מקרר את הגוף.");
  Q("b6b", 1, ["פרט", "מה קורה כשחם לנו מדי?", ["העור נעשה לח (מזיעים)", "רועדים", "נרדמים"], 0]);
  Q("b6b", 2, ["פרט", "מה מקרר את הגוף?", ["העור הלח כשהוא מתייבש", "השרירים", "המים שאנחנו שותים"], 0]);
  S("b7a", 1, "They noticed / a traveler / walking / along the road / in a thick coat.", "הם הבחינו במטייל שהלך לאורך הדרך במעיל עבה.");
  S("b7a", 4, "Then / the Sun / began to shine, / gentle / and bright.", "ואז השמש התחילה לזרוח, עדינה ובהירה.");
  S("b7c", 2, "I have always loved / books, / and I will be happy / to help / others / enjoy them / too.", "תמיד אהבתי ספרים, ואשמח לעזור גם לאחרים ליהנות מהם.");
  S("b7c", 4, "I am responsible, / organized, / and comfortable / using computers.", "אני אחראי, מאורגן, ומרגיש בנוח להשתמש במחשבים.");

  /* ---------- טקסט חדש לכל תחנה מתקדמת, בנוי על מילים של התחנה שעוד לא הופיעו באף טקסט שלה ---------- */
  const ADD = [
{id:"g9a", w:9, type:"diary", t:"A Week Full of Errands", he:"שבוע מלא בסידורים",
 gl:{appointment:"תור, פגישה", prescription:"מרשם", pharmacy:"בית מרקחת", receipt:"קבלה", warranty:"אחריות על מוצר", appliance:"מכשיר חשמלי ביתי", leftovers:"שאריות אוכל", relieved:"נרגעה, שמחה שזה נגמר"},
 s:[
  ["On Monday / I felt dizzy / all morning, / so I made / an appointment / with my doctor.", "ביום שני הרגשתי סחרחורת כל הבוקר, אז קבעתי תור אצל הרופאה שלי."],
  ["She said / it was only / a mild symptom / of my allergy / and gave me / a prescription.", "היא אמרה שזה רק תסמין קל של האלרגיה שלי ונתנה לי מרשם.", ["מה הרופאה נתנה?", ["מרשם", "חשבונית", "סיסמה"], 0]],
  ["The pharmacy / near my house / was closed, / so I had to / postpone / the treatment / until Tuesday.", "בית המרקחת ליד הבית שלי היה סגור, אז נאלצתי לדחות את הטיפול עד יום שלישי."],
  ["On Wednesday / our old fridge / stopped working.", "ביום רביעי המקרר הישן שלנו הפסיק לעבוד."],
  ["Luckily, / I still had / the receipt, / and the appliance / was under warranty.", "למזל, עוד הייתה לי הקבלה, והמכשיר היה באחריות.", ["למה התיקון לא עלה כסף?", ["המקרר היה באחריות", "השכן שילם", "הם קנו מקרר חדש"], 0]],
  ["A technician / came / to install / a new part / for free.", "טכנאי הגיע להתקין חלק חדש בחינם."],
  ["Meanwhile, / we ate / leftovers / from the weekend: / bland rice / and very spicy soup.", "בינתיים אכלנו שאריות מסוף השבוע: אורז תפל ומרק חריף מאוד."],
  ["By Friday / I had recovered, / the fridge / was working, / and I was / so relieved.", "עד יום שישי התאוששתי, המקרר עבד, והרגשתי הקלה גדולה."]],
 q:[["רעיון","על מה היומן?",["שבוע עם בעיות קטנות שנפתרו","טיול משפחתי לחו״ל באמצע הקיץ","מסיבת יום הולדת עם הרבה אורחים"],0],
    ["סדר","מה קרה לפני שהמקרר התקלקל?",["היא קיבלה מרשם","הטכנאי הגיע","היא התאוששה"],0],
    ["מילה","מה פירוש postpone?",["לדחות למועד מאוחר","לבטל לגמרי","להקדים"],0]]},
{id:"g10a", w:10, type:"article", t:"How One Village Saved Its River", he:"איך כפר אחד הציל את הנהר שלו",
 gl:{rural:"כפרי", inhabitant:"תושב", initiative:"יוזמה", obstacle:"מכשול", incentive:"תמריץ", thorough:"יסודי", reveal:"לחשוף", reinforce:"לחזק"},
 s:[
  ["Ten years ago, / the river / near a small rural village / was full of rubbish / and bacteria.", "לפני עשר שנים, הנהר ליד כפר קטן היה מלא זבל וחיידקים."],
  ["Most inhabitants / considered / the situation / inevitable / and did nothing.", "רוב התושבים חשבו שהמצב בלתי נמנע ולא עשו דבר."],
  ["Then / a local teacher / launched / an initiative / to establish / a weekly cleaning group.", "ואז מורה מקומית יזמה יוזמה להקים קבוצת ניקיון שבועית.", ["מי התחילה את היוזמה?", ["מורה מקומית", "ראש העיר", "חברה גדולה"], 0]],
  ["The initial / response / was disappointing, / and the group / faced / one obstacle / after another.", "התגובה הראשונית הייתה מאכזבת, והקבוצה נתקלה במכשול אחרי מכשול."],
  ["To overcome / this challenge, / the village / offered / a small incentive: / free meals / for every volunteer.", "כדי להתגבר על האתגר הזה, הכפר הציע תמריץ קטן: ארוחות חינם לכל מתנדב."],
  ["Scientists / conducted / a thorough study / of the water / every month.", "מדענים ערכו בדיקה יסודית של המים בכל חודש."],
  ["The results / revealed / a dramatic decrease / in pollution / within two years.", "התוצאות חשפו ירידה חדה בזיהום תוך שנתיים.", ["מה הבדיקות הראו?", ["ירידה חדה בזיהום", "שהנהר התייבש", "שאין שינוי"], 0]],
  ["Moreover, / fish / that had disappeared / began to emerge / again.", "יתרה מזאת, דגים שנעלמו התחילו להופיע שוב."],
  ["The project / reinforced / the village's reputation / and transformed / the way people / see their river.", "הפרויקט חיזק את המוניטין של הכפר ושינה מהותית את האופן שבו אנשים רואים את הנהר שלהם."]],
 q:[["רעיון","מה הרעיון המרכזי?",["יוזמה קטנה שינתה את מצב הנהר","כפר שעזב את הנהר ועבר למקום אחר","נהר שהתייבש לגמרי בקיץ"],0],
    ["הסקה","למה הכפר נתן ארוחות חינם?",["כדי לעודד אנשים להתנדב","כי היה להם הרבה אוכל","כדי למכור מסעדה"],0],
    ["מילה","מה פירוש Moreover?",["יתרה מזאת","לעומת זאת","לכן"],0]]},
{id:"g11a", w:11, type:"opinion", t:"Why Curiosity Deserves a Place in School", he:"למה לסקרנות מגיע מקום בבית הספר",
 gl:{curiosity:"סקרנות", neglect:"להזניח", flourish:"לשגשג", reluctant:"מסויג, לא מתלהב", vulnerable:"פגיע", tolerate:"לסבול, להכיל", breakthrough:"פריצת דרך", inspiration:"השראה"},
 s:[
  ["Schools / often neglect / one of the most valuable / qualities / a student has: / curiosity.", "בתי ספר מזניחים לעתים קרובות את אחת התכונות החשובות ביותר שיש לתלמיד: סקרנות."],
  ["When the scope / of a lesson / is too rigidly defined, / eager questions / are quietly suppressed.", "כשההיקף של שיעור מוגדר בנוקשות רבה מדי, שאלות נלהבות מדוכאות בשקט.", ["What happens to students' questions?", ["They are suppressed", "They are rewarded", "They are written down"], 0]],
  ["Many pupils / become reluctant / to speak, / because / admitting confusion / makes them feel / vulnerable.", "תלמידים רבים נעשים מסויגים מלדבר, כי ההודאה בבלבול גורמת להם להרגיש פגיעים."],
  ["Yet / the history of science / suggests / that curiosity / is often / the source / of every breakthrough.", "ועם זאת, תולדות המדע מרמזות שהסקרנות היא לעתים קרובות המקור של כל פריצת דרך."],
  ["Teachers / who tolerate / a little uncertainty / allow / their students / to flourish.", "מורים שמוכנים לסבול מעט אי-ודאות מאפשרים לתלמידים שלהם לשגשג."],
  ["A persistent question, / even an absurd one, / can be / a powerful inspiration.", "שאלה עיקשת, אפילו מופרכת, יכולה להיות השראה חזקה."],
  ["Of course, / curiosity / must adhere / to some structure; / otherwise / lessons / would lose / their clarity.", "כמובן, הסקרנות צריכה להישמר בתוך מבנה מסוים; אחרת השיעורים יאבדו את הבהירות שלהם."],
  ["Still, / the most compelling / argument / is simple: / students / who ask / are students / who learn.", "ועדיין, הטיעון המשכנע ביותר הוא פשוט: תלמידים ששואלים הם תלמידים שלומדים.", ["What is the writer's main claim?", ["Students who ask questions learn", "Schools should have no rules", "Science is too difficult"], 0]]],
 q:[["רעיון","What is the writer's opinion?",["Schools should make room for curiosity","Curiosity disturbs learning","Teachers ask too many questions"],0],
    ["הסקה","Why does the writer mention structure?",["To show the idea has limits","To reject curiosity","To describe a building"],0],
    ["מילה","'neglect' means...",["to fail to give attention to","to praise someone in front of others","to measure something very carefully"],0]]},
{id:"g12a", w:12, type:"academic", t:"Measuring Happiness: A Methodological Problem", he:"למדוד אושר: בעיה מתודולוגית",
 gl:{methodology:"שיטת מחקר", variable:"משתנה", correlation:"מתאם", indicator:"מדד", validity:"תוקף", dispute:"לערער על", synthesis:"שילוב", systematic:"שיטתי"},
 s:[
  ["Researchers / who study happiness / face / a fundamental / methodological problem.", "חוקרים שחוקרים אושר ניצבים מול בעיה מתודולוגית יסודית."],
  ["Happiness / is not / a variable / that can be measured / with the precision / of temperature or density.", "אושר אינו משתנה שאפשר למדוד בדיוק של טמפרטורה או צפיפות."],
  ["Most studies / therefore / rely on / self-reports, / which serve / as an indicator / of well-being.", "לכן רוב המחקרים מסתמכים על דיווח עצמי, המשמש מדד לרווחה."],
  ["However, / critics / dispute / the validity / of this approach, / since answers / may be distorted / by mood / or social pressure.", "עם זאת, מבקרים מערערים על התוקף של גישה זו, מפני שהתשובות עלולות להיות מעוותות בגלל מצב רוח או לחץ חברתי.", ["Why do critics doubt self-reports?", ["Mood and social pressure can distort them", "They are too expensive", "They measure temperature"], 0]],
  ["Another difficulty / is the distinction / between correlation / and cause.", "קושי נוסף הוא ההבחנה בין מתאם לבין סיבה."],
  ["Income / and happiness / correlate, / but this relationship / is not linear: / beyond a certain point, / more money / adds minimal / satisfaction.", "הכנסה ואושר נמצאים במתאם, אבל הקשר הזה אינו לינארי: מעבר לנקודה מסוימת, יותר כסף מוסיף סיפוק מזערי.", ["What happens beyond a certain income?", ["Extra money adds little satisfaction", "Happiness doubles", "People stop working"], 0]],
  ["A more systematic approach / combines / surveys, / behaviour / and biological data / in a single synthesis.", "גישה שיטתית יותר משלבת סקרים, התנהגות ונתונים ביולוגיים לסינתזה אחת."],
  ["Such work / cannot verify / happiness / directly, / but it can / reduce / the complexity / of the question / to measurable parameters.", "עבודה כזו לא יכולה לאמת אושר ישירות, אבל היא יכולה לצמצם את מורכבות השאלה לפרמטרים מדידים."]],
 q:[["רעיון","What is the main idea of the passage?",["Happiness is hard to measure reliably","Money always brings happiness","Surveys are perfect tools"],0],
    ["מבנה","What is the role of the word 'However' in sentence 4?",["It introduces a criticism","It gives an example","It ends the argument"],0],
    ["מילה","'linear' in this context means...",["changing at a steady, constant rate","changing very fast and then stopping","unclear and hard to understand"],0]]},
{id:"g13a", w:13, type:"essay", t:"The Paradox of Resilience", he:"הפרדוקס של החוסן",
 gl:{resilient:"עמיד, גמיש נפשית", paradox:"פרדוקס", mundane:"שגרתי", exacerbate:"להחמיר", mitigate:"למתן", tenacious:"נחוש, עקשן", cumulative:"מצטבר", candid:"גלוי לב"},
 s:[
  ["Resilience / is often / portrayed / as a dramatic quality, / yet / its roots / are surprisingly / mundane.", "חוסן מתואר לעתים קרובות כתכונה דרמטית, אך שורשיו שגרתיים להפתיע."],
  ["Herein / lies / a paradox: / those who seem / most resilient / are rarely / the most rigid.", "כאן טמון פרדוקס: מי שנראים העמידים ביותר הם לעתים רחוקות הנוקשים ביותר.", ["What is the paradox?", ["The most resilient people are not the most rigid", "Rigid people never fail", "Resilience is always dramatic"], 0]],
  ["Rigidity / may help a person / withstand / a single blow, / but under / incessant pressure / it tends to / exacerbate / the damage.", "נוקשות עשויה לעזור לאדם לעמוד במכה אחת, אבל תחת לחץ בלתי פוסק היא נוטה להחמיר את הנזק."],
  ["Flexibility, / by contrast, / allows / the effects / of hardship / to dwindle / over time.", "גמישות, לעומת זאת, מאפשרת להשפעות הקושי להצטמצם עם הזמן."],
  ["The benefits / are cumulative: / small, / tangible habits, / such as sleep / or a candid conversation, / mitigate / stress / more than / grand gestures do.", "התועלות מצטברות: הרגלים קטנים ומוחשיים, כמו שינה או שיחה גלויה, ממתנים לחץ יותר ממחוות גדולות.", ["According to the passage, what reduces stress most?", ["Small, regular habits", "Grand gestures", "Avoiding all people"], 0]],
  ["It would be / superficial, / however, / to deduce / that resilience / is merely / a matter of willpower.", "עם זאת, יהיה זה שטחי להסיק שחוסן הוא רק עניין של כוח רצון."],
  ["Circumstances / matter: / a person / facing / scarce resources / may be / tenacious / and still struggle.", "הנסיבות חשובות: אדם שמשאביו מועטים יכול להיות נחוש ועדיין להתקשות."],
  ["A lucid account / of resilience / must therefore / reconcile / individual effort / with the conditions / that make / such effort / feasible.", "תיאור צלול של חוסן חייב אפוא ליישב בין מאמץ אישי לבין התנאים שמאפשרים מאמץ כזה."]],
 q:[["רעיון","What is the author's central argument?",["Resilience depends on flexibility, habits and circumstances","Resilience is only a matter of willpower","Rigid people always recover the fastest"],0],
    ["הסקה","Why does the author mention scarce resources?",["To show that effort alone is not enough","To praise poverty as a way of life","To change the subject to a new topic"],0],
    ["מילה","'dwindle' is closest in meaning to...",["gradually decrease","suddenly explode","stay the same"],0],
    ["מילה","'exacerbate' is the opposite of...",["mitigate","deduce","withstand"],0]]}
  ];
  window.TEXTS = (window.TEXTS||[]).filter(t => !ADD.some(a => a.id === t.id)).concat(ADD);

  /* ---------- תחנות מתקדמות f1-f2: מילים שאוקספורד מסמנת C1 הוחלפו, חוץ ממילות הדירה (landlord, leak, deposit, lease) שהן אוצר המילים של f1 ---------- */
  S("c9a", 4, "A woman / on a seat / said: / Call the bus company. / Drivers / often find things.", "אישה שישבה על מושב אמרה: תתקשרי לחברת האוטובוסים. נהגים מוצאים דברים לעיתים קרובות.");
  S("e9a", 3, "The rent / includes the bills, / so I can afford it / on my budget.", "השכירות כוללת את החשבונות, אז אני יכולה להרשות לעצמי את זה בתקציב שלי.");
  S("a10b", 0, "Three years ago, / the small town / of Bayport, / by the sea, / decided / to ban plastic bags.", "לפני שלוש שנים העיירה הקטנה ביי-פורט, שעל שפת הים, החליטה לאסור שקיות פלסטיק.");
  S("a10c", 1, "Its main job / is to move blood / around the body.", "התפקיד העיקרי שלו הוא להזרים דם לכל הגוף.");
  S("a10c", 4, "Then / the blood returns / to the heart, / which pushes it out / again / to the rest of the body.", "אחר כך הדם חוזר ללב, שדוחף אותו שוב החוצה לשאר הגוף.");
  S("c10b", 4, "It contains / a weak / or inactive form / of the germ, / or just / a small part of it.", "יש בו גרסה חלשה או לא פעילה של החיידק, או רק חלק קטן ממנו.");
  S("c10d", 3, "Surprisingly, / a dripping toilet / can waste / hundreds of liters / a day / without anyone noticing.", "באופן מפתיע, אסלה שמטפטפת יכולה לבזבז מאות ליטרים ביום בלי שאף אחד ישים לב.", ["מה מבזבז מים בלי שמרגישים?", ["אסלה שמטפטפת", "מכונת כביסה", "מקלחת קצרה"], 0]);
  S("c10d", 5, "Taking / shorter showers, / fixing drips / quickly, / and running / the washing machine / only when it is full / can reduce / consumption / by up to thirty percent.", "מקלחות קצרות יותר, תיקון מהיר של טפטופים והפעלת מכונת הכביסה רק כשהיא מלאה, יכולים להפחית את הצריכה עד שלושים אחוז.");
})();
;
/* ---- js/data/texts-variety.js ---- */
/* texts-variety.js: שכתוב טקסטים בתחנות הצלילים כדי להקטין חזרות של מילים, שמות ופתיחות משפט (שלב 7 בתוכנית).
   כל טקסט נבנה מחדש מאוצר המילים של התחנה, עם אותו מזהה (כך ההתקדמות נשמרת). נוצר בידי .build/texts/make_patch.py.
   נטען אחרי texts-level-fit.js. סקריפט רגיל (לא מודול). */
(function(){
  const SET = (id, o) => { const t = (window.TEXTS||[]).find(x => x.id === id); if(t) Object.assign(t, o); };
  SET("pt1", {"t": "The Toad and the Hook", "he": "הקרפדה והקרס", "gl": {"toad": "קרפדה", "hook": "קרס", "bait": "פתיון"}, "s": [["A toad / sits on a road.", "קרפדה יושבת על כביש."], ["It is hot, / and the toad / needs a pool.", "חם, והקרפדה צריכה בריכה."], ["It hops / to a pool / by the zoo.", "היא קופצת אל בריכה ליד גן החיות."], ["The toad / sees a hook / in the pool.", "הקרפדה רואה קרס בבריכה.", ["What does the toad see?", ["a hook", "a goat", "a boat"], 0]], ["It looks, / and it sees / a loaf on the hook!", "היא מסתכלת ורואה כיכר לחם על הקרס!"], ["Oops! / It is bait!", "אופס! זה פתיון!"], ["The toad / leaps to the road.", "הקרפדה קופצת בחזרה אל הכביש.", ["Is the loaf a treat or bait?", ["bait", "a treat", "a seed"], 0]]], "q": [["רעיון", "What is the story about?", ["A toad and a hook", "A goat in the rain", "A boat on the sea"], 0], ["פרט", "What is on the hook?", ["A loaf", "A pie", "A book"], 0], ["פרט", "Where does the toad go at the end?", ["To the road", "To the zoo", "To the pool"], 0]]});
  SET("pt2", {"t": "Meg's Week", "he": "השבוע של מג", "gl": {"week": "שבוע", "pool": "בריכה"}, "s": [["1: I meet Pete / on the road.", "1: אני פוגשת את פיט על הכביש."], ["2: We sip tea / and eat pie.", "2: אנחנו לוגמות תה ואוכלים פשטידה."], ["3: We look at / a big book.", "3: אנחנו מסתכלים בספר גדול.", ["What do they look at?", ["a big book", "a seal", "a goat"], 0]], ["4: Pete and I / need a nap.", "4: פיט ואני צריכים תנומה."], ["5: It is night. / We see the moon.", "5: הלילה. אנחנו רואים את הירח."], ["6: We go to the zoo / and see a seal.", "6: אנחנו הולכים לגן החיות ורואים כלב ים."], ["7: Pete and I / go to bed. / Good night!", "7: פיט ואני הולכים לישון. לילה טוב!", ["Who is with Meg?", ["Pete", "Dean", "Jay"], 0]]], "q": [["רעיון", "What is the diary about?", ["A week with a pal", "A big storm", "A trip on a boat"], 0], ["פרט", "What do they eat?", ["Pie", "Meat", "Peas"], 0], ["פרט", "What do they see at night?", ["The moon", "A boat", "A toad"], 0]]});
  SET("pt3", {"t": "A Note for Rae", "he": "פתק לריי", "gl": {"hood": "ברדס", "loaf": "כיכר לחם", "oak": "אלון"}, "s": [["Rae,", "ריי,"], ["Meet me / by the oak / at noon.", "פגשי אותי ליד האלון בצהריים."], ["Keep a hood, / for it may rain.", "קחי ברדס, כי אולי ירד גשם.", ["Why does Neal say 'keep a hood'?", ["It may rain", "It is hot", "It is night"], 0]], ["I have a loaf / and a pie.", "יש לי כיכר לחם ופשטידה."], ["We can eat / and read a book.", "נוכל לאכול ולקרוא ספר."], ["See you soon, / Neal", "נתראה בקרוב, ניל"]], "q": [["רעיון", "Why does Neal write?", ["To ask Rae to meet", "To sell a loaf", "To say good night"], 0], ["פרט", "Where do they meet?", ["By the oak", "At the zoo", "On a boat"], 0], ["פרט", "What does Neal have?", ["A loaf and a pie", "A goat and a boat", "A coat and a hat"], 0]]});
  SET("pt4", {"t": "Faye and Joe", "he": "פיי וג'ו", "gl": {"food": "אוכל"}, "s": [["Faye: / I need food!", "פיי: אני צריכה אוכל!"], ["Joe: / We have a loaf / and meat.", "ג'ו: יש לנו כיכר לחם ובשר."], ["Faye: / I look in the room. / Is there tea?", "פיי: אני מסתכלת בחדר. יש תה?", ["What does Faye want to know?", ["Is there tea?", "Is it night?", "Is it rain?"], 0]], ["Joe: / Yes, / I have tea / for you.", "ג'ו: כן, יש לי תה בשבילך."], ["Faye: / Good! / The food is neat!", "פיי: טוב! האוכל מסודר ויפה!"], ["Joe: / Eat, eat, eat!", "ג'ו: תאכלי, תאכלי, תאכלי!"]], "q": [["רעיון", "What is the talk about?", ["Food for lunch", "A trip on a boat", "A seal at the zoo"], 0], ["פרט", "What does Joe have for Faye?", ["Tea", "A book", "A coat"], 0], ["פרט", "Who needs food?", ["Faye", "Joe", "Neal"], 0]]});
  SET("pt5", {"t": "The Zoo", "he": "גן החיות", "gl": {"zoo": "גן חיות", "bean": "שעועית"}, "s": [["A zoo / is big / and neat.", "גן חיות הוא גדול ומסודר."], ["You can look / at a seal / and a goat.", "אפשר להסתכל על כלב ים ועל עז."], ["You can feed a toad / a bean.", "אפשר להאכיל קרפדה בשעועית.", ["What can you feed a toad?", ["a bean", "a coat", "a boot"], 0]], ["You can sit / on a seat / and sip tea.", "אפשר לשבת על מושב וללגום תה."], ["You can read / a book / by the oak.", "אפשר לקרוא ספר ליד האלון."], ["Soon / it is night. / Good night, zoo!", "בקרוב הלילה. לילה טוב, גן חיות!"]], "q": [["רעיון", "What does the text tell us?", ["What you can do at a zoo", "How to sail a boat", "How a seed grows"], 0], ["פרט", "What can you look at?", ["A seal and a goat", "A moon and a road", "A coat and a hat"], 0], ["הבנת מילה", "'neat' means...", ["in good order", "very loud", "very cold"], 0]]});
  SET("pt6", {"t": "Pool and Food Sale", "he": "מכירת בריכה ואוכל", "gl": {"sale": "מכירה", "deal": "עסקה משתלמת"}, "s": [["Pool and food / at the zoo!", "בריכה ואוכל בגן החיות!"], ["Look at the seal, / and get a loaf.", "הסתכלו על כלב הים וקחו כיכר לחם."], ["Eat a pie, / a pea, / or meat.", "אכלו פשטידה, אפונה או בשר.", ["What can you eat?", ["a pie", "a boot", "a hook"], 0]], ["Keep a boot / and a hood / for the rain.", "קחו מגפיים וברדס בגלל הגשם."], ["Be there / at noon. / It is a good deal!", "היו שם בצהריים. זו עסקה משתלמת!"]], "q": [["רעיון", "What is the ad about?", ["Food and a pool at the zoo", "A boat trip on the lake", "A new book about animals"], 0], ["פרט", "When should you be there?", ["At noon", "At night", "At six"], 0], ["פרט", "What should you keep for the rain?", ["A hood", "A coat of wool", "A seat"], 0]]});
  SET("w1a", {"t": "The Pink Sock", "he": "הגרב הוורודה", "gl": {"sock": "גרב", "shelf": "מדף", "shed": "מחסן"}, "s": [["Chad has / a pink sock.", "לצ'אד יש גרב ורודה."], ["Then / Chad can not / get the sock!", "ואז צ'אד לא מוצא את הגרב!", ["מה קרה לגרב?", ["צ'אד לא מוצא אותה", "היא נקרעה", "היא נמכרה"], 0]], ["He looks / in the shed.", "הוא מחפש במחסן."], ["He looks / in the bath.", "הוא מחפש באמבטיה."], ["He looks / on the shelf.", "הוא מחפש על המדף."], ["Then / Chad sees / his foot.", "ואז צ'אד רואה את כף הרגל שלו."], ["Ha ha! / The sock is / on his foot!", "ה-ה! הגרב על כף הרגל שלו!", ["איפה הייתה הגרב?", ["על כף הרגל שלו", "במחסן", "באמבטיה"], 0]]], "q": [["רעיון", "מה הסיפור?", ["צ'אד מחפש גרב שנמצאת עליו", "צ'אד קונה גרב", "צ'אד מנקה את הבית"], 0], ["סדר", "איפה צ'אד חיפש ראשון?", ["במחסן", "באמבטיה", "על המדף"], 0], ["הסקה", "למה צ'אד צוחק בסוף?", ["הוא מצא את הגרב על כף הרגל", "הוא קיבל מתנה מצחיקה מחבר", "הוא הפסיד במשחק של היום"], 0]]});
  SET("w1b", {"t": "A Text from Josh", "he": "הודעה מג'וש", "gl": {"bank": "בנק", "deck": "מרפסת עץ", "fetch": "להביא"}, "s": [["Seth!", "סת'!"], ["I am at the bank / with Rich.", "אני בבנק עם ריץ'."], ["We will be back / at ten.", "נחזור בעשר."], ["Can you fetch / a thick book / and a pen?", "אפשר שתביא ספר עבה ועט?", ["מה ג'וש מבקש?", ["ספר עבה ועט", "צ'יפס", "גרב"], 0]], ["Then / meet us / on the deck.", "ואז פגוש אותנו על המרפסת."], ["Josh", "ג'וש"]], "q": [["רעיון", "למה ג'וש כותב?", ["הוא מבקש מסת' להביא דברים", "הוא מספר על חופשה", "הוא מזמין לחגיגה"], 0], ["פרט", "עם מי ג'וש בבנק?", ["עם ריץ'", "עם בת'", "עם צ'אד"], 0], ["פרט", "איפה הם נפגשים?", ["על המרפסת", "בבנק שליד תחנת הרכבת", "בחנות הגדולה בעיר"], 0]]});
  SET("w1c", {"t": "A Ham Bun", "he": "לחמנייה עם נקניק", "gl": {"bun": "לחמנייה", "ham": "נקניק", "munch": "ללעוס"}, "s": [["You will need: / a bun, / ham, / and thin chips.", "תצטרכו: לחמנייה, נקניק וצ'יפס דק."], ["1. Cut the bun / in two.", "1. חותכים את הלחמנייה לשניים."], ["2. Put ham / on the bun.", "2. שמים נקניק על הלחמנייה.", ["מה שמים על הלחמנייה?", ["נקניק", "דג", "גבינה"], 0]], ["3. Add thin chips.", "3. מוסיפים צ'יפס דק."], ["4. Shut the bun.", "4. סוגרים את הלחמנייה."], ["5. Munch, munch! / Yum!", "5. לעיסה! ממ!"]], "q": [["רעיון", "מה הטקסט הזה?", ["מתכון", "סיפור", "מודעה"], 0], ["סדר", "מה עושים אחרי שחותכים את הלחמנייה?", ["שמים נקניק", "אוכלים", "סוגרים"], 0], ["פרט", "מה מוסיפים בשלב 3?", ["צ'יפס דק", "ריבה מתוקה על העוגה", "בוץ רטוב מהגינה"], 0]]});
  SET("w1d", {"t": "The Lost Math Book", "he": "ספר החשבון שאבד", "gl": {"math": "חשבון", "shelf": "מדף", "pup": "גור כלבים"}, "s": [["Jill: / Zack, / I can not get my math book!", "ג'יל: זאק, אני לא מוצאת את ספר החשבון שלי!"], ["Zack: / Is it on the shelf?", "זאק: הוא על המדף?"], ["Jill: / No. / I did look.", "ג'יל: לא. כבר הסתכלתי."], ["Zack: / Is it in the bath?", "זאק: הוא באמבטיה?", ["איפה זאק שואל ראשון?", ["על המדף", "באמבטיה", "במחסן"], 0]], ["Jill: / No!", "ג'יל: לא!"], ["Zack: / Look, Jill! / The pup has a thing / in his bed!", "זאק: תראי, ג'יל! לגור יש משהו במיטה שלו!"], ["Jill: / That is my math book! / Thanks, Zack!", "ג'יל: זה ספר החשבון שלי! תודה, זאק!"]], "q": [["פרט", "איפה היה הספר?", ["במיטה של הגור", "על המדף הגבוה בסלון", "באמבטיה, ליד המגבת"], 0], ["סדר", "איפה זאק שאל ראשון?", ["על המדף", "באמבטיה", "במיטה"], 0], ["הסקה", "איך ג'יל מרגישה בסוף?", ["שמחה ואסירת תודה", "כועסת על הגור ועל הבלגן", "עצובה כי הספר נקרע"], 0]]});
  SET("w1e", {"t": "Chicks", "he": "אפרוחים", "gl": {"hatch": "לבקוע", "bill": "מקור", "gap": "פתח"}, "s": [["A chick / hatches / from an egg.", "אפרוח בוקע מביצה."], ["The shell / is thin.", "הקליפה דקה."], ["The chick / pecks the shell / with its bill.", "האפרוח מנקר את הקליפה עם המקור שלו.", ["במה האפרוח מנקר?", ["במקור", "ברגל", "בכנף"], 0]], ["The shell / has a big gap.", "בקליפה נוצר פתח גדול."], ["Out hops / a wet chick!", "יוצא אפרוח רטוב!"], ["Soon / it is back / on its feet.", "בקרוב הוא שוב על הרגליים שלו."]], "q": [["רעיון", "מה הטקסט מלמד?", ["איך אפרוח בוקע מביצה", "איך מבשלים ביצה", "איפה גרים אפרוחים"], 0], ["סדר", "מה קורה אחרי שהאפרוח מנקר?", ["נוצר פתח בקליפה", "האפרוח ישן", "האפרוח אוכל"], 0], ["הבנת מילה", "bill כאן זה...", ["מקור", "חשבון", "ציפור"], 0]]});
  SET("b1a", {"t": "The Fox and the Hen", "he": "השועל והתרנגולת", "gl": {"hunt": "ציד", "wink": "לקרוץ", "munch": "ללעוס"}, "s": [["A fox / sees a hen / on a path.", "שועל רואה תרנגולת על שביל."], ["The fox / is on a hunt.", "השועל בציד."], ["Hen, / I will munch you!", "תרנגולת, אני אלעס אותך!"], ["The hen / winks: / Not yet!", "התרנגולת קורצת: עוד לא!", ["מה התרנגולת אומרת?", ["עוד לא", "בוא נשחק", "תודה"], 0]], ["I am thin. / Wait / for a fat hen.", "אני רזה. חכה לתרנגולת שמנה."], ["The fox / sits and waits.", "השועל יושב ומחכה."], ["The hen / runs off / with a rush!", "התרנגולת בורחת במהירות!"], ["Moral: / Think, / then run!", "מוסר השכל: תחשבו, ואז רוצו!"]], "q": [["מוסר השכל", "מה המסר?", ["לחשוב לפני שפועלים", "לברוח מכל אחד", "לשקר תמיד"], 0], ["פרט", "מה התרנגולת אמרה לשועל?", ["חכה לתרנגולת שמנה", "תן לי אוכל מהר, אני רעבה", "בוא איתי אל הבית שלי"], 0], ["הסקה", "למה התרנגולת אומרת 'I am thin'?", ["כדי שהשועל יחכה", "כי הוא רעב", "כי הוא עצוב"], 0]]});
  SET("w2a", {"t": "The Red Sled", "he": "המזחלת האדומה", "gl": {"sled": "מזחלת", "strap": "רצועה", "bump": "מהמורה", "bush": "שיח"}, "s": [["Fran has / a red sled.", "לפרן יש מזחלת אדומה."], ["The hill / is big / and fast.", "הגבעה גדולה ומהירה."], ["Fran sits / on the sled / and grips the strap.", "פרן יושבת על המזחלת ואוחזת ברצועה.", ["במה פרן אוחזת?", ["ברצועה", "בדגל", "בחבל"], 0]], ["Slip, slip, / splash! / The sled / hits a bump.", "החלקה, החלקה, שפלאש! המזחלת פוגעת במהמורה."], ["Fran flips / and lands / on a soft bush.", "פרן מתהפכת ונוחתת על שיח רך."], ["Fran grins. / What a fun trip!", "פרן מחייכת בחיוך רחב. איזה טיול כיפי!", ["איך פרן מרגישה בסוף?", ["שמחה", "עצובה", "כועסת"], 0]]], "q": [["רעיון", "מה הסיפור?", ["פרן גולשת במזחלת ונופלת על שיח", "פרן קונה מזחלת", "פרן מאבדת מזחלת"], 0], ["סדר", "מה קרה אחרי המהמורה?", ["פרן התהפכה", "פרן ישבה על המזחלת", "פרן קנתה מזחלת"], 0], ["הסקה", "למה פרן מחייכת?", ["היה לה כיף", "היא נפצעה", "היא הפסידה"], 0]]});
  SET("w2c", {"t": "At the Pet Shop", "he": "בחנות החיות", "gl": {"tank": "מיכל, אקווריום", "crab": "סרטן", "scrub": "לקרצף"}, "s": [["Brad: / Dad, / can I get a pet?", "בראד: אבא, אפשר לקבל חיית מחמד?"], ["Dad: / What pet / do you wish for?", "אבא: איזו חיה אתה רוצה?"], ["Brad: / A crab! / Crabs are fun.", "בראד: סרטן! סרטנים הם כיפיים.", ["איזו חיה בראד רוצה?", ["סרטן", "צפרדע", "כלב"], 0]], ["Dad: / A crab must have / a tank and wet sand.", "אבא: לסרטן צריך מיכל וחול רטוב."], ["Brad: / I can do it. / I will help.", "בראד: אני יכול. אני אעזור."], ["Dad: / OK. / But you must feed it / and scrub the tank.", "אבא: טוב. אבל אתה חייב להאכיל אותו ולקרצף את המיכל."], ["Brad: / I will! / Thank you, Dad!", "בראד: אני אעשה! תודה, אבא!"]], "q": [["רעיון", "על מה הם מדברים?", ["על חיית מחמד חדשה", "על טיול", "על מתנה לאמא"], 0], ["פרט", "מה צריך בשביל הסרטן?", ["מיכל וחול רטוב", "כלוב", "גן"], 0], ["הסקה", "מה אבא רוצה שבראד יבין?", ["שצריך לטפל בחיה", "שחיות מסוכנות", "שאין כסף"], 0]]});
  SET("w2d", {"t": "Plants", "he": "צמחים", "gl": {"stem": "גבעול", "roots": "שורשים", "bud": "ניצן", "bloom": "פריחה"}, "s": [["A plant / grows from a seed.", "צמח גדל מזרע."], ["The seed / sits in wet sand.", "הזרע יושב בחול רטוב.", ["מאיפה צמח גדל?", ["מזרע", "מאבן", "מבוץ בלבד"], 0]], ["The stem / grows up, / and the roots / grip the sand.", "הגבעול גדל למעלה, והשורשים אוחזים בחול."], ["Then / the plant / gets a bud.", "אחר כך הצמח מקבל ניצן."], ["A red bloom / pops out!", "פריחה אדומה מציצה החוצה!"], ["Bees / sip from the bloom.", "דבורים לוגמות מהפרח."]], "q": [["רעיון", "מה הטקסט מסביר?", ["איך צמח גדל", "איך דבורים עושות דבש", "איך בונים גן"], 0], ["פרט", "מה אוחז בחול?", ["השורשים", "הניצן", "הפרח"], 0], ["הבנת מילה", "bud זה...", ["ניצן", "שורש", "עלה"], 0]]});
  SET("b2a", {"t": "The Crab and the Plum", "he": "הסרטן והשזיף", "gl": {"plum": "שזיף", "gust": "משב רוח", "bush": "שיח"}, "s": [["A crab / sees a plum / on a bush.", "סרטן רואה שזיף על שיח."], ["The crab / can not get it.", "הסרטן לא מצליח להגיע אליו."], ["A gust / of wind / drops the plum!", "משב רוח מפיל את השזיף!", ["מה מפיל את השזיף?", ["משב רוח", "ציפור", "ילד"], 0]], ["The crab / grins.", "הסרטן מחייך."], ["But / a pig / grabs the plum!", "אבל חזיר חוטף את השזיף!"], ["Moral: / Act fast / and you win.", "מוסר השכל: פעלו מהר, ותנצחו."]], "q": [["מוסר השכל", "מה המסר?", ["צריך לפעול מהר", "אסור לאכול שזיף", "לחכות זה תמיד טוב"], 0], ["פרט", "מי חוטף את השזיף?", ["חזיר", "סרטן", "ילד"], 0], ["סדר", "מה קורה לפני שהחזיר חוטף?", ["השזיף נופל", "הסרטן ישן", "הסרטן בורח"], 0]]});
  SET("w4a", {"t": "A Snail on a Trail", "he": "חילזון בשביל", "gl": {"trail": "שביל", "creep": "לזחול", "snail": "חילזון"}, "s": [["A snail / is on a trail.", "חילזון נמצא על שביל."], ["It is slow, / so slow!", "הוא איטי, כל כך איטי!", ["How does the snail move?", ["slow", "fast", "high"], 0]], ["Rain! / The rain feels nice / on its back.", "גשם! הגשם נעים על הגב שלו."], ["It sees / a green leaf.", "הוא רואה עלה ירוק."], ["It creeps / up a tree.", "הוא זוחל במעלה עץ.", ["Where does it go?", ["up a tree", "into the sea", "on a train"], 0]], ["At the top, / it eats the leaf.", "למעלה הוא אוכל את העלה."], ["Then / it has a dream.", "ואז הוא חולם חלום."], ["In the dream, / it is fast!", "בחלום הוא מהיר!"]], "q": [["רעיון", "What is the story about?", ["A slow snail on a trail", "A goat on a boat", "A train in the snow"], 0], ["פרט", "What does the snail eat?", ["A leaf", "A peach", "Toast"], 0], ["פרט", "What is the snail like in the dream?", ["Fast", "Sad", "Cold"], 0]]});
  SET("w4b", {"t": "Zoe's Trip", "he": "הטיול של זואי", "gl": {"tent": "אוהל", "toad": "קרפדה", "seal": "כלב ים"}, "s": [["1: Dad and I / take the train.", "1: אבא ואני נוסעים ברכבת."], ["2: We see a toad / and a seal.", "2: אנחנו רואים קרפדה וכלב ים."], ["3: We sleep / in a big tent.", "3: אנחנו ישנים באוהל גדול.", ["Where do they sleep?", ["in a tent", "on a boat", "in a tree"], 0]], ["4: It is late, / so we sip hot tea.", "4: כבר מאוחר, אז אנחנו לוגמים תה חם."], ["5: Dad finds / a bright blue stone.", "5: אבא מוצא אבן כחולה בוהקת."], ["6: We eat toast / and sweet cream.", "6: אנחנו אוכלים טוסט ושמנת מתוקה."], ["7: I love this trip. / I do not wish / to go home.", "7: אני אוהבת את הטיול. אני לא רוצה לחזור הביתה.", ["Does Zoe like the trip?", ["Yes", "No", "A little"], 0]]], "q": [["רעיון", "What is the diary about?", ["A trip with Dad", "A day at school", "A snow storm"], 0], ["פרט", "What does Dad find?", ["A blue stone", "A goat", "A green leaf"], 0], ["פרט", "How do they get there?", ["By train", "By boat", "By jeep"], 0]]});
  SET("w4c", {"t": "The Moon", "he": "הירח", "gl": {"glow": "לזהור", "rock": "סלע", "full": "מלא"}, "s": [["The moon / is a big rock.", "הירח הוא סלע גדול."], ["It is up / in the sky.", "הוא למעלה בשמיים."], ["It does not glow.", "הוא לא זוהר בעצמו.", ["Does the moon glow by itself?", ["No", "Yes", "Sometimes"], 0]], ["The sun / gives it light.", "השמש נותנת לו אור."], ["On some nights, / the moon is full.", "בלילות מסוימים הירח מלא."], ["On other nights, / it is thin / like a bowl.", "בלילות אחרים הוא דק כמו קערה."], ["Look up / and see the moon / tonight!", "הסתכלו למעלה וראו את הירח הלילה!"]], "q": [["רעיון", "What does the text explain?", ["Why the moon shines", "How a seed grows", "How a bee feeds"], 0], ["פרט", "What gives the moon light?", ["The sun", "A lamp", "A star"], 0], ["הבנת מילה", "'thin' means...", ["not wide or thick", "very big", "hot"], 0]]});
  SET("w4d", {"t": "Cool Treats at the Zoo", "he": "פינוקים קרירים בגן החיות", "gl": {"treat": "פינוק", "zoo": "גן חיות", "seal": "כלב ים"}, "s": [["Cool treats / at the zoo!", "פינוקים קרירים בגן החיות!"], ["Meet a crow, / a toad, / and a seal.", "בואו לפגוש עורב, קרפדה וכלב ים."], ["Eat cheese on toast / or sweet cream.", "אכלו גבינה על טוסט או שמנת מתוקה.", ["What can you eat?", ["cheese on toast", "a peach", "meat"], 0]], ["Each treat / is free for kids.", "כל פינוק הוא בחינם לילדים."], ["Come at noon / and bring a pal!", "בואו בצהריים והביאו חבר!"], ["It is true: / the zoo is neat!", "זה נכון: גן החיות מגניב!", ["Is it free for kids?", ["Yes", "No", "Only at night"], 0]]], "q": [["רעיון", "What is the ad about?", ["Treats at the zoo", "A boat trip", "A new school"], 0], ["פרט", "When should you come?", ["At noon", "At night", "At six"], 0], ["פרט", "Who gets it free?", ["Kids", "Dads", "Seals"], 0]]});
  SET("w4e", {"t": "A Plan", "he": "תוכנית", "gl": {"toes": "אצבעות רגליים", "plan": "תוכנית"}, "s": [["Faye: / Troy, / what is the plan?", "פיי: טרוי, מה התוכנית?"], ["Troy: / We can play / in the snow.", "טרוי: אפשר לשחק בשלג."], ["Faye: / I like the snow, / but my toes / feel like ice!", "פיי: אני אוהבת שלג, אבל האצבעות שלי קפואות כמו קרח!", ["Why does Faye not like to play?", ["Her toes feel like ice", "She is sad", "It is night"], 0]], ["Troy: / Then we can read / in the room.", "טרוי: אז אפשר לקרוא בחדר."], ["Faye: / Good plan! / I have a new book.", "פיי: תוכנית טובה! יש לי ספר חדש."], ["Troy: / I have a snack: / toast and cheese.", "טרוי: יש לי חטיף: טוסט וגבינה."]], "q": [["רעיון", "What is the talk about?", ["A plan for a snow day", "A trip on a train", "A bee in a tree"], 0], ["פרט", "What does Faye have?", ["A new book", "A goat", "A blue coat"], 0], ["פרט", "What snack does Troy have?", ["Toast and cheese", "Peaches", "Sweet cream"], 0]]});
  SET("b4a", {"t": "The Goose and the Goat", "he": "האווז והעז", "gl": {"creek": "נחל", "deed": "מעשה", "gift": "מתנה"}, "s": [["A goose / and a goat / live by a creek.", "אווז ועז גרים ליד נחל."], ["The goat / can not swim.", "העז לא יודעת לשחות."], ["The goose / can swim, / but it can not run fast.", "האווז יודע לשחות, אבל הוא לא יכול לרוץ מהר."], ["A big wind / blows the goat's hat / in the creek.", "רוח חזקה מעיפה את הכובע של העז אל הנחל.", ["What falls in the creek?", ["a hat", "a boat", "a peach"], 0]], ["The goose / swims to the hat / and gives it back.", "האווז שוחה אל הכובע ומחזיר אותו."], ["The goat / feeds the goose / some sweet peas.", "העז מאכילה את האווז באפונה מתוקה."], ["A kind deed / is a true gift.", "מעשה טוב הוא מתנה אמיתית."]], "q": [["מוסר השכל", "What is the lesson of the fable?", ["Kind deeds are a gift", "Run fast", "Do not swim"], 0], ["פרט", "Who can swim?", ["The goose", "The goat", "Both can not"], 0], ["הבנת מילה", "'deed' means...", ["something you do", "something you eat", "a place"], 0]]});
  SET("b4b", {"t": "How a Plant Grows", "he": "איך צמח גדל", "gl": {"shoot": "נבט", "mud": "בוץ", "bloom": "פריחה"}, "s": [["A seed / needs three things:", "זרע צריך שלושה דברים:"], ["mud, / rain, / and light.", "בוץ, גשם ואור."], ["First, / the seed sits / in the mud.", "קודם הזרע יושב בבוץ."], ["Then / it drinks the rain.", "אחר כך הוא שותה את הגשם.", ["What does the seed drink?", ["rain", "tea", "cream"], 0]], ["A green shoot / grows up.", "נבט ירוק גדל למעלה."], ["Next, / it reaches / for the light.", "אחר כך הוא נמתח אל האור."], ["Soon / a new leaf / and a bloom!", "בקרוב עלה חדש ופריחה!"]], "q": [["רעיון", "How does a plant grow?", ["It needs mud, rain and light", "It needs a boat", "It needs cheese"], 0], ["פרט", "What happens first?", ["The seed sits in the mud", "A bloom comes", "A leaf drops"], 0], ["הבנת מילה", "'shoot' means...", ["a new green stem", "a big rock", "a cold night"], 0]]});
  SET("b4c", {"t": "A Letter to Joan", "he": "מכתב לג'ואן", "gl": {"creek": "נחל", "roof": "גג"}, "s": [["Dear Joan,", "ג'ואן היקרה,"], ["I live in a new home / by a green creek.", "אני גר בבית חדש ליד נחל ירוק."], ["My room / has a blue roof / and a big tree.", "בחדר שלי יש גג כחול ועץ גדול.", ["What color is the roof?", ["blue", "green", "gray"], 0]], ["At night, / I see the moon / and bright lights.", "בלילה אני רואה את הירח ואורות בהירים."], ["I read each night / and then I sleep.", "אני קורא בכל לילה ואז ישן."], ["Come see me / soon!", "בואי לבקר אותי בקרוב!"], ["Love, / Moe", "באהבה, מו"]], "q": [["רעיון", "Why does Moe write?", ["To tell Joan about his new home", "To ask for a book", "To sell a boat"], 0], ["פרט", "Where is the home?", ["By a green creek", "On a train", "In the snow"], 0], ["פרט", "What does Moe see at night?", ["The moon", "A seal", "A goat"], 0]]});
  SET("w2a", {"t": "The Red Sled", "he": "המזחלת האדומה", "gl": {"sled": "מזחלת", "strap": "רצועה", "bump": "מהמורה", "bush": "שיח", "skid": "להחליק הצידה", "flag": "דגל"}, "s": [["Fran has / a red sled.", "לפרן יש מזחלת אדומה."], ["Frost is / on the hill, / and the sun / is up.", "יש כפור על הגבעה, והשמש כבר זורחת."], ["The hill / is big / and crisp.", "הגבעה גדולה ופריכה מקור."], ["Fran grabs / the sled / and runs / to the top.", "פרן תופסת את המזחלת ורצה אל הפסגה."], ["Her pal Stan / is there too, / with a flag.", "חבר שלה, סטן, שם גם הוא, עם דגל."], ["Stan: / Let us / go and win!", "סטן: בואי ננצח!"], ["Fran sits / on the sled / and grips the strap.", "פרן יושבת על המזחלת ואוחזת ברצועה.", ["במה פרן אוחזת?", ["ברצועה", "בדגל", "בחבל"], 0]], ["The wind / is strong, / but Fran / is not scared.", "הרוח חזקה, אבל פרן לא מפחדת."], ["Slip, slip, / splash! / The sled / hits a bump.", "החלקה, החלקה, שפלאש! המזחלת פוגעת במהמורה."], ["Fran flips / and lands / on a soft bush.", "פרן מתהפכת ונוחתת על שיח רך."], ["Stan skids / past her / and spins / on his back.", "סטן מחליק לידה ומסתובב על הגב."], ["Fran grins. / Stan grins. / What a fun trip!", "פרן מחייכת. סטן מחייך. איזה טיול כיפי!", ["מי עוד מחייך בסוף?", ["סטן", "הכלב", "אמא"], 0]], ["Then / they must / get up / and go / again.", "ואז הם חייבים לקום וללכת שוב."]], "q": [["רעיון", "מה הסיפור?", ["פרן וחבר שלה גולשים במזחלת בשלג", "פרן קונה מזחלת חדשה בחנות", "פרן מאבדת את המזחלת בשלג"], 0], ["סדר", "מה קרה אחרי המהמורה?", ["פרן התהפכה", "פרן ישבה על המזחלת", "פרן רצה לפסגה"], 0], ["הסקה", "למה הם עולים שוב?", ["היה להם כיף", "כי נפצעו", "כי הפסידו"], 0]]});
  SET("w2b", {"t": "Lost Dog!", "he": "כלב אבד!", "gl": {"lost": "אבד", "spot": "כתם", "strap": "רצועה", "tag": "תג", "reward": "פרס, שכר", "shy": "ביישן"}, "s": [["LOST DOG!", "כלב אבד!"], ["Have you seen / this dog?", "ראיתם את הכלב הזה?"], ["His pet tag / says: / Champ.", "על התג שלו כתוב: צ׳אמפ."], ["He is black / with a tan spot / on his chest.", "הוא שחור עם כתם חום-בהיר על החזה.", ["איפה הכתם?", ["על החזה", "על הזנב", "על האוזן"], 0]], ["He has / a red strap / on his neck.", "יש לו רצועה אדומה על הצוואר."], ["He is big / and strong, / and he has / a thick coat.", "הוא גדול וחזק, ויש לו פרווה עבה."], ["He was lost / on Elm Street / last Sunday.", "הוא אבד ברחוב אלם ביום ראשון שעבר."], ["He can sit, / stand / and spin.", "הוא יודע לשבת, לעמוד ולהסתובב."], ["He is shy, / so be soft / and do not rush.", "הוא ביישן, אז היו עדינים ואל תמהרו.", ["איך צריך להתנהג אליו?", ["בעדינות", "בצעקות", "לרדוף אחריו"], 0]], ["He will / munch / a bit of beef.", "הוא ילעס קצת בשר בקר."], ["Please / check / your shed, / your hut / and your bush.", "בבקשה בדקו במחסן, בצריף ובשיח שלכם."], ["Fran / misses him / so much.", "פראן מתגעגעת אליו מאוד."], ["There is / a cash gift / for his trip back.", "יש מתנה כספית על החזרתו."], ["Did you spot him? / Call Fran: / 050-123-4567.", "ראיתם אותו? התקשרו לפראן."]], "q": [["רעיון", "למה נכתבה המודעה?", ["כדי למצוא כלב שאבד", "כדי למכור כלב", "כדי להזמין לתחרות"], 0], ["פרט", "איזה צבע הרצועה?", ["אדום", "שחור", "לבן"], 0], ["פרט", "למי מתקשרים?", ["לפראן", "לצ׳אמפ", "למשטרה"], 0], ["נכון/לא", "צ׳אמפ יודע להסתובב.", ["נכון", "לא נכון"], 0]]});
  SET("w2c", {"t": "At the Pet Shop", "he": "בחנות החיות", "gl": {"tank": "מיכל, אקווריום", "crab": "סרטן", "scrub": "לקרצף", "pet": "חיית מחמד", "snails": "חלזונות"}, "s": [["Brad: / Dad, / can I get a pet?", "בראד: אבא, אפשר לקבל חיית מחמד?"], ["Dad: / What pet / do you wish for?", "אבא: איזו חיה אתה רוצה?"], ["Brad: / Not a dog, / not a cat.", "בראד: לא כלב, לא חתול."], ["Brad: / A crab! / Crabs are fun.", "בראד: סרטן! סרטנים הם כיפיים.", ["איזו חיה בראד רוצה?", ["סרטן", "צפרדע", "כלב"], 0]], ["Dad: / A crab must have / a tank and wet sand.", "אבא: לסרטן צריך מיכל וחול רטוב."], ["Brad: / I can get / a deep tank / and a plant.", "בראד: אני יכול לקבל מיכל גדול וצמח."], ["Dad: / And what / will it eat?", "אבא: ומה הוא יאכל?"], ["Brad: / Bits of fish / and plants. / Frogs eat bugs, / but crabs / eat plants too.", "בראד: חתיכות דג וצמחים. צפרדעים אוכלות חרקים, אבל גם סרטנים אוכלים צמחים."], ["Brad: / I can do it. / I will help.", "בראד: אני יכול. אני אעזור."], ["Dad: / OK. / But you must feed it / and scrub the tank.", "אבא: טוב. אבל אתה חייב להאכיל אותו ולקרצף את המיכל.", ["מה בראד חייב לעשות?", ["להאכיל ולקרצף את המיכל", "רק לשחק", "לקנות עוד חיות"], 0]], ["Brad: / Is it / a lot of work?", "בראד: זה הרבה עבודה?"], ["Dad: / Yes, / but you must not / skip a day.", "אבא: כן, אבל צריך לעשות את זה כל יום."], ["Brad: / I will! / Thank you, Dad!", "בראד: אני אעשה! תודה, אבא!"]], "q": [["רעיון", "על מה הם מדברים?", ["על חיית מחמד חדשה", "על טיול", "על מתנה לאמא"], 0], ["פרט", "מה צריך בשביל הסרטן?", ["מיכל וחול רטוב", "כלוב", "גן"], 0], ["הסקה", "מה אבא רוצה שבראד יבין?", ["שצריך לטפל בחיה", "שחיות מסוכנות", "שאין כסף"], 0]]});
  SET("w2d", {"t": "Plants", "he": "צמחים", "gl": {"stem": "גבעול", "roots": "שורשים", "bud": "ניצן", "bloom": "פריחה", "seed": "זרע", "plant": "צמח"}, "s": [["A plant / grows from a seed.", "צמח גדל מזרע."], ["The seed / sits in wet sand.", "הזרע יושב בחול רטוב.", ["מאיפה צמח גדל?", ["מזרע", "מאבן", "מבוץ בלבד"], 0]], ["It needs / a drop of rain / and a bit of sun.", "הוא צריך טיפת גשם וקצת שמש."], ["In ten days, / the seed / will split, / and a root / pops out.", "אחרי עשרה ימים הזרע יפצל, ושורש מציץ החוצה."], ["The roots / go down / and grip the sand.", "השורשים יורדים למטה ואוחזים בחול."], ["The stem / grows up, / and it is lush.", "הגבעול גדל למעלה, והוא שופע."], ["A bug / sits on the stem / and eats a bit.", "חרק יושב על הגבעול ואוכל קצת."], ["Then / the plant / gets a bud.", "אחר כך הצמח מקבל ניצן."], ["Wind / and rain / hit the plant, / but it stands strong.", "רוח וגשם מכים בצמח, אבל הוא עומד חזק."], ["A red bloom / pops out!", "פריחה אדומה מציצה החוצה!", ["מה יוצא בסוף?", ["פריחה אדומה", "אבן", "דג"], 0]], ["Bees / sip from the bloom / and get dust / on their legs.", "דבורים לוגמות מהפרח ומקבלות אבקה על הרגליים."], ["Then / the bloom / drops off.", "אחר כך הפרח נושר."], ["New seeds / drop / in the sand, / and a new plant / can grow.", "זרעים חדשים נופלים בחול, וצמח חדש יכול לגדול."]], "q": [["רעיון", "מה הטקסט מסביר?", ["איך צמח גדל", "איך דבורים עושות דבש", "איך בונים גן"], 0], ["פרט", "מה אוחז בחול?", ["השורשים", "הניצן", "הפרח"], 0], ["סדר", "מה בא אחרי הניצן?", ["הפריחה", "הזרע", "השורשים"], 0], ["הבנת מילה", "bud זה...", ["ניצן", "שורש", "עלה"], 0]]});
  SET("w2e", {"t": "My Trip to the Pond", "he": "הטיול שלי לבריכה", "gl": {"trip": "טיול", "ducks": "ברווזים", "snack": "חטיף", "crust": "קרום, קצה של לחם", "swam": "שחו", "mess": "בלגן"}, "s": [["Sunday", "יום ראשון"], ["Last week / I went / to the pond / with Gran.", "בשבוע שעבר הלכתי לבריכה עם סבתא."], ["We sat / on a bench / by the mill.", "ישבנו על ספסל ליד הטחנה."], ["The pond / has ducks, / frogs / and a fat fish.", "בבריכה יש ברווזים, צפרדעים ודג שמן."], ["We had / a snack: / jam on a bun.", "אכלנו חטיף: ריבה על לחמנייה."], ["Six ducks / swam past us.", "שישה ברווזים שחו לידנו.", ["כמה ברווזים היו?", ["שישה", "שניים", "עשרה"], 0]], ["One duck / was big, / and one was a chick.", "ברווז אחד היה גדול ואחד היה אפרוח."], ["I had / a crust, / and a duck / got it / in its bill!", "החזקתי קצה של לחם, וברווז לקח אותו במקור!"], ["I ran / to get it, / and I did a skid.", "רצתי להביא אותו, והחלקתי הצידה."], ["Then / I fell / flat / in the mud!", "ואז נפלתי ישר לבוץ!"], ["Gran said: / What a mess!", "סבתא אמרה: איזה בלגן!"], ["But / she gave me / a hug / and a grin.", "אבל היא נתנה לי חיבוק וחיוך."], ["It was / the best trip / of the week!", "זה היה הטיול הכי טוב של השבוע!"]], "q": [["פרט", "עם מי הלכו לבריכה?", ["עם סבתא", "עם אבא", "עם חבר"], 0], ["סדר", "מה קרה אחרי שהברווז לקח את הלחם?", ["הכותב נפל לבוץ", "הם הלכו הביתה", "סבתא בכתה"], 0], ["הסקה", "איך הכותב מרגיש לגבי הטיול?", ["שמח, היה כיף", "כועס כי הטיול היה ארוך מדי", "מפחד כי הלך לאיבוד בדרך"], 0], ["מילה", "מה זה crust?", ["קצה של לחם", "ברווז", "בוץ"], 0]]});
  SET("b2a", {"t": "The Crab and the Plum", "he": "הסרטן והשזיף", "gl": {"plum": "שזיף", "gust": "משב רוח", "bush": "שיח", "grab": "לחטוף", "wait": "לחכות"}, "s": [["A crab / sat on the hot sand.", "סרטן ישב על החול החם."], ["He was weak, / and he had / no lunch.", "הוא היה חלש, ולא היה לו ארוחת צהריים."], ["Up on a bush / he saw / a plum.", "למעלה על שיח הוא ראה שזיף."], ["It was big, / red, / and plump.", "הוא היה גדול, אדום ועסיסי."], ["The crab / hops, / but it is / too high.", "הסרטן קופץ, אבל זה גבוה מדי."], ["He jumps / up and up, / but he can not / grab it.", "הוא קופץ שוב ושוב, אבל לא מצליח לתפוס אותו."], ["The crab / can not get it.", "הסרטן לא מצליח להגיע אליו."], ["So / he sat / and he did not run, / he did not fuss.", "אז הוא ישב, ולא רץ, ולא התרגז."], ["Then / a gust / of wind / drops the plum!", "ואז משב רוח מפיל את השזיף!", ["מה מפיל את השזיף?", ["משב רוח", "ציפור", "ילד"], 0]], ["The crab / grins / and claps.", "הסרטן מחייך ומוחא כפיים."], ["But / a pig / runs up / and grabs the plum!", "אבל חזיר רץ ולוקח את השזיף!"], ["The crab / sits, / sad / and mad.", "הסרטן יושב, עצוב וכועס."], ["Moral: / Act fast / and you win.", "מוסר השכל: פעלו מהר, ותנצחו."]], "q": [["מוסר השכל", "מה המסר?", ["צריך לפעול מהר", "אסור לאכול שזיף", "לחכות זה תמיד טוב"], 0], ["פרט", "מי חוטף את השזיף?", ["חזיר", "סרטן", "ילד"], 0], ["סדר", "מה קורה לפני שהחזיר חוטף?", ["השזיף נופל", "הסרטן ישן", "הסרטן בורח"], 0]]});
  SET("b2b", {"t": "Frogs Grow Up", "he": "צפרדעים גדלות", "gl": {"tadpole": "ראשן", "legs": "רגליים", "lungs": "ריאות", "pond": "בריכה", "eggs": "ביצים"}, "s": [["A frog / lays / lots of eggs / in a pond.", "צפרדע מטילה הרבה ביצים בבריכה."], ["The eggs / are wet / and sit in a lump.", "הביצים רטובות ויושבות בגוש."], ["From each egg / comes / a tadpole.", "מכל ביצה יוצא ראשן."], ["A tadpole / has a tail / and swims / as fish do.", "לראשן יש זנב, והוא שוחה כמו דג."], ["It has / a fin / and no legs.", "יש לו סנפיר ואין לו רגליים."], ["It sips / bits of plants / and grows fast.", "הוא לוגם חתיכות צמחים וגדל מהר."], ["Then / it gets / back legs, / and then / front legs.", "אחר כך צומחות לו רגליים אחוריות, ואז רגליים קדמיות.", ["מה צומח קודם?", ["רגליים אחוריות", "רגליים קדמיות", "כנפיים"], 0]], ["The tail / gets less / and less.", "הזנב הולך וקטן."], ["Lungs / grow, / and the tail / shrinks.", "ריאות גדלות, והזנב מתכווץ."], ["At last, / it is a frog / with lungs, / and it can jump / on land.", "לבסוף, היא צפרדע עם ריאות, והיא יכולה לקפוץ על היבשה."], ["A frog / can swim / and jump, / and it can sit / on a log.", "צפרדע יכולה לשחות ולקפוץ, וגם לשבת על גזע."], ["Then / it lays eggs / in the pond, / and ten tadpoles / hatch.", "אחר כך היא מטילה ביצים בבריכה, ועשרה ראשנים בוקעים."]], "q": [["מבנה", "איך הטקסט מסודר?", ["לפי הסדר שבו הצפרדע גדלה", "לפי הצבעים שיש בכל שלב", "בצורה של שאלות ותשובות"], 0], ["פרט", "מה קורה לזנב?", ["הוא הולך וקטן", "הוא גדל", "הוא משנה צבע"], 0], ["מילה", "מה זה tadpole?", ["ראשן, צפרדע קטנה", "ביצה קטנה בתוך המים", "דג קטן שחי בבריכה"], 0]]});
  SET("b2c", {"t": "A Letter from Camp", "he": "מכתב מהמחנה", "gl": {"camp": "מחנה", "tent": "אוהל", "swim": "לשחות", "miss": "להתגעגע", "stump": "גדם של עץ", "hugs": "חיבוקים"}, "s": [["To Gran and Gramps,", "לסבתא ולסבא,"], ["Camp / is fun!", "המחנה כיף!"], ["I sleep / in a tent / with Sam / and Brent.", "אני ישן באוהל עם סם וברנט.", ["עם מי הוא ישן?", ["עם סם וברנט", "עם אבא", "לבד"], 0]], ["Our tent / is snug.", "האוהל שלנו נעים."], ["We swim / in the pond / and jump / from a big rock.", "אנחנו שוחים בבריכה וקופצים מסלע גדול."], ["The grub / is not bad: / hot buns / and fish and chips.", "האוכל לא רע: לחמניות חמות ודג וצ׳יפס."], ["At night / we sing / and get / a snack.", "בלילה אנחנו שרים ומקבלים חטיף."], ["Then / we sit / in the tent / and chat.", "אחר כך אנחנו יושבים באוהל ומשוחחים."], ["I fell / on a stump / and got a cut, / but it is not bad.", "נפלתי על גדם עץ ונחתכתי, אבל זה לא נורא."], ["Then / Ted / put on / a strip, / and I am fine.", "ואז טד הדביק פלסטר, ואני בסדר."], ["I miss you, / and I miss / the dog!", "אני מתגעגע אליכם, ואני מתגעגע לכלב!"], ["Please / send / a pack of gum / and a bag of nuts!", "בבקשה שלחו חבילת מסטיק ושקית אגוזים!"], ["Hugs, / Fred", "חיבוקים, פרד"]], "q": [["רעיון", "איך פרד מרגיש במחנה?", ["נהנה, וגם קצת מתגעגע", "עצוב מאוד ורוצה לחזור הביתה מיד", "כועס על כולם במחנה"], 0], ["פרט", "מה קרה לפרד?", ["הוא נפל ונחתך קצת", "הוא איבד את הכלב", "הוא חלה"], 0], ["הסקה", "מה פרד מבקש?", ["מסטיק ואגוזים", "כסף", "לחזור הביתה"], 0]]});
  SET("w3a", {"t": "Jake and the Kite", "he": "ג׳ייק והעפיפון", "gl": {"kite": "עפיפון", "tree": "עץ", "rope": "חבל", "smile": "לחייך", "poke": "דחיפה קטנה", "slid": "החליק", "pine": "אורן"}, "s": [["Jake / made a kite.", "ג׳ייק הכין עפיפון."], ["It was white / with a red stripe.", "הוא היה לבן עם פס אדום.", ["איך נראה העפיפון?", ["לבן עם פס אדום", "שחור", "כחול"], 0]], ["Jake / ran to the hill / to fly it.", "ג׳ייק רץ אל הגבעה כדי להעיף אותו."], ["His pal Mike / came too, / with a bag of cake.", "חבר שלו, מייק, בא גם הוא, עם שקית עוגה."], ["They sat / and ate / the cake / in the sun.", "הם ישבו ואכלו את העוגה בשמש."], ["The wind / came, / and the kite / rose up / in the sky.", "הרוח באה, והעפיפון עלה לשמיים."], ["It was / a fine day / for a kite.", "זה היה יום מצוין לעפיפון."], ["Then / it dove / and got stuck / in a pine.", "ואז הוא צלל ונתקע באורן."], ["Jake / was sad.", "ג׳ייק היה עצוב."], ["Mike / ran / to get / a long pole.", "מייק רץ להביא מקל ארוך.", ["מה מייק הביא?", ["מקל ארוך", "סולם", "חבל"], 0]], ["Mike / gave the kite / a poke, / and it slid / off the pine.", "מייק נתן לעפיפון דחיפה קטנה, והוא החליק מהאורן."], ["Jake / gave Mike / a big smile.", "ג׳ייק חייך למייק חיוך גדול."], ["They ran home / and had / a nice time.", "הם רצו הביתה והיה להם זמן נעים."], ["Next time, / Jake will / tie the rope / tight.", "בפעם הבאה ג׳ייק יקשור את החבל חזק."]], "q": [["רעיון", "על מה הסיפור?", ["עפיפון שנתקע וחבר שעזר", "מרוץ אופניים בין שני חברים", "עוגה שנפלה על הרצפה במטבח"], 0], ["סדר", "מה קרה לפני שג׳ייק היה עצוב?", ["העפיפון נתקע בעץ", "מייק נתן דחיפה", "הם אכלו עוגה בבית"], 0], ["הסקה", "למה ג׳ייק חייך למייק?", ["כי מייק עזר לו", "כי מייק הפסיד", "כי הוא אכל עוגה"], 0], ["מילה", "pine הוא...", ["עץ אורן", "חבל", "עפיפון"], 0]]});
  SET("w3b", {"t": "A Thank-You Note", "he": "מכתב תודה", "gl": {"gift": "מתנה", "bike": "אופניים", "ride": "לרכוב", "nice": "נחמד", "bell": "פעמון", "rule": "כלל"}, "s": [["Hi Jane,", "שלום ג׳יין,"], ["Thank you / for the bike!", "תודה על האופניים!"], ["It is red, / and it has / a bell / and a big box.", "הם אדומים, ויש להם פעמון וקופסה גדולה.", ["מה יש לאופניים?", ["פעמון וקופסה", "מנוע", "דגל"], 0]], ["My bell / goes ding, ding!", "הפעמון שלי עושה דינג, דינג!"], ["I ride it / to the lake / each day.", "אני רוכבת אליו לאגם כל יום."], ["The lake / is wide, / and there are / five white ducks.", "האגם רחב, ויש בו חמישה ברווזים לבנים."], ["The rule / is to / put on / a bike hat.", "הכלל הוא לשים כובע אופניים."], ["I like / to race / my pal Grace.", "אני אוהבת להתחרות בחברה שלי גרייס."], ["Last Sunday, / we made / a game: / who can ride / the most miles.", "ביום ראשון שעבר המצאנו משחק: מי רוכבת הכי הרבה קילומטרים."], ["I was first, / but it was close.", "אני הייתי ראשונה, אבל זה היה קרוב."], ["At home, / I wipe / the bike / with a rag.", "בבית אני מנגבת את האופניים בסמרטוט."], ["I will / keep it safe / and take care of it.", "אני אשמור עליהם ואדאג להם."], ["Next time / I will ride / to your home.", "בפעם הבאה אני ארכב אליך הביתה."], ["It is a nice, / nice gift!", "זו מתנה יפה, יפה!"], ["Hugs, / Rose", "חיבוקים, רוז"]], "q": [["רעיון", "למה רוז כתבה?", ["כדי להודות על מתנה", "כדי למכור אופניים", "כדי להזמין למסיבה"], 0], ["פרט", "לאן רוז רוכבת?", ["לאגם", "לים", "לבית ספר"], 0], ["פרט", "מי היא גרייס?", ["חברה של רוז", "אחות של רוז", "המורה"], 0], ["הסקה", "מה רוז מרגישה לגבי המתנה?", ["שמחה ומודה", "כועסת", "משועממת"], 0]]});
  SET("w3c", {"t": "How to Make a Rice Cake Snack", "he": "איך מכינים פריכיית אורז עם תוספות", "gl": {"rice": "אורז", "slice": "פרוסה", "spread": "למרוח", "place": "להניח", "ripe": "בשל", "plate": "צלחת"}, "s": [["You will need: / a rice cake, / a lime, / and a ripe plum.", "תצטרכו: פריכיית אורז, ליים ושזיף בשל."], ["You will also need / a plate / and a spoon.", "תצטרכו גם צלחת וכף."], ["First, / rub / your hands / with soap.", "קודם, שפשפו את הידיים בסבון."], ["1. Place / the rice cake / on a plate.", "1. הניחו את הפריכייה על צלחת."], ["2. Spread / a bit of / cream cheese / on it.", "2. מרחו מעט גבינת שמנת עליה."], ["3. Slice / the plum / in five / thin slices.", "3. פרסו את השזיף לחמש פרוסות דקות.", ["מה פורסים?", ["את השזיף", "את הליים", "את הפריכייה"], 0]], ["4. Place / the slices / on top.", "4. הניחו את הפרוסות למעלה."], ["5. Add / a drop of lime.", "5. הוסיפו טיפה של ליים."], ["6. Add / a bit of / mint.", "6. הוסיפו מעט נענע."], ["Take a bite. / It is fine / and fresh!", "טעמו. זה מצוין וטרי!"], ["It is a nice snack / on a hike / or in a bike bag.", "זה חטיף נחמד לטיול או בתיק אופניים."], ["Make / two or three, / and share / with a pal.", "הכינו שניים או שלושה, ותחלקו עם חבר."], ["Do not rush: / take your time.", "אל תמהרו: קחו את הזמן."]], "q": [["סדר", "מה עושים מיד אחרי שמניחים את הפריכייה על הצלחת?", ["מורחים גבינה", "פורסים שזיף", "מוסיפים ליים"], 0], ["פרט", "כמה ליים מוסיפים?", ["טיפה", "פרוסה שלמה", "חמש טיפות"], 0], ["רעיון", "איזה סוג טקסט זה?", ["הוראות", "סיפור", "שיר"], 0], ["פרט", "מה עושים לפני שמתחילים?", ["שוטפים ידיים בסבון", "אוכלים", "יוצאים לטיול"], 0]]});
  SET("w3d", {"t": "Snakes", "he": "נחשים", "gl": {"scales": "קשקשים", "shed": "להשיל", "smell": "להריח", "bite": "להכיש", "hole": "חור", "safe": "בטוח, לא מסוכן"}, "s": [["A snake / has no legs.", "לנחש אין רגליים."], ["It slides / on its belly.", "הוא מחליק על הבטן."], ["A snake / has scales / on its skin.", "לנחש יש קשקשים על העור."], ["The scales / are dry, / not wet.", "הקשקשים יבשים, לא רטובים."], ["As it gets big, / it sheds / its skin.", "כשהוא גדל, הוא משיל את העור שלו.", ["מה הנחש עושה כשהוא גדל?", ["משיל את העור", "מחליף צבע", "נעלם"], 0]], ["A snake / can smell well, / and it can see / at night.", "נחש מריח היטב, והוא יכול לראות בלילה."], ["Some snakes / hide in a hole, / and some / hide in the sand.", "יש נחשים שמתחבאים בחור, ויש שמתחבאים בחול."], ["A snake / eats mice, / frogs / and eggs.", "נחש אוכל עכברים, צפרדעים וביצים."], ["Lots of snakes / are safe, / but not all.", "הרבה נחשים לא מסוכנים, אבל לא כולם."], ["A snake / can bite.", "נחש יכול להכיש."], ["If you spot a snake, / step back / and let it go.", "אם אתם רואים נחש, צעדו אחורה ותנו לו ללכת."], ["Do not poke it / and do not / grab it.", "אל תדחפו אותו ואל תתפסו אותו."], ["A snake / is not mean, / it just / wants to be safe.", "נחש אינו רע, הוא רק רוצה להיות בטוח."]], "q": [["רעיון", "מה הטקסט מסביר?", ["איך נחשים חיים ומה לעשות כשרואים אחד", "איך מגדלים נחש בבית ומה אוכל", "איך נחשים שרים בלילה ביער"], 0], ["פרט", "מתי הנחש יכול לראות?", ["בלילה", "רק ביום", "אף פעם"], 0], ["הסקה", "מה כדאי לעשות כשרואים נחש?", ["להתרחק", "לתפוס אותו", "לדחוף אותו"], 0], ["נכון/לא", "כל הנחשים מסוכנים.", ["לא נכון", "נכון"], 0]]});
  SET("w3e", {"t": "The Cute Puppy", "he": "הגור החמוד", "gl": {"puppy": "גור", "fluffy": "פרוותי", "cozy": "נעים", "city": "עיר", "gate": "שער"}, "s": [["Lucy: / Look at the puppy! / It is so cute!", "לוסי: תראי את הגור! הוא כל כך חמוד!"], ["Amy: / He is fluffy / and fat.", "איימי: הוא פרוותי ושמנמן."], ["Lucy: / Is he lost?", "לוסי: הוא אבד?"], ["Amy: / I see a tag. / It says: / My home is / 9 Lime Lane.", "איימי: אני רואה תג. כתוב: הבית שלי ברחוב לַיים 9.", ["מה כתוב על התג?", ["איפה הגור גר", "איך קוראים לו", "מי הבעלים"], 0]], ["Lucy: / That is close! / Let us take him home.", "לוסי: זה קרוב! בואי ניקח אותו הביתה."], ["Amy: / To his home, / Lucy!", "איימי: לבית שלו, לוסי!"], ["Lucy: / Yes, yes. / His home.", "לוסי: כן, כן. הבית שלו."], ["Amy: / We must / ask Mom / first.", "איימי: צריך לשאול את אמא קודם."], ["Mom: / Yes, take him, / but be kind / and do not rush.", "אמא: כן, קחו אותו, אבל היו עדינות ואל תמהרו."], ["Lucy: / He is shy, / so I will / pat him.", "לוסי: הוא ביישן, אז אני אלטף אותו."], ["At the gate / of 9 Lime Lane, / a man / came out.", "בשער של ליים 9 יצא גבר."], ["Man: / My puppy! / I was so sad!", "הגבר: הגור שלי! הייתי כל כך עצוב!"], ["He had / a big smile / and a huge hug / for the puppy.", "היה לו חיוך גדול וחיבוק ענק לגור."], ["Lucy: / Can I see him / again?", "לוסי: אפשר לראות אותו שוב?"], ["Man: / Yes, / any time!", "הגבר: כן, בכל זמן!"]], "q": [["הסקה", "למה איימי אמרה 'To his home, Lucy'?", ["כי לוסי רצתה לשמור את הגור", "כי איימי כעסה על לוסי ורצתה להעניש אותה", "כי הגור ברח והיא רצה לתפוס אותו"], 0], ["פרט", "איך הן יודעות איפה הגור גר?", ["מהתג", "מאמא", "מהשכנים"], 0], ["מילה", "מה זה fluffy?", ["פרוותי", "מהיר", "שחור"], 0], ["הסקה", "איך הבעלים הרגיש כשראה את הגור?", ["שמח", "כועס", "מפחד"], 0]]});
  SET("w3f", {"t": "Five White Mice", "he": "חמישה עכברים לבנים", "gl": {"mice": "עכברים", "hide": "להתחבא", "slide": "מגלשה", "pine": "אורן", "gate": "שער"}, "s": [["Five white mice / sat in a line.", "חמישה עכברים לבנים ישבו בשורה."], ["One ate a lime, / and one ate a pine.", "אחד אכל ליים, ואחד אכל אורן."], ["One rode a bike, / and one rode a slide,", "אחד רכב על אופניים, ואחד גלש במגלשה,"], ["and one / just ran / to hide, / hide, / hide!", "ואחד פשוט רץ להתחבא, להתחבא, להתחבא!", ["מה עשה העכבר האחרון?", ["רץ להתחבא", "אכל ליים", "רכב"], 0]], ["Nine white mice / came to the gate.", "תשעה עכברים לבנים הגיעו אל השער."], ["One sang a tune, / and one ate cake.", "אחד שר מנגינה, ואחד אכל עוגה."], ["One made a kite, / and one made a game,", "אחד הכין עפיפון, ואחד המציא משחק,"], ["and one / was so shy / she hid, / hid, / hid!", "ואחת הייתה כל כך ביישנית שהתחבאה, התחבאה, התחבאה!"], ["The sun / is up, / the mice / can play,", "השמש זרחה, העכברים יכולים לשחק,"], ["and when it sets, / they hide away.", "וכשהיא שוקעת, הם מתחבאים."], ["Then / all the mice / ran home / to the hole.", "ואז כל העכברים רצו הביתה אל החור."], ["They sat / in a line, / safe and snug.", "הם ישבו בשורה, בטוחים ונעימים."], ["Time for bed, / mice, / time for bed!", "הגיע הזמן לישון, עכברים, הגיע הזמן לישון!"]], "q": [["פרט", "כמה עכברים היו בבית הראשון?", ["חמישה", "תשעה", "שניים"], 0], ["פרט", "איזה צבע העכברים?", ["לבנים", "שחורים", "אפורים"], 0], ["הסקה", "למה העכברים רצו הביתה?", ["כי הגיע זמן לישון", "כי פחדו מחתול", "כי הם רעבים"], 0]]});
  SET("b3a", {"t": "The Fox and the Snail", "he": "השועלה והחילזון", "gl": {"fox": "שועל", "snail": "חילזון", "race": "מרוץ", "line": "קו", "quick": "מהיר", "pine": "אורן"}, "s": [["A fox / made fun / of a snail / that was not quick.", "שועלה לעגה לחילזון שלא היה מהיר."], ["You are not quick, / said the fox. / I am fast!", "אתה לא מהיר, אמרה השועלה. אני מהירה!"], ["Let's race / to the pine tree, / said the snail.", "בואי נתחרה עד עץ האורן, אמר החילזון."], ["The fox / laughed / and said: / Yes! Let us race.", "השועלה צחקה ואמרה: כן! בואו נתחרה."], ["The fox / ran fast, / and then / she sat / in the shade.", "השועלה רצה מהר, ואז ישבה בצל."], ["I have time / for a nap, / she said, / and she slept.", "יש לי זמן לנמנום, אמרה, והיא נרדמה.", ["מה השועלה עשתה באמצע המרוץ?", ["ישנה", "אכלה", "רצה"], 0]], ["The snail / did not stop.", "החילזון לא עצר."], ["Slide, / slide, / slide, / all day long.", "מחליק, מחליק, מחליק, כל היום."], ["He did not rest, / and he did not / give up.", "הוא לא נח, והוא לא ויתר."], ["The sun / set, / and the moon / rose.", "השמש שקעה, והירח עלה."], ["When the fox / woke up, / the snail / was at the line!", "כשהשועלה התעוררה, החילזון היה בקו הסיום!"], ["Moral: / Do not stop, / and you will win.", "מוסר השכל: אל תעצרו, ותנצחו."]], "q": [["רעיון", "מה המסר?", ["מי שממשיך בסבלנות מגיע", "מי שרץ מהר תמיד מנצח", "חילזונות מהירים"], 0], ["הסקה", "למה השועלה הפסידה?", ["היא הייתה בטוחה מדי בעצמה", "היא נפלה", "היא לא ידעה את הדרך"], 0], ["סדר", "מה קרה אחרי שהשועלה נרדמה?", ["החילזון המשיך", "היא התעוררה והפסידה", "הירח עלה"], 0]]});
  SET("b3b", {"t": "Why Ice Floats", "he": "למה קרח צף", "gl": {"ice": "קרח", "float": "לצוף", "space": "מקום", "lake": "אגם", "lid": "מכסה"}, "s": [["Ice / is made / in the cold.", "קרח נוצר בקור."], ["When a lake / gets cold, / it makes ice.", "כשאגם מתקרר, הוא יוצר קרח."], ["At first, / just the top / of the lake / is ice.", "בהתחלה, רק החלק העליון של האגם הוא קרח."], ["Ice / takes up / a lot of space, / so it is light.", "קרח תופס הרבה מקום, ולכן הוא קל."], ["So / ice is light, / and it floats / on top.", "אז קרח קל, והוא צף למעלה.", ["למה קרח צף?", ["כי הוא קל", "כי הוא חם", "כי הוא כבד"], 0]], ["Think of / a rock. / A rock / is not light, / so it sinks.", "תחשבו על סלע. סלע לא קל, ולכן הוא שוקע."], ["When it is cold, / ice / makes a lid / on a lake.", "כשקר, הקרח עושה מכסה על האגם."], ["The lid / keeps / the cold / out.", "המכסה מרחיק את הקור."], ["The fish / stay safe / in the lake, / not in the ice.", "הדגים נשארים בטוחים באגם, לא בתוך הקרח."], ["A fish / can swim / and hide / in the deep.", "דג יכול לשחות ולהתחבא בעומק."], ["If ice / sank, / the whole lake / could turn / to ice.", "אם קרח היה שוקע, כל האגם יכול היה להפוך לקרח."], ["So / the fish / are safe, / and that is / a nice thing.", "אז הדגים בטוחים, וזה דבר נחמד."]], "q": [["פרט", "מה קורה בחורף באגם?", ["הקרח מכסה אותו מלמעלה", "הוא מתייבש לגמרי עד הקיץ", "הוא נעלם והופך לאדמה"], 0], ["הסקה", "למה זה טוב לדגים שהקרח צף?", ["המים מתחתיו לא קופאים", "הם אוכלים קרח", "הם יוצאים מהאגם"], 0], ["מבנה", "איך הטקסט בנוי?", ["שאלה והסבר", "סיפור עם התחלה, אמצע וסוף", "שיר עם חרוזים"], 0]]});
  SET("w4a", {"t": "A Snail on a Trail", "he": "חילזון בשביל", "gl": {"trail": "שביל", "creep": "לזחול", "snail": "חילזון", "shell": "שריון, בית"}, "s": [["A snail / is on a trail.", "חילזון נמצא על שביל."], ["It is slow, / so slow!", "הוא איטי, כל כך איטי!", ["How does the snail move?", ["slow", "fast", "high"], 0]], ["It is a green snail / with a thick shell.", "זה חילזון ירוק עם בית עבה."], ["Rain! / The rain feels nice / on its back.", "גשם! הגשם נעים על הגב שלו."], ["It sees / a green leaf.", "הוא רואה עלה ירוק."], ["The leaf / is high / in a tree.", "העלה גבוה על עץ."], ["It creeps / up the tree.", "הוא זוחל במעלה העץ.", ["Where does it go?", ["up a tree", "into the sea", "on a train"], 0]], ["A bee / zooms by, / and the snail / does not mind.", "דבורה חולפת בזמזום, והחילזון לא מתייחס."], ["Slow, slow, / slow, / the snail / keeps going.", "לאט, לאט, לאט, החילזון ממשיך."], ["At the top, / it eats the leaf.", "למעלה הוא אוכל את העלה."], ["It tastes / sweet and fresh.", "הטעם מתוק וטרי."], ["Then / it has a dream.", "ואז הוא חולם חלום."], ["In the dream, / it is fast!", "בחלום הוא מהיר!"], ["It zips / down the trail / like a train!", "הוא דוהר במורד השביל כמו רכבת!"], ["It is / a good day / for a snail.", "זה יום טוב לחילזון."]], "q": [["רעיון", "What is the story about?", ["A slow snail on a trail", "A goat on a boat", "A train in the snow"], 0], ["פרט", "What does the snail eat?", ["A leaf", "A peach", "Toast"], 0], ["פרט", "What is the snail like in the dream?", ["Fast", "Sad", "Cold"], 0]]});
  SET("w4b", {"t": "Zoe's Trip", "he": "הטיול של זואי", "gl": {"tent": "אוהל", "toad": "קרפדה", "seal": "כלב ים", "beach": "חוף"}, "s": [["1: Dad and I / take the train.", "1: אבא ואני נוסעים ברכבת."], ["It is a long ride, / and I read a book.", "זו נסיעה ארוכה, ואני קוראת ספר."], ["2: We see a toad / and a seal.", "2: אנחנו רואים קרפדה וכלב ים."], ["The seal / can clap / its fins!", "כלב הים יכול למחוא כפיים בסנפירים!"], ["3: We sleep / in a big tent.", "3: אנחנו ישנים באוהל גדול.", ["Where do they sleep?", ["in a tent", "in a boat", "on a train"], 0]], ["It is dark, / but the moon / is bright.", "חשוך, אבל הירח בהיר."], ["4: It is late, / so we sip hot tea.", "4: מאוחר, אז אנחנו לוגמים תה חם."], ["5: Dad finds / a bright blue stone.", "5: אבא מוצא אבן כחולה ונוצצת."], ["I keep it / in my bag.", "אני שומרת אותה בתיק."], ["6: We eat toast / and sweet cream.", "6: אנחנו אוכלים טוסט וקרם מתוק."], ["I feed / a goat / with Dad.", "אני מאכילה עז יחד עם אבא."], ["7: I love this trip. / I do not wish / to go home.", "7: אני אוהבת את הטיול. אני לא רוצה לחזור הביתה.", ["Does Zoe like the trip?", ["yes, a lot", "no", "not much"], 0]], ["Dad gives me / a hug, / and I smile.", "אבא נותן לי חיבוק, ואני מחייכת."], ["Next week, / we will go / to the beach!", "בשבוע הבא ניסע לחוף!"]], "q": [["רעיון", "What is the diary about?", ["A trip with Dad", "A day at school", "A game of chess"], 0], ["פרט", "What does Dad find?", ["A blue stone", "A red hat", "A toad"], 0], ["פרט", "How do they get there?", ["By train", "By boat", "By bike"], 0]]});
  SET("w4c", {"t": "The Moon", "he": "הירח", "gl": {"glow": "לזהור", "rock": "סלע", "full": "מלא", "earth": "כדור הארץ", "tide": "גאות ושפל"}, "s": [["The moon / is a big rock.", "הירח הוא סלע גדול."], ["It is up / in the sky.", "הוא למעלה בשמיים."], ["It is a long, / long way / from us.", "זה רחוק, רחוק מאיתנו."], ["It does not glow.", "הוא לא זוהר בעצמו.", ["Does the moon glow by itself?", ["no", "yes", "only in June"], 0]], ["The sun / gives it light.", "השמש נותנת לו אור."], ["On some nights, / the moon is full.", "בכמה לילות הירח מלא."], ["On other nights, / it is thin / like a bowl.", "בלילות אחרים הוא דק כמו קערה."], ["It goes / from thin / to full / each month.", "הוא עובר מדק למלא בכל חודש."], ["The moon / goes round / the earth.", "הירח מקיף את כדור הארץ."], ["There is / no rain, / no wind / and no trees / on the moon.", "אין על הירח גשם, רוח או עצים."], ["There are / deep holes / in the moon.", "יש חורים עמוקים בירח."], ["In 1969, / two men / flew there / in a ship.", "ב-1969 שני גברים טסו לשם בחללית."], ["The moon / pulls / the sea, / so we get / the tide.", "הירח מושך את הים, ולכן יש גאות ושפל."], ["Look up / and see the moon / tonight!", "הביטו למעלה וראו את הירח הלילה!"]], "q": [["רעיון", "What does the text explain?", ["Why the moon shines", "How to build a ship", "Why it rains"], 0], ["פרט", "What gives the moon light?", ["The sun", "The sea", "The trees"], 0], ["הבנת מילה", "'thin' means...", ["not wide or thick", "very big", "hot"], 0]]});
  SET("w4d", {"t": "Cool Treats at the Zoo", "he": "פינוקים קרירים בגן החיות", "gl": {"treat": "פינוק", "zoo": "גן חיות", "seal": "כלב ים", "moose": "אייל גדול"}, "s": [["Cool treats / at the zoo!", "פינוקים קרירים בגן החיות!"], ["Meet a crow, / a toad, / and a seal.", "בואו לפגוש עורב, קרפדה וכלב ים."], ["See a moose / and a goose.", "תראו אייל גדול ואווז."], ["See three sheep / and a goat.", "תראו שלוש כבשים ועז."], ["Eat cheese on toast / or sweet cream.", "אכלו גבינה על טוסט או קרם מתוק.", ["What can you eat?", ["cheese on toast", "fried fish", "rice"], 0]], ["Taste a peach / or a plum.", "טעמו אפרסק או שזיף."], ["Each treat / is free for kids.", "כל פינוק חינם לילדים.", ["Is it free for kids?", ["yes", "no", "only on Sunday"], 0]], ["Sit on a stool / by the pool.", "שבו על שרפרף ליד הבריכה."], ["Come at noon / and bring a pal!", "בואו בצהריים והביאו חבר!"], ["Hear a seal / clap, / and a crow / croak!", "שמעו כלב ים מוחא כפיים ועורב קורא!"], ["Feed / the goats, / but keep / the food / in your hand.", "האכילו את העזים, אבל שמרו את האוכל ביד."], ["Each kid / gets a free gift / on the way out.", "כל ילד מקבל מתנה חינם ביציאה."], ["Bring / a hat / and a snack / for the day.", "הביאו כובע וחטיף ליום."], ["It is true: / the zoo is neat!", "זה נכון: גן החיות מגניב!"]], "q": [["רעיון", "What is the ad about?", ["Treats at the zoo", "A school trip", "A new book"], 0], ["פרט", "When should you come?", ["At noon", "At night", "At six"], 0], ["פרט", "Who gets it free?", ["Kids", "Dads", "Seals"], 0]]});
  SET("w4e", {"t": "A Plan", "he": "תוכנית", "gl": {"toes": "אצבעות רגליים", "plan": "תוכנית", "dice": "קוביות"}, "s": [["Faye: / Troy, / what is the plan?", "פיי: טרוי, מה התוכנית?"], ["Troy: / We can play / in the snow.", "טרוי: אנחנו יכולים לשחק בשלג."], ["Faye: / I like the snow, / but my toes / feel like ice!", "פיי: אני אוהבת את השלג, אבל האצבעות שלי קפואות!", ["Why does Faye not like to play?", ["her toes are cold", "she is sick", "she is late"], 0]], ["Troy: / Then we can read / in the room.", "טרוי: אז אפשר לקרוא בחדר."], ["Faye: / Good plan! / I have a new book.", "פיי: תוכנית טובה! יש לי ספר חדש."], ["Troy: / I have a snack: / toast and cheese.", "טרוי: יש לי חטיף: טוסט וגבינה."], ["Faye: / I will make / tea.", "פיי: אני אכין תה."], ["Troy: / Do you have / a good game?", "טרוי: יש לך משחק טוב?"], ["Faye: / Yes! / I have / a game / with dice.", "פיי: כן! יש לי משחק עם קוביות."], ["Troy: / Great! / We can play / and eat.", "טרוי: מעולה! אפשר לשחק ולאכול."], ["Troy: / If it is sunny, / we can play / in the snow / again.", "טרוי: אם יהיה שמשי, נוכל לשחק שוב בשלג."], ["Faye: / Deal! / But first, / toast!", "פיי: סגור! אבל קודם, טוסט!"], ["Faye: / Here is / your tea.", "פיי: הנה התה שלך."], ["Troy: / You are / a good pal.", "טרוי: את חברה טובה."]], "q": [["רעיון", "What is the talk about?", ["A plan for a snow day", "A trip to the zoo", "A lost book"], 0], ["פרט", "What does Faye have?", ["A new book", "A red kite", "A boat"], 0], ["פרט", "What snack does Troy have?", ["Toast and cheese", "Peach and cream", "Rice"], 0]]});
  SET("b4a", {"t": "The Goose and the Goat", "he": "האווז והעז", "gl": {"creek": "נחל", "deed": "מעשה", "gift": "מתנה", "bleat": "לפעות"}, "s": [["A goose / and a goat / live by a creek.", "אווז ועז גרים ליד נחל."], ["The goat / can not swim.", "העז לא יודעת לשחות."], ["The goose / can swim, / but it can not run fast.", "האווז יודע לשחות, אבל לא לרוץ מהר."], ["It is / a red hat / with a green stripe.", "זה כובע אדום עם פס ירוק."], ["One day, / a big wind / blows the goat's hat / in the creek.", "יום אחד רוח חזקה מעיפה את כובע העז אל הנחל.", ["What falls in the creek?", ["the hat", "the goat", "the goose"], 0]], ["The goat / feels sad.", "העז עצובה."], ["It is / his best hat.", "זה הכובע הכי טוב שלו."], ["He bleats / and bleats.", "הוא פועה ופועה."], ["The goose / hears the goat / and swims / to the hat.", "האווז שומע את העז ושוחה אל הכובע."], ["The goose / gives it back.", "האווז מחזיר אותו."], ["The goat / is glad / and says: / Thank you!", "העז שמחה ואומרת: תודה!"], ["The goat / feeds the goose / some sweet peas.", "העז מאכילה את האווז אפונה מתוקה."], ["Now / they are pals, / and each day / they meet / by the creek.", "עכשיו הם חברים, ובכל יום הם נפגשים ליד הנחל."], ["A kind deed / is a true gift.", "מעשה טוב הוא מתנה אמיתית."]], "q": [["מוסר השכל", "What is the lesson of the fable?", ["Kind deeds are a gift", "Never swim in a creek", "Hats are free"], 0], ["פרט", "Who can swim?", ["The goose", "The goat", "Both can not"], 0], ["הבנת מילה", "'deed' means...", ["something you do", "a hat that you wear in the sun", "a small creek near the house"], 0]]});
  SET("b4b", {"t": "How a Plant Grows", "he": "איך צמח גדל", "gl": {"shoot": "נבט", "mud": "בוץ", "bloom": "פריחה", "roots": "שורשים"}, "s": [["A seed / needs three things:", "זרע צריך שלושה דברים:"], ["mud, / rain, / and light.", "בוץ, גשם ואור."], ["First, / the seed sits / in the mud.", "קודם הזרע יושב בבוץ."], ["Then / it drinks the rain.", "אחר כך הוא שותה את הגשם.", ["What does the seed drink?", ["rain", "tea", "milk"], 0]], ["The seed / gets soft / and starts to grow.", "הזרע נעשה רך ומתחיל לגדול."], ["A green shoot / grows up.", "נבט ירוק גדל למעלה."], ["The roots / go down / in the mud / to reach / the food.", "השורשים יורדים בבוץ כדי להגיע לאוכל."], ["Next, / it reaches / for the light.", "אחר כך הוא מושיט יד אל האור."], ["The light / from the sun / helps / it grow.", "האור מהשמש עוזר לו לגדול."], ["Soon / a new leaf / peeks out!", "בקרוב עלה חדש מציץ החוצה!"], ["More leaves / come, / and the plant / gets big and strong.", "עוד עלים באים, והצמח גדל וחזק."], ["Then / the buds / open, / and we see / a bloom!", "אחר כך הניצנים נפתחים, ואנחנו רואים פריחה!"], ["Bees / come / for the sweet / food / in the bloom.", "דבורים באות בשביל האוכל המתוק בפריחה."], ["At last, / new seeds / drop / in the mud.", "לבסוף זרעים חדשים נופלים בבוץ."]], "q": [["רעיון", "How does a plant grow?", ["It needs mud, rain and light", "It needs only sand and a lot of wind", "It needs a boat and a big river"], 0], ["פרט", "What happens first?", ["The seed sits in the mud", "A bloom opens", "A new leaf grows"], 0], ["הבנת מילה", "'shoot' means...", ["a new green stem", "a big rock", "a kind of rain"], 0]]});
  SET("b4c", {"t": "A Letter to Joan", "he": "מכתב לג׳ואן", "gl": {"creek": "נחל", "roof": "גג", "visit": "לבקר"}, "s": [["Dear Joan,", "ג׳ואן היקרה,"], ["I live in a new home / by a green creek.", "אני גר בבית חדש ליד נחל ירוק."], ["My room / has a blue roof / and a big tree.", "בחדר שלי יש גג כחול ועץ גדול.", ["What color is the roof?", ["blue", "green", "red"], 0]], ["There is a nook / in the tree / where I read.", "יש פינה קטנה בעץ שבה אני קורא."], ["A duck / and a goose / swim by each day.", "ברווז ואווז שוחים ליד הבית כל יום."], ["At night, / I see the moon / and bright lights.", "בלילה אני רואה את הירח ואורות בהירים."], ["I read each night / and then I sleep.", "אני קורא כל לילה ואז ישן."], ["School / is close, / just three streets / away.", "בית הספר קרוב, רק שלושה רחובות מכאן."], ["My team / at school / is a lot / of fun.", "הקבוצה שלי בבית הספר היא הרבה כיף."], ["We eat lunch / on the grass / and play / a game of tag.", "אנחנו אוכלים צהריים על הדשא ומשחקים תופסת."], ["Come see me / soon!", "בואי לראות אותי בקרוב!"], ["We can swim / in the creek / and eat peaches.", "נוכל לשחות בנחל ולאכול אפרסקים."], ["Love, / Moe", "באהבה, מו"]], "q": [["רעיון", "Why does Moe write?", ["To tell Joan about his new home", "To say sorry to Joan for a mistake", "To ask Joan for some money"], 0], ["פרט", "Where is the home?", ["By a green creek", "By the sea, near a small beach", "On a hill, far from the water"], 0], ["פרט", "What does Moe see at night?", ["The moon", "A seal", "A train"], 0]]});
  SET("w5a", {"t": "The Storm on the Farm", "he": "הסערה בחווה", "gl": {"storm": "סערה", "barn": "אסם, רפת", "cow": "פרה", "loud": "רועש", "gate": "שער", "roar": "לשאוג"}, "s": [["Carl / lives on a farm / with a herd of cows.", "קרל גר בחווה עם עדר פרות."], ["One day, / dark clouds / fill the sky.", "יום אחד, עננים כהים ממלאים את השמיים."], ["The thunder / is loud, / and the cows / are in a fright.", "הרעם רועש, והפרות מבוהלות.", ["למה הפרות פחדו?", ["בגלל הרעם", "בגלל כלב", "בגלל רעב"], 0]], ["Carl / runs out / in his boots.", "קרל רץ החוצה במגפיים."], ["He swings / the barn gate / wide / and shouts, / 'Come in, girls!'", "הוא פותח לרווחה את שער הרפת וצועק: בואו פנימה, בנות!"], ["One by one, / the cows / turn / and go in.", "אחת אחת, הפרות מסתובבות ונכנסות."], ["But one cow, / Pearl, / is not there.", "אבל פרה אחת, פרל, לא שם."], ["Carl finds her / by a large oak. / She shakes / with fear.", "קרל מוצא אותה ליד אלון גדול. היא רועדת מפחד.", ["איפה קרל מוצא את פרל?", ["ליד אלון", "ברפת", "בשדה התירס"], 0]], ["He pats her / and walks her / to the barn.", "הוא מלטף אותה ומוליך אותה לרפת."], ["That night, / the storm roars, / but all the cows / are dry / and safe.", "באותו לילה הסערה שואגת, אבל כל הפרות יבשות ובטוחות."], ["At dawn, / the sun is out, / and the barn / is dry.", "עם שחר השמש בחוץ, והאסם יבש."], ["Carl / gives Pearl / a bit of corn.", "קרל נותן לפרל קצת תירס."]], "q": [["רעיון", "על מה הסיפור?", ["ילד שדואג לפרות בסערה", "פרה שבורחת לעיר", "חווה שנשרפת"], 0], ["סדר", "מה קרל עושה אחרי שכל הפרות נכנסות?", ["מחפש את פרל", "הולך לישון", "סוגר את החווה"], 0], ["הסקה", "איזה מין אדם הוא קרל?", ["אחראי ודואג", "עצלן", "מפחד מפרות"], 0], ["מילה", "She shakes כאן פירושו...", ["היא רועדת", "היא אוכלת", "היא שרה"], 0], ["הפניה", "במשפט 'Carl finds her', מי זו her?", ["פרל", "הרועה", "הסערה"], 0]]});
  SET("w5b", {"t": "Owls at Night", "he": "ינשופים בלילה", "gl": {"hunt": "לצוד", "silent": "שקט", "hear": "לשמוע", "turn": "לסובב", "prey": "טרף"}, "s": [["Owls / are birds / that hunt / at night.", "ינשופים הם ציפורים שצדות בלילה."], ["There are / many sorts / of owls.", "יש סוגים רבים של ינשופים."], ["They have / large eyes / that see well / in the dark.", "יש להם עיניים גדולות שרואות טוב בחושך."], ["An owl / has sharp claws / to grab / its prey.", "לינשוף יש טפרים חדים כדי לתפוס את הטרף."], ["An owl / can not / turn its eyes, / so it turns / its face / far round.", "ינשוף לא יכול להזיז את העיניים, אז הוא מסובב את הפנים הרבה מסביב.", ["מה הינשוף מסובב במקום העיניים?", ["את הפנים", "את הכנפיים", "את הזנב"], 0]], ["Owls / can hear / a mouse / under the snow.", "ינשופים יכולים לשמוע עכבר מתחת לשלג."], ["Their soft down / lets them fly / with no sound.", "הנוצות הרכות שלהם מאפשרות להם לעוף בלי קול."], ["This / is why / their prey / does not hear them / come.", "זו הסיבה שהטרף שלהם לא שומע אותם מגיעים."], ["At dawn, / owls / rest / in trees / or in old barns.", "עם שחר, ינשופים נחים בעצים או באסמים ישנים."], ["A mother owl / lays her eggs / in a nest / in a tree.", "אמא ינשוף מטילה ביצים בקן שעל עץ."], ["The chicks / chirp / and wait / for food.", "האפרוחים מצייצים וממתינים לאוכל."]], "q": [["רעיון", "מה הטקסט מסביר?", ["למה ינשופים טובים בציד בלילה", "איך ינשופים בונים קן", "מה ינשופים אוכלים בבוקר"], 0], ["פרט", "למה הטרף לא שומע את הינשוף?", ["בגלל הנוצות הרכות", "כי הינשוף קטן", "כי יש רוח"], 0], ["הפניה", "במשפט 'This is why their prey does not hear them', למה מתייחסת המילה This?", ["לכך שהם עפים בלי קול", "לעיניים הגדולות", "לשלג"], 0], ["מילה", "prey הוא...", ["טרף, החיה שהם צדים", "ענף עבה של עץ ביער", "לילה חשוך וארוך בחורף"], 0]]});
  SET("w5c", {"t": "A Letter to the Mayor", "he": "מכתב לראש העיר", "gl": {"mayor": "ראש העיר", "park": "פארק", "dirt": "לכלוך", "fix": "לתקן", "swings": "נדנדות", "crew": "צוות"}, "s": [["Dear Mayor Short,", "ראש העיר שורט היקר,"], ["My name is / Nora, / and I live / on Birch Street.", "שמי נורה, ואני גרה ברחוב ביר׳ץ׳."], ["This note / is on the park / near my house.", "המכתב הזה הוא על הפארק שליד הבית שלי."], ["Two swings / have torn seats, / and there is dirt / and trash / on the turf.", "לשתי נדנדות יש מושבים קרועים, ויש לכלוך וזבל על הדשא.", ["מה הבעיה בפארק?", ["נדנדות קרועות וזבל", "אין עצים", "הוא סגור"], 0]], ["The slide / is rusty, / and the bars / are sharp.", "המגלשה חלודה, והמוטות חדים."], ["Kids / can get hurt.", "ילדים יכולים להיפצע."], ["Last week, / a girl / fell off / a swing / and hurt her arm.", "בשבוע שעבר ילדה נפלה מנדנדה ופצעה את היד."], ["Can you / please / send a crew / to fix the swings?", "תוכל בבקשה לשלוח צוות לתקן את הנדנדות?"], ["My friends / and I / will help / pick up the trash / on Sunday.", "אני והחברים שלי נעזור לאסוף את הזבל ביום ראשון.", ["מה נורה והחברים יעשו?", ["יאספו זבל", "יתקנו נדנדות", "יבנו פארק חדש"], 0]], ["We can bring / bags / and gloves / for the trash.", "נביא שקיות וכפפות בשביל האשפה."], ["Thank you / for your time.", "תודה על זמנך."], ["A clean park / is good / for the town.", "פארק נקי טוב לכל העיר."], ["Yours, / Nora Burns", "בברכה, נורה ברנס"]], "q": [["רעיון", "מה נורה מבקשת?", ["לתקן את הנדנדות בפארק", "לבנות בית ספר", "לסגור את הפארק"], 0], ["הסקה", "למה נורה מציעה לעזור?", ["כדי להראות שגם היא אחראית", "כי היא רוצה לקבל כסף על העזרה", "כי ראש העיר ביקש ממנה לעזור"], 0], ["פרט", "באיזה רחוב גרה נורה?", ["ביר׳ץ׳", "אלם", "ליים"], 0], ["רעיון", "למי מיועד המכתב?", ["לראש העיר", "לחברה הכי טובה של נורה", "לרופא של העיירה"], 0]]});
  SET("w5d", {"t": "Choosing a Toy", "he": "בוחרים צעצוע", "gl": {"choose": "לבחור", "coins": "מטבעות", "save": "לחסוך", "horn": "צופר", "toot": "טוט (קול של צופר)", "jar": "צנצנת"}, "s": [["Roy: / I have / ten coins. / I wish for / a toy.", "רוי: יש לי עשרה מטבעות. אני רוצה צעצוע."], ["Paul: / Ten coins / is a lot.", "פול: עשרה מטבעות זה הרבה."], ["Paul: / What toy / do you have / in mind?", "פול: איזה צעצוע אתה חושב עליו?"], ["Roy: / That car / with the horn! / Toot, toot!", "רוי: המכונית ההיא עם הצופר! טוט, טוט!"], ["Paul: / I see it! / It is on the shelf / by the door.", "פול: אני רואה אותו! הוא על המדף ליד הדלת."], ["Paul: / It costs / twelve coins.", "פול: היא עולה שנים עשר מטבעות.", ["כמה עולה המכונית?", ["שתים עשרה מטבעות", "עשרה מטבעות", "חמישה מטבעות"], 0]], ["Roy: / Oh. / I do not have / that much.", "רוי: אוי. אין לי כל כך הרבה."], ["Paul: / You can choose / a toy / for ten, / or save / and come back / next week.", "פול: אתה יכול לבחור צעצוע בעשרה, או לחסוך ולחזור בשבוע הבא."], ["Paul: / I can help you / count / your coins / each day.", "פול: אני יכול לעזור לך לספור את המטבעות כל יום."], ["Roy: / I will save. / That car / is the best!", "רוי: אני אחסוך. המכונית הזאת הכי טובה!"], ["Paul: / A smart plan, / Roy!", "פול: תוכנית חכמה, רוי!"], ["Roy: / I will put / my coins / in a jar.", "רוי: אשים את המטבעות בצנצנת."]], "q": [["פרט", "כמה מטבעות חסרים לרוי?", ["שניים", "עשרה", "אחד"], 0], ["הסקה", "מה רוי החליט?", ["לחסוך ולחכות", "לקנות צעצוע אחר", "לבקש מפול הנחה"], 0], ["רעיון", "מה אפשר ללמוד מהשיחה?", ["שלפעמים כדאי לחכות למשהו שרוצים", "שמכוניות יקרות הן תמיד הכי טובות", "שאסור לקנות צעצועים בכלל"], 0]]});
  SET("w5e", {"t": "The Brown Cow", "he": "הפרה החומה", "gl": {"bow": "קידה", "yawn": "פיהוק", "dawn": "שחר", "lawn": "מדשאה", "frown": "להזעיף פנים", "mound": "גבעה קטנה", "clown": "ליצן", "gown": "שמלה"}, "s": [["How now, / brown cow?", "מה שלומך, פרה חומה?"], ["Why / do you frown?", "למה את מזעיפה פנים?"], ["The sun / is up / at dawn,", "השמש עולה עם שחר,"], ["and you / just yawn / on the lawn.", "ואת רק מפהקת על הדשא.", ["מה הפרה עושה?", ["מפהקת על הדשא", "רוקדת", "אוכלת"], 0]], ["Come on, / brown cow, / take a bow!", "יאללה, פרה חומה, קדי קידה!"], ["The birds / all shout: / Wow, / wow, / wow!", "כל הציפורים צועקות: וואו, וואו, וואו!"], ["The mouse / in a gown / ran down / to the town.", "העכברה בשמלה רצה למטה אל העיר."], ["She saw / a clown / in a crown, / and she did / not frown!", "היא ראתה ליצן בכתר, והיא לא הזעיפה פנים!"], ["The cow / and the mouse / sat on a mound,", "הפרה והעכברה ישבו על גבעה קטנה,"], ["and heard / a happy sound.", "ושמעו צליל שמח."], ["Moo, / squeak, / hooray, / hooray!", "מו, צי-צי, הידד, הידד!"], ["What a / loud, loud day!", "איזה יום רועש, רועש!"], ["The sun / goes down / on the farm, / and the cows / go home / to the barn.", "השמש שוקעת על החווה, והפרות הולכות הביתה לאסם."], ["Good night, / brown cow, / good night!", "לילה טוב, פרה חומה, לילה טוב!"]], "q": [["פרט", "מתי השמש עולה?", ["עם שחר", "בלילה", "בצהריים"], 0], ["מילה", "yawn פירושו...", ["לפהק", "לבכות", "לקפוץ"], 0], ["פרט", "מי הלכה לעיר?", ["העכברה", "הפרה", "הליצן"], 0]]});
  SET("b5a", {"t": "The Lion and the Mouse's Thorn", "he": "האריה והקוץ", "gl": {"thorn": "קוץ", "paw": "כף רגל", "roar": "שאגה", "beast": "חיה", "purr": "גרגור"}, "s": [["A lion / sat / by a large oak / and let out / a roar of pain.", "אריה ישב ליד אלון גדול והשמיע שאגת כאב."], ["A thorn / was stuck / in his paw.", "קוץ היה תקוע בכף הרגל שלו."], ["It hurt / so much / that he / could not / walk.", "זה כאב כל כך שהוא לא יכול היה ללכת."], ["All the beasts / ran off / in fear.", "כל החיות ברחו בפחד."], ["The fox / hid / in a fern, / and the hare / ran to a mound.", "השועל התחבא בשרך, והארנב רץ אל גבעה קטנה."], ["Only a small brown bird / came near.", "רק ציפור חומה קטנה התקרבה."], ["Hold still, / she said, / and she took / the thorn out / with her beak.", "אל תזוז, היא אמרה, והוציאה את הקוץ במקור.", ["מי עזר לאריה?", ["ציפור חומה קטנה", "עכבר", "פיל"], 0]], ["The lion / let out / a soft purr / and bent low.", "האריה השמיע גרגור רך והתכופף נמוך."], ["The pain / was gone, / and he / felt good / as new.", "הכאב נעלם, והוא הרגיש טוב כמו חדש."], ["From that day, / no beast / will harm / the brown bird / in the wood.", "מאותו יום, אף חיה לא תפגע בציפור החומה ביער."], ["The lion / and the bird / are pals / to this day.", "האריה והציפור חברים עד היום."]], "q": [["רעיון", "מה המסר?", ["אומץ וחסד מקבלים תמורה", "אריות מסוכנים תמיד", "ציפורים חזקות מאריות"], 0], ["הסקה", "למה אף חיה לא פגעה בציפור?", ["האריה הגן עליה", "היא עפה גבוה", "היא התחבאה"], 0]]});
  SET("b5b", {"t": "How Thunder Works", "he": "איך נוצר רעם", "gl": {"bolt": "ברק", "thunder": "רעם", "spark": "ניצוץ", "count": "לספור", "mile": "מייל"}, "s": [["In a storm, / clouds / fill with / tiny bits of ice.", "בזמן סערה, העננים מתמלאים בחלקיקי קרח קטנטנים."], ["The bits / bump / and rub, / and this makes / a charge.", "החלקיקים מתנגשים ומתחככים, וזה יוצר מטען חשמלי."], ["Then / a huge spark / jumps / from cloud to ground: / a bolt!", "ואז ניצוץ ענק קופץ מהענן אל הקרקע: ברק!"], ["The bolt / is so hot / that the air / near it / bursts out.", "הברק חם כל כך שהאוויר לידו מתפוצץ החוצה."], ["That burst / is the loud sound / we call thunder.", "הפיצוץ הזה הוא הקול החזק שאנחנו קוראים לו רעם.", ["מהו רעם?", ["הקול של האוויר שמתפוצץ סביב הברק", "קול של עננים שמתנגשים", "קול של גשם"], 0]], ["A bolt / can be / hotter / than the sun!", "ברק יכול להיות חם יותר מהשמש!"], ["We see / the bolt / first, / for light / is quick, / and sound / is slow.", "אנחנו רואים קודם את הברק, כי האור מהיר והקול איטי."], ["Count / from the bolt / to the boom / to see / how far / the storm is.", "ספרו מהברק עד הרעם כדי לדעת כמה רחוקה הסערה."], ["Each / five seconds / is / about / a mile.", "כל חמש שניות הן בערך מייל."], ["So / if you hear / thunder / and see / a bolt, / go in / and be safe.", "אז אם שומעים רעם ורואים ברק, נכנסים פנימה ונשארים בטוחים."]], "q": [["סדר", "מה קורה קודם?", ["חלקיקי קרח מתחככים", "שומעים רעם חזק", "רואים ברק גדול בשמיים"], 0], ["פרט", "למה רואים ברק לפני ששומעים רעם?", ["אור מהיר יותר מקול", "הברק קרוב יותר", "הרעם חלש"], 0], ["הסקה", "אם עברו שניות רבות בין הברק לרעם, הסערה...", ["רחוקה", "קרובה מאוד", "הסתיימה"], 0]]});
  SET("b5c", {"t": "Join the Bird Count!", "he": "הצטרפו לספירת הציפורים!", "gl": {"count": "ספירה", "glasses": "משקפת", "park": "פארק", "free": "בחינם", "pro": "מקצוען"}, "s": [["JOIN / THE BIRD COUNT!", "הצטרפו לספירת הציפורים!"], ["Every year, / we count / the birds / in North Park.", "בכל שנה אנחנו סופרים את הציפורים בפארק הצפוני."], ["When: / Sunday, / March 3rd, / 7 to 10 a.m.", "מתי: יום ראשון, 3 במרץ, משבע עד עשר בבוקר.", ["באיזה חלק של היום?", ["בבוקר", "בערב", "בלילה"], 0]], ["Where: / the north gate / of the park. / Meet / by the big oak.", "איפה: בשער הצפוני של הפארק. נפגשים ליד האלון הגדול."], ["You do not need / to be a pro.", "לא צריך להיות מקצוען."], ["Come / for one hour / or for all / three.", "בואו לשעה אחת או לכל שלוש השעות."], ["We will teach you / how to spot / and count / the birds.", "נלמד אתכם איך לזהות ולספור ציפורים."], ["Bring / a thick coat / and a pen. / Bird glasses / are good / if you have them.", "הביאו מעיל עבה ועט. משקפת לציפורים טובה, אם יש לכם."], ["Kids / of all / ages / are welcome!", "ילדים בכל הגילים מוזמנים!"], ["We will have / hot tea / and a snack / for all.", "יהיו תה חם וחטיף לכולם."], ["It is free, / and it helps / to keep / birds safe!", "זה בחינם, וזה עוזר לשמור על הציפורים!"], ["Last year, / we found / sixty sorts / of birds!", "בשנה שעברה מצאנו שישים סוגים של ציפורים!"]], "q": [["רעיון", "מה מטרת המודעה?", ["להזמין אנשים לספור ציפורים", "למכור משקפות לציפורים בפארק", "להודיע שהפארק נסגר"], 0], ["פרט", "מה לא חובה להביא?", ["משקפת", "מעיל", "מחברת"], 0], ["הסקה", "למה כתוב שלא צריך להיות מומחה?", ["כדי שגם מתחילים ירגישו שמוזמנים", "כי אין ציפורים בפארק בימים האלה", "כי הספירה קשה מאוד למתחילים"], 0], ["פרט", "איפה נפגשים?", ["ליד האלון בשער הצפוני", "ליד הים בסוף היום", "בבית הספר של השכונה"], 0]]});
  SET("w6a", {"t": "The Busiest Day", "he": "היום הכי עמוס", "gl": {"busiest": "הכי עמוס", "missed": "פספס", "cooked": "בישל", "helpful": "עוזר", "unlocked": "פתח את המנעול", "giggled": "צחקקנו"}, "s": [["Dear Diary,", "יומן יקר,"], ["This / was the busiest day / of the year.", "זה היה היום הכי עמוס בשנה."], ["I woke up late / and missed the bus, / so I walked / to school.", "קמתי מאוחר ופספסתי את האוטובוס, אז הלכתי ברגל לבית הספר.", ["איך הכותבת הגיעה לבית הספר?", ["ברגל", "באוטובוס", "באופניים"], 0]], ["In class, / we painted / a huge map / of our land.", "בכיתה ציירנו מפה ענקית של הארץ שלנו."], ["Kim / sat next / to me, / and we talked / and giggled.", "קים ישבה לידי, ודיברנו וצחקנו."], ["After school, / I helped Dad / at the bakery.", "אחרי בית הספר עזרתי לאבא במאפייה."], ["We baked / sixty buns / and packed them / in boxes.", "אפינו שישים לחמניות וארזנו אותן בקופסאות."], ["Dad / was cooking, / and I / was packing / and carrying / boxes.", "אבא בישל ואני ארזתי ונשאתי קופסאות."], ["When I got home, / I was locked out!", "כשהגעתי הביתה, ננעלתי בחוץ!"], ["The lady next door / was helpful / and unlocked the door / with her spare key.", "השכנה מהבית ליד עזרה ופתחה את הדלת עם המפתח הרזרבי שלה.", ["מי פתח את הדלת?", ["השכנה", "אבא", "שוטר"], 0]], ["I thanked her, / and she said, / No problem! / I am happy / to help.", "הודיתי לה, והיא אמרה: אין בעיה! אני שמחה לעזור."], ["Now / I am resting / in bed. / What a day!", "עכשיו אני נחה במיטה. איזה יום!"]], "q": [["סדר", "מה קרה אחרי בית הספר?", ["היא עזרה לאבא במאפייה", "היא ציירה מפה", "היא פספסה את האוטובוס"], 0], ["פרט", "כמה לחמניות אפו?", ["שישים", "שישה", "שש עשרה"], 0], ["מילה", "לפי המילה unlocked, מה התחילית un עושה?", ["הופכת את המשמעות: נעל ← פתח", "מוסיפה משמעות של זמן עבר", "מגדילה את המשמעות של המילה"], 0], ["רעיון", "מה הרעיון המרכזי?", ["יום מלא בדברים, עם בעיות ופתרונות", "טיול משפחתי לים ביום חם", "מסיבת יום הולדת עם הרבה אורחים"], 0]]});
  SET("w6b", {"t": "How to Plant a Seed", "he": "איך שותלים זרע", "gl": {"seed": "זרע", "soil": "אדמה", "pot": "עציץ", "gently": "בעדינות", "sunny": "שמשי"}, "s": [["Planting a seed / is simple / and fun.", "לשתול זרע זה פשוט וכיף."], ["You will need: / a small pot, / soil, / and a seed.", "תצטרכו: עציץ קטן, אדמה וזרע."], ["First, / fill a small pot / with soil.", "קודם, ממלאים עציץ קטן באדמה."], ["Next, / make a hole / with your finger.", "אחר כך, עושים חור עם האצבע."], ["Drop / the seed / in the hole / and cover it / gently.", "מפילים את הזרע לחור ומכסים אותו בעדינות.", ["איך מכסים את הזרע?", ["בעדינות", "בכוח", "במים"], 0]], ["Press / the soil / down / softly.", "לחצו את האדמה בעדינות."], ["Then, / wet the soil / till it is damp, / not soaking.", "אחר כך, מרטיבים את האדמה עד שהיא לחה, לא ספוגה."], ["Water / it slowly, / a little / each day.", "השקו אותו לאט, מעט בכל יום."], ["Put the pot / in a sunny spot.", "שמים את העציץ במקום שמשי."], ["Wait / and wait. / In a week / or so, / you will see / a tiny green shoot.", "צריך לחכות ולחכות. אחרי שבוע בערך תראו נבט ירוק קטנטן.", ["מתי רואים נבט?", ["אחרי שבוע בערך", "מחר", "אחרי שנה"], 0]], ["When it grows, / you can / replant it / in a bigger pot / or in the yard.", "כשהוא גדל, אפשר לשתול אותו מחדש בעציץ גדול יותר או בחצר."], ["Do not / give up: / good things / take time.", "אל תוותרו: דברים טובים לוקחים זמן."]], "q": [["סדר", "מה עושים מיד אחרי שממלאים את העציץ באדמה?", ["עושים חור עם האצבע", "משקים מיד הרבה מים", "שמים את העציץ בשמש חזקה"], 0], ["מילה", "מה ההבדל בין damp לבין soaking?", ["damp לח מעט, soaking ספוג מאוד", "אין הבדל בין שתי המילים, שתיהן אומרות יבש", "damp יבש לגמרי, soaking לח מעט"], 0], ["רעיון", "מה מילות הסדר בטקסט?", ["First, Next, Then", "Yes, No, Maybe", "Big, Small, Long"], 0]]});
  SET("w6c", {"t": "The Slowest Turtle", "he": "הצב הכי איטי", "gl": {"slowest": "הכי איטי", "faster": "מהר יותר", "carefully": "בזהירות", "puddle": "שלולית", "finished": "סיים"}, "s": [["Tim / was the slowest turtle / in the pond.", "טים היה הצב הכי איטי בבריכה."], ["He was small, / and his legs / were short.", "הוא היה קטן, והרגליים שלו קצרות."], ["The other turtles / mocked him / and said, / 'You will never win / a race!'", "הצבים האחרים לעגו לו ואמרו: לעולם לא תנצח במרוץ!"], ["Tim / felt hurt, / but he kept / smiling.", "טים נפגע, אבל המשיך לחייך."], ["One day, / there was a race / to the big rock.", "יום אחד היה מרוץ אל הסלע הגדול."], ["The faster turtles / rushed off, / jumping / and splashing.", "הצבים המהירים יותר מיהרו קדימה, קופצים ומתיזים."], ["Tim / waited / and watched / them / from the back.", "טים חיכה והסתכל עליהם מאחור."], ["They slipped / in a muddy puddle / and got stuck.", "הם החליקו בשלולית בוצית ונתקעו.", ["מה קרה לצבים המהירים?", ["נתקעו בשלולית", "ניצחו", "הלכו לישון"], 0]], ["Tim / walked slowly / and carefully / past the puddle.", "טים הלך לאט ובזהירות ליד השלולית."], ["He was / the happiest / turtle / in the pond!", "הוא היה הצב הכי שמח בבריכה!"], ["He finished / first!", "הוא סיים ראשון!"], ["Tim / smiled / and helped / the others / get out.", "טים חייך ועזר לאחרים לצאת."], ["After that, / no one / mocked Tim / at all.", "אחרי זה, אף אחד כבר לא לעג לטים."], ["Now / the turtles / are friends / and play / together.", "עכשיו הצבים חברים ומשחקים יחד."]], "q": [["רעיון", "מה המסר של הסיפור?", ["לאט ובזהירות אפשר להצליח", "מי שרץ הכי מהר תמיד מנצח", "אסור להתחרות עם אחרים בכלל"], 0], ["הסקה", "למה הצבים האחרים נתקעו?", ["כי מיהרו ולא שמו לב", "כי היו עייפים", "כי טים דחף אותם"], 0], ["מילה", "slowest הוא...", ["הכי איטי", "איטי יותר", "מהיר"], 0], ["סדר", "מה קרה בסוף?", ["אף אחד לא לעג לטים יותר", "טים הפסיד", "המרוץ בוטל"], 0]]});
  SET("w6d", {"t": "A Kind Class", "he": "כיתה עם לב טוב", "gl": {"collected": "אספו", "donated": "תרמו", "shelter": "מקלט", "sheets": "סדינים", "thankful": "אסיר תודה", "quilts": "שמיכות טלאים", "snug": "נעים וחמים"}, "s": [["Last month, / the kids / in Class 5B / started / to help / the dogs and cats / in town.", "בחודש שעבר הילדים בכיתה ה׳2 התחילו לעזור לכלבים ולחתולים בעיר."], ["They collected / old sheets / and quilts / for the pet shelter / in their town.", "הם אספו סדינים ושמיכות ישנים בשביל מקלט החיות בעיר שלהם."], ["Each kid / asked / moms, / dads / and pals / to help.", "כל ילד ביקש מאמהות, מאבות ומחברים לעזור."], ["In three weeks, / they filled / forty boxes!", "בשלושה שבועות הם מילאו ארבעים קופסאות!", ["כמה קופסאות מילאו?", ["ארבעים", "ארבע", "ארבע מאות"], 0]], ["A van / came / to pick up / the boxes.", "טנדר בא לאסוף את הקופסאות."], ["The teacher, / Ms. Lee, / was proud / of her class.", "המורה, גברת לי, הייתה גאה בכיתה שלה."], ["On Friday, / they donated / the boxes.", "ביום שישי הם תרמו את הקופסאות."], ["The dogs / and cats / at the shelter / now sleep / on soft, snug beds.", "הכלבים והחתולים במקלט ישנים עכשיו על מיטות רכות ונעימות."], ["The kids / smiled / and clapped.", "הילדים חייכו ומחאו כפיים."], ["'We are so thankful,' / said Ms. Parker, / who runs the shelter.", "אנחנו כל כך אסירי תודה, אמרה גברת פרקר, שמנהלת את המקלט."], ["The class / is now thinking / of the next way / to help.", "הכיתה כבר חושבת על הדרך הבאה לעזור."]], "q": [["רעיון", "על מה הכתבה?", ["כיתה שאספה שמיכות לחיות", "כיתה שיצאה לטיול", "מקלט שנסגר"], 0], ["פרט", "מי היא גברת פרקר?", ["מנהלת המקלט", "המורה של הכיתה", "הרופאה של המקלט"], 0], ["הפניה", "במשפט 'who runs the shelter', על מי מדובר?", ["גברת פרקר", "התלמידים", "הכלבים"], 0], ["הסקה", "מה אפשר להבין מהמשפט האחרון?", ["שהפרויקט הצליח והם רוצים להמשיך", "שהם התעייפו ורוצים להפסיק את הפרויקט", "שהמקלט ביקש מהם להפסיק לבוא"], 0]]});
  SET("w6e", {"t": "Beth Is Sick", "he": "בת׳ חולה", "gl": {"sneeze": "להתעטש", "throat": "גרון", "rest": "מנוחה", "hurts": "כואב"}, "s": [["Nurse: / Hi, Beth. / How are you feeling?", "אחות: היי, בת׳. איך את מרגישה?"], ["Beth: / Not well. / My throat hurts, / and I sneeze / a lot.", "בת׳: לא טוב. הגרון כואב לי, ואני מתעטשת הרבה."], ["Nurse: / Do you / have / a cough?", "האחות: יש לך שיעול?"], ["Beth: / A little. / It is / worse / at night.", "בת׳: קצת. זה יותר גרוע בלילה."], ["Nurse: / Did you feel / hot?", "אחות: הרגשת חום?"], ["Beth: / Yes, / last night / it was / high.", "בת׳: כן, אתמול בלילה החום היה גבוה.", ["מתי היה לבת׳ חום?", ["אתמול בלילה", "הבוקר", "לפני שבוע"], 0]], ["Nurse: / Let me / check / your throat. / Open wide!", "האחות: תני לי לבדוק את הגרון. תפתחי רחב!"], ["Nurse: / It is red, / but not / bad.", "האחות: הוא אדום, אבל לא נורא."], ["Nurse: / I think / it is a cold. / Drink / lots of hot tea / and rest / for three days.", "אחות: אני חושבת שזו הצטננות. תשתי הרבה תה חם ותנוחי שלושה ימים."], ["Nurse: / Wash your hands / often, / so you do not / pass it / to others.", "האחות: שטפי ידיים לעתים קרובות, כדי לא להדביק אחרים."], ["Beth: / Can I go / to my dance class?", "בת׳: אני יכולה ללכת לחוג ריקוד?"], ["Nurse: / Not this week. / When you feel well, / you can dance / once more.", "אחות: לא השבוע. כשתרגישי טוב, תוכלי לרקוד שוב."], ["Beth: / OK. / I will / rest / and get better / soon.", "בת׳: בסדר. אנוח ואבריא בקרוב."]], "q": [["פרט", "מה האחות ממליצה?", ["לשתות תה חם ולנוח", "לרקוד", "ללכת לבית הספר"], 0], ["הסקה", "איך בת׳ מרגישה כשהיא שומעת שאין חוג השבוע?", ["כנראה מאוכזבת", "שמחה מאוד", "כועסת על האחות"], 0], ["פרט", "כמה ימים לנוח?", ["שלושה", "שבעה", "יום אחד"], 0]]});
  SET("b6a", {"t": "The Boastful Jay", "he": "העורבני הרברבן", "gl": {"jay": "עורבני (ציפור כחולה)", "boastful": "רברבן", "tail": "זנב", "useful": "שימושי", "humble": "צנוע", "strutted": "התהלך בגאווה"}, "s": [["A blue jay / walked up and down / the yard, / showing off / his bright tail.", "עורבני כחול הלך הלוך ושוב בחצר והשוויץ בזנב הצבעוני שלו."], ["Look at me! / I am the finest / of all the birds!", "תסתכלו עליי! אני הציפור הכי יפה מכל הציפורים!"], ["A plain gray crane / was standing / nearby.", "עגור אפור ופשוט עמד בקרבת מקום."], ["He puffed / up his chest / and strutted.", "הוא ניפח את החזה והתהלך בהתלהבות."], ["Your tail / is lovely, / said the crane, / but can you fly / up past the clouds?", "הזנב שלך יפה, אמר העגור, אבל אתה יכול לעוף אל מעבר לעננים?"], ["The jay / tried / and jumped, / but he only reached / the top / of the fence.", "העורבני ניסה וקפץ, אבל הגיע רק לראש הגדר.", ["לאן הגיע העורבני?", ["לראש הגדר", "מעל העננים", "לגג"], 0]], ["He flapped / and flapped / and got / very tired.", "הוא פירפר בכנפיים ונהיה עייף מאוד."], ["The crane / opened / his wings / and flew / higher and higher.", "העגור פרש כנפיים ועף גבוה יותר ויותר."], ["The jay / looked up, / and he felt / small.", "העורבני הסתכל למעלה והרגיש קטן."], ["A fine tail / is nice, / the jay said softly, / but useful wings / count too.", "זנב יפה זה נחמד, אמר העורבני בשקט, אבל גם כנפיים שימושיות חשובות."], ["From that day, / he was kind / and humble.", "מאותו יום הוא היה אדיב וצנוע."]], "q": [["רעיון", "מה המסר?", ["אין סיבה להתרברב; לכל אחד יש כוח אחר", "יופי הוא הדבר הכי חשוב לכל ציפור", "עגורים הם ציפורים לא יפות"], 0], ["מילה", "boastful פירושו...", ["רברבן", "ביישן", "עצוב"], 0], ["הסקה", "מה העורבני הבין בסוף?", ["שגם תועלת חשובה, לא רק יופי", "שהוא יודע לעוף", "שהעגור מכוער"], 0]]});
  SET("b6b", {"t": "Why We Shiver", "he": "למה אנחנו רועדים מקור", "gl": {"shiver": "לרעוד", "muscles": "שרירים", "heat": "חום", "damp": "לח", "sweats": "מזיע", "chatter": "להקיש"}, "s": [["Our bodies / do best / when they stay / near 37 degrees.", "הגוף שלנו עובד הכי טוב כשהוא נשאר קרוב ל-37 מעלות."], ["When we are / freezing, / our muscles / start moving / very quickly / by themselves.", "כשקר לנו מאוד, השרירים מתחילים לזוז מהר מאוד מעצמם."], ["Our brain / sends a note / to the muscles: / Get moving!", "המוח שולח פתק לשרירים: תתחילו לזוז!"], ["This / is called / shivering.", "זה נקרא רעד."], ["The moving muscles / make heat / and heat us up.", "השרירים שזזים מייצרים חום ומחממים אותנו.", ["מה הרעד עושה?", ["מחמם את הגוף", "מקרר את הגוף", "מעייף"], 0]], ["That is why / you shiver / in a cold pool.", "בגלל זה אתם רועדים בבריכה קרה."], ["Your teeth / may / chatter / too.", "גם השיניים עלולות להקיש."], ["When we are / too hot, / our skin / gets damp.", "כשחם לנו מדי, העור שלנו נעשה לח."], ["Then / the body / sweats / to cool down.", "אז הגוף מזיע כדי להתקרר."], ["As the damp skin / dries, / it cools / the body.", "כשהעור הלח מתייבש, הוא מקרר את הגוף."], ["This is why / we feel cooler / in the shade / or by a fan.", "בגלל זה אנחנו מרגישים קריר יותר בצל או ליד מאוורר."], ["Both / are smart tricks / to keep / the body safe.", "שתיהן דרכים חכמות לשמור על הגוף."], ["So / shivering / is not bad. / It is helpful!", "אז רעד זה לא רע. זה מועיל!"]], "q": [["רעיון", "מה הרעיון המרכזי?", ["הגוף שומר על החום שלו ברעד ובהזעה", "קור מסוכן לגוף תמיד", "הזעה לא בריאה לאדם"], 0], ["פרט", "מה קורה כשחם לנו מדי?", ["העור נעשה לח (מזיעים)", "רועדים", "נרדמים"], 0], ["פרט", "מה מקרר את הגוף?", ["העור הלח כשהוא מתייבש", "השרירים", "המים שאנחנו שותים"], 0]]});
  SET("b6c", {"t": "A Thank-You Letter to a Teacher", "he": "מכתב תודה למורה", "gl": {"trusted": "סמכת", "kind": "אדיב", "scared": "מפוחד", "braver": "אמיצה יותר", "mumble": "מלמול"}, "s": [["Dear Mr. Harper,", "מר הרפר היקר,"], ["This note / is to thank you / for the best year / I have had.", "המכתב הזה הוא כדי להודות לך על השנה הכי טובה שהייתה לי."], ["At the start, / I was scared / and hated / reading out loud.", "בהתחלה פחדתי ושנאתי לקרוא בקול."], ["My hands / were shaking, / and my voice / was a mumble.", "הידיים שלי רעדו, והקול שלי היה מלמול."], ["You were / kind / and never rushed me.", "היית אדיב ואף פעם לא האצת בי.", ["איך המורה התנהג?", ["באדיבות ובלי לחץ", "בכעס", "בחוסר עניין"], 0]], ["You / listened / when I read, / even when / I was slow.", "הקשבת לי כשקראתי, גם כשהייתי איטית."], ["You gave me / books / that were / not too hard / and not / too easy.", "נתת לי ספרים שלא היו קשים מדי ולא קלים מדי."], ["You trusted me / when I did not.", "סמכת עליי, גם כשאני לא סמכתי."], ["I read / to my little / brother / each night.", "אני קוראת לאח הקטן שלי בכל לילה."], ["Now / I am reading / my third book / this month, / and I feel / much braver.", "עכשיו אני קוראת את הספר השלישי שלי החודש, ואני מרגישה הרבה יותר אמיצה."], ["I want / to be / a teacher / one day, / just like you.", "אני רוצה להיות מורה יום אחד, בדיוק כמוך."], ["Thank you / for everything.", "תודה על הכול."], ["With love, / Lily", "באהבה, לילי"]], "q": [["רעיון", "מה עיקר המכתב?", ["תודה למורה שעזר לה להתחזק בקריאה", "בקשה לספר חדש בספרייה", "תלונה על המורה ועל השיעורים"], 0], ["סדר", "איך לילי הרגישה בהתחלה?", ["מפוחדת", "בטוחה בעצמה", "משועממת"], 0], ["הסקה", "מה עזר ללילי יותר מכל?", ["האדיבות והאמון של המורה", "ספרים קלים", "שיעורי בית"], 0]]});
  SET("w7a", {"t": "The Amazing Octopus", "he": "התמנון המדהים", "gl": {"octopus": "תמנון", "amazing": "מדהים", "colors": "צבעים", "escape": "לברוח", "intelligent": "אינטליגנטי", "texture": "מרקם"}, "s": [["The octopus / is one of / the most amazing animals / in the sea.", "התמנון הוא אחת החיות המדהימות ביותר בים."], ["It has / long arms / and no bones / at all.", "יש לו זרועות ארוכות ואין לו עצמות בכלל."], ["It also has / three hearts / and blue blood.", "יש לו גם שלושה לבבות ודם כחול."], ["Since it has / no bones, / it can squeeze / into a hole / as small as a coin.", "מפני שאין לו עצמות, הוא יכול להשתחל לתוך חור קטן כמו מטבע.", ["למה התמנון יכול לעבור בחור קטן?", ["כי אין לו עצמות", "כי הוא קטן מאוד", "כי הוא שוחה מהר"], 0]], ["An octopus / can also change / its color / in less than / a second.", "תמנון יכול גם לשנות את הצבע שלו בפחות משנייה."], ["It does this / to hide / from enemies / or to sneak up / on food.", "הוא עושה את זה כדי להתחבא מאויבים או כדי להתגנב אל האוכל."], ["Some octopuses / can even / copy / the texture / of a rock.", "יש תמנונים שיכולים אפילו לחקות את המרקם של סלע."], ["Scientists / believe / the octopus / is very intelligent.", "מדענים מאמינים שהתמנון אינטליגנטי מאוד."], ["In some studies, / octopuses / learned / to open jars / to get food / inside.", "בכמה מחקרים, תמנונים למדו לפתוח צנצנות כדי להגיע לאוכל שבתוכן.", ["מה תמנונים למדו לעשות?", ["לפתוח צנצנות", "לדבר", "לעוף"], 0]], ["An octopus / can also / use tools: / one was seen / carrying / a coconut shell / to hide inside.", "תמנון יכול גם להשתמש בכלים: נראה תמנון נושא קליפת קוקוס כדי להתחבא בתוכה."]], "q": [["רעיון", "מה הרעיון המרכזי?", ["לתמנון יש יכולות מיוחדות רבות", "תמנונים מסוכנים לאנשים", "תמנונים גרים ביבשה"], 0], ["פרט", "למה התמנון משנה צבע?", ["כדי להתחבא או להתגנב לאוכל", "כדי לשחק עם הדגים הקטנים בים", "כי הוא עייף והולך לישון"], 0], ["הפניה", "במשפט 'It does this to hide', למה מתייחסת המילה this?", ["לשינוי הצבע", "לשחייה", "לפתיחת צנצנות"], 0], ["מילה", "intelligent פירושו...", ["חכם, נבון", "גדול", "צבעוני"], 0], ["הסקה", "מה מראה הניסוי עם הצנצנות?", ["שתמנונים יכולים לפתור בעיות", "שתמנונים אוהבים זכוכית", "שתמנונים חלשים"], 0]]});
  SET("w7b", {"t": "Maya the Inventor", "he": "מאיה הממציאה", "gl": {"inventor": "ממציאה", "problem": "בעיה", "elderly": "מבוגרים, קשישים", "finally": "לבסוף", "designed": "תכננה"}, "s": [["Maya / grew up / in a little town / near the desert.", "מאיה גדלה בעיירה קטנה ליד המדבר."], ["As a child, / she loved / to take apart / old radios / and put them / back together.", "בתור ילדה היא אהבה לפרק מכשירי רדיו ישנים ולהרכיב אותם בחזרה."], ["Her grandmother / did not see well, / and she fell / a lot / at night.", "סבתה לא ראתה טוב, והיא נפלה הרבה בלילה."], ["Maya / made up her mind / to solve this problem.", "מאיה החליטה לפתור את הבעיה הזו.", ["איזו בעיה מאיה רצתה לפתור?", ["הנפילות של סבתא בלילה", "רדיו שבור", "מים במדבר"], 0]], ["She designed / a little lamp / that turned on / by itself / when someone / walked by.", "היא תכננה מנורה קטנה שנדלקת לבד כשמישהו עובר לידה."], ["Her first ten tries / failed.", "עשרת הניסיונות הראשונים שלה נכשלו."], ["Each time, / she wrote down / what went wrong / and tried / a new idea.", "בכל פעם היא רשמה מה השתבש וניסתה רעיון חדש."], ["But Maya / did not give up.", "אבל מאיה לא ויתרה."], ["Finally, / the lamp / did its job / perfectly.", "לבסוף המנורה עשתה את העבודה שלה מצוין.", ["כמה ניסיונות נכשלו?", ["עשרה", "אחד", "אף אחד"], 0]], ["Today, / her lamp / helps / thousands of elderly adults / walk safely / at night.", "היום המנורה שלה עוזרת לאלפי מבוגרים ללכת בבטחה בלילה."], ["Now, / she is working / on a new device / for people / who cannot see well.", "עכשיו היא עובדת על מכשיר חדש לאנשים שלא רואים טוב."]], "q": [["רעיון", "מה סיפור החיים מראה?", ["שהתמדה וחשיבה על אחרים יכולות לשנות", "שקל להמציא דברים חדשים בלי להתאמץ", "שסבתא המציאה את המנורה בעצמה"], 0], ["סדר", "מה קרה לפני שהמנורה עבדה?", ["היו עשרה ניסיונות כושלים", "היא נמכרה בכל העולם", "סבתא נפלה בפעם האחרונה"], 0], ["הסקה", "למה מאיה התחילה להמציא דווקא מנורה?", ["בגלל הבעיה של הסבתא", "כי אהבה אור", "כי המורה ביקשה"], 0], ["מילה", "did not give up פירושו...", ["לא ויתרה", "לא התחילה", "לא ישנה"], 0], ["נכון/לא", "מאיה היא דמות אמיתית מההיסטוריה.", ["נכון, מאיה הייתה אישה אמיתית שחיה בעבר", "לא נכון, זה סיפור שנכתב לתרגול"], 1]]});
  SET("w7c", {"t": "Why We Need Sleep", "he": "למה אנחנו צריכים לישון", "gl": {"memory": "זיכרון", "energy": "אנרגיה", "screens": "מסכים", "hours": "שעות", "healthy": "בריא", "organizes": "מסדר"}, "s": [["Most adults / spend / about one third / of their lives / sleeping.", "רוב המבוגרים מבלים בערך שליש מחייהם בשינה."], ["But why / do we need / so much sleep?", "אבל למה אנחנו צריכים כל כך הרבה שינה?"], ["First, / sleep / gives the body / time / to rest / and repair itself.", "ראשית, השינה נותנת לגוף זמן לנוח ולתקן את עצמו."], ["Think of / a phone / that needs / to charge: / sleep / is the same / for you.", "תחשבו על טלפון שצריך להיטען: שינה היא אותו דבר בשבילכם."], ["Second, / while we sleep, / the brain / organizes / the things / we learned / during the day.", "שנית, בזמן שאנחנו ישנים, המוח מסדר את מה שלמדנו במשך היום.", ["מה המוח עושה בשינה?", ["מסדר את מה שלמדנו", "נכבה לגמרי", "חולם רק על אוכל"], 0]], ["This / is why / a good night's sleep / can improve / your memory.", "זו הסיבה ששינה טובה בלילה יכולה לשפר את הזיכרון."], ["Adults / usually need / seven to nine hours / every night.", "מבוגרים צריכים בדרך כלל שבע עד תשע שעות בכל לילה."], ["Teenagers / need / even more / than adults.", "בני נוער צריכים אפילו יותר ממבוגרים."], ["Experts / suggest / turning off screens / sixty minutes / before bed.", "מומחים ממליצים לכבות מסכים שישים דקות לפני השינה.", ["מה מומחים ממליצים?", ["לכבות מסכים שעה לפני השינה", "לישון ביום", "לאכול לפני השינה"], 0]], ["Small changes / like this / can make / a big difference.", "שינויים קטנים כאלה יכולים לעשות הבדל גדול."], ["So / tonight, / try / to go to bed / a little earlier.", "אז הערב, נסו ללכת לישון קצת יותר מוקדם."]], "q": [["רעיון", "מה הרעיון המרכזי?", ["שינה חשובה לגוף ולמוח", "שינה היא בזבוז זמן", "מסכים עוזרים לישון"], 0], ["פרט", "כמה שעות מבוגרים צריכים לישון?", ["שבע עד תשע", "שלוש", "שתים עשרה"], 0], ["מבנה", "מה התפקיד של המילים First ו-Second?", ["למנות סיבות לפי הסדר", "לספר סיפור מצחיק על הכותב", "לשאול שאלה את הקורא"], 0], ["הפניה", "במשפט 'This is why a good night's sleep can improve your memory', למה מתייחסת This?", ["לכך שהמוח מסדר את מה שלמדנו", "למסכים שמשפיעים על השינה בלילה", "לשעות השינה שמשתנות בכל לילה"], 0]]});
  SET("w7e", {"t": "Summer Art Camp", "he": "קייטנת אמנות בקיץ", "gl": {"camp": "קייטנה", "register": "להירשם", "materials": "חומרים", "included": "כלול", "ages": "גילאים", "theme": "נושא", "professional": "מקצועי"}, "s": [["Join us / for Summer Art Camp / at the Riverside Community Center!", "הצטרפו לקייטנת האמנות בקיץ במרכז הקהילתי ריברסייד!"], ["Dates: / July 1 / to July 26, / Monday to Thursday.", "תאריכים: 1 עד 26 ביולי, ימים שני עד חמישי."], ["Hours: / 9:00 / to 13:00.", "שעות: 9:00 עד 13:00."], ["Ages: / 8 to 14.", "גילאים: 8 עד 14.", ["לאילו גילאים מתאימה הקייטנה?", ["8 עד 14", "3 עד 6", "מבוגרים"], 0]], ["Activities include / painting, / pottery, / clay models, / and comic drawing.", "הפעילויות כוללות ציור, קדרות, פיסול בחימר וציור קומיקס."], ["Each week / has a new theme: / animals, / the ocean, / space, / and city life.", "לכל שבוע יש נושא חדש: חיות, האוקיינוס, החלל וחיי העיר."], ["All materials / are included / in the price.", "כל החומרים כלולים במחיר."], ["Our teachers / are professional artists / who love / to work / with kids.", "המורים שלנו הם אמנים מקצועיים שאוהבים לעבוד עם ילדים."], ["Kids / need to bring / a full bottle / and a hat.", "ילדים צריכים להביא בקבוק מלא וכובע."], ["At the end / of camp, / we will have / an art show / for families.", "בסוף הקייטנה תתקיים תערוכת אמנות למשפחות."], ["Places / are limited. / Register / before June 15 / and get / a ten percent discount.", "מספר המקומות מוגבל. הירשמו לפני 15 ביוני וקבלו עשרה אחוזים הנחה.", ["איך מקבלים הנחה?", ["נרשמים לפני 15 ביוני", "מביאים חבר", "באים כל יום"], 0]]], "q": [["פרט", "באילו ימים יש קייטנה?", ["שני עד חמישי", "כל יום בשבוע, כולל סוף השבוע", "רק בשבת בבוקר"], 0], ["פרט", "מה לא צריך להביא?", ["צבעים וחומרים", "בקבוק מים", "כובע"], 0], ["הסקה", "למה כדאי להירשם מוקדם?", ["כי יש מעט מקומות ויש הנחה", "כי הקייטנה מתחילה מחר", "כי זה בחינם"], 0]]});
  SET("b7a", {"t": "The Wind and the Sun", "he": "הרוח והשמש", "gl": {"argument": "ויכוח", "traveler": "מטייל", "gentle": "עדין", "stronger": "חזק יותר"}, "s": [["One afternoon, / the Wind and the Sun / had an argument / about who was stronger.", "אחר צהריים אחד, הרוח והשמש התווכחו מי חזק יותר."], ["They noticed / a traveler / walking / along the road / in a thick coat.", "הם הבחינו במטייל שהלך לאורך הדרך במעיל עבה."], ["Whoever / makes him / take off / his coat / is the winner, / said the Sun.", "מי שיגרום לו להוריד את המעיל הוא המנצח, אמרה השמש."], ["The Wind / blew / with all its power, / but the traveler / only held his coat / tighter.", "הרוח נשבה בכל כוחה, אבל המטייל רק החזיק את המעיל חזק יותר.", ["מה המטייל עשה כשהרוח נשבה?", ["החזיק את המעיל חזק יותר", "הוריד את המעיל", "רץ הביתה"], 0]], ["He shivered / and wrapped / the coat / around / his body.", "הוא רעד ועטף את המעיל סביב גופו."], ["The harder / the Wind blew, / the tighter / the man / held on.", "ככל שהרוח נשבה חזק יותר, האיש החזיק חזק יותר."], ["Then / the Sun / began to shine, / gentle / and bright.", "ואז השמש התחילה לזרוח, עדינה ובהירה."], ["Soon / the traveler / felt hot, / and he happily / removed his coat.", "עד מהרה המטייל הרגיש חם, והוריד את המעיל בשמחה."], ["The Wind / had to admit / that the Sun / had won.", "הרוח נאלצה להודות שהשמש ניצחה."], ["Kindness, / the Sun said quietly, / can be / more powerful / than force.", "טוב לב, אמרה השמש בשקט, יכול להיות חזק יותר מכוח."]], "q": [["רעיון", "מה המסר של האגדה?", ["עדינות מצליחה לעיתים קרובות יותר מכוח", "הרוח חזקה יותר מכל דבר אחר", "לא כדאי ללבוש מעיל בקור"], 0], ["סדר", "מי ניסה ראשון?", ["הרוח", "השמש", "המטייל"], 0], ["מילה", "force פירושו...", ["כוח", "חסד", "חום"], 0]]});
  SET("b7b", {"t": "The Secret Life of Volcanoes", "he": "החיים הסודיים של הרי געש", "gl": {"volcano": "הר געש", "magma": "מאגמה, סלע נוזלי", "erupt": "להתפרץ", "fertile": "פורה", "lava": "לבה", "degrees": "מעלות"}, "s": [["Deep beneath / the surface / of the Earth, / it is so hot / that rock / melts / and becomes / a liquid / called magma.", "עמוק מתחת לפני כדור הארץ חם כל כך שסלע נמס והופך לנוזל שנקרא מאגמה."], ["Magma / is lighter / than the solid rock / around it, / so it slowly rises.", "מאגמה קלה יותר מהסלע המוצק שסביבה, לכן היא עולה לאט."], ["When / the pressure / becomes too great, / the volcano / erupts.", "כשהלחץ נעשה גדול מדי, הר הגעש מתפרץ.", ["מתי הר געש מתפרץ?", ["כשהלחץ גדול מדי", "כשיורד גשם", "בכל בוקר"], 0]], ["Once / the magma / reaches the surface, / it is called / lava.", "ברגע שהמאגמה מגיעה לפני השטח, קוראים לה לבה."], ["Lava / can reach / about / one thousand / degrees!", "לבה יכולה להגיע לכאלף מעלות!"], ["A volcano / can be dangerous, / but volcanoes / also help / the planet.", "הר געש יכול להיות מסוכן, אבל הרי געש גם עוזרים לכוכב."], ["Scientists / watch / volcanoes / closely / to warn / people / in time.", "מדענים עוקבים אחרי הרי געש מקרוב כדי להזהיר אנשים בזמן."], ["Volcanic ash / makes the soil / very fertile, / so farmers / grow / excellent crops / nearby.", "אפר וולקני הופך את האדמה לפורייה מאוד, ולכן חקלאים מגדלים יבולים מצוינים בקרבת מקום."], ["Some islands, / such as Hawaii, / were actually created / by volcanoes.", "יש איים, כמו הוואי, שנוצרו בעצם על ידי הרי געש."]], "q": [["רעיון", "מה הרעיון המרכזי?", ["הרי געש מסוכנים אבל גם מועילים", "הרי געש קיימים רק בהוואי", "מאגמה קרה"], 0], ["מילה", "מה ההבדל בין magma ל-lava?", ["magma מתחת לאדמה, lava מעליה", "אין הבדל בין שתי המילים", "lava קרה יותר מ-magma ולכן נעצרת"], 0], ["פרט", "איך הרי געש עוזרים לחקלאים?", ["האפר מעשיר את האדמה", "הם מביאים גשם", "הם מחממים חממות"], 0], ["הסקה", "למה המאגמה עולה למעלה?", ["היא קלה יותר מהסלע סביבה", "הרוח מושכת אותה למעלה", "היא קרה ולכן עולה"], 0]]});
  SET("b7c", {"t": "A Letter of Application", "he": "מכתב מועמדות", "gl": {"volunteer": "מתנדב", "experience": "ניסיון", "available": "פנוי", "responsible": "אחראי", "campers": "חניכים במחנה", "interview": "ראיון", "patient": "סבלני"}, "s": [["Dear Ms. Rivera,", "גברת ריברה היקרה,"], ["I wish / to apply / to volunteer / at the city library.", "אני רוצה להגיש מועמדות להתנדב בספרייה העירונית."], ["I have always loved / books, / and I will be happy / to help / others / enjoy them / too.", "תמיד אהבתי ספרים, ואשמח לעזור גם לאחרים ליהנות מהם."], ["I visit / the library / every week, / and I know / it well.", "אני מבקר בספרייה כל שבוע, ואני מכיר אותה היטב."], ["Last summer, / I volunteered / at a children's camp, / where I read stories / to little campers / every afternoon.", "בקיץ שעבר התנדבתי במחנה ילדים, שם הקראתי סיפורים לחניכים קטנים בכל אחר צהריים.", ["מה הכותב עשה בקיץ שעבר?", ["הקריא סיפורים לילדים", "עבד בחנות", "טייל בחו״ל"], 0]], ["I am responsible, / organized, / and comfortable / using computers.", "אני אחראי, מאורגן, ומרגיש בנוח להשתמש במחשבים."], ["I am also / a patient / listener, / and I enjoy / working / with people / of all ages.", "אני גם מקשיב סבלני, ואני נהנה לעבוד עם אנשים בכל הגילים."], ["I am available / on Tuesday and Thursday / afternoons.", "אני פנוי בימי שלישי וחמישי אחר הצהריים."], ["I can / start / next month / and stay / until / the end / of the summer.", "אני יכול להתחיל בחודש הבא ולהישאר עד סוף הקיץ."], ["Thank you / for considering / my request.", "תודה ששקלת את הבקשה שלי."], ["I would be / glad / to meet you / for an interview.", "אשמח להיפגש איתך לראיון."], ["Sincerely, / Daniel Cohen", "בכבוד רב, דניאל כהן"]], "q": [["רעיון", "מה מטרת המכתב?", ["להגיש מועמדות להתנדבות בספרייה", "לבקש ספר מסוים לקריאה", "להתלונן על הספרייה ועל העובדים"], 0], ["פרט", "מתי דניאל פנוי?", ["שלישי וחמישי אחר הצהריים", "כל יום בבוקר לפני בית הספר", "רק בשבת אחר הצהריים"], 0], ["הסקה", "למה הוא מזכיר את המחנה?", ["כדי להראות שיש לו ניסיון רלוונטי", "כי הוא רוצה לחזור לשם בקרוב", "כי זה סיפור מצחיק על המחנה"], 0]]});
  SET("w8a", {"t": "Should Kids Have Phones?", "he": "האם לילדים צריך להיות טלפון?", "gl": {"opinion": "דעה", "however": "עם זאת", "distraction": "הסחת דעת", "responsible": "אחראי", "solution": "פתרון"}, "s": [["Many parents / ask: / at what age / should a child / get a phone?", "הורים רבים שואלים: באיזה גיל ילד צריך לקבל טלפון?"], ["In my opinion, / children / should wait / until they are / about twelve.", "לדעתי, ילדים צריכים לחכות עד שהם בערך בני שתים עשרה.", ["מה דעת הכותב?", ["לחכות עד גיל שתים עשרה בערך", "לתת טלפון בגיל חמש", "לעולם לא לתת"], 0]], ["It is true / that a phone / can help / a child / call home / in an emergency.", "נכון שטלפון יכול לעזור לילד להתקשר הביתה במצב חירום."], ["However, / phones / can also be / a big distraction / at school / and at night.", "עם זאת, טלפונים יכולים להיות גם הסחת דעת גדולה בבית הספר ובלילה."], ["Young children / often / find it hard / to put the phone down.", "לילדים צעירים קשה פעמים רבות להניח את הטלפון."], ["Many teachers / also say / that phones / make it hard / to focus / in class.", "הרבה מורים אומרים גם שטלפונים מקשים על הריכוז בכיתה."], ["A good solution / might be / a simple phone / that can only / make calls.", "פתרון טוב יכול להיות טלפון פשוט שיכול רק להתקשר.", ["מה הפתרון שהכותב מציע?", ["טלפון פשוט שרק מתקשר", "טאבלט", "שעון"], 0]], ["When a child / shows / that he or she / is responsible, / the next step / can come.", "כשילד מראה שהוא אחראי, אפשר להתקדם לשלב הבא."], ["Parents / can set / clear rules / together / with their children.", "הורים יכולים לקבוע כללים ברורים יחד עם הילדים."]], "q": [["רעיון", "מה סוג הטקסט?", ["מאמר דעה", "סיפור", "מתכון"], 0], ["מילה", "מה המילה However מראה?", ["שבא רעיון הפוך למה שנאמר קודם", "שבאה דוגמה שמחזקת את מה שנאמר", "שבא סוף הטקסט"], 0], ["הסקה", "האם הכותב חושב שלטלפון אין שום יתרון?", ["לא, הוא מודה שיש יתרון במצב חירום", "כן, לטלפון אין שום יתרון", "הכותב לא אומר מה דעתו על זה"], 0], ["מבנה", "מה הכותב עושה במשפט השלישי?", ["מציג את הצד השני של הוויכוח", "מספר סיפור אישי על חבר", "נותן מתכון לעוגה"], 0], ["דעה", "האם את מסכימה עם הכותב? (אין תשובה לא נכונה)", ["מסכימה", "לא מסכימה", "חלקית"], -1]]});
  SET("w8b", {"t": "Nature in the City", "he": "טבע בתוך העיר", "gl": {"nature": "טבע", "pollution": "זיהום", "temperature": "טמפרטורה", "creatures": "יצורים", "knowledge": "ידע"}, "s": [["When we think / of nature, / we often picture / forests / far away from people.", "כשאנחנו חושבים על טבע, אנחנו לרוב מדמיינים יערות רחוקים מאנשים."], ["However, / cities / are full of / wildlife / too.", "עם זאת, גם ערים מלאות בחיות בר."], ["Foxes, / birds, / and even / owls / have learned / to live / among buildings.", "שועלים, ציפורים ואפילו ינשופים למדו לחיות בין בניינים."], ["Many cities / now build / green roofs, / which are covered / with plants.", "ערים רבות בונות היום גגות ירוקים, שמכוסים בצמחים.", ["מה זה גג ירוק?", ["גג מכוסה בצמחים", "גג צבוע בירוק", "גג של חנות"], 0]], ["Green roofs / lower / the temperature / in summer / and reduce / pollution.", "גגות ירוקים מורידים את הטמפרטורה בקיץ ומפחיתים זיהום."], ["They also / give insects / and small creatures / a safe place / to live.", "הם גם נותנים לחרקים וליצורים קטנים מקום בטוח לחיות."], ["Even / a small / balcony garden / can help / bees / and butterflies.", "אפילו גינת מרפסת קטנה יכולה לעזור לדבורים ולפרפרים."], ["Some schools / use these roofs / as outdoor classrooms, / where children / gain knowledge / about plants / and animals.", "יש בתי ספר שמשתמשים בגגות האלה ככיתות פתוחות, שבהן ילדים לומדים על צמחים וחיות."], ["In the future, / experts believe / cities / will become / greener / and healthier / places / for everyone.", "בעתיד, מומחים מאמינים שהערים יהפכו למקומות ירוקים ובריאים יותר לכולם.", ["מה מומחים מאמינים?", ["שהערים יהיו ירוקות ובריאות יותר", "שהטבע ייעלם", "שאין חיות בעיר"], 0]]], "q": [["רעיון", "מה הרעיון המרכזי?", ["גם בעיר יש טבע, ואפשר להגדיל אותו", "ערים מסוכנות לחיות הבר", "יערות נעלמים בכל העולם"], 0], ["פרט", "מה שני היתרונות של גגות ירוקים שמוזכרים?", ["מורידים חום ומפחיתים זיהום", "זולים ויפים יותר מכל גג אחר", "מגדלים אוכל ומחזירים מים לנהר"], 0], ["הפניה", "במשפט 'which are covered with plants', למה מתייחסת which?", ["לגגות הירוקים", "לערים הגדולות בעולם", "לחיות שגרות בעיר"], 0], ["מילה", "מה המילה However עושה במשפט השני?", ["מנגידה לרעיון שטבע רחוק מאנשים", "מוסיפה דוגמה לרעיון שהיה קודם", "מסיימת את הטקסט ומסכמת אותו"], 0]]});
  SET("w8d", {"t": "The Invention of Photography", "he": "המצאת הצילום", "gl": {"photograph": "תצלום", "invention": "המצאה", "chemical": "כימי", "exposure": "חשיפה", "century": "מאה", "blurry": "מטושטש"}, "s": [["Today, / taking a photograph / takes / less than a second.", "היום, לצלם תמונה לוקח פחות משנייה."], ["But / the first photographs, / made / in the early nineteenth century, / needed hours / of exposure / to light.", "אבל התצלומים הראשונים, שנעשו בתחילת המאה התשע עשרה, היו צריכים שעות של חשיפה לאור.", ["כמה זמן היו צריכים התצלומים הראשונים?", ["שעות", "שנייה", "דקה"], 0]], ["People / had to sit / completely still, / or the picture / would be blurry.", "אנשים היו צריכים לשבת בלי לזוז בכלל, אחרת התמונה הייתה מטושטשת."], ["That is why / old photos / show / serious faces: / nobody / could smile / for so long.", "בגלל זה בתמונות ישנות יש פנים רציניות: אף אחד לא יכול היה לחייך כל כך הרבה זמן."], ["Early photographers / used / metal plates / covered / with special chemicals.", "צלמים ראשונים השתמשו בלוחות מתכת מכוסים בחומרים כימיים מיוחדים."], ["Over time, / the process / became / faster, / cheaper, / and safer.", "עם הזמן, התהליך נעשה מהיר יותר, זול יותר ובטוח יותר."], ["Later, / film / made / cameras / small enough / to carry / in a bag.", "מאוחר יותר הסרט הפך מצלמות לקטנות מספיק כדי לשאת בתיק."], ["By the twentieth century, / ordinary families / could afford / a simple camera.", "עד המאה העשרים, משפחות רגילות יכלו להרשות לעצמן מצלמה פשוטה."], ["In the 2000s, / cameras / moved / into / our phones.", "בשנות ה-2000 המצלמות עברו לטלפונים שלנו."], ["This invention / changed / the way / we remember / the past.", "ההמצאה הזו שינתה את הדרך שבה אנחנו זוכרים את העבר.", ["מה ההמצאה שינתה?", ["את הדרך שבה זוכרים את העבר", "את מזג האוויר", "את הספרים"], 0]]], "q": [["רעיון", "על מה הטקסט?", ["איך הצילום התפתח לאורך השנים", "איך מצלמים טוב בטלפון", "מי הצלם הכי מפורסם"], 0], ["הסקה", "למה אנשים היו צריכים לשבת בלי לזוז?", ["כי החשיפה לקחה הרבה זמן", "כי הצלם ביקש שקט", "כי היה קר"], 0], ["מילה", "blurry פירושו...", ["מטושטש", "צבעוני", "גדול"], 0], ["מבנה", "איך הטקסט מסודר?", ["לפי זמן, מהעבר להווה", "לפי חשיבות", "שאלות ותשובות"], 0]]});
  SET("w8e", {"t": "A Complaint to a Company", "he": "מכתב תלונה לחברה", "gl": {"complaint": "תלונה", "refund": "החזר כספי", "damaged": "פגום", "delivery": "משלוח", "receipt": "קבלה", "bookshelf": "מדף ספרים"}, "s": [["To the Customer Service Department,", "למחלקת שירות הלקוחות,"], ["On March 3, / I ordered / a wooden bookshelf / from your website.", "ב-3 במרץ הזמנתי מדף ספרים מעץ מהאתר שלכם."], ["The delivery / arrived / two weeks late.", "המשלוח הגיע באיחור של שבועיים.", ["מה הבעיה הראשונה?", ["המשלוח איחר", "המחיר היה גבוה", "המוכר היה גס"], 0]], ["I called / your service line / twice, / but nobody / answered.", "התקשרתי לקו השירות שלכם פעמיים, אבל אף אחד לא ענה."], ["Moreover, / when I opened / the box, / I found / that one of the shelves / was damaged / and could not be used.", "יתרה מזאת, כשפתחתי את הקופסה, גיליתי שאחד המדפים פגום ולא ניתן להשתמש בו."], ["I had planned / to use / the bookshelf / for my children's / books, / so this / is very / disappointing.", "תכננתי להשתמש במדף לספרי הילדים שלי, ולכן זה מאכזב מאוד."], ["I have attached / a photo / of the damage / and a copy / of my receipt.", "צירפתי תמונה של הנזק והעתק של הקבלה שלי."], ["I would like / either / a new shelf / or a full refund.", "הייתי רוצה מדף חדש או החזר כספי מלא.", ["מה הכותבת מבקשת?", ["מדף חדש או החזר כספי", "הנחה בפעם הבאה", "מכתב התנצלות בלבד"], 0]], ["Please / reply / within / ten days.", "אנא השיבו בתוך עשרה ימים."], ["I look forward / to your reply.", "אני מצפה לתשובתכם."], ["Sincerely, / Dana Wright", "בכבוד רב, דנה רייט"]], "q": [["רעיון", "למה נכתב המכתב?", ["כדי להתלונן ולבקש פתרון", "כדי להזמין מדף חדש לחנות", "כדי להודות על שירות טוב"], 0], ["מילה", "מה המילה Moreover עושה?", ["מוסיפה בעיה נוספת", "מסמנת ניגוד", "מסיימת"], 0], ["פרט", "מה דנה צירפה למכתב?", ["תמונה וקבלה", "מדף שבור", "כסף"], 0], ["הסקה", "איזה טון יש למכתב?", ["רשמי ומנומס, אבל ברור", "כועס וגס, בלי שום נימוס", "מצחיק וקליל, כמו מכתב לחבר"], 0]]});
  SET("w8f", {"t": "The Night Light", "he": "אור הלילה", "gl": {"bright": "בהיר", "knee": "ברך", "listen": "להקשיב", "whistle": "שריקה", "might": "אולי, עשוי", "thistle": "דרדר (צמח קוצני)", "tight": "חזק, בטוח"}, "s": [["When the night / is long / and deep,", "כשהלילה ארוך ועמוק,"], ["and the house / is fast / asleep,", "והבית ישן עמוק,"], ["I listen / to the wind's / soft whistle", "אני מקשיבה לשריקה הרכה של הרוח"], ["through the thorn / and through the thistle.", "דרך הקוץ ודרך הדרדר."], ["A tiny light / beside my knee", "אור קטנטן ליד הברך שלי"], ["shines / and sings / its song / to me:", "מאיר ושר לי את השיר שלו:"], ["'Little reader, / do not fight, / every word / will come / to light.'", "קוראת קטנה, אל תילחמי, כל מילה תצא לאור.", ["מה האור אומר לקוראת?", ["שכל מילה תגיע בסוף", "שצריך לישון", "שהלילה מפחיד"], 0]], ["The moon / is high, / the stars / are bright,", "הירח גבוה, הכוכבים בהירים,"], ["and paint / the room / with silver / light.", "וצובעים את החדר באור כסוף."], ["The clock / ticks slow, / the dream / is near,", "השעון מתקתק לאט, החלום קרוב,"], ["and I / have nothing / left / to fear.", "ואין לי עוד ממה לפחד."], ["I close / my book / and let / it lie,", "אני סוגרת את הספר ומניחה לו,"], ["tomorrow / I will / read / and try.", "מחר אקרא ואנסה."], ["Good night, / little light, / good night.", "לילה טוב, אור קטן, לילה טוב."], ["Sleep tight, / little reader, / sleep tight.", "תישני טוב, קוראת קטנה, תישני טוב."]], "q": [["רעיון", "מה המסר של השיר?", ["הקריאה תגיע לאט, בלי מאבק", "הלילה מסוכן ולכן צריך להימנע ממנו", "הרוח חזקה ומפילה את העצים"], 0], ["מילה", "באילו מילים יש אות שקטה?", ["listen, whistle, knee", "night, light, bright בלבד", "song, house"], 0]]});
  SET("b8a", {"t": "The Knight and the Honest Answer", "he": "האביר והתשובה הכנה", "gl": {"knight": "אביר", "honest": "כן, אמיתי", "crown": "כתר", "wisdom": "חוכמה", "wisest": "החכם ביותר"}, "s": [["An old king / wanted to know / which of his three knights / was the wisest.", "מלך זקן רצה לדעת מי משלושת האבירים שלו הוא החכם ביותר."], ["He wrote / a question / on a scroll: / What is the most valuable thing / in my kingdom?", "הוא כתב שאלה על מגילה: מהו הדבר היקר ביותר בממלכה שלי?"], ["The first knight / answered: / Your golden crown.", "האביר הראשון ענה: הכתר הזהוב שלך."], ["The second knight / answered: / Your castle / and its high walls.", "האביר השני ענה: הטירה שלך וחומותיה הגבוהות."], ["The third knight / was quiet / for a long time.", "האביר השלישי שתק זמן רב."], ["He looked / at the king / and thought / about the farmers, / the soldiers / and the children.", "הוא הביט במלך וחשב על האיכרים, על החיילים ועל הילדים."], ["Then / he said: / The trust / of your people. / Without it, / the crown / and the castle / mean nothing.", "ואז אמר: האמון של העם שלך. בלעדיו, לכתר ולטירה אין משמעות.", ["מה ענה האביר השלישי?", ["האמון של העם", "הכתר", "הטירה"], 0]], ["The king / smiled / and knew / he had found / his next advisor.", "המלך חייך וידע שמצא את היועץ הבא שלו."], ["From that day, / the new advisor / always told / the king / the truth, / even when / it was / hard to hear.", "מאותו יום היועץ החדש תמיד אמר למלך את האמת, גם כשהיה קשה לשמוע."]], "q": [["רעיון", "מה המסר?", ["אמון בין אנשים חשוב יותר מעושר", "כתרים יקרים הם הדבר הכי חשוב", "אבירים הם לא חכמים"], 0], ["הסקה", "למה האביר השלישי שתק זמן רב?", ["הוא חשב היטב לפני שענה", "הוא לא ידע לקרוא", "הוא פחד מהמלך"], 0], ["מילה", "advisor פירושו...", ["יועץ", "שומר", "אויב"], 0]]});
  SET("b8b", {"t": "How Light Travels", "he": "איך האור נע", "gl": {"reflect": "להחזיר (אור)", "bend": "להתכופף", "rainbow": "קשת בענן", "prism": "מנסרה", "bounces": "קופץ בחזרה"}, "s": [["Light / is the fastest thing / in the universe.", "האור הוא הדבר המהיר ביותר ביקום."], ["It travels / about three hundred thousand kilometers / every second.", "הוא נע בערך שלוש מאות אלף קילומטר בכל שנייה."], ["That means / that light / from the sun / reaches us / in about / eight minutes.", "זה אומר שאור מהשמש מגיע אלינו בתוך כשמונה דקות."], ["When light / hits a mirror, / it bounces back. / We say / that the mirror / reflects the light.", "כשאור פוגע במראה הוא חוזר. אומרים שהמראה מחזירה את האור."], ["When light / passes / from air / to water, / it bends / slightly.", "כשאור עובר מאוויר למים, הוא מתכופף מעט."], ["That is why / a straw / in a glass of water / looks broken.", "זו הסיבה שקש בכוס מים נראה שבור.", ["למה קש במים נראה שבור?", ["האור מתכופף כשהוא עובר למים", "הקש באמת נשבר", "המים צבעוניים"], 0]], ["White light / is actually / a mixture / of all the colors.", "אור לבן הוא בעצם תערובת של כל הצבעים."], ["A glass / prism / can split / white light / into a rainbow / too.", "מנסרת זכוכית יכולה לפצל אור לבן לקשת בענן גם היא."], ["Raindrops / bend the light / and separate / the colors, / and that is how / a rainbow appears.", "טיפות גשם מכופפות את האור ומפרידות את הצבעים, וכך מופיעה קשת בענן."], ["Next time / you see / a rainbow, / you will know / how / it is made.", "בפעם הבאה שתראו קשת בענן, תדעו איך היא נוצרת."]], "q": [["רעיון", "על מה הטקסט?", ["איך האור מתנהג: מהירות, החזרה, כיפוף וצבעים", "איך בונים מראה בבית", "למה יורד גשם בחורף"], 0], ["פרט", "ממה מורכב אור לבן?", ["מכל הצבעים", "מצבע אחד", "ממים"], 0], ["מילה", "reflect פירושו...", ["להחזיר", "לשבור", "לצבוע"], 0], ["מבנה", "מה הביטוי That is why מראה?", ["תוצאה של מה שנאמר קודם", "דוגמה הפוכה למה שנאמר קודם", "שאלה שהכותב שואל את הקורא"], 0]]});
})();
;
/* ---- js/data/texts-inference.js ---- */
/* שלב 3.1: שאלת הסקה בכל טקסט (שאלה שהתשובה שלה לא כתובה במפורש, אלא מובנת מהמשפטים).
   סוג השאלה הוא המילה הראשונה בכל שאלה: רעיון, פרט, הסקה, מילה, מבנה, הפניה, סדר, נכון/לא, דעה.
   כאן: INF = מזהה טקסט -> [שאלה, תשובה נכונה, שגויה, שגויה]. מתווספת רק לטקסט שאין בו שאלת הסקה.
   אותו קובץ מאחד גם שם של שני סוגים ישנים ("הבנת מילה" ו"מוסר השכל") לשם אחד, כדי שהתוויות יהיו עקביות. */
(function(){
  const INF = {
    // תחנה 0: תנועות קצרות
    w0b:["למה אבא כתב 'It is not big' על החתך של הכלב?","כדי להרגיע את בן שהכלב בסדר","כי הוא רוצה למכור את הכלב","כי הוא לא רוצה לחזור הביתה"],
    w0c:["למה כנראה יש בתיק כוס ולחמנייה?","כדי לאכול ולשתות בדרך","כדי לצייר","כדי ללכת לישון"],
    w0e:["למה כתוב שהמאורה היא ה-pad של השועל?","כי זה הבית שלו","כי כותבים שם בפנקס","כי היא נמצאת במים"],
    w0f:["מה אפשר להבין על הגור?","הוא שובב ואוהב לשחק","הוא חולה","הוא פוחד מהכול"],
    b0b:["מה היה קורה לחזיר בלי הבוץ?","היה לו חם מאוד","היה לו קר מאוד","היה לו רעב"],
    // תחנה 1
    w1b:["מה סת' כנראה יעשה אחרי שיקרא את ההודעה?","יביא ספר עבה ועט וייפגש איתם","ילך לישון","יסע לבנק לבד"],
    w1c:["למה כתוב Yum! בסוף המתכון?","כי הכריך טעים","כי ההכנה קשה","כי הלחמנייה נשרפה"],
    w1e:["למה הקליפה הדקה חשובה לאפרוח?","הוא יכול לשבור אותה במקור","היא שומרת עליו חם","היא כבדה ומגינה עליו"],
    w1f:["מה אפשר להבין על המלך?","הוא שמח ואוהב לשיר","הוא כועס","הוא עצוב ובודד"],
    // תחנה 2
    w2b:["למה כתוב 'be soft and do not rush' על הכלב?","כי הוא ביישן ואפשר להפחיד אותו","כי הוא ישן","כי הוא נושך"],
    w2d:["מה היה קורה לזרע בלי גשם ובלי שמש?","הוא לא היה גדל","הוא היה גדל מהר יותר","הוא היה הופך לדבורה"],
    b2a:["למה הסרטן ישב עצוב וכועס בסוף?","כי חיכה, והחזיר לקח את השזיף","כי השזיף היה חמוץ","כי נגמרה הרוח"],
    b2b:["למה צפרדע בוגרת יכולה לקפוץ על היבשה?","כי יש לה ריאות ורגליים","כי יש לה סנפיר","כי יש לה זנב ארוך"],
    // תחנה 3
    w3c:["למה כתוב לשטוף ידיים בסבון לפני שמתחילים?","כדי שהידיים יהיו נקיות לפני האוכל","כי הסבון הוא חלק מהמתכון","כי הפריכייה מלוכלכת"],
    // תחנה 4
    w4a:["למה החלזון חולם שהוא מהיר?","כי בחיים האמיתיים הוא איטי מאוד","כי הוא רוצה לישון","כי הוא פוחד מהגשם"],
    w4b:["איך אפשר לדעת שזואי נהנית בטיול?","היא כותבת שהיא אוהבת אותו ולא רוצה לחזור הביתה","היא בוכה","היא נשארת בבית"],
    w4c:["אם הירח לא זוהר לבד, למה רואים אותו בלילה?","כי השמש מאירה אותו","כי יש בו פנס","כי יש בו אש"],
    w4d:["למי המודעה מתאימה במיוחד?","לילדים ולמשפחות","לחיות בלבד","רק למבוגרים"],
    w4e:["איך אפשר לדעת שפיי וטרוי חברים טובים?","הם מסכימים ומכינים אחד לשני אוכל ושתייה","הם רבים","הם לא מדברים"],
    b4a:["מה אפשר להבין על האווז?","הוא אדיב ועוזר גם למי שהוא לא מכיר","הוא פחדן","הוא רוצה לקחת את הכובע"],
    b4b:["מה היה קורה לצמח בחושך מוחלט?","הוא לא היה גדל טוב","הוא היה גדל מהר","הוא היה הופך לפרח"],
    b4c:["איך אפשר לדעת שמו רוצה שג'ואן תבוא?","הוא כותב לה לבוא ומתכנן מה יעשו יחד","הוא כותב שהוא עצוב","הוא מבקש כסף"],
    // תחנות 5 עד 8
    w5b:["למה ינשוף יכול לצוד עכבר שמתחת לשלג?","כי הוא שומע מצוין","כי הוא גדול מאוד","כי הוא חופר בשלג"],
    w5e:["מה מצב הרוח בשיר?","שמח וצוהל","עצוב","כועס"],
    w6a:["מה אפשר להבין על השכנה?","היא אדיבה ורוצה לעזור","היא כועסת","היא לא מכירה אותה"],
    w6b:["למה כתוב בסוף 'good things take time'?","כי הצמח לא יצמח מיד וצריך סבלנות","כי צריך לקנות עציץ גדול","כי הזרע מת"],
    b6b:["מה היה קורה לגוף אם לא היה רועד כשקר מאוד?","היה לו קשה להתחמם","הוא היה מתחמם מהר","הוא היה מתחיל להזיע"],
    w7c:["למה מומלץ לכבות מסכים לפני השינה?","כדי שיהיה קל יותר לישון טוב","כי המסכים מתחממים","כי המסכים עולים כסף"],
    b7a:["למה המטייל החזיק את המעיל חזק יותר כשהרוח נשבה?","כי הוא הרגיש קר ורצה להתחמם","כי הוא רצה שהרוח תנצח","כי המעיל היה קל מדי"],
    w8b:["מה כנראה יקרה אם ערים ייבנו בלי צמחים בכלל?","יהיה חם יותר ופחות מקום לחיות","יהיה קר יותר","יהיו יותר חרקים וציפורים"],
    w8f:["מה הילדה מרגישה בסוף השיר?","רגועה ובטוחה","מפחדת","כועסת"],
    b8b:["אור מהשמש מגיע אלינו תוך שמונה דקות. מה אפשר להבין?","שהשמש רחוקה מאוד מאיתנו","שהשמש קרובה מאוד","שהאור איטי"],
    // תחנות 9 עד 10
    a9b:["למה מכסים את המחבת בסוף?","כדי שהביצים יתבשלו","כדי שהרוטב יתקרר","כדי שהלחם יתחמם"],
    c9c:["מה כדאי לעשות עם לחם שנשאר אחרי יומיים?","להקפיא אותו","לשים אותו במקרר","לזרוק אותו מיד"],
    g9a:["למה הכותבת הרגישה הקלה ביום שישי?","כי הבעיות נפתרו והיא החלימה","כי היא יצאה לחופשה","כי היא קנתה מקרר חדש"],
    a10a:["מה היה קורה לעלים אם הימים לא היו מתקצרים?","הם היו נשארים ירוקים עוד זמן","הם היו נופלים מיד","הם היו הופכים לכחולים"],
    a10c:["מה כנראה יקרה ללב של אדם אחרי ריצה?","הוא יפעם מהר יותר","הוא יפעם לאט יותר","הוא יפסיק לפעום"],
    c10b:["למה חיסון עוזר למנוע מחלה?","כי הגוף כבר התאמן ויגיב מהר","כי הוא הורג את כל החיידקים בעולם","כי הוא מחליף את מערכת החיסון"],
    c10c:["מה אפשר להבין על הילה?","היא רוצה להתחיל ללמוד אנגלית ובודקת אם הקורס מתאים","היא כבר מורה לאנגלית","היא רוצה לבטל את הקורס"],
    c10d:["למה אנשים לא שמים לב לאסלה מטפטפת?","כי הטפטוף איטי ושקט","כי היא מתקלקלת רק בלילה","כי המים לא יוצאים ממנה"],
    // תחנה 12
    c12e:["Why does the writer say that few individuals traveled the entire distance?","Because goods passed from one trader to the next","Because the road was closed","Because silk was too heavy"],
    c12g:["What can be inferred about growing food in cities?","Expensive land makes it harder to compete with farms","It is always cheaper than farming","It needs no space at all"],
    g12a:["Why might self-reports about happiness be unreliable?","People may answer differently depending on how they feel that day","People always lie on purpose","Surveys have too many questions"],
    // תחנה 0.5
    pt1:["למה הקרפדה קפצה בחזרה לכביש?","כי הבינה שזה פיתיון ומלכודת","כי רצתה לאכול את הלחם","כי נגמרו המים"],
    pt2:["איך אפשר לדעת שמג ופיט חברים?","הם נפגשים ועושים הרבה דברים יחד","הם רבים","הם לא מכירים"],
    pt3:["למה ניל כתב שכדאי לקחת ברדס?","כי אולי ירד גשם","כי חם מאוד","כי יש שלג"],
    pt4:["מה אפשר להבין על ג'ו?","הוא רוצה לפנק את פיי באוכל ובתה","הוא כועס על פיי","הוא לא רוצה לחלוק"],
    pt5:["מה אפשר להבין על גן החיות?","אפשר לעשות בו הרבה דברים נעימים","הוא מפחיד","הוא סגור"],
    pt6:["למה כתוב 'It is a good deal'?","כי זה משתלם","כי זה יקר מאוד","כי זה רק לילדים"]
  };
  const RELABEL = {"הבנת מילה":"מילה","מוסר השכל":"רעיון"};
  (window.TEXTS||[]).forEach(t => {
    if(!t.q) return;
    t.q.forEach(q => { if(RELABEL[q[0]]) q[0] = RELABEL[q[0]]; });
    const x = INF[t.id];
    if(x && !t.q.some(q => q[0] === "הסקה")) t.q.push(["הסקה", x[0], [x[1], x[2], x[3]], 0]);
  });
})();
;
/* ---- js/data/texts-question-types.js ---- */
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
;
/* ---- js/data/texts-everyday-a.js ---- */
/* שלב 3.4: טקסטים יומיומיים, חלק א: תפריט, מערכת שעות, שלט והוראות. כל סוג בשלוש רמות (w=6, 9, 11).
   מבנה כמו בשאר הטקסטים: s = [משפט עם / בין חלקים, תרגום], q = [סוג, שאלה, [נכונה, שגויה, שגויה], 0, (מספר משפט-הוכחה)], gl = מילון.
   שאלת נכון/לא נכון: התשובה במקום הרביעי (0 = נכון, 1 = לא נכון), ובחמישי מספר המשפט שמראה אותה (מ-0). */
window.TEXT_TYPES = Object.assign(window.TEXT_TYPES||{}, {menu:["🍽️","תפריט"],schedule:["🗓️","מערכת שעות"],sign:["🪧","שלט והוראות"]});
window.TEXTS = (window.TEXTS||[]).concat([
/* ---------- תפריט ---------- */
{id:"dm6",w:6,type:"menu",t:"Today's Lunch Menu",he:"תפריט ארוחת הצהריים להיום",
 gl:{shekels:"שקלים",fresh:"טרי",meal:"ארוחה",waiter:"מלצר",nuts:"אגוזים",cheese:"גבינה",juice:"מיץ"},
 s:[["Today's / lunch menu.","תפריט ארוחת הצהריים להיום."],["Soup / with bread: / 15 shekels.","מרק עם לחם: 15 שקלים."],["Pasta / with cheese: / 28 shekels.","פסטה עם גבינה: 28 שקלים."],["Chicken / with rice: / 35 shekels.","עוף עם אורז: 35 שקלים."],["A fresh salad / is free / with every meal.","סלט טרי בחינם עם כל ארוחה."],["Drinks: / water, / juice / or milk.","שתייה: מים, מיץ או חלב."],["A small drink / costs / 6 shekels.","שתייה קטנה עולה 6 שקלים."],["There are no nuts / in the pasta.","אין אגוזים בפסטה."],["Ask / the waiter / if you need help.","אפשר לשאול את המלצר אם צריך עזרה."]],
 q:[["רעיון","מה הטקסט הזה?",["תפריט של ארוחת צהריים","מודעה למכירת אוכל","מתכון לפסטה"],0],["פרט","כמה עולה פסטה עם גבינה?",["28 שקלים","15 שקלים","35 שקלים"],0],["פרט","מה מקבלים בחינם עם כל ארוחה?",["סלט טרי","מרק","שתייה"],0],["הסקה","נועם מזמין מרק עם לחם ושתייה קטנה. כמה הוא ישלם?",["21 שקלים","15 שקלים","28 שקלים"],0],["נכון/לא","הסלט עולה 6 שקלים.",["נכון","לא נכון"],1,4]]},
{id:"dm9",w:9,type:"menu",t:"Weekend Brunch",he:"ארוחת בוקר מאוחרת בסוף השבוע",
 gl:{brunch:"ארוחת בוקר מאוחרת",vegan:"טבעוני",allergies:"אלרגיות",refillable:"אפשר למלא שוב",tips:"טיפים",pancakes:"פנקייקים",served:"מוגש"},
 s:[["Welcome / to Green Corner Café!","ברוכים הבאים לבית הקפה גרין קורנר!"],["Our weekend brunch / is served / from nine to twelve.","ארוחת הבוקר המאוחרת שלנו מוגשת בסוף השבוע מתשע עד שתיים עשרה."],["The Garden Plate: / two eggs, / fresh vegetables, / and warm bread / for 42 shekels.","צלחת הגן: שתי ביצים, ירקות טריים ולחם חם ב-42 שקלים."],["The Sweet Plate: / pancakes / with honey / and fruit / for 38 shekels.","הצלחת המתוקה: פנקייקים עם דבש ופירות ב-38 שקלים."],["Vegetarian / and vegan dishes / are marked / with a small leaf.","מנות צמחוניות וטבעוניות מסומנות בעלה קטן."],["Please tell us / about any allergies / before you order.","בבקשה ספרו לנו על אלרגיות לפני שאתם מזמינים."],["Coffee and tea / are refillable, / so ask for more / at no extra cost.","קפה ותה אפשר למלא שוב, אז אפשר לבקש עוד בלי תשלום נוסף."],["Tips / are not included / in the price.","טיפים לא כלולים במחיר."]],
 q:[["רעיון","למי מיועד הטקסט?",["ללקוחות של בית קפה","לעובדים חדשים","למי שרוצה לקנות בית"],0],["פרט","עד איזו שעה מגישים את הארוחה?",["שתים עשרה","תשע","ארבע"],0],["מילה","'refillable' פירושו...",["אפשר למלא שוב","יקר מאוד","חם מאוד"],0],["הסקה","שרה ודן מזמינים צלחת אחת מכל סוג. כמה זה עולה בלי טיפ?",["80 שקלים","42 שקלים","76 שקלים"],0],["הסקה","טל לא אוכלת בשר. מה כדאי לה לחפש בתפריט?",["מנות עם סימן של עלה קטן","מנות עם דבש ושמן זית","מנות יקרות שהשף ממליץ עליהן"],0],["נכון/לא","הטיפ כלול במחיר.",["נכון","לא נכון"],1,7]]},
{id:"dm11",w:11,type:"menu",t:"A Seasonal Tasting Menu",he:"תפריט טעימות עונתי",
 gl:{seasonal:"עונתי",courses:"מנות (בארוחה)",ingredients:"מרכיבים",pairing:"התאמת יין",fee:"תשלום",shellfish:"פירות ים",labeled:"מסומן",reservations:"הזמנות",cancelled:"מבוטל"},
 s:[["Tonight, / our chef / offers / a seasonal tasting menu / with five courses.","הערב השף שלנו מציע תפריט טעימות עונתי עם חמש מנות."],["Every dish / is prepared / with ingredients / from local farms.","כל מנה מוכנה ממרכיבים מחוות מקומיות."],["The menu / changes / each month, / according to / what is in season.","התפריט משתנה בכל חודש, לפי מה שבעונה."],["Guests / may choose / a wine pairing / for an additional fee.","אורחים יכולים לבחור התאמת יין בתשלום נוסף."],["Dishes / that contain / nuts / or shellfish / are clearly labeled.","מנות שמכילות אגוזים או פירות ים מסומנות בבירור."],["A service charge / of twelve percent / is added / for groups / of six or more.","תוספת שירות של שנים עשר אחוז מתווספת לקבוצות של שישה אנשים ומעלה."],["Reservations / are required, / and can be cancelled / up to 24 hours / in advance.","נדרשת הזמנה מראש, ואפשר לבטל עד 24 שעות מראש."]],
 q:[["מילה","'seasonal' פירושו...",["תלוי בעונה","יקר מאוד","מהיר"],0],["פרט","עד מתי אפשר לבטל הזמנה?",["עד 24 שעות מראש","עד שעה מראש","אי אפשר לבטל"],0],["הסקה","למה התפריט משתנה בכל חודש?",["כי הוא מבוסס על מה שגדל בעונה","כי השף משתעמם מאותן מנות","כי המחירים של המצרכים עולים כל חודש"],0],["הסקה","קבוצה של שבעה אנשים באה לאכול. מה כנראה יהיה בחשבון?",["תוספת של אחוזי שירות","מנה בחינם לכל הקבוצה","הנחה גדולה על כל החשבון"],0],["נכון/לא","היין כלול במחיר התפריט.",["נכון","לא נכון"],1,3]]},
/* ---------- מערכת שעות ---------- */
{id:"ds6",w:6,type:"schedule",t:"My Week at School",he:"השבוע שלי בבית הספר",
 gl:{math:"חשבון",art:"אמנות",science:"מדעים",music:"מוזיקה",noon:"צהריים",trip:"טיול"},
 s:[["Monday: / math / at eight, / art / at ten.","יום שני: חשבון בשמונה, אמנות בעשר."],["Tuesday: / English / at eight, / sports / at eleven.","יום שלישי: אנגלית בשמונה, ספורט באחת עשרה."],["Wednesday: / science / at nine, / music / at twelve.","יום רביעי: מדעים בתשע, מוזיקה בשתים עשרה."],["Thursday: / a trip / to the zoo / with the class.","יום חמישי: טיול לגן החיות עם הכיתה."],["Friday: / we finish / early, / at noon.","יום שישי: מסיימים מוקדם, בצהריים."],["On Saturday / I rest / and read / a book.","בשבת אני נח וקורא ספר."]],
 q:[["פרט","מתי יש אמנות?",["ביום שני בעשר","ביום שלישי בשמונה","ביום שישי בצהריים"],0],["פרט","מה עושים ביום חמישי?",["טיול לגן החיות","שיעור מוזיקה","שיעור חשבון"],0],["הסקה","באיזה יום מסיימים הכי מוקדם?",["ביום שישי","ביום שני","ביום חמישי"],0],["הסקה","ביום שלישי, מה בא קודם?",["אנגלית","ספורט","מדעים"],0],["נכון/לא","שיעור מוזיקה הוא ביום רביעי.",["נכון","לא נכון"],0,2]]},
{id:"ds9",w:9,type:"schedule",t:"Gym Class Timetable",he:"מערכת שעות של חדר כושר",
 gl:{timetable:"מערכת שעות",yoga:"יוגה",spinning:"ספינינג",beginners:"מתחילים",book:"להזמין מקום",cancel:"לבטל",join:"להצטרף"},
 s:[["Welcome / to FitLife Gym.","ברוכים הבאים לחדר הכושר פיטלייף."],["Morning yoga / is on Monday, / Wednesday / and Friday / at seven.","יוגה בבוקר בימי שני, רביעי ושישי בשבע."],["Spinning / is on Tuesday / and Thursday / at six / in the evening.","ספינינג בימי שלישי וחמישי בשש בערב."],["The pool / is open / every day / from six / until ten.","הבריכה פתוחה כל יום משש עד עשר."],["Classes / for beginners / start / at eight / on Saturday morning.","שיעורים למתחילים מתחילים בשמונה בשבת בבוקר."],["Please / book your place / online / at least / one hour / before the class.","בבקשה הזמינו מקום באינטרנט לפחות שעה לפני השיעור."],["If you cannot come, / cancel / early, / so that / someone else / can join.","אם אי אפשר להגיע, מבטלים מוקדם כדי שמישהו אחר יוכל להצטרף."]],
 q:[["פרט","מה יש ביום שלישי בשש בערב?",["ספינינג","יוגה","שיעור למתחילים"],0],["פרט","כמה זמן מראש צריך להזמין מקום?",["לפחות שעה","יומיים","חודש"],0],["הסקה","רון רוצה ללכת לשיעור אחרי העבודה בשש בערב. מה מתאים לו?",["ספינינג בשלישי או בחמישי","יוגה ביום שישי","שיעור למתחילים בשבת"],0],["הסקה","למה מבקשים לבטל מוקדם?",["כדי שמישהו אחר יוכל להצטרף","כי זה עולה כסף למארגנים","כי החדר נסגר לשיפוץ בסוף החודש"],0],["נכון/לא","הבריכה סגורה בימי שישי.",["נכון","לא נכון"],1,3]]},
{id:"ds11",w:11,type:"schedule",t:"Conference Program",he:"תוכנית כנס",
 gl:{conference:"כנס",parallel:"מקבילות",workshops:"סדנאות",panel:"פאנל",participants:"משתתפים",reception:"קבלת פנים",in_advance:"מראש",entrance:"כניסה"},
 s:[["The annual education conference / opens / at nine / with a welcome speech.","כנס החינוך השנתי נפתח בתשע בנאום פתיחה."],["At ten, / two parallel workshops / begin: / one on technology in class, / and one on teaching reading.","בעשר מתחילות שתי סדנאות מקבילות: אחת על טכנולוגיה בכיתה ואחת על הוראת קריאה."],["Lunch / is served / between twelve / and one thirty.","ארוחת צהריים מוגשת בין שתים עשרה לאחת וחצי."],["After lunch, / a panel of teachers / will discuss / the challenges / of large classes.","אחרי הצהריים פאנל של מורים ידון באתגרים של כיתות גדולות."],["Participants / are invited / to submit questions / in advance / through the website.","המשתתפים מוזמנים לשלוח שאלות מראש דרך האתר."],["The final session / ends / at four, / followed by / a short reception.","המושב האחרון מסתיים בארבע, ואחריו קבלת פנים קצרה."],["Please note / that the schedule / may change; / updates / will be posted / at the entrance.","שימו לב שהלוח עשוי להשתנות. עדכונים יפורסמו בכניסה."]],
 q:[["מילה","'parallel workshops' פירושו סדנאות ש...",["מתקיימות באותו זמן","מתקיימות בזו אחר זו","מתקיימות רק בבוקר"],0],["פרט","מתי מסתיים המושב האחרון?",["בארבע","בתשע","באחת וחצי"],0],["הסקה","מורה מתעניינת גם בטכנולוגיה וגם בהוראת קריאה. מה הבעיה?",["שתי הסדנאות מתקיימות באותו זמן","הסדנאות יקרות מדי בשביל מורה","הכנס נגמר מוקדם ולא מספיק זמן לשתיהן"],0],["הסקה","איפה אפשר לבדוק אם התוכנית השתנתה?",["בכניסה","בסוף הכנס","בבית"],0],["נכון/לא","הכנס נפתח בנאום פתיחה.",["נכון","לא נכון"],0,0]]},
/* ---------- שלט והוראות ---------- */
{id:"dg6",w:6,type:"sign",t:"Signs at the Pool",he:"שלטים בבריכה",
 gl:{shower:"להתקלח",glass:"זכוכית",adult:"מבוגר",closes:"נסגרת",near:"ליד"},
 s:[["Signs / at the pool:","שלטים בבריכה:"],["Walk, / do not run, / near the water.","הולכים ולא רצים ליד המים."],["Shower / before / you swim.","מתקלחים לפני שנכנסים לשחות."],["No food / or glass / at the pool.","אין אוכל ואין זכוכית בבריכה."],["Children / must / swim / with an adult.","ילדים חייבים לשחות עם מבוגר."],["The pool / closes / at eight.","הבריכה נסגרת בשמונה."]],
 q:[["רעיון","מה הטקסט הזה?",["שלטים עם כללים בבריכה","מודעה על שיעורי שחייה","סיפור על ילד"],0],["פרט","מתי הבריכה נסגרת?",["בשמונה","בשש","בעשר"],0],["הסקה","למה אסור להביא זכוכית לבריכה?",["כי היא יכולה להישבר ולפגוע","כי היא כבדה ולא נוחה לשאת","כי היא יקרה ולא כדאי לאבד אותה"],0],["הסקה","ילד בן חמש רוצה לשחות לבד. מה עונים לו?",["צריך לשחות עם מבוגר","אפשר, בשמחה, בלי להשגיח עליו","רק בשעה שמונה בבוקר"],0],["נכון/לא","מותר לרוץ ליד המים.",["נכון","לא נכון"],1,1]]},
{id:"dg9",w:9,type:"sign",t:"Library Rules",he:"כללי הספרייה",
 gl:{borrow:"לשאול (ספר)",return:"להחזיר",fine:"קנס",silence:"שקט",librarian:"ספרנית",silent:"שקט (מצב שקט)"},
 s:[["Welcome / to the city library.","ברוכים הבאים לספרייה העירונית."],["You can borrow / up to five books / for three weeks.","אפשר לשאול עד חמישה ספרים לשלושה שבועות."],["Please / return books / on time, / or you will pay / a small fine.","בבקשה החזירו ספרים בזמן, אחרת תשלמו קנס קטן."],["Silence / is requested / in the reading room.","מבקשים לשמור על שקט בחדר הקריאה."],["Mobile phones / should be set / to silent.","יש להעביר טלפונים ניידים למצב שקט."],["Computers / may be used / for one hour / each day.","אפשר להשתמש במחשבים שעה אחת בכל יום."],["Ask / the librarian / if you need / any help.","אפשר לשאול את הספרנית אם צריך עזרה."]],
 q:[["פרט","כמה ספרים אפשר לשאול?",["עד חמישה","עד שניים","עד עשרה"],0],["פרט","כמה זמן אפשר להשתמש במחשב ביום?",["שעה","יום שלם","חמש דקות"],0],["הסקה","מה יקרה למי שמחזיר ספר באיחור?",["ישלם קנס קטן","לא יוכל לחזור לספרייה","יקבל ספר נוסף"],0],["הסקה","למה צריך להעביר את הטלפון למצב שקט?",["כדי לא להפריע לאחרים","כדי לחסוך סוללה","כי הטלפון שבור"],0],["נכון/לא","אפשר לשאול ספרים לחודש שלם.",["נכון","לא נכון"],1,1]]},
{id:"dg11",w:11,type:"sign",t:"Notice to Residents",he:"הודעה לדיירים",
 gl:{residents:"דיירים",maintenance:"תחזוקה",elevators:"מעליות",expected:"צפוי",period:"תקופה",inconvenience:"אי נוחות",patience:"סבלנות",contact:"ליצור קשר"},
 s:[["Dear residents, / please note / that maintenance work / on the elevators / will take place / next week.","דיירים יקרים, שימו לב שעבודות תחזוקה במעליות יתקיימו בשבוע הבא."],["The work / will begin / on Monday morning / and is expected / to last / three days.","העבודה תתחיל ביום שני בבוקר וצפויה להימשך שלושה ימים."],["During this period, / the elevators / will be out of service, / so please use / the stairs.","בתקופה זו המעליות לא יפעלו, ולכן אנא השתמשו במדרגות."],["Residents / who have difficulty / climbing stairs / should contact / the building manager / in advance.","דיירים שקשה להם לעלות במדרגות מתבקשים לפנות מראש למנהל הבניין."],["We apologize / for any inconvenience, / and thank you / for your patience.","אנו מתנצלים על אי הנוחות ומודים על הסבלנות."]],
 q:[["רעיון","מה מטרת ההודעה?",["להודיע שהמעליות לא יפעלו כמה ימים","להזמין את הדיירים לחגיגה בבניין","לדרוש תשלום עבור תיקון המעליות"],0],["פרט","כמה ימים צפויה העבודה להימשך?",["שלושה","שבעה","יום אחד"],0],["הסקה","זקנה גרה בקומה העשירית וקשה לה ללכת. מה עליה לעשות?",["לפנות מראש למנהל הבניין","לחכות בבית בלי לספר","לעבור דירה"],0],["מילה","'inconvenience' פירושו...",["אי נוחות","תשלום","מתנה"],0],["נכון/לא","המעליות ימשיכו לפעול כרגיל.",["נכון","לא נכון"],1,2]]}
]);
;
/* ---- js/data/texts-everyday-b.js ---- */
/* שלב 3.4: טקסטים יומיומיים, חלק ב: הודעה בטלפון ומודעה באפליקציה. כל סוג בשלוש רמות (w=6, 9, 11).
   מבנה: כמו texts-everyday-a.js. הודעות הן שיחת צ'אט, ולכן כל שורה מתחילה בשם הכותב. */
window.TEXT_TYPES = Object.assign(window.TEXT_TYPES||{}, {message:["📱","הודעה בטלפון"],phonead:["📲","מודעה באפליקציה"]});
window.TEXTS = (window.TEXTS||[]).concat([
/* ---------- הודעה בטלפון ---------- */
{id:"dp6",w:6,type:"message",t:"A Message from Mia",he:"הודעה ממיה",
 gl:{keys:"מפתחות",forgot:"שכחתי",minutes:"דקות",tea:"תה"},
 s:[["Mia: / Hi Dan! / Are you home?","מיה: היי דן! אתה בבית?"],["Dan: / Yes, / I am. / What's up?","דן: כן, אני. מה קורה?"],["Mia: / I forgot / my keys / at school.","מיה: שכחתי את המפתחות שלי בבית הספר."],["Dan: / No problem! / I can open / the door.","דן: אין בעיה! אני יכול לפתוח את הדלת."],["Mia: / Thanks! / I will be there / in ten minutes.","מיה: תודה! אני אהיה שם בעוד עשר דקות."],["Dan: / OK. / I will make / some tea.","דן: בסדר. אני אכין קצת תה."]],
 q:[["רעיון","למה מיה כותבת לדן?",["היא בלי מפתחות ורוצה שיפתח לה","היא רוצה להזמין אותו למסיבה","היא רוצה לשאול על שיעורי בית"],0],["פרט","בעוד כמה זמן מיה תגיע?",["עשר דקות","שעה","חמש דקות"],0],["הסקה","מה אפשר להבין על דן?",["הוא אדיב ועוזר","הוא כועס","הוא לא בבית"],0],["נכון/לא","מיה שכחה את התיק בבית הספר.",["נכון","לא נכון"],1,2]]},
{id:"dp9",w:9,type:"message",t:"Changing Plans",he:"משנים תוכניות",
 gl:{sorry:"מצטערת",happened:"קרה",instead:"במקום זה",perfect:"מושלם",check:"לבדוק",sick:"חולה",get_well:"החלמה מהירה"},
 s:[["Noa: / Hi Tal, / I am sorry, / but I cannot come / to the movie tonight.","נועה: היי טל, אני מצטערת, אבל אני לא יכולה לבוא לסרט הערב."],["Tal: / Oh no! / What happened?","טל: אוי לא! מה קרה?"],["Noa: / My sister / is sick, / and my parents / are at work.","נועה: אחותי חולה, וההורים שלי בעבודה."],["Tal: / I understand. / Should we / go tomorrow / instead?","טל: אני מבין. אולי נלך מחר במקום?"],["Noa: / Tomorrow / is perfect! / I will check / the time online.","נועה: מחר זה מושלם! אבדוק את השעה באינטרנט."],["Tal: / Great. / Tell your sister / to get well soon!","טל: מעולה. תגידי לאחותך החלמה מהירה!"]],
 q:[["רעיון","על מה ההודעות?",["שינוי תוכנית לסרט","קניית כרטיסים","שיעורי בית"],0],["פרט","למה נועה לא יכולה לבוא?",["אחותה חולה וההורים בעבודה","היא עייפה מאוד ורוצה לנוח בבית","היא איבדה את הכרטיס לסרט"],0],["הסקה","מה אפשר להבין על נועה?",["היא נשארת עם אחותה כי אין מי שישגיח","היא לא אוהבת סרטים ולכן לא באה","היא כועסת על טל ולא רוצה לראות אותה"],0],["הסקה","מה טל מרגיש לגבי השינוי?",["הוא מבין ומציע פתרון","הוא נעלב","הוא מבטל את הכול"],0],["נכון/לא","הם מחליטים ללכת לסרט מחר.",["נכון","לא נכון"],0,4]]},
{id:"dp11",w:11,type:"message",t:"A Message to the Landlord",he:"הודעה לבעל הדירה",
 gl:{landlord:"בעל דירה",heating:"חימום",technician:"טכנאי",repair:"תיקון",appreciate:"להעריך",available:"פנוי",arrive:"להגיע",advance:"מראש"},
 s:[["Dear Mr. Cohen,","מר כהן היקר,"],["I am writing / about / the heating / in the apartment, / which has stopped working / since Monday.","אני כותבת לגבי החימום בדירה, שהפסיק לעבוד מאז יום שני."],["Because / the weather / is getting colder, / I would appreciate / a quick repair.","מכיוון שמזג האוויר נעשה קר יותר, אודה על תיקון מהיר."],["I am available / every afternoon / after four, / so a technician / could come / any day.","אני פנויה בכל אחר צהריים אחרי ארבע, כך שטכנאי יכול להגיע בכל יום."],["Please / let me know / when / he plans / to arrive.","אנא עדכן אותי מתי הוא מתכנן להגיע."],["Thank you / in advance, / Yael Levi","תודה מראש, יעל לוי"]],
 q:[["רעיון","למה יעל כותבת?",["כדי לבקש תיקון של החימום","כדי לבטל את החוזה","כדי להזמין אותו לביקור"],0],["פרט","מאיזה יום החימום לא עובד?",["מיום שני","מיום שישי","מאתמול בערב"],0],["הסקה","למה היא כותבת שמזג האוויר נעשה קר יותר?",["כדי להסביר שהתיקון דחוף","כדי להתלונן על החורף","כי היא אוהבת קור"],0],["מבנה","מה מטרת המשפט 'I am available every afternoon after four'?",["לעזור לתאם מתי הטכנאי יגיע","לבקש הנחה","לספר על העבודה שלה"],0],["נכון/לא","יעל פנויה בכל בוקר.",["נכון","לא נכון"],1,3]]},
/* ---------- מודעה באפליקציה ---------- */
{id:"da6",w:6,type:"phonead",t:"Bike for Sale",he:"אופניים למכירה",
 gl:{sale:"מכירה",shape:"מצב",price:"מחיר",message:"הודעה",near:"ליד"},
 s:[["Bike / for sale!","אופניים למכירה!"],["It is red / and in good shape.","הם אדומים ובמצב טוב."],["I used it / for two years.","השתמשתי בהם שנתיים."],["The price / is 300 shekels.","המחיר הוא 300 שקלים."],["You can see it / near / the school / after four.","אפשר לראות אותם ליד בית הספר אחרי ארבע."],["Send me / a message / if you like it.","שלחו לי הודעה אם אהבתם."]],
 q:[["רעיון","מה מוכרים?",["אופניים","מכונית","שולחן"],0],["פרט","מה צבע האופניים?",["אדום","כחול","ירוק"],0],["הסקה","המוכר משתמש באופניים שנתיים. מה זה אומר?",["הם לא חדשים","הם חדשים לגמרי","הם שבורים"],0],["הסקה","מה עושים אם רוצים לקנות?",["שולחים הודעה","מגיעים בלילה","ממתינים שנתיים"],0],["נכון/לא","המחיר הוא 300 שקלים.",["נכון","לא נכון"],0,3]]},
{id:"da9",w:9,type:"phonead",t:"Room for Rent",he:"חדר להשכרה",
 gl:{rent:"שכירות / להשכיר",bright:"מואר",including:"כולל",shared:"משותף",allowed:"מותר",interested:"מתעניין",quiet:"שקט"},
 s:[["Room / for rent / in a quiet / apartment / near the beach.","חדר להשכרה בדירה שקטה ליד החוף."],["The room / is bright / and has / a large window.","החדר מואר ויש בו חלון גדול."],["The rent / is 2,400 shekels / a month, / including / water / and internet.","השכירות היא 2,400 שקלים בחודש, כולל מים ואינטרנט."],["There are / two other students / in the apartment, / and the kitchen / is shared.","בדירה יש עוד שני סטודנטים, והמטבח משותף."],["Pets / are not allowed.","חיות מחמד אסורות."],["If you are interested, / call Ron / any evening / after seven.","אם אתם מעוניינים, התקשרו לרון בכל ערב אחרי שבע."]],
 q:[["פרט","כמה עולה השכירות בחודש?",["2,400 שקלים","240 שקלים","4,200 שקלים"],0],["פרט","מה כלול בשכירות?",["מים ואינטרנט","חשמל וארוחות","רק חשמל"],0],["הסקה","דנה גרה עם כלב. האם החדר מתאים לה?",["לא, חיות מחמד אסורות","כן, בטח","כן, אבל רק בקיץ"],0],["הסקה","מה אפשר להבין על הדירה?",["גרים בה כמה סטודנטים ביחד","גר בה אדם אחד בלבד","היא ריקה ומחכה לדיירים חדשים"],0],["נכון/לא","המטבח בדירה שייך רק לשוכר החדר.",["נכון","לא נכון"],1,3]]},
{id:"da11",w:11,type:"phonead",t:"Language Exchange",he:"החלפת שפות",
 gl:{partner:"שותף",native:"דובר שפת אם",improve:"לשפר",exchange:"תמורת זאת",conversation:"שיחה",necessary:"הכרחי",attitude:"גישה",patience:"סבלנות"},
 s:[["Looking / for a language partner!","מחפש שותף ללימוד שפה!"],["I am a native speaker / of Spanish, / and I would like / to improve / my Hebrew.","אני דובר ספרדית שפת אם, ואשמח לשפר את העברית שלי."],["In exchange, / I can help / you / practice / Spanish / conversation.","בתמורה אוכל לעזור לך לתרגל שיחה בספרדית."],["We could meet / once a week / at a café / or online.","אפשר להיפגש פעם בשבוע בבית קפה או באינטרנט."],["No experience / is necessary, / just / a friendly attitude / and patience.","לא צריך ניסיון, רק גישה ידידותית וסבלנות."],["If you are interested, / send me / a short message / about yourself.","אם זה מעניין אותך, שלח לי הודעה קצרה עליך."]],
 q:[["רעיון","מה הכותב מחפש?",["מישהו להחליף איתו שיעורי שפה","עבודה בחנות ספרים בעיר","דירה להשכרה ליד הים"],0],["מילה","'in exchange' פירושו...",["בתמורה","בקרוב","בסוף"],0],["הסקה","מי מתאים לכתוב לו?",["מי שדובר עברית ורוצה ללמוד ספרדית","מי שרוצה ללמוד צרפתית ולא יודע עברית","מי שמחפש עבודה במשרד בעיר"],0],["הסקה","מה חשוב יותר בהודעה, ניסיון או גישה טובה?",["גישה טובה וסבלנות","ניסיון רב של שנים רבות","תעודה מאוניברסיטה בשפות"],0],["נכון/לא","צריך ניסיון קודם כדי להצטרף.",["נכון","לא נכון"],1,4]]}
]);
;
/* ---- js/data/texts-dialogues.js ---- */
/* שלב 3.5: שמונה דיאלוגים בשמונה רמות (w=5 עד 12). כל שורה היא דובר אחד, ולכן כל שורה מתחילה בשם הדובר.
   מבנה: כמו texts-everyday-a.js. בתחנה 12 השאלות באנגלית, כמו בשאר הטקסטים שלה. */
window.TEXTS = (window.TEXTS||[]).concat([
{id:"dl5",w:5,type:"talk",t:"At the Doctor",he:"אצל הרופא",
 gl:{throat:"גרון",cough:"שיעול",cold:"הצטננות",medicine:"תרופה",honey:"דבש",rest:"מנוחה",sore:"כואב"},
 s:[["Dr. Lee: / Hello, Sam. / What is wrong?","ד״ר לי: שלום סם. מה קרה?"],["Sam: / I have a sore throat / and a cough.","סם: יש לי כאב גרון ושיעול."],["Dr. Lee: / Open your mouth, / please. / Say ah.","ד״ר לי: תפתח את הפה, בבקשה. תגיד אה."],["Sam: / Ah.","סם: אה."],["Dr. Lee: / Your throat / is red. / You have a cold.","ד״ר לי: הגרון שלך אדום. הצטננת."],["Sam: / Do I need / medicine?","סם: אני צריך תרופה?"],["Dr. Lee: / No, / but drink / hot tea / with honey / and rest.","ד״ר לי: לא, אבל תשתה תה חם עם דבש ותנוח."],["Sam: / Can I go / to school / tomorrow?","סם: אפשר ללכת מחר לבית הספר?"],["Dr. Lee: / Stay home / for two days. / Then you can go.","ד״ר לי: תישאר בבית יומיים. אחר כך אפשר ללכת."],["Sam: / Thank you, / doctor!","סם: תודה, דוקטור!"]],
 q:[["רעיון","על מה השיחה?",["ביקור אצל הרופא כשחולים","קניית תרופה בבית מרקחת","טיול משפחתי בסוף השבוע"],0],["פרט","מה הרופא מייעץ לשתות?",["תה חם עם דבש","מיץ קר מהמקרר","חלב קר עם עוגיות"],0],["הסקה","האם סם יקבל תרופה?",["לא, הוא יקבל עצה לנוח ולשתות תה","כן, הוא יקבל הרבה תרופות חזקות","כן, הוא יקבל זריקה בזרוע"],0],["הסקה","מתי סם יחזור לבית הספר?",["אחרי יומיים","מחר","בעוד חודש"],0],["נכון/לא","לסם יש הצטננות.",["נכון","לא נכון"],0,4]]},
{id:"dl6",w:6,type:"talk",t:"Buying a Ticket",he:"קונים כרטיס",
 gl:{ticket:"כרטיס",return:"הלוך וחזור",platform:"רציף",leaves:"יוצאת",clerk:"פקיד"},
 s:[["Clerk: / Good morning! / How can I help?","פקיד: בוקר טוב! איך אפשר לעזור?"],["Lia: / I would like / two tickets / to Haifa, / please.","ליה: אני רוצה שני כרטיסים לחיפה, בבקשה."],["Clerk: / One way / or return?","פקיד: לכיוון אחד או הלוך וחזור?"],["Lia: / Return, / please.","ליה: הלוך וחזור, בבקשה."],["Clerk: / The next train / leaves / at ten past nine, / from platform three.","פקיד: הרכבת הבאה יוצאת בתשע ועשר מרציף שלוש."],["Lia: / How much / is it?","ליה: כמה זה עולה?"],["Clerk: / Twenty shekels / for each ticket. / Forty shekels / in all.","פקיד: עשרים שקלים לכל כרטיס. ארבעים שקלים בסך הכול."],["Lia: / Here you are. / Thank you!","ליה: בבקשה. תודה!"],["Clerk: / Have a nice trip!","פקיד: נסיעה נעימה!"]],
 q:[["רעיון","איפה השיחה מתרחשת?",["בתחנת רכבת","בבית ספר","בחנות בגדים"],0],["פרט","מאיזה רציף יוצאת הרכבת?",["שלוש","תשע","עשר"],0],["הסקה","כמה כרטיסים ליה קונה, ולמה זה עולה ארבעים שקלים?",["שני כרטיסים של עשרים שקלים","ארבעה כרטיסים של עשרה","כרטיס אחד יקר"],0],["נכון/לא","ליה קונה כרטיסים לכיוון אחד.",["נכון","לא נכון"],1,3]]},
{id:"dl7",w:7,type:"talk",t:"Asking for Directions",he:"שואלים איך מגיעים",
 gl:{directions:"הוראות הגעה",straight:"ישר",traffic:"רמזור",post:"דואר",hurry:"למהר",careful:"זהיר"},
 s:[["Tom: / Excuse me, / how do I get / to the post office?","טום: סליחה, איך מגיעים לדואר?"],["Woman: / Go straight / on this street / and turn left / at the traffic light.","אישה: ממשיכים ישר ברחוב הזה ופונים שמאלה ברמזור."],["Tom: / Is it far?","טום: זה רחוק?"],["Woman: / No, / about five minutes / on foot. / It is next to the bank.","אישה: לא, בערך חמש דקות ברגל. זה ליד הבנק."],["Tom: / Thank you / very much!","טום: תודה רבה!"],["Woman: / You are welcome. / Be careful, / it closes / at five.","אישה: בבקשה. שים לב, זה נסגר בחמש."],["Tom: / Oh! / Then I must hurry.","טום: אוי! אז אני חייב למהר."]],
 q:[["פרט","איפה פונים שמאלה?",["ברמזור","ליד הבנק","בדואר"],0],["פרט","כמה זמן ההליכה?",["בערך חמש דקות","שעה","עשר דקות"],0],["הסקה","למה טום אומר שהוא חייב למהר?",["כי הדואר נסגר בחמש","כי הוא רעב ורוצה לאכול משהו","כי יורד גשם והוא בלי מטרייה"],0],["הסקה","איך אפשר לזהות את הדואר?",["הוא ליד הבנק","הוא ליד הרמזור הראשון","הוא ליד בית הספר"],0],["נכון/לא","הדואר רחוק מאוד.",["נכון","לא נכון"],1,3]]},
{id:"dl8",w:8,type:"talk",t:"A Lost Phone",he:"טלפון שאבד",
 gl:{lost:"איבדתי",cover:"כיסוי",crack:"סדק",driver:"נהג",handed:"מסר",ID:"תעודה מזהה",check:"לבדוק"},
 s:[["Dana: / Excuse me, / I lost my phone / on the bus.","דנה: סליחה, איבדתי את הטלפון שלי באוטובוס."],["Clerk: / When / did this happen?","פקיד: מתי זה קרה?"],["Dana: / About an hour ago, / on bus number 18.","דנה: לפני בערך שעה, באוטובוס מספר 18."],["Clerk: / What does it / look like?","פקיד: איך הוא נראה?"],["Dana: / It is black, / with a blue cover / and a crack / in the corner.","דנה: הוא שחור, עם כיסוי כחול וסדק בפינה."],["Clerk: / Let me check. / Yes, / the driver / handed one in / ten minutes ago.","פקיד: תני לי לבדוק. כן, הנהג מסר אחד לפני עשר דקות."],["Dana: / That is wonderful! / Can I take it?","דנה: זה נהדר! אפשר לקחת אותו?"],["Clerk: / Of course, / but first / I need / to see your ID.","פקיד: כמובן, אבל קודם אני צריך לראות תעודה מזהה."],["Dana: / Here it is. / Thank you / so much!","דנה: הנה היא. תודה רבה!"]],
 q:[["רעיון","מה דנה רוצה?",["להחזיר טלפון שאבד","לקנות טלפון","לתקן טלפון"],0],["פרט","איך נראה הטלפון?",["שחור עם כיסוי כחול וסדק","לבן ושלם","אדום עם כיסוי ירוק"],0],["הסקה","למה הפקיד מבקש לראות תעודה מזהה?",["כדי לוודא שהטלפון שלה","כי זה חוק לכל קנייה","כדי לתת לה קנס"],0],["הסקה","מי מצא את הטלפון?",["הנהג של האוטובוס","הפקיד שעובד בתחנה המרכזית","דנה, החברה של סם"],0],["נכון/לא","הטלפון אבד לפני שבוע.",["נכון","לא נכון"],1,2]]},
{id:"dl9",w:9,type:"talk",t:"Booking a Table",he:"מזמינים שולחן",
 gl:{book:"להזמין",table:"שולחן",possible:"אפשרי",full:"מלא",vegetarian:"צמחוני",options:"אפשרויות",around:"בסביבות"},
 s:[["Host: / Good evening, / Olive Garden. / How can I help you?","מארח: ערב טוב, אוליב גרדן. איך אפשר לעזור?"],["Eli: / I would like / to book a table / for six people / on Friday.","אלי: אני רוצה להזמין שולחן לשישה אנשים ביום שישי."],["Host: / What time / would you like?","מארח: באיזו שעה תרצו?"],["Eli: / Around eight, / if possible.","אלי: בסביבות שמונה, אם אפשר."],["Host: / I am sorry, / eight is full. / Would half past seven / work?","מארח: אני מצטער, שמונה מלא. האם שבע וחצי מתאים?"],["Eli: / That is fine. / One of us / is vegetarian.","אלי: זה בסדר. אחד מאיתנו צמחוני."],["Host: / No problem. / We have / many options. / May I have your name?","מארח: אין בעיה. יש לנו הרבה אפשרויות. אפשר לקבל את השם?"],["Eli: / Eli Katz. / Thank you!","אלי: אלי כץ. תודה!"]],
 q:[["פרט","לכמה אנשים אלי מזמין שולחן?",["שישה","שמונה","שניים"],0],["פרט","באיזו שעה בסוף נקבע?",["שבע וחצי","שמונה","תשע"],0],["הסקה","למה אלי מזכיר שאחד מהם צמחוני?",["כדי לוודא שיהיו לו מה לאכול","כי הוא שואל על המחיר","כי הוא רוצה הנחה"],0],["נכון/לא","המסעדה מלאה בשעה שמונה.",["נכון","לא נכון"],0,4]]},
{id:"dl10",w:10,type:"talk",t:"A Job Interview",he:"ראיון עבודה",
 gl:{interview:"ראיון",strength:"חוזקה",patient:"סבלנית",experienced:"מנוסים",prefer:"מעדיפה",contact:"ליצור קשר",part_time:"במשרה חלקית"},
 s:[["Interviewer: / Thank you / for coming. / Please tell me / a little about yourself.","מראיינת: תודה שבאת. ספרי לי קצת על עצמך."],["Maya: / I study / education, / and I work / part time / at a school.","מאיה: אני לומדת חינוך, ועובדת במשרה חלקית בבית ספר."],["Interviewer: / Why / do you want / this job?","מראיינת: למה את רוצה את העבודה הזאת?"],["Maya: / I enjoy / working with children, / and I hope / to learn / from experienced teachers.","מאיה: אני נהנית לעבוד עם ילדים, ואני מקווה ללמוד ממורים מנוסים."],["Interviewer: / What is / your biggest strength?","מראיינת: מהי החוזקה הגדולה ביותר שלך?"],["Maya: / I am patient, / and I listen well.","מאיה: אני סבלנית, ואני מקשיבה היטב."],["Interviewer: / Can you work / on weekends?","מראיינת: האם את יכולה לעבוד בסופי שבוע?"],["Maya: / Yes, / but I would prefer / to finish / by six.","מאיה: כן, אבל הייתי מעדיפה לסיים עד שש."],["Interviewer: / Thank you. / We will contact you / next week.","מראיינת: תודה. ניצור איתך קשר בשבוע הבא."]],
 q:[["רעיון","מה סוג השיחה?",["ראיון עבודה","שיעור באוניברסיטה","שיחה בין חברות"],0],["פרט","מה מאיה אומרת שהיא טובה בו?",["היא סבלנית ומקשיבה","היא מהירה","היא מדברת הרבה"],0],["הסקה","מה אפשר להבין על מאיה?",["היא רוצה ללמוד ולעבוד עם ילדים","היא מחפשת עבודה זמנית בלבד","היא לא אוהבת ילדים"],0],["הסקה","האם מאיה מסרבת לעבוד בסופי שבוע?",["לא, אבל היא מעדיפה לסיים עד שש","כן, היא לא תעבוד בסופי שבוע בשום אופן","היא לא ענתה בכלל על השאלה"],0],["נכון/לא","המראיינת תיצור קשר בשבוע הבא.",["נכון","לא נכון"],0,8]]},
{id:"dl11",w:11,type:"talk",t:"Returning a Shirt",he:"מחזירים חולצה",
 gl:{receipt:"קבלה",exchange:"להחליף",exception:"חריג",refund:"החזר כספי",manager:"מנהל",unfortunately:"לצערי",within:"בתוך"},
 s:[["Customer: / Hello, / I bought this shirt / last week, / but it is too small.","לקוחה: שלום, קניתי את החולצה הזאת בשבוע שעבר, אבל היא קטנה מדי."],["Clerk: / I am sorry / to hear that. / Do you have / the receipt?","מוכר: אני מצטער לשמוע. יש לך קבלה?"],["Customer: / Yes, / here it is.","לקוחה: כן, הנה היא."],["Clerk: / Thank you. / Unfortunately, / we can only exchange / items / within seven days.","מוכר: תודה. לצערי אפשר להחליף מוצרים רק בתוך שבעה ימים."],["Customer: / But I only / bought it / eight days ago!","לקוחה: אבל קניתי אותה רק לפני שמונה ימים!"],["Clerk: / Let me / speak with / the manager.","מוכר: תני לי לדבר עם המנהלת."],["Manager: / In this case, / we can make / an exception. / Would you like / a refund / or a larger size?","מנהלת: במקרה הזה אפשר לעשות חריגה. האם תרצי החזר כספי או מידה גדולה יותר?"],["Customer: / A larger size, / please. / Thank you / for your help.","לקוחה: מידה גדולה יותר, בבקשה. תודה על העזרה."]],
 q:[["פרט","כמה ימים עברו מאז הקנייה?",["שמונה","שבעה","שלושה"],0],["הסקה","למה בהתחלה אי אפשר להחליף את החולצה?",["כי עברו יותר משבעה ימים","כי אין לה קבלה מהחנות","כי החולצה בלויה ולא כדאי להחליף"],0],["מילה","'exception' פירושו...",["מקרה חריג שבו לא פועלים לפי הכלל","כלל קבוע שאין ממנו יוצא מן הכלל","קנס שמשלמים כשמאחרים"],0],["הסקה","מה הלקוחה בוחרת בסוף?",["מידה גדולה יותר","החזר כספי","לא לקחת כלום"],0],["נכון/לא","המוכר מחליט לבד לעשות חריגה.",["נכון","לא נכון"],1,5]]},
{id:"dl12",w:12,type:"talk",t:"Two Opinions About Homework",he:"שתי דעות על שיעורי בית",
 gl:{useful:"שימושי",practise:"לתרגל",partly:"בחלקו",material:"חומר לימוד",assignments:"משימות",reasonable:"סביר",compromise:"פשרה",quality:"איכות",quantity:"כמות",feedback:"משוב",workload:"עומס עבודה"},
 s:[["Ron: / I think / homework / is useful / because / it helps students / practise / what they learned.","רון: אני חושב ששיעורי בית שימושיים כי הם עוזרים לתלמידים לתרגל את מה שלמדו."],["Shira: / I partly / agree, / but too much homework / leaves / no time / to rest.","שירה: אני מסכימה בחלקו, אבל יותר מדי שיעורי בית לא משאירים זמן לנוח."],["Ron: / However, / without / regular practice / many students / forget / the material.","רון: אבל בלי תרגול סדיר תלמידים רבים שוכחים את החומר."],["Shira: / True. / Perhaps / the solution / is shorter / but more focused / assignments.","שירה: נכון. אולי הפתרון הוא משימות קצרות יותר אבל ממוקדות יותר."],["Ron: / That is / a reasonable / compromise. / Quality / matters / more / than quantity.","רון: זו פשרה סבירה. איכות חשובה יותר מכמות."],["Shira: / Exactly. / Teachers / could also / ask / students / for feedback / on the workload.","שירה: בדיוק. מורים יכולים גם לבקש מהתלמידים משוב על העומס."]],
 q:[["רעיון","What do Ron and Shira finally agree on?",["Homework should be shorter but more focused","Homework should be stopped completely","Homework should be much longer than before"],0],["פרט","Why does Ron think homework is useful?",["It helps students practise what they learned","It is fun and easy for everyone","It saves a lot of time for teachers"],0],["הסקה","What can be inferred about Shira's first opinion?",["She thinks some homework is fine but too much is a problem","She is against all homework in every grade","She never does homework herself"],0],["מבנה","What does the word 'However' show in Ron's second line?",["He is adding a reason that supports homework","He changes the subject to something else","He ends the talk and says goodbye"],0],["נכון/לא","Shira suggests asking students for feedback.",["נכון","לא נכון"],0,5]]}
]);
;
/* ---- js/data/texts-news-forms.js ---- */
/* texts-news-forms.js: שלב 8.6. סוגי טקסט שחסרו: כותרת וידיעה קצרה (שלוש רמות: w=8, 10, 12) וטופס או שאלון (w=7, 9, 11).
   מבנה כמו texts-everyday-a.js: s = [משפט עם / בין חלקים, תרגום], q = [סוג, שאלה, [נכונה, שגויה, שגויה], 0, (מספר משפט-הוכחה)], gl = מילון.
   הטקסטים נכתבו חדשים ולא הועתקו מבחינה או מעיתון. סוג "טבלה" (8.6.3) לא נכלל: הוא ממתין לדוגמאות מבחן אמיתיות. */
window.TEXT_TYPES = Object.assign(window.TEXT_TYPES||{}, {news:["📰","כותרת וידיעה"],form:["📋","טופס ושאלון"]});
window.TEXTS = (window.TEXTS||[]).concat([
/* ---------- כותרת וידיעה ---------- */
{id:"nw8",w:8,type:"news",t:"Local School Wins Recycling Prize",he:"בית ספר מקומי זוכה בפרס מיחזור",
 gl:{recycling:"מיחזור",prize:"פרס",pupils:"תלמידים",tons:"טונות",bin:"פח",principal:"מנהלת בית הספר",proud:"גאה",yard:"חצר",collected:"אספו"},
 s:[["Local School / Wins Recycling Prize","בית ספר מקומי זוכה בפרס מיחזור."],["Pupils at Green Hill School / have won a city prize / for recycling.","תלמידי בית הספר גרין היל זכו בפרס העירייה על מיחזור."],["Over the last year, / they collected / more than two tons of paper.","במשך השנה האחרונה הם אספו יותר משני טונות של נייר."],["Every class / had a special bin / for plastic bottles.","בכל כיתה היה פח מיוחד לבקבוקי פלסטיק."],["The school principal, / Mrs. Dana Levi, / said she was proud.","מנהלת בית הספר, גברת דנה לוי, אמרה שהיא גאה."],["\"The children / did all the work,\" / she said.","\"הילדים עשו את כל העבודה\", אמרה."],["The prize is / a new garden / for the school yard.","הפרס הוא גינה חדשה לחצר בית הספר."],["Work on the garden / will start / next month.","העבודה על הגינה תתחיל בחודש הבא."]],
 q:[["רעיון","מה הכותרת מספרת?",["בית ספר זכה בפרס על מיחזור","בית ספר נסגר בגלל חוסר בתלמידים","תלמידים עברו כיתה בלי מבחן"],0],["פרט","כמה נייר נאסף?",["יותר משני טונות","חצי טון","עשרה קילו"],0],["פרט","מה הפרס?",["גינה חדשה","מחשבים","טיול"],0],["הסקה","מי עשה את רוב העבודה לפי המנהלת?",["הילדים","המורים","ההורים"],0],["נכון/לא","העבודה על הגינה כבר הסתיימה.",["נכון","לא נכון"],1,7]]},
{id:"nw10",w:10,type:"news",t:"City to Close Main Street on Sundays",he:"העירייה תסגור את הרחוב הראשי בימי ראשון",
 gl:{mayor:"ראש העיר",aim:"מטרה",owners:"בעלים",mixed:"מעורבות",feelings:"רגשות",worry:"דואגים",customers:"לקוחות",parking:"חניה",trial:"ניסיון",decision:"החלטה",allowed:"מותר"},
 s:[["City to Close / Main Street / on Sundays","העירייה תסגור את הרחוב הראשי בימי ראשון."],["From next month, / cars will not be allowed / on Main Street / every Sunday.","מהחודש הבא לא יורשו מכוניות ברחוב הראשי בכל יום ראשון."],["The mayor said / the aim is / to make the city / cleaner and quieter.","ראש העיר אמר שהמטרה היא להפוך את העיר לנקייה ושקטה יותר."],["Shop owners / have mixed feelings.","לבעלי החנויות יש רגשות מעורבים."],["Some believe / more people will walk / and spend money in their stores.","יש מאמינים שיותר אנשים ילכו ברגל ויוציאו כסף בחנויות."],["Others worry / that customers / will stay away / because of parking problems.","אחרים דואגים שלקוחות יתרחקו בגלל בעיות חניה."],["The city plans / to run free buses / from the train station / every ten minutes.","העירייה מתכננת קווי אוטובוס חינמיים מתחנת הרכבת כל עשר דקות."],["A final decision / will be made / after a three-month trial.","החלטה סופית תתקבל אחרי ניסיון של שלושה חודשים."]],
 q:[["רעיון","מה הכותרת אומרת?",["העירייה תסגור רחוב לרכבים בימי ראשון","העירייה תפתח חנות חדשה","העירייה תקצר את שעות העבודה"],0],["פרט","מה המטרה לפי ראש העיר?",["עיר נקייה ושקטה יותר","יותר חניות בלב העיר","יותר כבישים רחבים לרכבים"],0],["פרט","כל כמה זמן ייסעו האוטובוסים החינמיים?",["כל עשר דקות","כל שעה","כל יום"],0],["הסקה","למה חלק מבעלי החנויות דואגים?",["לקוחות אולי לא יגיעו בגלל בעיות חניה","המחירים בחנויות יעלו בקרוב","ראש העיר יעבור לגור בדירה חדשה"],0],["נכון/לא","ההחלטה הסופית כבר התקבלה.",["נכון","לא נכון"],1,7]]},
{id:"nw12",w:12,type:"news",t:"Study Finds Short Breaks Improve Focus",he:"מחקר: הפסקות קצרות משפרות ריכוז",
 gl:{researchers:"חוקרים",brief:"קצר",boost:"לשפר",concentration:"ריכוז",followed:"עקבו אחרי",paused:"עצרו",scored:"קיבלו ציון",scientists:"מדענים",warn:"מזהירים",matters:"חשוב",improvement:"שיפור",stretched:"התמתחו",gained:"הרוויחו",authors:"כותבי המחקר",recommend:"ממליצים",fatigue:"עייפות",sets:"מגיעה",rather:"ולא"},
 s:[["Study Finds: / Short Breaks / Improve Focus","מחקר: הפסקות קצרות משפרות ריכוז."],["Researchers at a leading university / have found that / brief breaks during study / can boost concentration.","חוקרים באוניברסיטה מובילה מצאו שהפסקות קצרות בזמן הלימוד יכולות לשפר ריכוז."],["The team followed / two hundred students / over a period of six weeks.","הצוות עקב אחרי מאתיים סטודנטים במשך שישה שבועות."],["Those who paused / for five minutes / every half hour / scored higher on later tests.","מי שעצרו חמש דקות כל חצי שעה קיבלו ציונים גבוהים יותר במבחנים שאחר כך."],["However, / the scientists warn / that the type of break / matters.","עם זאת, המדענים מזהירים שסוג ההפסקה חשוב."],["Students who used their phones / during the pause / showed little improvement.","סטודנטים שהשתמשו בטלפון בזמן ההפסקה הראו שיפור קטן."],["In contrast, / those who walked / or stretched / gained the most.","לעומתם, מי שהלכו או התמתחו הרוויחו הכי הרבה."],["The authors recommend / planning breaks / in advance, / rather than waiting until fatigue sets in.","כותבי המחקר ממליצים לתכנן הפסקות מראש, ולא לחכות עד שהעייפות מגיעה."]],
 q:[["רעיון","מה הממצא העיקרי?",["הפסקות קצרות משפרות ריכוז","צריך ללמוד בלי הפסקה","טלפונים עוזרים ללמוד"],0],["פרט","כמה סטודנטים נבדקו?",["מאתיים","שניים","אלפיים"],0],["פרט","אילו הפסקות הועילו הכי הרבה?",["הליכה או מתיחות","שימוש בטלפון","שינה"],0],["הסקה","איזו עצה מתאימה לממצאים?",["לתכנן הפסקה קצרה בלי טלפון מראש","ללמוד שעות בלי לעצור","להשתמש בטלפון בכל הפסקה"],0],["נכון/לא","הטלפון בהפסקה שיפר מאוד את התוצאות.",["נכון","לא נכון"],1,5]]},
/* ---------- טופס ושאלון ---------- */
{id:"fm7",w:7,type:"form",t:"Library Card Form",he:"טופס לכרטיס ספרייה",
 gl:{fill:"למלא",boxes:"תיבות",family:"משפחה",address:"כתובת",favourite:"אהוב",signature:"חתימה",needed:"נדרש",under:"מתחת ל"},
 s:[["Library Card / Form","טופס לכרטיס ספרייה."],["Please fill in / all the boxes.","נא למלא את כל התיבות."],["First name: / Maya","שם פרטי: מאיה."],["Family name: / Cohen","שם משפחה: כהן."],["Age: / 11","גיל: 11."],["Address: / 12 Palm Street, / Haifa","כתובת: רחוב הדקל 12, חיפה."],["Favourite books: / animals and space","ספרים אהובים: בעלי חיים וחלל."],["Parent's signature: / needed for children / under 12.","חתימת הורה: נדרשת לילדים מתחת לגיל 12."]],
 q:[["רעיון","מה הטופס הזה?",["טופס לכרטיס ספרייה","טופס להזמנת פיצה","מכתב לחבר"],0],["פרט","בת כמה מאיה?",["11","12","10"],0],["פרט","על מה מאיה אוהבת לקרוא?",["בעלי חיים וחלל","אוכל ומתכונים מכל העולם","ספורט וכדורגל"],0],["הסקה","למה צריך חתימה של הורה?",["כי מאיה מתחת לגיל 12","כי הכתובת ארוכה","כי הספרים יקרים"],0],["נכון/לא","מאיה גרה בתל אביב.",["נכון","לא נכון"],1,5]]},
{id:"fm9",w:9,type:"form",t:"Summer Camp Registration",he:"טופס הרשמה לקייטנה",
 gl:{registration:"הרשמה",activity:"פעילות",drama:"דרמה",choice:"בחירה",dates:"תאריכים",allergic:"אלרגי",peanuts:"בוטנים",return:"להחזיר",keep:"לשמור",place:"מקום",allergies:"אלרגיות"},
 s:[["Summer Camp / Registration Form","טופס הרשמה לקייטנת קיץ."],["Child's name: / Noam Katz. / Age: / 9.","שם הילד: נועם כץ. גיל: 9."],["Choose one / activity group: / swimming, / drama / or art.","בחרו חוג אחד: שחייה, דרמה או אמנות."],["Noam's choice: / drama.","הבחירה של נועם: דרמה."],["Dates: / 1-12 July, / Sunday to Thursday, / from 8:00 to 14:00.","תאריכים: 1 עד 12 ביולי, ימים ראשון עד חמישי, משמונה עד שתיים בצהריים."],["Price: / 650 shekels / for the full camp.","מחיר: 650 שקלים לכל הקייטנה."],["Allergies: / Noam is allergic / to peanuts.","אלרגיות: נועם אלרגי לבוטנים."],["Please return the form / before 15 June / to keep your place.","נא להחזיר את הטופס לפני 15 ביוני כדי לשמור את המקום."]],
 q:[["רעיון","בשביל מה הטופס?",["הרשמה לקייטנה","קניית כרטיסים","בקשה לעבודה"],0],["פרט","איזה חוג נועם בחר?",["דרמה","שחייה","אמנות"],0],["פרט","כמה עולה הקייטנה?",["650 שקלים","160 שקלים","1,200 שקלים"],0],["פרט","ממה נועם אלרגי?",["בוטנים","חלב","ביצים"],0],["הסקה","למה חשוב לכתוב על אלרגיה?",["כדי שהצוות יוכל לשמור על הילד","כדי לקבל הנחה על התשלום","כדי לבחור חוג מתאים לילד"],0],["נכון/לא","אפשר להחזיר את הטופס אחרי 15 ביוני.",["נכון","לא נכון"],1,7]]},
{id:"fm11",w:11,type:"form",t:"Customer Feedback Survey",he:"שאלון משוב ללקוחות",
 gl:{feedback:"משוב",survey:"שאלון",rate:"לדרג",poor:"גרוע",excellent:"מצוין",service:"שירות",cleanliness:"ניקיון",recommend:"להמליץ",comments:"הערות",staff:"צוות",helpful:"עוזר",optional:"לא חובה",reply:"להשיב",anonymous:"אנונימיות",unless:"אלא אם כן"},
 s:[["Customer Feedback / Survey","שאלון משוב ללקוחות."],["Thank you for / shopping with us.","תודה שקניתם אצלנו."],["Please rate your visit / from 1 (poor) / to 5 (excellent).","נא לדרג את הביקור מ-1 (גרוע) עד 5 (מצוין)."],["Service: / 4. / Cleanliness: / 5. / Prices: / 2.","שירות: 4. ניקיון: 5. מחירים: 2."],["Would you recommend / our shop / to a friend? / Yes.","האם תמליצו על החנות לחבר? כן."],["Comments: / The staff were helpful, / but the prices / are too high.","הערות: הצוות היה אדיב, אבל המחירים גבוהים מדי."],["Optional: / write your email / if you would like / us to reply.","לא חובה: כתבו כתובת אימייל אם תרצו שנשיב."],["All answers / are anonymous / unless you give / your name.","כל התשובות אנונימיות אלא אם כן תכתבו את שמכם."]],
 q:[["רעיון","מה מטרת השאלון?",["לאסוף דעות של לקוחות","למכור מוצרים","להזמין עובדים"],0],["פרט","איזה ציון נתן הלקוח למחירים?",["2","5","4"],0],["פרט","איזה ציון נתן הלקוח לניקיון?",["5","2","3"],0],["הסקה","מה הלקוח חושב על המחירים?",["שהם גבוהים מדי","שהם זולים","שהם הוגנים"],0],["פרט","מה צריך לעשות כדי לקבל תשובה?",["לכתוב כתובת אימייל","להתקשר למספר טלפון שבדף","לבוא לחנות ולשאול"],0],["נכון/לא","התשובות תמיד נשמרות עם שם הלקוח.",["נכון","לא נכון"],1,7]]}
]);
;
/* ---- js/data/texts-tables.js ---- */
/* texts-tables.js: שלב 8.6.3. טקסטים שאינם רציפים: לוח זמנים וטבלה (tb8, tb10) וציר זמן (tb12). מפרט הבגרות של משרד החינוך (מודולים C ו-E) מזכיר "graphic organizers such as time lines, tables".
   הטקסטים נכתבו חדשים, לפי המבנה הכללי של סוג הטקסט ולא מהעתקה. כל שורה בטבלה היא משפט. מבנה כמו texts-everyday-a.js. */
window.TEXT_TYPES = Object.assign(window.TEXT_TYPES||{}, {table:["🗓️","טבלה"],timeline:["⏳","ציר זמן"]});
window.TEXTS = (window.TEXTS||[]).concat([
{id:"tb8",w:8,type:"table",t:"Bus Timetable",he:"לוח זמנים של אוטובוס",
 gl:{timetable:"לוח זמנים",station:"תחנה",adult:"מבוגר",ticket:"כרטיס",driver:"נהג",leaves:"יוצא"},
 s:[["Bus 12 / to the Beach","קו 12 לים."],["Leaves from the station / at 8:00, 10:00 / and 12:00.","יוצא מהתחנה בשמונה, בעשר ובשתים עשרה."],["Leaves from the beach / at 9:00, 11:00 / and 13:00.","יוצא מהים בתשע, באחת עשרה ובשתיים."],["Ticket for an adult: / 8 shekels.","כרטיס למבוגר: 8 שקלים."],["Ticket for a child: / 4 shekels.","כרטיס לילד: 4 שקלים."],["No buses / on Saturday.","אין אוטובוסים בשבת."],["Ask the driver / for more information.","אפשר לשאול את הנהג למידע נוסף."]],
 q:[["רעיון","מה זה?",["לוח זמנים של אוטובוס","תפריט של מסעדה בעיר","מודעת דירה להשכרה"],0],["פרט","מתי יוצא האוטובוס השני מהתחנה?",["ב-10:00","ב-9:00","ב-12:00"],0],["פרט","כמה עולה כרטיס לילד?",["4 שקלים","8 שקלים","12 שקלים"],0],["הסקה","דנה ובת שלה בת 6 נוסעות לים. כמה הן ישלמו?",["12 שקלים","16 שקלים","8 שקלים"],0],["נכון/לא","האוטובוס נוסע בשבת.",["נכון","לא נכון"],1,5]]},
{id:"tb10",w:10,type:"table",t:"School Clubs",he:"חוגים בבית הספר",
 gl:{clubs:"חוגים",chess:"שחמט",drama:"דרמה",yard:"חצר",sign:"להירשם",office:"משרד",month:"חודש",hall:"אולם"},
 s:[["Clubs / at Green Hill School","חוגים בבית הספר גרין היל."],["Chess Club: / Monday, / 15:00 to 16:00, / room 4.","חוג שחמט: יום שני, 15:00 עד 16:00, חדר 4."],["Drama Club: / Tuesday, / 14:30 to 16:00, / the hall.","חוג דרמה: יום שלישי, 14:30 עד 16:00, האולם."],["Football Club: / Wednesday, / 15:00 to 17:00, / the yard.","חוג כדורגל: יום רביעי, 15:00 עד 17:00, החצר."],["Art Club: / Thursday, / 14:00 to 15:30, / room 9.","חוג אמנות: יום חמישי, 14:00 עד 15:30, חדר 9."],["Each club costs / 40 shekels / a month.","כל חוג עולה 40 שקלים בחודש."],["Students who join two clubs / pay only 70 shekels.","תלמידים שנרשמים לשני חוגים משלמים רק 70 שקלים."],["Sign up / at the school office / before the end of the week.","נרשמים במשרד בית הספר לפני סוף השבוע."]],
 q:[["רעיון","מה הטבלה מראה?",["חוגים, ימים, שעות ומחירים","מערכת שעות של שיעורים","תפריט של הקפטריה"],0],["פרט","איזה חוג נפגש ביום רביעי?",["כדורגל","שחמט","דרמה"],0],["פרט","כמה זמן נמשך חוג האמנות?",["שעה וחצי","שעתיים","שעה"],0],["הסקה","נועה רוצה שחמט ודרמה. כמה תשלם בחודש?",["70 שקלים","80 שקלים","40 שקלים"],0],["נכון/לא","חוג הדרמה נפגש בחדר 4.",["נכון","לא נכון"],1,2]]},
{id:"tb12",w:12,type:"timeline",t:"Timeline: The New City Library",he:"ציר זמן: הספרייה העירונית החדשה",
 gl:{timeline:"ציר זמן",architects:"אדריכלים",designs:"תכניות עיצוב",residents:"תושבים",vote:"מצביעים",expected:"צפוי",following:"הבאה",doors:"דלתות"},
 s:[["Timeline: / The New City Library","ציר זמן: הספרייה העירונית החדשה."],["January: / the city decides / to build a library.","ינואר: העירייה מחליטה לבנות ספרייה."],["March: / architects present / three designs.","מרץ: אדריכלים מציגים שלוש תכניות."],["May: / residents vote / for the second design.","מאי: התושבים מצביעים לתכנית השנייה."],["August: / building work begins.","אוגוסט: עבודות הבנייה מתחילות."],["The following June: / the main hall is finished.","ביוני הבא: האולם הראשי מוכן."],["September: / the library opens / its doors to the public.","ספטמבר: הספרייה פותחת את דלתותיה לציבור."],["Expected cost: / eight million shekels.","עלות צפויה: שמונה מיליון שקלים."]],
 q:[["רעיון","מה הציר מראה?",["את שלבי הקמת הספרייה לפי סדר","היסטוריה של העיר לפי שנים","מודעה למכירת ספרים משומשים"],0],["פרט","מתי התושבים הצביעו?",["במאי","במרץ","בספטמבר"],0],["פרט","מה קרה באוגוסט?",["התחילו עבודות הבנייה","הספרייה נפתחה","נבחרה תכנית"],0],["הסקה","כמה זמן עבר בערך מתחילת הבנייה עד פתיחת הספרייה?",["יותר משנה","חודשיים","חמש שנים"],0],["נכון/לא","הספרייה נפתחה לפני שהאולם הראשי היה מוכן.",["נכון","לא נכון"],1,5]]}
]);
;
/* ---- js/data/texts-answer-fixes.js ---- */
/* texts-answer-fixes.js: מסיחים (תשובות שגויות) ארוכים וסבירים יותר בשאלות הבנה, כדי שהתשובה הנכונה לא תהיה תמיד הארוכה ביותר.
   נטען אחרי כל קבצי הטקסטים. מחליף רק שאלה שהתשובה הנכונה שלה זהה למצופה, ולכן בטוח גם אם הטקסט השתנה.
   מבנה: {id: מזהה הטקסט, q: נוסח השאלה, correct: התשובה הנכונה, opts: רשימת האפשרויות החדשה}. */
(function(){
 const FIX = [
{
"id": "w1b",
"q": "מה סת' כנראה יעשה אחרי שיקרא את ההודעה?",
"correct": "יביא ספר עבה ועט וייפגש איתם",
"opts": [
"יביא ספר עבה ועט וייפגש איתם",
"ילך לישון מוקדם בלי לענות",
"יסע לבנק לבד בלי לספר לאף אחד"
]
},
{
"id": "w2b",
"q": "למה כתוב 'be soft and do not rush' על הכלב?",
"correct": "כי הוא ביישן ואפשר להפחיד אותו",
"opts": [
"כי הוא ביישן ואפשר להפחיד אותו",
"כי הוא ישן כל היום ולא רוצים להעיר אותו",
"כי הוא נושך כל מי שמתקרב אליו"
]
},
{
"id": "w2c",
"q": "מה צריך בשביל הסרטן?",
"correct": "מיכל וחול רטוב",
"opts": [
"מיכל וחול רטוב",
"כלוב גדול עם סורגים",
"גן קטן עם פרחים"
]
},
{
"id": "w2e",
"q": "מה זה crust?",
"correct": "קצה של לחם",
"opts": [
"קצה של לחם",
"ברווז קטן שגר ליד הבריכה",
"בוץ שנדבק לנעליים"
]
},
{
"id": "w5e",
"q": "מה מצב הרוח בשיר?",
"correct": "שמח וצוהל",
"opts": [
"שמח וצוהל",
"עצוב ושקט, כמו ערב של געגוע",
"כועס ורעשני, כמו סערה"
]
},
{
"id": "w6c",
"q": "מה קרה בסוף?",
"correct": "אף אחד לא לעג לטים יותר",
"opts": [
"אף אחד לא לעג לטים יותר",
"טים הפסיד והלך הביתה בוכה",
"המרוץ בוטל בגלל הגשם"
]
},
{
"id": "w8f",
"q": "מה הילדה מרגישה בסוף השיר?",
"correct": "רגועה ובטוחה",
"opts": [
"רגועה ובטוחה",
"מפחדת מהחושך ורוצה לברוח",
"כועסת על ההורים ועל הלילה"
]
},
{
"id": "a9b",
"q": "איזה משפט חסר במקום הסימן ❓?",
"correct": "Make four small holes in the sauce and crack an egg in each hole.",
"opts": [
"Make four small holes in the sauce and crack an egg in each hole.",
"Throw away the sauce and start again from the beginning.",
"Eat the eggs with a spoon before they are ready."
]
},
{
"id": "b2a",
"q": "למה הסרטן ישב עצוב וכועס בסוף?",
"correct": "כי חיכה, והחזיר לקח את השזיף",
"opts": [
"כי חיכה, והחזיר לקח את השזיף",
"כי השזיף היה חמוץ מדי לאכול",
"כי נגמרה הרוח ולא היה מי שיעזור"
]
},
{
"id": "b6a",
"q": "מה העורבני הבין בסוף?",
"correct": "שגם תועלת חשובה, לא רק יופי",
"opts": [
"שגם תועלת חשובה, לא רק יופי",
"שהוא יודע לעוף יותר טוב מכולם",
"שהעגור הוא ציפור מכוערת"
]
},
{
"id": "b6b",
"q": "מה קורה כשחם לנו מדי?",
"correct": "העור נעשה לח (מזיעים)",
"opts": [
"העור נעשה לח (מזיעים)",
"רועדים חזק כדי להתחמם",
"נרדמים כדי לנוח"
]
},
{
"id": "b6c",
"q": "מה עזר ללילי יותר מכל?",
"correct": "האדיבות והאמון של המורה",
"opts": [
"האדיבות והאמון של המורה",
"ספרים קלים לקריאה",
"שיעורי בית כל יום"
]
},
{
"id": "c9c",
"q": "איזה משפט חסר במקום הסימן ❓?",
"correct": "So if you want to keep bread fresh, store it at room temperature for a day or two, or put it in the freezer.",
"opts": [
"So if you want to keep bread fresh, store it at room temperature for a day or two, or put it in the freezer.",
"So if you want to keep bread fresh, put it in the fridge for a whole week.",
"So bread is always best when it is very old and hard."
]
},
{
"id": "c10c",
"q": "מה אפשר להבין על הילה?",
"correct": "היא רוצה להתחיל ללמוד אנגלית ובודקת אם הקורס מתאים",
"opts": [
"היא רוצה להתחיל ללמוד אנגלית ובודקת אם הקורס מתאים",
"היא כבר מורה לאנגלית ותלמד אחרים",
"היא רוצה לבטל את הקורס שהתחילה"
]
},
{
"id": "c12e",
"q": "Why does the writer say that few individuals traveled the entire distance?",
"correct": "Because goods passed from one trader to the next",
"opts": [
"Because goods passed from one trader to the next",
"Because the road was closed to travelers",
"Because silk was too heavy to carry far"
]
},
{
"id": "c12g",
"q": "What can be inferred about growing food in cities?",
"correct": "Expensive land makes it harder to compete with farms",
"opts": [
"Expensive land makes it harder to compete with farms",
"It is always cheaper than traditional farming",
"It needs no space or water at all"
]
},
{
"id": "c13f",
"q": "'gradually' means...",
"correct": "slowly, step by step",
"opts": [
"slowly, step by step",
"suddenly, all at once",
"never, even after many years"
]
},
{
"id": "w4a",
"q": "למה החלזון חולם שהוא מהיר?",
"correct": "כי בחיים האמיתיים הוא איטי מאוד",
"opts": [
"כי בחיים האמיתיים הוא איטי מאוד",
"כי הוא רוצה לישון כל היום",
"כי הוא פוחד מהגשם ומהרוח"
]
},
{
"id": "w4b",
"q": "איך אפשר לדעת שזואי נהנית בטיול?",
"correct": "היא כותבת שהיא אוהבת אותו ולא רוצה לחזור הביתה",
"opts": [
"היא כותבת שהיא אוהבת אותו ולא רוצה לחזור הביתה",
"היא בוכה ורוצה לחזור הביתה מהר",
"היא נשארת בבית ולא יוצאת לשום מקום"
]
},
{
"id": "w4c",
"q": "'thin' means...",
"correct": "not wide or thick",
"opts": [
"not wide or thick",
"very big and heavy",
"hot and dry"
]
},
{
"id": "w4e",
"q": "איך אפשר לדעת שפיי וטרוי חברים טובים?",
"correct": "הם מסכימים ומכינים אחד לשני אוכל ושתייה",
"opts": [
"הם מסכימים ומכינים אחד לשני אוכל ושתייה",
"הם רבים על הכול ולא מסכימים",
"הם לא מדברים אחד עם השני כבר ימים"
]
},
{
"id": "b4a",
"q": "מה אפשר להבין על האווז?",
"correct": "הוא אדיב ועוזר גם למי שהוא לא מכיר",
"opts": [
"הוא אדיב ועוזר גם למי שהוא לא מכיר",
"הוא פחדן ולא רוצה לעזור לאף אחד",
"הוא רוצה לקחת את הכובע לעצמו"
]
},
{
"id": "b4c",
"q": "איך אפשר לדעת שמו רוצה שג'ואן תבוא?",
"correct": "הוא כותב לה לבוא ומתכנן מה יעשו יחד",
"opts": [
"הוא כותב לה לבוא ומתכנן מה יעשו יחד",
"הוא כותב שהוא עצוב ורוצה להיות לבד",
"הוא מבקש מג'ואן כסף ולא רוצה שתבוא"
]
},
{
"id": "pt2",
"q": "איך אפשר לדעת שמג ופיט חברים?",
"correct": "הם נפגשים ועושים הרבה דברים יחד",
"opts": [
"הם נפגשים ועושים הרבה דברים יחד",
"הם רבים הרבה ולא מדברים",
"הם לא מכירים אחד את השני בכלל"
]
},
{
"id": "pt4",
"q": "מה אפשר להבין על ג'ו?",
"correct": "הוא רוצה לפנק את פיי באוכל ובתה",
"opts": [
"הוא רוצה לפנק את פיי באוכל ובתה",
"הוא כועס על פיי ולא רוצה לראות אותה",
"הוא לא רוצה לחלוק את האוכל עם אף אחד"
]
},
{
"id": "pt5",
"q": "מה אפשר להבין על גן החיות?",
"correct": "אפשר לעשות בו הרבה דברים נעימים",
"opts": [
"אפשר לעשות בו הרבה דברים נעימים",
"הוא מפחיד ולכן לא כדאי ללכת אליו",
"הוא סגור ואי אפשר להיכנס"
]
},
{
"id": "e10a",
"q": "'gradually' means...",
"correct": "slowly, step by step",
"opts": [
"slowly, step by step",
"suddenly, all at once",
"never, not even a little"
]
},
{
"id": "g12a",
"q": "Why might self-reports about happiness be unreliable?",
"correct": "People may answer differently depending on how they feel that day",
"opts": [
"People may answer differently depending on how they feel that day",
"People always lie on purpose in every survey",
"Surveys have far too many questions to answer"
]
}
];
 (window.TEXTS||[]).forEach(T=>{ (T.q||[]).forEach(q=>{
   const f=FIX.find(x=>x.id===T.id && x.q===q[1] && Array.isArray(q[2]) && q[2][q[3]]===x.correct);
   if(f && f.opts.length===q[2].length && f.opts[q[3]]===f.correct) q[2]=f.opts.slice();
 }); });
})();
;
/* ---- js/data/sentences-natural-advanced.js ---- */
/* sentences-natural-advanced.js: משפט טבעי אחד בסוף כל תחנה מתקדמת (עולמות 6, 7, 8), 10.12.2026.
   בתחנות הצלילים המשפטים בנויים בתבנית בכוונה, כדי שאפשר לקרוא אותם לפי הצליל. כאן, אחרי שהצליל כבר מוכר,
   יש משפט אחד כמו שכותבים באמת. כל משפט כולל לפחות מילה אחת של התחנה. המשפט נוסף בסוף רשימת reads ב-js/19-boot.js. */
window.SENT_EXTRA = {
  ed:[["Yesterday we walked to the park and played with my friends.","אתמול הלכנו לפארק ושיחקנו עם החברים שלי."]],
  ing:[["I am reading a book while it is raining outside.","אני קוראת ספר בזמן שיורד גשם בחוץ."]],
  dbl:[["The baby stopped crying and started clapping.","התינוק הפסיק לבכות והתחיל למחוא כפיים."]],
  erest:[["Today is the warmest day of the year.","היום הוא היום החם ביותר בשנה."]],
  le:[["Please put the apple on the little table.","בבקשה תניחי את התפוח על השולחן הקטן."]],
  pre:[["I felt unhappy, so I decided to rewrite my letter.","הרגשתי לא שמחה, אז החלטתי לכתוב מחדש את המכתב שלי."]],
  ful:[["Thank you for being so helpful and careful.","תודה שאת כל כך מועילה וזהירה."]],
  syl1:[["I put my ticket in my pocket and went to the picnic.","שמתי את הכרטיס בכיס והלכתי לפיקניק."]],
  syl2:[["The tiger drinks water from the river every day.","הנמר שותה מים מהנהר כל יום."]],
  schwa:[["We ate pizza and a banana on the sofa.","אכלנו פיצה ובננה על הספה."]],
  stress:[["The monkey looked out of the window at the garden.","הקוף הסתכל מהחלון על הגינה."]],
  long:[["The butterfly landed on my umbrella.","הפרפר נחת על המטרייה שלי."]],
  kn:[["I know how to tie a knot and write my name.","אני יודעת לקשור קשר ולכתוב את השם שלי."]],
  gh:[["It takes half an hour to walk there.","ההליכה לשם לוקחת חצי שעה."]],
  ph:[["I took a photo of a dolphin at the zoo.","צילמתי תמונה של דולפין בגן החיות."]],
  ea2:[["Breakfast is ready, so eat your bread.","ארוחת הבוקר מוכנה, אז תאכלי את הלחם."]],
  wa:[["Wash your hands with warm water.","שטפי את הידיים במים חמים."]],
  ture:[["We saw nature and took a picture in the village.","ראינו טבע וצילמנו תמונה בכפר."]],
  tion:[["Our class has a question about the vacation.","לכיתה שלנו יש שאלה על החופשה."]]
};
;
/* ---- js/data/vocab-expansion-base.js ---- */
/* הרחבת אוצר המילים: 16 מילים בודדות בכל שלב, ובמשפטים, בפסקה, בהקשבה ובסולם יש מילים אחרות.
   המילים החדשות הן מאותו צליל או מצלילים שכבר נלמדו, כדי שאפשר יהיה לפענח אותן.
   מחליף את words/listen/ladder/reads/para של השלב. השלבים המקוריים נשארים בקובץ הראשי. */
window.LEVEL_REWRITE = {
 a:{
  words:[["ant","נמלה"],["add","להוסיף"],["cat","חתול"],["map","מפה"],["bag","תיק"],["hat","כובע"],["fan","מאוורר"],["jam","ריבה"],
         ["sad","עצוב"],["tap","ברז"],["ram","איל"],["gap","רווח"],["cap","כובע מצחייה"],["nap","תנומה"],["wag","לכשכש"],["yak","יאק (שור שעיר)"]],
  listen:[["pan",["pan","pen","pin"]],["bat",["bat","bet","bit"]],["mad",["mad","mud"]],["rat",["rat","rot"]]],
  ladder:["dad","pad","pal","pan","man","mat"],
  reads:[["a bad rat","עכברוש רע"],["a tan cab","מונית בצבע חום בהיר"],["The rat ran at the bat.","העכברוש רץ לעבר העטלף."],
         ["Dad has a pan.","לאבא יש מחבת."],["Max can tag Pam.","מקס יכול לתפוס את פאם במשחק תופסת."]],
  para:[["Max has a rat.","למקס יש עכברוש."],["The rat is tan.","העכברוש חום בהיר."],["The rat ran to the pan.","העכברוש רץ אל המחבת."],
        ["In the pan is ham.","במחבת יש בשר."],["The rat can nab the ham!","העכברוש יכול לחטוף את הבשר!"],["Dad is mad at the rat.","אבא כועס על העכברוש."]]
 },
 e:{
  words:[["egg","ביצה"],["elf","גמד"],["pen","עט"],["bed","מיטה"],["red","אדום"],["ten","עשר"],["hen","תרנגולת"],["net","רשת"],
         ["leg","רגל"],["wet","רטוב"],["vet","וטרינר"],["peg","יתד"],["web","קורי עכביש"],["keg","חבית קטנה"],["den","מאורה"],["yes","כן"]],
  listen:[["men",["man","men"]],["bet",["bat","bet","bit"]],["set",["sat","set","sit"]],["pet",["pat","pet","pot"]]],
  ladder:["mat","met","set","get","jet"],
  reads:[["a jet and a cab","מטוס סילון ומונית"],["Meg and the men","מג והגברים"],["Jen has a pet.","לג׳ן יש חיית מחמד."],
         ["Ted fed the cat.","טד האכיל את החתול."],["Let Max get the pan.","תני למקס להביא את המחבת."]],
  para:[["Meg has a pet.","למג יש חיית מחמד."],["The pet is a yak!","חיית המחמד היא יאק!"],["Meg fed the yak.","מג האכילה את היאק."],
        ["The yak can beg.","היאק יודע לבקש, כמו כלב."],["Meg let the yak get on a jet.","מג נתנה ליאק לעלות על מטוס סילון."],["The men get mad.","הגברים מתעצבנים."]]
 },
 i:{
  words:[["if","אם"],["it","זה"],["pig","חזיר"],["pin","סיכה"],["sit","לשבת"],["big","גדול"],["six","שש"],["lid","מכסה"],
         ["zip","רוכסן"],["kid","ילד"],["fig","תאנה"],["rib","צלע"],["win","לנצח"],["dip","לטבול"],["hip","ירך"],["wig","פאה"]],
  listen:[["pit",["pat","pet","pit"]],["tin",["tan","ten","tin"]],["bit",["bat","bet","bit"]],["lip",["lap","lip"]]],
  ladder:["tan","tin","tip","rip","rim","him"],
  reads:[["a tin pan","מחבת מפח"],["his red kit","הערכה האדומה שלו"],["Liz can fix it.","ליז יכולה לתקן את זה."],
         ["Tim hid in the bin.","טים התחבא בפח."],["Did Tim rip his bag?","האם טים קרע את התיק שלו?"]],
  para:[["Liz can dig a pit.","ליז יכולה לחפור בור."],["In the pit is a tin.","בתוך הבור יש קופסת פח."],["Is it a kit? Is it a gem?","האם זו ערכה? האם זו אבן חן?"],
        ["Tim hid the tin in the pit!","טים החביא את קופסת הפח בבור!"],["Liz is not mad.","ליז לא כועסת."],["Liz and Tim hid in the pit.","ליז וטים התחבאו בבור."]]
 },
 o:{
  words:[["on","על"],["ox","שור"],["hot","חם"],["dog","כלב"],["box","קופסה"],["fox","שועל"],["pot","סיר"],["mop","מגב"],
         ["top","למעלה, סביבון"],["log","בול עץ"],["job","עבודה"],["rod","מוט"],["cot","מיטת תינוק"],["dot","נקודה"],["hop","לקפץ"],["sob","להתייפח, לבכות"]],
  listen:[["cop",["cap","cop","cup"]],["not",["nut","not","net"]],["rob",["rob","rib","rub"]],["got",["gut","got","get"]]],
  ladder:["rat","rot","rob","mob","mom"],
  reads:[["a hog in the fog","חזיר בערפל"],["Mom and Bob","אמא ובוב"],["Bob can jog.","בוב יכול לרוץ ריצה קלה."],
         ["The cop got the hog.","השוטר תפס את החזיר."],["Did Mom nod?","האם אמא הנהנה?"]],
  para:[["Mom has a hog.","לאמא יש חזיר."],["The hog can jog in the fog.","החזיר יכול לרוץ בערפל."],["Bob is a cop.","בוב הוא שוטר."],
        ["Bob got the hog.","בוב תפס את החזיר."],["Mom is not mad at Bob.","אמא לא כועסת על בוב."],["The hog sat on Bob!","החזיר התיישב על בוב!"]]
 },
 u:{
  words:[["up","למעלה"],["us","אותנו"],["sun","שמש"],["bus","אוטובוס"],["cup","כוס"],["bug","חרק"],["nut","אגוז"],["hug","חיבוק"],
         ["run","לרוץ"],["mud","בוץ"],["gum","מסטיק"],["tub","אמבט"],["bun","לחמנייה"],["rug","שטיח"],["jug","כד"],["cub","גור של דוב או אריה"]],
  listen:[["hut",["hat","hot","hut"]],["fun",["fan","fin","fun"]],["cut",["cat","cot","cut"]],["dug",["dig","dog","dug"]]],
  ladder:["fan","fun","pun","pup","pop"],
  reads:[["a pup in a hut","גור בתוך בקתה"],["a red mug","ספל אדום"],["Gus can hum.","גאס יודע לזמזם."],
         ["The pup dug a pit.","הגור חפר בור."],["Rub the pup, Gus!","תלטף את הגור, גאס!"]],
  para:[["Gus has a pup, Bud.","לגאס יש גור בשם באד."],["Bud can tug and tug.","באד יכול למשוך ולמשוך."],["Bud dug in the hut.","באד חפר בבקתה."],
        ["Bud got a mug.","באד מצא ספל."],["Gus is not mad. It is fun!","גאס לא כועס. זה כיף!"],["Gus can rub his pup.","גאס מלטף את הגור שלו."]]
 },
 r1:{
  words:[["at","ב-, אצל"],["in","בתוך"],["lab","מעבדה"],["wax","שעווה"],["tax","מס"],["yet","עדיין"],["hem","שוליים של בגד"],["wed","להתחתן"],
         ["sip","ללגום"],["dim","עמום, חלש"],["bin","פח אשפה"],["cod","דג בקלה"],["lot","הרבה, מגרש"],["pod","תרמיל של אפונה"],["gut","בטן, תחושת בטן"],["sum","סכום"]],
  listen:[["rag",["rag","rig","rug"]],["tip",["tap","tip","top"]],["hum",["ham","him","hum"]],["led",["lad","led","lid"]]],
  ladder:["bat","bit","bet","get","got","jot"],
  reads:[["a rat, a hog and a yak","עכברוש, חזיר ויאק"],["Jim and Pam jog to the hut.","ג׳ים ופאם רצים לבקתה."],["Can Rex fit in a van?","האם רקס נכנס לטנדר?"],
         ["Pam fed the hog.","פאם האכילה את החזיר."],["Mom got ham in a tin.","אמא קנתה בשר בקופסת פח."]],
  para:[["Rex is a mutt.","רקס הוא כלב מעורב."],["Rex can dig, jog and tug.","רקס יודע לחפור, לרוץ ולמשוך."],["Rex has a pal, a cat.","לרקס יש חבר, חתול."],
        ["The cat hid in the van.","החתול התחבא בטנדר."],["Rex sat and did not yap.","רקס ישב ולא נבח."],["The cat got on Rex, and Rex is not mad.","החתול עלה על רקס, ורקס לא כועס."]]
 }
};
/* פירוש לכל מילה חדשה שמופיעה במשפטים, בהקשבה ובסולם, כדי שטולי תוכל לתרגם */
window.MORE_SENT_HE = {
 rat:"עכברוש",bad:"רע",tan:"חום בהיר",bat:"עטלף",pan:"מחבת",man:"איש",tag:"לתפוס במשחק תופסת",had:"היה לו",ham:"בשר",nab:"לחטוף",
 at:"ב-, אל, לעבר",pal:"חבר",pat:"ללטף",max:"מקס, שם",pam:"פאם, שם",sam:"סאם, שם",
 jet:"מטוס סילון",meg:"מג, שם",jen:"ג׳ן, שם",ted:"טד, שם",pet:"חיית מחמד",fed:"האכיל",let:"לתת ל-, להרשות",beg:"לבקש, להתחנן",
 set:"לשים, מוכן",bet:"הימור",met:"פגש",yak:"יאק, שור שעיר",
 tin:"פח, קופסת פח",his:"שלו",kit:"ערכה",liz:"ליז, שם",tim:"טים, שם",hid:"התחבא, החביא",rip:"לקרוע",did:"עשה. בשאלה: האם",
 dig:"לחפור",pit:"בור",tip:"קצה, טיפ",rim:"שוליים, שפה של כלי",him:"אותו",lip:"שפה, של הפה",bit:"קצת",gem:"אבן חן",
 hog:"חזיר",fog:"ערפל",mom:"אמא",bob:"בוב, שם",jog:"ריצה קלה",cop:"שוטר",got:"השיג, קיבל, תפס",nod:"להנהן",rot:"להירקב",
 rob:"לשדוד",mob:"המון אנשים",
 hut:"בקתה",mug:"ספל",gus:"גאס, שם",hum:"לזמזם",dug:"חפר",rub:"לשפשף, ללטף",bud:"באד, שם. גם: ניצן",tug:"למשוך",fun:"כיף",cut:"לחתוך",
 cod:"דג בקלה",jim:"ג׳ים, שם",rex:"רקס, שם",mutt:"כלב מעורב",yap:"לנבוח נביחה קטנה",sat:"ישב",jot:"לרשום בקצרה",
 rag:"סמרטוט",rig:"מתקן, אסדה",rug:"שטיח",led:"הוביל",lad:"נער",lid:"מכסה",nut:"אגוז",gut:"בטן"
};
;
/* ---- js/data/vocab-expansion-worlds-2-5.js ---- */
/* הרחבת אוצר המילים, עולמות 2 עד 5: 16 מילים בודדות בכל שלב, ובמשפטים, בפסקה, בהקשבה ובסולם יש מילים אחרות.
   נטען אחרי vocab-expansion-base.js ומוסיף עליו. */
Object.assign(window.LEVEL_REWRITE, {
 /* ===== עולם 2: גשר הצמדים ===== */
 ff:{
  words:[["ill","חולה"],["off","כבוי"],["hill","גבעה"],["bell","פעמון"],["doll","בובה"],["fill","למלא"],["kiss","נשיקה"],["mess","בלגן"],
         ["boss","בוס"],["miss","להתגעגע, להחטיא"],["buzz","זמזום"],["puff","נשיפה"],["well","באר. גם: טוב"],["toss","לזרוק"],["jazz","ג׳אז"],["cuff","שרוול, חפת"]],
  listen:[["sell",["sell","sill"]],["moss",["mass","mess","moss"]],["fizz",["fizz","fuzz"]],["tell",["tell","till","tall"]]],
  ladder:["mill","will","sill","sell","tell","yell"],
  reads:[["a pill in a cup","גלולה בתוך כוס"],["a hiss and a yell","נשיפה וצעקה"],["Bill can sell a hat.","ביל יכול למכור כובע."],
         ["Will Tom tell Jill?","האם טום יספר לג׳יל?"],["Ben did not yell.","בן לא צעק."]],
  para:[["Nell has a cat, Tess.","לנל יש חתולה, טס."],["Tess will not sit still.","טס לא תשב בשקט."],["Tess ran to the mill.","טס רצה אל הטחנה."],
        ["Tess fell in the moss.","טס נפלה לתוך האזוב."],["Tess can hiss at the dogs.","טס יודעת לנשוף על הכלבים."],["Nell got Tess, and Tess is still.","נל תפסה את טס, וטס שקטה."]]
 },
 ck:{
  words:[["duck","ברווז"],["sock","גרב"],["back","גב, אחורה"],["neck","צוואר"],["kick","לבעוט"],["lock","מנעול"],["rock","סלע"],["pick","לבחור"],
         ["sick","חולה"],["luck","מזל"],["kit","ערכה"],["cup","כוס"],["deck","סיפון של ספינה"],["pack","לארוז"],["lick","ללקק"],["sack","שק"]],
  listen:[["peck",["pack","peck","pick"]],["rack",["rack","rock"]],["cob",["cab","cob","cub"]]],
  ladder:["tack","tick","tuck","muck","mock","dock"],
  reads:[["a cab on a dock","מונית על רציף"],["a tick on the dog","קרצייה על הכלב"],["The hen pecks at a bug.","התרנגולת מנקרת חרק."],
         ["Nick got a tack.","ניק קיבל נעץ."],["Mom can tuck in Rick.","אמא יכולה לכסות את ריק במיטה."]],
  para:[["Nick has a cat, Mack.","לניק יש חתול, מאק."],["Mack sat on the dock.","מאק ישב על הרציף."],["A tick got on Mack.","קרצייה עלתה על מאק."],
        ["Nick got the tick off Mack.","ניק הוריד את הקרצייה ממאק."],["Mack naps on a rack.","מאק נמנם על מדף."],["Tick tock, tick tock. Mack naps.","טיק טק, טיק טק. מאק נמנם."]]
 },
 sh:{
  words:[["ship","ספינה"],["shop","חנות"],["shed","מחסן"],["shut","לסגור"],["fish","דג"],["dish","צלחת"],["wish","משאלה"],["cash","מזומן"],
         ["rush","למהר"],["shell","צדף"],["mash","למעוך"],["hush","ששש, שקט"],["shin","שוק, החלק הקדמי של הרגל"],["dash","ריצה מהירה. גם: קו מפריד"],["rash","פריחה בעור"],["hash","סולמית (#)"]],
  listen:[["shack",["sack","shack","shock"]],["mesh",["mess","mesh"]],["lash",["lass","lash"]]],
  ladder:["sack","shack","shock","sock","sick"],
  reads:[["a shack on a hill","צריף על גבעה"],["Josh and his mom","ג׳וש ואמא שלו"],["Josh got a shot.","ג׳וש קיבל זריקה."],
         ["Pam is in the shack.","פאם בצריף."],["It is a big shock!","זה הלם גדול!"]],
  para:[["Josh is sick.","ג׳וש חולה."],["Josh has to get a shot.","ג׳וש צריך לקבל זריקה."],["Josh is in shock!","ג׳וש בהלם!"],
        ["Josh got the shot. It is not bad.","ג׳וש קיבל את הזריקה. זה לא נורא."],["Mom gets Josh hot mush.","אמא מביאה לג׳וש דייסה חמה."],["Josh naps in his bed.","ג׳וש נמנם במיטה שלו."]]
 },
 ch:{
  words:[["itch","גירוד"],["chip","צ׳יפס, שבב"],["chin","סנטר"],["chat","לפטפט"],["chop","לקצוץ"],["chick","אפרוח"],["rich","עשיר"],["much","הרבה"],
         ["catch","לתפוס"],["match","גפרור, משחק"],["patch","טלאי"],["fetch","להביא"],["chess","שחמט"],["check","לבדוק"],["inch","אינץ׳ (2.5 ס״מ)"],["chill","קריר. גם: להירגע"]],
  listen:[["witch",["wish","witch"]],["such",["such","much"]],["latch",["lash","latch"]]],
  ladder:["hatch","hitch","pitch","ditch"],
  reads:[["a witch in a hut","מכשפה בבקתה"],["lunch for Chad","ארוחת צהריים לצ׳אד"],["Chad can munch a bun.","צ׳אד יכול ללעוס לחמנייה."],
         ["The witch had a big pot.","למכשפה היה סיר גדול."],["Such a hot lunch!","איזו ארוחת צהריים חמה!"]],
  para:[["Chad has a pet hen.","לצ׳אד יש תרנגולת."],["The hen is in a hutch.","התרנגולת בלול."],["Chad sits on a bench with his lunch.","צ׳אד יושב על ספסל עם ארוחת הצהריים שלו."],
        ["The hen gets on the bench.","התרנגולת עולה על הספסל."],["The hen pecks at the lunch!","התרנגולת מנקרת את ארוחת הצהריים!"],["Chad and the hen munch and munch.","צ׳אד והתרנגולת לועסים ולועסים."]]
 },
 th:{
  words:[["thin","דק, רזה"],["thick","עבה"],["bath","אמבטיה"],["math","מתמטיקה"],["moth","עש"],["path","שביל"],["with","עם"],["this","זה, הזה"],
         ["that","ההוא, ש-"],["them","אותם"],["when","מתי, כש-"],["which","איזה"],["thud","חבטה"],["whip","שוט. גם: להקציף"],["tenth","עשירי"],["sixth","שישי"]],
  listen:[["than",["than","then","thin"]],["sick",["sick","thick"]],["fin",["fin","thin"]]],
  ladder:["ten","then","than","tan"],
  reads:[["Beth and Seth","בת׳ וסת׳"],["When is lunch?","מתי ארוחת הצהריים?"],["Which hat is his?","איזה כובע הוא שלו?"],
         ["Then the dog got up.","ואז הכלב קם."],["Beth can sit with them.","בת׳ יכולה לשבת איתם."]],
  para:[["Seth has a cat, Whiz.","לסת׳ יש חתול, וויז."],["Whiz can run with Seth.","וויז יכול לרוץ עם סת׳."],["When Seth sits, Whiz sits.","כשסת׳ יושב, וויז יושב."],
        ["Then Whiz hid in the shed.","ואז וויז התחבא במחסן."],["Which shed? That shed!","איזה מחסן? המחסן ההוא!"],["Seth gets Whiz. Whiz is with him.","סת׳ מוצא את וויז. וויז איתו."]]
 },
 ng:{
  words:[["ring","טבעת. גם: לצלצל"],["king","מלך"],["sing","לשיר"],["wing","כנף"],["long","ארוך"],["song","שיר"],["sink","כיור. גם: לשקוע"],["pink","ורוד"],
         ["bank","בנק"],["wink","קריצה"],["fox","שועל"],["six","שש"],["hang","לתלות"],["lung","ריאה"],["junk","גרוטאות, זבל"],["mix","לערבב"]],
  listen:[["thing",["thin","thing","think"]],["fang",["fan","fang"]],["tank",["tack","tank"]]],
  ladder:["sang","sung","rung","rang","bang"],
  reads:[["a bang and a honk","בום וצפירה"],["The bell rang.","הפעמון צלצל."],["Hank can think.","האנק יודע לחשוב."],
         ["The ship sank.","הספינה טבעה."],["Max can fix the van.","מקס יכול לתקן את הטנדר."]],
  para:[["Hank has a fish tank.","להאנק יש אקווריום."],["Hank sang to the fish.","האנק שר לדג."],["The fish hid in a box.","הדג התחבא בקופסה."],
        ["Then the bell rang.","ואז הפעמון צלצל."],["Hank ran to the van.","האנק רץ לטנדר."],["The fish is back. Thanks, Hank!","הדג יצא שוב. תודה, האנק!"]]
 },
 r2:{
  words:[["ship","ספינה"],["chip","צ׳יפס, שבב"],["thin","דק, רזה"],["duck","ברווז"],["ring","טבעת"],["bell","פעמון"],["fish","דג"],["chick","אפרוח"],
         ["bath","אמבטיה"],["sink","כיור"],["kiss","נשיקה"],["which","איזה"],["shock","הלם"],["check","לבדוק"],["tank","מיכל, טנק"],["whip","שוט. גם: להקציף"]],
  listen:[["shin",["chin","shin","thin"]],["mesh",["mesh","mess"]],["sung",["sun","sung","sunk"]],["dock",["deck","dock","duck"]]],
  ladder:["mat","math","mash","cash","catch"],
  reads:[["a moth on a dish","עש על צלחת"],["a king and his chess set","מלך וערכת השחמט שלו"],["Rick had a rash on his neck.","לריק הייתה פריחה על הצוואר."],
         ["When will Hank get back?","מתי האנק יחזור?"],["Hush! The pup naps in the shed.","ששש! הגור נמנם במחסן."]],
  para:[["Chad and Beth sit on a dock.","צ׳אד ובת׳ יושבים על רציף."],["Chad has a fishing rod.","לצ׳אד יש חכה."],["Then a big thing tugs on the rod!","ואז משהו גדול מושך את החכה!"],
        ["Chad and Beth tug and tug.","צ׳אד ובת׳ מושכים ומושכים."],["It is a big, wet sock!","זו גרב גדולה ורטובה!"],["Beth and Chad yell: Such luck!","בת׳ וצ׳אד צועקים: איזה מזל!"]]
 },
 /* ===== עולם 3: גבעת הצירופים ===== */
 bl1:{
  words:[["stop","לעצור"],["frog","צפרדע"],["flag","דגל"],["crab","סרטן"],["drum","תוף"],["clap","למחוא כפיים"],["snap","לפצח, להקיש"],["plan","תוכנית"],
         ["spin","להסתובב"],["step","צעד, מדרגה"],["swim","לשחות"],["grin","חיוך רחב"],["sled","מזחלת"],["plum","שזיף"],["brick","לבנה"],["glad","שמח"]],
  listen:[["slip",["sip","slip","lip"]],["crib",["crib","rib"]],["fled",["fed","fled","led"]],["snack",["sack","snack","snap"]]],
  ladder:["rim","grim","grip","trip","trap","tram"],
  reads:[["a black cat","חתול שחור"],["a snack for Fred","חטיף לפרד"],["Fred can skip and jog.","פרד יודע לדלג ולרוץ ריצה קלה."],
         ["The cat slid on the mat.","החתול החליק על השטיחון."],["Did Glen trip?","האם גלן מעד?"]],
  para:[["Fred has a black cat, Plop.","לפרד יש חתול שחור, פלופ."],["Plop slips on the wet rug.","פלופ מחליק על השטיח הרטוב."],["Plop grabs a snack.","פלופ חוטף חטיף."],
        ["Fred: Drop it, Plop!","פרד: תפיל את זה, פלופ!"],["Plop drops the snack.","פלופ מפיל את החטיף."],["Fred pets Plop, and Plop sits still.","פרד מלטף את פלופ, ופלופ יושב בשקט."]]
 },
 bl2:{
  words:[["hand","יד"],["sand","חול"],["tent","אוהל"],["nest","קן"],["lamp","מנורה"],["jump","לקפוץ"],["milk","חלב"],["gift","מתנה"],
         ["belt","חגורה"],["desk","שולחן כתיבה"],["best","הכי טוב"],["help","לעזור"],["pond","בריכה, אגם קטן"],["wind","רוח. גם: לפתל (נהגה וַיינְד)"],["lift","להרים"],["mask","מסכה"]],
  listen:[["went",["wet","went","west"]],["mint",["mitt","mint"]],["camp",["cap","camp","cramp"]]],
  ladder:["men","mend","bend","bent","rent","rest"],
  reads:[["a soft hat","כובע רך"],["a list and a pen","רשימה ועט"],["Kent can bend and stand.","קנט יכול להתכופף ולעמוד."],
         ["Mom left the bag.","אמא השאירה את התיק."],["The dog can sniff the rug.","הכלב יכול לרחרח את השטיח."]],
  para:[["Ann went to camp.","אן נסעה למחנה."],["At camp, Ann felt sad.","במחנה, אן הרגישה עצובה."],["Ann had no pals at camp.","לאן לא היו חברים במחנה."],
        ["Then Kim sat next to Ann.","ואז קים ישבה ליד אן."],["Kim and Ann went on a hunt for bugs.","קים ואן יצאו לציד חרקים."],["Ann is not sad. Ann has a pal!","אן לא עצובה. לאן יש חברה!"]]
 },
 bl3:{
  words:[["string","חוט"],["strap","רצועה"],["strong","חזק"],["split","לפצל, לחלק"],["splash","התזה, שפריץ"],["scrub","לקרצף"],["scrap","פיסה, שארית"],["spring","אביב. גם: קפיץ"],
         ["sprint","ריצה מהירה"],["squid","דיונון"],["shrimp","שרימפס"],["scratch","לשרוט, לגרד"],["strip","פס, רצועה"],["strict","קפדן"],["script","תסריט"],["shrink","להתכווץ"]],
  listen:[["struck",["stuck","struck"]],["splat",["spat","splat"]],["shred",["shed","shred"]]],
  ladder:["sum","rum","drum","strum"],
  reads:[["a big stretch","מתיחה גדולה"],["Fred can strum.","פרד יודע לפרוט על גיטרה."],["Splat! The egg fell.","פלאץ! הביצה נפלה."],
         ["The cat is stuck in the shrub.","החתול תקוע בשיח."],["Fred shreds the list.","פרד גורס את הרשימה."]],
  para:[["Greg has a dog, Scruff.","לגרג יש כלב, סקראף."],["Scruff can stretch and jump.","סקראף יודע להתמתח ולקפוץ."],["Scruff got stuck in a shrub.","סקראף נתקע בשיח."],
        ["Greg ran to the shrub.","גרג רץ אל השיח."],["Greg gets Scruff out. Splat! In the mud.","גרג מוציא את סקראף. פלאץ! לתוך הבוץ."],["Scruff is a mess, and Greg is a mess!","סקראף מלוכלך, וגם גרג מלוכלך!"]]
 },
 s:{
  words:[["ants","נמלים"],["eggs","ביצים"],["cats","חתולים"],["dogs","כלבים"],["bugs","חרקים"],["beds","מיטות"],["pens","עטים"],["boxes","קופסאות"],
         ["foxes","שועלים"],["dishes","צלחות"],["wishes","משאלות"],["buses","אוטובוסים"],["pigs","חזירים"],["maps","מפות"],["dresses","שמלות"],["benches","ספסלים"]],
  listen:[["hens",["hen","hens"]],["fixes",["fix","fixes"]],["nuts",["nut","nuts"]]],
  ladder:["bag","bags","rags","rag","rug","rugs"],
  reads:[["six hens","שש תרנגולות"],["ten red hats","עשרה כובעים אדומים"],["The kids sit on the rugs.","הילדים יושבים על השטיחים."],
         ["Mom fixes the lamps.","אמא מתקנת את המנורות."],["The ducks swim in the ponds.","הברווזים שוחים בבריכות."]],
  para:[["Tom has ten frogs.","לטום יש עשר צפרדעים."],["The frogs sit on logs.","הצפרדעים יושבות על בולי עץ."],["The frogs jump in the ponds.","הצפרדעים קופצות לבריכות."],
        ["Tom gets nets and jugs.","טום מביא רשתות וכדים."],["The frogs hop on the rocks.","הצפרדעים מקפצות על הסלעים."],["Tom claps. Frogs and kids hop and splash!","טום מוחא כפיים. צפרדעים וילדים מקפצים ומתיזים מים!"]]
 },
 heart1:{
  words:[["the","ה- (הידיעה)"],["was","היה"],["of","של"],["to","אל, ל-"],["said","אמר"],["are","הם, אתם (בהווה)"],["you","את, אתה, אתם"],["your","שלך, שלכם"],
         ["they","הם, הן"],["have","יש לי, יש להם"],["do","לעשות"],["what","מה"],["were","היו"],["there","שם"],["where","איפה"],["says","אומר"]],
  irreg:{were:"נשמעת <b>\"וֶור\"</b>: ה-e בסוף שקטה, ו-er נשמעת כמו ב-her.",
         there:"נשמעת <b>\"דֶ׳ר\"</b>: th רכה, ו-ere נשמעת אֶר. בדיוק כמו their.",
         where:"נשמעת <b>\"וֶור\"</b>: ה-h שקטה, ו-ere נשמעת אֶר.",
         says:"נשמעת <b>\"סֶז\"</b>: ay נשמעת אֶ קצרה, וה-s כמו ז. בדיוק כמו said."},
  listen:[["put",["put","pot","pat"]],["from",["from","form","frog"]],["full",["full","fill","fell"]]],
  reads:[["a cup of hot milk","כוס חלב חם"],["They are in the tent.","הם באוהל."],["What do you have?","מה יש לך?"],
         ["Your hat was wet.","הכובע שלך היה רטוב."],["Mom said: Get in bed!","אמא אמרה: תיכנס למיטה!"]],
  para:[["Sam and Pam have a dog.","לסאם ולפאם יש כלב."],["The dog was in the pond.","הכלב היה בבריכה."],["What a mess!","איזה בלגן!"],
        ["Mom said: Do you have a rag?","אמא אמרה: יש לכם סמרטוט?"],["They rub the dog with the rag.","הם משפשפים את הכלב עם הסמרטוט."],["Your dog is not wet, said Mom.","״הכלב שלכם כבר לא רטוב״, אמרה אמא."]]
 },
 r2b:{
  words:[["stamp","בול"],["frog","צפרדע"],["hand","יד"],["tent","אוהל"],["strap","רצועה"],["split","לפצל"],["cats","חתולים"],["boxes","קופסאות"],
         ["jump","לקפוץ"],["crab","סרטן"],["splash","התזה"],["gifts","מתנות"],["twist","לסובב"],["crisp","פריך"],["blend","לערבב"],["skunk","בואש"]],
  listen:[["slim",["slim","slam","swim"]],["trust",["trust","rust"]],["stuck",["stuck","stack","stick"]]],
  ladder:["rip","drip","drop","crop","prop"],
  reads:[["a flag and a drum","דגל ותוף"],["plums and nuts","שזיפים ואגוזים"],["Brad slept in a hut.","בראד ישן בבקתה."],
         ["Gran has a big stack of hats.","לסבתא יש ערימה גדולה של כובעים."],["The grass is damp.","הדשא לח."]],
  para:[["Gran and Brad went to the pond.","סבתא ובראד הלכו לבריכה."],["Brad has a net and a jug.","לבראד יש רשת וכד."],["Brad spots a fish in the pond.","בראד מבחין בדג בבריכה."],
        ["Brad stands still and grips the net.","בראד עומד בשקט ואוחז ברשת."],["Swish! Brad lifts the net.","ווש! בראד מרים את הרשת."],["In the net is just mud. Gran grins.","ברשת יש רק בוץ. סבתא מחייכת."]]
 },
 /* ===== עולם 4: אגם ה-e הקסומה וה-y ===== */
 ae:{
  words:[["ape","קוף גדול"],["ate","אכל"],["cake","עוגה"],["game","משחק"],["name","שם"],["lake","אגם"],["gate","שער"],["tape","סרט הדבקה"],
         ["cape","גלימה"],["made","עשה, הכין"],["wave","גל. גם: לנופף"],["plane","מטוס"],["bake","לאפות"],["safe","בטוח. גם: כספת"],["grape","ענב"],["skate","להחליק"]],
  listen:[["mane",["man","mane"]],["cane",["can","cane"]],["pale",["pal","pale"]],["fade",["fad","fade"]]],
  ladder:["mat","mate","late","lane","pane","pan"],
  reads:[["a snake in a cave","נחש במערה"],["a big crate","ארגז גדול"],["Kate came late.","קייט הגיעה מאוחר."],
         ["Dave gave Kate a vase.","דייב נתן לקייט אגרטל."],["Jane is brave.","ג׳יין אמיצה."]],
  para:[["Dave has a pet snake, Blaze.","לדייב יש נחש, בלייז."],["Blaze naps in a crate.","בלייז נמנם בארגז."],["Dave did not shut the crate.","דייב לא סגר את הארגז."],
        ["Blaze slid to the shade.","בלייז החליק אל הצל."],["Dave ran to the shade.","דייב רץ אל הצל."],["Dave gave Blaze a hug, and Blaze is back in the crate.","דייב נתן לבלייז חיבוק, ובלייז חזר לארגז."]]
 },
 ie:{
  words:[["ice","קרח"],["bike","אופניים"],["kite","עפיפון"],["time","זמן"],["five","חמש"],["ride","לרכוב"],["line","קו, שורה"],["pine","אורן"],
         ["hide","להתחבא"],["nine","תשע"],["smile","חיוך"],["white","לבן"],["bite","לנשוך"],["slide","מגלשה"],["wipe","לנגב"],["prize","פרס"]],
  listen:[["fine",["fin","fine"]],["dime",["dim","dime"]],["ripe",["rip","ripe"]],["spine",["spin","spine"]]],
  ladder:["win","wine","wide","wife","life","lime"],
  reads:[["a ripe lime","ליים בשל"],["a fire in the pit","אש בבור"],["Mike likes limes.","מייק אוהב ליים."],
         ["Mike and his wife dine.","מייק ואשתו סועדים."],["Is it fine?","האם זה בסדר?"]],
  para:[["Mike has a fine dog, Spike.","למייק יש כלב נהדר, ספייק."],["Spike likes to dive in the pond.","ספייק אוהב לצלול לבריכה."],["Spike and Mike hike a mile.","ספייק ומייק צועדים מייל."],
        ["Mike has to rest a while.","מייק צריך לנוח קצת."],["Spike shakes, and Mike is wet!","ספייק מתנער, ומייק רטוב!"],["Mike likes Spike a lot.","מייק אוהב את ספייק מאוד."]]
 },
 oe:{
  words:[["home","בית"],["bone","עצם"],["nose","אף"],["rose","ורד"],["hope","תקווה"],["note","פתק"],["rope","חבל"],["hole","חור"],
         ["joke","בדיחה"],["stone","אבן"],["phone","טלפון"],["cone","גביע, קונוס"],["hose","צינור השקיה"],["globe","גלובוס"],["smoke","עשן"],["stove","כיריים"]],
  listen:[["code",["cod","code"]],["robe",["rob","robe"]],["slope",["slop","slope"]]],
  ladder:["cod","code","mode","mole","pole","poke"],
  reads:[["a mole on the slope","חפרפרת על המדרון"],["a lone pole","עמוד בודד"],["Mom drove to the pond.","אמא נסעה לבריכה."],
         ["Bob broke a pole.","בוב שבר עמוד."],["Tom woke up at nine.","טום התעורר בתשע."]],
  para:[["Jo has a mole.","לג׳ו יש חפרפרת."],["The mole dug and dug.","החפרפרת חפרה וחפרה."],["Jo woke up and spoke to the mole.","ג׳ו התעוררה ודיברה עם החפרפרת."],
        ["The mole poked up.","החפרפרת הציצה למעלה."],["Jo froze.","ג׳ו קפאה במקום."],["Jo smiled and let the mole be.","ג׳ו חייכה ונתנה לחפרפרת להיות."]]
 },
 ue:{
  words:[["use","להשתמש"],["cute","חמוד"],["cube","קובייה"],["tube","צינור"],["mule","פרד"],["rule","חוק"],["flute","חליל"],["tune","מנגינה"],
         ["dune","דיונה, גבעת חול"],["these","אלה"],["theme","נושא"],["mute","שקט, בלי קול"],["rude","גס רוח"],["prune","שזיף מיובש"],["eve","ערב שלפני חג"],["plume","נוצה"]],
  listen:[["huge",["hug","huge"]],["cut",["cut","cute"]],["them",["them","theme"]]],
  ladder:["fun","fume","fuse","fuss"],
  reads:[["a huge tub","אמבט ענק"],["Pete and Steve","פיט וסטיב"],["Luke has a huge mug.","ללוק יש ספל ענק."],
         ["Steve will compete.","סטיב יתחרה."],["Can Luke fix the fuse?","האם לוק יכול לתקן את הנתיך?"]],
  para:[["Pete has a huge pup, Duke.","לפיט יש גור ענק, דיוק."],["Duke likes Steve.","דיוק אוהב את סטיב."],["Steve hums to Duke.","סטיב מזמזם לדיוק."],
        ["Duke sits on Steve!","דיוק מתיישב על סטיב!"],["Steve: Duke, you are huge!","סטיב: דיוק, אתה ענק!"],["Pete gets Duke off. Steve is fine.","פיט מוריד את דיוק. סטיב בסדר."]]
 },
 cg:{
  words:[["ice","קרח"],["city","עיר"],["cent","סנט"],["face","פנים"],["race","מרוץ"],["rice","אורז"],["mice","עכברים"],["gem","אבן חן"],
         ["page","עמוד"],["cage","כלוב"],["edge","קצה"],["badge","תג"],["nice","נחמד"],["fence","גדר"],["huge","ענק"],["judge","שופט"]],
  listen:[["lace",["lack","lace"]],["stage",["stag","stage"]],["spice",["spice","spike"]]],
  ladder:["rag","rage","wage","sage","sale"],
  reads:[["a slice of cake","פרוסת עוגה"],["the price of gas","מחיר הדלק"],["Grace can dance.","גרייס יודעת לרקוד."],
         ["Tim is at the gym.","טים בחדר הכושר."],["Place the cup on the ledge.","שים את הכוס על המדף."]],
  para:[["Grace has a pet, Spice.","לגרייס יש חיית מחמד, ספייס."],["Spice can dance on the stage.","ספייס יודע לרקוד על הבמה."],["Spice gets a prize.","ספייס מקבל פרס."],
        ["Grace has a slice of cake for Spice.","לגרייס יש פרוסת עוגה בשביל ספייס."],["Spice ate the slice.","ספייס אכל את הפרוסה."],["Grace gave Spice a big hug.","גרייס נתנה לספייס חיבוק גדול."]]
 },
 y1:{
  words:[["my","שלי"],["by","ליד, על ידי"],["fly","לעוף. גם: זבוב"],["cry","לבכות"],["dry","יבש"],["try","לנסות"],["sky","שמיים"],["shy","ביישן"],
         ["why","למה"],["spy","מרגל"],["fry","לטגן"],["sly","ערמומי"],["pry","לחטט"],["spry","זריז ורענן"],["sty","דיר חזירים"],["ply","שכבה"]],
  listen:[["fly",["fly","flee","flu"]],["try",["try","tray","tree"]],["cry",["cry","crow"]]],
  ladder:["sky","sly","sty","spy","spry"],
  reads:[["my red kite","העפיפון האדום שלי"],["a bike by the gate","אופניים ליד השער"],["Why is Jake sad?","למה ג׳ייק עצוב?"],
         ["Jake lost his kite.","ג׳ייק איבד את העפיפון שלו."],["My mom will help him.","אמא שלי תעזור לו."]],
  para:[["Jake has a kite.","לג׳ייק יש עפיפון."],["The kite is red and white.","העפיפון אדום ולבן."],["Jake runs by the lake.","ג׳ייק רץ ליד האגם."],
        ["The wind lifts the kite up, up, up!","הרוח מרימה את העפיפון למעלה, למעלה, למעלה!"],["Then the kite gets stuck in a pine.","ואז העפיפון נתקע בעץ אורן."],["Why me? said Jake. Then his mom got the kite.","״למה אני?״ אמר ג׳ייק. ואז אמא שלו הורידה את העפיפון."]]
 },
 y2:{
  words:[["happy","שמח","ˈhap·py"],["funny","מצחיק","ˈfun·ny"],["sunny","שמשי","ˈsun·ny"],["puppy","גור כלבים","ˈpup·py"],["baby","תינוק","ˈba·by"],["candy","סוכרייה","ˈcan·dy"],
         ["lucky","בר מזל","ˈluck·y"],["silly","טיפשי, מצחיק","ˈsil·ly"],["fifty","חמישים","ˈfif·ty"],["penny","פני, מטבע קטן","ˈpen·ny"],["jelly","ג׳לי","ˈjel·ly"],["windy","סוער, עם רוח","ˈwind·y"],
         ["messy","מבולגן","ˈmes·sy"],["twenty","עשרים","ˈtwen·ty"],["muddy","מלא בוץ","ˈmud·dy"],["belly","בטן","ˈbel·ly"]],
  listen:[["daddy",["daddy","dad"]],["kitty",["kitty","kit"]],["fussy",["fuss","fussy"]]],
  ladder:["fog","foggy","soggy"],
  reads:[["a fussy kitty","חתלתולה בררנית"],["a tidy desk","שולחן מסודר"],["Daddy is grumpy.","אבא מצוברח."],
         ["The kitty is tiny.","החתלתולה קטנטנה."],["Ziggy is a jolly pup.","זיגי הוא גור עליז."]],
  para:[["Molly has a kitty, Fluffy.","למולי יש חתלתולה, פלאפי."],["Fluffy is tiny and fussy.","פלאפי קטנטנה ובררנית."],["Fluffy hid in a dusty box.","פלאפי התחבאה בקופסה מאובקת."],
        ["Molly is grumpy.","מולי מצוברחת."],["Then Fluffy pops up. Molly is jolly!","ואז פלאפי מופיעה פתאום. מולי עליזה!"],["Molly hugs her tiny kitty.","מולי מחבקת את החתלתולה הקטנטנה שלה."]]
 },
 open:{
  words:[["go","ללכת"],["no","לא"],["so","כל כך, אז"],["he","הוא"],["me","אותי, לי"],["we","אנחנו"],["she","היא"],["be","להיות"],
         ["hi","היי"],["flu","שפעת"],["robot","רובוט","ˈro·bot"],["music","מוזיקה","ˈmu·sic"],["solo","סולו, לבד","ˈso·lo"],["tulip","צבעוני (פרח)","ˈtu·lip"],["bonus","בונוס","ˈbo·nus"],["duo","צמד","ˈdu·o"]],
  listen:[["hen",["he","hen"]],["got",["go","got"]],["wet",["we","wet"]]],
  ladder:["bed","be","me","met"],
  reads:[["a tiny tiger","נמר קטנטן"],["No, Jo!","לא, ג׳ו!"],["She is so happy.","היא כל כך שמחה."],
         ["We will be at home.","אנחנו נהיה בבית."],["He is a pilot.","הוא טייס."]],
  para:[["Jo has a pony.","לג׳ו יש פוני."],["The pony is so tiny!","הפוני כל כך קטנטן!"],["Jo and the pony go to the lake.","ג׳ו והפוני הולכים לאגם."],
        ["She rides the pony by the lake.","היא רוכבת על הפוני ליד האגם."],["The pony likes Jo a lot.","הפוני אוהב את ג׳ו מאוד."],["Jo hums a tune. The pony nods.","ג׳ו מזמזמת מנגינה. הפוני מהנהן."]]
 },
 r3:{
  words:[["cake","עוגה"],["bike","אופניים"],["home","בית"],["cute","חמוד"],["my","שלי"],["happy","שמח","ˈhap·py"],["go","ללכת"],["city","עיר","ˈcit·y"],
         ["page","עמוד"],["she","היא"],["fly","לעוף"],["smile","חיוך"],["snake","נחש"],["rope","חבל"],["tune","מנגינה"],["nice","נחמד"]],
  listen:[["hop",["hop","hope"]],["shine",["shin","shine"]],["cub",["cub","cube"]],["tap",["tap","tape"]]],
  ladder:["rid","ride","hide","hike","like","lime"],
  reads:[["a white kite","עפיפון לבן"],["a muddy bone","עצם מלאה בוץ"],["Kate rode a pony.","קייט רכבה על פוני."],
         ["The baby can wave.","התינוק יודע לנופף."],["Why is the gate shut?","למה השער סגור?"]],
  para:[["Mike has a plan.","למייק יש תוכנית."],["He will bake lime buns.","הוא יאפה לחמניות ליים."],["He bakes and bakes.","הוא אופה ואופה."],
        ["Oh no! The buns are dry.","אוי לא! הלחמניות יבשות."],["Mike is sad. Then Jane comes.","מייק עצוב. ואז ג׳יין מגיעה."],["Jane: I like dry buns. Yum!","ג׳יין: אני אוהבת לחמניות יבשות. טעים!"]]
 },
 /* ===== עולם 5: הר צמדי התנועות ===== */
 ee:{
  words:[["eat","לאכול"],["east","מזרח"],["see","לראות"],["bee","דבורה"],["tree","עץ"],["feet","רגליים"],["sheep","כבשה, כבשים"],["green","ירוק"],
         ["sea","ים"],["tea","תה"],["leaf","עלה"],["dream","חלום"],["sleep","לישון"],["beach","חוף ים"],["teeth","שיניים"],["seed","זרע"]],
  listen:[["peel",["pill","peel"]],["beat",["bat","bet","beat"]],["leap",["lap","lip","leap"]],["deep",["dip","deep"]]],
  ladder:["bed","bead","beak","peak","peek","week"],
  reads:[["a clean sheet","סדין נקי"],["a peach and a pea","אפרסק ואפונה"],["Pete can sweep.","פיט יודע לטאטא."],
         ["The seal can swim.","כלב הים יודע לשחות."],["Keep the heat in.","שמרי את החום בפנים."]],
  para:[["Lee has a pet seal, Squeak.","ללי יש כלב ים, סקוויק."],["Squeak likes to swim deep.","סקוויק אוהב לשחות עמוק."],["Each week, Lee feeds Squeak a big meal.","בכל שבוע, לי מאכילה את סקוויק בארוחה גדולה."],
        ["Squeak gets a fish and squeals.","סקוויק מקבל דג וצווח."],["Then Squeak naps in the heat.","ואז סקוויק נמנם בחום."],["Lee peeks at Squeak. Sweet seal!","לי מציצה על סקוויק. איזה כלב ים מתוק!"]]
 },
 ai:{
  words:[["aim","לכוון"],["aid","עזרה"],["rain","גשם"],["train","רכבת"],["tail","זנב"],["mail","דואר"],["snail","חילזון"],["wait","לחכות"],
         ["day","יום"],["play","לשחק"],["say","להגיד"],["tray","מגש"],["paint","לצבוע"],["stay","להישאר"],["gray","אפור"],["brain","מוח"]],
  listen:[["main",["man","main"]],["bait",["bat","bait"]],["pay",["pay","pie"]]],
  ladder:["lad","laid","maid","may","way"],
  reads:[["a pail of sand","דלי של חול"],["a big sail","מפרש גדול"],["Gail may go.","גייל יכולה ללכת."],
         ["The hay is wet.","החציר רטוב."],["Ray paid for the bait.","ריי שילם על הפיתיון."]],
  para:[["Gail and Ray sail on the bay.","גייל וריי שטים במפרץ."],["Ray has bait in a pail.","לריי יש פיתיון בדלי."],["Gail sits by the sail.","גייל יושבת ליד המפרש."],
        ["Ray gets a fish. Yay!","ריי תופס דג. יש!"],["Then the waves get big.","ואז הגלים נעשים גדולים."],["Gail and Ray sail back, safe.","גייל וריי שטים בחזרה, בשלום."]]
 },
 oa:{
  words:[["oak","אלון"],["oat","שיבולת שועל"],["boat","סירה"],["coat","מעיל"],["goat","עז"],["road","כביש, דרך"],["soap","סבון"],["toast","טוסט"],
         ["snow","שלג"],["slow","איטי"],["grow","לגדול"],["toe","אצבע של הרגל"],["loaf","כיכר לחם"],["foam","קצף"],["show","להראות. גם: הצגה"],["float","לצוף"]],
  listen:[["toad",["tad","toad"]],["load",["lad","load"]],["low",["lay","low"]],["hoe",["hoe","he"]]],
  ladder:["mat","moat","moan","loan","load"],
  reads:[["a toad on a log","קרפדה על בול עץ"],["a row of tents","שורה של אוהלים"],["Joan can row.","ג׳ואן יודעת לחתור."],
         ["The crow is black.","העורב שחור."],["Do not moan, Joe!","אל תתבכיין, ג׳ו!"]],
  para:[["Joan has a pet toad, Bo.","לג׳ואן יש קרפדה, בו."],["Bo can croak.","בו יודע לקרקר."],["Joan and Bo row on the pond.","ג׳ואן ובו חותרים בבריכה."],
        ["A crow lands next to Bo.","עורב נוחת ליד בו."],["Bo croaks at the crow.","בו מקרקר על העורב."],["The crow flies off. Go, Bo!","העורב עף משם. קדימה, בו!"]]
 },
 igh:{
  words:[["high","גבוה"],["night","לילה"],["light","אור"],["right","ימין, נכון"],["sight","ראייה, מראה"],["tie","עניבה. גם: לקשור"],["pie","פשטידה, פאי"],["lie","לשקר. גם: לשכב"],
         ["find","למצוא"],["kind","נחמד, סוג"],["mind","מוח, דעת"],["wild","פראי"],["bright","בהיר, מבריק"],["flight","טיסה"],["child","ילד"],["sigh","אנחה"]],
  listen:[["might",["mitt","might"]],["mild",["mild","mill"]],["blind",["blend","blind"]]],
  ladder:["mitt","might","tight","thigh"],
  reads:[["a tight lid","מכסה הדוק"],["a blind mole","חפרפרת עיוורת"],["Tim might be late.","טים אולי יאחר."],
         ["Do not fight, kids!","אל תריבו, ילדים!"],["The day is mild.","היום נעים, לא חם ולא קר."]],
  para:[["It is late, and Mike is in bed.","מאוחר, ומייק במיטה."],["Mike has a fright.","מייק נבהל."],["Is it a bat? Is it a mole?","האם זה עטלף? האם זו חפרפרת?"],
        ["Mike grips his pillow tight.","מייק אוחז חזק בכרית שלו."],["Mom: It is just a moth, Mike.","אמא: זה רק עש, מייק."],["Mike smiles. Then he sleeps.","מייק מחייך. ואז הוא נרדם."]]
 },
 oo:{
  words:[["moon","ירח"],["zoo","גן חיות"],["food","אוכל"],["spoon","כפית"],["room","חדר"],["cool","קריר, מגניב"],["pool","בריכה"],["book","ספר"],
         ["look","להסתכל"],["cook","לבשל"],["foot","כף רגל"],["wood","עץ (חומר)"],["tooth","שן"],["boot","מגף"],["good","טוב"],["hook","וו"]],
  listen:[["fool",["full","fool"]],["noon",["none","noon"]],["took",["took","tick","tuck"]]],
  ladder:["boo","boom","broom","bloom","gloom"],
  reads:[["a broom and a mop","מטאטא ומגב"],["a goose on the roof","אווז על הגג"],["Luke took a nap at noon.","לוק נמנם בצהריים."],
         ["The moose is huge.","האייל ענק."],["Boo! said Ted.","״בו!״ אמר טד."]],
  para:[["Ted has a goose, Zoom.","לטד יש אווז, זום."],["Zoom stood on the roof.","זום עמד על הגג."],["Ted got a broom.","טד הביא מטאטא."],
        ["Shoo, Zoom, shoo!","שו, זום, שו!"],["Zoom swoops down to Ted.","זום צולל למטה אל טד."],["Ted and Zoom are pals.","טד וזום חברים."]]
 },
 ew:{
  words:[["new","חדש"],["few","מעט"],["dew","טל"],["chew","ללעוס"],["grew","גדל"],["flew","עף"],["blew","נשף"],["stew","תבשיל"],
         ["blue","כחול"],["glue","דבק"],["true","נכון, אמיתי"],["clue","רמז"],["drew","צייר"],["crew","צוות"],["screw","בורג"],["threw","זרק"]],
  listen:[["brew",["brew","brow"]],["cue",["cue","cow"]],["sue",["sue","see","saw"]]],
  ladder:["blow","brow","brew","brews"],
  reads:[["the news at nine","החדשות בתשע"],["a statue in the park","פסל בפארק"],["Sue knew it.","סו ידעה את זה."],
         ["Andrew can rescue the cat.","אנדרו יכול להציל את החתול."],["The cat said mew.","החתול אמר מיאו."]],
  para:[["It is Tuesday.","היום יום שלישי."],["Andrew and Sue go to the zoo.","אנדרו וסו הולכים לגן החיות."],["Sue sees a newt in a pond.","סו רואה טריטון בבריכה."],
        ["Andrew: Is it a lizard?","אנדרו: האם זו לטאה?"],["Sue: No, it is a newt. I knew it!","סו: לא, זה טריטון. ידעתי!"],["They tell the news to Mom.","הם מספרים את החדשות לאמא."]]
 },
 heart2:{
  words:[["one","אחד"],["two","שתיים"],["once","פעם אחת"],["does","עושה. בשאלה: האם"],["come","לבוא"],["some","קצת, כמה"],["done","גמור, נעשה"],["gone","הלך, נעלם"],
         ["love","אהבה, לאהוב"],["give","לתת"],["live","לגור, לחיות"],["who","מי"],["none","אף אחד, כלום"],["whose","של מי"],["move","לזוז"],["other","אחר"]],
  irreg:{none:"נשמעת <b>\"נַאן\"</b>: o נשמעת אַ, בדיוק כמו ב-one. ה-e בסוף שקטה ולא עושה קסם.",
         whose:"נשמעת <b>\"הוּז\"</b>: ה-w שקטה, o נשמעת אוּ, וה-s כמו ז. כמו who.",
         move:"נשמעת <b>\"מוּב\"</b> עם v: o נשמעת אוּ. ה-e בסוף שקטה.",
         other:"נשמעת <b>\"אַדֶ׳ר\"</b>: o נשמעת אַ, th רכה. כמו ב-mother."},
  listen:[["glove",["glove","globe"]],["front",["front","font"]],["month",["month","moth"]]],
  reads:[["one blue glove","כפפה כחולה אחת"],["two of them","שניים מהם"],["Come in! said Mom.","״תיכנס!״ אמרה אמא."],
         ["Who has some milk?","למי יש קצת חלב?"],["Does the dog love the cat?","האם הכלב אוהב את החתול?"]],
  para:[["Once, Tom lost a glove.","פעם אחת, טום איבד כפפה."],["Tom looked in his room, but the glove was gone.","טום חיפש בחדר שלו, אבל הכפפה נעלמה."],["Who took my glove? said Tom.","״מי לקח את הכפפה שלי?״ אמר טום."],
        ["Mom said: Come and look by the front door.","אמא אמרה: בוא תסתכל ליד דלת הכניסה."],["There was the glove, under the dog!","שם הייתה הכפפה, מתחת לכלב!"],["The dog loves the glove too!","גם הכלב אוהב את הכפפה!"]]
 },
 r4:{
  words:[["tree","עץ"],["rain","גשם"],["boat","סירה"],["night","לילה"],["moon","ירח"],["book","ספר"],["new","חדש"],["day","יום"],
         ["snow","שלג"],["eat","לאכול"],["pie","פשטידה, פאי"],["blue","כחול"],["sleep","לישון"],["toast","טוסט"],["light","אור"],["spoon","כפית"]],
  listen:[["beak",["back","beak"]],["chain",["chin","chain"]],["toad",["toad","ted"]],["root",["rot","root"]]],
  ladder:["man","main","moan","mean","meat","seat"],
  reads:[["a goat on a road","עז על כביש"],["a hook and a coat","וו ומעיל"],["Neil paints the gate.","ניל צובע את השער."],
         ["The crow flew to the roof.","העורב עף לגג."],["Keep your feet dry.","תשמור שהרגליים שלך יהיו יבשות."]],
  para:[["Neil and Joan go on a hike.","ניל וג׳ואן יוצאים לטיול."],["They see a goat by the road.","הם רואים עז ליד הכביש."],["The goat chews on a weed.","העז לועסת עשב שוטה."],
        ["Joan feeds the goat a few oats.","ג׳ואן מאכילה את העז בקצת שיבולת שועל."],["The goat bleats.","העז פועה."],["Neil and Joan wave and go home.","ניל וג׳ואן מנופפים והולכים הביתה."]]
 }
});
;
/* ---- js/data/vocab-expansion-worlds-6-9.js ---- */
/* הרחבת אוצר המילים, עולמות 6 עד 9: 16 מילים בודדות בכל שלב, ובמשפטים, בפסקה, בהקשבה ובסולם יש מילים אחרות.
   נטען אחרי vocab-expansion-worlds-2-5.js ומוסיף עליו. */
Object.assign(window.LEVEL_REWRITE, {
 /* ===== עולם 6: מערת ה-r והצלילים המיוחדים ===== */
 ar:{
  words:[["arm","זרוע"],["art","אמנות"],["car","מכונית"],["star","כוכב"],["farm","חווה"],["park","פארק"],["dark","חשוך"],["jar","צנצנת"],
         ["shark","כריש"],["card","כרטיס"],["barn","אסם"],["cart","עגלה"],["yard","חצר"],["sharp","חד"],["smart","חכם"],["scarf","צעיף"]],
  listen:[["harm",["ham","harm"]],["march",["match","march"]],["part",["pat","part"]]],
  ladder:["bat","bar","bark","mark","marsh"],
  reads:[["a harp and a drum","נבל ותוף"],["a hard part","חלק קשה"],["Mark can bark like a dog.","מארק יודע לנבוח כמו כלב."],
         ["Barb will start the van.","בארב תתניע את הטנדר."],["Is it far?","האם זה רחוק?"]],
  para:[["Mark has a dog, Charlie.","למארק יש כלב, צ׳רלי."],["Charlie likes to bark.","צ׳רלי אוהב לנבוח."],["Charlie ran to the marsh.","צ׳רלי רץ אל הביצות."],
        ["Mark ran after him. It was far!","מארק רץ אחריו. זה היה רחוק!"],["Charlie has mud on his chin.","לצ׳רלי יש בוץ על הסנטר."],["Mark: Charlie, you are a mess! Charlie barks.","מארק: צ׳רלי, אתה מלוכלך כולך! צ׳רלי נובח."]]
 },
 or:{
  words:[["or","או"],["for","בשביל"],["corn","תירס"],["fork","מזלג"],["horn","קרן, צופר"],["storm","סערה"],["short","קצר"],["sport","ספורט"],
         ["born","נולד"],["north","צפון"],["fort","מבצר"],["torch","לפיד, פנס"],["horse","סוס"],["thorn","קוץ"],["stork","חסידה"],["porch","מרפסת בכניסה"]],
  listen:[["port",["pot","port"]],["form",["from","form"]],["cord",["cod","cord"]]],
  ladder:["pot","port","sort","snort"],
  reads:[["a torn shirt","חולצה קרועה"],["a cork in a jug","פקק שעם בכד"],["Norm has a sore leg.","לנורם יש רגל כואבת."],
         ["Norm got a form.","נורם קיבל טופס."],["The store is shut.","החנות סגורה."]],
  para:[["Norm has a pony, Thor.","לנורם יש פוני, ת׳ור."],["Thor can snort and stomp.","ת׳ור יודע לנחור ולרקוע ברגליים."],["In the morning, Thor is not in the barn.","בבוקר, ת׳ור לא באסם."],
        ["Norm looks for Thor on the shore.","נורם מחפש את ת׳ור על החוף."],["Thor is on the shore, by the port.","ת׳ור על החוף, ליד הנמל."],["Norm rides Thor back. Thor snorts.","נורם רוכב על ת׳ור בחזרה. ת׳ור נוחר."]]
 },
 er:{
  words:[["her","שלה, אותה"],["fern","שרך"],["term","מונח, תקופה"],["bird","ציפור"],["girl","ילדה"],["first","ראשון"],["shirt","חולצה"],["fur","פרווה"],
         ["turn","להסתובב, תור"],["burn","לשרוף, כוויה"],["nurse","אחות (רפואית)"],["hurt","לכאוב, לפגוע"],["herd","עדר"],["dirt","לכלוך, אדמה"],["skirt","חצאית"],["purse","ארנק"]],
  listen:[["stir",["stir","star"]],["burst",["bust","burst"]],["perch",["patch","perch"]]],
  ladder:["cub","curb","curl","hurl"],
  reads:[["a big burger","המבורגר גדול"],["a thirsty kid","ילד צמא"],["Kurt can stir the stew.","קורט יכול לערבב את התבשיל."],
         ["Verna is thirty.","ורנה בת שלושים."],["Do not squirt me!","אל תשפריץ עליי!"]],
  para:[["Kurt and Verna sit on the curb.","קורט וורנה יושבים על שפת המדרכה."],["It is hot, and they are thirsty.","חם, והם צמאים."],["Verna gets a hose and squirts Kurt!","ורנה מביאה צינור ומשפריצה על קורט!"],
        ["Kurt is wet, and he is not thirsty now.","קורט רטוב, ועכשיו הוא כבר לא צמא."],["Then Kurt squirts Verna!","ואז קורט משפריץ על ורנה!"],["It is a burst of fun on the curb.","זה פרץ של כיף על המדרכה."]]
 },
 oi:{
  words:[["oil","שמן"],["coin","מטבע"],["boil","להרתיח"],["soil","אדמה"],["join","להצטרף"],["point","נקודה, להצביע"],["foil","נייר כסף"],["spoil","לקלקל"],
         ["boy","ילד, בן"],["toy","צעצוע"],["joy","שמחה"],["soy","סויה"],["noise","רעש"],["voice","קול"],["choice","בחירה"],["moist","לח"]],
  listen:[["joint",["jot","joint"]],["oink",["ink","oink"]],["annoy",["annoy","any"]]],
  ladder:["cool","coil","toil","tool"],
  reads:[["an oyster","צדפה"],["Roy and Troy","רוי וטרוי"],["Do not annoy the cat.","אל תציק לחתול."],
         ["The pig said oink.","החזיר אמר אוינק."],["Roy can not avoid the mud.","רוי לא יכול להתחמק מהבוץ."]],
  para:[["Roy has a pig, Oinky.","לרוי יש חזיר, אוינקי."],["Oinky enjoys the mud.","אוינקי נהנה מהבוץ."],["Oinky is noisy.","אוינקי רעשן."],
        ["Mom: Oinky, do not annoy me!","אמא: אוינקי, אל תציק לי!"],["Oinky just says: Oink, oink!","אוינקי רק אומר: אוינק, אוינק!"],["Roy and Mom smile. Oinky is a royal pig.","רוי ואמא מחייכים. אוינקי הוא חזיר מלכותי."]]
 },
 ou:{
  words:[["out","בחוץ, החוצה"],["ouch","איי!"],["owl","ינשוף"],["cloud","ענן"],["house","בית"],["loud","רועש, חזק"],["shout","לצעוק"],["round","עגול"],
         ["cow","פרה"],["now","עכשיו"],["town","עיירה"],["clown","ליצן"],["mouse","עכבר"],["count","לספור"],["brown","חום"],["crown","כתר"]],
  listen:[["mouth",["moth","mouth"]],["found",["fond","found"]],["down",["done","down"]]],
  ladder:["bound","sound","pound","proud"],
  reads:[["a big crowd","קהל גדול"],["a flower in a pot","פרח בעציץ"],["The dog can howl.","הכלב יודע ליילל."],
         ["Sit down, Howard.","שב, האוורד."],["I found it!","מצאתי את זה!"]],
  para:[["Howard has a hound.","להאוורד יש כלב ציד."],["The hound can sniff the ground.","כלב הציד יודע לרחרח את האדמה."],["Howard: Where is my hat?","האוורד: איפה הכובע שלי?"],
        ["The hound sniffs around the couch.","כלב הציד מרחרח מסביב לספה."],["He found the hat under the couch!","הוא מצא את הכובע מתחת לספה!"],["Howard is proud of his hound. Wow!","האוורד גאה בכלב הציד שלו. וואו!"]]
 },
 aw:{
  words:[["saw","ראה. גם: מסור"],["paw","כף רגל של חיה"],["draw","לצייר"],["straw","קש"],["jaw","לסת"],["haul","לגרור"],["ball","כדור"],["tall","גבוה"],
         ["wall","קיר"],["call","לקרוא, להתקשר"],["talk","לדבר"],["walk","ללכת"],["yawn","לפהק"],["chalk","גיר"],["hawk","נץ"],["fault","אשמה"]],
  listen:[["lawn",["lawn","loan"]],["hall",["hall","hill"]],["salt",["salt","sat"]]],
  ladder:["raw","law","lawn","dawn"],
  reads:[["a fall in the hall","נפילה במסדרון"],["a shawl for Gran","צעיף לסבתא"],["Paul can crawl.","פול יודע לזחול."],
         ["The lawn is small.","המדשאה קטנה."],["Pause and rest.","תעצור ותנוח."]],
  para:[["Paul has a small pup, Fawn.","לפול יש גור קטן, פון."],["At dawn, Fawn is on the lawn.","בשחר, פון על המדשאה."],["Fawn digs in the lawn with his claws.","פון חופר במדשאה עם הציפורניים שלו."],
        ["Paul: Bad pup! That is my lawn!","פול: גור רע! זאת המדשאה שלי!"],["Fawn lies down on the lawn.","פון נשכב על המדשאה."],["Paul is not mad at Fawn.","פול לא כועס על פון."]]
 },
 air:{
  words:[["air","אוויר"],["hair","שיער"],["chair","כיסא"],["fair","הוגן. גם: יריד"],["pair","זוג"],["stair","מדרגה"],["care","אכפתיות, לדאוג"],["share","לחלוק, לשתף"],
         ["scare","להפחיד"],["bear","דוב"],["pear","אגס"],["wear","ללבוש"],["dare","להעז"],["square","ריבוע"],["stare","לבהות"],["swear","להישבע"]],
  listen:[["rare",["rare","rear"]],["spare",["spare","spar"]],["mare",["mare","more"]]],
  ladder:["far","fare","hare","bare","bark"],
  reads:[["a bare foot","רגל יחפה"],["a mare and her foal","סוסה והסייח שלה"],["Clare will repair the car.","קלייר תתקן את המכונית."],
         ["Where is the hare?","איפה הארנבת?"],["Beware of the dog!","היזהרו מהכלב!"]],
  para:[["Clare has a mare, Flair.","לקלייר יש סוסה, פלייר."],["Flair is rare: she is all white.","פלייר נדירה: היא כולה לבנה."],["Clare and Flair go to a show.","קלייר ופלייר הולכות למופע."],
        ["Flair glares at a hare.","פלייר מביטה בכעס בארנבת."],["The hare hops off. Beware, hare!","הארנבת קופצת משם. תיזהרי, ארנבת!"],["Clare pats Flair. What a rare mare!","קלייר מלטפת את פלייר. איזו סוסה נדירה!"]]
 },
 r5:{
  words:[["car","מכונית"],["fork","מזלג"],["bird","ציפור"],["coin","מטבע"],["cow","פרה"],["house","בית"],["ball","כדור"],["hair","שיער"],
         ["shark","כריש"],["turn","להסתובב"],["boy","ילד"],["saw","ראה"],["star","כוכב"],["shirt","חולצה"],["mouse","עכבר"],["chair","כיסא"]],
  listen:[["harp",["hop","harp"]],["coil",["coal","coil"]],["cord",["cod","cord"]],["howl",["hole","howl"]]],
  ladder:["bat","bar","barn","born","corn"],
  reads:[["a cart in the barn","עגלה באסם"],["a nurse and a clown","אחות וליצן"],["Mark found a toy.","מארק מצא צעצוע."],
         ["The owl sat on the porch.","הינשוף ישב במרפסת."],["Do not draw on the wall.","אל תצייר על הקיר."]],
  para:[["Gert has a dog, Scout.","לגרט יש כלב, סקאוט."],["Scout can bark and howl.","סקאוט יודע לנבוח וליילל."],["In a storm, Scout hides under the bed.","בסערה, סקאוט מתחבא מתחת למיטה."],
        ["Gert: Scout, do not be scared.","גרט: סקאוט, אל תפחד."],["Gert sits by the bed and hugs Scout.","גרט יושבת ליד המיטה ומחבקת את סקאוט."],["The storm is over. Scout is out and about!","הסערה נגמרה. סקאוט שוב בחוץ ומסתובב!"]]
 },
 /* ===== עולם 7: מגדל הסיומות ===== */
 ed:{
  words:[["jumped","קפץ"],["helped","עזר"],["kicked","בעט"],["wished","ייחל, איחל"],["played","שיחק"],["rained","ירד גשם"],["called","קרא, התקשר"],["opened","פתח"],
         ["wanted","רצה"],["needed","היה צריך"],["landed","נחת"],["painted","צבע, צייר"],["fixed","תיקן"],["smelled","הריח"],["waited","חיכה"],["rested","נח"]],
  listen:[["hunted",["hunt","hunted"]],["missed",["miss","missed"]],["filled",["fill","filled"]]],
  ladder:["peck","pecked","packed","picked","pick"],
  reads:[["a cracked egg","ביצה סדוקה"],["a used cup","כוס משומשת"],["Ted dusted the shelf.","טד ניקה אבק מהמדף."],
         ["Mom baked a cake.","אמא אפתה עוגה."],["We rushed to the bus.","מיהרנו לאוטובוס."]],
  para:[["Last week, Ted and Pam visited Gran.","בשבוע שעבר, טד ופאם ביקרו אצל סבתא."],["Gran greeted them at the gate.","סבתא קיבלה אותם בשער."],["They baked buns and dusted the shelves.","הם אפו לחמניות וניקו אבק מהמדפים."],
        ["Pam planted seeds in the yard.","פאם שתלה זרעים בחצר."],["Ted fed the hens and counted the eggs.","טד האכיל את התרנגולות וספר את הביצים."],["At the end, they sat and talked.","בסוף, הם ישבו ודיברו."]]
 },
 ing:{
  words:[["jumping","קופץ"],["singing","שר"],["playing","משחק"],["eating","אוכל"],["sleeping","ישן"],["fishing","דג, דיג"],["helping","עוזר"],["kicking","בועט"],
         ["falling","נופל"],["going","הולך"],["ringing","מצלצל"],["crying","בוכה"],["drinking","שותה"],["walking","הולך, צועד"],["resting","נח"],["thinking","חושב"]],
  listen:[["standing",["standing","stand"]],["packing",["packing","picking"]],["melting",["melting","milking"]]],
  ladder:["rock","rocking","locking","licking","lick"],
  reads:[["a sinking ship","ספינה שוקעת"],["a barking dog","כלב נובח"],["Jill is cooking lunch.","ג׳יל מבשלת ארוחת צהריים."],
         ["The kids are shouting.","הילדים צועקים."],["Is the baby smiling?","האם התינוק מחייך?"]],
  para:[["It is raining.","יורד גשם."],["Dad is cooking soup.","אבא מבשל מרק."],["Mom is fixing the lamp.","אמא מתקנת את המנורה."],
        ["Jack is making a fort with the chairs.","ג׳ק בונה מבצר מהכיסאות."],["The cat is hiding in the fort.","החתול מתחבא במבצר."],["We are all smiling.","כולנו מחייכים."]]
 },
 dbl:{
  words:[["sitting","יושב"],["running","רץ"],["swimming","שוחה"],["hopping","מקפץ"],["stopped","עצר"],["planned","תכנן"],["bigger","גדול יותר"],["hotter","חם יותר"],
         ["sadder","עצוב יותר"],["getting","מקבל, נעשה"],["shopping","קונה, קניות"],["hugged","חיבק"],["digging","חופר"],["clapped","מחא כפיים"],["wetter","רטוב יותר"],["chopped","קצץ"]],
  listen:[["hoping",["hoping","hopping"]],["taping",["taping","tapping"]],["dinner",["diner","dinner"]]],
  ladder:["pin","pinned","pinning","winning","win"],
  reads:[["a spinning top","סביבון מסתובב"],["a dripping tap","ברז מטפטף"],["Ben is jogging.","בן רץ ריצה קלה."],
         ["Jen dropped the cup.","ג׳ן הפילה את הכוס."],["The pup is begging.","הגור מתחנן."]],
  para:[["Sam and Dad are planning a trip.","סאם ואבא מתכננים טיול."],["Dad is grabbing the map.","אבא תופס את המפה."],["Sam is zipping the bag.","סאם סוגר את הרוכסן של התיק."],
        ["Then the bag ripped!","ואז התיק נקרע!"],["Dad is not mad. Dad is grinning.","אבא לא כועס. אבא מחייך חיוך רחב."],["Dad: Let me fix it. We are not quitting!","אבא: תן לי לתקן את זה. אנחנו לא מוותרים!"]]
 },
 erest:{
  words:[["faster","מהיר יותר"],["fastest","הכי מהיר"],["taller","גבוה יותר"],["tallest","הכי גבוה"],["smaller","קטן יותר"],["longer","ארוך יותר"],["longest","הכי ארוך"],["softer","רך יותר"],
         ["darker","חשוך יותר"],["darkest","הכי חשוך"],["quicker","זריז יותר"],["quickest","הכי זריז"],["shorter","קצר יותר"],["shortest","הכי קצר"],["thicker","עבה יותר"],["thickest","הכי עבה"]],
  listen:[["neater",["neat","neater"]],["highest",["higher","highest"]],["louder",["loud","louder"]]],
  ladder:["cold","colder","coldest"],
  reads:[["a sweeter cake","עוגה מתוקה יותר"],["the highest hill","הגבעה הכי גבוהה"],["Ben is older than Sam.","בן מבוגר יותר מסאם."],
         ["My cat is the cutest!","החתול שלי הכי חמוד!"],["Is it cooler at night?","האם קריר יותר בלילה?"]],
  para:[["Ann and Bess are sisters.","אן ובס אחיות."],["Ann is older than Bess.","אן מבוגרת יותר מבס."],["But Bess is louder!","אבל בס רועשת יותר!"],
        ["Ann is the neatest kid in the house.","אן הילדה הכי מסודרת בבית."],["Bess has the messiest room.","לבס יש החדר הכי מבולגן."],["But they are the closest pals.","אבל הן החברות הכי קרובות."]]
 },
 le:{
  words:[["apple","תפוח","ˈap·ple"],["little","קטן","ˈlit·tle"],["table","שולחן","ˈta·ble"],["candle","נר","ˈcan·dle"],["bottle","בקבוק","ˈbot·tle"],["puzzle","פאזל","ˈpuz·zle"],
         ["turtle","צב","ˈtur·tle"],["purple","סגול","ˈpur·ple"],["simple","פשוט","ˈsim·ple"],["jungle","ג׳ונגל","ˈjun·gle"],["bubble","בועה","ˈbub·ble"],["eagle","נשר","ˈea·gle"],
         ["middle","אמצע","ˈmid·dle"],["giggle","לצחקק","ˈgig·gle"],["pickle","מלפפון חמוץ","ˈpick·le"],["puddle","שלולית","ˈpud·dle"]],
  listen:[["cattle",["cattle","kettle"]],["handle",["handle","candle"]],["wiggle",["wiggle","waggle"]]],
  ladder:["huddle","cuddle","muddle"],
  reads:[["a bundle of sticks","צרור מקלות"],["a tiny beetle","חיפושית קטנטנה"],["The baby can cuddle the doll.","התינוק יכול לחבק את הבובה."],
         ["Tickle me!","תדגדג אותי!"],["Do not juggle the eggs!","אל תלהטט בביצים!"]],
  para:[["Nell has a poodle, Doodle.","לנל יש כלבת פודל, דודל."],["Doodle likes to cuddle.","דודל אוהבת להתכרבל."],["Doodle can wiggle her nose.","דודל יודעת לנענע את האף."],
        ["Nell tickles Doodle.","נל מדגדגת את דודל."],["Doodle wiggles and wiggles.","דודל מתפתלת ומתפתלת."],["Then Doodle naps in a snug bundle.","ואז דודל נמנמת, מכורבלת כמו צרור."]]
 },
 pre:{
  words:[["unlock","לפתוח מנעול","un·ˈlock"],["undo","לבטל","un·ˈdo"],["unhappy","לא שמח","un·ˈhap·py"],["unpack","לפרוק מזוודה","un·ˈpack"],["unfair","לא הוגן","un·ˈfair"],["untie","להתיר קשר","un·ˈtie"],
         ["replay","לנגן שוב","re·ˈplay"],["redo","לעשות שוב","re·ˈdo"],["refill","למלא שוב","re·ˈfill"],["reuse","להשתמש שוב","re·ˈuse"],["retell","לספר שוב","re·ˈtell"],["repaint","לצבוע שוב","re·ˈpaint"],
         ["unzip","לפתוח רוכסן","un·ˈzip"],["unkind","לא נחמד","un·ˈkind"],["unsafe","לא בטוח","un·ˈsafe"],["reheat","לחמם שוב","re·ˈheat"]],
  listen:[["unplug",["plug","unplug"]],["unload",["load","unload"]],["rewind",["wind","rewind"]]],
  reads:[["an untidy room","חדר לא מסודר"],["an unlit candle","נר לא דולק"],["Please unplug the lamp.","בבקשה תנתק את המנורה מהחשמל."],
         ["Can you rewind the song?","אתה יכול להחזיר את השיר להתחלה?"],["Jim is unable to sleep.","ג׳ים לא מסוגל לישון."]],
  para:[["Ben is unwell today.","בן לא מרגיש טוב היום."],["Mom unloads the van.","אמא פורקת את הטנדר."],["Ben wants to help, but he is unable.","בן רוצה לעזור, אבל הוא לא מסוגל."],
        ["Mom: Rest. You can rejoin us next week.","אמא: תנוח. תוכל להצטרף אלינו שוב בשבוע הבא."],["Ben rests and unwinds.","בן נח ונרגע."],["The next day, Ben is not unwell. He is back!","למחרת, בן כבר לא חולה. הוא חזר!"]]
 },
 ful:{
  words:[["helpful","עוזר, מועיל","ˈhelp·ful"],["careful","זהיר","ˈcare·ful"],["useful","שימושי","ˈuse·ful"],["painful","כואב","ˈpain·ful"],["careless","רשלן, לא זהיר","ˈcare·less"],["endless","בלי סוף","ˈend·less"],
         ["sadly","בעצב","ˈsad·ly"],["slowly","לאט","ˈslow·ly"],["kindly","בנחמדות","ˈkind·ly"],["kindness","טוב לב","ˈkind·ness"],["sadness","עצב","ˈsad·ness"],["darkness","חושך","ˈdark·ness"],
         ["thankful","אסיר תודה","ˈthank·ful"],["homeless","חסר בית","ˈhome·less"],["quickly","מהר","ˈquick·ly"],["illness","מחלה","ˈill·ness"]],
  listen:[["joyful",["joy","joyful"]],["softly",["soft","softly"]],["hopeless",["hopeful","hopeless"]]],
  reads:[["a playful pup","גור שובב"],["a sleepless night","לילה בלי שינה"],["Pam sang softly.","פאם שרה בעדינות."],
         ["It is a cheerful day.","זה יום עליז."],["Ted is so forgetful!","טד כל כך שכחן!"]],
  para:[["Pam has a playful kitten, Fuzz.","לפאם יש חתלתול שובב, פאז."],["Fuzz is restless at night.","פאז חסר מנוחה בלילה."],["He jumps on the bed and meows loudly.","הוא קופץ על המיטה ומיילל בקול רם."],
        ["Pam is sleepless.","פאם לא מצליחה לישון."],["Pam pets Fuzz gently.","פאם מלטפת את פאז בעדינות."],["At last, Fuzz naps. Pam is joyful.","סוף סוף, פאז נרדם. פאם שמחה."]]
 },
 r6:{
  words:[["jumped","קפץ"],["wanted","רצה"],["playing","משחק"],["sitting","יושב"],["bigger","גדול יותר"],["fastest","הכי מהיר"],["apple","תפוח","ˈap·ple"],["unhappy","לא שמח","un·ˈhap·py"],
         ["replay","לנגן שוב","re·ˈplay"],["helpful","עוזר, מועיל","ˈhelp·ful"],["slowly","לאט","ˈslow·ly"],["careless","רשלן","ˈcare·less"],["kicked","בעט"],["eating","אוכל"],["little","קטן","ˈlit·tle"],["unlock","לפתוח מנעול","un·ˈlock"]],
  listen:[["hopped",["hoped","hopped"]],["unkind",["kind","unkind"]],["softest",["softer","softest"]]],
  ladder:["walk","walked","walking","talking","talk"],
  reads:[["a sleeping baby","תינוק ישן"],["the loudest bell","הפעמון הכי רועש"],["Kim rested, then she painted.","קים נחה, ואז היא ציירה."],
         ["We are getting wetter!","אנחנו נעשים רטובים יותר!"],["Can you retell the tale?","אתה יכול לספר שוב את הסיפור?"]],
  para:[["Last spring, Zack planted a tiny tree.","באביב שעבר, זאק שתל עץ קטנטן."],["He checked it daily.","הוא בדק אותו כל יום."],["The tree is getting taller and greener.","העץ נעשה גבוה יותר וירוק יותר."],
        ["Zack is thankful and hopeful.","זאק אסיר תודה ומלא תקווה."],["Today, Zack is picking a ripe plum.","היום, זאק קוטף שזיף בשל."],["It is the sweetest plum, and Zack is smiling.","זה השזיף הכי מתוק, וזאק מחייך."]]
 },
 /* ===== עולם 8: גשר ההברות ===== */
 syl1:{
  words:[["rabbit","ארנב","ˈrab·bit"],["kitten","חתלתול","ˈkit·ten"],["muffin","מאפין","ˈmuf·fin"],["napkin","מפית","ˈnap·kin"],["basket","סל","ˈbas·ket"],["picnic","פיקניק","ˈpic·nic"],
         ["sunset","שקיעה","ˈsun·set"],["dentist","רופא שיניים","ˈden·tist"],["insect","חרק","ˈin·sect"],["magnet","מגנט","ˈmag·net"],["tennis","טניס","ˈten·nis"],["happen","לקרות","ˈhap·pen"],
         ["pumpkin","דלעת","ˈpump·kin"],["contest","תחרות","ˈcon·test"],["traffic","תנועה בכביש","ˈtraf·fic"],["plastic","פלסטיק","ˈplas·tic"]],
  listen:[["mitten",["mitten","kitten"]],["puppet",["puppet","puppy"]],["cactus",["cactus","catch"]]],
  reads:[["a cactus in a pot","קקטוס בעציץ"],["a puppet show","הצגת בובות"],["Kim has red mittens.","לקים יש כפפות אדומות."],
         ["The bandit hid in the attic.","השודד התחבא בעליית הגג."],["Do not upset Dad.","אל תרגיז את אבא."]],
  para:[["In the attic is a big chest.","בעליית הגג יש תיבה גדולה."],["Kim and Dennis open the chest.","קים ודניס פותחים את התיבה."],["In it is a puppet, a helmet and a goblet.","בתוכה יש בובה, קסדה וגביע."],
        ["Dennis puts on the helmet.","דניס חובש את הקסדה."],["Kim has a puppet show for Dennis.","קים עושה הצגת בובות בשביל דניס."],["What a fantastic attic!","איזו עליית גג נהדרת!"]]
 },
 syl2:{
  words:[["robot","רובוט","ˈro·bot"],["music","מוזיקה","ˈmu·sic"],["tiger","נמר","ˈti·ger"],["paper","נייר","ˈpa·per"],["open","לפתוח, פתוח","ˈo·pen"],["pilot","טייס","ˈpi·lot"],
         ["spider","עכביש","ˈspi·der"],["zero","אפס","ˈze·ro"],["lemon","לימון","ˈlem·on"],["seven","שבע","ˈsev·en"],["cabin","בקתה","ˈcab·in"],["river","נהר","ˈriv·er"],
         ["bacon","בייקון","ˈba·con"],["student","סטודנט, תלמיד","ˈstu·dent"],["wagon","עגלה","ˈwag·on"],["planet","כוכב לכת","ˈplan·et"]],
  listen:[["silent",["silent","silly"]],["melon",["melon","lemon"]],["habit",["habit","rabbit"]]],
  reads:[["a silent night","לילה שקט"],["a melon and a lime","מלון וליים"],["Peter can not decide.","פיטר לא מצליח להחליט."],
         ["The comet is in the sky.","השביט בשמיים."],["Even Dad is late.","אפילו אבא מאחר."]],
  para:[["Ruby and Peter visit a camel farm.","רובי ופיטר מבקרים בחוות גמלים."],["A camel is resting in the shade.","גמל נח בצל."],["Peter: Is the camel a female?","פיטר: האם הגמל נקבה?"],
        ["The man: Yes, and she has a baby.","האיש: כן, ויש לה תינוק."],["The baby camel is so tiny and so cute.","הגמל התינוק כל כך קטנטן וכל כך חמוד."],["Ruby will never forget the visit.","רובי לעולם לא תשכח את הביקור."]]
 },
 schwa:{
  words:[["about","על, בערך","°a·ˈbout"],["again","שוב","°a·ˈgain"],["alone","לבד","°a·ˈlone"],["banana","בננה","°ba·ˈna·°na"],["sofa","ספה","ˈso·°fa"],["panda","פנדה","ˈpan·°da"],
         ["zebra","זברה","ˈze·°bra"],["salad","סלט","ˈsal·°ad"],["problem","בעיה","ˈprob·°lem"],["pencil","עיפרון","ˈpen·°cil"],["animal","חיה","ˈan·°i·°mal"],["lemon","לימון","ˈlem·°on"],
         ["pizza","פיצה","ˈpiz·°za"],["camera","מצלמה","ˈcam·°er·°a"],["gorilla","גורילה","°go·ˈril·°la"],["ago","לפני (בזמן)","°a·ˈgo"]],
  listen:[["asleep",["asleep","sleep"]],["along",["along","long"]],["vanilla",["vanilla","villa"]]],
  reads:[["a pink umbrella","מטרייה ורודה"],["a koala asleep in a tree","קואלה ישנה על עץ"],["Linda has a vanilla shake.","ללינדה יש מילקשייק וניל."],
         ["Is the cobra awake?","האם הקוברה ערה?"],["Today is the parade!","היום המצעד!"]],
  para:[["Today, Anna and Lisa go to the circus.","היום, אנה וליסה הולכות לקרקס."],["A giraffe walks along the ring.","ג׳ירפה הולכת לאורך הזירה."],["A cobra pops up from a basket.","קוברה מזדקרת מתוך סל."],
        ["Lisa is afraid, but Anna is not.","ליסה מפחדת, אבל אנה לא."],["Then a puma jumps across the ring!","ואז פומה קופצת לרוחב הזירה!"],["What an amazing circus!","איזה קרקס מדהים!"]]
 },
 stress:{
  words:[["table","שולחן","ˈta·ble"],["pencil","עיפרון","ˈpen·cil"],["doctor","רופא","ˈdoc·tor"],["monkey","קוף","ˈmon·key"],["today","היום","to·ˈday"],["away","הרחק, משם","a·ˈway"],
         ["begin","להתחיל","be·ˈgin"],["hotel","מלון","ho·ˈtel"],["computer","מחשב","com·ˈpu·ter"],["banana","בננה","ba·ˈna·na"],["elephant","פיל","ˈel·e·phant"],["hamburger","המבורגר","ˈham·bur·ger"],
         ["garden","גינה","ˈgar·den"],["balloon","בלון","bal·ˈloon"],["behind","מאחורי","be·ˈhind"],["carrot","גזר","ˈcar·rot"]],
  listen:[["dessert",["desert","dessert"]],["police",["police","polish"]],["below",["below","bellow"]]],
  reads:[["a tasty dessert","קינוח טעים"],["a police car","מכונית משטרה"],["Dad will return at seven.","אבא יחזור בשבע."],
         ["The cat is below the window.","החתול מתחת לחלון."],["Do not forget your jacket!","אל תשכח את המעיל שלך!"]],
  para:[["Tonight, Maya has a party.","הערב, למאיה יש מסיבה."],["Her mother is baking a lemon dessert.","אמא שלה אופה קינוח לימון."],["Her father hangs ribbons above the window.","אבא שלה תולה סרטים מעל החלון."],
        ["The children arrive at seven.","הילדים מגיעים בשבע."],["They play music and dance.","הם משמיעים מוזיקה ורוקדים."],["Maya is happy. What a perfect party!","מאיה שמחה. איזו מסיבה מושלמת!"]]
 },
 long:{
  words:[["fantastic","נהדר","fan·ˈtas·tic"],["important","חשוב","im·ˈpor·tant"],["remember","לזכור","re·ˈmem·ber"],["umbrella","מטרייה","um·ˈbrel·la"],["butterfly","פרפר","ˈbut·ter·fly"],["crocodile","תנין","ˈcroc·o·dile"],
         ["wonderful","נפלא","ˈwon·der·ful"],["hamburger","המבורגר","ˈham·bur·ger"],["kangaroo","קנגורו","kan·ga·ˈroo"],["watermelon","אבטיח","ˈwa·ter·mel·on"],["caterpillar","זחל","ˈcat·er·pil·lar"],["alligator","תנין (אליגטור)","ˈal·li·ga·tor"],
         ["dinosaur","דינוזאור","ˈdi·no·saur"],["tomato","עגבנייה","to·ˈma·to"],["potato","תפוח אדמה","po·ˈta·to"],["helicopter","מסוק","ˈhel·i·cop·ter"]],
  listen:[["avocado",["avocado","tornado"]],["family",["family","finally"]],["energy",["energy","enemy"]]],
  reads:[["an enormous octopus","תמנון ענק"],["a delicious avocado","אבוקדו טעים"],["My family is on vacation.","המשפחה שלי בחופשה."],
         ["The animals are in danger.","החיות בסכנה."],["Today is Saturday.","היום שבת."]],
  para:[["Our family went to the city zoo.","המשפחה שלנו הלכה לגן החיות בעיר."],["We saw an enormous hippopotamus.","ראינו היפופוטם ענק."],["The flamingos were standing on one leg.","הפלמינגו עמדו על רגל אחת."],
        ["My little sister was excited.","אחותי הקטנה התרגשה."],["We ate lunch on a bench.","אכלנו ארוחת צהריים על ספסל."],["It was a memorable day.","זה היה יום בלתי נשכח."]]
 },
 r7:{
  words:[["rabbit","ארנב","ˈrab·bit"],["robot","רובוט","ˈro·bot"],["basket","סל","ˈbas·ket"],["tiger","נמר","ˈti·ger"],["lemon","לימון","ˈlem·on"],["banana","בננה","°ba·ˈna·°na"],
         ["pencil","עיפרון","ˈpen·°cil"],["today","היום","to·ˈday"],["computer","מחשב","com·ˈpu·ter"],["butterfly","פרפר","ˈbut·ter·fly"],["umbrella","מטרייה","um·ˈbrel·la"],["remember","לזכור","re·ˈmem·ber"],
         ["muffin","מאפין","ˈmuf·fin"],["pilot","טייס","ˈpi·lot"],["zebra","זברה","ˈze·°bra"],["hotel","מלון","ho·ˈtel"]],
  listen:[["comet",["comet","comment"]],["magic",["magic","magnet"]],["bandit",["bandit","bandage"]]],
  reads:[["a magic carpet","שטיח קסמים"],["a happy lizard","לטאה שמחה"],["The children went to the museum.","הילדים הלכו למוזיאון."],
         ["Peter is an artist.","פיטר אמן."],["Never open the cabinet.","לעולם אל תפתחו את הארון."]],
  para:[["Sofia has a secret.","לסופיה יש סוד."],["She is planning a picnic for her brother.","היא מתכננת פיקניק לאח שלה."],["She packs a salad and a melon.","היא אורזת סלט ומלון."],
        ["They walk to the river.","הם הולכים אל הנהר."],["Her brother is so excited!","האח שלה כל כך נרגש!"],["What a perfect afternoon!","איזה אחר צהריים מושלם!"]]
 },
 /* ===== עולם 9: ארמון האותיות השקטות ===== */
 kn:{
  words:[["knee","ברך"],["knot","קשר"],["knock","לדפוק"],["knife","סכין"],["know","לדעת"],["knit","לסרוג"],["write","לכתוב"],["wrap","לעטוף"],
         ["wrong","לא נכון"],["lamb","טלה"],["thumb","אגודל"],["climb","לטפס"],["knight","אביר"],["kneel","לכרוע ברך"],["wrist","שורש כף היד"],["crumb","פירור"]],
  listen:[["wreck",["wreck","neck"]],["knob",["knob","job"]],["numb",["numb","nut"]]],
  reads:[["a knob on the gate","ידית על השער"],["a wrinkled shirt","חולצה מקומטת"],["The ship is a wreck.","הספינה הרוסה לגמרי."],
         ["My toes are numb.","האצבעות ברגליים שלי רדומות."],["The plumber fixed the tap.","השרברב תיקן את הברז."]],
  para:[["Kate wrote a letter to Gran.","קייט כתבה מכתב לסבתא."],["Her hand was numb.","היד שלה הייתה רדומה."],["She folded the letter.","היא קיפלה את המכתב."],
        ["Gran knew it was from Kate.","סבתא ידעה שזה מקייט."],["Gran wrote back: I miss you!","סבתא כתבה בחזרה: אני מתגעגעת אלייך!"],["Kate hugged the letter.","קייט חיבקה את המכתב."]]
 },
 gh:{
  words:[["eight","שמונה"],["weigh","לשקול"],["ghost","רוח רפאים"],["hour","שעה"],["honest","כן, ישר"],["half","חצי"],["calf","עגל"],["calm","רגוע"],
         ["palm","כף יד. גם: דקל"],["could","יכול היה"],["would","היה (עושה)"],["should","צריך, כדאי"],["sleigh","מזחלת שלג"],["weight","משקל"],["neighbor","שכן","ˈneigh·bor"],["eighty","שמונים","ˈeigh·ty"]],
  listen:[["freight",["freight","fright"]],["yolk",["yolk","yuck"]],["vein",["vein","van"]]],
  reads:[["an egg yolk","חלמון של ביצה"],["a freight train","רכבת משא"],["The folks are at home.","ההורים בבית."],
         ["We ate salmon for dinner.","אכלנו סלמון לארוחת ערב."],["Pull the reins!","תמשוך במושכות!"]],
  para:[["It is late. The house is dark.","מאוחר. הבית חשוך."],["Ben hears a sound in the hall.","בן שומע רעש במסדרון."],["Is it a robber?","האם זה גנב?"],
        ["Ben grabs a frying pan.","בן תופס מחבת."],["Then he sees his dog, munching on almonds.","ואז הוא רואה את הכלב שלו, מכרסם שקדים."],["Ben laughs. What a fright!","בן צוחק. איזו בהלה!"]]
 },
 ph:{
  words:[["phone","טלפון"],["photo","תמונה","ˈpho·to"],["graph","גרף"],["dolphin","דולפין","ˈdol·phin"],["elephant","פיל","ˈel·e·phant"],["alphabet","אלפבית","ˈal·pha·bet"],
         ["trophy","גביע","ˈtro·phy"],["phrase","ביטוי"],["laugh","לצחוק"],["cough","להשתעל"],["tough","קשה, קשוח"],["enough","מספיק"],
         ["rough","מחוספס"],["nephew","אחיין","ˈneph·ew"],["orphan","יתום","ˈor·phan"],["phew","אוף, איזו הקלה"]],
  irreg:{rough:"נשמעת <b>\"רַאף\"</b>: ough = אַף, כמו ב-tough."},
  listen:[["graphic",["graphic","traffic"]],["physics",["physics","fizz"]]],
  reads:[["a pair of headphones","זוג אוזניות"],["a saxophone and a drum","סקסופון ותוף"],["Sophie is at the pharmacy.","סופי בבית המרקחת."],
         ["Philip has a microphone.","לפיליפ יש מיקרופון."],["We learn physics.","אנחנו לומדים פיזיקה."]],
  para:[["Sophie and Philip have a band.","לסופי ולפיליפ יש להקה."],["Sophie plays the saxophone.","סופי מנגנת בסקסופון."],["Philip sings into a microphone.","פיליפ שר לתוך מיקרופון."],
        ["Their friend takes photographs.","חבר שלהם מצלם תמונות."],["The crowd claps and cheers.","הקהל מוחא כפיים ומריע."],["What a triumph!","איזה ניצחון!"]]
 },
 ea2:{
  words:[["bread","לחם"],["head","ראש"],["dead","מת"],["deaf","חירש"],["health","בריאות"],["heavy","כבד","ˈheav·y"],["ready","מוכן","ˈread·y"],["sweat","זיעה"],
         ["sweater","סוודר","ˈsweat·er"],["weather","מזג אוויר","ˈweath·er"],["feather","נוצה","ˈfeath·er"],["breakfast","ארוחת בוקר","ˈbreak·fast"],
         ["thread","חוט"],["spread","למרוח"],["instead","במקום","in·ˈstead"],["leather","עור (חומר)","ˈleath·er"]],
  listen:[["steady",["steady","study"]],["meadow",["meadow","meddle"]],["threat",["threat","treat"]]],
  reads:[["a steady hand","יד יציבה"],["a meadow of flowers","אחו של פרחים"],["Take a deep breath.","קחי נשימה עמוקה."],
         ["It is a pleasant day.","זה יום נעים."],["Jen dreads the test.","ג׳ן חוששת מהמבחן."]],
  para:[["Ted wakes up. It is a pleasant day.","טד מתעורר. זה יום נעים."],["He gets dressed and goes to the meadow.","הוא מתלבש והולך לאחו."],["The meadow is pleasant and green.","האחו נעים וירוק."],
        ["Ted takes a deep breath.","טד לוקח נשימה עמוקה."],["He spots a nest with three eggs.","הוא מבחין בקן עם שלוש ביצים."],["Ted stands steady and still. What a treasure!","טד עומד יציב ושקט. איזה אוצר!"]]
 },
 wa:{
  words:[["water","מים","ˈwa·ter"],["wash","לשטוף"],["want","לרצות"],["watch","שעון. גם: לצפות"],["swan","ברבור"],["wasp","צרעה"],["swap","להחליף"],["word","מילה"],
         ["work","עבודה"],["world","עולם"],["worm","תולעת"],["worth","שווה"],["swamp","ביצה"],["wallet","ארנק","ˈwal·let"],["worse","גרוע יותר"],["worry","לדאוג","ˈwor·ry"]],
  listen:[["wand",["wand","wind"]],["worst",["worst","west"]],["squash",["squash","squish"]]],
  reads:[["a magic wand","שרביט קסמים"],["a swarm of bees","נחיל של דבורים"],["Wanda has a wand.","לוונדה יש שרביט."],
         ["It is the worst day!","זה היום הכי גרוע!"],["Do not squash the bug.","אל תמעך את החרק."]],
  para:[["Wanda has a garden.","לוונדה יש גינה."],["A swarm of bees is in her garden.","נחיל של דבורים בגינה שלה."],["Wanda is calm, and she waits.","וונדה רגועה, והיא מחכה."],
        ["The bees swarm to the flowers.","הדבורים נוהרות אל הפרחים."],["Then they swarm away.","ואז הן עפות משם בנחיל."],["Wanda: That was not the worst!","וונדה: זה לא היה הכי גרוע!"]]
 },
 ture:{
  words:[["picture","תמונה","ˈpic·ture"],["nature","טבע","ˈna·ture"],["future","עתיד","ˈfu·ture"],["capture","ללכוד","ˈcap·ture"],["mixture","תערובת","ˈmix·ture"],["adventure","הרפתקה","ad·ˈven·ture"],
         ["cabbage","כרוב","ˈcab·bage"],["village","כפר","ˈvil·lage"],["message","הודעה","ˈmes·sage"],["package","חבילה","ˈpack·age"],["garbage","זבל","ˈgar·bage"],["luggage","מזוודות","ˈlug·gage"],
         ["creature","יצור","ˈcrea·ture"],["furniture","רהיטים","ˈfur·ni·ture"],["cottage","בית קטן, בקתה","ˈcot·tage"],["sausage","נקניקייה","ˈsau·sage"]],
  irreg:{cottage:"נשמעת <b>\"קוֹטִג׳\"</b>: age בסוף = אִג׳.",sausage:"נשמעת <b>\"סוֹסִג׳\"</b>: au = אוֹ, ו-age בסוף = אִג׳."},
  listen:[["bandage",["bandage","bandit"]],["passage",["passage","passing"]]],
  reads:[["a big bandage","תחבושת גדולה"],["a sculpture of a horse","פסל של סוס"],["Dad has a lot of courage.","לאבא יש הרבה אומץ."],
         ["The image is dark.","התמונה חשוכה."],["The storm left damage.","הסערה השאירה נזק."]],
  para:[["Ella and Max go on a camping trip.","אלה ומקס יוצאים לטיול קמפינג."],["They pack a bandage and a map.","הם אורזים תחבושת ומפה."],["They hike to a pasture with sheep.","הם צועדים אל מרעה עם כבשים."],
        ["Max sees a strange insect.","מקס רואה חרק משונה."],["Ella has the courage to pick it up.","לאלה יש את האומץ להרים אותו."],["It is a beetle! What a voyage!","זו חיפושית! איזה מסע!"]]
 },
 tion:{
  words:[["action","פעולה","ˈac·tion"],["nation","אומה","ˈna·tion"],["station","תחנה","ˈsta·tion"],["lotion","קרם גוף","ˈlo·tion"],["motion","תנועה","ˈmo·tion"],["vacation","חופשה","va·ˈca·tion"],
         ["fiction","סיפורת, בדיון","ˈfic·tion"],["mention","להזכיר","ˈmen·tion"],["vision","ראייה, חזון","ˈvi·sion"],["television","טלוויזיה","ˈtel·e·vi·sion"],["explosion","פיצוץ","ex·ˈplo·sion"],["mission","משימה","ˈmis·sion"],
         ["potion","שיקוי","ˈpo·tion"],["section","חלק, קטע","ˈsec·tion"],["decision","החלטה","de·ˈci·sion"],["collection","אוסף","col·ˈlec·tion"]],
  listen:[["caution",["caution","cushion"]],["passion",["passion","patient"]],["solution",["solution","pollution"]]],
  reads:[["a big celebration","חגיגה גדולה"],["an invitation to a party","הזמנה למסיבה"],["Please pay attention.","בבקשה שימו לב."],
         ["It is a tradition.","זו מסורת."],["What is the solution?","מה הפתרון?"]],
  para:[["Our class is having a celebration.","בכיתה שלנו עושים חגיגה."],["Each child has a job: one makes decorations.","לכל ילד יש תפקיד: אחד מכין קישוטים."],["One child sends invitations.","ילד אחד שולח הזמנות."],
        ["The teacher gives instructions.","המורה נותנת הוראות."],["There is music, and a competition.","יש מוזיקה, ויש תחרות."],["It is a happy occasion for all of us.","זה אירוע שמח לכולנו."]]
 },
 heart3:{
  words:[["people","אנשים"],["friend","חבר, חברה"],["because","כי, בגלל"],["eye","עין"],["busy","עסוק"],["sugar","סוכר"],["young","צעיר"],["beautiful","יפה"],
         ["often","לעיתים קרובות"],["answer","תשובה"],["island","אי"],["many","הרבה"],["any","כלשהו, בכלל"],["ocean","אוקיינוס"],["women","נשים"],["heart","לב"]],
  irreg:{any:"נשמעת <b>\"אֶנִי\"</b>: a נשמעת אֶ, כמו ב-many.",
         ocean:"נשמעת <b>\"אוֹשֶן\"</b>: ce נשמעת ש.",
         women:"נשמעת <b>\"וִימִן\"</b>: o נשמעת אִ! (woman, אישה אחת, נשמעת \"וּוּמַן\")",
         heart:"נשמעת <b>\"הָארְט\"</b>: ea נשמעת אָ, כמו ב-art."},
  listen:[["shoe",["shoe","show"]],["great",["great","greet"]],["minute",["minute","mint"]]],
  reads:[["a pair of shoes","זוג נעליים"],["a great idea","רעיון נהדר"],["Wait a minute!","חכי רגע!"],
         ["I am sure.","אני בטוחה."],["The machine is broken.","המכונה מקולקלת."]],
  para:[["My aunt lives by the sea.","הדודה שלי גרה ליד הים."],["Her house is great, but it is tiny.","הבית שלה נהדר, אבל הוא קטנטן."],["Each summer, I visit her for a week.","בכל קיץ, אני מבקרת אותה לשבוע."],
        ["We walk on the shore with no shoes.","אנחנו הולכות על החוף בלי נעליים."],["She is sure I will be a great swimmer.","היא בטוחה שאהיה שחיינית מצוינת."],["I love my aunt, and she loves me.","אני אוהבת את הדודה שלי, והיא אוהבת אותי."]]
 },
 r8:{
  words:[["knife","סכין"],["write","לכתוב"],["laugh","לצחוק"],["water","מים","ˈwa·ter"],["picture","תמונה","ˈpic·ture"],["station","תחנה","ˈsta·tion"],["bread","לחם"],["people","אנשים"],
         ["elephant","פיל","ˈel·e·phant"],["remember","לזכור","re·ˈmem·ber"],["butterfly","פרפר","ˈbut·ter·fly"],["friend","חבר"],["thumb","אגודל"],["knot","קשר"],["wrap","לעטוף"],["knee","ברך"]],
  listen:[["wrist",["wrist","rest"]],["calf",["calf","cuff"]],["sweat",["sweat","sweet"]]],
  reads:[["a wrinkled photo","תמונה מקומטת"],["a dolphin in the ocean","דולפין באוקיינוס"],["I could not answer the question.","לא יכולתי לענות על השאלה."],
         ["We had a pleasant vacation.","הייתה לנו חופשה נעימה."],["Please wash your hands.","בבקשה תשטפו ידיים."]],
  para:[["Last summer, my family went to a small island.","בקיץ שעבר, המשפחה שלי נסעה לאי קטן."],["We stayed in a cottage near the beach.","התארחנו בבקתה ליד החוף."],["Each morning, we had breakfast outside.","בכל בוקר, אכלנו ארוחת בוקר בחוץ."],
        ["My brother and I built castles in the sand.","אחי ואני בנינו ארמונות בחול."],["One afternoon, we saw a whale in the ocean.","אחר צהריים אחד, ראינו לווייתן באוקיינוס."],["It was enormous, and we could not believe our eyes.","הוא היה ענק, ולא האמנו למראה עינינו."],
        ["I will never forget that vacation.","לעולם לא אשכח את החופשה ההיא."]]
 }
});
;
/* ---- js/data/vocab-hebrew-glosses.js ---- */
/* פירוש לכל מילה חדשה שמופיעה במשפטים, בפסקאות, בהקשבה ובסולם של עולמות 2 עד 9, כדי שטולי תוכל לתרגם בלחיצה */
Object.assign(window.MORE_SENT_HE, {
 above:"מעל",across:"לרוחב, מעבר ל-",afraid:"מפחד",after:"אחרי",afternoon:"אחר הצהריים",all:"כל, כולם",almonds:"שקדים",along:"לאורך",am:"אני (I am)",amazing:"מדהים",
 an:"(לפני תנועה) אחד, איזשהו",andrew:"אנדרו, שם",animals:"חיות",ann:"אן, שם",anna:"אנה, שם",annoy:"להציק",around:"מסביב",artist:"אמן",asleep:"ישן",attention:"תשומת לב",
 attic:"עליית גג",aunt:"דודה",avocado:"אבוקדו",avoid:"להתחמק",awake:"ער",bags:"תיקים",bait:"פיתיון",baked:"אפה",bakes:"אופה",baking:"אופה (עכשיו)",
 bandage:"תחבושת",bandit:"שודד",bang:"בום, חבטה",bar:"מוט, בר",barb:"בארב, שם",bare:"חשוף, יחף",bark:"לנבוח",barking:"נובח",barks:"נובח",bay:"מפרץ",
 beak:"מקור",beat:"לנצח, להכות",bees:"דבורים",beetle:"חיפושית",begging:"מתחנן",believe:"להאמין",below:"מתחת ל-",ben:"בן, שם",bench:"ספסל",bent:"כפוף, התכופף",
 bess:"בס, שם",beth:"בת׳, שם",beware:"היזהר",black:"שחור",blaze:"בלייז, שם. גם: להבה",bleats:"פועה (כמו עז)",blind:"עיוור",bloom:"לפרוח",blow:"לנשוף",bo:"בו, שם",
 boo:"בו! (להבהיל)",boom:"בום",bound:"קשור. גם: קפיצה",brad:"בראד, שם",brave:"אמיץ",breath:"נשימה",brew:"לחלוט, לבשל משקה",brews:"חולט",broke:"שבר",broken:"שבור, מקולקל",
 broom:"מטאטא",brother:"אח",brow:"גבה, מצח",built:"בנה",bundle:"צרור",buns:"לחמניות",burger:"המבורגר",burst:"להתפוצץ, פרץ",cabinet:"ארון",cactus:"קקטוס",
 came:"בא, הגיע",camel:"גמל",camping:"קמפינג, מחנאות",carpet:"שטיח",castles:"ארמונות, טירות",cattle:"בקר",caution:"זהירות",cave:"מערה",celebration:"חגיגה",chad:"צ׳אד, שם",
 chain:"שרשרת",chairs:"כיסאות",charlie:"צ׳רלי, שם",checked:"בדק",cheerful:"עליז",cheers:"מריע",chest:"תיבה. גם: חזה",chews:"לועס",children:"ילדים",circus:"קרקס",
 claps:"מוחא כפיים",clare:"קלייר, שם",class:"כיתה",claws:"ציפורניים (של חיה)",clean:"נקי",closest:"הכי קרוב",cob:"קלח תירס",cobra:"קוברה",code:"קוד",coil:"סליל",
 cold:"קר",colder:"קר יותר",coldest:"הכי קר",comes:"בא, מגיע",comet:"שביט",compete:"להתחרות",cooking:"מבשל",cooler:"קריר יותר",cork:"פקק שעם",couch:"ספה",
 counted:"ספר (מספרים)",courage:"אומץ",cracked:"סדוק",crate:"ארגז",crawl:"לזחול",crib:"עריסה",croak:"לקרקר",croaks:"מקרקר",crop:"יבול",crow:"עורב",
 crowd:"קהל",cuddle:"להתכרבל, לחבק",cue:"רמז, סימן",curb:"שפת המדרכה",curl:"תלתל",cutest:"הכי חמוד",daddy:"אבא",daily:"כל יום",damp:"לח",dance:"לרקוד",
 danger:"סכנה",dave:"דייב, שם",dawn:"שחר",decide:"להחליט",decorations:"קישוטים",deep:"עמוק",dennis:"דניס, שם",dessert:"קינוח",dime:"מטבע של 10 סנט",dine:"לסעוד",
 dinner:"ארוחת ערב",ditch:"תעלה",dive:"לצלול",doodle:"דודל, שם. גם: קשקוש",door:"דלת",down:"למטה",dreads:"חושש מאוד",dressed:"מתלבש, לבוש",drip:"לטפטף",dripping:"מטפטף",
 drop:"להפיל, טיפה",dropped:"הפיל",drops:"מפיל",drove:"נהג, נסע",ducks:"ברווזים",duke:"דיוק, שם. גם: דוכס",dusted:"ניקה אבק",dusty:"מאובק",each:"כל אחד",ella:"אלה, שם",
 end:"סוף",enjoys:"נהנה",enormous:"ענק",even:"אפילו",excited:"נרגש",eyes:"עיניים",fade:"לדעוך",fall:"ליפול, נפילה",family:"משפחה",fang:"ניב (שן חדה)",
 far:"רחוק",fare:"דמי נסיעה",father:"אבא",fawn:"פון, שם. גם: עופר (גור של צבי)",feeds:"מאכיל",fell:"נפל",felt:"הרגיש",female:"נקבה",fight:"לריב",filled:"מילא",
 fire:"אש",fixes:"מתקן",fixing:"מתקן (עכשיו)",flair:"פלייר, שם. גם: כישרון",flamingos:"פלמינגו (רבים)",fled:"ברח",flies:"עף",flower:"פרח",flowers:"פרחים",fluffy:"פלאפי, שם. גם: רך ופלומתי",
 foal:"סייח",foggy:"ערפילי",folded:"קיפל",folks:"הורים, אנשים",forgetful:"שכחן",form:"טופס",found:"מצא",fred:"פרד, שם",freight:"משא, מטען",fright:"בהלה",
 frogs:"צפרדעים",from:"מ-",front:"קדמי, חזית",froze:"קפא",frying:"מטגן. frying pan: מחבת",fume:"אדים, לרתוח מכעס",fuse:"נתיך",fuss:"מהומה",fussy:"בררן",gail:"גייל, שם",
 gas:"דלק, גז",gave:"נתן",gently:"בעדינות",gert:"גרט, שם",giraffe:"ג׳ירפה",gives:"נותן",glares:"מביט בכעס",glen:"גלן, שם",gloom:"קדרות, אפלה",glove:"כפפה",
 goblet:"גביע",goes:"הולך",goose:"אווז",grabbing:"תופס",grabs:"חוטף, תופס",grace:"גרייס, שם",gran:"סבתא",graphic:"גרפי",grass:"דשא",great:"נהדר",
 greener:"ירוק יותר",greeted:"קיבל את פניו",greg:"גרג, שם",grim:"קודר",grinning:"מחייך חיוך רחב",grins:"מחייך חיוך רחב",grip:"אחיזה",grips:"אוחז",ground:"אדמה, קרקע",grumpy:"מצוברח",
 habit:"הרגל",hall:"מסדרון, אולם",handle:"ידית",hands:"ידיים",hangs:"תולה",hank:"האנק, שם",hard:"קשה",hare:"ארנבת",harm:"נזק, לפגוע",harp:"נבל",
 hatch:"לבקוע (מביצה)",having:"עושים, יש",hay:"חציר",headphones:"אוזניות",hears:"שומע",heat:"חום",helmet:"קסדה",hens:"תרנגולות",hides:"מתחבא",hiding:"מתחבא",
 highest:"הכי גבוה",hike:"טיול רגלי",hippopotamus:"היפופוטם",hiss:"לנשוף, לשרוק כמו נחש",hitch:"תקלה. גם: טרמפ",hoe:"מעדר",honk:"צפירה",hopeful:"מלא תקווה",hopeless:"חסר תקווה",hoping:"מקווה",
 hopped:"קיפץ",hops:"מקפץ",hound:"כלב ציד",howard:"האוורד, שם",howl:"ליילל",huddle:"להצטופף",hums:"מזמזם",hunt:"ציד",hunted:"צד",hurl:"להשליך",
 hutch:"לול, כלוב",i:"אני",idea:"רעיון",image:"תמונה",instructions:"הוראות",into:"לתוך",invitation:"הזמנה",invitations:"הזמנות",jack:"ג׳ק, שם",jacket:"מעיל, ז׳קט",
 jake:"ג׳ייק, שם",jane:"ג׳יין, שם",jill:"ג׳יל, שם",jo:"ג׳ו, שם",joan:"ג׳ואן, שם",joe:"ג׳ו, שם",jogging:"רץ ריצה קלה",joint:"מפרק",jolly:"עליז",josh:"ג׳וש, שם",
 joyful:"שמח",juggle:"ללהטט",jugs:"כדים",jumps:"קופץ",just:"רק",kate:"קייט, שם",keep:"לשמור",kent:"קנט, שם",kim:"קים, שם",kitty:"חתלתול",
 knew:"ידע",knob:"ידית עגולה",koala:"קואלה",kurt:"קורט, שם",lace:"תחרה, שרוך",laid:"הניח",lamps:"מנורות",lands:"נוחת",lane:"נתיב, סמטה",lash:"ריס. גם: להצליף",
 last:"אחרון, שעבר",latch:"בריח",laughs:"צוחק",law:"חוק",lawn:"מדשאה",leap:"לזנק",learn:"ללמוד",ledge:"מדף, זיז",lee:"לי, שם",left:"השאיר. גם: שמאל",
 letter:"מכתב. גם: אות",licking:"מלקק",lies:"שוכב. גם: שקרים",life:"חיים",lifts:"מרים",like:"לאהוב. גם: כמו",likes:"אוהב",lime:"ליים",limes:"ליים (רבים)",linda:"לינדה, שם",
 lisa:"ליסה, שם",list:"רשימה",lives:"גר, חי",lizard:"לטאה",load:"מטען, להעמיס",loan:"הלוואה",locking:"נועל",logs:"בולי עץ",lone:"בודד",looked:"הסתכל, חיפש",
 looks:"מסתכל, מחפש",lost:"איבד",louder:"רועש יותר",loudest:"הכי רועש",loudly:"בקול רם",loves:"אוהב",low:"נמוך",luke:"לוק, שם",lunch:"ארוחת צהריים",machine:"מכונה",
 mack:"מאק, שם",magic:"קסם",main:"ראשי",makes:"מכין, עושה",making:"מכין, בונה",mane:"רעמה",march:"לצעוד. גם: מרץ",mare:"סוסה",mark:"מארק, שם. גם: סימן",marsh:"ביצה (אדמה רטובה)",
 mate:"חבר, בן זוג",meat:"בשר",tonight:"הערב, הלילה",may:"מותר, יכול להיות",maya:"מאיה, שם",meadow:"אחו",meal:"ארוחה",melon:"מלון",melting:"נמס",memorable:"בלתי נשכח",mend:"לתקן",meows:"מיילל (חתול)",
 mesh:"רשת דקה",messiest:"הכי מבולגן",mew:"מיאו",microphone:"מיקרופון",might:"אולי, יכול להיות",mike:"מייק, שם",mild:"נעים, מתון",mile:"מייל (1.6 ק״מ)",mill:"טחנה",mint:"נענע",
 minute:"דקה",missed:"החטיא, התגעגע",mitt:"כפפה",mitten:"כפפה בלי אצבעות",mittens:"כפפות בלי אצבעות",moan:"לגנוח, להתבכיין",moat:"תעלה סביב טירה",mock:"ללעוג",mode:"מצב",mole:"חפרפרת",
 molly:"מולי, שם",month:"חודש",mood:"מצב רוח",moose:"אייל (מוס)",morning:"בוקר",mother:"אמא",mouth:"פה",muck:"בוץ, לכלוך",muddle:"בלבול",munch:"ללעוס, לכרסם",
 munching:"מכרסם",museum:"מוזיאון",mush:"דייסה, עיסה רכה",near:"ליד, קרוב",neater:"מסודר יותר",neatest:"הכי מסודר",neil:"ניל, שם",nell:"נל, שם",nets:"רשתות",never:"אף פעם",
 news:"חדשות",newt:"טריטון (מעין סלמנדרה)",nick:"ניק, שם",nods:"מהנהן",noisy:"רעשן",noon:"צהריים",norm:"נורם, שם",numb:"רדום, חסר תחושה",nuts:"אגוזים",oats:"שיבולת שועל",
 occasion:"אירוע",octopus:"תמנון",oh:"אוי, הו",oink:"אוינק (קול של חזיר)",oinky:"אוינקי, שם",older:"מבוגר יותר",our:"שלנו",outside:"בחוץ",over:"נגמר. גם: מעל",oyster:"צדפה",
 packed:"ארז",packing:"אורז",packs:"אורז",paid:"שילם",pail:"דלי",paints:"צובע",pale:"חיוור",pane:"זגוגית",parade:"מצעד",part:"חלק",
 party:"מסיבה",passage:"מעבר, קטע",passion:"תשוקה",pasture:"מרעה",pats:"מלטף",paul:"פול, שם",pause:"לעצור רגע",pay:"לשלם",pea:"אפונה",peach:"אפרסק",
 peak:"פסגה",peck:"לנקר",pecked:"ניקר",pecks:"מנקר",peek:"להציץ",peeks:"מציץ",peel:"קליפה, לקלף",perch:"לעמוד על ענף",perfect:"מושלם",pete:"פיט, שם",
 peter:"פיטר, שם",pets:"מלטף. גם: חיות מחמד",pharmacy:"בית מרקחת",philip:"פיליפ, שם",photographs:"תמונות",physics:"פיזיקה",picked:"בחר, קטף",picking:"קוטף",pillow:"כרית",pinned:"הצמיד בסיכה",
 pinning:"מצמיד בסיכה",pitch:"מגרש. גם: לזרוק",place:"מקום. גם: לשים",planning:"מתכנן",planted:"שתל",playful:"שובב",plays:"משחק, מנגן",pleasant:"נעים",please:"בבקשה",plop:"פלופ, שם. גם: קול של נפילה למים",
 plumber:"שרברב",plums:"שזיפים",poke:"לתקוע אצבע, לדחוף",poked:"הציץ, תקע",pole:"עמוד, מוט",police:"משטרה",ponds:"בריכות",pony:"פוני",poodle:"פודל",pops:"קופץ, מופיע פתאום",
 port:"נמל",pound:"לדפוק. גם: לירה",price:"מחיר",prop:"להשעין, אביזר",puma:"פומה",puppet:"בובה (בהצגה)",put:"לשים",puts:"שם, מניח. puts on: לובש",question:"שאלה",quitting:"מוותרים, מפסיקים",
 rage:"זעם",rags:"סמרטוטים",raining:"יורד גשם",rang:"צלצל",raw:"חי, לא מבושל",ray:"ריי, שם. גם: קרן אור",reins:"מושכות",rejoin:"להצטרף שוב",repair:"לתקן",rescue:"להציל",
 rest:"לנוח",restless:"חסר מנוחה",rests:"נח",return:"לחזור",rewind:"להחזיר אחורה",ribbons:"סרטים (לקישוט)",rick:"ריק, שם",ripe:"בשל",ripped:"נקרע",robber:"גנב, שודד",
 rocking:"מתנדנד",rocks:"סלעים",roof:"גג",root:"שורש",row:"לחתור. גם: שורה",roy:"רוי, שם",royal:"מלכותי",ruby:"רובי, שם",rugs:"שטיחים",rung:"שלב בסולם",
 rushed:"מיהר",sage:"מרווה. גם: חכם",sail:"מפרש. גם: לשוט",salmon:"סלמון",salt:"מלח",sang:"שר",sank:"טבע",saturday:"שבת",saxophone:"סקסופון",scared:"מפוחד",
 scout:"סקאוט, שם. גם: צופה",scruff:"סקראף, שם",sculpture:"פסל",seal:"כלב ים",secret:"סוד",seeds:"זרעים",sees:"רואה",sends:"שולח",seth:"סת׳, שם",shack:"צריף",
 shade:"צל",shake:"מילקשייק. גם: לנער",shakes:"מתנער",shawl:"צעיף, רדיד",sheet:"סדין, דף",shelf:"מדף",shelves:"מדפים",shine:"לזרוח, לברוק",shoe:"נעל",shoes:"נעליים",
 shoo:"שו! (לגרש)",shore:"חוף",shouting:"צועק",shred:"לגרוס, פיסה",shreds:"גורס",shrub:"שיח",silent:"שקט",sings:"שר",sinking:"שוקע",sister:"אחות",
 sisters:"אחיות",skip:"לדלג",sleepless:"בלי שינה",sleeps:"ישן",slept:"ישן (בעבר)",slid:"החליק",slim:"רזה",slips:"מחליק",slope:"מדרון",small:"קטן",
 smiled:"חייך",smiling:"מחייך",snack:"חטיף",sniff:"לרחרח",sniffs:"מרחרח",snort:"לנחור (כמו סוס)",snorts:"נוחר",snug:"חמים ונעים",sofia:"סופיה, שם",soft:"רך",
 softest:"הכי רך",softly:"ברכות, בשקט",soggy:"ספוג מים",sophie:"סופי, שם",sore:"כואב",sort:"סוג",sound:"צליל, רעש",soup:"מרק",spare:"להשאיל, לוותר. גם: רזרבי",spice:"תבלין. גם: שם",
 spike:"ספייק, שם. גם: חוד",spine:"עמוד שדרה",spinning:"מסתובב",splat:"פלאץ!",spoke:"דיבר",spots:"מבחין. גם: כתמים",squash:"למעוך",squeak:"סקוויק, שם. גם: ציוץ",squeals:"צווח",squirt:"להשפריץ",
 squirts:"משפריץ",stack:"ערימה",stand:"לעמוד",standing:"עומד",stands:"עומד",start:"להתחיל, להתניע",statue:"פסל",stayed:"נשאר, התארח",steady:"יציב",steve:"סטיב, שם",
 sticks:"מקלות",still:"עדיין. גם: בלי לזוז, בשקט",stir:"לערבב",stomp:"לרקוע ברגליים",stood:"עמד",store:"חנות",strange:"משונה",stretch:"מתיחה, להתמתח",struck:"היכה, פגע",strum:"לפרוט על מיתרים",
 stuck:"תקוע",such:"כזה, איזה",sue:"סו, שם. גם: לתבוע",summer:"קיץ",sung:"(הושר)",sure:"בטוח",swarm:"נחיל",sweep:"לטאטא",sweet:"מתוק",sweeter:"מתוק יותר",
 sweetest:"הכי מתוק",swimmer:"שחיין",swish:"ווש! (קול תנועה מהירה)",swoops:"צולל, עט",tack:"נעץ",take:"לקחת",takes:"לוקח",tale:"סיפור, מעשייה",talked:"דיבר",talking:"מדבר",
 taping:"מדביק בסלוטייפ",tasty:"טעים",teacher:"מורה",tell:"לספר",tents:"אוהלים",tess:"טס, שם",than:"מאשר, מ-",thanks:"תודה",their:"שלהם",then:"אז, ואז",
 thigh:"ירך",thing:"דבר, משהו",think:"לחשוב",thirsty:"צמא",thirty:"שלושים",thor:"ת׳ור, שם",threat:"איום",three:"שלוש",tick:"תקתוק. גם: קרצייה",tickle:"לדגדג",
 tickles:"מדגדג",tidy:"מסודר",tight:"הדוק, חזק",tiny:"קטנטן",toad:"קרפדה",tock:"טק (תקתוק של שעון)",toes:"אצבעות הרגליים",toil:"עמל קשה",tom:"טום, שם",too:"גם. גם: יותר מדי",
 took:"לקח",tool:"כלי",torn:"קרוע",tram:"חשמלית",trap:"מלכודת",treasure:"אוצר",trip:"טיול. גם: למעוד",triumph:"ניצחון",troy:"טרוי, שם",trust:"לסמוך, אמון",
 tuck:"לתחוב. tuck in: לכסות במיטה",tuesday:"יום שלישי",tugs:"מושך",unable:"לא מסוגל",under:"מתחת",unlit:"לא דולק",unload:"לפרוק",unloads:"פורק",unplug:"לנתק מהחשמל",untidy:"לא מסודר",
 unwell:"לא מרגיש טוב",unwinds:"נרגע",upset:"נסער. גם: להרגיז",used:"משומש. גם: השתמש",vanilla:"וניל",vase:"אגרטל",vein:"וריד",verna:"ורנה, שם",visit:"ביקור, לבקר",visited:"ביקר",
 voyage:"מסע",wage:"שכר",waits:"מחכה",wakes:"מתעורר",walked:"הלך",walks:"הולך",wand:"שרביט",wanda:"וונדה, שם",wants:"רוצה",waves:"גלים. גם: מנופף",
 way:"דרך",weed:"עשב שוטה",week:"שבוע",went:"הלך",whale:"לווייתן",whiz:"וויז, שם",wide:"רחב",wife:"אישה (רעיה)",wiggle:"לנענע, להתפתל",wiggles:"מתפתל",
 will:"(עתיד) יעשה. גם: רצון",window:"חלון",wine:"יין",winning:"מנצח",witch:"מכשפה",woke:"התעורר",worst:"הכי גרוע",wow:"וואו",wreck:"הריסה, שבר",wrinkled:"מקומט",
 wrote:"כתב",yay:"יש! (שמחה)",yell:"לצעוק",yolk:"חלמון",yum:"יאמי, טעים",zack:"זאק, שם",ziggy:"זיגי, שם",zipping:"סוגר רוכסן",zoom:"זום, שם. גם: לטוס מהר"
});
;
/* ---- js/data/gloss-text-words-a.js ---- */
/* gloss-text-words-a.js: פירוש בעברית למילים שמופיעות בטקסטים של תחנות 0 עד 8 ולא היה להן פירוש של מילה בודדת (שלב 2.2 בתוכנית עבודה 2).
   כשלוחצים על מילה בטקסט, טולי מחפש אותה כאן דרך SENT_HE. מילה עם שתי משמעויות נפוצות מקבלת שתיהן. שמות פרטיים מסומנים "שם פרטי". */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  able:"מסוגל, יכול", act:"לפעול, להתנהג. גם: מעשה", activities:"פעילויות", actually:"בעצם, באמת", admit:"להודות", advisor:"יועץ", age:"גיל",
  ah:"אה", always:"תמיד", among:"בין, בקרב", amy:"שם פרטי", anyone:"מישהו, כל אחד", apart:"בנפרד, רחוק זה מזה", appears:"נראה, מופיע",
  apply:"להגיש בקשה. גם: להפעיל", attached:"מחובר, מצורף", bakery:"מאפייה", balcony:"מרפסת", battles:"קרבות", became:"נהיה, הפך", become:"להפוך, להיות",
  becomes:"הופך, נהיה", before:"לפני", beneath:"מתחת ל-", beside:"ליד", birch:"ליבנה (עץ)", bodies:"גופים", body:"גוף", brent:"שם פרטי",
  bring:"להביא", build:"לבנות", buildings:"בניינים", but:"אבל", cannot:"לא יכול", champ:"אלוף", change:"לשנות, שינוי. גם: עודף", changed:"שינה, השתנה",
  changes:"שינויים, משנה", charge:"לטעון, לחייב", chicken:"עוף, תרנגולת", "children's":"של הילדים", classrooms:"כיתות", clear:"ברור, שקוף", clock:"שעון קיר",
  close:"לסגור. גם: קרוב", closely:"מקרוב, בקפידה", coconut:"קוקוס", cohen:"שם משפחה", color:"צבע", considering:"בהתחשב ב-, שוקל", copy:"להעתיק, העתק",
  costs:"עולה, עלויות", created:"יצר, נוצר", customer:"לקוח", dana:"שם פרטי", daniel:"שם פרטי", dear:"יקר, יקרה", department:"מחלקה", device:"מכשיר",
  diary:"יומן אישי", difference:"הבדל", disappointing:"מאכזב", "don't":"לא, אל (קיצור של do not)", dr:"ד״ר", drink:"לשתות, משקה", drinks:"שותה, משקאות", during:"במהלך",
  earlier:"קודם, מוקדם יותר", early:"מוקדם", easy:"קל", either:"גם לא, או זה או זה", eleven:"אחד עשר", elm:"בוקיצה (עץ)", emergency:"חירום", enemies:"אויבים",
  english:"אנגלית", ever:"אי פעם", excellent:"מצוין", excuse:"תירוץ. גם: לסלוח", experts:"מומחים", farmers:"חקלאים", fast:"מהר, מהיר", faye:"שם פרטי", fear:"פחד",
  film:"סרט", finger:"אצבע", finish:"לסיים", flat:"שטוח. גם: דירה", force:"כוח, לכפות", forty:"ארבעים", forward:"קדימה", fought:"נלחם", fran:"שם פרטי",
  friday:"יום שישי", frustrating:"מתסכל", "goat's":"של העז", golden:"זהוב, מזהב", gramps:"סבא (בחיבה)", grandmother:"סבתא", ha:"הא (צחוק)", haifa:"חיפה",
  happily:"בשמחה", hawaii:"הוואי", hello:"שלום", here:"כאן", himself:"בעצמו", hooray:"הידד", hundred:"מאה", hunters:"ציידים", include:"לכלול", inside:"בתוך",
  its:"שלו, שלה (של דבר)", itself:"בעצמו, בעצמה (דבר)", july:"יולי", june:"יוני", kindness:"טוב לב", "king's":"של המלך", kingdom:"ממלכה", lady:"גברת",
  large:"גדול", less:"פחות", "let's":"בואו נ-", lia:"שם פרטי", library:"ספרייה", lily:"שם פרטי. גם: חבצלת", limited:"מוגבל", lion:"אריה", liquid:"נוזל",
  lucy:"שם פרטי", make:"לעשות, ליצור", melts:"נמס", mia:"שם פרטי", models:"דגמים", monday:"יום שני", moral:"מוסר השכל", more:"יותר, עוד", mr:"מר", ms:"גב׳",
  neal:"שם פרטי", nearby:"קרוב, בקרבת מקום", "night's":"של הלילה", nineteenth:"התשעה עשר", nobody:"אף אחד", nora:"שם פרטי", nothing:"כלום", noticed:"שם לב",
  office:"משרד", ok:"בסדר", ordered:"הזמין, ציווה", ordinary:"רגיל", organized:"מאורגן", outdoor:"בחוץ, חיצוני", own:"שלו, שלך (עצמי). גם: להיות הבעלים", parents:"הורים",
  pass:"לעבור, להעביר", passes:"עובר, מעביר", past:"עבר, ליד", pasta:"פסטה", pearl:"פנינה", percent:"אחוז", photographers:"צלמים", pottery:"קדרות",
  power:"כוח, חשמל", powerful:"חזק", press:"ללחוץ, עיתונות", pressure:"לחץ", process:"תהליך", proud:"גאה", rae:"שם פרטי", raindrops:"טיפות גשם", rd:"רחוב (קיצור של road)",
  removed:"הסיר, הוסר", replant:"לשתול מחדש", reply:"לענות, תשובה", request:"בקשה", rid:"להיפטר", rises:"עולה, קם", rivera:"שם משפחה", riverside:"שפת הנהר", rode:"רכב",
  scientists:"מדענים", scroll:"מגילה, לגלול", second:"שנייה, שני", seconds:"שניות", separate:"נפרד, להפריד", serious:"רציני", servant:"משרת", signs:"שלטים, סימנים", silver:"כסף (מתכת)",
  since:"מאז, מכיוון ש-", sincerely:"בכנות", sixty:"שישים", sneak:"להתגנב", soldiers:"חיילים", solid:"מוצק", solve:"לפתור", studies:"לומד, לימודים", suddenly:"פתאום",
  suggest:"להציע", sunday:"יום ראשון", surface:"פני השטח", swing:"נדנדה, להתנדנד", taste:"טעם, לטעום", teenagers:"בני נוער", themselves:"בעצמם", thousand:"אלף", thousands:"אלפים",
  thursday:"יום חמישי", till:"עד", tired:"עייף", "today's":"של היום", trash:"זבל", tricks:"תעלולים, טריקים", tries:"מנסה, ניסיונות", truth:"אמת", twelve:"שתים עשרה",
  twentieth:"העשרים", twice:"פעמיים", universe:"היקום", until:"עד", using:"משתמש ב-", usually:"בדרך כלל", valuable:"יקר ערך", volcanic:"געשי", website:"אתר אינטרנט",
  wednesday:"יום רביעי", welcome:"ברוכים הבאים", "what's":"מה זה, מה ה-", while:"בזמן ש-", whoever:"מי ש-, כל מי ש-", wildlife:"חיות בר", "wind's":"של הרוח", without:"בלי",
  woman:"אישה", won:"ניצח", wright:"שם משפחה", year:"שנה", years:"שנים"
});
;
/* ---- js/data/gloss-text-words-b.js ---- */
/* gloss-text-words-b.js: פירוש בעברית למילים שמופיעות בטקסטים של תחנות 9 עד 10 ולא היה להן פירוש של מילה בודדת (שלב 2.3 בתוכנית עבודה 2).
   נטען אחרי gloss-text-words-a.js. מילה עם שתי משמעויות נפוצות מקבלת שתיהן. שמות פרטיים מסומנים "שם פרטי". */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  evenings:"ערבים",
  according:"לפי, בהתאם ל-", "adult's":"של המבוגר", advertisement:"פרסומת", advice:"עצה", africa:"אפריקה", almost:"כמעט", already:"כבר", amar:"שם פרטי",
  ami:"שם פרטי", angry:"כועס", apartment:"דירה", area:"אזור", areas:"אזורים", avi:"שם פרטי", bathroom:"חדר אמבטיה", bayport:"שם של עיר",
  bringing:"מביא", building:"בניין, בונה", buy:"לקנות", closed:"סגור", coffee:"קפה", company:"חברה (עסק). גם: חברה לשיחה", considered:"שקל, נחשב", contain:"להכיל",
  contains:"מכיל", cost:"עלות, לעלות", creates:"יוצר", customers:"לקוחות", defense:"הגנה", delicious:"טעים", difficult:"קשה", disappeared:"נעלם", disappears:"נעלם",
  duty:"חובה, תפקיד", education:"חינוך, השכלה", electricity:"חשמל", eli:"שם פרטי", else:"אחר, נוסף", enters:"נכנס", especially:"במיוחד", except:"חוץ מ-",
  exercise:"תרגיל, פעילות גופנית", extra:"נוסף, בנוסף", fifteen:"חמש עשרה", firm:"חברה. גם: יציב, נחוש", fitlife:"שם של חברה", fruit:"פרי, פירות",
  hidden:"מוסתר", hila:"שם פרטי", host:"מארח", hundreds:"מאות", immune:"חסין", includes:"כולל", industry:"תעשייה", information:"מידע", interestingly:"באופן מעניין",
  internet:"אינטרנט", israel:"ישראל", katz:"שם משפחה", kitchen:"מטבח", largest:"הגדול ביותר", least:"הכי פחות", levi:"שם פרטי", loses:"מאבד, מפסיד",
  luckily:"למזלנו", luna:"שם פרטי", madam:"גברתי", meanwhile:"בינתיים", mobile:"נייד", movie:"סרט", muscle:"שריר", newspaper:"עיתון", noa:"שם פרטי", notice:"לשים לב, הודעה",
  noticing:"שם לב", offered:"הציע", olive:"זית", online:"באינטרנט", orange:"תפוז, כתום", order:"הזמנה, סדר, להזמין", oven:"תנור אפייה", passengers:"נוסעים",
  payments:"תשלומים", pipes:"צינורות", politely:"בנימוס", popular:"פופולרי, אהוד", precious:"יקר, יקר ערך", project:"פרויקט", protect:"להגן", provide:"לספק",
  quarter:"רבע", rachel:"שם פרטי", react:"להגיב", real:"אמיתי", regions:"אזורים", requested:"ביקש", required:"נדרש", researchers:"חוקרים", response:"תגובה, תשובה",
  result:"תוצאה", results:"תוצאות", rising:"עולה", ron:"שם פרטי", rubbish:"זבל", sentences:"משפטים", serve:"להגיש, לשרת", seventy:"שבעים", shakshuka:"שקשוקה",
  similar:"דומה", sir:"אדוני", situation:"מצב", size:"גודל", st:"רחוב (קיצור של street)", staff:"צוות", story:"סיפור", structure:"מבנה", study:"ללמוד, מחקר",
  substance:"חומר", surprisingly:"באופן מפתיע", survive:"לשרוד", system:"מערכת", tal:"שם פרטי", texts:"טקסטים", th:"מספר סודר (4th = הרביעי)", therefore:"לכן", toilet:"שירותים",
  toilets:"שירותים", truck:"משאית", version:"גרסה", "village's":"של הכפר", waste:"פסולת, לבזבז", weekend:"סוף שבוע", weekends:"סופי שבוע", "woman's":"של האישה",
  workers:"עובדים", yearly:"שנתי", yourself:"בעצמך"
});
;
/* ---- js/data/gloss-text-words-c.js ---- */
/* gloss-text-words-c.js: פירוש בעברית למילים בטקסטים של תחנות 11 עד 13 (חלק ראשון, מ-ability עד jordan; שלב 2.4 בתוכנית עבודה 2).
   הפירוש לפי ההקשר הנפוץ בטקסט, ובמילה עם כמה משמעויות נפוצות מופיעות שתיהן. חלק שני בקובץ gloss-text-words-d.js. */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  ability:"יכולת", abstract:"מופשט", accent:"מבטא", accidents:"תאונות", account:"חשבון. גם: דיווח", accuracy:"דיוק", achievement:"הישג", active:"פעיל",
  activity:"פעילות", addition:"תוספת", additional:"נוסף", address:"כתובת, לפנות אל", afterwards:"אחר כך", against:"נגד", agree:"להסכים", agriculture:"חקלאות",
  allow:"לאפשר", allowing:"מאפשר", allows:"מאפשר", alternatives:"חלופות", although:"למרות ש-", altogether:"בסך הכול, לגמרי", amounts:"כמויות", "animal's":"של החיה",
  annual:"שנתי", appeared:"הופיע, נראה", approach:"גישה, להתקרב", approximately:"בערך", argue:"להתווכח, לטעון", argued:"התווכח, טען", artistic:"אמנותי", asia:"אסיה",
  assumed:"הניח, שיער", attempt:"ניסיון, לנסות", attended:"השתתף, נכח", awareness:"מודעות", bakers:"אופים", basis:"בסיס", begun:"התחיל", behavior:"התנהגות",
  behaviour:"התנהגות", being:"להיות, יצור", beneficial:"מועיל", benefit:"תועלת, להועיל", benefits:"יתרונות, זכויות", besides:"חוץ מזה", beyond:"מעבר ל-",
  biological:"ביולוגי", biology:"ביולוגיה", bleached:"הולבן", "body's":"של הגוף", bored:"משועמם", bridge:"גשר", bridges:"גשרים", broad:"רחב", "brother's":"של האח",
  cancer:"סרטן", case:"מקרה, תיק", cases:"מקרים", certain:"בטוח, מסוים", chef:"שף", chimpanzees:"שימפנזים", china:"סין", chose:"בחר", citizen:"אזרח", citizens:"אזרחים",
  claim:"לטעון, טענה", claims:"טוען, טענות", classify:"לסווג", clearly:"בבירור", climate:"אקלים", cling:"להיצמד", closer:"קרוב יותר", collect:"לאסוף",
  colored:"צבעוני", combination:"שילוב", combines:"משלב", companies:"חברות", compare:"להשוות", compared:"בהשוואה ל-", concentrated:"מרוכז", concentration:"ריכוז, מיקוד",
  concerns:"חששות, נוגע ל-", confidence:"ביטחון עצמי, אמון", conflict:"סכסוך, קונפליקט", confuse:"לבלבל", confusion:"בלבול", connect:"לחבר", connected:"מחובר",
  consequences:"השלכות", consequently:"כתוצאה מכך", considerably:"במידה ניכרת", consistently:"באופן עקבי", contained:"הכיל", continue:"להמשיך", continued:"המשיך",
  contrast:"ניגוד", contribution:"תרומה", control:"שליטה, לשלוט", conventional:"מקובל, שגרתי", correct:"נכון, לתקן", costly:"יקר", countryside:"כפר, שטחים פתוחים",
  create:"ליצור", creative:"יצירתי", crisis:"משבר", critics:"מבקרים", crucial:"קריטי, חיוני", cure:"ריפוי, לרפא", current:"נוכחי, זרם", debated:"התווכח, דן",
  defined:"הוגדר", dense:"צפוף", depend:"להיות תלוי", depends:"תלוי", describe:"לתאר", despite:"למרות", details:"פרטים", detected:"זוהה, התגלה", devastating:"הרסני",
  develop:"לפתח, להתפתח", developed:"פיתח, מפותח", development:"התפתחות, פיתוח", dictionary:"מילון", differ:"להיות שונה", difficulties:"קשיים", difficulty:"קושי",
  directly:"ישירות", disappear:"להיעלם", disaster:"אסון", discovered:"גילה", discuss:"לדון", diseases:"מחלות", dismiss:"לפטר, לדחות", distance:"מרחק", distorted:"מעוות",
  districts:"מחוזות, שכונות", disturb:"להפריע", doing:"עושה", doubted:"פקפק", dozen:"תריסר", earliest:"המוקדם ביותר", "earth's":"של כדור הארץ", easily:"בקלות",
  economic:"כלכלי", educators:"מחנכים", effect:"השפעה, תוצאה", effective:"יעיל", effects:"השפעות", efficient:"יעיל, חסכוני", effort:"מאמץ", email:"דואר אלקטרוני",
  emphasize:"להדגיש", employees:"עובדים", empty:"ריק", encouraging:"מעודד", entire:"שלם, כולו", environment:"סביבה", era:"עידן", errors:"טעויות", estimate:"הערכה, להעריך",
  europe:"אירופה", european:"אירופי", eventually:"בסופו של דבר", everyday:"יומיומי", evidence:"עדות, ראיות", exactly:"בדיוק", examine:"לבדוק, לבחון", example:"דוגמה",
  exceptionally:"במיוחד, באופן יוצא דופן", existed:"התקיים", expect:"לצפות, לצפות ש-", expensive:"יקר", experiment:"ניסוי", experimented:"ערך ניסוי", experiments:"ניסויים",
  expert:"מומחה", explains:"מסביר", explanation:"הסבר", exploring:"חוקר, מגלה", express:"לבטא", external:"חיצוני", factor:"גורם", factories:"מפעלים", factors:"גורמים",
  factory:"מפעל", facts:"עובדות", false:"שקרי, לא נכון", famously:"כידוע", favoring:"מעדיף, תומך", final:"אחרון, סופי", financial:"כספי", findings:"ממצאים",
  flexibility:"גמישות", followed:"עקב אחרי, בא אחרי", following:"הבא, אחרי", frequent:"תכוף", frequently:"לעיתים קרובות", fully:"במלואו", function:"תפקיד, פונקציה",
  funding:"מימון", gamblers:"מהמרים", generally:"בדרך כלל", global:"עולמי", governments:"ממשלות", grades:"ציונים, כיתות", grandfather:"סבא", guarantee:"ערבות, להבטיח",
  guests:"אורחים", gutenberg:"גוטנברג (שם משפחה)", "gutenberg's":"של גוטנברג", happiness:"אושר", harmful:"מזיק", hebrew:"עברית", herein:"בזה, כאן", historians:"היסטוריונים",
  history:"היסטוריה", ignoring:"מתעלם", imagine:"לדמיין", implications:"השלכות", impossible:"בלתי אפשרי", improvements:"שיפורים", income:"הכנסה", increase:"לעלות, עלייה",
  increased:"עלה, גדל", independent:"עצמאי", indicating:"מצביע על", individual:"יחיד, אישי", individuals:"יחידים", infections:"זיהומים", influence:"השפעה, להשפיע",
  innovation:"חידוש, חדשנות", instance:"מקרה, דוגמה", instruments:"כלים, כלי נגינה", interest:"עניין, ריבית", internal:"פנימי", introduced:"הציג, הכניס", items:"פריטים",
  johannes:"שם פרטי", jordan:"ירדן, שם פרטי"
});
;
/* ---- js/data/gloss-text-words-d.js ---- */
/* gloss-text-words-d.js: פירוש בעברית למילים בטקסטים של תחנות 11 עד 13 (חלק שני, מ-laboratories עד yael; שלב 2.4 בתוכנית עבודה 2).
   הפירוש לפי ההקשר הנפוץ בטקסט, ובמילה עם כמה משמעויות נפוצות מופיעות שתיהן. חלק ראשון בקובץ gloss-text-words-c.js. */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  laboratories:"מעבדות", lack:"חוסר, להיות חסר", lacks:"חסר ל-", largely:"ברובו", larger:"גדול יותר", lead:"להוביל, עופרת", leave:"לעזוב", legal:"חוקי, משפטי",
  libraries:"ספריות", limit:"הגבלה, להגביל", limits:"גבולות, מגביל", linguists:"בלשנים", lior:"שם פרטי", lose:"להפסיד, לאבד", losing:"מפסיד, מאבד", major:"עיקרי, גדול",
  mall:"קניון", manufactured:"יוצר, יוצר בתעשייה", matters:"עניינים, חשוב", mechanism:"מנגנון", merely:"רק, בסך הכול", mesopotamia:"מסופוטמיה", method:"שיטה",
  millions:"מיליונים", mistake:"טעות", mistakes:"טעויות", mistaking:"מתבלבל בין", model:"דגם, מודל", moderate:"מתון, בינוני", modern:"מודרני", musical:"מוזיקלי",
  natural:"טבעי", neither:"גם לא, אף אחד משניהם", network:"רשת", nevertheless:"למרות זאת", non:"לא, בלי (תחילית)", nor:"וגם לא", nurseries:"משתלות, גנים", objects:"חפצים, מתנגד",
  observation:"התבוננות, תצפית", occasionally:"מדי פעם", odor:"ריח", offers:"מציע, הצעות", opportunities:"הזדמנויות", opposite:"הפוך, מול", option:"אפשרות", original:"מקורי",
  origins:"מקורות", otherwise:"אחרת", ourselves:"בעצמנו", particularly:"במיוחד", partnership:"שותפות", passed:"עבר, הועבר", passing:"עובר", performance:"ביצוע, הופעה",
  performed:"ביצע, הופיע", performs:"מבצע, מופיע", person:"אדם", personal:"אישי", phenomenon:"תופעה", poetry:"שירה", politics:"פוליטיקה", population:"אוכלוסייה",
  portrayed:"תיאר, הציג", postpone:"לדחות", practical:"מעשי", prepared:"הכין, מוכן", pressed:"לחץ", prevention:"מניעה", printing:"הדפסה", probably:"כנראה", processes:"תהליכים",
  produce:"לייצר, תוצרת", produced:"ייצר, הופק", programs:"תוכניות", progress:"התקדמות", projects:"פרויקטים", proposed:"הציע", protecting:"מגן", psychologist:"פסיכולוג",
  psychologists:"פסיכולוגים", public:"ציבור, ציבורי", pupils:"תלמידים", purpose:"מטרה", raised:"הרים, גידל", rapidly:"במהירות", rate:"קצב, שיעור", rather:"דווקא, למדי",
  readers:"קוראים", reality:"מציאות", reason:"סיבה", recall:"להיזכר", receive:"לקבל", receives:"מקבל", record:"להקליט, שיא", recording:"הקלטה", recovery:"החלמה",
  reduction:"הפחתה", regarded:"נחשב, ראה", regardless:"בלי קשר ל-", regular:"רגיל, קבוע", regularly:"באופן קבוע", relationship:"קשר, מערכת יחסים", relatively:"יחסית",
  release:"לשחרר, שחרור", reliable:"אמין", religions:"דתות", rely:"להסתמך", relying:"מסתמך", remain:"להישאר", remained:"נשאר", remains:"נשאר, שרידים", remarkable:"מדהים",
  remarkably:"באופן מדהים", remove:"להסיר", replaced:"החליף, הוחלף", replacement:"תחליף", report:"דוח, לדווח", reported:"דיווח", reports:"דוחות, מדווח", represent:"לייצג",
  represented:"ייצג", require:"לדרוש", requires:"דורש", research:"מחקר", researcher:"חוקר", respond:"להגיב", responses:"תגובות", resulting:"שנוצר כתוצאה", revival:"תחייה",
  revolution:"מהפכה", rhythm:"קצב, ריתמוס", rigidity:"קשיחות", risk:"סיכון", salaries:"משכורות", samples:"דגימות", satisfaction:"שביעות רצון", scale:"סולם, קנה מידה",
  scholars:"חוקרים, מלומדים", scientific:"מדעי", scientist:"מדען", season:"עונה", self:"עצמי", sense:"תחושה, היגיון", series:"סדרה", session:"מפגש", shira:"שם פרטי",
  signal:"אות, סימן", signals:"אותות, סימנים", significant:"משמעותי", significantly:"באופן משמעותי", silk:"משי", simply:"בפשטות", single:"יחיד, רווק", situations:"מצבים",
  skills:"כישורים", smartphones:"סמארטפונים", social:"חברתי", society:"חברה", solar:"סולארי, של השמש", source:"מקור", sources:"מקורות", spanish:"ספרדית, ספרדי",
  speak:"לדבר", speaker:"דובר, רמקול", "speaker's":"של הדובר", speaks:"מדבר", specific:"מסוים, ספציפי", speech:"נאום, דיבור", spoken:"מדובר", starve:"לרעוב",
  state:"מדינה, מצב", strategy:"אסטרטגיה", strengthens:"מחזק", strikes:"מכה, שביתות", struggle:"מאבק, להיאבק", studying:"לומד", styles:"סגנונות", submit:"להגיש",
  sufficient:"מספיק", suggests:"מציע, רומז", suited:"מתאים", suits:"מתאים, חליפות", supplement:"תוסף, השלמה", supporters:"תומכים", survival:"הישרדות", systems:"מערכות",
  tablets:"טאבלטים, כדורים", taken:"נלקח", task:"משימה", tasks:"משימות", technologies:"טכנולוגיות", technology:"טכנולוגיה", tends:"נוטה", test:"מבחן, לבדוק",
  tested:"נבדק, בדק", testing:"בדיקה", text:"טקסט", theory:"תיאוריה", those:"אלה, ההם", throughout:"לאורך, בכל", tissue:"רקמה, ממחטה", topics:"נושאים", track:"מסלול, לעקוב",
  traded:"סחר", traditional:"מסורתי", traditionally:"באופן מסורתי", transportation:"תחבורה", type:"סוג, להקליד", typically:"בדרך כלל", ultimately:"בסופו של דבר",
  uncertainty:"חוסר ודאות", universities:"אוניברסיטאות", university:"אוניברסיטה", unpleasant:"לא נעים", updates:"עדכונים", valid:"תקף", versa:"(vice versa) ולהפך",
  vice:"(vice versa) ולהפך. גם: סגן", view:"השקפה, מבט", views:"דעות, מבטים", vote:"הצבעה, להצביע", voting:"הצבעה", wake:"להתעורר, להעיר", whatever:"כל דבר ש-, מה שלא",
  whether:"אם, האם", wisely:"בחוכמה", "won't":"לא (will not)", workplace:"מקום עבודה", "world's":"של העולם", worthwhile:"שווה את המאמץ", yael:"שם פרטי"
});
;
/* ---- js/data/gloss-text-words-e.js ---- */
/* gloss-text-words-e.js: פירוש למילים שנשארו בלי פירוש גם אחרי שטולי למד לחפש צורות של מילים (שלב 2.1 בתוכנית עבודה 2, חלק א).
   הרשימה באה מהבדיקה בדפדפן (.build\content-audit\tap_word_check.py): כל מילה בכל הטקסטים, כמו שנלחצת. מילים עם מקף נכתבות בלי מקף, כמו שהן נלחצות. */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  absorb:"לספוג", abundance:"שפע", adolescence:"גיל ההתבגרות", adult:"מבוגר", adults:"מבוגרים", advance:"קידמה, להתקדם", advantages:"יתרונות", afterschool:"אחרי בית הספר",
  algae:"אצות", allergies:"אלרגיות", allergy:"אלרגיה", anticipate:"לצפות מראש", appreciate:"להעריך", argument:"ויכוח, טיעון", arrive:"להגיע", arrived:"הגיע", arriving:"מגיע",
  ashamed:"מבויש", asphalt:"אספלט", assignments:"משימות, עבודות", attitude:"גישה, יחס", autumn:"סתיו", available:"זמין", balance:"איזון", beast:"חיה, בהמה", beasts:"חיות, בהמות",
  beginners:"מתחילים", benami:"שם פרטי", bias:"הטיה", biased:"מוטה", bilingual:"דו-לשוני", bilingualism:"דו-לשוניות", binoculars:"משקפת", bleaching:"הלבנה", blurry:"מטושטש",
  bolt:"בריח, להימלט", bookshelf:"מדף ספרים", boredom:"שעמום", borrow:"ללוות, לשאול", borrowed:"לווה, שאל", bounces:"קופץ", bow:"קידה. גם: קשת", brunch:"ארוחת בוקר מאוחרת",
  burnout:"שחיקה", caf:"בית קפה", campers:"מחנאים", candlelight:"אור נרות", carpenter:"נגר", carried:"נשא", carrier:"נושא", carries:"נושא", carry:"לשאת", carrying:"נושא",
  ceiling:"תקרה", centuries:"מאות שנים", century:"מאה שנים", chemicals:"כימיקלים", chlorophyll:"כלורופיל", choose:"לבחור", choosing:"בוחר", chuckled:"צחקק", circadian:"של השעון הביולוגי",
  cited:"ציטט", classmates:"חברים לכיתה", communities:"קהילות", community:"קהילה", complain:"להתלונן", conditioners:"מזגנים, מרככים", conference:"כנס", consumption:"צריכה", contact:"קשר, ליצור קשר",
  contacts:"אנשי קשר", contagion:"הדבקה", contagious:"מדבק", conversation:"שיחה", coral:"אלמוג", corals:"אלמוגים", course:"קורס. גם: מסלול", courses:"קורסים", cover:"לכסות, כיסוי",
  covered:"מכוסה, כיסה", crack:"סדק, להיסדק", creativity:"יצירתיות", creeps:"זוחל", crises:"משברים", criterion:"קריטריון", criticized:"מתח ביקורת", data:"נתונים", daydreaming:"חלומות בהקיץ",
  decade:"עשור", decades:"עשורים", decay:"ריקבון", deed:"מעשה", degrees:"מעלות, תארים", delivery:"משלוח", designed:"תוכנן", distraction:"הסחת דעת", diversity:"גיוון", donated:"תרם",
  drivers:"נהגים", earth:"כדור הארץ, אדמה", economy:"כלכלה", elderly:"קשיש", elevator:"מעלית", elevators:"מעליות", empathy:"אמפתיה", endanger:"לסכן", endangered:"בסכנת הכחדה", energy:"אנרגיה",
  entrance:"כניסה", erupts:"מתפרץ", escape:"לברוח, בריחה", essential:"חיוני", evaporate:"להתאדות", evaporates:"מתאדה", exception:"יוצא מן הכלל", exchange:"להחליף, חילופין",
  expectation:"ציפייה", expel:"לגרש", experience:"ניסיון, חוויה", experienced:"מנוסה", exposure:"חשיפה", eyewitness:"עד ראייה", faithfully:"בנאמנות", fatigue:"עייפות", fee:"תשלום, דמי",
  feedback:"משוב", fertile:"פורה", fist:"אגרוף", flexible:"גמיש", forgotten:"נשכח", fourday:"בן ארבעה ימים", fragments:"שברים, קטעים", fresh:"טרי", fresher:"טרי יותר", fridge:"מקרר",
  galaxies:"גלקסיות", gentle:"עדין", genuine:"אמיתי", grammar:"דקדוק", grand:"גדול, מפואר", greenhouses:"חממות", hardship:"קושי", healthier:"בריא יותר", healthy:"בריא", heatresistant:"עמיד בחום",
  hedgehogs:"קיפודים", hippo:"היפופוטם", homework:"שיעורי בית", hormone:"הורמון", however:"אולם, עם זאת", hurry:"למהר, חופזה", hydroponic:"הידרופוני (גידול במים)", hypothesis:"השערה",
  id:"תעודה מזהה", illusion:"אשליה", impartiality:"חוסר משוא פנים", improve:"לשפר", inactive:"לא פעיל", inconvenience:"אי נוחות", ineffective:"לא יעיל", infer:"להסיק", ingest:"לבלוע, לצרוך",
  intelligent:"נבון, אינטליגנטי", interview:"ראיון", interviewer:"מראיין", interviews:"ראיונות", invention:"המצאה", inventions:"המצאות", invisible:"בלתי נראה", juice:"מיץ", kilometers:"קילומטרים",
  knowledge:"ידע", land:"אדמה, לנחות", lava:"לבה", learners:"לומדים", librarian:"ספרן", lifeguard:"מציל", lightcolored:"בצבע בהיר", listen:"להקשיב", listened:"הקשיב", listener:"מאזין",
  listening:"מקשיב, האזנה", liters:"ליטרים", livestock:"בעלי חיים בחווה", longterm:"לטווח ארוך", magma:"מאגמה", magpies:"עורבניות", maintenance:"תחזוקה", majority:"רוב", material:"חומר, בד",
  materials:"חומרים", mayor:"ראש עיר", measurable:"ניתן למדידה", medicine:"תרופה, רפואה", medicines:"תרופות", melatonin:"מלטונין", membership:"חברות (במועדון)", memories:"זיכרונות", memory:"זיכרון",
  merchants:"סוחרים", methodological:"שיטתי, מתודולוגי", microplastics:"מיקרופלסטיק", microscopic:"מיקרוסקופי", midfifteenth:"אמצע המאה ה-15", millimeters:"מילימטרים", minerals:"מינרלים",
  mirror:"מראה", modified:"שונה, ששונה", motivation:"מוטיבציה", movable:"נייד, ניתן להזזה", multitask:"לעשות כמה דברים בבת אחת", multitaskers:"עושים כמה דברים בבת אחת", native:"יליד, מקומי",
  necessary:"הכרחי", neutrality:"ניטרליות", nocturnal:"פעיל בלילה", nonexperts:"לא מומחים", notebook:"מחברת", notebooks:"מחברות", nutrients:"חומרי הזנה", occurred:"התרחש", onion:"בצל",
  opinion:"דעה", organizes:"מארגן", ornithologist:"חוקר ציפורים", outlet:"שקע חשמל, פתח", overestimate:"להעריך יותר מדי", overfishing:"דיג יתר", overwhelmed:"המום, מוצף", owners:"בעלים",
  oxygen:"חמצן", pancakes:"פנקייקים", panic:"בהלה", parallel:"מקביל", participants:"משתתפים", particles:"חלקיקים", partner:"שותף, בן זוג", patience:"סבלנות", patient:"סבלני. גם: מטופל",
  patients:"מטופלים", pattern:"דפוס, תבנית", pepper:"פלפל", period:"תקופה, נקודה", pigeons:"יונים", placebo:"פלצבו", placebos:"פלצבו", planners:"מתכננים, יומנים", platform:"רציף, פלטפורמה",
  pm:"אחר הצהריים", pollution:"זיהום", possible:"אפשרי", post:"לפרסם, דואר", posted:"פרסם", practice:"תרגול, לתרגל", practiced:"התאמן", practices:"נוהגים, תרגולים", practise:"לתרגל",
  predict:"לחזות", predicted:"חזה", prefer:"להעדיף", preview:"תצוגה מקדימה", prey:"טרף", prism:"מנסרה", pro:"מקצוען, בעד", professional:"מקצועי", professionals:"אנשי מקצוע", promise:"הבטחה, להבטיח",
  promised:"הבטיח", prone:"נוטה", proportion:"יחס, פרופורציה", proven:"מוכח", purr:"לגרגר (קול של חתול)", qualities:"תכונות, איכויות", quality:"איכות", quantity:"כמות", quarrel:"ריב",
  quick:"מהיר", quiet:"שקט", quietly:"בשקט", quilts:"שמיכות טלאים", quizzes:"חידונים", rainbow:"קשת בענן", rainfall:"כמות גשם", reasonable:"סביר", recent:"אחרון, לאחרונה",
  reception:"קבלה, קליטה", recognize:"לזהות", recognizing:"מזהה", reconstruct:"לשחזר", recycle:"למחזר", reduce:"להפחית", reducing:"מפחית", refillable:"ניתן למילוי חוזר", reflect:"להשתקף, לחשוב",
  reflects:"משקף", refocus:"להתמקד מחדש", register:"להירשם, רישום", regret:"חרטה, להתחרט", reliability:"אמינות", relief:"הקלה", renovation:"שיפוץ", replicate:"לשכפל", rereading:"קריאה חוזרת",
  residents:"תושבים", resilience:"חוסן", resource:"משאב", resources:"משאבים", respectful:"מכבד", responsible:"אחראי", retrieval:"שליפה", retrieve:"לשלוף, להחזיר", retrieving:"שולף",
  reusable:"ניתן לשימוש חוזר", roar:"שאגה, לשאוג", roars:"שואג", rooftop:"גג", routes:"מסלולים", rubadubdub:"רב-א-דאב-דאב (קול של רחצה בשיר ילדים)", saltier:"מלוח יותר", saltiest:"הכי מלוח",
  save:"לשמור, להציל, לחסוך", scent:"ריח", scribes:"סופרים (כותבי כתבי יד)", seasonal:"עונתי", selfawareness:"מודעות עצמית", selfreports:"דיווח עצמי", service:"שירות", shekels:"שקלים",
  shellfish:"פירות ים", shelter:"מחסה", shiver:"לרעוד מקור", shivered:"רעד", shivering:"רועד", shoppers:"קונים", showers:"מקלחות, ממטרים", signature:"חתימה", silence:"שקט, דממה", simmer:"לבעבע על אש קטנה",
  smell:"ריח, להריח", smells:"מריח, ריחות", solution:"פתרון", sorry:"מצטער", space:"חלל, מקום", spaces:"מרחבים, חללים", spot:"כתם, מקום", stale:"מעופש, לא טרי", stimulation:"גירוי",
  streak:"רצף, פס", strength:"כוח, חוזק", stress:"לחץ, מתח", suggestion:"הצעה", sunlight:"אור שמש", supply:"אספקה, לספק", surrounding:"מקיף, סביבה", survey:"סקר", surveys:"סקרים",
  switch:"מתג, להחליף", switches:"מתגים", switching:"מחליף", symbols:"סמלים", tadpole:"ראשן (צפרדע צעירה)", tadpoles:"ראשנים", technician:"טכנאי", telescopes:"טלסקופים",
  temperature:"טמפרטורה", temperatures:"טמפרטורות", tend:"לנטות", testimony:"עדות", texture:"מרקם", thistle:"דרדר (צמח קוצני)", thunder:"רעם", tokens:"אסימונים, סימנים", trader:"סוחר",
  trend:"מגמה", trials:"ניסויים, משפטים", twentyfour:"עשרים וארבע", twohour:"בן שעתיים", twoyear:"בן שנתיים", unclear:"לא ברור", unfortunately:"לרוע המזל", unimportant:"לא חשוב",
  vaccine:"חיסון", vegan:"טבעוני", vegetarian:"צמחוני", vegetation:"צמחייה", vertebrates:"בעלי חוליות", vivid:"חי, בהיר", volcano:"הר געש", volcanoes:"הרי געש", volunteer:"מתנדב, להתנדב",
  volunteered:"התנדב", volunteers:"מתנדבים", weekday:"יום חול", wellbeing:"רווחה, בריאות כללית", wellknown:"מוכר, ידוע", whereas:"בעוד ש-", whispered:"לחש", whistle:"שריקה, לשרוק",
  willpower:"כוח רצון", wisdom:"חוכמה", wisest:"הכי חכם", within:"בתוך", workload:"עומס עבודה", workshops:"סדנאות"
});
;
/* ---- js/data/gloss-multi-meaning.js ---- */
/* gloss-multi-meaning.js: מילים שהייתה להן משמעות אחת באתר, ויש להן משמעות שנייה נפוצה (שלב 2.5 בתוכנית עבודה 2).
   GLOSS_PATCH: מילה -> הפירוש החדש (הראשון נשאר כמו שהיה, והשני אחרי "גם:"). מוחל ב-mergeMore (19-boot.js) על כל מילה ביחידות ובתחנות המתקדמות. */
window.GLOSS_PATCH = Object.assign(window.GLOSS_PATCH || {}, {
  fan:"מאוורר. גם: מעריץ", light:"אור. גם: קל (לא כבד)", bank:"בנק. גם: גדת נהר", park:"פארק. גם: לחנות (רכב)", refuse:"לסרב. גם: אשפה (נהגה אחרת)",
  play:"לשחק. גם: מחזה", pen:"עט. גם: דיר, מכלאה", rock:"סלע. גם: מוזיקת רוק, לנדנד", mean:"להתכוון. גם: מרושע", bear:"דוב. גם: לשאת, לסבול",
  board:"לוח. גם: לעלות (על ספינה או מטוס)", box:"קופסה. גם: להתאגרף", cold:"קר. גם: הצטננות", count:"לספור. גם: רוזן", duck:"ברווז. גם: להתכופף",
  foot:"כף רגל. גם: רגל (יחידת מידה)", hand:"יד. גם: למסור", jam:"ריבה. גם: פקק, להיתקע", key:"מפתח. גם: מקש", kid:"ילד. גם: גדי", long:"ארוך. גם: להשתוקק",
  note:"פתק. גם: תו (במוזיקה), לשים לב", pack:"לארוז. גם: חבילה", plant:"צמח. גם: מפעל, לשתול", plane:"מטוס. גם: מישור", pool:"בריכה. גם: ביליארד",
  race:"מרוץ. גם: גזע", rose:"ורד. גם: עלה (עבר של rise)", ship:"ספינה. גם: לשלוח", smart:"חכם. גם: לצרוב", sound:"צליל. גם: נשמע, בריא", stamp:"בול. גם: לרקוע",
  stand:"לעמוד. גם: דוכן", star:"כוכב. גם: כוכב קולנוע", toast:"טוסט. גם: ברכה (כוסית)", train:"רכבת. גם: להתאמן", yard:"חצר. גם: יארד (מידת אורך)"
});
;
/* ---- js/data/gloss-form-fixes.js ---- */
/* gloss-form-fixes.js: פירוש מדויק למילים שנראות כמו צורה של מילה אחרת אבל הן לא (שלב 2.1).
   בלי זה, 18v-word-forms.js היה נותן פירוש מטעה (למשל noting -> "לא"). */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  noting:"שם לב, מציין", noted:"שם לב, ציין", notes:"הערות, פתקים. גם: מציין",
  evening:"ערב", shines:"זורח, מאיר", finest:"הכי טוב, מעולה", uses:"משתמש, שימושים",
  ones:"אלה, אחד מהם", hated:"שנא", stared:"הביט בעיניים פעורות", times:"פעמים, זמנים",
  harper:"נגן נבל", parker:"שם משפחה", number:"מספר", corner:"פינה", offer:"הצעה. גם: להציע",
  matter:"עניין. גם: חשוב", shower:"מקלחת", owner:"בעלים", likely:"כנראה, סביר", lovely:"יפה, מקסים",
  farmed:"גידל, עיבד אדמה", farmer:"חקלאי", farming:"חקלאות", reader:"קורא, קוראת", prayer:"תפילה",
  chatter:"פטפוט", mainly:"בעיקר", nearly:"כמעט", partly:"חלקית", rarely:"לעיתים רחוקות",
  truly:"באמת", highly:"מאוד", weekly:"כל שבוע", safely:"בבטחה", roughly:"בערך", carefully:"בזהירות",
  perfectly:"בצורה מושלמת", better:"טוב יותר", fewer:"פחות", facing:"פונה אל", harming:"פוגע",
  shocked:"בהלם", traveler:"נוסע, מטייל", pairing:"זיווג", boarded:"עלה על", cools:"מתקרר, קירור",
  stickers:"מדבקות", grade:"כיתה. גם: ציון", fourth:"רביעי", birthday:"יום הולדת", winter:"חורף", cereal:"דגנים לארוחת בוקר",
  cross:"לחצות. גם: צלב", gold:"זהב", button:"כפתור", recipe:"מתכון",
  ink:"דיו", "i'm":"אני (I am)", "i'll":"אני אעשה (I will)",
  slides:"גולש, מחליק", showing:"מראה", showed:"הראה", shows:"מראה. גם: הצגות", meals:"ארוחות"
});
;
/* ---- js/data/gloss-long-texts.js ---- */
/* gloss-long-texts.js: פירוש למילים שמופיעות בטקסטים הארוכים החדשים (texts-long-a/b.js, שלב 8) ואין להן פירוש במקום אחר. נטען אחרי gloss-form-fixes.js. */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  berlin:"ברלין", holiday:"חופשה, חג", tel:"תל (בתל אביב)", aviv:"אביב (בתל אביב)", eiffel:"אייפל", york:"יורק (בניו יורק)",
  million:"מיליון", present:"להציג. גם: מתנה, הווה", sign:"להירשם (sign up). גם: שלט", timeline:"ציר זמן",
  battle:"קרב, מאבק", brushing:"צחצוח", tiredness:"עייפות", unfinished:"לא גמור",
  authors:"כותבים, מחברים", boost:"לשפר, להגביר", cleanliness:"ניקיון", favourite:"אהוב", feelings:"רגשות", mrs:"גברת", optional:"לא חובה, לבחירה", peanuts:"בוטנים",
  recommend:"להמליץ", registration:"הרשמה", threemonth:"של שלושה חודשים", trial:"ניסיון", unless:"אלא אם כן",
  amount:"כמות", automatic:"אוטומטי", biodiversity:"מגוון ביולוגי", chance:"סיכוי, הזדמנות", cole:"קול (שם משפחה)", common:"נפוץ, משותף",
  concentrate:"להתרכז", connection:"קשר", cooperation:"שיתוף פעולה", decaf:"קפה נטול קפאין", design:"עיצוב, תכנון", destiny:"גורל",
  disadvantage:"חיסרון", divide:"לחלק", driven:"מונע, מונעת", encourage:"לעודד", erase:"למחוק", excessive:"מוגזם", follows:"עוקב, בא אחרי",
  growth:"צמיחה, התפתחות", "i'd":"הייתי (I would)", "i've":"יש לי, עשיתי (I have)", improvement:"שיפור", incremental:"הדרגתי", ingrained:"מושרש",
  investment:"השקעה", isolated:"מבודד", lactose:"לקטוז", laziness:"עצלות", luxury:"מותרות", mentoring:"הדרכה", noam:"נועם (שם)",
  overall:"בסך הכול", parent:"הורה", pastries:"מאפים", pollutants:"מזהמים", repetition:"חזרה", replace:"להחליף", reshaped:"עוצב מחדש",
  ruth:"רות (שם)", sleepy:"ישנוני", spontaneous:"ספונטני", suffers:"סובל, נפגע", sustainable:"בר קיימא", teenage:"של בני נוער",
  unwanted:"לא רצוי", visible:"גלוי, נראה לעין", "we've":"יש לנו (we have)", widen:"להרחיב"
});
;
/* ---- js/data/life-words-a.js ---- */
/* life-words-a.js: "מילים מהחיים", נושאים 1-5 (שלב 3 בתוכנית עבודה 2): מספרים, ימים וחודשים, שעון וכסף, משפחה, גוף.
   פורמט שורה: מילה|אימוג'י|פירוש בעברית|משפט קצר שהמילה מופיעה בו. הקורא: js/18w-life-words.js (מנתח ל-LIFE_TOPICS ומוסיף פירושים ל-MORE_SENT_HE).
   המילים נבחרו מהחורים שנמצאו בסריקה (שלב 1). רמת A1-A2. נטען אחרי gloss-form-fixes.js. */
(window.LIFE_RAW = window.LIFE_RAW || []).push(
{id:"numbers", he:"מספרים", e:"🔢", rows:`
zero|0️⃣|אפס|The number zero means nothing.
thirteen|1️⃣|שלוש עשרה|My cousin is thirteen years old.
fourteen||ארבע עשרה|There are fourteen kids in the class.
fifteen||חמש עשרה|I have fifteen minutes.
sixteen||שש עשרה|My sister is sixteen.
seventeen||שבע עשרה|My brother is seventeen.
eighteen||שמונה עשרה|He is eighteen and he can drive.
nineteen||תשע עשרה|There are nineteen books on the shelf.
twenty||עשרים|I have twenty stickers.
thirty||שלושים|The lesson is thirty minutes long.
forty||ארבעים|My grandfather is forty years older than me.
fifty||חמישים|The ticket costs fifty shekels.
ninety||תשעים|My great grandmother is ninety.
hundred||מאה|One hundred is a big number.
thousand||אלף|A thousand people came to the show.
first|🥇|ראשון|She was first in the race.
second|🥈|שני, שנייה|I came second.
third|🥉|שלישי|He is in the third grade.
ninth||תשיעי|Our class is on the ninth floor.
tenth||עשירי|Today is the tenth of May.
`},
{id:"calendar", he:"ימים וחודשים", e:"📅", rows:`
Sunday||יום ראשון|We go to school on Sunday.
Monday||יום שני|On Monday I have English.
Tuesday||יום שלישי|Tuesday is a busy day.
Wednesday||יום רביעי|On Wednesday we play soccer.
Thursday||יום חמישי|Thursday is almost the weekend.
Friday||יום שישי|On Friday we eat dinner together.
Saturday||יום שבת|On Saturday we rest.
January||ינואר|January is cold.
February||פברואר|February is a short month.
March||מרץ|In March the flowers come out.
April||אפריל|April is the fourth month.
May||מאי|My birthday is in May.
June||יוני|School ends in June.
July||יולי|July is very hot.
August||אוגוסט|We go to the sea in August.
September||ספטמבר|School starts in September.
October||אוקטובר|October is the tenth month.
November||נובמבר|It rains in November.
December||דצמבר|December is the last month.
week|🗓️|שבוע|There are seven days in a week.
month||חודש|A month has about thirty days.
year||שנה|A year has twelve months.
`},
{id:"moneytime", he:"שעון וכסף", e:"⏰", rows:`
clock|🕒|שעון קיר|The clock is on the wall.
o'clock||בדיוק (בשעה עגולה)|It is three o'clock.
half|🌗|חצי|It is half past two.
quarter||רבע|The bus leaves at a quarter to five.
minute||דקה|Wait one minute, please.
hour||שעה|The movie is two hours long.
early||מוקדם|I wake up early.
late||מאוחר|We are late for school.
money|💰|כסף|I save my money.
dollar|💵|דולר|The book costs ten dollars.
euro|💶|יורו|One euro is a coin.
shekel||שקל|A bottle of water costs five shekels.
coin||מטבע|I found a coin on the street.
cost||לעלות|How much does it cost?
cheap||זול|This shirt is cheap.
expensive||יקר|The phone is very expensive.
buy||לקנות|I want to buy a book.
sell||למכור|They sell fruit at the shop.
pay||לשלם|I pay at the shop.
change||עודף, שינוי|I get change at the shop.
`},
{id:"family", he:"משפחה", e:"👨‍👩‍👧", rows:`
husband||בעל|Her husband is a teacher.
wife||אישה, אשת|His wife is a doctor.
niece||אחיינית|My niece is three years old.
nephew||אחיין|My nephew likes cars.
twin|👯|תאום, תאומה|My twin brother and I look the same.
uncle||דוד|My uncle lives in Haifa.
aunt||דודה|My aunt makes great cake.
cousin||בן דוד, בת דודה|My cousin is my best friend.
grandmother|👵|סבתא|My grandmother tells stories.
grandfather|👴|סבא|My grandfather reads the news.
parents||הורים|My parents work every day.
baby|👶|תינוק, תינוקת|The baby is sleeping.
adult||מבוגר|An adult drives the bus.
teenager||נער, נערה|A teenager goes to high school.
neighbor||שכן, שכנה|My neighbor has a dog.
friend||חבר, חברה|She is my friend.
`},
{id:"body", he:"גוף", e:"🧍", rows:`
ear|👂|אוזן|I hear with my ear.
tongue|👅|לשון|The tongue helps us taste.
shoulder||כתף|My shoulder hurts.
stomach||בטן|My stomach is full.
neck||צוואר|A giraffe has a long neck.
elbow||מרפק|I hit my elbow on the door.
knee||ברך|I hurt my knee.
finger|☝️|אצבע|She has a ring on her finger.
thumb|👍|אגודל|I hurt my thumb.
toe||בהונות|I have ten toes.
chest||חזה|He put his hand on his chest.
back||גב|My back hurts.
skin||עור|The sun is hot on my skin.
bone||עצם|A bone is hard.
heart|❤️|לב|My heart beats fast.
brain|🧠|מוח|We think with our brain.
`}
);
;
/* ---- js/data/writing-speaking.js ---- */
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
;
/* ---- js/data/teacher-notes.js ---- */
/* teacher-notes.js: הערות הוראה לכל תחנה ותוכניות שיעור (שלב 13.1 ו-13.7 בתוכנית עבודה 2). טקסט שנכתב ביד למורה, בעברית פשוטה.
   TEACHER_NOTES[מזהה תחנה] = {say: מה אומרים, slip: איפה טועים, hard: מה קשה לדוברי עברית וערבית, check: שאלות לבדיקה}.
   TEACHER_PLANS = שיעורים מוכנים: {t, min, e, steps:[שלב, דקות], tip}. הכול נמדד כהערכה ולא כהבטחה: כדאי שתמר או נועה יעברו על הנוסח. */
window.TEACHER_NOTES = {
  letters:{say:"אומרים את השם של האות ואחר כך את הצליל שלה, בקול ברור. מראים אות גדולה ואות קטנה ביחד.",slip:"הפיכת b ו-d, p ו-q, וגם m ו-w. הכתב האנגלי נקרא משמאל לימין, ולא כמו עברית וערבית.",hard:"דוברי עברית: v ו-w נשמעות אותו דבר בעברית (ו). דוברי ערבית: אין צליל p, ולכן p נשמעת כמו b.",check:["מה הצליל של האות p? (פּ, בלי תנועה אחריה)","איזו אות היא b ואיזו d? תראי לי מי עם הבטן ימינה."]},
  c1:{say:"אומרים: 'במילה קצרה, התנועה האמצעית היא קצרה'. קוראים צליל אחרי צליל ומחברים: c-a-t, cat.",slip:"מדלגים על האות האמצעית ומנחשים לפי האות הראשונה והאחרונה (hat במקום hot).",hard:"בעברית ובערבית לא כותבים תנועות קצרות, ולכן העין מדלגת על האמצע. בערבית יש שלוש תנועות בלבד: e מתבלבלת עם i, ו-o עם u.",check:["תקראי לי hat ואחר כך hot. מה השתנה בין המילים?","איזו אות באמצע המילה pen?"]},
  c1b:{say:"אומרים: 'כששתי תנועות הולכות יחד, הראשונה מדברת ואומרת את שמה'. זה נכון ל-ai, ee, oa, ובדרך כלל ל-ea.",slip:"קוראים כל תנועה לחוד (r-a-i-n במקום rain). ו-oo נקראת בשתי דרכים: moon ו-book.",hard:"בערבית יש הבדל בין תנועה קצרה לארוכה, וזה עוזר: אפשר לקשר ee לתנועה ארוכה כמו ي. בעברית אין הבדל כזה.",check:["איך קוראים ai? תני לי מילה.","מה ההבדל בין oo ב-moon לבין oo ב-book?"]},
  c2:{say:"אומרים: 'שתי אותיות, צליל אחד'. מראים sh, ch, th, ck ומקריאים מילה לכל אחד.",slip:"קוראים כל אות לחוד (s-h). th נשמעת כמו s, t או f.",hard:"th לא קיים בעברית, ולכן אומרים s או t. בערבית יש צליל כזה (ث ו-ذ), ואפשר לקשר אליו. ng: מוסיפים g בסוף (sing נהיית sing-g).",check:["כמה צלילים יש ב-ship?","תגידי this ואחר כך sis. מה ההבדל בלשון?"]},
  c3:{say:"אומרים: 'שני עיצורים צמודים, ושומעים את שניהם'. קוראים לאט את כל צליל בנפרד ואחר כך מחברים.",slip:"מוסיפים תנועה בין העיצורים (stop נהיית setop). משמיטים את העיצור האחרון ב-hand.",hard:"דוברי ערבית נוטים להוסיף תנועה לפני צירוף עיצורים (estop). בעברית הקושי קטן יותר, אבל קשה לשמוע את d ו-t בסוף מילה.",check:["תקראי stop לאט. כמה צלילים שמעת?","מה האות האחרונה ב-hand ואת שומעת אותה?"]},
  c4:{say:"אומרים: 'ה-e בסוף מילה שותקת, אבל היא גורמת לתנועה לומר את שמה'. מראים cap מול cape.",slip:"קוראים את ה-e בסוף (cake נהיית cake-ə). שוכחים ש-c ו-g לפני e ו-i נשמעות רך.",hard:"אות שלא נשמעת היא רעיון זר בעברית ובערבית, כי שם כמעט כל אות נשמעת. כדאי לחזור על הכלל כמה פעמים.",check:["מה ההבדל בין tap ל-tape?","איזו אות שותקת ב-kite?"]},
  c5:{say:"חוזרים על: 'הראשונה מדברת'. ואז מראים שיש כמה כתיבות לאותו צליל (ee, ea, ey).",slip:"בוחרים כתיב לפי מה שנראה נכון ולא לפי מה שזוכרים. מבלבלים בין ow של cow לבין ow של snow.",hard:"הכתיב באנגלית לא קבוע, ולכן לומדים כל מילה. אפשר לאסוף מילים בקבוצות לפי הצליל.",check:["שתי מילים עם צליל ee, אבל כתובות אחרת.","איך קוראים ow ב-snow, ואיך ב-cow?"]},
  c6:{say:"אומרים: 'ה-r משנה את התנועה שלפניה'. ar נשמעת כמו אַר, or כמו או, ו-er, ir, ur נשמעות אותו דבר.",slip:"קוראים כל אות לחוד, ומבטאים את ה-r בעברית (r רגילה) במקום r אמריקאית.",hard:"ה-r באנגלית לא דומה ל-ר בעברית או בערבית (אין גלגול של הלשון). בערבית נוטים לגלגל. w לפני ar משנה את הצליל (war, warm).",check:["איזה צליל משותף ל-her, bird ו-turn?","איך קוראים war, ולא wa-r?"]},
  c7:{say:"אומרים: 'מוסיפים סיומת ושומעים מה קרה לסוף המילה'. ed נשמעת t, d או id.",slip:"קוראים את ה-e ב-jumped (jum-ped). שוכחים להכפיל עיצור (running).",hard:"ב-ed: הצליל משתנה לפי המילה, ולא לפי האות. בעברית אין סיומות כאלה, ולכן כדאי להרגיל את האוזן.",check:["איך נשמע ed ב-jumped, ואיך ב-wanted?","למה כותבים running עם שני n?"]},
  c8:{say:"אומרים: 'מחלקים מילה ארוכה להברות, ומחפשים את ההברה החזקה'. מוחאים כף על כל הברה.",slip:"קוראים כל הברה בעוצמה שווה, ולא שומעים הברה חזקה.",hard:"בעברית ההטעמה לרוב בסוף המילה, ובאנגלית היא משתנה. התנועה הבלועה (schwa, כמו a ב-about) לא קיימת בעברית.",check:["כמה הברות יש ב-banana? איזו חזקה?","איך נשמעת התנועה האחרונה ב-animal?"]},
  c9:{say:"אומרים: 'חלק מהאותיות שותקות, ולכן לומדים אותן כקבוצות': kn, wr, mb, gh, ph, tion.",slip:"קוראים את האות השותקת (k ב-knife). ph נקראת p במקום f.",hard:"קשה כי כמעט כל אות בעברית וערבית נשמעת. כדאי ללמוד כל קבוצה עם 3 או 4 מילים קבועות.",check:["איזו אות שותקת ב-knife?","איך נשמע ph ב-phone?"]},
  f1:{say:"מתחילים מהמטרה של הטקסט: מי כתב, למי, ולמה. אחר כך קוראים בקול ועונים על השאלות.",slip:"מתרגמים מילה אחרי מילה ושוכחים את הרעיון. מחליפים בין to ו-ing אחרי פועל.",hard:"עתיד (will ו-going to) ו-gerund אינם קיימים בעברית כמו שהם. מומלץ להסביר בעזרת משפטים קצרים.",check:["במשפט הראשון: מי עושה מה?","למה אומרים 'I enjoy swimming' ולא 'I enjoy to swim'?"]},
  f2:{say:"מבקשים: 'מה הרעיון המרכזי?' לפני שמתחילים לתרגם. מראים מילות קישור כמו but, so, because.",slip:"למי מתייחסת המילה it או they. מילות קישור שלא מכירים.",hard:"סביל והווה מושלם. בעברית אין הווה מושלם (I have lived), ולכן מסבירים אותו על ציר זמן.",check:["למי מתייחסת המילה 'they' במשפט השני?","מה ההבדל בין 'I lived' ל-'I have lived'?"]},
  f3:{say:"קוראים קודם את השאלות באנגלית ואחר כך את הטקסט. מחפשים את התשובה במשפט ולא מנחשים.",slip:"מתעלמים ממילות שלילה (not, never). לא שמים לב לסוג המשפט התנאי.",hard:"המעבר בין עברית לאנגלית בשאלות, ומשפטי תנאי (if + past, would).",check:["איפה בטקסט כתוב התשובה? תראי לי את המשפט.","איזה משפט תנאי מדבר על משהו שלא קרה?"]},
  f4:{say:"מפרקים משפט ארוך לחלקים: מי עושה, מה עושה, ובאיזה אופן. אחרי זה מחברים לרעיון אחד.",slip:"לא מוצאים את הנושא והפועל במשפט ארוך. מתבלבלים בדיבור עקיף (said that she was).",hard:"אוצר מילים אקדמי ומשפטים ארוכים. כדאי להקריא קטע ולבקש סיכום בעברית.",check:["מהו הנושא ומהו הפועל במשפט הארוך הזה?","איך הופך 'I am tired' לדיבור עקיף?"]},
  f5:{say:"מתרגלים את שלושת סוגי השאלות: השלמת משפט, ניסוח מחדש והבנת הנקרא. חוזרים על הטעויות.",slip:"בוחרים מילה שנשמעת מוכרת. לא בודקים שהמילה מתאימה למשפט כולו.",hard:"מילים ברמה גבוהה שדומות למילים אחרות. כדאי לאסוף בטעויות מחברת מילים.",check:["למה התשובה השנייה לא מתאימה למשפט?","איך אפשר לנסח את המשפט הזה במילים אחרות?"]}
};

window.TEACHER_PLANS = [
  {e:"🌱",t:"שיעור שלב חדש",min:30,steps:[["חזרה להיום: מילים מהפעם הקודמת",5],["החוק החדש: קוראים יחד את כרטיס החוק",5],["מילים בקול: התלמיד קורא, המורה מתקנת בעדינות",8],["האזנה ובחירה, ואחר כך משפטים",8],["פסקה אחת, משפט אחרי משפט",4]],tip:"כדאי לעצור אחרי הצלחה, לא אחרי טעות."},
  {e:"🔁",t:"שיעור חזרה",min:20,steps:[["חזרה להיום",6],["מילים דומות או תרגול ממוקד",6],["משחק אחד מגן המשחקים",6],["מה למדתי היום? משפט אחד",2]],tip:"חזרה קצרה כל יום עובדת יותר מחזרה ארוכה פעם בשבוע."},
  {e:"📖",t:"שיעור טקסט",min:35,steps:[["לקרוא את הכותרת ולנחש על מה הטקסט",3],["הקשבה פעם אחת לטקסט",5],["קריאה בקול: התלמיד, אחר כך המורה",10],["שאלות על הטקסט",10],["הקלטה של פסקה אחת והשוואה",7]],tip:"אם מילה חסרה, לחיצה עליה נותנת פירוש. לא עוצרים בכל מילה."},
  {e:"👂",t:"שיעור האזנה",min:25,steps:[["שומעים פסקה בלי לראות",5],["עונים על השאלות",8],["שומעים שוב לאט ובודקים",5],["רואים את הטקסט ומשווים למה ששמענו",7]],tip:"אפשר להשתמש במצב 'שומעים פעם אחת' למי שמוכנה לאתגר."},
  {e:"✍️",t:"שיעור כתיבה ודיבור",min:35,steps:[["הכתבה: 8 מילים או משפטים",8],["כתיבה קצרה: טופס, הודעה או מייל",12],["רשימת בדיקה ותשובה לדוגמה",5],["דיבור: קוראים בקול ועונים על שאלה",10]],tip:"אין ציון: משווים לרשימת הבדיקה ולדוגמה."},
  {e:"🎓",t:"שיעור הכנה לבגרות",min:40,steps:[["אוצר מילים של התחנה: כרטיסיות",8],["טקסט עם שאלות באנגלית",15],["מבנה של מכתב או מאמר דעה, לפי כרטיס ההסבר",7],["כתיבה של פסקה אחת",10]],tip:"בבגרות כדאי להתאמן בזמן שנקבע מראש, אבל לא בכל שיעור."}
];
;
/* ---- js/data/mnemonics.js ---- */
/* mnemonics.js: זיכרון בעזרת דמיון (שלב 14.1 בתוכנית עבודה 2). לכל מילה: מילה בעברית שנשמעת דומה (מילת מפתח) ותמונה קצרה שמחברת בין השתיים.
   MNEMONICS = שורה לכל מילה: מילה|אימוג'י|פירוש|מילת מפתח|תמונה בדימיון. הצליל דומה, ולא תמיד המשמעות. הדימויים הצעה שלי: אפשר להחליף בדימוי אישי.
   נכתב ביד, בלי העתקה ממקור. הרחבה: להוסיף שורות לרשימה (כל מילה רק פעם אחת). */
window.MNEMONICS = `
hot|🔥|חם|הוט|חברת הוט מחממת את הסלון, ואצלי חם מאוד
bed|🛏️|מיטה|בד|המצעים על המיטה עשויים מבד רך
leg|🦵|רגל|לג (לג בעומר)|רוקדים סביב המדורה של לג בעומר, וכואבות הרגליים
box|📦|קופסה|בוקס|נותנים בוקס לקופסה והיא עפה
mad|😡|כועס|מד|מד הכעס עלה לאדום, ואני כועסת
net|🌐|רשת|נט|נט היא רשת, כמו באינטרנט
bit|💾|קצת|ביט|ביט הוא חתיכה קטנה של מידע, קצת
dig|⛏️|לחפור|דיג|חופרים באדמה כדי למצוא תולעים לדיג
shoe|👟|נעל|שו!|אומרים "שו!" ומגרשים חתול עם נעל
mouse|🐭|עכבר|מאוס|נמאס לי מהעכבר שבמטבח, מאוס
tree|🌳|עץ|טרי|על העץ גדלים פירות טריים
ball|⚽|כדור|בול|הכדור פגע בול בשער
bus|🚌|אוטובוס|בוס|הבוס שלי נוסע לעבודה באוטובוס
sad|😢|עצוב|סד|שמו לי סד ברגל, ואני עצובה שאי אפשר לרוץ
bin|🗑️|פח|בין|זורקים את הנייר בין הפחים
tell|🤫|לספר|טל|טל מספרת לי סוד באוזן
door|🚪|דלת|דור|דור עומד ליד הדלת ומחכה
cap|🧢|כובע|כאפה|נותנים כאפה קלה בצחוק על הכובע
pet|🐶|חיית מחמד|פטפט|מפטפטים עם חיית המחמד כל היום
map|🗺️|מפה|מפה|המילה map נשמעת כמעט כמו "מפה"
`.trim().split("\n").map(l=>{ const [w,e,he,kw,img]=l.split("|"); return {w,e,he,kw,img}; });
;
/* ---- js/data/station-levels.js ---- */
/* station-levels.js: רמה משוערת לכל תחנה (שלב 21 בתוכנית עבודה 2). 5 רמות לפי קבוצות תחנות. הרמה היא הערכה שלי לפי התחנה, ולא תג של Oxford על כל מילה:
   רשימות Oxford משמשות רק לבדיקה בכלי של .build (בהן נבדק אילו מילים בכל תחנה מתאימות לרמה), והן לא עולות לאתר.
   LEVEL_BANDS[i] = {id, cefr, he (שם בעברית), what (מה אומר), st (מזהי התחנות), life (האם כוללת "מילים מהחיים")}. */
window.LEVEL_BANDS = [
  {id:"b1",cefr:"A1–A2",he:"יסודות",e:"🌱",what:"מילים של היום-יום ומילים לקריאה ראשונה: בית, משפחה, אוכל, גוף, מספרים וצלילי הקריאה.",st:["c1","c1b","c2","c3","c4","c5","c6","c7","c8","c9"],life:true},
  {id:"b2",cefr:"A2–B1",he:"היום-יום בשטף",e:"🏠",what:"מילים למיילים, מתכונים, ביקורות ופתקים. רובן מילים נפוצות מאוד.",st:["f1"]},
  {id:"b3",cefr:"B2",he:"טקסט שמסביר",e:"🔬",what:"מילים לטקסטים שמסבירים רעיון: סיבה ותוצאה, השוואה, קישור בין משפטים.",st:["f2"]},
  {id:"b4",cefr:"C1",he:"בגרות ואקדמי",e:"📝",what:"מילים לכתבות, מאמרי דעה וטקסטים אקדמיים. רמת בגרות ומעלה.",st:["f3","f4"]},
  {id:"b5",cefr:"מעל C1",he:"פסיכומטרי",e:"🏆",what:"מילים גבוהות שמופיעות בהשלמת משפטים ובהבנת הנקרא. הרמה הערכה, בלי אימות חיצוני.",st:["f5"]}
];
;
/* ---- js/data/life-words-b.js ---- */
/* life-words-b.js: "מילים מהחיים", נושאים 6-11 (שלב 3 בתוכנית עבודה 2): בריאות, רגשות, בגדים, בית, אוכל, מקומות בעיר.
   פורמט שורה: מילה|אימוג'י|פירוש בעברית|משפט קצר שהמילה מופיעה בו. נטען אחרי life-words-a.js. */
(window.LIFE_RAW = window.LIFE_RAW || []).push(
{id:"health", he:"בריאות", e:"🩺", rows:`
fever||חום (מחלה)|I have a fever and I stay in bed.
cough||שיעול|She has a bad cough.
cold|🤧|הצטננות|I have a cold.
headache||כאב ראש|I have a headache.
ache||כאב מתמשך|I have an ache in my back.
medicine|💊|תרופה|I take medicine every morning.
vitamin||ויטמין|Oranges have a lot of vitamin C.
doctor|👩‍⚕️|רופא, רופאה|The doctor looks at my throat.
nurse||אחות|The nurse gives me a bandage.
hospital|🏥|בית חולים|My uncle is in the hospital.
bandage||תחבושת|I put a bandage on my finger.
sick||חולה|I stay home when I am sick.
healthy||בריא|Fruit is healthy.
sleep|😴|לישון|I sleep eight hours a night.
rest||לנוח|After the run I rest.
`},
{id:"feelings", he:"רגשות ותכונות", e:"😊", rows:`
nervous||עצבני, מתוח|I am nervous before the test.
lonely||בודד|He feels lonely in the new school.
proud||גאה|My mom is proud of me.
jealous||קנאי|She is jealous of her sister.
excited||נרגש|I am excited about the trip.
bored||משועמם|I am bored in the car.
shy||ביישן|The new girl is shy.
brave||אמיץ|The brave boy helps the cat.
kind||אדיב, נחמד|My teacher is kind.
funny|😄|מצחיק|The clown is funny.
tired|😪|עייף|I am tired after the game.
worried||מודאג|He is worried about the dog.
surprised|😲|מופתע|I am surprised by the gift.
angry|😠|כועס|He is angry about the noise.
calm||רגוע|The lake is calm.
polite||מנומס|A polite child says please.
`},
{id:"clothes", he:"בגדים", e:"👕", rows:`
pants|👖|מכנסיים|I wear black pants.
jeans||ג'ינס|My jeans are blue.
socks|🧦|גרביים|I wear warm socks.
pajamas||פיג'מה|I put on my pajamas at night.
underwear||תחתונים, לבנים|I put clean underwear in the bag.
shorts||מכנסיים קצרים|I wear shorts in the summer.
sneakers|👟|נעלי ספורט|My sneakers are white.
shirt|👕|חולצה|The shirt is too big.
dress|👗|שמלה|She wears a red dress.
skirt||חצאית|The skirt is short.
jacket||ז'קט|Take a jacket, it is cold.
coat|🧥|מעיל|I wear a coat in winter.
scarf|🧣|צעיף|My scarf is long.
gloves|🧤|כפפות|I wear gloves on cold days.
glasses|👓|משקפיים|My grandfather wears glasses.
belt||חגורה|The belt is brown.
`},
{id:"home", he:"בית וחדרים", e:"🏠", rows:`
bedroom||חדר שינה|My bedroom is small.
bathroom|🚿|חדר רחצה|The bathroom is next to the kitchen.
kitchen||מטבח|My dad cooks in the kitchen.
garage||חניה, מוסך|The car is in the garage.
garden|🌷|גינה|We have flowers in the garden.
refrigerator||מקרר|The milk is in the refrigerator.
towel||מגבת|I dry my hands with a towel.
curtain||וילון|Close the curtain, please.
cupboard||ארון מטבח|The plates are in the cupboard.
carpet||שטיח|The cat sleeps on the carpet.
shelf||מדף|The book is on the shelf.
stairs||מדרגות|I walk up the stairs.
roof|🏠|גג|The cat is on the roof.
window||חלון|Open the window, please.
lamp|💡|מנורה|Turn on the lamp.
ruler|📏|סרגל|I draw a line with a ruler.
eraser||מחק|Use an eraser, please.
backpack|🎒|תיק גב|My backpack is heavy.
`},
{id:"food", he:"אוכל ושתייה", e:"🍎", rows:`
grapes|🍇|ענבים|We eat grapes in summer.
cookie|🍪|עוגייה|I eat a cookie after lunch.
breakfast||ארוחת בוקר|I eat breakfast at seven.
lunch||ארוחת צהריים|We have lunch at school.
dinner||ארוחת ערב|Dinner is ready.
snack||חטיף|I take a snack to school.
plate||צלחת|Put the cake on the plate.
fork|🍴|מזלג|I eat salad with a fork.
spoon|🥄|כף|I eat soup with a spoon.
knife||סכין|Be careful with the knife.
bowl|🥣|קערה|I eat cereal from a bowl.
menu||תפריט|Can I see the menu, please?
waiter||מלצר|The waiter brings the soup.
order||להזמין|I want to order a pizza.
juice|🍹|מיץ|I drink orange juice.
vegetable|🥕|ירק|A carrot is a vegetable.
delicious||טעים מאוד|This cake is delicious.
hungry||רעב|I am hungry.
thirsty||צמא|I am thirsty, I want water.
`},
{id:"places", he:"מקומות בעיר", e:"🏙️", rows:`
restaurant|🍽️|מסעדה|We eat dinner at a restaurant.
cafe|☕|בית קפה|My mom drinks coffee at the cafe.
theater|🎭|תיאטרון|We saw a play at the theater.
cinema|🎬|בית קולנוע|We watch a movie at the cinema.
church|⛪|כנסייה|The church has a tall tower.
mosque|🕌|מסגד|The mosque is in the old city.
synagogue|🕍|בית כנסת|We pray at the synagogue.
library|📚|ספרייה|I borrow books from the library.
museum||מוזיאון|We saw old coins at the museum.
bank|🏦|בנק|My dad goes to the bank.
post office||דואר|I send a letter at the post office.
supermarket|🛒|סופרמרקט|We buy bread at the supermarket.
pharmacy||בית מרקחת|I buy medicine at the pharmacy.
bakery|🥖|מאפייה|The bakery smells good.
park|🌳|פארק|We play in the park.
zoo|🦁|גן חיות|We saw a lion at the zoo.
bridge|🌉|גשר|We cross the bridge.
street||רחוב|I live on a quiet street.
corner||פינה|The shop is on the corner.
`}
);
;
/* ---- js/data/life-words-c.js ---- */
/* life-words-c.js: "מילים מהחיים", נושאים 12-17 (שלב 3 בתוכנית עבודה 2): תחבורה, מקצועות, מזג אוויר, ספורט, טכנולוגיה, שיחה יומיומית.
   ארצות ושפות (חלק 3.9) לא כאן: הרשימה תבוא מנועה. פורמט שורה: מילה|אימוג'י|פירוש בעברית|משפט קצר שהמילה מופיעה בו. */
(window.LIFE_RAW = window.LIFE_RAW || []).push(
{id:"transport", he:"תחבורה", e:"🚌", rows:`
airplane|✈️|מטוס|The airplane flies high.
bicycle|🚲|אופניים|I ride my bicycle to school.
taxi|🚕|מונית|We take a taxi to the airport.
subway|🚇|רכבת תחתית|The subway is fast.
train|🚆|רכבת|The train is late.
bus|🚌|אוטובוס|I take the bus to school.
ship|🚢|ספינה|The ship goes across the sea.
truck|🚚|משאית|The truck brings the bread.
motorcycle|🏍️|אופנוע|He rides a motorcycle.
airport||שדה תעופה|We wait at the airport.
station||תחנה|The train station is big.
ticket|🎫|כרטיס|I buy a ticket for the bus.
driver||נהג|The bus driver is kind.
passenger||נוסע|Every passenger needs a ticket.
road||כביש|The road is long.
traffic|🚦|תנועה, פקק|There is a lot of traffic today.
left||שמאלה|Turn left at the corner.
right||ימינה|Turn right at the bank.
straight||ישר|Go straight for two minutes.
`},
{id:"jobs", he:"מקצועות", e:"👷", rows:`
singer|🎤|זמר, זמרת|The singer has a beautiful voice.
dancer|💃|רקדן, רקדנית|The dancer moves to the music.
actor|🎭|שחקן|The actor is in a new film.
officer|👮|קצין, שוטר|The police officer helps us cross the street.
fireman|👨‍🚒|כבאי|The fireman puts out the fire.
lawyer||עורך דין|The lawyer helps people with the law.
secretary||מזכירה, מזכיר|The secretary answers the phone.
teacher|👩‍🏫|מורה|My teacher reads us a story.
farmer|👩‍🌾|חקלאי|The farmer grows corn.
cook|👨‍🍳|טבח|The cook makes soup.
pilot|👨‍✈️|טייס|The pilot flies the airplane.
engineer||מהנדס|The engineer builds a bridge.
artist|🎨|אמן, אמנית|The artist paints a picture.
builder||בנאי|The builder fixes the roof.
dentist||רופא שיניים|The dentist looks at my teeth.
police||משטרה|Call the police if you need help.
`},
{id:"weather", he:"מזג אוויר וטבע", e:"⛅", rows:`
cloudy|☁️|מעונן|It is cloudy today.
lightning|🌩️|ברק|I saw lightning in the sky.
thunder|⛈️|רעם|Thunder is loud.
storm||סערה|The storm broke a tree.
windy||עם הרבה רוח|It is windy on the hill.
foggy|🌫️|ערפילי|It is foggy this morning.
snow|❄️|שלג|Snow is white and cold.
rainbow|🌈|קשת|I see a rainbow after the rain.
sunny|☀️|שמשי|It is sunny and warm.
temperature||טמפרטורה|The temperature is twenty degrees.
umbrella|☂️|מטרייה|Take an umbrella, it is raining.
forest|🌲|יער|We walk in the forest.
river||נהר|The river is long.
mountain|⛰️|הר|We climb the mountain.
beach|🏖️|חוף|We play on the beach.
island|🏝️|אי|The island is small.
`},
{id:"sports", he:"ספורט ופנאי", e:"⚽", rows:`
soccer|⚽|כדורגל|I play soccer after school.
basketball|🏀|כדורסל|He plays basketball.
tennis|🎾|טניס|My aunt plays tennis.
swimming|🏊|שחייה|Swimming is fun in summer.
running||ריצה|Running is good for the heart.
team||קבוצה|Our team won the game.
player||שחקן, שחקנית|The player kicks the ball.
coach||מאמן|The coach shouts, "Run!"
race|🏁|מרוץ|I won the race.
winner||מנצח|The winner gets a gold medal.
hobby||תחביב|My hobby is drawing.
camping|⛺|קמפינג|We go camping in the summer.
guitar|🎸|גיטרה|He plays the guitar.
piano|🎹|פסנתר|She plays the piano.
`},
{id:"tech", he:"טכנולוגיה", e:"💻", rows:`
laptop|💻|מחשב נייד|My laptop is on the desk.
keyboard|⌨️|מקלדת|I type on the keyboard.
mouse|🖱️|עכבר מחשב|I move the mouse to click.
screen||מסך|The screen is bright.
printer|🖨️|מדפסת|The printer is out of paper.
charger||מטען|Where is my phone charger?
download||להוריד קובץ|I download a game to my phone.
click||ללחוץ בעכבר|Click on the button.
internet||אינטרנט|I use the internet to find a recipe.
email|📧|דואר אלקטרוני|I send an email to my teacher.
website||אתר אינטרנט|This website has stories.
app||אפליקציה|I have a new app on my phone.
wifi|📶|אינטרנט אלחוטי|The wifi is slow.
password||סיסמה|Do not tell your password.
camera|📷|מצלמה|The camera is in my bag.
video|📹|סרטון|We watch a video in class.
`},
{id:"talk", he:"שיחה יומיומית", e:"💬", rows:`
hello|👋|שלום|Hello, my name is Dan.
goodbye||להתראות|Goodbye, see you tomorrow.
bye||ביי|Bye, mom!
hey||היי|Hey, how are you?
please||בבקשה|Can I have water, please?
thanks||תודה|Thanks for your help.
sorry||סליחה, מצטער|Sorry, I am late.
welcome||ברוך הבא|Welcome to my house.
excuse||סלח לי|Excuse me, where is the bank?
whom||את מי|To whom did you give the book?
myself||בעצמי, את עצמי|I made the cake myself.
herself||בעצמה|She hurt herself.
theirs||שלהם|The red car is theirs.
onto||אל תוך, על|The cat jumped onto the table.
towards||לכיוון|He ran towards the door.
between||בין|The bank is between the shop and the cafe.
`}
);
;
/* ---- js/data/life-words-d.js ---- */
﻿/* life-words-d.js: "מילים שאת כבר מכירה" (שלב 5.5 בתוכנית עבודה 2): מילים באנגלית שנשמעות כמעט כמו בעברית ומשמען זהה.
   המטרה היא להוריד חרדה: כבר יודעים הרבה. רק מילים שהמשמעות שלהן זהה, בלי "חברים מטעים". פורמט שורה: מילה|אימוג'י|פירוש|משפט. נטען אחרי life-words-c.js. */
(window.LIFE_RAW = window.LIFE_RAW || []).push(
{id:"known", he:"מילים שאת כבר מכירה", e:"✨", rows:`
pizza|🍕|פיצה|We eat pizza on Friday.
banana|🍌|בננה|I eat a banana for breakfast.
tomato|🍅|עגבנייה|The salad has a tomato.
salad|🥗|סלט|I make a salad for lunch.
chocolate|🍫|שוקולד|I love chocolate.
sandwich|🥪|כריך|I eat a sandwich at school.
hamburger|🍔|המבורגר|He orders a hamburger.
coffee|☕|קפה|My dad drinks coffee.
lemon|🍋|לימון|Add a lemon to the tea.
melon|🍈|מלון|The melon is sweet.
avocado|🥑|אבוקדו|I put avocado on the bread.
spaghetti|🍝|ספגטי|We cook spaghetti.
yogurt||יוגורט|I eat yogurt every morning.
telephone|📞|טלפון|The telephone is ringing.
television|📺|טלוויזיה|We watch television at night.
radio|📻|רדיו|I listen to the radio.
computer|💻|מחשב|I work on the computer.
battery|🔋|סוללה|The battery is empty.
motor||מנוע|The motor is loud.
machine||מכונה|The machine washes clothes.
electric||חשמלי|It is an electric car.
university|🎓|אוניברסיטה|My sister goes to the university.
student|🎒|תלמיד, סטודנט|The student reads a book.
music|🎵|מוזיקה|I love music.
sport|🏅|ספורט|Swimming is a great sport.
problem||בעיה|We have a problem.
project||פרויקט|Our class has a big project.
program||תוכנית|I watch a program about animals.
idea|💡|רעיון|That is a good idea.
system||מערכת|The system is new.
color|🎨|צבע|My favorite color is blue.
photo|📷|תמונה|I take a photo.
film||סרט|We watch a film.
hotel|🏨|מלון (לינה)|We stay at a hotel.
passport||דרכון|Show your passport.
visa||אשרה|I need a visa.
guide||מדריך|The guide shows us the city.
virus||וירוס|A virus makes us sick.
mask||מסכה|He wears a mask.
mechanic||מכונאי|The mechanic fixes my car.
photographer||צלם|The photographer takes pictures.
orchestra||תזמורת|The orchestra plays a song.
concert|🎶|קונצרט|We go to a concert.
festival||פסטיבל|The festival is in July.
parade||מצעד|The parade is in the street.
carnival||קרנבל|Children dance at the carnival.
`}
);
;
/* ---- js/data/life-words-e.js ---- */
/* life-words-e.js: שלב 3.9, "ישראל והעולם": ארצות, שפות וערים. נכתב מידע כללי בלבד (שמות וקשרים ידועים). פורמט שורה: מילה|אימוג'י|פירוש|משפט. נטען אחרי life-words-d.js. */
(window.LIFE_RAW = window.LIFE_RAW || []).push(
{id:"countries", he:"ארצות", e:"🌍", rows:`
Israel|🇮🇱|ישראל|I live in Israel.
England|🇬🇧|אנגליה|London is in England.
France|🇫🇷|צרפת|Paris is in France.
Germany|🇩🇪|גרמניה|Berlin is in Germany.
Russia|🇷🇺|רוסיה|Russia is a very big country.
Egypt|🇪🇬|מצרים|We saw a picture of Egypt.
Jordan|🇯🇴|ירדן|Jordan is next to Israel.
Italy|🇮🇹|איטליה|Pizza comes from Italy.
Spain|🇪🇸|ספרד|They went on holiday to Spain.
Greece|🇬🇷|יוון|Greece has many small islands.
Turkey|🇹🇷|טורקיה|Turkey is a warm country.
America|🇺🇸|אמריקה|Many people in America speak English.
Canada|🇨🇦|קנדה|Canada is cold in winter.
Brazil|🇧🇷|ברזיל|Brazil is famous for football.
China|🇨🇳|סין|China has a long wall.
Japan|🇯🇵|יפן|Japan is an island country.
India|🇮🇳|הודו|India is a very big country.
Australia|🇦🇺|אוסטרליה|Kangaroos live in Australia.
Ethiopia|🇪🇹|אתיופיה|Her family came from Ethiopia.
Morocco|🇲🇦|מרוקו|Morocco is in Africa.
`},
{id:"languages", he:"שפות", e:"🗣️", rows:`
English|🇬🇧|אנגלית|I learn English.
Hebrew|🇮🇱|עברית|We speak Hebrew at home.
Arabic|📜|ערבית|Arabic is written from right to left.
French|🇫🇷|צרפתית|She speaks French.
German|🇩🇪|גרמנית|He is learning German.
Russian|🇷🇺|רוסית|My neighbor speaks Russian.
Spanish|🇪🇸|ספרדית|Many people speak Spanish.
Italian|🇮🇹|איטלקית|Italian is a soft language.
Chinese|🇨🇳|סינית|Chinese has many symbols.
Amharic|🇪🇹|אמהרית|Amharic is the language of Ethiopia.
language|💬|שפה|Which language do you speak?
speak|🗣️|לדבר|Can you speak two languages?
`},
{id:"cities", he:"ערים", e:"🏙️", rows:`
Jerusalem|🕍|ירושלים|Jerusalem is the capital of Israel.
Tel Aviv|🏖️|תל אביב|Tel Aviv is next to the sea.
Haifa|⛰️|חיפה|Haifa is on a mountain.
Eilat|🐠|אילת|It is hot in Eilat.
Beersheba|🌵|באר שבע|Beersheba is in the south.
Nazareth|⛪|נצרת|We visited Nazareth.
Tiberias|🌊|טבריה|Tiberias is near the lake.
London|🇬🇧|לונדון|London is a big city.
Paris|🗼|פריז|The Eiffel Tower is in Paris.
Rome|🏛️|רומא|Rome is a very old city.
New York|🗽|ניו יורק|New York has tall buildings.
capital|🏛️|בירה|Jerusalem is the capital of Israel.
country|🌍|מדינה, ארץ|Which country do you like?
city|🏙️|עיר|I live in a small city.
`}
);
;
/* ---- js/data/homophones.js ---- */
/* homophones.js: מילים שנשמעות אותו דבר (שלב 5.1) ומילים שמתבלבלות במשמעות (שלב 5.3).
   פורמט: קבוצה = בלוק, בלוקים מופרדים בשורה ריקה. שורה 1: מילה=פירוש; מילה=פירוש (שנשמעות אותו דבר או קרוב). שורה 2: "טיפ:" איך זוכרים.
   שורות 3 ואילך: משפט עם ___ במקום המילה, ואחרי = המילה הנכונה. כל מילה בקבוצה מופיעה במשפט אחד לפחות.
   הקורא: js/18x-homophones.js. הפירושים נבדקו בידי; כדאי שתמר או מילון יאשרו לפני שמלמדים (שלב 5.3 דורש אישור מול מילון). */
window.HOMO_RAW = {same: `
to=אל, ל; too=גם, יותר מדי; two=שתיים
טיפ: two יש בה w, כמו twin ו-twice. too = גם, ויש בה שתי o (יותר מדי, כמו שיש יותר o).
I want ___ go home.=to
Can I come ___?=too
I have ___ cats.=two

their=שלהם; there=שם; they're=הם (they are)
טיפ: there היא מקום, ובתוכה here. their שייכת (חבר של אנשים). they're = they are.
___ house is big.=their
Put the book over ___.=there
___ my friends.=they're

no=לא; know=לדעת
טיפ: know מתחילה ב-k שקטה, כמו knee ו-knife.
I ___ the answer.=know
There is ___ milk.=no

see=לראות; sea=ים
טיפ: sea = ים, ויש בה ea כמו ב-beach. see = רואים, ויש בה שתי עיניים: ee.
I can ___ a bird.=see
We swim in the ___.=sea

right=נכון, ימין; write=לכתוב
טיפ: write מתחילה ב-w שקטה, כמו wrist ו-wrong.
Turn ___ at the bank.=right
I ___ a letter.=write

hear=לשמוע; here=כאן
טיפ: hear = שומעים באוזן (ear). here = כאן, ויש בה here ו-there.
I ___ a song.=hear
Come ___, please.=here

one=אחת; won=ניצחה
טיפ: won היא העבר של win.
I have ___ pen.=one
We ___ the game.=won

by=ליד, על ידי; buy=לקנות; bye=ביי
טיפ: buy = קונים, ויש בה u (you buy). bye = ביי, בסוף שיחה.
I ___ bread at the shop.=buy
The book is ___ the door.=by
Say ___ to your friend.=bye

son=בן; sun=שמש
טיפ: son = ילד של אבא ואמא. sun = שמש.
Her ___ is five years old.=son
The ___ is hot.=sun

be=להיות; bee=דבורה
טיפ: bee = דבורה, ויש בה שתי e כמו שני כנפיים.
I want to ___ a teacher.=be
A ___ makes honey.=bee

blue=כחול; blew=נשף
טיפ: blew היא העבר של blow.
The sky is ___.=blue
The wind ___ hard.=blew

flower=פרח; flour=קמח
טיפ: flour היא מה שאופים ממנו, ויש בה our.
The ___ is red.=flower
We need ___ for the cake.=flour

mail=דואר; male=זכר
טיפ: mail = מכתבים. male = זכר.
I check the ___ every day.=mail
A ___ lion has a mane.=male

meat=בשר; meet=להיפגש
טיפ: meet = נפגשים, ויש בה שתי e כמו שני אנשים.
I do not eat ___.=meat
Nice to ___ you.=meet

pair=זוג; pear=אגס
טיפ: pear = אגס, ויש בה ear.
I have a ___ of shoes.=pair
I eat a ___.=pear

plain=פשוט; plane=מטוס
טיפ: plane = מטוס, ויש בה a ו-e כמו ב-airplane.
The dress is ___ white.=plain
The ___ is in the sky.=plane

road=כביש; rode=רכב (עבר)
טיפ: rode היא העבר של ride.
The ___ is long.=road
She ___ her bike.=rode

sale=מכירה; sail=להפליג
טיפ: sail = לשוט, ויש בה ai כמו ב-rain.
The shop has a big ___.=sale
We ___ across the lake.=sail

tail=זנב; tale=סיפור
טיפ: tale = סיפור, ויש בה a ו-e כמו ב-fable.
The dog wags its ___.=tail
I read a fairy ___.=tale

wait=לחכות; weight=משקל
טיפ: weight = משקל, ויש בה eigh.
Please ___ here.=wait
What is your ___?=weight

weak=חלש; week=שבוע
טיפ: week = שבוע, שבע (seven) ימים: ee.
He is ___ after the flu.=weak
There are seven days in a ___.=week

whole=שלם; hole=חור
טיפ: whole = שלם, ויש בה w בהתחלה. hole = חור, בלי w.
I ate the ___ cake.=whole
There is a ___ in my sock.=hole

would=היה רוצה; wood=עץ (חומר)
טיפ: wood = עץ, ויש בה שתי o כמו שני עצים.
I ___ like some tea.=would
The table is made of ___.=wood

die=למות; dye=לצבוע
טיפ: dye = צבע לשיער.
Plants ___ without water.=die
She will ___ her hair red.=dye

dear=יקר; deer=אייל
טיפ: deer = אייל, ויש בה ee כמו ב-jeer ו-steer.
___ Anna, I miss you.=dear
A ___ ran into the forest.=deer

eye=עין; I=אני
טיפ: I = אני, אות אחת.
I have one ___ on the left.=eye
___ am happy.=I

fair=הוגן; fare=מחיר נסיעה
טיפ: fare = מחיר נסיעה.
That is not ___!=fair
The bus ___ is five shekels.=fare

hair=שיער; hare=ארנבון בר
טיפ: hare = ארנבון בר.
Her ___ is long.=hair
The ___ runs fast.=hare

hi=היי; high=גבוה
טיפ: high = גבוה, ויש בה igh כמו ב-night.
Say ___ to your friend.=hi
The tree is ___.=high

knight=אביר; night=לילה
טיפ: knight = אביר, עם k שקטה.
The ___ wore armor.=knight
It is dark at ___.=night

knot=קשר; not=לא
טיפ: knot = קשר, עם k שקטה.
Tie a ___ in the rope.=knot
I do ___ like fish.=not

new=חדש; knew=ידע
טיפ: knew היא העבר של know.
I have a ___ bike.=new
She ___ the answer.=knew

nose=אף; knows=יודע
טיפ: knows היא know עם s.
My ___ is cold.=nose
He ___ the way.=knows

our=שלנו; hour=שעה
טיפ: hour = שעה, עם h שקטה.
___ house is on the hill.=our
The film is one ___ long.=hour

pour=לשפוך; poor=עני
טיפ: poor = עני, עם שתי o.
___ the water into the cup.=pour
The family was ___.=poor

peace=שלום; piece=חתיכה
טיפ: piece = חתיכה, וכמו ב-a piece of pie.
We want ___ in the world.=peace
I ate a ___ of cake.=piece

steal=לגנוב; steel=פלדה
טיפ: steel = פלדה, יש בה ee כמו ב-feel.
Do not ___ anything.=steal
The bridge is made of ___.=steel

through=דרך; threw=זרק
טיפ: threw היא העבר של throw.
We walked ___ the park.=through
He ___ the ball.=threw

waist=מותניים; waste=לבזבז
טיפ: waste = בזבוז, ויש בה aste כמו ב-taste.
The belt is around my ___.=waist
Do not ___ water.=waste

way=דרך; weigh=לשקול
טיפ: weigh = שוקלים, ויש בה eigh.
Which ___ is the park?=way
I ___ the fruit on the scale.=weigh

wear=ללבוש; where=איפה
טיפ: where = איפה, ויש בה here (מקום). wear = ללבוש.
I ___ a coat in winter.=wear
___ is the bank?=where
`, mix: `
affect=להשפיע; effect=תוצאה
טיפ: affect = פועל (a=action). effect = שם עצם (e=end result).
The weather can ___ our mood.=affect
The medicine had a good ___.=effect

accept=לקבל; except=חוץ מ
טיפ: except = חוץ מ, ויש בה x כמו "בלי" (exit).
I ___ your gift.=accept
Everyone came ___ Dan.=except

advice=עצה; advise=לייעץ
טיפ: advice = עצה (שם עצם, עם c). advise = לייעץ (פועל, עם s).
Thank you for the ___.=advice
I ___ you to rest.=advise

quiet=שקט; quite=די
טיפ: quiet = שקט, ויש בה iet. quite = די.
The library is ___.=quiet
It is ___ cold today.=quite

lose=לאבד; loose=רפוי
טיפ: loose = רפוי, ויש בה שתי o, כמו עיגול רפוי. lose = לאבד, עם o אחת.
Do not ___ your keys.=lose
My shirt is ___.=loose

then=אז; than=מאשר
טיפ: than משווים, then בזמן.
First wash, ___ dry.=then
My brother is taller ___ me.=than

were=היו; where=איפה; wear=ללבוש
טיפ: where = איפה (מקום, יש בה here). were = היו (עבר של are). wear = ללבוש.
We ___ at home.=were
___ do you live?=where
I ___ a hat.=wear

though=אף על פי ש; through=דרך; tough=קשוח
טיפ: through = דרך. though = אף על פי ש. tough = קשוח (נשמע כמו tuff).
We walked ___ the forest.=through
He went out ___ it was cold.=though
The meat is ___.=tough

its=שלו (של חפץ או חיה); it's=זה הוא
טיפ: it's = it is. its = שייך ל-it.
___ a sunny day.=it's
The dog wags ___ tail.=its

your=שלך; you're=אתה הוא
טיפ: you're = you are.
___ a good friend.=you're
Is this ___ bag?=your

later=אחר כך; latter=האחרון
טיפ: later בזמן, latter ברשימה.
See you ___!=later
Of the two, I prefer the ___.=latter

desert=מדבר; dessert=קינוח
טיפ: dessert = קינוח, ויש בה ss כי רוצים עוד (two s).
The camel lives in the ___.=desert
We ate ice cream for ___.=dessert

principal=מנהל בית ספר; principle=עיקרון
טיפ: principal = מנהל (pal = חבר). principle = עיקרון.
The ___ spoke to the class.=principal
Honesty is a good ___.=principle

stationary=עומד במקום; stationery=כלי כתיבה
טיפ: stationery = כלי כתיבה, ויש בה er כמו ב-paper.
The car was ___.=stationary
She bought ___ at the shop.=stationery

breath=נשימה (שם עצם); breathe=לנשום
טיפ: breathe = פועל, עם e בסוף.
Take a deep ___.=breath
I ___ slowly.=breathe

clothes=בגדים; close=לסגור
טיפ: clothes = בגדים, ויש בה the.
Put on clean ___.=clothes
Please ___ the door.=close

angel=מלאך; angle=זווית
טיפ: angle = זווית, ויש בה gle.
The ___ has white wings.=angel
Draw an ___ of ninety degrees.=angle
`};
;
/* ---- js/data/vocab-advanced-stations.js ---- */
/* אוצר המילים של חמש התחנות המתקדמות, בגרסה מורחבת ועם רמה עולה (נבנה ב-15.11.2026).
   כל תחנה: כ-80 מילים, בלי מילים שחוזרות בין תחנות.
   הרמות נבדקו מול רשימות Oxford 3000 ו-Oxford 5000 לפי רמות CEFR (oxfordlearnersdictionaries.com, הורדה מ-github.com/ittuann/The-Oxford-5000-Word-Lists):
   f2 טקסט מסביר: כל 80 המילים B2 לפי Oxford.   f3 בגרות: כל 80 המילים C1 לפי Oxford.   f4 אקדמית: כל 80 המילים C1 לפי Oxford.
   f5 פסיכומטרי: 80 מילים שאינן ברשימת Oxford 5000 (מעל C1, כלומר C2; ל-Oxford אין רשימת C2).
   f1 יום-יום: 70 מילים יומיומיות (B1 ומעלה, או מילים יומיומיות מובהקות שחסרות ב-Oxford).
   נטען אחרי advanced-content.js: חלק מהמילים מהרשימות הישנות נשארות (נלקחות משם עם הפירוש והמשפט שלהן), והשאר חדשות.
   פורמט שורה: מילה | פירוש | משפט דוגמה שהמילה מופיעה בו בדיוק. */
(function(){
  const OLD = {};
  Object.values(window.VOCAB || {}).forEach(L => L.forEach(v => { OLD[v[0]] = v; }));
  const take = s => s.split(/[\s,]+/).filter(Boolean).map(w => { if(!OLD[w]) console.warn("vocab-adv: חסרה מילה ישנה", w); return OLD[w]; }).filter(Boolean);
  const parse = t => t.split("\n").map(l => l.trim()).filter(Boolean).map(l => l.split("|").map(x => x.trim()));

  const F1_NEW = parse(`
landlord|בעל הדירה|The landlord promised to fix the heater by Monday.
tenant|דייר, שוכר|The new tenant moves in on the first of the month.
deposit|פיקדון, מקדמה|We paid a deposit to reserve the apartment.
wardrobe|ארון בגדים|The wardrobe in the bedroom is full of old coats.
appliance|מכשיר חשמלי ביתי|The washing machine is the most useful appliance in our home.
neighborhood|שכונה|It is a quiet neighborhood with a lot of parks.
utilities|חשבונות (חשמל, מים, גז)|The rent includes utilities, so we do not pay extra for water.
renovate|לשפץ|They plan to renovate the kitchen next summer.
lease|חוזה שכירות|I signed a two-year lease on the flat.
leak|נזילה, לדלוף|There is a leak under the kitchen sink.
refund|החזר כספי|I asked for a refund because the shirt was too small.
warranty|אחריות על מוצר|The phone comes with a one-year warranty.
discount|הנחה|Students get a ten percent discount.
budget|תקציב|We have a small budget for the trip.
afford|להרשות לעצמך (כלכלית)|I cannot afford a new car right now.
bargain|מציאה|At that price, the jacket is a real bargain.
purchase|רכישה, לקנות|Keep your receipt as proof of purchase.
deliver|להביא עד הבית, לספק|The store will deliver the sofa on Friday.
cashier|קופאי, קופאית|The cashier asked if I wanted a bag.
invoice|חשבונית|Please send me an invoice for the work.
symptom|תסמין|A sore throat is a common symptom of a cold.
prescription|מרשם|The doctor wrote me a prescription for antibiotics.
injury|פציעה|He missed the match because of a knee injury.
dizzy|סחרחורת, מסוחרר|I felt dizzy when I stood up too fast.
allergic|אלרגי|She is allergic to peanuts.
pharmacy|בית מרקחת|I picked up the medicine at the pharmacy.
recover|להתאושש|It took him a week to recover from the flu.
treatment|טיפול|The treatment is working, and the pain is going away.
reservation|הזמנה (במסעדה, במלון)|I made a reservation for four at eight o'clock.
itinerary|מסלול טיול|Our itinerary includes three days in Rome.
baggage|כבודה, מזוודות|My baggage was lost at the airport.
delay|עיכוב, לעכב|There is a two-hour delay because of the storm.
departure|יציאה, המראה|The departure time is written on your ticket.
destination|יעד|Our final destination is a small island.
commute|לנסוע לעבודה, נסיעה יומית|My daily commute takes almost an hour.
accommodation|מקום לינה|The price includes accommodation and breakfast.
souvenir|מזכרת|I bought a small souvenir for my sister.
customs|מכס|We went through customs without any problem.
colleague|עמית לעבודה|My colleague helped me finish the report.
deadline|מועד אחרון להגשה|The deadline for the project is Friday.
salary|משכורת|He asked for a higher salary.
interview|ראיון עבודה|I have a job interview tomorrow morning.
resign|להתפטר|She decided to resign and start her own business.
promotion|קידום בעבודה|After two years, he got a promotion.
attend|להגיע, להשתתף|All employees must attend the meeting.
arrange|לארגן, לתאם|Can you arrange a meeting for next week?
embarrassed|נבוך|I felt embarrassed when I forgot his name.
grateful|אסיר תודה|We are grateful for your help.
disappointed|מאוכזב|She was disappointed with her test result.
jealous|קנאי|He was jealous of his brother's new bike.
relieved|נרגע, שמח שזה נגמר|I was relieved when the exam was over.
curious|סקרן|The children were curious about the strange box.
annoyed|כועס קלות, מוטרד|I get annoyed when people talk during a movie.
thrilled|נרגש מאוד|We were thrilled to hear the good news.
awkward|מביך, לא נוח|There was an awkward silence after his joke.
generous|נדיב|It was generous of you to pay for dinner.
stubborn|עקשן|My grandfather is too stubborn to use a phone.
apologize|להתנצל|I want to apologize for being late.
complain|להתלונן|The customers complained about the slow service.
postpone|לדחות למועד מאוחר|They had to postpone the picnic because of the rain.
recommend|להמליץ|Can you recommend a good restaurant nearby?
deserve|להיות ראוי ל-|You deserve a long vacation.
refuse|לסרב|The shop refused to give me my money back.
leftovers|שאריות אוכל|We had leftovers for lunch.
ripe|בשל|These bananas are not ripe yet.
spicy|חריף|This sauce is too spicy for me.
bland|תפל|The soup tasted bland without salt.
seasoning|תיבול|Add a little seasoning to the chicken.
download|להוריד קובץ|You can download the app for free.
password|סיסמה|Choose a password that is hard to guess.
battery|סוללה|My phone battery died on the way home.
install|להתקין|I need to install the update before I can start.
subscribe|להירשם כמנוי|She subscribed to a weekly newsletter.
notification|התראה|I turned off notifications so I can focus.
`);

  const F2_NEW = parse(`
adapt|להסתגל, להתאים|Animals must adapt to a changing climate.
ancestor|אב קדמון|Our ancestors lived in caves thousands of years ago.
atmosphere|אטמוספרה, אווירה|The atmosphere protects the Earth from harmful rays.
bacteria|חיידקים|Some bacteria help us digest food.
carbon|פחמן|Burning oil releases carbon into the air.
combine|לשלב, לאחד|Mix the flour and water, then combine them with the eggs.
conduct|לערוך (ניסוי, סקר)|Scientists conduct experiments to test their ideas.
contrast|ניגוד|There is a sharp contrast between day and night temperatures.
organism|יצור חי, אורגניזם|Bacteria are tiny organisms that live almost everywhere.
currency|מטבע של מדינה|The euro is the currency of many countries.
decade|עשור|The city has changed a lot in the past decade.
demand|ביקוש, דרישה|Demand for electric cars is growing fast.
distribute|לחלק, להפיץ|Volunteers distribute food to families in need.
economy|כלכלה|Tourism is important for the local economy.
ecosystem|מערכת אקולוגית|A forest is a complex ecosystem.
extinct|נכחד|Dinosaurs became extinct millions of years ago.
fossil|מאובן|Scientists found a fossil of a giant fish.
gradually|בהדרגה|The weather gradually became warmer.
issue|סוגיה, נושא|Climate change is a serious issue.
likely|סביר, צפוי|It is likely to rain this afternoon.
nutrient|חומר מזין|Plants take nutrients from the soil.
occur|להתרחש|Earthquakes occur more often in some regions.
pattern|דפוס, תבנית|Scientists noticed a pattern in the data.
predict|לחזות מראש|No one can predict exactly when the volcano will erupt.
recent|אחרון, עדכני|A recent study found that sleep improves memory.
remove|להסיר|Filters remove dirt from the water.
reliable|אמין|Not every website is a reliable source of information.
resource|משאב|Water is a precious natural resource.
rural|כפרי|Fewer people live in rural areas today.
urban|עירוני|Urban areas are usually warmer than the countryside.
shortage|מחסור|There was a shortage of water during the summer.
supply|אספקה, לספק|The new dam will supply electricity to the whole region.
trend|מגמה|There is a trend toward working from home.
widespread|נפוץ, נרחב|The flu was widespread this winter.
aware|מודע|Many people are not aware of the risks.
typical|טיפוסי|A typical day starts at six in the morning.
harvest|קציר, לקצור|Farmers harvest the wheat in early summer.
tropical|טרופי|Tropical forests are home to millions of species.
`);

  const F3_NEW = parse(`
accommodate|להכיל, להתאים ל-|The new stadium can accommodate fifty thousand fans.
aspect|היבט|We must consider every aspect of the problem.
assess|להעריך, לבחון|Teachers assess students in different ways.
associate|לקשר, לשייך|Many people associate the color red with danger.
authority|סמכות, רשות|Only the local authority can close the road.
capacity|קיבולת, יכולת|The hall has a capacity of two hundred people.
circumstance|נסיבה|Under no circumstances should you open this door.
collapse|להתמוטט|The old bridge collapsed after the storm.
commit|להתחייב, לבצע|She is committed to protecting the environment.
compensate|לפצות|The company will compensate customers for the delay.
constitute|להוות, להרכיב|Young people constitute a large part of the audience.
demonstrate|להוכיח, להדגים|The experiment demonstrates how plants grow toward light.
dilemma|דילמה|He faced a dilemma: tell the truth or protect his friend.
discourage|להרתיע, לייאש|High prices discourage people from buying.
distinguish|להבחין, להבדיל|It is hard to distinguish between the twins.
dominate|לשלוט, להיות דומיננטי|One company dominates the market.
dramatic|דרמטי, חד|There was a dramatic rise in prices.
eligible|זכאי, בעל זכות|Only students over eighteen are eligible to vote.
enforce|לאכוף|The police enforce the law.
ensure|להבטיח, לוודא|Please ensure that all the doors are locked.
exploit|לנצל|Some companies exploit cheap labor.
flourish|לשגשג|Small businesses flourish in this neighborhood.
hinder|להפריע, לעכב|Bad weather hindered the rescue team.
illustrate|להמחיש|This graph illustrates the rise in temperature.
incentive|תמריץ|Lower taxes are an incentive to invest.
inhabitant|תושב|The island has about a thousand inhabitants.
integrate|להשתלב, לשלב|It takes time to integrate into a new society.
interfere|להתערב, להפריע|Please do not interfere in my decision.
mandatory|חובה, מחייב|Wearing a helmet is mandatory.
mutual|הדדי|They ended the contract by mutual agreement.
neglect|להזניח|He neglected his studies and failed the exam.
overcome|להתגבר|She managed to overcome her fear of speaking in public.
perspective|נקודת מבט|Traveling gave me a new perspective on life.
prevail|לגבור, לשרור|Common sense finally prevailed.
profound|עמוק, מרחיק לכת|The book had a profound effect on me.
prospect|סיכוי, אפשרות עתידית|The prospect of living abroad excites me.
reinforce|לחזק|The results reinforced our belief.
reputation|מוניטין|The restaurant has an excellent reputation.
retain|לשמור, לשמר בזיכרון|Good teachers help students retain information.
scope|היקף, טווח|The scope of the project is huge.
stimulate|לעורר, לתת תנופה|Music can stimulate the brain.
strive|לשאוף, להתאמץ|We strive to give our customers the best service.
substantial|ניכר, משמעותי|He made a substantial donation.
suppress|לדכא, לבלום|She tried to suppress her laughter.
tackle|להתמודד עם בעיה|Governments must tackle unemployment.
thrive|לשגשג, לפרוח|Plants thrive in rich soil.
tolerate|לסבול, להכיל|I cannot tolerate noise when I study.
transform|לשנות מהותית|The internet transformed the way we work.
withstand|לעמוד בפני|The building can withstand strong earthquakes.
negotiate|לנהל משא ומתן|The union will negotiate with the company.
embrace|לאמץ בהתלהבות|Young people quickly embraced the new technology.
empower|להעצים|Education empowers young women.
implement|ליישם|The school will implement the plan next year.
initiative|יוזמה|She took the initiative and organized the event.
undergo|לעבור (תהליך, ניתוח)|The bridge will undergo major repairs.
coherent|קוהרנטי, ברור והגיוני|He gave a clear and coherent explanation.
outweigh|לגבור על, לעלות במשקלו|The benefits outweigh the risks.
viable|בר-קיימא, ישים|Solar power is now a viable alternative.
attain|להשיג מטרה|She worked hard to attain her goal.
disclose|לחשוף, לגלות|The company refused to disclose the price.
controversial|שנוי במחלוקת|The new law is highly controversial.
`);

  const F4_NEW = parse(`
abstract|מופשט|Freedom is an abstract concept that is hard to measure.
accumulate|לצבור|Dust accumulates quickly in an empty room.
allocate|להקצות|The government will allocate more money to schools.
anticipate|לצפות מראש|Experts anticipate a rise in prices.
bias|הטיה, דעה קדומה|The article shows a clear bias against young people.
criterion|קריטריון, מבחן|The main criterion for the job is experience.
cumulative|מצטבר|The cumulative effect of small changes can be huge.
deduce|להסיק|From the footprints, the detective deduced that the thief was tall.
derive|לנבוע, לגזור|Many English words derive from Latin.
discourse|שיח|Public discourse has become more polarized.
dispute|מחלוקת, לערער|The two countries are in dispute over the border.
diversity|גיוון, מגוון|Cultural diversity makes a society richer.
domain|תחום|Medicine is not my domain.
empirical|אמפירי, מבוסס ניסיון|The theory still needs empirical evidence.
equivalent|שווה ערך|One mile is roughly equivalent to 1.6 kilometers.
erode|לשחוק, להיסחף|Wind and rain slowly erode the rocks.
infer|להסיק|From her tone, I inferred that she was angry.
inherit|לרשת|She inherited a small house from her aunt.
integrity|יושרה|A judge must act with integrity.
intrinsic|פנימי, מובנה|Honesty has an intrinsic value.
manipulate|לתמרן, לשלוט|Advertisers sometimes manipulate our emotions.
mitigate|למתן|Trees help mitigate the effects of heat.
paradigm|פרדיגמה, מודל חשיבה|The discovery created a new paradigm in physics.
paradox|פרדוקס|It is a paradox that more choice can make us less happy.
peripheral|היקפי, שולי|The idea was peripheral to the main argument.
pose|להציב (שאלה, איום)|The new virus poses a serious threat.
predominantly|בעיקר|The area is predominantly agricultural.
premise|הנחת יסוד|The whole argument rests on a false premise.
proportion|יחס, חלק יחסי|A large proportion of students work part-time.
rational|הגיוני, רציונלי|Try to make a rational decision, not an emotional one.
refute|להפריך|The scientist refuted the claim with new data.
resilient|עמיד, גמיש נפשית|Children are often more resilient than adults think.
scrutiny|בחינה מדוקדקת|The proposal came under close scrutiny.
simultaneously|בו-זמנית|She can talk and write simultaneously.
speculate|לשער|Journalists speculated about the reasons for his visit.
stability|יציבות|The country needs political stability.
stance|עמדה|What is your stance on school uniforms?
tangible|מוחשי|There is no tangible proof of the theory.
threshold|סף|The temperature reached the threshold of forty degrees.
underlying|שבבסיס, סמוי|We need to find the underlying cause of the problem.
validate|לאמת|The results validate our earlier findings.
versatile|רב-תכליתי|Rice is a versatile food.
yield|להניב, תנובה|The experiment yielded surprising results.
coincide|לחול בו-זמנית, להתאים|The two events coincided by chance.
corroborate|לאשש|A second witness corroborated his story.
mediate|לתווך|The United Nations tried to mediate between the two sides.
ratio|יחס מספרי|The ratio of boys to girls in the class is two to one.
reside|להתגורר|Most of the staff reside in nearby villages.
trigger|להפעיל, לגרום|Stress can trigger headaches.
`);

  const F5_NEW = parse(`
alleviate|להקל|New medicine can alleviate the pain.
ambivalent|דו-ערכי, מהסס|She felt ambivalent about moving abroad.
amend|לתקן (חוק, מסמך)|The parliament voted to amend the constitution.
analogous|דומה, מקביל|The heart is analogous to a pump.
arduous|קשה ומתיש|They began the arduous climb to the summit.
astute|חד תפיסה|An astute investor, she saw the crisis coming.
austere|חמור, צנוע|They lived an austere life in a small cabin.
candid|גלוי לב|He gave a candid answer about his mistakes.
circumvent|לעקוף (כלל, מכשול)|Some companies circumvent the rules to save money.
coerce|לכפות|No one should be coerced into signing the contract.
condone|לגלות סובלנות כלפי (מעשה רע)|Teachers do not condone cheating.
cogent|משכנע, חזק|She made a cogent argument for change.
cryptic|סתום, מסתורי|He left a cryptic message on the table.
dwindle|להצטמצם, להידלדל|The village's population dwindled over the years.
eccentric|אקסצנטרי, תמהוני|My eccentric uncle collects broken clocks.
elusive|חמקמק|The truth remains elusive.
ephemeral|חולף, קצר מועד|Fame can be ephemeral.
exacerbate|להחמיר|Stress can exacerbate health problems.
exemplify|לשמש דוגמה|Her long career can exemplify the value of hard work.
fallacy|כשל לוגי, אמונה מוטעית|It is a fallacy that money always brings happiness.
fastidious|קפדן|He is fastidious about keeping his desk clean.
futile|חסר תועלת|All attempts to stop the fire were futile.
gratuitous|מיותר, חסר הצדקה|The film contains gratuitous violence.
hinge|להיות תלוי ב-|Everything hinges on the final vote.
impartial|חסר פניות|A judge must be impartial.
impede|להפריע, לעכב|Fallen trees impeded the rescue.
impending|קרב ובא|They felt the impending danger.
inadvertently|בלי כוונה|I inadvertently deleted the file.
incessant|בלתי פוסק|The incessant noise kept us awake.
indifferent|אדיש|He seemed indifferent to everyone's suffering.
indispensable|הכרחי, שאין בלעדיו|A good dictionary is indispensable for learners.
lucid|צלול, בהיר|Her explanation was lucid and easy to follow.
meticulous|קפדן, דקדקן|The artist was meticulous about every detail.
mundane|שגרתי, משעמם|She wanted an escape from her mundane routine.
nuance|ניואנס, גוון עדין|Translators must capture every nuance of the original.
oblivious|לא מודע|He was oblivious to the danger.
pragmatic|פרגמטי, מעשי|She took a pragmatic approach to the problem.
precarious|רעוע, מסוכן|The climbers were in a precarious position.
prudent|זהיר, נבון|It is prudent to save some money for emergencies.
reconcile|ליישב, לפייס|It is hard to reconcile these two ideas.
redundant|מיותר, מפוטר|Machines made many workers redundant.
repercussion|השלכה (בדרך כלל שלילית)|The decision had serious repercussions.
scrupulous|ישר וקפדן|He was scrupulous in keeping his promises.
tenacious|עקשן, נחוש|A tenacious reporter, she never gave up the story.
trivial|זניח, טריוויאלי|Do not argue over trivial matters.
ubiquitous|נמצא בכל מקום|Smartphones are now ubiquitous.
unanimous|פה אחד|The vote was unanimous.
verbose|מלל, מרבה במילים|His verbose report was twenty pages long.
volatile|תנודתי, נפיץ|The market is volatile at the moment.
wane|לדעוך|Interest in the show began to wane.
zealous|להוט, קנאי|A zealous fan, he attended every match.
`);

  const C1_F3 = parse(`
absurd|מופרך, אבסורדי|It is absurd to expect a result without any effort.
accessible|נגיש|The new library is accessible to people with disabilities.
accomplishment|הישג|Finishing the marathon was a great accomplishment.
accountable|אחראי, נושא באחריות|Leaders must be held accountable for their decisions.
adhere|לדבוק, להישמר|All members must adhere to the rules.
alert|ערני, להתריע|The guard stayed alert all night.
appealing|מושך, אטרקטיבי|The offer sounded very appealing to young people.
aspire|לשאוף|Many students aspire to study at a top university.
authentic|אותנטי, מקורי|We visited a restaurant that serves authentic Italian food.
autonomy|אוטונומיה, עצמאות|Teenagers need a certain degree of autonomy.
breakthrough|פריצת דרך|Scientists announced a breakthrough in cancer research.
burden|נטל, עול|The debt became a heavy burden on the family.
capability|יכולת|The new phone has an impressive camera capability.
cautious|זהיר|Be cautious when you cross a busy road.
clarity|בהירות, צלילות|The lawyer explained the contract with great clarity.
clash|עימות, להתנגש|There was a clash between the two groups of fans.
collaborate|לשתף פעולה|The two schools collaborate on a science project.
compelling|משכנע, מרתק|She made a compelling case for change.
competent|מוכשר, מיומן|We need a competent manager for this project.
compromise|פשרה, להתפשר|After a long talk, they reached a compromise.
consensus|הסכמה כללית, קונצנזוס|The committee reached a consensus on the new plan.
constraint|מגבלה, אילוץ|Lack of time was the main constraint.
credible|אמין, מהימן|The witness gave a credible account of the events.
curiosity|סקרנות|Curiosity is the first step to learning.
dedicated|מסור|She is a dedicated teacher who loves her work.
dignity|כבוד, כבוד עצמי|Every person deserves to be treated with dignity.
eager|להוט, נלהב|The children were eager to open their gifts.
endure|לשאת, להחזיק מעמד|They had to endure a long winter without heating.
equality|שוויון|The law promotes equality between men and women.
fragile|שביר, עדין|Handle the glass with care, it is very fragile.
heritage|מורשת תרבותית|The old city is part of our cultural heritage.
immense|עצום|The project needs an immense amount of work.
injustice|עוול|The protesters spoke out against injustice.
inspiration|השראה|Nature is a source of inspiration for many artists.
legacy|מורשת, מה שנשאר אחרי|The teacher left a legacy of kindness.
loyalty|נאמנות|The dog showed great loyalty to its owner.
meaningful|בעל משמעות|Volunteering gave her life a more meaningful purpose.
`);
  const C1_F4 = parse(`
adaptation|הסתגלות, עיבוד|The adaptation of the species took millions of years.
adverse|שלילי, מזיק|The drug had adverse effects on some patients.
aesthetic|אסתטי|The building has great aesthetic value.
analogy|אנלוגיה, השוואה|The teacher used an analogy to explain the idea.
articulate|לבטא בבהירות|She can articulate her views clearly.
assert|לטעון בתוקף|The author asserts that technology improves education.
boundary|גבול|The river forms a boundary between the two regions.
classification|סיווג|The classification of animals is based on shared features.
cognitive|קוגניטיבי, שכלי|Reading improves cognitive skills in children.
collective|קולקטיבי, משותף|The decision was a collective effort.
comparable|בר-השוואה|The two cities are comparable in size.
complexity|מורכבות|The complexity of the problem surprised everyone.
consistency|עקביות|Consistency is important for good results.
contradiction|סתירה|There is a contradiction between his words and his actions.
correlate|להיות מתואם|Height and weight often correlate.
correlation|מתאם, קשר|The study found a correlation between sleep and grades.
density|צפיפות|The density of the population is highest in the city.
dimension|ממד|The project added a new dimension to the debate.
distinction|הבחנה, הבדל|There is a clear distinction between fact and opinion.
distinctive|ייחודי, מובחן|The bird has a distinctive red mark on its head.
ecological|אקולוגי|The oil spill caused an ecological disaster.
efficiency|יעילות|The new system improved the efficiency of the office.
elevate|להעלות, להגביה|Education can elevate people out of poverty.
embed|לשבץ, לשלב|The expert embedded the sensor in the wall.
enrich|להעשיר|Travel can enrich your understanding of other cultures.
entity|ישות, גוף|The company is a separate legal entity.
equation|משוואה|Solve the equation to find the value of x.
formulate|לנסח|Scientists must formulate a clear question first.
hierarchy|היררכיה|The army has a strict hierarchy of ranks.
ideology|אידיאולוגיה|The movement was based on a strong ideology.
imminent|קרוב ובא, מיידי|Experts warned that a storm was imminent.
indicator|אינדיקטור, מדד|Unemployment is a key indicator of the economy.
induce|לגרום, לעורר|Some medicines induce sleep.
inhibit|לעכב, לדכא|Fear can inhibit learning.
interference|התערבות, הפרעה|The match was stopped because of outside interference.
linear|לינארי, קווי|The story follows a linear timeline.
logic|היגיון, לוגיקה|There is no logic in his argument.
magnitude|עוצמה, גודל|The magnitude of the earthquake was seven.
methodology|מתודולוגיה, שיטת מחקר|The study's methodology was carefully explained.
migration|הגירה, נדידה|The migration of birds begins in the autumn.
minimal|מזערי|The repairs caused only minimal damage.
motive|מניע|The police could not find a motive for the crime.
parameter|פרמטר, גבול|We must define the parameters of the experiment.
partial|חלקי|The results offer only a partial answer.
philosophical|פילוסופי|They had a long philosophical discussion about freedom.
precedent|תקדים|The court's decision set a precedent for future cases.
precision|דיוק|The machine works with great precision.
prevalence|שכיחות, התפשטות|The prevalence of the disease is rising.
reasoning|הנמקה, חשיבה|His reasoning was clear and logical.
relevance|רלוונטיות|The relevance of this law today is unclear.
rhetoric|רטוריקה|The politician used strong rhetoric to win votes.
simulate|לדמות|The program can simulate a flight in space.
stimulus|גירוי|A loud noise is a stimulus that makes us react.
synthesis|סינתזה, שילוב|The paper is a synthesis of earlier research.
systematic|שיטתי|The police carried out a systematic search.
theoretical|תיאורטי|This is a purely theoretical question.
variable|משתנה|Temperature is the main variable in the experiment.
verify|לאמת, לוודא|Please verify the information before you publish it.
validity|תוקף|The validity of the test results was questioned.
`);
  /* כל הערכים שנכתבו עד עכשיו, לפי מילה: מכאן בונים את הרשימות */
  const ALL = Object.assign({}, OLD);
  [F1_NEW, F2_NEW, F3_NEW, F4_NEW, F5_NEW, C1_F3, C1_F4].forEach(arr => arr.forEach(v => { ALL[v[0]] = v; }));
  const pick = str => str.split(/[\s,]+/).filter(Boolean).map(w => { if(!ALL[w]) console.warn("vocab-adv: חסרה מילה", w); return ALL[w]; }).filter(Boolean);

  window.VOCAB = {
    f1: pick("appointment receipt schedule ingredient grocery landlord tenant deposit wardrobe appliance neighborhood utilities renovate lease leak refund warranty discount budget afford bargain purchase deliver cashier invoice symptom prescription dizzy allergic pharmacy recover treatment reservation itinerary baggage delay departure destination commute accommodation souvenir customs deadline resign promotion embarrassed grateful disappointed jealous relieved curious annoyed thrilled awkward generous stubborn apologize postpone deserve refuse leftovers ripe spicy bland seasoning password battery install subscribe notification"),
    f2: pick("decrease species habitat observe moreover challenge establish failure unique equal freedom adapt ancestor bacteria carbon conduct demand distribute fossil gradually issue rural urban shortage widespread tropical acknowledge adequate apparent comprehensive considerable deliberate eliminate fundamental inevitable initial obstacle precise pursue tendency thorough reveal emerge enhance exceed distinct accommodate aspect assess associate capacity circumstance collapse demonstrate discourage distinguish dominate dramatic ensure exploit illustrate incentive inhabitant integrate overcome perspective prospect reinforce reputation retain stimulate transform negotiate embrace implement initiative undergo controversial constant contribute"),
    f3: pick("sustain compensate constitute dilemma eligible enforce flourish interfere mandatory mutual neglect prevail profound scope strive substantial suppress tackle thrive tolerate empower viable attain disclose advocate arbitrary attribute conceal deteriorate diminish elaborate explicit hostile inherent prominent reluctant resemble subtle undermine vulnerable persistent amend harvest").concat(C1_F3),
    f4: pick("accumulate allocate discourse dispute domain empirical integrity manipulate predominantly premise rational scrutiny simultaneously stability threshold underlying yield coincide ratio reside trigger").concat(C1_F4),
    f5: pick("ambiguous contradict feasible fluctuate obscure plausible rigid scarce skeptical superficial alleviate ambivalent analogous arduous astute austere candid circumvent coerce condone cogent cryptic dwindle eccentric elusive ephemeral exacerbate exemplify fallacy fastidious futile gratuitous hinge impartial impede impending inadvertently incessant indifferent indispensable lucid meticulous mundane nuance oblivious pragmatic precarious prudent reconcile redundant repercussion scrupulous tenacious trivial ubiquitous unanimous verbose volatile wane zealous outweigh cumulative deduce erode intrinsic mitigate paradigm paradox peripheral refute resilient tangible validate versatile corroborate mediate abundant hinder withstand coherent")
  };
})();
;
/* ---- js/data/vowel-pairs-station.js ---- */
/* תחנה חדשה: זוגות תנועות (מיד אחרי התנועות הקצרות).
   שלב אחד לכל צמד, רק במילים שאפשר לקרוא עם מה שכבר למדנו: עיצור, צמד, עיצור.
   world 0.5 = בין תחנה 1 לתחנה 2, בלי למספר מחדש את שאר העולמות. */
window.NEW_LEVELS = [
 {id:"pv0",  world:0.5, title:"הרעיון: שתי תנועות ביחד", key:"ai·ee", after:"r1"},
 {id:"pai",  world:0.5, title:"ai (rain)", key:"ai", after:"pv0"},
 {id:"pay",  world:0.5, title:"ay (day)", key:"ay", after:"pai"},
 {id:"pee",  world:0.5, title:"ee (bee)", key:"ee", after:"pay"},
 {id:"pea",  world:0.5, title:"ea (sea)", key:"ea", after:"pee"},
 {id:"poa",  world:0.5, title:"oa (boat)", key:"oa", after:"pea"},
 {id:"pigh", world:0.5, title:"igh ו-ie", key:"igh", after:"poa"},
 {id:"poom", world:0.5, title:"oo ארוכה (moon)", key:"oo", after:"pigh"},
 {id:"poob", world:0.5, title:"oo קצרה (book)", key:"oo", after:"poom"},
 {id:"pr",   world:0.5, title:"חזרה: זוגות תנועות", key:"⭐", after:"poob"}
];

Object.assign(window.MORE_LEVELS, {

 pv0:{ focus:["ai","ay","ee","ea","oa"], anchors:["aim","eel","oak"], ex:"rain", arTitle:"איך זה נשמע",
  ar:"שלושה צלילים ארוכים: <b>אֵיי</b> (ai, ay), <b>אִיי</b> (ee, ea) ו-<b>אוֹוּ</b> (oa). בכל אחד מהם האות הראשונה אומרת את השם שלה.",
  rule:"עד עכשיו קראנו מילים עם <b>תנועה אחת</b>. עכשיו מגיעות מילים עם <b>שתי תנועות צמודות</b>.<br>הכלל: <b>כששתי תנועות הולכות יחד, הראשונה מדברת ואומרת את השם שלה, והשנייה שותקת.</b><br><span class='en'>ai</span>: ה-a אומרת אֵיי (rain). <span class='en'>ee</span>: ה-e אומרת אִיי (see). <span class='en'>oa</span>: ה-o אומרת אוֹוּ (boat).<br>קצר מול ארוך: <span class='en'>pan</span> (מחבת) ← <span class='en'>pain</span> (כאב). <span class='en'>cot</span> (מיטת שדה) ← <span class='en'>coat</span> (מעיל).",
  words:[["aim","לכוון"],["eel","צלופח"],["oak","אלון"],["rain","גשם"],["feet","כפות רגליים"],["boat","סירה"],["day","יום"],["eat","לאכול"],["tail","זנב"],["seed","זרע"],["road","כביש"],["soap","סבון"]],
  listen:[["pain",["pan","pain","pen"]],["weed",["wed","weed","wad"]],["coat",["cot","coat","cut"]],["meat",["met","meat","mat"]]],
  ladder:["met","meet","meat","mat","mail","man"],
  reads:[["a goat in a jeep","עז בג׳יפ"],["a neat bed","מיטה מסודרת"],["Wait for Dean.","חכי לדין."],["Jean can feed the goat.","ג׳ין יכולה להאכיל את העז."],["I need a coat and a hat.","אני צריכה מעיל וכובע."]],
  para:[["Jean has a goat.","לג׳ין יש עז."],["Jean can feed the goat a leaf.","ג׳ין יכולה להאכיל את העז בעלה."],["The goat is in a jeep!","העז בתוך ג׳יפ!"],["Jean can not keep the goat in the jeep.","ג׳ין לא יכולה להשאיר את העז בג׳יפ."],["The goat sat on a seat.","העז ישבה על מושב."],["Jean sees the goat leap.","ג׳ין רואה את העז קופצת."]]
 },

 pai:{ focus:["ai"], anchors:["aim","PlayStation","rain"], ex:"rain", arTitle:"איך זה נשמע",
  ar:"<b>אֵיי</b>, כמו השם של האות A באנגלית. ה-a אומרת את השם שלה, וה-i שותקת.",
  rule:"<b class='en'>ai</b> היא שתי תנועות שהולכות יחד. הראשונה, <b class='en'>a</b>, מדברת ואומרת את השם שלה: <b>אֵיי</b>. ה-<b class='en'>i</b> שותקת.<br>ככה <span class='en'>pan</span> (מחבת) הופכת ל-<span class='en'>pain</span> (כאב): ה-a עברה מאַ קצרה לאֵיי ארוכה.<br>בדרך כלל <b class='en'>ai</b> יושבת <b>באמצע</b> המילה: rain, tail, wait.",
  words:[["aim","לכוון"],["aid","עזרה"],["rain","גשם"],["tail","זנב"],["mail","דואר"],["pain","כאב"],["wait","לחכות"],["nail","מסמר, ציפורן"],["sail","להפליג"],["main","ראשי"],["bait","פתיון"],["jail","כלא"]],
  listen:[["paid",["pad","paid","pod"]],["pail",["pal","pail","pan"]],["laid",["lad","laid","lid"]],["gain",["gap","gain","gin"]]],
  ladder:["pad","paid","maid","raid","rail","fail"],
  reads:[["a red pail","דלי אדום"],["Pam paid Dad.","פאם שילמה לאבא."],["The maid laid a rug.","העוזרת פרשה שטיח."],["The kid can not fail.","הילד לא יכול להיכשל."],["The rail is red.","המעקה אדום."]],
  para:[["Gail is a maid.","גייל היא עוזרת בית."],["Gail has a red pail.","לגייל יש דלי אדום."],["Gail laid the pail on the rail.","גייל הניחה את הדלי על המעקה."],["A kid hit the rail.","ילד פגע במעקה."],["The pail hit Gail on the leg.","הדלי פגע בגייל ברגל."],["Gail did not fail. She got the pail!","גייל לא נכשלה. היא תפסה את הדלי!"]]
 },

 pay:{ focus:["ay"], anchors:["okay","PlayStation","Friday"], ex:"day", arTitle:"איך זה נשמע",
  ar:"<b>אֵיי</b>, בדיוק כמו ai. אותו צליל, ורק המקום משתנה.",
  rule:"<b class='en'>ay</b> נשמעת בדיוק כמו <b class='en'>ai</b>: <b>אֵיי</b>. ה-a אומרת את השם שלה, וה-y שותקת.<br>ההבדל הוא במקום: <b class='en'>ay</b> יושבת בדרך כלל <b>בסוף</b> מילה (day, say, way), ו-<b class='en'>ai</b> יושבת <b>באמצע</b> (rain, tail).<br>קצר מול ארוך: <span class='en'>pat</span> (ללטף) ← <span class='en'>pay</span> (לשלם).",
  words:[["day","יום"],["days","ימים"],["say","להגיד"],["way","דרך"],["pay","לשלם"],["hay","חציר"],["bay","מפרץ"],["ray","קרן אור"],["lay","להניח"],["jay","ג׳אי (ציפור)"],["yay","יש! (קריאת שמחה)"],["may","אולי, מותר"]],
  listen:[["hay",["ham","hay","hat"]],["way",["wag","way","wax"]],["lay",["lag","lay","lap"]],["jay",["jam","jay","jab"]]],
  ladder:["pat","pay","day","dad","bad","bay"],
  reads:[["a day in May","יום במאי"],["Kay may say yes.","קיי אולי תגיד כן."],["Ray can pay the maid.","ריי יכול לשלם לעוזרת."],["Pay for the hay.","שלמי על החציר."],["Lay the rug on the bed.","הניחי את השטיח על המיטה."]],
  para:[["Ray has a pet jay.","לריי יש ג׳אי מחמד."],["The jay sat on a bed of hay.","הג׳אי ישב על מיטה של חציר."],["The jay can say: Ray, Ray!","הג׳אי יודע להגיד: ריי, ריי!"],["Ray is not sad.","ריי לא עצוב."],["It is a big day.","זה יום גדול."],["Ray and the jay nap on the hay.","ריי והג׳אי נמנמים על החציר."]]
 },

 pee:{ focus:["ee"], anchors:["eel","sweet","tree"], ex:"bee", arTitle:"קצר מול ארוך, כמו בערבית",
  ar:"i <b>ארוכה</b>: \"אִיי\". כמו ياء ארוכה בערבית: <span class='ar'>فِيل</span>. בעברית אין הבדל בין קצר לארוך, ובאנגלית זה משנה מילה: <span class='en'>fit</span> (מתאים) / <span class='en'>feet</span> (כפות רגליים).",
  rule:"<b class='en'>ee</b> נשמעת <b>אִיי ארוכה</b>. הראשונה, <b class='en'>e</b>, אומרת את השם שלה, והשנייה שותקת: see, bee, feet.<br>קצר מול ארוך: <span class='en'>met</span> (פגשה) ← <span class='en'>meet</span> (להיפגש). <span class='en'>fed</span> ← <span class='en'>feed</span>.",
  words:[["eel","צלופח"],["eek","אוי!"],["see","לראות"],["bee","דבורה"],["feet","כפות רגליים"],["meet","להיפגש"],["seed","זרע"],["need","צריך"],["keep","לשמור"],["week","שבוע"],["deep","עמוק"],["peel","לקלף"]],
  listen:[["feed",["fed","feed","fad"]],["seen",["sun","seen","sin"]],["weed",["wed","weed","wad"]],["beet",["bet","beet","bat"]]],
  ladder:["fed","feed","weed","wed","bed","beet"],
  reads:[["a jeep in the sun","ג׳יפ בשמש"],["I feel hot.","חם לי."],["Kim can peek in the bag.","קים יכולה להציץ בתיק."],["Lee can feed the deer.","לי יכולה להאכיל את האייל."],["Dean can weed the bed.","דין יכול לעשב את המיטה."]],
  para:[["Dean has a jeep.","לדין יש ג׳יפ."],["Dean and Lee go in the jeep.","דין ולי נוסעים בג׳יפ."],["A deer is in the way.","אייל נמצא בדרך."],["Beep, beep! The deer sees the jeep.","ביפ, ביפ! האייל רואה את הג׳יפ."],["The deer can run.","האייל יכול לרוץ."],["Dean and Lee can go on.","דין ולי יכולים להמשיך."]]
 },

 pea:{ focus:["ea"], anchors:["eat","team","sea"], ex:"sea", arTitle:"אותו צליל כמו ee",
  ar:"<b>אִיי ארוכה</b>, בדיוק כמו ee. ياء ארוכה, כמו ב-<span class='ar'>فِيل</span>.",
  rule:"<b class='en'>ea</b> נשמעת בדרך כלל <b>אִיי ארוכה</b>, כמו <b class='en'>ee</b>: eat, sea, tea. ה-e אומרת את השם שלה, וה-a שותקת.<br>למה יש שתי כתיבות לאותו צליל? ככה זה באנגלית. פשוט זוכרים איך כל מילה כתובה: <span class='en'>meet</span> (להיפגש) מול <span class='en'>meat</span> (בשר).<br>יש גם מילים מעטות שבהן <b class='en'>ea</b> נשמעת קצרה, כמו <span class='en'>bread</span>. נפגוש אותן בהמשך.",
  words:[["eat","לאכול"],["sea","ים"],["tea","תה"],["pea","אפונה"],["leaf","עלה"],["meat","בשר"],["neat","מסודר"],["seat","מושב"],["bead","חרוז"],["mean","להתכוון"],["beam","קרן אור"],["team","קבוצה"]],
  listen:[["bean",["ban","bean","bin"]],["heat",["hit","heat","hat"]],["beat",["bet","beat","bat"]],["leap",["lap","leap","lip"]]],
  ladder:["hat","heat","beat","bat","ban","bean"],
  reads:[["a hot meal","ארוחה חמה"],["a big bean","שעועית גדולה"],["The seal can leap.","כלב הים יודע לקפוץ."],["Meg can heal the dog.","מג יכולה לרפא את הכלב."],["The pup is weak.","הגור חלש."]],
  para:[["Jean has a meal in the sun.","לג׳ין יש ארוחה בשמש."],["A seal sees the meal.","כלב ים רואה את הארוחה."],["The seal has a deal for Jean.","לכלב הים יש עסקה עם ג׳ין."],["Jean can not beat the seal.","ג׳ין לא יכולה לנצח את כלב הים."],["Jean has a bean. The seal has the meal.","לג׳ין יש שעועית. לכלב הים יש את הארוחה."],["What a deal!","איזו עסקה!"]]
 },

 poa:{ focus:["oa"], anchors:["oat","boat","soap"], ex:"boat", arTitle:"איך זה נשמע",
  ar:"<b>אוֹוּ</b>, כמו השם של האות O. השפתיים מתעגלות בסוף, כמו ב-<span class='ar'>و</span>.",
  rule:"<b class='en'>oa</b> נשמעת <b>אוֹוּ</b>. הראשונה, <b class='en'>o</b>, אומרת את השם שלה, וה-<b class='en'>a</b> שותקת: boat, coat, soap.<br>קצר מול ארוך: <span class='en'>cot</span> (מיטת שדה) ← <span class='en'>coat</span> (מעיל). <span class='en'>got</span> (קיבלה) ← <span class='en'>goat</span> (עז).",
  words:[["oak","אלון"],["oat","שיבולת שועל"],["boat","סירה"],["coat","מעיל"],["road","כביש"],["goat","עז"],["soap","סבון"],["load","משא"],["foam","קצף"],["toad","קרפדה"],["loaf","כיכר לחם"],["coal","פחם"]],
  listen:[["goal",["gal","goal","got"]],["moat",["mat","moat","met"]],["roam",["ram","roam","rim"]],["moan",["man","moan","men"]]],
  ladder:["mat","moat","moan","man","ran","roam"],
  reads:[["a foal in the sun","סייח בשמש"],["Joan had a goal.","לג׳ואן הייתה מטרה."],["Moe can soak the rag.","מו יכול להשרות את הסמרטוט."],["The dog can roam.","הכלב יכול לשוטט."],["The moat is deep.","החפיר עמוק."]],
  para:[["Joan has a pet foal.","לג׳ואן יש סייח מחמד."],["The foal can roam in the sun.","הסייח יכול לשוטט בשמש."],["Joan can feed the foal a leaf.","ג׳ואן יכולה להאכיל את הסייח בעלה."],["The foal is not weak.","הסייח לא חלש."],["It can leap and run.","הוא יודע לקפוץ ולרוץ."],["Joan has a goal. She can not wait.","יש לג׳ואן מטרה. היא לא יכולה לחכות."]]
 },

 pigh:{ focus:["igh","ie"], anchors:["ice","night","pie"], ex:"night", arTitle:"איך זה נשמע",
  ar:"<b>אַיי</b>, כמו השם של האות I. ה-i אומרת את השם שלה.",
  rule:"<b class='en'>igh</b> היא שלוש אותיות שנשמעות כצליל אחד: <b>אַיי</b>, כמו השם של האות I. ה-<b class='en'>gh</b> שותקות: night, high, light.<br><b class='en'>ie</b> בסוף מילה קצרה נשמעת גם היא אַיי: pie, tie.<br>קצר מול ארוך: <span class='en'>lit</span> (הודלק) ← <span class='en'>light</span> (אור). <span class='en'>sit</span> ← <span class='en'>sight</span>.",
  words:[["high","גבוה"],["sigh","אנחה"],["light","אור"],["night","לילה"],["right","ימין, נכון"],["sight","ראייה"],["fight","קרב"],["tight","צמוד"],["might","אולי, כוח"],["pie","פשטידה"],["tie","לקשור, עניבה"],["lie","לשקר, לשכב"]],
  listen:[["light",["lit","light","lot"]],["night",["not","night","net"]],["tie",["tea","tie","tan"]],["pie",["pea","pie","pay"]]],
  ladder:["sit","sight","light","lit","let","lot"],
  reads:[["a big pie","פשטידה גדולה"],["I sigh at night.","אני נאנחת בלילה."],["Tim can tie the bag.","טים יכול לקשור את התיק."],["Is it right?","זה נכון?"],["The light is on at night.","האור דולק בלילה."]],
  para:[["Tim has a pie.","לטים יש פשטידה."],["It is night.","עכשיו לילה."],["The light is on.","האור דולק."],["Tim might eat the pie.","אולי טים יאכל את הפשטידה."],["A rat sees the pie.","חולדה רואה את הפשטידה."],["The rat and Tim fight for the pie!","החולדה וטים נלחמים על הפשטידה!"]]
 },

 poom:{ focus:["oo"], snd:{oo:"אוּ ארוכה"}, anchors:["oops","moon","zoo"], ex:"moon", arTitle:"אוּ ארוכה, כמו בערבית",
  ar:"אוּ <b>ארוכה</b>, כמו واو ארוכה: <span class='ar'>نُور</span>. הפה עגול וקטן, והצליל נמשך.",
  rule:"<b class='en'>oo</b> נשמעת פעמים רבות <b>אוּ ארוכה</b>: moon, zoo, food. הפה נעשה עגול וקטן, והצליל נמשך.<br>זה לא כמו ee: כאן אין \"השם של האות\". <b class='en'>oo</b> הוא צליל משלו.<br>ל-<b class='en'>oo</b> יש גם צליל קצר, ואותו נלמד בשלב הבא.",
  words:[["ooh","או!"],["oops","אופס"],["moon","ירח"],["food","אוכל"],["zoo","גן חיות"],["soon","בקרוב"],["room","חדר"],["boot","מגף"],["pool","בריכה"],["cool","מגניב, קריר"],["noon","צהריים"],["tool","כלי עבודה"]],
  listen:[["hoop",["hop","hoop","hip"]],["loop",["lop","loop","lap"]],["mood",["mud","mood","mad"]],["root",["rot","root","rat"]]],
  ladder:["hop","hoop","loop","loot","root","roof"],
  reads:[["a hot roof","גג חם"],["A root is in the mud.","שורש בבוץ."],["Ben is in a bad mood.","בן במצב רוח רע."],["Tom is not a fool.","טום לא טיפש."],["Boo! Jan can hoot.","בו! ג׳ן יודעת לצעוק הוו."]],
  para:[["Jan has a hoop.","לג׳ן יש חישוק."],["The hoop can zoom on the road.","החישוק יכול לדהור על הכביש."],["Zoom, zoom, zoom!","זום, זום, זום!"],["The hoop hit a root.","החישוק פגע בשורש."],["Jan is not sad. It is fun!","ג׳ן לא עצובה. זה כיף!"],["Jan can do it too.","ג׳ן יכולה לעשות את זה גם."]]
 },

 poob:{ focus:["oo"], snd:{oo:"אֻ קצרה"}, anchors:["book","good","cook"], ex:"book", arTitle:"אֻ קצרה, כמו בערבית",
  ar:"אֻ <b>קצרה</b>, כמו ضمة קצרה: <span class='ar'>كُتُب</span>. הפה עגול, אבל הצליל קצר ורפוי.",
  rule:"לפעמים <b class='en'>oo</b> נשמעת <b>אֻ קצרה</b>: book, look, good. הפה עגול, אבל הצליל קצר ורפוי, בלי למשוך.<br>איך יודעים איזה צליל? אין חוק מדויק. לפני <b class='en'>k</b> היא בדרך כלל קצרה (book, look, cook). לפני <b class='en'>d</b> קורים שניהם: <span class='en'>good</span> ו-<span class='en'>wood</span> קצרות, <span class='en'>food</span> ו-<span class='en'>mood</span> ארוכות.<br>כשלא בטוחים, מנסים את שני הצלילים ובוחרים את המילה שמכירים.",
  words:[["book","ספר"],["look","להסתכל"],["cook","לבשל, טבח"],["foot","כף רגל"],["wood","עץ (חומר)"],["good","טוב"],["hook","קרס"],["hood","ברדס"],["took","לקח"],["nook","פינה"],["wool","צמר"],["soot","פיח"]],
  listen:[["good",["god","good","gad"]],["foot",["fit","foot","fat"]],["wood",["wed","wood","wad"]],["hood",["had","hood","hid"]]],
  ladder:["hood","hook","hoot","boot","book","took"],
  reads:[["a good book","ספר טוב"],["Look at the moon.","תסתכלי על הירח."],["Mom can cook food.","אמא יכולה לבשל אוכל."],["Dad took the wool.","אבא לקח את הצמר."],["The foot is in the boot.","כף הרגל במגף."]],
  para:[["Tom took a good book.","טום לקח ספר טוב."],["He sat in the room.","הוא ישב בחדר."],["Mom is a good cook.","אמא היא טבחית טובה."],["Mom took a look at Tom.","אמא הציצה בטום."],["Tom is a good kid.","טום הוא ילד טוב."],["Tom and Mom look at the moon.","טום ואמא מסתכלים על הירח."]]
 },

 pr:{ focus:["ai","ay","ee","ea","oa","igh","ie","oo"], anchors:["aim","eel","oak","pie","oops"], ex:"pie", arTitle:"הכול ביחד",
  ar:"אֵיי (ai, ay) · אִיי (ee, ea) · אוֹוּ (oa) · אַיי (igh, ie) · אוּ או אֻ (oo).",
  rule:"חזרה על כל הזוגות: <span class='en'>ai, ay, ee, ea, oa, igh, ie, oo</span>.<br>הכלל שמחבר את כולם: <b>כששתי תנועות הולכות יחד, הראשונה מדברת</b>. רק ב-<span class='en'>oo</span> ובשלוש האותיות <span class='en'>igh</span> זה קצת אחרת.<br>הטריק: קודם מחפשים את הצמד, ורק אז קוראים את כל המילה.",
  words:[["aim","לכוון"],["eat","לאכול"],["oak","אלון"],["rain","גשם"],["day","יום"],["feet","כפות רגליים"],["tea","תה"],["boat","סירה"],["night","לילה"],["pie","פשטידה"],["moon","ירח"],["book","ספר"]],
  listen:[["pie",["pay","pie","pea"]],["boat",["beat","boat","bait"]],["moon",["mean","moon","main"]],["night",["neat","night","nut"]]],
  ladder:["pay","pie","pea","tea","tie","tin"],
  reads:[["a jeep in the rain","ג׳יפ בגשם"],["Joan can eat a pie at night.","ג׳ואן יכולה לאכול פשטידה בלילה."],["Look at the moon and the sea.","תסתכלי על הירח ועל הים."],["Dean has a boat and a coat.","לדין יש סירה ומעיל."],["Kay may keep a good book.","קיי אולי תשמור ספר טוב."]],
  para:[["Joan and Dean go to the sea.","ג׳ואן ודין הולכים לים."],["It is a cool day.","זה יום קריר."],["They sit in a boat.","הם יושבים בסירה."],["Joan sees a seal.","ג׳ואן רואה כלב ים."],["Dean can eat a pie.","דין יכול לאכול פשטידה."],["What a good day!","איזה יום טוב!"]]
 }
});

/* תרגום למילים שמופיעות במשפטים, בהאזנה ובסולמות (ולא ברשימות המילים של השלבים) */
Object.assign(window.MORE_SENT_HE, {
 maid:"עוזרת בית",raid:"פשיטה",paid:"שילם",laid:"הניח",pail:"דלי",rail:"מעקה",gain:"להרוויח",fail:"להיכשל",
 jeep:"ג׳יפ",deer:"אייל",weed:"עשב שוטה, לעשב",feel:"להרגיש",beep:"צפירה",peek:"להציץ",feed:"להאכיל",seen:"נראה",beet:"סלק",
 seal:"כלב ים",meal:"ארוחה",bean:"שעועית",heat:"חום",beat:"לנצח",leap:"לקפוץ",beak:"מקור",weak:"חלש",deal:"עסקה",heal:"לרפא",
 foal:"סייח",moat:"חפיר",goal:"מטרה, שער",roam:"לשוטט",soak:"להשרות",loan:"הלוואה",moan:"לגנוח",
 hoop:"חישוק",loop:"לולאה",loot:"שלל",root:"שורש",roof:"גג",zoom:"לדהור",mood:"מצב רוח",fool:"טיפש",hoot:"הוו (קול ינשוף)",boo:"בו!",
 toot:"צפצוף",kay:"קיי",ray:"קרן אור, ריי",dean:"דין",jean:"ג׳ין",joan:"ג׳ואן",gail:"גייל",moe:"מו",lee:"לי",
 hay:"חציר",jay:"ג׳אי",yes:"כן",too:"גם",
 got:"קיבל",lit:"הודלק",hid:"התחבא",ban:"איסור",
 mat:"שטיחון",met:"נפגש",meet:"להיפגש",
 rug:"שטיח",bed:"מיטה",mud:"בוץ",sun:"שמש",sat:"ישב",rat:"חולדה",kid:"ילד",pup:"גור",
 gap:"רווח",gal:"בחורה",rim:"שפה",ram:"איל",lop:"לגזום",mad:"כועס",rot:"ריקבון",wad:"גוש",wed:"נשא",fad:"אופנה חולפת",
 lag:"פיגור",lap:"ברכיים",wag:"ללטף בזנב",wax:"שעווה",ham:"בשר חזיר",hat:"כובע",jam:"ריבה",jab:"דקירה",
 god:"אל",gad:"לשוטט",had:"היה ל",hid:"התחבא",
 nut:"אגוז",neat:"מסודר",net:"רשת",not:"לא",
 pad:"פנקס",pal:"חבר",pan:"מחבת",pen:"עט",pea:"אפונה",pay:"לשלם",
 mean:"להתכוון",main:"ראשי",tan:"חום בהיר",
 tin:"פח",tie:"לקשור",tea:"תה",lot:"הרבה",let:"לאפשר",sit:"לשבת",
 cot:"מיטת שדה",cop:"שוטר",cap:"כובע מצחייה",got:"קיבל",cut:"לחתוך",
 fit:"להתאים",fat:"שמן",hit:"להכות",lid:"מכסה",lad:"נער",gin:"ג׳ין (משקה)",
 sin:"חטא",wed:"נשא לאישה",bat:"עטלף",bet:"הימור",
 roam:"לשוטט",gap:"רווח",
 hop:"לקפוץ",lip:"שפה",
 sad:"עצוב",dad:"אבא",bay:"מפרץ",bad:"רע",pat:"ללטף",rain:"גשם",
 ran:"רץ",man:"איש",mail:"דואר",tail:"זנב",
 cool:"מגניב, קריר",hood:"ברדס",
 look:"להסתכל",took:"לקח",foot:"כף רגל",boot:"מגף"
});

/* זוגות שנראים דומים אבל נשמעים אחרת: קצר מול ארוך */
window.MORE_EXTRA_PAIRS = [
 {a:"pan",ah:"מחבת",b:"pain",bh:"כאב",note:"ב-pan יש a קצרה, כמו ב-app. ב-pain הצמד ai אומר אֵיי ארוכה: ה-a אומרת את השם שלה."},
 {a:"pen",ah:"עט",b:"pain",bh:"כאב",note:"ב-pen יש e כמו ב-elephant. ב-pain הצמד ai נשמע אֵיי."},
 {a:"met",ah:"פגשה",b:"meet",bh:"להיפגש",note:"ב-met ה-e קצרה. ב-meet הצמד ee נשמע אִיי ארוכה."},
 {a:"meet",ah:"להיפגש",b:"meat",bh:"בשר",noHear:true,note:"meet ו-meat נשמעות בדיוק אותו דבר: אִיי ארוכה. הבדל רק בכתיב."},
 {a:"fed",ah:"האכיל",b:"feed",bh:"להאכיל",note:"ב-fed ה-e קצרה. ב-feed הצמד ee נשמע אִיי ארוכה."},
 {a:"bed",ah:"מיטה",b:"bead",bh:"חרוז",note:"ב-bed ה-e קצרה. ב-bead הצמד ea נשמע אִיי ארוכה."},
 {a:"cot",ah:"מיטת שדה",b:"coat",bh:"מעיל",note:"ב-cot ה-o קצרה ועמוקה. ב-coat הצמד oa נשמע אוֹוּ."},
 {a:"got",ah:"קיבל",b:"goat",bh:"עז",note:"ב-got ה-o קצרה. ב-goat הצמד oa נשמע אוֹוּ."},
 {a:"lit",ah:"הודלק",b:"light",bh:"אור",note:"ב-lit ה-i קצרה. ב-light האותיות igh נשמעות אַיי, וה-gh שותקות."},
 {a:"pay",ah:"לשלם",b:"pea",bh:"אפונה",note:"pay נשמעת אֵיי, ו-pea נשמעת אִיי."},
 {a:"pie",ah:"פשטידה",b:"pay",bh:"לשלם",note:"pie נשמעת אַיי, ו-pay נשמעת אֵיי."},
 {a:"pie",ah:"פשטידה",b:"pea",bh:"אפונה",note:"pie נשמעת אַיי, ו-pea נשמעת אִיי."},
 {a:"hop",ah:"לקפוץ",b:"hoop",bh:"חישוק",note:"ב-hop ה-o קצרה ועמוקה. ב-hoop הצמד oo נשמע אוּ ארוכה."},
 {a:"hoot",ah:"הוו",b:"hook",bh:"קרס",note:"ב-hoot הצמד oo ארוך (אוּ), וב-hook הוא קצר (אֻ)."},
 {a:"boot",ah:"מגף",b:"book",bh:"ספר",note:"ב-boot הצמד oo ארוך (אוּ), וב-book הוא קצר (אֻ)."}
];

/* שאלות לטולי על הצמדים */
window.TULI_QS = (window.TULI_QS||[]).concat([
{tf:1,w:1,q:"כששתי תנועות הולכות יחד, בדרך כלל הראשונה מדברת והשנייה שותקת.",a:0,say:"rain, feet, boat",x:"נכון. ב-rain ה-a אומרת אֵיי וה-i שותקת. ב-feet ה-e אומרת אִיי וה-e השנייה שותקת. ב-boat ה-o אומרת אוֹוּ."},
{tf:1,w:1,q:"במילה rain שומעים גם את האות i.",a:1,say:"rain",x:"לא נכון. ב-ai האות i שותקת. רק ה-a מדברת, ואומרת אֵיי."},
{tf:1,w:1,q:"ai ו-ay נשמעות אותו דבר.",a:0,say:"rain, day",x:"נכון. שתיהן אֵיי. ההבדל הוא במקום: ay בסוף מילה (day), ai באמצע (rain)."},
{tf:1,w:1,q:"ee ו-ea נשמעות לרוב אותו דבר: אִיי ארוכה.",a:0,say:"see, sea",x:"נכון. see ו-sea נשמעות בדיוק אותו דבר. הבדל רק בכתיב, וזוכרים כל מילה לפי איך שהיא כתובה."},
{tf:1,w:1,q:"בשלוש האותיות igh שומעים את g ואת h.",a:1,say:"night",x:"לא נכון. ב-igh האותיות gh שותקות. ה-i אומרת את השם שלה: אַיי."},
{tf:1,w:1,q:"ל-oo יש תמיד צליל אחד.",a:1,say:"moon, book",x:"לא נכון. ב-moon היא אוּ ארוכה, וב-book היא אֻ קצרה."},
{w:1,q:"איזו מילה יש בה צליל אֵיי ארוך?",o:["rain","ran","run","rin"],a:0,say:"rain",x:"rain: הצמד ai אומר אֵיי. ב-ran וב-run יש תנועה אחת קצרה."},
{w:1,q:"איזו מילה נשמעת אוֹוּ?",o:["boat","bat","bit","but"],a:0,say:"boat",x:"boat: הצמד oa אומר אוֹוּ. ב-bat, bit ו-but יש תנועה אחת קצרה."},
{w:1,q:"איזה צמד בדרך כלל יושב בסוף מילה?",o:["ay","ai","oa","ee"],a:0,say:"day, say",x:"ay יושב בסוף מילה (day, say, way). ai יושב באמצע (rain, tail)."},
{w:1,q:"איזו מילה נשמעת אִיי ארוכה?",o:["feet","fit","fat","fed"],a:0,say:"feet",x:"feet: הצמד ee אומר אִיי. ב-fit, fat ו-fed יש תנועה אחת קצרה."},
{w:1,q:"איזו מילה נשמעת אַיי?",o:["night","neat","note","nut"],a:0,say:"night",x:"night: האותיות igh נשמעות אַיי. ב-neat יש אִיי, ב-note אוֹוּ, וב-nut אַ קצרה."},
{w:1,q:"איך נשמע הצמד oo במילה moon?",o:["אוּ ארוכה","אֻ קצרה","אוֹוּ","אַיי"],a:0,say:"moon",x:"ב-moon הצמד oo נשמע אוּ ארוכה. ב-book הוא נשמע אֻ קצרה."}
]);
;
/* ---- js/data/heart-words-levels.js ---- */
/* מילות לב נוספות: 7 יחידות חדשות שמתפזרות בין התחנות (שלב 2.1 בתוכנית העבודה).
   כל יחידה יושבת אחרי יחידה קיימת (שדה after), במקום שבו כל מה שהיא דורשת כבר נלמד.
   תוכן היחידות: heart-words-a.js (4-6), heart-words-b.js (7-8), heart-words-c.js (9-10).
   חייב להיטען אחרי vowel-pairs-station.js, כי הוא קובע את NEW_LEVELS מחדש. */
window.NEW_LEVELS = (window.NEW_LEVELS || []).concat([
 {id:"heart4",  world:2, title:"❤️ מילים שזוכרים בעל פה 4",  key:"❤️", after:"heart1"},
 {id:"heart5",  world:3, title:"❤️ מילים שזוכרים בעל פה 5",  key:"❤️", after:"r3"},
 {id:"heart6",  world:4, title:"❤️ מילים שזוכרים בעל פה 6",  key:"❤️", after:"heart2"},
 {id:"heart7",  world:5, title:"❤️ מילים שזוכרים בעל פה 7",  key:"❤️", after:"r5"},
 {id:"heart8",  world:6, title:"❤️ מילים שזוכרים בעל פה 8",  key:"❤️", after:"r6"},
 {id:"heart9",  world:7, title:"❤️ מילים שזוכרים בעל פה 9",  key:"❤️", after:"r7"},
 {id:"heart10", world:8, title:"❤️ מילים שזוכרים בעל פה 10", key:"❤️", after:"heart3"}
]);

/* תרגום למילים שמופיעות במשפטים של היחידות החדשות (ולא ברשימות המילים): צורות רבים, גוף שלישי ושמות */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
 kids:"ילדים",rides:"רוכב",keys:"מפתחות",gets:"מקבל, מביא",band:"להקה",sits:"יושב",sweets:"ממתקים",cooked:"בישלנו, בישל",
 jess:"ג׳ס",jan:"ג׳ן",jack:"ג׳ק",wants:"רוצה",sings:"שר"
});

/* חוק קצר (שורה אחת) לכל יחידה; ההסבר המלא נמצא בשדה rule של היחידה */
Object.assign(window.RULE_SHORT = window.RULE_SHORT || {}, {
 heart4:"מילים קטנות ושימושיות. ב-*put* האות u נשמעת אוּ, וב-*is* האות s נשמעת ז.",
 heart5:"ב-*old* ו-*cold* האות o אומרת את שמה (אוֹ), גם בלי e קסומה בסוף.",
 heart6:"ב-*great* הצמד ea נשמע אֵיי, וב-*money* האות o נשמעת אַ.",
 heart7:"ב-*door* ו-*four* הצליל הוא or, וב-*touch* הצמד ou נשמע אַ.",
 heart8:"פעלים שהעבר שלהם נראה אחרת: *go* ← *went*. קוראים רגיל וזוכרים שזה עבר.",
 heart9:"מילים ארוכות: מפרקים לחלקים קטנים, כמו *every + one*.",
 heart10:"ב-*thought* ו-*through* הצמד ough נשמע אחרת בכל מילה. לומדים כל אחת בנפרד."
});
;
/* ---- js/data/heart-words-a.js ---- */
/* מילות לב 4, 5, 6: תוכן היחידות (מילים, הסבר לכל מילה, האזנה, משפטים ופסקה).
   כל משפט משתמש רק במילים שכבר נלמדו עד היחידה הזאת. בלי Mom ובלי into. */
Object.assign(window.MORE_LEVELS = window.MORE_LEVELS || {}, {

 heart4:{ focus:"@none", anchors:["all","put","is"], ex:"all",
  rule:"עוד ❤️ <b>מילות לב</b>, קטנות ושימושיות.<br>ב-<b>put, push, pull, full</b> האות u נשמעת <b>אוּ</b>, ולא אַ כמו ב-cut.<br>ב-<b>all, fall, small</b> האות a נשמעת <b>אוֹ</b>.<br>וב-<b>is, his, has, as</b> האות s נשמעת <b>ז</b>.<br>מתחת לכל מילה כתוב מה מיוחד בה.",
  words:[["how","איך"],["put","לשים"],["push","לדחוף"],["pull","למשוך"],["full","מלא"],["from","מ-, מתוך"],["all","הכול, כולם"],["fall","ליפול, סתיו"],["small","קטן"],["is","הוא/היא/זה נמצא"],["his","שלו"],["has","יש לו, יש לה"],["as","כמו"]],
  irreg:{how:"נשמעת <b>\"האוּ\"</b>: ow נשמעת אַאוּ, כמו ב-now.",
   put:"נשמעת <b>\"פּוּט\"</b>: ה-u נשמעת אוּ קצרה, ולא אַ כמו ב-cut.",
   push:"נשמעת <b>\"פּוּשׁ\"</b>: ה-u נשמעת אוּ, כמו ב-put.",
   pull:"נשמעת <b>\"פּוּל\"</b>: ה-u נשמעת אוּ, כמו ב-put.",
   full:"נשמעת <b>\"פוּל\"</b>: ה-u נשמעת אוּ, כמו ב-put.",
   from:"נשמעת <b>\"פְרַאם\"</b>: ה-o נשמעת אַ.",
   all:"נשמעת <b>\"אוֹל\"</b>: ה-a לפני ll נשמעת אוֹ, כמו ב-ball.",
   fall:"נשמעת <b>\"פוֹל\"</b>: ה-a נשמעת אוֹ, כמו ב-all.",
   small:"נשמעת <b>\"סמוֹל\"</b>: ה-a נשמעת אוֹ, כמו ב-all.",
   is:"נשמעת <b>\"איז\"</b>: ה-s נשמעת ז.",
   his:"נשמעת <b>\"היז\"</b>: ה-s נשמעת ז.",
   has:"נשמעת <b>\"האז\"</b>: ה-a רגילה, וה-s נשמעת ז.",
   as:"נשמעת <b>\"אֶז\"</b>: ה-s נשמעת ז."},
  listen:[["full",["fill","full","fall"]],["put",["pat","put","pot"]],["pull",["pill","pull","pal"]],["from",["from","frog","fan"]]],
  reads:[["Put the cup on the mat.","שימי את הכוס על השטיחון."],["Push the box. Pull the rag.","דחפי את הקופסה. משכי את הסמרטוט."],["The cup is full of milk.","הכוס מלאה בחלב."],["His dog has a small bed.","לכלב שלו יש מיטה קטנה."],["All the kids fall in the sand.","כל הילדים נופלים בחול."]],
  para:[["Ben has a small dog.","לבן יש כלב קטן."],["His dog is full of mud.","הכלב שלו מלא בבוץ."],["How did the dog get in the mud?","איך הכלב נכנס לבוץ?"],["It did fall in!","הוא נפל פנימה!"],["Jess and Dan pull and push the dog.","ג׳ס ודן מושכים ודוחפים את הכלב."],["All of them get wet. Then Ben puts the dog in the tub.","כולם נרטבים. אחר כך בן מכניס את הכלב לאמבט."]]
 },

 heart5:{ focus:"@none", anchors:["only","old","very"], ex:"old",
  rule:"עוד ❤️ <b>מילות לב</b>.<br>ב-<b>old, cold, told, hold, most, both</b> האות o אומרת את שמה (<b>אוֹ</b>), גם בלי e קסומה בסוף.<br>ב-<b>very, every, only</b> האות y בסוף נשמעת <b>אִי</b>. וב-<b>over, never, after</b> הסוף er נשמע <b>אֶר</b>.<br>מתחת לכל מילה כתוב מה מיוחד בה.",
  words:[["very","מאוד"],["every","כל"],["over","מעל, מעבר"],["never","אף פעם"],["even","אפילו"],["only","רק"],["also","גם"],["after","אחרי"],["ask","לשאול, לבקש"],["been","היה (צורה של be)"],["old","זקן, ישן"],["cold","קר"],["told","סיפר, אמר"],["hold","להחזיק"],["most","רוב, הכי"],["both","שניהם"]],
  irreg:{very:"נשמעת <b>\"וֶרי\"</b>: ה-y בסוף נשמעת אִי.",
   every:"נשמעת <b>\"אֶבְרי\"</b>: שלוש אותיות באמצע כמעט לא נשמעות, וה-y בסוף נשמעת אִי.",
   over:"נשמעת <b>\"אוֹבֶר\"</b>: ה-o אומרת את שמה, ו-er בסוף נשמעת אֶר.",
   never:"נשמעת <b>\"נֶבֶר\"</b>: ה-e קצרה, ו-er בסוף כמו ב-her.",
   even:"נשמעת <b>\"אִיבֶן\"</b>: ה-e הראשונה ארוכה (אִי).",
   only:"נשמעת <b>\"אוֹנלי\"</b>: ה-o אומרת את שמה, וה-y בסוף נשמעת אִי.",
   also:"נשמעת <b>\"אוֹלסוֹ\"</b>: ה-a לפני l נשמעת אוֹ, וה-o בסוף אומרת את שמה.",
   after:"נשמעת <b>\"אַפְטֶר\"</b>: ה-a קצרה, ו-er בסוף כמו ב-her.",
   ask:"נשמעת <b>\"אַסְק\"</b>: קוראים רגיל. כדאי לזכור את הסדר: <b>s</b> ואחריה <b>k</b>, ולא ks.",
   been:"נשמעת <b>\"בִּין\"</b>: ee ארוכה, והאות n בסוף.",
   old:"נשמעת <b>\"אוֹלְד\"</b>: ה-o אומרת את שמה (אוֹ), גם בלי e קסומה.",
   cold:"נשמעת <b>\"קוֹלְד\"</b>: ה-o אומרת את שמה, כמו ב-old.",
   told:"נשמעת <b>\"טוֹלְד\"</b>: ה-o אומרת את שמה, כמו ב-old. זה העבר של tell.",
   hold:"נשמעת <b>\"הוֹלְד\"</b>: ה-o אומרת את שמה, כמו ב-old.",
   most:"נשמעת <b>\"מוֹסְט\"</b>: ה-o אומרת את שמה (אוֹ).",
   both:"נשמעת <b>\"בּוֹת׳\"</b>: ה-o אומרת את שמה, ו-th רכה כמו ב-thin."},
  listen:[["cold",["cold","cod","coat"]],["told",["told","tell","till"]],["most",["most","must","mist"]],["over",["over","open","even"]]],
  reads:[["It is very cold.","קר מאוד."],["Ask Kate to go.","בקשי מקייט ללכת."],["The old man told a joke.","הגבר הזקן סיפר בדיחה."],["Hold the rope. Do not let go.","החזיקי את החבל. אל תעזבי."],["Both of us like to swim.","שנינו אוהבים לשחות."]],
  para:[["Kate has an old bike.","לקייט יש אופניים ישנים."],["She rides it every day.","היא רוכבת עליהם כל יום."],["It is cold, but she is not sad.","קר, אבל היא לא עצובה."],["Kate told Pete: Ride with me!","קייט אמרה לפיט: ״תרכב איתי!״"],["Pete said: I have never been on a bike.","פיט אמר: ״אף פעם לא הייתי על אופניים.״"],["After a bit, Pete can ride it over a bump!","אחרי קצת, פיט יודע לרכוב עליהם מעל מהמורה!"]]
 },

 heart6:{ focus:"@none", anchors:["above","great","money"], ex:"great",
  rule:"עוד ❤️ <b>מילות לב</b>.<br>ב-<b>great, break, steak</b> הצמד ea נשמע <b>אֵיי</b>, ולא אִיי כמו ב-eat.<br>ובמילים <b>money, honey, month, mother, brother, wonder, above, blood, flood</b> האות o נשמעת <b>אַ</b>, כמו ב-love וב-come.<br>מתחת לכל מילה כתוב מה מיוחד בה.",
  words:[["great","נהדר, גדול"],["break","לשבור, הפסקה"],["steak","סטייק"],["their","שלהם"],["key","מפתח"],["grey","אפור"],["prove","להוכיח"],["blood","דם"],["flood","שיטפון"],["money","כסף"],["honey","דבש"],["month","חודש"],["mother","אמא"],["brother","אח"],["wonder","פלא, לתהות"],["above","מעל"]],
  irreg:{great:"נשמעת <b>\"גְרֵייט\"</b>: ea נשמעת אֵיי, ולא אִיי כמו ב-eat.",
   break:"נשמעת <b>\"בְּרֵיק\"</b>: ea נשמעת אֵיי.",
   steak:"נשמעת <b>\"סְטֵיק\"</b>: ea נשמעת אֵיי.",
   their:"נשמעת <b>\"דֶ׳ר\"</b>: בדיוק כמו there (שם). הכתיב שונה והצליל זהה.",
   key:"נשמעת <b>\"קִי\"</b>: ey בסוף נשמעת אִי.",
   grey:"נשמעת <b>\"גְרֵיי\"</b>: ey נשמעת אֵיי.",
   prove:"נשמעת <b>\"פְּרוּב\"</b>: ה-o נשמעת אוּ וה-e שקטה, כמו ב-move.",
   blood:"נשמעת <b>\"בְּלַאד\"</b>: oo נשמעת אַ.",
   flood:"נשמעת <b>\"פְלַאד\"</b>: oo נשמעת אַ, כמו ב-blood.",
   money:"נשמעת <b>\"מַאני\"</b>: ה-o נשמעת אַ, ו-ey בסוף נשמעת אִי.",
   honey:"נשמעת <b>\"הַאני\"</b>: ה-o נשמעת אַ, ו-ey בסוף נשמעת אִי.",
   month:"נשמעת <b>\"מַאנְת׳\"</b>: ה-o נשמעת אַ.",
   mother:"נשמעת <b>\"מַאדֶ׳ר\"</b>: ה-o נשמעת אַ, ו-th רכה.",
   brother:"נשמעת <b>\"בְּרַאדֶ׳ר\"</b>: ה-o נשמעת אַ, ו-th רכה.",
   wonder:"נשמעת <b>\"וַאנדֶר\"</b>: ה-o נשמעת אַ.",
   above:"נשמעת <b>\"אבַּאב\"</b>: ה-o נשמעת אַ, וה-e שקטה, כי מילה לא נגמרת ב-v."},
  listen:[["great",["great","greet","grit"]],["key",["key","kit","keep"]],["month",["month","mint","moth"]],["blood",["blood","bled","bloom"]]],
  reads:[["The steak is great.","הסטייק נהדר."],["Do not break their keys.","אל תשברי את המפתחות שלהם."],["My brother has a grey cat.","לאח שלי יש חתול אפור."],["A month of rain and a flood!","חודש של גשם, ושיטפון!"],["The honey is above the milk.","הדבש מעל החלב."]],
  para:[["Dean has a brother, Lee.","לדין יש אח, לי."],["Their mother has a grey cat.","לאמא שלהם יש חתול אפור."],["It is a wonder: the cat can find a key!","זה פלא: החתול יודע למצוא מפתח!"],["Dean and Lee see the key above the bed.","דין ולי רואים את המפתח מעל המיטה."],["After a month of rain, there is a flood.","אחרי חודש של גשם, יש שיטפון."],["Their mother gets honey. What a great day!","אמא שלהם מביאה דבש. איזה יום נהדר!"]]
 }

});
;
/* ---- js/data/heart-words-b.js ---- */
/* מילות לב 7 ו-8: תוכן היחידות. ראו heart-words-levels.js. */
Object.assign(window.MORE_LEVELS = window.MORE_LEVELS || {}, {

 heart7:{ focus:"@none", anchors:["four","touch","soup"], ex:"door",
  rule:"עוד ❤️ <b>מילות לב</b>.<br>ב-<b>door, floor, poor, four, pour, court, board</b> הצליל הוא <b>or</b> (אוֹר), גם כשהכתיב שונה.<br>ב-<b>touch, country, couple, trouble, cousin</b> הצמד ou נשמע <b>אַ</b>.<br>וב-<b>group, soup</b> הצמד ou נשמע <b>אוּ</b>.<br>מתחת לכל מילה כתוב מה מיוחד בה.",
  words:[["door","דלת"],["floor","רצפה, קומה"],["poor","עני, מסכן"],["four","ארבע"],["pour","לשפוך"],["court","מגרש, בית משפט"],["board","לוח"],["touch","לגעת"],["country","מדינה, כפר"],["couple","זוג"],["trouble","צרה"],["cousin","בן דוד, בת דודה"],["group","קבוצה"],["soup","מרק"]],
  irreg:{door:"נשמעת <b>\"דוֹר\"</b>: oor נשמעת כמו or.",
   floor:"נשמעת <b>\"פְלוֹר\"</b>: oor נשמעת כמו or.",
   poor:"נשמעת <b>\"פּוֹר\"</b>: oor נשמעת כמו or.",
   four:"נשמעת <b>\"פוֹר\"</b>: our נשמעת כמו or. אותו צליל כמו for.",
   pour:"נשמעת <b>\"פּוֹר\"</b>: our נשמעת כמו or.",
   court:"נשמעת <b>\"קוֹרְט\"</b>: ou נשמעת כמו o.",
   board:"נשמעת <b>\"בּוֹרְד\"</b>: oar נשמעת כמו or.",
   touch:"נשמעת <b>\"טַאץ׳\"</b>: ou נשמעת אַ, ו-ch כמו תמיד.",
   country:"נשמעת <b>\"קַאנְטרי\"</b>: ou נשמעת אַ, ו-y בסוף נשמעת אִי.",
   couple:"נשמעת <b>\"קַאפֶּל\"</b>: ou נשמעת אַ.",
   trouble:"נשמעת <b>\"טְרַאבֶּל\"</b>: ou נשמעת אַ.",
   cousin:"נשמעת <b>\"קַאזֶן\"</b>: ou נשמעת אַ, ו-s נשמעת ז.",
   group:"נשמעת <b>\"גְרוּפּ\"</b>: ou נשמעת אוּ.",
   soup:"נשמעת <b>\"סוּפּ\"</b>: ou נשמעת אוּ, כמו ב-group."},
  listen:[["four",["four","for","fur"]],["soup",["soup","soap","sip"]],["touch",["touch","teach","torch"]],["door",["door","dog","dorm"]]],
  reads:[["The door is open.","הדלת פתוחה."],["Pour the soup in the pot.","שפכי את המרק לסיר."],["Four kids sit on the floor.","ארבעה ילדים יושבים על הרצפה."],["My cousin is in the band.","בן הדוד שלי בלהקה."],["Do not touch the hot pot!","אל תיגעי בסיר החם!"]],
  para:[["Four kids go to a farm.","ארבעה ילדים נוסעים לחווה."],["Their cousin has a group of ducks.","לבן הדוד שלהם יש קבוצה של ברווזים."],["A duck sits on the floor of the barn.","ברווז יושב על רצפת האסם."],["The kids pour corn for the ducks.","הילדים שופכים תירס לברווזים."],["Oh no, trouble! The door is open!","אוי לא, צרה! הדלת פתוחה!"],["All the ducks run out. What a day!","כל הברווזים רצים החוצה. איזה יום!"]]
 },

 heart8:{ focus:"@none", anchors:["went","gave","found"], ex:"went",
  rule:"ברוב הפעלים מוסיפים <b>ed</b> כדי לדבר על העבר: <span class='en'>jump</span> ← <span class='en'>jumped</span>.<br>אבל יש פעלים שהעבר שלהם <b>נראה אחרת לגמרי</b>: <span class='en'>go</span> ← <b class='en'>went</b>.<br>את המילים האלה קוראים רגיל, ורק זוכרים שהן העבר. ❤️ מילות לב.<br>מתחת לכל מילה כתוב של איזה פועל היא.",
  words:[["went","הלך, נסע"],["came","בא"],["gave","נתן"],["found","מצא"],["felt","הרגיש"],["kept","שמר"],["left","עזב, שמאל"],["sold","מכר"],["built","בנה"],["wrote","כתב"],["began","התחיל"],["held","החזיק"],["lost","איבד, אבוד"],["sent","שלח"],["wore","לבש"],["broke","שבר"]],
  irreg:{went:"נשמעת <b>\"וֶנְט\"</b>: קוראים רגיל. זה העבר של go.",
   came:"נשמעת <b>\"קֵיים\"</b>: e קסומה, כמו שלמדנו. זה העבר של come.",
   gave:"נשמעת <b>\"גֵייב\"</b>: e קסומה. זה העבר של give.",
   found:"נשמעת <b>\"פַאונְד\"</b>: ou כמו ב-out. זה העבר של find.",
   felt:"נשמעת <b>\"פֶלְט\"</b>: קוראים רגיל. זה העבר של feel.",
   kept:"נשמעת <b>\"קֶפְּט\"</b>: קוראים רגיל. זה העבר של keep.",
   left:"נשמעת <b>\"לֶפְט\"</b>: זה העבר של leave. וגם: שמאל.",
   sold:"נשמעת <b>\"סוֹלְד\"</b>: ה-o אומרת את שמה. זה העבר של sell.",
   built:"נשמעת <b>\"בִּילְט\"</b>: ui נשמעת כמו i קצרה. זה העבר של build.",
   wrote:"נשמעת <b>\"רוֹט\"</b>: ה-w שקטה, ו-e קסומה. זה העבר של write.",
   began:"נשמעת <b>\"בִּיגַן\"</b>: קוראים בשתי הברות. זה העבר של begin.",
   held:"נשמעת <b>\"הֶלְד\"</b>: קוראים רגיל. זה העבר של hold.",
   lost:"נשמעת <b>\"לוֹסְט\"</b>: ה-o נשמעת אוֹ קצרה. זה העבר של lose.",
   sent:"נשמעת <b>\"סֶנְט\"</b>: קוראים רגיל. זה העבר של send.",
   wore:"נשמעת <b>\"וּוֹר\"</b>: ore נשמעת כמו or. זה העבר של wear.",
   broke:"נשמעת <b>\"בְּרוֹק\"</b>: e קסומה. זה העבר של break."},
  listen:[["went",["went","west","wet"]],["felt",["felt","fell","fit"]],["held",["held","hold","help"]],["sent",["sent","send","sand"]]],
  reads:[["Jan sold her old hat.","ג׳ן מכרה את הכובע הישן שלה."],["Tom wrote a note and sent it.","טום כתב פתק ושלח אותו."],["We found a lost cat.","מצאנו חתול אבוד."],["Pam held a cup and felt happy.","פאם החזיקה כוס והרגישה שמחה."],["The kids built a nest.","הילדים בנו קן."]],
  para:[["Jack wore a red cap.","ג׳ק לבש כובע אדום."],["He went to the park.","הוא הלך לפארק."],["He began to run and lost his cap.","הוא התחיל לרוץ ואיבד את הכובע."],["Jack looked and looked.","ג׳ק חיפש וחיפש."],["He found it in the grass.","הוא מצא אותו בעשב."],["He kept it and went home.","הוא שמר עליו והלך הביתה."]]
 }

});
;
/* ---- js/data/heart-words-c.js ---- */
/* מילות לב 9 ו-10: תוכן היחידות. ראו heart-words-levels.js. */
Object.assign(window.MORE_LEVELS = window.MORE_LEVELS || {}, {

 heart9:{ focus:"@none", anchors:["everyone","something","family"], ex:"family",
  rule:"עוד ❤️ <b>מילות לב</b>, והפעם ארוכות.<br>קודם מפרקים לחלקים קטנים: <b>every + one</b>, <b>some + thing</b>, <b>to + gether</b>.<br>ובמילים כמו <b>family</b> ו-<b>different</b> יש אות באמצע שכמעט לא נשמעת.<br>מתחת לכל מילה כתוב איך לקרוא אותה.",
  words:[["family","משפחה"],["favorite","אהוב, מועדף"],["different","שונה"],["chocolate","שוקולד"],["comfortable","נוח"],["several","כמה, מספר"],["business","עסק"],["together","ביחד"],["another","עוד אחד"],["everyone","כולם"],["something","משהו"],["everything","הכול"],["anything","משהו (בשאלה)"],["someone","מישהו"],["sometimes","לפעמים"],["between","בין"]],
  irreg:{family:"נשמעת <b>\"פֶמְלי\"</b>: שלוש הברות על הנייר, אבל האמצע כמעט נעלם.",
   favorite:"נשמעת <b>\"פֵייבְרִט\"</b>: ה-o באמצע נעלמת.",
   different:"נשמעת <b>\"דִיפְרֶנְט\"</b>: ה-e באמצע נעלמת.",
   chocolate:"נשמעת <b>\"צ׳וֹקְלֶט\"</b>: ה-o באמצע נעלמת, והסוף ate נשמע קצר.",
   comfortable:"נשמעת <b>\"קַאמְפְטֶבֶּל\"</b>: חלק באמצע נעלם. קוראים מהר: קאמפטבל.",
   several:"נשמעת <b>\"סֶבְּרֶל\"</b>: ה-e באמצע נעלמת.",
   business:"נשמעת <b>\"בִּיזְנֶס\"</b>: ה-i שקטה, ו-s נשמעת ז.",
   together:"נשמעת <b>\"טוּגֶדֶ׳ר\"</b>: מפרקים: to + geth + er.",
   another:"נשמעת <b>\"אנַאדֶ׳ר\"</b>: מפרקים: an + other.",
   everyone:"נשמעת <b>\"אֶבְרִיוַאן\"</b>: מפרקים: every + one.",
   something:"נשמעת <b>\"סַאמְת׳ינג\"</b>: מפרקים: some + thing.",
   everything:"נשמעת <b>\"אֶבְרִיתִינג\"</b>: מפרקים: every + thing.",
   anything:"נשמעת <b>\"אֶנִיתִינג\"</b>: מפרקים: any + thing.",
   someone:"נשמעת <b>\"סַאמְוַאן\"</b>: מפרקים: some + one.",
   sometimes:"נשמעת <b>\"סַאמְטַיימז\"</b>: מפרקים: some + times.",
   between:"נשמעת <b>\"בִּיטְווִין\"</b>: מפרקים: be + tween."},
  listen:[["everyone",["everyone","everything","every"]],["something",["something","sometimes","someone"]],["between",["between","better","butter"]],["another",["another","other","mother"]]],
  reads:[["My family went together.","המשפחה שלי הלכה ביחד."],["Chocolate is my favorite.","שוקולד זה האהוב עליי."],["Everyone has something different.","לכולם יש משהו שונה."],["Sometimes I have another cup.","לפעמים יש לי כוס נוספת."],["Is anything in the box?","יש משהו בקופסה?"]],
  para:[["Everyone in my family likes sweets.","כולם במשפחה שלי אוהבים ממתקים."],["Chocolate is my favorite.","שוקולד זה האהוב עליי."],["My brother has something different.","לאחי יש משהו שונה."],["Sometimes he sits between us and sings.","לפעמים הוא יושב בינינו ושר."],["Another day, we cooked everything together.","ביום אחר, בישלנו הכול ביחד."],["Someone said: Is anything left?","מישהו אמר: נשאר משהו?"]]
 },

 heart10:{ focus:"@none", anchors:["through","thought","guide"], ex:"guide",
  rule:"עוד ❤️ <b>מילות לב</b>.<br>הצמד <b>ough</b> נשמע אחרת כמעט בכל מילה: <b>thought, through, though</b>. לא מנסים לנחש. לומדים כל מילה לבד.<br>ויש עוד אותיות שקטות ומוזרות: ה-u ב-<b>guess</b>, ה-w ב-<b>whole</b>.<br>מתחת לכל מילה כתוב איך היא נשמעת.",
  words:[["through","דרך"],["though","למרות ש-"],["thought","חשב, מחשבה"],["bought","קנה"],["brought","הביא"],["caught","תפס"],["taught","לימד"],["daughter","בת"],["height","גובה"],["straight","ישר"],["mountain","הר"],["science","מדע"],["special","מיוחד"],["whole","שלם, כל ה-"],["guess","לנחש"],["guide","מדריך, להדריך"]],
  irreg:{through:"נשמעת <b>\"ת׳רוּ\"</b>: ough נשמעת אוּ.",
   though:"נשמעת <b>\"דֶ׳ו\"</b>: ough נשמעת אוֹ, ו-th רכה.",
   thought:"נשמעת <b>\"ת׳וֹט\"</b>: ough נשמעת אוֹ. זה העבר של think.",
   bought:"נשמעת <b>\"בּוֹט\"</b>: ough נשמעת אוֹ. זה העבר של buy.",
   brought:"נשמעת <b>\"בְּרוֹט\"</b>: ough נשמעת אוֹ. זה העבר של bring.",
   caught:"נשמעת <b>\"קוֹט\"</b>: augh נשמעת אוֹ. זה העבר של catch.",
   taught:"נשמעת <b>\"טוֹט\"</b>: augh נשמעת אוֹ. זה העבר של teach.",
   daughter:"נשמעת <b>\"דוֹטֶר\"</b>: augh נשמעת אוֹ, ו-er נשמעת אֶר.",
   height:"נשמעת <b>\"הַייט\"</b>: eigh נשמעת אַיי.",
   straight:"נשמעת <b>\"סְטְרֵייט\"</b>: aigh נשמעת אֵיי.",
   mountain:"נשמעת <b>\"מַאוּנְטֶן\"</b>: ou כמו ב-out, והסוף ain נבלע.",
   science:"נשמעת <b>\"סַיינְס\"</b>: sc נשמעת ס, ו-i נשמעת אַיי.",
   special:"נשמעת <b>\"ספֶּשֶל\"</b>: ci נשמעת ש.",
   whole:"נשמעת <b>\"הוֹל\"</b>: ה-w שקטה, ו-e קסומה.",
   guess:"נשמעת <b>\"גֶס\"</b>: ה-u שקטה.",
   guide:"נשמעת <b>\"גַייד\"</b>: ה-u שקטה, ו-e קסומה."},
  listen:[["thought",["thought","taught","tight"]],["through",["through","threw","three"]],["whole",["whole","hole","who"]],["guess",["guess","guide","dress"]]],
  reads:[["We went through the gate.","עברנו דרך השער."],["Dad bought a whole cake.","אבא קנה עוגה שלמה."],["The mountain is very high.","ההר גבוה מאוד."],["My daughter caught a fish.","הבת שלי תפסה דג."],["Guess what? Science is fun!","נחשי מה? מדע זה כיף!"]],
  para:[["A guide brought us to the mountain.","מדריך הביא אותנו להר."],["He taught us about the height of the rocks.","הוא לימד אותנו על הגובה של הסלעים."],["We walked straight through the woods.","הלכנו ישר דרך היער."],["I thought it was a special day.","חשבתי שזה יום מיוחד."],["Dad bought a snack for his daughter.","אבא קנה חטיף לבת שלו."],["We ate the whole snack. Guess who was happy!","אכלנו את כל החטיף. נחשי מי היה שמח!"]]
 }

});
;
/* ---- js/data/units-gap-a.js ---- */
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
;
/* ---- js/data/units-gap-b.js ---- */
/* units-gap-b.js: יחידות קריאה חדשות (שלב 6 בתוכנית עבודה 2), חלק ב: מילים מחוברות, סיומות ous ו-ment, ותחיליות dis, mis, non ועוד.
   בכל מילה יש חלוקה להברות (השדה השלישי), כמו ביחידות המילים הארוכות. כל משפט משתמש רק במה שכבר נלמד. נטען אחרי units-gap-a.js. */
window.NEW_LEVELS = (window.NEW_LEVELS || []).concat([
 {id:"cmp",  world:7, title:"מילים מחוברות (sunset)",     key:"+",   after:"long"},
 {id:"ous",  world:8, title:"ous ו-ious (famous)",         key:"ous", after:"tion"},
 {id:"ment", world:8, title:"ment, ness ו-ity",            key:"ment",after:"ous"},
 {id:"dis",  world:8, title:"תחיליות: dis, mis, non, over", key:"dis", after:"ment"}
]);

/* חוק קצר (שורה אחת) לכל יחידה חדשה של שלב 6, גם מהקובץ units-gap-a.js */
Object.assign(window.RULE_SHORT = window.RULE_SHORT || {}, {
 qu:"ה-q תמיד באה עם u, והשתיים נשמעות קְוּ: *queen*, *quick*.",
 dge:"הצירוף dge נשמע ג׳ בסוף מילה: *bridge*, *badge*.",
 eyui:"ey נשמעת אִיי (*key*), ו-ui נשמעת אוּ (*fruit*).",
 cn1:"קיצור עם not: *don't* = do not, *isn't* = is not.",
 cn2:"כינוי ופועל שמתחברים: *it's* = it is, *we're* = we are.",
 cn3:"'s אחרי שם היא שייכות (*the cat's tail*). *its* בלי גרש = שלו.",
 cmp:"מילה מחוברת: קוראים כל חלק לחוד, ומחברים. *sun + set*.",
 ous:"הסיומת ous נשמעת אֶס קצרה, בלי דגש: *famous*.",
 ment:"ment, ness ו-ity: סיומות חלשות בסוף מילה. הדגש בא קודם.",
 dis:"תחילית באה לפני המילה ומשנה אותה: *dislike*, *mistake*."
});

Object.assign(window.MORE_LEVELS = window.MORE_LEVELS || {}, {

 cmp:{ focus:"@v", anchors:["Facebook","Minecraft","football"], ex:"sunset", arTitle:"שתי מילים בתוך אחת",
  ar:"<b>שתי מילים קטנות שהתחברו</b>. קוראים כל חלק לחוד, ואז מחברים מהר.",
  rule:"מילה מחוברת היא <b>שתי מילים שהתחברו למילה אחת</b>: <span class='en'>sun + set</span> ← <span class='en'>sunset</span>.<br>איך קוראים? <b>מחלקים לשתי המילים</b>, קוראים כל אחת, ומחברים. הדגש בדרך כלל על <b>החלק הראשון</b>.<br>המשמעות לפעמים כמו שתי המילים ביחד: <span class='en'>sunset</span> = שמש + שקיעה. ולפעמים צריך לדמיין: <span class='en'>butterfly</span>.",
  words:[["bathroom","חדר רחצה","ˈbath·room"],["bedroom","חדר שינה","ˈbed·room"],["popcorn","פופקורן","ˈpop·corn"],["football","כדורגל","ˈfoot·ball"],["cupcake","קאפקייק","ˈcup·cake"],["sunshine","אור שמש","ˈsun·shine"],["bathtub","אמבטיה","ˈbath·tub"],["backpack","תיק גב","ˈback·pack"],["notebook","מחברת","ˈnote·book"],["rainbow","קשת","ˈrain·bow"],["snowman","איש שלג","ˈsnow·man"],["goldfish","דג זהב","ˈgold·fish"]],
  listen:[["sunset",["sunset","sunshine"]],["bedroom",["bedroom","bathroom"]],["notebook",["notebook","textbook"]],["rainbow",["rainbow","snowman"]]],
  reads:[["a rainbow at sunset","קשת בשקיעה"],["a notebook in a backpack","מחברת בתיק גב"],["The goldfish is in the bathtub.","דג הזהב באמבטיה."],["Dan has popcorn and a cupcake.","לדן יש פופקורן וקאפקייק."],["The snowman has a nose.","לאיש השלג יש אף."]],
  para:[["It is a day of sunshine.","זה יום של אור שמש."],["Dan and Meg play football.","דן ומג משחקים כדורגל."],["After the game they eat popcorn.","אחרי המשחק הם אוכלים פופקורן."],["Meg has a cupcake in her backpack.","למג יש קאפקייק בתיק הגב."],["At sunset a rainbow is in the sky.","בשקיעה יש קשת בשמיים."],["Dan and Meg sit in the sun and smile.","דן ומג יושבים בשמש ומחייכים."]]
 },

 ous:{ focus:["ous"], anchors:["famous","nervous","delicious"], ex:"famous", arTitle:"הברה חלשה",
  ar:"<b>אֶס</b> קצרה בסוף המילה, בלי דגש. ה-ous היא הברה חלשה.",
  rule:"הסיומת <b class='en'>ous</b> נשמעת <b>אֶס</b> קצרה, בלי דגש. היא אומרת \"מלא ב...\" או \"עם...\": <span class='en'>fame</span> ← <span class='en'>famous</span> (מפורסם).<br>גם <b class='en'>ious</b> נשמעת כמעט כך: <span class='en'>curious</span>, <span class='en'>serious</span>. הדגש נשאר בהתחלת המילה.<br>הסיומת מופיעה בהרבה תארים.",
  words:[["famous","מפורסם","ˈfa·mous"],["nervous","עצבני, מתוח","ˈner·vous"],["jealous","קנאי","ˈjeal·ous"],["curious","סקרן","ˈcu·ri·ous"],["delicious","טעים מאוד","de·ˈli·cious"],["generous","נדיב","ˈgen·er·ous"],["serious","רציני","ˈse·ri·ous"],["furious","זועם","ˈfu·ri·ous"],["enormous","ענק","e·ˈnor·mous"],["precious","יקר ערך","ˈpre·cious"],["mysterious","מסתורי","mys·ˈte·ri·ous"],["glorious","מפואר, נפלא","ˈglo·ri·ous"]],
  listen:[["famous",["famous","fabulous"]],["nervous",["nervous","nerve"]],["curious",["curious","furious"]],["serious",["serious","various"]]],
  reads:[["a famous singer","זמרת מפורסמת"],["a delicious cake","עוגה טעימה"],["The cat is curious.","החתול סקרן."],["Ben is nervous, but Jess is not.","בן עצבני, אבל ג׳ס לא."],["The dog is enormous.","הכלב ענק."]],
  para:[["Jess is a famous singer.","ג׳ס היא זמרת מפורסמת."],["Today she is nervous.","היום היא עצבנית."],["It is a big, serious show.","זו הופעה גדולה ורצינית."],["Her dad is generous and makes a delicious cake.","אבא שלה נדיב ואופה עוגה טעימה."],["The cake is enormous!","העוגה ענקית!"],["Jess smiles. She is not nervous now.","ג׳ס מחייכת. היא כבר לא עצבנית."]]
 },

 ment:{ focus:["ment","ness"], anchors:["moment","payment","kindness"], ex:"payment", arTitle:"הברה חלשה",
  ar:"<b>מֶנְט</b> ו-<b>נֶס</b>: הברות חלשות בסוף המילה. הדגש בא קודם.",
  rule:"שלוש סיומות ששוות להכיר.<br><b class='en'>ment</b> נשמעת <b>מֶנְט</b> והופכת פועל לשם עצם: <span class='en'>pay</span> ← <span class='en'>payment</span> (תשלום), <span class='en'>move</span> ← <span class='en'>movement</span>.<br><b class='en'>ness</b> נשמעת <b>נֶס</b> והופכת תואר לשם עצם: <span class='en'>kind</span> ← <span class='en'>kindness</span>.<br><b class='en'>ity</b> נשמעת <b>אִטִי</b>: <span class='en'>safe</span> ← <span class='en'>safety</span>. הדגש נשאר בהתחלה.",
  words:[["payment","תשלום","ˈpay·ment"],["movement","תנועה","ˈmove·ment"],["statement","הצהרה","ˈstate·ment"],["agreement","הסכם","a·ˈgree·ment"],["excitement","התרגשות","ex·ˈcite·ment"],["treatment","טיפול","ˈtreat·ment"],["basement","מרתף","ˈbase·ment"],["apartment","דירה","a·ˈpart·ment"],["kindness","טוב לב","ˈkind·ness"],["darkness","חושך","ˈdark·ness"],["sadness","עצב","ˈsad·ness"],["happiness","אושר","ˈhap·pi·ness"]],
  listen:[["payment",["payment","pavement"]],["kindness",["kindness","blindness"]],["darkness",["darkness","sadness"]],["basement",["basement","apartment"]]],
  reads:[["the kindness of Kim","הטוב לב של קים"],["a dark basement","מרתף חשוך"],["Mom has an apartment.","לאמא יש דירה."],["Pay with a card.","שלמי בכרטיס."],["There is joy in his movement.","יש שמחה בתנועה שלו."]],
  para:[["Kim has an apartment.","לקים יש דירה."],["Under it is a basement.","מתחתיה יש מרתף."],["The basement is full of darkness.","המרתף מלא בחושך."],["Kim is not sad. She has a lamp.","קים לא עצובה. יש לה מנורה."],["Kim shows kindness and gets a hug.","קים מראה טוב לב וזוכה לחיבוק."],["There is happiness in the apartment.","יש אושר בדירה."]]
 },

 dis:{ focus:["dis","mis","non","over","under","out","sub"], anchors:["dislike","mistake","outside"], ex:"dislike", arTitle:"הברה בהתחלה",
  ar:"<b>תחילית</b> היא חלק קטן שבא לפני המילה ומשנה את המשמעות. הדגש בדרך כלל על המילה עצמה.",
  rule:"<b>תחילית</b> באה לפני המילה ומשנה את המשמעות.<br><b class='en'>dis</b> ו-<b class='en'>mis</b> הופכות לשלילי או לשגוי: <span class='en'>like</span> ← <span class='en'>dislike</span>, <span class='en'>take</span> ← <span class='en'>mistake</span>.<br><b class='en'>non</b> = בלי: <span class='en'>nonstop</span>. <b class='en'>over</b> = יותר מדי: <span class='en'>overeat</span>. <b class='en'>under</b> = מתחת: <span class='en'>underline</span>. <b class='en'>out</b> = בחוץ: <span class='en'>outside</span>. <b class='en'>sub</b> = מתחת: <span class='en'>subway</span>.<br>מפרקים: תחילית + מילה, קוראים כל חלק, ומחברים.",
  words:[["dislike","לא לאהוב","dis·ˈlike"],["disagree","לא להסכים","dis·a·ˈgree"],["disappear","להיעלם","dis·ap·ˈpear"],["mistake","טעות","mis·ˈtake"],["misspell","לאיית לא נכון","mis·ˈspell"],["nonstop","בלי הפסקה","ˈnon·stop"],["overeat","לאכול יותר מדי","o·ver·ˈeat"],["underline","למתוח קו מתחת","un·der·ˈline"],["outside","בחוץ","out·ˈside"],["subway","רכבת תחתית","ˈsub·way"],["impossible","בלתי אפשרי","im·ˈpos·si·ble"],["invisible","בלתי נראה","in·ˈvis·i·ble"]],
  listen:[["mistake",["mistake","mistaken"]],["dislike",["dislike","disagree"]],["outside",["outside","inside"]],["nonstop",["nonstop","nonsense"]]],
  reads:[["a mistake in the notebook","טעות במחברת"],["I dislike the dark.","אני לא אוהבת את החושך."],["The kids are outside.","הילדים בחוץ."],["Jess and Ben disagree.","ג׳ס ובן לא מסכימים."],["Underline the word.","מתחי קו מתחת למילה."]],
  para:[["Ben has a test.","לבן יש מבחן."],["He makes a mistake and misspells a word.","הוא עושה טעות ומאיית לא נכון מילה."],["He does not dislike the test.","הוא לא שונא את המבחן."],["He draws a line under the word.","הוא מצייר קו מתחת למילה."],["Then he runs outside nonstop.","אחר כך הוא רץ החוצה בלי הפסקה."],["The mistake disappears from his mind.","הטעות נעלמת לו מהראש."]]
 }
});
;
/* ---- js/data/pron-pairs.js ---- */
/* pron-pairs.js: זוגות מילים שנבדלים בצליל שקשה לדוברי עברית וערבית (שלב 7.2 ו-7.3 בתוכנית עבודה 2).
   הם נכנסים ל-EXTRA_PAIRS (דרך MORE_EXTRA_PAIRS ב-19-boot), ולכן מופיעים במשחק "מילים דומות" ובכרטיס "זה נשמע כמו".
   שורה = סוג|מילה א|פירוש א|מילה ב|פירוש ב. לכל סוג יש הסבר קצר בעברית פשוטה (CLASS_NOTE, {a} ו-{b} מוחלפות במילים).
   הסוגים: ths th/s, tht th/t, thf th/f, thd th/d, wv, rl, pb, shch, chj, h0 (h שקטה או לא), ng, sz, fv, dt (סוף מילה: קול או לא), i, u, e, a.
   הקורא: נטען אחרי vowel-pairs-station.js, כי הוא מגדיר את MORE_EXTRA_PAIRS מחדש. */
(function(){
  const CLASS_NOTE = {
    ths:"ב-{a} יש th: הלשון יוצאת קצת בין השיניים והאוויר נושף. ב-{b} יש s: הלשון נשארת מאחורי השיניים.",
    tht:"ב-{a} יש th: הלשון בין השיניים. ב-{b} יש t: הלשון נוגעת בחך, בלי נשיפה בין השיניים.",
    thf:"ב-{a} יש th: הלשון בין השיניים. ב-{b} יש f: השיניים העליונות נוגעות בשפה התחתונה.",
    thd:"ב-{a} יש th רכה: הלשון בין השיניים והקול רוטט. ב-{b} יש d: הלשון נוגעת בחך.",
    wv:"ב-{a} יש w: השפתיים מתעגלות כמו ב-ו׳ ערבית, בלי שיניים. ב-{b} יש v: השיניים העליונות נוגעות בשפה התחתונה.",
    rl:"ב-{a} ו-{b} שני צלילים שונים: r הלשון מתקפלת אחורה ולא נוגעת בחך, ו-l הלשון נוגעת בחך מאחורי השיניים.",
    pb:"ב-{a} ו-{b} ההבדל הוא p מול b: ב-p יוצא פוף של אוויר, וב-b הקול רוטט מההתחלה. אפשר להניח יד על הצוואר וגם נייר מול הפה.",
    shch:"ב-sh האוויר זורם בלי עצירה (שׁ), וב-ch יש עצירה קטנה ואז שחרור (צ׳). ההבדל בין {a} ל-{b}.",
    chj:"ב-ch אין קול (צ׳), וב-j יש קול רוטט (ג׳). ההבדל בין {a} ל-{b}.",
    h0:"ב-h נושפים אוויר, ובלי h המילה מתחילה מיד בתנועה. ההבדל בין {a} ל-{b}.",
    ng:"ב-ng הצליל בא מהגרון והלשון לא נוגעת בשיניים, ובלי g נשמעת n רגילה. ההבדל בין {a} ל-{b}.",
    sz:"ב-s האוויר יוצא בלי קול, וב-z (או s שנשמעת z) הקול רוטט. ההבדל בין {a} ל-{b}.",
    fv:"ב-f אין קול, וב-v יש קול רוטט. בשניהם השיניים העליונות נוגעות בשפה התחתונה. ההבדל בין {a} ל-{b}.",
    dt:"ההבדל בין {a} ל-{b} הוא הצליל האחרון: עיצור עם קול (b, d, g) מול בלי קול (p, t, k). באנגלית זה משנה את המילה, ולכן לא מחליפים.",
    i:"ב-{a} יש i קצרה, כמו כסרה בערבית. ב-{b} יש ee או ea ארוכה, כמו ياء. קצר מול ארוך.",
    u:"ב-{a} יש u קצרה (אֻ). ב-{b} יש oo ארוכה (אוּ), כמו واو. קצר מול ארוך.",
    e:"ב-{a} יש a כמו ב-app, וב-{b} יש e כמו ב-elephant. בעברית אין הבדל בין השתיים, ובאנגלית זה משנה מילה.",
    a:"ב-{a} יש a כמו ב-app, וב-{b} יש u כמו ב-umbrella. בעברית נוטים לשמוע אותן אותו דבר."
  };
  const RAW = `
ths|think|לחשוב|sink|כיור
ths|thick|עבה|sick|חולה
ths|thank|להודות|sank|שקע
ths|path|שביל|pass|לעבור
ths|mouth|פה|mouse|עכבר
ths|math|מתמטיקה|mass|מסה
tht|three|שלוש|tree|עץ
tht|thin|דק|tin|פח
tht|thought|חשב|taught|לימד
tht|bath|אמבטיה|bat|עטלף
thf|three|שלוש|free|חופשי
thf|thin|דק|fin|סנפיר
thf|thank|להודות|frank|גלוי לב
thd|they|הם|day|יום
thd|then|אז|den|מאורה
thd|though|אף על פי ש|dough|בצק
wv|west|מערב|vest|אפוד
wv|wine|יין|vine|גפן
wv|wet|רטוב|vet|וטרינר
wv|worse|גרוע יותר|verse|בית שיר
wv|wail|ליילל|veil|רעלה
rl|right|ימין, נכון|light|אור
rl|rock|סלע|lock|מנעול
rl|read|לקרוא|lead|להוביל
rl|row|שורה|low|נמוך
rl|rice|אורז|lice|כינים
rl|rate|קצב|late|מאוחר
rl|fry|לטגן|fly|לעוף
rl|pray|להתפלל|play|לשחק
rl|grass|דשא|glass|כוס
rl|crowd|קהל|cloud|ענן
pb|pat|ללטף|bat|עטלף
pb|pig|חזיר|big|גדול
pb|pack|לארוז|back|גב
pb|park|פארק|bark|לנבוח
pb|pull|למשוך|bull|שור
pb|pie|פשטידה|buy|לקנות
pb|peach|אפרסק|beach|חוף
pb|pear|אגס|bear|דוב
pb|cap|כובע מצחייה|cab|מונית
shch|ship|ספינה|chip|צ׳יפס
shch|shoe|נעל|chew|ללעוס
shch|sheep|כבשה|cheap|זול
shch|shin|שוק|chin|סנטר
shch|wash|לשטוף|watch|שעון, לצפות
shch|cash|מזומן|catch|לתפוס
chj|cheap|זול|jeep|ג׳יפ
chj|choke|להיחנק|joke|בדיחה
chj|chunk|גוש|junk|זבל
chj|rich|עשיר|ridge|רכס
chj|batch|מנה, אצווה|badge|תג
h0|hair|שיער|air|אוויר
h0|hat|כובע|at|ב-, אצל
h0|heat|חום|eat|לאכול
h0|hit|להכות|it|זה
h0|hand|יד|and|ו-
h0|hill|גבעה|ill|חולה
h0|high|גבוה|eye|עין
ng|sing|לשיר|sin|חטא
ng|thing|דבר|thin|דק
ng|long|ארוך|lawn|מדשאה
ng|wing|כנף|win|לנצח
ng|song|שיר|son|בן
ng|bang|לדפוק|ban|לאסור
sz|bus|אוטובוס|buzz|זמזום
sz|rice|אורז|rise|לעלות
sz|price|מחיר|prize|פרס
sz|ice|קרח|eyes|עיניים
sz|sue|לתבוע|zoo|גן חיות
fv|very|מאוד|ferry|מעבורת
fv|vine|גפן|fine|טוב, קנס
fv|vat|חבית|fat|שמן
fv|leave|לעזוב|leaf|עלה
fv|save|להציל|safe|בטוח
fv|vast|עצום|fast|מהיר
dt|bad|רע|bat|עטלף
dt|bed|מיטה|bet|הימור
dt|pig|חזיר|pick|לבחור
dt|bag|תיק|back|גב
dt|dog|כלב|dock|רציף
dt|lid|מכסה|lit|הודלק
dt|cab|מונית|cap|כובע מצחייה
dt|seed|זרע|seat|מושב
dt|rope|חבל|robe|חלוק
dt|wide|רחב|white|לבן
i|ship|ספינה|sheep|כבשה
i|sit|לשבת|seat|מושב
i|bit|קצת|beat|לנצח
i|live|לגור|leave|לעזוב
i|fill|למלא|feel|להרגיש
i|hill|גבעה|heal|לרפא
i|slip|להחליק|sleep|לישון
i|chip|צ׳יפס|cheap|זול
u|full|מלא|fool|טיפש
u|pull|למשוך|pool|בריכה
e|bad|רע|bed|מיטה
e|bat|עטלף|bet|הימור
e|sat|ישב|set|סט
e|had|היה לו|head|ראש
e|beg|להתחנן|bag|תיק
e|man|איש|men|גברים
a|cap|כובע מצחייה|cup|כוס
a|hat|כובע|hut|בקתה
a|ran|רץ|run|לרוץ
a|back|גב|buck|דולר, זכר איל
a|cat|חתול|cut|לחתוך
a|bat|עטלף|but|אבל
  `;
  const have = (list, p) => list.some(x => (x.a === p.a && x.b === p.b) || (x.a === p.b && x.b === p.a));
  const out = (window.MORE_EXTRA_PAIRS = window.MORE_EXTRA_PAIRS || []), M = (window.MORE_SENT_HE = window.MORE_SENT_HE || {});
  RAW.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    const [cls, a, ah, b, bh] = l.split("|");
    const p = {a, ah, b, bh, note: CLASS_NOTE[cls].replace(/\{a\}/g, a).replace(/\{b\}/g, b), pron: cls};
    if (cls === "rl" && (a === "read" || b === "read")) p.noHear = false;
    if (!have(out, p)) out.push(p);
    if (!M[a.toLowerCase()]) M[a.toLowerCase()] = ah; if (!M[b.toLowerCase()]) M[b.toLowerCase()] = bh;
  });
})();
;
/* ---- js/data/intonation-lessons.js ---- */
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
;
/* ---- js/data/mini-numbers.js ---- */
/* mini-numbers.js: שלב 6.8. שיעור "איך קוראים מספרים, תאריכים וקיצורים". נכנס ל-window.MINI_LESSONS (נקרא ב-js/18z-mini-lessons.js).
   שורה = [מה כתוב, איך קוראים (גם מה שמושמע), טעות 1, טעות 2, הערה בעברית]. החידון: רואים את הכתוב ובוחרים איך קוראים אותו. */
window.MINI_LESSONS = (window.MINI_LESSONS || []).concat([
 {id:"numbers", e:"🔢", he:"איך קוראים מספרים, שעות ותאריכים", ask:"איך קוראים את זה באנגלית?",
  intro:"באנגלית לא קוראים 1st \"אחד-סט\". לכל מספר סידורי יש מילה משלו. גם שעות, מחירים, שנים וקיצורים נקראים בדרך קבועה. כאן מתרגלים את הדרכים הקבועות.",
  rows:[
   ["1st","first","one","oneth","המספר הסידורי הראשון: first."],
   ["2nd","second","twoth","two","השני: second."],
   ["3rd","third","threeth","three","השלישי: third."],
   ["4th","fourth","four","fourd","מ-4 מוסיפים th: fourth."],
   ["5th","fifth","five","fiveth","שימי לב: fifth, לא fiveth."],
   ["12th","twelfth","twelveth","twelve","twelve הופך ל-twelfth."],
   ["21st","twenty-first","twenty-one","two-first","עשרות כרגיל, ובסוף מספר סידורי."],
   ["30th","thirtieth","thirty","thirtyth","thirty הופך ל-thirtieth."],
   ["May 5","May fifth","May five","May fiver","בתאריך קוראים מספר סידורי: fifth."],
   ["July 4th","July fourth","July four","July forty","4th נקרא fourth."],
   ["3:30","three thirty","three three","thirty three","שעה ואז דקות: three thirty."],
   ["7:15","seven fifteen","seven five","fifteen seven","קוראים את השעה ואחריה את הדקות."],
   ["9:45","nine forty-five","nine four five","forty-five nine","שעה ואז הדקות: nine forty-five."],
   ["6:00","six o'clock","six clock","six oh","שעה עגולה: o'clock."],
   ["$5.50","five dollars fifty","five point fifty dollars","fifty-five dollars","דולרים ואז סנטים, בלי המילה point."],
   ["$12","twelve dollars","dollar twelve","twelve dollar","קוראים את המספר ואז dollars."],
   ["20%","twenty percent","twenty per cents","percent twenty","אחוז נקרא percent."],
   ["1990","nineteen ninety","nineteen nine zero","one nine ninety","שנים קוראים בשני חלקים: nineteen ninety."],
   ["2005","two thousand five","two hundred five","two zero zero five","מ-2000 עד 2009 אומרים two thousand ואז המספר."],
   ["2024","twenty twenty-four","twenty two four","two hundred twenty-four","אחרי 2010 קוראים בשני חלקים: twenty twenty-four."],
   ["Mr. Cohen","mister Cohen","miss Cohen","master Cohen","Mr. נקרא mister."],
   ["Mrs. Levi","missus Levi","mars Levi","mister Levi","Mrs. נקרא missus."],
   ["Dr. Dan","doctor Dan","dr Dan","director Dan","Dr. נקרא doctor."],
   ["7 a.m.","seven in the morning","seven in the evening","seven at night","a.m. הוא לפני הצהריים."],
   ["7 p.m.","seven in the evening","seven in the morning","seven at noon","p.m. הוא אחרי הצהריים."],
   ["5 kg","five kilograms","five kilos grams","five kings","kg נקרא kilogram."],
   ["10 cm","ten centimeters","ten santimeters","ten cementers","cm נקרא centimeter."],
   ["3 km","three kilometers","three kilos","three kinds","km נקרא kilometer."],
   ["e.g.","for example","every time","and so on","e.g. פירושו \"למשל\"."],
   ["etc.","and so on","every time","for example","etc. פירושו \"וכן הלאה\"."]
  ]}
]);
;
/* ---- js/data/mini-false-friends.js ---- */
/* mini-false-friends.js: שלב 5.4. "חברים מטעים": מילים באנגלית שנראות כמו מילה שמוכרת בעברית אבל פירושן שונה. נכנס ל-window.MINI_LESSONS.
   שורה = [המילה (מושמעת), הפירוש הנכון, הטעות המוכרת מהעברית, פירוש אחר שגוי, הערה].
   הפירושים נכתבו לפי ידע כללי ולא מול מילון מודפס: כדאי שתמר תעבור עליהם. נטען אחרי mini-numbers.js. */
window.MINI_LESSONS = (window.MINI_LESSONS || []).concat([
 {id:"falsefriends", e:"🪤", he:"חברים מטעים", sayShow:true, ask:"מה הפירוש הנכון?",
  intro:"יש מילים באנגלית שנשמעות כמו מילה בעברית, אבל פירושן אחר. אפשר ליפול בפח. כאן רואים את המילים האלה ולומדים את הפירוש האמיתי.",
  rows:[
   ["actual","אמיתי, ממש","אקטואלי (של היום)","מהיר","actual אומר \"אמיתי\". כדי לומר \"אקטואלי\" אומרים current."],
   ["eventually","בסופו של דבר","אולי","מיד","eventually הוא \"לבסוף\", לא \"אולי\". \"אולי\" באנגלית הוא maybe."],
   ["sensible","הגיוני, שקול","רגיש","מוזר","רגיש באנגלית הוא sensitive. sensible הוא אדם שחושב נכון."],
   ["sympathetic","מבין ומזדהה עם הצער","סימפטי (נחמד)","שונא","סימפטי באנגלית הוא nice או friendly."],
   ["fabric","בד","מפעל","תפר","מפעל באנגלית הוא factory. fabric הוא החומר של הבגד."],
   ["gymnasium","אולם ספורט","בית ספר תיכון","חדר מורים","בעברית גימנסיה היא בית ספר. באנגלית זה אולם להתעמלות, ובקיצור gym."],
   ["terrific","נהדר","נורא","מפחיד","terrific הוא דבר טוב מאוד. נורא הוא terrible."],
   ["prospect","סיכוי, אפשרות","חוברת פרסום","תחנה","בעברית פרוספקט הוא עלון. באנגלית זה סיכוי, למשל a job prospect."],
   ["argument","ויכוח, וגם טיעון","רק טיעון (בלי ריב)","הסכמה","argument יכול להיות גם ויכוח כועס, ולא רק טיעון."],
   ["novel","רומן, ספר סיפורת","נובלה קצרה","מילון","novel הוא ספר סיפורת ארוך."]
  ]}
]);
;
/* ---- js/data/station-word-patches.js ---- */
/* תיקוני תחנות (15.11.2026):
   1. WORD_PATCH: מילים שחזרו בין תחנות (בעיקר בין "זוגות תנועות" לבין "שתי אותיות תנועה") מוחלפות במילים חדשות.
      מבנה: { מזהה-שלב: { מילה-ישנה: [מילה-חדשה, פירוש] } }.
   2. MORE_PIC: תמונות למילים של התחנות החדשות, כדי שמשחקי הזיכרון והבנייה יעבדו גם שם. */
window.WORD_PATCH = {
  /* עולם 4 - שתי אותיות תנועה: המילים שכבר למדו בתחנת "זוגות תנועות" מוחלפות במילים ארוכות ועשירות יותר */
  ee:{ eat:["queen","מלכה"], see:["sweet","מתוק"], bee:["street","רחוב"], feet:["speed","מהירות"], sea:["cheese","גבינה"], tea:["wheel","גלגל"], leaf:["steam","אדים"], seed:["cream","שמנת"] },
  ai:{ aim:["chain","שרשרת"], aid:["plain","פשוט, מישור"], rain:["trail","שביל"], tail:["faint","חלש, להתעלף"], mail:["spray","ריסוס, לרסס"], wait:["clay","חימר"], day:["pray","להתפלל"], say:["stray","תועה, משוטט"] },
  oa:{ oak:["coast","חוף"], oat:["roast","לצלות, צלי"], boat:["throat","גרון"], coat:["bowl","קערה"], goat:["blow","לנשוף"], road:["flow","לזרום"], soap:["glow","לזהור"], loaf:["crow","עורב"], foam:["tiptoe","ללכת על קצות האצבעות"] },
  igh:{ high:["fright","בהלה"], night:["slight","קל, מועט"], light:["tonight","הלילה"], right:["grind","לטחון"], sight:["remind","להזכיר"], tie:["blind","עיוור"], pie:["mild","עדין, מתון"], lie:["tried","ניסה"], sigh:["fried","מטוגן"] },
  oo:{ moon:["broom","מטאטא"], zoo:["goose","אווז"], food:["igloo","איגלו"], room:["school","בית ספר"], cool:["noodle","אטרייה"], pool:["shoot","לירות, לצלם"], book:["roof","גג"], look:["smooth","חלק"], cook:["stood","עמד"], foot:["shook","ניער"], wood:["brook","נחל קטן"], boot:["crook","נוכל"], good:["wooden","עשוי עץ"], hook:["bloom","פריחה, לפרוח"] },
  /* מילים בודדות שחזרו בין שני שלבים */
  ng:{ fox:["tax","מס"], six:["fix","לתקן"] },
  ck:{ cup:["rack","מדף"] },
  cg:{ ice:["dance","ריקוד"] },
  ph:{ phone:["paragraph","פסקה"], elephant:["phantom","רוח רפאים"] },
  open:{ robot:["hero","גיבור","ˈhe·ro"], music:["yoga","יוגה","ˈyo·ga"], tulip:["video","וידאו","ˈvi·de·o"], bonus:["menu","תפריט","ˈme·nu"] },
  r2b:{ cats:["frost","כפור"], boxes:["plant","צמח"], gifts:["stand","לעמוד"] },
  ful:{ kindness:["hopeless","חסר תקווה","ˈhope·less"], sadness:["fearless","חסר פחד","ˈfear·less"], darkness:["loudly","בקול רם","ˈloud·ly"], illness:["boldly","באומץ","ˈbold·ly"] },
  schwa:{ lemon:["vanilla","וניל"] },
  stress:{ banana:["guitar","גיטרה"], pencil:["police","משטרה"], table:["window","חלון"], hamburger:["tomorrow","מחר"] }
};

/* משפטים ופסקאות של שתי תחנות התנועות (זוגות תנועות, ושתי אותיות תנועה), בנויים מחדש:
   כל מילה מרכזית במשפט מכילה צמד תנועות שכבר למדו בתחנה (או שמות עם צמד: Jean, Dean, Kay...).
   רק מילות הדקדוק הכי קטנות (the, a, is, in, to, it...) נשארות. בלי Mom, Tom, pet, sat וכדומה.
   נבדק אוטומטית בסקריפט check_sent.py. */
window.SENT_REWRITE = Object.assign(window.SENT_REWRITE || {}, {
  pv0:{
    reads:[["a goat in a boat","עז בסירה"],["rain on the road","גשם על הכביש"],["Jean can eat a leaf.","ג׳ין יכולה לאכול עלה."],["Dean can see a seal.","דין יכול לראות כלב ים."],["Pay Gail for the soap.","שלמי לגייל על הסבון."]],
    para:[["Jean has a goat.","לג׳ין יש עז."],["The goat is in a boat.","העז בתוך סירה."],["The boat is on the sea.","הסירה על הים."],["Rain, rain, rain!","גשם, גשם, גשם!"],["The goat can eat a leaf in the rain.","העז יכולה לאכול עלה בגשם."],["Jean sees the seal. The day is neat!","ג׳ין רואה את כלב הים. היום מסודר!"]]
  },
  pai:{
    reads:[["a pail of rain","דלי של גשם"],["Gail paid the maid.","גייל שילמה לעוזרת הבית."],["The maid laid a nail on the rail.","עוזרת הבית הניחה מסמר על המעקה."],["Gail can wait for the mail.","גייל יכולה לחכות לדואר."],["Aim at the nail, Gail.","כווני אל המסמר, גייל."]],
    para:[["Gail is a maid.","גייל היא עוזרת בית."],["Gail has a pail and a nail.","לגייל יש דלי ומסמר."],["The mail is on the rail.","הדואר על המעקה."],["Gail can not wait.","גייל לא יכולה לחכות."],["Gail laid the mail in the pail.","גייל הניחה את הדואר בדלי."],["The pail can not fail!","הדלי לא יכול להיכשל!"]]
  },
  pay:{
    reads:[["a day in May","יום במאי"],["Kay may say yay.","קיי אולי תגיד יי."],["Ray can pay the maid.","ריי יכול לשלם לעוזרת הבית."],["Pay for the hay.","שלמי על החציר."],["Lay the hay on the way.","הניחי את החציר בדרך."]],
    para:[["Ray has a jay.","לריי יש ג׳אי."],["The jay can say, Ray, Ray!","הג׳אי יודע להגיד: ריי, ריי!"],["The jay lay on the hay.","הג׳אי שכב על החציר."],["It is a day in May.","זה יום במאי."],["Ray and the jay play on the bay.","ריי והג׳אי משחקים על המפרץ."],["Yay, yay, yay!","יי, יי, יי!"]]
  },
  pee:{
    reads:[["a bee on a seed","דבורה על זרע"],["Dean can keep the eel.","דין יכול לשמור את הצלופח."],["Lee can feed the deer.","לי יכולה להאכיל את האייל."],["Meet Pete in a week.","היפגשי עם פיט בעוד שבוע."],["Pete can peel a beet.","פיט יודע לקלף סלק."]],
    para:[["Pete has a jeep.","לפיט יש ג׳יפ."],["Lee can see the jeep.","לי יכולה לראות את הג׳יפ."],["A deer is in the way.","אייל נמצא בדרך."],["Beep, beep!","ביפ, ביפ!"],["The deer can see Pete.","האייל יכול לראות את פיט."],["Pete and Lee feed the deer a beet.","פיט ולי מאכילים את האייל בסלק."]]
  },
  pea:{
    reads:[["a leaf on the sea","עלה על הים"],["Jean can eat meat.","ג׳ין יכולה לאכול בשר."],["Dean can beat the team.","דין יכול לנצח את הקבוצה."],["Lee can heal the seal.","לי יכולה לרפא את כלב הים."],["The seat is neat.","המושב מסודר."]],
    para:[["Jean is at the sea.","ג׳ין נמצאת בים."],["A seal sees Jean.","כלב ים רואה את ג׳ין."],["Jean has meat and tea.","לג׳ין יש בשר ותה."],["The seal can eat the meat.","כלב הים יכול לאכול את הבשר."],["Jean can leap on a seat.","ג׳ין יכולה לקפוץ על מושב."],["The seal and Jean meet each week.","כלב הים וג׳ין נפגשים בכל שבוע."]]
  },
  poa:{
    reads:[["a goat in a coat","עז במעיל"],["Joan can soak the loaf.","ג׳ואן יכולה להשרות את הכיכר."],["The toad can roam on the road.","הקרפדה יכולה לשוטט על הכביש."],["Joan has a goal.","לג׳ואן יש מטרה."],["Keep the soap in the boat.","שמרי את הסבון בסירה."]],
    para:[["Joan has a goat.","לג׳ואן יש עז."],["The goat has a coat.","לעז יש מעיל."],["Joan and the goat sail a boat.","ג׳ואן והעז מפליגות בסירה."],["The goat can eat oats.","העז יכולה לאכול שיבולת שועל."],["Joan can soak the oats.","ג׳ואן יכולה להשרות את השיבולת שועל."],["The goat can roam on the road.","העז יכולה לשוטט על הכביש."]]
  },
  pigh:{
    reads:[["a pie at night","פשטידה בלילה"],["I sigh at night.","אני נאנחת בלילה."],["Dean can tie the sail.","דין יכול לקשור את המפרש."],["Is it right?","זה נכון?"],["The light is on at night.","האור דולק בלילה."]],
    para:[["Dean has a pie.","לדין יש פשטידה."],["It is night.","עכשיו לילה."],["The light is on.","האור דולק."],["Dean might eat the pie.","אולי דין יאכל את הפשטידה."],["A bee sees the pie.","דבורה רואה את הפשטידה."],["The bee and Dean fight for the pie!","הדבורה ודין נלחמים על הפשטידה!"]]
  },
  poom:{
    reads:[["a hoop in the room","חישוק בחדר"],["The moon is cool.","הירח קריר."],["Soon it is noon.","בקרוב יהיה צהריים."],["Lee can zoom to the zoo.","לי יכולה לדהור אל גן החיות."],["Oops! The boot is in the pool!","אופס! המגף בבריכה!"]],
    para:[["Lee has a hoop.","ללי יש חישוק."],["The hoop can zoom on the road.","החישוק יכול לדהור על הכביש."],["Zoom, zoom, zoom!","זום, זום, זום!"],["The hoop is in the pool.","החישוק בבריכה."],["Lee has a tool and food.","ללי יש כלי עבודה ואוכל."],["Soon Lee can eat at noon.","בקרוב לי יכולה לאכול בצהריים."]]
  },
  poob:{
    reads:[["a good book","ספר טוב"],["Look at the moon.","תסתכלי על הירח."],["Lee can cook food.","לי יכולה לבשל אוכל."],["Ray took the wool.","ריי לקח את הצמר."],["The foot is in the boot.","כף הרגל במגף."]],
    para:[["Dean took a good book.","דין לקח ספר טוב."],["He is in the room.","הוא בחדר."],["Lee can cook good food.","לי יכולה לבשל אוכל טוב."],["Lee took a look at Dean.","לי הציצה בדין."],["Dean can hook the wool.","דין יכול לתפוס את הצמר בקרס."],["Dean and Lee look at the moon.","דין ולי מסתכלים על הירח."]]
  },
  pr:{
    reads:[["a jeep in the rain","ג׳יפ בגשם"],["Joan can eat a pie at night.","ג׳ואן יכולה לאכול פשטידה בלילה."],["Look at the moon and the sea.","תסתכלי על הירח ועל הים."],["Dean has a boat and a coat.","לדין יש סירה ומעיל."],["Kay may keep a good book.","קיי אולי תשמור ספר טוב."]],
    para:[["Joan and Dean go to the sea.","ג׳ואן ודין הולכים לים."],["It is a cool day.","זה יום קריר."],["Joan and Dean sail in a boat.","ג׳ואן ודין מפליגים בסירה."],["Joan sees a seal.","ג׳ואן רואה כלב ים."],["Dean can eat a pie.","דין יכול לאכול פשטידה."],["It is a good day!","זה יום טוב!"]]
  },
  /* עולם 4: שתי אותיות תנועה */
  ee:{
    reads:[["a clean sheet","סדין נקי"],["a peach and a pea","אפרסק ואפונה"],["Pete can sweep.","פיט יודע לטאטא."],["The seal can leap.","כלב הים יודע לקפוץ."],["Keep the heat in.","שמרי את החום בפנים."]],
    para:[["Lee has a seal, Squeak.","ללי יש כלב ים, סקוויק."],["Squeak is a sweet seal.","סקוויק הוא כלב ים מתוק."],["Each week, Lee feeds Squeak a meal.","בכל שבוע, לי מאכילה את סקוויק בארוחה."],["Squeak can eat each peach.","סקוויק יכול לאכול כל אפרסק."],["Squeak can sleep in the heat.","סקוויק יכול לישון בחום."],["Lee peeks at Squeak. Sweet seal!","לי מציצה בסקוויק. איזה כלב ים מתוק!"]]
  },
  ai:{
    reads:[["a pail of rain","דלי של גשם"],["a day in May","יום במאי"],["Gail may stay.","גייל אולי תישאר."],["The rain is gray.","הגשם אפור."],["Ray paid for the bait.","ריי שילם על הפיתיון."]],
    para:[["Gail and Ray sail on the bay.","גייל וריי שטים במפרץ."],["Ray has bait in a pail.","לריי יש פיתיון בדלי."],["Gail stays by the sail.","גייל נשארת ליד המפרש."],["Ray can wait. Wait, wait, wait!","ריי יכול לחכות. לחכות, לחכות, לחכות!"],["The rain is on the bay.","הגשם על המפרץ."],["Gail and Ray play on the bay.","גייל וריי משחקים על המפרץ."]]
  },
  oa:{
    reads:[["a toad on a road","קרפדה על כביש"],["a row of boats","שורה של סירות"],["Joan can row.","ג׳ואן יודעת לחתור."],["The crow is slow.","העורב איטי."],["Do not moan, Joe!","אל תתבכיין, ג׳ו!"]],
    para:[["Joan has a toad, Bo.","לג׳ואן יש קרפדה, בו."],["Bo can croak.","בו יודע לקרקר."],["Joan and Bo row a boat.","ג׳ואן ובו חותרים בסירה."],["A crow is on the boat.","עורב על הסירה."],["Bo croaks at the crow.","בו מקרקר על העורב."],["Go, Bo, go!","קדימה, בו, קדימה!"]]
  },
  igh:{
    reads:[["a tight tie","עניבה הדוקה"],["a mild night","לילה נעים"],["Dean is right.","דין צודק."],["Do not fight, Kay!","אל תריבי, קיי!"],["The day is mild.","היום נעים, לא חם ולא קר."]],
    para:[["It is night.","עכשיו לילה."],["Dean has a fright.","דין נבהל."],["Is it a deer? Is it a bee?","האם זה אייל? האם זו דבורה?"],["Lee can find the light.","לי יכולה למצוא את האור."],["The light is bright.","האור בהיר."],["Dean sighs, and Lee is kind.","דין נאנח, ולי נחמדה."]]
  },
  oo:{
    reads:[["a hoop in the pool","חישוק בבריכה"],["a good book","ספר טוב"],["Look at the moon.","תסתכלי על הירח."],["The moose is cool.","האייל הוא מגניב."],["Boo! Lee can hoot.","בו! לי יודעת לצעוק הוו."]],
    para:[["Dean has a goose, Zoom.","לדין יש אווז, זום."],["Zoom is on the roof.","זום על הגג."],["Dean has a broom.","לדין יש מטאטא."],["Shoo, Zoom, shoo!","שו, זום, שו!"],["Zoom can swoop to Dean.","זום יודע לצלול אל דין."],["Dean and Zoom are cool.","דין וזום מגניבים."]]
  },
  ew:{
    reads:[["a few new clues","כמה רמזים חדשים"],["a blue statue","פסל כחול"],["Sue knew it.","סו ידעה את זה."],["Andrew can rescue Lee.","אנדרו יכול להציל את לי."],["Sue can chew the stew.","סו יודעת ללעוס את התבשיל."]],
    para:[["It is Tuesday.","היום יום שלישי."],["Andrew and Sue go to the zoo.","אנדרו וסו הולכים לגן החיות."],["Sue sees a newt in a pool.","סו רואה טריטון בבריכה."],["Andrew: Is it true?","אנדרו: זה נכון?"],["Sue: It is a newt. I knew it!","סו: זה טריטון. ידעתי!"],["Andrew and Sue are in the news!","אנדרו וסו בחדשות!"]]
  },
  r4:{
    reads:[["a goat on a road","עז על כביש"],["a hook and a coat","וו ומעיל"],["Joan paints the boat.","ג׳ואן צובעת את הסירה."],["The crow flew to the roof.","העורב עף לגג."],["Keep the boat in the sea.","שמרי את הסירה בים."]],
    para:[["Dean and Joan go to the beach.","דין וג׳ואן הולכים לחוף."],["They see a goat by the road.","הם רואים עז ליד הכביש."],["The goat chews on a weed.","העז לועסת עשב שוטה."],["Joan feeds the goat a few oats.","ג׳ואן מאכילה את העז בקצת שיבולת שועל."],["The goat bleats.","העז פועה."],["Dean and Joan play on the beach.","דין וג׳ואן משחקים בחוף."]]
  }
});

/* צליל פר-מילה: בשלב oo הצמד קצר (אֻ) במילים האלה. ברירת המחדל של השלב היא אוּ ארוכה */
window.WSND_PATCH = {
  /* שלב הכפלת אות: הסיומת ed נשמעת ט או ד, לא "אֶד" */
  dbl:{ stopped:{e:"שקטה",d:"ט"}, clapped:{e:"שקטה",d:"ט"}, chopped:{e:"שקטה",d:"ט"}, planned:{e:"שקטה",d:"ד"}, hugged:{e:"שקטה",d:"ד"} },
  kn:{ comb:{o:"ארוכה, כמו ב-home"} },
  oo:{ stood:{oo:"אֻ קצרה"}, shook:{oo:"אֻ קצרה"}, brook:{oo:"אֻ קצרה"}, crook:{oo:"אֻ קצרה"}, wooden:{oo:"אֻ קצרה"} }
};

/* פירושים למילים שבמשפטים החדשים (לחיצה על מילה) */
Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {
  stays:"נשארת, נשאר", boats:"סירות", sighs:"נאנח, נאנחת", swoop:"לצלול (כמו ציפור)", clues:"רמזים",
  smallest:"הכי קטן", brightest:"הכי בהיר", needle:"מחט", hammer:"פטיש", papers:"ניירות",
  dan:"דן", lets:"נותן, מניח", wigs:"פאות", don:"דון", russ:"ראס", shep:"שפ", shuts:"סוגר", chuck:"צ׳אק", thank:"להודות", gong:"גונג", ding:"דינג", dong:"דונג", stan:"סטן", ken:"קן", pups:"גורים", cups:"כוסות", yummy:"טעים", pretty:"יפה",
  plate:"צלחת", hopes:"מקווה", tunes:"מנגינות", carl:"קארל", sorts:"ממיין", perches:"מתיישבת על ענף או מוט", boils:"רותח"
});

/* תמונות למילים (אימוג'י). המשחק מוסיף רק מילה שעוד אין לה תמונה, ואימוג'י שעוד לא בשימוש */
Object.assign(window.MORE_PIC = window.MORE_PIC || {}, {
  /* זוגות תנועות */
  bee:["🐝","pee"], feet:["👣","pee"], seed:["🌱","pee"],
  sea:["🌊","pea"], meat:["🥩","pea"],
  pail:["🪣","pai"], hay:["🌾","pay"],
  food:["🍲","poom"], zoo:["🦁","poom"], room:["🛋️","poom"], boot:["🥾","poom"], pool:["🏊","poom"], tool:["🔧","poom"],
  foot:["🦶","poob"], wood:["🪵","poob"], hook:["🪝","poob"], wool:["🧶","poob"],
  /* שתי אותיות תנועה */
  queen:["👑","ee"], street:["🛣️","ee"], cheese:["🧀","ee"], wheel:["🛞","ee"], steam:["♨️","ee"], beach:["🏖️","ee"], teeth:["🦷","ee"], dream:["💭","ee"], sleep:["😴","ee"], green:["💚","ee"],
  chain:["⛓️","ai"], clay:["🏺","ai"], spray:["🧴","ai"], paint:["🎨","ai"], tray:["🍽️","ai"], brain:["🧠","ai"], pray:["🙏","ai"],
  roast:["🍗","oa"], bowl:["🥣","oa"], show:["🎭","oa"],
  fright:["😱","igh"], fried:["🍳","igh"], flight:["🛫","igh"],
  school:["🏫","oo"], noodle:["🍜","oo"], broom:["🧹","oo"], roof:["🏠","oo"], cookie:["🍪","oo"], football:["⚽","oo"], brook:["🏞️","oo"], bloom:["🌸","oo"], igloo:["🏔️","oo"]
});
;
/* ---- js/data/station-words-added.js ---- */
/* מילים שנוספו לשלבי הקריאה (15.11.2026): עוד כ-4 בכל שלב, בלי מילים שקיימות בשלב אחר, ובלי חפיפה לאוצר המילים המתקדם.
   כל מילה נבדקה אוטומטית מול החוק של השלב שלה. פריט: [מילה, פירוש] או [מילה, פירוש, הברות]. */
window.WORD_ADD = {
 a:[["tab", "לשונית"], ["lad", "נער"], ["rag", "סמרטוט"], ["ash", "אפר"]],
 e:[["jet", "מטוס סילון"], ["led", "הוביל"], ["bet", "הימור"], ["elk", "איל"]],
 i:[["gig", "הופעה"], ["jig", "ריקוד קצר"], ["bib", "סינר תינוק"], ["wit", "שנינות"]],
 o:[["cob", "קלח תירס"], ["jog", "לרוץ בקלות"], ["nod", "להנהן"], ["rob", "לשדוד"]],
 u:[["bud", "ניצן"], ["mug", "ספל"], ["tug", "למשוך"], ["dug", "חפר"]],
 pai:[["hail", "ברד"], ["wail", "ליילל"], ["vain", "לשווא"]],
 pee:[["heel", "עקב"], ["keen", "להוט"], ["seek", "לחפש"], ["weep", "לבכות"]],
 pea:[["peak", "פסגה"], ["beak", "מקור"], ["lean", "רזה"], ["heap", "ערימה"]],
 poa:[["foal", "סייח"], ["loan", "הלוואה"], ["soak", "להשרות"], ["moan", "לגנוח"]],
 pigh:[["die", "למות"], ["lied", "שיקר"], ["pies", "פשטידות"], ["ties", "עניבות"]],
 poom:[["boom", "בום"], ["hoop", "חישוק"], ["loop", "לולאה"], ["hoot", "הוו, צעקה של ינשוף"]],
 poob:[["woof", "נביחה"], ["hoof", "פרסה"]],
 ff:[["fuss", "מהומה"], ["huff", "לנשוף"], ["mass", "המון"], ["sill", "אדן"]],
 ck:[["dock", "רציף"], ["tack", "סיכה"], ["tuck", "לתחוב"], ["peck", "לנקר"]],
 sh:[["shelf", "מדף"], ["shift", "משמרת"], ["lash", "ריס, להצליף"], ["bush", "שיח"]],
 ch:[["latch", "בריח"], ["hatch", "לבקוע"], ["ditch", "תעלה"], ["crunch", "ללעוס בקול"]],
 th:[["whim", "גחמה"], ["then", "אז"], ["thing", "דבר"], ["than", "מאשר"]],
 ng:[["gang", "כנופיה"], ["honk", "לצפור"], ["rank", "דרגה"], ["dunk", "לטבול"]],
 bl1:[["stem", "גבעול"], ["clip", "מהדק"], ["slam", "לטרוק"], ["trim", "לקצץ"]],
 bl2:[["pump", "משאבה"], ["dump", "מזבלה"], ["vest", "אפוד"], ["gust", "משב רוח"]],
 bl3:[["strut", "ללכת בהתנשאות"], ["throb", "לפעום"], ["thrill", "ריגוש"], ["shred", "לגזור"]],
 s:[["kisses", "נשיקות"], ["bushes", "שיחים"], ["lunches", "ארוחות צהריים"]],
 ae:[["flame", "להבה"], ["shape", "צורה"], ["frame", "מסגרת"], ["crane", "עגור"]],
 ie:[["bride", "כלה"], ["drive", "לנהוג"], ["stripe", "פס"], ["shine", "לזרוח"]],
 oe:[["robe", "חלוק"], ["drone", "רחפן"], ["quote", "ציטוט"], ["throne", "כס מלכות"]],
 ue:[["delete", "למחוק"], ["extreme", "קיצוני"], ["complete", "להשלים"], ["compete", "להתחרות"]],
 cg:[["center", "מרכז"], ["circle", "מעגל"], ["cell", "תא"], ["germ", "חיידק"]],
 y2:[["bunny", "ארנבון", "ˈbun·ny"], ["daisy", "חרצית", "ˈdai·sy"], ["tummy", "בטן", "ˈtum·my"], ["ugly", "מכוער", "ˈug·ly"]],
 open:[["taco", "טאקו", "ˈta·co"], ["judo", "ג׳ודו", "ˈju·do"], ["kilo", "קילו", "ˈki·lo"], ["radio", "רדיו", "ˈra·di·o"]],
 ee:[["cheek", "לחי"], ["screen", "מסך"], ["creek", "נחל"], ["freeze", "לקפוא"]],
 ai:[["braid", "צמה"], ["drain", "לנקז"], ["grain", "דגן"], ["praise", "לשבח"]],
 oa:[["pillow", "כרית"], ["yellow", "צהוב"], ["elbow", "מרפק"], ["shadow", "צל"]],
 igh:[["delight", "עונג"], ["twilight", "דמדומים"], ["midnight", "חצות"], ["mighty", "אדיר"]],
 oo:[["cartoon", "סרט מצויר"], ["raccoon", "דביבון"], ["tattoo", "קעקוע"], ["bamboo", "במבוק"]],
 ew:[["jewel", "תכשיט"], ["curfew", "עוצר"], ["value", "ערך"], ["cashew", "קשיו"]],
 ar:[["harm", "נזק"], ["spark", "ניצוץ"], ["chart", "תרשים"], ["market", "שוק"]],
 or:[["sort", "למיין"], ["forest", "יער"], ["orbit", "מסלול"]],
 er:[["nerve", "עצב"], ["verb", "פועל"], ["curl", "תלתל"], ["chirp", "ציוץ"]],
 oi:[["destroy", "להרוס"], ["employ", "להעסיק"], ["enjoy", "ליהנות"], ["avoid", "להימנע"]],
 ou:[["mouth", "פה"], ["south", "דרום"], ["scout", "צופה"], ["sound", "צליל"]],
 aw:[["claw", "טופר"], ["sauce", "רוטב"], ["haunt", "לרדוף"], ["launch", "לשגר"]],
 air:[["bare", "חשוף"], ["hare", "ארנב בר"], ["spare", "פנוי, רזרבי"], ["airport", "שדה תעופה"]],
 ed:[["visited", "ביקר"], ["melted", "נמס"], ["tasted", "טעם"], ["pushed", "דחף"]],
 ing:[["reading", "קורא"], ["painting", "מצייר"], ["waiting", "מחכה"], ["growing", "גדל"]],
 dbl:[["chatting", "משוחח"], ["winning", "מנצח"], ["skipping", "מדלג"], ["tapping", "מקיש"]],
 erest:[["strongest", "הכי חזק"], ["youngest", "הכי צעיר"], ["brighter", "בהיר יותר"], ["cheaper", "זול יותר"]],
 le:[["cable", "כבל", "ˈca·ble"], ["castle", "טירה", "ˈcas·tle"], ["double", "כפול", "ˈdou·ble"], ["handle", "ידית", "ˈhan·dle"]],
 pre:[["rewrite", "לכתוב מחדש", "re·ˈwrite"], ["rebuild", "לבנות מחדש", "re·ˈbuild"], ["unwrap", "לפתוח אריזה", "un·ˈwrap"], ["reload", "לטעון מחדש", "re·ˈload"]],
 ful:[["harmless", "לא מזיק", "ˈharm·less"], ["softly", "ברכות", "ˈsoft·ly"], ["joyful", "שמח", "ˈjoy·ful"], ["playful", "שובב", "ˈplay·ful"]],
 syl1:[["pocket", "כיס", "ˈpoc·ket"], ["rocket", "טיל", "ˈroc·ket"], ["ticket", "כרטיס", "ˈtic·ket"], ["bucket", "דלי", "ˈbuc·ket"]],
 syl2:[["frozen", "קפוא", "ˈfro·zen"], ["total", "סכום", "ˈto·tal"], ["tuna", "טונה", "ˈtu·na"], ["moment", "רגע", "ˈmo·ment"]],
 schwa:[["support", "תמיכה", "°sup·ˈport"], ["lesson", "שיעור", "ˈles·°son"], ["alive", "חי", "°a·ˈlive"], ["attack", "התקפה", "°at·ˈtack"]],
 stress:[["invite", "להזמין", "in·ˈvite"], ["repeat", "לחזור", "re·ˈpeat"], ["perhaps", "אולי", "per·ˈhaps"], ["surprise", "הפתעה", "sur·ˈprise"]],
 long:[["dangerous", "מסוכן", "ˈdan·ger·ous"], ["celebrate", "לחגוג", "ˈcel·e·brate"], ["vegetable", "ירק", "ˈveg·e·ta·ble"], ["calendar", "לוח שנה", "ˈcal·en·dar"]],
 kn:[["comb", "מסרק"], ["knack", "כישרון, טריק"], ["knuckle", "פרק אצבע"], ["wrinkle", "קמט"]],
 gh:[["neigh", "לצהול"], ["almond", "שקד"], ["salmon", "סלמון"]],
 ph:[["phase", "שלב"], ["triumph", "ניצחון", "ˈtri·umph"], ["telephone", "טלפון", "ˈtel·e·phone"], ["pamphlet", "עלון", "ˈpam·phlet"]],
 ea2:[["wealth", "עושר"], ["dread", "פחד"], ["breath", "נשימה"], ["meant", "התכוון"]],
 wa:[["wand", "שרביט"], ["wander", "לשוטט"], ["swat", "להכות זבוב"], ["worst", "הכי גרוע"]],
 ture:[["culture", "תרבות", "ˈcul·ture"], ["lecture", "הרצאה", "ˈlec·ture"], ["language", "שפה", "ˈlan·guage"], ["feature", "מאפיין", "ˈfea·ture"]],
 tion:[["portion", "מנה", "ˈpor·tion"], ["question", "שאלה", "ˈques·tion"], ["tension", "מתח", "ˈten·sion"], ["condition", "תנאי", "con·ˈdi·tion"]]
};
;
/* ---- js/data/sentences-vowel-stations.js ---- */
/* משפטים ופסקאות בנויים מחדש לתחנות התנועות הנוספות (15.11.2026): e קסומה (a_e, i_e, o_e, u_e) ו-r וצלילים מיוחדים (ar, or, er, oi, ou, aw, air).
   כל מילה מרכזית מכילה את הצליל של השלב, או צליל מתחנת תנועות קודמת (זוגות תנועות, e קסומה). נשארות רק מילות הדקדוק הקטנות.
   נבדק אוטומטית בסקריפט check_sent.py. תחנות של עיצורים, סיומות, הברות ואותיות שקטות נשארות כפי שהיו: המשפטים שם משתמשים בצליל התחנה ובצלילים מוקדמים. */
Object.assign(window.SENT_REWRITE = window.SENT_REWRITE || {}, {
  /* ===== עולם 3: e קסומה ===== */
  ae:{
    reads:[["a cake on a plate","עוגה על צלחת"],["a lake and a gate","אגם ושער"],["Jake can bake a cake.","ג׳ייק יכול לאפות עוגה."],["Kate is late.","קייט מאחרת."],["Dave can race to the lake.","דייב יכול לרוץ מרוץ אל האגם."]],
    para:[["Jake has a cake.","לג׳ייק יש עוגה."],["The cake is on a plate.","העוגה על צלחת."],["Kate and Jake / race to the lake.","קייט וג׳ייק רצים אל האגם."],["Jake is late.","ג׳ייק מאחר."],["Kate can wave.","קייט יכולה לנופף."],["The cake is safe!","העוגה בטוחה!"]]
  },
  ie:{
    reads:[["a bike by the line","אופניים ליד הקו"],["a white kite","עפיפון לבן"],["Mike can ride a bike.","מייק יכול לרכוב על אופניים."],["The time is five.","השעה חמש."],["Mike can hide the kite.","מייק יכול להסתיר את העפיפון."]],
    para:[["Mike has a kite.","למייק יש עפיפון."],["The kite is white.","העפיפון לבן."],["Mike can ride a bike / to the lake.","מייק יכול לרכוב על אופניים אל האגם."],["The kite is high.","העפיפון גבוה."],["Mike likes the kite.","מייק אוהב את העפיפון."],["It is a nice time!","זה זמן נעים!"]]
  },
  oe:{
    reads:[["a bone and a rope","עצם וחבל"],["a rose in a vase","ורד באגרטל"],["Joe can note the code.","ג׳ו יכול לרשום את הקוד."],["Jo hopes for a cake.","ג׳ו מקווה לעוגה."],["The stone is at home.","האבן בבית."]],
    para:[["Joe has a bone.","לג׳ו יש עצם."],["The bone is at home.","העצם בבית."],["A mole is in a hole.","חפרפרת בתוך חור."],["The mole sees the bone.","החפרפרת רואה את העצם."],["Joe hopes / the bone is safe.","ג׳ו מקווה שהעצם בטוחה."],["The bone is Joe's!","העצם של ג׳ו!"]]
  },
  ue:{
    reads:[["a cube and a tube","קובייה וצינור"],["a cute mule","פרד חמוד"],["Pete can use the flute.","פיט יכול להשתמש בחליל."],["These are huge.","אלה ענקיים."],["Luke can tune the flute.","לוק יכול לכוון את החליל."]],
    para:[["Pete has a flute.","לפיט יש חליל."],["The flute is cute.","החליל חמוד."],["Pete can tune the flute.","פיט יכול לכוון את החליל."],["Luke can use the flute.","לוק יכול להשתמש בחליל."],["These tunes are neat.","המנגינות האלה מסודרות."],["A cute tune!","מנגינה חמודה!"]]
  },
  r3:{
    reads:[["a cake and a kite","עוגה ועפיפון"],["a rose and a cube","ורד וקובייה"],["Jake can bake a cake.","ג׳ייק יכול לאפות עוגה."],["Mike can ride a bike.","מייק יכול לרכוב על אופניים."],["Pete can use a flute.","פיט יכול להשתמש בחליל."]],
    para:[["Jake and Mike go to the lake.","ג׳ייק ומייק הולכים אל האגם."],["Jake can bake a cake.","ג׳ייק יכול לאפות עוגה."],["Mike has a kite.","למייק יש עפיפון."],["Pete has a flute.","לפיט יש חליל."],["The kite is high.","העפיפון גבוה."],["It is a nice time!","זה זמן נעים!"]]
  },
  /* ===== עולם 5: r וצלילים מיוחדים ===== */
  ar:{
    reads:[["a car in the yard","מכונית בחצר"],["a dark barn","אסם חשוך"],["Mark can park the car.","מארק יכול להחנות את המכונית."],["The shark is far.","הכריש רחוק."],["Carl can start the cart.","קארל יכול להניע את העגלה."]],
    para:[["Mark has a farm.","למארק יש חווה."],["The farm has a barn.","בחווה יש אסם."],["A cart is in the yard.","עגלה בחצר."],["Mark and Carl start the cart.","מארק וקארל מניעים את העגלה."],["The cart can go far.","העגלה יכולה להגיע רחוק."],["It is a smart farm!","זו חווה חכמה!"]]
  },
  or:{
    reads:[["a fork and a horn","מזלג וקרן"],["a short storm","סערה קצרה"],["Norm can sort the corn.","נורם יכול למיין את התירס."],["The horse is on the porch.","הסוס על המרפסת."],["The forest is north.","היער בצפון."]],
    para:[["Norm has a horse.","לנורם יש סוס."],["The horse is in the barn.","הסוס באסם."],["A storm is in the north.","סערה בצפון."],["The storm is short.","הסערה קצרה."],["Norm and the horse / go to the forest.","נורם והסוס הולכים אל היער."],["Norm sorts the corn.","נורם ממיין את התירס."]]
  },
  er:{
    reads:[["a bird on a perch","ציפור על מוט"],["a girl in a skirt","ילדה בחצאית"],["The nurse has a purse.","לאחות יש ארנק."],["The bird can chirp.","הציפור יכולה לצייץ."],["Kurt can stir the corn.","קורט יכול לערבב את התירס."]],
    para:[["A girl has a bird.","לילדה יש ציפור."],["The bird can chirp.","הציפור יכולה לצייץ."],["The girl has a skirt.","לילדה יש חצאית."],["The bird perches on her arm.","הציפור מתיישבת על זרועה."],["The girl feeds the bird corn.","הילדה מאכילה את הציפור בתירס."],["The girl and the bird / are smart!","הילדה והציפור חכמות!"]]
  },
  oi:{
    reads:[["a coin in the soil","מטבע באדמה"],["a boy and a toy","ילד וצעצוע"],["Roy can join the team.","רוי יכול להצטרף לקבוצה."],["Joy can enjoy the toy.","ג׳וי יכולה ליהנות מהצעצוע."],["The oil boils.","השמן רותח."]],
    para:[["Roy has a coin.","לרוי יש מטבע."],["The coin is in the soil.","המטבע באדמה."],["Joy can point to the coin.","ג׳וי יכולה להצביע על המטבע."],["Roy and Joy join in.","רוי וג׳וי מצטרפים."],["They enjoy the toy boat.","הם נהנים מסירת הצעצוע."],["It is a joy!","זו שמחה!"]]
  },
  ou:{
    reads:[["a cow in a house","פרה בבית"],["a brown mouse","עכבר חום"],["The owl can howl.","הינשוף יכול לייל."],["The clown is loud.","הליצן רועש."],["The crown is round.","הכתר עגול."]],
    para:[["An owl is in the house.","ינשוף בבית."],["A mouse is in the house.","עכבר בבית."],["The owl can howl.","הינשוף יכול לייל."],["The noise is loud.","הרעש חזק."],["The owl sees the mouse.","הינשוף רואה את העכבר."],["The mouse goes out now!","העכבר יוצא עכשיו!"]]
  },
  aw:{
    reads:[["a claw on the lawn","טופר על הדשא"],["a small hawk","נץ קטן"],["Paul can draw a paw.","פול יכול לצייר כף רגל של חיה."],["The wall is tall.","הקיר גבוה."],["Paul can talk.","פול יכול לדבר."]],
    para:[["Paul sees a hawk.","פול רואה נץ."],["The hawk is on the wall.","הנץ על הקיר."],["The wall is tall.","הקיר גבוה."],["Paul can draw the hawk.","פול יכול לצייר את הנץ."],["The hawk has a claw.","לנץ יש טופר."],["Paul can talk to the hawk.","פול יכול לדבר עם הנץ."]]
  },
  air:{
    reads:[["a pair of chairs","זוג כיסאות"],["a bear in the air","דוב באוויר"],["Clare can share a pear.","קלייר יכולה לחלוק אגס."],["The hare is rare.","הארנבת נדירה."],["Clare can care for the bear.","קלייר יכולה לטפל בדוב."]],
    para:[["Clare has a bear.","לקלייר יש דוב."],["The bear has a chair.","לדוב יש כיסא."],["Clare and the bear / share a pear.","קלייר והדוב חולקים אגס."],["The bear can stare.","הדוב יכול לבהות."],["Clare can care for the bear.","קלייר יכולה לטפל בדוב."],["A rare pair!","זוג נדיר!"]]
  },
  r5:{
    reads:[["a car and a horse","מכונית וסוס"],["a bird in the yard","ציפור בחצר"],["Roy can count the corn.","רוי יכול לספור את התירס."],["The owl is on the wall.","הינשוף על הקיר."],["Clare can share the pear.","קלייר יכולה לחלוק את האגס."]],
    para:[["Mark and Clare go to the farm.","מארק וקלייר הולכים אל החווה."],["A horse is in the barn.","סוס באסם."],["A cow is in the yard.","פרה בחצר."],["A bird is on the wall.","ציפור על הקיר."],["Roy has a coin.","לרוי יש מטבע."],["Clare and Mark share a pear.","קלייר ומארק חולקים אגס."]]
  }
});

/* הסרת "Mom" ושמות רגילים (Tom) משלב "מילים שזוכרים 2" בתחנת שתי אותיות תנועה */
Object.assign(window.SENT_REWRITE, {
  heart2:{
    reads:[["one blue glove","כפפה כחולה אחת"],["two of them","שניים מהם"],["Come in! said Dean.","״תיכנס!״ אמר דין."],["Who has some milk?","למי יש קצת חלב?"],["Does the dog love the cat?","האם הכלב אוהב את החתול?"]],
    para:[["Once, Jean lost a glove.","פעם אחת, ג׳ין איבדה כפפה."],["Jean looked in her room, but the glove was gone.","ג׳ין חיפשה בחדר שלה, אבל הכפפה נעלמה."],["Who took my glove? said Jean.","״מי לקח את הכפפה שלי?״ אמרה ג׳ין."],["Dean said: Come and look by the front door.","דין אמר: בוא תסתכל ליד דלת הכניסה."],["There was the glove, under the dog!","שם הייתה הכפפה, מתחת לכלב!"],["The dog loves the glove too!","גם הכלב אוהב את הכפפה!"]]
  }
});
