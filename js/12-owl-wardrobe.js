/* 12-owl-wardrobe.js: הלבשת ינשופי, הארון וגלגל המזל.
   סקריפט רגיל (לא מודול, בלי use strict): חולק היקף גלובלי עם שאר הקבצים. הסדר ב-המסע של ינשופי.html חשוב. */

/* ---- 🎀 להלביש את ינשופי ---- */
/* ינשופי מצויר (SVG), והבגדים מצוירים עליו במקום הנכון: כובע מעל העיניים, משקפיים על העיניים, צעיף מתחת למקור */
function shade(hex,f){ const n=parseInt(hex.slice(1),16); const m=x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f)));
  return "#"+[n>>16,(n>>8)&255,n&255].map(v=>m(v).toString(16).padStart(2,"0")).join(""); }
const OWL_BASE=`
 <path d="M40 80 L33 28 L74 56 Z" fill="#6e4a2c"/><path d="M160 80 L167 28 L126 56 Z" fill="#6e4a2c"/>
 <ellipse cx="36" cy="150" rx="17" ry="40" fill="#6e4a2c" transform="rotate(12 36 150)"/>
 <ellipse cx="164" cy="150" rx="17" ry="40" fill="#6e4a2c" transform="rotate(-12 164 150)"/>
 <ellipse cx="100" cy="132" rx="72" ry="82" fill="#9a6b43"/>
 <ellipse cx="100" cy="170" rx="46" ry="40" fill="#dcbb8c"/>
 <path d="M80 158 q6 7 12 0 M108 158 q6 7 12 0 M92 176 q6 7 12 0 M80 192 q6 7 12 0 M108 192 q6 7 12 0" stroke="#a87a4f" stroke-width="3" fill="none" stroke-linecap="round"/>
 <ellipse cx="100" cy="92" rx="60" ry="42" fill="#ecd6b3"/>
 <circle cx="72" cy="90" r="21" fill="#fff" stroke="#6e4a2c" stroke-width="2"/><circle cx="128" cy="90" r="21" fill="#fff" stroke="#6e4a2c" stroke-width="2"/>
 <circle cx="74" cy="92" r="10" fill="#2b1d12"/><circle cx="126" cy="92" r="10" fill="#2b1d12"/>
 <circle cx="78" cy="87" r="3.5" fill="#fff"/><circle cx="130" cy="87" r="3.5" fill="#fff"/>
 <path d="M91 106 L109 106 L100 124 Z" fill="#f0a030" stroke="#c07818" stroke-width="2" stroke-linejoin="round"/>
 <path d="M80 210 l-7 8 M86 211 v9 M92 210 l7 8 M108 210 l-7 8 M114 211 v9 M120 210 l7 8" stroke="#e8962a" stroke-width="4" stroke-linecap="round"/>`;
