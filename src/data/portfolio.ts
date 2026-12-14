export interface ArchitectureNode {
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  highlights: ProjectHighlight[];
  architecture: ArchitectureNode[];
  metrics: { label: string; value: string }[];
}

export interface SkillItem {
  name: string;
  context: string;
  usedIn: string[];
  detail: string;
}

export interface SkillGroup {
  index: string;
  id: 'languages' | 'fullstack' | 'ml' | 'gate';
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface Principle {
  index: string;
  title: string;
  description: string;
  example: string;
}

export interface Achievement {
  index: string;
  title: string;
  tag: string;
  detail: string;
}

export interface Publication {
  title: string;
  author: string;
  status: string;
  model: string;
  accuracy: string;
  highlights: string[];
}

export interface ContactPreset {
  label: string;
  subject: string;
  template: string;
}

export const PROFILE = {
  monogram: 'KSN',
  name: 'Ketan Singh Niranjan',
  shortName: 'KETAN NIRANJAN',
  role: 'GATE 2026 Qualified · B.Tech CSE (AI & ML) · Full-Stack & ML Builder',
  headlinePrefix: 'Engineer & ML Builder',
  headlineEmphasis: 'Based in Ghaziabad.',
  coordinates: '28.6692° N, 77.4538° E',
  bio: 'Final-year B.Tech (CSE – AI & ML) student at NITRA Technical Campus, Ghaziabad (CGPA 7.5). GATE 2026 qualified with 200+ LeetCode problems solved in C++, backed by a pending ML/NLP research publication and end-to-end full-stack & Streamlit AI builds.',
  location: 'Ghaziabad, UP, India',
  college: 'NITRA Technical Campus, Ghaziabad',
  degree: 'B.Tech in CSE (AI & ML) · 4th Year (CGPA: 7.5)',
  gateStatus: 'GATE 2026 Qualified',
  leetcodeStats: '200+ Problems Solved (C++)',
  phone: '+91 8858107846',
  phoneRaw: '8858107846',
  email: 'ketansinghniranjan24@gmail.com',
  github: 'https://github.com/KetanNiranjan8858',
  githubHandle: 'KetanNiranjan8858',
  linkedin: 'https://www.linkedin.com/in/ketan-niranjan-3a26a429a/',
  leetcode: 'https://leetcode.com/u/ketansinghniranjan/',
  leetcodeHandle: 'ketansinghniranjan',
  statusLabel: 'GATE 2026 QUALIFIED · 200+ LEETCODE · CSE (AI & ML)',
};

export const PUBLICATION: Publication = {
  title:
    'AI-Based Disease Prediction and Emergency Suggestion System Using Machine Learning and NLP',
  author: 'Ketan Singh Niranjan',
  status: 'To Be Published',
  model: 'Random Forest Classifier + NLP',
  accuracy: '~92.6% Accuracy',
  highlights: [
    'Curated and prepared the emergency symptoms dataset used to train the disease prediction module.',
    'Trained and evaluated a Random Forest machine learning classifier, achieving ~92.6% prediction accuracy alongside emergency action suggestions.',
  ],
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    index: '01',
    title: 'Qualified GATE 2026',
    tag: 'Scorecard Verified',
    detail: 'Cleared GATE 2026 across core CS theory, algorithms, OS, DBMS, and Computer Networks.',
  },
  {
    index: '02',
    title: '200+ LeetCode Problems Solved',
    tag: 'DSA in C++',
    detail: 'Consistent practice on trees, graphs, dynamic programming, and time-space optimization.',
  },
  {
    index: '03',
    title: 'NIT Rourkela Hackathon',
    tag: 'Certificate',
    detail: 'Built and pitched rapid technical solutions in a competitive national-level hackathon.',
  },
  {
    index: '04',
    title: 'Amity University, Gwalior Hackathon',
    tag: 'Participant',
    detail: 'Collaborated under tight time constraints on end-to-end product prototyping.',
  },
];

