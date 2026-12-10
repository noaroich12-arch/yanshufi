/* 19-boot.js: טעינת התוכן הנוסף, הפעלה, "יש עוד למטה" וניווט אחורה וקדימה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ טעינת התוכן מהקבצים הנוספים: כל השלבים פתוחים ============ */
(function mergeMore(){
  const ML=window.MORE_LEVELS||{};
  // שלבים חדשים שנכנסים באמצע (שדה after = אחרי איזה שלב), בלי לשנות את הקיימים
  (window.NEW_LEVELS||[]).forEach(n=>{ if(LEVELS.some(L=>L.id===n.id)) return;
    const {after,...nl}=n, at=LEVELS.findIndex(x=>x.id===after); LEVELS.splice(at<0?LEVELS.length:at+1,0,nl); });
  (window.MORE_EXTRA_PAIRS||[]).forEach(p=>{ if(!EXTRA_PAIRS.some(x=>x.a===p.a&&x.b===p.b)) EXTRA_PAIRS.push(p); });
  LEVELS.forEach(L=>{ const m=ML[L.id]; if(m){ Object.assign(L,m); L.ready=true; if(m.irreg) Object.assign(IRREG,m.irreg); } });
  // אוצר מילים מורחב: מילים בודדות אחרות מהמילים שבמשפטים
  const RW=window.LEVEL_REWRITE||{}; LEVELS.forEach(L=>{ const r=RW[L.id]; if(r){ const {irreg,...rest}=r; Object.assign(L,rest); if(irreg){ L.irreg=Object.assign({},L.irreg||{},irreg); Object.assign(IRREG,irreg); } } });
  // החלפת מילים בודדות בשלבים (station-word-patches.js): מילים שחזרו בין תחנות מוחלפות במילים חדשות
  Object.entries(window.WORD_PATCH||{}).forEach(([id,map])=>{ const L=LEVELS.find(x=>x.id===id); if(!L||!L.words) return; L.words=L.words.map(w=>map[w[0]]||w); });
  Object.entries(window.WSND_PATCH||{}).forEach(([id,m])=>{ const L=LEVELS.find(x=>x.id===id); if(L) L.wsnd=Object.assign({},L.wsnd||{},m); });
  // מילים שנוספו לשלבים (station-words-added.js), רק אם עוד לא היו בשלב
  Object.entries(window.WORD_ADD||{}).forEach(([id,add])=>{ const L=LEVELS.find(x=>x.id===id); if(!L||!L.words) return; add.forEach(w=>{ if(!L.words.some(x=>x[0]===w[0])) L.words.push(w); }); });
  // משפטים ופסקאות שנבנו מחדש לתחנות התנועות (station-word-patches.js)
  Object.entries(window.SENT_REWRITE||{}).forEach(([id,o])=>{ const L=LEVELS.find(x=>x.id===id); if(L) Object.assign(L,o); });
  // משפט בודד ביחידה (games-level-fit.js): R<מספר> = משפט קצר, P<מספר> = משפט בפסקה
  Object.entries(window.SENT_PATCH||{}).forEach(([id,m])=>{ const L=LEVELS.find(x=>x.id===id); if(!L) return;
    Object.entries(m).forEach(([k,v])=>{ const arr=k[0]==="R"?L.reads:L.para, i=+k.slice(1); if(arr&&arr[i]) arr[i]=[v[0],v[1]].concat(arr[i].slice(2)); }); });
  // משפט טבעי אחד בסוף תחנות מתקדמות (sentences-natural-advanced.js), רק אם עוד אין אותו
  Object.entries(window.SENT_EXTRA||{}).forEach(([id,list])=>{ const L=LEVELS.find(x=>x.id===id); if(!L||!L.reads) return; list.forEach(s=>{ if(!L.reads.some(r=>r[0]===s[0])) L.reads.push(s); }); });
  Object.entries(window.MORE_SENT_HE||{}).forEach(([k,v])=>{ if(!SENT_HE[k]) SENT_HE[k]=v; });
  // מילים עם כמה משמעויות (gloss-multi-meaning.js): הפירוש החדש מחליף את הישן ביחידות ובתחנות המתקדמות
  const GP=window.GLOSS_PATCH||{};
  LEVELS.forEach(L=>(L.words||[]).forEach(w=>{ if(GP[w[0]]) w[1]=GP[w[0]]; }));
  Object.values(window.VOCAB||{}).forEach(L=>L.forEach(w=>{ if(GP[w[0]]) w[1]=GP[w[0]]; }));
  (window.MORE_PAIRS||[]).forEach(g=>{ if(!PAIRS.some(p=>p.join()===g.join())) PAIRS.push(g); });
  Object.entries(window.MORE_TWIN||{}).forEach(([k,v])=>{ if(!TWIN_HE[k]) TWIN_HE[k]=v; });
  const used=new Set(Object.values(PIC).map(v=>v[0]));
  Object.entries(window.MORE_PIC||{}).forEach(([k,v])=>{ if(!PIC[k] && !used.has(v[0])){ PIC[k]=v; used.add(v[0]); } });
  MAGIC_WORDS=null;
  // דקדוק מתקדם מצטרף לנושאים של דקדוקה
  (window.ADV_GRAMMAR||[]).forEach(t=>{ window.GRAMMAR_TOPICS=window.GRAMMAR_TOPICS||[]; if(!window.GRAMMAR_TOPICS.some(x=>x.id===t.id)) window.GRAMMAR_TOPICS.push(t); });
  if(window.applyGrammarMore) window.applyGrammarMore(GNAME);   // הרחבות הדקדוק (data/grammar-more-*.js)
  Object.assign(GNAME,{future:["עתיד","will · going to","🔮"],perfect:["הווה מושלם","have done · since · for","🕰️"],passive:["סביל","is made · was built","🏭"],
    cond:["משפטי תנאי","if ... will · if ... would","🔀"],rel:["משפט זיקה","who · which · that · where","🔗"],reported:["דיבור עקיף","he said that...","💬"],
    modal:["חייב, כדאי, אולי","must · should · might","🚦"],gerund:["to או ing","want to · enjoy -ing","🎯"]});
})();
applyPresets();
if(save.wallet===undefined) save.wallet=save.total||0; // כוכבים שנאספו עד היום הופכים גם לאוכל
{ const b=document.getElementById("muteb"); if(b) b.textContent=save.mute?"🔕":"🔔"; }
// איפה אנחנו עכשיו: כדי שכפתור טולי יופיע רק בתרגילים, ושטולי תדע במה לעזור
{ const set=(name,val)=>{ const f=window[name]; if(typeof f!=="function") return;
    window[name]=function(...a){ ACTIVE=val; tuliMiss=0; closePeek(); document.body.classList.toggle("hasTuli",!!val); return f.apply(this,a); }; };
  set("startLevel","level"); set("startGrammar",null); set("startGrTopic","grammar"); set("startTuliQuiz","tuli");
  ["startMemory","startMissing","startBaskets","startBalloons","startBuild","startPyramid","startSL","startPairs","startQuiz"].forEach(n=>set(n,n));
  ["goMap","showGames","showNest","showWardrobe","showAlbum","showBank","showWheel","showBridge","showRS","showStation","showGuide","showTools","showSimFile"].forEach(n=>set(n,null));
  // יוצאים מהתחנה (למפה, לתחנה אחרת או לגן המשחקים): המשחקים חוזרים לקחת מילים מכל מה שנלמד
  ["goMap","showGames","showStation","stationIntro","showTexts","showBank","showTools"].forEach(n=>{ const f=window[n]; if(typeof f!=="function") return;
    window[n]=function(...a){ SCOPE_W=null; SCOPE_SET=null; return f.apply(this,a); }; });
}
if(location.hostname==="localhost" && location.hash==="#export"){ history.replaceState(null,"",location.pathname); setTimeout(sendToWeb,800); }
/* ============ "יש עוד למטה": פתק קופץ כשמשהו חשוב מתחבא מתחת לקצה המסך ============ */
let moreT=null;
/** מציג כפתור "יש עוד למטה" כשתוכן חשוב מוסתר מתחת לקצה המסך. */
function checkMore(){
  let p=document.getElementById("morepill");
  const tw=document.querySelector("#app .twin"), below=el=>el.getBoundingClientRect().top > innerHeight-60;
  let target=null, label="";
  if(!document.querySelector(".pop")){
    if(tw && below(tw)){ target=tw; label="👇 יש עוד למטה"; }
    else if(ACTIVE && document.documentElement.scrollHeight-(scrollY+innerHeight) > 160){ target="end"; label="👇 יש עוד למטה"; }
  }
  if(!target){ if(p) p.remove(); return; }
  if(!p){ p=document.createElement("button"); p.id="morepill"; p.className="morepill"; document.body.appendChild(p); }
  if(p.textContent!==label) p.textContent=label;
  p.onclick=()=>{ if(target==="end") window.scrollTo({top:document.documentElement.scrollHeight,behavior:"smooth"});
    else target.scrollIntoView({behavior:"smooth",block:"center"}); };
}
/** קורא ל-checkMore אחרי הפסקה קצרה, כדי לא להריץ אותו בכל גלילה. */
function checkMoreSoon(){ clearTimeout(moreT); moreT=setTimeout(checkMore,250); }
window.addEventListener("scroll",checkMoreSoon,{passive:true}); window.addEventListener("resize",checkMoreSoon);
new MutationObserver(checkMoreSoon).observe(document.getElementById("app"),{childList:true,subtree:true});
document.addEventListener("click",checkMoreSoon);
/* ============ אחורה, קדימה ורענון: כל מסך מקבל כתובת משלו ============ */
let NAV_DEPTH=0, NAV_RESTORING=false;
const NAV_FNS=["goMap","startLevel","startPairs","showNest","showBank","startQuiz","showGames","startMemory","startMissing","startBaskets",
  "startBalloons","startBuild","startPyramid","startGrammar","startGrTopic","startSL","showAlbum","showShop","showWardrobe","showWheel",
  "startTuliQuiz","showBridge","showRS","startText","showLetters","startLGame","startNonsense","startSoundBox","startChain","startSort",
  "showChants","startChant","startCards","startPhraseCards","startPhraseMatch","startMeaning","startComplete","startConnect","startRestate","stationIntro","showStation",
  "showGuide","showTools","showIntroG","showTexts","showSimFile","startStationTest","startPlacement","startTodayReview","startConfusionPractice","showWhereAmI","showDaily","showProgressFile","startTypeGrammar","showListening","startListen","showTeacherGuide","showReport","showLifeWords","lifeTopic","showHomo","homoList","showIntonation","intonLesson","showMini","miniTopic","showWriteSpeak","startTyped","showWriting","writeTask","showSpeaking","speakTask","showPrintList","showTeacherWords","teacherQuiz","showTeacherText","showMemory","showMnemonics","showWordGarden","showMistakes","showExplainOwl","showSupported","showLevels","showLevel","showOpposites","oppList","oppQuiz","showIrregular","irrQuiz","startVocabTest","showPrintBand","showTeacherEdits","showFun","showTwisters","startRiddles","showJokes","startDetective","showMadlib","madlibBuild","startMarket","showComic","comicQuiz","startEscape","startHangman","hmPick","startWordSearch","wsTap","wsCheck","wsClear","startBingo","bingoNext","bingoTap","showReal","showSituation","situationQuiz","startSpoken","startRealRead","showIdioms","idiomQuiz","showRoots","rootQuiz","showStory","storyQ","showPoem","showComfort","calmSet","rs2Set","showSessionStart","sessionGo","showSessionEnd","sessionSave","showGoal","showCertificate","showAchievement","achDownload","showReminder","reminderDownload","showTransfer","showOffline","offlineGet","showClass","showExitTicket","showToolPick","showPrintBingo","showPrintFlash","showScoreboard","showParentSheet","showTaskBuilder","taskCopy","showFluency","fluAdd","showUnitNotes","showPortfolio","recToggle","showWelcome","showAbout","showWhatsNew","showTracks","showOnePager","showShareCard","shareDownload","showPilotKit","showFeedback","feedbackCopy","feedbackMail","showMyNumbers"];
