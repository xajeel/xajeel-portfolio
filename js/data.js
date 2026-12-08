/*
  All site content lives here. Edit this file to update the portfolio.
  Company logos: drop an image in images/logos/ and set `logo` to its path.
  Until then a lettered tile is shown.
*/
window.SITE = {
  name: "Muhammad Sajeel",
  role: "AI Engineer",
  location: "Sahiwal, Pakistan",
  email: "sajeel135@gmail.com",
  linkedin: "https://www.linkedin.com/in/msajeel/",
  github: "https://github.com/xajeel",
  x: "", // your X profile, e.g. "https://x.com/<handle>"; the X icon shows once this is set
  cv: "assets/Muhammad-Sajeel-CV.pdf",
  avatar: "images/avatar.webp", // small photo next to your name on blog posts
};

window.EXPERIENCE = [
  {
    company: "Eraviya Solutions",
    initials: "ER",
    color: "#1f5fb8",
    logo: "images/logos/eraviya.png",
    role: "AI Engineer",
    period: "Dec 2025 – present",
    highlight: "Real-time voice AI agents for business calls",
    tag: "Voice AI",
    points: [
      "Developed real-time voice AI agents for automated business calling, with low-latency speech-to-text and text-to-speech for natural conversation flow.",
      "Architected multi-agent systems that run end-to-end business workflows over WhatsApp and resolve customer inquiries without human intervention.",
      "Designed agent orchestration logic that joins specialised agents into one customer-facing system.",
    ],
  },
  {
    company: "AI 3D Scanning Solutions Inc.",
    initials: "3D",
    color: "#e0369b",
    logo: "images/logos/ai-3d-scanning.png",
    role: "AI Engineer",
    period: "Apr 2025 – Dec 2025",
    highlight: "Gaussian Splatting for real-time 3D",
    tag: "3D vision",
    points: [
      "Led the development of computer vision pipelines for 2D-to-3D reconstruction, turning flat image datasets into precise 3D models.",
      "Implemented Gaussian Splatting to improve real-time 3D representations and rendering performance.",
      "Built and trained custom PyTorch and Transformer models for texture mapping and object segmentation.",
    ],
  },
  {
    company: "Medtronix Systems",
    initials: "MX",
    color: "#2e9e6b",
    logo: "images/logos/medtronix.png",
    role: "AI Engineer",
    period: "Jul 2024 – Mar 2025",
    highlight: "FastAPI model APIs for medical imaging",
    tag: "Medical AI",
    points: [
      "Designed and deployed AI model APIs for diagnostic classification and medical image processing with FastAPI.",
      "Managed the full ML lifecycle: data preprocessing, training, evaluation and deployment.",
      "Implemented model logging, versioning and rollback, making CI/CD more reliable.",
      "Led sprint planning and documentation, improving cross-team collaboration on AI systems.",
    ],
  },
  {
    company: "Zentronix Solutions",
    initials: "ZX",
    color: "#e0803a",
    logo: "",
    role: "AI Software Developer, part-time",
    period: "Jun 2023 – Jul 2024",
    highlight: "AI agent for clinical trial reports",
    tag: "AI agents",
    points: [
      "Developed an end-to-end AI agent that generates clinical trial reports by combining structured data with real-time research.",
      "Designed a research-and-writing pipeline that cut manual report compilation for clients.",
      "Created a separate AI agent that auto-generates creative content from Adobe InDesign templates.",
    ],
  },
  {
    company: "Bahauddin Zakariya University",
    initials: "BZ",
    color: "#0d0d0d",
    logo: "",
    role: "BS Physics",
    period: "2018 – 2022",
    highlight: "Machine Learning and Deep Learning Specializations",
    tag: "Education",
    points: ["BS Physics, Multan.", "Certifications: Machine Learning Specialization and Deep Learning Specialization."],
  },
];

