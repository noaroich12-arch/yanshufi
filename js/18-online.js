/* 18-online.js: הגרסה באינטרנט והמעבר לכתובת מקומית.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ הגרסה באינטרנט ============ */
const WEB_URL = "https://noaroich12-arch.github.io/yanshufi/" + encodeURIComponent("המסע של ינשופי.html");
/** פותח את הגרסה שברשת עם ההתקדמות בכתובת (#import=), בלי היסטוריית הסבבים. */
function sendToWeb(){
  const data={...save}; delete data.seen; delete data.migrated; // בלי היסטוריית הסבבים, כדי שהקישור יהיה קצר
  const json=JSON.stringify(data);
  if(location.hostname==="localhost"){ // השרת המקומי פותח את האתר בכרום, עם ההתקדמות
    fetch("/to-chrome",{method:"POST",body:json}).then(r=>{ if(!r.ok) throw 0; toast("נפתח בכרום עם ההתקדמות שלך 🎉"); })
      .catch(()=>window.open(WEB_URL + "#import=" + encodeURIComponent(json), "_blank", "noopener"));
  } else window.open(WEB_URL + "#import=" + encodeURIComponent(json), "_blank", "noopener");
}

/* ============ מעבר לכתובת מקומית: כך הדפדפן זוכר את אישור המיקרופון ============ */
const LOCAL_URL = "http://localhost:8765/" + encodeURIComponent("המסע של ינשופי.html");
let fileModeBanner = false;
/** מעביר לכתובת המקומית (localhost) ושומר את ההתקדמות, כדי שהדפדפן יזכור את אישור המיקרופון. */
function goLocal(){
  const has = (save.total||0) || (save.bank||[]).length || (save.mine||[]).length || Object.keys(save.stars||{}).length;
  if(!save.migrated && has){ save.migrated=true; persist(); location.replace(LOCAL_URL + "#import=" + encodeURIComponent(JSON.stringify(save))); }
  else location.replace(LOCAL_URL);
}
/** מנקה נתוני התקדמות שהגיעו מהכתובת (#import=): רק טקסט, מספרים, רשימות ואובייקטים רגילים,
    בלי מפתחות מסוכנים ובלי תווי HTML, כדי שקישור זר לא יוכל להזריק תוכן למשחק. */
function cleanImport(v, depth){
  if(depth>8) return null;
  if(typeof v==="number") return isFinite(v) ? v : 0;
  if(typeof v==="boolean" || v===null) return v;
  if(typeof v==="string") return v.replace(/[<>"`\\]/g,"").slice(0,300);
  if(Array.isArray(v)) return v.slice(0,5000).map(x=>cleanImport(x,depth+1));
  if(typeof v==="object"){
    const out={};
    for(const k of Object.keys(v).slice(0,2000)){
      if(k==="__proto__"||k==="constructor"||k==="prototype"||!/^[\w\-.·֐-׿ ]{1,60}$/.test(k)) continue;
      out[k]=cleanImport(v[k],depth+1);
    }
    return out;
  }
  return null;
}
if(location.protocol==="file:"){
  // מאז שהמשחק באינטרנט: פתיחה של הקובץ מהתיקייה עוברת לגרסה באינטרנט, כדי שההתקדמות תהיה תמיד במקום אחד
  if(decodeURIComponent(location.pathname).endsWith("המסע של ינשופי.html")) location.replace(WEB_URL);
} else if(location.hash.startsWith("#import=")){
  try{
    const raw = decodeURIComponent(location.hash.slice(8));
    if(raw.length>300000) throw new Error("import too large");
    const data = cleanImport(JSON.parse(raw), 0);
    if(!data || typeof data!=="object" || Array.isArray(data)) throw new Error("import not an object");
    const hasHere = (save.total||0) || (save.bank||[]).length;
    // מעבירים רק אם כאן עוד אין התקדמות, או שמה שמגיע מתקדם יותר
    if(!hasHere || (data.total||0) >= (save.total||0)){ save = Object.assign(save, data); persist(); setTimeout(()=>toast("ההתקדמות שלך עברה לכאן! 🎉"),900); }
  }catch(e){}
  history.replaceState(null, "", location.pathname);
}
