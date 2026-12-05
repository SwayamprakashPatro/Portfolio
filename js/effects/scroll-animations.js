/* ==============================================================
   effects/scroll-animations.js
   GSAP + ScrollTrigger motion: intro, scroll reveals (.item), count-up numbers (data-count), timeline line, magnetic buttons (.mag). Skipped when the visitor prefers reduced motion.
   MODIFY: durations and distances in the gsap.from(...) calls.
   ============================================================== */

(function () {
  /* GSAP motion */
  if (window.gsap && window.ScrollTrigger && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
    /* HERO INTRO: elements with class hero-in rise and fade in one after another */
    gsap.from(".hero-in", { y: 26, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out" });
    gsap.from(".hero h1 .wi", {
      yPercent: 110,
      duration: 1.1,
      stagger: 0.12,
      ease: "power4.out",
      delay: 0.1,
    });
    gsap.from(".hero-photo", { scale: 0.9, opacity: 0, duration: 1.2, delay: 0.2, ease: "power3.out" });
    /* SECTION HEADINGS: words slide up when the heading scrolls into view */
    document.querySelectorAll(".sec .split").forEach(function (h) {
      gsap.from(h.querySelectorAll(".wi"), {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.06,
        ease: "power4.out",
        scrollTrigger: { trigger: h, start: "top 88%", once: true },
      });
    });
    /* SCROLL REVEAL: anything with class "item" fades up the first time it appears */
    gsap.set(".item", { y: 34, opacity: 0 });
    ScrollTrigger.batch(".item", {
      start: "top 92%",
      once: true,
      onEnter: function (b) {
        gsap.to(b, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08, ease: "power3.out", overwrite: true });
      },
    });
    /* COUNT-UP: numbers with data-count="15" data-suffix="+" count up when visible */
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var end = +el.dataset.count,
        suf = el.dataset.suffix || "",
        dec = +(el.dataset.dec || 0),
        o = { v: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: "top 95%",
        once: true,
        onEnter: function () {
          gsap.to(o, {
            v: end,
            duration: 1.5,
            ease: "power2.out",
            onUpdate: function () {
              el.textContent = (dec ? o.v.toFixed(dec) : Math.round(o.v)) + suf;
            },
          });
        },
      });
    });
    /* TIMELINE: the coloured line fills as you scroll down the timeline */
    document.querySelectorAll(".timeline").forEach(function (tl) {
      var line = tl.querySelector(".tl-line");
      if (!line) return;
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: tl, start: "top 65%", end: "bottom 70%", scrub: 0.4 },
        },
      );
    });
    /* STAT TILES: add class "shown" when visible (used by the gauge animation in CSS) */
    document.querySelectorAll(".xs").forEach(function (x) {
      ScrollTrigger.create({
        trigger: x,
        start: "top 92%",
        once: true,
        onEnter: function () {
          x.classList.add("shown");
        },
      });
    });
    /* PIPS: dots pop in one after another */
    document.querySelectorAll(".pips").forEach(function (p) {
      gsap.from(p.children, {
        scale: 0,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "back.out(2)",
        scrollTrigger: { trigger: p, start: "top 98%", once: true },
      });
    });
    /* MAGNETIC BUTTONS: buttons with class "mag" lean slightly toward the mouse (mouse devices only) */
    /* magnetic buttons */
    if (matchMedia("(hover: hover)").matches)
      document.querySelectorAll(".mag").forEach(function (m) {
        var xt = gsap.quickTo(m, "x", { duration: 0.4, ease: "power3" }),
          yt = gsap.quickTo(m, "y", { duration: 0.4, ease: "power3" });
        m.addEventListener("pointermove", function (e) {
          var r = m.getBoundingClientRect();
          xt((e.clientX - r.left - r.width / 2) * 0.22);
          yt((e.clientY - r.top - r.height / 2) * 0.3);
        });
        m.addEventListener("pointerleave", function () {
          xt(0);
          yt(0);
        });
      });
    addEventListener("load", function () {
      ScrollTrigger.refresh();
    });
  }
})();
