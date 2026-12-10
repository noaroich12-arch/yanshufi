/* js/bundle-1-3.js: חבילה אוטומטית מ-tools/build_bundle.py. לא לערוך כאן, עורכים את קבצי המקור ומריצים שוב. */
;
/* ---- js/data/sentences-short-vowel-stations.js ---- */
/* משפטים ופסקאות בנויים מחדש לתחנות של תנועות קצרות, צמדי עיצורים וצירופי עיצורים (15.11.2026).
   כל מילה מרכזית במשפט היא מילה של הצליל של השלב עצמו (כולל שמות עם אותו צליל, כמו Shep או Hank); נשארות רק מילות הדקדוק הקטנות.
   נבדק אוטומטית בסקריפט check_sent_strict.py. */
Object.assign(window.SENT_REWRITE = window.SENT_REWRITE || {}, {
  /* ===== עולם 0: תנועות קצרות ===== */
  a:{
    reads:[["a fat cat","חתול שמן"],["a bad rat","עכברוש רע"],["Sam has a hat.","לסם יש כובע."],["Dad can tap a pan.","אבא יכול להקיש על מחבת."],["Pam and Dan ran at a van.","פאם ודן רצו אל טנדר."]],
    para:[["Sam has a cat.","לסם יש חתול."],["The cat sat on a mat.","החתול ישב על שטיחון."],["The cat is fat and sad.","החתול שמן ועצוב."],["Pam has a pan and a bag.","לפאם יש מחבת ותיק."],["Sam and Pam pat the cat.","סם ופאם מלטפים את החתול."],["The cat naps on a bag.","החתול נם על תיק."]]
  },
  e:{
    reads:[["a red hen","תרנגולת אדומה"],["ten wet men","עשרה גברים רטובים"],["Ben has a pen.","לבן יש עט."],["Meg can set the net.","מג יכולה להניח את הרשת."],["Ted and Jen let the hen get wet.","טד וג׳ן נתנו לתרנגולת להירטב."]],
    para:[["Meg has a hen.","למג יש תרנגולת."],["The hen is on ten eggs.","התרנגולת על עשר ביצים."],["Ben and Ted get a net.","בן וטד מביאים רשת."],["The hen gets wet.","התרנגולת נרטבת."],["Jen lets the hen rest.","ג׳ן נותנת לתרנגולת לנוח."],["The hen is well.","התרנגולת בריאה."]]
  },
  i:{
    reads:[["a big pig","חזיר גדול"],["six kids in wigs","שישה ילדים בפאות"],["Jim can zip a kit.","ג׳ים יכול לרכוס ערכה."],["Tim did dig.","טים חפר."],["Kim and Bill dip a fig.","קים וביל טובלים תאנה."]],
    para:[["Jim has a big pig.","לג׳ים יש חזיר גדול."],["The pig is in a pit.","החזיר בתוך בור."],["Kim and Jim dig in the pit.","קים וג׳ים חופרים בבור."],["The pig did win!","החזיר ניצח!"],["Tim has a wig and a kit.","לטים יש פאה וערכה."],["The pig is a hit!","החזיר הוא להיט!"]]
  },
  o:{
    reads:[["a hot pot","סיר חם"],["a dog on a log","כלב על בול עץ"],["Bob can mop.","בוב יכול לשטוף."],["Tom and Don hop on top.","טום ודון קופצים למעלה."],["The fox got a job.","השועל קיבל עבודה."]],
    para:[["Bob has a dog.","לבוב יש כלב."],["The dog hops on a log.","הכלב קופץ על בול עץ."],["Bob has a hot pot.","לבוב יש סיר חם."],["The dog got on top.","הכלב עלה למעלה."],["Tom and Bob mop the box.","טום ובוב שוטפים את הקופסה."],["The fox is not on the log.","השועל לא על בול העץ."]]
  },
  u:{
    reads:[["a bug in a cup","חרק בכוס"],["a bus in the mud","אוטובוס בבוץ"],["Gus can run.","גאס יכול לרוץ."],["Russ has a bun.","לראס יש לחמנייה."],["The cub can hug a pup.","הגור יכול לחבק גור כלבים."]],
    para:[["Gus has a pup.","לגאס יש גור."],["The pup runs in the sun.","הגור רץ בשמש."],["The pup jumps in the mud.","הגור קופץ בבוץ."],["Gus has a tub.","לגאס יש אמבט."],["Gus and the pup hug.","גאס והגור מתחבקים."],["The pup is up!","הגור על הרגליים!"]]
  },
  r1:{
    reads:[["a cat and a pig","חתול וחזיר"],["a red hen and a dog","תרנגולת אדומה וכלב"],["Sam can sit on a bus.","סם יכול לשבת על אוטובוס."],["Meg has a big hat.","למג יש כובע גדול."],["Bob and Tim run in the sun.","בוב וטים רצים בשמש."]],
    para:[["Sam and Meg get a pet.","סם ומג מקבלים חיית מחמד."],["The pet is a dog.","חיית המחמד היא כלב."],["The dog can run and hop.","הכלב יכול לרוץ ולקפוץ."],["Tim has a big bun.","לטים יש לחמנייה גדולה."],["The dog gets the bun.","הכלב מקבל את הלחמנייה."],["The dog is not sad.","הכלב לא עצוב."]]
  },
  /* ===== עולם 1: צמדי עיצורים ===== */
  ff:{
    reads:[["a bell on a hill","פעמון על גבעה"],["a doll and a puff","בובה ונפיחה"],["Bill will tell Jill.","ביל יספר לג׳יל."],["The boss can sell a doll.","הבוס יכול למכור בובה."],["Jill will fill the well.","ג׳יל תמלא את הבאר."]],
    para:[["Bill has a bell.","לביל יש פעמון."],["The bell is off.","הפעמון כבוי."],["Bill will sell the bell.","ביל ימכור את הפעמון."],["Jill will miss the bell.","ג׳יל תתגעגע לפעמון."],["Bill will kiss Jill.","ביל ינשק את ג׳יל."],["Well, well, well!","טוב, טוב, טוב!"]]
  },
  ck:{
    reads:[["a duck on a rock","ברווז על סלע"],["a sock and a sack","גרב ושק"],["Rick can kick a sack.","ריק יכול לבעוט בשק."],["Nick can pick a tack.","ניק יכול להרים סיכה."],["The duck has a neck.","לברווז יש צוואר."]],
    para:[["Rick has a duck.","לריק יש ברווז."],["The duck is on a rock.","הברווז על סלע."],["The duck can peck.","הברווז יכול לנקר."],["Rick can kick a sack.","ריק יכול לבעוט בשק."],["The duck has a sock.","לברווז יש גרב."],["Luck, luck, luck!","מזל, מזל, מזל!"]]
  },
  sh:{
    reads:[["a fish in a dish","דג בצלחת"],["a shop and a shed","חנות וסככה"],["Shep can shut the shed.","שפ יכול לסגור את הסככה."],["Josh can wish.","ג׳וש יכול לבקש משאלה."],["The shop has a shell.","בחנות יש צדף."]],
    para:[["Shep has a fish.","לשפ יש דג."],["The fish is in a dish.","הדג בתוך צלחת."],["Shep has a shop.","לשפ יש חנות."],["The shop has a shelf.","בחנות יש מדף."],["Shep can rush to the shop.","שפ יכול למהר אל החנות."],["Shep shuts the shop.","שפ סוגר את החנות."]]
  },
  ch:{
    reads:[["a chick on a bench","אפרוח על ספסל"],["a chip and a chop","צ׳יפס וצלי"],["Chad can chat.","צ׳אד יכול לשוחח."],["Chuck has such a lunch.","לצ׳אק יש ארוחת צהריים כזאת."],["The rich witch has a patch.","למכשפה העשירה יש טלאי."]],
    para:[["Chad has a chick.","לצ׳אד יש אפרוח."],["The chick is on a bench.","האפרוח על ספסל."],["Chad has a lunch.","לצ׳אד יש ארוחת צהריים."],["The chick can munch.","האפרוח יכול ללעוס."],["Chad and the chick chat.","צ׳אד והאפרוח משוחחים."],["Such a rich lunch!","איזו ארוחת צהריים עשירה!"]]
  },
  th:{
    reads:[["a thin moth","עש דק"],["a bath and a path","אמבטיה ושביל"],["That thing is thin.","הדבר הזה דק."],["Seth is in the bath.","סת' באמבטיה."],["Then Beth has math.","ואז לבת' יש חשבון."]],
    para:[["Seth has a moth.","לסת' יש עש."],["The moth is thin.","העש דק."],["The moth is on the path.","העש על השביל."],["Then Seth has a bath.","ואז סת' מתרחץ."],["Beth is with Seth.","בת' עם סת'."],["That is the thing!","זה הדבר!"]]
  },
  ng:{
    reads:[["a ring and a king","טבעת ומלך"],["a long song","שיר ארוך"],["The king can sing.","המלך יכול לשיר."],["Hank can hang the wing.","הנק יכול לתלות את הכנף."],["Thank the king.","תודה למלך."]],
    para:[["The king has a ring.","למלך יש טבעת."],["The king can sing a song.","המלך יכול לשיר שיר."],["The song is long.","השיר ארוך."],["Hank can bang a gong.","הנק יכול להכות בגונג."],["The king can thank Hank.","המלך יכול להודות להנק."],["Ding, dong, ding!","דינג, דונג, דינג!"]]
  },
  r2:{
    reads:[["a fish on a rock","דג על סלע"],["a king and a duck","מלך וברווז"],["Chad can sing.","צ׳אד יכול לשיר."],["Shep has a bell.","לשפ יש פעמון."],["Beth will tell Jill.","בת' תספר לג׳יל."]],
    para:[["Shep and Chad go to the shop.","שפ וצ׳אד הולכים לחנות."],["Shep has a bell.","לשפ יש פעמון."],["Chad has a ring.","לצ׳אד יש טבעת."],["A duck is on the bench.","ברווז על הספסל."],["Beth and Jill sing a song.","בת' וג׳יל שרות שיר."],["The king has a thick lunch.","למלך יש ארוחת צהריים עבה."]]
  },
  /* ===== עולם 2: צירופי עיצורים ===== */
  bl1:{
    reads:[["a frog on a flag","צפרדע על דגל"],["a crab and a drum","סרטן ותוף"],["Fred can clap and swim.","פרד יכול למחוא כפיים ולשחות."],["Brad has a plan.","לברד יש תוכנית."],["The frog can step and skip.","הצפרדע יכולה לצעוד ולדלג."]],
    para:[["Fred has a frog.","לפרד יש צפרדע."],["The frog can swim.","הצפרדע יכולה לשחות."],["The frog is on a flag.","הצפרדע על דגל."],["Brad can clap and stop.","בראד יכול למחוא כפיים ולעצור."],["The frog can trip a crab.","הצפרדע יכולה להכשיל סרטן."],["Fred and Brad grin.","פרד וברד מחייכים."]]
  },
  bl2:{
    reads:[["a tent and a lamp","אוהל ומנורה"],["a nest in the sand","קן בחול"],["Hank can jump and bend.","הנק יכול לקפוץ ולכופף."],["The best camp has a pond.","במחנה הטוב ביותר יש בריכה."],["Kent has a gift.","לקנט יש מתנה."]],
    para:[["Kent has a tent.","לקנט יש אוהל."],["The tent is on the sand.","האוהל על החול."],["Kent has a lamp.","לקנט יש מנורה."],["Kent can jump in the pond.","קנט יכול לקפוץ לבריכה."],["A nest is in the tent.","קן בתוך האוהל."],["It is the best camp!","זה המחנה הכי טוב!"]]
  },
  bl3:{
    reads:[["a strap and a string","רצועה וחוט"],["a splash and a scrap","ניתז ופסולת"],["Stan can strum.","סטן יכול לפרוט."],["Scrub the scrap.","שפשף את הפסולת."],["A shrimp can sprint.","שרימפס יכול לרוץ מהר."]],
    para:[["Stan has a string.","לסטן יש חוט."],["The string is on a strap.","החוט על רצועה."],["Stan can strum the string.","סטן יכול לפרוט על החוט."],["A shrimp can splash.","שרימפס יכול להתיז."],["The splash is strong.","ההתזה חזקה."],["Stan can sprint!","סטן יכול לרוץ מהר!"]]
  },
  s:{
    reads:[["cats and dogs","חתולים וכלבים"],["pigs and hens","חזירים ותרנגולות"],["Ken runs and Meg jumps.","קן רץ ומג קופצת."],["Ben sits and Jen naps.","בן יושב וג׳ן נמה."],["Gus hugs the pups.","גאס מחבק את הגורים."]],
    para:[["Pam has hats.","לפאם יש כובעים."],["Ken has cups.","לקן יש כוסות."],["Meg has dogs and cats.","למג יש כלבים וחתולים."],["Ben runs.","בן רץ."],["Jen jumps.","ג׳ן קופצת."],["Gus hugs the pups.","גאס מחבק את הגורים."]]
  },
  r2b:{
    reads:[["a tent and a flag","אוהל ודגל"],["a frog in a pond","צפרדע בבריכה"],["Fred can jump.","פרד יכול לקפוץ."],["Kent has a lamp.","לקנט יש מנורה."],["Stan can swim in the pond.","סטן יכול לשחות בבריכה."]],
    para:[["Fred and Stan go to a camp.","פרד וסטן הולכים למחנה."],["Fred has a tent.","לפרד יש אוהל."],["Stan has a lamp.","לסטן יש מנורה."],["A frog is in the pond.","צפרדע בבריכה."],["Fred can jump and swim.","פרד יכול לקפוץ ולשחות."],["It is the best camp!","זה המחנה הכי טוב!"]]
  },
  /* ===== עולם 3: c ו-g רכות, y בסוף מילה ארוכה ===== */
  cg:{
    reads:[["a cage and a gem","כלוב ואבן חן"],["rice and mice","אורז ועכברים"],["The city has a nice fence.","בעיר יש גדר נחמדה."],["The judge can dance.","השופט יכול לרקוד."],["A huge face!","פנים ענקיות!"]],
    para:[["Grace has mice.","לגרייס יש עכברים."],["The mice are in a cage.","העכברים בתוך כלוב."],["The mice race in the cage.","העכברים רצים בכלוב."],["Grace has rice.","לגרייס יש אורז."],["The mice dance.","העכברים רוקדים."],["It is a nice city!","זו עיר נחמדה!"]]
  },
  y2:{
    reads:[["a happy bunny","ארנבון שמח"],["a funny puppy","גור מצחיק"],["The baby is lucky.","התינוק בר מזל."],["The candy is yummy.","הממתק טעים."],["The messy puppy has a tummy.","לגור המבולגן יש בטן."]],
    para:[["A bunny is happy.","ארנבון שמח."],["The bunny has a daisy.","לארנבון יש חרצית."],["The daisy is pretty.","החרצית יפה."],["The bunny has candy.","לארנבון יש ממתק."],["The candy is yummy.","הממתק טעים."],["The bunny is funny!","הארנבון מצחיק!"]]
  }
});
;
/* ---- js/data/sentences-ending-stations.js ---- */
/* משפטים ופסקאות בנויים מחדש לתחנות הסיומות, ההברות והאותיות השקטות (עולמות 6, 7, 8), 15.11.2026.
   כל מילה מרכזית במשפט היא מילה של התחנה עצמה (או שם); נשארות רק מילות הדקדוק הקטנות.
   נבדק אוטומטית בסקריפט check_sent_strict.py. */
Object.assign(window.SENT_REWRITE = window.SENT_REWRITE || {}, {
  /* ===== עולם 3: y בסוף מילה קצרה, ותנועה בסוף הברה ===== */
  y1:{
    reads:[["a shy spy","מרגל ביישן"],["a sly fly","זבוב ערמומי"],["Why cry?","למה לבכות?"],["Try, try, try!","נסה, נסה, נסה!"],["My sky is dry.","השמיים שלי יבשים."]],
    para:[["A fly is in the sky.","זבוב בשמיים."],["The fly is shy.","הזבוב ביישן."],["A spy can try to fly.","מרגל יכול לנסות לעוף."],["Why cry?","למה לבכות?"],["My fly is sly.","הזבוב שלי ערמומי."],["Try, try, try!","נסו, נסו, נסו!"]]
  },
  open:{
    reads:[["Go, go, go!","קדימה, קדימה, קדימה!"],["No, no, no!","לא, לא, לא!"],["He and she go solo.","הוא והיא הולכים לבד."],["Hi, hero!","היי, גיבור!"],["a taco, a kilo, a radio","טאקו, קילו, רדיו"]],
    para:[["Hi, hero!","היי, גיבור!"],["The hero has a taco.","לגיבור יש טאקו."],["He has a radio.","יש לו רדיו."],["She has a kilo.","יש לה קילו."],["We go solo.","אנחנו הולכים לבד."],["Judo, judo, judo!","ג׳ודו, ג׳ודו, ג׳ודו!"]]
  },
  /* ===== עולם 6: סיומות ותחיליות ===== */
  ed:{
    reads:[["Pam jumped.","פאם קפצה."],["Ben kicked and helped.","בן בעט ועזר."],["Jill wished and waited.","ג׳יל איחלה והמתינה."],["Tim fixed and painted.","טים תיקן וצבע."],["Meg landed and rested.","מג נחתה ונחה."]],
    para:[["Pam jumped and landed.","פאם קפצה ונחתה."],["Ben kicked and rested.","בן בעט ונח."],["Jill waited and wished.","ג׳יל המתינה ואיחלה."],["Tim painted and fixed.","טים צבע ותיקן."],["Meg helped and played.","מג עזרה ושיחקה."],["They called and opened.","הם קראו ופתחו."]]
  },
  ing:{
    reads:[["Pam is jumping.","פאם קופצת."],["Ben is singing and playing.","בן שר ומשחק."],["Jill is eating and drinking.","ג׳יל אוכלת ושותה."],["Tim is fishing.","טים דג."],["Meg is resting and thinking.","מג נחה וחושבת."]],
    para:[["Pam is jumping and falling.","פאם קופצת ונופלת."],["Ben is kicking and going.","בן בועט והולך."],["Jill is ringing and crying.","ג׳יל מצלצלת ובוכה."],["Tim is walking and talking.","טים הולך ומדבר."],["Meg is helping and eating.","מג עוזרת ואוכלת."],["They are playing and singing.","הם משחקים ושרים."]]
  },
  dbl:{
    reads:[["Tim is sitting.","טים יושב."],["Ben is running and swimming.","בן רץ ושוחה."],["Meg is hopping.","מג קופצת."],["Jill is shopping and digging.","ג׳יל קונה וחופרת."],["Pam is getting bigger.","פאם נעשית גדולה יותר."]],
    para:[["Ben stopped running.","בן הפסיק לרוץ."],["Tim planned and hugged.","טים תכנן וחיבק."],["Meg clapped and chopped.","מג מחאה כפיים וקצצה."],["Jill is bigger and hotter.","ג׳יל גדולה וחמה יותר."],["Pam is sadder and wetter.","פאם עצובה ורטובה יותר."],["They are digging and shopping.","הם חופרים וקונים."]]
  },
  erest:{
    reads:[["Ben is taller.","בן גבוה יותר."],["Meg is the tallest.","מג היא הגבוהה ביותר."],["Jill is faster.","ג׳יל מהירה יותר."],["Tim is the fastest.","טים הוא המהיר ביותר."],["Pam is the smallest.","פאם היא הקטנה ביותר."]],
    para:[["Ben is bigger and taller.","בן גדול וגבוה יותר."],["Meg is darker and softer.","מג כהה ורכה יותר."],["Jill is the longest.","ג׳יל היא הארוכה ביותר."],["Tim is the strongest.","טים הוא החזק ביותר."],["Pam is the youngest.","פאם היא הצעירה ביותר."],["Ben is the brightest.","בן הוא הבהיר ביותר."]]
  },
  le:{
    reads:[["an apple on a table","תפוח על שולחן"],["a little turtle","צב קטן"],["a candle in a bottle","נר בבקבוק"],["Ben can handle the puzzle.","בן יכול להתמודד עם הפאזל."],["The eagle is on the castle.","הנשר על הטירה."]],
    para:[["Ben has an apple.","לבן יש תפוח."],["The apple is on a table.","התפוח על שולחן."],["A little turtle is on the table.","צב קטן על השולחן."],["Meg has a candle and a bottle.","למג יש נר ובקבוק."],["Tim has a puzzle and a needle.","לטים יש פאזל ומחט."],["The little castle is simple.","הטירה הקטנה פשוטה."]]
  },
  pre:{
    reads:[["Jill can unlock it.","ג׳יל יכולה לפתוח את המנעול."],["Ben can undo it.","בן יכול לבטל את זה."],["Meg can replay and redo.","מג יכולה לנגן שוב ולעשות שוב."],["Tim can unpack and unzip.","טים יכול לפרוק ולפתוח רוכסן."],["Pam can retell and refill.","פאם יכולה לספר מחדש ולמלא מחדש."]],
    para:[["Jill is unhappy.","ג׳יל אומללה."],["Ben is unkind.","בן לא נחמד."],["Jill can unlock and untie.","ג׳יל יכולה לפתוח מנעול ולפתוח קשר."],["Ben can redo and replay.","בן יכול לעשות שוב ולנגן שוב."],["Meg can repaint and rewrite.","מג יכולה לצבוע מחדש ולכתוב מחדש."],["It is unsafe to unpack.","לא בטוח לפרוק."]]
  },
  ful:{
    reads:[["Ben is helpful.","בן מועיל."],["Meg is careful.","מג זהירה."],["Jill is thankful.","ג׳יל אסירת תודה."],["Tim is careless.","טים רשלן."],["Pam is playful and joyful.","פאם שובבה ושמחה."]],
    para:[["Ben is helpful and careful.","בן מועיל וזהיר."],["Meg is thankful and joyful.","מג אסירת תודה ושמחה."],["Tim is careless.","טים רשלן."],["Jill is helpful and playful.","ג׳יל מועילה ושובבה."],["Pam is harmless.","פאם לא מזיקה."],["They are helpful and thankful.","הם מועילים ואסירי תודה."]]
  },
  r6:{
    reads:[["Ben is helpful.","בן מועיל."],["Tim jumped.","טים קפץ."],["Meg is singing.","מג שרה."],["Jill is taller.","ג׳יל גבוהה יותר."],["Pam can unlock it.","פאם יכולה לפתוח את זה."]],
    para:[["Ben jumped and landed.","בן קפץ ונחת."],["Meg is singing and playing.","מג שרה ומשחקת."],["Tim is taller and faster.","טים גבוה ומהיר יותר."],["Jill is careful and helpful.","ג׳יל זהירה ומועילה."],["Pam can unlock and unpack.","פאם יכולה לפתוח ולפרוק."],["They are thankful.","הם אסירי תודה."]]
  },
  /* ===== עולם 7: הברות ===== */
  syl1:{
    reads:[["a rabbit and a kitten","ארנב וחתלתול"],["a basket and a pocket","סל וכיס"],["a ticket and a rocket","כרטיס וטיל"],["Ben has a muffin and a napkin.","לבן יש מאפין ומפית."],["The dentist has a bucket.","לרופא השיניים יש דלי."]],
    para:[["Ben has a rabbit.","לבן יש ארנב."],["The rabbit is in a basket.","הארנב בתוך סל."],["Meg has a kitten.","למג יש חתלתול."],["The kitten has a ticket.","לחתלתול יש כרטיס."],["Tim has a hammer and a bucket.","לטים יש פטיש ודלי."],["It is a picnic at sunset.","זה פיקניק בשקיעה."]]
  },
  syl2:{
    reads:[["a robot and a tiger","רובוט ונמר"],["a pilot and a spider","טייס ועכביש"],["paper and a lemon","נייר ולימון"],["Ben has a wagon and a cabin.","לבן יש עגלה ובקתה."],["The student has seven papers.","לתלמיד יש שבעה ניירות."]],
    para:[["The tiger is in the river.","הנמר בנהר."],["The pilot has a robot.","לטייס יש רובוט."],["The robot has paper.","לרובוט יש נייר."],["Ben has a spider and a lemon.","לבן יש עכביש ולימון."],["The student has a wagon.","לתלמיד יש עגלה."],["The wagon is on the planet.","העגלה על כוכב הלכת."]]
  },
  schwa:{
    reads:[["a panda and a zebra","פנדה וזברה"],["a banana and a pizza","בננה ופיצה"],["a camera and a sofa","מצלמה וספה"],["The gorilla is alone.","הגורילה לבד."],["Ben has a pencil and a salad.","לבן יש עיפרון וסלט."]],
    para:[["The panda has a banana.","לפנדה יש בננה."],["The zebra has a camera.","לזברה יש מצלמה."],["The gorilla is on the sofa.","הגורילה על הספה."],["The animal is alone.","החיה לבד."],["Ben has pizza and salad.","לבן יש פיצה וסלט."],["It is a problem again.","זו בעיה שוב."]]
  },
  stress:{
    reads:[["a monkey and a doctor","קוף ורופא"],["a window and a garden","חלון וגינה"],["a hotel and a balloon","מלון ובלון"],["Ben has a computer and a guitar.","לבן יש מחשב וגיטרה."],["The doctor has a carrot.","לרופא יש גזר."]],
    para:[["The monkey has a balloon.","לקוף יש בלון."],["The doctor is at the hotel.","הרופא במלון."],["The hotel has a garden.","למלון יש גינה."],["The garden has a window.","לגינה יש חלון."],["The monkey is behind the window.","הקוף מאחורי החלון."],["Today is a surprise.","היום הוא הפתעה."]]
  },
  long:{
    reads:[["a kangaroo and a crocodile","קנגרו ותנין"],["an umbrella and a tomato","מטרייה ועגבנייה"],["a dinosaur and a helicopter","דינוזאור ומסוק"],["Ben has a hamburger and a potato.","לבן יש המבורגר ותפוח אדמה."],["The butterfly has a watermelon.","לפרפר יש אבטיח."]],
    para:[["The kangaroo has an umbrella.","לקנגרו יש מטרייה."],["The crocodile has a tomato.","לתנין יש עגבנייה."],["The dinosaur has a helicopter.","לדינוזאור יש מסוק."],["The butterfly is fantastic.","הפרפר נהדר."],["Ben has a watermelon and a potato.","לבן יש אבטיח ותפוח אדמה."],["It is a wonderful calendar.","זה לוח שנה נפלא."]]
  },
  r7:{
    reads:[["a rabbit and a robot","ארנב ורובוט"],["a banana and a window","בננה וחלון"],["a tiger and a kangaroo","נמר וקנגרו"],["Ben has a basket and a balloon.","לבן יש סל ובלון."],["The doctor has a camera.","לרופא יש מצלמה."]],
    para:[["The rabbit has a basket.","לארנב יש סל."],["The robot has a balloon.","לרובוט יש בלון."],["The tiger has a banana.","לנמר יש בננה."],["The kangaroo has an umbrella.","לקנגרו יש מטרייה."],["The doctor is at the hotel.","הרופא במלון."],["It is a wonderful picnic.","זה פיקניק נפלא."]]
  },
  /* ===== עולם 8: אותיות שקטות ומילים מתקדמות ===== */
  kn:{
    reads:[["a knee and a knot","ברך וקשר"],["a wrist and a thumb","שורש כף יד ואגודל"],["Ken can knit and knock.","קן יכול לסרוג ולדפוק."],["Wrap the lamb.","עטוף את הטלה."],["Climb and write.","טפס וכתוב."]],
    para:[["Ken has a knife.","לקן יש סכין."],["Ken can knit a knot.","קן יכול לסרוג קשר."],["Ken can wrap a lamb.","קן יכול לעטוף טלה."],["The lamb has a comb.","לטלה יש מסרק."],["Ken can climb and write.","קן יכול לטפס ולכתוב."],["The wrist is numb.","שורש כף היד קהה."]]
  },
  gh:{
    reads:[["a ghost and a calf","רוח רפאים ועגל"],["a sleigh and a palm","מזחלת וכף יד"],["The calf is calm.","העגל רגוע."],["Ben can weigh the salmon.","בן יכול לשקול את הסלמון."],["The ghost has an almond.","לרוח הרפאים יש שקד."]],
    para:[["The ghost has a calf.","לרוח הרפאים יש עגל."],["The calf is calm.","העגל רגוע."],["The ghost can weigh the almond.","רוח הרפאים יכולה לשקול את השקד."],["The sleigh has a salmon.","במזחלת יש סלמון."],["It is half an hour.","זה חצי שעה."],["The ghost is honest.","רוח הרפאים כנה."]]
  },
  ph:{
    reads:[["a dolphin and a trophy","דולפין וגביע"],["a photo and a graph","תמונה וגרף"],["a phrase and an alphabet","ביטוי ואלפבית"],["The dolphin can laugh.","הדולפין יכול לצחוק."],["Ben has a phantom and a pamphlet.","לבן יש רוח רפאים ועלון."]],
    para:[["The dolphin has a trophy.","לדולפין יש גביע."],["The trophy is tough.","הגביע קשוח."],["The graph is rough.","הגרף מחוספס."],["Ben has a photo of the dolphin.","לבן יש תמונה של הדולפין."],["The phrase is enough.","הביטוי מספיק."],["Phew!","אוף, איזו הקלה!"]]
  },
  ea2:{
    reads:[["bread and a feather","לחם ונוצה"],["a heavy head","ראש כבד"],["Ben is ready.","בן מוכן."],["The leather is heavy.","העור כבד."],["Health and wealth.","בריאות ועושר."]],
    para:[["Ben has bread.","לבן יש לחם."],["The bread is heavy.","הלחם כבד."],["Ben is ready.","בן מוכן."],["Ben has a feather and a thread.","לבן יש נוצה וחוט."],["The leather is heavy.","העור כבד."],["Ben has health instead of wealth.","לבן יש בריאות במקום עושר."]]
  },
  wa:{
    reads:[["a swan and a wasp","ברבור וצרעה"],["a wallet and a watch","ארנק ושעון"],["water and a swamp","מים וביצה"],["Ben can wash the watch.","בן יכול לשטוף את השעון."],["The worm is the worst.","התולעת היא הגרועה ביותר."]],
    para:[["The swan is in the water.","הברבור במים."],["The wasp is in the swamp.","הצרעה בביצה."],["Ben has a wallet and a watch.","לבן יש ארנק ושעון."],["Ben can wash the wallet.","בן יכול לשטוף את הארנק."],["The worm is worse.","התולעת גרועה יותר."],["Ben wants a wand.","בן רוצה שרביט."]]
  },
  ture:{
    reads:[["a picture and a package","תמונה וחבילה"],["a message and a village","הודעה וכפר"],["nature and culture","טבע ותרבות"],["Ben has a lecture and a picture.","לבן יש הרצאה ותמונה."],["The creature has luggage.","ליצור יש מזוודות."]],
    para:[["The picture is in the package.","התמונה בחבילה."],["The message is in the garbage.","ההודעה בזבל."],["Ben has a lecture on nature.","לבן יש הרצאה על טבע."],["The village has culture.","בכפר יש תרבות."],["The creature has luggage.","ליצור יש מזוודות."],["The future is a picture.","העתיד הוא תמונה."]]
  },
  tion:{
    reads:[["a station and a nation","תחנה ואומה"],["an action and a question","פעולה ושאלה"],["a portion and a section","מנה וחלק"],["Ben has a mission.","לבן יש משימה."],["The vacation has tension.","בחופשה יש מתח."]],
    para:[["The station has a question.","לתחנה יש שאלה."],["The nation has a mission.","לאומה יש משימה."],["Ben has a vacation.","לבן יש חופשה."],["The vacation has action.","בחופשה יש פעולה."],["The portion is a section.","המנה היא חלק."],["The television has fiction.","בטלוויזיה יש בדיון."]]
  },
  r8:{
    reads:[["a dolphin and a trophy","דולפין וגביע"],["a station and a picture","תחנה ותמונה"],["a knee and a wrist","ברך ושורש כף יד"],["The calf is calm.","העגל רגוע."],["Ben has bread and water.","לבן יש לחם ומים."]],
    para:[["Ken has a knife.","לקן יש סכין."],["The ghost has a trophy.","לרוח הרפאים יש גביע."],["The dolphin has a picture.","לדולפין יש תמונה."],["The station has a question.","לתחנה יש שאלה."],["Ben has bread and water.","לבן יש לחם ומים."],["The calf is calm.","העגל רגוע."]]
  }
});

/* הסרת "Mom" ו"איתו" מתחנות שאינן תחנת התנועות הקצרות (שם Mom היא מילה של התחנה) - שלב "מילים שזוכרים 1" */
Object.assign(window.SENT_REWRITE, {
  heart1:{
    reads:[["a cup of hot milk","כוס חלב חם"],["They are in the tent.","הם באוהל."],["What do you have?","מה יש לך?"],["Your hat was wet.","הכובע שלך היה רטוב."],["Beth said: Get in bed!","בת׳ אמרה: תיכנס למיטה!"]],
    para:[["Sam and Pam have a dog.","לסאם ולפאם יש כלב."],["The dog was in the pond.","הכלב היה בבריכה."],["What a mess!","איזה בלגן!"],["Beth said: Do you have a rag?","בת׳ אמרה: יש לכם סמרטוט?"],["They rub the dog with the rag.","הם משפשפים את הכלב עם הסמרטוט."],["Your dog is not wet, said Beth.","״הכלב שלכם כבר לא רטוב״, אמרה בת׳."]]
  }
});
/* סולם שלב o: "mom" מוחלפת ב-"mop" (גם בתחנת התנועות הקצרות לא נשארת "אמא") */
if (window.SENT_REWRITE.o) window.SENT_REWRITE.o.ladder = ["rat","rot","rob","mob","mop"];
;
/* ---- js/data/units-listening-ladders.js ---- */
/* שאלות הקשבה וסולמות מילים לכל 77 היחידות (16.11.2026, נבחרו ביד): בכל יחידה 4 שאלות הקשבה וסולם של 4 עד 6 שלבים.
   כל מילה עונה לחוק שהיחידה מלמדת, ורובן מילים חדשות שלא מופיעות ברשימה של אף יחידה ולא בשאלות של יחידה אחרת.
   יחידות חזרה (r1 ... r8) ויחידות מילים שזוכרים בעל פה משלבות בכוונה מילים מהעולם שלהן, כדי להשוות ביניהן.
   ביחידות של מילים ארוכות (הברות, סיומות, tion) הסולם מחליף בכל שלב חלק אחד (הברה, תחילית או סיומת). */
(function(){
  const S = window.SENT_REWRITE = window.SENT_REWRITE || {};
  const set = (id, o) => { S[id] = Object.assign(S[id] || {}, o); };
  Object.assign(window.MORE_SENT_HE = window.MORE_SENT_HE || {}, {"badly": "רע", "bail": "ערבות", "balm": "בלסם", "bind": "לקשור", "bray": "להשמיע קול של חמור", "brute": "אכזר", "cloak": "גלימה", "coax": "לפתות בעדינות", "cries": "בוכה", "curve": "עיקול", "damage": "נזק", "dies": "מת, מתה (עכשיו)", "dumb": "טיפש / אילם", "flare": "להבה", "fray": "להתפרם", "fries": "צ׳יפס", "gesture": "מחווה", "gladly": "בשמחה", "glare": "מבט זועם", "groan": "לגנוח בכאב", "hoist": "להרים", "known": "ידוע", "lark": "עפרוני", "lord": "אדון", "lute": "לאוטה", "madly": "בטירוף", "manage": "לנהל", "mansion": "אחוזה", "mark": "סימן", "nay": "לא (מילה ישנה)", "passion": "תשוקה", "pasture": "מרעה", "pension": "קצבה", "physical": "פיזי", "physics": "פיזיקה", "pleasure": "הנאה", "ply": "שכבה", "posture": "יציבה", "rind": "קליפה", "scoop": "כף גלידה", "skies": "שמיים", "spies": "מרגלים", "stool": "שרפרף", "swirl": "לסחרר", "third": "שלישי", "threat": "איום", "twirl": "להסתובב", "unfit": "לא כשיר", "unfold": "לפרוש", "unlike": "שונה מ", "venture": "מיזם", "vulture": "נשר", "waiter": "מלצר", "wrench": "מפתח ברגים", "ablaze": "בוער, עולה באש", "amaze": "להדהים", "arch": "קשת (כמו קשת של שער)", "autograph": "חתימה של אדם מפורסם", "award": "פרס", "axes": "גרזנים", "bagged": "הכניס לשקית", "barrel": "חבית", "bash": "מסיבה גדולה / מכה חזקה", "batch": "קבוצה, מנה (כמו מנה של עוגיות)", "bats": "עטלפים / מחבטים", "bays": "מפרצים", "beard": "זקן (שיער על הפנים)", "beef": "בשר בקר", "begged": "התחנן", "bending": "מתכופף", "bets": "הימורים", "betting": "מהמר", "birth": "לידה", "bitten": "ננשך", "blame": "להאשים", "blare": "רעש חזק וצורם", "blight": "מחלת צמחים, פגע", "blown": "נשף, הועף ברוח", "bog": "ביצה (אדמה בוצית)", "bonus": "בונוס, תוספת", "books": "ספרים", "bossy": "שתלטני", "botch": "לקלקל עבודה", "boxing": "אגרוף (ספורט)", "brawl": "קטטה", "breeze": "רוח קלה, בריזה", "broil": "לצלות", "budge": "לזוז קצת", "bugged": "הציק", "bump": "בליטה, מכה קלה", "bumpy": "משובש, מלא בליטות", "bunch": "צרור, אשכול (כמו אשכול בננות)", "bunk": "מיטת קומתיים", "burp": "גרעפס", "bury": "לקבור", "bust": "פסל ראש / להישבר", "canal": "תעלה (של מים)", "carp": "קרפיון (דג)", "catfish": "שפמנון (דג)", "catnip": "נפית החתול (צמח שחתולים אוהבים)", "cause": "סיבה, לגרום", "caw": "קריאה של עורב", "cement": "מלט, צמנט", "chap": "בחור", "cheat": "לרמות", "chug": "לשתות מהר בלגימות גדולות", "chum": "חבר טוב", "clamp": "מלחציים", "clasp": "אבזם, לאחוז חזק", "clerk": "פקיד", "coasting": "גולש בלי מאמץ", "cog": "שן של גלגל שיניים", "comic": "קומיקס / מצחיק", "comment": "הערה, תגובה", "commotion": "מהומה", "concrete": "בטון / מוחשי", "cooks": "מבשל", "cosmic": "של החלל, קוסמי", "coy": "ביישנית בכוונה", "cramp": "התכווצות שריר", "crazy": "משוגע", "creation": "יצירה, בריאה", "cried": "בכה", "crude": "גס, לא מעובד", "crumble": "להתפורר", "crust": "קרום, קשה של לחם", "cubs": "גורים (של דוב או אריה)", "curd": "גבינה רכה, קום", "dairy": "מחלבה, מוצרי חלב", "dart": "חץ קטן", "date": "תאריך / תמר / פגישה", "daughter": "בת (של הורים)", "december": "דצמבר", "deeper": "עמוק יותר", "deepest": "הכי עמוק", "dell": "עמק קטן", "demo": "הדגמה", "desert": "מדבר", "devotion": "מסירות", "dice": "קוביות משחק", "died": "מת", "digraph": "שתי אותיות שיוצרות צליל אחד (כמו sh)", "dill": "שמיר", "diner": "מסעדה קטנה / סועד", "dining": "סעודה, אוכלים", "division": "חילוק", "dome": "כיפה (של בניין)", "doom": "גורל רע", "dove": "יונה", "drab": "אפרורי, משעמם", "dragon": "דרקון", "drawn": "מצויר", "dried": "מיובש", "dries": "מתייבש", "droop": "לצנוח, לנבול", "dropping": "מפיל", "drown": "לטבוע", "drying": "מייבש", "dude": "בחור, אחי", "due": "צפוי, מגיע מועד", "dull": "משעמם / קהה", "dust": "אבק", "echo": "הד", "eggcup": "גביע לביצה", "ego": "אגו", "eighth": "שמיני", "elastic": "גומי, גמיש", "electric": "חשמלי", "emotion": "רגש", "emu": "אמו (ציפור גדולה)", "event": "אירוע", "fairy": "פיה", "feat": "הישג", "feeble": "חלש מאוד", "fennel": "שומר (ירק)", "festival": "פסטיבל", "fiddle": "כינור", "fir": "אשוח (עץ)", "fitting": "מתאים / מדידה", "fizzy": "מוגז", "flail": "לנופף בידיים", "flee": "לברוח", "fleet": "צי (של ספינות)", "floated": "צף", "flooded": "מוצף", "flop": "כישלון / ליפול כבד", "flowed": "זרם", "flown": "עף, הוטס", "flying": "עף", "focus": "מיקוד, להתרכז", "foe": "אויב", "ford": "מעבר בנהר רדוד", "forgave": "סלח", "forget": "לשכוח", "forgive": "לסלוח", "forgiven": "נסלח", "forgot": "שכח", "fraction": "שבר (במתמטיקה)", "frail": "שברירי", "free": "חופשי / חינם", "friction": "חיכוך", "frown": "להזעיף פנים", "fudge": "פאדג׳ (ממתק שוקולד רך)", "fumble": "לגשש, להפיל בטעות", "funnel": "משפך", "fuzzy": "פלומתי / מטושטש", "gash": "חתך עמוק", "glass": "זכוכית / כוס", "goad": "לדרבן", "goo": "חומר דביק", "goods": "סחורה", "gown": "שמלה ארוכה, חלוק", "grail": "גביע", "grasp": "לאחוז / להבין", "grate": "פומפייה / לגרר", "gravel": "חצץ", "greet": "לברך לשלום", "grove": "חורשה", "growl": "נהמה", "grown": "גדל", "grub": "זחל / אוכל", "grumble": "לרטון", "gush": "לפרוץ, לזרום בשפע", "hack": "לפרוץ / לקצוץ", "hairy": "שעיר", "halo": "הילה", "handing": "מגיש, נותן ביד", "hanging": "תלוי", "haven": "מקום מבטחים", "hazy": "מעורפל", "hear": "לשמוע", "heard": "שמע", "heaven": "גן עדן, שמיים", "hedge": "גדר חיה", "heed": "לשים לב, להקשיב", "highs": "שיאים", "hind": "אחורי", "hint": "רמז", "hitting": "מכה", "hoax": "מתיחה, תרמית", "hobo": "נווד", "honor": "כבוד", "hoods": "ברדסים", "hoped": "קיווה", "hospital": "בית חולים", "hub": "מרכז, טבור", "hue": "גוון", "human": "אדם, אנושי", "humble": "צנוע", "humid": "לח", "humor": "הומור", "hump": "דבשת", "hung": "תלה", "hunk": "נתח גדול", "huts": "בקתות", "inches": "אינצ׳ים (יחידת אורך)", "infant": "תינוק", "invent": "להמציא", "itches": "מגרד", "jays": "עורבנים (ציפורים)", "jets": "מטוסי סילון", "joist": "קורה", "jumble": "ערבוביה", "jumpy": "קופצני, עצבני", "jute": "יוטה (סיב לשקים)", "kits": "ערכות", "label": "תווית", "labor": "עבודה קשה", "lagoon": "לגונה", "lame": "צולע / עלוב", "landing": "נחיתה", "lass": "נערה", "later": "מאוחר יותר", "latter": "האחרון מבין שניים", "laughter": "צחוק", "lays": "מניח / מטילה ביצים", "lazy": "עצלן", "lend": "להשאיל", "lending": "משאיל", "licked": "ליקק", "lighter": "קל יותר / מצית", "lightest": "הכי קל", "link": "קישור, חוליה", "loam": "אדמה פורייה", "local": "מקומי", "locate": "לאתר", "locked": "נעול", "locket": "תליון נפתח", "logo": "לוגו, סמל", "loom": "נול / להתנשא מאיים", "loose": "רופף", "loss": "הפסד, אובדן", "loyal": "נאמן", "lump": "גוש", "lumpy": "גבשושי", "lush": "שופע, ירוק ועשיר", "maybe": "אולי", "mayday": "קריאת מצוקה", "measure": "למדוד", "medal": "מדליה", "megaphone": "מגפון", "memo": "פתק, מזכר", "mended": "תיקן", "metal": "מתכת", "meter": "מטר / מונה", "mid": "אמצע", "mime": "פנטומימה", "mink": "חורפן (חיה)", "minty": "בטעם מנטה", "mist": "ערפל קל", "misty": "ערפילי", "mixing": "מערבב", "moo": "געייה של פרה", "mopping": "שוטף רצפה", "motor": "מנוע", "mound": "תל, ערימה", "mount": "הר / לעלות על", "mumble": "למלמל", "muse": "מוזה, השראה", "must": "חייבים", "musty": "מעופש", "nests": "קנים", "nigh": "קרוב", "nightly": "כל לילה", "notch": "חריץ", "notion": "רעיון, מושג", "november": "נובמבר", "nudge": "דחיפה קלה במרפק", "oath": "שבועה", "octagon": "מתומן", "october": "אוקטובר", "pace": "קצב", "packet": "חבילה קטנה", "panel": "לוח / צוות שופטים", "parrot": "תוכי", "pave": "לסלול", "pawn": "רגלי (בשחמט) / למשכן", "payday": "יום משכורת", "pays": "משלם", "peasant": "איכר", "pedal": "דוושה", "peep": "הצצה / ציוץ", "perk": "הטבה", "petal": "עלה כותרת (של פרח)", "pew": "ספסל", "pheasant": "פסיון (ציפור)", "phonics": "לימוד צלילי האותיות", "photograph": "תצלום", "pile": "ערימה", "pinch": "צביטה / קורט", "plight": "מצוקה", "plumb": "אנך / ישר בדיוק", "plump": "שמנמן", "polo": "פולו (משחק)", "pong": "ריח רע", "popping": "מתפוצץ, מתפקע", "pork": "בשר חזיר", "pose": "תנוחה", "postage": "דמי משלוח", "prawn": "חסילון, שרימפס גדול", "pried": "חיטט, פתח בכוח", "prouder": "גאה יותר", "prowl": "לשוטט בחשאי", "puck": "דיסקית הוקי", "punch": "אגרוף / מכה", "racked": "עינה / סידר על מדף", "racket": "מחבט / רעש", "rap": "ראפ / דפיקה", "rare": "נדיר", "ration": "מנה קצובה", "rats": "חולדות", "raven": "עורב שחור", "rays": "קרניים", "reach": "להגיע", "reed": "קנה (צמח)", "reef": "שונית", "refold": "לקפל שוב", "relation": "קשר, יחס", "relay": "מרוץ שליחים / להעביר הלאה", "rented": "שכר", "repay": "להחזיר חוב", "restful": "מרגיע", "revision": "תיקון, חזרה על חומר", "reward": "פרס, גמול", "riches": "עושר", "riddle": "חידה", "rightly": "בצדק", "rink": "רחבת החלקה", "roasting": "צולה", "rocked": "נדנד", "role": "תפקיד", "rook": "עורב / צריח בשחמט", "rotate": "לסובב", "rotten": "רקוב", "rumble": "רעם עמום", "rust": "חלודה", "rusty": "חלוד", "sag": "לשקוע, לצנוח", "sale": "מכירה, מבצע", "saloon": "סלון, מסבאה", "same": "אותו דבר", "sash": "אבנט, סרט על הכתף", "scorn": "בוז", "scrum": "התגודדות (ברוגבי)", "seem": "להיראות", "seep": "לחלחל", "send": "לשלוח", "sending": "שולח", "september": "ספטמבר", "setting": "מסגרת, תפאורה / שוקע", "sham": "העמדת פנים", "shod": "נעול נעליים", "shrug": "למשוך בכתפיים", "shrunk": "התכווץ", "shun": "להתרחק, להחרים", "side": "צד", "sights": "מראות, אתרים", "silo": "ממגורה", "skid": "החלקה", "skin": "עור", "slay": "להרוג (בסיפורי אגדות)", "sleet": "גשם מעורב בברד", "slice": "פרוסה", "slit": "חריץ", "slug": "חשופית", "slump": "צניחה, שפל", "smug": "שבע רצון מעצמו", "sneeze": "עיטוש", "snoop": "לחטט", "snout": "חוטם", "socket": "שקע", "sole": "סוליה / יחיד", "speck": "כתם קטנטן", "spend": "להוציא כסף / לבלות", "spent": "הוציא, בילה", "spied": "ריגל", "spit": "לירוק", "spite": "רשעות", "splint": "סד", "spook": "רוח רפאים / להבהיל", "spool": "סליל", "spoonful": "כף מלאה", "spout": "פייה / זרם", "sprain": "נקע", "sprang": "קפץ", "sprung": "קפוץ, זינק", "squad": "חוליה, קבוצה", "squat": "לכרוע", "squeeze": "לסחוט, ללחוץ", "squint": "לפזול, למצמץ בעיניים", "stage": "במה / שלב", "stain": "כתם", "stalk": "גבעול", "stall": "דוכן", "starch": "עמילן", "steeper": "תלול יותר", "stern": "חמור סבר / ירכתי הספינה", "stoop": "להתכופף", "strain": "מאמץ, מתח", "strung": "מתוח, מושחל", "stumble": "למעוד", "stump": "גדם", "sub": "מחליף / צוללת", "sunfish": "שמשון (דג)", "sunk": "טבע", "sunlit": "מואר בשמש", "surf": "גלישה", "sway": "להתנדנד", "tame": "מאולף", "tar": "זפת", "tarp": "ברזנט", "tart": "פשטידה מתוקה", "taxes": "מיסים", "teach": "ללמד", "teacup": "כוס תה", "teapot": "קומקום תה", "teaspoon": "כפית", "teen": "נער, נערה", "thinner": "רזה יותר", "thinnest": "הכי רזה", "thirst": "צמא", "thug": "בריון", "thus": "לכן, כך", "tide": "גאות ושפל", "tied": "קשור", "tighter": "הדוק יותר", "tightly": "בחוזקה", "tile": "אריח", "tint": "גוון", "tipping": "מטה / נותן טיפ", "toasting": "קולה / מרים כוסית", "tone": "טון", "tow": "לגרור", "toward": "לכיוון", "traction": "אחיזה", "travel": "לטייל, לנסוע", "tread": "לדרוך", "treat": "פינוק", "tripping": "מועד", "troop": "להקה, קבוצה", "trout": "פורל (דג)", "tumble": "ליפול ולהתגלגל", "tunnel": "מנהרה", "turf": "דשא", "tutor": "מורה פרטי", "tweet": "ציוץ", "undercover": "סמוי", "underground": "מתחת לאדמה", "underline": "לסמן קו מתחת", "understand": "להבין", "underwater": "מתחת למים", "unreal": "לא אמיתי", "unseal": "לפתוח חותם", "unseen": "לא נראה", "usefully": "בצורה מועילה", "useless": "חסר תועלת", "vocal": "קולי", "wafer": "ופל דק", "war": "מלחמה", "ward": "מחלקה (בבית חולים)", "ware": "כלים, סחורה", "warm": "חם", "warn": "להזהיר", "wart": "יבלת", "waxes": "שעווה (רבים) / מורחת שעווה", "ways": "דרכים", "wedge": "טריז", "whack": "מכה חזקה", "wham": "בום! (צליל מכה)", "wheat": "חיטה", "whiff": "ריח קלוש", "whirl": "סחרור", "wick": "פתיל (של נר)", "winch": "כננת", "winner": "מנצח", "woe": "צער", "woods": "יער", "wren": "גדרון (ציפור קטנה)", "wring": "לסחוט", "writer": "סופר", "wrung": "סחט", "yank": "משיכה חזקה", "yelled": "צעק", "yelped": "צייץ מכאב", "yoke": "עול", "yours": "שלך", "zone": "אזור", "trickle": "טפטוף, זרם דק", "nun": "נזירה", "cleaner": "נקי יותר / מנקה", "cleanest": "הכי נקי", "meaner": "מרושע יותר", "cheapest": "הכי זול", "cheap": "זול", "nooks": "פינות", "rooks": "עורבים / צריחים בשחמט", "hooks": "קרסים", "snare": "מלכודת", "ploy": "תכסיס", "shrew": "חדף (חיה קטנה)", "strew": "לפזר", "stow": "לאחסן, לסדר במקום", "tray": "מגש", "trap": "מלכודת"});
  /* חלוקה להברות של המילים החדשות ביחידות שמלמדות הברות */
  Object.assign(window.SYL_EXTRA = window.SYL_EXTRA || {}, {"bumpy": "ˈbum·py", "crazy": "ˈcra·zy", "dusty": "ˈdus·ty", "fizzy": "ˈfiz·zy", "fussy": "ˈfus·sy", "fuzzy": "ˈfuz·zy", "hazy": "ˈha·zy", "jumpy": "ˈjum·py", "lazy": "ˈla·zy", "lumpy": "ˈlum·py", "minty": "ˈmin·ty", "misty": "ˈmis·ty", "musty": "ˈmus·ty", "rusty": "ˈrus·ty", "demo": "ˈde·mo", "echo": "ˈe·cho", "ego": "ˈe·go", "emu": "ˈe·mu", "halo": "ˈha·lo", "hobo": "ˈho·bo", "logo": "ˈlo·go", "memo": "ˈme·mo", "polo": "ˈpo·lo", "silo": "ˈsi·lo", "solo": "ˈso·lo", "beetle": "ˈbee·tle", "crumble": "ˈcrum·ble", "feeble": "ˈfee·ble", "fiddle": "ˈfid·dle", "fumble": "ˈfum·ble", "grumble": "ˈgrum·ble", "humble": "ˈhum·ble", "jumble": "ˈjum·ble", "mumble": "ˈmum·ble", "needle": "ˈnee·dle", "riddle": "ˈrid·dle", "rumble": "ˈrum·ble", "stumble": "ˈstum·ble", "tickle": "ˈtick·le", "trickle": "ˈtrick·le", "tumble": "ˈtum·ble", "refold": "re·ˈfold", "relay": "ˈre·lay", "repay": "re·ˈpay", "unfit": "un·ˈfit", "unfold": "un·ˈfold", "unlike": "un·ˈlike", "unlit": "un·ˈlit", "unload": "un·ˈload", "unreal": "un·ˈreal", "unseal": "un·ˈseal", "unseen": "un·ˈseen", "badly": "ˈbad·ly", "gladly": "ˈglad·ly", "hopeful": "ˈhope·ful", "madly": "ˈmad·ly", "nightly": "ˈnight·ly", "restful": "ˈrest·ful", "restless": "ˈrest·less", "rightly": "ˈright·ly", "tightly": "ˈtight·ly", "usefully": "ˈuse·ful·ly", "useless": "ˈuse·less", "bitten": "ˈbit·ten", "catfish": "ˈcat·fish", "catnip": "ˈcat·nip", "fennel": "ˈfen·nel", "funnel": "ˈfun·nel", "jacket": "ˈjack·et", "locket": "ˈlock·et", "mitten": "ˈmit·ten", "packet": "ˈpack·et", "racket": "ˈrack·et", "socket": "ˈsock·et", "sunfish": "ˈsun·fish", "sunlit": "ˈsun·lit", "tunnel": "ˈtun·nel", "bonus": "ˈbo·nus", "focus": "ˈfo·cus", "haven": "ˈha·ven", "human": "ˈhu·man", "humid": "ˈhu·mid", "humor": "ˈhu·mor", "label": "ˈla·bel", "labor": "ˈla·bor", "local": "ˈlo·cal", "locate": "ˈlo·cate", "meter": "ˈme·ter", "motor": "ˈmo·tor", "raven": "ˈra·ven", "rotate": "ˈro·tate", "tutor": "ˈtu·tor", "vocal": "ˈvo·cal", "ablaze": "°a·ˈblaze", "amaze": "°a·ˈmaze", "awake": "°a·ˈwake", "barrel": "ˈbar·°rel", "camel": "ˈcam·°el", "canal": "°ca·ˈnal", "cobra": "ˈco·°bra", "gravel": "ˈgrav·°el", "medal": "ˈmed·°al", "metal": "ˈmet·°al", "panel": "ˈpan·°el", "parrot": "ˈpar·°rot", "pedal": "ˈped·°al", "petal": "ˈpet·°al", "travel": "ˈtrav·°el", "cement": "ce·ˈment", "comment": "ˈcom·ment", "desert": "ˈdes·ert", "dessert": "des·ˈsert", "event": "e·ˈvent", "forgave": "for·ˈgave", "forget": "for·ˈget", "forgive": "for·ˈgive", "forgiven": "for·ˈgiv·en", "forgot": "for·ˈgot", "infant": "ˈin·fant", "invent": "in·ˈvent", "lagoon": "la·ˈgoon", "saloon": "sa·ˈloon", "december": "de·ˈcem·ber", "elastic": "e·ˈlas·tic", "electric": "e·ˈlec·tric", "festival": "ˈfes·ti·val", "hospital": "ˈhos·pi·tal", "november": "no·ˈvem·ber", "octagon": "ˈoc·ta·gon", "october": "oc·ˈto·ber", "octopus": "ˈoc·to·pus", "september": "sep·ˈtem·ber", "undercover": "un·der·ˈcov·er", "underground": "ˈun·der·ground", "underline": "un·der·ˈline", "understand": "un·der·ˈstand", "underwater": "un·der·ˈwa·ter", "bacon": "ˈba·con", "comet": "ˈcom·et", "comic": "ˈcom·ic", "cosmic": "ˈcos·mic", "dragon": "ˈdrag·°on", "eggcup": "ˈegg·cup", "melon": "ˈmel·°on", "rocket": "ˈrock·et", "rotten": "ˈrot·ten", "spoonful": "ˈspoon·ful", "teacup": "ˈtea·cup", "teapot": "ˈtea·pot", "teaspoon": "ˈtea·spoon", "wagon": "ˈwag·°on", "lemon": "ˈlem·°on", "robot": "ˈro·bot", "autograph": "ˈau·to·graph", "daughter": "ˈdaugh·ter", "digraph": "ˈdi·graph", "laughter": "ˈlaugh·ter", "megaphone": "ˈmeg·a·phone", "microphone": "ˈmi·cro·phone", "phonics": "ˈphon·ics", "photograph": "ˈpho·to·graph", "physical": "ˈphys·i·cal", "physics": "ˈphys·ics", "saxophone": "ˈsax·o·phone", "paragraph": "ˈpar·a·graph", "heaven": "ˈheav·en", "measure": "ˈmeas·ure", "peasant": "ˈpeas·ant", "pheasant": "ˈpheas·ant", "pleasant": "ˈpleas·ant", "pleasure": "ˈpleas·ure", "treasure": "ˈtreas·ure", "award": "°a·ˈward", "reward": "re·ˈward", "toward": "to·ˈward", "damage": "ˈdam·age", "gesture": "ˈges·ture", "image": "ˈim·age", "manage": "ˈman·age", "passage": "ˈpas·sage", "pasture": "ˈpas·ture", "postage": "ˈpost·age", "posture": "ˈpos·ture", "venture": "ˈven·ture", "vulture": "ˈvul·ture", "message": "ˈmes·sage", "commotion": "com·ˈmo·tion", "creation": "cre·ˈa·tion", "devotion": "de·ˈvo·tion", "division": "di·ˈvi·sion", "emotion": "e·ˈmo·tion", "fraction": "ˈfrac·tion", "friction": "ˈfric·tion", "mansion": "ˈman·sion", "notion": "ˈno·tion", "passion": "ˈpas·sion", "pension": "ˈpen·sion", "ration": "ˈra·tion", "relation": "re·ˈla·tion", "revision": "re·ˈvi·sion", "traction": "ˈtrac·tion", "motion": "ˈmo·tion", "nation": "ˈna·tion", "decision": "de·ˈci·sion", "diner": "ˈdi·ner", "dining": "ˈdi·ning", "dinner": "ˈdin·ner", "hoping": "ˈho·ping", "hopping": "ˈhop·ping", "later": "ˈla·ter", "latter": "ˈlat·ter", "letter": "ˈlet·ter", "taping": "ˈta·ping", "tapping": "ˈtap·ping", "tipping": "ˈtip·ping", "wafer": "ˈwa·fer", "waiter": "ˈwait·er", "honor": "ˈhon·or"});
  set("a", {"listen": [["bat", ["bat", "ban", "bad"]], ["mat", ["mat", "mad", "man"]], ["pan", ["pad", "pan", "pat"]], ["sag", ["sap", "sag", "sat"]]], "ladder": ["fat", "vat", "van", "ran", "rap", "lap"]});
  set("e", {"listen": [["get", ["get", "set", "let"]], ["fed", ["led", "red", "fed"]], ["men", ["pet", "met", "men"]], ["beg", ["beg", "leg", "peg"]]], "ladder": ["beg", "bet", "get", "let", "met", "men"]});
  set("i", {"listen": [["bit", ["fit", "bit", "hit"]], ["dig", ["dig", "rig", "did"]], ["tip", ["rip", "lip", "tip"]], ["fin", ["fin", "tin", "sin"]]], "ladder": ["hid", "rid", "rim", "him", "hit", "lit"]});
  set("o", {"listen": [["got", ["not", "rot", "got"]], ["fog", ["hog", "fog", "bog"]], ["pop", ["pop", "hop", "cop"]], ["cog", ["cog", "cop", "con"]]], "ladder": ["rot", "rob", "mob", "mop", "cop", "cog"]});
  set("u", {"listen": [["cut", ["but", "hut", "cut"]], ["fun", ["fun", "pun", "nun"]], ["rub", ["sub", "rub", "hub"]], ["hum", ["hum", "rum", "yum"]]], "ladder": ["but", "hut", "hum", "rum", "rub", "sub"]});
  set("r1", {"listen": [["pat", ["pit", "pat", "pet"]], ["tan", ["tan", "ten", "tin"]], ["mad", ["mud", "mad", "mid"]], ["lag", ["log", "lag", "leg"]]], "ladder": ["big", "bag", "beg", "bed", "bud", "bun"]});
  set("pv0", {"listen": [["bait", ["boat", "beet", "bait"]], ["main", ["moan", "mean", "main"]], ["heal", ["heel", "hail", "heal"]], ["fail", ["fail", "foal", "feel"]]], "ladder": ["beet", "beat", "bead", "read", "road", "load"]});
  set("pai", {"listen": [["fail", ["fail", "pail", "bail"]], ["paid", ["maid", "raid", "paid"]], ["gain", ["gain", "main", "vain"]], ["rail", ["raid", "rail", "laid"]]], "ladder": ["bail", "fail", "pail", "paid", "maid", "raid"], "anchors": ["aim", "email", "rain"]});
  set("pay", {"listen": [["rays", ["rays", "jays", "bays"]], ["nay", ["may", "hay", "nay"]], ["pays", ["lays", "pays", "ways"]], ["payday", ["maybe", "payday", "mayday"]]], "ladder": ["nay", "lay", "lays", "rays", "bays", "bay"]});
  set("pee", {"listen": [["feed", ["weed", "feed", "heed"]], ["beep", ["jeep", "peep", "beep"]], ["seen", ["seen", "seem", "teen"]], ["reef", ["reed", "beef", "reef"]]], "ladder": ["peek", "peep", "seep", "seem", "seen", "teen"]});
  set("pea", {"listen": [["heat", ["heat", "feat", "seat"]], ["meal", ["meal", "deal", "seal"]], ["weak", ["heap", "weak", "leap"]], ["bean", ["bead", "beam", "bean"]]], "ladder": ["meal", "deal", "dean", "bean", "lean"]});
  set("poa", {"listen": [["goal", ["coal", "goad", "goal"]], ["moat", ["goat", "moat", "oat"]], ["coax", ["hoax", "coat", "coax"]], ["roam", ["loam", "roam", "foam"]]], "ladder": ["moat", "goat", "goad", "goal", "coal", "coax"]});
  set("pigh", {"listen": [["died", ["tied", "lied", "died"]], ["dies", ["ties", "dies", "lies"]], ["nigh", ["nigh", "high", "sigh"]], ["sighs", ["highs", "sights", "sighs"]]], "ladder": ["lied", "tied", "died", "dies", "lies", "lie"], "anchors": ["light", "night", "pie"]});
  set("poom", {"listen": [["root", ["loot", "root", "toot"]], ["zoom", ["doom", "loom", "zoom"]], ["fool", ["pool", "tool", "fool"]], ["moo", ["boo", "moo", "goo"]]], "ladder": ["hoot", "root", "loot", "loom", "zoom", "doom"]});
  set("poob", {"listen": [["rook", ["rook", "took", "nook"]], ["books", ["cooks", "books", "looks"]], ["woods", ["woods", "goods", "hoods"]], ["hooks", ["hooks", "nooks", "rooks"]]], "ladder": ["rook", "book", "look", "took", "cook", "hook"]});
  set("pr", {"listen": [["moon", ["moon", "mean", "moan"]], ["feet", ["fight", "foot", "feet"]], ["road", ["raid", "read", "road"]], ["boat", ["boat", "boot", "beat"]]], "ladder": ["boat", "boot", "foot", "feet", "meet", "meat"]});
  set("ff", {"listen": [["fell", ["fell", "sell", "tell"]], ["pill", ["mill", "will", "pill"]], ["moss", ["lass", "loss", "moss"]], ["fizz", ["fuzz", "fizz", "fuss"]]], "ladder": ["dull", "doll", "dill", "dell", "yell", "tell"]});
  set("ck", {"listen": [["tick", ["lick", "tick", "wick"]], ["buck", ["buck", "puck", "muck"]], ["mock", ["lock", "sock", "mock"]], ["lack", ["hack", "back", "lack"]]], "ladder": ["buck", "muck", "mock", "lock", "lack", "hack"]});
  set("sh", {"listen": [["shot", ["shop", "shod", "shot"]], ["gush", ["mush", "gush", "lush"]], ["bash", ["sash", "bash", "gash"]], ["shun", ["shun", "sham", "shin"]]], "ladder": ["mesh", "mash", "bash", "gash", "gush", "lush"]});
  set("ch", {"listen": [["pitch", ["hitch", "witch", "pitch"]], ["bunch", ["munch", "punch", "bunch"]], ["notch", ["batch", "botch", "notch"]], ["chug", ["chug", "chap", "chum"]]], "ladder": ["punch", "pinch", "winch", "witch", "pitch", "patch"]});
  set("th", {"listen": [["thug", ["thud", "thus", "thug"]], ["wham", ["wham", "whiz", "whack"]], ["oath", ["path", "bath", "oath"]], ["whiff", ["whip", "whim", "whiff"]]], "ladder": ["thud", "thug", "thus", "this", "thin", "then"]});
  set("ng", {"listen": [["sang", ["bang", "sang", "fang"]], ["rink", ["link", "rink", "mink"]], ["gong", ["dong", "gong", "pong"]], ["hunk", ["hunk", "bunk", "sunk"]]], "ladder": ["hung", "rung", "rang", "sang", "sank", "yank"]});
  set("r2", {"listen": [["thick", ["shock", "chick", "thick"]], ["fish", ["fill", "fizz", "fish"]], ["bath", ["bash", "bath", "back"]], ["ring", ["ring", "rich", "rash"]]], "ladder": ["shin", "chin", "thin", "thick", "chick", "check"]});
  set("bl1", {"listen": [["drop", ["prop", "drop", "crop"]], ["flip", ["flop", "flap", "flip"]], ["slug", ["slug", "snug", "smug"]], ["grab", ["drab", "grab", "grub"]]], "ladder": ["skin", "skid", "skip", "slip", "slit", "spit"]});
  set("bl2", {"listen": [["bump", ["lump", "hump", "bump"]], ["mint", ["tint", "mint", "hint"]], ["dust", ["rust", "dust", "bust"]], ["mend", ["lend", "mend", "send"]]], "ladder": ["camp", "damp", "dump", "dust", "must", "mist"]});
  set("bl3", {"listen": [["shrug", ["shrunk", "shrub", "shrug"]], ["sprang", ["spring", "sprang", "sprung"]], ["strum", ["scrum", "strut", "strum"]], ["splint", ["sprint", "splint", "squint"]]], "ladder": ["sprang", "sprung", "strung", "string", "strong"]});
  set("s", {"listen": [["hats", ["rats", "hats", "bats"]], ["nuts", ["huts", "cuts", "nuts"]], ["taxes", ["waxes", "axes", "taxes"]], ["inches", ["itches", "inches", "riches"]]], "ladder": ["hats", "bats", "bets", "jets", "nets", "nests"]});
  set("heart1", {"listen": [["they", ["then", "they", "them"]], ["said", ["said", "sand", "sad"]], ["your", ["yours", "your", "you"]], ["what", ["what", "that", "hat"]]], "ladder": ["was", "has", "hat", "that", "what"]});
  set("r2b", {"listen": [["clamp", ["cramp", "clamp", "clasp"]], ["trust", ["crust", "twist", "trust"]], ["spend", ["spent", "speck", "spend"]], ["grasp", ["grasp", "glass", "grass"]]], "ladder": ["stamp", "stomp", "stump", "slump", "plump", "plums"]});
  set("ae", {"listen": [["date", ["late", "date", "mate"]], ["tale", ["pale", "sale", "tale"]], ["cave", ["gave", "pave", "cave"]], ["blame", ["flame", "blame", "blaze"]]], "ladder": ["same", "tame", "tale", "pale", "pane", "lane"], "anchors": ["face", "game", "cake"]});
  set("ie", {"listen": [["tide", ["side", "tide", "wide"]], ["mile", ["mile", "pile", "tile"]], ["dime", ["lime", "mime", "dime"]], ["spine", ["spite", "spike", "spine"]]], "ladder": ["hike", "like", "life", "wife", "wide", "side"]});
  set("oe", {"listen": [["poke", ["woke", "yoke", "poke"]], ["mole", ["pole", "mole", "role"]], ["code", ["mode", "rode", "code"]], ["zone", ["cone", "tone", "zone"]]], "ladder": ["rode", "robe", "rose", "pose", "pole", "sole"], "anchors": ["note", "home", "phone"]});
  set("ue", {"listen": [["fume", ["muse", "fuse", "fume"]], ["duke", ["dune", "dude", "duke"]], ["crude", ["crude", "prune", "brute"]], ["concrete", ["compete", "complete", "concrete"]]], "ladder": ["fume", "fuse", "muse", "mute", "lute", "jute"]});
  set("cg", {"listen": [["hedge", ["ledge", "hedge", "wedge"]], ["dice", ["dice", "spice", "slice"]], ["wage", ["wage", "stage", "sage"]], ["fudge", ["budge", "nudge", "fudge"]]], "ladder": ["lace", "pace", "page", "wage", "rage", "race"]});
  set("y1", {"listen": [["try", ["tray", "trap", "try"]], ["sly", ["sky", "spy", "sly"]], ["shy", ["why", "shy", "sty"]], ["pry", ["ply", "pry", "fry"]]], "ladder": ["fly", "fry", "try", "pry", "ply", "sly"]});
  set("y2", {"listen": [["fizzy", ["fizzy", "fussy", "fuzzy"]], ["rusty", ["misty", "dusty", "rusty"]], ["bumpy", ["jumpy", "bumpy", "lumpy"]], ["lazy", ["hazy", "lazy", "crazy"]]], "ladder": ["rusty", "dusty", "musty", "misty", "minty"]});
  set("open", {"listen": [["silo", ["halo", "silo", "solo"]], ["memo", ["menu", "memo", "demo"]], ["polo", ["hobo", "polo", "logo"]], ["emu", ["echo", "emu", "ego"]]], "ladder": ["go", "so", "solo", "silo", "kilo"]});
  set("r3", {"listen": [["hop", ["hop", "hoop", "hope"]], ["kit", ["kite", "kit", "kits"]], ["cub", ["cube", "cubs", "cub"]], ["not", ["note", "net", "not"]]], "ladder": ["pin", "pine", "pane", "pan", "pal", "pale"]});
  set("ee", {"listen": [["sheet", ["sheet", "sleet", "fleet"]], ["reach", ["reach", "teach", "peach"]], ["sneeze", ["breeze", "squeeze", "sneeze"]], ["cheat", ["wheat", "treat", "cheat"]]], "ladder": ["tweet", "sweet", "sweep", "sleep", "sleet", "fleet"]});
  set("ai", {"listen": [["stain", ["sprain", "strain", "stain"]], ["sway", ["slay", "sway", "spray"]], ["frail", ["frail", "flail", "grail"]], ["fray", ["tray", "fray", "bray"]]], "ladder": ["stay", "sway", "slay", "play", "pray", "fray"]});
  set("oa", {"listen": [["croak", ["croak", "cloak", "crow"]], ["stow", ["stow", "show", "snow"]], ["grown", ["flown", "grown", "blown"]], ["hoe", ["foe", "hoe", "woe"]]], "ladder": ["low", "row", "tow", "toe", "foe", "hoe"], "anchors": ["road", "snow", "boat"]});
  set("igh", {"listen": [["blight", ["plight", "blight", "slight"]], ["cried", ["cried", "pried", "dried"]], ["rind", ["rind", "hind", "bind"]], ["spies", ["spies", "skies", "spied"]]], "ladder": ["cried", "dried", "dries", "cries", "fries", "flies"], "anchors": ["night", "pie", "light"]});
  set("oo", {"listen": [["scoop", ["snoop", "swoop", "scoop"]], ["stool", ["stool", "school", "spool"]], ["moose", ["moose", "loose", "goose"]], ["troop", ["droop", "stoop", "troop"]]], "ladder": ["spook", "spoon", "spool", "stool", "stoop", "swoop"]});
  set("ew", {"listen": [["due", ["cue", "hue", "due"]], ["shrew", ["shrew", "strew", "screw"]], ["mew", ["mew", "few", "pew"]], ["brew", ["true", "blew", "brew"]]], "ladder": ["cue", "hue", "due", "dew", "pew", "mew"], "anchors": ["news", "blue", "Tuesday"]});
  set("r4", {"listen": [["moon", ["moan", "mean", "moon"]], ["green", ["groan", "green", "grain"]], ["creek", ["croak", "creek", "crook"]], ["blue", ["blew", "blow", "blue"]]], "ladder": ["flow", "flew", "flee", "free", "tree", "three"]});
  set("heart2", {"listen": [["come", ["came", "cane", "come"]], ["done", ["done", "dune", "dome"]], ["glove", ["globe", "glove", "grove"]], ["other", ["other", "mother", "brother"]]], "ladder": ["dove", "love", "live", "give", "dive", "drive"]});
  set("ar", {"listen": [["dart", ["part", "tart", "dart"]], ["harp", ["carp", "tarp", "harp"]], ["march", ["march", "starch", "arch"]], ["bark", ["mark", "bark", "lark"]]], "ladder": ["tar", "bar", "far", "farm", "harm", "hard"]});
  set("or", {"listen": [["cork", ["corn", "pork", "cork"]], ["port", ["sort", "port", "snort"]], ["torn", ["scorn", "torn", "horn"]], ["form", ["fort", "form", "norm"]]], "ladder": ["lord", "ford", "form", "norm", "north"]});
  set("er", {"listen": [["twirl", ["swirl", "twirl", "whirl"]], ["curb", ["curl", "curb", "curve"]], ["clerk", ["clerk", "perk", "stern"]], ["third", ["thirst", "birth", "third"]]], "ladder": ["surf", "turf", "turn", "burn", "burp"]});
  set("oi", {"listen": [["coil", ["broil", "toil", "coil"]], ["hoist", ["hoist", "moist", "joist"]], ["royal", ["loyal", "royal"]], ["ploy", ["coy", "toy", "ploy"]]], "ladder": ["foil", "coil", "coin", "join", "joint", "joist"]});
  set("ou", {"listen": [["pound", ["pound", "hound", "mound"]], ["trout", ["trout", "spout", "snout"]], ["frown", ["gown", "drown", "frown"]], ["growl", ["growl", "howl", "prowl"]]], "ladder": ["found", "bound", "round", "sound", "mound", "mount"]});
  set("aw", {"listen": [["fawn", ["lawn", "fawn", "pawn"]], ["crawl", ["brawl", "crawl", "shawl"]], ["pause", ["sauce", "pause", "cause"]], ["stall", ["small", "stalk", "stall"]]], "ladder": ["dawn", "lawn", "pawn", "prawn", "drawn"]});
  set("air", {"listen": [["glare", ["blare", "flare", "glare"]], ["fairy", ["fairy", "hairy", "dairy"]], ["snare", ["share", "spare", "snare"]], ["rare", ["mare", "fare", "rare"]]], "ladder": ["hare", "care", "rare", "fare", "mare", "ware"]});
  set("r5", {"listen": [["card", ["curd", "cord", "card"]], ["barn", ["burn", "born", "barn"]], ["shirt", ["shirt", "shark", "short"]], ["cow", ["cow", "coy", "caw"]]], "ladder": ["fir", "fur", "far", "for", "fort"]});
  set("ed", {"listen": [["locked", ["looked", "locked", "licked"]], ["rented", ["rested", "rented", "mended"]], ["yelled", ["filled", "yelled", "yelped"]], ["floated", ["flooded", "floated", "flowed"]]], "ladder": ["packed", "picked", "licked", "locked", "rocked", "racked"]});
  set("ing", {"listen": [["sending", ["lending", "sending", "bending"]], ["frying", ["frying", "drying", "flying"]], ["toasting", ["toasting", "roasting", "coasting"]], ["fixing", ["mixing", "fixing", "boxing"]]], "ladder": ["sending", "bending", "lending", "landing", "handing", "hanging"]});
  set("dbl", {"listen": [["dropping", ["dripping", "dropping", "tripping"]], ["begged", ["bagged", "begged", "bugged"]], ["thinner", ["thinnest", "thinner", "winner"]], ["mopping", ["popping", "hopping", "mopping"]]], "ladder": ["betting", "setting", "sitting", "hitting", "fitting"]});
  set("erest", {"listen": [["cleaner", ["cleanest", "meaner", "cleaner"]], ["deeper", ["steeper", "deeper", "deepest"]], ["lighter", ["lighter", "lightest", "tighter"]], ["louder", ["prouder", "loudest", "louder"]]], "ladder": ["deep", "deeper", "deepest", "cheapest", "cheaper", "cheap"]});
  set("pre", {"listen": [["unlit", ["unfit", "unlike", "unlit"]], ["unload", ["unload", "reload", "unfold"]], ["repay", ["repay", "relay", "replay"]], ["unseen", ["unseen", "unseal", "unreal"]]], "ladder": ["unfold", "refold", "reload", "unload", "unlock"]});
  set("ful", {"listen": [["hopeful", ["helpful", "hopeless", "hopeful"]], ["restful", ["useless", "restful", "restless"]], ["gladly", ["badly", "gladly", "madly"]], ["nightly", ["tightly", "rightly", "nightly"]]], "ladder": ["rest", "restful", "restless", "useless", "useful", "usefully"]});
  set("r6", {"listen": [["hopped", ["hoped", "hopped", "hoping"]], ["tapping", ["taping", "tipping", "tapping"]], ["later", ["latter", "later", "letter"]], ["diner", ["dinner", "dining", "diner"]]], "ladder": ["hop", "hope", "hoped", "hopped", "hopping", "hoping"]});
  set("syl1", {"listen": [["socket", ["locket", "socket", "pocket"]], ["mitten", ["bitten", "mitten", "kitten"]], ["tunnel", ["tunnel", "fennel", "funnel"]], ["jacket", ["racket", "packet", "jacket"]]], "ladder": ["catnip", "catfish", "sunfish", "sunset", "sunlit"]});
  set("syl2", {"listen": [["motor", ["meter", "tutor", "motor"]], ["raven", ["raven", "haven", "seven"]], ["humid", ["humid", "humor", "human"]], ["label", ["labor", "label"]], ["focus", ["bonus", "focus"]]], "ladder": ["robot", "rotate", "locate", "local", "vocal"]});
  set("schwa", {"listen": [["medal", ["petal", "metal", "medal"]], ["awake", ["ablaze", "amaze", "awake"]], ["travel", ["travel", "gravel"]], ["cobra", ["cobra", "zebra"]], ["parrot", ["barrel", "parrot"]]], "ladder": ["camel", "canal", "panel", "pedal", "medal", "metal"]});
  set("stress", {"listen": [["dessert", ["desert", "dessert"]], ["lagoon", ["saloon", "balloon", "lagoon"]], ["invent", ["infant", "event", "invent"]], ["cement", ["comment", "cement"]]], "ladder": ["forget", "forgot", "forgive", "forgave", "forgiven"]});
  set("long", {"listen": [["november", ["november", "september", "december"]], ["electric", ["elastic", "electric"]], ["octopus", ["octopus", "octagon", "october"]], ["hospital", ["festival", "hospital"]]], "ladder": ["understand", "underline", "underwater", "underground", "undercover"]});
  set("r7", {"listen": [["melon", ["melon", "lemon"]], ["wagon", ["bacon", "wagon", "dragon"]], ["rocket", ["rotten", "robot", "rocket"]], ["comic", ["cosmic", "comet", "comic"]]], "ladder": ["eggcup", "teacup", "teapot", "teaspoon", "spoonful"]});
  set("kn", {"listen": [["wren", ["wren", "wrench", "wreck"]], ["numb", ["numb", "plumb", "dumb"]], ["knew", ["known", "knit", "knew"]], ["wring", ["wrong", "wrung", "wring"]]], "ladder": ["wring", "wrong", "wrote", "write", "writer"]});
  set("gh", {"listen": [["freight", ["weight", "freight", "eighth"]], ["honor", ["honest", "honor", "hour"]], ["neigh", ["weigh", "neigh", "sleigh"]], ["calf", ["half", "calm", "calf"]]], "ladder": ["half", "calf", "calm", "palm", "balm"]});
  set("ph", {"listen": [["physics", ["physical", "phonics", "physics"]], ["megaphone", ["microphone", "megaphone", "saxophone"]], ["laughter", ["daughter", "laughter"]], ["cough", ["rough", "tough", "cough"]]], "ladder": ["photo", "photograph", "autograph", "paragraph", "digraph"]});
  set("ea2", {"listen": [["tread", ["tread", "thread", "dread"]], ["heaven", ["heavy", "heaven"]], ["pleasant", ["peasant", "pheasant", "pleasant"]], ["measure", ["measure", "pleasure", "treasure"]]], "ladder": ["bread", "dread", "tread", "thread", "threat"]});
  set("wa", {"listen": [["warn", ["warn", "warm", "wart"]], ["squad", ["squat", "squash", "squad"]], ["award", ["reward", "award", "toward"]], ["swarm", ["swamp", "swap", "swarm"]]], "ladder": ["war", "warm", "wart", "ward", "award", "reward"]});
  set("ture", {"listen": [["pasture", ["posture", "pasture", "gesture"]], ["damage", ["image", "manage", "damage"]], ["vulture", ["venture", "culture", "vulture"]], ["passage", ["passage", "package", "postage"]]], "ladder": ["pasture", "posture", "postage", "passage", "message"]});
  set("tion", {"listen": [["fraction", ["friction", "fraction", "traction"]], ["emotion", ["commotion", "emotion", "devotion"]], ["mansion", ["passion", "pension", "mansion"]], ["division", ["division", "revision", "decision"]]], "ladder": ["motion", "notion", "nation", "ration", "relation", "creation"]});
  set("heart3", {"listen": [["great", ["great", "greet", "grate"]], ["shoe", ["shoe", "show", "shoes"]], ["any", ["many", "any", "and"]], ["busy", ["busy", "bury", "bossy"]]], "ladder": ["heart", "hear", "heard", "beard", "bear", "pear"]});
  set("r8", {"listen": [["knight", ["knit", "knight", "night"]], ["lamb", ["lame", "lamb", "lamp"]], ["bread", ["bread", "braid", "breed"]], ["water", ["water", "wafer", "waiter"]]], "ladder": ["knit", "knot", "knob", "knock", "knack"]});
  set("le", {"listen": [["crumble", ["stumble", "grumble", "crumble"]], ["tickle", ["trickle", "pickle", "tickle"]], ["riddle", ["riddle", "fiddle", "middle"]], ["needle", ["beetle", "needle", "feeble"]]], "ladder": ["tumble", "rumble", "fumble", "mumble", "jumble", "humble"]});
  /* תיקוני צליל למילים חדשות שהחלוקה האוטומטית שלהן לא מדויקת */
  const W = window.WSND_PATCH = window.WSND_PATCH || {};
  W["r6"] = Object.assign(W["r6"] || {}, {"hoped": {"o": "ארוכה, כמו ב-home"}});
  W["kn"] = Object.assign(W["kn"] || {}, {"writer": {"i": "ארוכה, כמו ב-bike"}});
  W["heart3"] = Object.assign(W["heart3"] || {}, {"great": {"ea": "אֵיי (יוצא דופן)"}, "heard": {"ear": "אֶר (יוצא דופן)"}, "bear": {"ear": "אֵר (יוצא דופן)"}, "pear": {"ear": "אֵר (יוצא דופן)"}, "shoe": {"oe": "אוּ (יוצא דופן)"}, "shoes": {"oe": "אוּ (יוצא דופן)"}});
})();
;
/* ---- js/data/games-level-fit.js ---- */
/* מילות קישור וניסוח מחדש לפי רמה (16.11.2026): לכל תחנה מתקדמת מאגר משלה, בלי שאלות משותפות בין תחנות.
   lv: 1 = f1 (יומיומי), 2 = f2 (B2), 3 = f3 (בגרות), 4 = f4 (אקדמי). ניסוח מחדש: חצי לתחנה f4 וחצי ל-f5. */
(function(){
  const LV = {"so":1,"because":1,"but":1,"for example":1,"or":1,"when":1,"and":1,"if":1,"finally":1,"then":1,
    "instead":2,"although":2,"in case":2,"while":2,"unless":2,"because of":2,"that is why":2,"however":2,"moreover":2,"therefore":2,"despite":2,"as a result":2,"for instance":2,"according":2,
    "whereas":3,"nevertheless":3,"consequently":3,"on the other hand":3,"similarly":3,"as":3};
  const C = window.CONNECT = window.CONNECT || [];
  C.forEach(q => { const k = q.o[q.a].toLowerCase(); q.lv = LV[k] || 2; });
  const add = (lv, s, o, x) => C.push({s, o, a:0, x, lv});
  // רמה 1: יומיומי
  add(1, "I like tea, ___ my sister likes coffee.", ["but","so","because","if"], "<b>but</b> = אבל: שני דברים שונים.");
  add(1, "It is cold, ___ put on a coat.", ["so","but","or","because"], "<b>so</b> = אז, לכן: מה לעשות בגלל הקור.");
  add(1, "I am happy ___ it is my birthday.", ["because","so","but","or"], "<b>because</b> = כי: אחריה באה הסיבה.");
  add(1, "Do you want rice ___ pasta?", ["or","and","but","so"], "<b>or</b> = או: לבחור אחד מהשניים.");
  add(1, "___ you are hungry, there is soup in the fridge.", ["If","But","Or","So"], "<b>If</b> = אם: תנאי.");
  add(1, "Close the window ___ you leave.", ["when","but","or","so"], "<b>when</b> = כאשר: מתי לעשות את זה.");
  add(1, "Eat your dinner, ___ you can have dessert.", ["then","but","because","or"], "<b>then</b> = ואז: מה בא אחר כך.");
  // רמה 2: B2
  add(2, "The film was long. ___, it was never boring.", ["However","Therefore","Moreover","For instance"], "<b>However</b> = עם זאת: ניגוד למה שציפינו.");
  add(2, "She stayed calm ___ the pressure.", ["despite","although","because","so"], "<b>despite</b> = למרות, ואחריה שם עצם.");
  // רמה 3: בגרות
  add(3, "City life is exciting, ___ village life is quieter.", ["whereas","therefore","as a result","unless"], "<b>whereas</b> = בעוד ש: השוואה בין שני מצבים.");
  add(3, "The evidence was weak; ___, the jury found him guilty.", ["nevertheless","consequently","similarly","for example"], "<b>nevertheless</b> = אף על פי כן.");
  add(3, "Prices rose sharply. ___, many families bought less.", ["Consequently","Nevertheless","Whereas","Instead of"], "<b>Consequently</b> = כתוצאה מכך.");
  add(3, "Online courses are flexible. ___, they require self-discipline.", ["On the other hand","Similarly","As a result","For instance"], "<b>On the other hand</b> = מצד שני.");
  add(3, "Dolphins use sound to find food. ___, bats use echoes in the dark.", ["Similarly","However","Despite","Unless"], "<b>Similarly</b> = באופן דומה.");
  add(3, "The project failed, ___ the team had worked very hard.", ["even though","so that","as a result","in order to"], "<b>even though</b> = אף על פי ש: ניגוד חזק.");
  add(3, "She saved money ___ she could travel next year.", ["so that","even though","whereas","despite"], "<b>so that</b> = כדי ש: מטרה.");
  add(3, "___ his age, he runs ten kilometers every morning.", ["In spite of","Even though","Whereas","So that"], "<b>In spite of</b> = למרות, ואחריה שם עצם.");
  add(3, "The meeting was cancelled ___ a lack of interest.", ["due to","so that","although","unless"], "<b>due to</b> = בגלל, ואחריה שם עצם.");
  add(3, "___ the weather improves, the match will be postponed.", ["Unless","Provided that","Since","Whereas"], "<b>Unless</b> = אלא אם כן.");
  add(3, "You may borrow the car ___ you return it by six.", ["provided that","unless","whereas","even though"], "<b>provided that</b> = בתנאי ש.");
  add(3, "___ we had no map, we got lost quickly.", ["Since","Unless","Whereas","Despite"], "<b>Since</b> כאן = מאחר ש: סיבה.");
  // רמה 4: אקדמי
  add(4, "The sample was small; ___, the results should be read with caution.", ["hence","whereas","albeit","conversely"], "<b>hence</b> = לכן (רשמי).");
  add(4, "The method is effective, ___ expensive.", ["albeit","hence","thus","whereby"], "<b>albeit</b> = אם כי: מוסיף הסתייגות קצרה.");
  add(4, "Some species thrive in cold water; ___, others need warm seas.", ["conversely","furthermore","hence","thereby"], "<b>conversely</b> = להפך: המצב ההפוך.");
  add(4, "The study was well designed. ___, it used a large and diverse sample.", ["Furthermore","Conversely","Albeit","Notwithstanding"], "<b>Furthermore</b> = יתרה מזאת (רשמי).");
  add(4, "The law created a system ___ citizens can appeal online.", ["whereby","whereas","hence","albeit"], "<b>whereby</b> = שבאמצעותו: מתאר איך משהו פועל.");
  add(4, "The company cut costs, ___ increasing its profits.", ["thereby","whereas","albeit","conversely"], "<b>thereby</b> = ובכך: התוצאה של הפעולה.");
  add(4, "___ the objections, the proposal was approved.", ["Notwithstanding","Whereby","Hence","Thus"], "<b>Notwithstanding</b> = למרות (רשמי מאוד).");
  add(4, "The data were incomplete; ___, no firm conclusion can be drawn.", ["thus","albeit","whereas","conversely"], "<b>thus</b> = לכן, כך (רשמי).");
  add(4, "Urban areas grew rapidly. ___, rural populations declined.", ["In contrast","Furthermore","Hence","Thereby"], "<b>In contrast</b> = לעומת זאת.");
  add(4, "The theory is useful ___ it explains past events.", ["insofar as","whereby","albeit","hence"], "<b>insofar as</b> = במידה ש: עד כמה שזה נכון.");
  add(4, "The results were significant. ___, the effect was small in practice.", ["That said","Hence","Thereby","Furthermore"], "<b>That said</b> = עם זאת: מסייג את מה שנאמר.");
  add(4, "The experiment was repeated three times ___ ensure accuracy.", ["in order to","so that","whereby","hence"], "<b>in order to</b> = כדי, ואחריה פועל.");
  add(4, "Few studies, ___ any, have examined this question.", ["if","unless","whereas","hence"], "<b>if any</b> = אם בכלל.");
  add(4, "Most participants improved; ___, the control group showed no change.", ["meanwhile","furthermore","thereby","hence"], "<b>meanwhile</b> כאן = ובאותו זמן, לעומת זאת.");
  add(4, "The author ignores economic factors. ___, the argument is incomplete.", ["Accordingly","Conversely","Albeit","Whereby"], "<b>Accordingly</b> = בהתאם לכך, לכן.");
  add(4, "___ the first trial, the second included adults.", ["Unlike","Despite","Hence","Thus"], "<b>Unlike</b> = בשונה מ.");
  // תוספת כדי שבכל תחנה יהיו לפחות 24 שאלות (3 סבבים מלאים בלי חזרה)
  add(1, "The shop was closed, ___ we went home.", ["so","but","or","because"], "<b>so</b> = לכן: התוצאה.");
  add(1, "I can't come today ___ I am sick.", ["because","so","or","then"], "<b>because</b> = כי.");
  add(1, "He is tired ___ happy after the trip.", ["but","or","so","if"], "<b>but</b> = אבל: שני רגשות שונים.");
  add(1, "We can walk ___ take a taxi.", ["or","because","so","but"], "<b>or</b> = או.");
  add(1, "Call me ___ you get home.", ["when","but","or","because"], "<b>when</b> = כאשר.");
  add(1, "I bought bread ___ milk.", ["and","or","but","so"], "<b>and</b> = ו-.");
  add(1, "___ it rains, we will stay inside.", ["If","But","And","So"], "<b>If</b> = אם.");
  add(1, "I need fruit, ___ apples and bananas.", ["for example","because","but","or"], "<b>for example</b> = למשל.");
  add(2, "The tickets were sold out. ___, we watched the game at home.", ["Instead","Moreover","Although","Despite"], "<b>Instead</b> = במקום זה.");
  add(2, "___ he was nervous, he gave a great speech.", ["Although","Because","Therefore","Moreover"], "<b>Although</b> = למרות ש.");
  add(2, "Bring water ___ you get thirsty.", ["in case","although","however","despite"], "<b>in case</b> = למקרה ש.");
  add(2, "He listened to music ___ he cleaned the kitchen.", ["while","therefore","despite","unless"], "<b>while</b> = בזמן ש.");
  add(2, "The bus was late. ___, I missed the first lesson.", ["As a result","However","Instead","Although"], "<b>As a result</b> = כתוצאה מכך.");
  add(2, "The phone is cheap. ___, it has a great camera.", ["Moreover","However","Instead","Unless"], "<b>Moreover</b> = יתרה מזאת.");
  add(2, "The road was icy. ___, the race was cancelled.", ["Therefore","However","Although","For instance"], "<b>Therefore</b> = לכן.");
  add(2, "You won't get in ___ you have a ticket.", ["unless","because","so","moreover"], "<b>unless</b> = אלא אם כן.");
  add(3, "The first chapter is slow; ___, the ending is brilliant.", ["nevertheless","consequently","similarly","so that"], "<b>nevertheless</b> = אף על פי כן.");
  add(3, "Some students prefer mornings, ___ others study best at night.", ["whereas","since","so that","due to"], "<b>whereas</b> = בעוד ש.");
  add(3, "The factory closed. ___, hundreds of workers lost their jobs.", ["Consequently","Whereas","Provided that","In spite of"], "<b>Consequently</b> = כתוצאה מכך.");
  add(3, "The flight was delayed ___ heavy fog.", ["due to","even though","so that","whereas"], "<b>due to</b> = בגלל, ואחריה שם עצם.");
  add(3, "___ she was the youngest, she led the team.", ["Even though","Due to","So that","Similarly"], "<b>Even though</b> = אף על פי ש.");
  add(3, "Plants need light to grow. ___, they need water and minerals.", ["In addition","Whereas","Unless","Even though"], "<b>In addition</b> = בנוסף.");
  add(4, "The hypothesis was rejected; ___, further research is needed.", ["hence","albeit","whereas","notwithstanding"], "<b>hence</b> = לכן.");
  add(4, "The policy succeeded, ___ only partially.", ["albeit","thus","whereby","hence"], "<b>albeit</b> = אם כי.");
  add(4, "Higher prices reduce demand; ___, lower prices increase it.", ["conversely","furthermore","thereby","albeit"], "<b>conversely</b> = להפך.");
  add(4, "The report is detailed. ___, it offers clear recommendations.", ["Furthermore","Conversely","Notwithstanding","Albeit"], "<b>Furthermore</b> = יתרה מזאת.");
  add(4, "Trees absorb carbon, ___ reducing the effects of pollution.", ["thereby","whereas","albeit","conversely"], "<b>thereby</b> = ובכך.");
  add(4, "The two groups differed in age. ___, their results were similar.", ["Nonetheless","Hence","Thereby","Whereby"], "<b>Nonetheless</b> = אף על פי כן (רשמי).");
  add(4, "The questionnaire was translated ___ ensure that all participants understood it.", ["so as to","whereby","albeit","hence"], "<b>so as to</b> = כדי ל-.");
  add(4, "___ previous studies, this one followed participants for ten years.", ["In contrast to","Hence","Thus","Albeit"], "<b>In contrast to</b> = בניגוד ל-.");
  // תוספת (16.11.2026): לפחות 64 שאלות לכל רמה, כדי ש-8 סבבים של 8 שאלות לא יחזרו על אף שאלה.
  // כל שורה: [רמה, משפט, התשובה הנכונה, שלוש תשובות שגויות]. ההסבר נלקח מהטבלה לפי מילת הקישור.
  const XN = {so:"אז, לכן: התוצאה.", because:"כי: אחריה באה הסיבה.", but:"אבל: ניגוד בין שני דברים.", or:"או: בוחרים אחד מהשניים, או אזהרה: אחרת.", if:"אם: תנאי.", when:"כאשר: מתי זה קורה.", then:"ואז: מה בא אחר כך.", finally:"לבסוף: אחרי כל הניסיונות.", "for example":"למשל: דוגמה למה שנאמר.", and:"ו-: מוסיף עוד דבר.", before:"לפני ש.",
    however:"עם זאת: ניגוד למה שציפינו.", moreover:"יתרה מזאת: מוסיף עוד נקודה באותו כיוון.", "as a result":"כתוצאה מכך.", instead:"במקום זה.", "for instance":"לדוגמה.", although:"למרות ש: ואחריה משפט שלם.", despite:"למרות: ואחריה שם עצם.", "in case":"למקרה ש.", unless:"אלא אם כן.", while:"בזמן ש, או בעוד ש.", "because of":"בגלל: ואחריה שם עצם.", "that is why":"בגלל זה: מציג את התוצאה.", therefore:"לכן.", "according to":"לפי: מקור המידע.",
    nevertheless:"אף על פי כן: ניגוד למה שציפינו.", consequently:"כתוצאה מכך.", similarly:"באופן דומה.", "on the other hand":"מצד שני: הצד ההפוך.", "even though":"אף על פי ש: ניגוד חזק.", "so that":"כדי ש: מטרה.", "due to":"בגלל: ואחריה שם עצם.", "in spite of":"למרות: ואחריה שם עצם.", "provided that":"בתנאי ש.", whereas:"בעוד ש: משווה שני מצבים.", "in addition":"בנוסף.", yet:"ובכל זאת: ניגוד אחרי פסיק.",
    hence:"לכן (רשמי).", thus:"לכן, כך (רשמי).", accordingly:"בהתאם לכך.", thereby:"ובכך: התוצאה של הפעולה.", whereby:"שבאמצעותו: איך משהו פועל.", albeit:"אם כי: הסתייגות קצרה.", "in contrast":"לעומת זאת.", nonetheless:"אף על פי כן (רשמי).", conversely:"להפך: המצב ההפוך.", notwithstanding:"למרות (רשמי מאוד).", "that said":"עם זאת: מסייג את מה שנאמר.", unlike:"בשונה מ.", furthermore:"יתרה מזאת (רשמי).", meanwhile:"בינתיים, ובאותו זמן.", "in order to":"כדי: ואחריה פועל.", "so as to":"כדי ל-.", "insofar as":"במידה ש.", "in contrast to":"בניגוד ל-."};
  [
    [1,"She studied hard, ___ she passed the test.","so","but","or","if"],
    [1,"I wanted to go out, ___ it was raining.","but","so","if","then"],
    [1,"We stayed home ___ it was snowing.","because","but","or","so"],
    [1,"Would you like tea ___ coffee?","or","so","because","then"],
    [1,"Wash your hands ___ you eat.","before","because","but","so"],
    [1,"___ the bell rang, the children ran outside.","When","But","Or","So"],
    [1,"First we ate lunch, ___ we went to the park.","then","but","because","or"],
    [1,"We looked everywhere, and ___ we found the keys under the sofa.","finally","because","or","but"],
    [1,"Many animals live on a farm, ___ cows and sheep.","for example","but","so","because"],
    [1,"She plays the piano ___ the guitar.","and","because","so","if"],
    [1,"You can have milk ___ juice, but not both.","or","and","so","because"],
    [1,"I was nervous, ___ I did my best.","but","so","or","if"],
    [1,"It was late, ___ we hurried home.","so","but","or","if"],
    [1,"My phone is old, ___ it works well.","but","so","because","or"],
    [1,"She is happy ___ she won the game.","because","but","or","if"],
    [1,"I was hungry, ___ I ate an apple.","so","but","or","if"],
    [1,"I like winter, ___ my brother likes summer.","but","so","because","if"],
    [1,"We were late ___ the bus did not come.","because","but","so","or"],
    [1,"Hurry up, ___ we will miss the train.","or","so","because","for example"],
    [1,"Some pets are small, ___ hamsters and mice.","for example","but","so","because"],
    [1,"I feel happy ___ I see my friends.","when","but","or","so"],
    [1,"Put on your coat, ___ it is very cold outside.","because","but","or","then"],
    [2,"He studied all night. ___, he failed the exam.","However","Therefore","Moreover","For instance"],
    [2,"The hotel is cheap. ___, it is close to the beach.","Moreover","However","Instead","Unless"],
    [2,"It rained all day. ___, the match was moved to Sunday.","As a result","However","Instead","Moreover"],
    [2,"I do not drink coffee. ___, I drink tea.","Instead","Moreover","Although","In case"],
    [2,"Many fruits are healthy. ___, apples are full of fiber.","For instance","However","Therefore","Instead"],
    [2,"___ it was raining, they went for a walk.","Although","Because of","Instead","Therefore"],
    [2,"___ the heavy rain, the concert went ahead.","Despite","Although","Unless","While"],
    [2,"Take a sweater ___ it gets cold tonight.","in case","despite","however","instead"],
    [2,"I will not go ___ you come with me.","unless","because of","despite","moreover"],
    [2,"She waited outside ___ her brother finished his lesson.","while","unless","despite","therefore"],
    [2,"The match was cancelled ___ the storm.","because of","although","unless","while"],
    [2,"I forgot my wallet. ___ I could not pay.","That is why","However","Although","Unless"],
    [2,"The film was boring. ___, it was too long.","Moreover","However","Instead","Therefore"],
    [2,"She is shy. ___, she gave a wonderful speech.","However","Moreover","Therefore","For instance"],
    [2,"___ he felt sick, he went to work.","Although","Because of","Moreover","Instead"],
    [2,"I like cities ___ my sister prefers the countryside.","while","unless","in case","despite"],
    [2,"Do not open the door ___ you know who is there.","unless","because of","despite","therefore"],
    [2,"She took a map ___ she got lost.","in case","although","however","moreover"],
    [2,"There are many sports. ___, football, tennis and swimming.","For instance","However","As a result","Instead"],
    [2,"The roads were icy. ___, many accidents happened.","As a result","Instead","Although","Unless"],
    [2,"I wanted pasta. ___, there was none left.","However","Moreover","Therefore","For instance"],
    [2,"He did not call. ___, he sent a message.","Instead","Moreover","Although","Because of"],
    [2,"The team lost ___ playing very well.","despite","because of","unless","in case"],
    [2,"___ the bad weather, we had a wonderful trip.","Despite","Unless","Although","In case"],
    [2,"___ the weather report, it will rain tomorrow.","According to","Despite","Because of","Instead of"],
    [2,"___ my teacher, this book is the best for beginners.","According to","Despite","Unless","Although"],
    [2,"He eats a lot of sugar. ___, his teeth are in bad shape.","As a result","However","Instead","Although"],
    [2,"She is rich, ___ she is not happy.","although","because of","instead","in case"],
    [2,"He ran fast ___ he was tired.","although","despite","therefore","moreover"],
    [2,"___ I was cooking, the phone rang.","While","Despite","Unless","Therefore"],
    [2,"The city is noisy. ___, it is never boring.","However","Therefore","For instance","In case"],
    [2,"He broke his leg. ___ he cannot play this season.","That is why","Although","Despite","Unless"],
    [2,"The soup was too hot. ___, I waited a minute before eating.","Therefore","However","Despite","Although"],
    [2,"It is a small school. ___, it has a very good library.","However","Therefore","For instance","Unless"],
    [2,"Many students feel stressed before exams. ___, they sleep badly.","As a result","Instead","Unless","In case"],
    [2,"He is very tall, ___ his brother is quite short.","while","unless","in case","because of"],
    [3,"The tickets were expensive; ___, the hall was full.","nevertheless","consequently","similarly","in addition"],
    [3,"The company lost customers. ___, it had to close two shops.","Consequently","Nevertheless","Similarly","On the other hand"],
    [3,"Cars are fast and convenient. ___, they cause pollution.","On the other hand","Similarly","So that","Provided that"],
    [3,"Tom enjoys reading novels. ___, his sister enjoys reading poetry.","Similarly","Nevertheless","Consequently","On the other hand"],
    [3,"___ she had a fever, she went to the meeting.","Even though","Due to","So that","Provided that"],
    [3,"He took notes ___ he could remember the lecture.","so that","even though","whereas","in spite of"],
    [3,"The match was cancelled ___ bad weather.","due to","even though","whereas","so that"],
    [3,"___ his injury, he finished the race.","In spite of","Due to","Even though","Whereas"],
    [3,"You can enter ___ you show your ticket.","provided that","whereas","even though","in spite of"],
    [3,"My brother loves spicy food, ___ I cannot stand it.","whereas","due to","so that","provided that"],
    [3,"Flights were cancelled ___ the strike.","due to","even though","whereas","so that"],
    [3,"She studied medicine, ___ her parents wanted her to be an artist.","even though","so that","provided that","in addition"],
    [3,"The first plan failed completely. ___, they never gave up.","Nevertheless","Consequently","Similarly","In addition"],
    [3,"The river flooded. ___, hundreds of homes were damaged.","Consequently","Nevertheless","Similarly","On the other hand"],
    [3,"Reading improves vocabulary. ___, it develops imagination.","In addition","Nevertheless","On the other hand","Whereas"],
    [3,"The hotel was luxurious, ___ the service was poor.","yet","so that","due to","provided that"],
    [3,"He is old, ___ he is still very active.","yet","so that","provided that","due to"],
    [3,"Everyone spoke quietly ___ the baby would not wake up.","so that","whereas","even though","in spite of"],
    [3,"I will lend you the book ___ you take care of it.","provided that","whereas","even though","in spite of"],
    [3,"She earns less than her colleague, ___ she works longer hours.","even though","so that","provided that","in addition"],
    [3,"Some countries rely on coal. ___, others use mostly solar power.","On the other hand","Consequently","Similarly","In addition"],
    [3,"Many shops were closed ___ the holiday.","due to","even though","whereas","so that"],
    [3,"He passed ___ not studying much.","in spite of","due to","even though","so that"],
    [3,"The cafe is cheap and friendly. ___, it is close to the university.","In addition","Nevertheless","Consequently","On the other hand"],
    [3,"The government raised taxes. ___, people spent less.","Consequently","Nevertheless","Similarly","In addition"],
    [3,"He saved for years ___ he could buy a house.","so that","even though","whereas","in spite of"],
    [3,"Maya plays the violin beautifully. ___, her sister plays the cello with great skill.","Similarly","Nevertheless","Consequently","On the other hand"],
    [3,"___ the traffic, we arrived on time.","In spite of","Due to","Whereas","So that"],
    [3,"___ the lack of sleep, he felt dizzy.","Due to","In spite of","Even though","Provided that"],
    [3,"The film is long, ___ it is worth watching.","yet","so that","due to","provided that"],
    [3,"He apologized; ___, she did not forgive him.","nevertheless","consequently","similarly","in addition"],
    [3,"Tigers hunt alone, ___ lions hunt in groups.","whereas","due to","so that","provided that"],
    [3,"Heating prices rose. ___, many families wore extra clothes at home.","Consequently","Nevertheless","Similarly","In addition"],
    [3,"Anna enjoys hiking; ___, her husband prefers swimming.","on the other hand","consequently","similarly","in addition"],
    [3,"It was freezing; ___, we went swimming.","nevertheless","consequently","similarly","in addition"],
    [3,"He is generous with his time, ___ his brother is very selfish.","whereas","due to","so that","provided that"],
    [3,"The pilot spoke slowly ___ everyone could understand.","so that","in spite of","whereas","due to"],
    [3,"The weather was awful. ___, hundreds of fans came to the stadium.","Nevertheless","Consequently","Similarly","In addition"],
    [3,"Tickets are available ___ you book before Friday.","provided that","even though","whereas","in spite of"],
    [4,"The soil is poor; ___, few crops grow here.","hence","conversely","in contrast","notwithstanding"],
    [4,"Demand has doubled; ___, prices have risen.","thus","conversely","albeit","notwithstanding"],
    [4,"The committee found errors in the report. ___, it asked for a new version.","Accordingly","Conversely","Notwithstanding","In contrast"],
    [4,"The company reduced waste, ___ lowering its costs.","thereby","albeit","whereby","hence"],
    [4,"The treaty created a framework ___ disputes are settled peacefully.","whereby","thereby","albeit","hence"],
    [4,"Water was scarce; ___, the villagers moved north.","hence","conversely","in contrast","albeit"],
    [4,"The scheme was popular, ___ short-lived.","albeit","hence","thereby","furthermore"],
    [4,"Spring was warm. ___, summer was cold and wet.","In contrast","Hence","Thereby","Furthermore"],
    [4,"The results were disappointing. ___, the team remains optimistic.","Nonetheless","Hence","Thereby","Furthermore"],
    [4,"Urban residents tend to use public transport. ___, rural residents depend on cars.","Conversely","Hence","Thereby","Accordingly"],
    [4,"___ the high cost, the project continued.","Notwithstanding","Whereby","Hence","Thereby"],
    [4,"The plan was ambitious; ___, it was realistic.","that said","hence","thereby","accordingly"],
    [4,"___ his colleagues, he preferred to work alone.","Unlike","Hence","Thus","Thereby"],
    [4,"The sea is warm in summer. ___, it is dangerously cold in winter.","Conversely","Hence","Accordingly","Thereby"],
    [4,"The device is cheap. ___, it is easy to repair.","Furthermore","Conversely","Hence","Notwithstanding"],
    [4,"The tutor explained the theory. ___, the students prepared the examples.","Meanwhile","Hence","Albeit","Whereby"],
    [4,"The bridge was being repaired. ___, traffic was sent through the old tunnel.","Meanwhile","Conversely","Thereby","Notwithstanding"],
    [4,"The author describes the problem clearly. ___, she offers practical solutions.","Furthermore","Conversely","Notwithstanding","Albeit"],
    [4,"The park is free. ___, it has a playground and a cafe.","Furthermore","Hence","Conversely","Nonetheless"],
    [4,"He moved to the capital ___ find better work.","in order to","whereby","albeit","hence"],
    [4,"She spoke slowly ___ be understood.","so as to","thereby","albeit","hence"],
    [4,"The theory holds true ___ the data are accurate.","insofar as","whereby","albeit","hence"],
    [4,"___ the older model, the new version is lighter.","Unlike","Hence","Thereby","Albeit"],
    [4,"___ earlier reports, the new study found no link.","In contrast to","Hence","Thereby","Accordingly"],
    [4,"The survey was repeated ___ confirm the results.","in order to","whereby","thereby","albeit"],
    [4,"The rules were explained clearly, ___ avoiding any confusion.","thereby","albeit","whereby","in contrast"],
    [4,"The loan was approved, ___ with strict conditions.","albeit","hence","thereby","conversely"],
    [4,"Sleep is essential for memory; ___, students should not stay up all night.","thus","conversely","albeit","nonetheless"],
    [4,"The medicine reduces pain; ___, it can cause drowsiness.","that said","hence","thereby","accordingly"],
    [4,"The experiment was costly. ___, it produced no useful results.","Furthermore","Conversely","Hence","Notwithstanding"],
    [4,"The old system was slow and unreliable; ___, the new one is fast.","in contrast","hence","thereby","furthermore"],
    [4,"The council banned cars from the centre, ___ reducing pollution.","thereby","albeit","conversely","in contrast"],
    [4,"Participants were paid; ___, the sample may be biased.","accordingly","albeit","conversely","notwithstanding"],
    [4,"Costs fell sharply; ___, more families could afford a car.","thus","albeit","in contrast","notwithstanding"],
    [4,"The first group received the drug. ___, the second group received a placebo.","Meanwhile","Hence","Albeit","Notwithstanding"],
    [4,"The mayor promised changes. ___, nothing has happened so far.","Nonetheless","Hence","Furthermore","Thereby"],
    [4,"The team won the cup, ___ narrowly.","albeit","hence","thereby","whereby"],
    [4,"Sales rose in the north. ___, they fell in the south.","Conversely","Hence","Accordingly","Thereby"],
    [4,"She read the contract carefully ___ avoid mistakes.","so as to","albeit","hence","thereby"],
    [4,"The dam provides electricity, ___ supporting local industry.","thereby","albeit","whereby","in contrast"],
    [4,"Rents are rising fast; ___, fewer young people can afford to live alone.","hence","albeit","conversely","notwithstanding"],
    [4,"The claim is valid only ___ the sample is representative.","insofar as","whereby","albeit","hence"]
  ].forEach(r => { const k = r[2].toLowerCase(); C.push({s:r[1], o:[r[2], r[3], r[4], r[5]], a:0, lv:r[0], x:"<b>" + r[2] + "</b> = " + (XN[k] || "") }); });
  window.CONNECT_LV = {f1:1, f2:2, f3:3, f4:4};
  // משפטים בודדים ביחידות שהיה בהם צליל שעוד לא נלמד (rest, jumps, play, each, statue, rescue, knew, looked, under)
  window.SENT_PATCH = Object.assign(window.SENT_PATCH || {}, {
    e:   {P4:["Jen lets the hen nap.","ג׳ן נותנת לתרנגולת לנמנם."], P5:["The hen is fed.","התרנגולת שבעה."]},
    u:   {P2:["The pup runs in the mud.","הגור רץ בבוץ."]},
    pay: {P4:["Ray and the jay sit by the bay.","ריי והעורבני יושבים ליד המפרץ."]},
    pea: {P5:["The seal and Jean meet day by day.","כלב הים וג׳ין נפגשים יום אחרי יום."]},
    ew:  {R1:["a blue screw","בורג כחול"], R2:["Sue grew it.","סו גידלה את זה."], R3:["Drew can chew stew.","דרו יכול ללעוס תבשיל."],
          P1:["Drew and Sue go to the zoo.","דרו וסו הולכים לגן החיות."], P3:["Drew: Is it true?","דרו: זה נכון?"],
          P4:["Sue: It is a newt, and it is new!","סו: זה טריטון, והוא חדש!"], P5:["Drew and Sue are in the news!","דרו וסו בחדשות!"]},
    heart2: {P1:["Jean went to her room, but the glove was gone.","ג׳ין הלכה לחדר שלה, אבל הכפפה נעלמה."], P4:["There was the glove, by the dog!","שם הייתה הכפפה, ליד הכלב!"]}
  });
  // תחנה f1 מכוונת ל-B1 עד B2. שבע מילים ברשימה שלה הן C1 לפי אוקספורד, ולכן הוחלפו במילים יומיומיות ברמה המתאימה
  const F1 = {
    landlord:["rent","שכר דירה","The rent goes up a little every year."],
    tenant:["mortgage","משכנתא","They took a mortgage to buy their first flat."],
    utilities:["heating","חימום","The heating in our flat does not work well in winter."],
    leak:["flood","שיטפון, להציף","After the storm, there was a flood in the basement."],
    prescription:["pill","כדור, גלולה","Take one pill in the morning and one at night."],
    thrilled:["delighted","שמח מאוד","She was delighted with her birthday present."],
    postpone:["cancel","לבטל","We had to cancel the trip because I was sick."]
  };
  if(window.VOCAB && VOCAB.f1) VOCAB.f1 = VOCAB.f1.map(v => F1[v[0]] || v);
  const TT = id => (window.TEXTS||[]).find(t => t.id === id);
  const SS = (id, i, en, he, chk) => { const t = TT(id); if(t && t.s[i]) t.s[i] = [en, he].concat(chk === undefined ? t.s[i].slice(2) : (chk ? [chk] : [])); };
  const e9a = TT("e9a"); if(e9a){ e9a.gl = {owner:"בעל הבית", deposit:"פיקדון", lease:"חוזה שכירות", neighborhood:"שכונה", rent:"שכר דירה", afford:"להרשות לעצמך", budget:"תקציב", renovate:"לשפץ", drip:"טפטוף"};
    e9a.q[1] = ["פרט","What does the rent include?",["The bills","Furniture","Breakfast"],0];
    e9a.q[3] = ["הסקה","What will the writer do about the drip?",["Ask the owner to fix it","Ignore it and hope it stops","Move out of the flat at once"],0]; }
  SS("e9a", 1, "The owner / asked for / a deposit / and a two-year lease.", "בעל הבית ביקש פיקדון וחוזה שכירות לשנתיים.");
  SS("e9a", 2, "The neighborhood / is quiet, / and the shops / are close.", "השכונה שקטה, והחנויות קרובות.", ["What did the owner ask for?", ["A deposit and a lease", "A bargain", "A refund"], 0]);
  SS("e9a", 5, "There is also / a small drip / under the sink.", "יש גם טפטוף קטן מתחת לכיור.");
  SS("e9a", 6, "I will ask / the owner / to fix it / before I move in.", "אבקש מבעל הבית לתקן אותו לפני שאעבור.", ["What problem is there?", ["A drip under the sink", "A broken door", "A loud neighbor"], 0]);
  const c9b = TT("c9b"); if(c9b) c9b.gl = {ceiling:"תקרה", repair:"לתקן", plumber:"שרברב", drops:"טיפות"};
  SS("c9b", 2, "For the past week, / water / has been dripping / from the bathroom ceiling.", "בשבוע האחרון מים מטפטפים מתקרת חדר הרחצה.");
  const g9a = TT("g9a"); if(g9a){ g9a.gl = {appointment:"תור, פגישה", pill:"כדור, גלולה", pharmacy:"בית מרקחת", receipt:"קבלה", warranty:"אחריות על מוצר", appliance:"מכשיר חשמלי ביתי", leftovers:"שאריות אוכל", relieved:"נרגעה, שמחה שזה נגמר"};
    g9a.q[2] = ["מילה","מה פירוש relieved?",["נרגעת, שמחה שזה נגמר","כועסת על כולם ורוצה להתווכח","עייפה מאוד ורוצה ללכת לישון"],0]; }
  SS("g9a", 1, "She said / it was only / a mild symptom / of my allergy / and gave me / some pills.", "היא אמרה שזה רק תסמין קל של האלרגיה שלי ונתנה לי כדורים.", ["מה הרופאה נתנה?", ["כדורים", "חשבונית", "סיסמה"], 0]);
  SS("g9a", 2, "The pharmacy / near my house / was closed, / so I had to / cancel my plans / and start the treatment / on Tuesday.", "בית המרקחת ליד הבית שלי היה סגור, אז נאלצתי לבטל את התוכניות שלי ולהתחיל את הטיפול ביום שלישי.");
  // wanted: ה-a נשמעת אחרת אחרי w, וזה נלמד רק בתחנה האחרונה. ביחידת ed ובחזרה שלה היא מוחלפת
  const WP = window.WORD_PATCH = window.WORD_PATCH || {};
  WP.ed = Object.assign(WP.ed || {}, {wanted:["printed","הדפיס"]});
  WP.r6 = Object.assign(WP.r6 || {}, {wanted:["rested","נח"]});
  // תוספת (16.11.2026): 52 שאלות ניסוח מחדש, כך שלכל אחת משתי התחנות יהיו לפחות 48 (8 סבבים של 6 שאלות בלי חזרה)
  window.RESTATE = window.RESTATE || [];
  [
    ["Hardly had the lecture begun when the lights went out.","The lights went out almost as soon as the lecture began.","The lights went out before the lecture was planned.","The lecture was hard because the lights went out.","The lecture ended when the lights went out.","hardly... when = בקושי התחיל... וכבר. שני האירועים כמעט באותו רגע."],
    ["She is by no means satisfied with the results.","She is not at all satisfied with the results.","She is partly satisfied with the results.","She is satisfied by the means she used.","She is satisfied only with some results.","by no means = בשום אופן לא. כלומר: בכלל לא מרוצה."],
    ["The more he practised, the more confident he became.","His confidence grew as his practice increased.","His confidence fell as he practised more.","He practised because he was confident.","He became confident without practising.","the more... the more = ככל ש... כך. שני הדברים גדלים יחד."],
    ["Little did she know that the offer was a trap.","She did not know that the offer was a trap.","She knew a little about the trap.","She knew everything about the offer.","The offer was little and trapped her.","little did she know = היא לא ידעה. זה סדר מילים הפוך של שלילה."],
    ["No sooner had we arrived than it started to rain.","It started to rain immediately after we arrived.","It rained before we arrived.","We arrived because of the rain.","It stopped raining when we arrived.","no sooner... than = ברגע ש. הגשם התחיל מיד אחרי ההגעה."],
    ["The manager would rather work late than leave the report unfinished.","The manager prefers to work late instead of leaving the report unfinished.","The manager prefers to leave the report unfinished.","The manager must work late every day.","The manager would like to finish the report earlier.","would rather... than = מעדיף... מאשר."],
    ["Not only was the hotel expensive, but it was also dirty.","The hotel was both expensive and dirty.","The hotel was expensive but clean.","The hotel was dirty because it was expensive.","The hotel was neither expensive nor dirty.","not only... but also = לא רק... אלא גם. שני הדברים נכונים."],
    ["Had he known about the delay, he would have taken another train.","He did not know about the delay, so he did not take another train.","He knew about the delay and took another train.","He took another train because there was a delay.","He will take another train if there is a delay.","had he known = אילו ידע. כלומר: הוא לא ידע, ולכן לא עשה את זה."],
    ["Only after the results were published did the scientists realise their mistake.","The scientists realised their mistake only when the results were published.","The scientists published the results to hide their mistake.","The scientists made no mistake.","The scientists realised their mistake before publishing.","only after = רק אחרי. ההבנה באה אחרי הפרסום."],
    ["Despite being exhausted, she kept running.","Although she was exhausted, she continued to run.","Because she was exhausted, she stopped running.","She was exhausted after running.","She was not exhausted at all.","despite = למרות. היא המשיכה לרוץ אף שהייתה תשושה."],
    ["The report's conclusions are hardly surprising.","The report's conclusions are what we would expect.","The report's conclusions are extremely surprising.","The report's conclusions are hard to understand.","The report has no conclusions.","hardly surprising = כמעט לא מפתיע, כלומר צפוי."],
    ["It is unlikely that the strike will end this week.","The strike is not expected to end this week.","The strike is expected to end this week.","The strike ended last week.","The strike will end on a certain day.","unlikely = לא סביר. כלומר לא צפוי שהשביתה תיגמר."],
    ["Whatever the cost, they were determined to finish the tunnel.","They would finish the tunnel at any price.","They would stop if the cost was high.","They did not know the cost of the tunnel.","The tunnel was finished at no cost.","whatever the cost = בכל מחיר."],
    ["The new policy has been widely criticised for being too vague.","Many people have said the new policy is not clear enough.","Many people have praised the new policy for being clear.","The new policy was written by critics.","The new policy is too long.","vague = לא ברור. widely criticised = זכה לביקורת רחבה."],
    ["Scarcely anyone attended the opening ceremony.","Almost nobody attended the opening ceremony.","Almost everybody attended the opening ceremony.","The ceremony was open to everybody.","Scarcely anyone was invited to the ceremony.","scarcely anyone = כמעט אף אחד."],
    ["The company is to blame for the delay.","The company caused the delay.","The company was delayed by others.","The company will cause a delay.","The company blames the delay on someone else.","to blame = אשם. החברה גרמה לעיכוב."],
    ["Rarely does the museum receive such a generous donation.","The museum seldom gets such a generous donation.","The museum often receives generous donations.","The museum never gives donations.","The museum rarely needs a donation.","rarely = לעתים רחוקות. סדר המילים ההפוך בא אחרי מילה כזו."],
    ["It was only when he left that she understood how much she needed him.","She understood how much she needed him only after he left.","She understood this before he left.","He left because she understood.","She did not need him when he left.","it was only when = רק כאשר. ההבנה באה אחרי העזיבה."],
    ["Provided that the weather stays dry, the festival will take place.","The festival will take place as long as it does not rain.","The festival will take place even if it rains.","The festival will be dry if it takes place.","The weather will be dry because of the festival.","provided that = בתנאי ש. כלומר רק אם לא יהיה גשם."],
    ["He was made to apologise.","Someone forced him to apologise.","He wanted to apologise.","He made someone apologise.","He apologised to himself.","was made to = אילצו אותו. הוא לא עשה את זה מרצון."],
    ["She has yet to reply to my message.","She has not replied to my message so far.","She replied to my message immediately.","She will never reply to my message.","She replied yesterday, not today.","has yet to = עדיין לא עשתה. אולי תעשה בהמשך."],
    ["I could hardly hear what he said.","I found it very difficult to hear him.","I could hear him clearly.","I did not want to hear him.","I heard everything he said.","hardly = כמעט לא. שמעתי בקושי."],
    ["The two proposals differ only slightly.","There is a small difference between the two proposals.","The two proposals are completely different.","The two proposals are identical.","Only one proposal differs.","only slightly = רק קצת. ההבדל קטן."],
    ["Everyone but Dan signed the petition.","Dan was the only person who did not sign the petition.","Dan was the only person who signed the petition.","Everyone, including Dan, signed the petition.","Dan wrote the petition but did not sign it.","but כאן = חוץ מ. כולם חתמו חוץ מדן."],
    ["The film is not worth seeing.","It is not a good idea to spend time on the film.","The film cannot be seen anywhere.","The film is too expensive to see.","Nobody has seen the film.","not worth = לא כדאי. הסרט לא שווה את הזמן."],
    ["As soon as the doors opened, the crowd rushed in.","The crowd entered immediately after the doors opened.","The crowd waited a long time after the doors opened.","The crowd rushed in before the doors opened.","The doors opened because of the crowd.","as soon as = ברגע ש."],
    ["Despite repeated warnings, the residents stayed in their homes.","The residents stayed although they had been warned several times.","The residents left because of the warnings.","The residents were never warned.","The warnings were repeated by the residents.","despite = למרות. הוזהרו כמה פעמים, ועדיין נשארו."],
    ["He is too proud to ask for help.","His pride stops him from asking for help.","He is proud because he asked for help.","He asks for help very proudly.","He is proud enough to help others.","too... to = יותר מדי... מכדי. הגאווה מונעת ממנו."],
    ["The speaker was barely audible.","It was very hard to hear the speaker.","The speaker was very loud.","The speaker was not present.","The speaker could not hear the audience.","barely audible = בקושי נשמע."],
    ["Unless prices fall, fewer people will buy houses.","If prices do not fall, fewer people will buy houses.","If prices fall, fewer people will buy houses.","Prices will fall because fewer people buy houses.","More people will buy houses if prices do not fall.","unless = אלא אם כן. כלומר: אם המחירים לא יורדים."],
    ["Few would deny that exercise is good for the mind.","Most people agree that exercise is good for the mind.","Most people deny that exercise is good for the mind.","Few people exercise their minds.","Exercise is good only for a few people.","few would deny = מעטים יכחישו, כלומר רובם מסכימים."],
    ["The bridge will not be open to traffic until next spring.","Traffic will be able to use the bridge only from next spring.","Traffic will use the bridge before next spring.","The bridge will be closed after next spring.","The bridge will never be open to traffic.","not until = רק מ-. הגשר ייפתח באביב הבא."],
    ["She succeeded in spite of her lack of experience.","She succeeded even though she had little experience.","She succeeded because she had a lot of experience.","She failed because she lacked experience.","She had no experience, so she did not try.","in spite of = למרות. lack of = חוסר."],
    ["On no account should visitors touch the exhibits.","Visitors must never touch the exhibits.","Visitors may touch some exhibits.","Visitors can touch the exhibits on request.","Visitors should count the exhibits.","on no account = בשום מצב. איסור מוחלט."],
    ["The more expensive the ticket, the better the seat.","Costlier tickets give better seats.","Cheaper tickets give better seats.","Seats become more expensive as tickets get worse.","All seats cost the same.","the more... the better = ככל ש... כך. המחיר והמושב עולים יחד."],
    ["He denied having taken the money.","He said he had not taken the money.","He admitted taking the money.","He refused to take the money.","He gave the money back.","denied = הכחיש. הוא אמר שלא לקח."],
    ["She insisted on paying for the dinner.","She refused to let anyone else pay for the dinner.","She asked someone else to pay for the dinner.","She did not want any dinner.","She forgot to pay for the dinner.","insist on = התעקש. היא לא נתנה לאחרים לשלם."],
    ["The results fell short of expectations.","The results were not as good as people had hoped.","The results were better than expected.","The results were exactly as expected.","The results were too short.","fell short of = לא הגיעו ל. התוצאות היו פחות טובות מהציפייה."],
    ["He would sooner resign than accept the offer.","He prefers to resign rather than accept the offer.","He will resign soon after accepting the offer.","He accepted the offer and then resigned.","He cannot resign because of the offer.","would sooner... than = מעדיף... מאשר."],
    ["It is no use arguing with her.","Arguing with her is pointless.","Arguing with her is useful.","She uses arguments well.","She does not argue with anyone.","no use = חסר תועלת. אין טעם להתווכח."],
    ["The committee is made up of twelve members.","Twelve people make up the committee.","The committee has made twelve members.","The committee has twelve more members than before.","Twelve committees were created.","made up of = מורכב מ."],
    ["Few of the applicants had any relevant experience.","Most of the applicants lacked relevant experience.","Most of the applicants had relevant experience.","Every applicant had relevant experience.","The applicants had too many experiences.","few = מעטים. כלומר לרוב המועמדים לא היה ניסיון."],
    ["He looks down on people who have not been to university.","He thinks he is better than people who did not go to university.","He admires people who did not go to university.","He cannot see people from the university.","He looks at people who are lower than him.","look down on = לזלזל, להסתכל מלמעלה."],
    ["The singer's performance was out of this world.","The singer's performance was truly outstanding.","The singer's performance was average.","The singer was far away from the audience.","The singer's performance was cancelled.","out of this world = יוצא מן הכלל, מדהים."],
    ["The plan is bound to fail without more funding.","The plan will certainly fail unless it gets more money.","The plan may succeed even without more money.","The plan is tied to a fund.","The plan failed because it had too much funding.","bound to = בטוח ש. הכישלון כמעט ודאי."],
    ["Nobody could have predicted the outcome.","It was impossible for anyone to predict the outcome.","Everybody predicted the outcome.","Nobody was interested in the outcome.","The outcome was predicted by one person.","could not have = אי אפשר היה. אף אחד לא יכול היה לחזות."],
    ["She is not so much a writer as a historian.","She is more a historian than a writer.","She is more a writer than a historian.","She is both a famous writer and historian.","She is neither a writer nor a historian.","not so much... as = לא כל כך... כמו. העיקר הוא ההיסטוריה."],
    ["He couldn't help laughing.","He could not stop himself from laughing.","He did not want to laugh.","He laughed to help someone.","He was unable to laugh.","can't help = לא יכול שלא. הוא לא הצליח להפסיק לצחוק."],
    ["The proposal met with strong opposition.","Many people strongly opposed the proposal.","The proposal was met by strong supporters.","The proposal was never discussed.","The proposal was strongly improved.","met with = נתקלה ב. הייתה התנגדות חזקה."],
    ["In the event of fire, use the stairs.","If a fire starts, use the stairs.","Before a fire starts, use the stairs.","Use the stairs only after a fire has ended.","Never use the stairs in a fire.","in the event of = במקרה של."],
    ["He has a tendency to exaggerate.","He often makes things sound bigger than they are.","He rarely exaggerates.","He is unable to tell the truth.","He exaggerates only once.","tendency = נטייה. הוא נוטה להגזים."],
    ["The decision was reached after lengthy discussion.","They decided only after talking for a long time.","They decided without any discussion.","They discussed only after deciding.","The discussion was too short to decide.","lengthy = ארוך. ההחלטה באה אחרי דיון ארוך."]
  ].forEach(r => window.RESTATE.push({s:r[0], o:[r[1], r[2], r[3], r[4]], a:0, x:r[5]}));
  (window.RESTATE || []).forEach((q, i) => { q.st = i % 2 ? "f5" : "f4"; });
  // פירוש לכל מילה בטקסטים המתקדמים שאינה ברשימות אוקספורד ואינה במילים של התחנה (נבדק בסקריפט adv_gloss.py)
  const GL_ADD = {"a9c": {"caf": "קפה (בית קפה, café)", "weekday": "יום חול (לא סוף שבוע)"}, "a10a": {"sunlight": "אור שמש"}, "a10c": {"fist": "אגרוף (יד קפוצה)"}, "a11a": {"grammar": "דקדוק"}, "a11b": {"classmates": "חברים לכיתה"}, "a11c": {"banned": "נאסר", "banning": "איסור", "learners": "לומדים", "wellbeing": "רווחה, הרגשה טובה"}, "a11d": {"bakeries": "מאפיות", "hedgehogs": "קיפודים"}, "a12a": {"relied": "הסתמכו", "ineffective": "לא יעיל", "learners": "לומדים", "quizzes": "בחנים קצרים"}, "a12b": {"conditioners": "מזגנים (air conditioners)", "endanger": "לסכן", "sunlight": "אור שמש"}, "a12c": {"bilingualism": "דו-לשוניות", "replicate": "לשחזר (ניסוי)"}, "a13a": {"shoppers": "קונים", "prone": "נוטה ל-"}, "a13b": {"adolescence": "גיל ההתבגרות", "hormone": "הורמון"}, "a13c": {"livestock": "בעלי חיים במשק (פרות, כבשים)"}, "c9b": {"dripping": "מטפטף"}, "c10a": {"carrier": "נשא, מעביר"}, "c10b": {"preview": "תצוגה מקדימה", "inactive": "לא פעיל"}, "c10c": {"faithfully": "בנאמנות"}, "c10d": {"dripping": "מטפטף", "drips": "טפטופים"}, "c11b": {"evaporates": "מתאדה"}, "c12a": {"wellbeing": "רווחה, הרגשה טובה"}, "c12b": {"rainfall": "כמות גשם", "galaxies": "גלקסיות", "telescopes": "טלסקופים"}, "c12c": {"refocus": "למקד מחדש", "multitask": "לעשות כמה דברים בבת אחת", "multitaskers": "אנשים שעושים כמה דברים בבת אחת"}, "c12d": {"reefs": "שוניות", "microscopic": "זעיר, נראה רק במיקרוסקופ", "expel": "לגרש, להוציא", "resistant": "עמיד", "overfishing": "דיג יתר"}, "c12e": {"carried": "נשא, העביר", "trader": "סוחר", "kilometers": "קילומטרים"}, "c12f": {"forgotten": "נשכח", "unimportant": "לא חשוב"}, "c12g": {"planners": "מתכננים, יומני תכנון", "nutrients": "חומרי הזנה"}, "c13a": {"fatigue": "עייפות", "proven": "הוכח"}, "c13b": {"millimeters": "מילימטרים", "unclear": "לא ברור", "microplastics": "חלקיקי פלסטיק זעירים", "particles": "חלקיקים"}, "c13c": {"magpies": "עורבנים (ציפורים)", "modified": "שונה, עבר שינוי", "scent": "ריח"}, "c13d": {"occurred": "קרה", "eyewitness": "עד ראייה"}, "c13f": {"fifteenth": "חמישה עשר (המאה ה-15)", "movable": "נייד, שאפשר להזיז"}, "c13g": {"vertebrates": "בעלי חוליות", "contagion": "הידבקות"}, "e11b": {"doomed": "נידון לכישלון"}, "e13a": {"streak": "רצף", "overestimate": "להעריך יותר מדי"}, "e13b": {"impartiality": "חוסר משוא פנים", "neutrality": "ניטרליות", "crises": "משברים", "respectful": "מכבד"}, "e10a": {"pigeons": "יונים"}, "e12b": {"resilient": "עמיד, גמיש נפשית"}, "g9a": {"allergy": "אלרגיה", "technician": "טכנאי"}, "g11a": {"rigidly": "בנוקשות", "admitting": "להודות"}, "g12a": {"methodological": "מתודולוגי, של שיטת המחקר", "measurable": "שאפשר למדוד"}, "g13a": {"hardship": "קושי, מצוקה", "resilience": "חוסן", "willpower": "כוח רצון"}};
  Object.entries(GL_ADD).forEach(([id,m])=>{ const t=TT(id); if(t) t.gl=Object.assign({}, t.gl||{}, m); });
  // ארבע מילים שנמצאו בבדיקת שכיחות (wordfreq, 16.11.2026) ועדיין היה חסר להן פירוש
  Object.entries({c11b:{saltier:"מלוח יותר", saltiest:"המלוח ביותר"}, c11d:{busier:"עמוס יותר"}, c12g:{greenhouses:"חממות"}}).forEach(([id,m])=>{ const t=TT(id); if(t) t.gl=Object.assign({}, t.gl||{}, m); });
  // מילים פחות שכיחות בתחנות הנמוכות (נמצאו בבדיקת שכיחות). הן ניתנות לקריאה לפי הצלילים של התחנה, ועכשיו יש להן גם פירוש
  Object.entries({w2e:{swam:"שחו"}, w3a:{poke:"דחיפה קטנה", slid:"החליק"}, w5d:{toot:"טוט (קול של צופר)"}, w5e:{frown:"להזעיף פנים"},
    w6d:{quilts:"שמיכות טלאים", snug:"נעים וחמים"}, w7c:{organizes:"מסדר"}, w7d:{chuckled:"צחקק"}, w8c:{candlelight:"אור נר", bravest:"האמיץ ביותר"},
    w8d:{blurry:"מטושטש"}, w8e:{bookshelf:"מדף ספרים"}, w8f:{thistle:"דרדר (צמח קוצני)"}, b2c:{stump:"גדם של עץ"}, b7c:{campers:"חניכים במחנה"},
    b8a:{wisest:"החכם ביותר"}, b8b:{bounces:"קופץ בחזרה"}, w0f:{dub:"הברה בחרוז משעשע"}}).forEach(([id,m])=>{ const t=TT(id); if(t) t.gl=Object.assign({}, t.gl||{}, m); });
  // שאלות נוספות למילות קישור, מתוך הטקסטים של כל תחנה (16.11.2026): משפט מהטקסט עם מקום ריק במקום מילת הקישור.
  // רק מילות קישור של הרמה של התחנה, והתשובות השגויות מאותה רמה.
  const CW = {1:["because","but","so","for example"], 2:["however","although","therefore","moreover","instead","while","unless","despite","as a result","for instance","in case"],
    3:["nevertheless","consequently","whereas","on the other hand","similarly","even though","so that","due to","provided that","in spite of","in addition","yet"],
    4:["hence","thus","albeit","conversely","furthermore","whereby","thereby","notwithstanding","in contrast","accordingly","nonetheless","meanwhile","that said"]};
  const TY = {because:"S",although:"S",while:"S",unless:"S","even though":"S","so that":"S","provided that":"S","in case":"S",whereas:"S",whereby:"S",albeit:"P",
    but:"C",so:"C",yet:"C", despite:"P","due to":"P","in spite of":"P",notwithstanding:"P"};
  const CAT = {but:"contrast",however:"contrast",although:"contrast",nevertheless:"contrast",yet:"contrast",whereas:"contrast","even though":"contrast","on the other hand":"contrast",despite:"contrast","in spite of":"contrast",conversely:"contrast","in contrast":"contrast",nonetheless:"contrast",albeit:"contrast",notwithstanding:"contrast","that said":"contrast",
    so:"result",therefore:"result","as a result":"result",consequently:"result",hence:"result",thus:"result",accordingly:"result",thereby:"result",
    moreover:"add","in addition":"add",furthermore:"add",similarly:"add","for example":"example","for instance":"example",because:"cause","due to":"cause",
    unless:"cond","provided that":"cond","in case":"cond","so that":"purpose",while:"time",meanwhile:"time",instead:"alt",whereby:"means"};
  const XP = {}; C.forEach(q => { const k=q.o[q.a].toLowerCase(); if(!XP[k]) XP[k]=q.x; });
  const have = new Set(C.map(q => q.s));
  const cap = (w, up) => up ? w[0].toUpperCase() + w.slice(1) : w;
  [1,2,3,4].forEach(lv => {
    const words = CW[lv].slice().sort((a,b) => b.length - a.length);
    (window.TEXTS||[]).filter(t => ({1:[7,8,9],2:[9,10],3:[10,11],4:[11,12,13]})[lv].includes(t.w)).forEach(t => (t.s||[]).forEach(s0 => {
      const txt = s0[0].replace(/\s*\/\s*/g, " ").replace(/\s+/g, " ").trim();
      if(txt.length > 150) return;
      const taken = [];   // מקומות שכבר הפכו לשאלה, כדי ש-so לא יתפוס את so that
      for(const w of words){ if(!txt) break;
        const m = txt.match(new RegExp("(^|[^A-Za-z])(" + w + ")(?![A-Za-z])", "i"));
        if(!m) continue;
        const at = m.index + m[1].length, up = at === 0;
        if(taken.some(r => at < r[1] && at + w.length > r[0])) continue;
        const s = txt.slice(0, at) + "___" + txt.slice(at + w.length);
        if(have.has(s)) continue;
        // סוג דקדוקי: S = לפני משפט שלם (although), A = מילה עם פסיק (however,), P = לפני שם עצם (despite), C = מחבר (but)
        const ty = x => TY[x] || "A", T0 = ty(w), after = txt.slice(at + w.length);
        if(T0 === "A" && !/^,/.test(after)) continue;          // מילה כזו באה עם פסיק אחריה
        if(T0 === "P" && /^,/.test(after)) continue;
        if(T0 === "C" && at === 0) continue;                   // But/So/Yet בתחילת משפט אפשר להחליף ביותר ממילה אחת, ולכן לא לוקחים
        if(T0 === "C" && at > 0 && !/,\s*$/.test(txt.slice(0, at))) continue;   // but/so/yet רק כשהן מחברות שני משפטים, אחרי פסיק
        const okT = {S:["A","P"], A:["S","P"], P:["S","A","C"], C:["A","P"]}[T0];
        const sameCat = x => CAT[x] && CAT[x] === CAT[w];
        let pool = CW[lv].filter(x => x !== w && okT.includes(ty(x)) && !sameCat(x));
        if(pool.length < 3) pool = pool.concat([].concat(CW[lv-1]||[], lv===1 ? CW[2] : []).filter(x => x !== w && okT.includes(ty(x)) && !sameCat(x) && !pool.includes(x)));
        if(pool.length < 3) continue;
        const others = pool.slice(0, 12).sort(() => Math.random() - .5).slice(0, 3);
        have.add(s); taken.push([at, at + w.length]);
        C.push({s, o:[cap(w, up)].concat(others.map(x => cap(x, up))), a:0, lv, src:t.id,
                x:(XP[w] || "<b>" + w + "</b>") + " (המשפט מתוך הטקסט <bdi>" + (t.t||"") + "</bdi>)"});
        break;   // שאלה אחת מכל משפט, כדי שלא יופיע אותו משפט פעמיים עם חור אחר
      }
    }));
  });})();
;
/* ---- js/data/word-families-a.js ---- */
/* חלק דיבר ומשפחת מילים: נתוני %s (סעיף 2.2). שורה: מילה|חלק דיבר|קרובות (מילה:חלק דיבר, ...). הקוד שבונה את WORD_FAMILY ב-word-families.js, שנטען אחריו. */
(window.WF_RAW=window.WF_RAW||[]).push(`
appointment|n|appoint:v
receipt|n|receive:v
schedule|n/v|
ingredient|n|
grocery|n|grocer:n
rent|n/v|renter:n
mortgage|n|
deposit|n/v|
wardrobe|n|
appliance|n|apply:v
neighborhood|n|neighbor:n
heating|n|heat:n/v, heater:n
renovate|v|renovation:n
lease|n/v|
flood|n/v|
refund|n/v|
warranty|n|
discount|n/v|
budget|n/v|
afford|v|affordable:adj
bargain|n|
purchase|n/v|purchaser:n
deliver|v|delivery:n
cashier|n|
invoice|n|
symptom|n|symptomatic:adj
pill|n|
dizzy|adj|dizziness:n
allergic|adj|allergy:n
pharmacy|n|pharmacist:n
recover|v|recovery:n
treatment|n|treat:v
reservation|n|reserve:v, reserved:adj
itinerary|n|
baggage|n|
delay|n/v|
departure|n|depart:v
destination|n|
commute|n/v|commuter:n
accommodation|n|accommodate:v
souvenir|n|
customs|n|custom:n
deadline|n|
resign|v|resignation:n
promotion|n|promote:v
embarrassed|adj|embarrass:v, embarrassment:n, embarrassing:adj
grateful|adj|gratitude:n, gratefully:adv
disappointed|adj|disappoint:v, disappointment:n, disappointing:adj
jealous|adj|jealousy:n
relieved|adj|relief:n, relieve:v
curious|adj|curiosity:n, curiously:adv
annoyed|adj|annoy:v, annoyance:n, annoying:adj
delighted|adj|delight:n/v, delightful:adj
awkward|adj|awkwardly:adv, awkwardness:n
generous|adj|generosity:n, generously:adv
stubborn|adj|stubbornness:n, stubbornly:adv
apologize|v|apology:n, apologetic:adj
cancel|v|cancellation:n
deserve|v|
refuse|v|refusal:n
leftovers|n|
ripe|adj|ripen:v
spicy|adj|spice:n
bland|adj|
seasoning|n|season:v
password|n|
battery|n|
install|v|installation:n
subscribe|v|subscription:n, subscriber:n
notification|n|notify:v
decrease|v|decrease:n
species|n|
habitat|n|
observe|v|observation:n, observer:n
moreover|adv|
challenge|n|challenge:v, challenging:adj
establish|v|establishment:n, established:adj
failure|n|fail:v
unique|adj|uniquely:adv, uniqueness:n
equal|adj|equality:n, equally:adv
freedom|n|free:adj, freely:adv
adapt|v|adaptation:n, adaptable:adj
ancestor|n|ancestry:n
bacteria|n|
carbon|n|
conduct|v|conduct:n, conductor:n
demand|n|demand:v, demanding:adj
distribute|v|distribution:n, distributor:n
fossil|n|
gradually|adv|gradual:adj
issue|n|issue:v
rural|adj|
urban|adj|urbanize:v, urbanization:n
shortage|n|short:adj
widespread|adj|spread:v
tropical|adj|tropics:n
acknowledge|v|acknowledgment:n
adequate|adj|adequately:adv, inadequate:adj
apparent|adj|apparently:adv
comprehensive|adj|comprehend:v, comprehension:n
considerable|adj|consider:v, considerably:adv
deliberate|adj|deliberately:adv, deliberate:v
eliminate|v|elimination:n
fundamental|adj|fundamentally:adv
inevitable|adj|inevitably:adv
initial|adj|initially:adv
obstacle|n|
precise|adj|precisely:adv, precision:n
pursue|v|pursuit:n
tendency|n|tend:v
thorough|adj|thoroughly:adv
reveal|v|revelation:n
emerge|v|emergence:n
enhance|v|enhancement:n
exceed|v|excess:n, excessive:adj
distinct|adj|distinction:n, distinctly:adv
accommodate|v|accommodation:n
aspect|n|
assess|v|assessment:n
associate|v|association:n, associate:n
capacity|n|capable:adj
circumstance|n|
collapse|v|collapse:n
demonstrate|v|demonstration:n
discourage|v|courage:n, encourage:v
distinguish|v|distinction:n, distinguished:adj
dominate|v|dominant:adj, domination:n
dramatic|adj|drama:n, dramatically:adv
ensure|v|
exploit|v|exploitation:n
illustrate|v|illustration:n
incentive|n|
inhabitant|n|inhabit:v
integrate|v|integration:n
overcome|v|
perspective|n|
prospect|n|prospective:adj
reinforce|v|reinforcement:n
reputation|n|reputable:adj
retain|v|retention:n
stimulate|v|stimulus:n, stimulation:n
transform|v|transformation:n
negotiate|v|negotiation:n, negotiator:n
embrace|v|embrace:n
implement|v|implementation:n
initiative|n|initial:adj
undergo|v|
controversial|adj|controversy:n
constant|adj|constantly:adv
contribute|v|contribution:n, contributor:n
sustain|v|sustainable:adj, sustainability:n
compensate|v|compensation:n
constitute|v|constitution:n
dilemma|n|
eligible|adj|eligibility:n
enforce|v|enforcement:n
flourish|v|
interfere|v|interference:n
mandatory|adj|mandate:n
mutual|adj|mutually:adv
neglect|v|neglect:n
prevail|v|prevalent:adj, prevalence:n
profound|adj|profoundly:adv
scope|n|
strive|v|
substantial|adj|substantially:adv
suppress|v|suppression:n
tackle|v|
thrive|v|
tolerate|v|tolerance:n, tolerant:adj
empower|v|power:n, empowerment:n
viable|adj|viability:n
attain|v|attainment:n
disclose|v|disclosure:n
advocate|n|advocate:v, advocacy:n
arbitrary|adj|arbitrarily:adv
attribute|v|attribute:n, attribution:n
conceal|v|concealment:n
deteriorate|v|deterioration:n
diminish|v|
elaborate|v|elaborate:adj, elaboration:n
explicit|adj|explicitly:adv
hostile|adj|hostility:n
inherent|adj|inherently:adv
prominent|adj|prominence:n
reluctant|adj|reluctance:n, reluctantly:adv
resemble|v|resemblance:n
subtle|adj|subtlety:n, subtly:adv
undermine|v|
vulnerable|adj|vulnerability:n
persistent|adj|persist:v, persistence:n
amend|v|amendment:n
harvest|v|harvest:n
absurd|adj|absurdity:n, absurdly:adv
accessible|adj|access:n/v, accessibility:n
`);
;
/* ---- js/data/word-families-b.js ---- */
/* חלק דיבר ומשפחת מילים: נתוני %s (סעיף 2.2). שורה: מילה|חלק דיבר|קרובות (מילה:חלק דיבר, ...). הקוד שבונה את WORD_FAMILY ב-word-families.js, שנטען אחריו. */
(window.WF_RAW=window.WF_RAW||[]).push(`
accomplishment|n|accomplish:v
accountable|adj|account:n, accountability:n
adhere|v|adherence:n
alert|adj|alert:v
appealing|adj|appeal:n/v
aspire|v|aspiration:n
authentic|adj|authenticity:n
autonomy|n|autonomous:adj
breakthrough|n|
burden|n|burden:v
capability|n|capable:adj
cautious|adj|caution:n, cautiously:adv
clarity|n|clear:adj, clarify:v
clash|n|clash:v
collaborate|v|collaboration:n
compelling|adj|compel:v
competent|adj|competence:n
compromise|n|compromise:v
consensus|n|
constraint|n|constrain:v
credible|adj|credibility:n
curiosity|n|curious:adj
dedicated|adj|dedicate:v, dedication:n
dignity|n|dignified:adj
eager|adj|eagerness:n, eagerly:adv
endure|v|endurance:n
equality|n|equal:adj
fragile|adj|fragility:n
heritage|n|inherit:v
immense|adj|immensely:adv
injustice|n|just:adj, justice:n
inspiration|n|inspire:v, inspiring:adj
legacy|n|
loyalty|n|loyal:adj
meaningful|adj|mean:v, meaning:n
accumulate|v|accumulation:n
allocate|v|allocation:n
discourse|n|
dispute|n|dispute:v
domain|n|
empirical|adj|empirically:adv
integrity|n|
manipulate|v|manipulation:n
predominantly|adv|predominant:adj
premise|n|
rational|adj|rationally:adv, rationality:n
scrutiny|n|scrutinize:v
simultaneously|adv|simultaneous:adj
stability|n|stable:adj
threshold|n|
underlying|adj|underlie:v
yield|v|yield:n
coincide|v|coincidence:n
ratio|n|
reside|v|resident:n, residence:n
trigger|v|trigger:n
adaptation|n|adapt:v
adverse|adj|adversely:adv
aesthetic|adj|aesthetics:n
analogy|n|analogous:adj
articulate|v|articulate:adj
assert|v|assertion:n
boundary|n|
classification|n|classify:v
cognitive|adj|cognition:n
collective|adj|collect:v, collectively:adv
comparable|adj|compare:v, comparison:n
complexity|n|complex:adj
consistency|n|consistent:adj, consistently:adv
contradiction|n|contradict:v
correlate|v|correlation:n
correlation|n|correlate:v
density|n|dense:adj
dimension|n|dimensional:adj
distinction|n|distinct:adj
distinctive|adj|distinct:adj, distinction:n
ecological|adj|ecology:n
efficiency|n|efficient:adj, efficiently:adv
elevate|v|elevation:n
embed|v|
enrich|v|rich:adj, enrichment:n
entity|n|
equation|n|equate:v
formulate|v|formula:n
hierarchy|n|hierarchical:adj
ideology|n|ideological:adj
imminent|adj|
indicator|n|indicate:v, indication:n
induce|v|induction:n
inhibit|v|inhibition:n
interference|n|interfere:v
linear|adj|line:n
logic|n|logical:adj, logically:adv
magnitude|n|
methodology|n|method:n
migration|n|migrate:v, migrant:n
minimal|adj|minimum:n, minimize:v
motive|n|motivate:v, motivation:n
parameter|n|
partial|adj|partially:adv, part:n
philosophical|adj|philosophy:n, philosopher:n
precedent|n|precede:v
precision|n|precise:adj
prevalence|n|prevalent:adj
reasoning|n|reason:n/v
relevance|n|relevant:adj
rhetoric|n|rhetorical:adj
simulate|v|simulation:n
stimulus|n|stimulate:v
synthesis|n|synthesize:v
systematic|adj|system:n, systematically:adv
theoretical|adj|theory:n, theoretically:adv
variable|n|vary:v, variation:n
verify|v|verification:n
validity|n|valid:adj, validate:v
ambiguous|adj|ambiguity:n
contradict|v|contradiction:n
feasible|adj|feasibility:n
fluctuate|v|fluctuation:n
obscure|adj|obscure:v, obscurity:n
plausible|adj|plausibly:adv
rigid|adj|rigidity:n
scarce|adj|scarcity:n
skeptical|adj|skeptic:n, skepticism:n
superficial|adj|superficially:adv
alleviate|v|alleviation:n
ambivalent|adj|ambivalence:n
analogous|adj|analogy:n
arduous|adj|
astute|adj|astutely:adv
austere|adj|austerity:n
candid|adj|candor:n, candidly:adv
circumvent|v|
coerce|v|coercion:n
condone|v|
cogent|adj|
cryptic|adj|
dwindle|v|
eccentric|adj|eccentricity:n
elusive|adj|elude:v
ephemeral|adj|
exacerbate|v|
exemplify|v|example:n
fallacy|n|fallacious:adj
fastidious|adj|
futile|adj|futility:n
gratuitous|adj|gratuitously:adv
hinge|v|hinge:n
impartial|adj|partial:adj, impartiality:n
impede|v|impediment:n
impending|adj|impend:v
inadvertently|adv|inadvertent:adj
incessant|adj|incessantly:adv
indifferent|adj|indifference:n
indispensable|adj|
lucid|adj|lucidity:n
meticulous|adj|meticulously:adv
mundane|adj|
nuance|n|nuanced:adj
oblivious|adj|oblivion:n
pragmatic|adj|pragmatism:n, pragmatically:adv
precarious|adj|precariously:adv
prudent|adj|prudence:n, prudently:adv
reconcile|v|reconciliation:n
redundant|adj|redundancy:n
repercussion|n|
scrupulous|adj|scruple:n, scrupulously:adv
tenacious|adj|tenacity:n
trivial|adj|triviality:n
ubiquitous|adj|
unanimous|adj|unanimously:adv
verbose|adj|verbosity:n
volatile|adj|volatility:n
wane|v|
zealous|adj|zeal:n, zealot:n
outweigh|v|weigh:v, weight:n
cumulative|adj|accumulate:v
deduce|v|deduction:n
erode|v|erosion:n
intrinsic|adj|intrinsically:adv
mitigate|v|mitigation:n
paradigm|n|
paradox|n|paradoxical:adj
peripheral|adj|periphery:n
refute|v|refutation:n
resilient|adj|resilience:n
tangible|adj|
validate|v|validation:n, valid:adj
versatile|adj|versatility:n
corroborate|v|corroboration:n
mediate|v|mediation:n, mediator:n
abundant|adj|abundance:n
hinder|v|hindrance:n
withstand|v|stand:v
coherent|adj|coherence:n, coherently:adv
`);
;
/* ---- js/data/word-families.js ---- */
/* word-families.js: בונה את window.WORD_FAMILY (מילה: {pos, fam}) ו-window.WORD_POS_HE מהשורות ש-word-families-a.js ו-word-families-b.js שמו ב-window.WF_RAW.
   חלקי דיבר: n שם עצם, v פועל, adj תואר, adv תואר הפועל (n/v = שניהם באותה צורה). בלי קרובות = אין משפחה ולא מציגים.
   נטען אחרי שני קובצי הנתונים, ומשאיר את VOCAB כמו שהוא. */
(function(){
  const POS_HE = { n:"שם עצם", v:"פועל", adj:"תואר", adv:"תואר הפועל" };
  const WF = {};
  window.WF_RAW.join("\n").split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    const [w, pos, rel] = l.split("|");
    WF[w] = { pos: pos, fam: (rel || "").split(",").map(x => x.trim()).filter(Boolean).map(x => x.split(":")) };
  });
  window.WORD_POS_HE = POS_HE;
  window.WORD_FAMILY = WF;
})();
;
/* ---- js/data/vocab-topics.js ---- */
/* vocab-topics.js: הרחבת האוצר המתקדם לפי ארבעה נושאים (סעיף 2.3 בתוכנית, 30.11.2026).
   80 מילים (20 לכל נושא: מדע, חברה, סביבה, כלכלה), כולן ברמת C1 לפי Oxford 3000/5000 האמריקאי
   (נבדק מול American_Oxford_3000/5000_by_CEFR_level.pdf), ושלא מופיעות כבר בשום רשימה אחרת.
   המילים נוספות לתחנה f4 (אקדמית). כל מילה מסומנת בנושא ב-window.WORD_TOPIC, ובנוסף מקבלת חלק דיבר ומשפחה ב-window.WORD_FAMILY.
   פורמט שורה: מילה | חלק דיבר | פירוש | משפט דוגמה (המילה מופיעה בו בדיוק) | קרובות (מילה:חלק דיבר, ...)
   נטען אחרי word-families.js. */
(function(){
  const TOPICS = {
    science: { he: "מדע", rows: `
hydrogen|n|מימן|Water is made of hydrogen and oxygen.|
laser|n|לייזר|The doctor used a laser to repair the eye.|
magnetic|adj|מגנטי|The Earth has a strong magnetic field.|magnet:n, magnetism:n
gravity|n|כוח המשיכה|Gravity keeps the planets in orbit around the sun.|gravitational:adj
specimen|n|דגימה|The scientist placed the specimen under the microscope.|
spectrum|n|ספקטרום, מגוון רחב|A rainbow shows the whole spectrum of light.|
mathematical|adj|מתמטי|The mathematical model predicted the result.|mathematics:n, mathematician:n
experimental|adj|ניסויי|The drug is still at the experimental stage.|experiment:n/v
statistical|adj|סטטיסטי|The statistical analysis showed a clear trend.|statistics:n, statistically:adv
evolutionary|adj|אבולוציוני|Darwin developed the evolutionary theory.|evolution:n, evolve:v
diagnose|v|לאבחן|Doctors diagnosed the illness in its early stage.|diagnosis:n
diagnosis|n|אבחנה|An early diagnosis can save lives.|diagnose:v
infect|v|להדביק|The virus can infect both children and adults.|infection:n, infectious:adj
epidemic|n|מגפה, התפרצות רחבה|The epidemic spread quickly across the country.|
outbreak|n|התפרצות (של מחלה)|An outbreak of flu closed the school.|
chronic|adj|כרוני|She suffers from chronic back pain.|chronically:adv
formula|n|נוסחה|The formula for water is H2O.|formulate:v
vacuum|n|ואקום, חלל ריק|Sound cannot travel through a vacuum.|
sphere|n|כדור, תחום|The Earth is almost a perfect sphere.|spherical:adj
crystal|n|גביש|Salt forms a crystal when the water dries.|crystalline:adj
`},
    society: { he: "חברה", rows: `
inequality|n|אי-שוויון|Inequality between rich and poor is growing.|equal:adj, equality:n
discrimination|n|אפליה|The law forbids discrimination at work.|discriminate:v
prejudice|n|דעה קדומה|Prejudice against newcomers is still common.|prejudiced:adj
stereotype|n|סטריאוטיפ, דעה קדומה על קבוצה|The film breaks the stereotype of the lazy teenager.|stereotype:v, stereotypical:adj
citizenship|n|אזרחות|She applied for citizenship after ten years.|citizen:n
civic|adj|אזרחי|Voting is a basic civic duty.|civil:adj
solidarity|n|סולידריות, הזדהות|The workers showed solidarity with the strikers.|
humanitarian|adj|הומניטרי|The country sent humanitarian aid after the flood.|humanity:n
literacy|n|אוריינות, יכולת קריאה וכתיבה|The program raised literacy among adults.|literate:adj
legislation|n|חקיקה|New legislation protects young workers.|legislate:v, legislative:adj
referendum|n|משאל עם|The country held a referendum on the new law.|
activist|n|פעיל חברתי|The activist organized a march for equal rights.|activism:n, active:adj
corruption|n|שחיתות|The mayor was accused of corruption.|corrupt:adj/v
privilege|n|זכות מיוחדת, פריבילגיה|Education should be a right, not a privilege.|privileged:adj
tolerance|n|סובלנות|Tolerance is essential in a diverse society.|tolerate:v, tolerant:adj
compassion|n|חמלה|The nurse treated every patient with compassion.|compassionate:adj
adolescent|n|מתבגר|An adolescent needs more sleep than an adult.|adolescence:n
pension|n|קצבת פרישה|He lives on a small pension.|pensioner:n
asylum|n|מקלט מדיני|Many refugees apply for asylum in Europe.|
mainstream|adj|מקובל, זרם מרכזי|The idea was once rare but is now mainstream.|mainstream:n
`},
    environment: { he: "סביבה", rows: `
coastal|adj|חופי|Coastal towns suffer most from rising seas.|coast:n
agricultural|adj|חקלאי|The valley is rich agricultural land.|agriculture:n
timber|n|עץ לבנייה, עצים כרותים|The house was built from local timber.|
terrain|n|שטח (קרקע)|The terrain in the mountains is rough and steep.|
cattle|n|בקר|Cattle graze on the hills all summer.|
conserve|v|לשמור, לחסוך|We must conserve water during the dry season.|conservation:n
preservation|n|שימור|The preservation of old forests is a priority.|preserve:v
indigenous|adj|ילידי, מקומי|Indigenous people have lived here for thousands of years.|
marine|adj|ימי|Marine life is rich near the coral reef.|
dam|n|סכר|The new dam produces electricity for the region.|dam:v
drain|v|לנקז, לרוקן|Farmers drained the swamp to plant crops.|drain:n, drainage:n
debris|n|פסולת, שברים|Debris from the storm covered the road.|
residue|n|שארית|The factory left a toxic residue in the river.|
hazard|n|סכנה|Old batteries are an environmental hazard.|hazardous:adj
tide|n|גאות ושפל|The tide comes in twice a day.|tidal:adj
cultivate|v|לעבד (אדמה), לטפח|Farmers cultivate rice in the wet fields.|cultivation:n
toxic|adj|רעיל|Toxic waste was dumped into the lake.|toxin:n, toxicity:n
breed|v|להתרבות, לגדל|Many birds breed in the north during summer.|breed:n, breeding:n
nest|n|קן|The bird built a nest in the old tree.|nest:v
predator|n|טורף|The lion is a top predator in the savanna.|prey:n, predatory:adj
`},
    economy: { he: "כלכלה", rows: `
deficit|n|גירעון|The government has a large budget deficit.|
surplus|n|עודף|The farm sold its surplus at the local market.|surplus:adj
subsidy|n|סובסידיה, סיוע ממשלתי|Farmers receive a subsidy from the state.|subsidize:v
taxpayer|n|משלם מסים|The taxpayer pays for public roads and schools.|tax:n/v
commodity|n|סחורה, מוצר גלם|Oil is the most traded commodity in the world.|
commerce|n|מסחר|The port city grew rich through commerce.|commercial:adj
monopoly|n|מונופול|The company has a monopoly on train travel.|monopolize:v
bankruptcy|n|פשיטת רגל|The firm filed for bankruptcy last year.|bankrupt:adj
shareholder|n|בעל מניות|Shareholders voted on the new plan.|share:n/v
transaction|n|עסקה, פעולה כספית|Every transaction is recorded by the bank.|transact:v
expenditure|n|הוצאה|Government expenditure on health went up.|expend:v
productivity|n|פריון, יעילות ייצור|New machines raised productivity in the factory.|productive:adj, produce:v
profitable|adj|רווחי|The small shop became profitable in its second year.|profit:n, profitability:n
merger|n|מיזוג|The merger created the largest bank in the country.|merge:v
franchise|n|זיכיון|She opened a franchise of a famous coffee chain.|
auction|n|מכרז, מכירה פומבית|The painting was sold at an auction.|auction:v
venture|n|מיזם|Their new business venture failed within a year.|venture:v
earnings|n|הכנסות, רווחים|Company earnings rose by ten percent.|earn:v
fiscal|adj|פיסקלי, תקציבי|The fiscal year ends in December.|fiscally:adv
privatization|n|הפרטה|The privatization of the railway was controversial.|private:adj, privatize:v
`}
  };
  const V = (window.VOCAB = window.VOCAB || {}); V.f4 = V.f4 || [];
  const have = new Set(Object.values(V).flat().map(v => v[0]));
  const WT = (window.WORD_TOPIC = window.WORD_TOPIC || {}), WF = (window.WORD_FAMILY = window.WORD_FAMILY || {});
  window.TOPIC_HE = {};
  Object.keys(TOPICS).forEach(k => {
    window.TOPIC_HE[k] = TOPICS[k].he;
    TOPICS[k].rows.split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
      const [w, pos, he, ex, rel] = l.split("|").map(x => x.trim());
      if (have.has(w)) { console.warn("vocab-topics: מילה כפולה", w); return; }
      have.add(w);
      V.f4.push([w, he, ex]);
      WT[w] = k;
      WF[w] = { pos: pos, fam: (rel || "").split(",").map(x => x.trim()).filter(Boolean).map(x => x.split(":")) };
    });
  });
})();
;
/* ---- js/data/vocab-gap-f1.js ---- */
/* vocab-gap-f1.js: מילים שחסרו באתר לתחנה f1 (יומיומי), רמות A1 עד B1 לפי Oxford 3000 האמריקאי (נבדק מול ה-PDF לפי רמה, שלב 4.3 בתוכנית עבודה 2).
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). אין כאן מילים רגישות (אלכוהול, נשק, אלימות). המילים נכנסות ל-VOCAB.f1 בקובץ vocab-gap-loader.js.
   אין מילה בשתי רשימות: הטוען מדלג על כפילות ומדפיס אזהרה. */
(window.GAP_RAW = window.GAP_RAW || {}).f1 = `
actress|n|שחקנית|The actress won a prize.
awesome|adj|מדהים (בשיחה)|The concert was awesome.
baseball|n|בייסבול|My cousin plays baseball.
beginning|n|התחלה|The beginning of the book is funny.
blog|n|בלוג|She writes a blog about food.
boring|adj|משעמם|The movie was boring.
boyfriend|n|חבר (זוגי)|Her boyfriend gave her flowers.
girlfriend|n|חברה (זוגית)|His girlfriend is a singer.
capital|n|בירה|Paris is the capital of France.
career|n|קריירה|She has a career in music.
club|n|מועדון. גם: אלה|I go to the chess club.
college|n|מכללה|My sister goes to college.
dancing|n|ריקוד|Dancing is fun.
description|n|תיאור|Write a description of your room.
dialogue|n|דיאלוג|Read the dialogue with a friend.
dirty|adj|מלוכלך|My shoes are dirty.
downstairs|adv|למטה (בקומה)|My room is downstairs.
upstairs|adv|למעלה (בקומה)|The bedrooms are upstairs.
exciting|adj|מרגש|The game was exciting.
magazine|n|מגזין|I read a magazine on the bus.
married|adj|נשוי, נשואה|My aunt is married.
member|n|חבר בקבוצה|She is a member of the team.
positive|adj|חיובי|Try to be positive.
quite|adv|די, למדי|It is quite cold today.
really|adv|באמת|I really like this song.
relax|v|להירגע|I relax after school.
routine|n|סדר יום קבוע|My morning routine is simple.
somebody|pron|מישהו|Somebody is at the door.
anybody|pron|מישהו (בשאלה)|Is anybody home?
spell|v|לאיית|Can you spell your name?
spelling|n|איות|My spelling is getting better.
tourist|n|תייר|A tourist asked me for the way.
visitor|n|מבקר, אורח|We have a visitor today.
airline|n|חברת תעופה|The airline lost my bag.
ankle|n|קרסול|I hurt my ankle.
anymore|adv|עוד (לא עוד)|I do not play there anymore.
appearance|n|מראה חיצוני|Her appearance is neat.
architect|n|אדריכל|The architect draws the house.
army|n|צבא|My uncle was in the army.
arrange|v|לסדר, לארגן|We arrange the chairs.
assistant|n|עוזר, עוזרת|The assistant helps the teacher.
attractive|adj|מושך, נאה|The garden is attractive.
audience|n|קהל|The audience clapped.
awful|adj|נורא|The weather is awful.
background|n|רקע|The background of the photo is blue.
behave|v|להתנהג|Please behave in class.
belong|v|להשתייך|This book belongs to me.
billion|number|מיליארד|A billion is a very big number.
blank|adj|ריק (לא כתוב)|The page is blank.
block|n|גוש, בלוק|The shop is on the next block.
bottom|n|תחתית|Look at the bottom of the page.
brilliant|adj|מבריק, מצוין|That is a brilliant idea.
businessman|n|איש עסקים|The businessman is on a trip.
campus|n|קמפוס|The campus is very big.
celebrity|n|סלבריטי|I saw a celebrity at the cafe.
character|n|דמות, אופי|My favorite character is the owl.
charity|n|צדקה, ארגון צדקה|We give to charity.
chemistry|n|כימיה|We have chemistry on Monday.
closet|n|ארון בגדים|My jacket is in the closet.
clothing|n|בגדים|The shop sells clothing.
colleague|n|עמית לעבודה|My colleague is very kind.
comedy|n|קומדיה|We watched a comedy.
communicate|v|לתקשר|We communicate by phone.
continent|n|יבשת|Africa is a continent.
correctly|adv|נכון, בצורה נכונה|Spell the word correctly.
credit|n|אשראי|I pay with a credit card.
curly|adj|מתולתל|She has curly hair.
cycle|n|מחזור, אופניים|The water cycle goes round.
death|n|מוות|The story is about the death of a king.
definitely|adv|בהחלט|I will definitely come.
designer|n|מעצב, מעצבת|The designer makes dresses.
detective|n|בלש|The detective found the key.
digital|adj|דיגיטלי|I have a digital clock.
direct|adj|ישיר|There is a direct bus to the city.
disagree|v|לא להסכים|I disagree with you.
discussion|n|דיון|We had a long discussion.
document|n|מסמך|I print the document.
downtown|adv|במרכז העיר|We go downtown on Friday.
drama|n|דרמה|We study drama at school.
driving|n|נהיגה|Driving is hard at night.
earn|v|להרוויח (כסף)|She earns money at the shop.
electrical|adj|חשמלי|This is an electrical wire.
electronic|adj|אלקטרוני|I have an electronic book.
employer|n|מעסיק|My employer is kind.
ending|n|סוף, סיום|I like the ending of the story.
engine|n|מנוע|The engine is loud.
equipment|n|ציוד|The team keeps the equipment here.
exact|adj|מדויק|What is the exact time?
expression|n|ביטוי, הבעה|She has a happy expression.
extremely|adv|מאוד, במידה קיצונית|It is extremely hot today.
fashion|n|אופנה|I like fashion.
foreign|adj|זר, של חוץ לארץ|I learn a foreign language.
formal|adj|רשמי|Wear formal clothes to the meeting.
informal|adj|לא רשמי|An informal talk is relaxed.
fortunately|adv|למרבה המזל|Fortunately, nobody was hurt.
further|adv|רחוק יותר|The park is further down the road.
gallery|n|גלריה|We visit the art gallery.
general|adj|כללי|This is general information.
golf|n|גולף|My uncle plays golf.
guy|n|בחור|He is a nice guy.
hockey|n|הוקי|We play hockey on the ice.
ideal|adj|אידיאלי|This is the ideal place for a picnic.
identify|v|לזהות|Can you identify the bird?
immediately|adv|מיד|Come here immediately.
incredible|adj|מדהים, לא יאומן|The view is incredible.
instructor|n|מדריך, מדריכה|The swimming instructor is kind.
international|adj|בין לאומי|It is an international game.
introduction|n|הקדמה, היכרות|Read the introduction first.
involve|v|לערב|The game involves two teams.
jewelry|n|תכשיטים|She wears gold jewelry.
journalist|n|עיתונאי|The journalist asks questions.
leader|n|מנהיג|A good leader listens.
lifestyle|n|אורח חיים|A healthy lifestyle is important.
male|adj|זכר|A male bird has bright colors.
manner|n|דרך, אופן|He speaks in a kind manner.
marry|v|להתחתן|They will marry in June.
mathematics|n|מתמטיקה|I like mathematics.
medical|adj|רפואי|She needs medical help.
mostly|adv|בעיקר|The class is mostly girls.
movement|n|תנועה|The dance has slow movement.
musician|n|מוזיקאי|The musician plays the violin.
narrow|adj|צר|The street is narrow.
national|adj|לאומי|The national park is big.
normal|adj|רגיל|This is a normal day.
normally|adv|בדרך כלל|I normally wake up at six.
novel|n|רומן|I am reading a novel.
nowhere|adv|בשום מקום|There is nowhere to sit.
organization|n|ארגון|She works for an organization.
overseas|adv|מעבר לים|My brother lives overseas.
painter|n|צייר|The painter uses bright colors.
palace|n|ארמון|The king lives in a palace.
particular|adj|מסוים|I want this particular book.
personality|n|אישיות|He has a happy personality.
pleased|adj|שמח, מרוצה|I am pleased to meet you.
possession|n|רכוש|My bike is my best possession.
possibility|n|אפשרות|There is a possibility of rain.
poster|n|פוסטר|I hang a poster on the wall.
president|n|נשיא|The president gave a speech.
professor|n|פרופסור|The professor teaches history.
profile|n|פרופיל|Write a short profile of yourself.
pronounce|v|להגות|How do you pronounce this word?
railroad|n|מסילת ברזל|The railroad is long.
realize|v|להבין, להבחין|I realize that I am wrong.
recently|adv|לאחרונה|I recently moved to a new house.
reporter|n|כתב, כתבת|The reporter asks questions.
sailing|n|שייט|Sailing is fun in summer.
scene|n|סצנה, זירה|The last scene was sad.
score|n|תוצאה, ניקוד|What was the score?
search|v|לחפש|I search for my keys.
site|n|אתר, מקום|This is a good site for a picnic.
skiing|n|סקי|Skiing is popular in winter.
somewhere|adv|במקום כלשהו|Let us go somewhere nice.
stupid|adj|טיפשי|That was a stupid mistake.
suppose|v|להניח, לשער|I suppose you are right.
target|n|מטרה|He hit the target.
tour|n|סיור|We took a tour of the city.
tower|n|מגדל|We climb the tower.
tradition|n|מסורת|It is a family tradition.
typical|adj|אופייני|This is a typical day for me.
understanding|n|הבנה|We have good understanding.
unit|n|יחידה|Unit one is about food.
unusual|adj|יוצא דופן|This is an unusual name.
user|n|משתמש|The user clicks the button.
valley|n|עמק|The village is in a valley.
vehicle|n|רכב|A bus is a vehicle.
virus|n|וירוס|A virus can make you sick.
wedding|n|חתונה|We danced at the wedding.
`;
;
/* ---- js/data/vocab-gap-f1b.js ---- */
/* vocab-gap-f1b.js: עוד מילים שחסרו לתחנה f1, ברמת B1 לפי Oxford 3000 (המשך של vocab-gap-f1.js, שלב 4.3 בתוכנית עבודה 2).
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). בלי מילים רגישות. נטען אחרי vocab-gap-f1.js ולפני vocab-gap-loader.js. */
window.GAP_RAW.f1 += `
album|n|אלבום|She made a photo album.
amazed|adj|נדהם|I was amazed by the view.
annoying|adj|מעצבן|The noise is annoying.
arrival|n|הגעה|We waited for his arrival.
atmosphere|n|אווירה|The cafe has a warm atmosphere.
basic|adj|בסיסי|This is a basic rule.
beauty|n|יופי|We enjoyed the beauty of the sea.
border|n|גבול|They crossed the border by bus.
bother|v|להפריע, לטרוח|Please do not bother him.
branch|n|ענף, סניף|A bird sat on the branch.
brand|n|מותג|This brand makes good shoes.
captain|n|קפטן|The captain of the team scored.
category|n|קטגוריה|Choose a category for your book.
champion|n|אלוף|He is the school champion.
channel|n|ערוץ|Change the channel, please.
chapter|n|פרק|I read the first chapter.
childhood|n|ילדות|She had a happy childhood.
client|n|לקוח|The client called the office.
communication|n|תקשורת|Good communication helps a team.
complex|adj|מורכב|The rules are too complex.
confirm|v|לאשר|Please confirm your seat.
confused|adj|מבולבל|I felt confused in the big city.
container|n|מיכל, קופסה|Put the food in a container.
convenient|adj|נוח|The bus stop is convenient.
costume|n|תחפושת|She wore a clown costume.
cotton|n|כותנה|This shirt is made of cotton.
cruel|adj|אכזרי|It is cruel to hurt animals.
cultural|adj|תרבותי|We visited a cultural center.
currency|n|מטבע (כסף של מדינה)|The shekel is our currency.
currently|adv|כרגע|He is currently at school.
definite|adj|בטוח, ברור|We need a definite answer.
diagram|n|תרשים|The teacher drew a diagram.
diamond|n|יהלום|The ring has a small diamond.
documentary|n|סרט תיעודי|We watched a documentary about whales.
earthquake|n|רעידת אדמה|The earthquake was small.
editor|n|עורך|The editor read my story.
educate|v|לחנך, ללמד|Schools educate children.
element|n|יסוד, מרכיב|Water is an important element.
entertainment|n|בידור|The show was great entertainment.
entry|n|כניסה|The entry to the park is free.
exhibition|n|תערוכה|We saw an art exhibition.
exit|n|יציאה|The exit is on the left.
expand|v|להתרחב, להרחיב|The shop wants to expand.
export|v|לייצא|Israel exports fruit.
fairly|adv|די, באופן הוגן|The test was fairly easy.
familiar|adj|מוכר|The song sounds familiar.
fancy|adj|מפואר|They ate at a fancy restaurant.
fascinating|adj|מרתק|The story was fascinating.
fashionable|adj|אופנתי|She wore a fashionable coat.
fasten|v|לחבר, לסגור|Fasten your seat belt.
fitness|n|כושר גופני|He works on his fitness.
forever|adv|לתמיד|I will remember it forever.
friendship|n|ידידות|Their friendship is strong.
frighten|v|להפחיד|Loud noises frighten the cat.
frightened|adj|מפוחד|The boy was frightened.
frightening|adj|מפחיד|It was a frightening film.
fuel|n|דלק|The car needs fuel.
gather|v|להתאסף, לאסוף|People gather in the square.
generation|n|דור|My grandmother is from another generation.
gentleman|n|ג'נטלמן, אדון|He is a real gentleman.
giant|adj|ענק|We saw a giant tree.
graduate|v|לסיים לימודים|She will graduate in June.
guard|n|שומר|The guard opened the gate.
hardly|adv|כמעט לא|I can hardly hear you.
headline|n|כותרת|The headline caught my eye.
heavily|adv|בכבדות, חזק|It rained heavily all night.
hire|v|לשכור, להעסיק|They hire students in summer.
horrible|adj|נורא|The weather was horrible.
horror|n|אימה|I do not like horror films.
hurricane|n|הוריקן|The hurricane hit the coast.
identity|n|זהות|Show your identity card.
imaginary|adj|דמיוני|He has an imaginary friend.
immediate|adj|מיידי|We need an immediate answer.
immigrant|n|מהגר, עולה|His family were immigrants.
impact|n|השפעה|The news had a big impact.
import|v|לייבא|They import coffee from Brazil.
impression|n|רושם|She made a good impression.
impressive|adj|מרשים|The view is impressive.
indeed|adv|אכן|It is indeed a good idea.
indoor|adj|מקורה|We play indoor football.
indoors|adv|בפנים, בתוך הבית|Stay indoors when it rains.
intelligence|n|אינטליגנציה|Dolphins show great intelligence.
intend|v|מתכוון|I intend to study tonight.
invest|v|להשקיע|They invest in a new shop.
iron|n|ברזל, מגהץ|The gate is made of iron.
journey|n|מסע|The journey took three hours.
latest|adj|החדש ביותר|Have you seen the latest news?
layer|n|שכבה|Put a layer of cheese on top.
leisure|n|פנאי|What do you do in your leisure time?
location|n|מיקום|The location of the school is nice.
marriage|n|נישואין|They had a long marriage.
mental|adj|נפשי, מחשבתי|Sleep is good for mental health.
mystery|n|תעלומה|The case is still a mystery.
naturally|adv|באופן טבעי, כמובן|Naturally, I said yes.
odd|adj|מוזר|It is odd that he is late.
official|adj|רשמי|This is an official letter.
peaceful|adj|שליו|The village is peaceful.
percentage|n|אחוז|What percentage passed the test?
plenty|n|הרבה|We have plenty of time.
plot|n|עלילה|The plot of the film is simple.
poet|n|משורר|The poet read a poem.
powder|n|אבקה|Add the powder to water.
pretend|v|להעמיד פנים|The kids pretend to be pirates.
prince|n|נסיך|The prince lived in a castle.
princess|n|נסיכה|The princess wore a crown.
private|adj|פרטי|This is a private room.
producer|n|מפיק, יצרן|The producer made a new film.
proper|adj|מתאים, נכון|Wear proper shoes for the hike.
property|n|רכוש, נכס|This is private property.
qualified|adj|מוסמך|She is a qualified nurse.
relative|n|קרוב משפחה|A relative came to visit.
relaxed|adj|רגוע|I feel relaxed on holiday.
relaxing|adj|מרגיע|A bath is relaxing.
remote|adj|מרוחק|They live in a remote village.
retire|v|לצאת לפנסיה|He will retire next year.
roll|v|להתגלגל|The ball began to roll.
romantic|adj|רומנטי|It was a romantic dinner.
safety|n|בטיחות|Safety comes first.
sailor|n|מלח|The sailor sailed to Cyprus.
secondary|adj|משני, על-יסודי|He goes to secondary school.
security|n|ביטחון|Security checked our bags.
similarly|adv|באופן דומה|Similarly, she likes music.
spending|n|הוצאות|Our spending went up.
spirit|n|רוח|The team has a good spirit.
stadium|n|אצטדיון|The stadium was full.
standard|n|רמה, תקן|The school has a high standard.
stranger|n|זר|Do not talk to a stranger.
studio|n|סטודיו|The singer is in the studio.
stuff|n|דברים, חפצים|Put your stuff in the bag.
sudden|adj|פתאומי|There was a sudden noise.
surely|adv|בוודאי|Surely you know the answer.
talent|n|כישרון|She has a talent for music.
technical|adj|טכני|It is a technical problem.
translate|v|לתרגם|Can you translate this word?
uncomfortable|adj|לא נוח|The chair is uncomfortable.
unemployed|adj|מובטל|He has been unemployed for a month.
unlikely|adj|לא סביר|Rain is unlikely today.
unnecessary|adj|מיותר|That is unnecessary.
upon|prep|על, עם (בלשון גבוהה)|Once upon a time, there was a king.
whenever|conj|בכל פעם ש|Call me whenever you want.
worldwide|adv|בכל העולם|The song is famous worldwide.
youth|n|נוער, נעורים|The youth club is open today.
`;
;
/* ---- js/data/vocab-gap-f2.js ---- */
/* vocab-gap-f2.js: מילים שחסרו באתר לתחנה f2, כולן ברמת B2 לפי Oxford 3000 האמריקאי (נבדק מול ה-PDF לפי רמה, שלב 4.4 בתוכנית עבודה 2).
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). בלי מילים רגישות. נכנסות ל-VOCAB.f2 בקובץ vocab-gap-loader.js. */
(window.GAP_RAW = window.GAP_RAW || {}).f2 = `
abandon|v|לנטוש|They had to abandon the old house.
abroad|adv|בחו"ל|She studies abroad.
absolute|adj|מוחלט|I have absolute trust in her.
acceptable|adj|מקובל|Is this answer acceptable?
accompany|v|ללוות|My dad will accompany me to the doctor.
accurate|adj|מדויק|The map is accurate.
acquire|v|לרכוש, להשיג|He wants to acquire new skills.
actual|adj|ממשי, אמיתי|What is the actual price?
adopt|v|לאמץ|They adopt a dog from the shelter.
affair|n|עניין, פרשה|It is a private affair.
agency|n|סוכנות|We booked the trip at a travel agency.
aggressive|adj|תוקפני|The dog was aggressive.
anger|n|כעס|He shouted in anger.
angle|n|זווית|Draw an angle of ninety degrees.
anniversary|n|יום נישואים, יום השנה|They celebrate their anniversary.
anxious|adj|חרד, מודאג|I feel anxious before an exam.
apparently|adv|כנראה, לפי מה שנראה|Apparently, the bus is late.
appropriate|adj|מתאים|Wear appropriate clothes for the trip.
approve|v|לאשר|The teacher will approve the plan.
arise|v|להתעורר, לצוץ|A problem may arise.
artificial|adj|מלאכותי|These are artificial flowers.
aside|adv|הצידה|Put the book aside.
assessment|n|הערכה, מבחן|The assessment is next week.
barrier|n|מחסום|A fence is a barrier.
basically|adv|בעיקרון|Basically, it is a simple game.
brief|adj|קצר|Give me a brief answer.
broadcast|n|שידור|We watch the news broadcast.
calculate|v|לחשב|Calculate the total price.
capable|adj|מסוגל|She is capable of hard work.
characteristic|n|תכונה אופיינית|Kindness is her best characteristic.
chief|n|ראש, מנהיג|The chief of the village spoke.
classic|adj|קלאסי|It is a classic story.
comfort|n|נוחות, נחמה|I wrap myself in a blanket for comfort.
command|n|פקודה|The dog follows the command.
commitment|n|מחויבות|Practice takes commitment.
committee|n|ועדה|The committee meets on Monday.
commonly|adv|בדרך כלל, באופן נפוץ|This bird is commonly seen here.
complicated|adj|מסובך|The game rules are complicated.
concept|n|מושג, רעיון|It is a simple concept.
confusing|adj|מבלבל|The map is confusing.
conscious|adj|מודע|He is conscious of the problem.
consideration|n|התחשבות, שיקול|Thank you for your consideration.
consistent|adj|עקבי|She is consistent in her work.
construct|v|לבנות|They construct a new bridge.
construction|n|בנייה|The construction takes a year.
contemporary|adj|עכשווי|I like contemporary music.
contract|n|חוזה|I signed the contract.
convert|v|להמיר|Convert the file to PDF.
core|n|ליבה|The core of the apple has seeds.
crash|n|התרסקות, תאונה|There was a crash on the road.
curved|adj|מעוקל|The road is curved.
debt|n|חוב|He pays his debt.
decent|adj|הגון, סביר|It is a decent restaurant.
declare|v|להכריז|They declare the winner.
decline|v|לרדת, לדחות בנימוס|Sales decline in the winter.
decorate|v|לקשט|We decorate the room.
defeat|v|להביס|Our team will defeat them.
defend|v|להגן|Defend your opinion.
deliberately|adv|בכוונה|He deliberately closed the door.
depressed|adj|מדוכא|He felt depressed after the news.
depth|n|עומק|What is the depth of the lake?
desire|n|רצון עז|She has a desire to travel.
desperate|adj|נואש|He was desperate for help.
detailed|adj|מפורט|Give me a detailed answer.
discipline|n|משמעת|Learning needs discipline.
display|n|תצוגה|The shop window has a nice display.
domestic|adj|ביתי, מקומי|A cat is a domestic animal.
draft|n|טיוטה|This is the first draft of my story.
drag|v|לגרור|Do not drag the bag on the floor.
edit|v|לערוך|I edit my video.
elect|v|לבחור (בבחירות)|We elect a class leader.
emotional|adj|רגשי|It was an emotional day.
emphasis|n|דגש|The emphasis is on reading.
enable|v|לאפשר|The app enables me to talk to friends.
encounter|v|להיתקל|We encounter many problems.
enthusiasm|n|התלהבות|She showed great enthusiasm.
evaluate|v|להעריך|The teacher will evaluate my work.
examination|n|בחינה, בדיקה|The examination is on Friday.
exhibit|v|להציג|The museum will exhibit old coins.
existence|n|קיום|The existence of life on Mars is a question.
extend|v|להאריך, להרחיב|They extend the deadline.
extent|n|מידה, היקף|To some extent, you are right.
extraordinary|adj|יוצא דופן|She has an extraordinary voice.
facility|n|מתקן|The school has a sports facility.
faith|n|אמונה|I have faith in you.
fellow|n|חבר, בן אדם|He is a fellow student.
finance|n|מימון, כספים|My uncle works in finance.
flash|n|הבזק|There was a flash of light.
former|adj|לשעבר|My former teacher is here.
fortune|n|הון, מזל|He made a fortune.
frequency|n|תדירות|The frequency of buses is low.
generate|v|ליצור, להפיק|Solar panels generate power.
genre|n|סוגה|Comedy is my favorite genre.
grant|v|להעניק|The school will grant her a prize.
hesitate|v|להסס|Do not hesitate to ask.
household|n|משק בית|Every household has a key.
housing|n|דיור|Housing is expensive.
humorous|adj|הומוריסטי|It is a humorous story.
imagination|n|דמיון|Children have a big imagination.
impatient|adj|חסר סבלנות|I am impatient in lines.
impress|v|להרשים|He wants to impress his teacher.
incident|n|אירוע|There was a small incident at school.
industrial|adj|תעשייתי|It is an industrial area.
inform|v|להודיע|Please inform me of the change.
insist|v|להתעקש|I insist on paying.
inspire|v|לעורר השראה|Her story can inspire others.
insurance|n|ביטוח|We have car insurance.
intense|adj|עז, חזק|The heat is intense.
interpret|v|לפרש|How do you interpret this poem?
interrupt|v|להפריע, לקטוע|Do not interrupt me.
investigation|n|חקירה|The investigation took a week.
judgment|n|שיקול דעת, פסק|Use your judgment.
justice|n|צדק|We want justice.
landscape|n|נוף|The landscape is green.
license|n|רישיון|He has a driver license.
lively|adj|תוסס, עליז|The street is lively at night.
logical|adj|הגיוני|This is a logical answer.
maintain|v|לשמור על|We maintain the garden.
massive|adj|עצום|A massive tree fell.
maximum|n|מקסימום|The maximum speed is fifty.
minimum|n|מינימום|The minimum age is twelve.
minister|n|שר|The minister gave a speech.
minor|adj|קטן, משני|It is a minor problem.
multiple|adj|רב, מרובה|The test has multiple questions.
mysterious|adj|מסתורי|A mysterious light shone in the sky.
nightmare|n|סיוט|I had a nightmare.
numerous|adj|רבים|Numerous people came to the party.
obtain|v|להשיג|You can obtain a ticket here.
offend|v|לפגוע ברגשות|I did not mean to offend you.
operate|v|להפעיל, לנתח|He knows how to operate the machine.
opponent|n|יריב|Our opponent is strong.
outcome|n|תוצאה|The outcome of the game was a surprise.
outline|n|קווי מתאר, מתווה|Write an outline of your story.
owe|v|לחייב כסף|I owe you five shekels.
permanent|adj|קבוע|This is my permanent address.
permit|v|לאפשר, להתיר|They do not permit phones in class.
philosophy|n|פילוסופיה|He studies philosophy.
possess|v|להחזיק, להיות בעל|She possesses a rare book.
potential|n|פוטנציאל|The boy has a lot of potential.
preparation|n|הכנה|Preparation takes time.
preserve|v|לשמר|We preserve old photos.
principle|n|עיקרון|Honesty is a good principle.
privacy|n|פרטיות|Everyone needs privacy.
procedure|n|הליך|Follow the procedure.
proof|n|הוכחה|Do you have proof?
proposal|n|הצעה|The team accepted my proposal.
protection|n|הגנה|A hat gives protection from the sun.
rapid|adj|מהיר|He made rapid progress.
realistic|adj|ריאליסטי|Be realistic about the time.
relevant|adj|רלוונטי|This question is relevant.
remark|n|הערה|He made a funny remark.
reserve|v|להזמין מראש|We reserve a table for four.
resist|v|להתנגד, לעמוד בפיתוי|I cannot resist chocolate.
resolve|v|לפתור|We resolve the problem together.
satisfy|v|לספק, לשבע רצון|The food will satisfy everyone.
scream|v|לצרוח|The children scream with joy.
secure|adj|בטוח, מאובטח|The door is secure.
select|v|לבחור|Select a topic.
sensitive|adj|רגיש|She is a sensitive person.
severe|adj|חמור|There was a severe storm.
shame|n|בושה, חבל|It is a shame to miss the show.
sincere|adj|כן, אמיתי|He gave a sincere apology.
soul|n|נשמה|Music is good for the soul.
status|n|מעמד, סטטוס|What is the status of my order?
steep|adj|תלול|The hill is steep.
sticky|adj|דביק|My hands are sticky.
stock|n|מלאי|The shop has a lot of stock.
sufficient|adj|מספיק|Is this amount sufficient?
surgery|n|ניתוח|He needs surgery on his knee.
suspect|v|לחשוד|I suspect he is late.
sympathy|n|הזדהות, אהדה|I feel sympathy for her.
temporary|adj|זמני|It is a temporary job.
therapy|n|טיפול|She goes to therapy.
transfer|v|להעביר|Transfer the money to my account.
unconscious|adj|מחוסר הכרה|He was unconscious for a minute.
unexpected|adj|בלתי צפוי|It was an unexpected visit.
upper|adj|עליון|The upper shelf is high.
urge|v|לדרבן, להפציר|I urge you to rest.
vary|v|להשתנות|Prices vary from shop to shop.
vast|adj|עצום, נרחב|The desert is vast.
victory|n|ניצחון|The team celebrates the victory.
virtual|adj|וירטואלי|We had a virtual meeting.
visual|adj|חזותי|A picture is a visual aid.
vital|adj|חיוני|Water is vital for life.
volume|n|עוצמת קול, כרך|Turn down the volume.
wealthy|adj|עשיר|A wealthy man gave money to the school.
willing|adj|מוכן, מוכנה|I am willing to help.
wire|n|חוט (חשמל, מתכת)|A wire connects the lamp.
wound|n|פצע. גם: פיתל (עבר של wind, נהגה וָאונד)|The nurse cleans the wound.
`;
;
/* ---- js/data/vocab-gap-f2b.js ---- */
/* vocab-gap-f2b.js: עוד מילים שחסרו לתחנה f2, ברמת B2 לפי Oxford 3000/5000 (המשך של vocab-gap-f2.js, שלב 4.4 בתוכנית עבודה 2).
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). בלי מילים רגישות או פוליטיות. נטען אחרי vocab-gap-f2.js ולפני vocab-gap-loader.js. */
window.GAP_RAW.f2 += `
agenda|n|סדר יום|What is on the agenda today?
aircraft|n|כלי טיס|The aircraft landed safely.
approval|n|אישור|We need your approval.
association|n|אגודה, התאחדות|He joined the sports association.
bond|n|קשר|There is a strong bond between them.
civil|adj|אזרחי|He studies civil engineering.
commission|n|ועדה, עמלה|The commission will meet on Monday.
component|n|רכיב|A battery is a component of the phone.
depressing|adj|מדכא|The news was depressing.
dishonest|adj|לא ישר|It is dishonest to cheat.
distribution|n|חלוקה|The distribution of food begins at noon.
edition|n|מהדורה|I bought the new edition.
enthusiastic|adj|נלהב|She is enthusiastic about art.
exploration|n|חקר|Space exploration is exciting.
folding|adj|מתקפל|We bought a folding chair.
hollow|adj|חלול|The tree is hollow.
illustration|n|איור|The book has a nice illustration.
impressed|adj|מתרשם|I was impressed by her work.
increasingly|adv|יותר ויותר|It is increasingly hot.
initially|adv|בהתחלה|Initially, I did not like it.
inner|adj|פנימי|The inner room is quiet.
insight|n|תובנה|The book gives a deep insight.
institute|n|מכון|He works at a research institute.
intended|adj|מיועד|This room is intended for guests.
junior|adj|זוטר, צעיר|He is a junior member.
justify|v|להצדיק|Can you justify your answer?
leadership|n|מנהיגות|She showed great leadership.
league|n|ליגה|Our team won the league.
master|v|לשלוט היטב ב-|It takes years to master a language.
matching|adj|תואם|She wore a hat and matching gloves.
measurement|n|מדידה|Write down each measurement.
monitor|n|מסך, צג|The monitor is on the desk.
multiply|v|להכפיל|Multiply four by five.
objective|n|מטרה|Our objective is to win.
obligation|n|חובה|You have no obligation to buy.
outer|adj|חיצוני|Clean the outer wall.
presence|n|נוכחות|We enjoyed her presence.
prime|adj|עיקרי, ראשי|This is a prime example.
publication|n|פרסום, ספר|The publication is on sale.
pure|adj|טהור|This is pure water.
regional|adj|אזורי|It is a regional newspaper.
regulation|n|תקנה|Follow the safety regulation.
representative|n|נציג|A representative will call you.
resort|n|אתר נופש|We stayed at a beach resort.
rubber|n|גומי|The boots are made of rubber.
satellite|n|לוויין|The satellite takes photos of Earth.
satisfied|adj|מרוצה|I am satisfied with my marks.
selection|n|מבחר, בחירה|The shop has a large selection.
senior|adj|בכיר, מבוגר|He is a senior teacher.
shallow|adj|רדוד|The lake is shallow here.
somewhat|adv|במידה מסוימת|The test was somewhat hard.
specialist|n|מומחה|She is a heart specialist.
sponsor|n|נותן חסות|A bank is the sponsor of the race.
stiff|adj|נוקשה, תפוס|My neck is stiff.
stream|n|נחל קטן|We crossed a small stream.
unknown|adj|לא ידוע|The writer is unknown.
upward|adv|כלפי מעלה|The path goes upward.
venue|n|מקום אירוע|The venue is near the station.
via|prep|דרך, באמצעות|We flew to Rome via Athens.
weakness|n|חולשה|Shyness is her weakness.
accidentally|adv|בטעות|I accidentally broke a cup.
accomplish|v|להשיג, להשלים|We accomplished our goal.
accountant|n|רואה חשבון|The accountant checked the bills.
accurately|adv|במדויק|Please measure accurately.
acid|n|חומצה|Lemon juice has acid.
activate|v|להפעיל|Activate the alarm at night.
additionally|adv|בנוסף|Additionally, we need paper.
adjust|v|להתאים, לכוון|Adjust the volume.
affordable|adj|במחיר סביר|They sell affordable shoes.
aged|adj|בגיל|A boy aged ten came.
alongside|prep|לצד|The bike stood alongside the wall.
ambitious|adj|שאפתן|She is an ambitious student.
ambulance|n|אמבולנס|An ambulance arrived quickly.
amusing|adj|משעשע|It was an amusing story.
animation|n|אנימציה|He makes animation films.
annually|adv|מדי שנה|The fair is held annually.
anxiety|n|חרדה, דאגה|Tests can cause anxiety.
apology|n|התנצלות|I owe you an apology.
applicant|n|מועמד|Each applicant filled a form.
arrow|n|חץ|Follow the arrow on the sign.
artwork|n|יצירת אמנות|The artwork hangs in the hall.
asset|n|נכס|Honesty is an asset.
assign|v|להקצות, למנות|The teacher will assign the roles.
assistance|n|סיוע|Thank you for your assistance.
assumption|n|הנחה|That is a false assumption.
assure|v|להבטיח, להרגיע|I assure you it is safe.
astonishing|adj|מדהים|The speed was astonishing.
athletic|adj|ספורטיבי|He is tall and athletic.
attachment|n|קובץ מצורף|Open the attachment.
audio|n|אודיו, קול|Check the audio before the talk.
ballet|n|בלט|She takes ballet lessons.
barely|adv|בקושי|I barely slept.
blanket|n|שמיכה|She brought a warm blanket.
briefly|adv|בקצרה|He briefly explained the rule.
broadly|adv|באופן כללי|Broadly speaking, I agree.
casual|adj|לא רשמי, קז'ואל|Wear casual clothes.
certificate|n|תעודה|She got a swimming certificate.
challenging|adj|מאתגר|The hike was challenging.
championship|n|אליפות|They won the championship.
charming|adj|מקסים|It is a charming village.
circuit|n|מעגל|The circuit is broken.
civilization|n|ציוויליזציה|Ancient Egypt was a great civilization.
clarify|v|להבהיר|Can you clarify your question?
cliff|n|צוק|They stood on the cliff.
clinic|n|מרפאה|The clinic opens at eight.
coincidence|n|צירוף מקרים|What a coincidence!
collector|n|אספן|He is a stamp collector.
colony|n|מושבה|Ants live in a colony.
compose|v|לחבר (מוזיקה)|He can compose songs.
composer|n|מלחין|Mozart was a famous composer.
compound|n|תרכובת, מתחם|Water is a compound.
confess|v|להודות|I must confess I was late.
conservation|n|שימור|Nature conservation matters.
consult|v|להתייעץ|Consult a doctor.
consultant|n|יועץ|A consultant helped the firm.
controversy|n|מחלוקת|The plan caused controversy.
convenience|n|נוחות|We chose it for convenience.
convention|n|כנס, מוסכמה|The convention is in May.
convey|v|להעביר (מסר)|Music can convey feelings.
corridor|n|מסדרון|The room is down the corridor.
coverage|n|סיקור|The news coverage was long.
craft|n|מלאכה|She loves paper craft.
critically|adv|באופן ביקורתי|Think critically.
curriculum|n|תוכנית לימודים|The curriculum includes music.
database|n|מאגר מידע|The database has names.
dealer|n|סוחר|The dealer sold old coins.
democracy|n|דמוקרטיה|People vote in a democracy.
demonstration|n|הדגמה, הפגנה|The teacher gave a demonstration.
depart|v|לצאת, לעזוב|The train departs at six.
dependent|adj|תלוי|Children are dependent on parents.
desperately|adv|נואשות|He desperately needed water.
destruction|n|הרס|The storm caused destruction.
devote|v|להקדיש|She devotes time to music.
disability|n|מוגבלות|The building is open to people with a disability.
disagreement|n|אי הסכמה|They had a small disagreement.
distant|adj|רחוק|A distant sound came.
distract|v|להסיח דעת|Noise can distract me.
diverse|adj|מגוון|The city has a diverse population.
dominant|adj|דומיננטי|English is a dominant language.
donation|n|תרומה|We made a donation to the school.
dramatically|adv|באופן דרמטי|Prices rose dramatically.
drought|n|בצורת|The drought lasted a year.
duration|n|משך|The duration of the film is two hours.
dynamic|adj|דינמי|She is a dynamic teacher.
`;
;
/* ---- js/data/vocab-gap-f3.js ---- */
/* vocab-gap-f3.js: מילים שחסרו באתר לתחנה f3 (בגרות), כולן ברמת C1 לפי Oxford 5000 האמריקאי (נבדק מול ה-PDF לפי רמה, שלב 4.5 בתוכנית עבודה 2).
   אלה מילים כלליות של שפה ותקשורת. מילים אקדמיות (מדע, חברה, ארגון) בקובץ vocab-gap-f4.js. בלי מילים רגישות או פוליטיות.
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). נכנסות ל-VOCAB.f3 בקובץ vocab-gap-loader.js. */
(window.GAP_RAW = window.GAP_RAW || {}).f3 = `
absence|n|היעדרות|Her absence was noticed.
absent|adj|נעדר|Three students were absent today.
acute|adj|חריף, חד|He felt an acute pain.
adjacent|adj|סמוך|The shop is adjacent to the bank.
adjustment|n|התאמה, שינוי קטן|The new rules need an adjustment.
admission|n|כניסה, קבלה|Admission to the museum is free.
adoption|n|אימוץ|The adoption of the puppy made us happy.
affection|n|חיבה|She shows affection to her cat.
alliance|n|ברית|The two schools formed an alliance.
alike|adj|דומים|The twins look alike.
amateur|n|חובבן|He is an amateur photographer.
amid|prep|בתוך, בין|She stood calmly amid the noise.
anonymous|adj|אלמוני|An anonymous person sent a gift.
appetite|n|תיאבון|I lost my appetite.
applaud|v|למחוא כפיים|The crowd began to applaud.
appreciation|n|הערכה, הכרת תודה|She showed her appreciation with a card.
archive|n|ארכיון|The old photos are in the archive.
arena|n|זירה, אצטדיון|The fans filled the arena.
aspiration|n|שאיפה|His aspiration is to be a pilot.
assemble|v|להרכיב, להתאסף|We assemble the shelf together.
assembly|n|אסיפה, טקס בית ספר|The school assembly starts at eight.
assurance|n|הבטחה, ביטחון|He gave me his assurance.
attendance|n|נוכחות|Attendance at the lesson is important.
availability|n|זמינות|Check the availability of the room.
backup|n|גיבוי|Make a backup of your files.
banner|n|שלט, כרזה|They hung a banner on the wall.
behalf|n|מטעם|I speak on behalf of the class.
beloved|adj|אהוב|She lost her beloved dog.
beverage|n|משקה|The cafe sells hot beverages.
biography|n|ביוגרפיה|I read a biography of Einstein.
bizarre|adj|מוזר מאוד|It was a bizarre dream.
blade|n|להב|The blade of the knife is sharp.
bless|v|לברך|May God bless you.
breakdown|n|התקלקלות, פירוט|There was a breakdown of the machine.
bulk|n|כמות גדולה|We buy rice in bulk.
buddy|n|חבר קרוב|He is my best buddy.
canvas|n|בד ציור|The artist paints on canvas.
carve|v|לפסל, לחצוב|He carves a bird from wood.
cease|v|להפסיק|The noise did not cease.
chamber|n|תא, חדר|The king entered the chamber.
chaos|n|כאוס|The room was in chaos.
charm|n|קסם|The village has a lot of charm.
choir|n|מקהלה|She sings in the school choir.
circulate|v|להסתובב, להפיץ|Blood circulates in the body.
cluster|n|אשכול|A cluster of grapes hung on the vine.
commence|v|להתחיל (רשמי)|The show will commence at eight.
commentary|n|פרשנות|The sports commentary was exciting.
companion|n|בן לוויה|The dog is my companion.
compensation|n|פיצוי|He got compensation for the damage.
complement|v|להשלים|Salt will complement the taste.
compile|v|לאסוף ולערוך|I compile a list of names.
comply|v|לציית|Everyone must comply with the rules.
composition|n|חיבור, הרכב|Her composition won a prize.
conceive|v|להעלות על הדעת|I cannot conceive of such a thing.
concession|n|ויתור|Each side made a concession.
confession|n|הודאה|He made a confession.
confront|v|להתעמת|She confronted her fear.
congratulate|v|לברך (על הצלחה)|I congratulate you on your win.
conscience|n|מצפון|My conscience is clear.
consecutive|adj|רצוף|It rained for three consecutive days.
consent|n|הסכמה|You need your parents consent.
contempt|n|בוז|He looked at the liar with contempt.
contrary|adj|הפוך|The facts are contrary to his story.
cooperate|v|לשתף פעולה|We must cooperate to win.
courtesy|n|נימוס|Greeting guests is a courtesy.
creator|n|יוצר|The creator of the game is a student.
crush|v|למעוך|Do not crush the box.
cynical|adj|ציני|His cynical joke upset her.
debut|n|הופעת בכורה|She made her debut last night.
dedication|n|מסירות|His dedication to training is clear.
deem|v|לראות כ, להחשיב|They deem the test fair.
delicate|adj|עדין, שביר|The glass is delicate.
desirable|adj|רצוי|A quiet street is desirable.
devise|v|להמציא תכנית|We devise a plan.
diplomatic|adj|דיפלומטי, זהיר|He gave a diplomatic answer.
disastrous|adj|הרסני|The storm was disastrous for the farm.
discard|v|להשליך|Discard the old paper.
discretion|n|שיקול דעת, צניעות|Use your discretion.
disrupt|v|לשבש|Noise can disrupt a lesson.
distress|n|מצוקה|The cat was in distress.
disturbing|adj|מטריד|The news was disturbing.
divert|v|להסיט|They divert the traffic.
ease|n|קלות|She finished the test with ease.
embarrassment|n|מבוכה|His face turned red with embarrassment.
encouragement|n|עידוד|Her encouragement helped me.
endeavor|n|מאמץ, ניסיון|It was a brave endeavor.
engaging|adj|מרתק, מושך|The book is very engaging.
enthusiast|n|חובב נלהב|He is a football enthusiast.
essence|n|מהות|The essence of the story is hope.
eternal|adj|נצחי|They promised eternal friendship.
exaggerate|v|להגזים|Do not exaggerate.
excellence|n|מצוינות|The school is known for excellence.
exceptional|adj|יוצא מן הכלל|She is an exceptional student.
exclusive|adj|בלעדי|This is an exclusive offer.
exert|v|להפעיל, להתאמץ|Do not exert yourself too much.
expire|v|לפוג|The milk will expire tomorrow.
explicitly|adv|במפורש|The sign explicitly says no entry.
`;
;
/* ---- js/data/vocab-gap-f4.js ---- */
/* vocab-gap-f4.js: מילים שחסרו באתר לתחנה f4 (אקדמית), כולן ברמת C1 לפי Oxford 5000 האמריקאי (נבדק מול ה-PDF לפי רמה, שלב 4.5 בתוכנית עבודה 2).
   מילים של מדע, חברה, ארגון ושפה אקדמית. בלי מילים רגישות או פוליטיות. פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו).
   נכנסות ל-VOCAB.f4 בקובץ vocab-gap-loader.js. */
(window.GAP_RAW = window.GAP_RAW || {}).f4 = `
accumulation|n|הצטברות|The accumulation of snow closed the road.
administrative|adj|מנהלי|She does administrative work at the school.
alignment|n|יישור, התאמה|Check the alignment of the pictures.
allocation|n|הקצאה|The allocation of time was fair.
applicable|adj|רלוונטי, חל|This rule is not applicable to children.
appoint|v|למנות|They appoint a new teacher.
architectural|adj|אדריכלי|It is an architectural wonder.
array|n|מערך, מגוון|The shop has an array of colors.
audit|n|ביקורת חשבונות|The company had an audit last year.
benchmark|n|מדד השוואה|This score is the benchmark for the class.
beneficiary|n|נהנה, מוטב|She is the beneficiary of the fund.
bureaucracy|n|ביורוקרטיה|There is too much bureaucracy in this office.
calculation|n|חישוב|The calculation took a minute.
capitalism|n|קפיטליזם|Capitalism is an economic system.
circulation|n|זרימה, תפוצה|Exercise helps blood circulation.
coalition|n|קואליציה|Three groups formed a coalition.
collaboration|n|שיתוף פעולה|The project is a collaboration between two schools.
competence|n|כשירות|His competence is clear.
complication|n|סיבוך|There was a complication in the surgery.
configuration|n|תצורה|Change the configuration of the program.
consolidate|v|לאחד, לחזק|We consolidate our notes into one file.
constitution|n|חוקה|The constitution protects our rights.
contemplate|v|להרהר|I contemplate my choices.
conversion|n|המרה|The conversion of units took a minute.
coordinate|v|לתאם|She will coordinate the event.
correspond|v|להתכתב, להתאים|The names correspond to the numbers.
credibility|n|אמינות|The writer lost his credibility.
critique|n|ביקורת מקצועית|She wrote a critique of the film.
deficiency|n|חסר, מחסור|A vitamin deficiency made her tired.
deploy|v|לפרוס|The team will deploy the new system.
depict|v|לתאר בציור או במילים|The painting depicts a village.
designate|v|לייעד, למנות|This room is designated for reading.
differentiate|v|להבחין|Can you differentiate between the twins?
disclosure|n|גילוי|The disclosure of the results surprised us.
doctrine|n|דוקטרינה, תורה|The doctrine is taught at the school.
documentation|n|תיעוד|The documentation explains the program.
dominance|n|דומיננטיות|The dominance of the team was clear.
dose|n|מנה, מינון|Take one dose of the medicine.
effectiveness|n|יעילות|We checked the effectiveness of the plan.
emergence|n|הופעה, צמיחה|The emergence of the internet changed life.
enforcement|n|אכיפה|Law enforcement keeps people safe.
enterprise|n|מיזם|It is a small enterprise.
establishment|n|מוסד, הקמה|The establishment of the school took years.
evoke|v|לעורר (זיכרון, רגש)|The smell evokes old memories.
exclusion|n|הדרה|Exclusion from the game made him sad.
exploitation|n|ניצול|The exploitation of workers is wrong.
facilitate|v|להקל, לאפשר|The guide will facilitate the discussion.
fiber|n|סיב|Vegetables are full of fiber.
filter|n|מסנן|The filter cleans the water.
flaw|n|פגם|The plan has a flaw.
fluid|n|נוזל|Drink plenty of fluid.
footage|n|קטעי וידאו|We watched footage of the match.
functional|adj|תפקודי, שימושי|The room is simple and functional.
generic|adj|כללי, גנרי|It is a generic medicine.
glimpse|n|הצצה|I caught a glimpse of the bird.
grid|n|רשת|The map has a grid of lines.
guidance|n|הדרכה|The teacher gives guidance to the students.
hardware|n|חומרה|The shop sells computer hardware.
harmony|n|הרמוניה|The singers sang in harmony.
horizon|n|אופק|The sun sank below the horizon.
identification|n|זיהוי|Show your identification at the door.
implementation|n|יישום|The implementation of the plan starts today.
inadequate|adj|לא מספק|The light was inadequate.
inclusion|n|הכללה|The inclusion of all children is important.
inspection|n|בדיקה|The inspection was on Monday.
instinct|n|אינסטינקט|Birds fly by instinct.
integral|adj|חלק בלתי נפרד|Music is integral to the school.
integrated|adj|משולב|It is an integrated program.
integration|n|שילוב|The integration of new students is important.
intensity|n|עוצמה|The intensity of the light hurt my eyes.
interface|n|ממשק|The app has a simple interface.
interior|n|פנים|The interior of the house is warm.
intermediate|adj|ביניים|I am at an intermediate level.
inventory|n|מלאי, רשימה|The shop checks the inventory.
involvement|n|מעורבות|Her involvement in the project was important.
isolation|n|בידוד|The island is in isolation.
legitimate|adj|לגיטימי, חוקי|This is a legitimate question.
lengthy|adj|ארוך|It was a lengthy meeting.
likelihood|n|סבירות|The likelihood of rain is high.
machinery|n|מכונות|The farm uses old machinery.
maximize|v|למקסם|We maximize our time.
minimize|v|למזער|We try to minimize waste.
mobility|n|ניידות|Mobility is hard for old people.
module|n|מודול, יחידת לימוד|I finished the first module.
momentum|n|תנופה|The team gained momentum.
notable|adj|ראוי לציון|She is a notable scientist.
orientation|n|התמצאות, הכוונה|We had an orientation day.
outlook|n|השקפה, תחזית|My outlook on life is positive.
overlook|v|להחמיץ, להשקיף|Do not overlook small details.
pathway|n|שביל, דרך|The pathway leads to the lake.
persist|v|להתמיד|If you persist, you will win.
pioneer|n|חלוץ|He is a pioneer of space travel.
portfolio|n|תיק עבודות|The artist showed her portfolio.
preliminary|adj|ראשוני|These are preliminary results.
processing|n|עיבוד|Food processing takes time.
productive|adj|פרודוקטיבי|It was a productive day.
projection|n|תחזית, הקרנה|The projection shows a rise in prices.
protocol|n|פרוטוקול, נוהל|Follow the safety protocol.
query|n|שאלה, בקשת מידע|I have a query about my order.
ranking|n|דירוג|The team improved its ranking.
reform|n|רפורמה|The school made a reform.
reflection|n|השתקפות, הרהור|I saw my reflection in the lake.
reminder|n|תזכורת|I set a reminder on my phone.
renowned|adj|מפורסם|She is a renowned chef.
restoration|n|שיקום|The restoration of the old house took years.
robust|adj|חזק, יציב|The table is robust.
segment|n|מקטע|The program has three segments.
simulation|n|הדמיה|The pilots practice in a simulation.
storage|n|אחסון|We keep boxes in storage.
straightforward|adj|פשוט, ישיר|The test was straightforward.
structural|adj|מבני|The bridge has a structural problem.
substantially|adv|במידה ניכרת|The prices rose substantially.
substitute|n|מחליף|The substitute teacher came today.
transcript|n|תמלול|I read the transcript of the talk.
transformation|n|שינוי מהותי|The city went through a transformation.
transparent|adj|שקוף|The glass is transparent.
utility|n|שירות ציבורי, תועלת|Water is a basic utility.
`;
;
/* ---- js/data/vocab-gap-f5.js ---- */
/* vocab-gap-f5.js: מילים נוספות לתחנה f5 (פסיכומטרי), מעל רמת Oxford 5000 (שלב 4.6 בתוכנית עבודה 2).
   למילים האלה אין מקור רשמי ברמת C2 (ל-Oxford אין רשימה כזו). הן נבחרו ידנית ממילים נפוצות בטקסטים אקדמיים, ונבדקו אוטומטית שהן לא ב-Oxford 3000/5000 ולא כפולות באתר.
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). בלי מילים רגישות. נכנסות ל-VOCAB.f5 בקובץ vocab-gap-loader.js. */
(window.GAP_RAW = window.GAP_RAW || {}).f5 = `
eloquent|adj|רהוט|The speaker was eloquent.
ostensibly|adv|לכאורה|He left early, ostensibly to rest.
scrutinize|v|לבחון בקפידה|They scrutinize every detail.
juxtapose|v|להציב זה ליד זה|The artist likes to juxtapose old and new.
substantiate|v|לבסס, להוכיח|Can you substantiate this claim?
bolster|v|לחזק|Good marks bolster her confidence.
perpetuate|v|להנציח|Stories can perpetuate old ideas.
precipitate|v|לגרום בפתאומיות|The news precipitated a change.
ameliorate|v|לשפר|New roads will ameliorate traffic.
elucidate|v|להבהיר|Please elucidate your point.
delineate|v|לתאר בבירור, לתחום|The report delineates the main steps.
underscore|v|להדגיש|The results underscore the need for care.
disseminate|v|להפיץ|The school will disseminate the news.
augment|v|להגדיל, להוסיף|He augments his income with tutoring.
curtail|v|לקצץ, לצמצם|They had to curtail the trip.
engender|v|לייצר, לעורר|Trust engenders loyalty.
espouse|v|לאמץ (רעיון)|She espouses simple living.
posit|v|להניח, להציע כהנחה|Scientists posit that the sea was once larger.
extrapolate|v|להסיק מהמידע הקיים|We can extrapolate from these results.
vindicate|v|להצדיק, לזכות|Time will vindicate her choice.
rectify|v|לתקן|Please rectify the error.
expedite|v|להאיץ|We will expedite your order.
obsolete|adj|מיושן, לא בשימוש|The old phone is now obsolete.
cursory|adj|שטחי, חטוף|She gave the page a cursory glance.
intangible|adj|בלתי מוחשי|Trust is an intangible asset.
paramount|adj|עליון, בעל חשיבות עליונה|Safety is paramount.
pivotal|adj|מרכזי, מכריע|It was a pivotal moment.
salient|adj|בולט, עיקרי|He listed the salient points.
nuanced|adj|עדין, בעל ניואנסים|She gave a nuanced answer.
concise|adj|תמציתי|Keep your answer concise.
succinct|adj|קצר ולעניין|Give a succinct summary.
tenuous|adj|רופף, חלש|The link is tenuous.
fleeting|adj|חולף|We had a fleeting glimpse of her.
ardent|adj|להוט, נלהב|He is an ardent reader.
adept|adj|מיומן|She is adept at languages.
frugal|adj|חסכוני|They lead a frugal life.
affluent|adj|עשיר|They live in an affluent area.
ornate|adj|מקושט|The hall had an ornate ceiling.
lavish|adj|מפואר, בשפע|They gave a lavish party.
omnipresent|adj|נוכח בכל מקום|Advertising is omnipresent.
dormant|adj|רדום|The volcano is dormant.
anomaly|n|חריגה|The result is an anomaly.
catalyst|n|זרז, גורם מאיץ|The event was a catalyst for change.
milestone|n|אבן דרך|Walking was a milestone for the baby.
trajectory|n|מסלול|Her career has a steady trajectory.
facet|n|היבט|Each facet of the plan was checked.
hindsight|n|ראייה לאחור|In hindsight, it was a mistake.
foresight|n|ראיית הנולד|Her foresight saved time.
plethora|n|שפע|There is a plethora of choices.
dearth|n|מחסור|There is a dearth of data.
caveat|n|הסתייגות|One caveat: the test is hard.
pretext|n|אמתלה|He left early on a pretext.
rationale|n|הנמקה|Explain the rationale for your choice.
tenet|n|עיקרון|Honesty is a basic tenet.
disparity|n|פער|There is a disparity in prices.
inertia|n|אינרציה, אי-פעולה|Inertia kept him in the same job.
epitome|n|התגלמות, דוגמה מושלמת|She is the epitome of kindness.
zenith|n|שיא|The city reached its zenith in 1900.
vestige|n|שריד|Only a vestige of the wall remained.
quandary|n|התלבטות|He was in a quandary.
`;
;
/* ---- js/data/vocab-gap-f5b.js ---- */
/* vocab-gap-f5b.js: עוד מילים לתחנה f5 (פסיכומטרי), מעל רמת Oxford 5000 (המשך של vocab-gap-f5.js, שלב 4.6). נבחרו ידנית ונבדקו אוטומטית מול Oxford ומול כפילויות באתר.
   פורמט שורה: מילה|חלק דיבר|פירוש|משפט דוגמה (המילה מופיעה בו). נטען אחרי vocab-gap-f5.js. */
window.GAP_RAW.f5 += `
eclectic|adj|מגוון, ממקורות שונים|She has an eclectic taste in music.
magnanimous|adj|נדיב לב|He was magnanimous in victory.
capricious|adj|גחמני|The weather was capricious.
gregarious|adj|חברותי|She is a gregarious child.
taciturn|adj|שתקן|The old man was taciturn.
laconic|adj|קצר מלל|His laconic reply surprised us.
pedantic|adj|מקפיד על פרטים קטנים|The teacher was pedantic about spelling.
benevolent|adj|טוב לב|A benevolent woman paid for the trip.
disparate|adj|שונים מאוד|The group had disparate views.
insidious|adj|ערמומי, מתגנב|Doubt is insidious.
onerous|adj|מכביד|The task was onerous.
prolific|adj|פורה|He is a prolific writer.
rudimentary|adj|בסיסי, ראשוני|He has a rudimentary knowledge of French.
stringent|adj|מחמיר|The school has stringent rules.
superfluous|adj|מיותר|The last paragraph is superfluous.
venerable|adj|מכובד, עתיק|They visited a venerable temple.
whimsical|adj|גחמני, שובב|The film is whimsical.
wary|adj|זהיר, חשדן|Be wary of strangers.
bewildered|adj|נבוך, מבולבל לגמרי|He looked bewildered.
conundrum|n|חידה, בעיה מסובכת|The riddle was a real conundrum.
debacle|n|כישלון חרוץ|The trip was a debacle.
enigma|n|חידה|She remains an enigma.
fiasco|n|כישלון מביך|The party was a fiasco.
gist|n|עיקר העניין|I got the gist of the story.
haven|n|מקלט|The garden is a haven of peace.
jargon|n|ז'רגון|The report is full of jargon.
kinship|n|קרבה|They felt a kinship.
lethargy|n|עצלנות, אפיסת כוחות|Heat causes lethargy.
oblivion|n|שכחה|The old song fell into oblivion.
pinnacle|n|פסגה, שיא|She reached the pinnacle of her career.
quirk|n|תכונה מוזרה|His quirk is counting steps.
repertoire|n|רפרטואר|The pianist has a large repertoire.
solace|n|נחמה|He found solace in music.
utopia|n|אוטופיה|They dreamed of a utopia.
allude|v|לרמוז|She alluded to a secret.
assuage|v|להרגיע, להקל|The news assuaged my fears.
bequeath|v|להוריש|He bequeathed his books to the school.
cajole|v|לשדל|She cajoled him to join.
diverge|v|להתפצל|The two paths diverge here.
elicit|v|לעורר, לחלץ (תגובה)|The joke elicited a laugh.
emulate|v|לחקות, לשאוף להידמות|Children emulate their parents.
exonerate|v|לטהר משם רע|The report exonerated him.
galvanize|v|לעורר לפעולה|The speech galvanized the team.
inundate|v|להציף|Fans inundated her with letters.
lament|v|להתאבל, להתלונן|They lament the loss.
mollify|v|להרגיע|He tried to mollify the angry child.
ponder|v|להרהר|She pondered the question.
quell|v|לדכא, להשקיט|The captain quelled the noise.
relinquish|v|לוותר על|He relinquished his seat.
stifle|v|לחנוק, לעצור|She stifled a yawn.
thwart|v|לסכל|Rain thwarted our plans.
underpin|v|לשמש בסיס|Facts underpin the theory.
waive|v|לוותר (על זכות)|The school waived the fee.
yearn|v|להשתוקק|He yearned for home.
adversity|n|מצוקה, קושי|She showed courage in adversity.
amenity|n|מתקן נוחות|A pool is a nice amenity.
anecdote|n|אנקדוטה|He told a funny anecdote.
aptitude|n|כישרון, נטייה|She has an aptitude for math.
camaraderie|n|רעות|There was great camaraderie in the team.
complacency|n|שאננות|Complacency can lead to mistakes.
deference|n|כבוד, הערכה|He spoke with deference.
euphemism|n|לשון נקייה|"Passed away" is a euphemism.
fervor|n|להט|She sang with fervor.
impetus|n|תנופה, דחף|The prize gave her new impetus.
jeopardy|n|סכנה|The project is in jeopardy.
novice|n|טירון, מתחיל|He is a novice at chess.
paucity|n|מחסור|There is a paucity of evidence.
stigma|n|סטיגמה, בושה חברתית|There is a stigma around failure.
vigor|n|מרץ|She worked with vigor.
`;
;
/* ---- js/data/vocab-gap-f1c.js ---- */
/* vocab-gap-f1c.js: שלב 22.2. 102 מילים ברמת B1 (לפי Oxford) שחסרו באתר, לתחנה f1. נכתב ביד: פירוש בעברית ומשפט קצר שמכיל את המילה.
   פורמט שורה: מילה|חלק דיבר (ריק)|פירוש|משפט. נטען אחרי vocab-gap-f1b.js ולפני vocab-gap-loader.js. הוצאו מילים רגישות (alcohol, bomb, weapon ועוד). */
window.GAP_RAW.f1 = (window.GAP_RAW.f1 || '') + `
absolutely||בהחלט, לגמרי|I absolutely love this song.
academic||אקדמי|She has strong academic skills.
administration||הנהלה, מינהל|The school administration sent a letter to parents.
admire||להעריץ, להתפעל מ|I admire people who never give up.
advanced||מתקדם|He takes an advanced English class.
agent||סוכן|The travel agent found us a cheap flight.
ambition||שאיפה|Her ambition is to become a doctor.
analysis||ניתוח|The analysis shows that sales went up.
announcement||הודעה, הכרזה|There was an announcement about the new schedule.
assist||לסייע|Can you assist me with this form?
attract||למשוך, לעניין|Bright colors attract bees.
attraction||אטרקציה, משיכה|The tower is the main tourist attraction in the city.
authority||סמכות, רשות|Only the city authority can give this permit.
automatically||אוטומטית|The door opens automatically.
backward||אחורה|She took a step backward.
candidate||מועמד|The candidate answered every question calmly.
clause||סעיף, פסוקית|Please read the last clause of the contract.
commercial||פרסומת. גם: מסחרי|I saw a funny commercial on TV.
competitive||תחרותי|He is a very competitive player.
competitor||מתחרה|Our main competitor opened a new store.
conclude||להסיק, לסיים|We can conclude that the plan works.
consist||להיות מורכב מ|The group will consist of five players.
consume||לצרוך|Cars consume a lot of fuel.
consumer||צרכן|A smart consumer compares prices.
continuous||רציף, מתמשך|There was continuous rain for three days.
determine||לקבוע, להחליט|The test will determine your level.
determined||נחוש|She is determined to win.
eastern||מזרחי|The eastern part of the city is quiet.
educated||משכיל, בעל השכלה|He is a well educated man.
educational||חינוכי|This is an educational game for kids.
effectively||ביעילות|She uses her time effectively.
embarrassing||מביך|It was an embarrassing mistake.
employment||תעסוקה, עבודה|He is looking for employment.
engaged||מאורס. גם: עסוק|They got engaged last week.
engineering||הנדסה|She studies engineering at the university.
entertain||לבדר, לארח|The clown tried to entertain the children.
environmental||סביבתי|Pollution is an environmental problem.
episode||פרק בסדרה, אירוע|I watched a new episode last night.
federal||פדרלי|The federal government made new rules.
fighting||קרבות, מריבות|The fighting stopped after one day.
guilty||אשם, מרגיש אשם|I feel guilty about forgetting her birthday.
historic||היסטורי, חשוב לדורות|It was a historic moment for the country.
illegal||בלתי חוקי|It is illegal to park here.
incredibly||באופן מדהים|The view was incredibly beautiful.
indirect||עקיף|We took an indirect road to the village.
innocent||חף מפשע, תמים|The judge said he was innocent.
intention||כוונה|I had no intention of hurting you.
investigate||לחקור, לבדוק|Police will investigate the accident.
involved||מעורב|Many people were involved in the project.
journal||יומן, כתב עת|She writes in her journal every night.
literature||ספרות|We read modern literature in class.
management||הנהלה, ניהול|The management decided to close early.
marketing||שיווק|He works in marketing for a big company.
narrative||סיפור, נרטיב|The book has a simple narrative.
necessarily||בהכרח|Expensive things are not necessarily better.
northern||צפוני|Northern cities get more rain.
obviously||ברור, כמובן|Obviously, he was tired.
operation||ניתוח רפואי. גם: פעולה|He had an operation on his knee.
organizer||מארגן|The organizer welcomed all the guests.
originally||במקור|The house was originally a school.
participate||להשתתף|All students can participate in the contest.
policy||מדיניות|The school has a strict phone policy.
political||פוליטי|They had a long political discussion.
politician||פוליטיקאי|The politician gave a short speech.
portrait||דיוקן, ציור של פנים|The artist painted a portrait of my grandmother.
possibly||אולי, ייתכן|It could possibly snow tomorrow.
prediction||תחזית, ניבוי|His prediction came true.
previously||בעבר, קודם|I previously worked in a bank.
priest||כומר|The priest spoke softly.
primary||ראשי. גם: יסודי|The primary reason is money.
production||הפקה, ייצור|The production of the film took two years.
profession||מקצוע|Teaching is a respected profession.
promote||לקדם, לעודד|The company wants to promote healthy food.
properly||כראוי, כמו שצריך|Please close the door properly.
protest||מחאה. גם: למחות|Students held a protest outside the school.
punish||להעניש|Parents should not punish a child for honesty.
punishment||עונש|The punishment was fair.
quotation||ציטוט|He added a quotation from a famous poet.
racing||מירוץ|Car racing is popular in many countries.
reaction||תגובה|Her reaction surprised everyone.
recommendation||המלצה|Thank you for your recommendation.
reference||התייחסות, מראה מקום|The teacher made a reference to last week's lesson.
relate||להתייחס, לקשר|How does this story relate to your life?
related||קשור, קרוב|The two problems are closely related.
religious||דתי|They are a religious family.
retired||פורש, גמלאי|My uncle is retired and loves gardening.
revise||לחזור על חומר. גם: לתקן|I need to revise before the exam.
scan||לסרוק|Please scan this page and send it to me.
sensible||הגיוני, נבון|It is sensible to wear a coat today.
similarity||דמיון|There is a similarity between the two songs.
southern||דרומי|The southern road is longer.
specifically||באופן ספציפי|I asked specifically for a window seat.
talented||מוכשר|She is a talented singer.
technique||טכניקה, שיטה|He learned a new painting technique.
totally||לחלוטין|I totally forgot about the meeting.
trainer||מאמן|My trainer helps me run faster.
translation||תרגום|I need a translation of this letter.
unemployment||אבטלה|Unemployment is low this year.
union||איגוד|The workers joined a union.
victim||קורבן|The victim called the police.
viewer||צופה|Every viewer can vote for a winner.
western||מערבי|He loves western movies.
`;
;
/* ---- js/data/vocab-gap-f2c.js ---- */
/* vocab-gap-f2c.js: שלב 22.3, חלק א. מילים ברמת B2 (לפי Oxford, אות א עד f בערך) שחסרו באתר, לתחנה f2. נכתב ביד: פירוש ומשפט קצר שמכיל את המילה.
   פורמט שורה: מילה|חלק דיבר (ריק)|פירוש|משפט. הוצאו מילים רגישות או כואבות (למשל armed, shooting, racism, refugee, obesity). נטען לפני vocab-gap-loader.js. */
window.GAP_RAW.f2 = (window.GAP_RAW.f2 || '') + `
accuse||להאשים|They accuse him of telling a lie.
alter||לשנות|We had to alter our plans because of the rain.
associated||קשור, מזוהה עם|Hard work is associated with success.
attorney||עורך דין (בארה"ב)|The attorney explained the contract to us.
chairman||יושב ראש|The chairman opened the meeting at nine.
congress||קונגרס, כינוס|Congress will vote on the new law.
conservative||שמרני|My grandfather is very conservative about money.
corporate||תאגידי|She works in a corporate office downtown.
disk||דיסק|Save the file on a disk.
downward||כלפי מטה|The graph shows a downward trend.
estate||אחוזה, עיזבון|They live on a large estate in the country.
ethical||מוסרי, אתי|It is not ethical to copy someone's work.
evil||רע, רשע|The story is about a good king and an evil witch.
executive||מנהל בכיר|The executive signed the deal.
expose||לחשוף|The report will expose the problem.
furthermore||יתרה מזאת|It is cheap; furthermore, it is fast.
govern||לשלוט, לנהל|Laws govern how we drive.
governor||מושל|The governor visited the school.
impose||להטיל, לכפות|The city will impose a new tax.
inquiry||בירור, חקירה|The police opened an inquiry.
institution||מוסד|A university is an institution of learning.
military||צבאי|He did his military service at eighteen.
minority||מיעוט|Only a small minority disagreed.
opposition||התנגדות, אופוזיציה|There was strong opposition to the plan.
organ||איבר בגוף|The heart is an important organ.
senate||סנאט|The senate meets twice a week.
senator||סנאטור|The senator gave a short speech.
spiritual||רוחני|She finds peace in spiritual music.
acre||אקר, שטח אדמה|He bought an acre of land.
addiction||התמכרות|Phone addiction is a problem for many teens.
adequately||באופן מספק|The room was adequately lit.
alien||חייזר. גם: זר|The movie is about an alien who visits Earth.
analyst||אנליסט|The analyst studied the numbers.
appropriately||בצורה הולמת|Dress appropriately for the interview.
bid||הצעת מחיר. גם: להציע|Her bid for the house was too low.
broadcaster||שדרן|The broadcaster read the news.
commander||מפקד|The commander gave a short order.
comparative||השוואתי|We did a comparative study of two schools.
completion||השלמה|The completion of the bridge took a year.
comprise||לכלול, להיות מורכב מ|The course will comprise ten lessons.
conspiracy||קנוניה, קשר|They discovered a conspiracy to hide the truth.
corporation||תאגיד|The corporation hired two hundred workers.
cowboy||בוקר, קאובוי|The cowboy rode a brown horse.
defender||מגן|The defender stopped the ball.
democratic||דמוקרטי|It was a fair and democratic vote.
depression||דיכאון. גם: שפל|She spoke to a doctor about her depression.
derive||לגזור, לנבוע|Many English words derive from Latin.
disabled||בעל מוגבלות|The building has an entrance for disabled visitors.
disorder||הפרעה, אי סדר|The room was in total disorder.
economics||כלכלה כמדע|He studies economics at college.
economist||כלכלן|The economist expects prices to rise.
editorial||מאמר מערכת|The editorial praised the new park.
efficiently||ביעילות|The machine works efficiently.
electronics||אלקטרוניקה|He sells electronics in a small shop.
elegant||אלגנטי|She wore an elegant dress.
elementary||יסודי, בסיסי|My brother is in elementary school.
emission||פליטה|Cars cause carbon emission.
emotionally||מבחינה רגשית|She felt emotionally tired.
empire||אימפריה|The empire lasted for many years.
enjoyable||מהנה|It was an enjoyable evening.
entertaining||מבדר|The show was very entertaining.
entrepreneur||יזם|The young entrepreneur opened a bakery.
envelope||מעטפה|She put the letter in an envelope.
equip||לצייד|We must equip the room with new desks.
equivalent||שווה ערך, מקביל|A mile is not the equivalent of a kilometer.
essentially||בעיקר, למעשה|The two plans are essentially the same.
ethic||עיקרון מוסרי|He has a strong work ethic.
ethnic||אתני|The city has many ethnic restaurants.
evaluation||הערכה|The teacher gave an evaluation of my work.
evident||ברור, גלוי|It was evident that she was tired.
evolution||אבולוציה, התפתחות|Darwin wrote about evolution.
evolve||להתפתח|Languages evolve over time.
exclude||להוציא, לא לכלול|Please do not exclude anyone from the game.
exotic||אקזוטי|We tasted exotic fruit on the trip.
expansion||התרחבות|The expansion of the airport will take two years.
expedition||משלחת, מסע|The expedition reached the mountain top.
extension||הארכה, שלוחה|I asked for an extension on the homework.
extensive||נרחב|He has extensive knowledge of history.
extensively||באופן נרחב|She has traveled extensively in Asia.
extract||לחלץ. גם: קטע|They extract juice from the fruit.
fabric||בד|The fabric of this shirt is soft.
faculty||סגל, פקולטה|The faculty of science has new labs.
fantasy||פנטזיה, דמיון|She loves fantasy books.
firefighter||כבאי|The firefighter saved the cat.
firework||זיקוק|A firework lit the sky.
firmly||בתקיפות, בחוזקה|He held the rope firmly.
flavor||טעם|I like the flavor of mint.
fond||אוהב, חיבה|I am fond of old movies.
forecast||תחזית|The weather forecast says rain.
format||פורמט, מתכונת|The test has a new format.
formation||היווצרות, מבנה|A cloud is a formation of tiny drops.
formerly||בעבר, לשעבר|The shop was formerly a bank.
fortunate||בר מזל|We were fortunate to find a seat.
forum||פורום|He asked a question on an online forum.
foundation||יסוד, קרן|Good habits are the foundation of success.
founder||מייסד|The founder of the school gave a speech.
framework||מסגרת, תשתית|We need a clear framework for the project.
fraud||הונאה|He was caught in a fraud.
freely||בחופשיות|Birds fly freely in the sky.
fulfill||להגשים, למלא|She worked hard to fulfill her dream.
fundamentally||באופן בסיסי|The two ideas are fundamentally different.
gallon||גלון|A gallon is about four liters.
gaming||משחקי מחשב|He likes online gaming.
gender||מגדר|The form asks for your name, age and gender.
gene||גֵן|Eye color is passed on by a gene.
genetic||גנטי|Some illnesses have a genetic cause.
genius||גאון|Einstein was a genius.
genuinely||באמת, בכנות|She was genuinely happy to see us.
globalization||גלובליזציה|Globalization connects markets around the world.
goodness||טוּב, נדיבות|Thank goodness you are safe!
gorgeous||מהמם, יפהפה|The sunset was gorgeous.
graphics||גרפיקה|The game has great graphics.
greatly||מאוד, במידה רבה|I greatly enjoyed your talk.
guideline||הנחיה, קו מנחה|Please follow the safety guideline.
harbor||נמל|Boats rest in the harbor.
headquarters||מטה, מפקדה|The company's headquarters is in Tel Aviv.
healthcare||שירותי בריאות|Good healthcare is important for all.
hence||לכן, מכאן|It rained; hence the game was cancelled.
herb||עשב תיבול|Add a fresh herb to the soup.
hilarious||מצחיק מאוד|The movie was hilarious.
honesty||יושר|Honesty is the best policy.
hopefully||בתקווה, אם ירצה השם|Hopefully, the rain will stop soon.
hunger||רעב|Hunger is a big problem in the world.
icon||סמל, אייקון|Click the icon on the screen.
identical||זהה|The twins wore identical shirts.
immigration||הגירה|Immigration brings new ideas to a country.
incorporate||לשלב, לכלול|We will incorporate your ideas into the plan.
incorrect||שגוי|Your answer is incorrect.
independence||עצמאות|Teenagers want more independence.
index||אינדקס, מדד|Look for the word in the index.
indication||סימן, אינדיקציה|There is no indication of danger.
inevitably||בהכרח, באופן בלתי נמנע|Inevitably, the old bridge fell.
inflation||אינפלציה|Inflation raises the price of food.
info||מידע|Send me the info by email.
infrastructure||תשתית|The city needs better infrastructure.
inherit||לרשת|She will inherit her grandfather's house.
innovative||חדשני|It is an innovative design.
input||קלט, תרומה|We welcome your input.
insert||להכניס, להחדיר|Insert the card in the machine.
inspector||מפקח|The inspector checked the kitchen.
installation||התקנה|The installation of the program is easy.
instant||מיידי|I like instant coffee.
instantly||מיד|The answer came instantly.
intellectual||אינטלקטואלי|He is an intellectual person.
interact||לקיים אינטראקציה|Children interact with their friends in the playground.
interaction||אינטראקציה, קשר|Good teaching needs interaction.
interpretation||פרשנות|Each reader has a different interpretation of the poem.
interval||הפסקה, מרווח|There is a short interval after the second act.
invade||לפלוש|Insects invade the garden in summer.
invasion||פלישה|The invasion of ants spoiled our picnic.
journalism||עיתונאות|She studies journalism.
jury||חבר מושבעים|The jury reached a decision.
kindergarten||גן ילדים|My sister goes to kindergarten.
`;
;
/* ---- js/data/vocab-gap-f2d.js ---- */
/* vocab-gap-f2d.js: שלב 22.3, חלק ב. מילים ברמת B2 (לפי Oxford, אות l עד w) שחסרו באתר, לתחנה f2. נכתב ביד: פירוש ומשפט קצר שמכיל את המילה.
   פורמט שורה: מילה|חלק דיבר (ריק)|פירוש|משפט. הוצאו מילים רגישות או כואבות (למשל racist, terrorism, robbery, naked, sexy). נטען לפני vocab-gap-loader.js. */
window.GAP_RAW.f2 = (window.GAP_RAW.f2 || '') + `
ladder||סולם|He climbed the ladder.
legend||אגדה|The legend says a dragon lives here.
lens||עדשה|The lens of my camera is dirty.
lifetime||תוחלת חיים, חיים שלמים|It was a trip of a lifetime.
lighting||תאורה|The lighting in the room is soft.
likewise||כמו כן, גם|She smiled, and he did likewise.
limitation||מגבלה|Every plan has a limitation.
literally||ממש, מילולית|He literally ran all the way home.
literary||ספרותי|She won a literary prize.
litter||אשפה על הרצפה|Please do not drop litter in the park.
lyric||מילת שיר|I know every lyric of that song.
makeup||איפור|She does not wear makeup.
manufacturing||ייצור תעשייתי|Manufacturing creates many jobs.
marathon||מרתון|He ran a marathon.
margin||שוליים, מרווח|Write notes in the margin.
marker||טוש, סמן|Use a red marker.
martial||של לחימה|He practices martial arts.
mechanical||מכני|It is a mechanical clock.
medication||תרופה, טיפול תרופתי|Take your medication twice a day.
metaphor||מטפורה|"Time is money" is a metaphor.
miner||כורה|The miner worked underground.
miserable||אומלל|I felt miserable in the rain.
modest||צנוע|She is modest about her success.
monster||מפלצת|The monster in the movie was funny.
monument||אנדרטה|We visited a monument in the square.
mosquito||יתוש|A mosquito bit me.
motivate||להניע, לעורר מוטיבציה|Good teachers motivate their students.
nasty||מגעיל, לא נחמד|That was a nasty trick.
navigation||ניווט|The phone has a navigation app.
necessity||הכרח, צורך|Water is a necessity.
negotiation||משא ומתן|The negotiation lasted two hours.
newly||לאחרונה|The newly built school is beautiful.
nickel||ניקל, מטבע של חמישה סנט|A nickel is a coin worth five cents.
novelist||סופר רומנים|The novelist writes at night.
nowadays||בימינו|Nowadays most people have a phone.
nursing||סיעוד|She studies nursing.
nutrition||תזונה|Good nutrition keeps us strong.
observer||משקיף|An observer watched the test.
occupation||עיסוק, מקצוע|Write your name and occupation.
occupy||לתפוס, לעסוק|The meeting will occupy the whole morning.
ongoing||מתמשך|There is an ongoing discussion on this topic.
openly||בגלוי|They talked openly about the problem.
opera||אופרה|We heard an opera in Italian.
operator||מוקדן, מפעיל|The operator answered the phone politely.
optimistic||אופטימי|She is optimistic about the future.
organic||אורגני|We buy organic vegetables.
outfit||תלבושת|I love your new outfit.
output||תפוקה, פלט|The output of the factory grew.
outstanding||יוצא דופן, מצוין|He did an outstanding job.
overnight||ללילה, בן לילה|We stayed overnight at a hotel.
ownership||בעלות|Ownership of the land passed to his son.
participation||השתתפות|Your participation is important.
passionate||נלהב, בעל תשוקה|He is passionate about music.
peer||בן גילו, עמית|She is respected by every peer.
penalty||עונש, בעיטת עונשין|The player scored a penalty.
perceive||לתפוס, להבחין|People perceive colors differently.
perception||תפיסה|Our perception of time changes with age.
permanently||לצמיתות|The shop closed permanently.
physician||רופא|The physician examined the child.
pity||רחמים, חבל|It is a pity that you cannot come.
placement||מיקום, השמה|The placement of the table is perfect.
potentially||פוטנציאלית|It is potentially dangerous.
precede||להקדים, לבוא לפני|Monday precedes Tuesday.
predictable||צפוי|The story is very predictable.
preference||העדפה|My preference is tea.
presidential||נשיאותי|The presidential speech was on TV.
pride||גאווה|She felt pride in her work.
primarily||בעיקר|The class is primarily for beginners.
prior||קודם|Please call me prior to your visit.
probability||הסתברות|There is a high probability of rain.
probable||סביר, צפוי|It is probable that he will win.
proceed||להמשיך, להתקדם|Please proceed to the exit.
programming||תכנות|He learns programming online.
progressive||מתקדם, פרוגרסיבי|They have a progressive school.
prohibit||לאסור|Rules prohibit running in the hall.
promising||מבטיח|He is a promising young player.
prompt||מיידי, מהיר|Thank you for your prompt reply.
protein||חלבון|Eggs are full of protein.
protester||מפגין|The protester held a sign.
psychological||פסיכולוגי|It is a psychological problem.
publicity||פרסום, יחסי ציבור|The film got a lot of publicity.
publishing||הוצאה לאור|She works in publishing.
purely||אך ורק|It was purely an accident.
pursuit||מרדף, חתירה|The pursuit of happiness is natural.
questionnaire||שאלון|Please fill in the questionnaire.
random||אקראי|Choose a random number.
rating||דירוג|The film has a high rating.
reasonably||באופן סביר|The price is reasonably low.
receiver||מקלט, מקבל|He lifted the phone receiver.
recession||מיתון|The recession hurt many shops.
reckon||להעריך, לחשוב|I reckon we will be late.
recognition||הכרה, זיהוי|She received recognition for her work.
recruit||לגייס|The company will recruit new workers.
referee||שופט בספורט|The referee blew the whistle.
regulate||להסדיר, לפקח|Rules regulate traffic in the city.
rental||השכרה|The rental price includes water.
reporting||דיווח|Good reporting needs facts.
resolution||החלטה, רזולוציה|The team made a resolution to train daily.
restore||לשחזר, להחזיר|They restore old paintings.
restrict||להגביל|The city will restrict cars in the center.
restriction||הגבלה|There is a speed restriction here.
retail||קמעונאות|She works in retail.
retirement||פרישה|My grandpa enjoys his retirement.
revenue||הכנסה|The shop's revenue grew last year.
ridiculous||מגוחך|That price is ridiculous.
risky||מסוכן|Driving fast is risky.
rival||יריב|His rival won the race.
romance||רומנטיקה, סיפור אהבה|The film is a romance.
ruin||להרוס. גם: חורבה|Do not ruin the surprise.
scandal||שערורייה|The scandal shocked the town.
scenario||תרחיש|Imagine the worst scenario.
scholarship||מלגה|She won a scholarship to university.
screening||הקרנה, סינון|There is a screening of the film tonight.
seeker||מחפש|He is a job seeker.
seminar||סמינר|I joined a seminar on health.
settler||מתיישב|The settler built a small house.
severely||קשות|The storm severely damaged the roof.
shocking||מזעזע|The news was shocking.
shortly||בקרוב, תוך זמן קצר|The bus will arrive shortly.
sibling||אח או אחות|I have one sibling.
sidewalk||מדרכה|Children play on the sidewalk.
significance||חשיבות, משמעות|The date has great significance.
skilled||מיומן|He is a skilled worker.
skull||גולגולת|The skull protects the brain.
slogan||סיסמה|Their slogan is simple.
somehow||איכשהו|Somehow, we found the way.
sophisticated||מתוחכם|It is a sophisticated machine.
specialize||להתמחות|She will specialize in law.
specify||לפרט, לציין|Please specify your size.
spectacular||מרהיב|The view was spectacular.
spectator||צופה באירוע|A spectator shouted from the stand.
speculate||לנחש, לשער|We can only speculate about the reason.
speculation||ספקולציה, השערה|It is only speculation.
spill||לשפוך, שפיכה|Do not spill the milk.
spokesman||דובר|The spokesman answered questions.
spokesperson||דובר או דוברת|The spokesperson read a short note.
spokeswoman||דוברת|The spokeswoman smiled.
sponsorship||חסות|The race has the sponsorship of a bank.
stance||עמדה|What is your stance on this?
steadily||בהתמדה|Prices rose steadily.
strictly||בקפדנות|Parking is strictly forbidden here.
stroke||ליטוף. גם: שבץ|She gave the cat a gentle stroke.
stunning||מהמם|The view is stunning.
subsequent||שלאחר מכן|In subsequent years, the town grew.
subsequently||לאחר מכן|He subsequently moved to Haifa.
suburb||פרבר|They live in a quiet suburb.
suffering||סבל|There was great suffering after the storm.
sufficiently||במידה מספקת|The soup is sufficiently hot.
super||סופר, מצוין|The cake was super.
surgeon||מנתח|The surgeon was very calm.
survivor||ניצול|The survivor told her story.
suspend||להשעות|They will suspend the game because of rain.
swallow||לבלוע|Chew well before you swallow.
sympathetic||אוהד, מבין|The teacher was sympathetic.
technological||טכנולוגי|It is a technological change.
temple||מקדש. גם: רקה|The temple stood on a hill.
temporarily||זמנית|The road is temporarily closed.
terminal||מסוף, טרמינל|Our bus leaves from terminal two.
terms||תנאים, מונחים|Read the terms before you sign.
terribly||נורא|I am terribly sorry.
terrify||להפחיד מאוד|Loud thunder can terrify a dog.
territory||שטח, טריטוריה|Each animal protects its territory.
theft||גניבה|The theft happened at night.
therapist||מטפל או מטפלת|She sees a therapist every week.
thesis||עבודת גמר, תזה|He wrote a thesis about birds.
thoroughly||ביסודיות|Wash the fruit thoroughly.
tournament||טורניר|Our team won the tournament.
trace||עקבה, סימן|There was no trace of snow.
trading||מסחר|Trading starts at nine.
tragedy||טרגדיה|The accident was a tragedy.
tragic||טראגי|It was a tragic ending.
trait||תכונה|Kindness is her best trait.
transmit||להעביר, לשדר|Radios transmit sound.
tribe||שבט|The tribe lives in the forest.
trillion||טריליון|A trillion is a very big number.
tsunami||צונאמי|A tsunami hit the coast.
ultimate||אולטימטיבי, סופי|Her ultimate goal is to be a doctor.
unacceptable||בלתי מקובל|Rude behavior is unacceptable.
undertake||לקחת על עצמו|He will undertake the job.
unfortunate||מצער, חסר מזל|It was an unfortunate mistake.
unite||לאחד|Music can unite people.
unity||אחדות|The team showed great unity.
universal||אוניברסלי|Music is a universal language.
urgent||דחוף|I have an urgent message.
usage||שימוש|Water usage is high in summer.
variation||וריאציה, שינוי|There is a small variation in color.
vertical||אנכי|Draw a vertical line.
viewpoint||נקודת מבט|Try to see the other viewpoint.
voluntary||התנדבותי|The work is voluntary.
weird||מוזר|What a weird noise!
welfare||רווחה|The city cares about the welfare of children.
withdraw||למשוך, לסגת|You can withdraw money from the bank.
workforce||כוח עבודה|The workforce is young.
`;
;
/* ---- js/data/vocab-gap-f3c.js ---- */
/* vocab-gap-f3c.js: שלב 22.4. מילים ברמת C1 (לפי Oxford) שחסרו באתר, לתחנות f3 ו-f4. נכתב ביד: פירוש ומשפט קצר שמכיל את המילה.
   פורמט שורה: מילה||פירוש|משפט. לא נכללו מילים של אלימות, מלחמה, פשע, מין, פוליטיקה כבדה ונושאים כואבים, וגם מילים משפטיות צרות מאוד. נטען לפני vocab-gap-loader.js. */
window.GAP_RAW.f3 = (window.GAP_RAW.f3 || '') + `
abolish||לבטל לגמרי|Many countries abolish old laws.
academy||אקדמיה|She studies at a music academy.
accelerate||להאיץ|The car began to accelerate.
acceptance||קבלה, הסכמה|His acceptance of the gift made her smile.
accordingly||בהתאם לכך|Dress accordingly for the weather.
accountability||אחריותיות|Good teams value accountability.
acquisition||רכישה|The acquisition of new skills takes time.
administer||לנהל, לתת|Nurses administer the medicine.
administrator||מנהל|The administrator answered our questions.
aftermath||תוצאות, ימים אחרי|In the aftermath of the storm, we cleaned the yard.
align||ליישר, להתאים|Align the pictures on the wall.
allowance||דמי כיס, קצבה|I get a small weekly allowance.
ally||בעל ברית, ידיד|A good friend is a true ally.
ambassador||שגריר|The ambassador met the president.
amendment||תיקון|They made an amendment to the plan.
apparatus||מכשיר, ציוד|The gym has a special apparatus.
await||לחכות ל|We await your reply.
backdrop||רקע|The mountains were a beautiful backdrop.
backing||תמיכה|She has the backing of her family.
ballot||פתק הצבעה|Put your ballot in the box.
behavioral||התנהגותי|It is a behavioral problem.
betray||לבגוד|Never betray a friend.
blessing||ברכה|Their blessing made me happy.
boast||להתרברב|He likes to boast about his grades.
breach||הפרה, פרצה|There was a breach in the wall.
broadband||אינטרנט מהיר|We have broadband at home.
browser||דפדפן|Open your browser and search.
buffer||חיץ, מרווח בטיחות|Keep a time buffer before the exam.
cargo||מטען|The ship carries cargo.
carriage||קרון, כרכרה|We rode in a horse carriage.
catalog||קטלוג|I ordered shoes from the catalog.
cater||לספק (אוכל), להתאים|They cater for large parties.
cemetery||בית קברות|The cemetery is quiet.
characterize||לאפיין|Kindness will characterize him.
charter||אמנה, שכירת כלי תחבורה|They booked a charter flight.
civilian||אזרח|He is a civilian, not a soldier.
clinical||קליני|It was a clinical test.
closure||סגירה, סיום|The closure of the road caused traffic.
cocktail||קוקטייל|We drank a fruit cocktail.
collision||התנגשות|There was a collision at the corner.
colonial||קולוניאלי|It is a colonial building.
columnist||כותב טור|The columnist wrote about food.
commentator||פרשן|The commentator explained the game.
commissioner||נציב|The commissioner opened the festival.
compliance||ציות, התאמה|Compliance with the rules is important.
compute||לחשב|Computers compute fast.
concede||להודות, לוותר|I concede that you are right.
conception||רעיון, תפיסה|My conception of home is warm.
condemn||לגנות|Leaders condemn rude behavior.
confer||להתייעץ, להעניק|The doctors confer about the case.
confine||להגביל, לכלוא|Please confine your answer to one page.
confirmation||אישור|I got a confirmation email.
confrontation||עימות|There was a confrontation between neighbors.
congregation||קהילה, קהל מתפללים|The congregation sang together.
consciousness||תודעה, הכרה|He lost consciousness for a moment.
constitutional||חוקתי|It is a constitutional right.
consultation||התייעצות|The consultation took an hour.
contend||להתמודד, לטעון|Three teams contend for the prize.
contender||מתמודד|She is a contender for the gold medal.
contention||טענה, מחלוקת|His main contention is that sleep helps.
continually||ללא הפסקה|The phone rang continually.
contractor||קבלן|The contractor repaired the roof.
contributor||תורם, כותב|She is a contributor to the magazine.
cooperative||שיתופי|The students were cooperative.
coordination||תיאום|Dance needs good coordination.
coordinator||רכז|The coordinator planned the trip.
copper||נחושת|The pot is made of copper.
copyright||זכויות יוצרים|The book has a copyright page.
correction||תיקון|The teacher made a correction.
correspondence||התכתבות|I keep my correspondence in a box.
correspondent||כתב|The correspondent reported from Paris.
corresponding||מקביל, תואם|Match each word to its corresponding picture.
corrupt||מושחת|A corrupt official took money.
counseling||ייעוץ|She went to counseling to talk.
counselor||יועץ|The school counselor helped me.
counterpart||מקביל, עמית|He met his counterpart from Spain.
countless||אינספור|There are countless stars.
cutting||חיתוך, חותך|He is cutting the bread.
damaging||מזיק|Smoking is damaging to health.
decisive||מכריע|It was a decisive goal.
declaration||הצהרה|They signed a declaration of friendship.
default||ברירת מחדל|The default setting is English.
defect||פגם|The toy had a small defect.
defensive||הגנתי|He felt defensive after the criticism.
defy||להתריס, לא לציית|Some children defy the rules.
delegate||נציג|Each class sent a delegate.
delegation||משלחת|A delegation visited the school.
denial||הכחשה, סירוב|His denial was clear.
dependence||תלות|Dependence on phones is growing.
deployment||פריסה|The deployment of new buses helped.
deprive||לשלול|Do not deprive yourself of sleep.
deputy||סגן|The deputy took over the meeting.
descend||לרדת|We descend the stairs slowly.
descent||ירידה|The descent from the mountain was steep.
desktop||שולחן עבודה, מחשב נייח|Save it on the desktop.
destructive||הרסני|Storms can be destructive.
detection||גילוי|Early detection saves lives.
dictate||להכתיב|Teachers dictate a sentence.
directory||ספרייה, מדריך|Look in the phone directory.
discharge||לשחרר|The hospital will discharge him today.
dismissal||פיטורין, שחרור|The dismissal bell rang at two.
disposal||סילוק, שימוש חופשי|I am at your disposal.
dispose||להשליך, לסלק|Dispose of old batteries carefully.
disruption||הפרעה|The storm caused disruption in traffic.
dissolve||להתמוסס|Sugar will dissolve in tea.
divine||אלוהי, נפלא|The cake was divine.
donor||תורם|The donor gave books to the school.
drift||להיסחף|The boat began to drift.
dual||כפול|The phone has dual cameras.
electoral||בחירתי|It is an electoral list.
elite||עילית|He is an elite athlete.
embark||לעלות, להתחיל|They embark on a long trip.
embassy||שגרירות|The embassy issued a new passport.
embody||להיות התגלמות של|She will embody kindness.
enact||לחוקק, להציג|They enact a play every year.
encompass||לכלול|The course will encompass many topics.
endorse||לתמוך, לאשר|A famous player will endorse the shoes.
endorsement||תמיכה, אישור|The brand got a famous endorsement.
engagement||אירוסין, מעורבות|Their engagement was a surprise.
enroll||להירשם|I enroll in a dance class.
ensue||לבוא בעקבות|A long silence will ensue.
entitle||לזכות, לקרוא בשם|The ticket will entitle you to a free drink.
erect||להקים|They erect a tent.
escalate||להסלים|Prices escalate every year.
evacuate||לפנות|We evacuate the building during a drill.
excess||עודף|Excess sugar is not healthy.
exclusively||באופן בלעדי|The club is exclusively for members.
execute||לבצע|Execute the plan step by step.
exile||גלות|He lived in exile for years.
fairness||הגינות|Fairness matters in games.
fate||גורל|Fate brought them together.
favorable||חיובי, נוח|The weather is favorable for a picnic.
filmmaker||יוצר קולנוע|The filmmaker won a prize.
flawed||פגום|It is a flawed plan.
flesh||בשר|The flesh of the fruit is sweet.
foreigner||זר|He felt like a foreigner.
forge||ליצור, לזייף|They can forge a strong friendship.
forth||קדימה|She went back and forth.
forthcoming||קרוב, צפוי|The forthcoming book is about trees.
foster||לטפח|Teachers foster creativity.
frankly||בכנות|Frankly, I did not like the movie.
freshman||סטודנט שנה א|He is a freshman at college.
frustrated||מתוסכל|I felt frustrated with the homework.
frustration||תסכול|She showed her frustration.
fundraising||גיוס כספים|The class held a fundraising day.
funeral||לוויה|The family went to the funeral.
gathering||התכנסות|There was a family gathering.
gaze||מבט ארוך|She will gaze at the stars.
gear||ציוד|Pack your hiking gear.
glance||מבט חטוף|He took a quick glance at the clock.
glory||תהילה|They won glory for the school.
governance||שלטון, ניהול|Good governance helps a city.
grief||צער|Grief takes time to heal.
gross||גס, ברוטו|My gross income is higher than my net.
guilt||אשמה|She felt guilt after the mistake.
halfway||באמצע הדרך|We stopped halfway up the hill.
halt||לעצור|The bus came to a halt.
handful||חופן|He ate a handful of nuts.
handling||טיפול|The handling of the problem was calm.
harsh||קשוח, חמור|The winter was harsh.
hatred||שנאה|Hatred hurts everyone.
heighten||להגביר|Music can heighten feelings.
homeland||מולדת|She missed her homeland.
hostility||עוינות|There was hostility in the room.
humanity||האנושות|Humanity needs clean water.
ideological||אידיאולוגי|It was an ideological debate.
ignorance||בורות|Ignorance can cause fear.
imagery||דימויים|The poem has strong imagery.
inability||חוסר יכולת|His inability to swim worried us.
inappropriate||לא הולם|That joke was inappropriate.
incidence||שכיחות|The incidence of colds rises in winter.
inclined||נוטה|I am inclined to agree.
incur||לספוג, לצבור|They incur extra costs.
indulge||להתפנק|Sometimes I indulge in chocolate.
infamous||ידוע לשמצה|It is an infamous road.
inflict||להסב, לגרום|Rain can inflict damage on crops.
influential||בעל השפעה|She is an influential teacher.
initiate||ליזום|They initiate a new project.
inject||להזריק|Doctors inject medicine into the arm.
injection||זריקה|I had an injection at the clinic.
inquire||לברר|I will inquire about the price.
insider||מי שמכיר מבפנים|An insider told us the secret.
inspect||לבדוק, לפקח|Inspect the car before buying it.
institutional||מוסדי|It is an institutional rule.
instruct||להורות, ללמד|The coach will instruct the team.
instrumental||בעל תרומה מרכזית|She was instrumental in the success.
insufficient||לא מספיק|The light was insufficient.
insult||עלבון|His insult hurt her.
intact||שלם|The box arrived intact.
intake||צריכה, קליטה|Watch your sugar intake.
intensify||להגביר|The rain began to intensify.
intensive||אינטנסיבי|It is an intensive course.
intent||כוונה|She had good intent.
interactive||אינטראקטיבי|This is an interactive game.
interim||זמני|He is the interim manager.
intersection||צומת|Stop at the intersection.
intervene||להתערב|A teacher must intervene when children fight.
intervention||התערבות|The intervention helped.
intimate||אינטימי, קרוב|It was an intimate dinner.
intriguing||מסקרן|It is an intriguing story.
investigator||חוקר|The investigator took notes.
invoke||להפעיל, לעורר|The song can invoke memories.
ironic||אירוני|It is ironic that the fire station burned.
ironically||באופן אירוני|Ironically, the baker could not eat bread.
irony||אירוניה|The irony of the story made me laugh.
irrelevant||לא רלוונטי|That detail is irrelevant.
`;
window.GAP_RAW.f4 = (window.GAP_RAW.f4 || '') + `
justification||הצדקה|He gave a clear justification.
landmark||ציון דרך, אתר בולט|The tower is a famous landmark.
layout||פריסה, תכנון|The layout of the room is nice.
leak||דליפה|There is a leak in the roof.
legendary||אגדי|He is a legendary player.
lesser||פחות, קטן יותר|It is the lesser of two problems.
liable||אחראי|The owner is liable for the damage.
liberal||ליברלי, נדיב|She is liberal with her time.
liberation||שחרור|They celebrated their liberation.
liberty||חירות|Liberty is precious.
lifelong||לכל החיים|She has a lifelong friend.
limb||איבר, גפה|He hurt a limb.
lineup||סדר, הרכב|The lineup of the concert is great.
linger||להתמהמה|The smell of bread may linger in the kitchen.
listing||רשימה|Check the listing for prices.
liver||כבד|The liver cleans the blood.
longtime||ותיק|He is a longtime friend.
magical||קסום|The evening was magical.
magnificent||מרהיב|The palace was magnificent.
mainland||יבשת, החוף|The ferry goes to the mainland.
mandate||מנדט, הוראה|The mayor has a clear mandate.
manifest||להתבטא, ברור|The problem began to manifest in spring.
manipulation||מניפולציה|Manipulation hurts trust.
marginal||שולי|The change is marginal.
marketplace||שוק|We bought fruit at the marketplace.
mature||בוגר|She is mature for her age.
meantime||בינתיים|In the meantime, please wait.
medieval||ימי ביניימי|We visited a medieval castle.
meditation||מדיטציה|Meditation calms the mind.
melody||מנגינה|The melody is simple and sweet.
memoir||זיכרונות|She wrote a memoir about her youth.
memorial||אנדרטה, לזכר|There is a memorial in the park.
mercy||רחמים|The judge showed mercy.
mere||בסך הכול|It was a mere accident.
merge||למזג|Two roads merge here.
merit||ערך, זכות|The idea has merit.
midst||בתוך|We stood in the midst of the crowd.
miracle||נס|It was a miracle that no one was hurt.
misery||אומללות|Misery filled the room.
mobilize||לגייס|Neighbors mobilize to help.
modification||שינוי|The modification improved the design.
monk||נזיר|The monk lived quietly.
morality||מוסריות|Stories teach morality.
municipal||עירוני|It is a municipal park.
namely||דהיינו|Two subjects, namely math and English.
nationwide||ברחבי המדינה|The program runs nationwide.
neighboring||שכן|The neighboring town is small.
newsletter||ידיעון|I read the school newsletter.
niche||נישה, פינה|The shop fills a niche.
noble||אציל|He is a noble man.
nominate||למנות, להציע|We nominate her for the prize.
nomination||מועמדות|The film got a nomination.
nominee||מועמד|The nominee smiled.
nonetheless||בכל זאת|It rained; nonetheless, we went out.
nonprofit||ללא מטרות רווח|She works for a nonprofit group.
notably||בעיקר|Many students, notably the younger ones, enjoyed it.
notify||להודיע|Please notify me of any change.
notorious||ידוע לשמצה|It is a notorious bridge.
oblige||לחייב, להיענות|The rules oblige us to wear helmets.
obsess||להתעסק בעיקשות|Do not obsess over small mistakes.
obsession||אובססיה|His obsession with games worried us.
occurrence||מקרה, התרחשות|Snow here is a rare occurrence.
odds||סיכויים|The odds are in our favor.
offspring||צאצאים|Animals protect their offspring.
operational||פעיל, תפעולי|The machine is operational.
opt||לבחור|We opt for the quiet hotel.
optical||אופטי|He wears optical glasses.
optimism||אופטימיות|Optimism helps in hard times.
oral||בעל פה|We have an oral test.
organizational||ארגוני|She has organizational skills.
originate||להתחיל, לנבוע|The idea may originate in Italy.
outing||טיול קצר|We had a school outing.
outrage||זעם|The news caused outrage.
outsider||זר, מבחוץ|He felt like an outsider.
overly||יתר על המידה|Do not be overly worried.
oversee||לפקח|The manager will oversee the work.
overturn||להפוך, לבטל|The boat may overturn.
overwhelming||מכריע, מציף|The joy was overwhelming.
parental||הוריי|We need parental permission.
parliament||פרלמנט|The parliament meets on Mondays.
partially||חלקית|The road is partially closed.
passive||פסיבי|Do not be passive in class.
pastor||כומר|The pastor welcomed us.
patent||פטנט|He got a patent for his invention.
patrol||סיור|A police car will patrol the street.
patron||פטרון, לקוח קבוע|She is a patron of the library.
peculiar||מוזר|There was a peculiar smell.
personnel||צוות עובדים|All personnel must wear badges.
petition||עצומה|We signed a petition for a new park.
philosopher||פילוסוף|The philosopher asked big questions.
pipeline||צינור|The pipeline carries water.
pirate||שודד ים|The pirate had a parrot.
plea||בקשה נרגשת|She made a plea for help.
plead||להתחנן|The child will plead for a cookie.
pledge||התחייבות|He made a pledge to help.
plug||תקע, לחבר לחשמל|Plug the lamp into the wall.
plunge||לצלול, לצנוח|They plunge into the lake.
poll||סקר|The poll shows who people prefer.
postwar||שאחרי המלחמה|It is a postwar building.
practitioner||מתרגל, איש מקצוע|He is a medical practitioner.
preach||להטיף|Do not preach to your friends.
predecessor||קודם בתפקיד|She thanked her predecessor.
premier||ראש ממשלה, מוביל|It is the premier hotel in town.
premium||פרמיה, איכותי|It is a premium brand.
prescribe||לרשום|The doctor will prescribe medicine.
prescription||מרשם|I need a prescription.
presently||כעת, בקרוב|She is presently at work.
preside||לנהל ישיבה|The chairman will preside over the meeting.
presidency||נשיאות|His presidency lasted four years.
prestigious||יוקרתי|It is a prestigious school.
presumably||ככל הנראה|Presumably, he forgot.
presume||להניח|I presume you are tired.
probe||לחקור, בדיקה|Scientists probe the sea floor.
problematic||בעייתי|The plan is problematic.
proceeding||הליך|The proceeding took an hour.
proceeds||הכנסות|The proceeds go to charity.
processor||מעבד|The computer has a fast processor.
proclaim||להכריז|They proclaim the winner.
pronounced||בולט|She has a pronounced accent.
propaganda||תעמולה|Beware of propaganda.
proposition||הצעה|It is an interesting proposition.
prospective||עתידי, פוטנציאלי|Prospective students visited the school.
prosperity||שגשוג|The town enjoys prosperity.
protective||מגן|He wore a protective helmet.
province||מחוז|The province is large.
provincial||מחוזי, פרובינציאלי|It is a quiet provincial town.
provision||אספקה, הוראה|The room has a provision for storage.
provoke||לעורר, לגרות|Do not provoke the dog.
pulse||דופק|I felt his pulse.
quota||מכסה|The class has a quota of ten students.
radar||מכ"ם|The radar spotted the plane.
radical||קיצוני, יסודי|She made a radical change.
rally||עצרת, התכנסות|There was a rally in the square.
readily||בקלות, ברצון|She readily agreed.
realization||הבנה, מימוש|His realization came suddenly.
realm||תחום|It is in the realm of science.
rear||אחורי|He sat in the rear seat.
reassure||להרגיע|Her smile will reassure me.
rebel||מורד|The rebel did not follow rules.
recipient||מקבל|The recipient thanked the sender.
reconstruction||שחזור, בנייה מחדש|The reconstruction of the bridge took a year.
recruitment||גיוס עובדים|Recruitment starts in May.
refuge||מקלט|We found refuge from the rain.
refusal||סירוב|His refusal surprised us.
regain||להחזיר לעצמו|She will regain her strength.
regime||משטר, שגרה|He follows a strict regime.
regulator||רגולטור|The regulator checks prices.
regulatory||מסדיר|It is a regulatory rule.
rehabilitation||שיקום|Rehabilitation takes patience.
reign||שלטון|The reign of the king was long.
rejection||דחייה|Rejection is hard but normal.
remainder||השאר|Save the remainder for later.
remedy||תרופה, פתרון|Honey is a remedy for a cough.
removal||הסרה|The removal of the sign was easy.
render||להפוך, לתת|The news will render her speechless.
renew||לחדש|You must renew the card.
reportedly||לפי הדיווחים|The film is reportedly very good.
representation||ייצוג|The class has fair representation.
reproduce||להעתיק, להתרבות|Plants reproduce by seeds.
reproduction||העתק, רבייה|It is a reproduction of a painting.
republic||רפובליקה|It is a young republic.
residence||מגורים, מעון|The residence has a garden.
residential||מגורים|It is a residential area.
resignation||התפטרות|His resignation was sudden.
resistance||התנגדות|There was resistance to the idea.
respective||בהתאמה|They went to their respective rooms.
respectively||בהתאמה|The boys are ten and twelve, respectively.
restraint||ריסון|He showed restraint.
resume||לחזור ולהמשיך|Classes will resume on Monday.
retreat||נסיגה, מקום מפלט|We spent a weekend at a quiet retreat.
revelation||גילוי|The report was a revelation.
reverse||הפוך, להפוך|Reverse the order of the cards.
revolutionary||מהפכני|It is a revolutionary idea.
rookie||טירון|The rookie scored a goal.
roster||רשימת תורנות|Check the roster for your turn.
rotation||סיבוב, רוטציה|The rotation of the Earth makes day and night.
ruling||החלטה|The judge announced the ruling.
rumor||שמועה|It is only a rumor.
sacred||קדוש|The hill is sacred to them.
sacrifice||להקריב|Parents sacrifice time for children.
saint||קדוש|The saint helped the poor.
sake||למען|Do it for my sake.
sanction||סנקציה, אישור|The school will sanction the trip.
scattered||מפוזר|Toys were scattered on the floor.
secondly||שנית|Firstly, it is cheap, and secondly, it is good.
secular||חילוני|It is a secular school.
seemingly||לכאורה|It was a seemingly easy test.
seize||לתפוס|Seize the chance.
seldom||לעתים רחוקות|We seldom eat out.
selective||בררני|She is selective about food.
sensation||תחושה|I felt a tingling sensation.
sensitivity||רגישות|Teachers need sensitivity.
sentiment||רגש, סנטימנט|I share your sentiment.
separation||הפרדה|The separation of trash is easy.
serial||סדרתי|It is a serial story.
settlement||יישוב, הסדר|They reached a settlement.
setup||הגדרה, מערך|The setup of the room took an hour.
shatter||לנפץ|The glass may shatter.
sheer||מוחלט, תלול|It was sheer luck.
shipping||משלוח|Shipping is free.
situated||ממוקם|The school is situated near the beach.
sketch||סקיצה|She drew a quick sketch.
slot||חריץ, משבצת זמן|There is a free slot at three.
smash||לנפץ|Do not smash the plate.
soar||להמריא|Eagles soar above the hills.
solely||אך ורק|He is solely responsible.
sophomore||סטודנט שנה ב|My cousin is a sophomore.
sovereignty||ריבונות|Sovereignty belongs to the people.
spam||דואר זבל|I deleted the spam email.
span||טווח, משך|The bridge has a long span.
specialized||מתמחה|It is a specialized shop.
specification||מפרט|Read the specification before you buy.
spectacle||מחזה|The fireworks were a spectacle.
spotlight||זרקור|The singer stood in the spotlight.
spouse||בן או בת זוג|Bring your spouse to the party.
stabilize||לייצב|The doctor will stabilize the patient.
stake||הימור, חלק|He has a stake in the shop.
stark||בוטה, חד|There is a stark difference between the two.
steer||להנחות, לנווט|He can steer the boat.
strand||גדיל, קווצה|A strand of hair fell on her face.
strategic||אסטרטגי|It is a strategic decision.
striking||בולט, מרשים|It is a striking painting.
stun||להדהים|The news will stun us.
submission||הגשה|The submission date is Friday.
subscriber||מנוי|She is a subscriber to the magazine.
subscription||מנוי|I renewed my subscription.
substitution||החלפה|The coach made a substitution.
suburban||פרברי|They live in a suburban house.
succession||רצף, ירושה|There was a succession of sunny days.
successive||רצוף|It was the third successive win.
successor||יורש|He trained his successor.
summit||פסגה, פסגת מנהיגים|They reached the summit.
superb||מצוין|The food was superb.
superior||עליון, טוב יותר|The quality is superior.
supervise||לפקח|Adults supervise the children.
supervision||השגחה|Kids swim under supervision.
supervisor||מפקח|My supervisor was kind.
supportive||תומך|Her family is supportive.
supposedly||כביכול|It is supposedly a quiet place.
supreme||עליון|It is of supreme importance.
surge||גל, זינוק|There was a surge of interest.
surgical||ניתוחי|They used surgical tools.
surrender||להיכנע|Do not surrender too soon.
surveillance||מעקב, צפייה|The shop has surveillance cameras.
suspension||השעיה|The suspension of the game lasted an hour.
suspicion||חשד|I have a suspicion that he knows.
suspicious||חשוד|The bag looked suspicious.
symbolic||סמלי|It is a symbolic gift.
syndrome||תסמונת|It is a rare syndrome.
tactic||טקטיקה|A good tactic wins games.
tactical||טקטי|It was a tactical move.
tempt||לפתות|The cake will tempt me.
tenant||דייר|The tenant paid the rent.
tender||רך, עדין|The meat was tender.
tenure||כהונה|His tenure ends in May.
terminate||לסיים|The contract will terminate in June.
terrific||נהדר|It was a terrific party.
testify||להעיד|The witness will testify.
thankfully||למרבה המזל|Thankfully, nobody was hurt.
theatrical||תיאטרלי|It was a theatrical performance.
theology||תיאולוגיה|He studies theology.
thereafter||לאחר מכן|Soon thereafter, we left.
thereby||בכך|He saved time, thereby saving money.
thrilled||נלהב|I am thrilled to see you.
tighten||להדק|Tighten the screw.
timely||בזמן|It was a timely reminder.
tobacco||טבק|Tobacco is harmful.
toll||אגרה, מחיר|You pay a toll on this road.
trademark||סימן מסחרי|The logo is a trademark.
trailer||קדימון, נגרר|I watched the trailer of the film.
transit||מעבר, תחבורה|Public transit is cheap.
transmission||שידור, העברה|The transmission of the signal was clear.
transparency||שקיפות|Transparency builds trust.
tremendous||עצום|It was a tremendous effort.
tribal||שבטי|It is tribal music.
tribute||מחווה|The song is a tribute to her.
trio||שלישייה|The trio sang together.
troubled||מוטרד|She looked troubled.
trustee||נאמן|The trustee manages the money.
tuition||שכר לימוד|Tuition is paid every term.
turnout||נוכחות, השתתפות|The turnout was high.
turnover||מחזור, תחלופה|Staff turnover is low.
undergraduate||סטודנט לתואר ראשון|She is an undergraduate.
undoubtedly||ללא ספק|He is undoubtedly the best.
unify||לאחד|Music can unify a class.
unprecedented||חסר תקדים|It was an unprecedented event.
unveil||לחשוף|They unveil a new car.
upcoming||קרוב, עתידי|Study for the upcoming test.
upgrade||שדרוג|I need to upgrade my phone.
uphold||לקיים, לשמור|We uphold the rules.
utilize||לנצל|Utilize your time well.
utterly||לחלוטין|I was utterly surprised.
vague||מעורפל|His answer was vague.
vanish||להיעלם|The rabbit will vanish.
varied||מגוון|The menu is varied.
verbal||מילולי|We had a verbal agreement.
versus||מול|It is Haifa versus Eilat.
vessel||כלי, ספינה|The vessel sailed at dawn.
veteran||ותיק|He is a veteran teacher.
vibrant||תוסס|It is a vibrant city.
vicious||אכזרי|The dog was vicious.
violate||להפר|Do not violate the rules.
violation||הפרה|It is a traffic violation.
virtue||סגולה, מעלה|Patience is a virtue.
vow||נדר|He made a vow to try again.
vulnerability||פגיעוּת|Vulnerability can be a strength.
warehouse||מחסן|The goods are in the warehouse.
warrant||להצדיק, צו|The problem may warrant attention.
warrior||לוחם|The warrior was brave.
weave||לארוג|They weave baskets.
whatsoever||כלל|There is no doubt whatsoever.
whereby||שבאמצעותו|It is a system whereby students vote.
wholly||לחלוטין|I wholly agree.
widow||אלמנה|The widow lived alone.
width||רוחב|Measure the width of the table.
willingness||נכונות|Her willingness to help was great.
withdrawal||נסיגה, משיכה|The withdrawal of cash is easy.
workout||אימון|I did a workout this morning.
worship||פולחן, לעבוד|People worship in different ways.
worthy||ראוי|She is worthy of praise.
`;
;
/* ---- js/data/vocab-gap-rest.js ---- */
/* vocab-gap-rest.js: שלב 22.2-22.5, השאריות הבטוחות. מילים מ-Oxford (A1 עד C1) שעדיין חסרו באתר ואינן רגישות. נכתב ביד: פירוש ומשפט קצר שמכיל את המילה.
   פורמט שורה: מילה|חלק דיבר (ריק)|פירוש|משפט. מילים רגישות, שמות פרטיים, קיצורים (cd, dvd) ומילים של פוליטיקה כבדה לא נכללו.
   נטען אחרי vocab-gap-f3c.js ולפני vocab-gap-loader.js. */
window.GAP_RAW.f1 = (window.GAP_RAW.f1 || '') + `
blond||בלונדיני|My little sister has blond hair.
geography||גיאוגרפיה|We learn geography on Tuesday.
policeman||שוטר|The policeman helped us cross the road.
yeah||כן (בדיבור)|Yeah, I can come tomorrow.
advertising||פרסום|Advertising is on every street.
architecture||אדריכלות|She loves the architecture of old buildings.
arrangement||סידור, הסדר|We made an arrangement to meet at noon.
classical||קלאסי|He plays classical music on the piano.
column||עמוד, טור|A tall column stands in the square.
analyze||לנתח|Scientists analyze the water every day.
`;
window.GAP_RAW.f3 = (window.GAP_RAW.f3 || '') + `
aide||עוזר, עוזרת|The nurse and her aide helped the patient.
aluminum||אלומיניום|The can is made of aluminum.
anchor||עוגן|The ship dropped its anchor near the beach.
apparel||לבוש, ביגוד|The shop sells sports apparel.
bishop||בישוף|The bishop spoke to the crowd.
diplomat||דיפלומט|The diplomat met leaders from many countries.
lobby||לובי, מבואה|We waited in the hotel lobby.
mining||כרייה|Mining is hard and dangerous work.
naval||של הצי|The naval base is near the port.
ritual||טקס, מנהג קבוע|Tea at five is a daily ritual in her home.
superintendent||מפקח, מנהל|The superintendent visited the school.
sword||חרב|The knight held a heavy sword.
slash||לחתוך בתנועה חדה|He had to slash the thick weeds to pass.
bleed||לדמם|A small cut can bleed a lot.
burial||קבורה|The burial took place in the old cemetery.
conquer||לכבוש|The army tried to conquer the city.
denounce||לגנות|Leaders denounce violence in the strongest words.
displace||לעקור, לסלק ממקום|The flood will displace many families.
trauma||טראומה|The accident left her with deep trauma.
tumor||גידול|The doctor found a small tumor.
authorize||להסמיך, לאשר|Only the manager can authorize this payment.
assertion||טענה|His assertion was not supported by facts.
activation||הפעלה|The activation of the alarm took a second.
insertion||הכנסה|The insertion of the card is easy.
`;
window.GAP_RAW.f4 = (window.GAP_RAW.f4 || '') + `
accusation||האשמה|The accusation was false.
accused||נאשם, מואשם|The accused man spoke to the judge.
allege||לטעון (בלי הוכחה)|They allege that the company lied.
allegedly||לפי הטענה|He was allegedly seen near the bank.
congressional||של הקונגרס|A congressional committee studied the plan.
judicial||שיפוטי, של בתי המשפט|The judicial system must be fair.
jurisdiction||סמכות שיפוט|The case is outside our jurisdiction.
lawmaker||מחוקק|The lawmaker proposed a new bill.
lawsuit||תביעה משפטית|She filed a lawsuit against the company.
legislative||חקיקתי|The legislative process takes a long time.
legislature||בית מחוקקים|The legislature voted on the new law.
ministry||משרד ממשלתי|The ministry published a new report.
psychiatric||פסיכיאטרי|She works in a psychiatric hospital.
unconstitutional||לא חוקתי|The court said the law was unconstitutional.
verdict||פסק דין, הכרעה|The jury gave its verdict on Friday.
`;
;
/* ---- js/data/vocab-from-texts.js ---- */
/* vocab-from-texts.js: שלב 4.7. מילים שמופיעות רק בטקסטים (ולא ברשימת אף תחנה), לפי שכיחות בטקסטים של תחנות f1-f5. נבנה אוטומטית (build_text_only_vocab.py).
   הפירוש לקוח מהמילון של האתר, והמשפט הוא משפט מהטקסט שבו המילה מופיעה. פורמט שורה: מילה|חלק דיבר (ריק)|פירוש|משפט. נטען אחרי vocab-gap-f5b.js. */
window.GAP_RAW.f1 = (window.GAP_RAW.f1 || '') + `
study||ללמוד, מחקר|A recent study measured how families use water at home.
homework||שיעורי בית|Every evening, millions of children sit at the kitchen table doing homework.
recent||אחרון, לאחרונה|According to a recent survey, eighty percent of residents now support the ban.
therefore||לכן|Therefore, cities should protect green spaces.
result||תוצאה|As a result, the tree stops making chlorophyll, and the green color slowly disappears.
offer||הצעה. גם: להציע|The researchers suggest that schools offer more after-school activities outside.
argue||להתווכח, לטעון|Some educators now argue that homework should be banned completely.
information||מידע|I would like to ask for some more information.
effect||השפעה, תוצאה|This phenomenon is known as the testing effect.
cause||סיבה, לגרום|Excessive homework can also cause stress.
evidence||עדות, ראיות|Their experience is important evidence, too.
almost||כמעט|We also waited almost half an hour for a table.
research||מחקר|However, research shows that adults have important advantages of their own.
behavior||התנהגות|However, bright street lights can confuse these animals and disturb their natural behavior.
protect||להגן|Therefore, cities should protect green spaces.
single||יחיד, רווק|Nevertheless, experts emphasize that no single solution is sufficient; a combination of measures is required.
waste||פסולת, לבזבז|Surprisingly, a dripping toilet can waste hundreds of liters a day without anyone noticing.
experience||ניסיון, חוויה|Their experience is important evidence, too.
quality||איכות|The prices are a little high, but in my opinion the quality is worth it.
learn||ללמוד|Maya: I enjoy working with children, and I hope to learn from experienced teachers.
already||כבר|She ran back to the bus stop, but the bus had already left.
regular||רגיל, קבוע|A regular routine also helps.
stress||לחץ, מתח|They claim that it causes stress and takes time away from family, play, and rest.
effort||מאמץ|Researchers believe that the effort of retrieving information strengthens the memory itself.
human||אדם, אנושי|Gradually, some animals have learned to use human resources, such as food waste.
recognize||לזהות|When a germ enters the body, the immune system learns to recognize it and fight it.
scientific||מדעי|Scientific research has traditionally been the work of trained professionals in universities and laboratories.
report||דוח, לדווח|Finally, integrity matters: researchers must report the facts honestly.
certain||בטוח, מסוים|If losses accumulate past a certain threshold, recovery becomes very hard.
popular||פופולרי, אהוד|Shakshuka is a simple dish that is popular in Israel and North Africa.
serve||להגיש, לשרת|Serve it hot with fresh bread.
survey||סקר|According to a recent survey, eighty percent of residents now support the ban.
understand||להבין|Tal: I understand. Should we go tomorrow instead?
society||חברה|Their work is essential, yet it is often invisible to the rest of society.
benefit||תועלת, להועיל|Critics reply that the benefit is smaller than people think.
effective||יעיל|Planting trees, installing green roofs, and using light-colored materials that reflect sunlight have all proved effective.
population||אוכלוסייה|Approximately half of the world's population speaks more than one language on a daily basis.
practical||מעשי|The practical lesson is simple: for important work, focus on one task at a time.
history||היסטוריה|Yet the history of science suggests that curiosity is often the source of every breakthrough.
education||חינוך, השכלה|Maya: I study education, and I work part time at a school.
possible||אפשרי|Could you please send a plumber to repair it as soon as possible?
meanwhile||בינתיים|Meanwhile, I looked for a souvenir for my sister.
provide||לספק|Parks and gardens provide a safe habitat.
exchange||להחליף, חילופין|In exchange, I can help you practice Spanish conversation.
theory||תיאוריה|One early theory proposed that memories simply decay over time if they are not used.
source||מקור|Yet the history of science suggests that curiosity is often the source of every breakthrough.
environment||סביבה|Beyond the environment, there are benefits for people.
prefer||להעדיף|Maya: Yes, but I would prefer to finish by six.
weekend||סוף שבוע|Come and visit next weekend! Maya
sister||אחות|Meanwhile, I looked for a souvenir for my sister.
habit||הרגל|A habit usually follows a simple loop: a cue, a routine and a reward.
contact||קשר, ליצור קשר|Interviewer: Thank you. We will contact you next week.
online||באינטרנט|Please book your place online at least one hour before the class.
arrive||להגיע|The truck will arrive at eight in the morning, so we need to be ready early.
advice||עצה|My advice: come early on a weekday, when it is quiet.
contain||להכיל|During spring and summer, leaves are green because they contain a substance called chlorophyll.
similar||דומה|Other towns in the area are now considering similar laws.
least||הכי פחות|Please book your place online at least one hour before the class.
develop||לפתח, להתפתח|It is true that young children often develop a better accent.
researcher||חוקר|A university researcher heard about her and asked to see the data.
notice||לשים לב, הודעה|The man smiled. Did you notice the flowers on your side of the path?
independent||עצמאי|Short, meaningful tasks help students practice what they learned and become independent learners.
balance||איזון|With the right balance, homework can support learning without harming children's wellbeing.
essential||חיוני|Their work is essential, yet it is often invisible to the rest of society.
natural||טבעי|However, bright street lights can confuse these animals and disturb their natural behavior.
increase||לעלות, עלייה|Higher temperatures increase energy consumption and may endanger the health of elderly people during heat waves.
opposite||הפוך, מול|The opposite happened.
situation||מצב|Most inhabitants considered the situation inevitable and did nothing.
response||תגובה, תשובה|The initial response was disappointing, and the group faced one obstacle after another.
record||להקליט, שיא|Volunteers count birds, photograph insects, record rainfall, and even classify galaxies in images taken by telescopes.
electricity||חשמל|I am worried that it may damage the electricity.
story||סיפור. גם: קומה בבניין|That is only part of the story.
structure||מבנה|After baking, the starch slowly changes its structure and becomes firm again.
perfect||מושלם|Tomorrow is perfect! I will check the time online.
across||לרוחב, מעבר ל-|There was no fence. Instead, there was a bridge across the creek.
expect||לצפות, לצפות ש-|Hospitals, schools, and shops must stay open, and customers expect service every day.
sense||תחושה, היגיון|In this sense, libraries have become community centers as much as houses of books.
state||מדינה, מצב|Others argue that the state should not enforce a personal choice.
activity||פעילות|Choose one activity group: swimming, drama or art.
allow||לאפשר|Teachers who tolerate a little uncertainty allow their students to flourish.
continue||להמשיך|Bleached corals are not dead, but if high temperatures continue, they may starve.
agree||להסכים|Ultimately, however, most experts agree that reducing global warming is essential for the reefs' long-term survival.
whether||אם, האם|The question is not whether to give homework at all.
compare||להשוות|Doctors sometimes compare it to the tiredness after a long flight.
extra||נוסף, בנוסף|Coffee and tea are refillable, so ask for more at no extra cost.
personal||אישי|Others argue that the state should not enforce a personal choice.
empty||ריק|Otherwise, the law may deteriorate and become an empty rule.
examine||לבדוק, לבחון|Other scientists examine the study under close scrutiny.
expert||מומחה|To dismiss every expert as biased would be futile and even dangerous.
owner||בעלים|The owner asked for a deposit and a two-year lease.
staff||צוות|Many passengers began to complain to the staff.
pattern||דפוס, תבנית|A recent study found a clear pattern: animals that are flexible survive best.
teenage||של בני נוער|Many parents are surprised that their teenage children sleep so late.
quantity||כמות|Quality matters more than quantity.
improvement||שיפור|Not everyone agrees that working from home is an improvement.
difficulty||קושי|Residents who have difficulty climbing stairs should contact the building manager in advance.
contrast||ניגוד|In contrast, those who walked or stretched gained the most.
conversation||שיחה|In exchange, I can help you practice Spanish conversation.
matter||עניין. גם: חשוב|It would be superficial, however, to deduce that resilience is merely a matter of willpower.
final||אחרון, סופי|A final decision will be made after a three-month trial.
period||תקופה, נקודה|During this period, the elevators will be out of service, so please use the stairs.
yourself||בעצמך|Interviewer: Thank you for coming. Please tell me a little about yourself.
recommend||להמליץ|Would you recommend our shop to a friend? Yes.
elevator||מעלית|The new building has an elevator, which is great, because our sofa is very heavy.
noisy||רעשן|However, the café was crowded and noisy, so it was hard to hear each other.
orange||תפוז, כתום|In autumn, the leaves of many trees turn yellow, orange, and red.
substance||חומר|During spring and summer, leaves are green because they contain a substance called chlorophyll.
muscle||שריר|The heart is a strong muscle about the size of your fist.
seventy||שבעים|An adult's heart beats about seventy times a minute.
exercise||תרגיל, פעילות גופנית|When we exercise, it beats faster, because the muscles need more oxygen.
factor||גורם|Perhaps the most important factor is motivation.
biology||ביולוגיה|Lior went on to study biology, and today she is an ornithologist who studies bird migration.
claim||לטעון, טענה|They claim that it causes stress and takes time away from family, play, and rest.
confuse||לבלבל|However, bright street lights can confuse these animals and disturb their natural behavior.
method||שיטה|For many years, students have relied on rereading as their main method of studying.
addition||תוספת|In addition, heat produced by cars, factories, and air conditioners contributes to higher temperatures.
reflect||להשתקף, לחשוב|Planting trees, installing green roofs, and using light-colored materials that reflect sunlight have all proved effective.
basis||בסיס|Approximately half of the world's population speaks more than one language on a daily basis.
respond||להגיב|Advocates respond that the benefits to students' health outweigh these practical difficulties.
represent||לייצג|Over centuries, the symbols became more abstract, and some came to represent sounds rather than objects.
development||התפתחות, פיתוח|This development was crucial, for it allowed writers to express names, ideas, and eventually complete sentences.
express||לבטא|This development was crucial, for it allowed writers to express names, ideas, and eventually complete sentences.
modern||מודרני|Only in the modern era did literacy become widespread, transforming education, politics, and daily life.
politics||פוליטיקה|Only in the modern era did literacy become widespread, transforming education, politics, and daily life.
company||חברה (עסק). גם: חברה לשיחה|A woman on a seat said: Call the bus company. Drivers often find things.
except||חוץ מ-|Opening hours: 6 a.m. to 9 p.m., every day except Saturday.
`;
window.GAP_RAW.f2 = (window.GAP_RAW.f2 || '') + `
approach||גישה, להתקרב|That approach could empower citizens without hurting their dignity.
advance||קידמה, להתקדם|We apologize in advance for the noise and the dust.
oxygen||חמצן|Blood carries oxygen and food to every part of the body.
nevertheless||למרות זאת|Nevertheless, experts emphasize that no single solution is sufficient; a combination of measures is required.
patience||סבלנות|Thank you for your patience!
beyond||מעבר ל-|Some researchers have argued that bilingualism offers cognitive advantages beyond language itself.
phenomenon||תופעה|This phenomenon is known as the testing effect.
immune||חסין|Our bodies have a defense system called the immune system.
citizen||אזרח|In several countries, voting is mandatory for every eligible citizen.
otherwise||אחרת|Otherwise, the law may deteriorate and become an empty rule.
reward||פרס, גמול|A compromise is to offer a small reward to those who vote.
motivation||מוטיבציה|Perhaps the most important factor is motivation.
emphasize||להדגיש|Nevertheless, experts emphasize that no single solution is sufficient; a combination of measures is required.
concentration||ריכוז, מיקוד|Researchers at a leading university have found that brief breaks during study can boost concentration.
relief||הקלה|Maya felt huge relief and bought the woman a coffee to say thank you.
grand||גדול, מפואר|GRAND OPENING! The Sea Breeze Swimming Pool opens on June 1st.
silence||שקט, דממה|Silence is requested in the reading room.
flexible||גמיש|A recent study found a clear pattern: animals that are flexible survive best.
illusion||אשליה|Research suggests that this is largely an illusion.
efficient||יעיל, חסכוני|Interestingly, frequent multitaskers often rate themselves as highly efficient, even when their performance is worse.
confusion||בלבול|Many pupils become reluctant to speak, because admitting confusion makes them feel vulnerable.
confidence||ביטחון עצמי, אמון|As a result, many courts now recognize that confidence is not a guarantee of accuracy.
estimate||הערכה, להעריך|Linguists estimate that a large proportion of these smaller languages may disappear within this century.
proportion||יחס, פרופורציה|Yet a small proportion of the budget is usually spent on prevention.
feedback||משוב|Customer Feedback Survey
hidden||מוסתר|Now we can see other colors, which were hidden in the leaf all summer.
whereas||בעוד ש-|Girls were more likely to read, whereas boys were more likely to play video games.
accent||מבטא|It is true that young children often develop a better accent.
disturb||להפריע|However, bright street lights can confuse these animals and disturb their natural behavior.
combination||שילוב|Nevertheless, experts emphasize that no single solution is sufficient; a combination of measures is required.
wisdom||חוכמה|Conventional wisdom holds that more options lead to greater satisfaction.
altogether||בסך הכול, לגמרי|When faced with too many options, people may feel overwhelmed and postpone the decision altogether.
internal||פנימי|During adolescence, the body's internal clock, known as the circadian rhythm, undergoes a significant shift.
rhythm||קצב, ריתמוס|During adolescence, the body's internal clock, known as the circadian rhythm, undergoes a significant shift.
significant||משמעותי|During adolescence, the body's internal clock, known as the circadian rhythm, undergoes a significant shift.
conflict||סכסוך, קונפליקט|Critics, however, point out that later schedules can conflict with parents' working hours and after-school activities.
abstract||מופשט|Over centuries, the symbols became more abstract, and some came to represent sounds rather than objects.
crucial||קריטי, חיוני|This development was crucial, for it allowed writers to express names, ideas, and eventually complete sentences.
panic||בהלה|She felt a wave of panic. All her photos and contacts were on it.
membership||חברות (במועדון)|Buy a yearly membership before May 20th and get a twenty percent discount.
`;
window.GAP_RAW.f3 = (window.GAP_RAW.f3 || '') + `
autumn||סתיו|In autumn, the leaves of many trees turn yellow, orange, and red.
moderate||מתון, בינוני|Many experts suggest a moderate approach.
`;
window.GAP_RAW.f4 = (window.GAP_RAW.f4 || '') + `
remains||נשאר, שרידים|As a result, the question remains contested.
flexibility||גמישות|Second, flexibility allows people to work when they are most productive.
postpone||לדחות|When faced with too many options, people may feel overwhelmed and postpone the decision altogether.
`;
window.GAP_RAW.f5 = (window.GAP_RAW.f5 || '') + `
boredom||שעמום|Boredom is usually seen as an unpleasant state to be avoided at all costs.
resilience||חוסן|That is why resilience, the ability to recover quickly, matters.
interviewer||מראיין|Interviewer: Thank you for coming. Please tell me a little about yourself.
chlorophyll||כלורופיל|During spring and summer, leaves are green because they contain a substance called chlorophyll.
algae||אצות|Corals are tiny animals that live in partnership with microscopic algae.
placebo||פלצבו|A placebo is a treatment with no active ingredient, such as a sugar pill.
stale||מעופש, לא טרי|Many people think that bread goes stale because it loses water.
starch||עמילן|Bread contains starch.
carpenter||נגר|One morning, a carpenter knocked on the older brother's door looking for work.
rooftop||גג|Urban farming takes many forms, from community gardens to large rooftop greenhouses.
fatigue||עייפות|The authors recommend planning breaks in advance, rather than waiting until fatigue sets in.
willpower||כוח רצון|Willpower alone is rarely enough.
technician||טכנאי|A technician came to install a new part for free.
vegetarian||צמחוני|Vegetarian and vegan dishes are marked with a small leaf.
simmer||לבעבע על אש קטנה|Next, add the pepper and the tomatoes, and let everything simmer for ten minutes.
reusable||ניתן לשימוש חוזר|However, the town gave every family two free reusable bags.
grammar||דקדוק|Adults already know how language works, so they can understand grammar rules more quickly.
ornithologist||חוקר ציפורים|Lior went on to study biology, and today she is an ornithologist who studies bird migration.
ineffective||לא יעיל|However, a large body of research suggests that this approach is relatively ineffective.
endanger||לסכן|Higher temperatures increase energy consumption and may endanger the health of elderly people during heat waves.
bilingualism||דו-לשוניות|Some researchers have argued that bilingualism offers cognitive advantages beyond language itself.
replicate||לשכפל|However, more recent studies with larger samples have failed to replicate these findings consistently.
adolescence||גיל ההתבגרות|During adolescence, the body's internal clock, known as the circadian rhythm, undergoes a significant shift.
circadian||של השעון הביולוגי|During adolescence, the body's internal clock, known as the circadian rhythm, undergoes a significant shift.
earliest||המוקדם ביותר|The earliest known writing system emerged in Mesopotamia more than five thousand years ago.
plumber||שרברב|Could you please send a plumber to repair it as soon as possible?
breeze||רוח קלה, בריזה|GRAND OPENING! The Sea Breeze Swimming Pool opens on June 1st.
lifeguard||מציל|A lifeguard is on duty at all times.
`;
;
/* ---- js/data/vocab-from-texts-b.js ---- */
/* vocab-from-texts-b.js: שלב 22.1. כל שאר המילים (Oxford A1 עד C1) שמופיעות רק בטקסטים ולא ברשימת אף תחנה. נבנה אוטומטית (build_text_only_vocab2.py).
   הפירוש מהמילון של האתר, והמשפט הוא משפט מהטקסט שבו המילה מופיעה. פורמט שורה: מילה|חלק דיבר (ריק)|פירוש|משפט. נטען אחרי vocab-from-texts.js. */
window.GAP_RAW.f1 = (window.GAP_RAW.f1 || '') + `
more||יותר, עוד|More leaves come, and the plant gets big and strong.
however||אולם, עם זאת|However, phones can also be a big distraction at school and at night.
next||הבא|Next time, Jake will tie the rope tight.
make||לעשות, ליצור|Make two or three, and share with a pal.
before||לפני|Shower before you swim.
body||גוף|Then the body sweats to cool down.
read||לקרוא. גם: קרא (עבר, נהגה רֶד)|We can eat and read a book.
three||שלוש|Make two or three, and share with a pal.
class||כיתה|In class, we painted a huge map of our land.
later||מאוחר יותר|A few weeks later, hunters set a thick net, and the hippo was trapped.
down||למטה|The roots go down and grip the sand.
take||לקחת|I will keep it safe and take care of it.
free||חופשי / חינם|Each treat is free for kids.
large||גדול|Carl finds her by a large oak. She shakes with fear.
less||פחות|The tail gets less and less.
become||להפוך, להיות|In the future, experts believe cities will become greener and healthier places for everyone.
near||ליד, קרוב|This note is on the park near my house.
past||עבר, ליד|Stan skids past her and spins on his back.
until||עד|The mouse chewed at the ropes, one by one, until the hippo was free.
soft||רך|Fran flips and lands on a soft bush.
dear||יקר, יקרה|Dear Joan,
hard||קשה|You gave me books that were not too hard and not too easy.
place||מקום. גם: לשים|1. Place the rice cake on a plate.
fresh||טרי|Take a bite. It is fine and fresh!
itself||בעצמו, בעצמה (דבר)|She designed a little lamp that turned on by itself when someone walked by.
spend||להוציא כסף / לבלות|Most adults spend about one third of their lives sleeping.
still||עדיין. גם: בלי לזוז, בשקט|Hold still, she said, and she took the thorn out with her beak.
heat||חום|The moving muscles make heat and heat us up.
quiet||שקט|The third knight was quiet for a long time.
rather||דווקא, למדי|Each workplace should find the model that suits its needs, rather than following one rule for everyone.
suggest||להציע|Experts suggest turning off screens sixty minutes before bed.
summer||קיץ|Join us for Summer Art Camp at the Riverside Community Center!
within||בתוך|Please reply within ten days.
part||חלק|We can't finish everything by Friday, but we'll do the first part.
trip||טיול. גם: למעוד|Fran grins. Stan grins. What a fun trip!
spot||כתם, מקום|He is black with a tan spot on his chest.
hear||לשמוע|Hear a seal clap, and a crow croak!
since||מאז, מכיוון ש-|Since it has no bones, it can squeeze into a hole as small as a coin.
believe||להאמין|Scientists believe the octopus is very intelligent.
start||להתחיל, להתניע|When we are freezing, our muscles start moving very quickly by themselves.
local||מקומי|Local School Wins Recycling Prize
fine||בסדר. גם: קנס|Then Ted put on a strip, and I am fine.
send||לשלוח|Please send a pack of gum and a bag of nuts!
tiny||קטנטן|In a storm, clouds fill with tiny bits of ice.
memory||זיכרון|This is why a good night's sleep can improve your memory.
camp||מחנה|Camp is fun!
reduce||להפחית|Green roofs lower the temperature in summer and reduce pollution.
customer||לקוח|To the Customer Service Department,
service||שירות|To the Customer Service Department,
around||מסביב|He shivered and wrapped the coat around his body.
data||נתונים|A university researcher heard about her and asked to see the data.
example||דוגמה|Therefore, schools should set clear limits, for example, no more than thirty minutes a day for young students.
mirror||מראה|When light hits a mirror, it bounces back. We say that the mirror reflects the light.
drop||להפיל, טיפה|It needs a drop of rain and a bit of sun.
community||קהילה|Join us for Summer Art Camp at the Riverside Community Center!
space||חלל, מקום|Ice takes up a lot of space, so it is light.
clear||ברור, שקוף|Parents can set clear rules together with their children.
build||לבנות|Many cities now build green roofs, which are covered with plants.
process||תהליך|Over time, the process became faster, cheaper, and safer.
damage||נזק|I have attached a photo of the damage and a copy of my receipt.
along||לאורך|They noticed a traveler walking along the road in a thick coat.
glass||זכוכית / כוס|No food or glass at the pool.
form||טופס|Library Card Form
sixty||שישים|Last year, we found sixty sorts of birds!
cover||לכסות, כיסוי|Drop the seed in the hole and cover it gently.
repair||לתקן|First, sleep gives the body time to rest and repair itself.
price||מחיר|The price is 300 shekels.
focus||מיקוד, להתרכז|Many teachers also say that phones make it hard to focus in class.
century||מאה שנים|But the first photographs, made in the early nineteenth century, needed hours of exposure to light.
warm||חם|The food was delicious, especially the fresh salad and the warm bread.
size||גודל|The heart is a strong muscle about the size of your fist.
energy||אנרגיה|Some cities have started using softer lights, which protect wildlife and save energy at the same time.
themselves||בעצמם|When we are freezing, our muscles start moving very quickly by themselves.
afternoon||אחר הצהריים|One afternoon, the Wind and the Sun had an argument about who was stronger.
pressure||לחץ|When the pressure becomes too great, the volcano erupts.
reach||להגיע|The roots go down in the mud to reach the food.
side||צד|The man smiled. Did you notice the flowers on your side of the path?
tell||לספר|Please tell us about any allergies before you order.
wide||רחב|The lake is wide, and there are five white ducks.
smell||ריח, להריח|A snake can smell well, and it can see at night.
fear||פחד|Carl finds her by a large oak. She shakes with fear.
mayor||ראש עיר|Dear Mayor Short,
trash||זבל|Two swings have torn seats, and there is dirt and trash on the turf.
land||אדמה, לנחות|At last, it is a frog with lungs, and it can jump on land.
press||ללחוץ, עיתונות|Press the soil down softly.
inside||בתוך|In some studies, octopuses learned to open jars to get food inside.
charge||לטעון, לחייב|The bits bump and rub, and this makes a charge.
improve||לשפר|This is why a good night's sleep can improve your memory.
ever||אי פעם|The hippo chuckled. 'How can a little mouse ever help a hippo?'
forget||לשכוח|'You kept your promise,' said the hippo. 'I will never forget it.'
opinion||דעה|In my opinion, children should wait until they are about twelve.
solution||פתרון|A good solution might be a simple phone that can only make calls.
pollution||זיהום|Green roofs lower the temperature in summer and reduce pollution.
knowledge||ידע|Some schools use these roofs as outdoor classrooms, where children gain knowledge about plants and animals.
asleep||ישן|and the house is fast asleep,
patient||סבלני. גם: מטופל|I am also a patient listener, and I enjoy working with people of all ages.
powerful||חזק|Kindness, the Sun said quietly, can be more powerful than force.
weak||חלש|He was weak, and he had no lunch.
lion||אריה|A lion sat by a large oak and let out a roar of pain.
argument||ויכוח, טיעון|One afternoon, the Wind and the Sun had an argument about who was stronger.
traveler||נוסע, מטייל|They noticed a traveler walking along the road in a thick coat.
admit||להודות|The Wind had to admit that the Sun had won.
always||תמיד|I have always loved books, and I will be happy to help others enjoy them too.
visit||ביקור, לבקר|I visit the library every week, and I know it well.
real||אמיתי|"Thanks. You're a real friend."
tend||לנטות|We tend to think of memory as a recording that can be replayed exactly.
loss||הפסד, אובדן|Others reduce the loss from old pipes.
person||אדם|A new habit sticks more easily when it is linked to something a person already does every day.
bill||מקור של ציפור. גם: חשבון|The chick pecks the shell with its bill.
black||שחור|He is black with a tan spot on his chest.
dust||אבק|Bees sip from the bloom and get dust on their legs.
flat||שטוח. גם: דירה|Then I fell flat in the mud!
hunt||ציד|The fox is on a hunt.
clean||נקי|A clean park is good for the town.
yours||שלך|Yours, Nora Burns
copy||להעתיק, העתק|Some octopuses can even copy the texture of a rock.
apart||בנפרד, רחוק זה מזה|As a child, she loved to take apart old radios and put them back together.
able||מסוגל, יכול|He pulled and pulled, but he was not able to escape.
professional||מקצועי|Our teachers are professional artists who love to work with kids.
responsible||אחראי|I am responsible, organized, and comfortable using computers.
anyone||מישהו, כל אחד|He felt ashamed, so he never told anyone.
letter||מכתב. גם: אות|One night, the king sent him a letter with an important question.
teach||ללמד|We will teach you how to spot and count the birds.
photograph||תצלום|Today, taking a photograph takes less than a second.
metal||מתכת|Early photographers used metal plates covered with special chemicals.
ordinary||רגיל|By the twentieth century, ordinary families could afford a simple camera.
invention||המצאה|This invention changed the way we remember the past.
twice||פעמיים|I called your service line twice, but nobody answered.
forward||קדימה|I look forward to your reply.
listen||להקשיב|I listen to the wind's soft whistle
reader||קורא, קוראת|'Little reader, do not fight, every word will come to light.'
lend||להשאיל|Could you lend us your big boxes from last year?
front||קדמי, חזית|Then it gets back legs, and then front legs.
receive||לקבל|Interestingly, the benefit appears even when learners make mistakes, as long as they receive the correct answer afterwards.
create||ליצור|Thus, short quizzes are not only a way to measure learning, but also a way to create it.
power||כוח, חשמל|The Wind blew with all its power, but the traveler only held his coat tighter.
earth||כדור הארץ, אדמה|The moon goes round the earth.
warn||להזהיר|Scientists watch volcanoes closely to warn people in time.
excellent||מצוין|Volcanic ash makes the soil very fertile, so farmers grow excellent crops nearby.
volunteer||מתנדב, להתנדב|I wish to apply to volunteer at the city library.
available||זמין|I am available on Tuesday and Thursday afternoons.
public||ציבור, ציבורי|Beyond its contribution to knowledge, citizen science may also increase public interest in science itself.
rate||קצב, שיעור|Please rate your visit from 1 (poor) to 5 (excellent).
event||אירוע|In reality, each time we recall an event, we reconstruct it, and details can change in the process.
spoken||מדובר|There are roughly seven thousand languages spoken in the world today, but they are far from equally distributed.
type||סוג, להקליד|However, the scientists warn that the type of break matters.
vote||הצבעה, להצביע|A compromise is to offer a small reward to those who vote.
treat||פינוק|Each treat is free for kids.
deal||עסקה|Be there at noon. It is a good deal!
lose||להפסיד, לאבד|Of course, curiosity must adhere to some structure; otherwise lessons would lose their clarity.
else||אחר, נוסף|If you cannot come, cancel early, so that someone else can join.
beef||בשר בקר|He will munch a bit of beef.
slice||פרוסה|3. Slice the plum in five thin slices.
diary||יומן אישי|Dear Diary,
lady||גברת|The lady next door was helpful and unlocked the door with her spare key.
till||עד|Then, wet the soil till it is damp, not soaking.
intelligent||נבון, אינטליגנטי|Scientists believe the octopus is very intelligent.
desert||מדבר|Maya grew up in a little town near the desert.
solve||לפתור|Maya made up her mind to solve this problem.
device||מכשיר|Now, she is working on a new device for people who cannot see well.
difference||הבדל|Small changes like this can make a big difference.
escape||לברוח, בריחה|He pulled and pulled, but he was not able to escape.
promise||הבטחה, להבטיח|'You kept your promise,' said the hippo. 'I will never forget it.'
include||לכלול|Activities include painting, pottery, clay models, and comic drawing.
emergency||חירום|It is true that a phone can help a child call home in an emergency.
among||בין, בקרב|Foxes, birds, and even owls have learned to live among buildings.
outdoor||בחוץ, חיצוני|Some schools use these roofs as outdoor classrooms, where children gain knowledge about plants and animals.
servant||משרת|His young servant, Lily, noticed and whispered, 'I can teach you, if you want.'
carry||לשאת|Later, film made cameras small enough to carry in a bag.
department||מחלקה|To the Customer Service Department,
either||גם לא, או זה או זה|I would like either a new shelf or a full refund.
area||אזור|Other towns in the area are now considering similar laws.
dictionary||מילון|They are also able to use strategies, such as making word lists or reading with a dictionary.
view||השקפה, מבט|In my view, banning homework would be a mistake.
correct||נכון, לתקן|Interestingly, the benefit appears even when learners make mistakes, as long as they receive the correct answer afterwards.
measure||למדוד|Thus, short quizzes are not only a way to measure learning, but also a way to create it.
specific||מסוים, ספציפי|At first, small clay tokens represented specific objects; later, these were replaced by marks pressed on clay tablets.
mile||מייל (1.6 ק״מ)|Each five seconds is about a mile.
easy||קל|You gave me books that were not too hard and not too easy.
gentle||עדין|Then the Sun began to shine, gentle and bright.
force||כוח, לכפות|Kindness, the Sun said quietly, can be more powerful than force.
solid||מוצק|Magma is lighter than the solid rock around it, so it slowly rises.
listener||מאזין|I am also a patient listener, and I enjoy working with people of all ages.
request||בקשה|Thank you for considering my request.
interview||ראיון|I would be glad to meet you for an interview.
broken||שבור, מקולקל|That is why a straw in a glass of water looks broken.
bend||לכופף|Raindrops bend the light and separate the colors, and that is how a rainbow appears.
separate||נפרד, להפריד|Raindrops bend the light and separate the colors, and that is how a rainbow appears.
oven||תנור אפייה|Warming stale bread in the oven can make it soft again for a short time.
duty||חובה, תפקיד|A lifeguard is on duty at all times.
version||גרסה|The immune system practices on this harmless version and remembers it.
react||להגיב|Later, if the real germ appears, the body can react quickly.
advertisement||פרסומת|I saw your advertisement for evening English courses in the local newspaper.
newspaper||עיתון|I saw your advertisement for evening English courses in the local newspaper.
toilet||שירותים|Surprisingly, a dripping toilet can waste hundreds of liters a day without anyone noticing.
model||דגם, מודל|Each workplace should find the model that suits its needs, rather than following one rule for everyone.
musical||מוזיקלי|Besides books, they lend tools, musical instruments, and even board games.
unpleasant||לא נעים|Boredom is usually seen as an unpleasant state to be avoided at all costs.
function||תפקיד, פונקציה|Some psychologists, however, argue that boredom may serve an important function.
creative||יצירתי|When the mind lacks external stimulation, it tends to wander, and this daydreaming can lead to creative ideas.
ourselves||בעצמנו|Nevertheless, occasionally allowing ourselves to be bored might be worthwhile.
collect||לאסוף|Their observations allow researchers to collect data on a scale that would otherwise be impossible.
interest||עניין, ריבית|Beyond its contribution to knowledge, citizen science may also increase public interest in science itself.
performance||ביצוע, הופעה|Interestingly, frequent multitaskers often rate themselves as highly efficient, even when their performance is worse.
global||עולמי|Ultimately, however, most experts agree that reducing global warming is essential for the reefs' long-term survival.
distance||מרחק|Few individuals traveled the entire distance.
transportation||תחבורה|Supporters point out that local food requires less transportation and can be fresher.
active||פעיל|A placebo is a treatment with no active ingredient, such as a sugar pill.
remain||להישאר|The effects on human health remain unclear.
fail||להיכשל|Dogs, however, usually fail.
reality||מציאות|In reality, each time we recall an event, we reconstruct it, and details can change in the process.
false||שקרי, לא נכון|Remarkably, such false memories can feel just as vivid and certain as real ones.
purpose||מטרה|Yawning is a behavior shared by almost all vertebrates, yet its purpose is still debated.
explanation||הסבר|A popular explanation holds that we yawn to take in more oxygen.
connect||לחבר|Some researchers connect this contagion to empathy, although the evidence is mixed.
whatever||כל דבר ש-, מה שלא|Whatever the decision, a broad consensus is important.
factory||מפעל|Ten years ago, the factory that employed half the town closed, and the loss was an immense burden.
influence||השפעה, להשפיע|People who are oblivious to this tendency may overestimate their influence over events.
financial||כספי|In volatile situations, such as financial markets, the consequences can be precarious.
limit||הגבלה, להגביל|Recognizing it will not remove it, but it can limit the damage.
scientist||מדען|A scrupulous scientist will disclose every funding source, however small.
depend||להיות תלוי|A cogent argument, however, does not depend on the speaker's neutrality.
taste||טעם, לטעום|Taste a peach or a plum.
grass||דשא|We eat lunch on the grass and play a game of tag.
bean||שעועית|You can feed a toad a bean.
complain||להתלונן|Many passengers began to complain to the staff.
trend||מגמה|This trend is now widespread in cities around the world.
predict||לחזות|Experts predict that the problem will grow in the coming decade.
decade||עשור|Experts predict that the problem will grow in the coming decade.
resource||משאב|Farming uses most of this precious resource.
recycle||למחזר|Some cities now recycle waste water for industry.
industry||תעשייה|Some cities now recycle waste water for industry.
economy||כלכלה|These steps protect the economy and local families.
ability||יכולת|That is why resilience, the ability to recover quickly, matters.
disaster||אסון|A resilient community allocates resources wisely before disaster strikes.
concentrate||להתרכז|Without enough sleep, it is harder to concentrate in class.
upset||נסער. גם: להרגיז|Tired students also forget things more easily and feel more upset.
advise||לייעץ|Experts advise turning off screens an hour before bed.
divide||לחלק|Few topics divide students, parents and teachers as sharply as homework.
connection||קשר|Some studies found almost no connection between the amount of homework and the marks of younger children.
amount||כמות|Some studies found almost no connection between the amount of homework and the marks of younger children.
parent||הורה|Not every child has a quiet room, a computer or a parent who can help.
battle||קרב, מאבק|Many say that homework turns the evening into a battle between them and their children.
below||מתחת ל-|A roof covered with plants keeps the rooms below cooler in summer.
winter||חורף|In winter, the same roof helps to keep the heat inside.
luxury||מותרות|In the end, making a city greener is not a luxury.
automatic||אוטומטי|Psychologists estimate that a large part of our behavior is automatic, driven by habits.
emotion||רגש|The cue might be a time of day, a place or an emotion.
encourage||לעודד|Removing a trigger makes the routine less likely, while adding a visible cue can encourage a new one.
common||נפוץ, משותף|Working from home has become common in recent years, and many people welcome the change.
disadvantage||חיסרון|The first disadvantage is isolation.
growth||צמיחה, התפתחות|Finally, young workers lose the chance of mentoring from experienced colleagues, which can slow their growth.
role||תפקיד|For these reasons, critics say that the office still has an important role.
mood||מצב רוח|However, critics dispute the validity of this approach, since answers may be distorted by mood or social pressure.
account||חשבון. גם: דיווח|A lucid account of resilience must therefore reconcile individual effort with the conditions that make such effort feasible.
meal||ארוחה|A fresh salad is free with every meal.
chef||שף|Tonight, our chef offers a seasonal tasting menu with five courses.
season||עונה. גם: לתבל|The menu changes each month, according to what is in season.
wine||יין|Guests may choose a wine pairing for an additional fee.
conference||כנס|The annual education conference opens at nine with a welcome speech.
speech||נאום, דיבור|The annual education conference opens at nine with a welcome speech.
discuss||לדון|After lunch, a panel of teachers will discuss the challenges of large classes.
reception||קבלה, קליטה|The final session ends at four, followed by a short reception.
entrance||כניסה|Please note that the schedule may change; updates will be posted at the entrance.
shower||מקלחת|Shower before you swim.
borrow||ללוות, לשאול|You can borrow up to five books for three weeks.
silent||שקט|Mobile phones should be set to silent.
appreciate||להעריך|Because the weather is getting colder, I would appreciate a quick repair.
sale||מכירה, מבצע|Bike for sale!
partner||שותף, בן זוג|Looking for a language partner!
native||יליד, מקומי|I am a native speaker of Spanish, and I would like to improve my Hebrew.
speaker||דובר, רמקול|I am a native speaker of Spanish, and I would like to improve my Hebrew.
necessary||הכרחי|No experience is necessary, just a friendly attitude and patience.
attitude||גישה, יחס|No experience is necessary, just a friendly attitude and patience.
principal||מנהל בית ספר|The school principal, Mrs. Dana Levi, said she was proud.
unless||אלא אם כן|All answers are anonymous unless you give your name.
`;
window.GAP_RAW.f2 = (window.GAP_RAW.f2 || '') + `
slip||להחליק. גם: פתק קטן|Slip, slip, splash! The sled hits a bump.
grab||לחטוף|He jumps up and up, but he can not grab it.
shelter||מחסה|They collected old sheets and quilts for the pet shelter in their town.
wildlife||חיות בר|However, cities are full of wildlife too.
shade||צל|The fox ran fast, and then she sat in the shade.
bias||הטיה|Every researcher hopes that findings are valid and free of bias.
thus||לכן, כך|Thus, short quizzes are not only a way to measure learning, but also a way to create it.
conventional||מקובל, שגרתי|Most experts therefore see urban farming as a valuable supplement to, rather than a replacement for, conventional agriculture.
nearby||קרוב, בקרבת מקום|A plain gray crane was standing nearby.
root||שורש|In ten days, the seed will split, and a root pops out.
comic||קומיקס / מצחיק|Activities include painting, pottery, clay models, and comic drawing.
gain||להרוויח|Some schools use these roofs as outdoor classrooms, where children gain knowledge about plants and animals.
exposure||חשיפה|But the first photographs, made in the early nineteenth century, needed hours of exposure to light.
delivery||משלוח|The delivery arrived two weeks late.
beside||ליד|A tiny light beside my knee
majority||רוב|The majority, sixty percent, said they spend more than three hours a day in front of screens.
bent||כפוף, התכופף|The lion let out a soft purr and bent low.
whoever||מי ש-, כל מי ש-|Whoever makes him take off his coat is the winner, said the Sun.
universe||היקום|Light is the fastest thing in the universe.
firm||חברה. גם: יציב, נחוש|After baking, the starch slowly changes its structure and becomes firm again.
defense||הגנה|Our bodies have a defense system called the immune system.
workplace||מקום עבודה|Each workplace should find the model that suits its needs, rather than following one rule for everyone.
besides||חוץ מזה|Besides books, they lend tools, musical instruments, and even board games.
external||חיצוני|When the mind lacks external stimulation, it tends to wander, and this daydreaming can lead to creative ideas.
beneficial||מועיל|This does not mean that boredom is always beneficial; chronic boredom is linked to poorer wellbeing.
classify||לסווג|Volunteers count birds, photograph insects, record rainfall, and even classify galaxies in images taken by telescopes.
scale||סולם, קנה מידה|Their observations allow researchers to collect data on a scale that would otherwise be impossible.
observation||התבוננות, תצפית|To address this, many projects provide training and ask several volunteers to check the same observation.
contribution||תרומה|Beyond its contribution to knowledge, citizen science may also increase public interest in science itself.
frequent||תכוף|Interestingly, frequent multitaskers often rate themselves as highly efficient, even when their performance is worse.
partnership||שותפות|Corals are tiny animals that live in partnership with microscopic algae.
starve||לרעוב|Bleached corals are not dead, but if high temperatures continue, they may starve.
survival||הישרדות|Ultimately, however, most experts agree that reducing global warming is essential for the reefs' long-term survival.
entire||שלם, כולו|Few individuals traveled the entire distance.
artistic||אמנותי|Religions, technologies, and artistic styles spread along these routes, shaping cultures thousands of kilometers apart.
agriculture||חקלאות|Most experts therefore see urban farming as a valuable supplement to, rather than a replacement for, conventional agriculture.
genuine||אמיתי|Remarkably, patients who receive placebos sometimes report genuine improvements in their symptoms, particularly pain and fatigue.
psychologist||פסיכולוג|In the 1970s, a psychologist developed a simple test to study self-awareness in animals.
guarantee||ערבות, להבטיח|As a result, many courts now recognize that confidence is not a guarantee of accuracy.
accuracy||דיוק|As a result, many courts now recognize that confidence is not a guarantee of accuracy.
passage||מעבר, קטע|Did you yawn while reading this passage?
broad||רחב|Whatever the decision, a broad consensus is important.
solar||סולארי, של השמש|Within five years, solar panels had brought a substantial number of new jobs.
mechanism||מנגנון|Researchers admit that the precise mechanism remains elusive.
awareness||מודעות|Nevertheless, awareness of the bias is indispensable for sound decisions.
dismiss||לפטר, לדחות|To dismiss every expert as biased would be futile and even dangerous.
valid||תקף|Every researcher hopes that findings are valid and free of bias.
infer||להסיק|From the pattern of results, readers can infer the underlying cause.
anticipate||לצפות מראש|No society can fully anticipate the next crisis.
crisis||משבר|No society can fully anticipate the next crisis.
recovery||החלמה|If losses accumulate past a certain threshold, recovery becomes very hard.
excessive||מוגזם|Excessive homework can also cause stress.
sustainable||בר קיימא|Supporters reply that the long-term benefits are greater than the cost, especially if the project is sustainable.
investment||השקעה|It is an investment in the health and future of everyone who lives there.
visible||גלוי, נראה לעין|Removing a trigger makes the routine less likely, while adding a visible cue can encourage a new one.
overall||בסך הכול|Overall, supporters believe that the balance between work and life is better when people choose where to work.
uncertainty||חוסר ודאות|Teachers who tolerate a little uncertainty allow their students to flourish.
biological||ביולוגי|A more systematic approach combines surveys, behaviour and biological data in a single synthesis.
additional||נוסף|Guests may choose a wine pairing for an additional fee.
annual||שנתי|The annual education conference opens at nine with a welcome speech.
panel||לוח / צוות שופטים|After lunch, a panel of teachers will discuss the challenges of large classes.
submit||להגיש|Participants are invited to submit questions in advance through the website.
session||מפגש|The final session ends at four, followed by a short reception.
trial||ניסיון|A final decision will be made after a three-month trial.
boost||לשפר, להגביר|Researchers at a leading university have found that brief breaks during study can boost concentration.
pause||לעצור רגע|Students who used their phones during the pause showed little improvement.
registration||הרשמה|Summer Camp Registration Form
`;
window.GAP_RAW.f3 = (window.GAP_RAW.f3 || '') + `
dawn||שחר|At dawn, the sun is out, and the barn is dry.
prey||טרף|An owl has sharp claws to grab its prey.
grip||אחיזה|The roots go down and grip the sand.
bench||ספסל|We sat on a bench by the mill.
mill||טחנה|We sat on a bench by the mill.
pole||עמוד, מוט|Mike ran to get a long pole.
lawn||מדשאה|and you just yawn on the lawn.
squeeze||לסחוט, ללחוץ|Since it has no bones, it can squeeze into a hole as small as a coin.
texture||מרקם|Some octopuses can even copy the texture of a rock.
beast||חיה, בהמה|From that day, no beast will harm the brown bird in the wood.
burst||להתפוצץ, פרץ|That burst is the loud sound we call thunder.
humble||צנוע|From that day, he was kind and humble.
outlet||שקע חשמל, פתח|The main reason is that water flows in, mainly from the Jordan River, but it has no outlet.
dense||צפוף|Because the water is so dense, people float easily on its surface.
widen||להרחיב|For these students, homework may widen the gap instead of closing it.
mobile||נייד|Mobile phones should be set to silent.
maintenance||תחזוקה|Dear residents, please note that maintenance work on the elevators will take place next week.
`;
window.GAP_RAW.f4 = (window.GAP_RAW.f4 || '') + `
worthwhile||שווה את המאמץ|Nevertheless, occasionally allowing ourselves to be bored might be worthwhile.
reliability||אמינות|Critics have raised concerns about the reliability of data collected by non-experts.
supplement||תוסף, השלמה|Most experts therefore see urban farming as a valuable supplement to, rather than a replacement for, conventional agriculture.
revival||תחייה|Revival is difficult but not impossible.
prevention||מניעה|Yet a small proportion of the budget is usually spent on prevention.
`;
;
/* ---- js/data/vocab-gap-loader.js ---- */
/* vocab-gap-loader.js: מכניס את מילות vocab-gap-f1..f4.js (window.GAP_RAW) לרשימות התחנות המתקדמות VOCAB.f1..f4 (שלב 4 בתוכנית עבודה 2).
   כל שורה: מילה|חלק דיבר|פירוש|משפט. מילה שכבר קיימת באיזו רשימה מדולגת (אזהרה בקונסולה). חלק הדיבר נכנס ל-WORD_FAMILY (בלי משפחת מילים), והפירוש גם ל-MORE_SENT_HE.
   נטען אחרי vocab-topics.js ולפני gloss-text-words (הפירוש כאן חזק יותר, הוא חלק מהרשימה). סקריפט רגיל. */
(function(){
  const V = (window.VOCAB = window.VOCAB || {}), WF = (window.WORD_FAMILY = window.WORD_FAMILY || {}), M = (window.MORE_SENT_HE = window.MORE_SENT_HE || {});
  const have = new Set(Object.values(V).flat().map(v => v[0].toLowerCase()));
  window.GAP_ADDED = {};
  Object.keys(window.GAP_RAW || {}).forEach(st => {
    V[st] = V[st] || []; window.GAP_ADDED[st] = [];
    window.GAP_RAW[st].split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
      const [w, pos, he, ex] = l.split("|").map(x => x.trim());
      if (have.has(w.toLowerCase())) { console.warn("vocab-gap: מילה כפולה", w); return; }
      have.add(w.toLowerCase()); V[st].push([w, he, ex]); window.GAP_ADDED[st].push(w);
      if (!WF[w]) WF[w] = { pos: pos, fam: [] };
      if (!M[w.toLowerCase()]) M[w.toLowerCase()] = he;
    });
  });
})();
;
/* ---- js/data/collocations.js ---- */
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
;
/* ---- js/data/phrasal-verbs.js ---- */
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
;
/* ---- js/data/twin-words.js ---- */
/* twin-words.js: כרטיס "זה נשמע כמו" לכל מילה בשלבים: עד שלוש מילים שדומות לה בכתיב או בצליל, עם פירוש והערה.
   נוצר אוטומטית בידי .build/twins/gen_twins.py ו-write_twin_js.py (אל תערכי ידנית). נטען לפני הקוד.
   מבנה: TWIN_ALL[מילה] = [[תאום, פירוש, הערה], ...]. twinsOf ב-js/07-similar-words.js שולף ממנו. */
window.TWIN_ALL = Object.assign(window.TWIN_ALL || {}, {
 "about":[["boat", "סירה", "D"], ["boot", "מגף", "D"]],
 "action":[["lotion", "קרם גוף", "M"], ["motion", "תנועה", "M"]],
 "add":[["dad", "אבא", "A"], ["aid", "עזרה", "L:d:i"], ["and", "ו-", "L:d:n"]],
 "again":[["gain", "להרוויח", "E1:a"]],
 "ago":[["ego", "אגו", "V:a:e"], ["go", "ללכת", "E1:a"]],
 "aid":[["add", "להוסיף", "L:i:d"], ["aim", "לכוון", "L:d:m"], ["kid", "ילד", "L:a:k"]],
 "aim":[["aid", "עזרה", "L:m:d"], ["dim", "עמום, חלש", "L:a:d"], ["air", "אוויר", "L:m:r"]],
 "air":[["aid", "עזרה", "L:r:d"], ["aim", "לכוון", "L:r:m"], ["fair", "הוגן. גם: יריד", "E2:f"]],
 "alive":[["live", "לגור, לחיות", "E1:a"], ["alone", "לבד", "M"], ["above", "מעל", "M"]],
 "almond":[["alone", "לבד", "D"], ["salmon", "סלמון", "M"]],
 "alone":[["along", "לאורך", "L:e:g"], ["lone", "בודד", "E1:a"], ["alive", "חי", "M"]],
 "animal":[["animals", "חיות", "F"]],
 "ant":[["aunt", "דודה", "H"], ["tan", "שיזוף", "A"], ["at", "ב-, אצל", "E1:n"]],
 "ants":[["stan", "סטן", "A"], ["wants", "רוצה", "E2:w"]],
 "any":[["nay", "לא (מילה ישנה)", "A"], ["ant", "נמלה", "L:y:t"], ["many", "הרבה", "E2:m"]],
 "ape":[["pea", "אפונה", "A"], ["are", "הם, אתם (בהווה)", "L:p:r"], ["ate", "אכל", "L:p:t"]],
 "apple":[["pale", "חיוור", "D"], ["pile", "ערימה", "D"]],
 "are":[["ape", "קוף גדול", "L:r:p"], ["arm", "זרוע", "L:e:m"], ["art", "אמנות", "L:e:t"]],
 "arm":[["ram", "איל", "A"], ["aim", "לכוון", "L:r:i"], ["are", "הם, אתם (בהווה)", "L:m:e"]],
 "art":[["rat", "עכברוש", "A"], ["tar", "זפת", "A"], ["ant", "נמלה", "L:r:n"]],
 "ash":[["has", "יש לו", "A"], ["cash", "מזומן", "E2:c"], ["dash", "ריצה מהירה. גם: קו מפריד", "E2:d"]],
 "at":[["it", "זה", "V:a:i"], ["ate", "אכל", "E2:e"], ["ant", "נמלה", "E2:n"]],
 "ate":[["eat", "לאכול", "A"], ["tea", "תה", "A"], ["eight", "שמונה", "H"]],
 "attack":[["attic", "עליית גג", "D"], ["stack", "ערימה", "D"]],
 "away":[["way", "דרך", "E1:a"], ["sway", "להתנדנד", "L:a:s"]],
 "baby":[["bay", "מפרץ", "E1:b"]],
 "back":[["buck", "צבי זכר", "V:a:u"], ["bank", "בנק", "L:c:n"], ["pack", "לארוז", "L:b:p"]],
 "bacon":[["back", "גב, אחורה", "D"], ["barn", "אסם", "D"]],
 "badge":[["budge", "לזוז קצת", "V:a:u"]],
 "bait":[["wait", "לחכות", "L:b:w"], ["bail", "ערבות", "L:t:l"], ["bat", "עטלף", "E1:i"]],
 "bake":[["beak", "מקור", "A"], ["bike", "אופניים", "V:a:i"], ["cake", "עוגה", "L:b:c"]],
 "ball":[["bill", "חשבון", "V:a:i"]],
 "balloon":[["saloon", "סלון, מסבאה", "D"]],
 "bank":[["bunk", "מיטת קומתיים", "V:a:u"], ["back", "גב, אחורה", "L:n:c"], ["rank", "דרגה", "L:b:r"]],
 "bare":[["bear", "דוב", "H"], ["bake", "לאפות", "L:r:k"], ["barn", "אסם", "L:e:n"]],
 "barn":[["born", "נולד", "V:a:o"], ["burn", "לשרוף, כוויה", "V:a:u"], ["bare", "חשוף", "L:n:e"]],
 "basket":[["bucket", "דלי", "M"]],
 "bath":[["math", "מתמטיקה", "L:b:m"], ["path", "שביל", "L:b:p"]],
 "bay":[["boy", "ילד, בן", "V:a:o"], ["bag", "תיק", "L:y:g"], ["day", "יום", "L:b:d"]],
 "be":[["bee", "דבורה", "H"], ["by", "ליד, על ידי", "L:e:y"], ["he", "הוא", "L:b:h"]],
 "beach":[["bench", "ספסל", "L:a:n"], ["peach", "אפרסק", "L:b:p"], ["reach", "להגיע", "L:b:r"]],
 "bead":[["beak", "מקור", "L:d:k"], ["beam", "קרן אור", "L:d:m"]],
 "beak":[["bake", "לאפות", "A"], ["bead", "חרוז", "L:k:d"], ["beam", "קרן אור", "L:k:m"]],
 "beam":[["bead", "חרוז", "L:m:d"], ["beak", "מקור", "L:m:k"], ["team", "קבוצה", "L:b:t"]],
 "bear":[["bare", "חשוף", "H"], ["bead", "חרוז", "L:r:d"], ["beak", "מקור", "L:r:k"]],
 "beds":[["bees", "דבורים", "L:d:e"], ["bets", "הימורים", "L:d:t"]],
 "bee":[["be", "להיות", "H"], ["bed", "מיטה", "L:e:d"], ["bet", "הימור", "L:e:t"]],
 "begin":[["brain", "מוח", "M"]],
 "behind":[["begin", "להתחיל", "D"], ["blind", "עיוור", "D"]],
 "bell":[["well", "באר. גם: טוב", "L:b:w"]],
 "belly":[["jelly", "ג׳לי", "L:b:j"], ["badly", "רע", "M"]],
 "belt":[["bell", "פעמון", "L:t:l"], ["best", "הכי טוב", "L:l:s"], ["bet", "הימור", "E1:l"]],
 "benches":[["lunches", "ארוחות צהריים", "M"], ["inches", "אינצ׳ים (יחידת אורך)", "D"]],
 "best":[["bets", "הימורים", "A"], ["bust", "פסל ראש / להישבר", "V:e:u"], ["belt", "חגורה", "L:s:l"]],
 "bib":[["big", "גדול", "L:b:g"], ["bin", "פח אשפה", "L:b:n"], ["rib", "צלע", "L:b:r"]],
 "bigger":[["burger", "המבורגר", "M"]],
 "bike":[["bake", "לאפות", "V:i:a"], ["bite", "לנשוך", "L:k:t"], ["hike", "טיול רגלי", "L:b:h"]],
 "bin":[["bib", "סינר תינוק", "L:n:b"]],
 "bird":[["bind", "לקשור", "L:r:n"], ["bid", "הצעה", "E1:r"]],
 "bite":[["bike", "אופניים", "L:t:k"], ["kite", "עפיפון", "L:b:k"], ["bit", "קצת", "E1:e"]],
 "blend":[["blind", "עיוור", "V:e:i"], ["bend", "לכופף", "E1:l"], ["lend", "להשאיל", "E1:b"]],
 "blew":[["blue", "כחול", "H"], ["blow", "לנשוף", "V:e:o"], ["flew", "עף", "L:b:f"]],
 "blind":[["blend", "לערבב", "V:i:e"], ["bind", "לקשור", "E1:l"], ["bound", "קשור. גם: קפיצה", "M"]],
 "bloom":[["broom", "מטאטא", "L:l:r"], ["boom", "בום", "E1:l"], ["gloom", "קדרות, אפלה", "L:b:g"]],
 "blow":[["bowl", "קערה", "A"], ["blew", "נשף", "V:o:e"], ["flow", "לזרום", "L:b:f"]],
 "blue":[["blew", "נשף", "H"], ["clue", "רמז", "L:b:c"], ["glue", "דבק", "L:b:g"]],
 "boat":[["boot", "מגף", "V:a:o"], ["beat", "לנצח", "V:o:e"], ["coat", "מעיל", "L:b:c"]],
 "boil":[["bail", "ערבות", "V:o:a"], ["bowl", "קערה", "L:i:w"]],
 "boldly":[["belly", "בטן", "D"], ["loudly", "בקול רם", "M"]],
 "bone":[["cone", "גביע, קונוס", "L:b:c"], ["done", "גמור, נעשה", "L:b:d"], ["gone", "הלך, נעלם", "L:b:g"]],
 "book":[["boom", "בום", "L:k:m"], ["cook", "לבשל, טבח", "L:b:c"]],
 "boom":[["book", "ספר", "L:m:k"], ["boot", "מגף", "L:m:t"], ["room", "חדר", "L:b:r"]],
 "boot":[["boat", "סירה", "V:o:a"], ["boom", "בום", "L:t:m"]],
 "born":[["barn", "אסם", "V:o:a"], ["burn", "לשרוף, כוויה", "V:o:u"], ["corn", "תירס", "L:b:c"]],
 "boss":[["toss", "לזרוק", "L:b:t"], ["loss", "הפסד, אובדן", "L:b:l"], ["moss", "טחב", "L:b:m"]],
 "bottle":[["beetle", "חיפושית", "M"]],
 "bowl":[["blow", "לנשוף", "A"], ["boil", "להרתיח", "L:w:i"], ["owl", "ינשוף", "E1:b"]],
 "box":[["fox", "שועל", "L:b:f"], ["ox", "שור", "E1:b"], ["boy", "ילד, בן", "L:x:y"]],
 "boxes":[["foxes", "שועלים", "L:b:f"], ["buses", "אוטובוסים", "M"], ["bakes", "אופה", "M"]],
 "boy":[["bay", "מפרץ", "V:o:a"], ["box", "קופסה", "L:y:x"], ["joy", "שמחה", "L:b:j"]],
 "braid":[["brain", "מוח", "L:d:n"], ["raid", "פשיטה", "E1:b"], ["bread", "לחם", "M"]],
 "brain":[["braid", "צמה", "L:n:d"], ["drain", "לנקז", "L:b:d"], ["grain", "דגן", "L:b:g"]],
 "bread":[["beard", "זקן (שיער על הפנים)", "A"], ["dread", "פחד", "L:b:d"]],
 "breath":[["beach", "חוף ים", "D"], ["bread", "לחם", "D"]],
 "brick":[["brook", "נחל קטן", "M"], ["black", "שחור", "M"]],
 "bride":[["ride", "לרכוב", "E1:b"], ["brave", "אמיץ", "M"], ["broke", "שבר", "M"]],
 "bright":[["fright", "בהלה", "L:b:f"], ["right", "ימין, נכון", "E1:b"], ["blight", "מחלת צמחים, פגע", "L:r:l"]],
 "brighter":[["bright", "בהיר, מבריק", "F"], ["lighter", "קל יותר / מצית", "D"]],
 "brook":[["broom", "מטאטא", "L:k:m"], ["crook", "נוכל", "L:b:c"], ["book", "ספר", "E1:r"]],
 "broom":[["bloom", "פריחה, לפרוח", "L:r:l"], ["brook", "נחל קטן", "L:m:k"], ["boom", "בום", "E1:r"]],
 "brown":[["crown", "כתר", "L:b:c"], ["blown", "נשף, הועף ברוח", "L:r:l"], ["drown", "לטבוע", "L:b:d"]],
 "bubble":[["bundle", "צרור", "M"]],
 "bucket":[["basket", "סל", "M"]],
 "bugs":[["bags", "תיקים", "V:u:a"], ["bus", "אוטובוס", "E1:g"], ["buns", "לחמניות", "L:g:n"]],
 "bun":[["bud", "ניצן", "L:n:d"]],
 "bunny":[["funny", "מצחיק", "L:b:f"], ["sunny", "שמשי", "L:b:s"], ["bumpy", "משובש, מלא בליטות", "M"]],
 "burn":[["barn", "אסם", "V:u:a"], ["born", "נולד", "V:u:o"], ["turn", "להסתובב, תור", "L:b:t"]],
 "bus":[["sub", "מחליף / צוללת", "A"], ["bud", "ניצן", "L:s:d"], ["bug", "חרק", "L:s:g"]],
 "buses":[["bushes", "שיחים", "E2:h"], ["boxes", "קופסאות", "M"], ["bakes", "אופה", "M"]],
 "bush":[["bash", "מסיבה גדולה / מכה חזקה", "V:u:a"], ["hush", "ששש, שקט", "L:b:h"], ["rush", "למהר", "L:b:r"]],
 "bushes":[["buses", "אוטובוסים", "E1:h"]],
 "busy":[["bush", "שיח", "L:y:h"], ["bury", "לקבור", "L:s:r"], ["bust", "פסל ראש / להישבר", "L:y:t"]],
 "buzz":[["fuzz", "פלומה", "L:b:f"]],
 "by":[["be", "להיות", "L:y:e"], ["my", "שלי", "L:b:m"], ["bay", "מפרץ", "E2:a"]],
 "cabbage":[["garbage", "זבל", "M"]],
 "cabin":[["chain", "שרשרת", "M"]],
 "cable":[["table", "שולחן", "L:c:t"], ["cause", "סיבה, לגרום", "M"]],
 "cage":[["cake", "עוגה", "L:g:k"], ["cape", "גלימה", "L:g:p"], ["page", "עמוד", "L:c:p"]],
 "cake":[["bake", "לאפות", "L:c:b"], ["cage", "כלוב", "L:k:g"], ["cape", "גלימה", "L:k:p"]],
 "calf":[["call", "לקרוא, להתקשר", "L:f:l"], ["calm", "רגוע", "L:f:m"], ["half", "חצי", "L:c:h"]],
 "call":[["cell", "תא", "V:a:e"], ["ball", "כדור", "L:c:b"], ["tall", "גבוה", "L:c:t"]],
 "called":[["cable", "כבל", "D"], ["taller", "גבוה יותר", "M"]],
 "calm":[["calf", "עגל", "L:m:f"], ["call", "לקרוא, להתקשר", "L:m:l"], ["palm", "כף יד. גם: דקל", "L:c:p"]],
 "camera":[["camel", "גמל", "D"]],
 "candle":[["handle", "ידית", "L:c:h"], ["castle", "טירה", "M"], ["cattle", "בקר", "M"]],
 "candy":[["hand", "יד", "D"], ["sand", "חול", "D"]],
 "cape":[["pace", "קצב", "A"], ["cage", "כלוב", "L:p:g"]],
 "capture":[["culture", "תרבות", "M"]],
 "car":[["care", "אכפתיות, לדאוג", "E2:e"], ["cap", "כובע מצחייה", "L:r:p"], ["cat", "חתול", "L:r:t"]],
 "card":[["curd", "גבינה רכה, קום", "V:a:u"], ["care", "אכפתיות, לדאוג", "L:d:e"]],
 "care":[["race", "מרוץ", "A"], ["car", "מכונית", "E1:e"], ["bare", "חשוף", "L:c:b"]],
 "careless":[["harmless", "לא מזיק", "M"]],
 "carrot":[["parrot", "תוכי", "L:c:p"], ["carpet", "שטיח", "M"]],
 "cart":[["card", "כרטיס", "L:t:d"], ["care", "אכפתיות, לדאוג", "L:t:e"]],
 "cartoon":[["caution", "זהירות", "M"]],
 "cash":[["dash", "ריצה מהירה. גם: קו מפריד", "L:c:d"], ["hash", "סולמית (#)", "L:c:h"]],
 "castle":[["cattle", "בקר", "L:s:t"], ["candle", "נר", "M"]],
 "catch":[["hatch", "לבקוע", "L:c:h"], ["latch", "בריח", "L:c:l"]],
 "cats":[["cuts", "חותך", "V:a:u"], ["bats", "עטלפים / מחבטים", "L:c:b"], ["hats", "כובעים", "L:c:h"]],
 "cell":[["sell", "למכור", "H"], ["call", "לקרוא, להתקשר", "V:e:a"], ["bell", "פעמון", "L:c:b"]],
 "cent":[["tent", "אוהל", "L:c:t"], ["bent", "כפוף, התכופף", "L:c:b"], ["went", "הלך", "L:c:w"]],
 "center":[["cent", "סנט", "F"], ["wetter", "רטוב יותר", "M"]],
 "chain":[["chin", "סנטר", "E1:a"], ["chair", "כיסא", "L:n:r"], ["cabin", "בקתה", "M"]],
 "chair":[["chain", "שרשרת", "L:r:n"], ["hair", "שיער", "E1:c"]],
 "chalk":[["check", "לבדוק", "M"], ["cheek", "לחי", "M"], ["chick", "אפרוח", "M"]],
 "chart":[["cart", "עגלה", "E1:h"], ["chat", "לפטפט", "E1:r"], ["cheat", "לרמות", "M"]],
 "chat":[["coat", "מעיל", "L:h:o"], ["that", "ההוא, ש-", "L:c:t"], ["cat", "חתול", "E1:h"]],
 "chatting":[["hitting", "מכה", "D"], ["coasting", "גולש בלי מאמץ", "M"]],
 "cheaper":[["cleaner", "נקי יותר / מנקה", "M"], ["cheapest", "הכי זול", "D"]],
 "check":[["chick", "אפרוח", "V:e:i"], ["chuck", "צ׳אק", "V:e:u"], ["cheek", "לחי", "L:c:e"]],
 "cheek":[["check", "לבדוק", "L:e:c"], ["creek", "נחל", "L:h:r"], ["chick", "אפרוח", "M"]],
 "cheese":[["cheek", "לחי", "D"], ["chess", "שחמט", "D"]],
 "chess":[["chest", "תיבה. גם: חזה", "L:s:t"], ["chews", "לועס", "L:s:w"], ["class", "כיתה", "M"]],
 "chew":[["crew", "צוות", "L:h:r"], ["phew", "אוף, איזו הקלה", "L:c:p"]],
 "chick":[["check", "לבדוק", "V:i:e"], ["chuck", "צ׳אק", "V:i:u"], ["thick", "עבה", "L:c:t"]],
 "child":[["chill", "קריר. גם: להירגע", "L:d:l"], ["could", "יכול היה", "M"]],
 "chill":[["hill", "גבעה", "E1:c"], ["child", "ילד", "L:l:d"]],
 "chin":[["inch", "אינץ׳ (2.5 ס״מ)", "A"], ["chip", "צ׳יפס, שבב", "L:n:p"], ["shin", "שוק, החלק הקדמי של הרגל", "L:c:s"]],
 "chip":[["chop", "לקצוץ", "V:i:o"]],
 "chirp":[["chip", "צ׳יפס, שבב", "E1:r"], ["cheap", "זול", "M"]],
 "choice":[["chick", "אפרוח", "D"], ["voice", "קול", "D"]],
 "chop":[["chip", "צ׳יפס, שבב", "V:o:i"], ["chap", "בחור", "V:o:a"]],
 "chopped":[["hopped", "קיפץ", "E1:c"], ["clapped", "מחא כפיים", "M"]],
 "circle":[["circus", "קרקס", "M"]],
 "clap":[["cap", "כובע מצחייה", "E1:l"], ["claw", "טופר", "L:p:w"]],
 "clapped":[["chopped", "קצץ", "M"]],
 "claw":[["clap", "למחוא כפיים", "L:w:p"], ["clay", "חימר", "L:w:y"], ["caw", "קריאה של עורב", "E1:l"]],
 "clay":[["clap", "למחוא כפיים", "L:y:p"], ["play", "לשחק", "L:c:p"], ["lay", "להניח", "E1:c"]],
 "climb":[["crumb", "פירור", "M"]],
 "clip":[["chip", "צ׳יפס, שבב", "L:l:h"], ["flip", "להפוך", "L:c:f"]],
 "cloud":[["could", "יכול היה", "A"], ["loud", "רועש, חזק", "E1:c"]],
 "clown":[["crown", "כתר", "L:l:r"], ["blown", "נשף, הועף ברוח", "L:c:b"], ["flown", "עף, הוטס", "L:c:f"]],
 "clue":[["blue", "כחול", "L:c:b"], ["glue", "דבק", "L:c:g"], ["cue", "רמז, סימן", "E1:l"]],
 "coal":[["cool", "מגניב, קריר", "V:a:o"], ["coil", "סליל", "V:a:i"], ["coat", "מעיל", "L:l:t"]],
 "coast":[["roast", "לצלות, צלי", "L:c:r"], ["toast", "טוסט", "L:c:t"], ["coat", "מעיל", "E1:s"]],
 "coat":[["taco", "טאקו", "A"], ["boat", "סירה", "L:c:b"]],
 "cob":[["cub", "גור של דוב או אריה", "V:o:u"], ["cab", "מונית", "V:o:a"], ["cod", "דג בקלה", "L:b:d"]],
 "cod":[["cob", "קלח תירס", "L:d:b"], ["cot", "מיטת תינוק", "L:d:t"]],
 "coin":[["chin", "סנטר", "L:o:h"], ["corn", "תירס", "L:i:r"], ["join", "להצטרף", "L:c:j"]],
 "comb":[["come", "לבוא", "L:b:e"], ["cob", "קלח תירס", "E1:m"]],
 "come":[["came", "בא, הגיע", "V:o:a"], ["cone", "גביע, קונוס", "L:m:n"], ["home", "בית", "L:c:h"]],
 "compete":[["complete", "להשלים", "E2:l"]],
 "complete":[["compete", "להתחרות", "E1:l"]],
 "computer":[["compete", "להתחרות", "D"]],
 "cone":[["once", "פעם אחת", "A"], ["cane", "מקל הליכה", "V:o:a"]],
 "contest":[["coldest", "הכי קר", "M"]],
 "cook":[["book", "ספר", "L:c:b"], ["cool", "מגניב, קריר", "L:k:l"], ["hook", "קרס", "L:c:h"]],
 "cool":[["coal", "פחם", "V:o:a"], ["coil", "סליל", "V:o:i"], ["cook", "לבשל, טבח", "L:l:k"]],
 "corn":[["born", "נולד", "L:c:b"], ["coin", "מטבע", "L:r:i"], ["horn", "קרן, צופר", "L:c:h"]],
 "cottage":[["courage", "אומץ", "M"]],
 "cough":[["rough", "מחוספס", "L:c:r"], ["tough", "קשה, קשוח", "L:c:t"], ["couch", "ספה", "L:g:c"]],
 "could":[["cloud", "ענן", "A"], ["would", "היה (עושה)", "L:c:w"], ["cold", "קר", "E1:u"]],
 "count":[["mount", "הר / לעלות על", "L:c:m"], ["coast", "חוף", "M"], ["comet", "שביט", "M"]],
 "cow":[["caw", "קריאה של עורב", "V:o:a"], ["cob", "קלח תירס", "L:w:b"], ["cod", "דג בקלה", "L:w:d"]],
 "crab":[["crib", "עריסה", "V:a:i"], ["drab", "אפרורי, משעמם", "L:c:d"]],
 "crane":[["crate", "ארגז", "L:n:t"], ["cane", "מקל הליכה", "E1:r"], ["crude", "גס, לא מעובד", "M"]],
 "cream":[["dream", "חלום", "L:c:d"]],
 "creature":[["feature", "מאפיין", "D"], ["treasure", "אוצר", "M"]],
 "creek":[["cheek", "לחי", "L:r:h"], ["crook", "נוכל", "M"], ["croak", "לקרקר", "M"]],
 "crew":[["crow", "עורב", "V:e:o"], ["chew", "ללעוס", "L:r:h"], ["drew", "צייר", "L:c:d"]],
 "crisp":[["clasp", "אבזם, לאחוז חזק", "M"], ["cramp", "התכווצות שריר", "M"]],
 "crook":[["croak", "לקרקר", "V:o:a"], ["brook", "נחל קטן", "L:c:b"], ["cook", "לבשל, טבח", "E1:r"]],
 "crow":[["crew", "צוות", "V:o:e"], ["grow", "לגדול", "L:c:g"], ["cow", "פרה", "E1:r"]],
 "crown":[["brown", "חום", "L:c:b"], ["clown", "ליצן", "L:r:l"], ["crow", "עורב", "E1:n"]],
 "crumb":[["climb", "לטפס", "M"]],
 "crunch":[["launch", "לשגר", "M"], ["bunch", "צרור, אשכול (כמו אשכול בננות)", "D"]],
 "cry":[["dry", "יבש", "L:c:d"], ["fry", "לטגן", "L:c:f"], ["pry", "לחטט", "L:c:p"]],
 "crying":[["drying", "מייבש", "L:c:d"], ["frying", "מטגן. frying pan: מחבת", "L:c:f"]],
 "cub":[["cob", "קלח תירס", "V:u:o"]],
 "cube":[["cute", "חמוד", "L:b:t"], ["tube", "צינור", "L:c:t"]],
 "cuff":[["huff", "לנשוף", "L:c:h"], ["puff", "נשיפה", "L:c:p"]],
 "culture":[["vulture", "נשר", "L:c:v"], ["capture", "ללכוד", "M"]],
 "cup":[["cub", "גור של דוב או אריה", "L:p:b"]],
 "curfew":[["curve", "עיקול", "D"]],
 "curl":[["carl", "קארל", "V:u:a"], ["curb", "שפת המדרכה", "L:l:b"], ["curd", "גבינה רכה, קום", "L:l:d"]],
 "cute":[["cube", "קובייה", "L:t:b"], ["mute", "שקט, בלי קול", "L:c:m"]],
 "daisy":[["daily", "כל יום", "L:s:l"], ["dairy", "מחלבה, מוצרי חלב", "L:s:r"], ["daddy", "אבא", "M"]],
 "dance":[["dune", "דיונה, גבעת חול", "D"], ["face", "פנים", "D"]],
 "dare":[["read", "לקרוא", "A"], ["bare", "חשוף", "L:d:b"], ["care", "אכפתיות, לדאוג", "L:d:c"]],
 "dark":[["dare", "להעז", "L:k:e"], ["park", "פארק", "L:d:p"], ["bark", "לנבוח", "L:d:b"]],
 "darker":[["danger", "סכנה", "M"]],
 "darkest":[["darker", "חשוך יותר", "D"], ["market", "שוק", "D"]],
 "dash":[["dish", "צלחת", "V:a:i"], ["cash", "מזומן", "L:d:c"], ["hash", "סולמית (#)", "L:d:h"]],
 "day":[["bay", "מפרץ", "L:d:b"], ["hay", "חציר", "L:d:h"], ["jay", "ג׳אי (ציפור)", "L:d:j"]],
 "days":[["says", "אומר", "L:d:s"], ["bays", "מפרצים", "L:d:b"], ["jays", "עורבנים (ציפורים)", "L:d:j"]],
 "deaf":[["fade", "לדעוך", "A"], ["leaf", "עלה", "L:d:l"], ["deal", "עסקה", "L:f:l"]],
 "decision":[["division", "חילוק", "M"]],
 "deck":[["neck", "צוואר", "L:d:n"]],
 "deep":[["keep", "לשמור", "L:d:k"], ["weep", "לבכות", "L:d:w"], ["beep", "צפירה", "L:d:b"]],
 "delight":[["flight", "טיסה", "D"], ["slight", "קל, מועט", "D"]],
 "den":[["end", "סוף", "A"], ["dan", "דן", "V:e:a"], ["don", "דון", "V:e:o"]],
 "desk":[["deck", "סיפון של ספינה", "L:s:c"]],
 "dew":[["wed", "להתחתן", "A"], ["due", "צפוי, מגיע מועד", "H"], ["den", "מאורה", "L:w:n"]],
 "digging":[["ringing", "מצלצל", "M"], ["singing", "שר", "M"]],
 "dim":[["mid", "אמצע", "A"], ["dip", "לטבול", "L:m:p"]],
 "dip":[["dim", "עמום, חלש", "L:p:m"], ["hip", "ירך", "L:d:h"], ["sip", "ללגום", "L:d:s"]],
 "dirt":[["dart", "חץ קטן", "V:i:a"]],
 "dish":[["dash", "ריצה מהירה. גם: קו מפריד", "V:i:a"], ["fish", "דג", "L:d:f"], ["wish", "משאלה", "L:d:w"]],
 "dishes":[["wishes", "משאלות", "L:d:w"]],
 "ditch":[["itch", "גירוד", "E1:d"], ["hitch", "תקלה. גם: טרמפ", "L:d:h"], ["pitch", "מגרש. גם: לזרוק", "L:d:p"]],
 "do":[["to", "אל, ל-", "L:d:t"], ["dog", "כלב", "E2:g"], ["dot", "נקודה", "E2:t"]],
 "dock":[["lock", "מנעול", "L:d:l"]],
 "doctor":[["motor", "מנוע", "D"]],
 "does":[["dies", "מת, מתה (עכשיו)", "V:o:i"], ["dogs", "כלבים", "L:e:g"], ["goes", "הולך", "L:d:g"]],
 "dog":[["god", "אל", "A"]],
 "dogs":[["digs", "חופר", "V:o:i"], ["does", "עושה. בשאלה: האם", "L:g:e"], ["logs", "בולי עץ", "L:d:l"]],
 "doll":[["dell", "עמק קטן", "V:o:e"], ["dill", "שמיר", "V:o:i"], ["dull", "משעמם / קהה", "V:o:u"]],
 "done":[["dune", "דיונה, גבעת חול", "V:o:u"], ["dine", "לסעוד", "V:o:i"], ["bone", "עצם", "L:d:b"]],
 "dot":[["cot", "מיטת תינוק", "L:d:c"], ["dog", "כלב", "L:t:g"]],
 "double":[["doodle", "דודל, שם. גם: קשקוש", "M"]],
 "drain":[["brain", "מוח", "L:d:b"], ["grain", "דגן", "L:d:g"], ["train", "רכבת", "L:d:t"]],
 "draw":[["ward", "מחלקה (בבית חולים)", "A"], ["drew", "צייר", "V:a:e"], ["drab", "אפרורי, משעמם", "L:w:b"]],
 "dread":[["bread", "לחם", "L:d:b"], ["dream", "חלום", "L:d:m"], ["tread", "לדרוך", "L:d:t"]],
 "dream":[["cream", "שמנת", "L:d:c"], ["dread", "פחד", "L:m:d"]],
 "dresses":[["dressed", "מתלבש, לבוש", "L:s:d"]],
 "drew":[["draw", "לצייר", "V:e:a"], ["crew", "צוות", "L:d:c"], ["grew", "גדל", "L:d:g"]],
 "drinking":[["dripping", "מטפטף", "M"]],
 "drive":[["drove", "נהג, נסע", "V:i:o"], ["dive", "לצלול", "E1:r"], ["drone", "רחפן", "M"]],
 "drone":[["done", "גמור, נעשה", "E1:r"], ["drove", "נהג, נסע", "L:n:v"], ["drive", "לנהוג", "M"]],
 "drum":[["rum", "רום", "E1:d"]],
 "dry":[["cry", "לבכות", "L:d:c"], ["day", "יום", "L:r:a"], ["fry", "לטגן", "L:d:f"]],
 "duck":[["dunk", "לטבול", "L:c:n"]],
 "dug":[["bug", "חרק", "L:d:b"]],
 "dump":[["damp", "לח", "V:u:a"], ["jump", "לקפוץ", "L:d:j"], ["pump", "משאבה", "L:d:p"]],
 "dune":[["done", "גמור, נעשה", "V:u:o"], ["dine", "לסעוד", "V:u:i"], ["dunk", "לטבול", "L:e:k"]],
 "dunk":[["duck", "ברווז", "L:n:c"], ["junk", "גרוטאות, זבל", "L:d:j"], ["dune", "דיונה, גבעת חול", "L:k:e"]],
 "duo":[["due", "צפוי, מגיע מועד", "V:o:e"], ["dug", "חפר", "L:o:g"], ["do", "לעשות", "E1:u"]],
 "eagle":[["cage", "כלוב", "D"], ["edge", "קצה", "D"]],
 "east":[["seat", "מושב", "A"], ["eat", "לאכול", "E1:s"], ["last", "אחרון, שעבר", "L:e:l"]],
 "eat":[["tea", "תה", "A"], ["ate", "אכל", "A"], ["oat", "שיבולת שועל", "V:e:o"]],
 "eating":[["getting", "מקבל, נעשה", "D"], ["reading", "קורא", "D"]],
 "edge":[["hedge", "גדר חיה", "E2:h"], ["ledge", "מדף, זיז", "E2:l"], ["wedge", "טריז", "E2:w"]],
 "eek":[["eel", "צלופח", "L:k:l"], ["elk", "איל", "L:e:l"], ["seek", "לחפש", "E2:s"]],
 "eel":[["lee", "לי", "A"], ["eek", "אוי!", "L:l:k"], ["heel", "עקב", "E2:h"]],
 "egg":[["ego", "אגו", "L:g:o"]],
 "eggs":[["egg", "ביצה", "F"]],
 "eight":[["ate", "אכל", "H"], ["fight", "קרב", "L:e:f"], ["light", "אור", "L:e:l"]],
 "eighty":[["mighty", "אדיר", "L:e:m"], ["eighth", "שמיני", "L:y:h"]],
 "elbow":[["below", "מתחת ל-", "A"]],
 "elf":[["elk", "איל", "L:f:k"]],
 "elk":[["elf", "גמד", "L:k:f"], ["eek", "אוי!", "L:l:e"]],
 "enjoy":[["annoy", "להציק", "M"], ["enjoys", "נהנה", "F"]],
 "enough":[["cough", "להשתעל", "D"], ["rough", "מחוספס", "D"]],
 "eve":[["eye", "עין", "L:v:y"], ["even", "אפילו", "E2:n"]],
 "eye":[["eve", "ערב שלפני חג", "L:y:v"]],
 "face":[["race", "מרוץ", "L:f:r"], ["fade", "לדעוך", "L:c:d"], ["fare", "דמי נסיעה", "L:c:r"]],
 "faint":[["paint", "לצבוע", "L:f:p"], ["fault", "אשמה", "M"], ["front", "קדמי, חזית", "M"]],
 "fair":[["fare", "דמי נסיעה", "H"], ["hair", "שיער", "L:f:h"], ["pair", "זוג", "L:f:p"]],
 "falling":[["walking", "הולך, צועד", "M"], ["flying", "עף", "D"]],
 "fan":[["ban", "איסור", "L:f:b"]],
 "farm":[["form", "טופס", "V:a:o"], ["harm", "נזק", "L:f:h"], ["arm", "זרוע", "E1:f"]],
 "faster":[["father", "אבא", "M"]],
 "fastest":[["faster", "מהיר יותר", "D"]],
 "fault":[["faint", "חלש, להתעלף", "M"]],
 "feather":[["leather", "עור (חומר)", "L:f:l"], ["weather", "מזג אוויר", "L:f:w"], ["father", "אבא", "E1:e"]],
 "feature":[["future", "עתיד", "D"], ["nature", "טבע", "D"]],
 "feet":[["feat", "הישג", "V:e:a"], ["meet", "להיפגש", "L:f:m"]],
 "fence":[["face", "פנים", "D"], ["dance", "ריקוד", "M"]],
 "fetch":[["itch", "גירוד", "D"], ["catch", "לתפוס", "M"]],
 "few":[["dew", "טל", "L:f:d"], ["new", "חדש", "L:f:n"], ["flew", "עף", "E2:l"]],
 "fiction":[["friction", "חיכוך", "E2:r"]],
 "fifty":[["fizzy", "מוגז", "M"]],
 "fig":[["big", "גדול", "L:f:b"], ["gig", "הופעה", "L:f:g"]],
 "fight":[["light", "אור", "L:f:l"], ["might", "אולי, כוח", "L:f:m"], ["night", "לילה", "L:f:n"]],
 "fill":[["fall", "ליפול, נפילה", "V:i:a"], ["fell", "נפל", "V:i:e"]],
 "find":[["kind", "נחמד, סוג", "L:f:k"], ["mind", "מוח, דעת", "L:f:m"], ["wind", "רוח", "L:f:w"]],
 "first":[["fight", "קרב", "M"], ["frost", "כפור", "M"]],
 "fish":[["dish", "צלחת", "L:f:d"], ["wish", "משאלה", "L:f:w"]],
 "fishing":[["fitting", "מתאים / מדידה", "M"]],
 "five":[["give", "לתת", "L:f:g"], ["live", "לגור, לחיות", "L:f:l"], ["dive", "לצלול", "L:f:d"]],
 "fix":[["fox", "שועל", "V:i:o"], ["fig", "תאנה", "L:x:g"], ["mix", "לערבב", "L:f:m"]],
 "fixed":[["fixes", "מתקן", "L:d:s"], ["fried", "מטוגן", "M"]],
 "flag":[["flap", "לנפנף", "L:g:p"], ["lag", "פיגור", "E1:f"]],
 "flame":[["frame", "מסגרת", "L:l:r"], ["blame", "להאשים", "L:f:b"], ["flare", "להבה", "L:m:r"]],
 "flew":[["flow", "לזרום", "V:e:o"], ["blew", "נשף", "L:f:b"], ["few", "מעט", "E1:l"]],
 "flight":[["fright", "בהלה", "L:l:r"], ["slight", "קל, מועט", "L:f:s"], ["fight", "קרב", "E1:l"]],
 "float":[["fleet", "צי (של ספינות)", "M"]],
 "flow":[["flew", "עף", "V:o:e"], ["blow", "לנשוף", "L:f:b"], ["glow", "לזהור", "L:f:g"]],
 "flu":[["fly", "לעוף. גם: זבוב", "L:u:y"]],
 "flute":[["lute", "לאוטה", "E1:f"], ["flame", "להבה", "M"], ["flare", "להבה", "M"]],
 "fly":[["flu", "שפעת", "L:y:u"], ["fry", "לטגן", "L:l:r"], ["ply", "שכבה", "L:f:p"]],
 "foal":[["loaf", "כיכר לחם", "A"], ["foil", "נייר כסף", "V:a:i"], ["fool", "טיפש", "V:a:o"]],
 "foam":[["foal", "סייח", "L:m:l"], ["form", "טופס", "L:a:r"], ["loam", "אדמה פורייה", "L:f:l"]],
 "foil":[["foal", "סייח", "V:i:a"], ["fail", "להיכשל", "V:o:a"], ["fool", "טיפש", "V:i:o"]],
 "food":[["foot", "כף רגל", "L:d:t"], ["good", "טוב", "L:f:g"], ["hood", "ברדס", "L:f:h"]],
 "foot":[["boot", "מגף", "L:f:b"], ["food", "אוכל", "L:t:d"], ["hoot", "הוו, צעקה של ינשוף", "L:f:h"]],
 "for":[["fur", "פרווה", "V:o:u"], ["far", "רחוק", "V:o:a"], ["fir", "אשוח (עץ)", "V:o:i"]],
 "forest":[["softer", "רך יותר", "A"], ["forget", "לשכוח", "M"], ["forgot", "שכח", "M"]],
 "fork":[["fort", "מבצר", "L:k:t"], ["for", "בשביל", "E1:k"], ["work", "עבודה", "L:f:w"]],
 "fort":[["foot", "כף רגל", "L:r:o"], ["fork", "מזלג", "L:t:k"], ["sort", "למיין", "L:f:s"]],
 "fox":[["fix", "לתקן", "V:o:i"], ["box", "קופסה", "L:f:b"], ["ox", "שור", "E1:f"]],
 "foxes":[["fixes", "מתקן", "V:o:i"], ["boxes", "קופסאות", "L:f:b"], ["flies", "עף", "M"]],
 "frame":[["flame", "להבה", "L:r:l"], ["froze", "קפא", "M"]],
 "freeze":[["breeze", "רוח קלה, בריזה", "L:f:b"]],
 "fried":[["tried", "ניסה", "L:f:t"], ["cried", "בכה", "L:f:c"], ["dried", "מיובש", "L:f:d"]],
 "friend":[["fried", "מטוגן", "E1:n"]],
 "fright":[["bright", "בהיר, מבריק", "L:f:b"], ["flight", "טיסה", "L:r:l"], ["fight", "קרב", "E1:r"]],
 "frog":[["from", "מ-", "L:g:m"], ["fog", "ערפל", "E1:r"]],
 "frost":[["front", "קדמי, חזית", "L:s:n"], ["first", "ראשון", "M"]],
 "frozen":[["froze", "קפא", "E1:n"]],
 "fry":[["cry", "לבכות", "L:f:c"], ["dry", "יבש", "L:f:d"], ["fly", "לעוף. גם: זבוב", "L:r:l"]],
 "funny":[["bunny", "ארנבון", "L:f:b"], ["sunny", "שמשי", "L:f:s"], ["fussy", "בררן", "M"]],
 "fur":[["fir", "אשוח (עץ)", "H"], ["for", "בשביל", "V:u:o"], ["far", "רחוק", "V:u:a"]],
 "fuss":[["fuse", "נתיך", "L:s:e"], ["russ", "ראס", "L:f:r"]],
 "future":[["nature", "טבע", "M"], ["culture", "תרבות", "D"]],
 "game":[["gate", "שער", "L:m:t"], ["came", "בא, הגיע", "L:g:c"], ["gave", "נתן", "L:m:v"]],
 "gang":[["gong", "גונג", "V:a:o"], ["hang", "לתלות", "L:g:h"], ["bang", "בום, חבטה", "L:g:b"]],
 "gap":[["cap", "כובע מצחייה", "L:g:c"], ["map", "מפה", "L:g:m"], ["nap", "תנומה", "L:g:n"]],
 "garbage":[["cabbage", "כרוב", "M"]],
 "garden":[["danger", "סכנה", "A"]],
 "gate":[["game", "משחק", "L:t:m"], ["ate", "אכל", "E1:g"], ["date", "תאריך / תמר / פגישה", "L:g:d"]],
 "gem":[["gum", "מסטיק", "V:e:u"], ["hem", "שוליים של בגד", "L:g:h"], ["germ", "חיידק", "E2:r"]],
 "germ":[["gem", "אבן חן", "E1:r"], ["term", "מונח, תקופה", "L:g:t"]],
 "getting":[["betting", "מהמר", "L:g:b"], ["setting", "מסגרת, תפאורה / שוקע", "L:g:s"]],
 "ghost":[["goat", "עז", "D"], ["gust", "משב רוח", "D"]],
 "gift":[["lift", "להרים", "L:g:l"]],
 "gig":[["big", "גדול", "L:g:b"], ["fig", "תאנה", "L:g:f"], ["jig", "ריקוד קצר", "L:g:j"]],
 "giggle":[["wiggle", "לנענע, להתפתל", "L:g:w"]],
 "give":[["gave", "נתן", "V:i:a"], ["five", "חמש", "L:g:f"], ["live", "לגור, לחיות", "L:g:l"]],
 "glad":[["lad", "נער", "E1:g"], ["goad", "לדרבן", "L:l:o"], ["gad", "לשוטט", "E1:l"]],
 "globe":[["glove", "כפפה", "L:b:v"], ["glare", "מבט זועם", "M"]],
 "glow":[["blow", "לנשוף", "L:g:b"], ["flow", "לזרום", "L:g:f"], ["grow", "לגדול", "L:l:r"]],
 "glue":[["blue", "כחול", "L:g:b"], ["clue", "רמז", "L:g:c"]],
 "go":[["do", "לעשות", "L:g:d"], ["no", "לא", "L:g:n"], ["so", "כל כך, אז", "L:g:s"]],
 "goat":[["boat", "סירה", "L:g:b"], ["coat", "מעיל", "L:g:c"]],
 "going":[["gong", "גונג", "E1:i"]],
 "gone":[["bone", "עצם", "L:g:b"], ["cone", "גביע, קונוס", "L:g:c"], ["done", "גמור, נעשה", "L:g:d"]],
 "good":[["goad", "לדרבן", "V:o:a"], ["food", "אוכל", "L:g:f"], ["hood", "ברדס", "L:g:h"]],
 "goose":[["loose", "רופף", "L:g:l"], ["moose", "אייל (מוס)", "L:g:m"]],
 "grain":[["brain", "מוח", "L:g:b"], ["drain", "לנקז", "L:g:d"], ["train", "רכבת", "L:g:t"]],
 "grape":[["graph", "גרף", "L:e:h"], ["grate", "פומפייה / לגרר", "L:p:t"], ["grove", "חורשה", "M"]],
 "graph":[["grape", "ענב", "L:h:e"]],
 "gray":[["pray", "להתפלל", "L:g:p"], ["tray", "מגש", "L:g:t"], ["ray", "קרן אור", "E1:g"]],
 "green":[["greet", "לברך לשלום", "L:n:t"], ["grain", "דגן", "M"], ["groan", "לגנוח בכאב", "M"]],
 "grew":[["grow", "לגדול", "V:e:o"], ["crew", "צוות", "L:g:c"], ["drew", "צייר", "L:g:d"]],
 "grin":[["ring", "טבעת. גם: לצלצל", "A"], ["gran", "סבתא", "V:i:a"], ["gain", "להרוויח", "L:r:a"]],
 "grind":[["grins", "מחייך חיוך רחב", "L:d:s"], ["rind", "קליפה", "E1:g"]],
 "grow":[["grew", "גדל", "V:o:e"], ["crow", "עורב", "L:g:c"], ["glow", "לזהור", "L:r:l"]],
 "gum":[["mug", "ספל", "A"], ["gem", "אבן חן", "V:u:e"], ["gut", "בטן, תחושת בטן", "L:m:t"]],
 "gust":[["tugs", "מושך", "A"], ["gut", "בטן, תחושת בטן", "E1:s"], ["bust", "פסל ראש / להישבר", "L:g:b"]],
 "gut":[["tug", "למשוך", "A"], ["get", "להביא", "V:u:e"], ["got", "קיבל", "V:u:o"]],
 "hail":[["haul", "לגרור", "V:i:u"], ["jail", "כלא", "L:h:j"], ["mail", "דואר", "L:h:m"]],
 "hair":[["hare", "ארנב בר", "H"], ["fair", "הוגן. גם: יריד", "L:h:f"], ["hail", "ברד", "L:r:l"]],
 "half":[["calf", "עגל", "L:h:c"], ["hall", "מסדרון, אולם", "L:f:l"], ["halo", "הילה", "L:f:o"]],
 "hand":[["hind", "אחורי", "V:a:i"], ["hang", "לתלות", "L:d:g"], ["sand", "חול", "L:h:s"]],
 "handle":[["candle", "נר", "L:h:c"], ["huddle", "להצטופף", "M"]],
 "hang":[["hung", "תלה", "V:a:u"], ["gang", "כנופיה", "L:h:g"], ["hand", "יד", "L:g:d"]],
 "happen":[["happy", "שמח", "D"], ["haven", "מקום מבטחים", "D"]],
 "happy":[["hairy", "שעיר", "M"]],
 "hare":[["hair", "שיער", "H"], ["hear", "לשמוע", "A"], ["bare", "חשוף", "L:h:b"]],
 "harm":[["farm", "חווה", "L:h:f"], ["hare", "ארנב בר", "L:m:e"], ["arm", "זרוע", "E1:h"]],
 "harmless":[["careless", "רשלן, לא זהיר", "M"]],
 "hash":[["hush", "ששש, שקט", "V:a:u"], ["cash", "מזומן", "L:h:c"], ["dash", "ריצה מהירה. גם: קו מפריד", "L:h:d"]],
 "hatch":[["hitch", "תקלה. גם: טרמפ", "V:a:i"], ["hutch", "לול, כלוב", "V:a:u"], ["catch", "לתפוס", "L:h:c"]],
 "haul":[["hall", "מסדרון, אולם", "H"], ["hail", "ברד", "V:u:i"]],
 "haunt":[["aunt", "דודה", "E1:h"], ["hunt", "ציד", "E1:a"], ["habit", "הרגל", "M"]],
 "have":[["hare", "ארנב בר", "L:v:r"], ["wave", "גל. גם: לנופף", "L:h:w"], ["cave", "מערה", "L:h:c"]],
 "hawk":[["hack", "לפרוץ / לקצוץ", "L:w:c"]],
 "hay":[["bay", "מפרץ", "L:h:b"], ["day", "יום", "L:h:d"], ["hat", "כובע", "L:y:t"]],
 "he":[["hi", "היי", "V:e:i"], ["be", "להיות", "L:h:b"], ["me", "אותי, לי", "L:h:m"]],
 "head":[["heed", "לשים לב, להקשיב", "V:a:e"], ["bead", "חרוז", "L:h:b"], ["heap", "ערימה", "L:d:p"]],
 "health":[["wealth", "עושר", "L:h:w"]],
 "heap":[["head", "ראש", "L:p:d"], ["help", "לעזור", "L:a:l"], ["heal", "לרפא", "L:p:l"]],
 "heart":[["heard", "שמע", "L:t:d"], ["hears", "שומע", "L:t:s"], ["hear", "לשמוע", "E1:t"]],
 "heavy":[["have", "יש לי, יש להם", "D"], ["head", "ראש", "D"]],
 "heel":[["heal", "לרפא", "H"], ["peel", "לקלף", "L:h:p"], ["eel", "צלופח", "E1:h"]],
 "help":[["heap", "ערימה", "L:l:a"]],
 "helped":[["yelped", "צייץ מכאב", "L:h:y"], ["hopped", "קיפץ", "M"]],
 "helping":[["hopping", "מקפץ", "M"]],
 "hem":[["ham", "בשר חזיר", "V:e:a"], ["him", "אותו", "V:e:i"], ["hum", "לזמזם", "V:e:u"]],
 "hen":[["den", "מאורה", "L:h:d"], ["hem", "שוליים של בגד", "L:n:m"], ["pen", "עט", "L:h:p"]],
 "her":[["hem", "שוליים של בגד", "L:r:m"], ["hen", "תרנגולת", "L:r:n"], ["he", "הוא", "E1:r"]],
 "herd":[["hard", "קשה", "V:e:a"], ["hero", "גיבור", "L:d:o"], ["head", "ראש", "L:r:a"]],
 "hero":[["herd", "עדר", "L:o:d"], ["zero", "אפס", "L:h:z"], ["her", "שלה, אותה", "E1:o"]],
 "hi":[["high", "גבוה", "H"], ["he", "הוא", "V:i:e"], ["hip", "ירך", "E2:p"]],
 "hide":[["ride", "לרכוב", "L:h:r"], ["hike", "טיול רגלי", "L:d:k"]],
 "high":[["hi", "היי", "H"], ["sigh", "אנחה", "L:h:s"], ["nigh", "קרוב", "L:h:n"]],
 "hill":[["hall", "מסדרון, אולם", "V:i:a"], ["fill", "למלא", "L:h:f"], ["sill", "אדן", "L:h:s"]],
 "hip":[["dip", "לטבול", "L:h:d"], ["sip", "ללגום", "L:h:s"]],
 "hole":[["home", "בית", "L:l:m"], ["hope", "תקווה", "L:l:p"], ["hose", "צינור השקיה", "L:l:s"]],
 "home":[["hole", "חור", "L:m:l"], ["hope", "תקווה", "L:m:p"], ["hose", "צינור השקיה", "L:m:s"]],
 "homeless":[["hopeless", "חסר תקווה", "L:m:p"]],
 "honest":[["forest", "יער", "M"], ["contest", "תחרות", "D"]],
 "honk":[["hunk", "נתח גדול", "V:o:u"], ["hook", "קרס", "L:n:o"]],
 "hood":[["food", "אוכל", "L:h:f"], ["good", "טוב", "L:h:g"], ["hoof", "פרסה", "L:d:f"]],
 "hoof":[["hood", "ברדס", "L:f:d"], ["hook", "קרס", "L:f:k"], ["hoop", "חישוק", "L:f:p"]],
 "hook":[["book", "ספר", "L:h:b"], ["cook", "לבשל, טבח", "L:h:c"]],
 "hoop":[["hood", "ברדס", "L:p:d"], ["hoof", "פרסה", "L:p:f"]],
 "hoot":[["boot", "מגף", "L:h:b"], ["foot", "כף רגל", "L:h:f"]],
 "hope":[["hole", "חור", "L:p:l"], ["home", "בית", "L:p:m"]],
 "hopeless":[["homeless", "חסר בית", "L:p:m"]],
 "hopping":[["shopping", "קונה, קניות", "E2:s"], ["mopping", "שוטף רצפה", "L:h:m"], ["popping", "מתפוצץ, מתפקע", "L:h:p"]],
 "horn":[["born", "נולד", "L:h:b"], ["corn", "תירס", "L:h:c"], ["thorn", "קוץ", "E2:t"]],
 "horse":[["shore", "חוף", "A"], ["house", "בית", "L:r:u"], ["hose", "צינור השקיה", "E1:r"]],
 "hose":[["shoe", "נעל", "A"], ["hole", "חור", "L:s:l"], ["home", "בית", "L:s:m"]],
 "hot":[["hut", "בקתה", "V:o:u"]],
 "hotel":[["heel", "עקב", "D"], ["hole", "חור", "D"]],
 "hotter":[["other", "אחר", "D"], ["softer", "רך יותר", "M"]],
 "hour":[["our", "שלנו", "H"], ["your", "שלך, שלכם", "L:h:y"]],
 "house":[["horse", "סוס", "L:u:r"], ["mouse", "עכבר", "L:h:m"], ["hose", "צינור השקיה", "E1:u"]],
 "huff":[["cuff", "שרוול, חפת", "L:h:c"], ["puff", "נשיפה", "L:h:p"]],
 "hug":[["bug", "חרק", "L:h:b"], ["dug", "חפר", "L:h:d"]],
 "huge":[["hug", "חיבוק", "E1:e"], ["hugs", "מחבק", "L:e:s"], ["hue", "גוון", "E1:g"]],
 "hugged":[["bugged", "הציק", "L:h:b"], ["hunted", "צד", "M"]],
 "hurt":[["hunt", "ציד", "L:r:n"], ["hurl", "להשליך", "L:t:l"]],
 "hush":[["hash", "סולמית (#)", "V:u:a"], ["bush", "שיח", "L:h:b"], ["rush", "למהר", "L:h:r"]],
 "ice":[["mice", "עכברים", "E2:m"], ["nice", "נחמד", "E2:n"], ["rice", "אורז", "E2:r"]],
 "if":[["of", "של", "V:i:o"], ["in", "בתוך", "L:f:n"], ["it", "זה", "L:f:t"]],
 "igloo":[["glow", "לזהור", "D"], ["gloom", "קדרות, אפלה", "M"]],
 "ill":[["all", "כל, כולם", "V:i:a"], ["fill", "למלא", "E2:f"], ["hill", "גבעה", "E2:h"]],
 "in":[["on", "על", "V:i:o"], ["if", "אם", "L:n:f"], ["it", "זה", "L:n:t"]],
 "inch":[["chin", "סנטר", "A"], ["itch", "גירוד", "L:n:t"], ["pinch", "צביטה / קורט", "E2:p"]],
 "insect":[["invent", "להמציא", "M"]],
 "island":[["stand", "לעמוד", "D"]],
 "it":[["at", "ב-, אצל", "V:i:a"], ["if", "אם", "L:t:f"], ["in", "בתוך", "L:t:n"]],
 "itch":[["inch", "אינץ׳ (2.5 ס״מ)", "L:t:n"], ["ditch", "תעלה", "E2:d"], ["hitch", "תקלה. גם: טרמפ", "E2:h"]],
 "jail":[["hail", "ברד", "L:j:h"], ["mail", "דואר", "L:j:m"], ["nail", "מסמר, ציפורן", "L:j:n"]],
 "jam":[["ram", "איל", "L:j:r"], ["jar", "צנצנת", "L:m:r"]],
 "jar":[["car", "מכונית", "L:j:c"], ["jam", "ריבה", "L:r:m"], ["jaw", "לסת", "L:r:w"]],
 "jaw":[["jam", "ריבה", "L:w:m"], ["jar", "צנצנת", "L:w:r"], ["jay", "ג׳אי (ציפור)", "L:w:y"]],
 "jay":[["joy", "שמחה", "V:a:o"], ["bay", "מפרץ", "L:j:b"], ["day", "יום", "L:j:d"]],
 "jelly":[["jolly", "עליז", "V:e:o"], ["belly", "בטן", "L:j:b"]],
 "jet":[["jot", "לרשום בקצרה", "V:e:o"], ["bet", "הימור", "L:j:b"], ["net", "רשת", "L:j:n"]],
 "jewel":[["heel", "עקב", "D"], ["peel", "לקלף", "D"]],
 "jig":[["big", "גדול", "L:j:b"]],
 "job":[["cob", "קלח תירס", "L:j:c"], ["jog", "לרוץ בקלות", "L:b:g"]],
 "jog":[["dog", "כלב", "L:j:d"]],
 "join":[["joan", "ג׳ואן", "V:i:a"], ["coin", "מטבע", "L:j:c"], ["joint", "מפרק", "E2:t"]],
 "joke":[["poke", "לתקוע אצבע, לדחוף", "L:j:p"], ["woke", "התעורר", "L:j:w"], ["yoke", "עול", "L:j:y"]],
 "joy":[["jay", "ג׳אי (ציפור)", "V:o:a"], ["boy", "ילד, בן", "L:j:b"], ["job", "עבודה", "L:y:b"]],
 "judge":[["budge", "לזוז קצת", "L:j:b"], ["fudge", "פאדג׳ (ממתק שוקולד רך)", "L:j:f"], ["nudge", "דחיפה קלה במרפק", "L:j:n"]],
 "jug":[["bug", "חרק", "L:j:b"]],
 "jump":[["dump", "מזבלה", "L:j:d"], ["pump", "משאבה", "L:j:p"], ["bump", "בליטה, מכה קלה", "L:j:b"]],
 "jumped":[["jump", "לקפוץ", "F"], ["jumps", "קופץ", "D"]],
 "jumping":[["camping", "קמפינג, מחנאות", "M"]],
 "jungle":[["juggle", "ללהטט", "L:n:g"], ["jumble", "ערבוביה", "M"]],
 "junk":[["dunk", "לטבול", "L:j:d"], ["bunk", "מיטת קומתיים", "L:j:b"], ["hunk", "נתח גדול", "L:j:h"]],
 "keen":[["knee", "ברך", "A"], ["keep", "לשמור", "L:n:p"], ["seen", "נראה", "L:k:s"]],
 "keep":[["peek", "להציץ", "A"], ["deep", "עמוק", "L:k:d"], ["keen", "להוט", "L:p:n"]],
 "keg":[["leg", "רגל", "L:k:l"], ["peg", "יתד", "L:k:p"], ["beg", "להתחנן", "L:k:b"]],
 "kick":[["lick", "ללקק", "L:k:l"], ["pick", "לבחור", "L:k:p"], ["sick", "חולה", "L:k:s"]],
 "kicked":[["licked", "ליקק", "L:k:l"], ["picked", "בחר, קטף", "L:k:p"]],
 "kicking":[["licking", "מלקק", "L:k:l"], ["picking", "קוטף", "L:k:p"]],
 "kid":[["lid", "מכסה", "L:k:l"], ["aid", "עזרה", "L:k:a"]],
 "kilo":[["silo", "ממגורה", "L:k:s"]],
 "kind":[["find", "למצוא", "L:k:f"], ["king", "מלך", "L:d:g"], ["mind", "מוח, דעת", "L:k:m"]],
 "kindly":[["windy", "סוער, עם רוח", "D"], ["kind", "נחמד, סוג", "F"]],
 "king":[["ring", "טבעת. גם: לצלצל", "L:k:r"], ["sing", "לשיר", "L:k:s"], ["wing", "כנף", "L:k:w"]],
 "kiss":[["miss", "להתגעגע, להחטיא", "L:k:m"], ["hiss", "לנשוף, לשרוק כמו נחש", "L:k:h"], ["kids", "ילדים", "L:s:d"]],
 "kisses":[["dishes", "צלחות", "M"], ["wishes", "משאלות", "M"]],
 "kit":[["kid", "ילד", "L:t:d"], ["sit", "לשבת", "L:k:s"]],
 "kite":[["bite", "לנשוך", "L:k:b"], ["kits", "ערכות", "L:e:s"]],
 "kitten":[["bitten", "ננשך", "L:k:b"], ["mitten", "כפפה בלי אצבעות", "L:k:m"]],
 "knack":[["knock", "לדפוק", "V:a:o"], ["snack", "חטיף", "L:k:s"]],
 "knee":[["keen", "להוט", "A"], ["kneel", "לכרוע ברך", "E2:l"], ["knew", "ידע", "L:e:w"]],
 "kneel":[["knee", "ברך", "E1:l"]],
 "knife":[["kite", "עפיפון", "D"], ["knee", "ברך", "D"]],
 "knight":[["night", "לילה", "H"]],
 "knit":[["knot", "קשר", "V:i:o"], ["kit", "ערכה", "E1:n"]],
 "knock":[["knack", "כישרון, טריק", "V:o:a"]],
 "knot":[["not", "לא", "H"], ["knit", "לסרוג", "V:o:i"], ["know", "לדעת", "L:t:w"]],
 "know":[["no", "לא", "H"], ["now", "עכשיו", "H"], ["knew", "ידע", "V:o:e"]],
 "lab":[["lad", "נער", "L:b:d"], ["tab", "לשונית", "L:l:t"], ["lay", "להניח", "L:b:y"]],
 "lad":[["lab", "מעבדה", "L:d:b"]],
 "lake":[["like", "לאהוב. גם: כמו", "V:a:i"], ["bake", "לאפות", "L:l:b"], ["cake", "עוגה", "L:l:c"]],
 "lamb":[["balm", "בלסם", "A"], ["lamp", "מנורה", "L:b:p"], ["lab", "מעבדה", "E1:m"]],
 "lamp":[["palm", "כף יד. גם: דקל", "A"], ["lump", "גוש", "V:a:u"]],
 "landed":[["planned", "תכנן", "D"], ["wander", "לשוטט", "M"]],
 "lash":[["lush", "שופע, ירוק ועשיר", "V:a:u"], ["cash", "מזומן", "L:l:c"], ["dash", "ריצה מהירה. גם: קו מפריד", "L:l:d"]],
 "latch":[["catch", "לתפוס", "L:l:c"], ["hatch", "לבקוע", "L:l:h"], ["match", "גפרור, משחק", "L:l:m"]],
 "laugh":[["latch", "בריח", "M"]],
 "launch":[["lunch", "ארוחת צהריים", "E1:a"]],
 "lay":[["bay", "מפרץ", "L:l:b"], ["day", "יום", "L:l:d"], ["hay", "חציר", "L:l:h"]],
 "leaf":[["loaf", "כיכר לחם", "V:e:o"], ["lean", "רזה", "L:f:n"], ["deaf", "חירש", "L:l:d"]],
 "lean":[["lane", "נתיב, סמטה", "A"], ["loan", "הלוואה", "V:e:o"], ["leaf", "עלה", "L:n:f"]],
 "leather":[["feather", "נוצה", "L:l:f"], ["weather", "מזג אוויר", "L:l:w"]],
 "lecture":[["feature", "מאפיין", "M"], ["picture", "תמונה", "M"]],
 "led":[["bed", "מיטה", "L:l:b"]],
 "leg":[["keg", "חבית קטנה", "L:l:k"]],
 "lemon":[["melon", "מלון", "A"], ["learn", "ללמוד", "M"]],
 "lesson":[["lemon", "לימון", "D"]],
 "lick":[["luck", "מזל", "V:i:u"]],
 "lid":[["kid", "ילד", "L:l:k"]],
 "lie":[["lee", "לי", "V:i:e"], ["lid", "מכסה", "L:e:d"], ["pie", "פשטידה", "L:l:p"]],
 "lied":[["led", "הוביל", "E1:i"], ["lid", "מכסה", "E1:e"], ["died", "מת", "L:l:d"]],
 "lift":[["left", "השאיר. גם: שמאל", "V:i:e"], ["gift", "מתנה", "L:l:g"], ["life", "חיים", "L:t:e"]],
 "light":[["fight", "קרב", "L:l:f"], ["might", "אולי, כוח", "L:l:m"]],
 "line":[["lane", "נתיב, סמטה", "V:i:a"], ["lone", "בודד", "V:i:o"], ["nine", "תשע", "L:l:n"]],
 "little":[["bottle", "בקבוק", "M"], ["cattle", "בקר", "M"]],
 "live":[["love", "אהבה, לאהוב", "V:i:o"], ["five", "חמש", "L:l:f"], ["give", "לתת", "L:l:g"]],
 "load":[["loud", "רועש, חזק", "V:a:u"], ["loaf", "כיכר לחם", "L:d:f"], ["loan", "הלוואה", "L:d:n"]],
 "loaf":[["foal", "סייח", "A"], ["leaf", "עלה", "V:o:e"], ["load", "משא", "L:f:d"]],
 "loan":[["lone", "בודד", "H"], ["lean", "רזה", "V:o:e"], ["load", "משא", "L:n:d"]],
 "lock":[["luck", "מזל", "V:o:u"]],
 "log":[["dog", "כלב", "L:l:d"]],
 "long":[["lung", "ריאה", "V:o:u"], ["song", "שיר", "L:l:s"], ["log", "בול עץ", "E1:n"]],
 "longer":[["louder", "רועש יותר", "M"]],
 "longest":[["loudest", "הכי רועש", "M"]],
 "look":[["book", "ספר", "L:l:b"], ["cook", "לבשל, טבח", "L:l:c"]],
 "loop":[["pool", "בריכה", "A"], ["polo", "פולו (משחק)", "A"], ["hoop", "חישוק", "L:l:h"]],
 "lot":[["cot", "מיטת תינוק", "L:l:c"]],
 "lotion":[["motion", "תנועה", "L:l:m"], ["potion", "שיקוי", "L:l:p"], ["notion", "רעיון, מושג", "L:l:n"]],
 "loud":[["load", "משא", "V:u:a"], ["cloud", "ענן", "E2:c"], ["lord", "אדון", "L:u:r"]],
 "loudly":[["boldly", "באומץ", "M"], ["loud", "רועש, חזק", "F"]],
 "love":[["live", "לגור, לחיות", "V:o:i"], ["move", "לזוז", "L:l:m"], ["dove", "יונה", "L:l:d"]],
 "luck":[["lick", "ללקק", "V:u:i"], ["lock", "מנעול", "V:u:o"]],
 "lucky":[["lumpy", "גבשושי", "M"]],
 "lunches":[["benches", "ספסלים", "M"], ["inches", "אינצ׳ים (יחידת אורך)", "D"]],
 "lung":[["long", "ארוך", "V:u:o"], ["hung", "תלה", "L:l:h"], ["rung", "שלב בסולם", "L:l:r"]],
 "made":[["mode", "מצב", "V:a:o"], ["fade", "לדעוך", "L:m:f"]],
 "magnet":[["market", "שוק", "M"]],
 "mail":[["hail", "ברד", "L:m:h"], ["jail", "כלא", "L:m:j"], ["main", "ראשי", "L:l:n"]],
 "main":[["mane", "רעמה", "H"], ["mail", "דואר", "L:n:l"], ["pain", "כאב", "L:m:p"]],
 "many":[["any", "כלשהו, בכלל", "E1:m"], ["may", "אולי, מותר", "E1:n"], ["mane", "רעמה", "L:y:e"]],
 "map":[["cap", "כובע מצחייה", "L:m:c"], ["gap", "רווח", "L:m:g"]],
 "maps":[["mass", "המון", "L:p:s"], ["naps", "נמנם", "L:m:n"]],
 "market":[["magnet", "מגנט", "M"]],
 "mash":[["sham", "העמדת פנים", "A"]],
 "mask":[["mash", "למעוך", "L:k:h"], ["mass", "המון", "L:k:s"], ["mark", "סימן", "L:s:r"]],
 "mass":[["mess", "בלגן", "V:a:e"], ["miss", "להתגעגע, להחטיא", "V:a:i"], ["moss", "טחב", "V:a:o"]],
 "match":[["catch", "לתפוס", "L:m:c"], ["hatch", "לבקוע", "L:m:h"], ["latch", "בריח", "L:m:l"]],
 "math":[["moth", "עש", "V:a:o"]],
 "may":[["bay", "מפרץ", "L:m:b"], ["day", "יום", "L:m:d"], ["hay", "חציר", "L:m:h"]],
 "me":[["be", "להיות", "L:m:b"], ["he", "הוא", "L:m:h"], ["my", "שלי", "L:e:y"]],
 "mean":[["mane", "רעמה", "A"], ["moan", "לגנוח", "V:e:o"]],
 "meant":[["mean", "להתכוון", "E1:t"], ["meat", "בשר", "E1:n"], ["mount", "הר / לעלות על", "M"]],
 "meat":[["team", "קבוצה", "A"], ["mate", "חבר, בן זוג", "A"]],
 "meet":[["feet", "כפות רגליים", "L:m:f"]],
 "melted":[["mended", "תיקן", "M"]],
 "mention":[["motion", "תנועה", "D"], ["section", "חלק, קטע", "M"]],
 "menu":[["mend", "לתקן", "L:u:d"], ["men", "גברים", "E1:u"]],
 "mess":[["mass", "המון", "V:e:a"]],
 "message":[["passage", "מעבר, קטע", "M"]],
 "messy":[["mass", "המון", "D"], ["miss", "להתגעגע, להחטיא", "D"]],
 "mice":[["nice", "נחמד", "L:m:n"], ["rice", "אורז", "L:m:r"], ["ice", "קרח", "E1:m"]],
 "middle":[["muddle", "בלבול", "V:i:u"], ["fiddle", "כינור", "L:m:f"], ["riddle", "חידה", "L:m:r"]],
 "might":[["fight", "קרב", "L:m:f"], ["light", "אור", "L:m:l"], ["night", "לילה", "L:m:n"]],
 "mighty":[["eighty", "שמונים", "L:m:e"]],
 "mild":[["milk", "חלב", "L:d:k"], ["mind", "מוח, דעת", "L:l:n"], ["wild", "פראי", "L:m:w"]],
 "milk":[["mild", "עדין, מתון", "L:k:d"], ["mile", "מייל (1.6 ק״מ)", "L:k:e"], ["mill", "טחנה", "L:k:l"]],
 "mind":[["mend", "לתקן", "V:i:e"], ["find", "למצוא", "L:m:f"], ["kind", "נחמד, סוג", "L:m:k"]],
 "miss":[["mass", "המון", "V:i:a"]],
 "mission":[["mansion", "אחוזה", "M"]],
 "mix":[["fix", "לתקן", "L:m:f"], ["six", "שש", "L:m:s"], ["mid", "אמצע", "L:x:d"]],
 "mixture":[["picture", "תמונה", "M"]],
 "moan":[["mean", "להתכוון", "V:o:e"], ["moon", "ירח", "V:a:o"], ["loan", "הלוואה", "L:m:l"]],
 "moist":[["hoist", "להרים", "L:m:h"], ["joist", "קורה", "L:m:j"], ["mist", "ערפל קל", "E1:o"]],
 "moment":[["women", "נשים", "D"], ["comet", "שביט", "D"]],
 "moon":[["moan", "לגנוח", "V:o:a"], ["noon", "צהריים", "L:m:n"], ["soon", "בקרוב", "L:m:s"]],
 "mop":[["hop", "לקפץ", "L:m:h"], ["top", "למעלה, סביבון", "L:m:t"]],
 "moth":[["math", "מתמטיקה", "V:o:a"], ["mouth", "פה", "E2:u"], ["month", "חודש", "E2:n"]],
 "motion":[["lotion", "קרם גוף", "L:m:l"], ["potion", "שיקוי", "L:m:p"], ["notion", "רעיון, מושג", "L:m:n"]],
 "mouse":[["moose", "אייל (מוס)", "V:u:o"], ["house", "בית", "L:m:h"], ["muse", "מוזה, השראה", "E1:o"]],
 "mouth":[["south", "דרום", "L:m:s"], ["moth", "עש", "E1:u"], ["month", "חודש", "L:u:n"]],
 "move":[["love", "אהבה, לאהוב", "L:m:l"], ["dove", "יונה", "L:m:d"], ["mode", "מצב", "L:v:d"]],
 "much":[["chum", "חבר טוב", "A"], ["ouch", "איי!", "L:m:o"], ["muck", "בוץ, לכלוך", "L:h:k"]],
 "mud":[["mid", "אמצע", "V:u:i"], ["bud", "ניצן", "L:m:b"]],
 "muddy":[["musty", "מעופש", "M"]],
 "mug":[["gum", "מסטיק", "A"], ["bug", "חרק", "L:m:b"]],
 "mule":[["mile", "מייל (1.6 ק״מ)", "V:u:i"], ["mole", "חפרפרת", "V:u:o"], ["mute", "שקט, בלי קול", "L:l:t"]],
 "music":[["magic", "קסם", "M"]],
 "mute":[["mate", "חבר, בן זוג", "V:u:a"], ["cute", "חמוד", "L:m:c"], ["mule", "פרד", "L:t:l"]],
 "my":[["by", "ליד, על ידי", "L:m:b"], ["me", "אותי, לי", "L:y:e"], ["may", "אולי, מותר", "E2:a"]],
 "nail":[["hail", "ברד", "L:n:h"], ["jail", "כלא", "L:n:j"], ["mail", "דואר", "L:n:m"]],
 "name":[["mean", "להתכוון", "A"], ["mane", "רעמה", "A"], ["game", "משחק", "L:n:g"]],
 "nap":[["pan", "מחבת", "A"], ["cap", "כובע מצחייה", "L:n:c"]],
 "nation":[["notion", "רעיון, מושג", "V:a:o"], ["ration", "מנה קצובה", "L:n:r"]],
 "nature":[["future", "עתיד", "M"], ["capture", "ללכוד", "D"]],
 "neat":[["meat", "בשר", "L:n:m"], ["seat", "מושב", "L:n:s"], ["eat", "לאכול", "E1:n"]],
 "neck":[["deck", "סיפון של ספינה", "L:n:d"], ["peck", "לנקר", "L:n:p"]],
 "need":[["seed", "זרע", "L:n:s"], ["feed", "להאכיל", "L:n:f"], ["heed", "לשים לב, להקשיב", "L:n:h"]],
 "needed":[["need", "צריך", "F"], ["mended", "תיקן", "M"]],
 "neigh":[["weigh", "לשקול", "L:n:w"], ["nigh", "קרוב", "E1:e"]],
 "nerve":[["never", "אף פעם", "A"]],
 "nest":[["nets", "רשתות", "A"], ["best", "הכי טוב", "L:n:b"], ["neat", "מסודר", "L:s:a"]],
 "net":[["ten", "עשר", "A"]],
 "new":[["knew", "ידע", "H"], ["now", "עכשיו", "V:e:o"], ["dew", "טל", "L:n:d"]],
 "nice":[["mice", "עכברים", "L:n:m"], ["nine", "תשע", "L:c:n"], ["rice", "אורז", "L:n:r"]],
 "night":[["knight", "אביר", "H"], ["thing", "דבר", "A"], ["fight", "קרב", "L:n:f"]],
 "nine":[["none", "אף אחד, כלום", "V:i:o"], ["line", "קו, שורה", "L:n:l"], ["nice", "נחמד", "L:n:c"]],
 "no":[["on", "על", "H"], ["know", "לדעת", "H"], ["do", "לעשות", "L:n:d"]],
 "nod":[["don", "דון", "A"], ["cod", "דג בקלה", "L:n:c"], ["pod", "תרמיל של אפונה", "L:n:p"]],
 "noise":[["nose", "אף", "E1:i"], ["noisy", "רעשן", "L:e:y"], ["nurse", "אחות (רפואית)", "M"]],
 "none":[["nine", "תשע", "V:o:i"], ["bone", "עצם", "L:n:b"], ["cone", "גביע, קונוס", "L:n:c"]],
 "noodle":[["doodle", "דודל, שם. גם: קשקוש", "L:n:d"], ["poodle", "פודל", "L:n:p"], ["needle", "מחט", "M"]],
 "nook":[["book", "ספר", "L:n:b"], ["cook", "לבשל, טבח", "L:n:c"], ["hook", "קרס", "L:n:h"]],
 "noon":[["moon", "ירח", "L:n:m"], ["nook", "פינה", "L:n:k"], ["soon", "בקרוב", "L:n:s"]],
 "north":[["thorn", "קוץ", "A"], ["worth", "שווה", "L:n:w"], ["notch", "חריץ", "M"]],
 "nose":[["hose", "צינור השקיה", "L:n:h"], ["note", "פתק", "L:s:t"], ["rose", "ורד", "L:n:r"]],
 "note":[["tone", "טון", "A"], ["nose", "אף", "L:t:s"]],
 "now":[["know", "לדעת", "H"], ["new", "חדש", "V:o:e"], ["cow", "פרה", "L:n:c"]],
 "nurse":[["purse", "ארנק", "L:n:p"], ["noise", "רעש", "M"], ["nudge", "דחיפה קלה במרפק", "M"]],
 "nut":[["gut", "בטן, תחושת בטן", "L:n:g"]],
 "oak":[["oat", "שיבולת שועל", "L:k:t"], ["yak", "יאק (שור שעיר)", "L:o:y"], ["soak", "להשרות", "E2:s"]],
 "oat":[["eat", "לאכול", "V:o:e"], ["out", "בחוץ, החוצה", "V:a:u"], ["cat", "חתול", "L:o:c"]],
 "ocean":[["lean", "רזה", "D"], ["mean", "להתכוון", "D"]],
 "of":[["off", "כבוי", "H"], ["if", "אם", "V:o:i"], ["on", "על", "L:f:n"]],
 "off":[["of", "של", "H"]],
 "often":[["open", "לפתוח, פתוח", "D"], ["softer", "רך יותר", "D"]],
 "oil":[["owl", "ינשוף", "L:i:w"], ["boil", "להרתיח", "E2:b"], ["foil", "נייר כסף", "E2:f"]],
 "on":[["no", "לא", "H"], ["in", "בתוך", "V:o:i"], ["ox", "שור", "L:n:x"]],
 "once":[["cone", "גביע, קונוס", "A"], ["one", "אחד", "E1:c"]],
 "one":[["on", "על", "E1:e"], ["bone", "עצם", "E2:b"], ["cone", "גביע, קונוס", "E2:c"]],
 "oops":[["hops", "מקפץ", "L:o:h"], ["pops", "קופץ, מופיע פתאום", "L:o:p"]],
 "open":[["pen", "עט", "E1:o"]],
 "opened":[["speed", "מהירות", "D"], ["open", "לפתוח, פתוח", "F"]],
 "or":[["of", "של", "L:r:f"], ["on", "על", "L:r:n"], ["ox", "שור", "L:r:x"]],
 "orbit":[["habit", "הרגל", "M"]],
 "other":[["mother", "אמא", "E2:m"], ["older", "מבוגר יותר", "M"]],
 "ouch":[["much", "הרבה", "L:o:m"], ["such", "כזה, איזה", "L:o:s"], ["couch", "ספה", "E2:c"]],
 "out":[["oat", "שיבולת שועל", "V:u:a"], ["gut", "בטן, תחושת בטן", "L:o:g"], ["nut", "אגוז", "L:o:n"]],
 "owl":[["low", "נמוך", "A"], ["oil", "שמן", "L:w:i"], ["bowl", "קערה", "E2:b"]],
 "ox":[["on", "על", "L:x:n"], ["box", "קופסה", "E2:b"], ["fox", "שועל", "E2:f"]],
 "pack":[["peck", "לנקר", "V:a:e"], ["pick", "לבחור", "V:a:i"], ["puck", "דיסקית הוקי", "V:a:u"]],
 "package":[["passage", "מעבר, קטע", "M"]],
 "page":[["cage", "כלוב", "L:p:c"], ["pace", "קצב", "L:g:c"], ["pale", "חיוור", "L:g:l"]],
 "pain":[["pane", "זגוגית", "H"]],
 "paint":[["point", "נקודה, להצביע", "V:a:o"], ["faint", "חלש, להתעלף", "L:p:f"], ["pain", "כאב", "E1:t"]],
 "painted":[["printed", "הדפיס", "L:a:r"], ["planted", "שתל", "M"]],
 "painting":[["waiting", "מחכה", "D"], ["pinning", "מצמיד בסיכה", "D"]],
 "pair":[["pear", "אגס", "H"], ["fair", "הוגן. גם: יריד", "L:p:f"], ["hair", "שיער", "L:p:h"]],
 "palm":[["lamp", "מנורה", "A"], ["calm", "רגוע", "L:p:c"], ["balm", "בלסם", "L:p:b"]],
 "panda":[["hand", "יד", "D"], ["pond", "בריכה, אגם קטן", "D"]],
 "paper":[["cape", "גלימה", "D"], ["page", "עמוד", "D"]],
 "park":[["perk", "הטבה", "V:a:e"], ["pork", "בשר חזיר", "V:a:o"], ["dark", "חשוך", "L:p:d"]],
 "patch":[["pitch", "מגרש. גם: לזרוק", "V:a:i"], ["catch", "לתפוס", "L:p:c"], ["hatch", "לבקוע", "L:p:h"]],
 "path":[["bath", "אמבטיה", "L:p:b"], ["math", "מתמטיקה", "L:p:m"], ["patch", "טלאי", "E2:c"]],
 "paw":[["pew", "ספסל", "V:a:e"], ["jaw", "לסת", "L:p:j"], ["pay", "לשלם", "L:w:y"]],
 "pay":[["yap", "לנבוח נביחה קטנה", "A"]],
 "pea":[["ape", "קוף גדול", "A"]],
 "peak":[["peek", "להציץ", "H"], ["beak", "מקור", "L:p:b"], ["pea", "אפונה", "E1:k"]],
 "pear":[["pair", "זוג", "H"], ["bear", "דוב", "L:p:b"], ["peak", "פסגה", "L:r:k"]],
 "peck":[["pack", "לארוז", "V:e:a"], ["pick", "לבחור", "V:e:i"], ["puck", "דיסקית הוקי", "V:e:u"]],
 "peel":[["heel", "עקב", "L:p:h"], ["eel", "צלופח", "E1:p"], ["feel", "להרגיש", "L:p:f"]],
 "peg":[["keg", "חבית קטנה", "L:p:k"]],
 "penny":[["pens", "עטים", "D"], ["bunny", "ארנבון", "M"]],
 "pens":[["hens", "תרנגולות", "L:p:h"], ["pets", "מלטף. גם: חיות מחמד", "L:n:t"]],
 "people":[["purple", "סגול", "M"]],
 "phase":[["shape", "צורה", "A"], ["phrase", "ביטוי", "E2:r"], ["phone", "טלפון", "M"]],
 "phew":[["chew", "ללעוס", "L:p:c"], ["pew", "ספסל", "E1:h"]],
 "phone":[["plane", "מטוס", "M"], ["prune", "שזיף מיובש", "M"], ["phase", "שלב", "M"]],
 "photo":[["phone", "טלפון", "M"], ["hobo", "נווד", "D"]],
 "phrase":[["phase", "שלב", "E1:r"], ["praise", "לשבח", "M"], ["please", "בבקשה", "M"]],
 "pick":[["pack", "לארוז", "V:i:a"], ["peck", "לנקר", "V:i:e"], ["puck", "דיסקית הוקי", "V:i:u"]],
 "pickle":[["tickle", "לדגדג", "L:p:t"]],
 "picture":[["pasture", "מרעה", "M"], ["posture", "יציבה", "M"]],
 "pie":[["lie", "לשקר, לשכב", "L:p:l"]],
 "pies":[["ties", "עניבות", "L:p:t"], ["pigs", "חזירים", "L:e:g"], ["dies", "מת, מתה (עכשיו)", "L:p:d"]],
 "pig":[["big", "גדול", "L:p:b"]],
 "pigs":[["pies", "פשטידות", "L:g:e"], ["digs", "חופר", "L:p:d"], ["wigs", "פאות", "L:p:w"]],
 "pillow":[["yellow", "צהוב", "M"], ["pilot", "טייס", "D"]],
 "pilot":[["kilo", "קילו", "D"], ["pillow", "כרית", "D"]],
 "pine":[["pane", "זגוגית", "V:i:a"], ["line", "קו, שורה", "L:p:l"]],
 "pink":[["pick", "לבחור", "L:n:c"], ["sink", "כיור. גם: לשקוע", "L:p:s"], ["wink", "קריצה", "L:p:w"]],
 "pizza":[["fizz", "תסיסה", "D"], ["fizzy", "מוגז", "M"]],
 "plain":[["plane", "מטוס", "H"], ["pain", "כאב", "E1:l"], ["plan", "תוכנית", "E1:i"]],
 "plan":[["plant", "צמח", "E2:t"], ["play", "לשחק", "L:n:y"]],
 "plane":[["plain", "פשוט, מישור", "H"], ["panel", "לוח / צוות שופטים", "A"]],
 "planet":[["plane", "מטוס", "E1:t"], ["plant", "צמח", "E1:e"]],
 "planned":[["planted", "שתל", "L:n:t"]],
 "plant":[["plan", "תוכנית", "E1:t"], ["plane", "מטוס", "L:t:e"], ["planet", "כוכב לכת", "E2:e"]],
 "plastic":[["elastic", "גומי, גמיש", "L:p:e"]],
 "play":[["ploy", "תכסיס", "V:a:o"], ["clay", "חימר", "L:p:c"], ["plan", "תוכנית", "L:y:n"]],
 "played":[["plane", "מטוס", "D"], ["planned", "תכנן", "D"]],
 "playing":[["flying", "עף", "D"], ["planning", "מתכנן", "D"]],
 "plum":[["plumb", "אנך / ישר בדיוק", "H"], ["lump", "גוש", "A"], ["plume", "נוצה", "E2:e"]],
 "plume":[["plum", "שזיף", "E1:e"], ["plumb", "אנך / ישר בדיוק", "L:e:b"], ["plump", "שמנמן", "L:e:p"]],
 "ply":[["fly", "לעוף. גם: זבוב", "L:p:f"], ["pay", "לשלם", "L:l:a"], ["pry", "לחטט", "L:l:r"]],
 "pocket":[["packet", "חבילה קטנה", "V:o:a"], ["rocket", "טיל", "L:p:r"], ["locket", "תליון נפתח", "L:p:l"]],
 "pod":[["pad", "פנקס", "V:o:a"], ["cod", "דג בקלה", "L:p:c"], ["nod", "להנהן", "L:p:n"]],
 "point":[["paint", "לצבוע", "V:o:a"], ["joint", "מפרק", "L:p:j"], ["plant", "צמח", "M"]],
 "police":[["voice", "קול", "D"], ["place", "מקום. גם: לשים", "D"]],
 "pond":[["pod", "תרמיל של אפונה", "E1:n"], ["pong", "ריח רע", "L:d:g"], ["pony", "פוני", "L:d:y"]],
 "pool":[["loop", "לולאה", "A"], ["polo", "פולו (משחק)", "A"]],
 "porch":[["perch", "לעמוד על ענף", "V:o:e"], ["torch", "לפיד, פנס", "L:p:t"], ["patch", "טלאי", "M"]],
 "portion":[["potion", "שיקוי", "E1:r"]],
 "potato":[["tomato", "עגבנייה", "M"], ["rotate", "לסובב", "M"]],
 "potion":[["lotion", "קרם גוף", "L:p:l"], ["motion", "תנועה", "L:p:m"], ["portion", "מנה", "E2:r"]],
 "praise":[["phrase", "ביטוי", "M"]],
 "pray":[["gray", "אפור", "L:p:g"], ["play", "לשחק", "L:r:l"], ["tray", "מגש", "L:p:t"]],
 "printed":[["painted", "צבע, צייר", "L:r:a"], ["planted", "שתל", "M"]],
 "prize":[["price", "מחיר", "L:z:c"], ["prune", "שזיף מיובש", "M"]],
 "prune":[["phone", "טלפון", "M"], ["plane", "מטוס", "M"], ["prize", "פרס", "M"]],
 "pry":[["cry", "לבכות", "L:p:c"], ["dry", "יבש", "L:p:d"], ["fry", "לטגן", "L:p:f"]],
 "puddle":[["cuddle", "להתכרבל, לחבק", "L:p:c"], ["huddle", "להצטופף", "L:p:h"], ["muddle", "בלבול", "L:p:m"]],
 "puff":[["cuff", "שרוול, חפת", "L:p:c"], ["huff", "לנשוף", "L:p:h"]],
 "pump":[["dump", "מזבלה", "L:p:d"], ["jump", "לקפוץ", "L:p:j"], ["bump", "בליטה, מכה קלה", "L:p:b"]],
 "puppy":[["pump", "משאבה", "D"], ["happy", "שמח", "M"]],
 "purple":[["puddle", "שלולית", "M"], ["puzzle", "פאזל", "M"], ["people", "אנשים", "M"]],
 "purse":[["nurse", "אחות (רפואית)", "L:p:n"], ["phase", "שלב", "M"], ["pause", "לעצור רגע", "M"]],
 "pushed":[["rushed", "מיהר", "L:p:r"]],
 "puzzle":[["puddle", "שלולית", "M"], ["purple", "סגול", "M"]],
 "queen":[["keen", "להוט", "D"], ["green", "ירוק", "M"]],
 "quicker":[["quickly", "מהר", "M"], ["thicker", "עבה יותר", "M"]],
 "quickest":[["quicker", "זריז יותר", "D"], ["thickest", "הכי עבה", "M"]],
 "quickly":[["quicker", "זריז יותר", "M"]],
 "quote":[["cute", "חמוד", "D"], ["mute", "שקט, בלי קול", "D"]],
 "rabbit":[["habit", "הרגל", "D"]],
 "race":[["care", "אכפתיות, לדאוג", "A"], ["rice", "אורז", "V:a:i"], ["face", "פנים", "L:r:f"]],
 "rack":[["rock", "סלע", "V:a:o"], ["back", "גב, אחורה", "L:r:b"], ["pack", "לארוז", "L:r:p"]],
 "radio":[["rain", "גשם", "D"], ["redo", "לעשות שוב", "D"]],
 "rag":[["bag", "תיק", "L:r:b"]],
 "rain":[["main", "ראשי", "L:r:m"], ["pain", "כאב", "L:r:p"]],
 "rained":[["racked", "עינה / סידר על מדף", "M"]],
 "ram":[["arm", "זרוע", "A"]],
 "rank":[["rink", "רחבת החלקה", "V:a:i"], ["bank", "בנק", "L:r:b"], ["rack", "מדף", "L:n:c"]],
 "rash":[["rush", "למהר", "V:a:u"], ["cash", "מזומן", "L:r:c"], ["dash", "ריצה מהירה. גם: קו מפריד", "L:r:d"]],
 "ray":[["bay", "מפרץ", "L:r:b"], ["day", "יום", "L:r:d"], ["hay", "חציר", "L:r:h"]],
 "reading":[["resting", "נח", "M"]],
 "ready":[["relay", "מרוץ שליחים / להעביר הלאה", "M"], ["repay", "להחזיר חוב", "M"]],
 "redo":[["rode", "רכב", "A"], ["red", "אדום", "E1:o"]],
 "refill":[["retell", "לספר שוב", "M"]],
 "reheat":[["repeat", "לחזור", "L:h:p"]],
 "reload":[["relay", "מרוץ שליחים / להעביר הלאה", "D"], ["refold", "לקפל שוב", "M"]],
 "remember":[["december", "דצמבר", "M"]],
 "remind":[["rewind", "להחזיר אחורה", "L:m:w"]],
 "repaint":[["repair", "לתקן", "D"]],
 "repeat":[["reheat", "לחמם שוב", "L:p:h"]],
 "replay":[["relay", "מרוץ שליחים / להעביר הלאה", "E1:p"], ["repay", "להחזיר חוב", "E1:l"]],
 "rested":[["desert", "מדבר", "A"], ["rented", "שכר", "L:s:n"]],
 "resting":[["reading", "קורא", "M"]],
 "retell":[["refill", "למלא שוב", "M"]],
 "reuse":[["rose", "ורד", "D"], ["rude", "גס רוח", "D"]],
 "rib":[["bib", "סינר תינוק", "L:r:b"]],
 "rice":[["race", "מרוץ", "V:i:a"], ["mice", "עכברים", "L:r:m"], ["nice", "נחמד", "L:r:n"]],
 "rich":[["rice", "אורז", "L:h:e"]],
 "ride":[["rude", "גס רוח", "V:i:u"], ["rode", "רכב", "V:i:o"]],
 "right":[["write", "לכתוב", "H"], ["fight", "קרב", "L:r:f"], ["light", "אור", "L:r:l"]],
 "ring":[["wring", "לסחוט", "H"], ["grin", "חיוך רחב", "A"], ["rang", "צלצל", "V:i:a"]],
 "ringing":[["singing", "שר", "L:r:s"], ["raining", "יורד גשם", "M"]],
 "river":[["five", "חמש", "D"], ["give", "לתת", "D"]],
 "road":[["rode", "רכב", "H"], ["read", "לקרוא", "V:o:e"]],
 "roast":[["coast", "חוף", "L:r:c"], ["toast", "טוסט", "L:r:t"], ["robot", "רובוט", "M"]],
 "robe":[["rope", "חבל", "L:b:p"], ["rose", "ורד", "L:b:s"]],
 "robot":[["root", "שורש", "E1:b"], ["roast", "לצלות, צלי", "M"]],
 "rock":[["cork", "פקק שעם", "A"], ["rack", "מדף", "V:o:a"], ["dock", "רציף", "L:r:d"]],
 "rocket":[["racket", "מחבט / רעש", "V:o:a"], ["pocket", "כיס", "L:r:p"], ["locket", "תליון נפתח", "L:r:l"]],
 "roof":[["hoof", "פרסה", "L:r:h"], ["room", "חדר", "L:f:m"], ["woof", "נביחה", "L:r:w"]],
 "room":[["roam", "לשוטט", "V:o:a"], ["boom", "בום", "L:r:b"], ["roof", "גג", "L:m:f"]],
 "rope":[["ripe", "בשל", "V:o:i"], ["hope", "תקווה", "L:r:h"], ["robe", "חלוק", "L:p:b"]],
 "rose":[["sore", "כואב", "A"], ["hose", "צינור השקיה", "L:r:h"], ["nose", "אף", "L:r:n"]],
 "rough":[["cough", "להשתעל", "L:r:c"], ["tough", "קשה, קשוח", "L:r:t"]],
 "round":[["sound", "צליל", "L:r:s"], ["bound", "קשור. גם: קפיצה", "L:r:b"], ["found", "מצא", "L:r:f"]],
 "rude":[["ride", "לרכוב", "V:u:i"], ["rode", "רכב", "V:u:o"], ["rule", "חוק", "L:d:l"]],
 "rug":[["bug", "חרק", "L:r:b"]],
 "rule":[["role", "תפקיד", "V:u:o"], ["mule", "פרד", "L:r:m"], ["rude", "גס רוח", "L:l:d"]],
 "run":[["ran", "רץ", "V:u:a"], ["bun", "לחמנייה", "L:r:b"], ["rug", "שטיח", "L:n:g"]],
 "running":[["raining", "יורד גשם", "M"]],
 "rush":[["rash", "פריחה בעור", "V:u:a"], ["bush", "שיח", "L:r:b"], ["hush", "ששש, שקט", "L:r:h"]],
 "sack":[["back", "גב, אחורה", "L:s:b"]],
 "sad":[["lad", "נער", "L:s:l"]],
 "sadder":[["dreads", "חושש מאוד", "A"], ["spider", "עכביש", "M"]],
 "sadly":[["badly", "רע", "L:s:b"], ["madly", "בטירוף", "L:s:m"], ["silly", "טיפשי, מצחיק", "M"]],
 "safe":[["sage", "מרווה. גם: חכם", "L:f:g"], ["sale", "מכירה, מבצע", "L:f:l"], ["same", "אותו דבר", "L:f:m"]],
 "said":[["sail", "להפליג", "L:d:l"], ["sand", "חול", "L:i:n"]],
 "sail":[["sale", "מכירה, מבצע", "H"], ["soil", "אדמה", "V:a:o"], ["hail", "ברד", "L:s:h"]],
 "salad":[["squad", "חוליה, קבוצה", "M"]],
 "salmon":[["saloon", "סלון, מסבאה", "L:m:o"]],
 "sand":[["send", "לשלוח", "V:a:e"], ["hand", "יד", "L:s:h"], ["said", "אמר", "L:n:i"]],
 "sauce":[["cause", "סיבה, לגרום", "A"], ["slice", "פרוסה", "M"], ["spice", "תבלין. גם: שם", "M"]],
 "sausage":[["passage", "מעבר, קטע", "M"]],
 "saw":[["was", "היה", "H"], ["jaw", "לסת", "L:s:j"], ["paw", "כף רגל של חיה", "L:s:p"]],
 "say":[["soy", "סויה", "V:a:o"], ["bay", "מפרץ", "L:s:b"], ["day", "יום", "L:s:d"]],
 "says":[["days", "ימים", "L:s:d"], ["bays", "מפרצים", "L:s:b"], ["jays", "עורבנים (ציפורים)", "L:s:j"]],
 "scare":[["scarf", "צעיף", "L:e:f"], ["share", "לחלוק, לשתף", "L:c:h"], ["spare", "פנוי, רזרבי", "L:c:p"]],
 "scarf":[["scare", "להפחיד", "L:f:e"]],
 "school":[["shook", "ניער", "D"], ["shoot", "לירות, לצלם", "D"]],
 "scout":[["shout", "לצעוק", "L:c:h"], ["snout", "חוטם", "L:c:n"], ["spout", "פייה / זרם", "L:c:p"]],
 "scrap":[["strap", "רצועה", "L:c:t"], ["scoop", "כף גלידה", "M"]],
 "scratch":[["stretch", "מתיחה, להתמתח", "M"]],
 "screen":[["creek", "נחל", "D"], ["green", "ירוק", "D"]],
 "screw":[["crew", "צוות", "E1:s"], ["shrew", "חדף (חיה קטנה)", "L:c:h"], ["strew", "לפזר", "L:c:t"]],
 "script":[["scrap", "פיסה, שארית", "D"], ["strip", "פס, רצועה", "D"]],
 "scrub":[["scrum", "התגודדות (ברוגבי)", "L:b:m"], ["shrub", "שיח", "L:c:h"]],
 "sea":[["see", "לראות", "H"], ["pea", "אפונה", "L:s:p"], ["tea", "תה", "L:s:t"]],
 "seat":[["east", "מזרח", "A"], ["meat", "בשר", "L:s:m"]],
 "section":[["station", "תחנה", "M"]],
 "see":[["sea", "ים", "H"], ["sue", "סו, שם. גם: לתבוע", "V:e:u"], ["bee", "דבורה", "L:s:b"]],
 "seed":[["need", "צריך", "L:s:n"], ["seek", "לחפש", "L:d:k"], ["shed", "מחסן", "L:e:h"]],
 "seek":[["seed", "זרע", "L:k:d"], ["week", "שבוע", "L:s:w"], ["eek", "אוי!", "E1:s"]],
 "seven":[["even", "אפילו", "E1:s"], ["seen", "נראה", "E1:v"]],
 "shadow":[["shade", "צל", "D"], ["meadow", "אחו", "M"]],
 "shape":[["phase", "שלב", "A"], ["share", "לחלוק, לשתף", "L:p:r"], ["shade", "צל", "L:p:d"]],
 "share":[["hears", "שומע", "A"], ["shore", "חוף", "V:a:o"], ["scare", "להפחיד", "L:h:c"]],
 "shark":[["share", "לחלוק, לשתף", "L:k:e"], ["sharp", "חד", "L:k:p"], ["spark", "ניצוץ", "L:h:p"]],
 "sharp":[["share", "לחלוק, לשתף", "L:p:e"], ["shark", "כריש", "L:p:k"], ["harp", "נבל", "E1:s"]],
 "she":[["see", "לראות", "L:h:e"], ["shy", "ביישן", "L:e:y"], ["the", "ה- (הידיעה)", "L:s:t"]],
 "shed":[["shod", "נעול נעליים", "V:e:o"], ["seed", "זרע", "L:h:e"], ["sled", "מזחלת", "L:h:l"]],
 "sheep":[["sleep", "לישון", "L:h:l"], ["sheet", "סדין, דף", "L:p:t"]],
 "shelf":[["shell", "צדף", "L:f:l"]],
 "shell":[["shelf", "מדף", "L:l:f"], ["sell", "למכור", "E1:h"], ["shawl", "צעיף, רדיד", "M"]],
 "shift":[["shirt", "חולצה", "L:f:r"], ["shoot", "לירות, לצלם", "M"], ["short", "קצר", "M"]],
 "shin":[["shun", "להתרחק, להחרים", "V:i:u"], ["chin", "סנטר", "L:s:c"], ["ship", "ספינה", "L:n:p"]],
 "shine":[["shin", "שוק, החלק הקדמי של הרגל", "E1:e"], ["spine", "עמוד שדרה", "L:h:p"], ["shape", "צורה", "M"]],
 "shirt":[["short", "קצר", "V:i:o"], ["shift", "משמרת", "L:r:f"], ["skirt", "חצאית", "L:h:k"]],
 "shock":[["shack", "צריף", "V:o:a"], ["sock", "גרב", "E1:h"], ["shook", "ניער", "L:c:o"]],
 "shook":[["hooks", "קרסים", "A"], ["shock", "הלם", "L:o:c"], ["shoot", "לירות, לצלם", "L:k:t"]],
 "shoot":[["shout", "לצעוק", "V:o:u"], ["shook", "ניער", "L:t:k"], ["hoot", "הוו, צעקה של ינשוף", "E1:s"]],
 "shop":[["hops", "מקפץ", "A"], ["ship", "ספינה", "V:o:i"]],
 "shopping":[["hopping", "מקפץ", "E1:s"], ["skipping", "מדלג", "M"], ["shouting", "צועק", "M"]],
 "short":[["shirt", "חולצה", "V:o:i"], ["shoot", "לירות, לצלם", "L:r:o"]],
 "shorter":[["hotter", "חם יותר", "D"], ["softer", "רך יותר", "D"]],
 "shortest":[["shorter", "קצר יותר", "D"], ["softest", "הכי רך", "D"]],
 "should":[["could", "יכול היה", "D"], ["shout", "לצעוק", "D"]],
 "shout":[["south", "דרום", "A"], ["shoot", "לירות, לצלם", "V:u:o"], ["scout", "צופה", "L:h:c"]],
 "show":[["shop", "חנות", "L:w:p"], ["slow", "איטי", "L:h:l"], ["snow", "שלג", "L:h:n"]],
 "shred":[["shed", "מחסן", "E1:r"], ["shrew", "חדף (חיה קטנה)", "L:d:w"], ["speed", "מהירות", "M"]],
 "shrimp":[["strip", "פס, רצועה", "D"], ["shrink", "להתכווץ", "M"]],
 "shrink":[["shrunk", "התכווץ", "V:i:u"]],
 "shut":[["huts", "בקתות", "A"], ["thus", "לכן, כך", "A"], ["shot", "זריקה", "V:u:o"]],
 "shy":[["say", "להגיד", "L:h:a"], ["she", "היא", "L:y:e"], ["sky", "שמיים", "L:h:k"]],
 "sick":[["kick", "לבעוט", "L:s:k"]],
 "sigh":[["high", "גבוה", "L:s:h"], ["sight", "ראייה", "E2:t"], ["nigh", "קרוב", "L:s:n"]],
 "sight":[["fight", "קרב", "L:s:f"], ["light", "אור", "L:s:l"], ["might", "אולי, כוח", "L:s:m"]],
 "sill":[["sell", "למכור", "V:i:e"], ["fill", "למלא", "L:s:f"], ["hill", "גבעה", "L:s:h"]],
 "silly":[["sadly", "בעצב", "M"]],
 "simple":[["smile", "חיוך", "D"]],
 "sing":[["song", "שיר", "V:i:o"]],
 "singing":[["ringing", "מצלצל", "L:s:r"], ["sinking", "שוקע", "L:g:k"], ["sitting", "יושב", "M"]],
 "sink":[["skin", "עור", "A"]],
 "sitting":[["setting", "מסגרת, תפאורה / שוקע", "V:i:e"], ["fitting", "מתאים / מדידה", "L:s:f"], ["hitting", "מכה", "L:s:h"]],
 "six":[["sip", "ללגום", "L:x:p"], ["sit", "לשבת", "L:x:t"]],
 "sixth":[["south", "דרום", "M"]],
 "skate":[["takes", "לוקח", "A"], ["spite", "רשעות", "M"]],
 "skipping":[["shopping", "קונה, קניות", "M"]],
 "skirt":[["shirt", "חולצה", "L:k:h"], ["short", "קצר", "M"], ["smart", "חכם", "M"]],
 "skunk":[["sunk", "טבע", "E1:k"]],
 "sky":[["say", "להגיד", "L:k:a"], ["shy", "ביישן", "L:k:h"], ["sly", "ערמומי", "L:k:l"]],
 "slam":[["slim", "רזה", "V:a:i"], ["sham", "העמדת פנים", "L:l:h"], ["slap", "סטירה", "L:m:p"]],
 "sled":[["slid", "החליק", "V:e:i"], ["seed", "זרע", "L:l:e"], ["shed", "מחסן", "L:l:h"]],
 "sleep":[["sheep", "כבשה, כבשים", "L:l:h"], ["sleet", "גשם מעורב בברד", "L:p:t"], ["sweep", "לטאטא", "L:l:w"]],
 "sleigh":[["neigh", "לצהול", "D"], ["weigh", "לשקול", "D"]],
 "slide":[["slid", "החליק", "E1:e"], ["slice", "פרוסה", "L:d:c"], ["side", "צד", "E1:l"]],
 "slight":[["flight", "טיסה", "L:s:f"], ["light", "אור", "E1:s"], ["sight", "ראייה", "E1:l"]],
 "slow":[["blow", "לנשוף", "L:s:b"], ["flow", "לזרום", "L:s:f"], ["glow", "לזהור", "L:s:g"]],
 "slowly":[["slow", "איטי", "F"]],
 "sly":[["fly", "לעוף. גם: זבוב", "L:s:f"], ["ply", "שכבה", "L:s:p"], ["say", "להגיד", "L:l:a"]],
 "smaller":[["taller", "גבוה יותר", "D"], ["smelled", "הריח", "M"]],
 "smart":[["start", "להתחיל, להתניע", "L:m:t"], ["shirt", "חולצה", "M"], ["short", "קצר", "M"]],
 "smelled":[["melted", "נמס", "D"], ["smaller", "קטן יותר", "M"]],
 "smile":[["limes", "ליים (רבים)", "A"], ["mile", "מייל (1.6 ק״מ)", "E1:s"], ["smoke", "עשן", "M"]],
 "smoke":[["spoke", "דיבר", "L:m:p"], ["smile", "חיוך", "M"], ["snake", "נחש", "M"]],
 "smooth":[["shoot", "לירות, לצלם", "D"], ["tooth", "שן", "D"]],
 "snail":[["nail", "מסמר, ציפורן", "E1:s"], ["sail", "להפליג", "E1:n"], ["spoil", "לקלקל", "M"]],
 "snake":[["shake", "מילקשייק. גם: לנער", "L:n:h"], ["snare", "מלכודת", "L:k:r"], ["smoke", "עשן", "M"]],
 "snap":[["naps", "נמנם", "A"], ["soap", "סבון", "L:n:o"], ["nap", "תנומה", "E1:s"]],
 "snow":[["show", "להראות. גם: הצגה", "L:n:h"], ["slow", "איטי", "L:n:l"], ["know", "לדעת", "L:s:k"]],
 "so":[["do", "לעשות", "L:s:d"], ["go", "ללכת", "L:s:g"], ["no", "לא", "L:s:n"]],
 "soak":[["soap", "סבון", "L:k:p"], ["oak", "אלון", "E1:s"], ["sock", "גרב", "L:a:c"]],
 "soap":[["soup", "מרק", "V:a:u"], ["soak", "להשרות", "L:p:k"], ["snap", "לפצח, להקיש", "L:o:n"]],
 "sob":[["sub", "מחליף / צוללת", "V:o:u"], ["cob", "קלח תירס", "L:s:c"], ["job", "עבודה", "L:s:j"]],
 "sock":[["dock", "רציף", "L:s:d"]],
 "sofa":[["soft", "רך", "L:a:t"]],
 "softer":[["forest", "יער", "A"], ["sister", "אחות", "M"]],
 "softly":[["softer", "רך יותר", "M"], ["soft", "רך", "F"]],
 "soil":[["silo", "ממגורה", "A"], ["sail", "להפליג", "V:o:a"], ["boil", "להרתיח", "L:s:b"]],
 "solo":[["silo", "ממגורה", "V:o:i"], ["sole", "סוליה / יחיד", "V:o:e"], ["polo", "פולו (משחק)", "L:s:p"]],
 "some":[["sum", "סכום", "H"], ["same", "אותו דבר", "V:o:a"], ["come", "לבוא", "L:s:c"]],
 "song":[["sing", "לשיר", "V:o:i"], ["sang", "שר", "V:o:a"], ["sung", "(הושר)", "V:o:u"]],
 "soon":[["moon", "ירח", "L:s:m"], ["noon", "צהריים", "L:s:n"], ["soot", "פיח", "L:n:t"]],
 "soot":[["boot", "מגף", "L:s:b"], ["foot", "כף רגל", "L:s:f"], ["hoot", "הוו, צעקה של ינשוף", "L:s:h"]],
 "sort":[["fort", "מבצר", "L:s:f"], ["soot", "פיח", "L:r:o"], ["short", "קצר", "E2:h"]],
 "sound":[["round", "עגול", "L:s:r"], ["bound", "קשור. גם: קפיצה", "L:s:b"], ["found", "מצא", "L:s:f"]],
 "south":[["shout", "לצעוק", "A"], ["mouth", "פה", "L:s:m"], ["sixth", "שישי", "M"]],
 "soy":[["say", "להגיד", "V:o:a"], ["boy", "ילד, בן", "L:s:b"], ["joy", "שמחה", "L:s:j"]],
 "spare":[["scare", "להפחיד", "L:p:c"], ["share", "לחלוק, לשתף", "L:p:h"], ["spark", "ניצוץ", "L:e:k"]],
 "spark":[["shark", "כריש", "L:p:h"], ["spare", "פנוי, רזרבי", "L:k:e"], ["park", "פארק", "E1:s"]],
 "speed":[["spied", "ריגל", "V:e:i"], ["seed", "זרע", "E1:p"], ["spend", "להוציא כסף / לבלות", "L:e:n"]],
 "spider":[["sadder", "עצוב יותר", "M"]],
 "spin":[["spun", "הסתובב", "V:i:u"], ["shin", "שוק, החלק הקדמי של הרגל", "L:p:h"], ["pin", "סיכה", "E1:s"]],
 "splash":[["squash", "למעוך", "M"]],
 "split":[["splat", "פלאץ!", "V:i:a"], ["slit", "חריץ", "E1:p"], ["spit", "לירוק", "E1:l"]],
 "spoil":[["spool", "סליל", "V:i:o"], ["soil", "אדמה", "E1:p"], ["snail", "חילזון", "M"]],
 "spoon":[["snoop", "לחטט", "A"], ["soon", "בקרוב", "E1:p"], ["spook", "רוח רפאים / להבהיל", "L:n:k"]],
 "sport":[["short", "קצר", "L:p:h"], ["sort", "למיין", "E1:p"], ["snort", "לנחור (כמו סוס)", "L:p:n"]],
 "spray":[["stray", "תועה, משוטט", "L:p:t"], ["pray", "להתפלל", "E1:s"], ["spry", "זריז ורענן", "E1:a"]],
 "spread":[["bread", "לחם", "D"], ["dread", "פחד", "D"]],
 "spring":[["sprang", "קפץ", "V:i:a"], ["sprung", "קפוץ, זינק", "V:i:u"], ["sprint", "ריצה מהירה", "L:g:t"]],
 "sprint":[["spring", "אביב. גם: קפיץ", "L:t:g"], ["splint", "סד", "L:r:l"], ["squint", "לפזול, למצמץ בעיניים", "M"]],
 "spry":[["pry", "לחטט", "E1:s"], ["spy", "מרגל", "E1:r"], ["spray", "ריסוס, לרסס", "E2:a"]],
 "spy":[["say", "להגיד", "L:p:a"], ["shy", "ביישן", "L:p:h"], ["sky", "שמיים", "L:p:k"]],
 "square":[["scare", "להפחיד", "D"], ["share", "לחלוק, לשתף", "D"]],
 "squid":[["squad", "חוליה, קבוצה", "V:i:a"]],
 "stair":[["stare", "לבהות", "H"], ["star", "כוכב", "E1:i"], ["stain", "כתם", "L:r:n"]],
 "stamp":[["stomp", "לרקוע ברגליים", "V:a:o"], ["stump", "גדם", "V:a:u"], ["swamp", "ביצה", "L:t:w"]],
 "stand":[["sand", "חול", "E1:t"], ["sound", "צליל", "M"], ["stood", "עמד", "M"]],
 "star":[["rats", "חולדות", "A"], ["stare", "לבהות", "E2:e"], ["stir", "לערבב", "V:a:i"]],
 "stare":[["stair", "מדרגה", "H"], ["star", "כוכב", "E1:e"], ["store", "חנות", "V:a:o"]],
 "station":[["section", "חלק, קטע", "M"]],
 "stay":[["say", "להגיד", "E1:t"], ["sty", "דיר חזירים", "E1:a"], ["stray", "תועה, משוטט", "E2:r"]],
 "steam":[["stem", "גבעול", "E1:a"], ["team", "קבוצה", "E1:s"], ["storm", "סערה", "M"]],
 "stem":[["step", "צעד, מדרגה", "L:m:p"], ["stew", "תבשיל", "L:m:w"], ["seem", "להיראות", "L:t:e"]],
 "step":[["pets", "מלטף. גם: חיות מחמד", "A"], ["stem", "גבעול", "L:p:m"]],
 "stew":[["stow", "לאחסן, לסדר במקום", "V:e:o"], ["stem", "גבעול", "L:w:m"], ["step", "צעד, מדרגה", "L:w:p"]],
 "stone":[["stove", "כיריים", "L:n:v"], ["store", "חנות", "L:n:r"], ["tone", "טון", "E1:s"]],
 "stood":[["stool", "שרפרף", "L:d:l"], ["stoop", "להתכופף", "L:d:p"], ["stand", "לעמוד", "M"]],
 "stop":[["shop", "חנות", "L:t:h"], ["top", "למעלה, סביבון", "E1:s"]],
 "stopped":[["chopped", "קצץ", "M"], ["hopped", "קיפץ", "D"]],
 "stork":[["storm", "סערה", "L:k:m"], ["store", "חנות", "L:k:e"], ["shark", "כריש", "M"]],
 "storm":[["stork", "חסידה", "L:m:k"], ["store", "חנות", "L:m:e"], ["steam", "אדים", "M"]],
 "stove":[["stone", "אבן", "L:v:n"], ["store", "חנות", "L:v:r"], ["stare", "לבהות", "M"]],
 "strap":[["strip", "פס, רצועה", "V:a:i"], ["scrap", "פיסה, שארית", "L:t:c"], ["straw", "קש", "L:p:w"]],
 "straw":[["strew", "לפזר", "V:a:e"], ["strap", "רצועה", "L:w:p"], ["stray", "תועה, משוטט", "L:w:y"]],
 "stray":[["spray", "ריסוס, לרסס", "L:t:p"], ["strap", "רצועה", "L:y:p"], ["stay", "להישאר", "E1:r"]],
 "street":[["strict", "קפדן", "M"]],
 "strict":[["street", "רחוב", "M"]],
 "string":[["strong", "חזק", "V:i:o"], ["strung", "מתוח, מושחל", "V:i:u"], ["spring", "אביב. גם: קפיץ", "L:t:p"]],
 "strip":[["strap", "רצועה", "V:i:a"], ["stripe", "פס", "E2:e"], ["trip", "טיול. גם: למעוד", "E1:s"]],
 "stripe":[["strip", "פס, רצועה", "E1:e"]],
 "strong":[["string", "חוט", "V:o:i"], ["strung", "מתוח, מושחל", "V:o:u"]],
 "strut":[["trust", "לסמוך, אמון", "A"], ["strum", "לפרוט על מיתרים", "L:t:m"], ["scout", "צופה", "M"]],
 "sty":[["say", "להגיד", "L:t:a"], ["shy", "ביישן", "L:t:h"], ["sky", "שמיים", "L:t:k"]],
 "sugar":[["swear", "להישבע", "M"]],
 "sum":[["some", "קצת, כמה", "H"], ["gum", "מסטיק", "L:s:g"], ["sun", "שמש", "L:m:n"]],
 "sun":[["bun", "לחמנייה", "L:s:b"], ["run", "לרוץ", "L:s:r"]],
 "sunny":[["bunny", "ארנבון", "L:s:b"], ["funny", "מצחיק", "L:s:f"]],
 "sunset":[["sunlit", "מואר בשמש", "M"]],
 "swamp":[["stamp", "בול", "L:w:t"], ["swap", "להחליף", "E1:m"], ["slump", "צניחה, שפל", "M"]],
 "swan":[["swap", "להחליף", "L:n:p"], ["swat", "להכות זבוב", "L:n:t"], ["stan", "סטן", "L:w:t"]],
 "swap":[["wasp", "צרעה", "A"], ["snap", "לפצח, להקיש", "L:w:n"], ["soap", "סבון", "L:w:o"]],
 "swat":[["seat", "מושב", "L:w:e"], ["swan", "ברבור", "L:t:n"], ["swap", "להחליף", "L:t:p"]],
 "swear":[["wear", "ללבוש", "E1:s"], ["sweat", "זיעה", "L:r:t"], ["sugar", "סוכר", "M"]],
 "sweat":[["sweet", "מתוק", "V:a:e"], ["swear", "להישבע", "L:t:r"], ["seat", "מושב", "E1:w"]],
 "sweater":[["sweeter", "מתוק יותר", "V:a:e"]],
 "sweet":[["sweat", "זיעה", "V:e:a"], ["sheet", "סדין, דף", "L:w:h"], ["sleet", "גשם מעורב בברד", "L:w:l"]],
 "swim":[["slim", "רזה", "L:w:l"]],
 "tab":[["bat", "עטלף", "A"], ["tub", "אמבט", "V:a:u"], ["lab", "מעבדה", "L:t:l"]],
 "table":[["cable", "כבל", "L:t:c"], ["tale", "סיפור, מעשייה", "E1:b"]],
 "tack":[["tuck", "לתחוב", "V:a:u"], ["tick", "תקתוק. גם: קרצייה", "V:a:i"], ["tock", "טק (תקתוק של שעון)", "V:a:o"]],
 "taco":[["coat", "מעיל", "A"], ["tack", "סיכה", "L:o:k"]],
 "tail":[["tale", "סיפור, מעשייה", "H"], ["toil", "עמל קשה", "V:a:o"], ["hail", "ברד", "L:t:h"]],
 "talk":[["tack", "סיכה", "L:l:c"], ["tall", "גבוה", "L:k:l"], ["tank", "מיכל, טנק", "L:l:n"]],
 "tall":[["tell", "לספר", "V:a:e"], ["ball", "כדור", "L:t:b"], ["call", "לקרוא, להתקשר", "L:t:c"]],
 "taller":[["table", "שולחן", "D"], ["called", "קרא, התקשר", "M"]],
 "tallest":[["taller", "גבוה יותר", "D"], ["wallet", "ארנק", "D"]],
 "tank":[["bank", "בנק", "L:t:b"], ["rank", "דרגה", "L:t:r"], ["tack", "סיכה", "L:n:c"]],
 "tape":[["cape", "גלימה", "L:t:c"], ["ape", "קוף גדול", "E1:t"]],
 "tapping":[["tipping", "מטה / נותן טיפ", "V:a:i"], ["taping", "מדביק בסלוטייפ", "E1:p"], ["talking", "מדבר", "M"]],
 "tasted":[["talked", "דיבר", "M"]],
 "tax":[["tab", "לשונית", "L:x:b"], ["tap", "ברז", "L:x:p"], ["wax", "שעווה", "L:t:w"]],
 "tea":[["eat", "לאכול", "A"], ["ate", "אכל", "A"], ["pea", "אפונה", "L:t:p"]],
 "team":[["meat", "בשר", "A"], ["mate", "חבר, בן זוג", "A"], ["tame", "מאולף", "A"]],
 "teeth":[["tenth", "עשירי", "L:e:n"], ["tooth", "שן", "M"], ["teach", "ללמד", "M"]],
 "tennis":[["tents", "אוהלים", "D"]],
 "tension":[["pension", "קצבה", "L:t:p"]],
 "tent":[["tint", "גוון", "V:e:i"], ["ten", "עשר", "E1:t"]],
 "tenth":[["teeth", "שיניים", "L:n:e"], ["tent", "אוהל", "E1:h"], ["tents", "אוהלים", "L:h:s"]],
 "term":[["germ", "חיידק", "L:t:g"], ["team", "קבוצה", "L:r:a"]],
 "than":[["then", "אז", "H"], ["thin", "דק, רזה", "V:a:i"], ["that", "ההוא, ש-", "L:n:t"]],
 "that":[["chat", "לפטפט", "L:t:c"], ["than", "מאשר", "L:t:n"], ["hat", "כובע", "E1:t"]],
 "the":[["tie", "לקשור, עניבה", "L:h:i"], ["them", "אותם", "E2:m"], ["then", "אז", "E2:n"]],
 "them":[["then", "אז", "L:m:n"], ["theme", "נושא", "E2:e"], ["hem", "שוליים של בגד", "E1:t"]],
 "theme":[["them", "אותם", "E1:e"], ["these", "אלה", "L:m:s"], ["three", "שלוש", "M"]],
 "then":[["than", "מאשר", "H"], ["thin", "דק, רזה", "V:e:i"], ["them", "אותם", "L:n:m"]],
 "there":[["their", "שלהם", "H"], ["three", "שלוש", "A"], ["where", "איפה", "L:t:w"]],
 "these":[["sheet", "סדין, דף", "A"], ["theme", "נושא", "L:s:m"], ["three", "שלוש", "M"]],
 "they":[["them", "אותם", "L:y:m"], ["then", "אז", "L:y:n"]],
 "thick":[["chick", "אפרוח", "L:t:c"], ["think", "לחשוב", "L:c:n"], ["tick", "תקתוק. גם: קרצייה", "E1:h"]],
 "thicker":[["thinner", "רזה יותר", "M"]],
 "thickest":[["thinnest", "הכי רזה", "M"]],
 "thin":[["hint", "רמז", "A"], ["than", "מאשר", "V:i:a"]],
 "thing":[["night", "לילה", "A"], ["thin", "דק, רזה", "E1:g"], ["think", "לחשוב", "L:g:k"]],
 "thinking":[["drinking", "שותה", "M"], ["sinking", "שוקע", "D"]],
 "this":[["hits", "מכות", "A"], ["thus", "לכן, כך", "V:i:u"], ["thin", "דק, רזה", "L:s:n"]],
 "thorn":[["north", "צפון", "A"], ["horn", "קרן, צופר", "E1:t"], ["torn", "קרוע", "E1:h"]],
 "thread":[["threat", "איום", "L:d:t"], ["tread", "לדרוך", "E1:h"]],
 "threw":[["shrew", "חדף (חיה קטנה)", "L:t:s"], ["three", "שלוש", "L:w:e"]],
 "thrill":[["chill", "קריר. גם: להירגע", "D"]],
 "throat":[["threat", "איום", "V:o:e"]],
 "throb":[["thumb", "אגודל", "M"]],
 "throne":[["drone", "רחפן", "D"], ["phone", "טלפון", "D"]],
 "thud":[["thug", "בריון", "L:d:g"], ["thus", "לכן, כך", "L:d:s"]],
 "thumb":[["throb", "לפעום", "M"]],
 "ticket":[["bucket", "דלי", "M"], ["kicked", "בעט", "M"]],
 "tie":[["toe", "אצבע של הרגל", "V:i:o"], ["lie", "לשקר, לשכב", "L:t:l"], ["pie", "פשטידה", "L:t:p"]],
 "ties":[["toes", "אצבעות הרגליים", "V:i:o"], ["pies", "פשטידות", "L:t:p"], ["dies", "מת, מתה (עכשיו)", "L:t:d"]],
 "tiger":[["ties", "עניבות", "D"], ["time", "זמן", "D"]],
 "tight":[["fight", "קרב", "L:t:f"], ["light", "אור", "L:t:l"], ["might", "אולי, כוח", "L:t:m"]],
 "time":[["tame", "מאולף", "V:i:a"], ["tie", "לקשור, עניבה", "E1:m"], ["dime", "מטבע של 10 סנט", "L:t:d"]],
 "to":[["two", "שתיים", "H"], ["too", "גם", "H"], ["do", "לעשות", "L:t:d"]],
 "toad":[["load", "משא", "L:t:l"], ["road", "כביש", "L:t:r"], ["goad", "לדרבן", "L:t:g"]],
 "toast":[["coast", "חוף", "L:t:c"], ["roast", "לצלות, צלי", "L:t:r"], ["twist", "לסובב", "M"]],
 "today":[["toad", "קרפדה", "D"], ["tray", "מגש", "D"]],
 "toe":[["tow", "לגרור", "H"], ["tie", "לקשור, עניבה", "V:o:i"], ["to", "אל, ל-", "E1:e"]],
 "tomato":[["potato", "תפוח אדמה", "M"]],
 "tonight":[["knight", "אביר", "D"]],
 "took":[["book", "ספר", "L:t:b"], ["cook", "לבשל, טבח", "L:t:c"], ["hook", "קרס", "L:t:h"]],
 "tool":[["loot", "שלל", "A"], ["toil", "עמל קשה", "V:o:i"], ["cool", "מגניב, קריר", "L:t:c"]],
 "tooth":[["toot", "צפצוף", "E1:h"], ["teeth", "שיניים", "M"], ["tenth", "עשירי", "M"]],
 "top":[["pot", "סיר", "A"]],
 "torch":[["porch", "מרפסת בכניסה", "L:t:p"], ["tooth", "שן", "M"], ["tough", "קשה, קשוח", "M"]],
 "toss":[["boss", "בוס", "L:t:b"], ["loss", "הפסד, אובדן", "L:t:l"], ["moss", "טחב", "L:t:m"]],
 "total":[["coal", "פחם", "D"], ["foal", "סייח", "D"]],
 "tough":[["cough", "להשתעל", "L:t:c"], ["rough", "מחוספס", "L:t:r"], ["tooth", "שן", "M"]],
 "town":[["down", "למטה", "L:t:d"], ["gown", "שמלה ארוכה, חלוק", "L:t:g"], ["torn", "קרוע", "L:w:r"]],
 "toy":[["boy", "ילד, בן", "L:t:b"], ["joy", "שמחה", "L:t:j"], ["soy", "סויה", "L:t:s"]],
 "trail":[["train", "רכבת", "L:l:n"], ["tail", "זנב", "E1:r"], ["frail", "שברירי", "L:t:f"]],
 "train":[["brain", "מוח", "L:t:b"], ["drain", "לנקז", "L:t:d"], ["grain", "דגן", "L:t:g"]],
 "tray":[["gray", "אפור", "L:t:g"], ["pray", "להתפלל", "L:t:p"], ["ray", "קרן אור", "E1:t"]],
 "tree":[["true", "נכון, אמיתי", "V:e:u"], ["free", "חופשי / חינם", "L:t:f"], ["three", "שלוש", "E2:h"]],
 "tried":[["fried", "מטוגן", "L:t:f"], ["cried", "בכה", "L:t:c"], ["dried", "מיובש", "L:t:d"]],
 "trim":[["tram", "חשמלית", "V:i:a"], ["grim", "קודר", "L:t:g"], ["trip", "טיול. גם: למעוד", "L:m:p"]],
 "true":[["tree", "עץ", "V:u:e"]],
 "try":[["cry", "לבכות", "L:t:c"], ["dry", "יבש", "L:t:d"], ["fry", "לטגן", "L:t:f"]],
 "tub":[["but", "אבל", "A"], ["tab", "לשונית", "V:u:a"]],
 "tube":[["cube", "קובייה", "L:t:c"], ["tune", "מנגינה", "L:b:n"]],
 "tuck":[["tack", "סיכה", "V:u:a"], ["tick", "תקתוק. גם: קרצייה", "V:u:i"], ["tock", "טק (תקתוק של שעון)", "V:u:o"]],
 "tug":[["gut", "בטן, תחושת בטן", "A"], ["bug", "חרק", "L:t:b"]],
 "tummy":[["yummy", "טעים", "L:t:y"]],
 "tuna":[["aunt", "דודה", "A"], ["tune", "מנגינה", "V:a:e"]],
 "tune":[["tuna", "טונה", "V:e:a"], ["tone", "טון", "V:u:o"], ["dune", "דיונה, גבעת חול", "L:t:d"]],
 "turn":[["torn", "קרוע", "V:u:o"], ["burn", "לשרוף, כוויה", "L:t:b"], ["turf", "דשא", "L:n:f"]],
 "turtle":[["tumble", "ליפול ולהתגלגל", "M"]],
 "twenty":[["tenth", "עשירי", "D"], ["tents", "אוהלים", "D"]],
 "twist":[["toast", "טוסט", "M"], ["trust", "לסמוך, אמון", "M"], ["tweet", "ציוץ", "M"]],
 "two":[["to", "אל, ל-", "H"], ["too", "גם", "H"], ["tow", "לגרור", "A"]],
 "unfair":[["unfit", "לא כשיר", "D"]],
 "unkind":[["unwinds", "נרגע", "D"]],
 "unlock":[["unpack", "לפרוק מזוודה", "M"]],
 "unpack":[["unlock", "לפתוח מנעול", "M"]],
 "untie":[["unzip", "לפתוח רוכסן", "M"], ["unfit", "לא כשיר", "M"]],
 "unzip":[["untie", "להתיר קשר", "M"], ["unfit", "לא כשיר", "M"]],
 "up":[["us", "אותנו", "L:p:s"], ["cup", "כוס", "E2:c"], ["pup", "גור", "E2:p"]],
 "us":[["up", "למעלה", "L:s:p"], ["bus", "אוטובוס", "E2:b"]],
 "use":[["sue", "סו, שם. גם: לתבוע", "A"], ["fuse", "נתיך", "E2:f"]],
 "useful":[["usefully", "בצורה מועילה", "F"]],
 "vain":[["vein", "וריד", "H"], ["main", "ראשי", "L:v:m"], ["pain", "כאב", "L:v:p"]],
 "value":[["blue", "כחול", "D"], ["clue", "רמז", "D"]],
 "vest":[["best", "הכי טוב", "L:v:b"], ["nest", "קן", "L:v:n"], ["vet", "וטרינר", "E1:s"]],
 "vet":[["bet", "הימור", "L:v:b"], ["jet", "מטוס סילון", "L:v:j"]],
 "video":[["hide", "להתחבא", "D"], ["ride", "לרכוב", "D"]],
 "vision":[["mission", "משימה", "D"], ["visit", "ביקור, לבקר", "D"]],
 "visited":[["visit", "ביקור, לבקר", "F"]],
 "voice":[["mice", "עכברים", "D"], ["nice", "נחמד", "D"]],
 "wag":[["bag", "תיק", "L:w:b"], ["rag", "סמרטוט", "L:w:r"]],
 "wagon":[["bacon", "בייקון", "M"], ["wage", "שכר", "D"]],
 "wail":[["whale", "לווייתן", "H"], ["hail", "ברד", "L:w:h"], ["jail", "כלא", "L:w:j"]],
 "wait":[["weight", "משקל", "H"], ["bait", "פתיון", "L:w:b"], ["wail", "ליילל", "L:t:l"]],
 "waited":[["waiter", "מלצר", "L:d:r"], ["walked", "הלך", "M"]],
 "waiting":[["walking", "הולך, צועד", "M"]],
 "walk":[["talk", "לדבר", "L:w:t"], ["wall", "קיר", "L:k:l"]],
 "walking":[["talking", "מדבר", "L:w:t"], ["waiting", "מחכה", "M"]],
 "wall":[["well", "באר. גם: טוב", "V:a:e"], ["will", "(עתיד) יעשה. גם: רצון", "V:a:i"], ["ball", "כדור", "L:w:b"]],
 "wallet":[["called", "קרא, התקשר", "M"], ["taller", "גבוה יותר", "M"]],
 "wand":[["dawn", "שחר", "A"], ["wind", "רוח", "V:a:i"], ["hand", "יד", "L:w:h"]],
 "wander":[["waiter", "מלצר", "M"]],
 "want":[["went", "הלך", "V:a:e"], ["wait", "לחכות", "L:n:i"], ["wand", "שרביט", "L:t:d"]],
 "was":[["saw", "ראה. גם: מסור", "H"], ["wag", "לכשכש", "L:s:g"], ["wax", "שעווה", "L:s:x"]],
 "wash":[["wish", "משאלה", "V:a:i"], ["cash", "מזומן", "L:w:c"], ["dash", "ריצה מהירה. גם: קו מפריד", "L:w:d"]],
 "wasp":[["swap", "להחליף", "A"], ["wash", "לשטוף", "L:p:h"], ["was", "היה", "E1:p"]],
 "watch":[["witch", "מכשפה", "V:a:i"], ["catch", "לתפוס", "L:w:c"], ["hatch", "לבקוע", "L:w:h"]],
 "water":[["later", "מאוחר יותר", "L:w:l"], ["wafer", "ופל דק", "L:t:f"], ["waiter", "מלצר", "E2:i"]],
 "wave":[["have", "יש לי, יש להם", "L:w:h"], ["cave", "מערה", "L:w:c"], ["gave", "נתן", "L:w:g"]],
 "wax":[["tax", "מס", "L:w:t"], ["wag", "לכשכש", "L:x:g"], ["was", "היה", "L:x:s"]],
 "way":[["weigh", "לשקול", "H"], ["bay", "מפרץ", "L:w:b"], ["day", "יום", "L:w:d"]],
 "we":[["be", "להיות", "L:w:b"], ["he", "הוא", "L:w:h"], ["me", "אותי, לי", "L:w:m"]],
 "wealth":[["health", "בריאות", "L:w:h"]],
 "wear":[["where", "איפה", "H"], ["ware", "כלים, סחורה", "H"], ["bear", "דוב", "L:w:b"]],
 "weather":[["feather", "נוצה", "L:w:f"], ["leather", "עור (חומר)", "L:w:l"]],
 "web":[["wed", "להתחתן", "L:b:d"], ["wet", "רטוב", "L:b:t"], ["we", "אנחנו", "E1:b"]],
 "wed":[["dew", "טל", "A"], ["wad", "גוש", "V:e:a"], ["bed", "מיטה", "L:w:b"]],
 "week":[["weak", "חלש", "H"], ["seek", "לחפש", "L:w:s"], ["weep", "לבכות", "L:k:p"]],
 "weep":[["deep", "עמוק", "L:w:d"], ["keep", "לשמור", "L:w:k"], ["week", "שבוע", "L:p:k"]],
 "weigh":[["way", "דרך", "H"], ["neigh", "לצהול", "L:w:n"], ["weight", "משקל", "E2:t"]],
 "weight":[["wait", "לחכות", "H"], ["eight", "שמונה", "E1:w"], ["weigh", "לשקול", "E1:t"]],
 "well":[["wall", "קיר", "V:e:a"], ["will", "(עתיד) יעשה. גם: רצון", "V:e:i"], ["bell", "פעמון", "L:w:b"]],
 "were":[["where", "איפה", "H"], ["ware", "כלים, סחורה", "V:e:a"]],
 "wet":[["bet", "הימור", "L:w:b"], ["jet", "מטוס סילון", "L:w:j"]],
 "wetter":[["letter", "מכתב. גם: אות", "L:w:l"], ["waiter", "מלצר", "M"], ["writer", "סופר", "M"]],
 "what":[["chat", "לפטפט", "L:w:c"], ["that", "ההוא, ש-", "L:w:t"], ["hat", "כובע", "E1:w"]],
 "wheel":[["heel", "עקב", "E1:w"], ["whirl", "סחרור", "M"]],
 "when":[["then", "אז", "L:w:t"], ["hen", "תרנגולת", "E1:w"], ["wren", "גדרון (ציפור קטנה)", "L:h:r"]],
 "where":[["were", "היו", "H"], ["wear", "ללבוש", "H"], ["ware", "כלים, סחורה", "H"]],
 "which":[["witch", "מכשפה", "H"], ["watch", "שעון. גם: לצפות", "M"], ["winch", "כננת", "M"]],
 "whim":[["wham", "בום! (צליל מכה)", "V:i:a"], ["whip", "שוט. גם: להקציף", "L:m:p"], ["him", "אותו", "E1:w"]],
 "whip":[["chip", "צ׳יפס, שבב", "L:w:c"], ["ship", "ספינה", "L:w:s"], ["whim", "גחמה", "L:p:m"]],
 "white":[["write", "לכתוב", "L:h:r"], ["where", "איפה", "M"], ["whose", "של מי", "M"]],
 "who":[["why", "למה", "L:o:y"]],
 "whose":[["hose", "צינור השקיה", "E1:w"], ["where", "איפה", "M"], ["white", "לבן", "M"]],
 "why":[["shy", "ביישן", "L:w:s"], ["way", "דרך", "L:h:a"], ["who", "מי", "L:y:o"]],
 "wig":[["big", "גדול", "L:w:b"], ["fig", "תאנה", "L:w:f"]],
 "wild":[["mild", "עדין, מתון", "L:w:m"], ["wind", "רוח", "L:l:n"], ["will", "(עתיד) יעשה. גם: רצון", "L:d:l"]],
 "win":[["bin", "פח אשפה", "L:w:b"]],
 "wind":[["wand", "שרביט", "V:i:a"], ["wing", "כנף", "L:d:g"], ["wink", "קריצה", "L:d:k"]],
 "window":[["windy", "סוער, עם רוח", "D"]],
 "windy":[["wing", "כנף", "D"], ["wink", "קריצה", "D"]],
 "wing":[["king", "מלך", "L:w:k"]],
 "wink":[["pink", "ורוד", "L:w:p"]],
 "winning":[["pinning", "מצמיד בסיכה", "L:w:p"]],
 "wipe":[["ripe", "בשל", "L:w:r"], ["wide", "רחב", "L:p:d"], ["wife", "אישה (רעיה)", "L:p:f"]],
 "wish":[["wash", "לשטוף", "V:i:a"], ["dish", "צלחת", "L:w:d"], ["fish", "דג", "L:w:f"]],
 "wished":[["wishes", "משאלות", "L:d:s"]],
 "wishes":[["dishes", "צלחות", "L:w:d"], ["wished", "ייחל, איחל", "L:s:d"]],
 "wit":[["sit", "לשבת", "L:w:s"], ["wig", "פאה", "L:t:g"]],
 "with":[["wish", "משאלה", "L:t:s"], ["wit", "שנינות", "E1:h"], ["witch", "מכשפה", "E2:c"]],
 "women":[["come", "לבוא", "D"], ["home", "בית", "D"]],
 "wood":[["would", "היה (עושה)", "H"], ["food", "אוכל", "L:w:f"]],
 "wooden":[["wood", "עץ (חומר)", "F"], ["women", "נשים", "D"]],
 "woof":[["hoof", "פרסה", "L:w:h"], ["wood", "עץ (חומר)", "L:f:d"], ["wool", "צמר", "L:f:l"]],
 "wool":[["cool", "מגניב, קריר", "L:w:c"], ["pool", "בריכה", "L:w:p"], ["tool", "כלי עבודה", "L:w:t"]],
 "word":[["ward", "מחלקה (בבית חולים)", "V:o:a"], ["work", "עבודה", "L:d:k"]],
 "work":[["fork", "מזלג", "L:w:f"], ["word", "מילה", "L:k:d"]],
 "world":[["would", "היה (עושה)", "L:r:u"], ["word", "מילה", "E1:l"]],
 "worm":[["warm", "חם", "V:o:a"], ["word", "מילה", "L:m:d"], ["work", "עבודה", "L:m:k"]],
 "worry":[["word", "מילה", "D"], ["work", "עבודה", "D"]],
 "worse":[["horse", "סוס", "L:w:h"], ["worst", "הכי גרוע", "L:e:t"], ["whose", "של מי", "M"]],
 "worst":[["worse", "גרוע יותר", "L:t:e"], ["wrist", "שורש כף היד", "M"]],
 "worth":[["north", "צפון", "L:w:n"]],
 "would":[["wood", "עץ (חומר)", "H"], ["could", "יכול היה", "L:w:c"], ["world", "עולם", "L:u:r"]],
 "wrap":[["rap", "ראפ / דפיקה", "H"], ["trap", "מלכודת", "L:w:t"]],
 "wrinkle":[["trickle", "טפטוף, זרם דק", "M"], ["wrinkled", "מקומט", "F"]],
 "wrist":[["worst", "הכי גרוע", "M"]],
 "write":[["right", "ימין, נכון", "H"], ["wrote", "כתב", "V:i:o"], ["white", "לבן", "L:r:h"]],
 "wrong":[["grown", "גדל", "A"], ["wring", "לסחוט", "V:o:i"], ["wrung", "סחט", "V:o:u"]],
 "yak":[["kay", "קיי", "A"], ["oak", "אלון", "L:y:o"], ["yay", "יש! (קריאת שמחה)", "L:k:y"]],
 "yard":[["card", "כרטיס", "L:y:c"], ["hard", "קשה", "L:y:h"], ["ward", "מחלקה (בבית חולים)", "L:y:w"]],
 "yawn":[["dawn", "שחר", "L:y:d"], ["fawn", "פון, שם. גם: עופר (גור של צבי)", "L:y:f"], ["lawn", "מדשאה", "L:y:l"]],
 "yay":[["bay", "מפרץ", "L:y:b"], ["day", "יום", "L:y:d"], ["hay", "חציר", "L:y:h"]],
 "yellow":[["elbow", "מרפק", "D"], ["pillow", "כרית", "M"]],
 "yes":[["yet", "עדיין", "L:s:t"], ["eyes", "עיניים", "E2:e"]],
 "yet":[["bet", "הימור", "L:y:b"], ["jet", "מטוס סילון", "L:y:j"], ["net", "רשת", "L:y:n"]],
 "you":[["your", "שלך, שלכם", "E2:r"]],
 "young":[["long", "ארוך", "D"], ["lung", "ריאה", "D"]],
 "youngest":[["longest", "הכי ארוך", "D"]],
 "your":[["you", "את, אתה, אתם", "E1:r"], ["hour", "שעה", "L:y:h"], ["our", "שלנו", "E1:y"]],
 "zebra":[["zero", "אפס", "D"], ["cobra", "קוברה", "M"]],
 "zero":[["hero", "גיבור", "L:z:h"]],
 "zip":[["dip", "לטבול", "L:z:d"], ["hip", "ירך", "L:z:h"]],
 "zoo":[["boo", "בו!", "L:z:b"], ["goo", "חומר דביק", "L:z:g"], ["moo", "געייה של פרה", "L:z:m"]]
});
;
/* ---- js/data/twin-words-f.js ---- */
/* twin-words.js: כרטיס "זה נשמע כמו" לכל מילה בשלבים: עד שלוש מילים שדומות לה בכתיב או בצליל, עם פירוש והערה.
   נוצר אוטומטית בידי .build/twins/gen_twins.py ו-write_twin_js.py (אל תערכי ידנית). נטען לפני הקוד.
   מבנה: TWIN_ALL[מילה] = [[תאום, פירוש, הערה], ...]. twinsOf ב-js/07-similar-words.js שולף ממנו. */
window.TWIN_ALL = Object.assign(window.TWIN_ALL || {}, {
 "ability":[["utility", "שירות ציבורי, תועלת", "M"], ["facility", "מתקן", "D"]],
 "able":[["cable", "כבל", "E2:c"], ["table", "שולחן", "E2:t"]],
 "abroad":[["broad", "רחב", "E1:a"]],
 "absence":[["absent", "נעדר", "D"], ["essence", "מהות", "M"]],
 "absent":[["accent", "מבטא", "M"], ["ardent", "להוט, נלהב", "M"]],
 "absolute":[["obsolete", "מיושן, לא בשימוש", "M"], ["absolutely", "בהחלט, לגמרי", "F"]],
 "absolutely":[["absolute", "מוחלט", "F"]],
 "abstract":[["attract", "למשוך, לעניין", "D"], ["distract", "להסיח דעת", "M"]],
 "absurd":[["assure", "להבטיח, להרגיע", "M"]],
 "academic":[["academy", "אקדמיה", "D"]],
 "academy":[["academic", "אקדמי", "D"]],
 "accent":[["absent", "נעדר", "M"], ["ardent", "להוט, נלהב", "M"]],
 "acceptable":[["acceptance", "קבלה, הסכמה", "M"]],
 "acceptance":[["acceptable", "מקובל", "M"]],
 "account":[["accent", "מבטא", "D"], ["amount", "כמות", "D"]],
 "accuracy":[["accurate", "מדויק", "M"]],
 "accurate":[["accuracy", "דיוק", "M"], ["accurately", "במדויק", "F"]],
 "accurately":[["accurate", "מדויק", "F"]],
 "accusation":[["occupation", "עיסוק, מקצוע", "M"]],
 "accuse":[["acute", "חריף, חד", "D"], ["cause", "סיבה, לגרום", "D"]],
 "accused":[["accuse", "להאשים", "F"]],
 "acid":[["amid", "בתוך, בין", "L:c:m"], ["aid", "עזרה", "E1:c"]],
 "acquire":[["inquire", "לברר", "M"]],
 "acre":[["care", "אכפתיות, לדאוג", "A"], ["race", "מרוץ. גם: גזע", "A"], ["are", "הם, אתם (בהווה)", "E1:c"]],
 "across":[["gross", "גס, ברוטו", "D"], ["actress", "שחקנית", "D"]],
 "activate":[["activity", "פעילות", "M"], ["motivate", "להניע, לעורר מוטיבציה", "M"]],
 "activation":[["motivation", "מוטיבציה", "M"]],
 "active":[["arrive", "להגיע", "M"]],
 "activist":[["activity", "פעילות", "M"]],
 "activity":[["activate", "להפעיל", "M"], ["activist", "פעיל חברתי", "M"]],
 "actress":[["across", "לרוחב, מעבר ל-", "D"], ["stress", "לחץ, מתח", "D"]],
 "actual":[["annual", "שנתי", "M"]],
 "acute":[["cute", "חמוד", "E1:a"]],
 "adapt":[["adept", "מיומן", "V:a:e"], ["adopt", "לאמץ", "V:a:o"], ["admit", "להודות", "M"]],
 "addiction":[["addition", "תוספת", "E1:c"]],
 "addition":[["addiction", "התמכרות", "E2:c"], ["adoption", "אימוץ", "M"], ["ambition", "שאיפה", "M"]],
 "additional":[["additionally", "בנוסף", "F"]],
 "additionally":[["additional", "נוסף", "F"]],
 "adept":[["adapt", "להסתגל, להתאים", "V:e:a"], ["adopt", "לאמץ", "V:e:o"], ["admit", "להודות", "M"]],
 "adequate":[["adequately", "באופן מספק", "F"]],
 "adequately":[["adequate", "מספק, הולם", "F"]],
 "adhere":[["admire", "להעריץ, להתפעל מ", "M"]],
 "administration":[["administrator", "מנהל", "D"], ["administrative", "מנהלי", "M"]],
 "administrative":[["administration", "הנהלה, מינהל", "M"]],
 "administrator":[["administration", "הנהלה, מינהל", "D"]],
 "admire":[["adhere", "לדבוק, להישמר", "M"], ["aspire", "לשאוף", "M"]],
 "admission":[["emission", "פליטה", "D"]],
 "admit":[["adapt", "להסתגל, להתאים", "M"], ["adept", "מיומן", "M"], ["adopt", "לאמץ", "M"]],
 "adolescence":[["adolescent", "מתבגר", "D"]],
 "adolescent":[["adolescence", "גיל ההתבגרות", "D"]],
 "adopt":[["adapt", "להסתגל, להתאים", "V:o:a"], ["adept", "מיומן", "V:o:e"], ["admit", "להודות", "M"]],
 "adoption":[["addition", "תוספת", "M"]],
 "advance":[["advice", "עצה", "D"], ["advanced", "מתקדם", "F"]],
 "advanced":[["advance", "קידמה, להתקדם", "F"]],
 "adverse":[["adhere", "לדבוק, להישמר", "D"], ["advise", "לייעץ", "D"]],
 "advice":[["advise", "לייעץ", "L:c:s"]],
 "advise":[["advice", "עצה", "L:s:c"]],
 "advocate":[["allocate", "להקצות", "M"]],
 "affair":[["unfair", "לא הוגן", "M"]],
 "afford":[["effort", "מאמץ", "M"]],
 "agency":[["agent", "סוכן", "D"], ["agenda", "סדר יום", "M"]],
 "agenda":[["agent", "סוכן", "D"], ["amend", "לתקן (חוק, מסמך)", "D"]],
 "agent":[["aged", "בגיל", "D"], ["bent", "כפוף, התכופף", "D"]],
 "agree":[["eager", "להוט, נלהב", "A"]],
 "agricultural":[["agriculture", "חקלאות", "D"]],
 "agriculture":[["agricultural", "חקלאי", "D"]],
 "aide":[["side", "צד", "L:a:s"], ["tide", "גאות ושפל", "L:a:t"], ["aid", "עזרה", "E1:e"]],
 "album":[["plum", "שזיף", "D"]],
 "alert":[["alter", "לשנות", "A"], ["later", "מאוחר יותר", "A"], ["apart", "בנפרד, רחוק זה מזה", "M"]],
 "algae":[["alike", "דומים", "M"], ["alive", "חי", "M"], ["alone", "לבד", "M"]],
 "alien":[["align", "ליישר, להתאים", "L:e:g"]],
 "align":[["alien", "חייזר. גם: זר", "L:g:e"]],
 "alike":[["alive", "חי", "L:k:v"], ["algae", "אצות", "M"], ["alone", "לבד", "M"]],
 "allege":[["allude", "לרמוז", "M"]],
 "alliance":[["allowance", "דמי כיס, קצבה", "D"], ["appliance", "מכשיר חשמלי ביתי", "D"]],
 "allocate":[["advocate", "תומך, לתמוך ב-", "M"]],
 "allow":[["arrow", "חץ", "M"]],
 "allowance":[["alliance", "ברית", "D"]],
 "allude":[["allege", "לטעון (בלי הוכחה)", "M"]],
 "ally":[["rally", "עצרת, התכנסות", "E2:r"], ["alley", "סמטה", "E2:e"]],
 "almost":[["almond", "שקד", "M"]],
 "along":[["among", "בין, בקרב", "L:l:m"], ["alone", "לבד", "L:g:e"], ["long", "ארוך. גם: להשתוקק", "E1:a"]],
 "alter":[["alert", "ערני, להתריע", "A"], ["later", "מאוחר יותר", "A"], ["after", "אחרי", "L:l:f"]],
 "ambiguous":[["ambitious", "שאפתן", "M"]],
 "ambition":[["addition", "תוספת", "M"]],
 "ambitious":[["ambiguous", "דו-משמעי", "M"]],
 "amend":[["aged", "בגיל", "D"], ["amid", "בתוך, בין", "D"]],
 "amid":[["maid", "עוזרת", "A"], ["acid", "חומצה", "L:m:c"], ["aid", "עזרה", "E1:m"]],
 "among":[["along", "לאורך", "L:m:l"]],
 "amount":[["among", "בין, בקרב", "D"], ["around", "מסביב", "M"]],
 "amusing":[["housing", "דיור", "M"]],
 "analogy":[["apology", "התנצלות", "M"]],
 "analysis":[["analyst", "אנליסט", "D"]],
 "analyst":[["analyze", "לנתח", "M"], ["analysis", "ניתוח", "D"]],
 "analyze":[["analyst", "אנליסט", "M"]],
 "anger":[["alter", "לשנות", "M"], ["after", "אחרי", "M"]],
 "angle":[["ankle", "קרסול", "L:g:k"], ["apple", "תפוח", "M"]],
 "ankle":[["angle", "זווית", "L:k:g"], ["apple", "תפוח", "M"]],
 "annual":[["actual", "ממשי, אמיתי", "M"], ["animal", "חיה", "M"]],
 "annually":[["annual", "שנתי", "F"]],
 "anomaly":[["animal", "חיה", "D"]],
 "anticipate":[["participate", "להשתתף", "D"]],
 "anymore":[["anyone", "מישהו, כל אחד", "D"]],
 "anyone":[["anymore", "עוד (לא עוד)", "D"], ["alone", "לבד", "D"]],
 "apart":[["part", "חלק", "E1:a"], ["alert", "ערני, להתריע", "M"]],
 "apology":[["analogy", "אנלוגיה, השוואה", "M"]],
 "apparel":[["apparent", "ברור, נראה לעין", "D"]],
 "apparent":[["apparel", "לבוש, ביגוד", "D"], ["apparently", "כנראה, לפי מה שנראה", "F"]],
 "apparently":[["apparent", "ברור, נראה לעין", "F"]],
 "appliance":[["alliance", "ברית", "D"]],
 "appropriate":[["appropriately", "בצורה הולמת", "F"]],
 "appropriately":[["appropriate", "מתאים", "F"]],
 "approval":[["approve", "לאשר", "D"]],
 "approve":[["improve", "לשפר", "M"], ["approval", "אישור", "D"]],
 "aptitude":[["attitude", "גישה, יחס", "L:p:t"]],
 "architectural":[["architecture", "אדריכלות", "D"]],
 "architecture":[["architectural", "אדריכלי", "D"]],
 "archive":[["active", "פעיל", "D"], ["arrive", "להגיע", "D"]],
 "ardent":[["absent", "נעדר", "M"], ["accent", "מבטא", "M"]],
 "area":[["arena", "זירה, אצטדיון", "E2:n"], ["are", "הם, אתם (בהווה)", "E1:a"]],
 "arena":[["area", "אזור", "E1:n"]],
 "argue":[["arise", "להתעורר, לצוץ", "M"]],
 "argument":[["augment", "להגדיל, להוסיף", "D"]],
 "arise":[["argue", "להתווכח, לטעון", "M"]],
 "army":[["arm", "זרוע", "F"]],
 "around":[["round", "עגול", "E1:a"]],
 "arrange":[["orange", "תפוז, כתום", "D"]],
 "array":[["area", "אזור", "D"], ["army", "צבא", "D"]],
 "arrival":[["arrive", "להגיע", "D"]],
 "arrive":[["active", "פעיל", "M"]],
 "arrow":[["narrow", "צר", "E2:n"], ["allow", "לאפשר", "M"]],
 "aside":[["aide", "עוזר, עוזרת", "E1:s"], ["side", "צד", "E1:a"]],
 "asleep":[["sleep", "לישון", "E1:a"]],
 "aspect":[["asset", "נכס", "D"], ["assert", "לטעון בתוקף", "M"]],
 "aspiration":[["inspiration", "השראה", "D"]],
 "aspire":[["praise", "לשבח", "A"], ["admire", "להעריץ, להתפעל מ", "M"], ["assure", "להבטיח, להרגיע", "M"]],
 "assemble":[["assembly", "אסיפה, טקס בית ספר", "L:e:y"]],
 "assembly":[["assemble", "להרכיב, להתאסף", "L:y:e"]],
 "assert":[["asset", "נכס", "E1:r"], ["assist", "לסייע", "M"]],
 "assertion":[["insertion", "הכנסה", "M"]],
 "assess":[["asset", "נכס", "D"], ["assert", "לטעון בתוקף", "M"]],
 "asset":[["assert", "לטעון בתוקף", "E2:r"]],
 "assign":[["align", "ליישר, להתאים", "D"], ["assist", "לסייע", "M"]],
 "assist":[["assert", "לטעון בתוקף", "M"]],
 "assistance":[["assistant", "עוזר, עוזרת", "D"], ["resistance", "התנגדות", "M"]],
 "assistant":[["assistance", "סיוע", "D"]],
 "associate":[["associated", "קשור, מזוהה עם", "F"]],
 "associated":[["associate", "לקשר, לשייך", "F"]],
 "assuage":[["sausage", "נקניקייה", "A"]],
 "assurance":[["insurance", "ביטוח", "M"]],
 "assure":[["aspire", "לשאוף", "M"]],
 "astute":[["acute", "חריף, חד", "D"], ["state", "מדינה, מצב", "D"]],
 "attain":[["obtain", "להשיג", "M"], ["retain", "לשמור, לשמר בזיכרון", "M"]],
 "attitude":[["aptitude", "כישרון, נטייה", "L:t:p"]],
 "attract":[["extract", "לחלץ. גם: קטע", "M"], ["abstract", "מופשט", "D"]],
 "attraction":[["attractive", "מושך, נאה", "M"]],
 "attractive":[["attraction", "אטרקציה, משיכה", "M"]],
 "auction":[["action", "פעולה", "E1:u"]],
 "audio":[["audit", "ביקורת חשבונות", "L:o:t"]],
 "audit":[["audio", "אודיו, קול", "L:t:o"], ["admit", "להודות", "M"], ["await", "לחכות ל", "M"]],
 "augment":[["segment", "מקטע", "M"], ["argument", "ויכוח, טיעון", "D"]],
 "authority":[["authorize", "להסמיך, לאשר", "M"]],
 "authorize":[["authority", "סמכות, רשות", "M"]],
 "await":[["wait", "לחכות", "E1:a"], ["admit", "להודות", "M"], ["audit", "ביקורת חשבונות", "M"]],
 "awkward":[["backward", "אחורה", "D"]],
 "backing":[["racing", "מירוץ", "D"], ["ranking", "דירוג", "M"]],
 "backward":[["awkward", "מביך, לא נוח", "D"]],
 "baggage":[["luggage", "מזוודות", "M"]],
 "balance":[["glance", "מבט חטוף", "D"], ["palace", "ארמון", "D"]],
 "ballet":[["ballot", "פתק הצבעה", "V:e:o"], ["wallet", "ארנק", "L:b:w"], ["basket", "סל", "M"]],
 "ballot":[["ballet", "בלט", "V:o:e"]],
 "banner":[["manner", "דרך, אופן", "L:b:m"]],
 "barely":[["hardly", "כמעט לא", "M"], ["namely", "דהיינו", "M"]],
 "bargain":[["margin", "שוליים, מרווח", "D"]],
 "barrier":[["married", "נשוי, נשואה", "M"], ["warrior", "לוחם", "M"]],
 "basic":[["basis", "בסיס", "L:c:s"]],
 "basis":[["basic", "בסיסי", "L:s:c"]],
 "battery":[["matter", "עניין. גם: חשוב", "D"], ["pattern", "דפוס, תבנית", "M"]],
 "battle":[["bottle", "בקבוק", "V:a:o"], ["cattle", "בקר", "L:b:c"]],
 "bean":[["been", "היה (צורה של be)", "H"], ["bead", "חרוז", "L:n:d"], ["beak", "מקור", "L:n:k"]],
 "beast":[["boast", "להתרברב", "V:e:o"], ["least", "הכי פחות", "L:b:l"], ["best", "הכי טוב", "E1:a"]],
 "beauty":[["beast", "חיה, בהמה", "D"], ["deputy", "סגן", "M"]],
 "become":[["before", "לפני", "M"]],
 "beef":[["been", "היה (צורה של be)", "L:f:n"], ["bee", "דבורה", "E1:f"]],
 "before":[["become", "להפוך, להיות", "M"], ["reform", "רפורמה", "M"]],
 "behalf":[["behave", "להתנהג", "M"]],
 "behave":[["weave", "לארוג", "D"], ["behalf", "מטעם", "M"]],
 "believe":[["relieved", "נרגע, שמח שזה נגמר", "D"]],
 "belong":[["along", "לאורך", "D"], ["below", "מתחת ל-", "D"]],
 "below":[["elbow", "מרפק", "A"], ["blow", "לנשוף", "E1:e"]],
 "bench":[["beach", "חוף ים", "L:n:a"]],
 "beneficial":[["beneficiary", "נהנה, מוטב", "D"]],
 "beneficiary":[["beneficial", "מועיל", "D"]],
 "bent":[["rent", "שכר דירה", "L:b:r"], ["belt", "חגורה", "L:n:l"], ["bend", "לכופף", "L:t:d"]],
 "beside":[["reside", "להתגורר", "L:b:r"]],
 "besides":[["reside", "להתגורר", "D"], ["beside", "ליד", "F"]],
 "betray":[["stray", "תועה, משוטט", "D"]],
 "beverage":[["coverage", "סיקור", "M"]],
 "beyond":[["behind", "מאחורי", "M"]],
 "billion":[["trillion", "טריליון", "D"], ["balloon", "בלון", "M"]],
 "biography":[["geography", "גיאוגרפיה", "M"]],
 "biological":[["ecological", "אקולוגי", "M"]],
 "biology":[["apology", "התנצלות", "M"]],
 "black":[["block", "גוש, בלוק", "V:a:o"], ["blank", "ריק (לא כתוב)", "L:c:n"], ["back", "גב, אחורה", "E1:l"]],
 "blade":[["badge", "תג", "M"], ["bride", "כלה", "M"]],
 "bland":[["blond", "בלונדיני", "V:a:o"], ["blend", "לערבב", "V:a:e"], ["blind", "עיוור", "V:a:i"]],
 "blank":[["black", "שחור", "L:n:c"], ["bland", "תפל", "L:k:d"], ["bank", "בנק. גם: גדת נהר", "E1:l"]],
 "blanket":[["basket", "סל", "D"], ["planet", "כוכב לכת", "D"]],
 "bleed":[["blend", "לערבב", "L:e:n"], ["breed", "להתרבות, לגדל", "L:l:r"], ["bland", "תפל", "M"]],
 "bless":[["less", "פחות", "E1:b"]],
 "block":[["black", "שחור", "V:o:a"], ["lock", "מנעול", "E1:b"], ["blank", "ריק (לא כתוב)", "M"]],
 "blog":[["blow", "לנשוף", "L:g:w"], ["log", "בול עץ", "E1:b"]],
 "blond":[["bland", "תפל", "V:o:a"], ["blend", "לערבב", "V:o:e"], ["blind", "עיוור", "V:o:i"]],
 "boast":[["beast", "חיה, בהמה", "V:o:e"], ["boost", "לשפר, להגביר", "V:a:o"], ["coast", "חוף", "L:b:c"]],
 "body":[["boy", "ילד, בן", "E1:d"]],
 "bolster":[["foster", "לטפח", "D"], ["poster", "פוסטר", "D"]],
 "bond":[["band", "להקה", "V:o:a"], ["bend", "לכופף", "V:o:e"], ["fond", "אוהב, חיבה", "L:b:f"]],
 "boost":[["boast", "להתרברב", "V:o:a"], ["boot", "מגף", "E1:s"], ["beast", "חיה, בהמה", "M"]],
 "border":[["bother", "להפריע, לטרוח", "M"]],
 "boredom":[["bedroom", "חדר שינה", "A"]],
 "boring":[["going", "הולך", "D"], ["spring", "אביב. גם: קפיץ", "M"]],
 "borrow":[["arrow", "חץ", "D"], ["horror", "אימה", "M"]],
 "bother":[["mother", "אמא", "L:b:m"], ["other", "אחר", "E1:b"], ["border", "גבול", "M"]],
 "bottom":[["cotton", "כותנה", "M"], ["bottle", "בקבוק", "M"]],
 "branch":[["breach", "הפרה, פרצה", "M"]],
 "brand":[["bland", "תפל", "L:r:l"], ["grand", "גדול, מפואר", "L:b:g"], ["braid", "צמה", "L:n:i"]],
 "breach":[["preach", "להטיף", "L:b:p"], ["reach", "להגיע", "E1:b"], ["breath", "נשימה", "L:c:t"]],
 "breeze":[["freeze", "לקפוא", "L:b:f"]],
 "brief":[["fiber", "סיב", "A"], ["grief", "צער", "L:b:g"]],
 "briefly":[["brief", "קצר", "F"]],
 "broad":[["board", "לוח. גם: לעלות (על ספינה או מטוס)", "A"], ["bread", "לחם", "V:o:e"], ["abroad", "בחו\"ל", "E2:a"]],
 "broadcast":[["broadcaster", "שדרן", "F"]],
 "broadcaster":[["broadcast", "שידור", "F"]],
 "broadly":[["broad", "רחב", "F"], ["boldly", "באומץ", "D"]],
 "broken":[["broke", "שבר", "E1:n"]],
 "browser":[["brother", "אח", "M"]],
 "buddy":[["muddy", "מלא בוץ", "L:b:m"], ["bunny", "ארנבון", "M"]],
 "budget":[["bucket", "דלי", "M"]],
 "buffer":[["offer", "הצעה. גם: להציע", "D"]],
 "build":[["built", "בנה", "L:d:t"]],
 "burden":[["border", "גבול", "M"], ["sudden", "פתאומי", "M"]],
 "burial":[["rural", "כפרי", "D"], ["trial", "ניסיון", "D"]],
 "burst":[["beast", "חיה, בהמה", "M"], ["boast", "להתרברב", "M"], ["boost", "לשפר, להגביר", "M"]],
 "cajole":[["cattle", "בקר", "M"], ["candle", "נר", "M"], ["castle", "טירה", "M"]],
 "calculate":[["circulate", "להסתובב, להפיץ", "M"]],
 "calculation":[["circulation", "זרימה, תפוצה", "M"]],
 "camp":[["came", "בא", "L:p:e"], ["lamp", "מנורה", "L:c:l"], ["cap", "כובע מצחייה", "E1:m"]],
 "campus":[["famous", "מפורסם", "M"]],
 "cancel":[["panel", "לוח / צוות שופטים", "D"], ["channel", "ערוץ", "D"]],
 "candid":[["candy", "סוכרייה", "D"], ["candle", "נר", "M"]],
 "captain":[["certain", "בטוח, מסוים", "M"], ["contain", "להכיל", "M"]],
 "carbon":[["cargo", "מטען", "D"], ["harbor", "נמל", "M"]],
 "career":[["carve", "לפסל, לחצוב", "D"], ["cater", "לספק (אוכל), להתאים", "D"]],
 "cargo":[["carry", "לשאת", "M"], ["carve", "לפסל, לחצוב", "M"]],
 "carriage":[["marriage", "נישואין", "L:c:m"]],
 "carry":[["marry", "להתחתן", "L:c:m"], ["candy", "סוכרייה", "M"]],
 "carve":[["care", "אכפתיות, לדאוג", "E1:v"], ["cause", "סיבה, לגרום", "M"], ["cable", "כבל", "M"]],
 "cashier":[["cashew", "קשיו", "D"]],
 "casual":[["visual", "חזותי", "M"], ["coastal", "חופי", "D"]],
 "catalyst":[["analyst", "אנליסט", "D"]],
 "cater":[["react", "להגיב", "A"], ["trace", "עקבה, סימן", "A"], ["later", "מאוחר יותר", "L:c:l"]],
 "cattle":[["battle", "קרב, מאבק", "L:c:b"], ["castle", "טירה", "L:t:s"], ["cajole", "לשדל", "M"]],
 "cause":[["sauce", "רוטב", "A"], ["pause", "לעצור רגע", "L:c:p"], ["clause", "סעיף, פסוקית", "E2:l"]],
 "cautious":[["curious", "סקרן", "D"]],
 "cease":[["lease", "חוזה שכירות", "L:c:l"], ["ease", "קלות", "E1:c"], ["cause", "סיבה, לגרום", "M"]],
 "celebrity":[["celebrate", "לחגוג", "M"]],
 "century":[["venture", "מיזם", "M"], ["center", "מרכז", "D"]],
 "certain":[["captain", "קפטן", "M"], ["contain", "להכיל", "M"]],
 "chamber":[["chapter", "פרק", "M"], ["charter", "אמנה, שכירת כלי תחבורה", "M"]],
 "channel":[["cancel", "לבטל", "D"]],
 "chaos":[["chess", "שחמט", "M"]],
 "chapter":[["charter", "אמנה, שכירת כלי תחבורה", "L:p:r"], ["chamber", "תא, חדר", "M"], ["cheaper", "זול יותר", "M"]],
 "charge":[["cargo", "מטען", "D"], ["carve", "לפסל, לחצוב", "D"]],
 "charity":[["clarity", "בהירות, צלילות", "L:h:l"]],
 "charm":[["chart", "תרשים", "L:m:t"], ["harm", "נזק", "E1:c"]],
 "charming":[["chatting", "משוחח", "M"]],
 "charter":[["chapter", "פרק", "L:r:p"], ["chamber", "תא, חדר", "M"]],
 "chef":[["chief", "ראש, מנהיג", "E2:i"], ["chew", "ללעוס", "L:f:w"]],
 "chief":[["chef", "שף", "E1:i"]],
 "choir":[["chair", "כיסא", "V:o:a"]],
 "chronic":[["ironic", "אירוני", "D"]],
 "circulate":[["calculate", "לחשב", "M"]],
 "circulation":[["calculation", "חישוב", "M"]],
 "civic":[["civil", "אזרחי", "L:c:l"], ["comic", "קומיקס / מצחיק", "M"]],
 "civil":[["civic", "אזרחי", "L:l:c"]],
 "claim":[["charm", "קסם", "M"], ["clash", "עימות, להתנגש", "M"]],
 "clarify":[["clarity", "בהירות, צלילות", "L:f:t"]],
 "clarity":[["charity", "צדקה, ארגון צדקה", "L:l:h"], ["clarify", "להבהיר", "L:t:f"]],
 "clash":[["class", "כיתה", "L:h:s"], ["crash", "התרסקות, תאונה", "L:l:r"], ["flash", "הבזק", "L:c:f"]],
 "class":[["clash", "עימות, להתנגש", "L:s:h"], ["glass", "זכוכית / כוס", "L:c:g"], ["chess", "שחמט", "M"]],
 "classic":[["classify", "לסווג", "D"], ["plastic", "פלסטיק", "M"]],
 "classify":[["clarify", "להבהיר", "D"], ["classic", "קלאסי", "D"]],
 "clause":[["cause", "סיבה, לגרום", "E1:l"]],
 "clean":[["clear", "ברור, שקוף", "L:n:r"], ["lean", "רזה", "E1:c"], ["clown", "ליצן", "M"]],
 "clear":[["clean", "נקי", "L:r:n"]],
 "client":[["cogent", "משכנע, חזק", "M"]],
 "cliff":[["chief", "ראש, מנהיג", "M"], ["stiff", "נוקשה, תפוס", "M"]],
 "clinic":[["civic", "אזרחי", "D"]],
 "clinical":[["cynical", "ציני", "D"]],
 "club":[["clue", "רמז", "L:b:e"], ["cub", "גור של דוב או אריה", "E1:l"]],
 "coalition":[["condition", "תנאי", "M"]],
 "coastal":[["crystal", "גביש", "M"]],
 "coerce":[["force", "כוח, לכפות", "D"], ["source", "מקור", "M"]],
 "cogent":[["client", "לקוח", "M"]],
 "coherent":[["inherent", "טבוע, מובנה", "M"]],
 "coincide":[["concede", "להודות, לוותר", "D"], ["concise", "תמציתי", "D"]],
 "coincidence":[["confidence", "ביטחון עצמי, אמון", "D"]],
 "collect":[["connect", "לחבר", "M"], ["correct", "נכון, לתקן", "M"]],
 "collective":[["collection", "אוסף", "M"]],
 "collector":[["collection", "אוסף", "D"]],
 "college":[["allege", "לטעון (בלי הוכחה)", "D"], ["collect", "לאסוף", "M"]],
 "collision":[["coalition", "קואליציה", "M"]],
 "column":[["volume", "עוצמת קול, כרך", "M"]],
 "combination":[["nomination", "מועמדות", "D"]],
 "comedy":[["comply", "לציית", "M"]],
 "comic":[["civic", "אזרחי", "M"]],
 "command":[["common", "נפוץ, משותף", "D"], ["company", "חברה (עסק). גם: חברה לשיחה", "M"]],
 "commander":[["command", "פקודה", "F"]],
 "commence":[["commerce", "מסחר", "L:n:r"]],
 "commerce":[["commence", "להתחיל (רשמי)", "L:r:n"]],
 "commission":[["compassion", "חמלה", "M"]],
 "commissioner":[["commission", "ועדה, עמלה", "F"]],
 "commodity":[["community", "קהילה", "M"]],
 "common":[["cotton", "כותנה", "M"]],
 "commonly":[["common", "נפוץ, משותף", "F"]],
 "community":[["commodity", "סחורה, מוצר גלם", "M"]],
 "commute":[["compute", "לחשב", "L:m:p"], ["compete", "להתחרות", "M"]],
 "companion":[["compassion", "חמלה", "D"]],
 "company":[["comply", "לציית", "D"], ["command", "פקודה", "M"]],
 "comparative":[["cooperative", "שיתופי", "M"]],
 "compare":[["compile", "לאסוף ולערוך", "M"], ["compose", "לחבר (מוזיקה)", "M"], ["compute", "לחשב", "M"]],
 "compassion":[["commission", "ועדה, עמלה", "M"]],
 "competence":[["competent", "מוכשר, מיומן", "D"]],
 "competent":[["component", "רכיב", "M"]],
 "compile":[["compare", "להשוות", "M"], ["compose", "לחבר (מוזיקה)", "M"], ["compute", "לחשב", "M"]],
 "complement":[["competent", "מוכשר, מיומן", "D"], ["implement", "ליישם", "D"]],
 "complex":[["comply", "לציית", "D"], ["compile", "לאסוף ולערוך", "M"]],
 "comply":[["comedy", "קומדיה", "M"]],
 "component":[["competent", "מוכשר, מיומן", "M"]],
 "compose":[["composer", "מלחין", "E2:r"], ["compare", "להשוות", "M"], ["compile", "לאסוף ולערוך", "M"]],
 "composer":[["compose", "לחבר (מוזיקה)", "E1:r"], ["computer", "מחשב", "M"]],
 "composition":[["opposition", "התנגדות, אופוזיציה", "D"]],
 "comprise":[["compile", "לאסוף ולערוך", "D"], ["compose", "לחבר (מוזיקה)", "D"]],
 "compute":[["compete", "להתחרות", "V:u:e"], ["commute", "לנסוע לעבודה, נסיעה יומית", "L:p:m"], ["compare", "להשוות", "M"]],
 "conceal":[["cancel", "לבטל", "D"], ["concede", "להודות, לוותר", "M"]],
 "concede":[["concise", "תמציתי", "M"]],
 "conceive":[["concede", "להודות, לוותר", "D"], ["concise", "תמציתי", "D"]],
 "concept":[["conceal", "להסתיר", "M"], ["concede", "להודות, לוותר", "M"]],
 "conception":[["concession", "ויתור", "M"]],
 "concession":[["confession", "הודאה", "L:c:f"], ["conception", "רעיון, תפיסה", "M"]],
 "concise":[["concede", "להודות, לוותר", "M"], ["confuse", "לבלבל", "M"]],
 "conclude":[["concede", "להודות, לוותר", "D"], ["include", "לכלול", "D"]],
 "condone":[["confine", "להגביל, לכלוא", "M"]],
 "conduct":[["connect", "לחבר", "M"], ["contact", "קשר, ליצור קשר", "M"]],
 "confer":[["copper", "נחושת", "M"]],
 "conference":[["confidence", "ביטחון עצמי, אמון", "M"]],
 "confess":[["confer", "להתייעץ, להעניק", "D"], ["confuse", "לבלבל", "M"]],
 "confession":[["concession", "ויתור", "L:f:c"]],
 "confidence":[["conference", "כנס", "M"]],
 "confine":[["condone", "לגלות סובלנות כלפי (מעשה רע)", "M"], ["confuse", "לבלבל", "M"]],
 "confirm":[["confer", "להתייעץ, להעניק", "D"], ["confine", "להגביל, לכלוא", "M"]],
 "conflict":[["inflict", "להסב, לגרום", "D"]],
 "confuse":[["concise", "תמציתי", "M"], ["confine", "להגביל, לכלוא", "M"]],
 "confused":[["confuse", "לבלבל", "F"]],
 "confusing":[["confusion", "בלבול", "M"]],
 "confusion":[["confusing", "מבלבל", "M"], ["confession", "הודאה", "D"]],
 "congress":[["confess", "להודות", "D"]],
 "connect":[["collect", "לאסוף", "M"], ["conduct", "לערוך (ניסוי, סקר)", "M"], ["contact", "קשר, ליצור קשר", "M"]],
 "connection":[["correction", "תיקון", "M"], ["collection", "אוסף", "M"]],
 "conquer":[["confer", "להתייעץ, להעניק", "D"], ["consumer", "צרכן", "D"]],
 "consent":[["consist", "להיות מורכב מ", "M"], ["consult", "להתייעץ", "M"]],
 "conservation":[["conversation", "שיחה", "A"]],
 "conservative":[["conservation", "שימור", "M"]],
 "conserve":[["observe", "להתבונן", "D"], ["conceive", "להעלות על הדעת", "M"]],
 "consist":[["consent", "הסכמה", "M"], ["consult", "להתייעץ", "M"], ["contest", "תחרות", "M"]],
 "consistency":[["consistent", "עקבי", "D"]],
 "consistent":[["consistency", "עקביות", "D"]],
 "constant":[["consent", "הסכמה", "D"], ["contact", "קשר, ליצור קשר", "D"]],
 "constitute":[["institute", "מכון", "D"]],
 "constitution":[["institution", "מוסד", "D"]],
 "constitutional":[["institutional", "מוסדי", "D"]],
 "construct":[["contract", "חוזה", "D"], ["instruct", "להורות, ללמד", "D"]],
 "consult":[["consent", "הסכמה", "M"], ["consist", "להיות מורכב מ", "M"]],
 "consume":[["consumer", "צרכן", "E2:r"], ["costume", "תחפושת", "M"]],
 "consumer":[["consume", "לצרוך", "E1:r"]],
 "contact":[["contract", "חוזה", "E2:r"], ["conduct", "לערוך (ניסוי, סקר)", "M"], ["connect", "לחבר", "M"]],
 "contain":[["captain", "קפטן", "M"], ["certain", "בטוח, מסוים", "M"]],
 "container":[["contain", "להכיל", "F"]],
 "contempt":[["concept", "מושג, רעיון", "D"], ["contest", "תחרות", "D"]],
 "contend":[["intend", "מתכוון", "D"], ["consent", "הסכמה", "M"]],
 "contender":[["contend", "להתמודד, לטעון", "F"]],
 "contention":[["convention", "כנס, מוסכמה", "L:t:v"]],
 "continue":[["confine", "להגביל, לכלוא", "D"]],
 "contract":[["contrast", "ניגוד", "L:c:s"], ["contact", "קשר, ליצור קשר", "E1:r"]],
 "contrary":[["contract", "חוזה", "M"], ["contrast", "ניגוד", "M"]],
 "contrast":[["contract", "חוזה", "L:s:c"]],
 "contribute":[["contributor", "תורם, כותב", "D"]],
 "contribution":[["contributor", "תורם, כותב", "D"]],
 "contributor":[["contribute", "לתרום", "D"], ["contribution", "תרומה", "D"]],
 "convenience":[["convenient", "נוח", "D"]],
 "convenient":[["convenience", "נוחות", "D"]],
 "convention":[["contention", "טענה, מחלוקת", "L:v:t"], ["conversion", "המרה", "M"]],
 "conversation":[["conservation", "שימור", "A"]],
 "conversion":[["convention", "כנס, מוסכמה", "M"]],
 "convert":[["confer", "להתייעץ, להעניק", "D"], ["convey", "להעביר (מסר)", "D"]],
 "convey":[["cover", "לכסות, כיסוי", "D"], ["confer", "להתייעץ, להעניק", "M"]],
 "cooperate":[["corporate", "תאגידי", "M"]],
 "cooperative":[["comparative", "השוואתי", "M"]],
 "coordinate":[["coordinator", "רכז", "D"]],
 "coordination":[["coordinator", "רכז", "D"]],
 "coordinator":[["coordinate", "לתאם", "D"], ["coordination", "תיאום", "D"]],
 "copper":[["confer", "להתייעץ, להעניק", "M"]],
 "copy":[["cop", "שוטר", "F"]],
 "core":[["care", "אכפתיות, לדאוג", "V:o:a"], ["more", "יותר, עוד", "L:c:m"], ["score", "תוצאה, ניקוד", "E2:s"]],
 "corporate":[["cooperate", "לשתף פעולה", "M"]],
 "correct":[["collect", "לאסוף", "M"], ["connect", "לחבר", "M"], ["corrupt", "מושחת", "M"]],
 "correction":[["connection", "קשר", "M"], ["corruption", "שחיתות", "M"], ["collection", "אוסף", "M"]],
 "correctly":[["currently", "כרגע", "M"], ["correct", "נכון, לתקן", "F"]],
 "correlation":[["correction", "תיקון", "D"]],
 "correspondence":[["correspondent", "כתב", "D"]],
 "correspondent":[["corresponding", "מקביל, תואם", "M"], ["correspondence", "התכתבות", "D"]],
 "corresponding":[["correspondent", "כתב", "M"]],
 "corrupt":[["correct", "נכון, לתקן", "M"]],
 "corruption":[["correction", "תיקון", "M"]],
 "costume":[["consume", "לצרוך", "M"]],
 "cotton":[["common", "נפוץ, משותף", "M"]],
 "cover":[["over", "מעל, מעבר", "E1:c"], ["cater", "לספק (אוכל), להתאים", "M"]],
 "coverage":[["beverage", "משקה", "M"]],
 "craft":[["draft", "טיוטה", "L:c:d"]],
 "crash":[["crush", "למעוך", "V:a:u"], ["clash", "עימות, להתנגש", "L:r:l"], ["trash", "זבל", "L:c:t"]],
 "create":[["cease", "להפסיק", "D"], ["treat", "פינוק", "D"]],
 "creative":[["creature", "יצור", "M"]],
 "creator":[["create", "ליצור", "D"], ["predator", "טורף", "D"]],
 "credit":[["direct", "ישיר", "A"]],
 "crisis":[["crisp", "פריך", "D"]],
 "cruel":[["fuel", "דלק", "D"], ["crush", "למעוך", "M"]],
 "crush":[["crash", "התרסקות, תאונה", "V:u:a"], ["rush", "למהר", "E1:c"], ["clash", "עימות, להתנגש", "M"]],
 "crystal":[["coastal", "חופי", "M"]],
 "cultivate":[["ultimate", "אולטימטיבי, סופי", "D"]],
 "cultural":[["culture", "תרבות", "D"]],
 "curious":[["furious", "זועם", "L:c:f"]],
 "curly":[["jury", "חבר מושבעים", "D"], ["carry", "לשאת", "M"]],
 "currency":[["currently", "כרגע", "D"]],
 "currently":[["currency", "מטבע (כסף של מדינה)", "D"], ["correctly", "נכון, בצורה נכונה", "M"]],
 "curtail":[["certain", "בטוח, מסוים", "M"]],
 "curved":[["carve", "לפסל, לחצוב", "D"], ["survey", "סקר", "M"]],
 "customer":[["customs", "מכס", "D"]],
 "customs":[["customer", "לקוח", "D"]],
 "cutting":[["outing", "טיול קצר", "D"], ["getting", "מקבל, נעשה", "M"]],
 "cycle":[["cable", "כבל", "M"]],
 "cynical":[["typical", "אופייני", "M"], ["clinical", "קליני", "D"]],
 "dancing":[["racing", "מירוץ", "D"], ["ranking", "דירוג", "M"]],
 "dawn":[["wand", "שרביט", "A"], ["down", "למטה", "V:a:o"], ["lawn", "מדשאה", "L:d:l"]],
 "deadline":[["headline", "כותרת", "L:d:h"]],
 "deal":[["dual", "כפול", "V:e:u"], ["dear", "יקר, יקרה", "L:l:r"], ["meal", "ארוחה", "L:d:m"]],
 "dealer":[["leader", "מנהיג", "A"]],
 "dear":[["dare", "להעז", "A"], ["read", "לקרוא", "A"], ["deal", "עסקה", "L:r:l"]],
 "dearth":[["hatred", "שנאה", "A"], ["thread", "חוט", "A"], ["earth", "כדור הארץ, אדמה", "E1:d"]],
 "debt":[["debut", "הופעת בכורה", "E2:u"]],
 "debut":[["debt", "חוב", "E1:u"]],
 "decade":[["declare", "להכריז", "D"]],
 "decent":[["recent", "אחרון, לאחרונה", "L:d:r"], ["descent", "ירידה", "E2:s"]],
 "decisive":[["decision", "החלטה", "M"]],
 "declare":[["decline", "לרדת, לדחות בנימוס", "M"]],
 "decline":[["declare", "להכריז", "M"]],
 "decrease":[["increase", "לעלות, עלייה", "M"]],
 "dedicated":[["delicate", "עדין, שביר", "D"], ["educated", "משכיל, בעל השכלה", "D"]],
 "dedication":[["medication", "תרופה, טיפול תרופתי", "L:d:m"]],
 "deduce":[["reduce", "להפחית", "L:d:r"], ["device", "מכשיר", "M"]],
 "deem":[["deep", "עמוק", "L:m:p"]],
 "defeat":[["defect", "פגם", "L:a:c"]],
 "defect":[["defeat", "להביס", "L:c:a"], ["depict", "לתאר בציור או במילים", "M"], ["direct", "ישיר", "M"]],
 "defend":[["depend", "להיות תלוי", "L:f:p"], ["demand", "ביקוש, דרישה", "M"]],
 "defender":[["defense", "הגנה", "D"], ["defend", "להגן", "F"]],
 "defense":[["defend", "להגן", "D"], ["defender", "מגן", "D"]],
 "deference":[["reference", "התייחסות, מראה מקום", "L:d:r"]],
 "deficiency":[["efficiency", "יעילות", "M"]],
 "deficit":[["defect", "פגם", "D"], ["depict", "לתאר בציור או במילים", "D"]],
 "definite":[["deficit", "גירעון", "D"], ["definitely", "בהחלט", "F"]],
 "definitely":[["definite", "בטוח, ברור", "F"]],
 "delay":[["deal", "עסקה", "D"], ["dear", "יקר, יקרה", "D"]],
 "delegate":[["delicate", "עדין, שביר", "M"]],
 "deliberate":[["delineate", "לתאר בבירור, לתחום", "D"], ["deliberately", "בכוונה", "F"]],
 "deliberately":[["deliberate", "מכוון, מתוכנן", "F"]],
 "delicate":[["delegate", "נציג", "M"]],
 "delighted":[["delight", "עונג", "F"]],
 "delineate":[["delicate", "עדין, שביר", "D"], ["deliberate", "מכוון, מתוכנן", "D"]],
 "deliver":[["derive", "לגזור, לנבוע", "D"], ["delivery", "משלוח", "F"]],
 "delivery":[["deliver", "להביא עד הבית, לספק", "F"]],
 "demand":[["defend", "להגן", "M"], ["depend", "להיות תלוי", "M"]],
 "denial":[["mental", "נפשי, מחשבתי", "M"], ["rental", "השכרה", "M"]],
 "dense":[["sense", "תחושה, היגיון", "L:d:s"]],
 "density":[["entity", "ישות, גוף", "D"], ["identity", "זהות", "D"]],
 "depart":[["depict", "לתאר בציור או במילים", "M"], ["desert", "מדבר", "M"]],
 "department":[["apartment", "דירה", "D"]],
 "depend":[["defend", "להגן", "L:p:f"], ["demand", "ביקוש, דרישה", "M"]],
 "dependence":[["dependent", "תלוי", "D"]],
 "dependent":[["dependence", "תלות", "D"]],
 "depict":[["defect", "פגם", "M"], ["depart", "לצאת, לעזוב", "M"]],
 "deploy":[["deputy", "סגן", "M"]],
 "deployment":[["employment", "תעסוקה, עבודה", "M"]],
 "depressed":[["impressed", "מתרשם", "M"]],
 "depressing":[["depression", "דיכאון. גם: שפל", "M"]],
 "depression":[["depressing", "מדכא", "M"], ["expression", "ביטוי, הבעה", "M"]],
 "deprive":[["derive", "לגזור, לנבוע", "E1:p"]],
 "depth":[["debt", "חוב", "D"], ["adept", "מיומן", "M"]],
 "deputy":[["deploy", "לפרוס", "M"]],
 "derive":[["deprive", "לשלול", "E2:p"], ["drive", "לנהוג", "E1:e"]],
 "descend":[["descent", "ירידה", "L:d:t"]],
 "descent":[["descend", "לרדת", "L:t:d"], ["decent", "הגון, סביר", "E1:s"]],
 "description":[["prescription", "מרשם", "D"]],
 "desert":[["rested", "נח", "A"], ["depart", "לצאת, לעזוב", "M"], ["divert", "להסיט", "M"]],
 "deserve":[["reserve", "להזמין מראש", "L:d:r"]],
 "desire":[["reside", "להתגורר", "A"]],
 "desperate":[["disparate", "שונים מאוד", "M"], ["desperately", "נואשות", "F"]],
 "desperately":[["desperate", "נואש", "F"]],
 "destination":[["distinction", "הבחנה, הבדל", "M"]],
 "destruction":[["destructive", "הרסני", "M"], ["restriction", "הגבלה", "M"]],
 "destructive":[["destruction", "הרס", "M"]],
 "detection":[["detective", "בלש", "M"], ["rejection", "דחייה", "M"]],
 "detective":[["detection", "גילוי", "M"], ["selective", "בררני", "M"]],
 "determine":[["determined", "נחוש", "F"]],
 "determined":[["determine", "לקבוע, להחליט", "F"]],
 "device":[["devise", "להמציא תכנית", "L:c:s"], ["deduce", "להסיק", "M"], ["devote", "להקדיש", "M"]],
 "devise":[["device", "מכשיר", "L:s:c"], ["revise", "לחזור על חומר. גם: לתקן", "L:d:r"], ["devote", "להקדיש", "M"]],
 "devote":[["device", "מכשיר", "M"], ["devise", "להמציא תכנית", "M"], ["delete", "למחוק", "M"]],
 "diagnose":[["diagnosis", "אבחנה", "D"]],
 "diagnosis":[["diagnose", "לאבחן", "D"]],
 "diary":[["dirty", "מלוכלך", "M"], ["dizzy", "סחרחורת, מסוחרר", "M"]],
 "difference":[["deference", "כבוד, הערכה", "D"], ["different", "שונה", "D"]],
 "direct":[["credit", "אשראי", "A"], ["defect", "פגם", "M"]],
 "dirty":[["diary", "יומן אישי", "M"], ["dizzy", "סחרחורת, מסוחרר", "M"]],
 "disability":[["inability", "חוסר יכולת", "D"]],
 "disclose":[["dispose", "להשליך, לסלק", "D"]],
 "discourage":[["discourse", "שיח", "D"]],
 "discourse":[["discourage", "להרתיע, לייאש", "D"]],
 "discuss":[["dismiss", "לפטר, לדחות", "M"]],
 "disk":[["desk", "שולחן כתיבה", "V:i:e"], ["dish", "צלחת", "L:k:h"]],
 "dismiss":[["discuss", "לדון", "M"]],
 "disparate":[["desperate", "נואש", "M"], ["disparity", "פער", "M"]],
 "disparity":[["disparate", "שונים מאוד", "M"]],
 "displace":[["display", "תצוגה", "D"]],
 "display":[["displace", "לעקור, לסלק ממקום", "D"]],
 "disposal":[["dispose", "להשליך, לסלק", "D"]],
 "dispose":[["dispute", "מחלוקת, לערער", "M"]],
 "dispute":[["dispose", "להשליך, לסלק", "M"]],
 "distance":[["distant", "רחוק", "D"], ["distinct", "נבדל, ברור", "M"]],
 "distant":[["instant", "מיידי", "M"], ["distance", "מרחק", "D"]],
 "distinct":[["distract", "להסיח דעת", "M"]],
 "distinction":[["destination", "יעד", "M"], ["distinctive", "ייחודי, מובחן", "M"]],
 "distinctive":[["distinction", "הבחנה, הבדל", "M"]],
 "distract":[["distinct", "נבדל, ברור", "M"]],
 "diverge":[["diverse", "מגוון", "L:g:s"]],
 "diverse":[["diverge", "להתפצל", "L:s:g"]],
 "divert":[["desert", "מדבר", "M"]],
 "divide":[["divine", "אלוהי, נפלא", "L:d:n"]],
 "divine":[["divide", "לחלק", "L:n:d"]],
 "dizzy":[["diary", "יומן אישי", "M"], ["dirty", "מלוכלך", "M"]],
 "document":[["monument", "אנדרטה", "M"]],
 "domain":[["remain", "להישאר", "M"], ["drain", "לנקז", "D"]],
 "dominance":[["dominant", "דומיננטי", "D"], ["dominate", "לשלוט, להיות דומיננטי", "D"]],
 "dominant":[["dominate", "לשלוט, להיות דומיננטי", "M"], ["dominance", "דומיננטיות", "D"]],
 "dominate":[["nominate", "למנות, להציע", "L:d:n"]],
 "donation":[["duration", "משך", "M"]],
 "donor":[["door", "דלת", "E1:n"]],
 "dormant":[["format", "פורמט, מתכונת", "D"]],
 "dose":[["does", "עושה. בשאלה: האם", "A"], ["lose", "להפסיד, לאבד", "L:d:l"], ["done", "גמור, נעשה", "L:s:n"]],
 "down":[["dawn", "שחר", "V:o:a"], ["town", "עיירה", "L:d:t"]],
 "draft":[["drift", "להיסחף", "V:a:i"], ["craft", "מלאכה", "L:d:c"]],
 "drag":[["draw", "לצייר", "L:g:w"], ["rag", "סמרטוט", "E1:d"]],
 "drama":[["data", "נתונים", "D"], ["drag", "לגרור", "D"]],
 "dramatic":[["pragmatic", "פרגמטי, מעשי", "D"]],
 "drift":[["draft", "טיוטה", "V:i:a"]],
 "driving":[["divine", "אלוהי, נפלא", "D"], ["drinking", "שותה", "D"]],
 "drought":[["brought", "הביא", "L:d:b"]],
 "dual":[["deal", "עסקה", "V:u:e"]],
 "duration":[["donation", "תרומה", "M"]],
 "dust":[["gust", "משב רוח", "L:d:g"]],
 "eager":[["agree", "להסכים", "A"]],
 "earn":[["near", "ליד, קרוב", "A"], ["warn", "להזהיר", "L:e:w"], ["learn", "ללמוד", "E2:l"]],
 "earth":[["heart", "לב", "A"], ["dearth", "מחסור", "E2:d"]],
 "ease":[["easy", "קל", "L:e:y"], ["else", "אחר, נוסף", "L:a:l"], ["cease", "להפסיק", "E2:c"]],
 "eastern":[["fasten", "לחבר, לסגור", "D"], ["master", "לשלוט היטב ב-", "D"]],
 "easy":[["ease", "קלות", "L:y:e"], ["east", "מזרח", "L:y:t"]],
 "ecological":[["biological", "ביולוגי", "M"]],
 "economics":[["economist", "כלכלן", "M"]],
 "economist":[["economics", "כלכלה כמדע", "M"]],
 "edit":[["tide", "גאות ושפל", "A"], ["exit", "יציאה", "L:d:x"]],
 "edition":[["emotion", "רגש", "M"]],
 "editor":[["edition", "מהדורה", "D"]],
 "educate":[["emulate", "לחקות, לשאוף להידמות", "M"], ["educated", "משכיל, בעל השכלה", "F"]],
 "educated":[["dedicated", "מסור", "D"], ["educate", "לחנך, ללמד", "F"]],
 "education":[["duration", "משך", "D"], ["equation", "משוואה", "D"]],
 "effect":[["effort", "מאמץ", "M"], ["expect", "לצפות, לצפות ש-", "M"]],
 "effective":[["effectively", "ביעילות", "F"]],
 "effectively":[["effective", "יעיל", "F"]],
 "efficiency":[["efficient", "יעיל, חסכוני", "D"], ["deficiency", "חסר, מחסור", "M"]],
 "efficient":[["efficiency", "יעילות", "D"], ["sufficient", "מספיק", "D"]],
 "efficiently":[["efficiency", "יעילות", "D"], ["sufficiently", "במידה מספקת", "D"]],
 "effort":[["effect", "השפעה, תוצאה", "M"], ["export", "לייצא", "M"]],
 "either":[["bother", "להפריע, לטרוח", "M"], ["gather", "להתאסף, לאסוף", "M"]],
 "elect":[["erect", "להקים", "L:l:r"], ["select", "לבחור", "E2:s"], ["enact", "לחוקק, להציג", "M"]],
 "electronic":[["electronics", "אלקטרוניקה", "F"]],
 "electronics":[["electronic", "אלקטרוני", "F"]],
 "elegant":[["element", "יסוד, מרכיב", "M"]],
 "element":[["elegant", "אלגנטי", "M"]],
 "elevate":[["delegate", "נציג", "D"], ["elevator", "מעלית", "D"]],
 "elevator":[["elevate", "להעלות, להגביה", "D"]],
 "elicit":[["elect", "לבחור (בבחירות)", "D"], ["limit", "הגבלה, להגביל", "D"]],
 "elite":[["edit", "לערוך", "D"], ["else", "אחר, נוסף", "D"]],
 "else":[["ease", "קלות", "L:l:a"]],
 "embark":[["remark", "הערה", "M"]],
 "embed":[["embody", "להיות התגלמות של", "D"], ["member", "חבר בקבוצה", "D"]],
 "embody":[["embed", "לשבץ, לשלב", "D"]],
 "emerge":[["merge", "למזג", "E1:e"]],
 "emergence":[["emergency", "חירום", "L:e:y"]],
 "emergency":[["emergence", "הופעה, צמיחה", "L:y:e"]],
 "emission":[["mission", "משימה", "E1:e"]],
 "emotion":[["motion", "תנועה", "E1:e"], ["edition", "מהדורה", "M"]],
 "emotional":[["emotionally", "מבחינה רגשית", "F"]],
 "emotionally":[["emotional", "רגשי", "F"]],
 "emphasis":[["emphasize", "להדגיש", "D"]],
 "emphasize":[["emphasis", "דגש", "D"]],
 "empire":[["expire", "לפוג", "L:m:x"], ["entire", "שלם, כולו", "M"]],
 "employer":[["empower", "להעצים", "D"], ["employ", "להעסיק", "F"]],
 "employment":[["deployment", "פריסה", "M"]],
 "empower":[["employer", "מעסיק", "D"]],
 "empty":[["tempt", "לפתות", "M"], ["employ", "להעסיק", "D"]],
 "emulate":[["educate", "לחנך, ללמד", "M"], ["regulate", "להסדיר, לפקח", "D"]],
 "enable":[["noble", "אציל", "D"], ["liable", "אחראי", "M"]],
 "enact":[["exact", "מדויק", "L:n:x"], ["elect", "לבחור (בבחירות)", "M"], ["erect", "להקים", "M"]],
 "ending":[["eating", "אוכל", "M"]],
 "endorse":[["endure", "לשאת, להחזיק מעמד", "D"], ["enforce", "לאכוף", "M"]],
 "endorsement":[["enforcement", "אכיפה", "M"]],
 "endure":[["ensure", "להבטיח, לוודא", "L:d:s"], ["entire", "שלם, כולו", "M"]],
 "energy":[["entry", "כניסה", "D"], ["emerge", "להופיע, לצוץ", "M"]],
 "enforce":[["endorse", "לתמוך, לאשר", "M"]],
 "enforcement":[["endorsement", "תמיכה, אישור", "M"]],
 "engine":[["ending", "סוף, סיום", "M"], ["entire", "שלם, כולו", "M"]],
 "enhance":[["nuance", "ניואנס, גוון עדין", "D"], ["entrance", "כניסה", "D"]],
 "enigma":[["stigma", "סטיגמה, בושה חברתית", "M"]],
 "ensue":[["ensure", "להבטיח, לוודא", "E2:r"]],
 "ensure":[["endure", "לשאת, להחזיק מעמד", "L:s:d"], ["ensue", "לבוא בעקבות", "E1:r"], ["entire", "שלם, כולו", "M"]],
 "enthusiasm":[["enthusiast", "חובב נלהב", "L:m:t"]],
 "enthusiast":[["enthusiasm", "התלהבות", "L:t:m"]],
 "entire":[["empire", "אימפריה", "M"], ["endure", "לשאת, להחזיק מעמד", "M"], ["ensure", "להבטיח, לוודא", "M"]],
 "entitle":[["entire", "שלם, כולו", "D"], ["entity", "ישות, גוף", "D"]],
 "entity":[["entry", "כניסה", "D"], ["unity", "אחדות", "D"]],
 "entrance":[["enhance", "לשפר, להגביר", "D"]],
 "entry":[["enjoy", "ליהנות", "M"], ["every", "כל", "M"]],
 "episode":[["epitome", "התגלמות, דוגמה מושלמת", "M"]],
 "epitome":[["episode", "פרק בסדרה, אירוע", "M"]],
 "equal":[["dual", "כפול", "D"], ["equip", "לצייד", "M"]],
 "equality":[["quality", "איכות", "E1:e"]],
 "equation":[["education", "חינוך, השכלה", "D"]],
 "equip":[["quip", "הערה שנונה", "E1:e"]],
 "erect":[["elect", "לבחור (בבחירות)", "L:r:l"], ["enact", "לחוקק, להציג", "M"], ["exact", "מדויק", "M"]],
 "erode":[["rode", "רכב", "E1:e"]],
 "escape":[["scale", "סולם, קנה מידה", "D"], ["scope", "היקף, טווח", "D"]],
 "espouse":[["spouse", "בן או בת זוג", "E1:e"]],
 "essence":[["absence", "היעדרות", "M"]],
 "essential":[["essentially", "בעיקר, למעשה", "F"]],
 "essentially":[["essential", "חיוני", "F"]],
 "estate":[["state", "מדינה, מצב", "E1:e"]],
 "estimate":[["intimate", "אינטימי, קרוב", "M"], ["ultimate", "אולטימטיבי, סופי", "M"]],
 "eternal":[["external", "חיצוני", "E2:x"]],
 "ethic":[["ethnic", "אתני", "E2:n"]],
 "ethnic":[["ethic", "עיקרון מוסרי", "E1:n"]],
 "evacuate":[["evaluate", "להעריך", "L:c:l"]],
 "evaluate":[["evacuate", "לפנות", "L:l:c"]],
 "evaluation":[["evolution", "אבולוציה, התפתחות", "D"]],
 "event":[["even", "אפילו", "E1:t"]],
 "ever":[["over", "מעל, מעבר", "V:e:o"], ["even", "אפילו", "L:r:n"], ["eve", "ערב שלפני חג", "E1:r"]],
 "evidence":[["evident", "ברור, גלוי", "D"], ["residence", "מגורים, מעון", "D"]],
 "evident":[["evidence", "עדות, ראיות", "D"]],
 "evil":[["live", "לגור, לחיות", "A"]],
 "evoke":[["vote", "הצבעה, להצביע", "D"], ["erode", "לשחוק, להיסחף", "M"]],
 "evolution":[["solution", "פתרון", "D"], ["evaluation", "הערכה", "D"]],
 "evolutionary":[["revolutionary", "מהפכני", "E2:r"]],
 "evolve":[["evoke", "לעורר (זיכרון, רגש)", "D"], ["solve", "לפתור", "D"]],
 "exact":[["enact", "לחוקק, להציג", "L:x:n"], ["elect", "לבחור (בבחירות)", "M"], ["erect", "להקים", "M"]],
 "examine":[["example", "דוגמה", "M"]],
 "example":[["examine", "לבדוק, לבחון", "M"]],
 "exceed":[["except", "חוץ מ-", "M"], ["excess", "עודף", "M"]],
 "excellence":[["excellent", "מצוין", "D"]],
 "excellent":[["excellence", "מצוינות", "D"]],
 "except":[["expect", "לצפות, לצפות ש-", "A"]],
 "excess":[["exceed", "לעלות על, לחרוג", "M"], ["except", "חוץ מ-", "M"]],
 "excessive":[["exclusive", "בלעדי", "M"]],
 "exclude":[["include", "לכלול", "M"]],
 "exclusion":[["exclusive", "בלעדי", "M"], ["inclusion", "הכללה", "M"]],
 "exclusive":[["excessive", "מוגזם", "M"]],
 "exclusively":[["exclusive", "בלעדי", "F"]],
 "exert":[["expert", "מומחה", "E2:p"], ["exact", "מדויק", "M"]],
 "exhibit":[["inhibit", "לעכב, לדכא", "M"]],
 "exile":[["eagle", "נשר", "M"]],
 "exit":[["edit", "לערוך", "L:x:d"]],
 "expand":[["extend", "להאריך, להרחיב", "M"]],
 "expansion":[["extension", "הארכה, שלוחה", "M"], ["explosion", "פיצוץ", "M"]],
 "expect":[["except", "חוץ מ-", "A"], ["expert", "מומחה", "L:c:r"], ["effect", "השפעה, תוצאה", "M"]],
 "expert":[["export", "לייצא", "V:e:o"], ["expect", "לצפות, לצפות ש-", "L:r:c"], ["exert", "להפעיל, להתאמץ", "E1:p"]],
 "expire":[["empire", "אימפריה", "L:x:m"], ["entire", "שלם, כולו", "M"], ["expose", "לחשוף", "M"]],
 "explanation":[["exploration", "חקר", "M"]],
 "explicit":[["exploit", "לנצל", "D"], ["explicitly", "במפורש", "F"]],
 "explicitly":[["explicit", "מפורש", "F"]],
 "exploit":[["export", "לייצא", "D"], ["explicit", "מפורש", "D"]],
 "exploitation":[["exploration", "חקר", "D"]],
 "exploration":[["explanation", "הסבר", "M"]],
 "export":[["expert", "מומחה", "V:o:e"], ["effort", "מאמץ", "M"], ["expect", "לצפות, לצפות ש-", "M"]],
 "expose":[["expire", "לפוג", "M"]],
 "express":[["excess", "עודף", "D"], ["impress", "להרשים", "M"]],
 "expression":[["depression", "דיכאון. גם: שפל", "M"], ["impression", "רושם", "M"]],
 "extend":[["extent", "מידה, היקף", "L:d:t"], ["expand", "להתרחב, להרחיב", "M"]],
 "extension":[["expansion", "התרחבות", "M"]],
 "extensive":[["excessive", "מוגזם", "M"], ["extension", "הארכה, שלוחה", "M"]],
 "extensively":[["extensive", "נרחב", "F"]],
 "extent":[["extend", "להאריך, להרחיב", "L:t:d"]],
 "external":[["eternal", "נצחי", "E1:x"]],
 "extra":[["entry", "כניסה", "M"], ["exert", "להפעיל, להתאמץ", "M"]],
 "extract":[["attract", "למשוך, לעניין", "M"]],
 "extremely":[["extreme", "קיצוני", "F"]],
 "facet":[["face", "פנים", "E1:t"], ["faint", "חלש, להתעלף", "M"], ["fault", "אשמה", "M"]],
 "facility":[["ability", "יכולת", "D"], ["faculty", "סגל, פקולטה", "D"]],
 "factor":[["pastor", "כומר", "M"], ["factory", "מפעל", "F"]],
 "factory":[["victory", "ניצחון", "M"], ["factor", "גורם", "F"]],
 "faculty":[["facility", "מתקן", "D"]],
 "fail":[["foil", "נייר כסף", "V:a:o"], ["fair", "הוגן. גם: יריד", "L:l:r"], ["fall", "ליפול, סתיו", "L:i:l"]],
 "fairly":[["firmly", "בתקיפות, בחוזקה", "M"], ["family", "משפחה", "M"]],
 "fairness":[["fitness", "כושר גופני", "D"]],
 "faith":[["forth", "קדימה", "M"]],
 "false":[["ease", "קלות", "D"], ["else", "אחר, נוסף", "D"]],
 "fancy":[["face", "פנים", "D"], ["many", "הרבה", "D"]],
 "fasten":[["faster", "מהיר יותר", "L:n:r"]],
 "fate":[["fat", "שמן", "E1:e"], ["face", "פנים", "L:t:c"], ["gate", "שער", "L:f:g"]],
 "fear":[["dear", "יקר, יקרה", "L:f:d"], ["gear", "ציוד", "L:f:g"], ["hear", "לשמוע", "L:f:h"]],
 "feasible":[["sensible", "הגיוני, נבון", "M"]],
 "federal":[["funeral", "לוויה", "M"]],
 "fellow":[["yellow", "צהוב", "L:f:y"]],
 "fervor":[["flavor", "טעם", "M"]],
 "fiber":[["brief", "קצר", "A"]],
 "fighting":[["lighting", "תאורה", "L:f:l"]],
 "filter":[["foster", "לטפח", "M"], ["faster", "מהיר יותר", "M"]],
 "final":[["rival", "יריב", "M"], ["vital", "חיוני", "M"]],
 "firm":[["form", "טופס", "V:i:o"], ["farm", "חווה", "V:i:a"]],
 "firmly":[["fairly", "די, באופן הוגן", "M"]],
 "fiscal":[["final", "אחרון, סופי", "D"], ["visual", "חזותי", "M"]],
 "fitness":[["fairness", "הגינות", "D"]],
 "flash":[["flesh", "בשר", "V:a:e"], ["clash", "עימות, להתנגש", "L:f:c"], ["slash", "לחתוך בתנועה חדה", "L:f:s"]],
 "flat":[["flaw", "פגם", "L:t:w"], ["flag", "דגל", "L:t:g"], ["fat", "שמן", "E1:l"]],
 "flavor":[["fervor", "להט", "M"]],
 "flaw":[["flew", "עף", "V:a:e"], ["flow", "לזרום", "V:a:o"], ["flat", "שטוח. גם: דירה", "L:w:t"]],
 "flawed":[["flaw", "פגם", "F"], ["flame", "להבה", "D"]],
 "fleeting":[["sleeping", "ישן", "M"]],
 "flesh":[["shelf", "מדף", "A"], ["flash", "הבזק", "V:e:a"], ["fresh", "טרי", "L:l:r"]],
 "flood":[["blood", "דם", "L:f:b"], ["floor", "רצפה, קומה", "L:d:r"], ["food", "אוכל", "E1:l"]],
 "fluid":[["flood", "שיטפון", "M"]],
 "focus":[["foxes", "שועלים", "M"]],
 "folding":[["falling", "נופל", "M"]],
 "fond":[["find", "למצוא", "V:o:i"], ["bond", "קשר", "L:f:b"], ["food", "אוכל", "L:n:o"]],
 "footage":[["cottage", "בית קטן, בקתה", "M"]],
 "force":[["forge", "ליצור, לזייף", "L:c:g"], ["fence", "גדר", "M"]],
 "foreign":[["foreigner", "זר", "F"]],
 "foreigner":[["foreign", "זר, של חוץ לארץ", "F"]],
 "forever":[["former", "לשעבר", "D"], ["however", "אולם, עם זאת", "M"]],
 "forge":[["force", "כוח, לכפות", "L:g:c"], ["forget", "לשכוח", "E2:t"], ["fudge", "פאדג׳ (ממתק)", "M"]],
 "forget":[["forge", "ליצור, לזייף", "E1:t"], ["format", "פורמט, מתכונת", "M"], ["forest", "יער", "M"]],
 "form":[["from", "מ-, מתוך", "H"], ["firm", "חברה. גם: יציב, נחוש", "V:o:i"], ["farm", "חווה", "V:o:a"]],
 "formal":[["format", "פורמט, מתכונת", "L:l:t"], ["normal", "רגיל", "L:f:n"]],
 "format":[["formal", "רשמי", "L:t:l"], ["forget", "לשכוח", "M"], ["forest", "יער", "M"]],
 "former":[["reform", "רפורמה", "A"], ["foster", "לטפח", "M"]],
 "formerly":[["former", "לשעבר", "F"]],
 "formula":[["formal", "רשמי", "D"]],
 "formulate":[["fortunate", "בר מזל", "M"]],
 "forth":[["north", "צפון", "L:f:n"], ["worth", "שווה", "L:f:w"], ["fort", "מבצר", "E1:h"]],
 "fortunate":[["formulate", "לנסח", "M"], ["fortunately", "למרבה המזל", "F"]],
 "fortunately":[["fortunate", "בר מזל", "F"]],
 "forum":[["form", "טופס", "E1:u"]],
 "foster":[["forest", "יער", "A"], ["softer", "רך יותר", "A"], ["faster", "מהיר יותר", "V:o:a"]],
 "founder":[["ponder", "להרהר", "D"], ["wonder", "פלא, לתהות", "D"]],
 "fraud":[["fried", "מטוגן", "M"]],
 "freely":[["freeze", "לקפוא", "M"], ["free", "חופשי / חינם", "F"]],
 "frequency":[["frequent", "תכוף", "D"]],
 "frequent":[["request", "בקשה", "D"], ["frequency", "תדירות", "D"]],
 "fresh":[["flesh", "בשר", "L:r:l"], ["flash", "הבזק", "M"]],
 "frighten":[["tighten", "להדק", "D"], ["heighten", "להגביר", "M"]],
 "frightened":[["frighten", "להפחיד", "F"]],
 "front":[["frost", "כפור", "L:n:s"], ["faint", "חלש, להתעלף", "M"], ["fruit", "פרי", "M"]],
 "frugal":[["rural", "כפרי", "D"]],
 "fuel":[["feel", "להרגיש", "V:u:e"], ["full", "מלא", "L:e:l"]],
 "function":[["auction", "מכרז, מכירה פומבית", "D"], ["sanction", "סנקציה, אישור", "M"]],
 "fundamental":[["fundamentally", "באופן בסיסי", "F"]],
 "fundamentally":[["fundamental", "יסודי, בסיסי", "F"]],
 "funeral":[["federal", "פדרלי", "M"]],
 "further":[["feather", "נוצה", "M"]],
 "futile":[["future", "עתיד", "M"]],
 "gain":[["grin", "חיוך רחב", "L:a:r"], ["main", "ראשי", "L:g:m"], ["pain", "כאב", "L:g:p"]],
 "gallery":[["valley", "עמק", "D"], ["taller", "גבוה יותר", "D"]],
 "gallon":[["allow", "לאפשר", "D"], ["ballot", "פתק הצבעה", "M"]],
 "gaming":[["among", "בין, בקרב", "D"], ["racing", "מירוץ", "M"]],
 "gather":[["rather", "דווקא, למדי", "L:g:r"]],
 "gaze":[["game", "משחק", "L:z:m"], ["gate", "שער", "L:z:t"], ["gave", "נתן", "L:z:v"]],
 "gear":[["dear", "יקר, יקרה", "L:g:d"], ["fear", "פחד", "L:g:f"], ["hear", "לשמוע", "L:g:h"]],
 "gender":[["render", "להפוך, לתת", "L:g:r"], ["tender", "רך, עדין", "L:g:t"]],
 "gene":[["gone", "הלך, נעלם", "V:e:o"], ["genre", "סוגה", "E2:r"]],
 "general":[["federal", "פדרלי", "M"], ["funeral", "לוויה", "M"]],
 "generate":[["general", "כללי", "D"]],
 "generic":[["genetic", "גנטי", "L:r:t"]],
 "generous":[["onerous", "מכביד", "D"]],
 "genetic":[["generic", "כללי, גנרי", "L:t:r"]],
 "genre":[["green", "ירוק", "A"], ["gene", "גֵן", "E1:r"]],
 "gentle":[["genre", "סוגה", "D"]],
 "genuine":[["engine", "מנוע", "D"], ["genuinely", "באמת, בכנות", "F"]],
 "genuinely":[["genuine", "אמיתי", "F"]],
 "geography":[["biography", "ביוגרפיה", "M"]],
 "giant":[["grant", "להעניק", "L:i:r"]],
 "gist":[["gust", "משב רוח", "V:i:u"], ["gift", "מתנה", "L:s:f"]],
 "glance":[["place", "מקום. גם: לשים", "D"], ["nuance", "ניואנס, גוון עדין", "M"]],
 "global":[["local", "מקומי", "D"], ["globe", "גלובוס", "D"]],
 "glory":[["story", "סיפור", "M"], ["glow", "לזהור", "D"]],
 "govern":[["cover", "לכסות, כיסוי", "D"], ["modern", "מודרני", "M"]],
 "grand":[["grind", "לטחון", "V:a:i"], ["brand", "מותג", "L:g:b"], ["grant", "להעניק", "L:d:t"]],
 "grant":[["giant", "ענק", "L:r:i"], ["grand", "גדול, מפואר", "L:t:d"], ["great", "נהדר, גדול", "M"]],
 "greatly":[["really", "באמת", "D"], ["great", "נהדר, גדול", "F"]],
 "gregarious":[["precarious", "רעוע, מסוכן", "M"]],
 "grid":[["grip", "אחיזה", "L:d:p"], ["grin", "חיוך רחב", "L:d:n"], ["rid", "להיפטר", "E1:g"]],
 "grief":[["brief", "קצר", "L:g:b"]],
 "grip":[["grid", "רשת", "L:p:d"], ["trip", "טיול. גם: למעוד", "L:g:t"], ["grin", "חיוך רחב", "L:p:n"]],
 "gross":[["grass", "דשא", "V:o:a"], ["glass", "זכוכית / כוס", "M"], ["guess", "לנחש", "M"]],
 "guard":[["gear", "ציוד", "D"], ["hard", "קשה", "D"]],
 "guilt":[["built", "בנה", "L:g:b"], ["quilt", "שמיכת טלאים", "L:g:q"]],
 "guilty":[["guilt", "אשמה", "F"], ["built", "בנה", "D"]],
 "guy":[["gum", "מסטיק", "L:y:m"], ["gut", "בטן, תחושת בטן", "L:y:t"]],
 "habit":[["haunt", "לרדוף", "M"]],
 "halt":[["half", "חצי", "L:t:f"], ["hat", "כובע", "E1:l"]],
 "handful":[["thankful", "אסיר תודה", "D"]],
 "harbor":[["carbon", "פחמן", "M"], ["horror", "אימה", "M"]],
 "hard":[["herd", "עדר", "V:a:e"], ["card", "כרטיס", "L:h:c"], ["hand", "יד. גם: למסור", "L:r:n"]],
 "hardly":[["barely", "בקושי", "M"], ["hard", "קשה", "F"]],
 "harsh":[["hash", "סולמית (#)", "E1:r"], ["hatch", "לבקוע", "M"]],
 "harvest":[["darkest", "הכי חשוך", "M"]],
 "hatred":[["dearth", "מחסור", "A"], ["thread", "חוט", "A"]],
 "haven":[["have", "יש לי, יש להם", "E1:n"]],
 "headline":[["deadline", "מועד אחרון להגשה", "L:h:d"]],
 "hear":[["hare", "ארנב בר", "A"], ["dear", "יקר, יקרה", "L:h:d"], ["fear", "פחד", "L:h:f"]],
 "heating":[["eating", "אוכל", "E1:h"], ["helping", "עוזר", "M"]],
 "heavily":[["readily", "בקלות, ברצון", "M"]],
 "heighten":[["tighten", "להדק", "D"], ["frighten", "להפחיד", "M"]],
 "hence":[["fence", "גדר", "L:h:f"], ["hedge", "גדר חיה", "M"]],
 "herb":[["herd", "עדר", "L:b:d"], ["hero", "גיבור", "L:b:o"], ["verb", "פועל", "L:h:v"]],
 "heritage":[["hesitate", "להסס", "M"]],
 "hesitate":[["heritage", "מורשת תרבותית", "M"]],
 "hidden":[["widen", "להרחיב", "D"], ["hinder", "להפריע, לעכב", "M"]],
 "hinder":[["hinge", "להיות תלוי ב-", "D"], ["index", "אינדקס, מדד", "D"]],
 "hinge":[["neigh", "לצהול", "A"], ["hedge", "גדר חיה", "M"]],
 "hire":[["hare", "ארנב בר", "V:i:a"], ["wire", "חוט (חשמל, מתכת)", "L:h:w"], ["hide", "להתחבא", "L:r:d"]],
 "historic":[["history", "היסטוריה", "D"]],
 "history":[["victory", "ניצחון", "M"], ["historic", "היסטורי, חשוב לדורות", "D"]],
 "hockey":[["jockey", "רוכב סוסים", "L:h:j"]],
 "hollow":[["allow", "לאפשר", "D"], ["fellow", "חבר, בן אדם", "M"]],
 "honesty":[["honest", "כן, ישר", "F"]],
 "horror":[["borrow", "ללוות, לשאול", "M"], ["harbor", "נמל", "M"]],
 "housing":[["hopping", "מקפץ", "M"]],
 "however":[["whoever", "מי ש-, כל מי ש-", "A"]],
 "humble":[["bubble", "בועה", "M"]],
 "humorous":[["numerous", "רבים", "M"]],
 "hunger":[["anger", "כעס", "D"], ["hinge", "להיות תלוי ב-", "D"]],
 "hunt":[["hurt", "לכאוב, לפגוע", "L:n:r"], ["hut", "בקתה", "E1:n"], ["haunt", "לרדוף", "E2:a"]],
 "icon":[["coin", "מטבע", "A"], ["iron", "ברזל, מגהץ", "L:c:r"], ["con", "חיסרון", "E1:i"]],
 "ideal":[["deal", "עסקה", "E1:i"]],
 "identify":[["identity", "זהות", "L:f:t"]],
 "identity":[["identify", "לזהות", "L:t:f"]],
 "ideology":[["theology", "תיאולוגיה", "M"]],
 "illusion":[["inclusion", "הכללה", "D"]],
 "immediate":[["immediately", "מיד", "F"]],
 "immediately":[["immediate", "מיידי", "F"]],
 "immense":[["intense", "עז, חזק", "M"]],
 "immune":[["immense", "עצום", "D"]],
 "impact":[["import", "לייבא", "M"], ["intact", "שלם", "M"]],
 "impede":[["impose", "להטיל, לכפות", "M"]],
 "impending":[["spending", "הוצאות", "D"]],
 "implement":[["complement", "להשלים", "D"]],
 "import":[["impact", "השפעה", "M"]],
 "impose":[["impede", "להפריע, לעכב", "M"]],
 "impress":[["express", "לבטא", "M"], ["impressed", "מתרשם", "F"]],
 "impressed":[["depressed", "מדוכא", "M"], ["impress", "להרשים", "F"]],
 "impression":[["depression", "דיכאון. גם: שפל", "M"], ["expression", "ביטוי, הבעה", "M"]],
 "impressive":[["impression", "רושם", "M"]],
 "improve":[["impose", "להטיל, לכפות", "D"], ["approve", "לאשר", "M"]],
 "inability":[["stability", "יציבות", "M"], ["disability", "מוגבלות", "D"]],
 "incentive":[["intensive", "אינטנסיבי", "M"]],
 "incidence":[["incident", "אירוע", "D"]],
 "incident":[["incidence", "שכיחות", "D"]],
 "include":[["exclude", "להוציא, לא לכלול", "M"], ["conclude", "להסיק, לסיים", "D"]],
 "inclusion":[["illusion", "אשליה", "D"], ["exclusion", "הדרה", "M"]],
 "increase":[["decrease", "לרדת, להקטין", "M"]],
 "incredible":[["incredibly", "באופן מדהים", "L:e:y"]],
 "incredibly":[["incredible", "מדהים, לא יאומן", "L:y:e"]],
 "incur":[["infer", "להסיק", "M"], ["inner", "פנימי", "M"]],
 "indeed":[["index", "אינדקס, מדד", "D"], ["intend", "מתכוון", "M"]],
 "independence":[["independent", "עצמאי", "D"]],
 "independent":[["independence", "עצמאות", "D"]],
 "index":[["infer", "להסיק", "M"], ["inner", "פנימי", "M"]],
 "indication":[["indicator", "אינדיקטור, מדד", "D"], ["dedication", "מסירות", "M"]],
 "indicator":[["indication", "סימן, אינדיקציה", "D"]],
 "indoor":[["indoors", "בפנים, בתוך הבית", "F"]],
 "indoors":[["indoor", "מקורה", "F"]],
 "induce":[["deduce", "להסיק", "M"], ["endure", "לשאת, להחזיק מעמד", "M"]],
 "indulge":[["induce", "לגרום, לעורר", "D"]],
 "inevitable":[["inevitably", "בהכרח, באופן בלתי נמנע", "L:e:y"]],
 "inevitably":[["inevitable", "בלתי נמנע", "L:y:e"]],
 "infect":[["inject", "להזריק", "L:f:j"], ["insect", "חרק", "L:f:s"], ["intact", "שלם", "M"]],
 "infer":[["inner", "פנימי", "L:f:n"], ["incur", "לספוג, לצבור", "M"]],
 "inflation":[["isolation", "בידוד", "M"]],
 "inflict":[["infect", "להדביק", "D"], ["conflict", "סכסוך, קונפליקט", "D"]],
 "inform":[["infer", "להסיק", "D"], ["reform", "רפורמה", "M"]],
 "inherent":[["inherit", "לרשת", "D"], ["coherent", "קוהרנטי, ברור והגיוני", "M"]],
 "inherit":[["inhibit", "לעכב, לדכא", "M"]],
 "inhibit":[["inherit", "לרשת", "M"]],
 "initial":[["initiate", "ליזום", "D"], ["initially", "בהתחלה", "F"]],
 "initially":[["initial", "ראשוני", "F"]],
 "initiate":[["intimate", "אינטימי, קרוב", "M"]],
 "inject":[["infect", "להדביק", "L:j:f"], ["insect", "חרק", "L:j:s"], ["intact", "שלם", "M"]],
 "injection":[["insertion", "הכנסה", "M"], ["intention", "כוונה", "M"]],
 "inner":[["infer", "להסיק", "L:n:f"], ["incur", "לספוג, לצבור", "M"]],
 "input":[["incur", "לספוג, לצבור", "M"], ["insult", "עלבון", "D"]],
 "inquire":[["inquiry", "בירור, חקירה", "L:e:y"], ["inspire", "לעורר השראה", "M"]],
 "inquiry":[["inquire", "לברר", "L:y:e"]],
 "insert":[["insect", "חרק", "L:r:c"], ["insist", "להתעקש", "M"], ["insult", "עלבון", "M"]],
 "insertion":[["assertion", "טענה", "M"], ["injection", "זריקה", "M"]],
 "inside":[["insider", "מי שמכיר מבפנים", "E2:r"], ["invade", "לפלוש", "M"]],
 "insider":[["inside", "בתוך", "E1:r"]],
 "insight":[["insist", "להתעקש", "D"], ["knight", "אביר", "D"]],
 "insist":[["insert", "להכניס, להחדיר", "M"], ["insult", "עלבון", "M"], ["invest", "להשקיע", "M"]],
 "inspect":[["insect", "חרק", "E1:p"]],
 "inspection":[["injection", "זריקה", "D"], ["insertion", "הכנסה", "D"]],
 "inspector":[["inspection", "בדיקה", "D"]],
 "inspiration":[["aspiration", "שאיפה", "D"]],
 "inspire":[["inquire", "לברר", "M"]],
 "install":[["instant", "מיידי", "M"]],
 "instant":[["intact", "שלם", "D"], ["intent", "כוונה", "D"]],
 "instantly":[["instant", "מיידי", "F"]],
 "instinct":[["instruct", "להורות, ללמד", "M"]],
 "institute":[["constitute", "להוות, להרכיב", "D"]],
 "institution":[["constitution", "חוקה", "D"]],
 "institutional":[["constitutional", "חוקתי", "D"]],
 "instruct":[["instinct", "אינסטינקט", "M"]],
 "insult":[["insert", "להכניס, להחדיר", "M"], ["insist", "להתעקש", "M"], ["insect", "חרק", "M"]],
 "insurance":[["assurance", "הבטחה, ביטחון", "M"]],
 "intact":[["impact", "השפעה", "M"], ["infect", "להדביק", "M"], ["inject", "להזריק", "M"]],
 "intake":[["invoke", "להפעיל, לעורר", "M"]],
 "integral":[["internal", "פנימי", "M"], ["interval", "הפסקה, מרווח", "M"]],
 "integrate":[["integral", "חלק בלתי נפרד", "D"], ["integrity", "יושרה", "M"]],
 "integrated":[["integrate", "להשתלב, לשלב", "F"]],
 "integration":[["interaction", "אינטראקציה, קשר", "M"]],
 "integrity":[["intensity", "עוצמה", "M"]],
 "intelligence":[["intelligent", "נבון, אינטליגנטי", "D"]],
 "intelligent":[["intelligence", "אינטליגנציה", "D"]],
 "intend":[["intent", "כוונה", "L:d:t"]],
 "intended":[["intense", "עז, חזק", "D"], ["intend", "מתכוון", "F"]],
 "intense":[["immense", "עצום", "M"]],
 "intensify":[["intensity", "עוצמה", "L:f:t"]],
 "intensity":[["intensify", "להגביר", "L:t:f"], ["integrity", "יושרה", "M"]],
 "intensive":[["extensive", "נרחב", "M"], ["incentive", "תמריץ", "M"]],
 "intent":[["intend", "מתכוון", "L:t:d"], ["intact", "שלם", "M"]],
 "intention":[["invention", "המצאה", "L:t:v"]],
 "interact":[["interest", "עניין, ריבית", "M"]],
 "interaction":[["integration", "שילוב", "M"]],
 "interactive":[["interaction", "אינטראקציה, קשר", "M"]],
 "interest":[["interact", "לקיים אינטראקציה", "M"]],
 "interface":[["interfere", "להתערב, להפריע", "M"]],
 "interfere":[["interface", "ממשק", "M"]],
 "interim":[["inherit", "לרשת", "M"], ["interior", "פנים", "D"]],
 "interior":[["interim", "זמני", "D"]],
 "internal":[["interval", "הפסקה, מרווח", "L:n:v"], ["integral", "חלק בלתי נפרד", "M"]],
 "intersection":[["interaction", "אינטראקציה, קשר", "D"], ["intervention", "התערבות", "M"]],
 "interval":[["internal", "פנימי", "L:v:n"], ["integral", "חלק בלתי נפרד", "M"]],
 "intervene":[["interfere", "להתערב, להפריע", "M"]],
 "intervention":[["intersection", "צומת", "M"]],
 "interview":[["interviewer", "מראיין", "F"]],
 "interviewer":[["interview", "ראיון", "F"]],
 "intimate":[["initiate", "ליזום", "M"]],
 "invade":[["inside", "בתוך", "M"], ["invoke", "להפעיל, לעורר", "M"], ["invite", "להזמין", "M"]],
 "invention":[["intention", "כוונה", "L:v:t"]],
 "invest":[["insist", "להתעקש", "M"]],
 "investigate":[["investigator", "חוקר", "D"]],
 "investigation":[["investigator", "חוקר", "D"]],
 "investigator":[["investigate", "לחקור, לבדוק", "D"], ["investigation", "חקירה", "D"]],
 "invoice":[["involve", "לערב", "M"]],
 "invoke":[["intake", "צריכה, קליטה", "M"], ["invade", "לפלוש", "M"], ["invite", "להזמין", "M"]],
 "involve":[["invoice", "חשבונית", "M"]],
 "involved":[["involve", "לערב", "F"]],
 "iron":[["icon", "סמל, אייקון", "L:r:c"]],
 "ironic":[["irony", "אירוניה", "D"], ["chronic", "כרוני", "D"]],
 "irony":[["icon", "סמל, אייקון", "D"], ["front", "קדמי, חזית", "M"]],
 "isolation":[["inflation", "אינפלציה", "M"]],
 "issue":[["ensue", "לבוא בעקבות", "M"], ["assure", "להבטיח, להרגיע", "D"]],
 "itself":[["stifle", "לחנוק, לעצור", "A"]],
 "jargon":[["cargo", "מטען", "D"], ["carbon", "פחמן", "M"]],
 "jealous":[["zealous", "להוט, קנאי", "L:j:z"]],
 "journal":[["journey", "מסע", "M"]],
 "journalism":[["journalist", "עיתונאי", "L:m:t"]],
 "journalist":[["journalism", "עיתונאות", "L:t:m"]],
 "journey":[["journal", "יומן, כתב עת", "M"]],
 "judgment":[["augment", "להגדיל, להוסיף", "D"]],
 "junior":[["union", "איגוד", "D"], ["senior", "בכיר, מבוגר", "M"]],
 "justice":[["justify", "להצדיק", "M"]],
 "justify":[["justice", "צדק", "M"], ["testify", "להעיד", "M"]],
 "ladder":[["sadder", "עצוב יותר", "L:l:s"], ["leader", "מנהיג", "M"]],
 "lady":[["lay", "להניח", "E1:d"]],
 "lament":[["mental", "נפשי, מחשבתי", "A"]],
 "land":[["lend", "להשאיל", "V:a:e"], ["bland", "תפל", "E2:b"], ["band", "להקה", "L:l:b"]],
 "large":[["ledge", "אדן, בליטה", "M"], ["lodge", "בקתה", "M"]],
 "laser":[["later", "מאוחר יותר", "L:s:t"], ["layer", "שכבה", "L:s:y"], ["liver", "כבד", "M"]],
 "later":[["alert", "ערני, להתריע", "A"], ["alter", "לשנות", "A"], ["cater", "לספק (אוכל), להתאים", "L:l:c"]],
 "latest":[["later", "מאוחר יותר", "D"], ["lament", "להתאבל, להתלונן", "M"]],
 "lavish":[["vanish", "להיעלם", "M"]],
 "layer":[["laser", "לייזר", "L:y:s"], ["later", "מאוחר יותר", "L:y:t"], ["liver", "כבד", "M"]],
 "layout":[["about", "על, בערך", "D"]],
 "leader":[["dealer", "סוחר", "A"], ["reader", "קורא, קוראת", "L:l:r"], ["ladder", "סולם", "M"]],
 "league":[["lease", "חוזה שכירות", "D"], ["vague", "מעורפל", "D"]],
 "leak":[["lake", "אגם", "A"], ["weak", "חלש", "L:l:w"], ["beak", "מקור", "L:l:b"]],
 "learn":[["yearn", "להשתוקק", "L:l:y"], ["earn", "להרוויח (כסף)", "E1:l"], ["lean", "רזה", "E1:r"]],
 "lease":[["cease", "להפסיק", "L:l:c"], ["least", "הכי פחות", "L:e:t"], ["ease", "קלות", "E1:l"]],
 "least":[["stale", "מעופש, לא טרי", "A"], ["beast", "חיה, בהמה", "L:l:b"], ["lease", "חוזה שכירות", "L:t:e"]],
 "legend":[["defend", "להגן", "M"], ["depend", "להיות תלוי", "M"]],
 "legislation":[["legislative", "חקיקתי", "M"]],
 "legislative":[["legislature", "בית מחוקקים", "M"]],
 "legislature":[["legislative", "חקיקתי", "M"]],
 "leisure":[["lecture", "הרצאה", "M"]],
 "lend":[["land", "אדמה, לנחות", "V:e:a"], ["lens", "עדשה", "L:d:s"], ["send", "לשלוח", "L:l:s"]],
 "lens":[["lend", "להשאיל", "L:s:d"], ["less", "פחות", "L:n:s"], ["pens", "עטים", "L:l:p"]],
 "less":[["loss", "הפסד, אובדן", "V:e:o"], ["lens", "עדשה", "L:s:n"], ["bless", "לברך", "E2:b"]],
 "lesser":[["leader", "מנהיג", "M"], ["letter", "מכתב. גם: אות", "M"]],
 "letter":[["litter", "אשפה על הרצפה", "V:e:i"], ["wetter", "רטוב יותר", "L:l:w"], ["leader", "מנהיג", "M"]],
 "liable":[["viable", "בר-קיימא, ישים", "L:l:v"], ["little", "קטן", "M"]],
 "liberal":[["liberty", "חירות", "M"]],
 "liberty":[["liberal", "ליברלי, נדיב", "M"]],
 "license":[["silence", "שקט, דממה", "A"]],
 "lighting":[["fighting", "קרבות, מריבות", "L:l:f"]],
 "limb":[["lamb", "טלה", "V:i:a"], ["limp", "לצלוע", "L:b:p"], ["climb", "לטפס", "E2:c"]],
 "limit":[["light", "אור. גם: קל (לא כבד)", "M"]],
 "linear":[["linger", "להתמהמה", "M"]],
 "lineup":[["linear", "לינארי, קווי", "M"]],
 "linger":[["longer", "ארוך יותר", "V:i:o"], ["linear", "לינארי, קווי", "M"], ["litter", "אשפה על הרצפה", "M"]],
 "listen":[["silent", "שקט", "A"]],
 "listener":[["listen", "להקשיב", "F"]],
 "listing":[["listen", "להקשיב", "D"], ["lighting", "תאורה", "D"]],
 "literacy":[["literary", "ספרותי", "L:c:r"]],
 "literally":[["literacy", "אוריינות, יכולת קריאה וכתיבה", "D"], ["literary", "ספרותי", "D"]],
 "literary":[["literacy", "אוריינות, יכולת קריאה וכתיבה", "L:r:c"]],
 "litter":[["letter", "מכתב. גם: אות", "V:i:e"], ["linger", "להתמהמה", "M"]],
 "lively":[["liver", "כבד", "D"], ["timely", "בזמן", "M"]],
 "liver":[["river", "נהר", "L:l:r"], ["live", "לגור, לחיות", "E1:r"], ["laser", "לייזר", "M"]],
 "local":[["oral", "בעל פה", "D"], ["global", "עולמי", "D"]],
 "location":[["donation", "תרומה", "M"], ["rotation", "סיבוב, רוטציה", "M"]],
 "logic":[["lyric", "מילת שיר", "M"]],
 "logical":[["magical", "קסום", "M"]],
 "lose":[["dose", "מנה, מינון", "L:l:d"], ["loss", "הפסד, אובדן", "L:e:s"], ["hose", "צינור השקיה", "L:l:h"]],
 "loss":[["less", "פחות", "V:o:e"], ["lose", "להפסיד, לאבד", "L:s:e"], ["boss", "בוס", "L:l:b"]],
 "lucid":[["acid", "חומצה", "D"], ["fluid", "נוזל", "M"]],
 "lyric":[["logic", "היגיון, לוגיקה", "M"]],
 "magical":[["medical", "רפואי", "M"], ["musical", "מוזיקלי", "M"]],
 "maintain":[["mountain", "הר", "M"]],
 "majority":[["minority", "מיעוט", "M"]],
 "make":[["male", "זכר", "L:k:l"], ["sake", "למען", "L:m:s"], ["take", "לקחת", "L:m:t"]],
 "male":[["meal", "ארוחה", "A"], ["mail", "דואר", "H"], ["mile", "מייל (1.6 ק״מ)", "V:a:i"]],
 "mandate":[["mundane", "שגרתי, משעמם", "M"]],
 "manner":[["banner", "שלט, כרזה", "L:m:b"], ["marker", "טוש, סמן", "M"], ["master", "לשלוט היטב ב-", "M"]],
 "margin":[["jargon", "ז'רגון", "M"], ["marine", "ימי", "M"]],
 "marginal":[["magical", "קסום", "D"], ["martial", "של לחימה", "D"]],
 "marine":[["remain", "להישאר", "A"]],
 "marker":[["remark", "הערה", "A"], ["darker", "חשוך יותר", "L:m:d"], ["market", "שוק", "L:r:t"]],
 "marriage":[["carriage", "קרון, כרכרה", "L:m:c"]],
 "married":[["varied", "מגוון", "D"], ["barrier", "מחסום", "M"]],
 "marry":[["carry", "לשאת", "L:m:c"]],
 "martial":[["partial", "חלקי", "L:m:p"]],
 "massive":[["passive", "פסיבי", "L:m:p"]],
 "master":[["stream", "נחל קטן", "A"], ["matter", "עניין. גם: חשוב", "L:s:t"], ["faster", "מהיר יותר", "L:m:f"]],
 "mathematical":[["mathematics", "מתמטיקה", "D"]],
 "mathematics":[["mathematical", "מתמטי", "D"]],
 "matter":[["master", "לשלוט היטב ב-", "L:t:s"], ["manner", "דרך, אופן", "M"], ["marker", "טוש, סמן", "M"]],
 "mature":[["nature", "טבע", "L:m:n"]],
 "maximize":[["minimize", "למזער", "M"]],
 "maximum":[["minimum", "מינימום", "M"]],
 "mayor":[["minor", "קטן, משני", "M"]],
 "meal":[["male", "זכר", "A"], ["deal", "עסקה", "L:m:d"], ["real", "אמיתי", "L:m:r"]],
 "measure":[["ensure", "להבטיח, לוודא", "D"], ["mature", "בוגר", "D"]],
 "mechanical":[["technical", "טכני", "D"]],
 "medical":[["magical", "קסום", "M"], ["musical", "מוזיקלי", "M"]],
 "medication":[["dedication", "מסירות", "L:m:d"], ["meditation", "מדיטציה", "L:c:t"]],
 "medieval":[["medical", "רפואי", "D"]],
 "meditation":[["medication", "תרופה, טיפול תרופתי", "L:t:c"]],
 "melody":[["memory", "זיכרון", "M"]],
 "member":[["memoir", "זיכרונות", "M"], ["merger", "מיזוג", "M"]],
 "memoir":[["member", "חבר בקבוצה", "M"]],
 "memory":[["melody", "מנגינה", "M"], ["memoir", "זיכרונות", "M"]],
 "mental":[["lament", "להתאבל, להתלונן", "A"], ["rental", "השכרה", "L:m:r"], ["metal", "מתכת", "E1:n"]],
 "mercy":[["messy", "מבולגן", "M"]],
 "mere":[["more", "יותר, עוד", "V:e:o"], ["merge", "למזג", "E2:g"], ["were", "היו", "L:m:w"]],
 "merge":[["mere", "בסך הכול", "E1:g"], ["emerge", "להופיע, לצוץ", "E2:e"], ["merger", "מיזוג", "E2:r"]],
 "merger":[["merge", "למזג", "E1:r"], ["member", "חבר בקבוצה", "M"]],
 "merit":[["meant", "התכוון", "M"]],
 "metal":[["meal", "ארוחה", "E1:t"], ["mental", "נפשי, מחשבתי", "E2:n"]],
 "midst":[["might", "אולי, כוח", "M"], ["moist", "לח", "M"]],
 "mile":[["male", "זכר", "V:i:a"], ["mule", "פרד", "V:i:u"], ["mill", "טחנה", "L:e:l"]],
 "mill":[["mile", "מייל (1.6 ק״מ)", "L:l:e"], ["pill", "כדור, גלולה", "L:m:p"], ["till", "עד", "L:m:t"]],
 "miner":[["minor", "קטן, משני", "V:e:o"]],
 "minimal":[["minimum", "מינימום", "M"], ["animal", "חיה", "D"]],
 "minimize":[["maximize", "למקסם", "M"]],
 "minimum":[["maximum", "מקסימום", "M"]],
 "mining":[["ringing", "מצלצל", "D"], ["singing", "שר", "D"]],
 "minister":[["monster", "מפלצת", "D"], ["ministry", "משרד ממשלתי", "M"]],
 "ministry":[["minister", "שר", "M"]],
 "minor":[["miner", "כורה", "V:o:e"], ["mayor", "ראש עיר", "M"]],
 "minority":[["majority", "רוב", "M"]],
 "miracle":[["circle", "מעגל", "D"]],
 "mirror":[["minor", "קטן, משני", "D"], ["horror", "אימה", "M"]],
 "misery":[["miner", "כורה", "D"], ["mystery", "תעלומה", "D"]],
 "mitigate":[["motivate", "להניע, לעורר מוטיבציה", "M"]],
 "mobile":[["module", "מודול, יחידת לימוד", "M"]],
 "mobility":[["morality", "מוסריות", "M"]],
 "mobilize":[["mobility", "ניידות", "M"]],
 "model":[["more", "יותר, עוד", "D"], ["novel", "רומן", "M"]],
 "moderate":[["operate", "להפעיל, לנתח", "D"], ["tolerate", "לסבול, להכיל", "M"]],
 "modern":[["model", "דגם, מודל", "D"], ["govern", "לשלוט, לנהל", "M"]],
 "modest":[["midst", "בתוך", "D"], ["model", "דגם, מודל", "D"]],
 "modification":[["notification", "התראה", "M"]],
 "module":[["mobile", "נייד", "M"]],
 "monitor":[["monster", "מפלצת", "M"]],
 "monk":[["honk", "לצפור", "L:m:h"]],
 "monster":[["foster", "לטפח", "D"], ["master", "לשלוט היטב ב-", "D"]],
 "monument":[["movement", "תנועה", "M"]],
 "mood":[["food", "אוכל", "L:m:f"], ["good", "טוב", "L:m:g"], ["hood", "ברדס", "L:m:h"]],
 "morality":[["mobility", "ניידות", "M"]],
 "more":[["mere", "בסך הכול", "V:o:e"], ["core", "ליבה", "L:m:c"], ["move", "לזוז", "L:r:v"]],
 "moreover":[["forever", "לתמיד", "D"]],
 "mostly":[["softly", "ברכות", "M"], ["most", "רוב, הכי", "F"]],
 "motivate":[["activate", "להפעיל", "M"], ["mitigate", "למתן", "M"]],
 "motivation":[["activation", "הפעלה", "M"]],
 "motive":[["active", "פעיל", "M"], ["mobile", "נייד", "M"]],
 "movement":[["monument", "אנדרטה", "M"]],
 "multiple":[["multiply", "להכפיל", "L:e:y"]],
 "multiply":[["multiple", "רב, מרובה", "L:y:e"]],
 "mundane":[["mandate", "מנדט, הוראה", "M"]],
 "musical":[["magical", "קסום", "M"], ["medical", "רפואי", "M"]],
 "musician":[["musical", "מוזיקלי", "D"]],
 "mutual":[["metal", "מתכת", "D"], ["actual", "ממשי, אמיתי", "M"]],
 "mystery":[["master", "לשלוט היטב ב-", "D"], ["misery", "אומללות", "D"]],
 "namely":[["barely", "בקושי", "M"], ["timely", "בזמן", "M"]],
 "narrow":[["arrow", "חץ", "E1:n"]],
 "nasty":[["easy", "קל", "D"], ["past", "עבר, ליד", "D"]],
 "national":[["rational", "הגיוני, רציונלי", "L:n:r"]],
 "native":[["nature", "טבע", "M"]],
 "natural":[["naturally", "באופן טבעי, כמובן", "F"], ["nature", "טבע", "D"]],
 "naturally":[["natural", "טבעי", "F"]],
 "naval":[["novel", "רומן", "M"], ["rival", "יריב", "M"]],
 "near":[["earn", "להרוויח (כסף)", "A"], ["dear", "יקר, יקרה", "L:n:d"], ["fear", "פחד", "L:n:f"]],
 "necessary":[["necessity", "הכרח, צורך", "M"]],
 "necessity":[["necessary", "הכרחי", "M"]],
 "neglect":[["select", "לבחור", "D"], ["reflect", "להשתקף, לחשוב", "M"]],
 "newly":[["belly", "בטן", "M"], ["jelly", "ג׳לי", "M"]],
 "next":[["neat", "מסודר", "L:x:a"], ["nest", "קן", "L:x:s"], ["net", "רשת", "E1:x"]],
 "niche":[["nice", "נחמד", "E1:h"]],
 "nickel":[["niche", "נישה, פינה", "D"], ["kicked", "בעט", "M"]],
 "noble":[["noise", "רעש", "M"]],
 "noisy":[["noise", "רעש", "L:y:e"]],
 "nominate":[["dominate", "לשלוט, להיות דומיננטי", "L:n:d"]],
 "nomination":[["combination", "שילוב", "D"]],
 "nominee":[["nominate", "למנות, להציע", "D"]],
 "normal":[["formal", "רשמי", "L:n:f"]],
 "normally":[["normal", "רגיל", "F"]],
 "northern":[["southern", "דרומי", "M"]],
 "notable":[["notably", "בעיקר", "L:e:y"]],
 "notably":[["notable", "ראוי לציון", "L:y:e"]],
 "notice":[["novice", "טירון, מתחיל", "L:t:v"]],
 "notification":[["modification", "שינוי", "M"]],
 "notify":[["noisy", "רעשן", "D"], ["notice", "לשים לב, הודעה", "M"]],
 "novel":[["oven", "תנור אפייה", "D"], ["cover", "לכסות, כיסוי", "M"]],
 "novice":[["notice", "לשים לב, הודעה", "L:v:t"]],
 "nuance":[["glance", "מבט חטוף", "M"], ["stance", "עמדה", "M"]],
 "nuanced":[["nuance", "ניואנס, גוון עדין", "F"]],
 "numerous":[["humorous", "הומוריסטי", "M"]],
 "oblige":[["online", "באינטרנט", "M"]],
 "oblivion":[["oblivious", "לא מודע", "D"]],
 "oblivious":[["oblivion", "שכחה", "D"]],
 "observation":[["reservation", "הזמנה (במסעדה, במלון)", "M"], ["conservation", "שימור", "D"]],
 "observe":[["verbose", "מלל, מרבה במילים", "A"], ["observer", "משקיף", "E2:r"]],
 "observer":[["observe", "להתבונן", "E1:r"]],
 "obsess":[["bless", "לברך", "D"], ["assess", "להעריך, לבחון", "M"]],
 "obsession":[["possession", "רכוש", "D"]],
 "obsolete":[["absolute", "מוחלט", "M"]],
 "obtain":[["attain", "להשיג מטרה", "M"], ["retain", "לשמור, לשמר בזיכרון", "M"]],
 "occupation":[["accusation", "האשמה", "M"]],
 "odd":[["add", "להוסיף", "V:o:a"], ["old", "זקן, ישן", "L:d:l"]],
 "odds":[["odd", "מוזר", "F"]],
 "offend":[["offer", "הצעה. גם: להציע", "D"], ["defend", "להגן", "M"]],
 "offer":[["outer", "חיצוני", "M"], ["owner", "בעלים", "M"], ["other", "אחר", "M"]],
 "onerous":[["generous", "נדיב", "D"], ["nervous", "עצבני, מתוח", "M"]],
 "online":[["engine", "מנוע", "M"], ["oblige", "לחייב, להיענות", "M"]],
 "openly":[["overly", "יתר על המידה", "M"], ["penny", "פני, מטבע קטן", "D"]],
 "opera":[["open", "לפתוח, פתוח", "D"], ["over", "מעל, מעבר", "D"]],
 "operate":[["pirate", "שודד ים", "D"], ["moderate", "מתון, בינוני", "D"]],
 "operation":[["operator", "מוקדן, מפעיל", "D"]],
 "operator":[["operate", "להפעיל, לנתח", "D"], ["operation", "ניתוח רפואי. גם: פעולה", "D"]],
 "opponent":[["component", "רכיב", "D"]],
 "opposition":[["composition", "חיבור, הרכב", "D"]],
 "opt":[["pot", "סיר", "A"], ["top", "למעלה, סביבון", "A"], ["oat", "שיבולת שועל", "L:p:a"]],
 "orange":[["arrange", "לסדר, לארגן", "D"], ["crane", "עגור", "D"]],
 "organ":[["ocean", "אוקיינוס", "M"]],
 "ornate":[["create", "ליצור", "M"], ["senate", "סנאט", "M"]],
 "outdoor":[["outlook", "השקפה, תחזית", "M"]],
 "outer":[["offer", "הצעה. גם: להציע", "M"], ["owner", "בעלים", "M"], ["other", "אחר", "M"]],
 "outfit":[["outlet", "שקע חשמל, פתח", "M"], ["output", "תפוקה, פלט", "M"]],
 "outing":[["rating", "דירוג", "M"], ["ruling", "החלטה", "M"]],
 "outlet":[["outfit", "תלבושת", "M"], ["output", "תפוקה, פלט", "M"]],
 "outline":[["online", "באינטרנט", "D"], ["outing", "טיול קצר", "D"]],
 "outlook":[["outdoor", "בחוץ, חיצוני", "M"]],
 "output":[["outfit", "תלבושת", "M"], ["outlet", "שקע חשמל, פתח", "M"]],
 "outsider":[["outside", "בחוץ", "E1:r"]],
 "oven":[["even", "אפילו", "V:o:e"], ["open", "לפתוח, פתוח", "L:v:p"], ["over", "מעל, מעבר", "L:n:r"]],
 "overall":[["overly", "יתר על המידה", "D"]],
 "overly":[["openly", "בגלוי", "M"], ["overall", "בסך הכול", "D"]],
 "overseas":[["oversee", "לפקח", "D"], ["overeat", "לאכול יותר מדי", "D"]],
 "oversee":[["overseas", "מעבר לים", "D"]],
 "overturn":[["turnover", "מחזור, תחלופה", "A"]],
 "owe":[["one", "אחד", "L:w:n"], ["owl", "ינשוף", "L:e:l"], ["we", "אנחנו", "E1:o"]],
 "owner":[["offer", "הצעה. גם: להציע", "M"], ["outer", "חיצוני", "M"], ["other", "אחר", "M"]],
 "painter":[["repaint", "לצבוע שוב", "A"], ["painted", "צבע, צייר", "L:r:d"]],
 "palace":[["place", "מקום. גם: לשים", "E1:a"]],
 "panel":[["plane", "מטוס. גם: מישור", "A"]],
 "panic":[["basic", "בסיסי", "M"], ["panel", "לוח / צוות שופטים", "M"]],
 "parent":[["patent", "פטנט", "L:r:t"]],
 "part":[["past", "עבר, ליד", "L:r:s"], ["apart", "בנפרד, רחוק זה מזה", "E2:a"], ["cart", "עגלה", "L:p:c"]],
 "partial":[["martial", "של לחימה", "L:p:m"]],
 "partially":[["partial", "חלקי", "F"]],
 "participate":[["anticipate", "לצפות מראש", "D"]],
 "passage":[["passive", "פסיבי", "M"], ["package", "חבילה", "M"]],
 "passive":[["massive", "עצום", "L:p:m"], ["passage", "מעבר, קטע", "M"]],
 "past":[["part", "חלק", "L:s:r"], ["east", "מזרח", "L:p:e"], ["vast", "עצום, נרחב", "L:p:v"]],
 "pastor":[["factor", "גורם", "M"], ["master", "לשלוט היטב ב-", "M"]],
 "patent":[["parent", "הורה", "L:t:r"], ["patient", "סבלני. גם: מטופל", "E2:i"]],
 "patience":[["patient", "סבלני. גם: מטופל", "D"]],
 "patient":[["patent", "פטנט", "E1:i"], ["payment", "תשלום", "M"]],
 "patrol":[["patron", "פטרון, לקוח קבוע", "L:l:n"]],
 "patron":[["patrol", "סיור", "L:n:l"]],
 "pattern":[["matter", "עניין. גם: חשוב", "D"], ["battery", "סוללה", "M"]],
 "pause":[["cause", "סיבה, לגרום", "L:p:c"], ["pulse", "דופק", "M"], ["phase", "שלב", "M"]],
 "peculiar":[["secular", "חילוני", "D"]],
 "peer":[["pear", "אגס", "V:e:a"], ["peel", "לקלף", "L:r:l"]],
 "pension":[["tension", "מתח", "L:p:t"]],
 "perceive":[["receive", "לקבל", "D"]],
 "perception":[["reception", "קבלה, קליטה", "D"]],
 "perfect":[["defect", "פגם", "D"], ["effect", "השפעה, תוצאה", "D"]],
 "period":[["prior", "קודם", "D"], ["person", "אדם", "M"]],
 "permanent":[["permanently", "לצמיתות", "F"]],
 "permanently":[["permanent", "קבוע", "F"]],
 "permit":[["merit", "ערך, זכות", "D"], ["persist", "להתמיד", "D"]],
 "persist":[["permit", "לאפשר, להתיר", "D"], ["resist", "להתנגד, לעמוד בפיתוי", "D"]],
 "person":[["period", "תקופה, נקודה", "M"], ["season", "עונה", "M"]],
 "personal":[["personnel", "צוות עובדים", "D"]],
 "personnel":[["personal", "אישי", "D"]],
 "perspective":[["prospective", "עתידי, פוטנציאלי", "M"]],
 "petition":[["edition", "מהדורה", "D"]],
 "philosopher":[["philosophy", "פילוסופיה", "D"]],
 "philosophy":[["philosopher", "פילוסוף", "D"]],
 "pill":[["poll", "סקר", "V:i:o"], ["pull", "למשוך", "V:i:u"], ["mill", "טחנה", "L:p:m"]],
 "pioneer":[["ponder", "להרהר", "D"]],
 "pirate":[["operate", "להפעיל, לנתח", "D"], ["private", "פרטי", "D"]],
 "pity":[["city", "עיר", "L:p:c"]],
 "place":[["palace", "ארמון", "E2:a"], ["plane", "מטוס. גם: מישור", "L:c:n"], ["plume", "נוצה", "M"]],
 "plea":[["pea", "אפונה", "E1:l"]],
 "plead":[["leak", "דליפה", "D"], ["lend", "להשאיל", "D"]],
 "pleased":[["played", "שיחק", "D"]],
 "pledge":[["ledge", "אדן, בליטה", "E1:p"], ["plunge", "לצלול, לצנוח", "M"]],
 "plenty":[["penny", "פני, מטבע קטן", "D"], ["plant", "צמח. גם: מפעל, לשתול", "D"]],
 "plot":[["slot", "חריץ, משבצת זמן", "L:p:s"], ["lot", "הרבה, מגרש", "E1:p"], ["pot", "סיר", "E1:l"]],
 "plug":[["plum", "שזיף", "L:g:m"], ["pug", "כלב פאג", "E1:l"]],
 "plunge":[["pledge", "התחייבות", "M"]],
 "poet":[["pet", "חיית מחמד", "E1:o"], ["pot", "סיר", "E1:e"]],
 "pole":[["poll", "סקר", "L:e:l"], ["role", "תפקיד", "L:p:r"], ["hole", "חור", "L:p:h"]],
 "policy":[["police", "משטרה", "L:y:e"]],
 "political":[["politics", "פוליטיקה", "D"], ["politician", "פוליטיקאי", "D"]],
 "politician":[["political", "פוליטי", "D"]],
 "politics":[["political", "פוליטי", "D"]],
 "poll":[["pill", "כדור, גלולה", "V:o:i"], ["pull", "למשוך", "V:o:u"], ["pole", "עמוד, מוט", "L:l:e"]],
 "pollution":[["solution", "פתרון", "D"]],
 "ponder":[["powder", "אבקה", "L:n:w"], ["wonder", "פלא, לתהות", "L:p:w"], ["poster", "פוסטר", "M"]],
 "posit":[["point", "נקודה, להצביע", "M"]],
 "possess":[["assess", "להעריך, לבחון", "D"], ["obsess", "להתעסק בעיקשות", "D"]],
 "possession":[["obsession", "אובססיה", "D"]],
 "possible":[["possibly", "אולי, ייתכן", "L:e:y"]],
 "possibly":[["possible", "אפשרי", "L:y:e"]],
 "poster":[["foster", "לטפח", "L:p:f"], ["roster", "רשימת תורנות", "L:p:r"], ["ponder", "להרהר", "M"]],
 "postwar":[["poster", "פוסטר", "D"]],
 "potential":[["potentially", "פוטנציאלית", "F"]],
 "potentially":[["potential", "פוטנציאל", "F"]],
 "powder":[["ponder", "להרהר", "L:w:n"], ["power", "כוח, חשמל", "E1:d"], ["poster", "פוסטר", "M"]],
 "power":[["tower", "מגדל", "L:p:t"], ["powder", "אבקה", "E2:d"], ["paper", "נייר", "M"]],
 "practical":[["tactical", "טקטי", "D"]],
 "pragmatic":[["dramatic", "דרמטי, חד", "D"]],
 "preach":[["breach", "הפרה, פרצה", "L:p:b"], ["reach", "להגיע", "E1:p"]],
 "precarious":[["gregarious", "חברותי", "M"]],
 "precede":[["precise", "מדויק", "M"], ["preside", "לנהל ישיבה", "M"]],
 "precedent":[["president", "נשיא", "M"]],
 "precise":[["premise", "הנחת יסוד", "L:c:m"], ["precede", "להקדים, לבוא לפני", "M"], ["promise", "הבטחה, להבטיח", "M"]],
 "precision":[["provision", "אספקה, הוראה", "M"]],
 "predator":[["creator", "יוצר", "D"]],
 "predict":[["credit", "אשראי", "D"]],
 "prediction":[["production", "הפקה, ייצור", "M"]],
 "prefer":[["proper", "מתאים, נכון", "M"]],
 "preference":[["reference", "התייחסות, מראה מקום", "E1:p"]],
 "premier":[["prefer", "להעדיף", "D"], ["premise", "הנחת יסוד", "M"]],
 "premise":[["promise", "הבטחה, להבטיח", "V:e:o"], ["precise", "מדויק", "L:m:c"]],
 "premium":[["premier", "ראש ממשלה, מוביל", "M"], ["premise", "הנחת יסוד", "M"]],
 "preparation":[["separation", "הפרדה", "D"]],
 "prescription":[["description", "תיאור", "D"]],
 "presence":[["preserve", "לשמר", "M"]],
 "presently":[["recently", "לאחרונה", "D"]],
 "preservation":[["reservation", "הזמנה (במסעדה, במלון)", "E1:p"]],
 "preserve":[["reserve", "להזמין מראש", "E1:p"], ["presence", "נוכחות", "M"]],
 "preside":[["reside", "להתגורר", "E1:p"], ["precede", "להקדים, לבוא לפני", "M"], ["presume", "להניח", "M"]],
 "presidency":[["president", "נשיא", "D"], ["residence", "מגורים, מעון", "D"]],
 "president":[["precedent", "תקדים", "M"]],
 "presidential":[["residential", "מגורים", "E1:p"]],
 "press":[["less", "פחות", "D"], ["prey", "טרף", "D"]],
 "pressure":[["presume", "להניח", "D"], ["reassure", "להרגיע", "M"]],
 "presume":[["supreme", "עליון", "A"], ["resume", "לחזור ולהמשיך", "E1:p"], ["preside", "לנהל ישיבה", "M"]],
 "pretend":[["pretext", "אמתלה", "M"]],
 "pretext":[["pretend", "להעמיד פנים", "M"], ["protect", "להגן", "M"]],
 "prevail":[["retail", "קמעונאות", "D"]],
 "prey":[["pray", "להתפלל", "H"], ["grey", "אפור", "L:p:g"], ["pry", "לחטט", "E1:e"]],
 "pride":[["prime", "עיקרי, ראשי", "L:d:m"], ["bride", "כלה", "L:p:b"], ["price", "מחיר", "L:d:c"]],
 "priest":[["stripe", "פס", "A"]],
 "primary":[["privacy", "פרטיות", "M"]],
 "prime":[["pride", "גאווה", "L:m:d"], ["price", "מחיר", "L:m:c"], ["prize", "פרס", "L:m:z"]],
 "prince":[["price", "מחיר", "E1:n"]],
 "princess":[["process", "תהליך", "D"]],
 "principal":[["principle", "עיקרון", "H"]],
 "principle":[["principal", "מנהל בית ספר", "H"]],
 "prior":[["trio", "שלישייה", "D"], ["pride", "גאווה", "M"]],
 "privacy":[["primary", "ראשי. גם: יסודי", "M"], ["private", "פרטי", "M"]],
 "private":[["pirate", "שודד ים", "D"], ["privacy", "פרטיות", "M"]],
 "probe":[["prove", "להוכיח", "L:b:v"], ["robe", "חלוק", "E1:p"], ["pride", "גאווה", "M"]],
 "procedure":[["reproduce", "להעתיק, להתרבות", "A"]],
 "proceed":[["process", "תהליך", "M"], ["proceeds", "הכנסות", "F"]],
 "proceeding":[["processing", "עיבוד", "M"]],
 "proceeds":[["process", "תהליך", "D"], ["proceed", "להמשיך, להתקדם", "F"]],
 "process":[["proceed", "להמשיך, להתקדם", "M"], ["protest", "מחאה. גם: למחות", "M"]],
 "processing":[["proceeding", "הליך", "M"]],
 "processor":[["professor", "פרופסור", "L:c:f"]],
 "production":[["projection", "תחזית, הקרנה", "M"], ["protection", "הגנה", "M"]],
 "productive":[["protective", "מגן", "M"]],
 "profession":[["professor", "פרופסור", "D"]],
 "professor":[["processor", "מעבד", "L:f:c"]],
 "profile":[["promise", "הבטחה, להבטיח", "M"], ["provide", "לספק", "M"]],
 "projection":[["protection", "הגנה", "L:j:t"], ["production", "הפקה, ייצור", "M"]],
 "promise":[["premise", "הנחת יסוד", "V:o:e"], ["precise", "מדויק", "M"], ["promote", "לקדם, לעודד", "M"]],
 "promote":[["promise", "הבטחה, להבטיח", "M"]],
 "promotion":[["proportion", "יחס, פרופורציה", "D"]],
 "prompt":[["promote", "לקדם, לעודד", "D"]],
 "pronounce":[["pronounced", "בולט", "F"]],
 "pronounced":[["pronounce", "להגות", "F"]],
 "proof":[["roof", "גג", "E1:p"]],
 "proper":[["prefer", "להעדיף", "M"]],
 "properly":[["property", "רכוש, נכס", "L:l:t"]],
 "property":[["properly", "כראוי, כמו שצריך", "L:t:l"]],
 "proportion":[["promotion", "קידום בעבודה", "D"], ["proposition", "הצעה", "D"]],
 "proposition":[["proportion", "יחס, פרופורציה", "D"]],
 "prospect":[["protect", "להגן", "D"]],
 "prospective":[["perspective", "נקודת מבט", "M"]],
 "protect":[["protest", "מחאה. גם: למחות", "L:c:s"]],
 "protection":[["projection", "תחזית, הקרנה", "L:t:j"], ["production", "הפקה, ייצור", "M"]],
 "protective":[["productive", "פרודוקטיבי", "M"]],
 "protein":[["protect", "להגן", "M"], ["protest", "מחאה. גם: למחות", "M"]],
 "protest":[["protect", "להגן", "L:s:c"]],
 "protester":[["protest", "מחאה. גם: למחות", "F"]],
 "provide":[["preside", "לנהל ישיבה", "M"], ["provoke", "לעורר, לגרות", "M"]],
 "province":[["provide", "לספק", "D"]],
 "provision":[["precision", "דיוק", "M"]],
 "provoke":[["provide", "לספק", "M"]],
 "prudent":[["ardent", "להוט, נלהב", "D"], ["student", "סטודנט, תלמיד", "M"]],
 "pulse":[["purse", "ארנק", "L:l:r"], ["pause", "לעצור רגע", "M"], ["phase", "שלב", "M"]],
 "punish":[["vanish", "להיעלם", "M"]],
 "pure":[["purse", "ארנק", "E2:s"]],
 "purely":[["surely", "בוודאי", "L:p:s"]],
 "purpose":[["suppose", "להניח, לשער", "M"], ["purple", "סגול", "D"]],
 "pursue":[["purse", "ארנק", "E1:u"], ["purple", "סגול", "M"]],
 "pursuit":[["pursue", "לרדוף אחרי, לשאוף", "D"]],
 "quality":[["equality", "שוויון", "E2:e"]],
 "quantity":[["quality", "איכות", "D"]],
 "quell":[["quill", "נוצת כתיבה", "V:e:i"]],
 "query":[["jury", "חבר מושבעים", "D"], ["quell", "לדכא, להשקיט", "M"]],
 "quiet":[["quite", "די, למדי", "H"], ["quilt", "שמיכת טלאים", "L:e:l"], ["quit", "להפסיק", "E1:e"]],
 "quirk":[["quick", "מהיר", "L:r:c"], ["quack", "קול של ברווז", "M"]],
 "quite":[["quiet", "שקט", "H"], ["quote", "ציטוט", "V:i:o"], ["quit", "להפסיק", "E1:e"]],
 "quota":[["quote", "ציטוט", "V:a:e"]],
 "quotation":[["rotation", "סיבוב, רוטציה", "D"]],
 "racing":[["rating", "דירוג", "L:c:t"], ["ruling", "החלטה", "M"]],
 "radar":[["rear", "אחורי", "D"], ["reader", "קורא, קוראת", "D"]],
 "radical":[["magical", "קסום", "M"], ["medical", "רפואי", "M"]],
 "rally":[["ally", "בעל ברית, ידיד", "E1:r"], ["really", "באמת", "E2:e"]],
 "ranking":[["racing", "מירוץ", "D"], ["rating", "דירוג", "D"]],
 "rapid":[["rigid", "נוקשה", "M"]],
 "rather":[["gather", "להתאסף, לאסוף", "L:r:g"]],
 "rating":[["racing", "מירוץ", "L:t:c"], ["eating", "אוכל", "L:r:e"], ["ruling", "החלטה", "M"]],
 "ratio":[["radio", "רדיו", "L:t:d"]],
 "rational":[["rationale", "הנמקה", "E2:e"], ["national", "לאומי", "L:r:n"], ["regional", "אזורי", "M"]],
 "rationale":[["rational", "הגיוני, רציונלי", "E1:e"]],
 "reach":[["react", "להגיב", "L:h:t"], ["teach", "ללמד", "L:r:t"], ["breach", "הפרה, פרצה", "E2:b"]],
 "react":[["cater", "לספק (אוכל), להתאים", "A"], ["trace", "עקבה, סימן", "A"], ["reach", "להגיע", "L:t:h"]],
 "reaction":[["rejection", "דחייה", "D"], ["section", "חלק, קטע", "D"]],
 "reader":[["leader", "מנהיג", "L:r:l"], ["render", "להפוך, לתת", "L:a:n"]],
 "readily":[["really", "באמת", "D"], ["heavily", "בכבדות, חזק", "M"]],
 "real":[["deal", "עסקה", "L:r:d"], ["meal", "ארוחה", "L:r:m"], ["rear", "אחורי", "L:l:r"]],
 "reality":[["really", "באמת", "D"], ["quality", "איכות", "M"]],
 "realize":[["reality", "מציאות", "M"]],
 "really":[["rally", "עצרת, התכנסות", "E1:e"]],
 "realm":[["real", "אמיתי", "E1:m"]],
 "rear":[["dear", "יקר, יקרה", "L:r:d"], ["fear", "פחד", "L:r:f"], ["gear", "ציוד", "L:r:g"]],
 "reasoning":[["seasoning", "תיבול", "L:r:s"]],
 "reassure":[["measure", "למדוד", "D"], ["pressure", "לחץ", "M"]],
 "rebel":[["real", "אמיתי", "D"], ["renew", "לחדש", "M"]],
 "receipt":[["recent", "אחרון, לאחרונה", "D"], ["receive", "לקבל", "M"]],
 "receive":[["receiver", "מקלט, מקבל", "E2:r"]],
 "receiver":[["receive", "לקבל", "E1:r"]],
 "recent":[["center", "מרכז", "A"], ["decent", "הגון, סביר", "L:r:d"]],
 "recently":[["presently", "כעת, בקרוב", "D"], ["recent", "אחרון, לאחרונה", "F"]],
 "reception":[["recession", "מיתון", "M"]],
 "recession":[["reception", "קבלה, קליטה", "M"]],
 "recipient":[["resilient", "עמיד, גמיש נפשית", "M"]],
 "record":[["reward", "פרס, גמול", "M"]],
 "recover":[["receiver", "מקלט, מקבל", "D"], ["recovery", "החלמה", "F"]],
 "recovery":[["recover", "להתאושש", "F"]],
 "rectify":[["testify", "להעיד", "M"]],
 "reduce":[["deduce", "להסיק", "L:r:d"]],
 "referee":[["reserve", "להזמין מראש", "M"], ["reverse", "הפוך, להפוך", "M"]],
 "reference":[["deference", "כבוד, הערכה", "L:r:d"], ["preference", "העדפה", "E2:p"]],
 "reflect":[["defect", "פגם", "D"], ["effect", "השפעה, תוצאה", "D"]],
 "reflection":[["rejection", "דחייה", "D"], ["selection", "מבחר, בחירה", "D"]],
 "reform":[["former", "לשעבר", "A"]],
 "refuge":[["refuse", "לסרב. גם: אשפה (נהגה אחרת)", "L:g:s"], ["refute", "להפריך", "L:g:t"]],
 "refund":[["remind", "להזכיר", "M"]],
 "refusal":[["refuse", "לסרב. גם: אשפה (נהגה אחרת)", "D"]],
 "refuse":[["refuge", "מקלט", "L:s:g"], ["refute", "להפריך", "L:s:t"], ["reuse", "להשתמש שוב", "E1:f"]],
 "refute":[["refuge", "מקלט", "L:t:g"], ["refuse", "לסרב. גם: אשפה (נהגה אחרת)", "L:t:s"], ["relate", "להתייחס, לקשר", "M"]],
 "regain":[["remain", "להישאר", "L:g:m"], ["retain", "לשמור, לשמר בזיכרון", "L:g:t"]],
 "regime":[["resume", "לחזור ולהמשיך", "M"]],
 "regional":[["rational", "הגיוני, רציונלי", "M"]],
 "regular":[["secular", "חילוני", "M"], ["regulate", "להסדיר, לפקח", "D"]],
 "regulate":[["emulate", "לחקות, לשאוף להידמות", "D"], ["regular", "רגיל, קבוע", "D"]],
 "regulation":[["revelation", "גילוי", "M"]],
 "regulator":[["regulate", "להסדיר, לפקח", "D"], ["regulation", "תקנה", "D"]],
 "regulatory":[["regulator", "רגולטור", "F"]],
 "reign":[["rain", "גשם", "H"], ["resign", "להתפטר", "E2:s"]],
 "rejection":[["reaction", "תגובה", "D"], ["detection", "גילוי", "M"]],
 "relate":[["refute", "להפריך", "M"], ["remote", "מרוחק", "M"]],
 "related":[["relaxed", "רגוע", "L:t:x"]],
 "relative":[["creative", "יצירתי", "M"]],
 "relax":[["real", "אמיתי", "D"], ["rear", "אחורי", "D"]],
 "relaxed":[["related", "קשור, קרוב", "L:x:t"]],
 "relaxing":[["reading", "קורא", "D"]],
 "relevance":[["relevant", "רלוונטי", "D"]],
 "relevant":[["elegant", "אלגנטי", "D"], ["relevance", "רלוונטיות", "D"]],
 "relieved":[["believe", "להאמין", "D"]],
 "religious":[["delicious", "טעים מאוד", "M"]],
 "remain":[["marine", "ימי", "A"], ["regain", "להחזיר לעצמו", "L:m:g"], ["retain", "לשמור, לשמר בזיכרון", "L:m:t"]],
 "remainder":[["reminder", "תזכורת", "E1:a"]],
 "remains":[["seminar", "סמינר", "A"]],
 "remark":[["marker", "טוש, סמן", "A"]],
 "remedy":[["comedy", "קומדיה", "M"], ["ready", "מוכן", "D"]],
 "reminder":[["remainder", "השאר", "E2:a"]],
 "remote":[["refute", "להפריך", "M"], ["relate", "להתייחס, לקשר", "M"]],
 "removal":[["revival", "תחייה", "M"]],
 "render":[["gender", "מגדר", "L:r:g"], ["reader", "קורא, קוראת", "L:n:a"], ["tender", "רך, עדין", "L:r:t"]],
 "renew":[["gene", "גֵן", "D"], ["rent", "שכר דירה", "D"]],
 "rent":[["bent", "כפוף, התכופף", "L:r:b"], ["cent", "סנט", "L:r:c"], ["sent", "שלח", "L:r:s"]],
 "rental":[["mental", "נפשי, מחשבתי", "L:r:m"], ["retail", "קמעונאות", "M"], ["reveal", "לחשוף", "M"]],
 "repair":[["regain", "להחזיר לעצמו", "M"], ["remain", "להישאר", "M"]],
 "replicate":[["delicate", "עדין, שביר", "D"]],
 "report":[["resort", "אתר נופש", "L:p:s"], ["repeat", "לחזור", "M"]],
 "reporter":[["report", "דוח, לדווח", "F"]],
 "representation":[["representative", "נציג", "M"]],
 "representative":[["representation", "ייצוג", "M"]],
 "reproduce":[["procedure", "הליך", "A"]],
 "reputation":[["regulation", "תקנה", "M"]],
 "request":[["frequent", "תכוף", "D"]],
 "research":[["researcher", "חוקר", "F"]],
 "researcher":[["research", "מחקר", "F"]],
 "resemble":[["assemble", "להרכיב, להתאסף", "M"]],
 "reservation":[["preservation", "שימור", "E2:p"]],
 "reserve":[["reverse", "הפוך, להפוך", "A"], ["deserve", "להיות ראוי ל-", "L:r:d"], ["preserve", "לשמר", "E2:p"]],
 "reside":[["desire", "רצון עז", "A"], ["beside", "ליד", "L:r:b"], ["preside", "לנהל ישיבה", "E2:p"]],
 "residence":[["evidence", "עדות, ראיות", "D"], ["presidency", "נשיאות", "D"]],
 "residential":[["presidential", "נשיאותי", "E2:p"]],
 "residue":[["reside", "להתגורר", "E1:u"]],
 "resign":[["reign", "שלטון", "E1:s"]],
 "resilience":[["residence", "מגורים, מעון", "D"], ["resilient", "עמיד, גמיש נפשית", "D"]],
 "resilient":[["recipient", "מקבל", "M"], ["resilience", "חוסן", "D"]],
 "resist":[["sister", "אחות", "A"], ["resort", "אתר נופש", "M"], ["result", "תוצאה", "M"]],
 "resistance":[["assistance", "סיוע", "M"]],
 "resolution":[["evolution", "אבולוציה, התפתחות", "D"]],
 "resolve":[["reserve", "להזמין מראש", "M"]],
 "resort":[["roster", "רשימת תורנות", "A"], ["report", "דוח, לדווח", "L:s:p"], ["resist", "להתנגד, לעמוד בפיתוי", "M"]],
 "respective":[["perspective", "נקודת מבט", "D"], ["prospective", "עתידי, פוטנציאלי", "D"]],
 "respectively":[["respective", "בהתאמה", "F"]],
 "respond":[["response", "תגובה, תשובה", "D"]],
 "response":[["espouse", "לאמץ (רעיון)", "D"], ["respond", "להגיב", "D"]],
 "restore":[["resort", "אתר נופש", "D"], ["retire", "לצאת לפנסיה", "D"]],
 "restraint":[["restrict", "להגביל", "D"]],
 "restrict":[["restraint", "ריסון", "D"]],
 "restriction":[["destruction", "הרס", "M"]],
 "result":[["resist", "להתנגד, לעמוד בפיתוי", "M"], ["resort", "אתר נופש", "M"]],
 "resume":[["presume", "להניח", "E2:p"], ["regime", "משטר, שגרה", "M"], ["reside", "להתגורר", "M"]],
 "retail":[["retain", "לשמור, לשמר בזיכרון", "L:l:n"], ["rental", "השכרה", "M"], ["retell", "לספר שוב", "M"]],
 "retain":[["regain", "להחזיר לעצמו", "L:t:g"], ["remain", "להישאר", "L:t:m"], ["retail", "קמעונאות", "L:n:l"]],
 "retire":[["desire", "רצון עז", "M"], ["entire", "שלם, כולו", "M"]],
 "retired":[["retire", "לצאת לפנסיה", "F"]],
 "retreat":[["reheat", "לחמם שוב", "D"], ["repeat", "לחזור", "D"]],
 "reveal":[["rental", "השכרה", "M"]],
 "revelation":[["regulation", "תקנה", "M"]],
 "revenue":[["reverse", "הפוך, להפוך", "M"]],
 "reverse":[["reserve", "להזמין מראש", "A"], ["revenue", "הכנסה", "M"]],
 "revise":[["devise", "להמציא תכנית", "L:r:d"], ["refuse", "לסרב. גם: אשפה (נהגה אחרת)", "M"]],
 "revival":[["removal", "הסרה", "M"]],
 "revolutionary":[["evolutionary", "אבולוציוני", "E1:r"]],
 "reward":[["record", "להקליט, שיא", "M"]],
 "rigid":[["rapid", "מהיר", "M"]],
 "ripe":[["rope", "חבל", "V:i:o"], ["rice", "אורז", "L:p:c"], ["ride", "לרכוב", "L:p:d"]],
 "risky":[["disk", "דיסק", "D"]],
 "ritual":[["rival", "יריב", "D"], ["vital", "חיוני", "D"]],
 "rival":[["rural", "כפרי", "M"]],
 "robust":[["roast", "לצלות, צלי", "D"], ["robot", "רובוט", "D"]],
 "role":[["roll", "להתגלגל", "H"], ["rule", "חוק", "V:o:u"], ["pole", "עמוד, מוט", "L:r:p"]],
 "roll":[["role", "תפקיד", "H"], ["poll", "סקר", "L:r:p"], ["toll", "אגרה, מחיר", "L:r:t"]],
 "root":[["boot", "מגף", "L:r:b"], ["foot", "כף רגל. גם: רגל (יחידת מידה)", "L:r:f"], ["hoot", "הוו, צעקה של ינשוף", "L:r:h"]],
 "roster":[["resort", "אתר נופש", "A"], ["foster", "לטפח", "L:r:f"], ["poster", "פוסטר", "L:r:p"]],
 "rotation":[["donation", "תרומה", "M"], ["location", "מיקום", "M"]],
 "routine":[["outing", "טיול קצר", "D"], ["outline", "קווי מתאר, מתווה", "M"]],
 "ruin":[["rain", "גשם", "V:u:a"], ["run", "לרוץ", "E1:i"]],
 "ruling":[["racing", "מירוץ", "M"], ["rating", "דירוג", "M"]],
 "rumor":[["tumor", "גידול", "L:r:t"]],
 "rural":[["rival", "יריב", "M"]],
 "sacred":[["hatred", "שנאה", "M"], ["screw", "בורג", "D"]],
 "sailing":[["sibling", "אח או אחות", "M"]],
 "saint":[["faint", "חלש, להתעלף", "L:s:f"], ["paint", "לצבוע", "L:s:p"]],
 "sake":[["make", "לעשות, ליצור", "L:s:m"], ["sale", "מכירה, מבצע", "L:k:l"], ["take", "לקחת", "L:s:t"]],
 "sale":[["sail", "להפליג", "H"], ["male", "זכר", "L:s:m"], ["sake", "למען", "L:l:k"]],
 "salient":[["client", "לקוח", "D"], ["silent", "שקט", "D"]],
 "sanction":[["auction", "מכרז, מכירה פומבית", "D"], ["function", "תפקיד, פונקציה", "M"]],
 "scale":[["stale", "מעופש, לא טרי", "L:c:t"], ["sale", "מכירה, מבצע", "E1:c"], ["scare", "להפחיד", "L:l:r"]],
 "scan":[["span", "טווח, משך", "L:c:p"], ["swan", "ברבור", "L:c:w"]],
 "scarce":[["scare", "להפחיד", "E1:c"], ["source", "מקור", "M"]],
 "scene":[["scale", "סולם, קנה מידה", "M"], ["scope", "היקף, טווח", "M"], ["score", "תוצאה, ניקוד", "M"]],
 "scope":[["score", "תוצאה, ניקוד", "L:p:r"], ["scale", "סולם, קנה מידה", "M"], ["scene", "סצנה, זירה", "M"]],
 "score":[["scare", "להפחיד", "V:o:a"], ["scope", "היקף, טווח", "L:r:p"], ["core", "ליבה", "E1:s"]],
 "scream":[["stream", "נחל קטן", "L:c:t"], ["cream", "שמנת", "E1:s"]],
 "search":[["starch", "עמילן", "L:e:t"]],
 "season":[["person", "אדם", "M"], ["session", "מפגש", "D"]],
 "seasoning":[["reasoning", "הנמקה, חשיבה", "L:s:r"]],
 "secondary":[["secondly", "שנית", "D"]],
 "secondly":[["secondary", "משני, על-יסודי", "D"]],
 "secular":[["regular", "רגיל, קבוע", "M"], ["peculiar", "מוזר", "D"]],
 "secure":[["severe", "חמור", "M"]],
 "seeker":[["sheer", "מוחלט, תלול", "D"], ["steer", "להנחות, לנווט", "D"]],
 "segment":[["augment", "להגדיל, להוסיף", "M"]],
 "seize":[["size", "גודל", "E1:e"], ["sense", "תחושה, היגיון", "M"], ["serve", "להגיש, לשרת", "M"]],
 "select":[["elect", "לבחור (בבחירות)", "E1:s"]],
 "selection":[["detection", "גילוי", "M"], ["rejection", "דחייה", "M"]],
 "selective":[["detective", "בלש", "M"], ["selection", "מבחר, בחירה", "M"]],
 "seminar":[["remains", "נשאר, שרידים", "A"]],
 "senate":[["sense", "תחושה, היגיון", "D"], ["state", "מדינה, מצב", "D"]],
 "senator":[["senate", "סנאט", "D"], ["senior", "בכיר, מבוגר", "D"]],
 "send":[["sand", "חול", "V:e:a"], ["lend", "להשאיל", "L:s:l"], ["tend", "לנטות", "L:s:t"]],
 "senior":[["junior", "זוטר, צעיר", "M"], ["senator", "סנאטור", "D"]],
 "sense":[["dense", "צפוף", "L:s:d"], ["scene", "סצנה, זירה", "M"], ["seize", "לתפוס", "M"]],
 "sensible":[["feasible", "בר ביצוע", "M"]],
 "separation":[["preparation", "הכנה", "D"]],
 "serial":[["trial", "ניסיון", "D"], ["burial", "קבורה", "M"]],
 "serve":[["nerve", "עצב", "L:s:n"], ["seize", "לתפוס", "M"], ["sense", "תחושה, היגיון", "M"]],
 "service":[["device", "מכשיר", "D"]],
 "session":[["section", "חלק, קטע", "M"]],
 "settler":[["letter", "מכתב. גם: אות", "D"], ["wetter", "רטוב יותר", "D"]],
 "setup":[["upset", "נסער. גם: להרגיז", "A"]],
 "severe":[["secure", "בטוח, מאובטח", "M"], ["sphere", "כדור, תחום", "M"]],
 "severely":[["severe", "חמור", "F"], ["several", "כמה, מספר", "D"]],
 "shade":[["shame", "בושה, חבל", "L:d:m"], ["shape", "צורה", "L:d:p"], ["share", "לחלוק, לשתף", "L:d:r"]],
 "shallow":[["swallow", "לבלוע", "L:h:w"]],
 "shame":[["shade", "צל", "L:m:d"], ["shape", "צורה", "L:m:p"], ["share", "לחלוק, לשתף", "L:m:r"]],
 "shatter":[["shelter", "מחסה", "M"], ["shorter", "קצר יותר", "M"]],
 "sheer":[["steer", "להנחות, לנווט", "L:h:t"], ["sheep", "כבשה, כבשים", "L:r:p"], ["super", "סופר, מצוין", "M"]],
 "shelter":[["shatter", "לנפץ", "M"], ["shorter", "קצר יותר", "M"]],
 "shipping":[["shopping", "קונה, קניות", "V:i:o"], ["skipping", "מדלג", "L:h:k"]],
 "shocking":[["shopping", "קונה, קניות", "M"]],
 "shortage":[["storage", "אחסון", "D"]],
 "shortly":[["softly", "ברכות", "D"], ["shorter", "קצר יותר", "M"]],
 "shower":[["power", "כוח, חשמל", "D"], ["sheer", "מוחלט, תלול", "D"]],
 "sibling":[["sailing", "שייט", "M"], ["singing", "שר", "M"], ["sitting", "יושב", "M"]],
 "side":[["aide", "עוזר, עוזרת", "L:s:a"], ["site", "אתר, מקום", "L:d:t"], ["size", "גודל", "L:d:z"]],
 "significance":[["significant", "משמעותי", "D"]],
 "significant":[["significance", "חשיבות, משמעות", "D"]],
 "silence":[["license", "רישיון", "A"], ["science", "מדע", "M"]],
 "silent":[["listen", "להקשיב", "A"]],
 "similar":[["seminar", "סמינר", "M"], ["similarly", "באופן דומה", "F"]],
 "similarity":[["similarly", "באופן דומה", "D"]],
 "similarly":[["similarity", "דמיון", "D"], ["similar", "דומה", "F"]],
 "simmer":[["summer", "קיץ", "V:i:u"], ["sister", "אחות", "M"]],
 "simulate":[["stimulate", "לעורר, לתת תנופה", "E2:t"]],
 "simulation":[["situation", "מצב", "D"]],
 "since":[["slice", "פרוסה", "M"], ["space", "חלל, מקום", "M"], ["sauce", "רוטב", "M"]],
 "single":[["simple", "פשוט", "M"]],
 "sister":[["resist", "להתנגד, לעמוד בפיתוי", "A"], ["simmer", "לבעבע על אש קטנה", "M"], ["softer", "רך יותר", "M"]],
 "site":[["sight", "ראייה", "H"], ["ties", "עניבות", "A"], ["side", "צד", "L:t:d"]],
 "situation":[["simulation", "הדמיה", "D"]],
 "sixty":[["sixth", "שישי", "L:y:h"], ["silly", "טיפשי, מצחיק", "M"]],
 "size":[["side", "צד", "L:z:d"], ["site", "אתר, מקום", "L:z:t"], ["seize", "לתפוס", "E2:e"]],
 "sketch":[["speech", "נאום, דיבור", "M"], ["fetch", "להביא", "D"]],
 "skiing":[["spring", "אביב. גם: קפיץ", "M"], ["string", "חוט", "M"]],
 "skilled":[["smelled", "הריח", "M"]],
 "skull":[["smell", "ריח, להריח", "M"], ["spell", "לאיית", "M"], ["spill", "לשפוך, שפיכה", "M"]],
 "slash":[["clash", "עימות, להתנגש", "L:s:c"], ["flash", "הבזק", "L:s:f"], ["smash", "לנפץ", "L:l:m"]],
 "slice":[["slide", "מגלשה", "L:c:d"], ["since", "מאז, מכיוון ש-", "M"], ["space", "חלל, מקום", "M"]],
 "slot":[["lost", "איבד, אבוד", "A"], ["plot", "עלילה", "L:s:p"], ["spot", "כתם, מקום", "L:l:p"]],
 "smash":[["slash", "לחתוך בתנועה חדה", "L:m:l"], ["mash", "למעוך", "E1:s"]],
 "smell":[["small", "קטן", "V:e:a"], ["spell", "לאיית", "L:m:p"], ["shell", "צדף", "L:m:h"]],
 "soar":[["solar", "סולארי, של השמש", "E2:l"], ["soak", "להשרות", "L:r:k"], ["soap", "סבון", "L:r:p"]],
 "soft":[["sofa", "ספה", "L:t:a"], ["soot", "פיח", "L:f:o"], ["sort", "למיין", "L:f:r"]],
 "solace":[["source", "מקור", "M"]],
 "solar":[["soar", "להמריא", "E1:l"], ["sugar", "סוכר", "M"], ["swear", "להישבע", "M"]],
 "solely":[["surely", "בוודאי", "M"], ["softly", "ברכות", "M"]],
 "solid":[["sold", "מכר", "E1:i"], ["sound", "צליל. גם: נשמע, בריא", "M"], ["squid", "דיונון", "M"]],
 "solution":[["evolution", "אבולוציה, התפתחות", "D"], ["isolation", "בידוד", "D"]],
 "solve":[["serve", "להגיש, לשרת", "M"], ["stove", "כיריים", "M"]],
 "soul":[["soil", "אדמה", "V:u:i"], ["soup", "מרק", "L:l:p"]],
 "source":[["sauce", "רוטב", "H"], ["scarce", "נדיר, מועט", "M"], ["solace", "נחמה", "M"]],
 "southern":[["northern", "צפוני", "M"]],
 "space":[["spare", "פנוי, רזרבי", "L:c:r"], ["since", "מאז, מכיוון ש-", "M"], ["slice", "פרוסה", "M"]],
 "spam":[["maps", "מפות", "A"], ["span", "טווח, משך", "L:m:n"], ["slam", "לטרוק", "L:p:l"]],
 "span":[["snap", "לפצח, להקיש", "A"], ["spin", "להסתובב", "V:a:i"], ["scan", "לסרוק", "L:p:c"]],
 "speaker":[["seeker", "מחפש", "D"], ["sweater", "סוודר", "M"]],
 "specialist":[["specialize", "להתמחות", "M"]],
 "specialize":[["specialist", "מומחה", "M"], ["specialized", "מתמחה", "F"]],
 "specialized":[["specialize", "להתמחות", "F"]],
 "species":[["specify", "לפרט, לציין", "M"], ["specimen", "דגימה", "D"]],
 "specific":[["specify", "לפרט, לציין", "D"]],
 "specify":[["species", "מין (של בעלי חיים)", "M"], ["specific", "מסוים, ספציפי", "D"]],
 "specimen":[["species", "מין (של בעלי חיים)", "D"]],
 "speech":[["sketch", "סקיצה", "M"], ["speed", "מהירות", "D"]],
 "spell":[["spill", "לשפוך, שפיכה", "V:e:i"], ["smell", "ריח, להריח", "L:p:m"], ["shell", "צדף", "L:p:h"]],
 "spelling":[["spending", "הוצאות", "M"]],
 "spend":[["send", "לשלוח", "E1:p"], ["speed", "מהירות", "L:n:e"], ["sound", "צליל. גם: נשמע, בריא", "M"]],
 "spending":[["spelling", "איות", "M"]],
 "sphere":[["severe", "חמור", "M"]],
 "spicy":[["spray", "ריסוס, לרסס", "M"]],
 "spill":[["spell", "לאיית", "V:i:e"], ["still", "עדיין. גם: בלי לזוז, בשקט", "L:p:t"], ["pill", "כדור, גלולה", "E1:s"]],
 "spirit":[["sprint", "ריצה מהירה", "M"]],
 "spoken":[["broken", "שבור, מקולקל", "M"], ["smoke", "עשן", "D"]],
 "spot":[["stop", "לעצור", "A"], ["slot", "חריץ, משבצת זמן", "L:p:l"], ["soot", "פיח", "L:p:o"]],
 "spouse":[["espouse", "לאמץ (רעיון)", "E2:e"]],
 "stability":[["inability", "חוסר יכולת", "M"], ["stabilize", "לייצב", "M"]],
 "stabilize":[["stability", "יציבות", "M"]],
 "staff":[["stiff", "נוקשה, תפוס", "V:a:i"], ["stuff", "דברים, חפצים", "V:a:u"]],
 "stake":[["steak", "סטייק", "H"], ["skate", "להחליק", "A"], ["stale", "מעופש, לא טרי", "L:k:l"]],
 "stale":[["least", "הכי פחות", "A"], ["scale", "סולם, קנה מידה", "L:t:c"], ["stake", "הימור, חלק", "L:l:k"]],
 "stance":[["starve", "לרעוב", "M"]],
 "starch":[["search", "לחפש", "L:t:e"]],
 "stark":[["stork", "חסידה", "V:a:o"], ["start", "להתחיל, להתניע", "L:k:t"], ["shark", "כריש", "L:t:h"]],
 "start":[["stark", "בוטה, חד", "L:t:k"], ["smart", "חכם. גם: לצרוב", "L:t:m"], ["stare", "לבהות", "L:t:e"]],
 "starve":[["stare", "לבהות", "E1:v"], ["stance", "עמדה", "M"], ["strive", "לשאוף, להתאמץ", "M"]],
 "state":[["taste", "טעם, לטעום", "A"], ["stake", "הימור, חלק", "L:t:k"], ["stale", "מעופש, לא טרי", "L:t:l"]],
 "status":[["state", "מדינה, מצב", "D"]],
 "steadily":[["readily", "בקלות, ברצון", "D"]],
 "steep":[["steer", "להנחות, לנווט", "L:p:r"], ["sheep", "כבשה, כבשים", "L:t:h"], ["sleep", "לישון", "L:t:l"]],
 "steer":[["sheer", "מוחלט, תלול", "L:t:h"], ["steep", "תלול", "L:r:p"], ["super", "סופר, מצוין", "M"]],
 "sticky":[["spicy", "חריף", "D"], ["stock", "מלאי", "D"]],
 "stiff":[["staff", "צוות", "V:i:a"], ["stuff", "דברים, חפצים", "V:i:u"]],
 "stifle":[["itself", "בעצמו, בעצמה (דבר)", "A"]],
 "stigma":[["enigma", "חידה", "M"]],
 "still":[["spill", "לשפוך, שפיכה", "L:t:p"], ["till", "עד", "E1:s"], ["sill", "אדן", "E1:t"]],
 "stimulate":[["simulate", "לדמות", "E1:t"]],
 "stock":[["shock", "הלם", "L:t:h"], ["stork", "חסידה", "L:c:r"], ["sock", "גרב", "E1:t"]],
 "storage":[["shortage", "מחסור", "D"]],
 "story":[["stork", "חסידה", "L:y:k"], ["storm", "סערה", "L:y:m"], ["study", "ללמוד, מחקר", "M"]],
 "strand":[["stand", "לעמוד. גם: דוכן", "E1:r"]],
 "stream":[["master", "לשלוט היטב ב-", "A"], ["scream", "לצרוח", "L:t:c"], ["steam", "אדים", "E1:r"]],
 "stress":[["press", "ללחוץ, עיתונות", "D"], ["stream", "נחל קטן", "M"]],
 "strictly":[["strict", "קפדן", "F"]],
 "stringent":[["strongest", "הכי חזק", "M"]],
 "strive":[["stripe", "פס", "L:v:p"], ["starve", "לרעוב", "M"], ["stroke", "ליטוף. גם: שבץ", "M"]],
 "stroke":[["strive", "לשאוף, להתאמץ", "M"], ["stripe", "פס", "M"]],
 "structural":[["structure", "מבנה", "D"]],
 "structure":[["structural", "מבני", "D"]],
 "studio":[["audio", "אודיו, קול", "D"], ["study", "ללמוד, מחקר", "D"]],
 "study":[["story", "סיפור", "M"], ["stray", "תועה, משוטט", "M"]],
 "stuff":[["staff", "צוות", "V:u:a"], ["stiff", "נוקשה, תפוס", "V:u:i"]],
 "stun":[["sun", "שמש", "E1:t"]],
 "stunning":[["running", "רץ", "D"]],
 "stupid":[["studio", "סטודיו", "M"], ["squid", "דיונון", "D"]],
 "submit":[["summit", "פסגה, פסגת מנהיגים", "L:b:m"]],
 "subscribe":[["subscriber", "מנוי", "E2:r"]],
 "subscriber":[["subscribe", "להירשם כמנוי", "E1:r"]],
 "subsequent":[["subsequently", "לאחר מכן", "F"]],
 "subsequently":[["subsequent", "שלאחר מכן", "F"]],
 "substantial":[["substantiate", "לבסס, להוכיח", "D"], ["substantially", "במידה ניכרת", "F"]],
 "substantially":[["substantial", "ניכר, משמעותי", "F"]],
 "substantiate":[["substantial", "ניכר, משמעותי", "D"]],
 "subtle":[["bubble", "בועה", "M"], ["turtle", "צב", "M"]],
 "suburb":[["superb", "מצוין", "M"]],
 "succession":[["successor", "יורש", "D"], ["successive", "רצוף", "M"]],
 "successive":[["succession", "רצף, ירושה", "M"]],
 "successor":[["succession", "רצף, ירושה", "D"]],
 "sudden":[["burden", "נטל, עול", "M"], ["hidden", "מוסתר", "M"]],
 "sufficient":[["efficient", "יעיל, חסכוני", "D"], ["sufficiently", "במידה מספקת", "F"]],
 "sufficiently":[["efficiently", "ביעילות", "D"], ["sufficient", "מספיק", "F"]],
 "summer":[["simmer", "לבעבע על אש קטנה", "V:u:i"]],
 "summit":[["submit", "להגיש", "L:m:b"]],
 "super":[["purse", "ארנק", "A"], ["superb", "מצוין", "E2:b"], ["sheer", "מוחלט, תלול", "M"]],
 "superb":[["super", "סופר, מצוין", "E1:b"], ["suburb", "פרבר", "M"]],
 "supervise":[["supervisor", "מפקח", "D"]],
 "supervision":[["supervisor", "מפקח", "D"]],
 "supervisor":[["supervise", "לפקח", "D"], ["supervision", "השגחה", "D"]],
 "suppose":[["purpose", "מטרה", "M"], ["support", "תמיכה", "M"]],
 "supreme":[["presume", "להניח", "A"]],
 "surely":[["purely", "אך ורק", "L:s:p"], ["solely", "אך ורק", "M"], ["survey", "סקר", "M"]],
 "surge":[["urge", "לדרבן, להפציר", "E1:s"]],
 "surgeon":[["surgery", "ניתוח", "M"]],
 "surgery":[["surely", "בוודאי", "D"], ["survey", "סקר", "D"]],
 "surgical":[["survival", "הישרדות", "M"]],
 "survey":[["surely", "בוודאי", "M"]],
 "survival":[["surgical", "ניתוחי", "M"], ["survivor", "ניצול", "M"]],
 "survivor":[["survival", "הישרדות", "M"]],
 "suspect":[["aspect", "היבט", "D"], ["inspect", "לבדוק, לפקח", "M"]],
 "suspend":[["suspect", "לחשוד", "M"]],
 "suspicion":[["suspicious", "חשוד", "D"]],
 "suspicious":[["suspicion", "חשד", "D"]],
 "swallow":[["shallow", "רדוד", "L:w:h"]],
 "sword":[["word", "מילה", "E1:s"]],
 "tackle":[["ankle", "קרסול", "D"], ["table", "שולחן", "D"]],
 "tactical":[["practical", "מעשי", "D"]],
 "take":[["make", "לעשות, ליצור", "L:t:m"], ["sake", "למען", "L:t:s"], ["stake", "הימור, חלק", "E2:s"]],
 "talent":[["agent", "סוכן", "D"], ["alert", "ערני, להתריע", "D"]],
 "talented":[["talent", "כישרון", "F"]],
 "target":[["large", "גדול", "D"], ["forget", "לשכוח", "M"]],
 "taste":[["state", "מדינה, מצב", "A"], ["waste", "פסולת, לבזבז", "L:t:w"], ["table", "שולחן", "M"]],
 "teach":[["reach", "להגיע", "L:t:r"], ["beach", "חוף ים", "L:t:b"], ["teeth", "שיניים", "M"]],
 "technical":[["mechanical", "מכני", "D"], ["technician", "טכנאי", "D"]],
 "technician":[["technical", "טכני", "D"]],
 "tell":[["till", "עד", "V:e:i"], ["toll", "אגרה, מחיר", "V:e:o"], ["tall", "גבוה", "V:e:a"]],
 "temple":[["tempt", "לפתות", "D"], ["people", "אנשים", "M"]],
 "tempt":[["tenet", "עיקרון", "M"]],
 "tenant":[["enact", "לחוקק, להציג", "D"], ["tenet", "עיקרון", "D"]],
 "tend":[["lend", "להשאיל", "L:t:l"], ["send", "לשלוח", "L:t:s"], ["trend", "מגמה", "E2:r"]],
 "tender":[["gender", "מגדר", "L:t:g"], ["render", "להפוך, לתת", "L:t:r"]],
 "tenet":[["tent", "אוהל", "E1:e"], ["tempt", "לפתות", "M"]],
 "tenure":[["genre", "סוגה", "D"], ["venue", "מקום אירוע", "D"]],
 "terminal":[["terminate", "לסיים", "D"]],
 "terminate":[["terminal", "מסוף, טרמינל", "D"]],
 "terms":[["germ", "חיידק", "D"], ["team", "קבוצה", "D"]],
 "terrain":[["trainer", "מאמן", "A"]],
 "terribly":[["terrify", "להפחיד מאוד", "D"]],
 "terrific":[["terrify", "להפחיד מאוד", "D"]],
 "terrify":[["testify", "להעיד", "M"]],
 "testify":[["terrify", "להפחיד מאוד", "M"]],
 "texture":[["tenure", "כהונה", "D"], ["venture", "מיזם", "M"]],
 "thankfully":[["thankful", "אסיר תודה", "F"]],
 "theft":[["chef", "שף", "D"], ["treat", "פינוק", "M"]],
 "theology":[["ideology", "אידיאולוגיה", "M"]],
 "theory":[["their", "שלהם", "D"], ["thorn", "קוץ", "D"]],
 "therapy":[["thereby", "בכך", "M"]],
 "thereby":[["whereby", "שבאמצעותו", "L:t:w"], ["therapy", "טיפול", "M"]],
 "thesis":[["chess", "שחמט", "D"], ["their", "שלהם", "D"]],
 "thorough":[["through", "דרך", "E1:o"]],
 "thoroughly":[["thorough", "יסודי", "F"]],
 "thrilled":[["thrill", "ריגוש", "F"]],
 "thrive":[["throne", "כס מלכות", "M"]],
 "thus":[["shut", "לסגור", "A"], ["this", "זה, הזה", "V:u:i"], ["thud", "חבטה", "L:s:d"]],
 "thwart":[["chart", "תרשים", "D"], ["heart", "לב", "D"]],
 "tide":[["edit", "לערוך", "A"], ["aide", "עוזר, עוזרת", "L:t:a"], ["side", "צד", "L:t:s"]],
 "tighten":[["frighten", "להפחיד", "D"], ["heighten", "להגביר", "D"]],
 "till":[["tell", "לספר", "V:i:e"], ["toll", "אגרה, מחיר", "V:i:o"], ["tall", "גבוה", "V:i:a"]],
 "timber":[["fiber", "סיב", "D"], ["member", "חבר בקבוצה", "M"]],
 "timely":[["lively", "תוסס, עליז", "M"], ["namely", "דהיינו", "M"]],
 "tiny":[["tin", "פח", "F"]],
 "tolerance":[["tolerate", "לסבול, להכיל", "D"]],
 "tolerate":[["operate", "להפעיל, לנתח", "D"], ["moderate", "מתון, בינוני", "M"]],
 "toll":[["tell", "לספר", "V:o:e"], ["till", "עד", "V:o:i"], ["tall", "גבוה", "V:o:a"]],
 "totally":[["notably", "בעיקר", "M"], ["total", "סכום", "F"]],
 "tour":[["four", "ארבע", "L:t:f"], ["hour", "שעה", "L:t:h"], ["pour", "לשפוך", "L:t:p"]],
 "tower":[["wrote", "כתב", "A"], ["power", "כוח, חשמל", "L:t:p"], ["tiger", "נמר", "M"]],
 "toxic":[["comic", "קומיקס / מצחיק", "M"], ["logic", "היגיון, לוגיקה", "M"]],
 "trace":[["cater", "לספק (אוכל), להתאים", "A"], ["react", "להגיב", "A"], ["race", "מרוץ. גם: גזע", "E1:t"]],
 "trading":[["racing", "מירוץ", "D"], ["rating", "דירוג", "D"]],
 "tragic":[["trait", "תכונה", "D"], ["trail", "שביל", "D"]],
 "trailer":[["trainer", "מאמן", "L:l:n"]],
 "trainer":[["terrain", "שטח (קרקע)", "A"], ["trailer", "קדימון, נגרר", "L:n:l"]],
 "trait":[["trail", "שביל", "L:t:l"], ["train", "רכבת. גם: להתאמן", "L:t:n"], ["treat", "פינוק", "M"]],
 "transaction":[["translation", "תרגום", "M"]],
 "transfer":[["transform", "לשנות מהותית", "D"]],
 "transform":[["transfer", "להעביר", "D"]],
 "transformation":[["transportation", "תחבורה", "M"]],
 "transit":[["transmit", "להעביר, לשדר", "E2:m"]],
 "translation":[["transaction", "עסקה, פעולה כספית", "M"]],
 "transmit":[["transit", "מעבר, תחבורה", "E1:m"]],
 "transparency":[["transparent", "שקוף", "D"]],
 "transparent":[["transparency", "שקיפות", "D"]],
 "transportation":[["transformation", "שינוי מהותי", "M"]],
 "trash":[["crash", "התרסקות, תאונה", "L:t:c"], ["rash", "פריחה בעור", "E1:t"]],
 "trauma":[["drama", "דרמה", "D"]],
 "traveler":[["trailer", "קדימון, נגרר", "D"]],
 "treat":[["great", "נהדר, גדול", "L:t:g"], ["trait", "תכונה", "M"]],
 "trend":[["tend", "לנטות", "E1:r"], ["tried", "ניסה", "M"]],
 "trial":[["trail", "שביל", "A"], ["tribal", "שבטי", "E2:b"], ["total", "סכום", "M"]],
 "tribal":[["trial", "ניסיון", "E1:b"]],
 "tribe":[["trace", "עקבה, סימן", "M"]],
 "trigger":[["bigger", "גדול יותר", "D"]],
 "trillion":[["billion", "מיליארד", "D"]],
 "trio":[["trip", "טיול. גם: למעוד", "L:o:p"], ["trim", "לקצץ", "L:o:m"]],
 "trip":[["grip", "אחיזה", "L:t:g"], ["trio", "שלישייה", "L:p:o"], ["trim", "לקצץ", "L:p:m"]],
 "trivial":[["tribal", "שבטי", "D"]],
 "tropical":[["typical", "אופייני", "D"]],
 "troubled":[["trouble", "צרה", "F"]],
 "tuition":[["auction", "מכרז, מכירה פומבית", "M"], ["edition", "מהדורה", "M"]],
 "tumor":[["rumor", "שמועה", "L:t:r"]],
 "turnover":[["overturn", "להפוך, לבטל", "A"]],
 "twice":[["trace", "עקבה, סימן", "M"]],
 "type":[["tape", "סרט הדבקה", "L:y:a"]],
 "typical":[["cynical", "ציני", "M"], ["tropical", "טרופי", "D"]],
 "ultimate":[["estimate", "הערכה, להעריך", "M"], ["intimate", "אינטימי, קרוב", "M"]],
 "underlying":[["underline", "למתוח קו מתחת", "D"]],
 "undermine":[["underline", "למתוח קו מתחת", "L:m:l"]],
 "underpin":[["undermine", "לערער", "D"], ["underline", "למתוח קו מתחת", "D"]],
 "unify":[["unity", "אחדות", "L:f:t"]],
 "union":[["lion", "אריה", "D"], ["unit", "יחידה", "D"]],
 "unique":[["unite", "לאחד", "D"]],
 "unit":[["unite", "לאחד", "E2:e"], ["knit", "לסרוג", "L:u:k"]],
 "unite":[["untie", "להתיר קשר", "A"], ["unit", "יחידה", "E1:e"], ["unity", "אחדות", "L:e:y"]],
 "unity":[["unify", "לאחד", "L:t:f"], ["unite", "לאחד", "L:y:e"]],
 "universal":[["universe", "היקום", "D"]],
 "universe":[["diverse", "מגוון", "D"], ["universal", "אוניברסלי", "D"]],
 "unless":[["bless", "לברך", "D"], ["endless", "בלי סוף", "D"]],
 "until":[["untie", "להתיר קשר", "L:l:e"]],
 "unveil":[["until", "עד", "D"]],
 "upper":[["peer", "בן גילו, עמית", "D"], ["user", "משתמש", "D"]],
 "upset":[["setup", "הגדרה, מערך", "A"]],
 "upward":[["reward", "פרס, גמול", "M"]],
 "urban":[["organ", "איבר בגוף", "M"]],
 "urge":[["surge", "גל, זינוק", "E2:s"]],
 "urgent":[["agent", "סוכן", "D"], ["ardent", "להוט, נלהב", "M"]],
 "usage":[["sake", "למען", "D"], ["sale", "מכירה, מבצע", "D"]],
 "user":[["use", "להשתמש", "E1:r"]],
 "utility":[["ability", "יכולת", "M"], ["utilize", "לנצל", "M"]],
 "utilize":[["utility", "שירות ציבורי, תועלת", "M"]],
 "vague":[["value", "ערך", "L:g:l"], ["venue", "מקום אירוע", "M"]],
 "valid":[["acid", "חומצה", "D"], ["amid", "בתוך, בין", "D"]],
 "validate":[["validity", "תוקף", "M"]],
 "validity":[["validate", "לאמת", "M"]],
 "valley":[["alley", "סמטה", "E1:v"]],
 "vanish":[["lavish", "מפואר, בשפע", "M"], ["punish", "להעניש", "M"]],
 "variation":[["vacation", "חופשה", "D"]],
 "varied":[["valid", "תקף", "D"], ["married", "נשוי, נשואה", "D"]],
 "vary":[["very", "מאוד", "V:a:e"], ["wary", "זהיר, חשדן", "L:v:w"]],
 "venerable":[["vulnerable", "פגיע", "D"], ["vegetable", "ירק", "M"]],
 "venture":[["endure", "לשאת, להחזיק מעמד", "D"], ["ensure", "להבטיח, לוודא", "D"]],
 "venue":[["vague", "מעורפל", "M"], ["value", "ערך", "M"]],
 "verbal":[["serial", "סדרתי", "M"]],
 "verbose":[["observe", "להתבונן", "A"]],
 "verify":[["terrify", "להפחיד מאוד", "D"]],
 "version":[["person", "אדם", "D"], ["pension", "קצבת פרישה", "M"]],
 "versus":[["virus", "וירוס", "D"]],
 "vessel":[["lesser", "פחות, קטן יותר", "M"]],
 "viable":[["liable", "אחראי", "L:v:l"]],
 "victory":[["factory", "מפעל", "M"], ["history", "היסטוריה", "M"]],
 "view":[["viewer", "צופה", "F"]],
 "viewer":[["view", "השקפה, מבט", "F"]],
 "vigor":[["minor", "קטן, משני", "M"], ["tiger", "נמר", "M"]],
 "violate":[["village", "כפר", "M"]],
 "violation":[["isolation", "בידוד", "M"]],
 "virtual":[["ritual", "טקס, מנהג קבוע", "D"], ["virtue", "סגולה, מעלה", "D"]],
 "virtue":[["virus", "וירוס", "D"], ["virtual", "וירטואלי", "D"]],
 "virus":[["versus", "מול", "D"], ["virtue", "סגולה, מעלה", "D"]],
 "visible":[["viable", "בר-קיימא, ישים", "D"]],
 "visit":[["gist", "עיקר העניין", "D"], ["limit", "הגבלה, להגביל", "M"]],
 "visitor":[["vision", "ראייה, חזון", "D"], ["visited", "ביקר", "M"]],
 "visual":[["vital", "חיוני", "D"], ["casual", "לא רשמי, קז'ואל", "M"]],
 "vital":[["final", "אחרון, סופי", "M"], ["metal", "מתכת", "M"]],
 "volume":[["column", "עמוד, טור", "M"], ["plume", "נוצה", "D"]],
 "vote":[["note", "פתק. גם: תו (במוזיקה), לשים לב", "L:v:n"]],
 "vow":[["cow", "פרה", "L:v:c"], ["how", "איך", "L:v:h"], ["now", "עכשיו", "L:v:n"]],
 "vulnerable":[["venerable", "מכובד, עתיק", "D"]],
 "waive":[["wave", "גל. גם: לנופף", "E1:i"], ["waste", "פסולת, לבזבז", "M"], ["weave", "לארוג", "M"]],
 "wane":[["wand", "שרביט", "L:e:d"], ["want", "לרצות", "L:e:t"], ["wave", "גל. גם: לנופף", "L:n:v"]],
 "warm":[["worm", "תולעת", "V:a:o"], ["warn", "להזהיר", "L:m:n"], ["wary", "זהיר, חשדן", "L:m:y"]],
 "warn":[["earn", "להרוויח (כסף)", "L:w:e"], ["warm", "חם", "L:n:m"], ["wary", "זהיר, חשדן", "L:n:y"]],
 "warrant":[["warranty", "אחריות על מוצר", "F"]],
 "warranty":[["warrant", "להצדיק, צו", "F"]],
 "warrior":[["barrier", "מחסום", "M"]],
 "wary":[["vary", "להשתנות", "L:w:v"], ["warm", "חם", "L:y:m"], ["warn", "להזהיר", "L:y:n"]],
 "waste":[["sweat", "זיעה", "A"], ["taste", "טעם, לטעום", "L:w:t"], ["waive", "לוותר (על זכות)", "M"]],
 "weak":[["week", "שבוע", "H"], ["leak", "דליפה", "L:w:l"], ["beak", "מקור", "L:w:b"]],
 "wealthy":[["health", "בריאות", "D"], ["wealth", "עושר", "F"]],
 "weave":[["wave", "גל. גם: לנופף", "E1:e"], ["waive", "לוותר (על זכות)", "M"], ["wedge", "טריז", "M"]],
 "wedding":[["ending", "סוף, סיום", "D"], ["reading", "קורא", "M"]],
 "weird":[["wire", "חוט (חשמל, מתכת)", "D"], ["bird", "ציפור", "D"]],
 "western":[["eastern", "מזרחי", "M"], ["wetter", "רטוב יותר", "D"]],
 "whatever":[["whenever", "בכל פעם ש", "M"]],
 "whenever":[["whatever", "כל דבר ש-, מה שלא", "M"]],
 "whereas":[["whereby", "שבאמצעותו", "M"]],
 "whereby":[["thereby", "בכך", "L:w:t"]],
 "whether":[["weather", "מזג אוויר", "H"]],
 "whoever":[["however", "אולם, עם זאת", "A"]],
 "wholly":[["whole", "שלם, כל ה-", "D"]],
 "widen":[["wide", "רחב", "E1:n"], ["women", "נשים", "M"]],
 "widow":[["window", "חלון", "E2:n"]],
 "width":[["with", "עם", "E1:d"], ["worth", "שווה", "M"]],
 "willing":[["winning", "מנצח", "M"]],
 "winter":[["wetter", "רטוב יותר", "M"]],
 "wire":[["were", "היו", "V:i:e"], ["wore", "לבש", "V:i:o"], ["hire", "לשכור, להעסיק", "L:w:h"]],
 "wisdom":[["widow", "אלמנה", "D"], ["window", "חלון", "M"]],
 "worthy":[["forth", "קדימה", "D"], ["north", "צפון", "D"]],
 "wound":[["found", "מצא", "L:w:f"], ["round", "עגול", "L:w:r"], ["sound", "צליל. גם: נשמע, בריא", "L:w:s"]],
 "yearn":[["learn", "ללמוד", "L:y:l"], ["earn", "להרוויח (כסף)", "E1:y"]],
 "yield":[["held", "החזיק", "D"], ["lied", "שיקר", "D"]],
 "yours":[["tour", "סיור", "D"], ["youth", "נוער, נעורים", "M"]],
 "youth":[["mouth", "פה", "L:y:m"], ["south", "דרום", "L:y:s"]],
 "zealous":[["jealous", "קנאי", "L:z:j"]],
 "zenith":[["tenth", "עשירי", "D"]]
});
;
/* ---- js/data/rules-short.js ---- */
/* rules-short.js: כל חוק בשורה אחת, לתלמידה. ההסבר המלא נשאר, ונפתח בכפתור "עוד הסבר" (js/18j-explain-more.js).
   מבנה: RULE_SHORT[מזהה שלב] ו-GRAMMAR_SHORT[מזהה נושא]. כוכביות מסמנות אנגלית: *cat* הופך ל-<bdi class="en">cat</bdi>.
   כלל כתיבה: משפט אחד, עד כ-15 מילים, בלי מונחים, בלי איום. */
window.RULE_SHORT = Object.assign(window.RULE_SHORT || {}, {
 a:"אות *a* אחת באמצע מילה קצרה נשמעת כמו *a* ב-*app*. הפה נפתח רחב.",
 e:"אות *e* אחת באמצע נשמעת כמו *e* ב-*Netflix*.",
 i:"אות *i* אחת באמצע נשמעת קצרה, כמו *i* ב-*TikTok*.",
 o:"אות *o* אחת באמצע נשמעת עמוקה, כמו ב-*hot dog*.",
 u:"אות *u* אחת באמצע נשמעת קצרה, כמו *u* ב-*fun*.",
 r1:"חזרה: קודם מסתכלים על התנועה שבאמצע, ואז קוראים את כל המילה.",
 pv0:"כששתי תנועות הולכות יחד, הראשונה אומרת את השם שלה והשנייה שותקת.",
 pai:"*ai* נשמעת אֵיי, כמו ב-*rain*. האות *i* שותקת.",
 pay:"*ay* נשמעת אֵיי, כמו ב-*day*. היא בדרך כלל בסוף מילה.",
 pee:"*ee* נשמעת אִיי ארוכה, כמו ב-*see*.",
 pea:"*ea* נשמעת בדרך כלל אִיי ארוכה, כמו ב-*eat*.",
 poa:"*oa* נשמעת אוֹוּ, כמו ב-*boat*.",
 pigh:"*igh* נשמעת אַיי, כמו ב-*night*. האותיות *gh* שותקות.",
 poom:"*oo* נשמעת בדרך כלל אוּ ארוכה, כמו ב-*moon*.",
 poob:"לפעמים *oo* נשמעת אֻ קצרה, כמו ב-*book*.",
 pr:"חזרה: קודם מחפשים את הזוג, ואז קוראים את כל המילה.",
 ff:"מילה קצרה שנגמרת ב-*ll*, *ss*, *ff* או *zz* נשמעת כאילו יש רק אות אחת.",
 ck:"*ck* נשמעת ק אחת, בסוף מילה קצרה: *duck*.",
 sh:"*sh* היא שתי אותיות וצליל אחד: ש, כמו ב-*ship*.",
 ch:"*ch* נשמעת צ׳, כמו ב-*chip*. גם *tch* נשמעת צ׳.",
 th:"*th* נשמעת כשקצה הלשון בין השיניים: *this*, *thin*.",
 ng:"*ng* היא נ מאחורי האף, כמו ב-*sing*. *nk* היא נ ואז ק.",
 r2:"חזרה: שתי אותיות שנשמעות כצליל אחד.",
 bl1:"שני עיצורים בתחילת מילה: שומעים את שניהם, כמו ב-*stop*.",
 bl2:"שני עיצורים בסוף מילה: אומרים את שניהם, כמו ב-*hand*.",
 bl3:"שלושה עיצורים בהתחלה: קוראים ברצף מהיר, כמו ב-*street*.",
 s:"יותר מאחד? מוסיפים *s*: *cats*. אחרי *s*, *x*, *sh*, *ch* מוסיפים *es*.",
 heart1:"יש מילים שלא קוראים לפי החוקים. לומדים בעל פה רק את החלק המוזר.",
 r2b:"חזרה: כל עיצור בצירוף נשמע, ואין תנועה ביניהם.",
 ae:"*e* בסוף מילה שותקת, והתנועה שלפניה אומרת את השם שלה: *cap* ← *cape*.",
 ie:"*e* בסוף שותקת, והתנועה שלפניה אומרת את שמה: *pin* ← *pine*.",
 oe:"*e* בסוף שותקת, והתנועה שלפניה אומרת את שמה: *hop* ← *hope*.",
 ue:"*e* בסוף שותקת, והתנועה שלפניה אומרת את שמה: *cub* ← *cube*.",
 cg:"*c* ו-*g* לפני *e*, *i*, *y* נשמעות רך: *city*, *gem*.",
 y1:"*y* בסוף מילה קצרה נשמעת אַיי: *my*, *fly*.",
 y2:"*y* בסוף מילה ארוכה נשמעת אִי: *happy*.",
 open:"הברה שנגמרת בתנועה: התנועה ארוכה, כמו ב-*go*.",
 r3:"חזרה: כך תנועה נעשית ארוכה: *e* קסומה, הברה פתוחה, *y* בסוף.",
 ee:"*ee* ו-*ea* נשמעות אִיי ארוכה: *see*, *eat*.",
 ai:"*ai* ו-*ay* נשמעות אֵיי: *rain* באמצע, *day* בסוף.",
 oa:"*oa*, *ow* ו-*oe* נשמעות אוֹוּ: *boat*, *snow*.",
 igh:"*igh* נשמעת אַיי: *night*. גם *ie* בסוף מילה קצרה: *pie*.",
 oo:"*oo* נשמעת אוּ ארוכה (*moon*) או אֻ קצרה (*book*). מנסים את שתיהן.",
 ew:"*ew* ו-*ue* נשמעות אוּ: *new*, *blue*.",
 heart2:"עוד מילים שלומדים בעל פה. הרבה נגמרות ב-*e* שלא עושה קסם.",
 r4:"חזרה: כששתי תנועות הולכות יחד, הראשונה אומרת את השם שלה.",
 ar:"*ar* נשמעת אָר, כמו ב-*car*.",
 or:"*or* נשמעת אוֹר, כמו ב-*fork*.",
 er:"*er*, *ir* ו-*ur* נשמעות אותו דבר, אֶר עמומה: *her*, *bird*.",
 oi:"*oi* ו-*oy* נשמעות אוֹי: *coin*, *boy*.",
 ou:"*ou* ו-*ow* נשמעות אָאוּ: *house*, *cow*.",
 aw:"*aw*, *au* ו-*all* נשמעות אוֹ: *saw*, *ball*.",
 air:"*air*, *are* ו-*ear* נשמעות אֵר: *hair*, *care*, *bear*.",
 r5:"חזרה: אחרי תנועה בא *r*? זה צליל חדש, לא קצר ולא ארוך.",
 ed:"*ed* בסוף פועל אומרת שזה כבר קרה. היא נשמעת ט, ד או אִד.",
 ing:"*ing* בסוף פועל אומרת שזה קורה עכשיו: *jumping*.",
 dbl:"מוסיפים *ing* לפועל קצר? מכפילים את העיצור: *sit* ← *sitting*.",
 erest:"*er* = יותר, *est* = הכי: *fast*, *faster*, *fastest*.",
 le:"*le* בסוף נשמעת אֶל עמומה: *apple*.",
 pre:"*un* = לא, *re* = שוב: *unhappy*, *replay*.",
 ful:"*ful* = מלא ב-, *less* = בלי, *ly* = באופן: *helpful*, *slowly*.",
 r6:"חזרה: מכסים את הסיומת, קוראים את המילה, ומחברים.",
 syl1:"שני עיצורים באמצע? מחלקים ביניהם: *rab-bit*.",
 syl2:"עיצור אחד באמצע? מחלקים לפניו: *ro-bot*.",
 schwa:"בהברה חלשה התנועה נבלעת ונשמעת אֶ קצרצרה: *banana*.",
 stress:"בכל מילה ארוכה יש הברה אחת חזקה. אומרים אותה חזק יותר.",
 long:"מילה ארוכה? מחלקים להברות, קוראים כל הברה ומחברים.",
 r7:"חזרה: מחלקים להברות, קוראים כל הברה ומחברים.",
 kn:"יש אותיות שכתובות ולא נשמעות: *knee*, *write*, *lamb*.",
 gh:"גם *gh*, *h* ו-*l* שותקות בכמה מילים: *eight*, *hour*, *half*.",
 ph:"*ph* נשמעת פ רפה (f): *phone*.",
 ea2:"בכמה מילים *ea* נשמעת אֶ קצרה: *bread*, *head*.",
 wa:"*w* משנה את התנועה: *wa* נשמעת ווֹ (*water*), *wor* נשמעת ווֶר (*word*).",
 ture:"*ture* נשמעת צ׳ֶר: *picture*. *age* נשמעת אִג׳: *village*.",
 tion:"*tion* נשמעת שֶן: *action*.",
 heart3:"מילים נפוצות עם חלק אחד מוזר. לומדים את החלק המוזר בעל פה.",
 r8:"חזרה גדולה: משתמשים בכל הכלים, ובפסקה קוראים משפט אחד בכל פעם."
});
window.GRAMMAR_SHORT = Object.assign(window.GRAMMAR_SHORT || {}, {
 art:"*a* ו-*an* = אחד. *the* = ה. הולכים לפי הצליל, לא לפי האות.",
 be:"באנגלית חייבים 'להיות' במשפט: *I am*, *he is*, *we are*.",
 have:"*I have*. עם *he*, *she*, *it* אומרים *has*.",
 plural:"יותר מאחד? מוסיפים *s*: *cats*. אחרי *s*, *x*, *sh*, *ch* מוסיפים *es*.",
 pres:"בהווה, עם *he*, *she*, *it* מוסיפים *s* לפועל: *she sings*.",
 neg:"שלילה: *am/is/are* + *not*, או *don't/doesn't* + פועל.",
 ques:"שאלה: מחליפים מקום (*Is she happy?*), או מתחילים ב-*Do/Does*.",
 past:"עבר: מוסיפים *ed* (*walked*). יש פעלים שמשתנים: *go* ← *went*.",
 ing:"קורה עכשיו: *am/is/are* + פועל עם *ing*.",
 pron:"*I*, *you*, *he*, *she*, *it*, *we*, *they*. אחרי פועל: *me*, *him*, *her*, *us*, *them*.",
 poss:"של מי? *my*, *your*, *his*, *her*, *our*, *their*. באות לפני הדבר: *my cat*.",
 prep:"איפה? *in*, *on*, *under*, *next to*. מתי? *at*, *on*, *in*.",
 this:"*this* = זה, *that* = ההוא. ברבים: *these*, *those*.",
 comp:"יותר: *bigger than*. הכי: *the biggest*. מילה ארוכה: *more beautiful*.",
 there:"יש = *there is* (אחד) או *there are* (הרבה).",
 can:"אחרי *can*, *must*, *will* בא פועל רגיל, בלי *to* ובלי *s*.",
 future:"עתיד: *will* + פועל, או *going to* + פועל לתוכנית.",
 perfect:"*have/has* + צורה שלישית: משהו שקרה וחשוב עכשיו.",
 passive:"סביל: *is/was* + צורה שלישית. מה שקרה חשוב יותר ממי שעשה.",
 cond:"תנאי: *If* + הווה, *will*. דמיוני: *If* + עבר, *would*.",
 rel:"*who* לאנשים, *which* לדברים, *where* למקום.",
 reported:"כשמספרים מה מישהו אמר, הזמן זז אחורה: *am* ← *was*.",
 modal:"*must* = חייב, *should* = כדאי, *might* = אולי. אחריהם פועל בסיסי.",
 gerund:"אחרי כמה פעלים בא *to*, ואחרי אחרים *ing*. אחרי מילת יחס תמיד *ing*."
});
