/* 01-sounds.js: צלילים: איך כל אות וצירוף נשמעים, באותיות עבריות.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ============ צלילים: כך כל אות או צירוף נשמעים, באותיות עבריות ============ */
const SOUND = {
  // עיצורים
  b:"ב", c:"ק", d:"ד", f:"פ", g:"ג", h:"ה", j:"ג׳", k:"ק", l:"ל", m:"מ", n:"נ", p:"פּ",
  q:"ק", r:"ר", s:"ס", t:"ט", v:"ו", w:"וו", x:"קס", y:"י", z:"ז",
  // צירופים
  ck:"ק", sh:"ש", ch:"צ׳", tch:"צ׳", th:"ת׳", wh:"וו", ng:"נג", nk:"נק", qu:"קוו", ph:"פ",
  // אות כפולה נשמעת פעם אחת
  gg:"ג", dd:"ד", ll:"ל", ss:"ס", ff:"פ", zz:"ז", tt:"ט", nn:"נ", pp:"פּ", bb:"ב", mm:"מ", rr:"ר",
};
/* מילות עוגן: מילים מוכרות שיש בהן בדיוק את אותו צליל (בעברית אין צליל מדויק) */
// המילה הראשונה תמיד מתחילה בתנועה עצמה: כך הצליל הכי בולט
const ANCHOR = {
  a:["app","happy","Batman"],
  e:["elephant","Netflix","hello"],
  i:["Instagram","TikTok","bingo"],
  o:["office","hot dog","pop"],
  u:["umbrella","fun","lucky"]
};
// הכי קרוב בערבית או בעברית (קירוב בלבד; תלוי במבטא)
const ARABIC = {
  a:"פתחה בהירה שנמשכת קצת לכיוון אֶ, כמו ב-<span class='ar'>كَلب</span>. חיוך רחב.",
  e:"אֶ עברית רגילה. כאן העברית מדויקת.",
  i:"כסרה קצרה, כמו ב-<span class='ar'>بِنت</span>. בין אִ לאֶ, רפויה ולא מתוחה.",
  o:"פתחה <b>עמוקה</b>, כמו אחרי ط או ص: <span class='ar'>طَب</span>, <span class='ar'>صَح</span>. הצליל יוצא מאחור.",
  u:"אַ קצרה ורפויה, כמו \"אַה\" של עייפות. כמעט בלי מאמץ בפה."
};
// הצליל הארוך (e קסומה): התנועה אומרת את השם שלה
const LONG = {a:"game", e:"these", i:"bike", o:"home", u:"cute"};
const CONS = "bcdfghjklmnpqrstvwxz";
function magicIdx(cs){ // מילה עם e קסומה: [מקום התנועה, מקום ה-e השקטה]
  const n=cs.length; if(n<3||cs[n-1]!=="e") return [];
  const j=n-2; if(/^[aeiouy]$/.test(cs[j])) return [];
  return /^[aeiou]$/.test(cs[j-1]||"") ? [j-1,n-1] : [];
}
// סוגי סימון: מה צובעים באדום בכל שלב
const FOCUS = {
 "@v":{set:c=>/^[aeiou]$/.test(c), hl:"[aeiou]"},
 "@dbl":{set:c=>["ll","ss","ff","zz"].includes(c), hl:"(ll|ss|ff|zz)"},
 "@ck":{set:c=>["ck","c","k"].includes(c), hl:"(ck|c|k)"},
 "@ch":{set:c=>c==="ch"||c==="tch", hl:"t?ch"},
 "@th":{set:c=>c==="th"||c==="wh", hl:"(th|wh)"},
 "@ng":{set:c=>["ng","nk","x"].includes(c), hl:"(ng|nk|x)"},
 "@dg":{set:c=>["sh","ch","tch","th","wh","ck","ng","nk","ll","ss","ff","zz"].includes(c), hl:"(tch|sh|ch|th|wh|ck|ng|nk|ll|ss|ff|zz)"},
 "@start":{idx:cs=>{const o=[];for(let i=0;i<cs.length&&!/[aeiouy]/.test(cs[i]);i++)o.push(i);return o.length>=2?o:[];}, hl:"^(sh|th|[bcdfgklmnprstvwz]){2,3}"},
 "@end":{idx:cs=>{const o=[];for(let i=cs.length-1;i>=0&&!/^[aeiou]$/.test(cs[i]);i--)o.push(i);return o.length>=2&&o.every(i=>cs[i].length===1)?o:[];}, hl:"[bdfgklmnprstvxz][bcdfgklmnprstvxz](?=[^a-z]*$)"},
 "@s":{idx:cs=>{const n=cs.length; if(cs[n-1]!=="s"||n<3) return []; if(cs[n-2]==="e"&&["x","s","ss","sh","ch","z"].includes(cs[n-3])) return [n-2,n-1]; return [n-1];}, hl:"((?<=(x|s|sh|ch))es|s)(?=[^a-z]*$)"},
 "@magic":{idx:magicIdx, hl:"[aeiou](?=["+CONS+"]{1,2}e\\b)|(?<=[aeiou]["+CONS+"]{1,2})e\\b"},
 "@none":{set:()=>false, hl:"(?!x)x"},
 "@cg":{idx:cs=>cs.map((c,i)=>(((c==="c"||c==="g")&&/^[eiy]/.test(cs[i+1]||""))||c==="dge")?i:-1).filter(i=>i>=0), hl:"c(?=[eiy])|g(?=[eiy])|dge"},
 "@open":{idx:cs=>(cs.length<=3&&/^[aeiou]$/.test(cs[cs.length-1]))?[cs.length-1]:[], hl:"(?<=^[a-z]{0,2})[aeiou](?=[^a-z]*$)"},
 "@ed":{idx:cs=>{const n=cs.length; return (n>3&&cs[n-2]==="e"&&cs[n-1]==="d")?[n-2,n-1]:[];}, hl:"ed(?=[^a-z]*$)"},
 "@ing":{idx:cs=>{const n=cs.length; return (n>2&&cs[n-2]==="i"&&cs[n-1]==="ng")?[n-2,n-1]:[];}, hl:"ing(?=[^a-z]*$)"},
 "@le":{idx:cs=>{const n=cs.length; return (n>2&&cs[n-2]==="l"&&cs[n-1]==="e")?[n-2,n-1]:[];}, hl:"le(?=[^a-z]*$)"},
 "@er":{idx:cs=>{const n=cs.length; if(cs[n-1]==="er") return [n-1]; if(n>3&&cs[n-3]==="e"&&cs[n-2]==="s"&&cs[n-1]==="t") return [n-3,n-2,n-1]; return [];}, hl:"(er|est)(?=[^a-z]*$)"},
 "@pre":{idx:cs=>((cs[0]==="u"&&cs[1]==="n")||(cs[0]==="r"&&cs[1]==="e"))?[0,1]:[], hl:"^(un|re)"},
 "@suf":{idx:cs=>sufIdx(cs,/(ful|less|ness|ly)$/), hl:"(ful|less|ness|ly)(?=[^a-z]*$)"},
 "@dbl2":{set:c=>["tt","nn","mm","pp","gg","dd","bb"].includes(c), hl:"(tt|nn|mm|pp|gg|dd|bb)"},
 "@wa":{idx:cs=>cs.map((c,i)=>((c==="a"||c==="or")&&cs[i-1]==="w")?i:-1).filter(i=>i>=0), hl:"(?<=w)(a|or)"}
};
FOCUS["@blend"]={idx:cs=>[...new Set(FOCUS["@start"].idx(cs).concat(FOCUS["@end"].idx(cs)))], hl:FOCUS["@start"].hl+"|"+FOCUS["@end"].hl};
FOCUS["@long"]={idx:cs=>{const m=magicIdx(cs); if(m.length) return m; const n=cs.length; return (cs[n-1]==="y"||(n<=3&&/^[aeiou]$/.test(cs[n-1])))?[n-1]:[];}, hl:FOCUS["@magic"].hl+"|y(?=[^a-z]*$)"};
FOCUS["@sfx"]={idx:cs=>[...new Set(["@ed","@ing","@er","@le","@pre","@suf"].flatMap(k=>FOCUS[k].idx(cs)))], hl:"(ed|ing|er|est|le|ful|less|ness|ly)(?=[^a-z]*$)|^(un|re)"};
// אילו חלקים במילה מכסים את הסיומת (לפי אותיות)
function sufIdx(cs, re){
  const w=cs.join(""), m=w.match(re); if(!m) return [];
  const from=w.length-m[0].length, out=[]; let pos=0;
  cs.forEach((c,i)=>{ if(pos>=from) out.push(i); pos+=c.length; });
  return out;
}
/** מחזיר ביטוי רגולרי שמתאים לצליל של השלב (אחד או כמה), כדי להדגיש אותו בתוך מילה. */
function hlRe(focus){
  if(Array.isArray(focus)) return "("+focus.slice().sort((a,b)=>b.length-a.length).join("|")+")";
  return FOCUS[focus] ? FOCUS[focus].hl : focus;
}
// e בסוף פועל עם ed: איזה צליל? ט, ד או אִד
function edKind(word){ const st=word.slice(0,-2); return /[td]$/.test(st)?"id":/(p|k|s|x|f|sh|ch|ck)$/.test(st)?"t":"d"; }
function anchorWord(w, v){ // מסמן במילת העוגן את הצליל של השלב
  const sp = Array.isArray(v) || (v && v[0]==="@");
  try{ return w.replace(new RegExp(hlRe(v), sp?"gi":"i"), m=>`<span class="focus">${m}</span>`); }catch(e){ return w; }
}
/** שורת מילות עוגן לצליל v: לכל מילה כפתור שמשמיע אותה ומדגיש בה את הצליל. */
function anchorsRow(v, list){
  list = list || ANCHOR[v]; if(!list) return "";
  return `<div class="row">${list.map(w=>`<button class="opt en" data-act="speak('${w}',0.7)">🔊 ${anchorWord(w,v)}</button>`).join("")}</div>`;
}
const MULTI = ["eigh","ture","tion","sion","igh","tch","dge","air","are","ear","all","alk","alf","alm",
  "ee","ea","ai","ay","oa","oe","ow","ie","oo","ew","ue","ar","or","er","ir","ur","oi","oy","ou","aw","au","ey","kn","wr","mb","gh",
  "ck","sh","ch","th","wh","ng","nk","qu","ph","gg","dd","ll","ss","ff","zz","tt","nn","pp","bb","mm","rr"]; // מחפשים קודם צירופים ארוכים
