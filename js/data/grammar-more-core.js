/* grammar-more-core.js: שלב 6.1 ו-6.2, בסיס להרחבת הדקדוק. כל קובץ grammar-more-*.js מוסיף שאלות לנושאים קיימים או נושאים חדשים,
   בצורה קצרה: שורה = [משפט עם ___, "אפשרות|אפשרות|אפשרות", מספר התשובה הנכונה (מ-0), תמונה, הסבר].
   GADD("מזהה נושא", [שורות]) מוסיף שאלות לנושא קיים. GNEW({id, e, name, rule, gname:[שם,דוגמאות,אייקון]}, [שורות]) מגדיר נושא חדש.
   הצירוף נעשה ב-mergeMore (js/19-boot.js), אחרי שנושאי הדקדוק המתקדמים הצטרפו. נטען לפני שאר הקבצים grammar-more-*.js. */
window.GRAMMAR_MORE = window.GRAMMAR_MORE || [];
window.GRAMMAR_NEW = window.GRAMMAR_NEW || [];
/** הופך שורה קצרה לשאלה במבנה של GRAMMAR_TOPICS. סדר האפשרויות מתערבב בכל טעינה, כדי שהתשובה הנכונה לא תהיה תמיד במקום הראשון. */
window.gRow = r => {
  const o = r[1].split("|"), right = o[r[2]];
  for(let i = o.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
  return {s:r[0], o, a:o.indexOf(right), p:r[3], x:r[4]};
};
/** מוסיף שאלות לנושא קיים. */
window.GADD = (id, rows) => window.GRAMMAR_MORE.push([id, rows]);
/** מגדיר נושא חדש עם כרטיס חוק ושאלות. */
window.GNEW = (topic, rows) => window.GRAMMAR_NEW.push(Object.assign({}, topic, {qs: rows.map(window.gRow)}));
/** מצרף את כל ההרחבות לנושאים (נקרא פעם אחת ב-mergeMore) ומוסיף שמות לתצוגה ב-GNAME. */
window.applyGrammarMore = function(GNAME){
  const T = window.GRAMMAR_TOPICS = window.GRAMMAR_TOPICS || [];
  window.GRAMMAR_NEW.forEach(t => { if(!T.some(x => x.id === t.id)){ const g = t.gname; delete t.gname; if(g) GNAME[t.id] = g; T.push(t); } });
  window.GRAMMAR_MORE.forEach(([id, rows]) => { const t = T.find(x => x.id === id); if(t) rows.forEach(r => t.qs.push(window.gRow(r))); });
};
