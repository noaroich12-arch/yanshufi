/* word-families.js: בונה את window.WORD_FAMILY (מילה: {pos, fam}) ו-window.WORD_POS_HE מהשורות ש-word-families-a.js ו-word-families-b.js שמו ב-window.WF_RAW.
   חלקי דיבר: n שם עצם, v פועל, adj תואר, adv תואר הפועל (n/v = שניהם באותה צורה). בלי קרובות = אין משפחה ולא מציגים.
   נטען אחרי שני קובצי הנתונים, ומשאיר את VOCAB כמו שהוא. */
(function(){
  const POS_HE = { n:"שם עצם", v:"פועל", adj:"תואר", adv:"תואר הפועל" };
  const WF = {};
  window.WF_RAW.join("\n").split("\n").map(l => l.trim()).filter(Boolean).forEach(l => {
    const [w, pos, rel] = l.split("|");
    WF[w] = { pos: pos, fam: (rel || "").split(",").map(x => x.trim()).filter(Boolean).map(x => x.split(":")) };
  });
  window.WORD_POS_HE = POS_HE;
  window.WORD_FAMILY = WF;
})();
