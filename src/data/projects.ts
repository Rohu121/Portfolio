export type ArtworkId =
  | 'mobile'
  | 'flow'
  | 'emblem'
  | 'web'
  | 'map'
  | 'brand'
  | 'editorial'
  | 'ecom'
  | 'system'
  | 'swot'
  | 'motion'
  | 'type';

export type ProjectCategory = 'product' | 'brand' | 'research';

export type IrctcScreen = 'home' | 'search' | 'trains' | 'seats';

export interface ProjectItem {
  id: string;
  num: string;
  cardTitle: string;
  tag: string;
  category: ProjectCategory;
  color: string;
  art: ArtworkId;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  title: string;
  meta: string;
  summary: string;
  bullets: string[];
  tools: string[];
  startScreen?: IrctcScreen;
  figmaUrl?: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface AboutGroup {
  title: string;
  body: string;
}

export const IRCTC_FIGMA_URL =
  'https://www.figma.com/design/HzruaWJ2mQlFnkrgN0RB2A/IRCTC?node-id=6030-265&t=KYen4Qb93yjHz32P-1&code-node-id=6030-265';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'irctc',
    num: '12',
    cardTitle: 'IRCTC App',
    tag: 'Mobile UI',
    category: 'product',
    color: '#2674ff',
    art: 'mobile',
    featured: true,
    title: 'IRCTC app redesign',
    meta: 'UI/UX Designer, Antler · Kolkata · 2024–2025',
    summary:
      'A complete dark-mode UI redesign at Antler, focused on visual clarity and easier task completion, tested through UAT.',
    bullets: [
      'Redesigned core mobile ticketing screens for readability and faster scanability',
      'Reduced visual clutter across train search, availability, and passenger entry',
      'Validated layout hierarchy through User Acceptance Testing (UAT)',
    ],
    tools: ['Mobile UI', 'Visual Hierarchy', 'UAT', 'Interactive Prototype'],
    startScreen: 'home',
    figmaUrl: IRCTC_FIGMA_URL,
  },
  {
    id: 'irctc-flow',
    num: '01',
    cardTitle: 'Booking Flow',
    tag: 'UX & UAT',
    category: 'product',
    color: '#1c4fd6',
    art: 'flow',
    title: 'IRCTC booking & UAT flow',
    meta: 'UX Architecture & Testing, Antler · 2024–2025',
    summary:
      'End-to-end journey mapping and friction resolution across search, train selection, and seat confirmation steps.',
    bullets: [
      'Identified drop-off and confusion points during User Acceptance Testing',
      'Simplified multi-step passenger and fare breakup confirmation states',
      'Delivered developer-ready specs to maintain design fidelity',
    ],
    tools: ['User Flows', 'Wireframing', 'Developer Handoff', 'Figma'],
    startScreen: 'trains',
    figmaUrl: IRCTC_FIGMA_URL,
  },
  {
    id: 'g20',
    num: '02',
    cardTitle: 'G20 Logo',
    tag: 'Identity',
    category: 'brand',
    color: '#f5a524',
    art: 'emblem',
    featured: true,
    title: 'G20 Summit 2023 logo',
    meta: 'Official Display Selection · 2023',
    summary:
      'Original logo concepts selected for official display at the G20 Summit 2023.',
    bullets: [
      'Explored symbolic geometry balancing national heritage and global diplomacy',
      'Refined vector scalability across large-format summit displays and print',
      'Delivered crisp monochrome and full-color emblem variations',
    ],
    tools: ['Logo Design', 'Illustrator', 'Vector Identity'],
  },
  {
    id: 'forest',
    num: '03',
    cardTitle: 'Forest Portal',
    tag: 'Web UI',
    category: 'product',
    color: '#22c55e',
    art: 'web',
    featured: true,
    title: 'Delhi Forest and Wildlife website',
    meta: 'Web Designer · New Delhi · 2023–2024',
    summary:
      'An interface overhaul improving accessibility, responsive layout and navigation.',
    bullets: [
      'Restructured information architecture to fix user journey bottlenecks',
      'Improved contrast, typography legibility, and responsive breakpoints',
      'Authored digital trend reports to guide portal modernization',
    ],
    tools: ['Web Redesign', 'Accessibility', 'Navigation'],
  },
  {
    id: 'wildlife-nav',
    num: '04',
    cardTitle: 'Citizen Journey',
    tag: 'UX Audit',
    category: 'research',
    color: '#06b6d4',
    art: 'map',
    title: 'Wildlife portal navigation & audit',
    meta: 'Web & Research · Delhi Forest Management',
    summary:
      'User journey bottleneck resolution and responsive layout patterns for public visitors.',
    bullets: [
      'Audited legacy entry points and simplified service discovery',
      'Created clearer visual signposting for conservation and permit pages',
      'Aligned layouts across desktop and mobile viewports',
    ],
    tools: ['User Journey', 'Responsive UI', 'Trend Research'],
  },
  {
    id: 'ecom-brand',
    num: '05',
    cardTitle: 'Brand Systems',
    tag: 'Brand Kit',
    category: 'brand',
    color: '#8b5cf6',
    art: 'brand',
    image: '/src/assets/images/brand_identity_kit_1798699055802.jpg',
    imageAlt: 'Stationery, palette swatches, and identity system flat-lay on dark charcoal surface',
    featured: true,
    title: 'Independent brand systems',
    meta: 'Freelance Identity & UI Systems',
    summary:
      'Logos, typography, palettes and mockups for e-commerce, fashion and agency clients.',
    bullets: [
      'Built cohesive identity suites combining custom wordmarks and color systems',
      'Produced realistic product and digital storefront mockups',
      'Documented typography and asset rules for client teams',
    ],
    tools: ['Brand Systems', 'Typography', 'Mockups'],
  },
  {
    id: 'fashion-ui',
    num: '06',
    cardTitle: 'Fashion Lookbook',
    tag: 'Editorial',
    category: 'brand',
    color: '#d946ef',
    art: 'editorial',
    image: '/src/assets/images/fashion_lookbook_ui_1798699054891.jpg',
    imageAlt: 'Minimalist dark fashion editorial lookbook spread with studio silhouette',
    title: 'Fashion & lookbook visual system',
    meta: 'Independent Client Work · Branding',
    summary:
      'Editorial grid systems, serif and sans pairings, and digital lookbook layouts for fashion brands.',
    bullets: [
      'Paired expressive display typography with clean product grids',
      'Designed campaign mockups and social and web presentation assets',
      'Focused on whitespace and high-contrast visual hierarchy',
    ],
    tools: ['Editorial UI', 'Photoshop', 'Visual Identity'],
  },
  {
    id: 'agency-kit',
    num: '07',
    cardTitle: 'Agency System',
    tag: 'Branding',
    category: 'brand',
    color: '#6366f1',
    art: 'ecom',
    title: 'Agency & e-commerce mockup kit',
    meta: 'Independent Client Work · Identity',
    summary:
      'Modular branding kits, palette tokens, and digital presentation decks for agency clients.',
    bullets: [
      'Crafted versatile logo marks adaptable to web headers and packaging',
      'Created reusable presentation templates in PowerPoint and Photoshop',
      'Delivered organized brand handoff packages',
    ],
    tools: ['Identity', 'Palettes', 'Presentation'],
  },
  {
    id: 'handoff',
    num: '08',
    cardTitle: 'Dev Handoff',
    tag: 'UI System',
    category: 'product',
    color: '#38bdf8',
    art: 'system',
    title: 'Component specs & dev handoff',
    meta: 'UI Engineering Collaboration · Antler',
    summary:
      'Structured wireframes, spacing tokens, and component states built for seamless engineering handoff.',
    bullets: [
      'Collaborated closely with engineers to preserve visual fidelity in production',
      'Defined clear component states across default, hover, focus, and error',
      'Bridged qualitative research insights directly into UI patterns',
    ],
    tools: ['Design Systems', 'Wireframing', 'Handoff'],
  },
  {
    id: 'mea-swot',
    num: '09',
    cardTitle: 'MEA Research',
    tag: 'SWOT & Data',
    category: 'research',
    color: '#f97316',
    art: 'swot',
    title: 'Strategic research & SWOT briefs',
    meta: 'Assistant Research Analyst, MEA · New Delhi · 2024–2025',
    summary:
      'Qualitative research, historical data synthesis, and structured SWOT analysis across project lifecycles.',
    bullets: [
      'Synthesized complex historical records into clear executive briefings',
      'Built structured SWOT matrices and PowerPoint visual decks',
      'Supported cross-lifecycle documentation and analytical reporting',
    ],
    tools: ['Qualitative Research', 'SWOT Analysis', 'PowerPoint'],
  },
  {
    id: 'motion',
    num: '10',
    cardTitle: 'Motion UI',
    tag: 'After Effects',
    category: 'product',
    color: '#f43f5e',
    art: 'motion',
    image: '/src/assets/images/motion_ui_showcase_1798699055044.jpg',
    imageAlt: 'Glowing crimson Bezier motion curves and translucent timeline scrubber on obsidian backdrop',
    title: 'Motion & interface showcases',
    meta: 'Visual Communication · After Effects',
    summary:
      'Animated UI prototypes, micro-interactions, and logo motion studies built in After Effects.',
    bullets: [
      'Translated static UI layouts into smooth interactive motion previews',
      'Used timing and easing to communicate state transitions clearly',
      'Produced showcase clips for client presentations',
    ],
    tools: ['After Effects', 'Motion Design', 'Prototyping'],
  },
  {
    id: 'typography',
    num: '11',
    cardTitle: 'Type & Grids',
    tag: 'Hierarchy',
    category: 'research',
    color: '#10b981',
    art: 'type',
    title: 'Typographic hierarchy & wireframes',
    meta: 'Core UI/UX Craft · Kolkata',
    summary:
      'Clarity-first interface architecture combining English Literature storytelling with clean grid discipline.',
    bullets: [
      'Applied editorial pacing and readable type scales to digital products',
      'Turned early low-fidelity wireframes into high-clarity interfaces',
      'Balanced multilingual content considerations across English, Hindi, and Bengali',
    ],
    tools: ['Typography', 'Wireframing', 'Content Hierarchy'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'UI/UX Designer',
    org: 'Antler',
    location: 'Kolkata',
    period: 'May 2024 – Feb 2025',
    highlights: [
      'Redesigned the IRCTC application UI end to end',
      'Worked closely with engineers to maintain design fidelity in production',
      'Ran User Acceptance Testing and resolved friction points across booking flows',
    ],
  },
  {
    role: 'Assistant Research Analyst',
    org: 'Ministry of External Affairs',
    location: 'New Delhi',
    period: 'Oct 2024 – May 2025',
    highlights: [
      'Research and administrative support across project lifecycles',
      'SWOT analysis and executive briefings grounded in historical data',
    ],
  },
  {
    role: 'Web Designer',
    org: 'Delhi Forest and Wildlife Management',
    location: 'New Delhi',
    period: 'Nov 2023 – Feb 2024',
    highlights: [
      'Overhauled the official website interface for accessibility and responsive layout',
      'Wrote trend reports to guide digital strategy',
      'Fixed user journey bottlenecks across public service pages',
    ],
  },
];

export const ABOUT_GROUPS: AboutGroup[] = [
  {
    title: 'Design',
    body: 'Wireframing, visual hierarchy, user testing, developer handoff, web and graphic design, identity systems, and typography.',
  },
  {
    title: 'Tools and research',
    body: 'Photoshop, Illustrator, After Effects, PowerPoint, qualitative research, SWOT analysis, and digital trend reporting.',
  },
  {
    title: 'Education and languages',
    body: 'B.A. English Literature (Hons), Mahadevananda Mahavidyalaya, 2024. Hindi (native), English (B2), and Bengali (B1).',
  },
];
