export const EMAIL = 'sp236903@gmail.com';
export const GITHUB = 'https://github.com/Shravan2307';
export const LINKEDIN = 'https://www.linkedin.com/in/shravanpatel1005/';
export const NEXORA_DEVPOST = 'https://devpost.com/software/nexora-e5dmys';
export const NEXORA_GITHUB = 'https://github.com/Shravan2307/Nexora';
export const NEXORA_LIVE = 'https://nexora-learning-hub-2026.vercel.app/#/';
export const LEETCODE_91 = 'https://leetcode.com/problems/decode-ways/';

export type ProjectCategory = 'ai' | 'trust' | 'cloud';

export interface Project {
  id: string;
  title: string;
  shortTitle?: string;
  planet: string;
  category: ProjectCategory;
  categoryLabel: string;
  tone: 'lavender' | 'green' | 'cream' | 'sky' | 'yellow';
  blurb: string;
  description: string;
  stack: string[];
  status?: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  href?: string;
  hrefLabel?: string;
  contribution?: string[];
  architecture?: { label: string; title: string; detail: string }[];
  problem?: string;
  solution?: string;
}

export const projects: Project[] = [
  {
    id: 'nexora',
    title: 'Nexora',
    planet: 'Adaptive AI & Diagnostics',
    category: 'ai',
    categoryLabel: 'AI & Learning',
    tone: 'lavender',
    blurb:
      'AI-powered adaptive learning and misconception diagnosis platform that pinpoints where a learner’s mental model breaks and transforms static study material into personalized, interactive learning journeys. Submitted on Devpost.',
    description:
      'Pinpointing where a learner’s mental model breaks — and turning one-size-fits-all study material into an adaptive, interactive learning companion tailored to how each student actually learns.',
    stack: ['Adaptive AI', 'Misconception Diagnosis', 'Full-Stack Web', 'Devpost Submission'],
    status: 'Featured Project',
    featured: true,
    image: '/assets/nexora-world.jpg',
    imageAlt: 'Nexora illustrated learning world — a cozy planet library with a glowing moon companion, open book and orbiting planets',
    href: NEXORA_LIVE,
    hrefLabel: 'Live Demo',
    problem:
      'Traditional study platforms deliver identical linear lessons and binary right/wrong scores, missing the underlying conceptual gaps where a learner’s mental model actually broke.',
    solution:
      'Nexora combines AI-assisted misconception diagnosis with dynamic learning modules — pinpointing broken mental models in real time and reshaping feedback loops around each student’s responses.',
    architecture: [
      { label: 'Frontend', title: 'Interactive Frontend', detail: 'Responsive learning workspace for exploring topics, tracking progress, and interacting with targeted AI feedback.' },
      { label: 'AI Engine', title: 'Adaptive AI & Diagnosis Engine', detail: 'Diagnoses mental-model misconceptions, orchestrates personalized explanations, and adapts difficulty based on learner signals.' },
      { label: 'Backend', title: 'Backend & Persistence', detail: 'API layer and structured storage for learner sessions, diagnostic checkpoints, and assessment history.' },
    ],
    contribution: [
      'Pinpointing root-cause conceptual misunderstandings rather than only grading final answers.',
      'Balancing AI responsiveness with clear, structured pedagogical pacing.',
      'Iterative prototyping and end-to-end validation for the Devpost submission.',
    ],
  },
  {
    id: 'novakinmind',
    title: 'NovakinMind',
    planet: "Children's EdTech · AI · Interactive Story",
    category: 'ai',
    categoryLabel: 'AI & Learning',
    tone: 'green',
    blurb:
      'AI-powered character-building and playful learning platform designed for curious young minds — crafted specifically for children.',
    description:
      'An AI-powered character-building and playful learning platform crafted specifically for children, pairing storytelling with interactive learning.',
    stack: ['AI', 'EdTech', 'Interactive Storytelling'],
    status: 'In Development',
    image: '/assets/novakinmind-world.jpg',
    imageAlt: 'NovakinMind illustrated world — a smiling yellow star with paintbrushes and floating toy blocks over green hills',
  },
  {
    id: 'trustora',
    title: 'TRUSTORA / Checkout Guardian',
    shortTitle: 'TrustOra',
    planet: 'Digital Trust',
    category: 'trust',
    categoryLabel: 'Trust & Safety',
    tone: 'cream',
    blurb:
      'Digital trust and security project safeguarding online checkout flows against deceptive patterns. Investigates who a checkout would really pay before money is captured — bringing merchant signals together and explaining risk evidence before a buyer decides how to proceed.',
    description:
      'AI checkout risk investigation built for the PayPal AI Hackathon — merchant signals in, explained risk evidence out, before money is captured.',
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'PayPal Sandbox', 'LLM'],
    status: 'Team Project · PayPal AI Hackathon',
    href: 'https://github.com/Shravan2307/paypal-hackathon',
    hrefLabel: 'Inspect repository',
    contribution: [
      'Built backend services and PayPal Sandbox payment orchestration.',
      'Integrated PostgreSQL / Supabase investigation history and configured the LLM explanation layer.',
      'Worked on evidence-state handling, audit-data protection, and API deployment fixes.',
    ],
    architecture: [
      { label: '01', title: 'Merchant', detail: 'Identity signals' },
      { label: '02', title: 'Investigate', detail: 'Risk evidence' },
      { label: '03', title: 'Decision', detail: 'Review / proceed' },
    ],
  },
  {
    id: 'ai-cloud-load-balancer',
    title: 'AI Cloud Load Balancer',
    planet: 'Cloud Infra',
    category: 'cloud',
    categoryLabel: 'Cloud & Aerospace',
    tone: 'sky',
    blurb:
      'Intelligent cloud infrastructure project optimizing traffic routing across distributed nodes. Explores reinforcement-learning-based scheduling across heterogeneous virtual machines, balancing service-level violations, latency, overload, and resource imbalance.',
    description:
      'D3QN-based task scheduling — modelled VM scheduling as a Markov Decision Process with Dueling Double DQN, replay, epsilon-greedy exploration and soft target updates.',
    stack: ['Python', 'PyTorch', 'Gymnasium', 'FastAPI', 'WebSockets', 'React'],
    status: 'PR Under Review',
    href: 'https://github.com/Shravan2307/AICloudLoadBalancer',
    hrefLabel: 'Inspect repository',
    contribution: [
      'Modelled VM task scheduling as a Markov Decision Process.',
      'Implemented Dueling Double DQN with replay, epsilon-greedy exploration, and soft target updates.',
      'Designed multi-objective rewards and compared against baseline schedulers.',
    ],
    architecture: [
      { label: 'Agent', title: 'D3QN Policy', detail: 'Learns scheduling decisions' },
      { label: 'Environment', title: 'VM Cluster', detail: 'Heterogeneous machines' },
      { label: 'Reward', title: 'SLA · Latency', detail: 'Multi-objective signal' },
    ],
  },
  {
    id: 'dpso-ga',
    title: 'DPSO-GA Resource Optimizer',
    planet: 'Cloud Optimization',
    category: 'cloud',
    categoryLabel: 'Cloud & Aerospace',
    tone: 'cream',
    blurb:
      'An end-to-end pipeline that combines workload prediction with GA, PSO, and hybrid optimization to support cloud scale-out, scale-in, and maintain decisions.',
    description:
      'Cloud resource optimization research prototype — CNN-LSTM demand prediction feeding GA · PSO · PSO-GA search under one shared objective.',
    stack: ['Python', 'CNN-LSTM', 'GA / PSO', 'FastAPI', 'Streamlit', 'Docker'],
    status: 'Research Extension',
    href: 'https://github.com/Shravan2307/dpsoga-cloud-load-balancer',
    hrefLabel: 'Inspect repository',
    contribution: [
      'Connected workload ingestion and CNN-LSTM demand prediction.',
      'Compared GA, PSO, and PSO-GA using a shared optimization objective.',
      'Added FastAPI, a Streamlit dashboard, tests, and a simulation-first AWS adapter.',
    ],
    architecture: [
      { label: '01 / Predict', title: 'CNN-LSTM', detail: 'Workload forecast' },
      { label: '02 / Optimize', title: 'GA · PSO', detail: 'Resource search' },
      { label: '03 / Decide', title: 'Autoscaling', detail: 'Scale / hold' },
    ],
  },
  {
    id: 'utm-aeroshield',
    title: 'UTM AEROSHIELD',
    planet: 'Aerospace Technology',
    category: 'cloud',
    categoryLabel: 'Cloud & Aerospace',
    tone: 'yellow',
    blurb:
      'Unmanned Traffic Management (UTM) aerospace technology project focused on safer low-altitude airspace coordination.',
    description:
      'Unmanned Traffic Management (UTM) aerospace technology project focused on safer low-altitude airspace coordination.',
    stack: ['Aerospace', 'UTM', 'Low-Altitude Airspace'],
    status: 'Aerospace Project',
  },
  {
    id: 'data-density-heatmap',
    title: 'Data Density Heatmap',
    planet: 'Open Source · GraphQL',
    category: 'trust',
    categoryLabel: 'Trust & Safety',
    tone: 'cream',
    blurb:
      'Investigated a pagination edge case where a collection changes during an offset-based multi-page fetch, then implemented a fallback improvement with Vitest coverage. Change is on my fork — not yet merged upstream.',
    description:
      'Open-source investigation into offset-based pagination when a collection changes mid-fetch, with a Vitest-covered fallback improvement.',
    stack: ['GraphQL', 'Vitest', 'Open Source'],
    status: 'On Fork · Not Yet Merged Upstream',
    href: 'https://github.com/Shravan2307/data-density-heatmap-application',
    hrefLabel: 'View on GitHub',
  },
];