window.PROJECTS = [
  {
    slug: "gaussian-splatting-3d-reconstruction",
    title: "2D → 3D Reconstruction",
    area: "3D vision",
    art: "splat",
    tagline: "Real-time 3D models from flat photos with Gaussian Splatting.",
    context: "Built at AI 3D Scanning Solutions Inc., 2025",
    overview:
      "Computer vision pipelines that turn ordinary multi-view photo sets into accurate, high-fidelity 3D models that render in real time.",
    pipeline: ["Multi-view photos", "Depth & segmentation", "Gaussian Splatting", "Texture mapping", "Real-time 3D"],
    built: [
      "Led the development of 2D-to-3D reconstruction pipelines that generate digital models from flat image datasets.",
      "Researched and implemented Gaussian Splatting for high-fidelity, real-time 3D representations with better rendering performance.",
      "Built and trained custom PyTorch and Transformer models for texture mapping, depth estimation and object segmentation.",
      "Reduced model training time by 30% through data augmentation and distributed training.",
      "Worked with frontend and product teams so AI features matched product requirements and user experience.",
    ],
    stack: ["PyTorch", "Transformers", "Gaussian Splatting", "Distributed training"],
  },
  {
    slug: "bugledger-mcp",
    title: "Bug Ledger",
    area: "Developer tools / MCP",
    art: "ledger",
    tagline: "MCP server that gives AI coding agents a memory of the bugs you already fixed.",
    context: "Open source, published on PyPI, 2026",
    overview:
      "A local MCP server that keeps a ledger of fixed bugs. Before an AI coding agent writes code in an area it checks the past bugs there, and while debugging it searches them, so the same bug isn't fixed twice. Everything stays on your machine in one SQLite file.",
    pipeline: ["Fix a bug", "/logbug drafts the record", "You approve", "SQLite ledger", "Agent checks it before coding"],
    architecture: [
      {
        src: "images/projects/bugledger-mcp/architecture.webp",
        alt: "The developer runs /logbug in Claude Code or Cursor, which talks to the bugledger-mcp server over stdio. The server's tools read and write a local SQLite ledger and the project's git repo, and get_guardrails writes Semgrep rules that CI enforces.",
        caption: "The MCP client, the server's tools and the local data they use. Nothing leaves the machine.",
        width: 2400,
        height: 1142,
      },
    ],
    // Interactive diagram under "How it works" (drawn by js/flow.js). Coordinates are in a 1000 x 500 box.
    flow: {
      groups: [
        { id: "machine", label: "Your machine: local, no cloud", x: 130, y: 20, w: 720, h: 470, tone: "plain" },
        {
          id: "server",
          label: "bugledger-mcp server",
          x: 305,
          y: 62,
          w: 240,
          h: 412,
          tone: "violet",
          title: "bugledger-mcp server",
          kind: "Python, FastMCP, run with uvx",
          text: "The MCP server the client starts with uvx bugledger-mcp. It makes no network calls. Besides the tools shown, it has list_areas to keep area names consistent, update_bug and delete_bug to correct records, and resolve_bug to hide a bug once a guardrail covers it.",
        },
        {
          id: "data",
          label: "Your data: stays on your machine",
          x: 575,
          y: 62,
          w: 260,
          h: 412,
          tone: "green",
          title: "Your data",
          kind: "Local files only",
          text: "Everything the server stores or reads stays on your machine: the ledger file, your git repo and the Semgrep rules in your project.",
        },
      ],
      nodes: [
        { id: "dev", label: "You", sub: "developer", x: 10, y: 215, w: 86, h: 60, title: "You (developer)", kind: "Person", text: "Fix bugs as usual. After a fix, run /logbug. Nothing is stored until you approve the draft the agent shows you." },
        { id: "client", label: "Claude Code", sub: "or Cursor", x: 150, y: 200, w: 130, h: 90, title: "Claude Code or Cursor", kind: "MCP client", text: "Starts the server with uvx bugledger-mcp and talks to it over stdio. On connect, the server tells the agent to call get_patterns before coding and search_bugs while debugging. Codex CLI, Windsurf, Zed and Continue work too." },
        { id: "logbug", label: "/logbug", sub: "prompt", x: 325, y: 98, w: 200, h: 50, title: "/logbug prompt", kind: "Slash command", text: "Checks that the session really contained a bug fix, drafts the symptom, root cause, feature area and stack, and shows you the draft. It stores the record only after you say yes. Feature work and refactors are refused." },
        { id: "record", label: "record_bug", sub: "tool", x: 325, y: 172, w: 200, h: 50, title: "record_bug", kind: "Tool", text: "Stores a confirmed bug with its root cause and fix diff. It runs git show <commit> locally to capture the diff, and rejects a fix reference that isn't a commit hash." },
        { id: "patterns", label: "get_patterns", sub: "tool", x: 325, y: 246, w: 200, h: 50, title: "get_patterns", kind: "Tool", text: "Returns the past bugs for a feature area and project, one line each and capped at 30 lines, optionally filtered by stack. The agent calls it before writing code in that area." },
        { id: "search", label: "search_bugs", sub: "tool", x: 325, y: 320, w: 200, h: 50, title: "search_bugs", kind: "Tool", text: "Full-text search over symptoms and root causes. While debugging, the agent pastes the error text as is." },
        { id: "guard", label: "get_guardrails", sub: "tool", x: 325, y: 394, w: 200, h: 50, title: "get_guardrails", kind: "Tool", text: "Returns hand-written Semgrep rules for classic agent mistakes, such as SQL and shell injection, hardcoded secrets, unsafe deserialization, eval and open CORS, plus the CI workflow that installs them." },
        { id: "repo", label: "Project repo", sub: "git", x: 595, y: 98, w: 220, h: 56, title: "Project repo", kind: "git", text: "Your project's own repository. record_bug reads the fix diff from it with git show. Diffs are stored in the ledger, are never returned by get_patterns and never leave your machine." },
        { id: "ledger", label: "ledger.db", sub: "SQLite + FTS5", x: 595, y: 196, w: 220, h: 116, shape: "db", title: "ledger.db", kind: "SQLite with full-text search", text: "One SQLite file in ~/.bugledger/, or in $BUGLEDGER_HOME if that is set. You can delete it any time; it is recreated on the next start." },
        { id: "rules", label: "Semgrep rules", sub: ".bugledger/ in your repo", x: 595, y: 384, w: 220, h: 70, title: "Semgrep starter rules", kind: "Files in your repo", text: "The agent writes the rules to .bugledger/ and adds one workflow file. Existing CI files are never touched. Delete a rule file to drop that rule." },
        { id: "ci", label: "CI", sub: "blocks the PR", x: 868, y: 384, w: 120, h: 70, tone: "orange", title: "CI", kind: "Pull request checks", text: "The workflow runs the rules on every pull request. ERROR rules block the pull request; WARNING rules only report." },
      ],
      edges: [
        { id: "e-dev", from: "dev", to: "client", d: "M96,245 H150", label: "/logbug", lx: 123, ly: 236 },
        { id: "e-logbug", from: "client", to: "logbug", d: "M280,245 H300 V123 H325" },
        { id: "e-record", from: "client", to: "record", d: "M280,245 H300 V197 H325" },
        { id: "e-patterns", from: "client", to: "patterns", d: "M280,245 H300 V271 H325" },
        { id: "e-search", from: "client", to: "search", d: "M280,245 H300 V345 H325" },
        { id: "e-guard", from: "client", to: "guard", d: "M280,245 H300 V419 H325" },
        { id: "e-approve", from: "logbug", to: "record", d: "M425,148 V172" },
        { id: "e-git", from: "record", to: "repo", d: "M525,190 H560 V126 H595" },
        { id: "e-insert", from: "record", to: "ledger", d: "M525,204 H570 V236 H595" },
        { id: "e-read", from: "patterns", to: "ledger", d: "M525,271 H595" },
        { id: "e-fts", from: "search", to: "ledger", d: "M525,345 H570 V294 H595" },
        { id: "e-write", from: "guard", to: "rules", d: "M525,419 H595" },
        { id: "e-ci", from: "rules", to: "ci", d: "M815,419 H868" },
      ],
      flows: [
        {
          id: "log",
          label: "Log a fix",
          steps: [
            { edge: "e-dev", text: "You run /logbug after fixing a bug." },
            { edge: "e-logbug", text: "The client runs the /logbug prompt over MCP." },
            { edge: "e-approve", text: "You approve the draft, and the agent calls record_bug." },
            { edge: "e-git", text: "record_bug runs git show to read the fix diff." },
            { edge: "e-insert", text: "The bug, its root cause and the diff are stored in ledger.db." },
          ],
        },
        {
          id: "patterns",
          label: "Before coding",
          steps: [
            { edge: "e-patterns", text: "Before coding in an area, the agent calls get_patterns." },
            { edge: "e-read", text: "The newest bugs for that area and project are read from the ledger." },
            { edge: "e-read", back: true, text: "One line per past bug comes back, at most 30." },
            { edge: "e-patterns", back: true, text: "The agent accounts for each of them before writing code." },
          ],
        },
        {
          id: "search",
          label: "While debugging",
          steps: [
            { edge: "e-search", text: "While debugging, the agent calls search_bugs with the error text." },
            { edge: "e-fts", text: "Full-text search runs over symptoms and root causes." },
            { edge: "e-fts", back: true, text: "Matching bugs come back." },
            { edge: "e-search", back: true, text: "The agent sees how the same error was fixed before." },
          ],
        },
        {
          id: "guard",
          label: "Guardrails",
          steps: [
            { edge: "e-guard", text: "The agent calls get_guardrails for the project's stack." },
            { edge: "e-write", text: "Semgrep rules and one workflow file are written to .bugledger/." },
            { edge: "e-ci", text: "CI runs the rules on each pull request. ERROR rules block the merge." },
          ],
        },
      ],
    },
    built: [
      "Built a local-first MCP server in Python with FastMCP that stores confirmed bug fixes in one SQLite file with full-text search, and makes no network calls.",
      "Designed the agent's tools: get_patterns before coding in a feature area, search_bugs with the raw error text while debugging, and tools to record, update, delete and resolve bugs.",
      "Wrote the /logbug prompt, which checks that the session really fixed a bug, drafts the symptom, root cause and feature area, and stores the record only after the developer approves.",
      "Added get_guardrails, which installs hand-written Semgrep rules for common agent mistakes and a CI workflow, so the same bug can't merge twice.",
      "Published it on PyPI as bugledger-mcp with release-gated publishing. It runs in Claude Code, Cursor and other MCP clients through uvx.",
    ],
    stack: ["Python", "FastMCP", "SQLite", "Semgrep", "MCP", "uv"],
    repo: "https://github.com/xajeel/bugledger-mcp",
    // Numbers under the overview. `pypi` reads the saved download count (scripts/pypi-downloads.py)
    // and shows it rounded down, e.g. 595 -> "590+".
    stats: [
      { pypi: "bugledger-mcp", label: "package installs from PyPI" },
      { value: "8", label: "MCP tools" },
      { value: "6+", label: "MCP clients supported" },
    ],
  },
  {
    slug: "invoice-vendor-optimization",
    title: "Invoice Intelligence",
    area: "Document AI",
    art: "doc",
    tagline: "Reads PDF invoices and recommends cheaper vendors.",
    context: "Document AI",
    overview:
      "An AI pipeline that extracts structured data from PDF invoices, compares it against a vendor database and suggests cost-effective alternatives.",
    pipeline: ["PDF invoice", "Vision AI OCR", "Gemini extraction", "Vendor matching", "REST API"],
    built: [
      "Extracted structured data from PDF invoices with Google Vision AI OCR, then processed it with Google Gemini.",
      "Wrote matching logic that compares extracted line items with a predefined vendor database and recommends cheaper vendors.",
      "Exposed the whole flow as a FastAPI REST API for integration with external systems.",
    ],
    stack: ["Python", "FastAPI", "Google Vision AI", "Google Gemini", "GCP"],
  },
  {
    slug: "dg-matrix-voice-agent",
    title: "DG Matrix Voice Agent",
    area: "Voice AI",
    art: "wave",
    tagline: "An AI voice assistant that answers real support calls.",
    context: "Conversational AI",
    overview:
      "A real-time voice agent that handles customer-support calls for DG Matrix: answering FAQs, explaining products and routing to a human when needed.",
    pipeline: ["Incoming call", "Speech & NLU", "Conversation flow", "Answer or hand-off", "Demo site"],
    built: [
      "Built an AI voice assistant for real-time customer-support calls, covering FAQs, product explanations and hand-off to human agents.",
      "Designed conversational flows and natural-language understanding in VAPI AI for smooth, human-like conversations.",
      "Deployed on Google Cloud and built a fully branded React landing page used in live demos and client presentations.",
    ],
    stack: ["Python", "VAPI AI", "React", "Docker", "Google Cloud"],
  },
  {
    slug: "linkedin-email-scraper",
    title: "LinkedIn Email Scraper",
    area: "Automation",
    art: "graph",
    tagline: "Selenium automation that exports connection contacts to CSV.",
    context: "Automation",
    overview:
      "A Python automation tool that collects names and emails from a user's own LinkedIn connections and exports them for CRM or outreach.",
    pipeline: ["Cookie session", "Smart scrolling", "Profile parsing", "Retries", "CSV export"],
    built: [
      "Built a Python and Selenium automation tool that scrapes contact information from a user's connections.",
      "Designed intelligent scrolling, profile parsing and structured CSV export for CRM or outreach workflows.",
      "Supported session-cookie authentication and error handling to keep long runs from breaking.",
    ],
    stack: ["Python", "Selenium", "Docker", "Google Cloud"],
  },
];

