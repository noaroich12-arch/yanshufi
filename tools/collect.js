// אוסף כל מילה ומשפט באנגלית שהמשחק מקריא, ומדפיס רשימה [מפתח, טקסט] כ-JSON.
// הנתונים נטענים מ-js/data/ בדיוק בסדר שבו עמוד המשחק טוען אותם, וקריאות speak('...') נאספות מהעמוד ומכל קבצי js/.
const fs = require('fs'), vm = require('vm'), path = require('path');
const dir = path.resolve(__dirname, '..');
const pagePath = path.join(dir, 'המסע של ינשופי.html');
const page = fs.readFileSync(pagePath, 'utf8');

const sb = { console }; sb.window = sb; vm.createContext(sb);
// סדר הטעינה נקבע לפי תגי ה-script של העמוד. ההקלטות (base64) לא מכילות טקסט ולכן מדלגים.
// הסדר נשמר ב-tools/script-order.json (העמוד עצמו טוען חבילות מאוחדות, ראו tools/build_bundle.py)
const order = JSON.parse(fs.readFileSync(path.join(__dirname, 'script-order.json'), 'utf8'));
const dataFiles = order.js_runs.flat().filter(f => /^js\/data\/.+\.js$/.test(f) && !/phoneme/.test(f));
for (const f of dataFiles) {
  let src = fs.readFileSync(path.join(dir, f), 'utf8').replace(/^(const|let)\s+/mg, 'var ');
  try { vm.runInContext(src, sb, { filename: f }); } catch (e) { /* קובץ עם תלות בקובץ אחר: מדלגים */ }
}
const re = /^(?:\d{1,2}[.:]\s*)?[A-Za-z][A-Za-zÀ-ÿ0-9'’ ,.!?;:\-\/"“”…()%$&+–—]*$/;
const out = new Set(), seen = new Set(), looseWords = new Set();
/** מילים באנגלית מתוך מחרוזת שלא עברה את הבדיקה המלאה (למשל עם ★ או אות כמו é): מקריאים אותן לפחות כמילים בודדות. */
function addLoose(s) { if (/[֐-׿]/.test(s) || !/^[A-Za-z]/.test(s.trim())) return; for (const w of s.match(/[A-Za-zÀ-ÿ']{3,}/g) || []) looseWords.add(w); }
/** מוסיף מחרוזת אנגלית (או כמה, אם מופרדת ב-/) לרשימה. */
function add(s) {
  s = s.trim().replace(/^["“”']+|["“”']+$/g, '').trim();   // שורת האזנה במירכאות מוקלטת בלי המירכאות (clipFile מחפש גם בלעדיהן)
  if (!s) return;
  if (!re.test(s)) { addLoose(s); return; }
  const parts = s.split(/\s*\/\s*/).map(p => p.trim().replace(/^["“”]+|["“”]+$/g, '').trim()).filter(Boolean);
  parts.forEach(p => out.add(p));
  // משפט שלם של טקסט (חלקים מופרדים ב-/): גם הוא מוקלט, כדי שקריאה רגילה ולא רק לאט תישמע בקול אחד
  if (parts.length > 1 && s.split(/\s+/).length >= 3) out.add(parts.join(' ').replace(/\s+/g, ' '));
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

// הפכים, נרדפות ופעלים לא סדירים נשמרים כמחרוזת שורות "a|b|..." ולכן עוברים כאן שורה אחרי שורה
for (const [k, n] of [['OPP_RAW', 2], ['SYN_RAW', 2], ['IRR_RAW', 3]])
  String(sb[k] || '').split('\n').forEach(l => { const p = l.split('|'); if (p.length >= 3) p.slice(0, n).forEach(add); });

// קריאות speak('...') בעמוד ובקבצי הקוד (הקוד פוצל מהעמוד, לכן לא מספיק לקרוא רק את העמוד)
const codeDir = path.join(dir, 'js');
const sources = [page];
for (const f of fs.readdirSync(codeDir).filter(f => f.endsWith('.js'))) sources.push(fs.readFileSync(path.join(codeDir, f), 'utf8'));
for (const src of sources) for (const m of src.matchAll(/speak\('([^'$]+)'/g)) add(m[1]);

const words = new Set();
for (const s of out) for (const w of s.split(/\s+/)) {
  const c = w.replace(/[^A-Za-zÀ-ÿ']/g, ''); if (c) words.add(c);
  // מילה עם מקף (rub-a-dub-dub), מספר קצר (1, 2, 12) ושעה (13:00) נקראים בקריאה לאט כאסימון אחד, ולכן צריכים הקלטה משלהם
  const h = w.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
  if (/^[A-Za-z]+(-[A-Za-z]+)+$/.test(h) || /^\d{1,3}(:\d\d)?$/.test(h)) words.add(h);
}
for (const w of looseWords) words.add(w);
for (const w of words) out.add(w);
// קיצורים: המפתח הוא מה שמופיע בטקסט (בלי נקודה בסוף), והטקסט להקלטה הוא איך שקוראים אותו בקול
const SPECIAL = [['dr', 'Doctor'], ['mr', 'Mister'], ['ms', 'Ms'], ['mrs', 'Missus'], ['a.m', 'A M'], ['p.m', 'P M'], ['ha', 'Ha'], ['ha ha', 'Ha ha']];
const SMALL = new Set('a i am an as at be by do go he hi if in is it me my no of oh ok on or ox so to up us we'.split(' '));
const seenK = new Set(), res = [];
for (const s of out) {
  const k = s.toLowerCase().replace(/\s+/g, ' ').trim();
  if (k.length <= 2 && !SMALL.has(k) && !/^\d+$/.test(k)) continue;
  if (seenK.has(k)) continue;
  seenK.add(k); res.push([k, s]);
}
for (const [k, t] of SPECIAL) if (!seenK.has(k)) { seenK.add(k); res.push([k, t]); }
process.stdout.write(JSON.stringify(res));
