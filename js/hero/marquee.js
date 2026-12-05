/* ==============================================================
   hero/marquee.js
   The big scrolling words strip. Drifts on its own; can be grabbed and thrown with a mouse or finger. The words are in index.html (#track).
   MODIFY: drift speed: "base" below (negative = leftwards, in pixels per second).
   ============================================================== */

(function () {
  /* Marquee loop */
  var track = $("track");
  if (!track) return;
  /* Repeat the words so the strip can loop without a gap */
  track.innerHTML += track.innerHTML + track.innerHTML + track.innerHTML;
  /* Marquee: drifts on its own, and can be grabbed and thrown with a mouse or finger. */
  (function () {
    var box = track.parentNode,
      x = 0,
      base = reduce ? 0 : -42,
      inertia = 0,
      drag = false,
      lx = 0,
      lt = 0,
      vel = 0,
      set = 0,
      vis = true,
      last = performance.now();
    /* Width of one repeat; used to wrap the position seamlessly */
    function measure() {
      set = track.scrollWidth / 4;
    }
    measure();
    addEventListener("resize", measure);
    setTimeout(measure, 500);
    /* GRAB AND THROW: dragging moves the strip; letting go keeps the momentum */
    box.addEventListener("pointerdown", function (e) {
      drag = true;
      lx = e.clientX;
      lt = performance.now();
      vel = 0;
      inertia = 0;
      box.classList.add("drag");
      try {
        box.setPointerCapture(e.pointerId);
      } catch (er) {}
    });
    box.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var now = performance.now(),
        dx = e.clientX - lx,
        dt = Math.max(1, now - lt);
      x += dx;
      vel = vel * 0.6 + (dx / dt) * 1000 * 0.4;
      lx = e.clientX;
      lt = now;
    });
    function end() {
      if (!drag) return;
      drag = false;
      box.classList.remove("drag");
      inertia = Math.max(-2500, Math.min(2500, vel));
    }
    box.addEventListener("pointerup", end);
    box.addEventListener("pointercancel", end);
    box.addEventListener("lostpointercapture", end);
    if ("IntersectionObserver" in window)
      new IntersectionObserver(function (es) {
        vis = es[0].isIntersecting;
      }).observe(box);
    /* ANIMATION LOOP: drift + momentum, only while the strip is on screen */
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (vis && set) {
        if (!drag) {
          inertia *= Math.pow(0.04, dt);
          x += (base + inertia) * dt;
        }
        while (x <= -set) x += set;
        while (x > 0) x -= set;
        track.style.transform = "translate3d(" + x + "px,0,0)";
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();
})();
