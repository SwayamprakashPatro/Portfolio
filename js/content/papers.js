/* ==============================================================
   content/papers.js
   YOUR RESEARCH PAPERS. One object = one card. Put a PDF in assets/papers/ and set pdf: "assets/papers/yourfile.pdf" to enable the Download button.
   MODIFY: copy an object to add a paper, delete one to remove it.
   ============================================================== */

/* ==================== HOW TO ADD OR EDIT A RESEARCH PAPER ====================
   1. Copy the TEMPLATE below, paste it inside the [ ] list under var PAPERS (newest paper first), and fill it in.
   2. To delete a paper, delete its whole { ... }, block. To hide one for now, comment it out, like the example at the bottom of the list.
   3. To make the "Download article" button work:
        a) copy the PDF into the folder assets/papers/   (for example assets/papers/threat-detection.pdf)
        b) set  pdf: "assets/papers/threat-detection.pdf"   (no spaces in the file name)
      While pdf is "" the card shows a grey "Article coming soon" pill instead.
   4. To link the IEEE / journal / arXiv page: put it in links. Example:
        links: [ { label: "View on IEEE", href: "https://ieeexplore.ieee.org/document/XXXXXXX" } ],
      You can list several links. If links is empty, no publication button is shown.
   5. Save the file and refresh the page. Every card is built from this list, so nothing else needs editing.

   TEMPLATE (copy from the next line to the closing "},")
   {
     title: "Full title of the paper",
     kind: "generic",            // picture on the card: "vit" | "detect" | "graph" | "generic"
     status: "Published",        // "Published" shows green. Anything else ("In progress", "Under review") shows neutral.
     year: "2026",
     venue: "IEEE · Aug 22, 2025", // OPTIONAL. Shown on the card's page preview. Delete the line for a working paper.
     abstract: "Two or three sentences about the paper.",
     keywords: ["Keyword one", "Keyword two"],
     pdf: "",                    // "assets/papers/yourfile.pdf" once you add the PDF, else ""
     links: [],                  // [{ label: "View on IEEE", href: "https://..." }] or []
   },
   ============================================================================= */
/* YOUR PAPERS (newest first). Each { ... }, block is one card. */
var PAPERS = [
  {
    title:
      "Real-Time Multi-Modal Threat Detection: Integrating YOLOv11 and EfficientNetV2 via an Adaptive Frontend Framework",
    kind: "detect",
    status: "Published",
    year: "2025",
    venue: "IEEE · Aug 22, 2025",
    abstract:
      "A real-time multi-modal threat detection framework that combines YOLOv11 object detection with EfficientNetV2 image classification through an adaptive frontend, aimed at accuracy, computational efficiency and low inference latency in surveillance scenarios.",
    keywords: ["YOLOv11", "EfficientNetV2", "Real-time", "Surveillance"],
    pdf: "assets/papers/Threat-Detection.pdf",
    links: [],
  },
  {
    title: "Deepfake Detection using Vision Transformers for Medical Imaging",
    kind: "vit",
    status: "In progress",
    year: "2026",
    abstract:
      "Applies Vision Transformers to spot manipulated medical images, extending deepfake detection work from faces to clinical imagery.",
    keywords: ["Vision Transformers", "Medical imaging", "Deepfake detection"],
    pdf: "assets/papers/Deepfake-Paper.pdf",
    links: [],
  },
  /* Earlier idea, not currently listed:
  { title: 'Frequency-Domain Analysis and Cross-Dataset Generalisation for Image Deepfake Detection in KYC', kind: 'vit', status: 'In progress', year: '2026', abstract: '...', keywords: [], pdf: '', links: [] } */
];
