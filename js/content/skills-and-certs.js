/* ==============================================================
   content/skills-and-certs.js
   YOUR SKILLS and CERTIFICATIONS (the two scrolling lists).
   MODIFY: copy an object to add one, delete one to remove it. Lists that fit without scrolling are shown still; longer lists loop.
   ============================================================== */

/* ==================== HOW TO EDIT SKILLS AND CERTIFICATES ====================
   SKILLS  (left list: click a skill to see where you used it)
     { n: "Python",             // name shown
       i: "python",            // icon name from js/core/icon-library.js (python, java, docker, github ... or u_cloud, u_database ...)
       u: [                    // "Used in" chips
         { t: "Project name" },                              // plain chip
         { t: "Weapon Detection", h: "https://github.com/..." }  // chip that opens a link (h = link)
       ] },

   CERTIFICATES  (right list: click one to see its description and provider)
     { n: "Docker Foundations",  // certificate name
       y: "2025",                // year ("" to hide)
       i: "u_box",               // icon name
       d: "One sentence about what it covers.",
       prov: "LinkedIn Learning" // PROVIDER name. Leave "" and a grey "Provider" placeholder pill is shown until you fill it in.
     },

   To add one: copy a line/block, paste it in the list, edit it. To remove one: delete its block.
   Short lists show still; long lists scroll and loop automatically.
   ============================================================================== */

/* Shortcuts for repeated links (use as h: REPO_W). MODIFY the URLs or delete if unused. */
var REPO_W = "https://github.com/aryan-dani/Threat_Detection_System",
  REPO_A = "https://github.com/3pkm/Better-AdvisorOP";
/* SKILLS list. Each { ... }, block is one row. */
var SKILLS = [
  {
    n: "Python",
    i: "python",
    u: [
      { t: "Deepfake Detection (ViT)" },
      { t: "Fraud Detection (GraphSAGE)" },
      { t: "Weapon Detection", h: REPO_W },
      { t: "ML models at Stralynn" },
    ],
  },
  {
    n: "PyTorch",
    i: "pytorch",
    u: [
      { t: "Deepfake Detection (ViT)" },
      { t: "Fraud Detection (GraphSAGE)" },
      { t: "Weapon Detection", h: REPO_W },
      { t: "AI Developer role at Stralynn" },
    ],
  },
  {
    n: "Computer Vision",
    i: "u_eye",
    u: [{ t: "Deepfake Detection (ViT)" }, { t: "Weapon Detection", h: REPO_W }],
  },
  {
    n: "Machine Learning",
    i: "u_cpu",
    u: [{ t: "8+ models at Stralynn" }, { t: "Fraud Detection (GraphSAGE)" }],
  },
  {
    n: "React",
    i: "react",
    u: [
      { t: "UI prototypes at Stralynn" },
      { t: "FIRElytics (Next.js)", h: "https://github.com/SwayamprakashPatro/FIRElytics" },
    ],
  },
  {
    n: "Node.js and REST APIs",
    i: "u_server",
    u: [{ t: "FastAPI backend, Fraud Detection" }, { t: "Full Stack Developer certificate" }],
  },
  { n: "Django", i: "django", u: [{ t: "Full Stack Developer certificate" }] },
  { n: "Java", i: "java", u: [{ t: "Data Structure and Algorithm with Java" }, { t: "Java Foundations" }] },
  {
    n: "JavaScript",
    i: "u_code",
    u: [
      { t: "OScope", h: "https://github.com/SwayamprakashPatro/OScope" },
      { t: "D3.js dashboard, Fraud Detection" },
      { t: "JavaScript Foundations" },
    ],
  },
  {
    n: "SQL and MySQL",
    i: "mysql",
    u: [{ t: "Fraud Detection (GraphSAGE)" }, { t: "CRM components at Stralynn" }],
  },
  { n: "NoSQL and database design", i: "u_database", u: [{ t: "Full Stack Developer certificate" }] },
  { n: "Docker", i: "u_box", u: [{ t: "Production services at Stralynn" }, { t: "Docker Foundations" }] },
  {
    n: "Google Cloud",
    i: "u_cloud",
    u: [{ t: "Production services at Stralynn" }, { t: "Foundations of Cloud Computing" }],
  },
  { n: "CUDA", i: "u_cpu", u: [{ t: "Deepfake Detection (ViT)" }, { t: "Weapon Detection", h: REPO_W }] },
  {
    n: "System design",
    i: "u_network",
    u: [{ t: "Architecture at Stralynn" }, { t: "Microservices Foundations" }],
  },
  {
    n: "Git and GitHub",
    i: "github",
    u: [{ t: "All project repositories" }, { t: "Career Essentials with GitHub" }],
  },
  { n: "Figma and UI-UX", i: "u_pen", u: [{ t: "Design Experiences with Figma" }] },
  {
    n: "Agile and Jira",
    i: "u_kanban",
    u: [{ t: "Cross-team delivery at Stralynn" }, { t: "Agile Project Management certificate" }],
  },
];
/* prov: the provider name (for example 'Oracle'); an empty prov shows a placeholder pill. */
/* CERTIFICATES list. Each { ... }, block is one row. Fill prov: "" with the provider name. */
var CERTS = [
  {
    n: "Data Structure and Algorithm with Java",
    y: "2025",
    i: "java",
    d: "Core data structures and algorithms in Java, with a focus on problem solving and efficient code.",
    prov: "",
  },
  {
    n: "Java Foundations",
    y: "2025",
    i: "java",
    d: "Java syntax, object-oriented principles and building applications with clean, structured code.",
    prov: "",
  },
  {
    n: "JavaScript Foundations",
    y: "2025",
    i: "u_code",
    d: "Logic, DOM manipulation and scripting for interactive web experiences.",
    prov: "",
  },
  {
    n: "Full Stack Developer",
    y: "2025",
    i: "u_layers",
    d: "End-to-end web applications across frontend, backend, databases, APIs and deployment.",
    prov: "",
  },
  {
    n: "Docker Foundations",
    y: "2025",
    i: "u_box",
    d: "Containerisation concepts and managing Docker containers for simpler deployment.",
    prov: "",
  },
  {
    n: "Microservices Foundations",
    y: "2025",
    i: "u_server",
    d: "Designing scalable systems with microservices: communication, modularity and resilience.",
    prov: "",
  },
  {
    n: "Agile Project Management",
    y: "2025",
    i: "u_kanban",
    d: "Agile principles, sprint planning and iterative delivery.",
    prov: "",
  },
  {
    n: "Design Experiences with Figma",
    y: "2025",
    i: "u_pen",
    d: "Designing interfaces, building prototypes and collaborating in Figma.",
    prov: "",
  },
  {
    n: "Foundations of Cloud Computing",
    y: "",
    i: "u_cloud",
    d: "Core cloud concepts: services, deployment models and how applications run at scale.",
    prov: "",
  },
  {
    n: "Career Essentials with GitHub",
    y: "2025",
    i: "github",
    d: "Version control, pull requests and collaboration workflows on GitHub.",
    prov: "",
  },
];
