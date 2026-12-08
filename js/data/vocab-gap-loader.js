/* vocab-gap-loader.js: מכניס את מילות vocab-gap-f1..f4.js (window.GAP_RAW) לרשימות התחנות המתקדמות VOCAB.f1..f4 (שלב 4 בתוכנית עבודה 2).
   כל שורה: מילה|חלק דיבר|פירוש|משפט. מילה שכבר קיימת באיזו רשימה מדולגת (אזהרה בקונסולה). חלק הדיבר נכנס ל-WORD_FAMILY (בלי משפחת מילים), והפירוש גם ל-MORE_SENT_HE.
   נטען אחרי vocab-topics.js ולפני gloss-text-words (הפירוש כאן חזק יותר, הוא חלק מהרשימה). סקריפט רגיל. */
(function(){
  const V = (window.VOCAB = window.VOCAB || {}), WF = (window.WORD_FAMILY = window.WORD_FAMILY || {}), M = (window.MORE_SENT_HE = window.MORE_SENT_HE || {});
  const have = new Set(Object.values(V).flat().map(v => v[0].toLowerCase()));
  window.GAP_ADDED = {};
  Object.keys(window.GAP_RAW || {}).forEach(st => {
    V[st] = V[st] || []; window.GAP_ADDED[st] = [];
    window.GAP_RAW[st].split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
      const [w, pos, he, ex] = l.split("|").map(x => x.trim());
      if (have.has(w.toLowerCase())) { console.warn("vocab-gap: מילה כפולה", w); return; }
      have.add(w.toLowerCase()); V[st].push([w, he, ex]); window.GAP_ADDED[st].push(w);
      if (!WF[w]) WF[w] = { pos: pos, fam: [] };
      if (!M[w.toLowerCase()]) M[w.toLowerCase()] = he;
    });
  });
})();