/** כתובת של מסלול: המפה בלי תוספת, אחרת #s= עם המסלול. */
function navURL(route){ return route[0]==="goMap" ? location.pathname+location.search : "#s="+encodeURIComponent(JSON.stringify(route)); }
NAV_FNS.forEach(n=>{ const f=window[n]; if(typeof f!=="function") return;
  window[n]=function(...a){
    if(NAV_DEPTH>0) return f.apply(this,a); // מסך שנפתח מתוך מסך אחר נחשב לאותו צעד
    let route=[n,...a.map(x=>(x===null||typeof x==="object"||typeof x==="function")?null:x)];
    if(n==="startLevel") route=[n,a[0]];               // ברענון לא מתחילים מחדש: חוזרים לאותה מילה
    if(n==="showIntroG") route=["intro",a[0],RUNS[a[1]]];
    NAV_DEPTH++; let r;
    try{ r=f.apply(this,a); } finally{ NAV_DEPTH--; }
    if(!NAV_RESTORING){ const u=navURL(route), now=location.pathname+location.search+location.hash;
      if(u!==now && !(route[0]==="goMap" && !location.hash)) history.pushState({route},"",u); }
    return r;
  };
});
/** משחזר מסך לפי מסלול (למשל אחרי חזרה בדפדפן או רענון). מסלול לא מוכר מחזיר למפה. */
function navRestore(route){
  NAV_RESTORING=true;
  try{
    if(route[0]==="intro"){ RUNS.push(route[2]); window.showIntroG(route[1],RUNS.length-1); }
    else if(NAV_FNS.includes(route[0]) && typeof window[route[0]]==="function") window[route[0]](...route.slice(1));
    else window.goMap();
  }catch(e){ try{ window.goMap(); }catch(_){} }
  finally{ NAV_RESTORING=false; }
  window.scrollTo(0,0);
}
/** בודק שמסלול מהכתובת (#s=) בנוי משם מסך מותר ומארגומנטים פשוטים בלבד (טקסט קצר, מספר או null). */
function validRoute(r){
  if(!Array.isArray(r) || r.length<1 || r.length>6 || typeof r[0]!=="string") return false;
  if(r[0]!=="intro" && !NAV_FNS.includes(r[0])) return false;
  return r.slice(1).every(x=>x===null || typeof x==="number" || (typeof x==="string" && x.length<=300));
}
/** קורא את המסלול מהכתובת. מסלול לא תקין או חסר מחזיר את המפה. */
function navFromHash(){
  if(location.hash.startsWith("#s=")){ try{ const r=JSON.parse(decodeURIComponent(location.hash.slice(3))); if(validRoute(r)) return r; }catch(e){} }
  return ["goMap"];
}
window.addEventListener("popstate", e=>{
  document.querySelectorAll(".pop").forEach(p=>p.remove());
  if(window.speechSynthesis) speechSynthesis.cancel();
  navRestore((e.state&&e.state.route)||navFromHash());
});
{ const r=navFromHash(); history.replaceState({route:r},"",navURL(r)); navRestore(r); }
