export type ProjectStatus = 'Completed' | 'In Progress';

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  technologies: string[];
  /**
   * Add a verified local screenshot path (e.g. "/assets/images/project.png")
   * or public image URL once screenshots are captured.
   * Keep null when no verified screenshot is ready yet.
   */
  screenshotUrl: string | null;
  /**
   * Add a verified live URL once deployed.
   * Keep null if the project is not publicly live yet.
   */
  liveDemoUrl: string | null;
  summary: string;
  scopeNotes: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'Globe'
    | 'LayoutTemplate'
    | 'ShoppingBag'
    | 'Database'
    | 'LayoutDashboard'
    | 'RefreshCw'
    | 'Wrench'
    | 'Smartphone';
}

export interface SkillItem {
  id: string;
  name: string;
  focus: string;
  iconName:
    | 'Code2'
    | 'Palette'
    | 'Braces'
    | 'Server'
    | 'Database'
    | 'MonitorSmartphone'
    | 'Layers'
    | 'Sparkles';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ContactChannelConfig {
  /** Verified studio email address. Configured via VITE_STUDIO_EMAIL or here. */
  email: string;
  /** LinkedIn URL. Configured via VITE_STUDIO_LINKEDIN or here. */
  linkedin: string;
  /** GitHub URL. Configured via VITE_STUDIO_GITHUB or here. */
  github: string;
  /** Facebook URL. Configured via VITE_STUDIO_FACEBOOK or here. */
  facebook: string;
  /**
   * Formspree or static form endpoint (e.g. "https://formspree.io/f/your_id").
   * Configured via VITE_FORMSPREE_ENDPOINT or here.
   */
  formEndpoint: string;
}

export const STUDIO_INFO = {
  brandName: 'RAHATS STUDIO',
  tagline: 'Creative Digital Experiences.',
  roleLabel: 'WEB DEVELOPER & DIGITAL CREATOR',
  /**
   * Set to true only when you want the small availability indicator displayed in the Hero.
   */
  availableForWork: false,
  availabilityText: 'Available for select web development projects',
  categories: [
    'Website Design',
    'Website Development',
    'Web Applications',
    'UI/UX Design',
    'Digital Solutions',
  ],
} as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Editable Contact & Static Form Endpoint Configuration
 * Reads from Vite public environment variables when present, or edit strings directly.
 * Keep empty until real verified contact links and Formspree endpoint are ready.
 */
export const CONTACT_CONFIG: ContactChannelConfig = {
  email: import.meta.env.VITE_STUDIO_EMAIL?.trim() ?? '',
  linkedin: import.meta.env.VITE_STUDIO_LINKEDIN?.trim() ?? '',
  github: import.meta.env.VITE_STUDIO_GITHUB?.trim() ?? '',
  facebook: import.meta.env.VITE_STUDIO_FACEBOOK?.trim() ?? '',
  formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? '',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    title: 'Business Website Development',
    description:
      'Structured, fast-loading company websites engineered for clear brand positioning and reliable cross-browser performance.',
    iconName: 'Globe',
  },
  {
    id: 'landing-pages',
    title: 'Landing Page Design',
    description:
      'Focused single-page layouts with clear visual hierarchy, strong messaging flow, and clean conversion pathways.',
    iconName: 'LayoutTemplate',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Development',
    description:
      'Organized storefront architectures with intuitive product browsing, cart workflows, and responsive checkout interfaces.',
    iconName: 'ShoppingBag',
  },
  {
    id: 'php-mysql-apps',
    title: 'PHP & MySQL Web Applications',
    description:
      'Custom database-driven web systems featuring structured relational schemas, authentication flows, and server-side logic.',
    iconName: 'Database',
  },
  {
    id: 'admin-dashboards',
    title: 'Admin Dashboard Development',
    description:
      'Clean operational control panels designed to organize records, manage user workflows, and keep administrative tasks clear.',
    iconName: 'LayoutDashboard',
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    description:
      'Modernizing outdated interfaces with refined typography, improved mobile usability, and cohesive visual systems.',
    iconName: 'RefreshCw',
  },
  {
    id: 'bug-fixing',
    title: 'Bug Fixing',
    description:
      'Diagnosing and resolving layout regressions, JavaScript issues, database errors, and responsiveness bugs across devices.',
    iconName: 'Wrench',
  },
  {
    id: 'responsive-ui-ux',
    title: 'Responsive UI/UX Design',
    description:
      'Human-centered interface systems thoughtfully proportioned for mobile screens, tablets, laptops, and desktop displays.',
    iconName: 'Smartphone',
  },
];

