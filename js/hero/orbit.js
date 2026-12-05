/* ==============================================================
   hero/orbit.js
   Places the orbiting technology icons evenly around the photo and lets you drag to spin them. The icons are the .orb items in index.html: add or remove them and the spacing adjusts itself.
   MODIFY: spin speed: "speed" below; tilt of the orbit: "tilt"; radius: --orr in css/06-hero.css.
   ============================================================== */

(function () {
  /* Orbiting tech icons (HTML) */
  var S = window.__spin;
  var orbit = $("orbit");
  if (!orbit) return;
  var orbs = Array.prototype.slice.call(orbit.querySelectorAll(".orb")),
    tilt = 0.38,
    speed = 1;
  /* PLACE ICONS: puts each .orb on an ellipse around the photo. Spacing = 360 degrees divided by the number of icons.
    Icons at the back are smaller and fainter to fake depth. */
  function place(t) {
    var R = orbit.clientWidth * (parseFloat(getComputedStyle(orbit).getPropertyValue("--orr")) || 0.43);
    orbs.forEach(function (el, i) {
      var a = t * 0.22 + (i / orbs.length) * Math.PI * 2,
        z = Math.sin(a),
        k = (z + 1) / 2;
      el.style.transform =
        "translate(-50%,-50%) translate(" +
        (Math.cos(a) * R).toFixed(1) +
        "px," +
        (z * R * tilt).toFixed(1) +
        "px) scale(" +
        (0.78 + 0.22 * k).toFixed(3) +
        ")";
      el.style.opacity = (0.55 + 0.45 * k).toFixed(2);
      el.style.zIndex = z > 0 ? 3 : 1;
    });
  }
  (function () {
    var lx = 0,
      ly = 0;
    /* DRAG TO SPIN: pressing and moving over the orbit gives the icons (and the sphere) momentum */
    orbit.addEventListener("pointerdown", function (e) {
      S.down = true;
      lx = e.clientX;
      ly = e.clientY;
      orbit.classList.add("grabbing");
      try {
        orbit.setPointerCapture(e.pointerId);
      } catch (x) {}
    });
    orbit.addEventListener("pointermove", function (e) {
      if (!S.down) return;
      S.vx = (e.clientX - lx) * 0.5 + S.vx * 0.5;
      S.vy = (e.clientY - ly) * 0.5 + S.vy * 0.5;
      lx = e.clientX;
      ly = e.clientY;
      if (window.__netNudge) window.__netNudge();
    });
    function up() {
      S.down = false;
      orbit.classList.remove("grabbing");
    }
    orbit.addEventListener("pointerup", up);
    orbit.addEventListener("pointercancel", up);
    orbit.addEventListener("dragstart", function (e) {
      e.preventDefault();
    });
  })();
  /* COLOURS: each icon takes the next accent colour */
  /* Each icon takes the next accent colour (the CSS reads data-h) */
  orbs.forEach(function (el, i) {
    el.setAttribute("data-h", 1 + (i % 6));
  });
  var ot = 0,
    last = performance.now();
  /* ANIMATION LOOP: drifts slowly, adds drag momentum and slows it down */
  (function loop(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) ot += dt * speed;
    ot += S.vx * 0.02;
    S.vx *= S.down ? 0.8 : 0.95;
    S.vy *= S.down ? 0.8 : 0.95;
    place(ot);
    requestAnimationFrame(loop);
  })(last);
})();
