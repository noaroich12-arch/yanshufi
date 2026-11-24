// אוסף כל מילה ומשפט באנגלית שהמשחק מקריא, ומדפיס רשימה [מפתח, טקסט] כ-JSON.
// הנתונים נטענים מ-js/data/ בדיוק בסדר שבו עמוד המשחק טוען אותם, וקריאות speak('...') נאספות מהעמוד ומכל קבצי js/.
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.resolve(__dirname, '..');
const pagePath = path.join(dir, 'המסע של ינשופי.html');
const page = fs.readFileSync(pagePath, 'utf8');

const sb = { console }; sb.window = sb; vm.createContext(sb);
// סדר הטעינה נקבע לפי תגי ה-script של העמוד. ההקלטות (base64) לא מכילות טקסט ולכן מדלגים.
const dataFiles = [...page.matchAll(/<script src="(js\/data\/[^"]+\.js)"/g)].map(m => m[1]).filter(f => !/phoneme/.test(f));
for (const f of dataFiles) {
  let src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/^(const|let)\s+/mg, 'var ');
  try { vm.runInContext(src, sb, { filename: f }); } catch (e) { /* קובץ עם תלות בקובץ אחר: מדלגים */ }
}
const re = /^[A-Za-z][A-Za-z0-9'’ ,.!?;:\-\/"“”…]*$/;
const out = new Set(), seen = new Set();
/** מוסיף מחרוזת אנגלית (או כמה, אם מופרדת ב-/) לרשימה. */
function add(s) {
  s = s.trim(); if (!s || !re.test(s)) return;
  s.split(/\s*\/\s*/).forEach(p => { p = p.trim(); if (p) out.add(p); });
}
/** עובר על אובייקט מקונן ומוסיף כל מחרוזת אנגלית שבו (עד עומק 8). */
function walk(o, d) {
  if (d > 8 || o == null || seen.has(o)) return;
  if (typeof o === 'string') { add(o); return; }
  if (typeof o !== 'object') return;
  seen.add(o);
  for (const k of Object.keys(o)) walk(o[k], d + 1);
}
for (const k of Object.keys(sb)) { if (k === 'console' || k === 'window') continue; walk(sb[k], 0); }

// קריאות speak('...') בעמוד ובקבצי הקוד (הקוד פוצל מהעמוד, לכן לא מספיק לקרוא רק את העמוד)
const codeDir = path.join(dir, 'js');
const sources = [page];
for (const f of fs.readdirSync(codeDir).filter(f => f.endsWith('.js'))) sources.push(fs.readFileSync(path.join(codeDir, f), 'utf8'));
for (const src of sources) for (const m of src.matchAll(/speak\('([^'$]+)'/g)) add(m[1]);

const words = new Set();
for (const s of out) for (const w of s.split(/\s+/)) { const c = w.replace(/[^A-Za-z']/g, ''); if (c) words.add(c); }
for (const w of words) out.add(w);
const SMALL = new Set('a i am an as at be by do go he hi if in is it me my no of oh ok on or so to up us we'.split(' '));
const seenK = new Set(), res = [];
for (const s of out) {
  const k = s.toLowerCase().replace(/\s+/g, ' ').trim();
  if (k.length <= 2 && !SMALL.has(k)) continue;
  if (seenK.has(k)) continue;
  seenK.add(k); res.push([k, s]);
}
process.stdout.write(JSON.stringify(res));
