// Single source of truth for site content.
// Synced with the CV: mahran_cv_englishV1.pdf (November 2026).

export const CV_URL = '/Mahran_Hadj_Salah_CV.pdf';

export const personal = {
  name: 'Mahran Hadj Salah',
  firstName: 'Mahran',
  lastName: 'Hadj Salah',
  title: 'Software Engineering Student · AI Engineer',
  headline: 'I build LLM-powered agents and the SaaS products around them.',
  intro:
    'Second-year software engineering student at ISIMS Sfax, focused on large language models and agentic AI — from RAG pipelines and multi-agent workflows to production deployment.',
  profile:
    'Second-year software engineering student at ISIMS Sfax, focused on Large Language Models and Agentic AI. Curious and self-driven, I build full-stack projects and SaaS solutions combining AI, software architecture, and modern technologies.',
  about: [
    'I’m a second-year software engineering student at ISIMS Sfax, focused on Large Language Models and agentic AI.',
    'I like owning a product end to end: designing the architecture, wiring the agents and retrieval, shipping the backend and the interface, and putting it in front of real users. AutoReply — an AI sales agent for Tunisian e-commerce that I founded and run in production — is where most of that comes together.',
    'Outside of coursework I lead the Software & AI department of the Intelligent Systems Club at ISIMS, where I organize workshops and supervise student projects.',
  ],
  location: 'Sfax, Tunisia',
  timezone: 'GMT+1',
  availability: 'Open to AI & software engineering internships',
  workPreference: 'Remote worldwide · On-site / hybrid in Tunisia',
  email: 'mahranhadjsalah56@gmail.com',
  phone: '+216 56 187 082',
  whatsapp: 'https://wa.me/21656187082',
  github: 'https://github.com/MahranHadjSalah',
  linkedin: 'https://www.linkedin.com/in/mahran-hadj-salah-4b98bb393/',
  photo: '/profile.jpg?v=4',
};

// Short, verifiable facts for the hero bento
export const heroFacts = [
  { kind: 'live', label: 'Live in production', value: 'AutoReply', note: 'AI sales-agent SaaS · founder' },
  { kind: 'now', label: 'Summer 2026', value: 'AI Engineering Intern', note: 'Your Best Solution · Canada (remote)' },
  { kind: 'edu', label: 'Education', value: 'ISIMS Sfax', note: 'Software Engineering · 2nd year' },
  { kind: 'lead', label: 'Leadership', value: 'Vice President', note: 'Intelligent Systems Club, ISIMS' },
];

export const experience = [
  {
    id: 'supportai-internship',
    role: 'AI Engineering Intern',
    company: 'Your Best Solution',
    product: 'SupportAi',
    location: 'Canada · Remote',
    period: 'Summer 2026 · 2 months',
    projectId: 'supportai',
    bullets: [
      'Designing an enterprise conversational AI platform that combines retrieval-augmented generation with knowledge-graph retrieval to produce grounded answers from company knowledge.',
      'Structuring multi-agent workflows for task decomposition, retrieval, verification, and response generation, orchestrated with LangGraph.',
      'Developing backend services with Python, FastAPI, PostgreSQL/pgvector, Redis, and server-sent events (SSE).',
      'Exploring human validation and multi-tenant design for controlled knowledge access in enterprise use cases.',
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'PostgreSQL', 'pgvector', 'Redis', 'RAG', 'GraphRAG'],
  },
  {
    id: 'autoreply-founder',
    role: 'Founder & AI Engineer',
    company: 'AutoReply',
    product: 'AI sales-agent SaaS for Tunisian e-commerce',
    location: 'Sfax, Tunisia',
    period: '2026 – Present',
    bullets: [
      'Built and run a live multi-tenant SaaS where an AI agent answers Facebook Messenger customers and drives sales for merchants.',
      'Agent tuned for Tunisian Darija, with RAG over each merchant’s product catalog (LangChain + FAISS) and per-client multilingual prompt templates.',
      'Production deployment on Hetzner: Docker, Nginx wildcard subdomains, SSL (Certbot), CI/CD with GitHub Actions.',
      'Handled go-to-market: Meta App Review & Business Verification, Meta Ads campaigns, Meta Pixel tracking.',
    ],
    stack: ['React', 'Vite', 'Express.js', 'LangChain', 'FAISS', 'Meta Messenger API', 'Docker'],
  },
];

