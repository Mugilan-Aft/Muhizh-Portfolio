import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export interface SiteSettings {
  name: string;
  tagline: string;
  role: string;
  cornerCaption: string;
  heroLine1: string;
  heroLine2: string;
  heroKickerLeft: string;
  heroKickerRight: string;
  scrapbookStatement: string;
  marqueeText: string;
  giantKicker: string;
  giantHeadline: string;
  giantWords: Array<{ prefix: string; word: string; note: string }>;
  closingHeadline: string;
  closingSubline: string;
  footerLine: string;
  copyright: string;
  blogEnabled: boolean;
  instagram: string;
  facebook: string;
  email: string;
  phone: string;
  formRecipient: string;
  seoTitle: string;
  seoDescription: string;
}

export interface AboutPageContent {
  heroLine1: string;
  heroLine2: string;
  reasonTitle: string;
  graphStatement: string;
  waveText: string;
  waveLabels: string[];
  ctaTitle: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  order: number;
  themeSlot: string;
  describingWord: string;
  role: string;
  tools: string[];
  year: string;
  liveUrl?: string;
  summary: string;
  originStatement: string;
  coverImage: string;
  squareImages: string[];
  reelImages: string[];
  variants: Array<{
    title: string;
    subtitle: string;
    image: string;
    chips: string[];
  }>;
  superPowers: Array<{
    title: string;
    description: string;
  }>;
}

export interface PostItem {
  slug: string;
  title: string;
  category: 'news' | 'event';
  date: string;
  note: string;
  coverImage: string;
  excerpt: string;
  bodyText: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  name: 'BOWLIE STUDIO',
  tagline: 'STICK WITH IDEAS THAT MATTER',
  role: 'Creative Developer & Motion Designer',
  cornerCaption: 'CRAFTED WITH PAPER, CODE & MOTION',
  heroLine1: 'CRAFT',
  heroLine2: 'BY HAND',
  heroKickerLeft: 'MADE',
  heroKickerRight: 'TO STICK',
  scrapbookStatement: 'TIGHT DEADLINES, COMPLEX INTERACTIONS, WILD IDEAS. WE MAKE THEM STICK.',
  marqueeText: 'BUILT TO HOLD WHEN THE WEB GETS BORING',
  giantKicker: 'WHY WE BUILD',
  giantHeadline: "WE'RE HERE FOR THE TACTILE WEB.",
  giantWords: [
    { prefix: 'TO', word: 'DESIGN', note: 'every pixel starts as a paper cutout' },
    { prefix: 'TO', word: 'BUILD', note: 'clean code that feels effortless' },
    { prefix: 'TO', word: 'LAUNCH', note: 'fast, accessible, and unforgettable' },
  ],
  closingHeadline: "LET'S MAKE IT STICK!",
  closingSubline: 'For every pixel that matters.',
  footerLine: 'STICK BY YOU',
  copyright: 'Copyright © 2026 Bowlie Studio',
  blogEnabled: true,
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  email: 'hello@bowlie.studio',
  phone: '+1 555 019 2834',
  formRecipient: 'hello@bowlie.studio',
  seoTitle: 'Bowlie Studio — Creative Portfolio',
  seoDescription: 'Tactile paper-craft portfolio of interactive web experiences, 3D motion, and design systems.',
};

const DEFAULT_ABOUT: AboutPageContent = {
  heroLine1: 'PAPER',
  heroLine2: 'CRAFTED',
  reasonTitle: 'BECAUSE DIGITAL SHOULD FEEL REAL',
  graphStatement: 'EVERY PROJECT STARTS WITH SCISSORS, SKETCHES, AND UNRULY EXPERIMENTS BEFORE A SINGLE LINE OF CODE.',
  waveText: 'DESIGNED IN LAYERS • ANIMATED WITH CARE • BUILT FOR HUMANS',
  waveLabels: ['PROTOTYPING', 'INTERACTION', '3D MOTION', 'ENGINEERING'],
  ctaTitle: 'SEE THE WORK',
};

