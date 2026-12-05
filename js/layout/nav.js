/* ==============================================================
   layout/nav.js
   The collapsing nav: open at the top, compact while scrolling, opens on hover / focus / tap. Also highlights the link of the section you are in and fills the (hidden) progress line.
   MODIFY: links are in index.html (#links). The 90 below is the scroll distance in pixels before the nav shrinks.
   ============================================================== */

(function () {
  var nav = $("nav"),
    cur = $("cur"),
    ul = $("links");
  if (!nav || !ul) return;
  /* State: hoverOn = the mouse is over the nav, timer = pending close */
  var hoverOn = false,
    timer = 0,
    bar = $("bar");

  /* WIDTH: the bar is 42rem wide for up to six links; every extra link adds 2.8rem so nothing gets squeezed */
  var extra = Math.max(0, ul.querySelectorAll("li:not(.m-only)").length - 6);
  if (extra) nav.style.setProperty("--nav-w", 42 + extra * 2.8 + "rem");

  /* Active link: follows the section on screen */
  var links = {};
  ul.querySelectorAll("a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href.charAt(0) === "#") links[href.slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting)
            Object.keys(links).forEach(function (k) {
              links[k].classList.toggle("on", k === e.target.id);
            });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    Object.keys(links).forEach(function (k) {
      var el = $(k);
      if (el) io.observe(el);
    });
  }

  /* The compact pill shows the current section's icon and name */
  function label() {
    if (!cur) return;
    var a = ul.querySelector("a.on") || ul.querySelector("a");
    if (!a) {
      cur.innerHTML = "";
      return;
    }
    var sv = a.querySelector("svg"),
      l = a.querySelector(".lbl");
    cur.innerHTML =
      (sv ? sv.outerHTML : "") + '<span class="lb">' + esc(l ? l.textContent : "") + "</span>" + ic("u_chev");
  }
  /* Fills the (hidden) progress line as you scroll */
  function progress() {
    if (!bar) return;
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
  }
  /* Shrinks the nav after 90px of scrolling, restores it at the top */
  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (y > 90) nav.classList.add("mini");
    else {
      nav.classList.remove("mini");
      nav.classList.remove("peek");
    }
    if (y > 90 && !hoverOn && nav.classList.contains("peek")) nav.classList.remove("peek");
  }
  /* Open/close helpers for the compact nav (hover, focus or tap) */
  function open() {
    hoverOn = true;
    clearTimeout(timer);
    nav.classList.add("peek");
  }
  function close() {
    hoverOn = false;
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (!hoverOn && !nav.contains(document.activeElement)) nav.classList.remove("peek");
    }, 350);
  }
  /* Wire up hover, keyboard focus and tap */
  nav.addEventListener("mouseenter", open);
  nav.addEventListener("mouseleave", close);
  nav.addEventListener("focusin", open);
  nav.addEventListener("focusout", close);
  nav.addEventListener(
    "click",
    function (e) {
      if (nav.classList.contains("mini") && !nav.classList.contains("peek")) {
        e.preventDefault();
        open();
        timer = setTimeout(function () {
          hoverOn = false;
          nav.classList.remove("peek");
        }, 4500);
      }
    },
    true,
  );
  addEventListener(
    "scroll",
    function () {
      update();
      progress();
    },
    { passive: true },
  );
  new MutationObserver(label).observe(ul, { attributes: true, subtree: true, attributeFilter: ["class"] });
  label();
  update();
  progress();
})();
