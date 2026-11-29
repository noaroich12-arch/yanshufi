/* pwa-register.js: מפעיל את sw.js (שמירת הקבצים במחשב) כדי שאפשר יהיה להתקין את המשחק כאפליקציה ושייפתח מהר. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => { /* בלי שמירה המשחק עובד כרגיל */ });
  });
}