const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    slug: 'kinetik-press',
    name: 'Kinetik Press',
    order: 1,
    themeSlot: 'orange',
    describingWord: 'CREATIVE',
    role: 'Lead Design & Dev',
    tools: ['NEXT.JS', 'GSAP', 'WEBGL'],
    year: '2026',
    summary: 'An interactive editorial playground with tactile page curls, bold condensed type, and real-time 3D print proofs.',
    originStatement: 'Kinetik needed a digital flagship that felt like holding an indie risograph zine in your hands, without sacrificing 60fps scroll performance.',
    coverImage: '/placeholders/project-1.svg',
    squareImages: ['/placeholders/project-1.svg', '/placeholders/project-2.svg'],
    reelImages: ['/placeholders/project-1.svg', '/placeholders/project-2.svg', '/placeholders/project-3.svg', '/placeholders/project-4.svg'],
    variants: [
      { title: 'PRINT EDITION', subtitle: 'Interactive spread viewer', image: '/placeholders/project-1.svg', chips: ['GSAP', 'Canvas'] },
      { title: 'TYPE SPECIMEN', subtitle: 'Variable axis playground', image: '/placeholders/project-2.svg', chips: ['CSS', 'Motion'] },
    ],
    superPowers: [
      { title: '60FPS SCROLL', description: 'Zero-jank pinned timelines synced to Lenis smooth scrolling.' },
      { title: 'TACTILE 3D', description: 'Custom React Three Fiber shaders reacting to cursor tilt.' },
      { title: 'INSTANT CMS', description: 'Editorial team publishes new issues in under two minutes.' },
    ],
  },
  {
    slug: 'chroma-synth',
    name: 'Chroma Synth',
    order: 2,
    themeSlot: 'sky',
    describingWord: 'PLAYFUL',
    role: 'Creative Technologist',
    tools: ['REACT', 'WEB AUDIO', 'THREE.JS'],
    year: '2026',
    summary: 'A browser-based modular synthesizer styled like a 1980s pocket toy with physical patch cables and spring physics.',
    originStatement: 'Built to make Web Audio synthesis approachable for visual artists through immediate color-coded feedback and tactile knobs.',
    coverImage: '/placeholders/project-2.svg',
    squareImages: ['/placeholders/project-2.svg', '/placeholders/project-3.svg'],
    reelImages: ['/placeholders/project-2.svg', '/placeholders/project-3.svg', '/placeholders/project-4.svg', '/placeholders/project-5.svg'],
    variants: [
      { title: 'PATCH BAY', subtitle: 'Drag-and-drop audio routing', image: '/placeholders/project-2.svg', chips: ['WebAudio', 'SVG'] },
      { title: 'DRUM PAD', subtitle: 'Low-latency step sequencer', image: '/placeholders/project-3.svg', chips: ['React', 'DSP'] },
    ],
    superPowers: [
      { title: 'ZERO LATENCY', description: 'Sample-accurate scheduling using AudioWorklet nodes.' },
      { title: 'PHYSICS CABLES', description: 'Verlet integration for realistic hanging patch cords.' },
      { title: 'SHAREABLE PATCHES', description: 'Entire synth state compressed into a single URL hash.' },
    ],
  },
  {
    slug: 'terra-archive',
    name: 'Terra Archive',
    order: 3,
    themeSlot: 'coral',
    describingWord: 'CURIOUS',
    role: 'Design System & Frontend',
    tools: ['TYPESCRIPT', 'GSAP', 'KEYSTATIC'],
    year: '2025',
    summary: 'A living botanical catalog featuring pressed-specimen cards, handwritten field notes, and instant taxonomy filtering.',
    originStatement: 'Museum archives often feel sterile online. Terra brings back the warmth of a field researcher’s personal notebook.',
    coverImage: '/placeholders/project-3.svg',
    squareImages: ['/placeholders/project-3.svg', '/placeholders/project-4.svg'],
    reelImages: ['/placeholders/project-3.svg', '/placeholders/project-4.svg', '/placeholders/project-5.svg', '/placeholders/project-6.svg'],
    variants: [
      { title: 'FIELD INDEX', subtitle: 'Filterable specimen grid', image: '/placeholders/project-3.svg', chips: ['Motion', 'Layout'] },
      { title: 'SPECIMEN SHEET', subtitle: 'Zoomable macro photography', image: '/placeholders/project-4.svg', chips: ['Next/Image', 'AVIF'] },
    ],
    superPowers: [
      { title: 'INSTANT SEARCH', description: 'Client-side fuzzy matching across 1,200+ botanical entries.' },
      { title: 'ARCHIVAL TYPE', description: 'Custom optical sizing and handwritten margin annotations.' },
      { title: 'ACCESSIBLE', description: 'Full keyboard navigation and screen-reader specimen descriptions.' },
    ],
  },
  {
    slug: 'orbit-studio',
    name: 'Orbit Studio',
    order: 4,
    themeSlot: 'indigo',
    describingWord: 'BOLD',
    role: 'Full-Stack & Motion',
    tools: ['NEXT.JS', 'R3F', 'MATTER.JS'],
    year: '2025',
    summary: 'Brand identity and interactive showcase for an independent sound design collective with physics-driven audio reels.',
    originStatement: 'Orbit wanted visitors to physically play with their soundscape catalog rather than clicking through a static list.',
    coverImage: '/placeholders/project-4.svg',
    squareImages: ['/placeholders/project-4.svg', '/placeholders/project-5.svg'],
    reelImages: ['/placeholders/project-4.svg', '/placeholders/project-5.svg', '/placeholders/project-6.svg', '/placeholders/project-1.svg'],
    variants: [
      { title: 'SOUND STAGE', subtitle: 'Matter.js collision triggers', image: '/placeholders/project-4.svg', chips: ['Matter.js', 'Audio'] },
      { title: 'CASE REEL', subtitle: 'Horizontal scrubbed showcase', image: '/placeholders/project-5.svg', chips: ['GSAP', 'ScrollTrigger'] },
    ],
    superPowers: [
      { title: 'PHYSICS PLAY', description: 'Interactive discs collide and trigger spatial audio stems.' },
      { title: 'THEME ENGINE', description: 'Dynamic per-project color tokens across scrollbar and transitions.' },
      { title: 'FAST LOAD', description: 'Lazy-loaded 3D canvases capped at DPR 2 for mobile.' },
    ],
  },
  {
    slug: 'sprout-labs',
    name: 'Sprout Labs',
    order: 5,
    themeSlot: 'lime',
    describingWord: 'FRESH',
    role: 'Product Design & Code',
    tools: ['REACT', 'LENIS', 'CSS'],
    year: '2025',
    summary: 'Launch experience for a climate-tech hardware startup combining bold poster typography with interactive telemetry.',
    originStatement: 'Translating complex soil-sensor data into an energetic, optimistic story that investors and farmers both love.',
    coverImage: '/placeholders/project-5.svg',
    squareImages: ['/placeholders/project-5.svg', '/placeholders/project-6.svg'],
    reelImages: ['/placeholders/project-5.svg', '/placeholders/project-6.svg', '/placeholders/project-1.svg', '/placeholders/project-2.svg'],
    variants: [
      { title: 'LIVE TELEMETRY', subtitle: 'Real-time sensor readout', image: '/placeholders/project-5.svg', chips: ['SVG', 'Data'] },
      { title: 'HARDWARE TOUR', subtitle: 'Scroll-linked exploded view', image: '/placeholders/project-6.svg', chips: ['R3F', 'GSAP'] },
    ],
    superPowers: [
      { title: 'CLEAR STORY', description: 'Turned technical whitepapers into a 90-second visual narrative.' },
      { title: 'MOBILE FIRST', description: 'Tailored touch compositions below 743px with zero overflow.' },
      { title: 'HIGH CONTRAST', description: 'WCAG AA+ ink-on-lime palette across every interactive control.' },
    ],
  },
  {
    slug: 'sunny-goods',
    name: 'Sunny Goods',
    order: 6,
    themeSlot: 'yellow',
    describingWord: 'TRUSTY',
    role: 'E-Commerce & Motion',
    tools: ['NEXT.JS', 'GSAP', 'RESEND'],
    year: '2024',
    summary: 'Playful packaging-inspired storefront with peelable sticker badges, custom cursors, and snappy checkout flows.',
    originStatement: 'Sunny Goods sells everyday stationery with personality; their web store needed that same unhurried, joyful craft.',
    coverImage: '/placeholders/project-6.svg',
    squareImages: ['/placeholders/project-6.svg', '/placeholders/project-1.svg'],
    reelImages: ['/placeholders/project-6.svg', '/placeholders/project-1.svg', '/placeholders/project-2.svg', '/placeholders/project-3.svg'],
    variants: [
      { title: 'STICKER PACK', subtitle: 'Peel-back promo interactions', image: '/placeholders/project-6.svg', chips: ['CSS', 'GSAP'] },
      { title: 'ORDER FLOW', subtitle: 'Validated custom inquiry sheet', image: '/placeholders/project-1.svg', chips: ['Zod', 'Resend'] },
    ],
    superPowers: [
      { title: 'TACTILE UI', description: 'Custom paper-cut cursors and hard-shadow product cards.' },
      { title: 'REDUCED MOTION', description: 'Respects prefers-reduced-motion with instant final states.' },
      { title: 'SEO READY', description: 'Structured metadata and dynamic sitemap generation.' },
    ],
  },
];

