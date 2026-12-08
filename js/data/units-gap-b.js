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
