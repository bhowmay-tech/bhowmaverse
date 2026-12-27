export interface WorldMeta {
  id: string;
  index: string;
  name: string;
  shortName: string;
  subtitle: string;
  start: number;
  end: number;
  focusT: number;
  accent: string;
  fogColor: string;
  fogDensity: number;
  ambientTone: number; // Base harmonic frequency in Hz for sound engine
}

export interface SkillNode {
  id: string;
  label: string;
  code: string;
  category: string;
  description: string;
  artifacts: string[];
  shape: 'octahedron' | 'torusKnot' | 'icosahedron' | 'dodecahedron' | 'cylinder' | 'box' | 'torus' | 'cone';
  accent: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  status: string;
  description: string;
  vision: string;
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  palette: [string, string, string];
  plateStyle: 'derma' | 'originate' | 'dream' | 'archive';
}

export interface DefenderFinish {
  id: string;
  name: string;
  color: string;
  metalness: number;
  roughness: number;
  clearcoat: number;
  accentHex: string;
}

export const IDENTITY = {
  brand: 'BHOWMAVERSE',
  introQuote: 'Beyond the boundaries of ordinary thinking.',
  coreConcept: 'ONE HUMAN. MULTIPLE DIMENSIONS. INFINITE POSSIBILITIES.',
  fullName: 'GAGAN SAI SARVA BHOWMA',
  roles: 'AI ENTHUSIAST | CREATIVE DEVELOPER | BUILDER',
  college: "St. Peter's Engineering College, Hyderabad.",
  bio: 'Driven by curiosity at the intersection of artificial intelligence, spatial interfaces, and architectural web craft. I build digital experiences designed to feel alive — turning raw ideas into tangible worlds.',
  thinkingStatement: "I DON'T JUST THINK OUTSIDE THE BOX. I BUILD DIFFERENT WORLDS.",
  futureStatement: "THE BEST VERSION OF ME HASN'T BEEN BUILT YET.",
  email: 'bhowma.y@gmail.com',
  location: 'Hyderabad, India',
  socials: [
    { label: 'LinkedIn', handle: 'Gagan Sai Sarva Bhowma', url: 'https://www.linkedin.com/search/results/all/?keywords=Gagan%20Sai%20Sarva%20Bhowma' },
    { label: 'GitHub', handle: '@bhowma', url: 'https://github.com/search?q=gagan+bhowma' },
    { label: 'Derma Safe', handle: 'dermasafe.vercel.app', url: 'https://dermasafe.vercel.app/' },
    { label: 'Email', handle: 'bhowma.y@gmail.com', url: 'mailto:bhowma.y@gmail.com' },
  ],
};

export const WORLDS: WorldMeta[] = [
  {
    id: 'origin',
    index: '01',
    name: 'THE ORIGIN',
    shortName: 'Origin',
    subtitle: 'Identity & Architectural Core',
    start: 0.0,
    end: 0.23,
    focusT: 3 / 24,
    accent: '#e0b882',
    fogColor: '#050608',
    fogDensity: 0.0085,
    ambientTone: 55,
  },
  {
    id: 'thinking',
    index: '02',
    name: 'THE THINKING DIMENSION',
    shortName: 'Thinking',
    subtitle: 'Imagination & Impossible Structures',
    start: 0.23,
    end: 0.435,
    focusT: 8 / 24,
    accent: '#a9c4dc',
    fogColor: '#080b10',
    fogDensity: 0.007,
    ambientTone: 65.41,
  },
  {
    id: 'technology',
    index: '03',
    name: 'THE TECHNOLOGY REALM',
    shortName: 'Tech',
    subtitle: 'Computational Architecture & Craft',
    start: 0.435,
    end: 0.64,
    focusT: 13 / 24,
    accent: '#8cb3d9',
    fogColor: '#04070b',
    fogDensity: 0.0074,
    ambientTone: 73.42,
  },
  {
    id: 'creation',
    index: '04',
    name: 'THE CREATION CHAMBER',
    shortName: 'Creations',
    subtitle: 'Selected Works & Portals',
    start: 0.64,
    end: 0.85,
    focusT: 18 / 24,
    accent: '#d8c29d',
    fogColor: '#060608',
    fogDensity: 0.0066,
    ambientTone: 82.41,
  },
  {
    id: 'next',
    index: '05',
    name: 'THE NEXT DIMENSION',
    shortName: 'Horizon',
    subtitle: 'Future Ambitions & Contact',
    start: 0.85,
    end: 1.0,
    focusT: 23 / 24,
    accent: '#e6b87d',
    fogColor: '#070609',
    fogDensity: 0.0042,
    ambientTone: 61.74,
  },
];