export const featuredProjects = [
  {
    id: 'rightsize',
    title: 'RightSize',
    kind: 'Hackathon · MindShift 3.0 — 3rd place',
    period: 'Dec 2026',
    status: 'award',
    tagline: 'Right-size every AI request: the LLM with the smallest footprint that still meets your quality and speed needs.',
    summary:
      'Built at the MindShift 3.0 hackathon (5 December 2026), where it won 3rd place. RightSize recommends, for each task, the model and reasoning effort with the lowest carbon, energy or water footprint that still clears a quality floor and a latency cap. It works on daily snapshots of 82 commercial LLMs from 8 providers and keeps its recommendations up to date as footprints drift.',
    role: 'Hackathon team build — data pipeline, decision engine, routing proxy and app. Awarded 3rd place.',
    bullets: [
      'Walk-forward backtest over 29 weeks and 8 tasks: 59% less CO₂ than always using the best model, at 95% of its quality, with zero decisions below the quality floor.',
      'DriftGuard risk model: gradient-boosted quantile regression with conformal calibration predicts a P90 bound on each model’s footprint for the next week.',
      'Decision engine picks the greenest model above the quality floor per task, and a linear programme (SciPy HiGHS) plans a team’s traffic under a footprint budget.',
      'OpenAI- and Anthropic-compatible routing proxy with fallback, cost-aware objective and session affinity; works with coding agents such as Claude Code and OpenCode.',
      'A to E eco-labels per task (DEA cross-efficiency), a Streamlit app, a CLI and a multi-team Console with downloadable footprint reports.',
    ],
    flow: [
      { step: 'Clean', desc: '60,000 daily snapshots of 82 models: parse, de-duplicate, detect a frozen data period' },
      { step: 'Score quality', desc: 'Map 8 tasks to their benchmarks; impute missing scores (58% lower error than a column average)' },
      { step: 'Price the risk', desc: 'DriftGuard forecasts a calibrated P90 footprint bound for next week' },
      { step: 'Decide and route', desc: 'Greenest model above the quality floor, served through a request router' },
    ],
    stack: ['Python', 'scikit-learn', 'SciPy', 'Streamlit', 'FastAPI', 'Vercel AI Gateway', 'React', 'Docker'],
    links: { live: 'https://rightsize-eta.vercel.app', github: 'https://github.com/HosniBelfeki/rightsize' },
    image: '/projects/rightsize/poster.jpg',
    video: { src: '/projects/rightsize/demo.mp4', poster: '/projects/rightsize/poster.jpg' },
  },
  {
    id: 'supportai',
    title: 'SupportAi',
    kind: 'Internship · Your Best Solution',
    period: 'Summer 2026',
    status: 'in-progress',
    tagline: 'Enterprise conversational AI that grounds answers in company knowledge with RAG + GraphRAG.',
    summary:
      'An enterprise conversational AI platform built during my AI engineering internship. It combines retrieval-augmented generation with knowledge-graph retrieval and multi-agent orchestration to produce grounded answers from company knowledge.',
    role: 'AI Engineering Intern — agent workflows, retrieval and backend services.',
    bullets: [
      'Designing an enterprise conversational AI platform combining retrieval-augmented generation with knowledge-graph retrieval for grounded answers.',
      'Structuring multi-agent workflows for task decomposition, retrieval, verification, and response generation, orchestrated with LangGraph.',
      'Developing backend services with Python, FastAPI, PostgreSQL/pgvector, Redis, and server-sent events (SSE).',
      'Exploring human validation and multi-tenant design for controlled knowledge access in enterprise use cases.',
    ],
    flow: [
      { step: 'Decompose', desc: 'Planner agent breaks the user request into sub-tasks' },
      { step: 'Retrieve', desc: 'Vector search (pgvector) combined with knowledge-graph retrieval' },
      { step: 'Verify', desc: 'Verification agent checks the answer against retrieved sources' },
      { step: 'Respond', desc: 'Grounded response streamed to the client over SSE' },
    ],
    stack: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'PostgreSQL', 'pgvector', 'Redis', 'RAG', 'GraphRAG'],
    links: { github: 'https://github.com/MahranHadjSalah/SupportAi' },
    image: '/projects/supportai/preview.jpg',
    video: { src: '/projects/supportai/demo.mp4', poster: '/projects/supportai/poster.jpg' },
  },
  {
    id: 'enterprise-ai',
    title: 'Enterprise AI Platform',
    kind: 'Personal project · Multi-agent orchestration',
    period: '2026',
    status: 'personal',
    tagline: 'A LangGraph multi-agent platform where a Supervisor routes work to specialized agents.',
    summary:
      'A multi-agent platform built on LangGraph. A Supervisor agent classifies each request and routes it to specialized agents. I wrote the full architecture documentation and build roadmap, with a FastAPI backend and a React / Vite interface.',
    role: 'Sole designer and developer — architecture, agents, backend and UI.',
    bullets: [
      'Multi-agent platform built on LangGraph with a Supervisor agent that routes tasks to specialized agents.',
      'Wrote the full architecture documentation and build roadmap.',
      'FastAPI backend with a React / Vite interface.',
    ],
    flow: [
      { step: 'Request', desc: 'User task enters through the React / Vite interface' },
      { step: 'Supervisor', desc: 'LangGraph Supervisor classifies and routes the task' },
      { step: 'Specialized agents', desc: 'Domain agents execute their part of the workflow' },
      { step: 'Result', desc: 'FastAPI returns the combined result to the UI' },
    ],
    stack: ['LangGraph', 'LangChain', 'FastAPI', 'React', 'Vite'],
    links: { github: 'https://github.com/MahranHadjSalah/Entreprise-Ai' },
    image: '/projects/enterprise-ai/preview.jpg',
    video: { src: '/projects/enterprise-ai/demo.mp4', poster: '/projects/enterprise-ai/poster.jpg' },
    gallery: [
      { src: '/projects/enterprise-ai/architecture_diagram.png', caption: 'Architecture diagram' },
      { src: '/projects/enterprise-ai/enterprise_ai_platform_blueprint.png', caption: 'Platform blueprint' },
    ],
  },
  {
    id: 'voice-score',
    title: 'VoiceScore',
    kind: 'Voice intelligence platform · Whisper + RAG',
    period: '2026',
    status: 'team',
    tagline: 'A voice-intelligence platform that scores support calls, coaches call-centre agents and connects them with clients.',
    summary:
      'VoiceScore measures and improves the quality of spoken customer support. Agents upload or record a call; Whisper transcribes it and an acoustic engine scores clarity, pace, pauses, filler words and tone, then recommends coaching exercises. Around it sit role-based portals for admins, managers, agents and clients, a RAG support agent grounded in the company knowledge base, a marketplace where clients find agents, tickets and messaging, plus a Tauri desktop app for live audio processing.',
    role: 'Team project — full-stack platform, voice-analysis pipeline and production deployment.',
    bullets: [
      'Voice analysis pipeline: Whisper transcription with word-level timestamps plus librosa acoustic features (pitch with pYIN, energy, spectral centroid, MFCCs) to score clarity, pace, pauses, fillers and stability.',
      'Coaching engine with guided exercises (breathing, pace, articulation), XP and progress tracking, and history that turns every recording into a trend line.',
      'Four role-based portals (admin, manager, agent, client) with JWT auth, analytics dashboards, skill radar and score distribution.',
      'AI support agent with retrieval-augmented generation over an uploaded knowledge base (PDF, DOCX, CSV), escalating to tickets and human agents.',
      'Voice Mixer desktop app (Tauri + Rust): noise suppression, EQ, compressor, de-esser and background music with auto-ducking.',
      'Deployed on an Ubuntu VM: FastAPI under systemd, React build behind an Nginx reverse proxy, PostgreSQL 16.',
    ],
    flow: [
      { step: 'Capture', desc: 'Agent uploads a support call or records it in the browser' },
      { step: 'Transcribe', desc: 'Whisper produces a word-timed transcript' },
      { step: 'Score', desc: 'Acoustic features and pauses become clarity, pace and tone scores' },
      { step: 'Coach', desc: 'Targeted exercises and dashboards track progress over time' },
    ],
    stack: ['Python', 'FastAPI', 'Whisper', 'librosa', 'OpenAI API', 'RAG', 'PostgreSQL', 'React', 'Tauri', 'Rust', 'Nginx'],
    links: { github: 'https://github.com/MahranHadjSalah/voice-score' },
    image: '/projects/voice-score/preview.jpg',
    video: { src: '/projects/voice-score/demo.mp4', poster: '/projects/voice-score/poster.jpg' },
  },
];

