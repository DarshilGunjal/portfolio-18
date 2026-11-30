export interface Project {
  slug: string;
  index: string;
  title: string;
  client: string;
  category: string;
  tags: string[];
  year: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  gradient: string;
  liveUrl?: string;
  featuredSpan?: 'wide' | 'tall' | 'standard';
}

export interface ExperienceRow {
  id: string;
  monogram: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  tags: string[];
}

export interface Article {
  slug: string;
  index: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  gradient: string;
  body: string[];
}

export interface ClientLogo {
  id: string;
  name: string;
  subtitle: string;
  caseStudySlug?: string;
  glyph: 'hex' | 'orbit' | 'grid' | 'pulse' | 'prism' | 'stack';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  initials: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  items: string[];
}

export const PORTFOLIO_CONFIG = {
  studioTitle: 'darshil studio',
  brandName: 'darshil',
  brandSuffix: ' studio',
  ownerName: 'Darshil Gunjal',
  roleTitle: 'AI Product Builder & Full-Stack Developer',
  location: 'Pune, India',
  timezone: 'Asia/Kolkata',
  utcLabel: 'UTC+5:30',
  cityLabel: 'Pune',
  email: 'darshilgunjal23@gmail.com',
  availability: 'Open to new projects',
  listening: {
    track: 'ten',
    artist: 'Fred again..',
    status: 'Last played',
  },
  reading: {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    status: 'Currently reading',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: 'suraag-ai',
    index: '01',
    title: 'Suraag.ai',
    client: 'AI Investigation Platform',
    category: 'GenAI & RAG Platform',
    tags: ['GenAI', 'RAG', 'LLMs', 'Full-Stack'],
    year: '2026',
    role: 'AI & Product Developer',
    summary:
      'AI-powered investigation platform leveraging LLMs, RAG, and multimodal analysis to accelerate case intelligence and evidence synthesis.',
    problem:
      'Investigators and analysts face fragmented documents, logs, and media evidence that take days to cross-reference manually.',
    solution:
      'Engineered an end-to-end Retrieval-Augmented Generation (RAG) workspace combining structured SQL indexing, prompt-engineered entity extraction, and verifiable citation trails.',
    deliverables: [
      'Product Research & Discovery',
      'RAG & Vector Retrieval Pipeline',
      'LLM / LMM Prompt Engineering',
      'Responsive Web Interface',
    ],
    metrics: [
      { label: 'Architecture', value: 'RAG + LLM' },
      { label: 'Query Flow', value: 'Sub-second' },
      { label: 'Deployment', value: 'Vercel Live' },
    ],
    accentColor: '#ff1400',
    gradient: 'linear-gradient(145deg, #3a0600 0%, #160200 55%, #0f0000 100%)',
    liveUrl: 'https://suraag-sih.vercel.app/',
    featuredSpan: 'wide',
  },
  {
    slug: 'opsweave',
    index: '02',
    title: 'OpsWeave',
    client: 'Event Operations Copilot',
    category: 'End-to-End SaaS',
    tags: ['TypeScript', 'Product Dev', 'SaaS', 'Copilot'],
    year: '2026',
    role: 'Product & Full-Stack Lead',
    summary:
      'End-to-end event management software unifying scheduling, vendor coordination, live ops overview, and intelligent copilot workflows.',
    problem:
      'Event organizers juggle spreadsheets, scattered chat threads, and disconnected run-of-show timelines with zero unified operational visibility.',
    solution:
      'Designed and built a centralized command dashboard with real-time status overviews, milestone tracking, and AI-assisted operational workflows.',
    deliverables: [
      'End-to-End Product Architecture',
      'TypeScript Dashboard UI',
      'Operational Overview Modules',
      'Copilot Workflow Integration',
    ],
    metrics: [
      { label: 'Workflow Coverage', value: 'End-to-End' },
      { label: 'Interface', value: 'Real-Time' },
      { label: 'Deployment', value: 'Replit Live' },
    ],
    accentColor: '#ff1400',
    gradient: 'linear-gradient(145deg, #2e0400 0%, #150200 55%, #0f0000 100%)',
    liveUrl: 'https://ops-weave-copilot.replit.app/app/overview',
    featuredSpan: 'tall',
  },
  {
    slug: 'quickbites',
    index: '03',
    title: 'Quickbites',
    client: 'Hospitality Automation',
    category: 'n8n AI Automation',
    tags: ['n8n', 'SQL', 'AI Workflows', 'Webhooks'],
    year: '2025',
    role: 'AI Automation Engineer',
    summary:
      'Automated n8n orchestration workflows for restaurants—connecting order routing, SQL inventory alerts, and LLM guest messaging.',
    problem:
      'Independent restaurants lose time and revenue to manual order reconciliation, missed stock-out alerts, and slow customer follow-ups.',
    solution:
      'Built resilient multi-node n8n pipelines integrating POS webhooks, Python data transforms, SQL inventory tracking, and automated LLM responses.',
    deliverables: [
      'n8n Multi-Step Workflows',
      'POS Webhook Integration',
      'SQL Inventory Sync',
      'Automated Guest Messaging',
    ],
    metrics: [
      { label: 'Orchestrator', value: 'n8n + LLM' },
      { label: 'Data Layer', value: 'Python / SQL' },
      { label: 'Target Sector', value: 'Restaurants' },
    ],
    accentColor: '#ff1400',
    gradient: 'linear-gradient(145deg, #330500 0%, #140100 55%, #0f0000 100%)',
    featuredSpan: 'standard',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Languages & Web',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'React', 'Next.js'],
  },
  {
    index: '02',
    title: 'GenAI & Automation',
    items: [
      'Generative AI',
      'LLMs',
      'LMMs (Multimodal)',
      'Prompt Engineering',
      'RAG Pipelines',
      'n8n Workflows',
      'AI Agents',
      'Vector Search',
    ],
  },
  {
    index: '03',
    title: 'Quant & Alpha Research',
    items: [
      'Quant Trading',
      'Alpha Generation',
      'Backtesting',
      'Statistical Modeling',
      'Signal Research',
      'Factor Analysis',
    ],
  },
  {
    index: '04',
    title: 'Product, OSS & Clubs',
    items: [
      'Product Development',
      'Product Research',
      'Public Speaking',
      'NST SDC Core Member',
      'Open Source Contributor',
      'Hacktoberfest Organizer',
      'Orators Club',
      'Ensemble Club (Theater)',
    ],
  },
];

