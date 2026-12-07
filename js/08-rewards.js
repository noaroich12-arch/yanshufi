/* 08-rewards.js: פרסים, ינשופי גדל, האכלה, חברים ובנק המילים.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ פרסים: כוכבים, ינשופי גדל, מתנות, ימים ברצף ============ */
const STAGES = [ // ינשופי גדל לפי כמות הכוכבים שנאספו
  {at:0,   e:"🥚", name:"ביצה",          size:1},
  {at:30,  e:"🐣", name:"אפרוח שבקע",    size:1.1},
  {at:80,  e:"🐥", name:"אפרוח סקרן",    size:1.2},
  {at:150, e:"🦉", name:"ינשוף צעיר",    size:1.3},
  {at:260, e:"🦉", name:"ינשוף חכם",     size:1.5},
  {at:400, e:"🦉", name:"ינשוף הספרייה", size:1.7}
];
const GIFTS = [
  {at:10,  e:"🍪", name:"עוגייה ראשונה", say:"ממממ! תודה! זו העוגייה הראשונה שלי."},
  {at:20,  e:"🐛", name:"ארוחת תולעים", say:"יאמי! אני גדל מכל מילה שאת קוראת."},
  {at:30,  e:"🐣", name:"בקעתי!",        say:"בקעתי מהביצה! תודה שחיממת אותי במילים."},
  {at:45,  e:"🎈", name:"בלון",          say:"בלון צהוב! אני מעופף מאושר."},
  {at:60,  e:"🎨", name:"ציור",          say:"ציירתי לך ציור: עץ, ירח וכוכב. כמו בלילות שאנחנו קוראות.", art:"🌳🌙⭐<br>🦉📚"},
  {at:80,  e:"🎂", name:"יום הולדת",     say:"יש לי יום הולדת! תודה שאת כאן איתי.", song:"Happy birthday to you, happy birthday to you, happy birthday dear owl, happy birthday to you!"},
  {at:100, e:"🎵", name:"שיר",           say:"למדתי לשיר! הקשיבי:", song:"Twinkle, twinkle, little star, how I wonder what you are."},
  {at:130, e:"🧣", name:"צעיף חם",       say:"צעיף לחורף. עכשיו אפשר לקרוא גם בלילות קרים."},
  {at:160, e:"📚", name:"מדף ספרים",      say:"החזרנו מדף שלם לספרייה!"},
  {at:200, e:"🎓", name:"כובע חכמים",     say:"כובע חכמים, בגלל כל חוקי הקריאה שלמדנו."},
  {at:260, e:"🌟", name:"כוכב זהב",       say:"כוכב זהב. את קוראת יותר ויותר בביטחון."},
  {at:330, e:"🏰", name:"בית עץ",         say:"בנינו לי בית עץ!"},
  {at:400, e:"👑", name:"כתר",            say:"כתר! מלכת הקריאה וינשוף הספרייה."}
];
/** שלב הגדילה של ינשופי לפי מספר הכוכבים n שצברה. */
function stageOf(n){ return STAGES.filter(s=>n>=s.at).pop(); }
/** המתנה הבאה: הראשונה שדורשת יותר מ-n כוכבים. */
function nextGift(n){ return GIFTS.find(g=>g.at>n); }
const todayStr = ()=> new Date().toISOString().slice(0,10);
function touchStreak(){ // מחזיר true אם זו הפעם הראשונה היום
  const t=todayStr(); save.days=save.days||[];
  if(!save.days.includes(t)){ save.days.push(t); persist(); return true; }
  return false;
}
/* --- צלילים קטנים --- */
let actx=null;
/** מנגן רצף צלילים קצר (תדר, התחלה, משך), אלא אם הצלילים מושתקים. */
function tone(seq){
  if(save.mute) return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    seq.forEach(([f,t,d])=>{
      const o=actx.createOscillator(), g=actx.createGain(), now=actx.currentTime;
      o.type="sine"; o.frequency.value=f;
      g.gain.setValueAtTime(.0001,now+t); g.gain.exponentialRampToValueAtTime(.18,now+t+.02); g.gain.exponentialRampToValueAtTime(.0001,now+t+d);
      o.connect(g); g.connect(actx.destination); o.start(now+t); o.stop(now+t+d+.05);
    });
  }catch(e){}
}
const SFX={ok:[[660,0,.14],[880,.11,.2]], no:[[330,0,.18],[262,.14,.25]], gift:[[523,0,.14],[659,.12,.14],[784,.24,.14],[1046,.36,.35]], eat:[[440,0,.08],[520,.1,.08],[620,.2,.12]]};
/** מחליף בין צלילים להשתקה, שומר ומעדכן את סמל הכפתור. */
function toggleMute(){ save.mute=!save.mute; persist(); const b=document.getElementById("muteb"); if(b) b.textContent=save.mute?"🔕":"🔔"; }
let combo=0;
let badRun=0;
/** מטפל בתשובה שגויה: מאפס רצף, משמיע צליל, ואחרי כמה טעויות ברצף מציע רגע נשימה. */
function bad(){
  combo=0; tone(SFX.no); badRun++;
  // אחרי כמה טעויות ברצף: הזמנה עדינה לנשום (לכל היותר פעם ב-10 דקות)
  if(badRun>=4 && Date.now()-(save.lastBreath||0) > 6e5){ badRun=0; save.lastBreath=Date.now(); persist(); setTimeout(showBreath,700); }
}
/** חלון "רגע של נשימה" עם עיגול שגדל ומתכווץ. */
function showBreath(){
  const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card"><h2>🌬️ רגע של נשימה</h2>
    <p>מילים דומות באמת מבלבלות, גם אנשים שדוברים אנגלית כל החיים.<br>כאן אין טעויות, יש <b>ניסיונות</b>. כל ניסיון מלמד את העין ואת הפה.</p>
    <div class="breath"></div><p class="hint">כשהעיגול גדל: שאיפה. כשהוא קטן: נשיפה. שלוש פעמים, בנחת.</p>
    <div class="row"><button class="btn alt" data-act="${act((el)=>{el.closest('.pop').remove()})}">ממשיכות בנחת 💚</button></div></div>`;
  document.body.appendChild(d);
}
const PRAISE=["נכון! 🌟","יש! 🎉","איזו עין חדה! 👀","מעולה! 💪","וואו! ✨","בדיוק! 🌟","כל הכבוד! 🦉","אלופה! 🏅","יפה מאוד! 🌈"];
const praise=()=>PRAISE[Math.floor(Math.random()*PRAISE.length)];
/** מציג הודעה קצרה וקופצת (למשל +1 ⭐) שנעלמת מעצמה. */
function toast(html){ const p=document.createElement("div"); p.className="plus"; p.style.top="110px"; p.innerHTML=html; document.body.appendChild(p); setTimeout(()=>p.remove(),1400); }
const STREAK_GIFTS={3:{e:"🌼",name:"פרח של 3 ימים",say:"3 ימים ברצף! הבאתי לך פרח."},7:{e:"🏅",name:"מדליית שבוע",say:"שבוע שלם ברצף! זו התמדה אמיתית."},14:{e:"🌈",name:"קשת של שבועיים",say:"שבועיים ברצף! הקריאה הופכת להרגל."},30:{e:"🏆",name:"גביע חודש",say:"חודש שלם! אני כל כך גאה בך."}};
/** צ'ופר יומי: 3 כוכבים והודעת חגיגה, עם מתנה מיוחדת ברצף ימים מסוים. */
function dailyTreat(){
  save.total=(save.total||0)+3; save.wallet=(save.wallet||0)+3; persist();
  const s=streak(), sg=STREAK_GIFTS[s];
  setTimeout(()=>celebrate(sg ? {...sg, extra:`🔥 ${s} ימים ברצף · +3 ⭐ צ'ופר יומי`}
    : {e:"🎁",name:"צ'ופר יומי",say:`טוב לראות אותך היום! +3 ⭐${s>1?` · 🔥 ${s} ימים ברצף`:""}`}),900);
}
/** כמה ימים ברצף נכנסה למשחק, עד היום. */
function streak(){
  const d=new Set(save.days||[]); let n=0; const x=new Date();
  while(d.has(x.toISOString().slice(0,10))){ n++; x.setDate(x.getDate()-1); }
  return n;
}
/** מוסיף n כוכבים (לסך הכול ולארנק), משמיע צליל, נותן בונוס על רצף תשובות, חוגג מתנה שהושגה ונותן צ'ופר יומי ביום חדש. quiet: בלי צליל ובלי +n. */
function earn(n, quiet){
  badRun=0;
  const before=save.total||0; save.total=before+n; save.wallet=(save.wallet||0)+n;
  const newDay=touchStreak(); persist();
  if(!quiet){
    tone(SFX.ok); combo++;
    const p=document.createElement("div"); p.className="plus"; p.textContent=`+${n} ⭐`; document.body.appendChild(p); setTimeout(()=>p.remove(),1000);
    if([3,5,10,15,20].includes(combo)){ save.total++; save.wallet++; persist(); setTimeout(()=>toast(`🔥 ${combo} ברצף! +1 ⭐`),500); }
  }
  const g=GIFTS.find(g=>before<g.at && save.total>=g.at);
  if(g) setTimeout(()=>celebrate(g),700);
  if(newDay) dailyTreat();
}
/** מפזר קונפטי על המסך לכמה שניות. */
function confetti(){ const em=["🎉","⭐","🎈","✨","🍪"]; for(let i=0;i<24;i++){ const c=document.createElement("div"); c.className="confetti"; c.textContent=em[i%em.length]; c.style.left=Math.random()*100+"vw"; c.style.animationDelay=(Math.random()*.8)+"s"; document.body.appendChild(c); setTimeout(()=>c.remove(),3600);} }
/** חלון חגיגה למתנה g עם קונפטי וצליל. */
function celebrate(g){
  confetti(); tone(SFX.gift);
  const st=stageOf(save.total);
  const d=document.createElement("div"); d.className="pop";
  d.innerHTML=`<div class="card"><div style="font-size:${3*st.size}em">${st.e}</div><div style="font-size:3em">${g.e}</div>
    <h2>${g.title||`ינשופי קיבל ${g.name}!`}</h2><p>${g.say}</p>${g.extra?`<p><b>${g.extra}</b></p>`:""}${g.art?`<div style="font-size:3em;line-height:1.3">${g.art}</div>`:""}
    <div class="row">${g.song?`<button class="btn alt" data-act="${act((p0)=>{speak(p0,0.8)}, g.song.replace(/'/g,""))}">🎵 לשמוע</button>`:""}<button class="btn" data-act="${act((el)=>{el.closest('.pop').remove()})}">יופי! ממשיכים</button></div></div>`;
  document.body.appendChild(d);
  if(g.song) setTimeout(()=>speak(g.song,0.8),600);
}
/** פס המצב שבראש המפה: שלב ינשופי, כוכבים, ההתקדמות למתנה הבאה ורצף ימים. */
function hud(){
  const n=save.total||0, st=stageOf(n), g=nextGift(n), prevAt=(GIFTS.filter(x=>x.at<=n).pop()||{at:0}).at;
  const pct=g?Math.round(100*(n-prevAt)/(g.at-prevAt)):100, s=streak();
  const m=mood();
  return `<div class="hud" data-act="showWhereAmI()" title="איפה אני">
    <span class="pet" style="font-size:${2.4*st.size}em">${petHTML(st.e)}</span>
    <div class="gp"><b>${st.name}</b> ${m.e} ${m.txt} · ⭐ ${n} · 🌰 ${save.wallet||0} בלוטים ${s?`· 🔥 ${s} ${s===1?"יום":"ימים"} ברצף`:""}
      ${g?`<div class="progress"><div style="width:${pct}%"></div></div><span class="hint">עוד ${g.at-n} ⭐ עד המתנה הבאה: ${g.e} · לחיצה כאן: איפה אני</span>`:"<div class='hint'>אספת את כל המתנות! 👑</div>"}</div></div>`;
}
/** מצייר את הקן של ינשופי: מצב רוח, ארנק, האכלה ולבוש. */
function showNest(said){
  if(window.speechSynthesis) speechSynthesis.cancel();
  const n=save.total||0, st=stageOf(n), m=mood(), w=save.wallet||0;
  $app.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:${4*st.size}em" class="${said?"bounce":""}">${petHTML(st.e)}</div>
    <h2>הקן של ינשופי · ${st.name}</h2>
    ${owlSay(said || `${m.e} אני ${m.txt}`)}
    <h3>🍽️ להאכיל את ינשופי · יש לך 🌰 ${w}</h3>
    <div class="gifts">${FOODS.map((f,i)=>`<button class="gift" style="cursor:pointer;${w<f.cost?"opacity:.45":""}" data-act="feed(${i})"><div class="e">${f.e}</div>${f.name}<br>🌰 ${f.cost}</button>`).join("")}</div>
    <p class="hint">🌰 בלוטים הם האוכל של ינשופי: על כל כוכב שמרוויחים מקבלים גם בלוט. ה-⭐ הכלליים לא יורדים, כך שהמתנות וההתקדמות לא נפגעות.<br>ארוחות עד היום: ${save.meals||0}</p>
    <p>⭐ ${n} כוכבים · 🔥 ${streak()} ימים ברצף · ${(save.days||[]).length} ימי קריאה בסך הכול</p>
    <p class="hint">כוכב על כל מילה או משפט שקראת נכון, על כל תשובה נכונה, ו-5 כוכבים על כל שלב שהשלמת. כל יום שקוראים בו מאריך את הרצף 🔥</p>
    <div class="gifts">${GIFTS.map(g=>`<div class="gift ${n>=g.at?"":"lock"}" ${n>=g.at?`data-act="${act(()=>celebrate(g))}" style="cursor:pointer"`:""}><div class="e">${n>=g.at?g.e:"🎁"}</div>${n>=g.at?g.name:`${g.at} ⭐`}</div>`).join("")}</div>
    <div class="row"><button class="btn alt" data-act="showWardrobe()">🚪 הארון של ינשופי</button><button class="btn alt" data-act="showAlbum()">📔 אלבום המדבקות</button><button class="btn" data-act="goMap()">🗺️ חזרה למפה</button></div></div>`;
  window.scrollTo(0,0);
}

/* ============ להאכיל את ינשופי ============ */
const FOODS=[
  {e:"🐛",name:"תולעת",cost:3,say:"יאמי, תולעת טרייה!"},
  {e:"🍪",name:"עוגייה",cost:5,say:"עוגייה! זה הדבר הכי טעים בעולם."},
  {e:"🍓",name:"תות",cost:8,say:"תות אדום ומתוק, תודה!"},
  {e:"🎂",name:"עוגה",cost:15,say:"עוגה שלמה?! מסיבה!", party:true}
];
/** כמה שעות עברו מההאכלה האחרונה של ינשופי. */
function hoursSinceFed(){ return save.fed ? (Date.now()-save.fed)/36e5 : 99; }
/** מצב הרוח של ינשופי לפי כמה זמן עבר מההאכלה (שבע, קצת רעב, רעב). */
function mood(){
  const h=hoursSinceFed();
  if(h<24) return {e:"😊",txt:"שבע ושמח"};
  if(h<48) return {e:"😐",txt:"קצת רעב"};
  return {e:"🥺",txt:"רעב. אולי תאכילי אותי?"};
}
/** מאכיל את ינשופי באוכל i, אם יש מספיק בלוטים בארנק. */
function feed(i){
  const f=FOODS[i]; save.wallet=save.wallet||0;
  if(save.wallet<f.cost){ tone(SFX.no); toast(`חסרים ${f.cost-save.wallet} ⭐`); return; }
  save.wallet-=f.cost; save.fed=Date.now(); save.meals=(save.meals||0)+1; persist();
  tone(SFX.eat); if(f.party) confetti();
  showNest(`${f.e} ${f.say}`);
}

/* ============ חברים באים לבקר: שאלות על חוקי הקריאה ============ */
// שאלות על חוקי קריאה: q=שאלה, o=תשובות, a=התשובה הנכונה, x=הסבר, say=מילה להשמעה
const RULE_QS=[
 {q:"במילה <bdi>gap</bdi>, איך נשמעת ה-g?",o:["ג","ג׳"],a:0,say:"gap",x:"בדרך כלל g נשמעת <b>ג</b>, כמו ב-gap, big ו-dog."},
 {q:"במילה <bdi>gym</bdi>, איך נשמעת ה-g?",o:["ג","ג׳"],a:1,say:"gym",x:"לפני e, i או y, ה-g נשמעת לפעמים <b>ג׳</b>: gym, giant, page. יש יוצאות דופן כמו get ו-give, שבהן היא נשארת ג."},
 {q:"האות <bdi>p</bdi> באנגלית נשמעת תמיד כמו...",o:["פּ עם דגש","פ רפה"],a:0,say:"pen",x:"p היא <b>תמיד פּ דגושה</b>, כמו ב-pen ו-pig. באנגלית אין לה צליל רפה."},
 {q:"איך כותבים באנגלית את הצליל <b>פ רפה</b>, כמו ב\"פיל\"?",o:["f (ולפעמים ph)","p"],a:0,say:"fan",x:"פ רפה נכתבת <b>f</b> (fan, fun), ולפעמים <b>ph</b> (phone)."},
 {q:"במילה <bdi>phone</bdi>, ה-ph נשמעת כמו...",o:["פ רפה","פּ דגושה","פ ואחריה ה"],a:0,say:"phone",x:"<b>ph</b> שתי אותיות שעובדות יחד ונשמעות כמו <b>f</b>: phone, photo, elephant."},
 {q:"במילה <bdi>cat</bdi>, איך נשמעת ה-c?",o:["ק","ס"],a:0,say:"cat",x:"לפני a, o או u, ה-c נשמעת <b>ק</b>: cat, cop, cup."},
 {q:"במילה <bdi>city</bdi>, איך נשמעת ה-c?",o:["ק","ס"],a:1,say:"city",x:"לפני e, i או y, ה-c נשמעת <b>ס</b>: city, nice, cent. זה החוק של c רכה."},
 {q:"מה קורה כשמוסיפים e בסוף: <bdi>cap → cape</bdi>?",o:["התנועה 'אומרת את השם שלה' (אֵיי)","כלום לא משתנה"],a:0,say:"cape",x:"זו <b>ה-e הקסומה</b>: היא עצמה שקטה, אבל הופכת את התנועה שלפניה לארוכה. cap ← cape, pin ← pine."},
 {q:"ה-e בסוף המילה <bdi>cape</bdi>...",o:["שקטה, לא שומעים אותה","נשמעת אֶ"],a:0,say:"cape",x:"ה-e הקסומה <b>שקטה</b>. רק עושה קסם לתנועה שלפניה."},
 {q:"במילה <bdi>egg</bdi>, כמה פעמים שומעים g?",o:["פעם אחת","פעמיים"],a:0,say:"egg",x:"אות כפולה (gg, ll, ss) נשמעת <b>פעם אחת</b>."},
 {q:"במילה <bdi>back</bdi>, ה-ck נשמעת כמו...",o:["ק אחת","ק ועוד ק"],a:0,say:"back",x:"<b>ck</b> היא ק אחת. היא באה בסוף מילה אחרי תנועה קצרה: back, duck, sock."},
 {q:"במילה <bdi>ship</bdi>, ה-sh נשמעת כמו...",o:["ש","ס ואחריה ה"],a:0,say:"ship",x:"<b>sh</b> = ש. שתי אותיות, צליל אחד."},
 {q:"במילה <bdi>chip</bdi>, ה-ch נשמעת כמו...",o:["צ׳","כ"],a:0,say:"chip",x:"<b>ch</b> = צ׳, כמו ב\"צ׳יפס\"."},
 {q:"במילה <bdi>thin</bdi>, ה-th נשמעת כמו...",o:["ת׳: הלשון בין השיניים","ט רגילה"],a:0,say:"thin",x:"<b>th</b> אין בעברית: שמים את קצה הלשון בין השיניים ונושפים. (בערבית זה כמו ث!)"},
 {q:"ה-y בסוף מילה קצרה כמו <bdi>my</bdi> נשמעת...",o:["אַיי","אִי"],a:0,say:"my",x:"במילה קצרה, y בסוף נשמעת <b>אַיי</b>: my, by, fly, cry."},
 {q:"ה-y בסוף מילה ארוכה כמו <bdi>happy</bdi> נשמעת...",o:["אַיי","אִי"],a:1,say:"happy",x:"במילה של שתי הברות ומעלה, y בסוף נשמעת <b>אִי</b>: happy, baby, funny."},
 {q:"במילה עם תנועה אחת באמצע, כמו <bdi>map</bdi>, התנועה בדרך כלל...",o:["קצרה","ארוכה"],a:0,say:"map",x:"זה החוק הראשון שלמדנו: תנועה אחת בין עיצורים היא <b>קצרה</b>."},
 {q:"במילה <bdi>know</bdi>, ה-k...",o:["שקטה","נשמעת ק"],a:0,say:"know",x:"בצירוף <b>kn</b> בתחילת מילה, ה-k <b>שקטה</b>: know, knee, knife."},
 {q:"במילה <bdi>six</bdi>, ה-x נשמעת כמו...",o:["קס","ז"],a:0,say:"six",x:"<b>x</b> בסוף מילה = קס: six, box, fox."},
 {q:"במילה <bdi>wet</bdi>, ה-w נשמעת כמו...",o:["וו: שפתיים עגולות","ו: שיניים על השפה"],a:0,say:"wet",x:"<b>w</b> עושים בשפתיים עגולות, כמו \"וואו\". ה-<b>v</b> (van) היא ו עם שיניים על השפה התחתונה."},
 {q:"<bdi>Yesterday I read a book.</bdi> איך נשמעת כאן <bdi>read</bdi>?",o:["רֶד, כמו red","רִייד"],a:0,say:"Yesterday I read a book.",x:"read בעבר (קראתי) נשמעת <b>רֶד</b>, כמו red. בהווה, \"I read every day\", היא <b>רִייד</b>. אותו כתיב, שתי הגיות. ההקשר מגלה."},
 {q:"מה ההבדל בין <bdi>rid</bdi> (להיפטר) לבין <bdi>read</bdi> (לקרוא)?",o:["ב-rid ה-i קצרה, ב-read ה-ea ארוכה","אין הבדל"],a:0,say:"rid, read",x:"rid = רִד, קצר (כמו כסרה). read = רִייד, ארוך (כמו ياء). זה ההבדל בין <b>קצר לארוך</b>, שבערבית יש ובעברית אין."},
 {q:"במילה <bdi>said</bdi>, ה-ai נשמעת...",o:["אֶ, כמו ב-elephant","אֵיי"],a:0,say:"said",x:"said היא <b>יוצאת דופן</b>: נשמעת \"סֶד\". את המילים האלה זוכרים בעל פה."}
];
// בסיום שלב: כל 3 שלבים מדליה
function levelCompleted(id){
  save.done=save.done||[];
  if(save.done.includes(id)) return;
  save.done.push(id); persist(); if(typeof dailyMark==="function") dailyMark("unit");
  const n=save.done.length;
  if(n%3===0) setTimeout(()=>celebrate({e:"🏅",name:"מדליה",title:`מדליה על ${n} שלבים!`,say:"ינשופי תולה אותה בגאווה בקן. ואם בא לך, טולי מחכה בפינה שלה עם שאלות על החוקים 🐛"}),1200);
}

/* ============ בנק המילים שלי ============ */
const SENT_HE = {jab:"דקירה, מכה קצרה",fat:"שמן",mat:"שטיחון",dad:"אבא",ran:"רץ",van:"טנדר",get:"להביא",gets:"מביא",pad:"פנקס",mad:"כועס",
 can:"יכול",fix:"לתקן",mud:"בוץ",digs:"חופר",sits:"יושב",has:"יש לו",and:"ו-",on:"על",in:"בתוך",the:"ה- (הידיעה)",to:"אל",
 is:"הוא / היא / זה",it:"זה",a:"אחד / איזשהו",not:"לא",kids:"ילדים",pens:"עטים",men:"גברים",cat:"חתול",
 pup:"גור",pun:"משחק מילים",buck:"צבי זכר",rack:"מדף",shot:"זריקה",pop:"פיצוץ קטן, פופ",flap:"לנפנף",flip:"להפוך",slip:"להחליק",slap:"סטירה",
 next:"הבא",sell:"למכור",sill:"אדן חלון",fizz:"תסיסה",fuzz:"פלומה",cane:"מקל הליכה",fine:"בסדר",fin:"סנפיר",fit:"להתאים",hits:"מכות",check:"לבדוק",
 cuts:"חותך",docks:"רציפים",hats:"כובעים",pill:"כדור, גלולה",spun:"הסתובב",cab:"מונית",lap:"ברכיים",mute:"מושתק",rule:"חוק",pond:"בריכה",
 camp:"מחנה",snacks:"חטיפים",pals:"חברים",tune:"מנגינה",late:"מאחר",smiles:"מחייך",rides:"רוכב",hugs:"מחבק",naps:"נמנם",runs:"רץ"};
// כל המילים מהשלבים שהיא כבר התחילה או סיימה (למשחקים: רק מה שכבר נלמד)
