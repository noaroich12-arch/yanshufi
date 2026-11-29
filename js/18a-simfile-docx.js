/* 18a-simfile-docx.js: קריאת קובץ וורד של "מילים דומות אך שונות" והפיכתו לצ'אנקים.
   הקובץ נקרא בדפדפן בלבד (לא נשלח לשום מקום), בלי ספרייה חיצונית: docx הוא zip, והדפדפן יודע לפתוח אותו.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/** מחזיר את הטקסט של הקובץ הפנימי name מתוך zip שנמצא בזיכרון (buf), או זורק שגיאה. */
async function simZipText(buf, name){
  const dv=new DataView(buf), u8=new Uint8Array(buf);
  let e=u8.length-22;
  while(e>=0 && dv.getUint32(e,true)!==0x06054b50) e--;
  if(e<0) throw new Error("not-zip");
  const n=dv.getUint16(e+10,true); let p=dv.getUint32(e+16,true);
  for(let i=0;i<n;i++){
    if(dv.getUint32(p,true)!==0x02014b50) break;
    const method=dv.getUint16(p+10,true), csize=dv.getUint32(p+20,true);
    const nl=dv.getUint16(p+28,true), el=dv.getUint16(p+30,true), cl=dv.getUint16(p+32,true), off=dv.getUint32(p+42,true);
    const fname=new TextDecoder().decode(u8.subarray(p+46,p+46+nl));
    if(fname===name){
      const start=off+30+dv.getUint16(off+26,true)+dv.getUint16(off+28,true);
      const data=u8.subarray(start,start+csize);
      if(method===0) return new TextDecoder().decode(data);
      if(typeof DecompressionStream==="undefined") throw new Error("no-decompress");
      return await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text();
    }
    p+=46+nl+el+cl;
  }
  throw new Error("no-document");
}

/** הילדים הישירים של רכיב XML לפי שם (tr, tc, p, r). */
const simKids=(el,local)=>Array.from(el.children).filter(c=>c.nodeName==="w:"+local);
/** כל הצאצאים של רכיב לפי שם מקומי. */
const simAll=(el,local)=>Array.from(el.getElementsByTagName("w:"+local));
/** הטקסט של ריצה (run) אחת. */
const simRunText=r=>simAll(r,"t").map(t=>t.textContent).join("");
/** האם הריצה מסומנת בצהוב. */
const simIsYellow=r=>simAll(r,"highlight").some(h=>h.getAttribute("w:val")==="yellow");

/** תא של מילה באנגלית: האותיות הצהובות נכנסות לסוגריים מרובעים, כמו Br[idge]. */
function simCellMarked(tc){
  let s="";
  simAll(tc,"r").forEach(r=>{ const t=simRunText(r); if(t) s+= simIsYellow(r) ? "["+t+"]" : t; });
  return s.replace(/\]\[/g,"").replace(/\s+/g," ").trim();
}
/** הטקסט הפשוט של תא (לתרגום בעברית). */
function simCellText(tc){ return simKids(tc,"p").map(p=>simAll(p,"r").map(simRunText).join("")).join(" ").replace(/\s+/g," ").trim(); }
/** האם מעל התא יש קו עבה (כך מסומנת תחילת צ'אנק בקובץ). */
function simThickTop(tc){
  return simAll(tc,"top").some(b=>{ const v=b.getAttribute("w:val"), sz=+b.getAttribute("w:sz")||0; return v && v!=="nil" && v!=="none" && sz>=12; });
}
/** מרחק עריכה בין שתי מילים (כמה אותיות צריך להחליף, להוסיף או למחוק). */
function simLev(a,b){
  const m=a.length, n=b.length; let prev=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){ const cur=[i]; for(let j=1;j<=n;j++) cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1)); prev=cur; }
  return prev[n];
}
/** מסמן אוטומטית את האותיות המבדילות בצ'אנק שאין בו סימון צהוב: מה שבין ההתחלה המשותפת לסוף המשותף. */
function simAutoMark(words){
  const ws=words.map(w=>w.en.toLowerCase()), minL=Math.min(...ws.map(w=>w.length));
  let p=0; while(p<minL-1 && ws.every(w=>w[p]===ws[0][p])) p++;
  let s=0; while(s<minL-p-1 && ws.every(w=>w[w.length-1-s]===ws[0][ws[0].length-1-s])) s++;
  words.forEach(w=>{ const mid=w.en.slice(p,w.en.length-s); w.mk = mid ? w.en.slice(0,p)+"["+mid+"]"+w.en.slice(w.en.length-s) : w.en; });
}
/** מחלק שורות לצ'אנקים לפי דמיון בכתיב (כשאין בקובץ קווים עבים). */
function simGuessChunks(rows){
  const out=[];
  rows.forEach(r=>{ const cur=out[out.length-1], w=r.en.toLowerCase();
    if(cur && cur.some(x=>simLev(x.en.toLowerCase(),w)<=3)) cur.push(r); else out.push([r]); });
  return out;
}
/** מזהה קבוע לצ'אנק: המילים באותיות קטנות, ממוינות. כך אפשר לזכור בחירות גם אחרי העלאה מחדש. */
const simChunkId=words=>words.map(w=>w.en.toLowerCase()).sort().join("-");

/** קורא קובץ וורד ומחזיר {chunks:[{id,words:[{en,he,mk}]}], guessed}. זורק שגיאה אם הקובץ לא מתאים. */
async function simParseDocx(file){
  const xml=await simZipText(await file.arrayBuffer(),"word/document.xml");
  const doc=new DOMParser().parseFromString(xml,"application/xml");
  const rows=[];
  simAll(doc.documentElement,"tr").forEach(tr=>{
    const tcs=simKids(tr,"tc"); if(tcs.length<2) return;
    const mk=simCellMarked(tcs[0]), en=mk.replace(/[\[\]]/g,""), he=simCellText(tcs[1]);
    if(!/^[A-Za-z][A-Za-z' -]*$/.test(en) || !he) return;   // שורת כותרת, שורה ריקה או שורה שאינה מילה
    rows.push({en,he,mk:mk===en?"":mk,thick:simThickTop(tcs[0])});
  });
  if(!rows.length) throw new Error("no-words");
  const thick=rows.filter((r,i)=>i>0&&r.thick).length;
  const guessed = !(thick>=1 || rows.length<=6);
  let groups=[];
  if(!guessed) rows.forEach((r,i)=>{ if(i===0||r.thick) groups.push([]); groups[groups.length-1].push(r); });
  else groups=simGuessChunks(rows);
  const chunks=groups.map(g=>{
    const words=g.map(r=>({en:r.en,he:r.he,mk:r.mk}));
    if(words.length>1 && words.every(w=>!w.mk)) simAutoMark(words);
    words.forEach(w=>{ if(!w.mk) w.mk=w.en; });
    return {id:simChunkId(words),words};
  });
  return {chunks,guessed};
}

