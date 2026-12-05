/* ==============================================================
   content/projects.js
   YOUR PROJECTS. One object = one card in the carousel. Nothing else needs touching.
   MODIFY: copy an object to add a project, delete one to remove it. The carousel adapts to any number.
   ============================================================== */

/* ==================== HOW TO ADD OR EDIT A PROJECT ====================
   1. Copy the TEMPLATE below, paste it inside the [ ] list under var PROJECTS, and fill it in. The newest project goes first.
   2. To delete a project, delete its whole { ... }, block. To hide one for now, comment it out, like the example at the bottom of the list.
   3. LINKS:
        repo: "https://github.com/you/project"   shows a "Source" button.   repo: "" or omitted hides the button.
        live: "https://you.github.io/project/"   shows a "Live site" button.  live: "" or omitted hides the button.
   4. The preview picture on the card is an illustration chosen by kind (not a screenshot).

   TEMPLATE (copy from the next line to the closing "},")
   {
     title: "Project name",
     kind: "web",                // picture: ml | vision | web | api | mobile | dashboard | gantt | graph | chat | route | table | generic
                                 // (leave kind out and it is guessed from the tags)
     label: "Full-stack web app · Oct 2026",  // small line above the title: type and date
     slug: "project / view",     // text shown in the preview window bar
     desc: "One or two sentences about what it does.",
     tags: ["Python", "React"],  // technology pills. Names like Python, Java, PyTorch, React, Docker show their logo.
     repo: "",                   // GitHub link or "" to hide the button
     live: "",                   // live website link or "" to hide the button
   },

   kind picks the illustration:
     ml model/neural network | vision detection boxes | web website | api backend | mobile app screens | dashboard charts
     gantt timeline | graph network | chat assistant | route map | table records | generic neutral grid
   ====================================================================== */
/* YOUR PROJECTS (newest first). Each { ... }, block is one card. */
var PROJECTS = [
  {
    title: "OScope: See inside your OS",
    kind: "gantt",
    label: "Learning tool · Oct 2026",
    slug: "oscope / step-through",
    desc: "Type your own processes, page references or resource graph, pick an algorithm and step through the answer. Every result is computed from your input.",
    tags: ["JavaScript", "HTML", "CSS"],
    repo: "https://github.com/SwayamprakashPatro/OScope",
    live: "https://swayamprakashpatro.github.io/OScope/",
  },
  {
    title: "FIRElytics: FIRE Planner",
    kind: "dashboard",
    label: "Full-stack web app · Oct 2026",
    slug: "firelytics / planner",
    desc: "Financial independence planner with onboarding and a dashboard. Calculates lean, regular and fat FIRE targets with Indian tax and insurance rules.",
    tags: ["TypeScript", "Next.js", "Supabase", "Tailwind CSS"],
    repo: "https://github.com/SwayamprakashPatro/FIRElytics",
  },
  {
    title: "Deepfake Detection using Vision Transformer",
    kind: "ml",
    label: "Computer vision · Oct 2026",
    slug: "deepfake-vit / classify",
    desc: "Vision Transformer that classifies facial images as real or manipulated, with Grad-CAM to show what drives each decision.",
    tags: ["Python", "PyTorch", "ViT", "Grad-CAM", "CUDA"],
  },
  {
    title: "Financial Fraud Detection using GraphSAGE",
    kind: "graph",
    label: "Graph ML · Aug 2026",
    slug: "fraud-graphsage / score",
    desc: "Graph ML pipeline that scores fraudulent transactions, with a FastAPI backend and an interactive D3 dashboard for risk monitoring.",
    tags: ["Python", "PyTorch", "FastAPI", "MySQL", "D3.js"],
    repo: "https://github.com/SwayamprakashPatro/Fraud-Detecion",
  },
  {
    title: "Weapon Detection for X-ray Scans",
    kind: "vision",
    label: "Computer vision · Jun 2025",
    slug: "weapon-detect / inference",
    desc: "Deep learning weapon detection for X-ray security scans, with image preprocessing and EfficientNetV2 training.",
    tags: ["PyTorch", "EfficientNetV2", "Albumentations", "CUDA"],
    repo: "https://github.com/aryan-dani/Threat_Detection_System",
  },
  /* Earlier projects that are not on the current resume. Move one back into the list above to show it again:
  { title: 'Advisor App', kind: 'chat', label: 'Full stack', slug: 'advisor-app / chat', desc: 'Scalable advisory platform with modular UI components and a maintainable backend.', tags: ['JavaScript', 'Django', 'AWS'], repo: 'https://github.com/3pkm/Better-AdvisorOP' },
  { title: 'Travel Planner', kind: 'route', label: 'Data-driven app', slug: 'travel-planner / itinerary', desc: 'Generates optimised itineraries and budgets from structured data.', tags: ['JavaScript', 'SQL'], repo: '' },
  { title: 'Sales Data Management System', kind: 'table', label: 'Backend and data', slug: 'sales-system / records', desc: 'Reliable CRUD operations and reporting, built around data integrity.', tags: ['Java', 'MySQL'], repo: '' }
  */
];
