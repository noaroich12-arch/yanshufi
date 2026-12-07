/* 16-letter-games.js: משחקי אותיות, מילות תפל, קופסאות, שרשרת, מיון, שירים וכרטיסיות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- משחקי אותיות ---- */
const LGAMES=[
 {e:"👂",name:"שומעים שם, מוצאים אות",d:"שומעים איך קוראים לאות ובוחרים אותה מתוך ארבע."},
 {e:"🔠",name:"גדולה וקטנה",d:"רואים אות גדולה ומוצאים את הקטנה שלה."},
 {e:"🔄",name:"אותיות שמתבלבלות",d:"b או d? p או q? שומעים מילה ובוחרים את האות החסרה."},
 {e:"🖼️",name:"באיזו אות זה מתחיל?",d:"רואים תמונה, שומעים מילה, ובוחרים את האות הראשונה."}
];
let LG=null;
/** בונה את שאלות משחק האותיות k, בארבע אפשרויות לכל שאלה. */
function lgItems(k){
  const AB=LETTERS.map(x=>x.L), pick4=(ans,pool)=>shuffle([ans,...shuffle(pool.filter(x=>x!==ans)).slice(0,3)]);
  if(k===0) return freshPick("lg0",AB,8).map(L=>({say:L,show:"🔊 איזו אות שמעת?",opts:pick4(L,AB),ans:L,x:`זו <b>${L}</b>, קוראים לה ${LETTERS[AB.indexOf(L)].nm}.`}));
  if(k===1){ const near={b:"dpq",d:"bpq",p:"bdq",q:"pbd",m:"wn",w:"mv",n:"hum",u:"nv",i:"lj",l:"it",h:"nk"};
    return freshPick("lg1",AB,8).map(L=>{ const l=L.toLowerCase(), pool=((near[l]||"")+"abcdefghijklmnopqrstuvwxyz").split(""); const o=[l]; pool.forEach(c=>{ if(o.length<4 && !o.includes(c)) o.push(c); });
      return {show:`<div class="big-en">${L}</div><p>מה האות הקטנה של <bdi class="en">${L}</bdi>?</p>`,opts:shuffle(o),ans:l,say:L,x:`<bdi class="en">${L}</bdi> גדולה, <bdi class="en">${l}</bdi> קטנה.`}; }); }
  if(k===2){ const all=CONFUSE.flatMap(c=>c.items.map(([w,i])=>({w,i,c})));
    return freshPick("lg2",all,8,x=>x.w+x.i+x.c.set.join()).map(({w,i,c})=>({say:w,show:`<div class="big-en">${w.slice(0,i)}<span class="blank">&nbsp;?&nbsp;</span>${w.slice(i+1)}</div><p>🔊 הקשיבי: איזו אות חסרה?</p>`,opts:c.set,ans:w[i],x:c.tip,en:true})); }
  const words=LETTERS.filter(x=>!/-/.test(x.w)).map(x=>[x.w,x.e]).concat(Object.entries(PIC).filter(([w])=>/^[a-z]+$/.test(w)).map(([w,v])=>[w,v[0]]));
  return freshPick("lg3",words,8,x=>x[0]).map(([w,e])=>({say:w,show:`<div class="pic">${e}</div><p>🔊 באיזו אות מתחילה המילה?</p>`,opts:pick4(w[0].toUpperCase(),AB),ans:w[0].toUpperCase(),x:`<bdi class="en">${w}</bdi> מתחילה ב-<b>${w[0].toUpperCase()}</b>.`}));
}
/** מתחיל משחק אותיות k. */
function startLGame(k){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="letters"; document.body.classList.add("hasTuli");
  LG={k,items:lgItems(k),i:0,good:0,tried:false}; drawLG();
}
/** מצייר את השאלה הנוכחית במשחק האותיות. */
function drawLG(){
  const g=LGAMES[LG.k];
  if(LG.i>=LG.items.length){ gameEnd("otiya",`startLGame(${LG.k})`,LG.good,LG.items.length,`<div class="row"><button class="btn ghost" data-act="showLetters()">🔤 לתחנת האותיות</button></div>`); return; }
  const it=LG.items[LG.i]; LG.tried=false;
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showLetters()">→ לתחנת האותיות</button><span class="hint">${g.e} ${g.name} · ${LG.i+1} מתוך ${LG.items.length}</span><span></span></div>
    <div class="progress"><div style="width:${Math.round(100*LG.i/LG.items.length)}%"></div></div>
    <div class="card" style="text-align:center">${it.show}
      ${it.say?`<div class="row"><button class="btn alt" data-act="speak('${it.say}',0.6)">🔊 שוב</button></div>`:""}
      <div class="row">${it.opts.map(o=>`<button class="opt en" style="font-size:2em;min-width:110px" data-act="lgPick(this,'${o}')">${o}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div class="row" id="nx"></div></div>`;
  if(it.say) setTimeout(()=>speak(it.say,0.6),350);
  window.scrollTo(0,0);
}
/** תשובה במשחק האותיות: בודק אם o נכונה ומגיב. */
function lgPick(b,o){
  const it=LG.items[LG.i];
  if(o===it.ans){ b.classList.add("right"); if(!LG.tried){ LG.good++; earn(1); } setMsg(praise()+"<br><span style='font-weight:normal'>"+it.x+"</span>","good");
    document.querySelectorAll(".opt").forEach(x=>x.disabled=true);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{LG.i++;drawLG()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); b.disabled=true; LG.tried=true; bad(); setMsg("לא בדיוק. "+it.x+" נסי שוב.","soft"); if(it.say) speak(it.say,0.5); }
}

/* ==================================================================
   🎮 משחקים חדשים: מנוע שאלות כללי, מילות תפל, קופסאות צלילים, שרשרת מילים,
   מיון מילים, שירי קריאה, כרטיסיות עם חזרה במרווחים, השלמת משפט, מילות קישור, ניסוח מחדש
   ================================================================== */
// מנוע שאלות כללי: items = [{show, opts, ans, x, say, en, tip}]
let QZ=null;
/** מתחיל חידון כללי לפי ההגדרה cfg (שאלות, אחות, משחק חוזר). */
function startQZ(cfg){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="qz"; document.body.classList.add("hasTuli");
  QZ=Object.assign({i:0,good:0,tried:false},cfg);
  if(!QZ.items.length){ $app.innerHTML=`<div class="card">${owlSay(cfg.empty||"עוד אין כאן מספיק מילים. כדאי להתחיל עוד כמה שלבים במפה 🙂")}<div class="row"><button class="btn" data-act="goMap()">🗺️ למפה</button></div></div>`; return; }
  drawQZ();
}
/** מצייר את השאלה הנוכחית בחידון הכללי, ובסופו את הסיכום. */
function drawQZ(){
  if(QZ.i>=QZ.items.length){ if(QZ.onEnd) QZ.onEnd(); gameEnd(QZ.sis,QZ.again,QZ.good,QZ.items.length,QZ.extra||""); return; }
  const it=QZ.items[QZ.i]; QZ.tried=false;
  const order=it.keep?it.opts.map((o,i)=>i):shuffle(it.opts.map((o,i)=>i));
  $app.innerHTML=`<div class="nav"><button class="small" data-act="${actFrom(QZ.back||"showGames()")}">→ חזרה</button><span class="hint">${QZ.title} · ${QZ.i+1} מתוך ${QZ.items.length}</span><span></span></div>
    <div class="progress"><div style="width:${Math.round(100*QZ.i/QZ.items.length)}%"></div></div>
    <div class="card">${QZ.intro&&QZ.i===0?sisSay(QZ.sis,QZ.intro):""}<div style="text-align:center">${it.show}</div>
      ${it.say?`<div class="row"><button class="btn alt" data-act="${act((p0)=>{speak(p0,0.7)}, it.say.replace(/`/g,""))}">🔊 להקשיב</button></div>`:""}
      <div class="row">${order.map(i=>`<button class="opt ${it.en||/^[A-Za-z0-9 ,.'!?;:-]+$/.test(it.opts[i])?"en":""}" style="${it.big?"font-size:1.6em;min-width:110px":""}" data-act="qzPick(this,${i})">${it.opts[i]}</button>`).join("")}</div>
      <div class="msg" id="msg"></div><div id="qzafter"></div><div class="row" id="nx"></div></div>`;
  if(it.autoSay) setTimeout(()=>speak(it.say,0.7),350);
  window.scrollTo(0,0);
}
/** תשובה בחידון הכללי: בודק אם i נכונה ומגיב. */
function qzPick(b,i){
  const it=QZ.items[QZ.i];
  if(i===it.ans){ b.classList.add("right"); if(!QZ.tried){ QZ.good++; earn(1); if(it.w) srsRecord(it.w,true); }
    setMsg(praise()+(it.x?"<br><span style='font-weight:normal'>"+it.x+"</span>":""),"good");
    if(it.after) document.getElementById("qzafter").innerHTML=it.after;
    if(it.sayAfter) speak(it.sayAfter,0.75);
    document.querySelectorAll(".opt").forEach(o=>o.disabled=true);
    document.getElementById("nx").innerHTML=`<button class="btn" data-act="${act(()=>{QZ.i++;drawQZ()})}">הבא ←</button>`; }
  else { b.classList.add("wrong"); b.disabled=true; if(!QZ.tried){ if(it.w) srsRecord(it.w,false); confRecord(it.opts[it.ans],it.opts[i]); } QZ.tried=true; bad(); setMsg("לא בדיוק. "+(it.hint||it.x||"נסי שוב 🙂"),"soft"); }
}
const pickN=(arr,n,not)=>shuffle(arr.filter(x=>!not||!not.includes(x))).slice(0,n);
const realWords=()=>{ const s=new Set(Object.keys(allKnown())); Object.keys(PIC).forEach(w=>s.add(w)); Object.values(window.VOCAB||{}).forEach(L=>L.forEach(v=>s.add(v[0]))); (window.TEXTS||[]).forEach(t=>t.s.forEach(x=>txWords(x[0]).forEach(w=>s.add(cleanW(w))))); return s; };

/* ---- 🔊 מילות תפל ---- */
const NW={C:"bcdfghjklmnprstvz".split(""),V:"aeiou".split(""),D1:["sh","ch","th","wh"],D2:["sh","ch","th","ck","ng","ll","ss","ff"],
  B1:["bl","cl","fl","gl","pl","sl","br","cr","dr","fr","gr","pr","tr","sk","sm","sn","sp","st","sw"],B2:["nd","nt","mp","st","sk","lk","ft"],
  T:["ee","ea","ai","oa","oo","igh"],R:["ar","or","er","ir","ur"],SUF:["ing","ed","er","y"]};
const NW_LV=[{n:"תנועות קצרות",ex:"zop, mib"},{n:"צמדים",ex:"shom, vack"},{n:"צירופים",ex:"blim, sprand"},{n:"e קסומה",ex:"bape, tike"},{n:"צמדי תנועות",ex:"meep, joam"},{n:"r",ex:"varp, tirn"},{n:"מילים ארוכות",ex:"mibton, plimming"}];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const NW_BLOCK=new Set(["fuk","fuc","sht","dik","dic","cok","cum","tit","fag","nig","gay","sex","pis","pus","ass","cuk"]);
/** ממציא מילה בלי משמעות מצלילים ברמה lv, לתרגול פענוח. */
function nonsense(lv){
  const C=()=>rnd(NW.C), V=()=>rnd(NW.V);
  switch(lv){
    case 0: return C()+V()+C();
    case 1: return Math.random()<.5 ? rnd(NW.D1)+V()+C() : C()+V()+rnd(NW.D2);
    case 2: return Math.random()<.5 ? rnd(NW.B1)+V()+C() : C()+V()+rnd(NW.B2);
    case 3: return C()+rnd(["a","i","o","u"])+C()+"e";
    case 4: return C()+rnd(NW.T)+(Math.random()<.7?C():"");
    case 5: return C()+rnd(NW.R)+C();
    default: return (C()+V()+C())+(Math.random()<.5?(C()+V()+rnd(["n","t","d","m"])):rnd(NW.SUF));
  }
}
let NWS=null;
/** מתחיל תרגול מילים בלי משמעות ברמה lv. */
function startNonsense(lv){
  if(window.speechSynthesis) speechSynthesis.cancel();
  ACTIVE="nonsense"; document.body.classList.add("hasTuli");
  if(lv===undefined){
    const mw=maxWorld(), def=SCOPE_W!==null ? ({0:0,0.5:4,1:1,2:2,3:3,4:4,5:5}[SCOPE_W]??6) : Math.min(6,mw);
    $app.innerHTML=gameTop("tzlila","מילות תפל")+`<div class="card">${sisSay("tzlila","🔊 <b>מילות תפל</b> הן מילים שלא קיימות, כמו <bdi class='en'>zop</bdi> או <bdi class='en'>mib</bdi>. אי אפשר לנחש אותן מהזיכרון, ולכן הן מאמנות את <b>הפענוח עצמו</b>: צליל אחרי צליל. קוראים בקול, מקליטים, ומשווים להגייה הנכונה.")}
      <h3>באיזו רמה?</h3><div class="gchips">${NW_LV.map((x,i)=>`<button class="gchip ${i===def?"on":""}" data-act="startNonsense(${i})"><b>${i+1}. ${x.n}</b><span class="en" style="direction:ltr">${x.ex}</span></button>`).join("")}</div></div>`;
    window.scrollTo(0,0); return;
  }
  const real=realWords(), out=[], seen=new Set(save.nwSeen||[]);
  let guard=0; while(out.length<10 && guard++<500){ const w=nonsense(lv); if(real.has(w)||out.includes(w)||NW_BLOCK.has(w.slice(0,3))||seen.has(w)) continue; out.push(w); }
  save.nwSeen=(save.nwSeen||[]).concat(out).slice(-400); persist();
  NWS={lv,ws:out,i:0,good:0,hint:false}; drawNonsense();
}
/** מצייר את המילה הנוכחית בתרגול מילים בלי משמעות. */
function drawNonsense(){
  const w=NWS.ws[NWS.i];
  if(!w){ gameEnd("tzlila",`startNonsense(${NWS.lv})`,NWS.good,NWS.ws.length,`<p>מילות תפל הן אימון קשה במיוחד, כי אין למה להיאחז חוץ מהחוקים. כל הכבוד! 🌟</p><div class="row"><button class="btn ghost" data-act="startNonsense()">לבחור רמה אחרת</button></div>`); return; }
  $app.innerHTML=gameTop("tzlila","מילות תפל · "+NW_LV[NWS.lv].n,NWS.i,NWS.ws.length)+`<div class="card" style="text-align:center">
    <p>קראי בקול, צליל אחרי צליל. זו מילה שלא קיימת, אז אין צורך לחפש לה פירוש 🙂</p>
    ${NWS.hint?chunksHTML(w,NWS.lv===3?"@magic":"",true):`<div class="bigword">${w}</div>`}
    <div class="row">${recBtn(()=>NWS.ws[NWS.i])}<button class="btn alt" data-act="speak('${w}',0.55)">🔊 לשמוע איך זה נשמע</button>${NWS.hint?"":`<button class="btn ghost" data-act="${act(()=>{NWS.hint=true;drawNonsense()})}">💡 רמז: לחלק לצלילים</button>`}</div>
    <div class="msg" id="msg"></div>
    <div class="row"><button class="btn" data-act="${act(()=>{NWS.good++;earn(1);NWS.i++;NWS.hint=false;drawNonsense()})}">✔ קראתי נכון</button><button class="btn ghost" data-act="${act(()=>{NWS.i++;NWS.hint=false;drawNonsense()})}">🔁 היה לי קשה, הלאה</button></div></div>`;
  window.scrollTo(0,0);
}

/* ---- 📦 קופסאות צלילים ---- */
/** מאגר מילים פשוטות (2 עד 7 אותיות, בלי צירופים מורכבים) למשחק קופסת הצלילים. */
function sboxPool(){
  const ok=w=>/^[a-z]{2,7}$/.test(w) && !/e$|y$|x|q|gh|kn|wr|mb|ar|or|er|ir|ur|aw|ow|ou|oi|oy|tion|ture|le$/.test(w);
  return [...new Set([...(SCOPE_W!==null?[]:Object.keys(PIC).filter(ok)), ...[...learnedWords()].filter(ok)])].filter(w=>{ const n=chunk(w).length; return n>=2&&n<=6; });
}
/** מתחיל משחק קופסת הצלילים: כמה צלילים יש במילה. */
function startSoundBox(){
  const items=freshPick("sbox",sboxPool(),8).map(w=>{ const n=chunk(w).length, pic=PIC[w]?PIC[w][0]:"";
    const opts=["2","3","4","5","6"];
    return {show:`${pic?`<div class="pic">${pic}</div>`:`<div class="pic">👂</div>`}<p>🔊 כמה צלילים יש במילה ששמעת? <span class="hint">אפשר להגיד אותה לאט ולספור באצבעות</span></p>`,
      opts,ans:opts.indexOf(String(n)),say:w,autoSay:true,keep:true,big:true,
      x:`<bdi class="en">${w}</bdi>: ${n} צלילים, צליל בכל קופסה:`, after:`<div class="sboxes">${chunksHTML(w,"",true)}</div>`}; });
  startQZ({title:"📦 קופסאות צלילים",sis:"tzlila",again:"startSoundBox()",items,intro:"שומעים מילה, וסופרים כמה <b>צלילים</b> יש בה. לא אותיות! ב-<bdi class='en'>ship</bdi> יש 4 אותיות אבל 3 צלילים: ש, אִ, פּ. אחרי התשובה, המילה מתחלקת לקופסאות."});
}

/* ---- ⛓️ שרשרת מילים: מחליפים אות אחת ---- */
/** אוסף מילים קצרות (3 עד 4 אותיות) שהכירה, ומחזיר זוגות וקבוצה למשחק השרשרת. */
function chainPairs(){
  const ws=[...new Set([...learnedWords(),...(SCOPE_W!==null?[]:[...Object.keys(PIC),...Object.keys(TWIN_HE)])])].filter(w=>/^[a-z]{3,4}$/.test(w));
  const set=new Set(ws), pairs=[];
  ws.forEach(a=>ws.forEach(b=>{ if(a<b && a.length===b.length){ let d=0; for(let i=0;i<a.length;i++) if(a[i]!==b[i]) d++; if(d===1) pairs.push([a,b]); } }));
  return {pairs,set};
}
/** מתחיל משחק שרשרת מילים. */
function startChain(){
  const {pairs,set}=chainPairs();
  const items=freshPick("chain",pairs,8,p=>p.join("-")).map(p=>{ const [a,b]=Math.random()<.5?p:[p[1],p[0]];
    const k=[...a].findIndex((c,i)=>c!==b[i]);
    const others=[...set].filter(x=>x!==b&&x!==a&&x.length===a.length&&[...x].filter((c,i)=>c!==a[i]).length===1);
    const fake=[]; "abcdefghijklmnopqrstuvwxyz".split("").forEach(c=>{ const f=a.slice(0,k)+c+a.slice(k+1); if(f!==a&&f!==b) fake.push(f); });
    const opts=[...new Set([b,...pickN(others,2),...pickN(fake,5)])].slice(0,4);
    return {show:`<div class="big-en">${a}</div><p>🔊 החליפי <b>אות אחת</b> ב-<bdi class="en">${a}</bdi> כדי לקבל את המילה ששמעת. איזו מילה זו?</p>`,
      opts,ans:0,say:b,autoSay:true,en:true,x:`<bdi class="en">${a}</bdi> ← <bdi class="en">${b.slice(0,k)}<span class="focus">${b[k]}</span>${b.slice(k+1)}</bdi>: השתנתה רק האות ${k+1}.`};
  });
  startQZ({title:"⛓️ שרשרת מילים",sis:"otiya",again:"startChain()",items,intro:"משנים <b>אות אחת</b> ומקבלים מילה חדשה: מ-<bdi class='en'>cat</bdi> ל-<bdi class='en'>hat</bdi>, ומשם ל-<bdi class='en'>hot</bdi>. זה מאמן את העין לשים לב לכל אות, לא רק לראשונה."});
}

/* ---- 🗂️ מיון מילים לפי צליל ---- */
/** מתחיל משחק מיון מילים לפי הצליל, מהשלבים שלמדה. */
function startSort(){
  const ls=learnedLevels().filter(L=>L.words&&L.words.length>=4&&!/^r\d|heart/.test(L.id));
  if(ls.length<2){ startQZ({title:"🗂️ מיון מילים",sis:"otiya",items:[]}); return; }
  const pairs=[]; ls.forEach((a,i)=>ls.slice(i+1).forEach(b=>{ if(Math.abs(a.world-b.world)<=1) pairs.push([a,b]); }));
  const [A,B]=rnd(pairs.length?pairs:[[ls[0],ls[1]]]);
  const wa=pickN(A.words.map(x=>x[0]),4), wb=pickN(B.words.map(x=>x[0]).filter(w=>!wa.includes(w)),4);
  const items=shuffle(wa.map(w=>[w,0]).concat(wb.map(w=>[w,1]))).map(([w,k])=>({show:`<div class="big-en">${hlWord(w,[A,B][k].focus)}</div><p>לאיזו קבוצה שייכת המילה?</p>`,
    opts:[`${A.key}: ${A.title}`,`${B.key}: ${B.title}`],keep:true,ans:k,say:w,x:`<bdi class="en">${w}</bdi> שייכת ל-<b>${bidiT([A,B][k].title)}</b>.`}));
  startQZ({title:`🗂️ מיון: ${A.key} מול ${B.key}`,sis:"otiya",again:"startSort()",items,intro:`ממיינים מילים לשתי קבוצות לפי <b>הצליל</b>: <b>${bidiT(A.title)}</b> או <b>${bidiT(B.title)}</b>. קוראים את המילה בקול לפני שבוחרים. בכל סיבוב, זוג קבוצות אחר.`});
}
