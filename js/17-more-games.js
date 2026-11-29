/* 17-more-games.js: משחקים נוספים והסבר לפני כל משחק.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ==================================================================
   🏝️ מפת האוצר, עמוד לכל תחנה, והסבר לפני כל משחק
   ================================================================== */
let BACK="goMap()";
const SHORT={letters:"האותיות",c1:"תנועות קצרות",c1b:"זוגות תנועות",c2:"צמדים",c3:"צירופים",c4:"e קסומה",c5:"שתי תנועות",c6:"r ומיוחדים",c7:"סיומות",c8:"מילים ארוכות",c9:"אותיות שקטות",f1:"יום-יום",f2:"טקסט מסביר",f3:"בגרות",f4:"אקדמית",f5:"פסיכומטרי"};
const MAP_PTS=[[880,165],[700,220],[520,165],[340,225],[150,175],[300,530],[560,500],[830,580],[770,770],[500,740],[340,790],[220,1060],[470,1110],[740,1060],[840,1240],[520,1300]];
/** הופך רשימת נקודות לנתיב SVG חלק, לציור הדרך במפת האוצר. */
function smoothPath(p){ let d=`M${p[0][0]} ${p[0][1]}`;
  for(let i=0;i<p.length-1;i++){ const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6], c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];
    d+=` C${c1.map(Math.round)} ${c2.map(Math.round)} ${p2}`; }
  return d; }