const DEFAULT_POSTS: PostItem[] = [
  {
    slug: 'why-tactile-interfaces-stick',
    title: 'Why Tactile Interfaces Stick in Memory',
    category: 'news',
    date: '2026-12-18',
    note: 'design notes',
    coverImage: '/placeholders/project-1.svg',
    excerpt: 'Flat grids are easy to ship and easy to forget. Here is how physical metaphors like paper, tape, and gravity create lasting digital experiences.',
    bodyText:
      'Most modern websites converge on the same sterile grid. When we borrow cues from physical craft—hard shadows, slight imperfections, and responsive physics—visitors slow down and explore.\n\nIn this portfolio build, every section is treated as a physical sheet of paper with a curved bottom edge. Typography sits on an arc, and elements peel or collide with real weight.',
  },
  {
    slug: 'creative-coding-workshop-2026',
    title: 'Paper & Pixels Workshop — Spring Session',
    category: 'event',
    date: '2026-11-28',
    note: 'live event',
    coverImage: '/placeholders/project-2.svg',
    excerpt: 'Join us for a hands-on afternoon exploring GSAP ScrollTrigger, SVG masks, and React Three Fiber.',
    bodyText:
      'We are hosting an open studio session covering how to translate physical zine layouts into fluid vw-based CSS and GPU-friendly animations.\n\nBring your laptop and a pair of scissors—we will prototype on paper first before writing a single line of TypeScript.',
  },
  {
    slug: 'building-custom-3d-discs',
    title: 'Optimizing 3D Discs for Mobile Viewports',
    category: 'news',
    date: '2026-10-14',
    note: 'tech log',
    coverImage: '/placeholders/project-4.svg',
    excerpt: 'How we keep WebGL scenes crisp at 60fps by lazy-mounting canvases near the viewport and capping DPR at 2.',
    bodyText:
      '3D elements should elevate the page without draining battery or blocking LCP. By using IntersectionObserver to mount canvases only when near the viewport and pausing frames off-screen, we keep the main thread fast.',
  },
];