const heartP=(x,y)=>`M${x} ${y+24} C${x-42} ${y-4} ${x-20} ${y-34} ${x} ${y-13} C${x+20} ${y-34} ${x+42} ${y-4} ${x} ${y+24} Z`;
const starP=(x,y,R,r)=>"M"+Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;return `${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)}`;}).join(" L")+" Z";
const flowerP=(x,y,s,c)=>[0,1,2,3,4].map(i=>{const a=i*1.2566-1.57;return `<circle cx="${(x+s*Math.cos(a)).toFixed(1)}" cy="${(y+s*Math.sin(a)).toFixed(1)}" r="${s*.95}" fill="${c}"/>`;}).join("")+`<circle cx="${x}" cy="${y}" r="${s*.8}" fill="#f7d23e"/>`;
const SLOTS=[{id:"head",e:"🎩",name:"כובעים"},{id:"eyes",e:"👓",name:"משקפיים"},{id:"neck",e:"🧣",name:"צעיפים ועניבות"},{id:"side",e:"🌸",name:"קישוטים"},{id:"hand",e:"🎈",name:"ביד"}];
const ACC=[
 // כובעים
 {id:"hat",slot:"head",name:"כובע גבוה",cost:20,col:"#333333",draw:(c,d,l)=>`<rect x="66" y="-22" width="68" height="74" rx="7" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="66" y="28" width="68" height="13" fill="${l}"/><rect x="48" y="46" width="104" height="13" rx="6.5" fill="${c}" stroke="${d}" stroke-width="3"/>`},
 {id:"cap",slot:"head",name:"כובע מצחייה",cost:20,col:"#2f6fd0",draw:(c,d,l)=>`<path d="M100 62 L150 60 Q186 62 190 72 Q150 76 100 68 Z" fill="${d}"/><path d="M50 62 Q50 6 100 6 Q150 6 150 62 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M100 8 V60 M75 14 Q68 36 70 60 M125 14 Q132 36 130 60" stroke="${d}" stroke-width="2" fill="none"/><circle cx="100" cy="7" r="6" fill="${d}"/>`},
 {id:"beanie",slot:"head",name:"כובע צמר",cost:22,col:"#d93a3a",draw:(c,d,l)=>`<path d="M46 60 Q46 -8 100 -8 Q154 -8 154 60 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M62 20 H138 M52 40 H148" stroke="${l}" stroke-width="7"/><rect x="40" y="46" width="120" height="20" rx="10" fill="${d}"/><path d="M52 50 v12 M64 50 v12 M76 50 v12 M88 50 v12 M100 50 v12 M112 50 v12 M124 50 v12 M136 50 v12 M148 50 v12" stroke="${c}" stroke-width="3"/><circle cx="100" cy="-16" r="16" fill="${l}" stroke="${d}" stroke-width="2"/>`},
 {id:"grad",slot:"head",name:"כובע חכמים",cost:40,col:"#333333",draw:(c,d,l)=>`<path d="M60 62 Q60 26 100 26 Q140 26 140 62 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M100 4 L176 24 L100 44 L24 24 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M100 24 L162 28 L162 58" stroke="#f2c230" stroke-width="3" fill="none"/><path d="M156 56 L168 56 L170 74 L154 74 Z" fill="#f2c230"/><circle cx="100" cy="24" r="5" fill="#f2c230"/>`},
 {id:"crown",slot:"head",name:"כתר",cost:60,col:"#d4a72c",draw:(c,d,l)=>`<path d="M52 62 L50 16 L73 38 L86 2 L100 32 L114 2 L127 38 L150 16 L148 62 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><rect x="52" y="50" width="96" height="12" fill="${d}"/><circle cx="50" cy="14" r="6" fill="${l}"/><circle cx="86" cy="2" r="6" fill="${l}"/><circle cx="114" cy="2" r="6" fill="${l}"/><circle cx="150" cy="14" r="6" fill="${l}"/><circle cx="76" cy="44" r="6" fill="#d93a3a"/><circle cx="100" cy="42" r="7" fill="#2f6fd0"/><circle cx="124" cy="44" r="6" fill="#2e9e5a"/>`},
 {id:"party",slot:"head",name:"כובע מסיבה",cost:18,col:"#8a52c9",draw:(c,d,l)=>`<path d="M62 62 L138 62 L100 -44 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="92" cy="30" r="6" fill="${l}"/><circle cx="110" cy="6" r="5" fill="${l}"/><circle cx="114" cy="44" r="6" fill="${l}"/><circle cx="96" cy="-14" r="4" fill="${l}"/><path d="M62 62 L72 52 L82 62 L92 52 L102 62 L112 52 L122 62 L132 52 L138 62" stroke="${l}" stroke-width="4" fill="none"/><circle cx="100" cy="-48" r="11" fill="#f7d23e"/>`},
 {id:"beret",slot:"head",name:"ברט של צייר",cost:22,col:"#d93a3a",draw:(c,d,l)=>`<ellipse cx="92" cy="44" rx="66" ry="22" fill="${c}" stroke="${d}" stroke-width="3" transform="rotate(-9 92 44)"/><path d="M50 58 Q100 70 150 50" stroke="${d}" stroke-width="5" fill="none"/><rect x="94" y="14" width="8" height="12" rx="3" fill="${d}"/>`},
 {id:"sunhat",slot:"head",name:"כובע קש לקיץ",cost:24,col:"#e3c27a",draw:(c,d,l)=>`<ellipse cx="100" cy="56" rx="94" ry="18" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M58 56 Q58 4 100 4 Q142 4 142 56 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M58 46 Q100 54 142 46 L142 56 Q100 64 58 56 Z" fill="#d93a3a"/>${flowerP(132,44,7,"#f07bb0")}`},
 {id:"wreath",slot:"head",name:"זר פרחים",cost:26,col:"#f07bb0",draw:(c,d,l)=>`<path d="M44 62 Q100 36 156 62" stroke="#3e8e4f" stroke-width="7" fill="none"/>${flowerP(48,58,8,c)}${flowerP(72,48,8,l)}${flowerP(100,44,9,c)}${flowerP(128,48,8,l)}${flowerP(152,58,8,c)}`},
 // משקפיים
 {id:"glasses",slot:"eyes",name:"משקפי קריאה",cost:15,col:"#6e4a2c",draw:(c)=>`<g fill="none" stroke="${c}" stroke-width="5"><circle cx="72" cy="90" r="25"/><circle cx="128" cy="90" r="25"/><path d="M97 86 Q100 80 103 86"/><path d="M47 84 L32 78 M153 84 L168 78" stroke-linecap="round"/></g>`},
 {id:"sung",slot:"eyes",name:"משקפי שמש",cost:20,col:"#d93a3a",draw:(c)=>`<g stroke="${c}" stroke-width="5"><rect x="44" y="70" width="54" height="38" rx="14" fill="#1d2b3a" fill-opacity=".85"/><rect x="102" y="70" width="54" height="38" rx="14" fill="#1d2b3a" fill-opacity=".85"/><path d="M98 82 H102 M44 80 L30 74 M156 80 L170 74" fill="none" stroke-linecap="round"/></g><path d="M54 78 L66 78 M112 78 L124 78" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`},
 {id:"heartg",slot:"eyes",name:"משקפי לב",cost:20,col:"#f07bb0",draw:(c)=>`<g stroke="${c}" stroke-width="5" fill="${c}" fill-opacity=".28" stroke-linejoin="round"><path d="${heartP(72,90)}"/><path d="${heartP(128,90)}"/></g><path d="M96 84 H104 M42 82 L30 76 M158 82 L170 76" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`},
 {id:"starg",slot:"eyes",name:"משקפי כוכב",cost:22,col:"#f2c230",draw:(c)=>`<g stroke="${shade(c,-.25)}" stroke-width="4" fill="${c}" fill-opacity=".35" stroke-linejoin="round"><path d="${starP(72,90,34,17)}"/><path d="${starP(128,90,34,17)}"/></g>`},
 // צעיפים ועניבות
 {id:"scarf",slot:"neck",name:"צעיף",cost:25,col:"#2e9e5a",draw:(c,d,l)=>`<path d="M126 146 L150 140 L158 198 L134 202 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M130 168 L154 164 M132 184 L156 180" stroke="${l}" stroke-width="6"/><path d="M136 202 v10 M143 201 v10 M150 200 v10 M157 199 v10" stroke="${d}" stroke-width="3"/><path d="M33 124 Q100 152 167 124 L169 144 Q100 172 31 144 Z" fill="${c}" stroke="${d}" stroke-width="3"/><path d="M62 132 L60 152 M100 140 L100 160 M138 132 L140 152" stroke="${l}" stroke-width="7"/>`},
 {id:"bow",slot:"neck",name:"פפיון",cost:10,col:"#d93a3a",draw:(c,d,l)=>`<path d="M100 140 L70 124 L70 158 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M100 140 L130 124 L130 158 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="134" r="3" fill="${l}"/><circle cx="80" cy="148" r="3" fill="${l}"/><circle cx="120" cy="134" r="3" fill="${l}"/><circle cx="120" cy="148" r="3" fill="${l}"/><rect x="92" y="132" width="16" height="16" rx="5" fill="${d}"/>`},
 {id:"pearls",slot:"neck",name:"שרשרת",cost:24,col:"#f4f1ea",draw:(c,d)=>Array.from({length:11},(_,i)=>{const x=52+i*9.6,y=132+24*(1-((x-100)/48)**2);return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${c}" stroke="${shade(c,-.35)}" stroke-width="1.5"/>`;}).join("")+`<path d="${heartP(100,164)}" fill="#d93a3a" transform="translate(100 166) scale(.45) translate(-100 -166)"/>`},
 {id:"bandana",slot:"neck",name:"מטפחת",cost:18,col:"#2f6fd0",draw:(c,d,l)=>`<path d="M36 126 Q100 148 164 126 L100 196 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="148" r="4" fill="#fff"/><circle cx="120" cy="148" r="4" fill="#fff"/><circle cx="100" cy="160" r="4" fill="#fff"/><circle cx="92" cy="178" r="4" fill="#fff"/><circle cx="108" cy="178" r="4" fill="#fff"/><circle cx="64" cy="140" r="4" fill="#fff"/><circle cx="136" cy="140" r="4" fill="#fff"/>`},
 // קישוטים
 {id:"flower",slot:"side",name:"פרח ליד האוזן",cost:8,col:"#f07bb0",draw:(c)=>flowerP(164,64,10,c)},
 {id:"hairbow",slot:"side",name:"סרט לראש",cost:12,col:"#f07bb0",draw:(c,d)=>`<path d="M40 60 L18 46 L20 76 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><path d="M40 60 L62 46 L60 76 Z" fill="${c}" stroke="${d}" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="61" r="7" fill="${d}"/>`},
 {id:"blush",slot:"side",name:"לחיים ורודות",cost:6,col:"#f07bb0",draw:(c)=>`<ellipse cx="50" cy="114" rx="12" ry="7" fill="${c}" opacity=".55"/><ellipse cx="150" cy="114" rx="12" ry="7" fill="${c}" opacity=".55"/>`},
 // ביד
 {id:"book",slot:"hand",name:"ספר",cost:15,col:"#2f6fd0",draw:(c,d)=>`<rect x="62" y="156" width="76" height="50" rx="5" fill="${c}" stroke="${d}" stroke-width="3"/><rect x="68" y="162" width="64" height="38" rx="3" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><text x="100" y="188" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle" font-family="Arial" direction="ltr">ABC</text><ellipse cx="62" cy="176" rx="11" ry="16" fill="#6e4a2c"/><ellipse cx="138" cy="176" rx="11" ry="16" fill="#6e4a2c"/>`},
 {id:"balloon",slot:"hand",name:"בלון",cost:12,col:"#d93a3a",draw:(c,d,l)=>`<path d="M170 150 Q190 100 180 44" stroke="#555" stroke-width="2.5" fill="none"/><ellipse cx="180" cy="12" rx="26" ry="32" fill="${c}" stroke="${d}" stroke-width="2"/><path d="M175 44 L185 44 L180 37 Z" fill="${d}"/><ellipse cx="170" cy="0" rx="6" ry="10" fill="${l}" opacity=".8"/>`},
 {id:"icecream",slot:"hand",name:"גלידה",cost:14,col:"#f07bb0",draw:(c,d)=>`<path d="M158 150 L184 150 L171 190 Z" fill="#e2b56b" stroke="#b07f35" stroke-width="2.5" stroke-linejoin="round"/><path d="M162 158 L180 168 M178 156 L164 170" stroke="#b07f35" stroke-width="2"/><circle cx="171" cy="140" r="16" fill="${c}" stroke="${d}" stroke-width="2"/><circle cx="171" cy="122" r="5" fill="#d93a3a"/>`}
];
const COLORS=[{id:"red",c:"#d93a3a",name:"אדום"},{id:"blue",c:"#2f6fd0",name:"כחול"},{id:"green",c:"#2e9e5a",name:"ירוק"},{id:"yellow",c:"#f2c230",name:"צהוב"},
 {id:"pink",c:"#f07bb0",name:"ורוד"},{id:"purple",c:"#8a52c9",name:"סגול"},{id:"orange",c:"#f08a24",name:"כתום"},{id:"teal",c:"#1fa3a3",name:"טורקיז"},
 {id:"sky",c:"#7cc4ef",name:"תכלת"},{id:"black",c:"#333333",name:"שחור"},{id:"white",c:"#f4f1ea",name:"לבן"},{id:"gold",c:"#d4a72c",name:"זהב"}];
const COLOR_COST=6;
/** מחזיר את הלבוש של ינשופי ומכין את מבני האחסון שלו אם חסרים. */
function outfit(){
  if(!save.outfit){ save.outfit={}; const a=ACC.find(x=>x.id===save.wear); if(a) save.outfit[a.slot]=a.id; }
  save.colors=save.colors||[]; save.itemCol=save.itemCol||{}; save.owned=save.owned||[];
  return save.outfit;
}
/** הצבע הנוכחי של פריט a: הצבע שנבחר לו, או צבע ברירת המחדל. */
function colOf(a){ const cid=(save.itemCol||{})[a.id]; const k=COLORS.find(x=>x.id===cid); return k?k.c:a.col; }
/** מצייר את ינשופי כ-SVG עם הלבוש of (opt.col מחליף צבעים לצורך מדידה). */
function owlSVG(of,opt){
  opt=opt||{}; of=of||{}; const p={};
  SLOTS.forEach(s=>{ const a=ACC.find(x=>x.id===of[s.id]); if(a){ const c=(opt.col&&opt.col[a.id])||colOf(a); p[s.id]=a.draw(c,shade(c,-.32),shade(c,.5)); } });
  return `<svg class="owlsvg" viewBox="-15 -72 230 294" style="width:${opt.w||"1.25em"};height:auto" role="img" aria-label="ינשופי">${OWL_BASE}${p.neck||""}${p.hand||""}${p.eyes||""}${p.head||""}${p.side||""}</svg>`;
}
/** ינשופי לתצוגה: בשלב הביצה, כשעוד לא לבוש, מציג את הביצה, אחרת את הציור המלא. */
function petHTML(e){ const of=outfit(); const dressed=Object.values(of).some(Boolean); return (e==="🥚"&&!dressed)?e:owlSVG(of); }

/* ---- 🚪 הארון של ינשופי ---- */
let WARD={tab:"closet",slot:"head",tryItem:null,tryCol:null};
/** פותח את החנות (שהיא אותו מסך של הארון). */
function showShop(said){ showWardrobe(said); }
/** מצייר את הארון: מראה, לשוניות, פריטים לקנייה והלבשה. */
function showWardrobe(said){
  const of=outfit(), own=new Set(save.owned), w=save.wallet||0, sl=SLOTS.find(s=>s.id===WARD.slot);
  // מה רואים במראה: מה שלובש, ועוד מה שמודדים עכשיו
  const view={...of}, colOver={};
  if(WARD.tryItem){ const t=ACC.find(a=>a.id===WARD.tryItem); view[t.slot]=t.id; }
  const curId=view[WARD.slot], cur=ACC.find(a=>a.id===curId);
  if(WARD.tryCol&&cur) colOver[cur.id]=COLORS.find(k=>k.id===WARD.tryCol).c;
  const tile=(a,label,cls,click)=>`<button class="wtile ${cls}" data-act="${act(click)}">${owlSVG({[a.slot]:a.id},{w:"96px"})}<b>${a.name}</b><span>${label}</span></button>`;
  let body="";
  if(WARD.tab==="closet"){
    const items=ACC.filter(a=>a.slot===WARD.slot&&own.has(a.id));
    body = items.length
      ? `<div class="wgrid">${items.map(a=>tile(a, of[a.slot]===a.id?"✓ עליו עכשיו<br>(לחיצה: להוריד)":"ללבוש", of[a.slot]===a.id?"on":"", ()=>wearItem(a.id))).join("")}</div>`
      : `<p style="font-size:1.15em">עוד אין בארון ${sl.name}. אפשר לקנות בחנות 🛍️</p><button class="btn" data-act="${act(()=>{WARD.tab='shop';showWardrobe()})}">🛍️ לחנות</button>`;
    const worn=ACC.find(a=>a.id===of[WARD.slot]);
    if(worn){
      const mine=COLORS.filter(k=>save.colors.includes(k.id)), sel=save.itemCol[worn.id]||"";
      body+=`<h3>🎨 באיזה צבע ${worn.name}?</h3><div class="chips">
        <button class="chipb ${!sel?"on":""}" data-act="setCol('${worn.id}','')"><span class="dot" style="background:${worn.col}"></span>מקורי</button>
        ${mine.map(k=>`<button class="chipb ${sel===k.id?"on":""}" data-act="setCol('${worn.id}','${k.id}')"><span class="dot" style="background:${k.c}"></span>${k.name}</button>`).join("")}</div>
        ${mine.length<COLORS.length?`<p class="hint" style="font-size:1em">עוד צבעים אפשר לקנות בחנות 🛍️, וכל צבע שקונים מתאים לכל הבגדים.</p>`:""}`;
    }
  } else {
    const items=ACC.filter(a=>a.slot===WARD.slot);
    body=`<div class="wgrid">${items.map(a=>own.has(a.id)?tile(a,"✓ כבר בארון","on",()=>{WARD.tab='closet';wearItem(a.id)})
      :tile(a,`🌰 ${a.cost} · למדוד`, (WARD.tryItem===a.id?"try":"")+(w<a.cost?" poor":""), ()=>tryOn(a.id))).join("")}</div>`;
    const notMine=COLORS.filter(k=>!save.colors.includes(k.id));
    body+=`<h3>🎨 צבעים לקנות · 🌰 ${COLOR_COST} לכל צבע</h3>
      ${notMine.length?`<p style="margin:4px">${cur?`לחיצה על צבע מודדת אותו על ${cur.name}.`:`צבע שקונים מתאים לכל הבגדים.`}</p>
      <div class="chips">${notMine.map(k=>`<button class="chipb ${WARD.tryCol===k.id?"on":""}" data-act="tryColor('${k.id}')"><span class="dot" style="background:${k.c}"></span>${k.name}</button>`).join("")}</div>`
      :`<p>יש לך כבר את כל הצבעים! 🌈</p>`}`;
  }
  // פס מדידה: מה מודדים ומה המחיר
  let tryBar="";
  if(WARD.tab==="shop"&&WARD.tryItem){ const t=ACC.find(a=>a.id===WARD.tryItem);
    tryBar=`<div class="trybar">מודדים: <b>${t.name}</b> · 🌰 ${t.cost}<div class="row" style="margin-top:8px"><button class="btn" data-act="buyItem('${t.id}')">לקנות 🌰 ${t.cost}</button><button class="btn ghost" data-act="${act(()=>{WARD.tryItem=null;showWardrobe()})}">לא עכשיו</button></div></div>`; }
  else if(WARD.tab==="shop"&&WARD.tryCol){ const k=COLORS.find(x=>x.id===WARD.tryCol);
    tryBar=`<div class="trybar">מודדים צבע: <b>${k.name}</b> · 🌰 ${COLOR_COST}<div class="row" style="margin-top:8px"><button class="btn" data-act="buyColor('${k.id}')">לקנות 🌰 ${COLOR_COST}</button><button class="btn ghost" data-act="${act(()=>{WARD.tryCol=null;showWardrobe()})}">לא עכשיו</button></div></div>`; }
  $app.innerHTML=`<div class="card" style="text-align:center">
    <div class="mirror">${owlSVG(view,{w:"230px",col:colOver})}</div>
    ${owlSay(said||(WARD.tab==="closet"?"זה הארון שלי! 🚪 כל מה שקנית מחכה כאן. אפשר להלביש, להוריד ולהחליף צבעים כמה שרוצים.":"ברוכה הבאה לחנות 🛍️ לחיצה על בגד מודדת אותו עליי, ואז מחליטים אם לקנות."))}
    <div class="wtabs"><button class="wtab big ${WARD.tab==="closet"?"on":""}" data-act="${act(()=>{WARD.tab='closet';WARD.tryItem=null;WARD.tryCol=null;showWardrobe()})}">🚪 הארון שלי</button>
      <button class="wtab big ${WARD.tab==="shop"?"on":""}" data-act="${act(()=>{WARD.tab='shop';showWardrobe()})}">🛍️ חנות · יש לך 🌰 ${w}</button></div>
    ${tryBar}
    <div class="wtabs">${SLOTS.map(s=>`<button class="wtab ${WARD.slot===s.id?"on":""}" data-act="${act((p0)=>{WARD.slot=p0;WARD.tryCol=null;showWardrobe()}, s.id)}">${s.e} ${s.name}</button>`).join("")}</div>
    ${body}
    <div class="row" style="margin-top:14px">${save.owned.length?`<button class="btn alt" data-act="randomOutfit()">🎲 הפתעה מהארון</button>`:""}
      ${Object.values(of).some(Boolean)?`<button class="btn ghost" data-act="${act(()=>{save.outfit={};persist();showWardrobe('הורדתי הכול. ככה אני נראה בלי כלום 🦉')})}">להוריד הכול</button>`:""}
      <button class="btn alt" data-act="showNest()">🍪 לקן</button><button class="btn" data-act="goMap()">🗺️ מפה</button></div></div>`;
}
/** מלביש או מסיר פריט id. */
function wearItem(id){
  const a=ACC.find(x=>x.id===id), of=outfit(); WARD.tryItem=null; WARD.tryCol=null;
  if(of[a.slot]===id){ delete of[a.slot]; persist(); showWardrobe(`הורדתי את ${a.name}.`); return; }
  of[a.slot]=id; persist(); tone(SFX.ok||SFX.gift); showWardrobe(`${a.name}! איך אני נראה? 😊`);
}
/** קובע צבע cid לפריט id (או מבטל אותו). */
function setCol(id,cid){ outfit(); if(cid) save.itemCol[id]=cid; else delete save.itemCol[id]; persist(); showWardrobe(); }
/** מודד פריט id בלי לקנות, ומראה אותו במראה. */
function tryOn(id){ WARD.tryItem=(WARD.tryItem===id?null:id); const a=ACC.find(x=>x.id===id); if(WARD.tryItem) WARD.slot=a.slot; showWardrobe(WARD.tryItem?`מודדים ${a.name}... מה דעתך?`:null); window.scrollTo(0,0); }
/** מודד צבע cid על הפריט הנוכחי בלי לקנות. */
function tryColor(cid){ WARD.tryItem=WARD.tryItem; WARD.tryCol=(WARD.tryCol===cid?null:cid); showWardrobe(); window.scrollTo(0,0); }
/** קונה פריט id בבלוטים, אם יש מספיק בארנק. */
function buyItem(id){
  const a=ACC.find(x=>x.id===id), of=outfit();
  if((save.wallet||0)<a.cost){ tone(SFX.no); showWardrobe(`חסרים עוד ${a.cost-(save.wallet||0)} בלוטים. כל מילה שקוראים מביאה בלוט 🌰`); return; }
  save.wallet-=a.cost; save.owned.push(id); of[a.slot]=id; WARD.tryItem=null; persist(); tone(SFX.gift); confetti();
  showWardrobe(`תודה! ${a.name} כבר עליי, ונשמר גם בארון 🚪`);
}
/** קונה צבע cid בבלוטים, אם יש מספיק בארנק. */
function buyColor(cid){
  const k=COLORS.find(x=>x.id===cid), of=outfit();
  if((save.wallet||0)<COLOR_COST){ tone(SFX.no); showWardrobe(`חסרים עוד ${COLOR_COST-(save.wallet||0)} בלוטים לצבע הזה 🌰`); return; }
  save.wallet-=COLOR_COST; save.colors.push(cid); WARD.tryCol=null;
  const cur=ACC.find(a=>a.id===of[WARD.slot]); if(cur) save.itemCol[cur.id]=cid;
  persist(); tone(SFX.gift); confetti(); showWardrobe(`צבע חדש: ${k.name}! עכשיו אפשר לצבוע בו כל בגד בארון 🎨`);
}
/** מלביש את ינשופי בהרכב אקראי מהפריטים שיש לה. */
function randomOutfit(){
  const of=outfit(); save.outfit={};
  SLOTS.forEach(s=>{ const mine=ACC.filter(a=>a.slot===s.id&&save.owned.includes(a.id)); if(mine.length&&Math.random()<.8) save.outfit[s.id]=mine[Math.floor(Math.random()*mine.length)].id; });
  persist(); showWardrobe("טא-דאם! 🎲 מה דעתך על הלוק הזה?");
}

/* ---- 🎡 גלגל המזל היומי ---- */
const WHEEL=[{e:"🌰",t:"3 בלוטים",f:()=>{save.wallet=(save.wallet||0)+3;}},{e:"⭐",t:"2 כוכבים",f:()=>earn(2,true)},{e:"🌰",t:"5 בלוטים",f:()=>{save.wallet=(save.wallet||0)+5;}},
 {e:"🎁",t:"מדבקה",f:()=>giveSticker(true)},{e:"🍃",t:"4 בלוטים",f:()=>{save.wallet=(save.wallet||0)+4;}},{e:"🌰",t:"10 בלוטים",f:()=>{save.wallet=(save.wallet||0)+10;}}];
const wheelReady=()=>save.wheelDay!==todayStr();
/** מציג את גלגל המזל היומי. */
function showWheel(){
  $app.innerHTML=`<div class="card" style="text-align:center">${owlSay(wheelReady()?"🎡 <b>גלגל המזל של היום!</b> פעם ביום מסובבים ומקבלים הפתעה. כל הפרסים טובים.":"כבר סובבת היום 🙂 הגלגל מחכה לך מחר. כל יום שחוזרים, יש הפתעה.")}
    <div class="wheel" style="margin-top:16px">${WHEEL.map((p,i)=>`<div id="wh${i}"><span class="e">${p.e}</span>${p.t}</div>`).join("")}</div>
    <div class="row">${wheelReady()?`<button class="btn" id="spinb" data-act="spinWheel()">🎡 לסובב!</button>`:""}<button class="btn alt" data-act="showGames()">🎪 לגן המשחקים</button></div>
    <div class="msg" id="msg"></div></div>`;
}
/** מסובב את הגלגל (פעם ביום) ונותן את הפרס שיצא. */
function spinWheel(){
  if(!wheelReady()) return; save.wheelDay=todayStr(); persist();
  document.getElementById("spinb").disabled=true;
  const win=Math.floor(Math.random()*WHEEL.length), total=WHEEL.length*3+win; let k=0, delay=60;
  const step=()=>{ const cell=document.getElementById("wh"+(k%WHEEL.length));
    if(cell){ document.querySelectorAll(".wheel div").forEach(d=>d.classList.remove("lit")); cell.classList.add("lit"); tone([[700,0,.03]]); }
    else k=total;   // עזבו את המסך באמצע הסיבוב: מדלגים על האנימציה, והפרס עדיין ניתן
    if(k>=total){ WHEEL[win].f(); persist(); tone(SFX.gift); confetti(); setMsg(`זכית ב: ${WHEEL[win].e} ${WHEEL[win].t}! 🎉`,"good"); return; }
    k++; delay*=1.09; setTimeout(step,delay); };
  step();
}

// עוד שאלות לפינה של טולי, על החוקים של השלבים החדשים
RULE_QS.push(
 {q:"במילה <bdi>bell</bdi>, כמה פעמים שומעים ל?",o:["פעם אחת","פעמיים"],a:0,say:"bell",x:"<b>ll</b> היא ל אחת. במילים קצרות f, l, s, z מוכפלות בסוף: hill, kiss, off, buzz."},
 {q:"במילה <bdi>catch</bdi>, האם שומעים את ה-t?",o:["לא, tch = צ׳","כן, ט ואז צ׳"],a:0,say:"catch",x:"ב-<b>tch</b> ה-t שקטה. שומעים רק צ׳: catch, match, itch."},
 {q:"איך קוראים נכון את <bdi>stop</bdi>?",o:["s ו-t צמודות, בלי תנועה","אִסְטוֹפּ"],a:0,say:"stop",x:"בצירוף בהתחלה <b>אין תנועה</b> בין העיצורים. דוברי עברית וערבית נוטים להוסיף אִ או אֶ."},
 {q:"איך נשמעת ה-s במילה <bdi>dogs</bdi>?",o:["ז","ס"],a:0,say:"dogs",x:"אחרי צליל קולי כמו g, ה-s נשמעת <b>ז</b>: dogs, beds. אחרי t, p, k היא <b>ס</b>: cats, cups."},
 {q:"מה ההבדל בין <bdi>cub</bdi> לבין <bdi>cube</bdi>?",o:["ה-e הקסומה הופכת את u לארוכה: יוּ","אין הבדל"],a:0,say:"cub, cube",x:"cub = \"קַבּ\" (גור). cube = \"קְיוּבּ\" (קובייה). e אחת שקטה משנה את כל המילה."},
 {q:"במילה <bdi>boxes</bdi>, כמה הברות יש?",o:["שתיים: box-es","אחת"],a:0,say:"boxes",x:"אחרי x, s, sh, ch מוסיפים <b>es</b>, וזו הברה נוספת: box-es, dish-es."},
 {q:"במילה <bdi>this</bdi>, איפה הלשון?",o:["בין השיניים","מאחורי השיניים, כמו ד"],a:0,say:"this",x:"ב-<b>th</b> הלשון יוצאת קצת <b>בין השיניים</b>. ב-this, עם קול, כמו ذ בערבית."},
 {q:"איך נשמעת <bdi>kite</bdi>?",o:["קַייט, עם i ארוכה","קִיט, עם i קצרה"],a:0,say:"kite",x:"ה-e הקסומה הופכת את ה-i לארוכה: kit ← kite."},
 {q:"במילה <bdi>hot</bdi>, ה-o נשמעת כמו...",o:["אָ עמוקה, הפה פתוח","אוֹ עברית"],a:0,say:"hot",x:"o קצרה היא <b>אָ עמוקה</b>, כמו ב-office. הפה פתוח למטה, כמו אצל רופא."},
 {q:"במילה <bdi>cup</bdi>, ה-u נשמעת כמו...",o:["אַ קצרה ורפויה","אוּ"],a:0,say:"cup",x:"u קצרה היא <b>אַ רפויה</b>, כמו ב-umbrella. cup = \"קַאפּ\"."},
 {q:"כמה צלילים יש במילה <bdi>ship</bdi>?",o:["שלושה: sh, i, p","ארבעה"],a:0,say:"ship",x:"4 אותיות אבל <b>3 צלילים</b>, כי sh הוא צליל אחד."},
 {q:"כמה צלילים יש במילה <bdi>duck</bdi>?",o:["שלושה: d, u, ck","ארבעה"],a:0,say:"duck",x:"ck היא ק אחת, ולכן יש <b>3 צלילים</b>: ד, אַ, ק."},
 {q:"איזו מילה מתחרזת עם <bdi>cat</bdi>?",o:["hat","cut","cot"],a:0,say:"cat, hat",x:"מילים מתחרזות כשיש להן <b>אותה תנועה ואותו סוף</b>: cat, hat, bat, mat."},
 {q:"איזו מילה מתחרזת עם <bdi>pen</bdi>?",o:["ten","pan","pin"],a:0,say:"pen, ten",x:"pen ו-ten: אותה e, אותו סוף. pan ו-pin רק נראות דומות."},
 {q:"איזו מילה מתחרזת עם <bdi>pig</bdi>?",o:["big","bag","peg"],a:0,say:"pig, big",x:"pig ו-big: אותה i ואותה g בסוף."},
 {q:"איזו מילה מתחרזת עם <bdi>sun</bdi>?",o:["fun","fan","fin"],a:0,say:"sun, fun",x:"sun ו-fun: אותה u, כמו ב-umbrella."},
 {q:"איזו תנועה יש באמצע של <bdi>bed</bdi>?",o:["e","a","i"],a:0,say:"bed",x:"bed = מיטה, עם e כמו ב-elephant. bad = רע, עם a. bid = הצעה, עם i."},
 {q:"איזו תנועה יש באמצע של <bdi>hut</bdi>?",o:["u","a","o"],a:0,say:"hut",x:"hut = בקתה, עם u כמו ב-umbrella."},
 {q:"מה ההבדל בין <bdi>ship</bdi> לבין <bdi>chip</bdi>?",o:["ש מול צ׳","אין הבדל"],a:0,say:"ship, chip",x:"sh = ש (ספינה), ch = צ׳ (צ׳יפס). אות אחת משנה את כל המילה."},
 {q:"במילה <bdi>white</bdi>, איך נשמעת ה-wh?",o:["וו, כמו w","ו ואחריה ה"],a:0,say:"white",x:"<b>wh</b> נשמעת בדיוק כמו w: when, which, white. את ה-h כמעט לא שומעים."},
 {q:"במילה <bdi>hand</bdi>, מה שומעים בסוף?",o:["גם נ וגם ד","רק נ"],a:0,say:"hand",x:"בצירוף בסוף אומרים את <b>שתי</b> האותיות: ha-n-d. לא לבלוע את ה-d."},
 {q:"מה ההבדל בין <bdi>hop</bdi> לבין <bdi>hope</bdi>?",o:["ב-hope ה-o ארוכה, אוֹוּ","אין הבדל"],a:0,say:"hop, hope",x:"hop = לקפץ, o קצרה ועמוקה. hope = תקווה, ה-e הקסומה הופכת את ה-o לארוכה."}
);
GRAMMAR.push(
 {s:"___ apple",o:["a","an"],a:1,p:"🍎",x:"apple מתחילה בתנועה, לכן <b>an</b> apple."},
 {s:"___ orange",o:["a","an"],a:1,p:"🍊",x:"orange מתחילה בתנועה, לכן <b>an</b> orange."},
 {s:"___ banana",o:["a","an"],a:0,p:"🍌",x:"banana מתחילה בעיצור b, לכן <b>a</b> banana."},
 {s:"___ owl",o:["a","an"],a:1,p:"🦉",x:"owl מתחילה בתנועה, לכן <b>an</b> owl. כמו ינשופי!"},
 {s:"___ bus",o:["a","an"],a:0,p:"🚌",x:"bus מתחילה בעיצור, לכן <b>a</b> bus."},
 {s:"___ elephant",o:["a","an"],a:1,p:"🐘",x:"elephant מתחילה בתנועה, לכן <b>an</b> elephant."},
 {s:"The sun ___ hot.",o:["is","are"],a:0,p:"☀️",x:"שמש <b>אחת</b>, לכן <b>is</b>."},
 {s:"We ___ friends.",o:["am","is","are"],a:2,p:"👭",x:"עם <b>we</b> (אנחנו) תמיד <b>are</b>."},
 {s:"They ___ happy.",o:["am","is","are"],a:2,p:"😊😊",x:"עם <b>they</b> (הם, הן) תמיד <b>are</b>."},
 {s:"It ___ a dog.",o:["am","is","are"],a:1,p:"🐶",x:"עם he, she, it תמיד <b>is</b>."},
 {s:"I ___ not sad.",o:["am","is","are"],a:0,p:"🙂",x:"I תמיד עם <b>am</b>, גם במשפט עם not: I am not sad."},
 {s:"one fox, two ___",o:["foxs","foxes"],a:1,p:"🦊🦊",x:"fox נגמרת ב-x, לכן <b>es</b>: foxes."},
 {s:"one bus, two ___",o:["buss","buses"],a:1,p:"🚌🚌",x:"bus נגמרת ב-s, לכן <b>es</b>: buses."},
 {s:"one egg, two ___",o:["eggs","egges"],a:0,p:"🥚🥚",x:"egg נגמרת ב-g, לכן מוסיפים רק <b>s</b>."},
 {s:"one child, two ___",o:["childs","children"],a:1,p:"🧒🧒",x:"יוצאת דופן! child ← <b>children</b>. את זה זוכרים בעל פה."},
 {s:"one foot, two ___",o:["foots","feet"],a:1,p:"🦶🦶",x:"יוצאת דופן! foot ← <b>feet</b>. ה-oo הופכת ל-ee."},
 {s:"Yesterday I ___ my mom.",o:["help","helped"],a:1,p:"🤗",x:"yesterday = עבר, לכן מוסיפים <b>ed</b>: helped."},
 {s:"Look! He is ___ .",o:["jump","jumping"],a:1,p:"🤸",x:"<b>is + ing</b> = קורה עכשיו: he is jumping."},
 {s:"She ___ a cat.",o:["have","has"],a:1,p:"🐱",x:"she עם <b>has</b>."},
 {s:"We ___ a big house.",o:["has","have"],a:1,p:"🏠",x:"we עם <b>have</b>."},
 {s:"Kim has a hat. It is ___ hat.",o:["his","her"],a:1,p:"👒",x:"של אישה או ילדה: <b>her</b>. של גבר: his."},
 {s:"Dan has a dog. It is ___ dog.",o:["his","her"],a:0,p:"🐶",x:"של גבר או ילד: <b>his</b>."},
 {s:"I can ___ .",o:["sing","sings"],a:0,p:"🎤",x:"אחרי <b>can</b> הפועל בלי תוספת: can sing."},
 {s:"She ___ every day.",o:["swim","swims"],a:1,p:"🏊",x:"she בהווה: מוסיפים <b>s</b> לפועל: she swims."},
 {s:"There ___ a cat on the bed.",o:["is","are"],a:0,p:"🐱🛏️",x:"<b>there is</b> = יש (אחד). there are = יש (הרבה)."},
 {s:"There ___ two cats on the bed.",o:["is","are"],a:1,p:"🐱🐱🛏️",x:"שני חתולים, לכן <b>there are</b>."}
);
PYRAMIDS.push(
 {l:["A hen","A red hen","A red hen sits","A red hen sits on ten eggs."],cue:"A red hen / sits / on ten eggs.",he:"תרנגולת אדומה יושבת על עשר ביצים."},
 {l:["The bus","The big bus","The big bus stops","The big bus stops at the shop."],cue:"The big bus / stops / at the shop.",he:"האוטובוס הגדול עוצר ליד החנות."},
 {l:["A fox","A fox and a dog","A fox and a dog run","A fox and a dog run in the sun."],cue:"A fox and a dog / run / in the sun.",he:"שועל וכלב רצים בשמש."},
 {l:["Pam","Pam has","Pam has a bag","Pam has a bag and a hat."],cue:"Pam has / a bag / and a hat.",he:"לפאם יש תיק וכובע."},
 {l:["The pup","The wet pup","The wet pup gets","The wet pup gets a hug."],cue:"The wet pup / gets a hug.",he:"הגור הרטוב מקבל חיבוק."},
 {l:["Six","Six kids","Six kids sit","Six kids sit in the van."],cue:"Six kids / sit / in the van.",he:"שישה ילדים יושבים בטנדר."},
 {l:["The frog","The frog can","The frog can jump","The frog can jump and swim."],cue:"The frog / can jump / and swim.",he:"הצפרדע יודעת לקפוץ ולשחות."},
 {l:["Rose","Rose is","Rose is at home","Rose is at home with her dog."],cue:"Rose is at home / with her dog.",he:"רוז בבית עם הכלב שלה."},
 {l:["Ted","Ted and Meg","Ted and Meg get","Ted and Meg get a red pen."],cue:"Ted and Meg / get / a red pen.",he:"טד ומג מקבלים עט אדום."},
 {l:["The bug","The bug is","The bug is in","The bug is in the cup!"],cue:"The bug / is in / the cup!",he:"החרק בתוך הכוס!"}
);
