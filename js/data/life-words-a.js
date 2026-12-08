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