function getReader() {
  try {
    return createReader(process.cwd(), keystaticConfig);
  } catch {
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const reader = getReader();
    if (!reader) return DEFAULT_SETTINGS;
    const data = await reader.singletons.siteSettings.read();
    if (!data) return DEFAULT_SETTINGS;
    return {
      ...DEFAULT_SETTINGS,
      ...data,
      giantWords: data.giantWords && data.giantWords.length > 0 ? [...data.giantWords] : DEFAULT_SETTINGS.giantWords,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getAboutContent(): Promise<AboutPageContent> {
  try {
    const reader = getReader();
    if (!reader) return DEFAULT_ABOUT;
    const data = await reader.singletons.aboutPage.read();
    if (!data) return DEFAULT_ABOUT;
    return {
      ...DEFAULT_ABOUT,
      ...data,
      waveLabels: data.waveLabels && data.waveLabels.length > 0 ? [...data.waveLabels] : DEFAULT_ABOUT.waveLabels,
    };
  } catch {
    return DEFAULT_ABOUT;
  }
}

export async function getAllProjects(): Promise<ProjectItem[]> {
  try {
    const reader = getReader();
    if (!reader) return DEFAULT_PROJECTS;
    const slugs = await reader.collections.projects.list();
    if (!slugs.length) return DEFAULT_PROJECTS;
    const items: Array<ProjectItem | null> = await Promise.all(
      slugs.map(async (slug): Promise<ProjectItem | null> => {
        const entry = await reader.collections.projects.read(slug);
        if (!entry) return null;
        return {
          slug,
          name: entry.name,
          order: entry.order ?? 1,
          themeSlot: entry.themeSlot,
          describingWord: entry.describingWord,
          role: entry.role,
          tools: [...entry.tools],
          year: entry.year,
          liveUrl: entry.liveUrl || undefined,
          summary: entry.summary,
          originStatement: entry.originStatement,
          coverImage: entry.coverImage || '/placeholders/project-1.svg',
          squareImages: [...entry.squareImages],
          reelImages: [...entry.reelImages],
          variants: entry.variants.map((v) => ({ ...v, chips: [...v.chips] })),
          superPowers: entry.superPowers.map((s) => ({ ...s })),
        };
      })
    );
    const valid = items.filter((i): i is ProjectItem => i !== null);
    return valid.length ? valid.sort((a, b) => a.order - b.order) : DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const all = await getAllProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export async function getAllPosts(): Promise<PostItem[]> {
  try {
    const reader = getReader();
    if (!reader) return DEFAULT_POSTS;
    const slugs = await reader.collections.posts.list();
    if (!slugs.length) return DEFAULT_POSTS;
    const items = await Promise.all(
      slugs.map(async (slug) => {
        const entry = await reader.collections.posts.read(slug);
        if (!entry) return null;
        return {
          slug,
          title: entry.title,
          category: entry.category,
          date: entry.date,
          note: entry.note,
          coverImage: entry.coverImage || '/placeholders/project-1.svg',
          excerpt: entry.excerpt,
          bodyText: typeof entry.body === 'function' ? '' : String(entry.body ?? ''),
        } satisfies PostItem;
      })
    );
    const valid = items.filter((i): i is PostItem => i !== null);
    return valid.length ? valid.sort((a, b) => b.date.localeCompare(a.date)) : DEFAULT_POSTS;
  } catch {
    return DEFAULT_POSTS;
  }
}

export async function getPostBySlug(slug: string): Promise<PostItem | null> {
  const all = await getAllPosts();
  return all.find((p) => p.slug === slug) ?? null;
}
