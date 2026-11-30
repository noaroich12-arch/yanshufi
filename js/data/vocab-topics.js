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