export const THINKING_PILLARS = [
  {
    code: 'I',
    title: 'First-Principles Imagination',
    copy: 'Deconstruct assumptions until only physics, human emotion, and possibility remain.',
  },
  {
    code: 'II',
    title: 'Spatial Storytelling',
    copy: 'Interfaces should feel like places you remember, not rectangles you scroll past.',
  },
  {
    code: 'III',
    title: 'AI as Creative Amplifier',
    copy: 'Pairing human taste and direction with machine speed to turn rough sparks into real systems.',
  },
];

export const THINKING_INTRO =
  "I'm an engineering student and builder from Hyderabad who learns by creating. I sit between curiosity and execution — exploring AI, interactive 3D web craft, and sharp visual direction to turn ideas into experiences people actually remember.";

export const THINKING_SNAPSHOT = [
  { label: 'BASED IN', value: 'Hyderabad, India' },
  { label: 'EDUCATION', value: "St. Peter's Engineering College" },
  { label: 'FOCUS', value: 'Applied AI & Spatial Web' },
  { label: 'APPROACH', value: 'Learn by Building & Shipping' },
];

export const STRENGTHS = [
  {
    code: 'S1',
    title: 'Rapid Idea → Prototype',
    copy: 'Turning abstract thoughts into tangible working builds quickly by pairing clear product direction with AI-assisted workflows.',
  },
  {
    code: 'S2',
    title: 'Design Eye & Taste',
    copy: 'Caring deeply about pacing, typography, lighting, and emotional impact — not just whether the code works.',
  },
  {
    code: 'S3',
    title: 'Self-Driven Curiosity',
    copy: 'Diving headfirst into unfamiliar frameworks, 3D engines, and AI concepts until I can build something real with them.',
  },
  {
    code: 'S4',
    title: 'Creative Problem Framing',
    copy: 'Breaking messy, open-ended challenges into structured, human-friendly flows that feel intuitive from the first click.',
  },
];

export const WEAKNESSES = [
  {
    code: 'W1',
    title: 'Perfectionism on Polish',
    copy: 'I can spend extra hours refining visual details when launching sooner would bring faster real feedback.',
    counter: 'Working on: time-boxing polish & shipping iteratively.',
  },
  {
    code: 'W2',
    title: 'Too Many Ideas at Once',
    copy: 'Curiosity constantly sparks five new experiments before the current one feels complete.',
    counter: 'Working on: finishing one flagship build before starting the next.',
  },
  {
    code: 'W3',
    title: 'Deepening Core Fundamentals',
    copy: 'AI accelerates my speed, so I stay intentional about strengthening low-level CS, backend architecture, and algorithms underneath.',
    counter: 'Working on: hands-on system design & database fundamentals.',
  },
  {
    code: 'W4',
    title: 'Moving Faster Than Docs',
    copy: 'I naturally prefer building over documenting decisions along the way.',
    counter: 'Working on: treating clear notes & case studies as part of the craft.',
  },
];

export const DRIVERS = [
  {
    code: 'D1',
    title: 'Practical AI for Humans',
    copy: 'Building tools like Derma Safe that turn confusing complexity into calm, trustworthy everyday decisions.',
  },
  {
    code: 'D2',
    title: 'Engineering & Form',
    copy: 'Deep admiration for honest industrial design — from machines like the Defender 110 to timeless, durable software.',
  },
  {
    code: 'D3',
    title: 'Global Studio Standard',
    copy: 'Proving ambitious engineering and creative direction can come straight from a student desk in Hyderabad.',
  },
  {
    code: 'D4',
    title: 'Meaningful Collaboration',
    copy: 'Always eager to build alongside sharp founders, designers, and engineers who aim past the ordinary.',
  },
];

