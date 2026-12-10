/* 18n-where-am-i.js: מסך "איפה אני" (שלב 5.1). לחיצה על ינשופי והכוכבים בראש המסך הראשי פותחת אותו.
   מראה במקום אחד: איפה היא במסע, כמה מילים חזקות וכמה עוד מתרגלות, כוכבים, ימים ברצף, ותוצאות מבחנים.
   הנתונים מגיעים מ-save: leit (מילים), stTest (מבחני תחנה), placement (מבחן מיון), tx (טקסטים), days ו-total.
   משתמש ב-chState, curChapter (15), srsDue (18m), streak (08), heOf (09). סקריפט רגיל (לא מודול). */

/** נתוני המילים: כמה פגשה, כמה חזקות (קופסה 3 ומעלה), ורשימת המילים החלשות (קופסה 1 או פחות). */
function waWords(){
  const L=leit(), ws=Object.keys(L).filter(w=>!/:/.test(w));
  return {seen:ws.length, strong:ws.filter(w=>L[w].box>=3).length, weak:ws.filter(w=>L[w].box<=1).sort((a,b)=>(L[b].n||0)-(L[a].n||0))};
}
/** שורה אחת של תחנה: סימן מצב, שם, ותוצאת מבחן התחנה אם יש. */
function waStationRow(c){
  const s=chState(c), mark=s==="done"?"✓":s==="started"?"◐":"○", col=s==="done"?"#14532d":s==="started"?"#7a4a00":"#555";
  const r=(save.stTest||{})[c.id];
  return `<p style="margin:6px 0"><b style="color:${col};font-size:1.2em">${mark}</b> ${c.e} ${c.t}${r?` <span class="hint">· מבחן: ${r.best} מתוך ${r.n}</span>`:""}</p>`;
}
/** מסך "איפה אני". */
function showWhereAmI(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showWhereAmI()";
  const n=save.total||0, st=stageOf(n), cur=curChapter(), w=waWords(), due=srsDue().length, s=streak();
  const chs=CHAPTERS.filter(c=>c.id&&!c.future), done=chs.filter(c=>chState(c)==="done").length;
  const tx=(window.TEXTS||[]), txRead=tx.filter(t=>txDone(t.id)).length, p=save.placement;
  const weakList=w.weak.slice(0,8).map(x=>`<bdi class="en">${x}</bdi>${heOf(x)?` = ${heOf(x)}`:""}`).join("<br>");
  $app.innerHTML=`<div class="nav"><button class="small" data-act="goMap()">→ למפת האוצר</button><span class="hint">📍 איפה אני</span><span></span></div>
    <div class="card" style="text-align:center"><div style="font-size:${3*st.size}em">${petHTML(st.e)}</div>
      <h2 style="margin:6px 0">${st.name}</h2><p style="font-size:1.15em">⭐ ${n} כוכבים · 🔥 ${s} ${s===1?"יום":"ימים"} ברצף · ${(save.days||[]).length} ימי למידה בסך הכול</p></div>
    <div class="card"><h3>🗺️ במסע</h3><p>את עכשיו בתחנה <b>${cur.t}</b>. סיימת ${done} מתוך ${chs.length} תחנות.</p>${chs.map(waStationRow).join("")}
      ${p?`<p class="hint">מבחן המיון האחרון: ${p.score} מתוך ${p.n}</p>`:""}
      <div class="row"><button class="btn" data-act="continueHere()">📍 להמשיך מאיפה שעצרתי</button></div></div>
    <div class="card"><h3>📚 המילים שלי</h3>
      <p>פגשת <b>${w.seen}</b> מילים בתרגול. <b>${w.strong}</b> מהן כבר חזקות אצלך, ו-<b>${w.weak.length}</b> עוד מתרגלות.</p>
      ${weakList?`<div class="howbox"><b>מילים שכדאי לחזק:</b><p style="line-height:2">${weakList}</p></div>`:""}
      <p>${due?`מחכות היום ${due} מילים לחזרה.`:"אין היום מילים לחזרה."}</p>
      <div class="row">${due?`<button class="btn alt" data-act="${act(()=>startTodayReview())}">🔁 לחזרה של היום</button>`:""}<button class="btn ghost" data-act="showTools()">🧰 המילים שלי</button></div></div>
    ${typeof waLevelsCard==="function"?waLevelsCard():""}
    <div class="card"><h3>📖 קריאה</h3><p>קראת ${txRead} מתוך ${tx.length} טקסטים.</p>
      <div class="row"><button class="btn ghost" data-act="showTexts()">📖 לטקסטים</button></div></div>
    <div class="card"><h3>✍️ כתיבה ודיבור</h3><p>כתבת ${Object.values(save.write||{}).filter(x=>x.done).length} מתוך ${(window.WRITE_TASKS||[]).length} משימות כתיבה, וניסית ${Object.keys(save.speak||{}).length} מתוך ${(window.SPEAK_TASKS||[]).length} משימות דיבור.</p>
      <div class="row"><button class="btn ghost" data-act="showWriteSpeak()">✍️ לכתיבה ודיבור</button></div></div>
    <div class="row">${typeof dailyBtn==="function"?dailyBtn():""}<button class="btn alt" data-act="showNest()">🦉 לקן של ינשופי</button><button class="btn ghost" data-act="${act(()=>showProgressFile())}">💾 לשמור את ההתקדמות</button><button class="btn ghost" data-act="showReport()">🖨️ דוח להדפסה</button></div>`;
  window.scrollTo(0,0);
}
