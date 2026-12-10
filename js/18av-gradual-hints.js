/* 18av-gradual-hints.js: רמזים מדורגים בחידון הכללי (סעיף 14.2 בתוכנית עבודה 2). אחרי טעות ראשונה מופיעה האות הראשונה של התשובה, ואחרי טעות שנייה גם מספר האותיות.
   עובד רק כשהתשובה הנכונה היא מילה באנגלית. עוטף את qzPick בלי לשנות אותו. לא נשמר ולא נשלח. נטען אחרי 18al. */
(function(){ const base=qzPick;
  qzPick=function(b,i){
    const it=QZ&&QZ.items[QZ.i], fresh=it&&!QZ.tried; if(fresh) QZ.wn=0; const r=base.apply(this,arguments);
    if(it&&i!==it.ans){ const a=String(it.opts[it.ans]); if(/^[A-Za-z][A-Za-z' -]*$/.test(a)){ QZ.wn=(QZ.wn||0)+1;
      const h=`<br><span style="font-weight:normal">💡 רמז: האות הראשונה היא <bdi class="en"><b>${a[0].toUpperCase()}</b></bdi>${QZ.wn>=2?`, ויש <b>${a.replace(/[ '-]/g,"").length}</b> אותיות`:""}.</span>`;
      const m=document.getElementById("msg"); if(m&&!/^לא יודעת/.test(m.textContent||"")) m.innerHTML+=h; } }
    return r; };
})();
