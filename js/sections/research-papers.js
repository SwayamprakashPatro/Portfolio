/* ==============================================================
   sections/research-papers.js
   Builds the paper cards from js/content/papers.js. Needs js/art/paper-previews.js.
   MODIFY: card layout (what each card shows) is paperCard() below.
   ============================================================== */

/* BUILDS ONE PAPER CARD from an object in js/content/papers.js.
   Missing pdf -> "Article coming soon" pill; publication links are shown only when provided. */
function paperCard(p, i) {
  var links = (p.links || [])
    .filter(function (l) {
      return l.href;
    })
    .map(function (l) {
      return (
        '<a class="btn sm" href="' +
        safeUrl(l.href) +
        '" target="_blank" rel="noopener">' +
        esc(l.label) +
        ic("u_arrow") +
        "</a>"
      );
    })
    .join("");
  return (
    '<article class="pcard item" data-h="' +
    (i % 2 ? 1 : 6) +
    '"><div class="paper" aria-hidden="true"><span class="ph">' +
    (p.venue ? esc(p.venue) : "Working paper · " + esc(p.year)) +
    '</span><i class="bar"></i><i class="bar w70"></i><i class="bar l"></i><i class="bar l w85"></i>' +
    paperArt(p.kind) +
    '<i class="bar l"></i><i class="bar l w60"></i><span class="pn">1</span></div>' +
    '<div class="pmeta"><div class="row2"><span class="status' +
    (p.status === "Published" ? " pub" : "") +
    '">' +
    esc(p.status) +
    '</span><span class="yr">' +
    esc(p.year) +
    "</span></div><h3>" +
    esc(p.title) +
    "</h3><p>" +
    esc(p.abstract) +
    "</p>" +
    '<div class="tags">' +
    p.keywords
      .map(function (k) {
        return '<span class="tag">' + esc(k) + "</span>";
      })
      .join("") +
    "</div>" +
    '<div class="links">' +
    (p.pdf
      ? '<a class="btn primary sm" href="' + safeUrl(p.pdf) + '" download>Download article' + ic("u_download") + "</a>"
      : '<span class="btn sm soon" aria-disabled="true">Article coming soon</span>') +
    links +
    "</div></div></article>"
  );
}
/* Fill the research section with all papers */
if ($("papers"))
  $("papers").innerHTML = (window.PAPERS || [])
    .map(function (p, i) {
      return paperCard(p, i);
    })
    .join("");
