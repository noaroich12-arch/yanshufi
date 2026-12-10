/* 18ai-context-sentence.js: שלב 23.2. משפט "בהקשר" לכל מילה שאין לה משפט דוגמה משלה.
   המשפט נלקח ממשפטים שכבר קיימים באתר (טקסטים, משפטי היחידות, פסקאות ורשימות התחנות), ולא נכתב מחדש.
   נבנה פעם אחת בשימוש ראשון. מוצג בחלון של טולי מתחת לפירוש. */
let CTX_INDEX=null;
/** מוסיף משפט [אנגלית, עברית] לאינדקס, לכל מילה בו, אם הוא קצר מספיק ועדיין אין למילה משפט קצר ממנו. */
function ctxAdd(idx,en,he){
  if(!en||!he||en.length>90||/[\u0590-\u05FF]/.test(en)) return;
  const clean=en.replace(/\s*\/\s*/g," ").trim(); if(clean.split(/\s+/).length<3) return;
  (clean.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]).forEach(w=>{ const o=idx.get(w); if(!o||o.en.length>clean.length) idx.set(w,{en:clean,he}); });
}
/** בונה את האינדקס: מילה ← משפט קצר עם פירוש. */
function ctxBuild(){
  const idx=new Map();
  (window.TEXTS||[]).forEach(t=>(t.s||[]).forEach(x=>ctxAdd(idx,x[0],x[1])));
  (window.LEVELS||[]).forEach(L=>["reads","para"].forEach(k=>(L[k]||[]).forEach(x=>ctxAdd(idx,x[0],x[1]))));
  Object.values(window.VOCAB||{}).forEach(list=>list.forEach(v=>{ if(v[2]) ctxAdd(idx,v[2],v[1]); }));
  return idx;
}
/** משפט {en,he} שבו מופיעה המילה w, או null. */
function ctxSentence(w){ CTX_INDEX=CTX_INDEX||ctxBuild(); return CTX_INDEX.get(String(w).toLowerCase())||null; }
/** תיבת "בהקשר" ל-w, או ריק אם אין משפט. */
function ctxBox(w){
  const s=ctxSentence(w); if(!s) return "";
  const re=new RegExp("\\b("+w.replace(/[^a-z']/gi,"")+")\\b","i");
  return `<div class="arbox"><b>בהקשר:</b><br><span class="en" style="font-size:1.15em">${s.en.replace(re,'<b class="focus">$1</b>')}</span> <button class="tiny" style="min-width:44px" aria-label="הקראה" data-act="${act((p0)=>speak(p0,0.8), s.en.replace(/`/g,""))}">🔊</button><br>${s.he}</div>`;
}
/* מוסיף את התיבה לחלון המילה של טולי, בלי לשנות את הקוד שלו */
(function(){ const base=tuliHelpHTML; tuliHelpHTML=function(tg){ const h=base(tg); return tg&&tg.w ? h+ctxBox(tg.w.replace(/[^a-z']/gi,"")) : h; }; })();
