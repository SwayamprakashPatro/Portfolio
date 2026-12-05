/* ==============================================================
   sections/projects-carousel.js
   Builds the project cards from js/content/projects.js and runs the carousel (arrows, drag, keyboard). Needs js/art/project-previews.js.
   MODIFY: card layout (what each card shows) is projCard() below.
   ============================================================== */

/* BUILDS ONE PROJECT CARD from an object in js/content/projects.js */
function projCard(p, i) {
  /* Show a link button only when its URL is provided. */
  var live = p.live
    ? '<a class="btn sm" href="' +
      safeUrl(p.live) +
      '" target="_blank" rel="noopener">Live site' +
      ic("u_arrow") +
      "</a>"
    : "";
  var repo = p.repo
    ? '<a class="btn sm" href="' +
      safeUrl(p.repo) +
      '" target="_blank" rel="noopener" aria-label="' +
      esc(p.title) +
      ' source on GitHub">' +
      ic("github") +
      "Source</a>"
    : "";
  return (
    '<article class="proj" data-h="' +
    (((i + 1) % 6) + 1) +
    '"><div class="pv"><div class="pv-bar"><i></i><i></i><i></i><span>' +
    esc(p.slug || p.title) +
    '</span></div><div class="pv-body">' +
    PV(p.kind, p.tags) +
    '</div><span class="pv-note">Illustrative</span></div>' +
    '<div class="pbody"><span class="kicker">' +
    esc(p.label) +
    "</span><h3>" +
    esc(p.title) +
    "</h3><p>" +
    esc(p.desc) +
    '</p><div class="tags">' +
    p.tags.map(tag).join("") +
    "</div>" +
    '<div class="pfoot"><span class="pfoot-links">' +
    live +
    repo +
    "</span></div></div></article>"
  );
}
(function () {
  var track = $("gtrack");
  if (!track) return;
  /* Fill the carousel with all projects */
  track.innerHTML = (window.PROJECTS || [])
    .map(function (p, i) {
      return projCard(p, i);
    })
    .join("");
  var prev = $("gprev"),
    next = $("gnext"),
    thumb = $("gthumb"); /* optional: the position line is hidden in the CSS */
  function step() {
    var c = track.children[0];
    return c ? c.getBoundingClientRect().width + 19 : 300;
  }
  /* Updates the arrow buttons (greyed at the ends) and the position line */
  function sync() {
    var sw = track.scrollWidth,
      cw = track.clientWidth,
      max = sw - cw;
    if (thumb) {
      thumb.style.width = Math.min(100, (cw / sw) * 100) + "%";
      thumb.style.left = (sw ? (track.scrollLeft / sw) * 100 : 0) + "%";
    }
    if (prev) prev.disabled = track.scrollLeft < 4;
    if (next) next.disabled = max < 4 || track.scrollLeft > max - 4;
  }
  if (prev)
    prev.addEventListener("click", function () {
      track.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" });
    });
  if (next)
    next.addEventListener("click", function () {
      track.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" });
    });
  track.addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
  setTimeout(sync, 400);
  /* Left/right arrow keys scroll the carousel */
  track.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" && next) {
      e.preventDefault();
      next.click();
    } else if (e.key === "ArrowLeft" && prev) {
      e.preventDefault();
      prev.click();
    }
  });
  var down = false,
    sx = 0,
    sl = 0,
    moved = 0;
  /* MOUSE DRAG: hold and drag the cards sideways (touch uses normal swiping) */
  track.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a,button")) return;
    down = true;
    sx = e.clientX;
    sl = track.scrollLeft;
    moved = 0;
    track.classList.add("drag");
  });
  addEventListener("pointermove", function (e) {
    if (!down) return;
    moved = e.clientX - sx;
    track.scrollLeft = sl - moved;
  });
  addEventListener("pointerup", function () {
    if (!down) return;
    down = false;
    track.classList.remove("drag");
  });
  track.addEventListener("dragstart", function (e) {
    e.preventDefault();
  });
})();
