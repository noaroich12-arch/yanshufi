/* 18c-simfile-questions.js: בונה את השאלות של מבחן המילים הדומות מהצ'אנקים (בלי ציור ובלי מנוע).
   סוגי שאלות: hear (שומעת ובוחרת כתיב), en2he, he2en, fill (השלמת האות המבדילה), type (כתיבה לפי תרגום),
   dict (הכתבה), build (בניית מילה מאותיות), match (התאמה של כל הצ'אנק).
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const simEsc=s=>A11y.escapeHtml(String(s));
/** מילים שנשמעות אותו דבר: אי אפשר להבדיל ביניהן בשמיעה, ולכן אין להן שאלות שמיעה והכתבה. */
const SIM_HOMO=[["meat","meet"],["beat","beet"],["bee","be"],["sea","see"],["read","red"],["so","sew"],["hear","here"],["to","two","too"],
  ["write","right"],["no","know"],["bare","bear"],["break","brake"],["by","buy"],["son","sun"],["tail","tale"],["wait","weight"],["week","weak"],
  ["whole","hole"],["wood","would"],["knight","night"],["flour","flower"],["eye","i"],["there","their"],["pair","pear"],["sail","sale"],["plain","plane"]];

/** חלקי המילה: [{t:טקסט, m:האם מסומן בצהוב}] מתוך הסימון Br[idge]. */
function simSegs(mk){ const out=[]; mk.split(/(\[[^\]]+\])/).forEach(p=>{ if(p) out.push(p[0]==="["?{t:p.slice(1,-1),m:true}:{t:p,m:false}); }); return out; }
/** המילה כ-HTML, עם האותיות המבדילות בצהוב. */
const simMarkHTML=w=>simSegs(w.mk).map(s=>s.m?`<mark class="smk">${s.t}</mark>`:s.t).join("");
/** מילה מהקובץ לפי הכתיב שלה (או undefined). */
function simLookup(en){ const d=simData(); let f; if(d) d.chunks.some(c=>c.words.some(w=>{ if(w.en.toLowerCase()===en.toLowerCase()){ f=w; return true; } })); return f; }
/** האם יש בצ'אנק מילה שנשמעת בדיוק כמו w. */
const simSameSound=(ch,w)=>ch.words.some(o=>o!==w && SIM_HOMO.some(g=>g.includes(w.en.toLowerCase())&&g.includes(o.en.toLowerCase())));
/** חלקי הפירוש (עד סימן / או פסיק או סוגריים), כדי לא להציע מילה שיש לה אותו פירוש. */
const simHeTokens=he=>he.split(/[\/,()]/).map(x=>x.trim()).filter(Boolean);

/** מילים מצ'אנקים אחרים הכי דומות בכתיב ל-w (בלי מילה עם אותו פירוש). */
function simNear(w,ch,n){
  const mine=simHeTokens(w.he), pool=[];
  simData().chunks.forEach(c=>{ if(c!==ch) c.words.forEach(x=>{ if(!simHeTokens(x.he).some(t=>mine.includes(t))) pool.push(x); }); });
  return pool.map(x=>({x,d:simLev(x.en.toLowerCase(),w.en.toLowerCase())+Math.random()*.9})).sort((a,b)=>a.d-b.d).slice(0,n).map(o=>o.x);
}
/** w והמילים שלידה בצ'אנק, ואם צריך עוד מילים דומות מצ'אנקים אחרים, עד 3-4 מילים בסך הכול. */
function simPool(ch,w,min){
  const mates=shuffle(ch.words.filter(x=>x!==w)).slice(0,3), pool=[w].concat(mates);
  if(pool.length<min) pool.push(...simNear(w,ch,min-pool.length));
  return shuffle(pool);
}
/** מחרוזת האות המבדילה אם יש בדיוק קטע אחד מסומן (ויש אותיות גם לפניו או אחריו), אחרת null. */
function simBlank(w){
  const s=simSegs(w.mk), mi=s.map(x=>x.m);
  if(mi.filter(Boolean).length!==1 || s.length<2) return null;
  const k=mi.indexOf(true); return {pre:s.slice(0,k).map(x=>x.t).join(""),seg:s[k].t,post:s.slice(k+1).map(x=>x.t).join("")};
}
/** אילו סוגי שאלות אפשר לשאול על מילה w בצ'אנק ch. */
function simTypes(ch,w){
  const t=["en2he","he2en","type"];
  if(simBlank(w)) t.push("fill");
  if(/^[A-Za-z]+$/.test(w.en)) t.push("build");
  if(!simSameSound(ch,w)){ t.push("hear","dict"); }
  return t;
}
/** אפשרות תשובה אחת: label (HTML), ok, info (מה להראות אם נבחרה בטעות). */
const simOpt=(label,ok,info,en)=>({label,ok,info,en:!!en});

