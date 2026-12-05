/* ==============================================================
   sections/skills-loops.js
   Renders the two lists (skills, certifications) from js/content/skills-and-certs.js. Long lists auto-scroll and loop (pause on hover or when a row is open); short lists stay still.
   MODIFY: scroll speed: the numbers 46 and 38 on the last two lines (pixels per second).
   ============================================================== */

/* ONE ROW of a list (clickable header + hidden detail) */
function row(icon, name, sub, inner, dup, i) {
  return (
    '<div class="vrow' +
    (dup ? " dup" : "") +
    '" data-h="' +
    ((i % 6) + 1) +
    '"' +
    (dup ? ' aria-hidden="true"' : "") +
    '><button class="vhead" type="button" aria-expanded="false"' +
    (dup ? ' tabindex="-1"' : "") +
    '><span class="chip">' +
    ic(icon) +
    '</span><span class="nm">' +
    esc(name) +
    (sub ? "<small>" + esc(sub) + "</small>" : "") +
    '</span><span class="chev">' +
    ic("u_arrowr") +
    '</span></button><div class="vdet"><div><div class="in">' +
    inner +
    "</div></div></div></div>"
  );
}
/* Skill row: detail = "Used in" chips (a chip with h: opens a link) */
function skillRow(s, dup, i) {
  return row(
    s.i,
    s.n,
    "",
    '<span class="lab">Used in</span><div class="chips">' +
      s.u
        .map(function (u) {
          return u.h
            ? '<a class="c" href="' +
                safeUrl(u.h) +
                '" target="_blank" rel="noopener"' +
                (dup ? ' tabindex="-1"' : "") +
                ">" +
                esc(u.t) +
                ic("u_arrow") +
                "</a>"
            : '<span class="c">' + esc(u.t) + "</span>";
        })
        .join("") +
      "</div>",
    dup,
    i,
  );
}
/* Certificate row: detail = description + provider pill (grey "Provider" placeholder when prov is empty) */
function certRow(c, dup, i) {
  return row(
    c.i,
    c.n,
    (c.prov ? c.prov + " · " : "") + c.y,
    '<p class="cert-desc">' +
      esc(c.d) +
      '</p><div class="chips">' +
      (c.prov ? '<span class="c">' + ic("u_award") + esc(c.prov) + "</span>" : '<span class="c soon">Provider</span>') +
      "</div>",
    dup,
    i,
  );
}

/* Looping list: auto-scrolls (px per second, direction dir), pauses on hover or when a row is open,
   and still scrolls by wheel, drag, arrow buttons or keyboard. The list is rendered twice for a seamless wrap. */
function loop(trackId, items, fn, pxs, dir) {
  var t = $(trackId);
  if (!t) return;
  var win = t.parentNode,
    box = win.parentNode,
    id = box.id;
  function once(dup) {
    return items
      .map(function (x, i) {
        return fn(x, dup, i);
      })
      .join("");
  }
  /* Short list: if it fits without scrolling, show it once and keep it still. Longer lists are shown twice for a seamless loop. */
  t.innerHTML = once(false);
  var still = win.scrollHeight <= win.clientHeight + 1;
  box.classList.toggle("static", still);
  if (!still) t.innerHTML += once(true);
  var rows = t.querySelectorAll(".vrow"),
    cycle = 0,
    pos = 0,
    idle = 0,
    hover = false,
    running = false,
    last = performance.now();
  function measure() {
    if (still) {
      cycle = 0;
      return;
    }
    var d = rows[items.length];
    cycle = d && d.offsetParent ? d.offsetTop - rows[0].offsetTop : 0;
  }
  measure();
  addEventListener("resize", measure);
  setTimeout(function () {
    measure();
    if (cycle) win.scrollTop = cycle;
  }, 300);
  function bump(ms) {
    idle = performance.now() + (ms || 2400);
  }
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    win.addEventListener(
      ev,
      function () {
        bump(2600);
      },
      { passive: true },
    );
  });
  box.addEventListener("pointerenter", function (e) {
    if (e.pointerType === "mouse") hover = true;
  });
  box.addEventListener("pointerleave", function () {
    hover = false;
  });
  var smoothUntil = 0;
  /* Seamless loop: when you scroll past the end, jump back one cycle */
  function wrapNow() {
    if (running || !cycle || performance.now() < smoothUntil) return;
    var st = win.scrollTop;
    if (st >= cycle + 1) win.scrollTop = st - cycle;
    else if (st <= 0) win.scrollTop = st + cycle;
  }
  win.addEventListener("scroll", wrapNow);
  /* Mouse drag scrolling */
  /* drag with a mouse */
  var down = false,
    sy = 0,
    st0 = 0;
  win.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a,button")) return;
    down = true;
    sy = e.clientY;
    st0 = win.scrollTop;
    bump(2600);
  });
  addEventListener("pointermove", function (e) {
    if (down) {
      win.scrollTop = st0 - (e.clientY - sy);
      bump(2600);
    }
  });
  addEventListener("pointerup", function () {
    down = false;
  });
  document.querySelectorAll('.vctl button[data-for="' + id + '"]').forEach(function (b) {
    b.addEventListener("click", function () {
      bump(3200);
      smoothUntil = performance.now() + 700;
      setTimeout(wrapNow, 760);
      win.scrollBy({ top: +b.getAttribute("data-dir") * 170, behavior: reduce ? "auto" : "smooth" });
    });
  });
  /* OPEN/CLOSE a row: only one is open at a time; an open row pauses the auto-scroll */
  t.addEventListener("click", function (e) {
    var head = e.target.closest(".vhead");
    if (!head) return;
    var r = head.parentNode,
      open = !r.classList.contains("open");
    t.querySelectorAll(".vrow.open").forEach(function (o) {
      o.classList.remove("open");
      o.querySelector(".vhead").setAttribute("aria-expanded", "false");
    });
    if (open) {
      r.classList.add("open");
      head.setAttribute("aria-expanded", "true");
    }
    box.classList.toggle("hold", open);
  });
  document.addEventListener("click", function (e) {
    if (!box.contains(e.target)) {
      box.classList.remove("hold");
      t.querySelectorAll(".vrow.open").forEach(function (o) {
        o.classList.remove("open");
      });
    }
  });
  /* AUTO-SCROLL loop (skipped while hovering, dragging, a row is open, or the tab is hidden) */
  (function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var active =
      !reduce &&
      cycle &&
      !hover &&
      !down &&
      !box.classList.contains("hold") &&
      now > idle &&
      document.visibilityState === "visible";
    if (active) {
      if (!running) {
        pos = win.scrollTop;
        running = true;
      }
      pos += dir * pxs * dt;
      if (pos >= cycle + 1) pos -= cycle;
      else if (pos <= 0) pos += cycle;
      win.scrollTop = pos;
    } else running = false;
    requestAnimationFrame(frame);
  })(last);
}
loop("vstrack", window.SKILLS || [], skillRow, 46, 1);
loop("vctrack", window.CERTS || [], certRow, 38, -1);