export const otherProjects = [
  {
    title: 'SeniorVoice',
    context: 'Hackathon',
    description: 'Voice assistant for elderly users in French and Tunisian Darija — Whisper STT, intent detection, SOS and medication reminders.',
    stack: ['Python', 'FastAPI', 'Whisper', 'React'],
    githubUrl: 'https://github.com/MahranHadjSalah/senior-voice',
    image: '/projects/senior-voice/cover.jpg',
  },
  {
    title: 'SmartFinanceAnalyzer',
    context: 'Full-stack AI',
    description: 'Financial health diagnostics for SMEs: deterministic ratio engine plus LLM risk analysis, CSV import and PDF reports.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Gemini'],
    githubUrl: 'https://github.com/MahranHadjSalah/Smart-Finance-Analyzer',
    image: '/projects/smart-finance/preview.jpg',
  },
  {
    title: 'Hand Vision & Gesture Studio',
    context: 'Computer vision',
    description: 'Real-time hand tracking with MediaPipe and OpenCV: air-drawing canvas, gesture controls and a gesture game.',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
    githubUrl: 'https://github.com/MahranHadjSalah/Hand-detectors',
    image: '/projects/hand-detectors/cover.jpg',
  },
  {
    title: 'University Absence Management',
    context: 'Full-stack',
    description: 'Role-based attendance platform with admin, professor and student dashboards, batch roll-calls and justifications.',
    stack: ['React', 'Express', 'SQLite', 'JWT'],
    githubUrl: 'https://github.com/MahranHadjSalah/University-Absence-Management',
    image: '/projects/university-absence/cover.jpg',
  },
  {
    title: 'ATTT Inspection Booking',
    context: 'Mobile web',
    description: 'Mobile-first booking flow for vehicle technical inspections, implemented from a Figma design.',
    stack: ['React', 'CSS', 'Figma'],
    githubUrl: 'https://github.com/MahranHadjSalah/app_mobile',
    image: '/projects/attt-mobile/cover.jpg',
  },
  {
    title: 'Flutter E-Commerce UI',
    context: 'Mobile',
    description: 'Cross-platform shopping app UI: onboarding, catalog, checkout and wallet screens with skeleton loading.',
    stack: ['Flutter', 'Dart'],
    githubUrl: 'https://github.com/MahranHadjSalah/E-commerce-Complete-Flutter-UI-master',
    image: '/projects/flutter-ecommerce/cover.jpg',
  },
];