export const EXPERIENCES: ExperienceRow[] = [
  {
    id: 'nst-sdc',
    monogram: 'NS',
    organization: 'NST Software Development Club (SDC)',
    role: 'Core Member & Technical Lead',
    period: '2025 — Present',
    location: 'Pune, India',
    tags: ['Product Engineering', 'Mentorship', 'Architecture'],
  },
  {
    id: 'quant-research',
    monogram: 'QA',
    organization: 'Independent Quantitative Research',
    role: 'Quant Trader & Alpha Researcher',
    period: '2025 — Present',
    location: 'Systematic Markets',
    tags: ['Alpha Generation', 'Python', 'Backtesting'],
  },
  {
    id: 'oss-hacktoberfest',
    monogram: 'HF',
    organization: 'Open Source & Hacktoberfest',
    role: 'Contributor & Hackathon Organizer',
    period: '2024 — Present',
    location: 'Community',
    tags: ['Open Source', 'Hackathons', 'Developer Community'],
  },
  {
    id: 'orators-ensemble',
    monogram: 'OE',
    organization: 'Orators Club & Ensemble Theater',
    role: 'Speaker & Performing Member',
    period: '2024 — Present',
    location: 'Campus & Stage',
    tags: ['Public Speaking', 'Storytelling', 'Stage Craft'],
  },
];

export const FREELANCE_TAGS = [
  'RAG & LLM Systems',
  'n8n AI Automations',
  'Full-Stack MVPs',
  'Product Discovery',
  'Quant Signal Prototyping',
];