// איך נשמעים צמדי התנועות והצירופים החדשים
const VT = {ee:"אִיי",ea:"אִיי",ai:"אֵיי",ay:"אֵיי",oa:"אוֹוּ",oe:"אוֹוּ",ow:"אוֹוּ / אָאוּ",ie:"אַיי",igh:"אַיי",eigh:"אֵיי",oo:"אוּ",ew:"אוּ",ue:"אוּ",
  ar:"אָר",or:"אוֹר",er:"אֶר",ir:"אֶר",ur:"אֶר",oi:"אוֹי",oy:"אוֹי",ou:"אָאוּ",aw:"אוֹ",au:"אוֹ",all:"אוֹל",alk:"אוֹק",alf:"אַף",alm:"אָם",
  air:"אֵר",are:"אֵר",ear:"אִיר",ey:"אִי",ture:"צ׳ֶר",tion:"שֶן",sion:"ז׳ֶן",dge:"ג׳",kn:"נ",wr:"ר",mb:"מ",gh:"ג"};
let CUR_L=null; // השלב הפתוח עכשיו (לצלילים מיוחדים של השלב)
/** מפרק מילה לחלקי צליל (אות בודדת או צירוף כמו sh ו-ai) ומחזיר אותם ברשימה. */
function chunk(word){
  const w=word.toLowerCase(), out=[]; let i=0;
  while(i<w.length){
    const m = MULTI.find(g=>w.startsWith(g,i));
    if(m){ out.push(m); i+=m.length; } else { out.push(w[i]); i++; }
  }
  return out;
}