export const skills = [
  {
    category: 'AI & LLM Engineering',
    items: ['LLM integration', 'Prompt engineering', 'RAG', 'GraphRAG', 'Embeddings', 'Vector search', 'Tool calling', 'Model APIs', 'Machine Learning'],
    wide: true,
  },
  { category: 'Agent Frameworks', items: ['LangChain', 'LangGraph', 'AutoGen', 'CrewAI'] },
  { category: 'Models & APIs', items: ['Claude API', 'OpenAI API', 'Groq', 'Ollama', 'Hugging Face'] },
  { category: 'Speech AI', items: ['Whisper (STT)', 'Text-to-speech', 'Darija / French code-switching'] },
  { category: 'Languages', items: ['Python', 'JavaScript', 'Java', 'C', 'SQL'] },
  {
    category: 'Backend & Frontend',
    items: ['FastAPI', 'Node.js / Express', 'REST APIs', 'Webhooks', 'React', 'Vite', 'Tailwind CSS'],
    wide: true,
  },
  { category: 'Vector & Databases', items: ['FAISS', 'pgvector', 'Neo4j', 'PostgreSQL', 'MySQL', 'Oracle', 'Redis'] },
  { category: 'DevOps & Cloud', items: ['Docker', 'GitHub Actions (CI/CD)', 'Nginx', 'Linux', 'Hetzner'] },
  { category: 'Software Engineering & Architecture', items: ['UML', 'OO Design', 'Design Patterns', 'Software Architecture'], wide: true },
];

export const education = [
  {
    degree: 'Computer Engineering Degree — Software Engineering',
    school: 'ISIMS Sfax',
    schoolFull: 'Higher Institute of Computer Science and Multimedia of Sfax',
    period: '2025 – Present',
    current: true,
    start: '2025-09-15',
    end: '2028-06-30',
    expected: 'Expected 2028',
    courses: ['Software architecture & design patterns', 'Advanced databases', 'DevOps & collaborative platforms', 'Agile / Scrum', 'Machine learning & deep learning'],
  },
  {
    degree: 'Integrated Preparatory Cycle (MPI)',
    school: 'ISIMS Sfax',
    schoolFull: 'Higher Institute of Computer Science and Multimedia of Sfax',
    status: 'Completed',
    period: '2023 – 2025',
    courses: ['Algorithms & data structures', 'OOP (C, Python, Java)', 'Probability & statistics', 'Graph theory', 'Networks', 'Competitive programming'],
  },
];

