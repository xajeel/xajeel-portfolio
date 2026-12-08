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
    slug: "smart-healthcare-diagnosis",
    title: "Smart Healthcare Diagnosis",
    area: "Medical imaging",
    art: "scan",
    tagline: "Deep learning triage for chest X-rays and brain MRIs.",
    context: "Medical imaging",
    overview:
      "A diagnostic system that classifies chest X-rays and brain MRIs, reports confidence for each disease and helps prioritise urgent cases.",
    pipeline: ["Scan upload", "Preprocessing", "Classifier", "Probabilities & priority", "Clinician UI"],
    built: [
      "Built a deep learning diagnostic system for analysing chest X-rays and brain MRIs.",
      "Implemented PyTorch and Transformer architectures to classify diseases such as tuberculosis and pneumonia with high accuracy and confidence scores.",
      "Created a real-time Flask inference API and deployed it on Google Cloud for secure, scalable clinical access.",
      "Added probability-distribution charts, disease prioritisation and file uploads with TailwindCSS and JavaScript.",
    ],
    stack: ["PyTorch", "Transformers", "Flask", "Docker", "TailwindCSS", "GCP"],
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
