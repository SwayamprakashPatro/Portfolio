/* ==============================================================
   core/dom-and-theme.js
   Shared globals used by every other script (loaded first): root, reduce (reduced-motion flag), $ (getElementById), isDark(), theme toggle, and window.__spin (drag state shared by the orbit and the 3D sphere).
   ============================================================== */

/* Drag state shared by the orbit icons and the 3D sphere: vx/vy = spin speed, down = mouse is held */
window.__spin = { vx: 0, vy: 0, down: false };
/* Shortcuts used by all other scripts */
var root = document.documentElement;
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var mq = window.matchMedia("(prefers-color-scheme: dark)");
var $ = function (id) {
  return document.getElementById(id);
};

/* Theme */
function isDark() {
  var t = root.getAttribute("data-theme");
  return t ? t === "dark" : mq.matches;
}
/* Swap the moon/sun icon and recolour the 3D sphere to match the theme */
function syncTheme() {
  if ($("ico-moon")) $("ico-moon").hidden = isDark();
  if ($("ico-sun")) $("ico-sun").hidden = !isDark();
  if (window.__netColors) window.__netColors();
}
/* Theme button: flips light/dark. Safe if you delete the button from the HTML. */
if ($("theme"))
  $("theme").addEventListener("click", function () {
    root.setAttribute("data-theme", isDark() ? "light" : "dark");
    syncTheme();
  });
if (mq.addEventListener) mq.addEventListener("change", syncTheme);
syncTheme();
