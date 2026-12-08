export interface CaseStudy {
  id: 'star' | 'ocean';
  title: string;
  subtitle: string;
  tag: string;
  summary: string;
  body: string;
  highlights: string[];
  stack: string[];
  href?: string;
}

export interface ExperienceItem {
  period: string;
  company: string;
  role: string;
  description: string;
  skills: string[];
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'layers';
}

export interface SocialLinkItem {
  label: string;
  handle: string;
  href: string;
  icon: 'code' | 'briefcase' | 'camera' | 'file';
}

export interface CompanionBadgeItem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const PORTFOLIO_EMAIL = 'giffarizz@gmail.com';
export const RESUME_URL = 'https://www.giffariz.com/file/CV_Giffari.pdf';

export const IMAGES = {
  logo: {
    src: '/images/stitch/logo_gz_midnight.webp',
    alt: 'Giffari Zakawaly logo',
    width: 72,
    height: 72,
  },
  hero: {
    src: '/images/stitch/hero_wordmark_giff_navy.webp',
    alt: 'FRONTEND DEVELOPER illustrated in monochrome ice blue ink on midnight navy with Giff and companions',
    width: 1376,
    height: 768,
  },
  introReadableCode: {
    src: '/images/stitch/intro_readable_code_giff_navy.webp',
    alt: 'Midnight navy ink illustration of Giff inspecting clean indented code with a magnifying glass and organizing modular code blocks',
    width: 1200,
    height: 896,
  },
  companionsLineup: {
    src: '/images/stitch/companions_lineup_navy.webp',
    alt: 'Midnight navy ink illustration of Giff standing alongside a terminal bot, cursor ghost, and wrench cat',
    width: 1376,
    height: 768,
  },
  workspaceDesktop: {
    src: '/images/stitch/workspace_desktop_giff_navy.webp',
    alt: 'Midnight navy ink illustration of Giff working at his dual-monitor desktop setup with his robot, cat, and ghost companions',
    width: 1200,
    height: 896,
  },
  footerFeet: {
    src: '/images/stitch/footer_feet_lineup_navy.webp',
    alt: "Illustration of the four companions' feet standing together along the footer edge",
    width: 1376,
    height: 768,
  },
} as const;

export const COMPANION_BADGES: CompanionBadgeItem[] = [
  { src: '/images/stitch/badge_giff_navy.webp', alt: 'Giff character badge', width: 1024, height: 1024 },
  { src: '/images/stitch/badge_bot_navy.webp', alt: 'Terminal bot badge', width: 1024, height: 1024 },
  { src: '/images/stitch/badge_cat_navy.webp', alt: 'Wrench cat badge', width: 1024, height: 1024 },
  { src: '/images/stitch/badge_ghost_navy.webp', alt: 'Cursor ghost badge', width: 1024, height: 1024 },
];

export const NAV_LINKS = [
  { label: 'About', href: '#story' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Principles', href: '#writing' },
  { label: 'Contact', href: '#contact' },
] as const;

export const CASE_STUDIES: Record<'star' | 'ocean', CaseStudy> = {
  star: {
    id: 'star',
    title: 'STAR',
    subtitle: 'PT Astra Graphia Information Technology',
    tag: 'PT Astra Graphia Information Technology',
    summary:
      'Enterprise web platform shipped across 4+ years of continuous releases—aligning 4 cross-functional squads and modernizing legacy operational workflows.',
    body: '4+ years of continuous feature delivery across 4 cross-functional teams (Frontend, Backend, QA, Business). Engineered responsive React & TypeScript interfaces, integrated typed GraphQL APIs, and refactored legacy Ant Design views into reusable, maintainable modules.',
    highlights: [
      'Translated complex operational specs into scoped frontend tickets across 4 product squads',
      'Integrated strictly typed GraphQL queries and mutations for predictable client state',
      'Refactored legacy Ant Design screens into shared, documented component modules',
    ],
    stack: ['React', 'TypeScript', 'GraphQL', 'Ant Design'],
  },
  ocean: {
    id: 'ocean',
    title: 'OCEAN',
    subtitle: 'Personal project',
    tag: 'Personal project',
    summary:
      'A bilingual Big Five test that scores 40 or 140 IPIP statements in the browser and turns them into five dimensions—no account, no upload.',
    body: 'OCEAN walks through IPIP statements rated 1 to 5, then scores Openness, Conscientiousness, Extraversion, Agreeableness and Neuroticism into five values from 0 to 100. Every string ships in Indonesian and English, the chosen language follows you across the landing, test and result routes, and the result page builds a shareable card from the same answers.',
    highlights: [
      'Scored entirely in the browser—answers, scores and the share card never leave the device',
      'Two lengths behind one scoring model: 40 statements for a quick read, 140 for a full profile',
      'Bilingual copy across three routes, with a result card built to be shared',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    href: 'https://ocean.giffariz.com',
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'MAY 2022 — PRESENT',
    company: 'PT Astra Graphia Information Technology',
    role: 'Frontend Developer',
    description:
      "I've spent 4+ years shipping production releases across 4 teams—turning product specs into scoped tickets, building React & TypeScript views, wiring typed GraphQL APIs, and refactoring legacy screens into reusable Ant Design modules.",
    skills: ['React', 'TypeScript', 'GraphQL', 'Ant Design'],
  },
  {
    period: 'MAY 2021 — AUG 2021',
    company: 'TIMEO',
    role: 'WordPress Developer',
    description:
      'I built custom responsive pages from scratch using WordPress, Elementor, and hand-tuned CSS.',
    skills: ['WordPress', 'Elementor', 'CSS'],
  },
  {
    period: 'JAN 2018 — FEB 2018',
    company: 'Diskominfo Kabupaten Malang',
    role: 'WordPress Developer (Internship)',
    description:
      'My first production internship—I helped maintain and update public-sector web pages using WordPress, Elementor, and custom CSS.',
    skills: ['WordPress', 'Elementor', 'CSS'],
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    id: 'maintainable',
    title: 'Maintainable by Default',
    description:
      'Clear data contracts and modular UI components that any teammate can read, debug, and extend without guesswork.',
    icon: 'code',
  },
  {
    id: 'built-to-last',
    title: 'Built to Last',
    description:
      "A digital solution isn't about how fast it's built—it's about how well it lasts, adapts, and maintains its quality over time.",
    icon: 'layers',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: 'GitHub',
    handle: '@giffariz',
    href: 'https://github.com/giffariz',
    icon: 'code',
  },
  {
    label: 'LinkedIn',
    handle: '/in/giffariz',
    href: 'https://www.linkedin.com/in/giffariz/',
    icon: 'briefcase',
  },
  {
    label: 'Instagram',
    handle: '@gif.agiff',
    href: 'https://www.instagram.com/gif.agiff/',
    icon: 'camera',
  },
  {
    label: 'Resume',
    handle: 'View PDF',
    href: RESUME_URL,
    icon: 'file',
  },
];
