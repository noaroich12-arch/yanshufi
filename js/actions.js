/* actions.js: רשימת הפעולות שמותר להפעיל מ-data-act (בעזרת js/shared/action-dispatch.js).
   נוצר אוטומטית בידי tools/convert_handlers.py. אל תערכי ידנית: מריצים את הכלי מחדש.
   כל שם מחובר לפונקציה גלובלית באותו שם, בקישור מאוחר (כך שפונקציה שהוחלפה בהמשך הקוד תיקרא כפי שהיא). */
(function () {
  'use strict';
  var F = window.F = window.F || {};
  ['addMyPair', 'addToBank', 'bkPick', 'blPop', 'brChk', 'brNextStep', 'brPick', 'brReadAll', 'brSay', 'brSayHL', 'brSayLine', 'brSentNext', 'brStart', 'brStop', 'buyColor', 'buyItem', 'bwBack', 'bwPut', 'cardMark', 'chAll', 'chDone', 'chSay', 'closePeek', 'compareRec', 'continueHere', 'delMyPair', 'feed', 'gameEnd', 'goMap', 'grPick', 'graduate', 'ladderNext', 'lgPick', 'manualAdd', 'memFlip', 'micTest', 'micTestSR', 'micTestStop', 'missPick', 'next', 'pairPick', 'paraMove', 'pickListen', 'prev', 'pyEnd', 'pyNext', 'pyStart', 'pyStop', 'quickPair', 'quizPick', 'qzPick', 'randomOutfit', 'removeFromBank', 'runAct', 'runIntro', 'selfOk', 'sendToWeb', 'setCol', 'setSkipIntro', 'setSkipStIntro', 'showAlbum', 'showBank', 'showBridge', 'showChants', 'showGames', 'showLetters', 'showNest', 'showRS', 'showStation', 'showTexts', 'showTools', 'showWardrobe', 'showWheel', 'slRoll', 'slSnake', 'speak', 'speakSlow', 'spinWheel', 'startChant', 'startGrTopic', 'startGrammar', 'startNonsense', 'startPairs', 'startQuiz', 'startText', 'startTuliQuiz', 'toggleCh', 'toggleMute', 'tourAgain', 'tryColor', 'tuliHelp', 'tuliPick', 'tuliSentence', 'tuliWord', 'ungraduate', 'wordTip', 'zoom'].forEach(function (name) {
    F[name] = function () { return window[name].apply(window, arguments); };
  });
})();