/** מצייר את מפת האוצר: דרך עם תחנות לפי הפרקים, וסימון הפרק הנוכחי. */
function treasureMap(){
  const st=CHAPTERS.filter(c=>c.id), cur=curChapter();
  const deco=(e,x,y,s)=>`<text x="${x}" y="${y}" font-size="${s||52}" text-anchor="middle">${e}</text>`;
  const plank=(x,y1,y2)=>{ let s=`<rect x="${x-34}" y="${y1}" width="68" height="${y2-y1}" fill="#a87443" rx="6"/>`; for(let y=y1+6;y<y2;y+=16) s+=`<rect x="${x-38}" y="${y}" width="76" height="9" rx="3" fill="#d9a066" stroke="#8a5a2b"/>`; return s+`<line x1="${x-38}" y1="${y1}" x2="${x-38}" y2="${y2}" stroke="#6e4a2c" stroke-width="4"/><line x1="${x+38}" y1="${y1}" x2="${x+38}" y2="${y2}" stroke="#6e4a2c" stroke-width="4"/>`; };
  const sign=(x,y,w,txt)=>`<g><rect x="${x-w/2}" y="${y-30}" width="${w}" height="52" rx="14" fill="#fffaf0" stroke="#c9a66b" stroke-width="4"/><text x="${x}" y="${y+5}" font-size="27" font-weight="bold" text-anchor="middle" fill="#5a3a1a">${txt}</text></g>`;
  let s=`<svg class="tmap" viewBox="0 0 1000 1400" role="img" aria-label="מפת האוצר">
   <defs><pattern id="waves" width="80" height="40" patternUnits="userSpaceOnUse"><path d="M0 20 q20 -12 40 0 t40 0" fill="none" stroke="#86c4dc" stroke-width="3"/></pattern></defs>
   <rect x="0" y="0" width="1000" height="1400" rx="40" fill="#a9d8ea"/><rect x="0" y="0" width="1000" height="1400" rx="40" fill="url(#waves)"/>
   <path d="M50 100 Q60 35 200 45 L800 35 Q960 35 955 170 Q962 305 820 312 L430 305 Q300 330 220 318 Q60 330 50 220 Z" fill="#f3dfae" stroke="#c9a66b" stroke-width="6"/>
   <path d="M55 480 Q55 425 185 432 L825 440 Q965 448 955 600 L962 800 Q955 878 820 872 L190 872 Q50 875 55 760 Z" fill="#e6efc1" stroke="#a8b97a" stroke-width="6"/>
   <path d="M65 1030 Q75 975 225 985 L805 992 Q965 1000 952 1160 L945 1320 Q925 1392 780 1385 L200 1388 Q65 1385 65 1265 Z" fill="#f6e2c8" stroke="#c9a07a" stroke-width="6"/>
   ${plank(225,295,470)}${plank(272,888,1012)}
   ${sign(590,385,520,"🎉 מכאן כבר קוראים טקסטים!")}${sign(590,940,520,"🎓 מכאן: קריאה מתקדמת")}
   ${deco("🐳",900,395,56)}${deco("⛵",95,410,50)}${deco("🐙",900,955,50)}${deco("🐠",110,960,40)}
   ${deco("🌴",640,95,46)}${deco("🌴",950,275,40)}${deco("⛰️",390,650,60)}${deco("🌲",120,640,48)}${deco("🏰",650,700,52)}${deco("🌻",940,840,40)}
   ${deco("🌵",340,1240,48)}${deco("🧭",140,1340,56)}${deco("🗝️",660,1200,42)}
   <text x="500" y="90" font-size="30" font-weight="bold" text-anchor="middle" fill="#7a5320">אִי הצלילים</text>
   <text x="800" y="478" font-size="30" font-weight="bold" text-anchor="middle" fill="#56662e">יבשת המילים</text>
   <text x="380" y="1020" font-size="30" font-weight="bold" text-anchor="middle" fill="#7a4a20">חוף הקוראים</text>
   <path d="${smoothPath(MAP_PTS)}" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-dasharray="4 20" stroke-linecap="round"/>`;
  st.forEach((c,i)=>{ const [x,y]=MAP_PTS[i]||[500,700], state=chState(c), isCur=c.id===cur.id, last=i===st.length-1;
    const fill=state==="done"?"#ffe9a8":isCur?"#fff":"#fffaf0", stroke=state==="done"?"#d4a72c":isCur?"#e08a2e":"#8a5a2b";
    s+=`<g class="mstn" data-act="showStation('${c.id}')" tabindex="0" role="button" aria-label="תחנה ${i}: ${c.t}">
      ${isCur?`<circle cx="${x}" cy="${y}" r="62" fill="none" stroke="#e08a2e" stroke-width="6" class="pulse"/>`:""}
      <circle cx="${x}" cy="${y}" r="48" fill="${fill}" stroke="${stroke}" stroke-width="${isCur?8:5}"/>
      <text x="${x}" y="${y+17}" font-size="${last?54:46}" text-anchor="middle">${last?"💰":c.e}</text>
      <circle cx="${x+38}" cy="${y-36}" r="19" fill="${state==="done"?"#2e8b57":"#5a3a1a"}"/>
      <text x="${x+38}" y="${y-28}" font-size="${state==="done"?24:22}" font-weight="bold" text-anchor="middle" fill="#fff">${state==="done"?"✓":i}</text>
      <text x="${x}" y="${y+84}" font-size="27" font-weight="bold" text-anchor="middle" fill="#2b1d12" stroke="#fffaf0" stroke-width="7" paint-order="stroke">${SHORT[c.id]||c.t}</text>
      ${isCur?`<text x="${x}" y="${y-62}" font-size="40" text-anchor="middle">📍</text>`:""}
    </g>`; });
  s+=`<text x="520" y="1388" font-size="0">.</text></svg>`;
  // בטלפון המפה המצוירת קטנה מדי (השמות נהיים בגודל של 9 פיקסלים), ולכן שם מוצגת רשימת תחנות גדולה במקומה
  const list=st.map((c,i)=>{ const state=chState(c), isCur=c.id===cur.id;
    return `<button class="stbtn${state==="done"?" done":""}${isCur?" cur":""}" data-act="showStation('${c.id}')"><span class="e">${i===st.length-1?"💰":c.e}</span><span class="t"><b>תחנה ${i}: ${SHORT[c.id]||c.t}</b><small>${c.sub||""}</small></span><span class="mk">${state==="done"?"✓":isCur?"📍":""}</span></button>`; }).join("");
  return `<div class="mapwrap">${s}<p class="hint" style="margin:6px 0 0">לחיצה על תחנה פותחת אותה · ✓ = תחנה שהושלמה · 📍 = התחנה הבאה שלך</p></div><div class="stlist">${list}</div>`;
}
// דף הסבר לפני שנכנסים לתחנה מהמפה: איך עובדים בתחנה, ואיך מקבלים עזרה
function stationIntro(id){
  const all=CHAPTERS.filter(c=>c.id), i=all.findIndex(c=>c.id===id), c=all[i];
  const what = c.kind==="letters"
    ? "1. לוחצים על אות, ושומעים את השם שלה ואת הצליל שלה.<br>2. עוברים אות אחרי אות, מ-A ועד Z.<br>3. בסוף יש משחקי אותיות קצרים."
    : c.adv
    ? "1. <b>טקסטים:</b> קוראים את הטקסט כולו, ועונים על שאלות.<br>2. <b>מילים:</b> כרטיסיות ומשחקים עם 50 המילים של התחנה.<br>3. <b>דקדוק:</b> כרטיס חוק, ואחריו תרגול."
    : "1. <b>שלבים:</b> בכל שלב יש חוק קריאה אחד. קוראים את החוק, ואז מילים ומשפטים בקול.<br>2. לוחצים 🎤 וקוראים, וינשופי מקשיב. אפשר גם לשמוע 🔊 ולהקליט את עצמך.<br>3. <b>טקסטים ומשחקים:</b> אחרי השלבים, קוראים טקסטים ומשחקים עם המילים של התחנה.";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">תחנה ${i}</span><span></span></div>
    <div class="card intro">
      <div style="text-align:center"><div class="bigdot" style="margin:0 auto">${c.e}</div><h2 style="margin:10px 0 4px">תחנה ${i}: ${c.t}</h2><p style="font-size:1.1em;margin:0">${c.sub}</p></div>
      <div class="howbox"><h3>🧭 מה עושים בתחנה?</h3><div style="font-size:1.12em;line-height:1.9">${what}</div></div>
      <div class="howbox tulibox"><span style="font-size:2.2em">🐛</span><div><b>נתקעת?</b> למטה בצד יש כפתור ירוק עגול: זו טולי התולעת. לוחצים עליה, והיא מסבירה בדיוק את מה שמולך. ואם טועים פעמיים, היא מציעה עזרה בעצמה.</div></div>
      <p style="text-align:center">⭐ על כל תשובה נכונה: כוכב ובלוט לינשופי. אין שעון ואין לחץ.</p>
      <div class="row"><button class="btn big" data-act="showStation('${id}',true)">יאללה, נכנסים לתחנה ←</button></div>
      <p style="text-align:center;margin-top:14px"><label style="cursor:pointer"><input type="checkbox" style="width:22px;height:22px;vertical-align:middle" data-change="setSkipStIntro(this.checked)"> בפעם הבאה לדלג על ההסבר הזה</label></p>
    </div>`;
  window.scrollTo(0,0);
}
/** פותח את מסך התחנה id (אפשר לדלג על ההסבר). */
function showStation(id, skip){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  if(!skip && !save.skipStIntro){ stationIntro(id); return; }
  const all=CHAPTERS.filter(c=>c.id), i=all.findIndex(c=>c.id===id), c=all[i]; BACK=`showStation('${id}',true)`;
  let prog="";
  if(c.kind==="letters") prog=`${(save.letters||[]).length} מתוך 26 אותיות`;
  else if(c.adv){ const tx=(window.TEXTS||[]).filter(t=>t.w===c.w); prog=`${tx.filter(t=>txDone(t.id)).length} מתוך ${tx.length} טקסטים · ${vocabKnown(c.id)} מתוך ${((window.VOCAB||{})[c.id]||[]).length} מילים`; }
  else { const ls=chLevels(c); prog=`${ls.filter(([L])=>(save.stars[L.id]||0)>0).length} מתוך ${ls.length} שלבים`; }
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">תחנה ${i} מתוך ${all.length-1}</span><span></span></div>
    <div class="card sthead"><div class="bigdot">${chState(c)==="done"?"✓":c.e}</div>
      <div><h2 style="margin:0">תחנה ${i}: ${c.t}</h2><p style="margin:6px 0">${c.sub}</p><p class="hint" style="text-align:right;margin:0">${prog}</p></div></div>
    <div class="card">${chapterBody(c)}</div>
    <div class="row">${i>0?`<button class="btn ghost" data-act="showStation('${all[i-1].id}',true)">→ התחנה הקודמת</button>`:""}<button class="btn alt" data-act="goMap()">🗺️ למפה</button>${i<all.length-1?`<button class="btn ghost" data-act="showStation('${all[i+1].id}',true)">התחנה הבאה ←</button>`:""}</div>`;
  window.scrollTo(0,0);
}
/** מציג את מדריך "איך זה עובד". */
function showGuide(){
  BACK="showGuide()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">איך זה עובד?</span><span></span></div>${guideCard().replace("<details","<details open")}`;
  window.scrollTo(0,0);
}
/** מסך "המילים שלי": בנק המילים, אימון מילים דומות והזוגות האישיים. */
function showTools(){
  BACK="showTools()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">🧰 המילים שלי</span><span></span></div>`
    + bankCard()
    + `<div class="card" style="text-align:center">${owlSay("<b>מילים דומות אבל שונות</b> 👀 כמו <span class='en'>hat</span> ו-<span class='en'>hot</span>. אימון קצר של העין והאוזן, לאות האמצעית.")}
      <div class="row"><button class="btn alt" data-act="${introOn("pairs","startPairs()")}">👂👀 לאימון מילים דומות</button></div></div>`
    + `<div class="card" style="text-align:center">${owlSay("<b>מילים דומות מהקובץ שלך</b> 📄 מעלים את הקובץ <b>מילים דומות אך שונות</b>, בוחרים צ'אנקים, ומתרגלים את ההבדלים בהרבה דרכים.")}
      <div class="row"><button class="btn alt" data-act="${introOn("simfile","showSimFile()")}">📄 למבחן מהקובץ</button></div></div>`
    + myPairsCard()
    + `<p class="legend">🎤 המיקרופון עובד ב-Edge או ב-Chrome כשיש אינטרנט. בפעם הראשונה הדפדפן ישאל אם מותר להשתמש בו, ולוחצים "אפשר".<br>מילה עם קו מנוקד ירוק היא <b>מילה שזוכרים בעל פה</b>, כמו the ו-is, כי היא לא לפי החוק.</p>`;
  window.scrollTo(0,0);
}
/* ---- הסבר לפני כל משחק ---- */
const RUNS=[];
/** רושם את הפעולה run להפעלה אחרי מסך ההסבר של משחק id, ומחזיר אותה לכפתור. */
function introOn(id, run){ RUNS.push(run); const n=RUNS.length-1; return act(()=>showIntroG(id,n)); }
/* מריץ מחרוזת הפעלה של משחק, למשל "SCOPE_W=3;startMemory()", בלי eval (ה-CSP אוסרת Function ו-eval).
   מותרים רק: השמה ל-SCOPE_W (מספר או null), וקריאה לפונקציה גלובלית עם ארגומנטים של מחרוזת, מספר, true, false או null */