export const ARTICLES: Article[] = [
  {
    slug: 'rag-investigation-workflows',
    index: '01',
    title: 'Architecting Grounded RAG Pipelines for Investigative Search in Suraag.ai',
    date: 'Oct 2026',
    readTime: '5 min read',
    category: 'GenAI & RAG',
    excerpt:
      'Combining SQL metadata filtering, vector retrieval, and deterministic prompt engineering for verifiable case insights.',
    gradient: 'linear-gradient(145deg, #1c1e20 0%, #0f0000 100%)',
    body: [
      'Investigative workflows demand traceability. When building Suraag.ai, raw LLM summaries were never enough unless every claim mapped directly to indexed evidence.',
      'By combining relational SQL metadata filters with semantic vector retrieval and structured prompt templates, the pipeline delivers high-recall synthesis with verifiable source citations.',
    ],
  },
  {
    slug: 'n8n-restaurant-automation',
    index: '02',
    title: 'Building Quickbites: Autonomous n8n Workflows for Restaurant Operations',
    date: 'Aug 2026',
    readTime: '6 min read',
    category: 'Automation',
    excerpt:
      'Connecting POS webhooks, SQL inventory states, and LLM messaging nodes into zero-maintenance hospitality automations.',
    gradient: 'linear-gradient(145deg, #1a1b1d 0%, #0f0000 100%)',
    body: [
      'Hospitality runs on tight margins and real-time coordination. Quickbites orchestrates webhook triggers in n8n to bridge kitchen prep queues, stock alerts, and guest updates automatically.',
      'Pairing visual node graphs with custom Python and SQL logic gives restaurant teams reliable automation without bloated enterprise software.',
    ],
  },
  {
    slug: 'alpha-research-to-product',
    index: '03',
    title: 'What Quant Alpha Generation Teaches About Product Research',
    date: 'Jun 2026',
    readTime: '4 min read',
    category: 'Quant & Product',
    excerpt:
      'Why forming falsifiable hypotheses, measuring signal-to-noise ratio, and iterating fast transfers directly from quant trading to product development.',
    gradient: 'linear-gradient(145deg, #1c1d20 0%, #0f0000 100%)',
    body: [
      'In quantitative trading, an alpha only matters if it holds up out-of-sample. Product research follows the exact same discipline: test hypotheses against real user behavior rather than gut intuition.',
      'Whether backtesting signals in Python or shipping OpsWeave for event teams, disciplined feedback loops separate noise from lasting value.',
    ],
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: 'suraag',
    name: 'Suraag.ai',
    subtitle: 'AI Investigation',
    caseStudySlug: 'suraag-ai',
    glyph: 'pulse',
  },
  {
    id: 'opsweave',
    name: 'OpsWeave',
    subtitle: 'Event Copilot',
    caseStudySlug: 'opsweave',
    glyph: 'grid',
  },
  {
    id: 'quickbites',
    name: 'Quickbites',
    subtitle: 'n8n Automation',
    caseStudySlug: 'quickbites',
    glyph: 'stack',
  },
  {
    id: 'nst-sdc',
    name: 'NST SDC',
    subtitle: 'Core Engineering',
    glyph: 'hex',
  },
  {
    id: 'alpha-lab',
    name: 'Meridian Quant',
    subtitle: 'Signal Research',
    glyph: 'orbit',
  },
  {
    id: 'oss-fest',
    name: 'Hacktoberfest',
    subtitle: 'OSS & Hackathons',
    glyph: 'prism',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Darshil moves effortlessly between deep product research and production AI engineering—shipping Suraag.ai’s RAG workflows with rare speed and clarity.',
    author: 'Aarav Kulkarni',
    role: 'Product Mentor',
    organization: 'SIH Innovation Cohort',
    initials: 'AK',
  },
  {
    id: 't2',
    quote:
      'From architecting OpsWeave’s end-to-end overview to leading technical sessions at NST SDC, he combines crisp systems thinking with compelling stage presence.',
    author: 'Meera Deshmukh',
    role: 'Engineering Lead',
    organization: 'NST Software Development Club',
    initials: 'MD',
  },
  {
    id: 't3',
    quote:
      'His n8n automation pipelines for Quickbites eliminated hours of manual hospitality coordination while keeping every data flow transparent and reliable.',
    author: 'Rohan Sharma',
    role: 'Operations Partner',
    organization: 'Hospitality Pilot Group',
    initials: 'RS',
  },
];