export const SKILLS: SkillNode[] = [
  {
    id: 'ai-dev',
    label: 'AI Development',
    code: 'NODE 01',
    category: 'Intelligence',
    description: 'Designing practical AI pipelines, intelligent assistants, and applied ML workflows that solve real human problems.',
    artifacts: ['LLM Workflows', 'Prompt Architecture', 'Computer Vision Concepts', 'Product AI Integration'],
    shape: 'octahedron',
    accent: '#e0b882',
  },
  {
    id: 'vibe-coding',
    label: 'Vibe Coding',
    code: 'NODE 02',
    category: 'Velocity',
    description: 'High-leverage rapid creation combining sharp product intuition, creative direction, and AI-assisted engineering.',
    artifacts: ['Idea → Prototype', 'Rapid Iteration', 'Architectural Steering', 'Tasteful Execution'],
    shape: 'torusKnot',
    accent: '#c5d6e6',
  },
  {
    id: 'web-dev',
    label: 'Web Development',
    code: 'NODE 03',
    category: 'Engineering',
    description: 'Building responsive, high-performance modern web applications with resilient architecture and crisp interfaces.',
    artifacts: ['React & TypeScript', 'Vite & Next.js', 'Modern CSS & Motion', 'API Integration'],
    shape: 'icosahedron',
    accent: '#8cb3d9',
  },
  {
    id: 'creative-dev',
    label: 'Creative Development',
    code: 'NODE 04',
    category: 'Direction',
    description: 'Bridging cinema, interaction design, and real-time graphics to craft unforgettable digital moments.',
    artifacts: ['Camera Choreography', 'Motion Systems', 'Generative Art', 'Sound Interaction'],
    shape: 'torus',
    accent: '#e5d4b8',
  },
  {
    id: 'problem-solving',
    label: 'Problem Solving',
    code: 'NODE 05',
    category: 'Systems',
    description: 'Breaking ambiguous challenges into structured, shippable pathways across design, logic, and user experience.',
    artifacts: ['Systems Thinking', 'Debugging', 'UX Simplification', 'Product Scoping'],
    shape: 'dodecahedron',
    accent: '#b4c0cc',
  },
  {
    id: 'databases',
    label: 'Database Systems',
    code: 'NODE 06',
    category: 'Foundations',
    description: 'Structuring reliable data models, persistent storage, and clean query patterns for scalable apps.',
    artifacts: ['Relational Modeling', 'SQL & NoSQL', 'Schema Design', 'Data Integrity'],
    shape: 'cylinder',
    accent: '#9bb1c9',
  },
  {
    id: 'programming',
    label: 'Programming',
    code: 'NODE 07',
    category: 'Core Craft',
    description: 'Writing clean, modular logic across modern languages with a strong focus on clarity and maintainability.',
    artifacts: ['TypeScript / JS', 'Python', 'Algorithms & Logic', 'Git Workflows'],
    shape: 'box',
    accent: '#d6dce3',
  },
  {
    id: '3d-web',
    label: '3D Web Experiences',
    code: 'NODE 08',
    category: 'Spatial',
    description: 'Crafting real-time WebGL environments, procedural geometry, lighting rigs, and fluid spatial transitions.',
    artifacts: ['Three.js', 'React Three Fiber', 'PBR Materials', 'Custom Spline Cameras'],
    shape: 'cone',
    accent: '#d8b07a',
  },
  {
    id: 'prompt-eng',
    label: 'Prompt Engineering',
    code: 'NODE 09',
    category: 'AI Craft',
    description: 'Designing structured multi-step prompts, system instructions, and evaluation loops to steer LLMs with precision.',
    artifacts: ['System Prompts', 'Chain-of-Thought Flows', 'Few-Shot Tuning', 'Output Guardrails'],
    shape: 'octahedron',
    accent: '#e8c28c',
  },
  {
    id: 'ui-ux',
    label: 'UI / UX Design',
    code: 'NODE 10',
    category: 'Experience',
    description: 'Shaping clear visual hierarchy, luxury editorial typography, and tactile micro-interactions that feel effortless.',
    artifacts: ['Design Systems', 'Wireframing', 'Typography & Layout', 'Responsive Polish'],
    shape: 'torus',
    accent: '#b4c9e0',
  },
  {
    id: 'automation',
    label: 'AI Automation',
    code: 'NODE 11',
    category: 'Leverage',
    description: 'Connecting AI agents, APIs, and lightweight scripts to automate workflows and multiply solo-builder output.',
    artifacts: ['Agent Workflows', 'Tool Calling', 'Webhooks & Scripts', 'Process Automation'],
    shape: 'icosahedron',
    accent: '#8ec4c0',
  },
  {
    id: 'product-thinking',
    label: 'Product Thinking',
    code: 'NODE 12',
    category: 'Strategy',
    description: 'Validating core user problems, scoping sharp MVPs, and focusing every feature on clarity and real value.',
    artifacts: ['MVP Scoping', 'User Flows', 'Feature Prioritization', 'Value Framing'],
    shape: 'dodecahedron',
    accent: '#d9c4a3',
  },
  {
    id: 'backend-api',
    label: 'APIs & Backend',
    code: 'NODE 13',
    category: 'Architecture',
    description: 'Integrating REST endpoints, serverless backends, authentication, and live data pipelines into modern web apps.',
    artifacts: ['REST APIs', 'Serverless Functions', 'Auth & Security', 'JSON Pipelines'],
    shape: 'cylinder',
    accent: '#7ea8d6',
  },
  {
    id: 'motion-design',
    label: 'Motion & GSAP',
    code: 'NODE 14',
    category: 'Choreography',
    description: 'Directing scroll-driven timelines, silky physics easing, and cinematic transitions that give software life.',
    artifacts: ['GSAP Timelines', 'Framer Motion', 'Lenis Smooth Scroll', 'Interactive Easing'],
    shape: 'torusKnot',
    accent: '#c8d6e6',
  },
  {
    id: 'rapid-launch',
    label: 'Rapid Prototyping',
    code: 'NODE 15',
    category: 'Execution',
    description: 'Moving decisively from concept sketch to deployed live product with fast iteration and real-world feedback.',
    artifacts: ['Concept → Live URL', 'Vercel Deployment', 'Iterative QA', 'Performance Tuning'],
    shape: 'cone',
    accent: '#e0b882',
  },
  {
    id: 'git-tooling',
    label: 'Git & Dev Tooling',
    code: 'NODE 16',
    category: 'Foundations',
    description: 'Using modern developer workflows, version control, package tooling, and AI IDEs to build cleanly at speed.',
    artifacts: ['Git & GitHub', 'Vite & npm', 'TypeScript Tooling', 'AI-Assisted IDEs'],
    shape: 'box',
    accent: '#a8b8c9',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'derma-safe',
    code: 'CREATION 01',
    title: 'DERMA SAFE',
    tagline: 'AI-powered skin & hair safety intelligence platform.',
    category: 'AI Health & Consumer Tech',
    year: '2025',
    status: 'Live Platform',
    description:
      'Derma Safe brings clarity to personal care by helping users understand ingredients, assess skin and hair compatibility, and make safer product decisions powered by intelligent analysis.',
    vision:
      'Make everyday cosmetic ingredient transparency effortless, trustworthy, and accessible to everyone.',
    technologies: ['React', 'TypeScript', 'AI Analysis', 'Modern Web UI', 'Vercel'],
    features: [
      'Intelligent ingredient breakdown & safety insight generation',
      'Personalized skin and hair compatibility evaluation',
      'Clean, calm editorial interface designed for clarity and trust',
      'Fast responsive experience across mobile and desktop',
    ],
    liveUrl: 'https://dermasafe.vercel.app/',
    palette: ['#0f1d1f', '#8ebfb8', '#e5e0d5'],
    plateStyle: 'derma',
  },
  {
    id: 'athletex',
    code: 'CREATION 02',
    title: 'ATHLETEX',
    tagline: 'AI-powered sports, athlete community, match & tournament platform.',
    category: 'AI Sports Platform',
    year: '2026',
    status: 'Live Flagship Product',
    description:
      'AthleTEX is a full-stack sports ecosystem connecting athletes, mentors, teams, and tournaments with integrated AI intelligence—featuring Motion Guard, Match Lens, Open Scout, AI Coach, and Player Match backed by a MongoDB persistence layer.',
    vision:
      'Give athletes and grassroots sports communities studio-grade analytics, matchmaking, and scouting tools.',
    technologies: ['Python', 'MongoDB', 'JavaScript', 'AI Analytics', 'Docker', 'Vercel'],
    features: [
      'Athlete & mentor profiles, teams, live matches, and bracketed tournaments',
      'AI suite: Motion Guard, Match Lens, Open Scout, AI Coach & Player Match',
      'Community feed, direct messaging, connections, and real-time notifications',
      'MongoDB persistence with transparent FileMongoClient JSON fallback',
    ],
    liveUrl: 'https://athle-tex.vercel.app/',
    githubUrl: 'https://github.com/bhowmay-tech/AthleTEX',
    palette: ['#18120e', '#e0b882', '#f2efe9'],
    plateStyle: 'originate',
  },
  {
    id: 'dream2reality',
    code: 'CREATION 03',
    title: 'DREAM2REALITY AI',
    tagline: 'Transforming raw ideas into structured product development workflows.',
    category: 'AI Product Engine',
    year: '2025—2026',
    status: 'Concept & Architecture',
    description:
      'Dream2Reality AI is an AI-powered platform concept that bridges imagination and execution—taking a spark of an idea and mapping it into actionable specs, architecture plans, user flows, and iterative build steps.',
    vision:
      'Compress the distance between imagining something extraordinary and actually shipping it.',
    technologies: ['AI Systems', 'Prompt Orchestration', 'Full-Stack Architecture', 'Workflow Engine'],
    features: [
      'Guided idea-to-blueprint decomposition powered by AI reasoning',
      'Structured roadmap generation for design, engineering, and launch',
      'Interactive concept scoping tailored for solo builders and teams',
      'Modular foundation designed to plug into modern developer toolchains',
    ],
    palette: ['#0c121b', '#89a9c9', '#eef1f5'],
    plateStyle: 'dream',
  },
  {
    id: 'future-archive',
    code: 'CREATION 04',
    title: 'THE NEXT ARTIFACTS',
    tagline: 'An evolving vault reserved for upcoming experiments & dimensions.',
    category: 'In Orbit',
    year: '2026+',
    status: 'In Development',
    description:
      'BHOWMAVERSE is a living universe. This monument holds space for future AI products, spatial web experiments, automotive visualizations, and creative collaborations currently taking shape.',
    vision:
      'Never stop building. Every finished world becomes the launchpad for the next one.',
    technologies: ['Spatial Web', 'Applied AI', 'Creative Engineering', 'Open Experiments'],
    features: [
      'Modular project architecture ready to expand as new creations ship',
      'Dedicated R&D track exploring real-time 3D and interactive cinema',
      'Open to bold collaborations with founders, designers, and engineers',
    ],
    palette: ['#121215', '#b8c2cc', '#e0b882'],
    plateStyle: 'archive',
  },
];

export const DEFENDER_FINISHES: DefenderFinish[] = [
  {
    id: 'carpathian',
    name: 'Carpathian Grey',
    color: '#4a525d',
    metalness: 0.72,
    roughness: 0.22,
    clearcoat: 1.0,
    accentHex: '#b4bcc6',
  },
  {
    id: 'santorini',
    name: 'Santorini Black',
    color: '#1b1f26',
    metalness: 0.82,
    roughness: 0.18,
    clearcoat: 1.0,
    accentHex: '#7d8590',
  },
  {
    id: 'pangea',
    name: 'Pangea Green',
    color: '#425646',
    metalness: 0.56,
    roughness: 0.25,
    clearcoat: 0.96,
    accentHex: '#8aa38e',
  },
  {
    id: 'gondwana',
    name: 'Gondwana Stone',
    color: '#7a6b57',
    metalness: 0.6,
    roughness: 0.24,
    clearcoat: 0.96,
    accentHex: '#cbb69a',
  },
];
