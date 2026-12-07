/* 05-helpers-map.js: עזרים והמפה.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ עזרים ============ */
const $app = document.getElementById("app");
const shuffle = a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/** בועת דיבור של ינשופי עם הטקסט html. */
function owlSay(html){ return `<div class="say"><div class="owl">🦉</div><div class="bubble">${html}</div></div>`; }
// מילים יוצאות דופן: לא מפרקים לצלילים (זה היה מטעה), אלא מסבירים איך הן נשמעות
const IRREG = {
  read:"מילה עם שתי הגיות! בהווה (לקרוא): <b>\"רִייד\"</b>, ea = i ארוכה. בעבר (קראתי): <b>\"רֶד\"</b>, בדיוק כמו red. מבינים מההקשר.",
  said:"מילה יוצאת דופן: נשמעת <b>\"סֶד\"</b>, עם e כמו ב-elephant, למרות שכתוב ai.",
  gym:"מילה יוצאת דופן: נשמעת <b>\"ג׳ים\"</b>. ה-g נשמעת כמו ג׳, וה-y כמו ה-i ב-Instagram."
};
let MAGIC_WORDS=null;
function magicWords(){
  // e קסומה: כל מילה בתבנית הזאת, מעולם ה-e הקסומה והלאה, חוץ ממילות לב (come, have...)
  if(!MAGIC_WORDS){ MAGIC_WORDS=new Set(); const add=w=>{ if(!IRREG[w] && magicIdx(chunk(w)).length) MAGIC_WORDS.add(w); };
    LEVELS.forEach(L=>{ if(L.ready && (L.focus==="@magic"||L.world>=3)){ (L.words||[]).forEach(w=>add(w[0])); (L.ladder||[]).forEach(add); (L.listen||[]).forEach(q=>q[1].forEach(add)); } }); }
  return MAGIC_WORDS;
}
/** מחזיר את מקומות הצלילים ברשימה cs (צלילי המילה) שמתאימים לצליל המודגש focus. */
function focusIdx(cs, focus){
  if(Array.isArray(focus)) return cs.map((c,i)=>focus.includes(c)?i:-1).filter(i=>i>=0);
  const F=FOCUS[focus];
  if(F&&F.idx) return F.idx(cs);
  if(F&&F.set) return cs.map((c,i)=>F.set(c)?i:-1).filter(i=>i>=0);
  return cs.map((c,i)=>c===focus?i:-1).filter(i=>i>=0);
}
/** מצייר מילה כרצף צלילים בתיבות, עם הדגשת הצליל של השלב. מילה יוצאת דופן מוצגת בשלמותה עם הסבר. */
function chunksHTML(word, focus, showSounds){
  // מילה ארוכה במסך צר מצטמצמת כדי שלא תיחתך (120/אורך המילה באחוזי רוחב המסך); במסך רחב הגודל הרגיל
  if(showSounds && IRREG[word]) return `<div class="chunks"><div class="ch"><span class="l" style="font-size:min(3.4em,${(120/Math.max(word.length,5)).toFixed(1)}vw)">${word}</span></div></div><div class="hint">⚠️ ${IRREG[word]}</div>`;
  const cs=chunk(word), fi=new Set(focusIdx(cs,focus)), mg=magicIdx(cs);
  const isMagic = mg.length && (focus==="@magic" || magicWords().has(word));
  if(isMagic) mg.forEach(i=>fi.add(i));
  const n=cs.length, ed = (focus==="@ed"||focus==="@sfx") && FOCUS["@ed"].idx(cs).length ? edKind(word) : null;
  const longBtn = c=>`<button class="anc" data-act="speak('${LONG[c]}',0.7)">ארוכה, כמו ב-<span class="en">${LONG[c]}</span> 🔊</button>`;
  return `<div class="chunks">${cs.map((c,i)=>{
    let hs="", silent=false;
    if(showSounds){
      const a = ANCHOR[c];
      const ov = CUR_L && ((CUR_L.wsnd && CUR_L.wsnd[word] && CUR_L.wsnd[word][c]) || (CUR_L.snd && CUR_L.snd[c]));
      if(isMagic && i===mg[0]) hs=longBtn(c);
      else if(isMagic && i===mg[1]){ hs="שקטה 🤫"; silent=true; }
      else if(ed && i===n-2){ if(ed==="id") hs="אִ"; else { hs="שקטה"; silent=true; } }
      else if(ed && i===n-1) hs = ed==="t" ? "ט" : "ד";
      else if(ov) hs=ov;
      else if(focus==="@s" && fi.has(i)) hs = c==="s" ? "ס / ז" : "אִ";
      else if(fi.has(i) && (focus==="@le"||focus==="@sfx") && c==="l" && i===n-2 && cs[n-1]==="e") hs="אֶל";
      else if(fi.has(i) && (focus==="@er"||focus==="@sfx") && c==="e" && cs[n-1]==="t") hs="אִ";
      else if(c==="c" && /^[eiy]/.test(cs[i+1]||"")) hs="ס";
      else if(c==="g" && focus==="@cg" && /^[eiy]/.test(cs[i+1]||"")) hs="ג׳";
      else if(isMagic && c==="s" && i===mg[0]+1) hs="ז";
      else if(c==="y" && i===n-1 && i>0) hs = cs.slice(0,i).some(x=>/[aeiou]/.test(x)) ? "אִי" : "אַיי";
      else if(c==="e" && i===n-1 && n>=3 && !/[aeiouy]/.test(cs[i-1])){ hs="שקטה"; silent=true; }
      else if(/^[aeiou]$/.test(c) && i===n-1 && n<=3) hs=longBtn(c);
      else if(VT[c]) hs=VT[c];
      else if(a) hs=`<button class="anc" data-act="speak('${a[0]}',0.7)">כמו ב-<span class="en">${anchorWord(a[0],c)}</span> 🔊</button>`;
      else hs = SOUND[c]||"";
    }
    return `<div class="ch${fi.has(i)?' f':''}${silent?' silent':''}"><span class="l">${c}</span><span class="hs">${hs}</span></div>`;
  }).join("")}</div>`;
}
// מילה ארוכה מחולקת להברות. ˈ = ההברה החזקה (אדומה), ° = הברה בלועה (אפורה). לחיצה על הברה משמיעה אותה
function sylHTML(s){
  const parts=s.split("·");
  return `<div class="syls">${parts.map(p=>{
    const st=p.startsWith("ˈ"), sc=p.startsWith("°"), t=p.replace(/[ˈ°]/g,"");
    const say = sc && t.length<=2 ? "uh" : t;
    return `<button class="syl ${st?"st":""} ${sc?"sc":""}" data-act="speak('${say}',0.6)">${t}<small>${st?"💪 חזקה":sc?"ə בלועה":"&nbsp;"}</small></button>`;
  }).join(`<span class="syldot">·</span>`)}</div><div class="hint">לחיצה על הברה משמיעה אותה. קוראים כל הברה, ואז מחברים.</div>`;
}
function wordHTML(L, w){ // הברות למילה ארוכה, אחרת פירוק לצלילים
  const e=(L.words||[]).find(x=>x[0]===w);
  if(e && e[2]) return sylHTML(e[2]) + (IRREG[w]?`<div class="hint">⚠️ ${IRREG[w]}</div>`:"");
  const sx=(window.SYL_EXTRA||{})[w];
  if(sx && (L.words||[]).some(x=>x[2])) return sylHTML(sx);
  return chunksHTML(w, L.focus, true);
}
/** מדגיש בתוך מילה את הצליל של השלב. */
function hlWord(w, focus){ try{ return w.replace(new RegExp(hlRe(focus),"gi"), m=>`<span class="focus">${m}</span>`); }catch(e){ return w; } }
/** הופך משפט למילים לחיצות (תג לכל מילה), כשהצליל של השלב מודגש ומילים שזוכרים בעל פה מסומנות. */
function wordsSpans(text, focus){
  return text.split(" ").map((w,i)=>{
    const clean = w.toLowerCase().replace(/[^a-z']/g,"");
    const sight = SIGHT.includes(clean);
    return `<span class="w${sight?' sight':''}" data-w="${clean}" data-act="wordTip('${clean}')">${sight?w:hlWord(w,focus)}</span>`;
  }).join(" ");
}
/** מציג הודעה באזור ההודעות של המסך. cls: good או soft, לפי הצבע. */
function setMsg(t,cls){ if(/^לא שמעתי/.test(t)) t=micFailMsg(t); const m=document.getElementById("msg"); if(m){m.className="msg "+(cls||"");m.innerHTML=t;} }
/** כפתור מיקרופון שמפעיל את fn. אם הדפדפן לא יודע לזהות דיבור, מוצג במקומו כפתור "קראתי בקול". */
function micBtn(fn,label){ return SR ? `<button class="btn mic" id="micb" data-act="${actFrom(fn)}">🎤 ${label||"אני קוראת"}</button>` : `<button class="btn mic" data-act="selfOk()">✔ קראתי בקול</button>`; }

/* ============ מפה ============ */
// כותרת שמערבבת עברית ואנגלית: כל קטע אנגלי מבודד, כדי שהסדר לא יתהפך
function bidiT(s){ if(!/[֐-׿]/.test(s)) return `<bdi dir="ltr">${s}</bdi>`; return s.replace(/[A-Za-z_][A-Za-z_ ,'\-]*[A-Za-z_]|[A-Za-z_]/g, m=>`<bdi>${m}</bdi>`); }
/** חוזר למסך המפה: עוצר הקראה ומנקה את השלב הנוכחי. */
function goMap(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null;
  BACK="goMap()";
  const c=curChapter();
  let h = hud()
    + `<div class="welcome">${owlSay("שלום! 🦉 זו מפת האוצר. כל תחנה היא חוק קריאה חדש. <b>לוחצים על תחנה</b>, או ממשיכים מאיפה שעצרנו.")}
       <div class="row"><button class="btn big" data-act="continueHere()">📍 להמשיך: ${c.e} ${c.t}</button>${typeof dailyBtn==="function"?dailyBtn():""}</div></div>`
    + treasureMap()
    + `<div class="hometiles">
        <button class="htile" data-act="showTexts()"><span>📖</span><b>טקסטים</b></button>
        <button class="htile" data-act="showGames()"><span>🎪</span><b>גן המשחקים</b></button>
        <button class="htile" data-act="${introOn("tuli","startTuliQuiz()")}"><span>🐛</span><b>הפינה של טולי</b></button>
        <button class="htile" data-act="showNest()"><span>🦉</span><b>הקן והארון</b></button>
        <button class="htile" data-act="showTools()"><span>🧰</span><b>המילים שלי</b></button>
        <button class="htile" data-act="showWheel()"><span>🎡</span><b>גלגל המזל</b></button>
        <button class="htile" style="grid-column:1/-1;background:#e1efff" data-act="${introOn("simfile","showSimFile()")}"><span>📄</span><b>מילים דומות אך שונות</b></button>
        ${typeof ptTile==="function"?ptTile():""}
      </div>`;
  if(location.hostname==="localhost") h += `<div class="row"><button class="btn ghost" data-act="sendToWeb()">📤 להעביר את ההתקדמות לגרסה באינטרנט</button></div>`;
  $app.innerHTML = h; window.scrollTo(0,0);
}