/**
 * Editable Project Portfolio Data
 * Update status to "Completed", add screenshotUrl, or set liveDemoUrl only after verification.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'infinity-earning',
    name: 'Infinity Earning',
    category: 'Earning & Management Platform',
    status: 'In Progress',
    technologies: ['PHP', 'MySQL', 'JavaScript'],
    screenshotUrl: null,
    liveDemoUrl: null,
    summary:
      'A structured earning and account management web platform designed around clear user dashboards, activity tracking, and relational record management.',
    scopeNotes: [
      'Relational MySQL database schema for user accounts, activity logs, and administrative records.',
      'Modular PHP backend workflows paired with responsive JavaScript interface interactions.',
      'Currently in active development; verified screenshots and live deployment URL will be linked upon release.',
    ],
  },
  {
    id: 'nexora-ai',
    name: 'NEXORA AI',
    category: 'AI Web Application',
    status: 'In Progress',
    technologies: ['PHP', 'MySQL', 'AI API Integration'],
    screenshotUrl: null,
    liveDemoUrl: null,
    summary:
      'An AI-integrated web application connecting external API capabilities with structured PHP/MySQL session handling and an accessible frontend workspace.',
    scopeNotes: [
      'Server-side PHP integration layer connecting AI APIs with persistent MySQL storage.',
      'Clean interface layout prioritizing clarity, prompt ergonomics, and fast responsive feedback.',
      'Currently in active development; visual screenshots and public links will be added after testing.',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    focus: 'Semantic document structure and accessible markup',
    iconName: 'Code2',
  },
  {
    id: 'css3',
    name: 'CSS3',
    focus: 'Modern responsive layouts, grid systems, and clean styling',
    iconName: 'Palette',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    focus: 'Interactive client workflows and clean DOM architecture',
    iconName: 'Braces',
  },
  {
    id: 'php',
    name: 'PHP',
    focus: 'Server-side application logic and structured request handling',
    iconName: 'Server',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    focus: 'Normalized relational schemas and reliable data queries',
    iconName: 'Database',
  },
  {
    id: 'responsive-design',
    name: 'Responsive Web Design',
    focus: 'Fluid layouts adapted cleanly from phones to wide monitors',
    iconName: 'MonitorSmartphone',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    focus: 'Clear visual hierarchy, contrast discipline, and usability',
    iconName: 'Layers',
  },
  {
    id: 'ai-assisted',
    name: 'AI-Assisted Development',
    focus: 'Accelerated prototyping, code review, and API integration',
    iconName: 'Sparkles',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand project goals, users, and technical requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create clean, structured, and responsive user interfaces.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build functional frontend and backend web architectures.',
  },
  {
    number: '04',
    title: 'Test',
    description: 'Verify cross-device responsiveness, speed, and reliability.',
  },
  {
    number: '05',
    title: 'Deliver',
    description: 'Prepare final assets and deploy the verified solution.',
  },
];

export const PROJECT_TYPES = [
  'Business Website Development',
  'Landing Page Design',
  'E-commerce Development',
  'PHP & MySQL Web Application',
  'Admin Dashboard Development',
  'Website Redesign',
  'Bug Fixing',
  'Responsive UI/UX Design',
] as const;

export const BUDGET_RANGES = [
  'Prefer to discuss',
  'Under $500',
  '$500 – $1,500',
  '$1,500 – $3,000',
  '$3,000+',
] as const;