export const leadership = [
  {
    role: 'Vice President',
    tag: 'Club leadership',
    icon: 'crown',
    org: 'Intelligent Systems Club (ISC), ISIMS',
    description: 'Leadership, team coordination, and strategic development of club activities.',
  },
  {
    role: 'Head of Software & AI Department',
    tag: 'Workshops & AI projects',
    icon: 'cpu',
    org: 'Intelligent Systems Club (ISC), ISIMS',
    description: 'Leading technical initiatives, organizing workshops, and supervising software development and AI projects.',
  },
  {
    role: 'Student Entrepreneur',
    tag: 'Startup',
    icon: 'rocket',
    org: 'SNEE — National Student Entrepreneur Status, PEES Sfax',
    description: 'Recognized under Tunisia’s National Student Entrepreneur Program, supporting entrepreneurial initiatives and startup development.',
  },
];

export const languages = [
  { language: 'Arabic', level: 'Native' },
  { language: 'French', level: 'Fluent' },
  { language: 'English', level: 'Fluent' },
];

export const softSkills = ['Leadership & Teaching', 'Communication & Presentation', 'Problem Solving', 'Fast Learning', 'Initiative'];

export const interests = ['AI Agents & Multi-Agent Systems', 'LLMOps', 'Independent SaaS Development', 'Entrepreneurship'];

export const lookingFor = ['AI Engineering internships', 'Software Engineering internships', 'Backend / full-stack roles', 'AI product development'];

export const navLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

// Synced from LinkedIn "Licenses & certifications" (NVIDIA first, Anthropic last, otherwise most recent).
export const certifications = [
  {
    title: 'Building AI Agents with Multimodal Models',
    issuer: 'NVIDIA',
    date: 'Nov 2026',
    credentialId: 'ZUyvGXGtTA-EeFnDz3HlNQ',
    url: 'https://learn.nvidia.com/certificates?id=ZUyvGXGtTA-EeFnDz3HlNQ',
    note: 'Deep Learning Institute',
  },
  {
    title: 'Agentic AI Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Dec 2026',
    credentialId: '5A1DA1F6C05F71E45AD8DFB6BBC69521504009628D0112220D0D13C037E88D6A',
    url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=5A1DA1F6C05F71E45AD8DFB6BBC69521504009628D0112220D0D13C037E88D6A',
    note: 'Certification exam',
  },
  {
    title: 'AI Agents Fundamentals',
    issuer: 'Hugging Face',
    date: 'Dec 2026',
    credentialId: 'Mahran4vp',
    url: 'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/Mahran4vp/2026-12-18.png',
    note: 'Hugging Face Agents Course',
  },
  {
    title: 'Building AI Agents with CrewAI',
    issuer: 'DataCamp',
    date: 'Nov 2026',
    credentialId: 'fc62871f79f482fa3097d4614de9ffa037db05be',
    url: 'https://www.datacamp.com/completed/statement-of-accomplishment/course/fc62871f79f482fa3097d4614de9ffa037db05be',
  },
  {
    title: 'Intro to AI Agents and Agentic AI',
    issuer: '365 Data Science',
    date: 'Nov 2026',
    credentialId: 'CC-377DDABAFE',
  },
  {
    title: 'Machine Learning with Python (V2)',
    issuer: 'IBM',
    date: 'Jun 2026',
    credentialId: 'a0db2f9f-f1cd-4de2-8076-8e38bb91e6c0',
    url: 'https://www.credly.com/badges/a0db2f9f-f1cd-4de2-8076-8e38bb91e6c0',
    note: 'Credly badge',
  },
  {
    title: 'Claude Academy: Claude Platform 101',
    issuer: 'Anthropic',
    date: 'Dec 2026',
    credentialId: 'd42d1aee8b5774456e2d5c2b1cb7cf2d',
    url: 'https://academy.claude.com/verify/d42d1aee8b5774456e2d5c2b1cb7cf2d',
  },
  {
    title: 'Claude Academy: Claude Code 101',
    issuer: 'Anthropic',
    date: 'Dec 2026',
    credentialId: '00a4a3694266dbbd8db68e9e639bfea0',
    url: 'https://academy.claude.com/verify/00a4a3694266dbbd8db68e9e639bfea0',
  },
  {
    title: 'Claude Academy: Building Effective Human-Agent Teams',
    issuer: 'Anthropic',
    date: 'Dec 2026',
    credentialId: 'e941960d6c75493b1f1ea0b2a0605595',
    url: 'https://academy.claude.com/verify/e941960d6c75493b1f1ea0b2a0605595',
    note: 'Beta course',
  },
  {
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    date: 'Apr 2026',
  },
];
