/* ==============================================================
   sections/contact.js
   The "Copy email" button. The address is the text inside <code id="addr"> in index.html.
   MODIFY: the button labels "Copy email", "Copied" and "Press Ctrl+C" below.
   ============================================================== */

(function () {
  var btn = $("copy"),
    copyT = $("copy-t"),
    addr = $("addr");
  if (!btn || !copyT || !addr) return;
  /* Shows a message on the button for 2 seconds, then restores "Copy email" */
  function flash(t) {
    copyT.textContent = t;
    setTimeout(function () {
      copyT.textContent = "Copy email";
    }, 2000);
  }
  /* Copy the address; if the browser blocks clipboard access, select the text so Ctrl+C works */
  btn.addEventListener("click", function () {
    var fb = function () {
      var r = document.createRange();
      r.selectNodeContents(addr);
      var s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
      flash("Press Ctrl+C");
    };
    try {
      navigator.clipboard.writeText(addr.textContent).then(function () {
        flash("Copied");
      }, fb);
    } catch (e) {
      fb();
    }
  });
})();
