/* ==============================================================
   hero/typed-role.js
   Types and erases the job titles under your name. Titles come from js/content/typed-roles.js.
   MODIFY: typing speed: the numbers 70 (typing) and 38 (erasing) in milliseconds per letter.
   ============================================================== */

(function () {
  var typed = $("typed"),
    roles = window.TYPED_ROLES || [];
  if (!typed || roles.length < 2 || reduce) return;
  /* ri = which title, ci = how many letters are shown, del = currently erasing */
  var ri = 0,
    ci = roles[0].length,
    del = true;
  /* One step of typing or erasing, then schedules the next step */
  function tick() {
    var w = roles[ri],
      d = 70;
    if (del) {
      ci--;
      d = 38;
      if (ci <= 0) {
        del = false;
        ri = (ri + 1) % roles.length;
        w = roles[ri];
        d = 300;
      }
    } else {
      ci++;
      if (ci >= w.length) {
        del = true;
        d = 2200;
      }
    }
    typed.textContent = roles[ri].slice(0, Math.max(ci, 0));
    setTimeout(tick, d);
  }
  typed.textContent = roles[0];
  setTimeout(tick, 2600);
})();
