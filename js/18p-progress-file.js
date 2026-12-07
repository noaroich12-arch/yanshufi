/* 18p-progress-file.js: שמירת ההתקדמות לקובץ וטעינה ממנו (שלב 5.3), כדי להעביר בין מכשירים בלי חשבון ובלי שרת.
   הקובץ הוא JSON של save, עם סימן זיהוי (PF_MARK). בטעינה: בודקים שהסימן קיים, מנקים עם cleanImport (18-online.js),
   מציגים סיכום (כוכבים ומילים בקובץ מול מה שיש כאן), ורק אחרי אישור ממזגים לתוך save. סקריפט רגיל (לא מודול). */

const PF_MARK = "yanshufi-progress-v1";
const PF_MAX_BYTES = 2e6;
let PF_PENDING = null;

/** מחזיר עותק של ההתקדמות לשמירה: בלי היסטוריית הסבבים (seen), ועם סימן זיהוי. */
function pfExportData(){ const d={...save}; delete d.seen; delete d.migrated; d.__pf=PF_MARK; return d; }
/** מוריד קובץ התקדמות לתיקיית ההורדות. */
function pfSave(){
  const blob=new Blob([JSON.stringify(pfExportData())],{type:"application/json"}), a=document.createElement("a");
  a.href=URL.createObjectURL(blob); a.download=`ההתקדמות של ינשופי ${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);
  toast("הקובץ נשמר 💾");
}
/** קורא קובץ שנבחר: בודק, מנקה ומציג סיכום לפני החלפה. */
function pfRead(input){
  const f=input.files&&input.files[0]; if(!f) return;
  const say=(h,cls)=>{ const m=document.getElementById("pfmsg"); if(m){ m.className="msg "+(cls||""); m.innerHTML=h; } };
  if(f.size>PF_MAX_BYTES){ say("הקובץ גדול מדי, זה כנראה לא קובץ של המשחק.","soft"); return; }
  const r=new FileReader();
  r.onload=()=>{
    try{
      const raw=JSON.parse(String(r.result)), data=cleanImport(raw,0);
      if(!data || typeof data!=="object" || Array.isArray(data) || data.__pf!==PF_MARK) throw new Error("not ours");
      delete data.__pf; PF_PENDING=data;
      const words=o=>Object.keys((o&&o.leit)||{}).filter(w=>!/:/.test(w)).length;
      say(`בקובץ: ⭐ ${data.total||0} כוכבים ו-${words(data)} מילים בתרגול.<br>כאן עכשיו: ⭐ ${save.total||0} כוכבים ו-${words(save)} מילים.
        <div class="row"><button class="btn" data-act="${act(()=>pfApply())}">להעביר את ההתקדמות מהקובץ</button></div>`,"good");
    }catch(e){ PF_PENDING=null; say("זה לא נראה כמו קובץ התקדמות של ינשופי. כדאי לבחור קובץ שנשמר מכפתור 'לשמור קובץ'.","soft"); }
  };
  r.readAsText(f);
}
/** ממזג את ההתקדמות שנקראה לתוך ההתקדמות כאן (מה שבקובץ גובר). */
function pfApply(){
  if(!PF_PENDING) return;
  save=Object.assign(save,PF_PENDING); PF_PENDING=null; persist();
  toast("ההתקדמות עברה לכאן! 🎉"); setTimeout(()=>goMap(),600);
}
/** מסך "לשמור את ההתקדמות": שמירה לקובץ, טעינה מקובץ, והסבר קצר להעברה בין מכשירים. */
function showProgressFile(){
  if(window.speechSynthesis) speechSynthesis.cancel(); CUR_L=null; BACK="showProgressFile()";
  $app.innerHTML=`<div class="nav"><button class="small" data-act="showWhereAmI()">→ איפה אני</button><span class="hint">💾 לשמור את ההתקדמות</span><span></span></div>
    <div class="card">${owlSay("אפשר לשמור את ההתקדמות בקובץ, ולהעביר אותה לטלפון או למחשב אחר.")}
      <div class="howbox"><h3>איך מעבירים בין מכשירים?</h3><p style="line-height:1.9">1. במכשיר הישן לוחצים <b>לשמור קובץ</b>.<br>2. שולחים את הקובץ לעצמך (וואטסאפ או מייל) ופותחים אותו במכשיר החדש.<br>3. במכשיר החדש נכנסים לכאן, לוחצים <b>לטעון קובץ</b> ובוחרים אותו.</p></div>
      <div class="row"><button class="btn" data-act="${act(()=>pfSave())}">💾 לשמור קובץ</button></div>
      <p style="margin-top:18px"><label class="btn alt" style="display:inline-block;cursor:pointer">📂 לטעון קובץ<input type="file" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px" data-change="${act((el)=>pfRead(el))}"></label></p>
      <div class="msg" id="pfmsg" aria-live="polite"></div>
      <p class="hint">הקובץ נשמר רק אצלך. הוא לא נשלח לשום מקום.</p></div>`;
  window.scrollTo(0,0);
}
