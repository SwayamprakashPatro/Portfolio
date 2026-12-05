/* ==============================================================
   core/template-helpers.js
   Helpers for the data-driven sections: ic() icon lookup, esc() HTML-escape, safeUrl() (allows only http(s) and relative paths in hrefs), tag() technology pill.
   MODIFY: TAGICON below maps a technology name to its logo; add a line to give a new tag a logo. Always pass text through esc() and URLs through safeUrl().
   ============================================================== */

/* ic("name") returns the SVG for an icon name (empty string if unknown) */
function ic(k) {
  return ICONS[k] || "";
}
/* esc() makes text safe to put in HTML (turns < > & quotes into harmless codes) */
function esc(t) {
  return String(t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
/* safeUrl() lets only normal web links and relative file paths into href attributes */
/* Only http(s) links and plain relative paths are allowed into href attributes (blocks javascript: and quote break-outs). */
function safeUrl(u) {
  u = String(u == null ? "" : u).trim();
  return /^(https?:\/\/[^\s"'<>`]+|[\w\-.\/%]+)$/i.test(u) ? esc(u) : "#";
}
/* TAGICON: technology name -> logo. Add a line here to give a new tag a logo. */
var TAGICON = {
  Python: "python",
  Java: "java",
  PyTorch: "pytorch",
  Django: "django",
  MySQL: "mysql",
  "React.js": "react",
  React: "react",
  NumPy: "numpy",
  pandas: "pandas",
  AWS: "u_cloud",
  SQL: "u_database",
  GCP: "u_cloud",
  Docker: "u_box",
};
/* tag() builds one technology pill (logo + name) */
function tag(n) {
  return '<span class="tag">' + (TAGICON[n] ? ic(TAGICON[n]) : "") + esc(n) + "</span>";
}