/** בונה שאלה מסוג t על המילה w בצ'אנק ch (או שאלת התאמה לצ'אנק כולו). */
function simMake(t,ch,w){
  const it={t,ch,w};
  if(t==="match"){ it.pairs=shuffle(ch.words).slice(0,5); it.w=null; return it; }
  if(t==="hear"){
    it.say=w.en; it.autoSay=true;
    it.opts=simPool(ch,w,3).map(x=>simOpt(simMarkHTML(x),x===w,`זו המילה <bdi>${x.en}</bdi> = ${simEsc(x.he)}. הקשיבי שוב 🔊`,true));
  }
  else if(t==="en2he"){
    it.show=`<div class="big-en">${simMarkHTML(w)}</div>`; it.say=w.en;
    const seen=new Set([w.he]), list=[w].concat(simPool(ch,w,3).filter(x=>x!==w&&!seen.has(x.he)&&seen.add(x.he)));
    it.opts=shuffle(list).map(x=>simOpt(simEsc(x.he),x===w,`זה הפירוש של <bdi>${simMarkHTML(x)}</bdi>`));
  }
  else if(t==="he2en"){
    it.show=`<p class="sim-he">${simEsc(w.he)}</p>`;
    it.opts=simPool(ch,w,3).map(x=>simOpt(simMarkHTML(x),x===w,`<bdi>${x.en}</bdi> היא ${simEsc(x.he)}`,true));
  }
  else if(t==="fill"){
    const b=simBlank(w), segs=new Set([b.seg]);
    const others=[]; simData().chunks.forEach(c=>c.words.forEach(x=>{ const bx=x!==w&&simBlank(x); if(bx&&bx.seg!==b.seg) others.push(bx.seg); }));
    ch.words.forEach(x=>{ const bx=x!==w&&simBlank(x); if(bx) segs.add(bx.seg); });
    shuffle(others).forEach(s=>{ if(segs.size<4 && (segs.size<3||Math.random()<.5)) segs.add(s); });
    it.show=`<div class="big-en">${b.pre}<span class="blank">&nbsp;&nbsp;</span>${b.post}</div><p class="sim-he">${simEsc(w.he)}</p>`;
    it.opts=shuffle([...segs]).map(s=>{ const cand=b.pre+s+b.post, f=simLookup(cand);
      return simOpt(s,s===b.seg,`אז היה כתוב <bdi>${cand}</bdi>${f?` = ${simEsc(f.he)}`:`, וזו לא מילה בקובץ`}`,true); });
  }
  else if(t==="type"){ it.show=`<p class="sim-he">${simEsc(w.he)}</p>`; }
  else if(t==="dict"){ it.say=w.en; it.autoSay=true; }
  else if(t==="build"){
    const letters=w.en.toLowerCase().split(""), extra=[];
    ch.words.forEach(x=>{ if(x!==w) x.en.toLowerCase().split("").forEach(c=>{ if(!letters.includes(c)&&!extra.includes(c)) extra.push(c); }); });
    it.show=`<p class="sim-he">${simEsc(w.he)}</p>`;
    it.tiles=shuffle(letters.concat(shuffle(extra).slice(0,2))).map((c,i)=>({c,i}));
  }
  return it;
}
/** האם למילה הזו הייתה טעות בעבר (ואז היא מקבלת שאלה נוספת). */
const simWasMissed=w=>((simData().miss||{})[w.en.toLowerCase()]||0)>0;

/** מונע שתי שאלות ברצף על אותה מילה (ככל האפשר). */
function simSpread(items){
  for(let i=1;i<items.length;i++){
    if(items[i].w && items[i].w===items[i-1].w){
      const j=items.findIndex((x,k)=>k>i && x.w!==items[i].w);
      if(j>0){ const tmp=items[i]; items[i]=items[j]; items[j]=tmp; }
    }
  }
  return items;
}
/** בונה את כל תור השאלות: לכל מילה perWord סוגי שאלות שעוד לא נשאלו (freshPick), ולכל צ'אנק שאלת התאמה.
    words (לא חובה): רק מילים אלה (לפי הכתיב באותיות קטנות) יקבלו שאלות, לתרגול חוזר על טעויות. */
function simBuildQueue(chunks,perWord,words){
  const items=[];
  chunks.forEach(ch=>{
    ch.words.forEach(w=>{
      if(words && !words.has(w.en.toLowerCase())) return;
      const types=simTypes(ch,w);
      freshPick("sim:"+w.en.toLowerCase(),types,Math.min(types.length,perWord+(simWasMissed(w)?1:0))).forEach(t=>items.push(simMake(t,ch,w)));
    });
    if(!words || ch.words.some(w=>words.has(w.en.toLowerCase()))) items.push(simMake("match",ch));
  });
  return simSpread(shuffle(items));
}