// Tools slider under the hero. `icon` is an image path: official logos saved in images/tools/,
// or a Devicon / Simple Icons CDN URL. `glyph` names the drawn icon in js/home.js (Large Language Models).
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const SIMPLE = "https://cdn.simpleicons.org";
window.TOOLS = [
  { name: "PyTorch", icon: `${DEVICON}/pytorch/pytorch-original.svg` },
  { name: "Rust", icon: `${DEVICON}/rust/rust-original.svg` },
  { name: "OpenCV", icon: `${DEVICON}/opencv/opencv-original.svg` },
  { name: "LangChain", icon: "images/tools/langchain.svg" },
  { name: "LangGraph", icon: "images/tools/langgraph.svg" },
  { name: "FastAPI", icon: `${DEVICON}/fastapi/fastapi-original.svg` },
  { name: "Docker", icon: `${DEVICON}/docker/docker-original.svg` },
  { name: "AWS", icon: `${DEVICON}/amazonwebservices/amazonwebservices-original-wordmark.svg` },
  { name: "Google Cloud", icon: "images/tools/google-cloud.png" },
  { name: "Next.js", icon: `${DEVICON}/nextjs/nextjs-original.svg` },
  { name: "Transformers", icon: `${SIMPLE}/huggingface` },
  { name: "Large Language Models", glyph: "llm" },
  { name: "Azure", icon: `${DEVICON}/azure/azure-original.svg` },
  { name: "Vertex AI", icon: "images/tools/vertex-ai.svg" },
]
