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

their=שלהם; there=שם; they're=הם הם (they are)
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
