/* 18h-tour-engine.js: מנוע הסיור הראשון באתר: חלון קטן שמסמן רכיב במסך ומסביר אותו, צעד אחרי צעד.
   התוכן של הסיורים (איזה רכיב ומה כתוב) נמצא ב-18i-tour-content.js, בתוך TOURS.
   כל צעד: {sel: בורר של הרכיב (לא חובה), t: כותרת, x: הסבר}. צעד שהרכיב שלו לא קיים במסך מדלגים עליו.
   "דלג ואל תציג שוב" שומר ב-save.tourDone. סיור לא נפתח לבד בדפדפן אוטומטי (navigator.webdriver), כדי לא להפריע לבדיקות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

const TOURS={};          // מזהה סיור -> רשימת צעדים
let TOUR=null;           // הסיור הפתוח: {id, steps, i, release}
let TOUR_SCREEN="home";  // באיזה מסך אנחנו (home, garden, station), כדי שכפתור "סיור" יפעיל את הסיור הנכון

/** האם הסיור id כבר הוצג או דולג. */
const tourDone=id=>!!(save.tourDone&&save.tourDone[id]);
/** מסמן שסיור id לא יוצג שוב מעצמו. */
function tourMark(id){ save.tourDone=save.tourDone||{}; save.tourDone[id]=true; persist(); }

/** סוגר את הסיור הפתוח (אם יש) ומחזיר את הפוקוס. */
function tourClose(){
  if(TOUR&&TOUR.release) TOUR.release();
  TOUR=null; const r=document.getElementById("tour"); if(r) r.remove();
}
/** מתחיל סיור id. מחזיר false אם אין במסך אף רכיב שהסיור מסמן. */
function startTour(id){
  const steps=(TOURS[id]||[]).filter(s=>!s.sel||document.querySelector(s.sel));
  if(!steps.length) return false;
  tourClose(); TOUR={id,steps,i:0,release:null}; tourDraw(); return true;
}
/** פותח סיור id רק אם עוד לא הוצג, לא בבדיקה אוטומטית, ולא כשחלון אחר פתוח. */
function tourMaybe(id){
  if(navigator.webdriver||tourDone(id)||TOUR||document.querySelector(".pop")) return;
  startTour(id);
}
/** כפתור "סיור" בראש המסך: מפעיל את הסיור של המסך הנוכחי, ואם אין כזה, חוזר למפה ומפעיל שם. */
function tourAgain(){
  if(startTour(TOUR_SCREEN)) return;
  goMap(); setTimeout(()=>startTour("home"),600);
}

/** שלב הבא, קודם, או סיום (בשלב האחרון). */
function tourStep(d){
  const n=TOUR.steps.length, k=TOUR.i+d;
  if(k>=n){ tourMark(TOUR.id); tourClose(); return; }
  TOUR.i=Math.max(0,k); tourDraw();
}
/** דילוג: סוגר ולא מציג שוב מעצמו. */
function tourSkip(){ tourMark(TOUR.id); tourClose(); }

/** מצייר את הצעד הנוכחי: מסגרת סביב הרכיב, והחלון עם ההסבר והכפתורים. */
function tourDraw(){
  const s=TOUR.steps[TOUR.i], n=TOUR.steps.length, last=TOUR.i===n-1;
  const el=s.sel?document.querySelector(s.sel):null;
  let root=document.getElementById("tour");
  if(!root){
    root=document.createElement("div"); root.id="tour"; root.className="tour";
    root.innerHTML=`<div class="tour-hole" id="tourHole" aria-hidden="true"></div><div class="tour-card" id="tourCard" role="dialog" aria-modal="true" aria-label="סיור במשחק"></div>`;
    document.body.appendChild(root);
    TOUR.release=A11y.trapFocus(document.getElementById("tourCard"),()=>tourClose());
  }
  const card=document.getElementById("tourCard");
  card.innerHTML=`<p class="hint">שלב ${TOUR.i+1} מתוך ${n}</p><h3>${s.t}</h3><p class="tour-x">${s.x}</p>
    <div class="row">${TOUR.i>0?`<button class="btn ghost" data-act="${act(()=>tourStep(-1))}">→ הקודם</button>`:""}
      <button class="btn" id="tourNext" data-act="${act(()=>tourStep(1))}">${last?"סיימתי ✓":"הבא ←"}</button></div>
    <div class="row"><button class="btn ghost" data-act="${act(()=>tourSkip())}">דלג ואל תציג שוב</button></div>`;
  if(el) el.scrollIntoView({block:"center",behavior:"auto"});
  setTimeout(()=>{ tourPlace(el); const b=document.getElementById("tourNext"); if(b) b.focus(); },30);
}
/** ממקם את המסגרת סביב הרכיב ואת החלון מתחתיו (או מעליו אם אין מקום). בלי רכיב: החלון באמצע. */
function tourPlace(el){
  const hole=document.getElementById("tourHole"), card=document.getElementById("tourCard"); if(!hole||!card) return;
  if(!el){ hole.style.cssText="display:none"; card.style.cssText="top:50%;transform:translate(-50%,-50%)"; return; }
  const r=el.getBoundingClientRect(), pad=6, vh=innerHeight;
  hole.style.cssText=`display:block;top:${r.top-pad}px;left:${r.left-pad}px;width:${r.width+2*pad}px;height:${r.height+2*pad}px`;
  const ch=card.offsetHeight, below=r.bottom+pad+12, above=r.top-pad-12-ch;
  let top = below+ch<=vh-8 ? below : above>=8 ? above : Math.max(8,vh-ch-8);
  card.style.cssText=`top:${top}px;transform:translateX(-50%)`;
}

/** מחבר סיור לפונקציית מסך: מעדכן את TOUR_SCREEN, סוגר סיור פתוח, ופותח את הסיור של המסך בפעם הראשונה. */
function tourHook(name,screen){
  const f=window[name]; if(typeof f!=="function") return;
  window[name]=function(...a){ TOUR_SCREEN=screen; tourClose(); const r=f.apply(this,a); setTimeout(()=>tourMaybe(screen),700); return r; };
}
window.addEventListener("resize",()=>{ if(TOUR) tourDraw(); });
window.addEventListener("popstate",tourClose);