export const skillGroups = [
  {
    title: 'Languages',
    tone: 'green' as const,
    items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend',
    tone: 'sky' as const,
    items: ['React', 'Streamlit', 'Recharts', 'Responsive CSS'],
  },
  {
    title: 'AI & ML',
    tone: 'lavender' as const,
    items: ['PyTorch', 'Gymnasium', 'D3QN', 'CNN-LSTM', 'Reinforcement Learning', 'Genetic Algorithms', 'PSO', 'LLM Workflows', 'Adaptive Systems'],
  },
  {
    title: 'Backend & Cloud',
    tone: 'yellow' as const,
    items: ['FastAPI', 'Node.js', 'Express', 'REST APIs', 'WebSockets', 'PostgreSQL', 'Supabase', 'Docker', 'AWS ECS · S3 · CloudWatch', 'Terraform'],
  },
  {
    title: 'Engineering Tools',
    tone: 'cream' as const,
    items: ['Git', 'GitHub', 'pytest', 'Vitest', 'Postman'],
  },
];

export const honors = [
  { label: 'Hackathon', title: 'HackVerse', result: 'Finalist', detail: 'Finalist recognition.', tone: 'lavender' as const },
  { label: 'Tech Challenge', title: 'Datastripe', result: 'Round 2', detail: 'Selected for the second round.', tone: 'green' as const },
  { label: 'Payments & AI', title: 'PayPal AI Hackathon', result: 'Builder', detail: 'Built TrustOra as part of a team.', tone: 'sky' as const },
  { label: 'Academics', title: 'JEE Main', result: '96.41 %ile', detail: 'Academic entrance examination.', tone: 'sky' as const },
  { label: 'Olympiad', title: 'Physics Olympiad', result: 'Top 10%', detail: 'Centre-level performance.', tone: 'lavender' as const },
];
