/* ==============================================================
   art/paper-previews.js
   The small illustration on each paper card. paperArt(kind) returns the SVG for: vit, detect, graph or anything else (generic line chart).
   MODIFY: redraw an illustration here, or change its colours in css/09-projects.css.
   ============================================================== */

/* Returns the drawing for a paper kind: "vit" (patch grid), "detect" (boxes), "graph", else a simple chart */
function paperArt(k) {
  if (k === "vit") {
    var h = [2, 5, 8, 9, 13, 16, 21],
      o = "";
    for (var r = 0; r < 4; r++)
      for (var c = 0; c < 6; c++) {
        var i = r * 6 + c,
          on = h.indexOf(i) > -1;
        o +=
          '<rect x="' +
          (8 + c * 24) +
          '" y="' +
          (8 + r * 24) +
          '" width="20" height="20" rx="3" fill="' +
          (on ? "currentColor" : "var(--art-tint-10)") +
          '" fill-opacity="' +
          (on ? ".4" : "1") +
          '" stroke="' +
          (on ? "currentColor" : "var(--art-paper-line)") +
          '"' +
          (on ? ' class="pt d' + (i % 5) + '"' : "") +
          "/>";
      }
    return '<svg viewBox="0 0 152 112" preserveAspectRatio="xMidYMid meet">' + o + "</svg>";
  }
  if (k === "detect")
    return '<svg viewBox="0 0 152 112" preserveAspectRatio="xMidYMid meet"><rect x="8" y="8" width="136" height="96" rx="8" fill="var(--art-tint-08)" stroke="var(--art-paper-line)"/><rect x="22" y="26" width="40" height="34" rx="3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/><rect x="22" y="18" width="26" height="8" rx="2" fill="currentColor"/><rect x="86" y="50" width="44" height="40" rx="3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="4 3"/><rect x="86" y="42" width="26" height="8" rx="2" fill="currentColor"/><circle cx="42" cy="44" r="8" fill="currentColor" fill-opacity=".25"/><path d="M92 82 L104 64 L118 82 Z" fill="currentColor" fill-opacity=".25"/></svg>';
  if (k === "graph")
    return '<svg viewBox="0 0 152 112" preserveAspectRatio="xMidYMid meet"><g stroke="currentColor" stroke-width="1.2" opacity=".6"><line x1="72" y1="58" x2="30" y2="30"/><line x1="72" y1="58" x2="36" y2="90"/><line x1="72" y1="58" x2="112" y2="28"/><line x1="72" y1="58" x2="118" y2="86"/></g><g fill="currentColor"><circle cx="30" cy="30" r="5"/><circle cx="36" cy="90" r="4"/><circle cx="112" cy="28" r="5"/><circle cx="118" cy="86" r="4"/></g><circle cx="72" cy="58" r="11" fill="currentColor" fill-opacity=".2" stroke="currentColor" stroke-width="1.5"/><circle cx="72" cy="58" r="4" fill="currentColor"/></svg>';
  return '<svg viewBox="0 0 152 112"><path d="M16 88 L50 60 L80 74 L120 30" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
}
