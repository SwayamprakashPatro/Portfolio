/* ==============================================================
   core/theme-init.js
   Runs in <head> before the page paints, so there is no flash of the wrong theme.
   MODIFY: change "dark" to "light" to make the light theme the default.
   ============================================================== */

document.documentElement.setAttribute("data-theme", "dark");