function runCode(code){
  const ARG=/\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|(-?\d+(?:\.\d+)?)|(true|false|null|undefined))\s*(,|$)/y;
  String(code).split(";").map(s=>s.trim()).filter(Boolean).forEach(st=>{
    let m=st.match(/^SCOPE_W\s*=\s*(null|undefined|-?\d+)$/);
    if(m){ SCOPE_W = (m[1]==="null"||m[1]==="undefined") ? null : +m[1]; return; }
    m=st.match(/^([A-Za-z_$][\w$]*)\((.*)\)$/);
    if(!m || typeof window[m[1]]!=="function") return;
    const args=[]; ARG.lastIndex=0; let a;
    while(ARG.lastIndex<m[2].length && (a=ARG.exec(m[2]))){
      args.push(a[1]!==undefined?a[1]:a[2]!==undefined?a[2]:a[3]!==undefined?+a[3]:a[4]==="true"?true:a[4]==="false"?false:null);
      if(a[5]!==",") break;
    }
    window[m[1]].apply(window,args);
  });
}
/** מריץ את הפעולה הרשומה אחרי מסך ההסבר (במפרש הבטוח, בלי eval). */
function runIntro(idx){ runCode(RUNS[idx]); }
/* "בפעם הבאה לדלג על ההסבר": שמירת הבחירה (למשחק מסוים ולתחנה) */
function setSkipIntro(id, on){ save.skipIntro=save.skipIntro||{}; save.skipIntro[id]=on; persist(); }
/** שומר אם לדלג על ההסבר בכניסה לתחנה. */
function setSkipStIntro(on){ save.skipStIntro=on; persist(); }
const HOW={
 snakes:"1. לוחצים 🎤 וקוראים בקול את המילה שמופיעה.<br>2. אם קראת נכון, זורקים קובייה ומתקדמים.<br>3. סולם מעלה למעלה, נחש מוריד למטה.<br>4. ינשופי משחק נגדך. מי שמגיעה ראשונה לסוף, מנצחת.",
 balloons:"1. שומעים מילה 🔊.<br>2. בלונים עם מילים עולים למעלה.<br>3. מפוצצים את הבלון עם המילה ששמעת.",
 missing:"1. רואים מילה עם אות חסרה, כמו <bdi class='en'>c_t</bdi>.<br>2. שומעים את המילה 🔊.<br>3. בוחרים איזו תנועה חסרה.",
 baskets:"1. שומעים מילה 🔊.<br>2. מחליטים איזו תנועה יש בה.<br>3. מכניסים אותה לסלסלה של הצליל הנכון.",
 build:"1. רואים תמונה ושומעים את המילה.<br>2. לוחצים על האותיות לפי הסדר ובונים את המילה.<br>3. טעית? לוחצים על אות בשורה כדי להחזיר אותה.",
 memory:"1. הופכים שני קלפים.<br>2. מחפשים מילה ואת התמונה שלה.<br>3. זוג נכון נשאר פתוח. ממשיכים עד שהכול פתוח.",
 pyramid:"1. המשפט מתחיל במילה אחת, ובכל שורה נוספת עוד מילה.<br>2. קוראים כל שורה בקול מההתחלה.<br>3. בסוף קוראים את כל המשפט כמה פעמים, ורואים איך זה נעשה זורם.",
 grammar:"1. בוחרים נושא, למשל <bdi class='en'>is / are</bdi>.<br>2. קוראים את כרטיס החוק.<br>3. בכל משפט בוחרים את המילה שמשלימה אותו, ושומעים את המשפט המלא.",
 tuli:"1. טולי שואלת שאלה על חוקי הקריאה.<br>2. יש שאלות של נכון או לא נכון, ושאלות עם ארבע תשובות.<br>3. אחרי כל תשובה טולי מסבירה למה. כל ארבע תשובות נכונות ברצף, בונוס.",
 nonsense:"1. בוחרים רמה.<br>2. מופיעה מילה שלא קיימת, כמו <bdi class='en'>zop</bdi>. קוראים אותה בקול, צליל אחרי צליל.<br>3. אפשר להקליט את עצמך ולהשוות להגייה הנכונה.<br>4. מסמנים בעצמך: קראתי נכון, או היה לי קשה.",
 sbox:"1. שומעים מילה 🔊.<br>2. אומרים אותה לאט, וסופרים כמה צלילים יש בה. צלילים, לא אותיות!<br>3. בוחרים את המספר, ורואים את המילה מתחלקת לקופסאות.",
 chain:"1. רואים מילה, למשל <bdi class='en'>hop</bdi>.<br>2. שומעים מילה אחרת, ששונה ממנה רק באות אחת.<br>3. קוראים את ארבע האפשרויות ובוחרים את המילה ששמעת.",
 sort:"1. יש שתי קבוצות של צלילים, למשל a קצרה ו-a ארוכה.<br>2. קוראים כל מילה בקול.<br>3. מחליטים לאיזו קבוצה היא שייכת.",
 chants:"1. בוחרים שיר.<br>2. <b>הד:</b> לוחצים 🔊, שומעים שורה, וחוזרים עליה באותו קצב.<br>3. <b>יחד:</b> בסוף קוראים את כל השיר יחד עם ההקראה, והמילה שנשמעת מודגשת.",
 cards:"1. רואים מילה ומשפט שבו היא מופיעה.<br>2. מנסים להיזכר מה היא אומרת.<br>3. הופכים את הכרטיס ובודקים.<br>4. <b>ידעתי:</b> המילה תחזור בעוד כמה ימים. <b>עוד לא:</b> היא תחזור מחר.",
 meaning:"1. קוראים מילה ומשפט.<br>2. בוחרים את הפירוש הנכון מתוך ארבעה.<br>3. המשפט עוזר לנחש לפי ההקשר.",
 complete:"1. קוראים משפט שחסרה בו מילה.<br>2. מנסים להבין מה ההקשר צריך, עוד לפני שמסתכלים על התשובות.<br>3. בוחרים מתוך ארבע מילים. כמו בפסיכומטרי.",
 connect:"1. קוראים משפט עם מקום ריק באמצע.<br>2. שואלים: האם בא כאן ניגוד, סיבה, תוצאה או דוגמה?<br>3. בוחרים את מילת הקישור שמתאימה.",
 restate:"1. קוראים משפט אחד.<br>2. קוראים ארבעה ניסוחים.<br>3. בוחרים את הניסוח שאומר בדיוק את אותו הדבר. שימי לב למילים קטנות כמו <bdi class='en'>not, only, few</bdi>.",
 pairs:"1. רואים או שומעים מילה.<br>2. בוחרים בינה לבין מילה דומה מאוד, כמו <bdi class='en'>hat</bdi> ו-<bdi class='en'>hot</bdi>.<br>3. שמים לב לאות האמצעית.",
 lg0:"1. שומעים את השם של אות 🔊.<br>2. בוחרים אותה מתוך ארבע.",
 lg1:"1. רואים אות גדולה.<br>2. בוחרים את האות הקטנה שלה.",
 lg2:"1. שומעים מילה 🔊.<br>2. חסרה בה אות שמתבלבלת, כמו b או d.<br>3. בוחרים את האות הנכונה.",
 lg3:"1. רואים תמונה ושומעים מילה.<br>2. בוחרים באיזו אות היא מתחילה."
};
/** ההגדרה של משחק id (שם, סמל והסבר). */
function gameSpec(id){
  const g=GAMES.find(x=>x.id===id)||XGAMES.find(x=>x.id===id);
  if(g) return {e:g.e,name:g.name,sis:g.sis||{cards:"zichrona",meaning:"zichrona",complete:"dikduka",connect:"dikduka",restate:"zichrona",chants:"zrima",tuli:"tuli"}[id]||"yanshufi",d:g.d};
  if(/^lg\d/.test(id)){ const x=LGAMES[+id.slice(2)]; return {e:x.e,name:x.name,sis:"otiya",d:x.d}; }
  if(id==="pairs") return {e:"👂👀",name:"מילים דומות",sis:"otiya",d:""};
  return {e:"🎮",name:"משחק",sis:"yanshufi",d:""};
}
/** מציג מסך "מה עושים כאן" לפני משחק, עם כפתור התחלה. */
function showIntroG(id, idx){
  const run=RUNS[idx];
  if((save.skipIntro||{})[id]){ runCode(run); return; }
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE=null; document.body.classList.remove("hasTuli");
  const g=gameSpec(id), s=SISTERS[g.sis]||SISTERS.yanshufi;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${actFrom(BACK)}">→ חזרה</button><span class="hint">${g.e} ${g.name}</span><span></span></div>
    <div class="card intro" style="background:${s.bg}">
      <div style="text-align:center">${sis(g.sis,2.2)}<h2 style="margin:8px 0">${g.e} ${g.name}</h2>${g.d?`<p style="font-size:1.1em">${g.d}</p>`:""}</div>
      <div class="howbox"><h3>🧭 מה עושים כאן?</h3><div style="font-size:1.12em;line-height:1.9">${HOW[id]||g.d}</div></div>
      <div class="howbox tulibox"><span style="font-size:2.2em">🐛</span><div><b>נתקעת?</b> למטה בצד יש כפתור ירוק עגול: זו טולי התולעת. לוחצים עליה, והיא מסבירה בדיוק את מה שמולך. ואם טועים פעמיים, היא מציעה עזרה בעצמה.</div></div>
      <p style="text-align:center">⭐ על כל תשובה נכונה: כוכב ובלוט לינשופי. בסוף המשחק: מדבקה לאלבום. אין שעון ואין לחץ.</p>
      <div class="row"><button class="btn big" data-act="runIntro(${idx})">יאללה, מתחילים ←</button></div>
      <p style="text-align:center;margin-top:14px"><label style="cursor:pointer"><input type="checkbox" style="width:22px;height:22px;vertical-align:middle" data-change="setSkipIntro('${id}',this.checked)"> בפעם הבאה לדלג על ההסבר של המשחק הזה</label></p>
    </div>`;
  window.scrollTo(0,0);
}
