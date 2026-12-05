/* ==============================================================
   layout/headings-and-pips.js
   Small page set-up: splits h2.split headings into animated words, draws the stat pips from data-n / data-open, and numbers list items (--i) so they can fade in one after another.
   MODIFY: in the HTML, data-n = number of dots, data-open = how many extra hollow dots.
   ============================================================== */

/* Runs once when the page loads */
(function () {
  /* Split headings into masked words (for the reveal animation) */
  document.querySelectorAll(".split").forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", h.textContent.trim());
    h.innerHTML = words
      .map(function (w) {
        return '<span class="w" aria-hidden="true"><span class="wi">' + esc(w) + "</span></span>";
      })
      .join(" ");
  });

  /* Stat pips: <span class="pips" data-n="12" data-open="3"> */
  document.querySelectorAll(".pips").forEach(function (p) {
    var n = +p.getAttribute("data-n") || 0,
      h = "";
    for (var i = 0; i < n; i++) h += "<i></i>";
    for (var k = 0; k < (+p.getAttribute("data-open") || 0); k++) h += '<i class="o"></i>';
    p.innerHTML = h;
  });

  /* Stagger index: the Nth item of a checklist gets --i:N so the CSS can delay it */
  document.querySelectorAll(".chk").forEach(function (ul) {
    [].forEach.call(ul.children, function (li, i) {
      li.style.setProperty("--i", i);
    });
  });
})();
