// Single source of truth for all site content.
// Edit this file to update the portfolio — no component changes needed.

export const profile = {
  name: "Sachin Prasad",
  headline: "Software Engineer | Backend & AI Systems",
  location: "Pune, Maharashtra, India",
  email: "sachinprasad977@gmail.com",
  intro:
    "Computer Engineering student at VIT Pune, building backend and AI systems grounded in real engineering problems. Recently, I built GraphWeave, a hybrid GraphRAG tool that answers questions about codebases with source-level evidence.",
  photo: "/profile.png", // Replace public/profile.png to change the photo.
  resume: "/Sachin_Prasad_Resume.pdf", // Replace public/Sachin_Prasad_Resume.pdf to update.
  links: {
    github: "https://github.com/sachin23052005",
    linkedin: "https://www.linkedin.com/in/sachin-prasad-0b6795308",
    leetcode: "https://leetcode.com/u/BitByBitSachin/",
  },
};

export const heroStats = [
  { value: "8.71", label: "CGPA" },
  { value: "259", label: "LeetCode problems" },
  { value: "1500", label: "Peak contest rating" },
  { value: "IEEE", label: "Published paper" },
];

export const about = {
  paragraphs: [
    "I'm a Computer Engineering student at Vishwakarma Institute of Technology, Pune, with a CGPA of 8.71/10. I enjoy working across backend engineering, data systems and applied AI—especially when the problem calls for understanding how the pieces fit together.",
    "My projects include a PySpark and PostgreSQL transaction pipeline, a C++ operating system simulator, and a diffusion-based model for separating heart and lung sounds. I have also published research at an IEEE conference.",
    "Most recently, I built GraphWeave: a codebase Q&A system that combines AST-derived dependency graphs with semantic retrieval. Its hybrid pipeline scored 77/80 on a 16-question Flask evaluation, compared with 69/80 for semantic retrieval and 38/80 for graph retrieval.",
  ],
  interests: [
    "Software Engineer (SDE)",
    "Backend Developer",
    "AI/ML Engineer",
    "Data Engineer",
    "C++ / Systems Engineer",
  ],
};

export const skillGroups = [
  { title: "Programming", items: ["C", "C++", "Python", "Java", "JavaScript"] },
  {
    title: "Web & Backend",
    items: ["HTML", "CSS", "React.js", "Node.js", "Express.js", "Flask", "FastAPI", "REST APIs"],
  },
  { title: "Databases", items: ["SQL", "PostgreSQL", "MongoDB"] },
  {
    title: "AI / ML",
    items: [
      "LLMs",
      "Transformers",
      "Prompt Engineering",
      "Embeddings",
      "Semantic Search",
      "RAG",
      "GraphRAG",
      "Vector Databases",
      "LoRA/QLoRA",
      "AI Agents",
      "PyTorch",
      "Librosa",
      "Torchaudio",
    ],
  },
  {
    title: "Core CS",
    items: ["DSA", "OOP", "Operating Systems", "DBMS", "System Design"],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "VS Code",
      "GCC",
      "Apache Spark",
      "PySpark",
      "Tree-sitter",
      "NetworkX",
      "ChromaDB",
    ],
  },
];

