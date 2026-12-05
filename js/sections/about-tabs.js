/* ==============================================================
   sections/about-tabs.js
   The About card: tabs (Experience / What I'm after / Beyond code), auto-advance with a progress line, keyboard arrows, plus the tenure bar. The text is in index.html (#sum).
   MODIFY: DUR below = milliseconds each tab stays before moving on.
   ============================================================== */

/* Tenure bar: each <i data-months="N"> in #tenure gets a width proportional to N, and the month numbers underneath are generated. */
function buildTenure() {
  var box = $("tenure");
  if (!box) return;
  var bars = box.querySelectorAll(".trk i"),
    total = 0;
  bars.forEach(function (b) {
    var m = Math.max(1, +b.getAttribute("data-months") || 1);
    b.style.setProperty("--months", m);
    total += m;
  });
  var scale = box.querySelector(".tmon");
  if (scale) {
    var h = "";
    for (var i = 1; i <= total; i++) h += "<span>" + i + "</span>";
    scale.innerHTML = h;
  }
}

/* ---------- About: dynamic summary (tabs, auto-advance, progress) ---------- */
(function () {
  var box = $("sum");
  if (!box) return;
  buildTenure();
  var tabs = [].slice.call(box.querySelectorAll("[role=tab]")),
    panels = [].slice.call(box.querySelectorAll(".sp")),
    prog = $("sumprog");
  var cur = 0,
    auto = !reduce,
    hover = false,
    el = 0,
    DUR = 9000,
    last = performance.now();
  /* Show tab number i (manual = the visitor clicked, so stop auto-advancing) */
  function go(i, manual) {
    cur = i;
    el = 0;
    if (manual) auto = false;
    tabs.forEach(function (b, k) {
      var on = k === i;
      b.classList.toggle("on", on);
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p, k) {
      p.classList.toggle("on", k === i);
    });
    if (!auto && prog) prog.style.transform = "scaleX(0)";
  }
  /* Click and arrow-key support for the tab buttons */
  tabs.forEach(function (b, i) {
    b.addEventListener("click", function () {
      go(i, true);
    });
    b.addEventListener("keydown", function (e) {
      var k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      var n = (cur + k + tabs.length) % tabs.length;
      go(n, true);
      tabs[n].focus();
    });
  });
  box.addEventListener("pointerenter", function (e) {
    if (e.pointerType === "mouse") hover = true;
  });
  box.addEventListener("pointerleave", function () {
    hover = false;
  });
  /* AUTO-ADVANCE: every DUR milliseconds the next tab opens, unless the mouse is over the card */
  (function tick(now) {
    var dt = now - last;
    last = now;
    if (auto && !hover && document.visibilityState === "visible") {
      el += Math.min(dt, 100);
      if (el >= DUR && tabs.length) go((cur + 1) % tabs.length, false);
      if (prog) prog.style.transform = "scaleX(" + Math.min(1, el / DUR) + ")";
    }
    requestAnimationFrame(tick);
  })(last);
})();