/**
 * Add future projects to this array — cards and architecture modals update automatically.
 */
export const PROJECTS: Project[] = [
  {
    id: 'edumind-ai',
    index: 'FIG. 01',
    name: 'EduMind AI',
    category: 'Flagship Dispatch · Full-Stack AI & CBT Engine',
    tagline:
      'Turns raw PDFs, lecture notes, and media into GATE-grade Computer-Based Tests powered by Google Gemini.',
    summary:
      'An end-to-end educational workspace and competitive exam simulator rivaling GATE and TCS NQT portals. Features a three-panel AI studio, isolated CBT tab with dual-timers and MCQ/MSQ/NAT support, Gemini image-to-question OCR, and resilient MySQL/JSON persistence.',
    stack: [
      'React (Vite)',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL (Aiven TLS)',
      'Google Gemini API',
      'Multer',
      'Google OAuth',
    ],
    liveUrl: 'https://edu-mind-ai-pearl.vercel.app',
    repoUrl: 'https://github.com/KetanNiranjan8858/EduMind-AI',
    metrics: [
      { label: 'Exam Formats', value: 'MCQ · MSQ · NAT' },
      { label: 'AI Model', value: 'Gemini 3.5 Flash Lite' },
      { label: 'Persistence', value: 'Aiven MySQL + JSON Fallback' },
    ],
    architecture: [
      {
        layer: '01 · Client (Vercel)',
        title: '3-Panel Studio + Isolated CBT Tab',
        detail:
          'React/Vite workspace with Source Management, Chat Hub, and AI Studio bridging to a dedicated CBT portal via localStorage handoff.',
      },
      {
        layer: '02 · API & Auth (Render)',
        title: 'Express + Multer + OAuth / Brevo',
        detail:
          'Handles multi-modal file ingestion, 12-hour sessions, Google OAuth verification, and transactional HTTPS password reset flows.',
      },
      {
        layer: '03 · AI & Guardrails',
        title: 'Gemini SDK + getSafeOptions()',
        detail:
          'Grounded quiz generation & image-to-question OCR guarded by output normalizers and strict NaN-proof scoring logic.',
      },
      {
        layer: '04 · Storage Layer',
        title: 'Auto-Resilient MySQL / JSON',
        detail:
          'TLS-verified Aiven MySQL in production with automatic schema bootstrap and zero-config local JSON fallback (DB_MODE=auto).',
      },
    ],
    highlights: [
      {
        title: 'GATE-Level CBT Simulation & Telemetry',
        description:
          'Split-screen exam portal with color-coded palette (Answered, Not Answered, Marked for Review, Not Visited), paper countdown, and silent per-question time tracking.',
      },
      {
        title: 'Crash-Proof LLM Normalization (getSafeOptions)',
        description:
          'Intercepts inconsistent Gemini option structures (arrays, objects, strings) before rendering so malformed model responses never cause UI crashes.',
      },
      {
        title: 'Strict Scoring & Edge-Case Protection',
        description:
          'Shared backend-to-frontend scoring logic prevents NaN or >100% accuracy artifacts across unattempted and multi-select questions.',
      },
      {
        title: 'Admin Question Bank & Study Library',
        description:
          'Role-gated admin console supporting JSON batch imports, camera/image OCR transcription via Gemini, and downloadable PYQ/notes resources.',
      },
    ],
  },
  {
    id: 'smart-ai-hub',
    index: 'FIG. 02',
    name: 'Smart AI Hub',
    category: 'ML Dispatch · Multi-Model Python & Streamlit App',
    tagline:
      'Unified Streamlit ML application combining Movie Recommendation, Disease Prediction, House Price Prediction, and WhatsApp Chat Analysis.',
    summary:
      'Independently engineered multi-module Machine Learning platform built in Python. Unifies four distinct end-to-end ML and data analytics pipelines—from raw dataset preprocessing and model training to interactive Streamlit visualizations—under a single cohesive interface.',
    stack: [
      'Python',
      'Streamlit',
      'Pandas',
      'NumPy',
      'Scikit-Learn',
      'Matplotlib',
      'Seaborn',
      'Jupyter Notebook',
    ],
    metrics: [
      { label: 'ML Modules', value: '4 Integrated Pipelines' },
      { label: 'Interface', value: 'Unified Streamlit App' },
      { label: 'Core Stack', value: 'Python · Pandas · NumPy' },
    ],
    architecture: [
      {
        layer: '01 · Data Preprocessing',
        title: 'Cleaning & Feature Engineering',
        detail:
          'Structured preprocessing pipelines in Pandas & NumPy handling missing values, text parsing (WhatsApp logs), and feature scaling.',
      },
      {
        layer: '02 · Predictive Models',
        title: 'Disease & House Price Inference',
        detail:
          'Trained supervised ML classifiers and regression models tailored to symptom inputs and housing attributes.',
      },
      {
        layer: '03 · Similarity & Analytics',
        title: 'Recommender & Chat Visuals',
        detail:
          'Content/similarity scoring for movie recommendations alongside Matplotlib/Seaborn activity breakdowns for WhatsApp exports.',
      },
      {
        layer: '04 · Streamlit UI',
        title: 'Unified Multi-Module Frontend',
        detail:
          'Single-app navigation routing seamlessly across all four ML tools with interactive inputs and live visual outputs.',
      },
    ],
    highlights: [
      {
        title: 'Four Distinct ML Workflows, One Interface',
        description:
          'Seamlessly switches between Movie Recommendation, Disease Prediction, House Price Prediction, and WhatsApp Chat Analysis without separate deployments.',
      },
      {
        title: 'End-to-End Ownership per Module',
        description:
          'Handled data cleaning, exploratory analysis in Jupyter Notebook, model training, serialization, and Streamlit UI binding independently.',
      },
      {
        title: 'Visual Data Storytelling',
        description:
          'Used Matplotlib and Seaborn to turn raw WhatsApp chat logs and model predictions into clear, interpretable charts.',
      },
    ],
  },
  {
    id: 'ammu-foods',
    index: 'FIG. 03',
    name: 'AMMU Foods',
    category: 'Commercial Dispatch · Next.js & Marketplace',
    tagline:
      'Decoupled digital marketing and multi-marketplace commerce platform for authentic Kashmiri Saffron.',
    summary:
      'Commercial brand storefront engineered with separated Next.js 14 frontend and Express inquiry backend. Connects authentic product storytelling and FSSAI compliance with one-click checkout routing across Amazon, Flipkart, Meesho, and WhatsApp.',
    stack: [
      'Next.js 14',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Nodemailer',
    ],
    metrics: [
      { label: 'Architecture', value: 'Decoupled Next.js + Express' },
      { label: 'Channels', value: 'Amazon · Flipkart · Meesho · WA' },
      { label: 'Lead Pipeline', value: 'Express API + Nodemailer' },
    ],
    architecture: [
      {
        layer: '01 · Storefront',
        title: 'Next.js 14 App Router + Tailwind',
        detail:
          'Optimized WebP product showcases, purity guides, and FSSAI nutrition labeling engineered for fast first-contentful paint.',
      },
      {
        layer: '02 · Catalog Engine',
        title: 'Typed Product Mapping (products.ts)',
        detail:
          'Centralized TypeScript catalog binding each SKU to live marketplace listing URLs and direct WhatsApp commercial routing.',
      },
      {
        layer: '03 · Inquiry API',
        title: 'Standalone Express Backend',
        detail:
          'Independent Node/Express server (/routes/inquiries) capturing B2B/sample quote requests into structured storage.',
      },
      {
        layer: '04 · Notifications',
        title: 'Nodemailer Automated Alerts',
        detail:
          'Dispatches instant sales and customer-desk notifications so inquiries convert without manual polling.',
      },
    ],
    highlights: [
      {
        title: 'Cleanly Decoupled Service Boundaries',
        description:
          'Separated frontend/ and backend/ applications allow independent updates, environment isolation, and flexible hosting.',
      },
      {
        title: 'Multi-Marketplace Conversion Funnel',
        description:
          'Eliminates checkout friction by letting buyers purchase directly on trusted Indian marketplaces or request bulk samples via modal inquiry.',
      },
      {
        title: 'Real-World Regulatory & Packaging Integration',
        description:
          'Surfaces authentic FSSAI licensing, origin verification, and pack-level nutrition facts directly within the product UI.',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    id: 'languages',
    title: 'Languages & DSA',
    subtitle: '200+ LeetCode solved & algorithmic foundations',
    items: [
      {
        name: 'C++',
        context: 'DSA, OOP & 200+ LeetCode problems solved',
        usedIn: ['LeetCode (200+)', 'GATE 2026'],
        detail: 'Primary language for STL data structures, graphs, dynamic programming, and OOP.',
      },
      {
        name: 'Python',
        context: 'ML pipelines, Streamlit apps & scripting',
        usedIn: ['Smart AI Hub', 'ML Research Paper'],
        detail: 'Built multi-model ML web apps, symptom dataset pipelines, and Random Forest models.',
      },
      {
        name: 'TypeScript / JS',
        context: 'Type-safe full-stack web applications',
        usedIn: ['EduMind AI', 'AMMU Foods'],
        detail: 'Powers strict frontend UI state, Node/Express APIs, and shared scoring logic.',
      },
      {
        name: 'SQL',
        context: 'Schema design, relational queries & optimization',
        usedIn: ['EduMind AI', 'GATE CS Core'],
        detail: 'Relational modeling, schema migrations, and normalized question/exam tables.',
      },
    ],
  },
  {
    index: '02',
    id: 'ml',
    title: 'ML, Data & Libraries',
    subtitle: 'Applied Machine Learning, NLP & visualization',
    items: [
      {
        name: 'Pandas & NumPy',
        context: 'Data cleaning, vectorization & preprocessing',
        usedIn: ['Smart AI Hub', 'ML Research Paper'],
        detail: 'Feature extraction, emergency symptom dataset curation, and chat log parsing.',
      },
      {
        name: 'Matplotlib & Seaborn',
        context: 'Exploratory analysis & visual storytelling',
        usedIn: ['Smart AI Hub'],
        detail: 'Rendered interactive activity and prediction charts inside Streamlit workflows.',
      },
      {
        name: 'ML & Random Forest',
        context: 'Classification, regression & ~92.6% accuracy paper',
        usedIn: ['Disease Prediction Paper', 'Smart AI Hub'],
        detail: 'Trained Random Forest disease prediction models and multi-domain recommenders.',
      },
      {
        name: 'Gemini API & Streamlit',
        context: 'LLM guardrails, OCR & rapid ML deployment',
        usedIn: ['EduMind AI', 'Smart AI Hub'],
        detail: 'Integrated @google/genai OCR/quizzes and unified 4 ML models in Streamlit.',
      },
    ],
  },
  {
    index: '03',
    id: 'fullstack',
    title: 'Full-Stack & Dev Tools',
    subtitle: 'Shipping production apps & daily workflow',
    items: [
      {
        name: 'React.js & Next.js',
        context: 'SPAs, App Router, state & performance',
        usedIn: ['EduMind AI', 'AMMU Foods'],
        detail: 'Built 3-panel AI workspaces, CBT portals, and Next.js 14 marketing storefronts.',
      },
      {
        name: 'Node.js, Express & MySQL',
        context: 'REST APIs, OAuth, Multer & Aiven TLS DBs',
        usedIn: ['EduMind AI', 'AMMU Foods'],
        detail: 'Production APIs with multi-modal ingestion, Nodemailer alerts, and JSON fallback.',
      },
      {
        name: 'Git / GitHub & VS Code',
        context: 'Version control, deployments & modular repos',
        usedIn: ['All Projects'],
        detail: 'Clean branch workflows, Vercel/Render blueprints, and structured TypeScript repos.',
      },
      {
        name: 'Jupyter Notebook & Excel',
        context: 'Experimentation, datasets & structured analysis',
        usedIn: ['Smart AI Hub', 'ML Research Paper'],
        detail: 'Iterative model evaluation in Jupyter alongside tabular verification in Excel.',
      },
    ],
  },
  {
    index: '04',
    id: 'gate',
    title: 'GATE 2026 Core Subjects',
    subtitle: 'GATE 2026 Qualified · First-principles CS',
    items: [
      {
        name: 'DSA & Problem Solving',
        context: 'Complexity bounds, graphs, trees & DP',
        usedIn: ['GATE 2026', 'LeetCode (200+)'],
        detail: 'Strong asymptotic analysis and efficient problem-solving patterns in C++.',
      },
      {
        name: 'Object-Oriented Prog.',
        context: 'Abstraction, polymorphism & modular design',
        usedIn: ['C++', 'Full-Stack Architecture'],
        detail: 'Clean separation of concerns across decoupled services and typed modules.',
      },
      {
        name: 'Operating Systems',
        context: 'Processes, concurrency, memory & scheduling',
        usedIn: ['GATE 2026'],
        detail: 'CPU scheduling, synchronization/deadlocks, virtual memory, and paging.',
      },
      {
        name: 'Computer Networks',
        context: 'TCP/IP, HTTP, TLS & routing protocols',
        usedIn: ['GATE 2026', 'EduMind AI'],
        detail: 'Congestion control, subnetting, TLS verification, and REST/HTTP semantics.',
      },
    ],
  },
];

export const PRINCIPLES: Principle[] = [
  {
    index: '01',
    title: 'First-principles over shortcuts',
    description:
      'Qualifying GATE 2026 and solving 200+ LeetCode problems keep my work anchored in how systems actually behave—complexity, memory, concurrency, and protocols—not just framework syntax.',
    example:
      'Applied relational integrity and deterministic scoring math when designing EduMind AI’s schema bootstrap and JSON-to-MySQL migration script.',
  },
  {
    index: '02',
    title: 'Defensive engineering at the boundaries',
    description:
      'External inputs, AI outputs, and databases fail in messy ways. I build explicit normalizers, strict scoring math, and resilient fallbacks so apps degrade gracefully.',
    example:
      'Created getSafeOptions() and strict NaN-proof scoring in EduMind AI so malformed LLM JSON or unattempted questions never crash the exam portal.',
  },
  {
    index: '03',
    title: 'Research-backed ML with real utility',
    description:
      'Machine Learning matters most when rigorous data curation meets clear user workflows—from ~92.6% Random Forest disease prediction to multi-model Streamlit tooling.',
    example:
      'Curated an emergency symptoms dataset for my upcoming NLP/ML research paper and shipped 4 unified ML modules in Smart AI Hub.',
  },
];

export const CONTACT_PRESETS: ContactPreset[] = [
  {
    label: 'ML / AI Collab',
    subject: 'Collaboration on ML / AI Project',
    template:
      'Hi Ketan,\n\nI saw Smart AI Hub, EduMind AI, and your disease prediction research on your portfolio and would love to discuss an ML/AI collaboration.',
  },
  {
    label: 'SDE / ML Role',
    subject: 'Engineering Opportunity — SDE / AI & ML',
    template:
      'Hi Ketan,\n\nWe noticed your GATE 2026 qualification, 200+ LeetCode DSA profile, and full-stack ML projects and would like to connect regarding an engineering role.',
  },
  {
    label: 'Research / GATE',
    subject: 'Research Paper / GATE CS Discussion',
    template:
      'Hi Ketan,\n\nWanted to connect regarding your Random Forest / NLP disease prediction paper and EduMind AI.',
  },
];