export const projects = [
  {
    title: "GraphWeave — Hybrid GraphRAG for Codebase Comprehension",
    category: "AI systems · Developer tooling",
    visual: "graph",
    featured: true,
    outcome: {
      value: "77/80",
      label: "Flask evaluation · 16 questions",
      detail: "vs. 69/80 semantic · 38/80 graph",
    },
    pipeline: ["GitHub repository", "Code + call graph", "Grounded answers"],
    description:
      "Ask natural-language questions about a GitHub repository and get answers grounded in source files and code relationships. GraphWeave clones a repository, indexes it with a chosen pipeline, then returns LLM-generated answers with citations.",
    tech: [
      "Python",
      "FastAPI",
      "Tree-sitter",
      "NetworkX",
      "ChromaDB",
      "OpenAI / OpenRouter",
    ],
    highlights: [
      "Built a complete repository-to-answer workflow: clone a GitHub repository, index it, and query it through a web app or CLI.",
      "Parsed Python and JavaScript into AST-backed graphs of files, classes, functions, imports, and call relationships; traversed call paths for dependency and impact questions.",
      "Combined graph paths with ChromaDB semantic retrieval so the hybrid pipeline can use both structural context and relevant source snippets.",
      "Compared the three retrieval strategies on 16 Flask questions: hybrid scored 77/80, semantic scored 69/80, and graph scored 38/80.",
    ],
    github: "https://github.com/sachin23052005/GraphWeave",
  },
  {
    title: "Payment Transaction Data Engineering & Analytics Pipeline",
    category: "Data engineering",
    visual: "transactions",
    description:
      "An end-to-end data engineering pipeline that ingests, validates, transforms and deduplicates around 1M payment transactions, then loads 994K+ processed records into PostgreSQL for analytical querying.",
    tech: ["Python", "PySpark", "Apache Spark", "PostgreSQL", "SQL", "Docker", "PyTest", "Git"],
    highlights: [
      "Built an end-to-end pipeline using Python and PySpark to ingest, validate, transform, deduplicate and process ~1M payment transactions.",
      "Implemented data-quality validation and transformation: invalid-amount checks, duplicate detection, timestamp processing, transaction-hour extraction, and high-value/failed transaction flags.",
      "Designed a scalable CSV → PySpark → Parquet → Spark JDBC → PostgreSQL workflow and loaded 994K+ processed transactions for analytical querying.",
      "Developed SQL analytics for transaction status, payment methods, locations, transaction amounts, and high-value/failed transaction analysis, with automated validation tests using PyTest.",
    ],
    github:
      "https://github.com/sachin23052005/Payment-Transaction-Data-Engineering-Analytics-Pipeline",
  },
  {
    title: "Operating System Simulation — Phase I & Phase II",
    category: "Systems programming",
    visual: "memory",
    description:
      "A mini operating system simulator written in C++ covering job loading, instruction execution, memory management, paging and interrupt handling.",
    tech: ["C++", "Operating Systems", "Memory Management", "Paging"],
    highlights: [
      "Developed a mini operating system simulator in C++ implementing job loading, instruction execution, memory management, paging and interrupt handling.",
      "Simulated CPU operations, memory allocation, page mapping, and I/O instructions including READ and WRITE operations.",
      "Implemented virtual-to-real address mapping, page tables, process execution, and system calls to emulate core operating-system functionality.",
      "Designed error handling for opcode, operand, page fault, time limit, and line limit exceptions.",
    ],
    github: "https://github.com/sachin23052005/Operating-System-Simulator",
  },
  {
    title: "Biomedical Sound Separation Using Diffusion Models",
    category: "Applied AI · Audio",
    visual: "audio",
    description:
      "A deep learning system that uses conditional diffusion networks to separate mixed biomedical audio into heart and lung sounds.",
    tech: ["Python", "PyTorch", "Librosa", "Torchaudio", "Deep Learning"],
    highlights: [
      "Developed a deep learning system using conditional diffusion networks to separate mixed biomedical audio into heart and lung sounds.",
      "Implemented an end-to-end pipeline covering audio preprocessing, spectrogram generation, model training, inference, and waveform reconstruction.",
      "Evaluated model performance using Scale-Invariant Signal-to-Distortion Ratio (SI-SDR) as an objective evaluation metric.",
      "Integrated PyTorch, Librosa and Torchaudio for model development, audio processing and inference, with support for interactive inference.",
    ],
    github:
      "https://github.com/sachin23052005/Biomedical-Sound-Separation-Using-Conditional-Diffusion-Models",
  },
];

export const leetcode = {
  solved: 259,
  easy: 101,
  medium: 128,
  hard: 30,
  currentRating: 1352,
  peakRating: 1500,
  acceptedSubmissions: 302,
  badges: [
    {
      id: "11026066",
      displayName: "100 Days Badge 2026",
      icon: "https://assets.leetcode.com/static_assets/others/100_1080_1080.png",
      creationDate: "2026-11-22",
    },
    {
      id: "10869968",
      displayName: "50 Days Badge 2026",
      icon: "https://assets.leetcode.com/static_assets/others/50_1080_1080.png",
      creationDate: "2026-10-03",
    },
    {
      id: "11064812",
      displayName: "Nov LeetCoding Challenge",
      icon: "https://leetcode.com/static/images/badges/dcc-2026-11.png",
      creationDate: "2026-11-30",
    },
    {
      id: "10949080",
      displayName: "Oct LeetCoding Challenge",
      icon: "https://leetcode.com/static/images/badges/dcc-2026-10.png",
      creationDate: "2026-10-31",
    },
  ],
  activeBadge: {
    displayName: "100 Days Badge 2026",
    icon: "https://assets.leetcode.com/static_assets/others/100_1080_1080.png",
    creationDate: "2026-11-22",
  },
};

export const leetcodeUsername = "BitByBitSachin";

export const achievements = {
  ieee: {
    title: "IEEE Conference Publication",
    description: "Published a research paper at an IEEE conference.",
    url: "", // TODO: paste the IEEE Xplore / DOI link here. Leave empty to show "Link coming soon".
  },
  certification: {
    title: "IBM Full Stack Software Developer",
    issuer: "Coursera",
    description: "Professional certification covering full stack software development.",
  },
};

export const education = {
  school: "Vishwakarma Institute of Technology",
  city: "Pune, Maharashtra",
  degree: "Bachelor of Technology in Computer Engineering",
  cgpa: "8.71 / 10",
  period: "2023 – 2027", // Resume lists "2023 – Present"; 2027 is the expected graduation year.
};

export const learning = {
  aws: {
    title: "AWS",
    note: "Currently learning — theoretical study, not hands-on project experience yet.",
    items: ["EC2", "S3", "IAM", "Lambda"],
  },
  interests: [
    "Large language models and retrieval-augmented generation",
    "Scalable data processing with Apache Spark",
    "System design",
  ],
};
